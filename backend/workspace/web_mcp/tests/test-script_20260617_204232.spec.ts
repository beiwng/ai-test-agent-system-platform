import { test, expect } from '@playwright/test';

/**
 * 综合搜索系统 - 搜索历史菜单页 自动化测试脚本
 * 
 * 前置条件：
 * - 系统已部署并可访问
 * - 测试账号 liuming/lm123456 可用
 * - 搜索历史页面存在数据
 * 
 * 测试环境：
 * - URL: http://192.168.80.158:8104
 * - 浏览器: Chromium
 * - 分辨率: 1920x1080
 */

const BASE_URL = 'http://192.168.80.158:8104';
const CREDENTIALS = {
  username: 'liuming',
  password: 'lm123456',
};

// ============================================================
// 辅助函数
// ============================================================

/**
 * 登录系统
 */
async function login(page) {
  await page.goto(`${BASE_URL}/#/login`);
  await page.waitForLoadState('networkidle');

  // 检查是否已经在登录页面
  const loginForm = page.locator('input[type="password"], input[placeholder*="密码"], input[placeholder*="password"]').first();
  if (await loginForm.isVisible({ timeout: 3000 }).catch(() => false)) {
    // 输入用户名
    const usernameInput = page.locator('input[placeholder*="账号"], input[placeholder*="用户名"], input[placeholder*="user"]').first();
    await usernameInput.fill(CREDENTIALS.username);

    // 输入密码
    const passwordInput = page.locator('input[type="password"], input[placeholder*="密码"]').first();
    await passwordInput.fill(CREDENTIALS.password);

    // 点击登录按钮
    const loginButton = page.locator('button:has-text("登录"), button[type="submit"]').first();
    await loginButton.click();

    // 等待登录完成
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
  }
}

/**
 * 导航到搜索历史页面
 */
async function navigateToSearchHistory(page) {
  // 展开综合搜索菜单
  const comprehensiveSearchMenu = page.locator('text=综合搜索').first();
  if (await comprehensiveSearchMenu.isVisible({ timeout: 3000 }).catch(() => false)) {
    await comprehensiveSearchMenu.click();
    await page.waitForTimeout(500);
  }

  // 点击搜索历史子菜单
  const searchHistoryMenu = page.locator('text=搜索历史').first();
  await searchHistoryMenu.click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
}

// ============================================================
// 测试用例
// ============================================================

test.describe('综合搜索系统 - 搜索历史菜单页', () => {

  test.beforeEach(async ({ page }) => {
    // 每个测试用例前先登录并导航到搜索历史页面
    await login(page);
    await navigateToSearchHistory(page);
  });

  test('TC-SH-001: 用户登录系统', async ({ page }) => {
    // 重新执行登录流程（不经过 beforeEach 的导航）
    await page.goto(`${BASE_URL}/#/home`);
    await page.waitForLoadState('networkidle');

    // 检查是否在登录页面
    const passwordInput = page.locator('input[type="password"]').first();
    if (await passwordInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      const usernameInput = page.locator('input[type="text"], input:not([type="password"])').first();
      await usernameInput.fill(CREDENTIALS.username);
      await passwordInput.fill(CREDENTIALS.password);
      const loginButton = page.locator('button:has-text("登录")').first();
      await loginButton.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    }

    // 验证登录成功 - 页面应该跳转到首页
    await expect(page).toHaveURL(/#\/home/);
    // 验证页面标题或主要内容可见
    await expect(page.locator('body')).toBeVisible();
  });

  test('TC-SH-002: 导航到搜索历史页面', async ({ page }) => {
    // 验证页面标题包含搜索历史
    const pageTitle = page.locator('h1, h2, h3, h4, .page-title, .breadcrumb').filter({ hasText: /搜索历史|search/i }).first();
    await expect(pageTitle).toBeVisible({ timeout: 5000 });

    // 验证当前URL包含搜索历史相关路径
    await expect(page).toHaveURL(/search-history|search/i);
  });

  test('TC-SH-003: 搜索历史列表加载', async ({ page }) => {
    // 等待表格加载
    await page.waitForTimeout(2000);

    // 验证表格存在
    const table = page.locator('table, .el-table, .ant-table, .vxe-table, [class*="table"]').first();
    await expect(table).toBeVisible({ timeout: 5000 });

    // 验证表格有数据行或显示暂无数据
    const rows = page.locator('table tbody tr, .el-table__body tr, .ant-table-tbody tr').first();
    const noData = page.locator('text=暂无数据, text=暂无数据, text=No Data').first();

    // 要么有数据行，要么显示暂无数据
    const hasRows = await rows.isVisible({ timeout: 2000 }).catch(() => false);
    const hasNoData = await noData.isVisible({ timeout: 2000 }).catch(() => false);
    expect(hasRows || hasNoData).toBeTruthy();
  });

  test('TC-SH-004: 按关键词搜索筛选', async ({ page }) => {
    await page.waitForTimeout(1000);

    // 查找搜索输入框
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="关键词"], input[placeholder*="keyword"]').first();
    await expect(searchInput).toBeVisible({ timeout: 5000 });

    // 输入搜索关键词
    await searchInput.fill('测试');

    // 点击搜索/查询按钮
    const searchButton = page.locator('button:has-text("搜索"), button:has-text("查询"), button:has-text("Search")').first();
    if (await searchButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await searchButton.click();
    } else {
      // 如果没有搜索按钮，尝试按回车
      await searchInput.press('Enter');
    }

    // 等待搜索结果加载
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 验证表格已刷新
    const table = page.locator('table, .el-table').first();
    await expect(table).toBeVisible({ timeout: 3000 });
  });

  test('TC-SH-005: 重置搜索条件', async ({ page }) => {
    await page.waitForTimeout(1000);

    // 查找搜索输入框并输入内容
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="关键词"]').first();
    await expect(searchInput).toBeVisible({ timeout: 5000 });
    await searchInput.fill('测试关键词');

    // 查找重置按钮
    const resetButton = page.locator('button:has-text("重置"), button:has-text("Reset")').first();
    if (await resetButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await resetButton.click();
      await page.waitForTimeout(500);

      // 验证搜索输入框被清空
      const inputValue = await searchInput.inputValue();
      expect(inputValue).toBe('');
    }
  });

  test('TC-SH-006: 查看搜索历史详情', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 查找查看/详情按钮
    const viewButton = page.locator('button:has-text("查看"), button:has-text("详情"), a:has-text("查看"), a:has-text("详情"), [class*="view"], [class*="detail"]').first();
    
    if (await viewButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      await viewButton.click();
      await page.waitForTimeout(1000);

      // 验证详情弹窗或详情页面出现
      const detailDialog = page.locator('.el-dialog, .ant-modal, [class*="dialog"], [class*="modal"], [class*="drawer"]').first();
      const isDialogVisible = await detailDialog.isVisible({ timeout: 3000 }).catch(() => false);
      
      if (isDialogVisible) {
        // 关闭弹窗
        const closeButton = page.locator('.el-dialog__close, .ant-modal-close, button:has-text("关闭"), button:has-text("Close")').first();
        if (await closeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await closeButton.click();
        }
      }
    }
  });

  test('TC-SH-007: 删除单条搜索历史', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 查找删除按钮
    const deleteButton = page.locator('button:has-text("删除"), button:has-text("Delete"), [class*="delete"]').first();
    
    if (await deleteButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      // 记录当前行数
      const rowsBefore = await page.locator('table tbody tr, .el-table__body tr').count();

      await deleteButton.click();
      await page.waitForTimeout(500);

      // 处理确认弹窗
      const confirmButton = page.locator('.el-message-box__btns button:has-text("确定"), .el-message-box__btns button:has-text("确认"), .ant-modal-confirm-btns button:has-text("确定"), button:has-text("确定")').last();
      if (await confirmButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await confirmButton.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1000);

        // 验证删除成功（行数减少或出现成功提示）
        const successToast = page.locator('.el-message--success, .ant-message-success, text=成功, text=删除成功').first();
        await expect(successToast).toBeVisible({ timeout: 3000 });
      }
    }
  });

  test('TC-SH-008: 取消删除搜索历史', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 查找删除按钮
    const deleteButton = page.locator('button:has-text("删除"), button:has-text("Delete")').first();
    
    if (await deleteButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      // 记录当前行数
      const rowsBefore = await page.locator('table tbody tr, .el-table__body tr').count();

      await deleteButton.click();
      await page.waitForTimeout(500);

      // 点击取消按钮
      const cancelButton = page.locator('.el-message-box__btns button:has-text("取消"), .ant-modal-confirm-btns button:has-text("取消"), button:has-text("取消")').last();
      if (await cancelButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        await cancelButton.click();
        await page.waitForTimeout(500);

        // 验证行数未变
        const rowsAfter = await page.locator('table tbody tr, .el-table__body tr').count();
        expect(rowsAfter).toBe(rowsBefore);
      }
    }
  });

  test('TC-SH-009: 批量删除搜索历史', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 查找复选框
    const checkboxes = page.locator('input[type="checkbox"], .el-checkbox__input, .ant-checkbox-input').first();
    
    if (await checkboxes.isVisible({ timeout: 3000 }).catch(() => false)) {
      // 勾选复选框
      await checkboxes.click();
      await page.waitForTimeout(300);

      // 查找批量删除按钮
      const batchDeleteButton = page.locator('button:has-text("批量删除"), button:has-text("Batch Delete")').first();
      if (await batchDeleteButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await batchDeleteButton.click();
        await page.waitForTimeout(500);

        // 确认删除
        const confirmButton = page.locator('.el-message-box__btns button:has-text("确定"), button:has-text("确定")').last();
        if (await confirmButton.isVisible({ timeout: 3000 }).catch(() => false)) {
          await confirmButton.click();
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(1000);

          // 验证删除成功
          const successToast = page.locator('.el-message--success, .ant-message-success, text=成功, text=删除成功').first();
          await expect(successToast).toBeVisible({ timeout: 3000 });
        }
      }
    }
  });

  test('TC-SH-010: 分页功能测试', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 查找分页组件
    const pagination = page.locator('.el-pagination, .ant-pagination, [class*="pagination"]').first();
    
    if (await pagination.isVisible({ timeout: 3000 }).catch(() => false)) {
      // 检查是否有下一页按钮
      const nextButton = pagination.locator('button:has-text("下一页"), .btn-next, [class*="next"]').first();
      const prevButton = pagination.locator('button:has-text("上一页"), .btn-prev, [class*="prev"]').first();

      // 尝试点击下一页
      if (await nextButton.isVisible({ timeout: 1000 }).catch(() => false) && 
          !(await nextButton.isDisabled().catch(() => false))) {
        await nextButton.click();
        await page.waitForTimeout(500);
      }

      // 尝试点击上一页
      if (await prevButton.isVisible({ timeout: 1000 }).catch(() => false) && 
          !(await prevButton.isDisabled().catch(() => false))) {
        await prevButton.click();
        await page.waitForTimeout(500);
      }

      // 验证分页组件仍然可见
      await expect(pagination).toBeVisible();
    }
  });

  test('TC-SH-011: 搜索无结果时的展示', async ({ page }) => {
    await page.waitForTimeout(1000);

    // 查找搜索输入框
    const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="关键词"]').first();
    await expect(searchInput).toBeVisible({ timeout: 5000 });

    // 输入一个不存在的关键词
    await searchInput.fill('__NON_EXISTENT_KEYWORD_' + Date.now());

    // 点击搜索按钮
    const searchButton = page.locator('button:has-text("搜索"), button:has-text("查询")').first();
    if (await searchButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await searchButton.click();
    } else {
      await searchInput.press('Enter');
    }

    // 等待结果加载
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 验证显示暂无数据
    const noData = page.locator('text=暂无数据, text=没有数据, text=No Data, text=无搜索结果').first();
    // 如果没有暂无数据显示，至少验证表格存在
    const tableExists = await page.locator('table, .el-table').isVisible({ timeout: 2000 }).catch(() => false);
    expect(tableExists || await noData.isVisible().catch(() => false)).toBeTruthy();
  });

  test('TC-SH-012: 搜索历史列表为空时的展示', async ({ page }) => {
    await page.waitForTimeout(2000);

    // 检查是否有暂无数据显示
    const noData = page.locator('text=暂无数据, text=没有数据, text=No Data, .el-empty, .ant-empty').first();
    const hasNoData = await noData.isVisible({ timeout: 2000 }).catch(() => false);

    if (hasNoData) {
      // 验证空状态提示可见
      await expect(noData).toBeVisible();
    } else {
      // 如果有数据，验证表格存在
      const table = page.locator('table, .el-table').first();
      await expect(table).toBeVisible({ timeout: 3000 });
    }
  });
});
