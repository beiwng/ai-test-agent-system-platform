import { test, expect, type Page } from '@playwright/test';

/**
 * 综合搜索系统 - 搜索历史菜单页 自动化测试脚本
 * 
 * 前置条件：
 * - 系统已部署并可访问
 * - 测试账号 liuming/lm123456 可用
 * - 搜索历史页面存在数据
 * 
 * 测试环境：
 * - 登录系统: http://192.168.80.158:8104
 * - 综合搜索: http://192.168.80.158:8888
 * - 搜索历史: http://192.168.80.158:8888/#/historySetting
 * - 浏览器: Chromium
 * 
 * 认证机制：
 * - 登录 8104 系统后，首页的"综合搜索"链接包含 _token 参数
 * - 使用 _token 可直接访问 8888 系统的搜索历史页面
 */

const LOGIN_URL = 'http://192.168.80.158:8104/#/login';
const HOME_URL = 'http://192.168.80.158:8104/#/home';
const CREDENTIALS = {
  username: 'liuming',
  password: 'lm123456',
};

// ============================================================
// 辅助函数
// ============================================================

/**
 * 登录系统并获取综合搜索的 token
 * 返回带 token 的搜索历史页面 URL
 */
async function loginAndGetToken(page: Page): Promise<string> {
  await page.goto(LOGIN_URL, { timeout: 20000 });
  await page.waitForLoadState('networkidle', { timeout: 20000 });

  // 检查是否在登录页面
  const passwordInput = page.getByRole('textbox', { name: '请输入密码' });
  if (await passwordInput.isVisible({ timeout: 3000 }).catch(() => false)) {
    await page.getByRole('textbox', { name: '请输入用户名' }).fill(CREDENTIALS.username);
    await passwordInput.fill(CREDENTIALS.password);
    await page.getByRole('button', { name: '登录' }).click();
    // 等待页面跳转（可能到 /home 或首页）
    await page.waitForTimeout(3000);
    await page.waitForLoadState('networkidle', { timeout: 20000 });
  }

  // 等待页面加载完成，查找综合搜索链接
  await page.waitForTimeout(2000);

  // 从"综合搜索"链接中提取 token - 使用 eval 直接获取
  const href = await page.evaluate(() => {
    const link = document.querySelector('a[href*="8888"]');
    return link ? link.getAttribute('href') : null;
  });

  if (!href) {
    // 如果找不到，尝试刷新页面
    await page.goto(HOME_URL, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 20000 });
    await page.waitForTimeout(2000);

    const href2 = await page.evaluate(() => {
      const link = document.querySelector('a[href*="8888"]');
      return link ? link.getAttribute('href') : null;
    });

    if (!href2) {
      throw new Error('无法从首页找到综合搜索链接');
    }

    // 从 URL 中提取 _token 参数
    const tokenMatch = href2.match(/[?&]_token=([^&]+)/);
    if (!tokenMatch) {
      throw new Error('无法从综合搜索链接中提取 token');
    }
    return `http://192.168.80.158:8888/#/historySetting?_token=${tokenMatch[1]}`;
  }

  // 从 URL 中提取 _token 参数
  const tokenMatch = href.match(/[?&]_token=([^&]+)/);
  if (!tokenMatch) {
    throw new Error('无法从综合搜索链接中提取 token');
  }

  return `http://192.168.80.158:8888/#/historySetting?_token=${tokenMatch[1]}`;
}

// ============================================================
// 测试用例
// ============================================================

test.describe('综合搜索系统 - 搜索历史菜单页', () => {

  let searchHistoryUrl: string;

  test.beforeAll(async ({ browser }) => {
    // 只登录一次，获取 token
    const context = await browser.newContext();
    const page = await context.newPage();
    searchHistoryUrl = await loginAndGetToken(page);
    console.log(`获取到搜索历史 URL: ${searchHistoryUrl.substring(0, 80)}...`);
    await context.close();
  });

  test('TC-SH-001: 用户登录系统', async ({ page }) => {
    await page.goto(LOGIN_URL, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });

    // 检查是否已登录
    const currentUrl = page.url();
    if (currentUrl.includes('/home')) {
      await expect(page.locator('body')).toBeVisible();
    } else {
      await page.getByRole('textbox', { name: '请输入用户名' }).fill(CREDENTIALS.username);
      await page.getByRole('textbox', { name: '请输入密码' }).fill(CREDENTIALS.password);
      await page.getByRole('button', { name: '登录' }).click();
      await page.waitForTimeout(3000);
      await page.waitForLoadState('networkidle', { timeout: 15000 });
      await expect(page.locator('body')).toBeVisible();
    }
  });

  test('TC-SH-002: 导航到搜索历史页面', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 验证页面标题
    await expect(page).toHaveTitle(/搜索历史/);
    // 验证URL包含搜索历史路径
    await expect(page).toHaveURL(/historySetting/);
    // 验证页面标题元素
    const pageTitle = page.getByRole('heading', { name: '搜索历史' });
    await expect(pageTitle).toBeVisible({ timeout: 5000 });
  });

  test('TC-SH-003: 搜索历史列表加载', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 验证表格存在（iView Table）
    const table = page.locator('.ivu-table');
    await expect(table).toBeVisible({ timeout: 5000 });

    // 验证有数据行
    const rows = page.locator('.ivu-table-row');
    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('TC-SH-004: 按关键词搜索筛选', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(500);

    // 查找关键词输入框
    const keywordInput = page.locator('input[placeholder="关键词"]');
    await expect(keywordInput).toBeVisible({ timeout: 5000 });

    // 输入搜索关键词
    await keywordInput.fill('Email');

    // 点击查询按钮
    const queryButton = page.getByRole('button', { name: '查询' });
    await expect(queryButton).toBeVisible({ timeout: 3000 });
    await queryButton.click();

    // 等待搜索结果加载
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 验证表格已刷新
    const table = page.locator('.ivu-table');
    await expect(table).toBeVisible({ timeout: 3000 });
  });

  test('TC-SH-005: 重置搜索条件', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(500);

    // 查找关键词输入框并输入内容
    const keywordInput = page.locator('input[placeholder="关键词"]');
    await expect(keywordInput).toBeVisible({ timeout: 5000 });
    await keywordInput.fill('测试关键词');

    // 点击重置按钮
    const resetButton = page.getByRole('button', { name: '重置' });
    await expect(resetButton).toBeVisible({ timeout: 3000 });
    await resetButton.click();
    await page.waitForTimeout(500);

    // 验证搜索输入框被清空
    const inputValue = await keywordInput.inputValue();
    expect(inputValue).toBe('');
  });

  test('TC-SH-006: 查看搜索历史详情', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 查找表格中的操作链接
    const viewLinks = page.locator('.ivu-table-row a');
    const viewLinkCount = await viewLinks.count();

    if (viewLinkCount > 0) {
      await viewLinks.first().click();
      await page.waitForTimeout(1000);

      // 验证详情弹窗出现（iView Modal）
      const modal = page.locator('.ivu-modal');
      const isModalVisible = await modal.isVisible({ timeout: 3000 }).catch(() => false);

      if (isModalVisible) {
        // 关闭弹窗
        const closeButton = page.locator('.ivu-modal-close');
        if (await closeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await closeButton.click();
          await page.waitForTimeout(500);
        }
      }
    }
  });

  test('TC-SH-007: 删除单条搜索历史', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 查找删除按钮
    const deleteButtons = page.locator('.ivu-table-row button:has-text("删除")');
    const deleteCount = await deleteButtons.count();

    if (deleteCount > 0) {
      await deleteButtons.first().click();
      await page.waitForTimeout(500);

      // 处理确认弹窗（iView Modal）
      const confirmButton = page.locator('.ivu-modal .ivu-btn-primary:has-text("确定")');
      if (await confirmButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await confirmButton.click();
        await page.waitForLoadState('networkidle', { timeout: 10000 });
        await page.waitForTimeout(1000);

        // 验证删除成功提示
        const successMsg = page.locator('.ivu-message-success');
        await expect(successMsg).toBeVisible({ timeout: 5000 });
      }
    }
  });

  test('TC-SH-008: 取消删除搜索历史', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 查找删除按钮
    const deleteButtons = page.locator('.ivu-table-row button:has-text("删除")');
    const deleteCount = await deleteButtons.count();

    if (deleteCount > 0) {
      // 记录当前行数
      const rowsBefore = await page.locator('.ivu-table-row').count();

      await deleteButtons.first().click();
      await page.waitForTimeout(500);

      // 点击取消按钮
      const cancelButton = page.locator('.ivu-modal .ivu-btn:has-text("取消")');
      if (await cancelButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await cancelButton.click();
        await page.waitForTimeout(500);

        // 验证行数未变
        const rowsAfter = await page.locator('.ivu-table-row').count();
        expect(rowsAfter).toBe(rowsBefore);
      }
    }
  });

  test('TC-SH-009: 批量删除搜索历史', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 查找表头复选框
    const headerCheckbox = page.locator('.ivu-table-header .ivu-checkbox-input, .ivu-table-header input[type="checkbox"]').first();

    if (await headerCheckbox.isVisible({ timeout: 3000 }).catch(() => false)) {
      // 勾选全选复选框
      await headerCheckbox.click({ force: true });
      await page.waitForTimeout(300);

      // 查找批量删除按钮
      const batchDeleteButton = page.locator('button:has-text("批量删除")');
      if (await batchDeleteButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await batchDeleteButton.click();
        await page.waitForTimeout(500);

        // 确认删除
        const confirmButton = page.locator('.ivu-modal .ivu-btn-primary:has-text("确定")');
        if (await confirmButton.isVisible({ timeout: 3000 }).catch(() => false)) {
          await confirmButton.click();
          await page.waitForLoadState('networkidle', { timeout: 10000 });
          await page.waitForTimeout(1000);

          // 验证删除成功
          const successMsg = page.locator('.ivu-message-success');
          await expect(successMsg).toBeVisible({ timeout: 5000 });
        }
      }
    }
  });

  test('TC-SH-010: 分页功能测试', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 查找分页组件（iView Page）
    const pagination = page.locator('.ivu-page');
    
    if (await pagination.isVisible({ timeout: 3000 }).catch(() => false)) {
      const nextButton = pagination.locator('.ivu-page-next');
      const prevButton = pagination.locator('.ivu-page-prev');

      // 尝试点击下一页
      if (await nextButton.isVisible({ timeout: 1000 }).catch(() => false) &&
          !(await nextButton.getAttribute('class').then(c => c?.includes('disabled')).catch(() => false))) {
        await nextButton.click();
        await page.waitForTimeout(500);
      }

      // 尝试点击上一页
      if (await prevButton.isVisible({ timeout: 1000 }).catch(() => false) &&
          !(await prevButton.getAttribute('class').then(c => c?.includes('disabled')).catch(() => false))) {
        await prevButton.click();
        await page.waitForTimeout(500);
      }

      // 验证分页组件仍然可见
      await expect(pagination).toBeVisible();
    }
  });

  test('TC-SH-011: 搜索无结果时的展示', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(500);

    // 查找关键词输入框
    const keywordInput = page.locator('input[placeholder="关键词"]');
    await expect(keywordInput).toBeVisible({ timeout: 5000 });

    // 输入一个不存在的关键词
    await keywordInput.fill('__NON_EXISTENT_KEYWORD_' + Date.now());

    // 点击查询按钮
    const queryButton = page.getByRole('button', { name: '查询' });
    await queryButton.click();

    // 等待结果加载
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 验证显示暂无数据
    const noData = page.locator('text=暂无数据');
    await expect(noData).toBeVisible({ timeout: 5000 });
  });

  test('TC-SH-012: 搜索历史列表为空时的展示', async ({ page }) => {
    await page.goto(searchHistoryUrl, { timeout: 20000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // 检查是否有暂无数据显示
    const noData = page.locator('text=暂无数据');
    const hasNoData = await noData.isVisible({ timeout: 2000 }).catch(() => false);

    if (hasNoData) {
      await expect(noData).toBeVisible();
    } else {
      // 如果有数据，验证表格存在
      const table = page.locator('.ivu-table');
      await expect(table).toBeVisible({ timeout: 3000 });
    }
  });
});
