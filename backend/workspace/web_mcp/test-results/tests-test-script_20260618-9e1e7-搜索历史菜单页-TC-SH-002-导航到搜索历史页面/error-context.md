# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\test-script_20260618_105309.spec.ts >> 综合搜索系统 - 搜索历史菜单页 >> TC-SH-002: 导航到搜索历史页面
- Location: tests\test-script_20260618_105309.spec.ts:108:7

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('button:has-text("登录"), button[type="submit"]').first()

```

# Page snapshot

```yaml
- generic [ref=e5]:
  - generic [ref=e6]:
    - heading " Google Chrome" [level=3] [ref=e7]:
      - generic [ref=e8]: 
      - text: Google Chrome
    - paragraph [ref=e9]:
      - link "Google Chrome 109.0.5414.120 " [ref=e10] [cursor=pointer]:
        - /url: javascript:;
        - text: Google Chrome 109.0.5414.120
        - generic [ref=e11]: 
  - generic [ref=e12]:
    - paragraph [ref=e14] [cursor=pointer]: Background image switch
    - generic [ref=e15]:
      - heading "CBP 6.4" [level=4] [ref=e17]
      - generic [ref=e19]:
        - generic [ref=e20]:
          - generic [ref=e21]: Username
          - generic [ref=e23]:
            - text: 
            - textbox "Please input username" [ref=e24]: liuming
        - generic [ref=e25]:
          - generic [ref=e26]: Password
          - generic [ref=e28]:
            - generic [ref=e30]: 
            - text: 
            - textbox "Please input password" [active] [ref=e31]: lm123456
        - generic [ref=e34] [cursor=pointer]:
          - checkbox "Remember username and password on this computer" [ref=e37]
          - text: Remember username and password on this computer
        - button "Login" [ref=e40] [cursor=pointer]:
          - generic [ref=e41]: Login
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | /**
  4   |  * 综合搜索系统 - 搜索历史菜单页 自动化测试脚本
  5   |  * 
  6   |  * 前置条件：
  7   |  * - 系统已部署并可访问
  8   |  * - 测试账号 liuming/lm123456 可用
  9   |  * - 搜索历史页面存在数据
  10  |  * 
  11  |  * 测试环境：
  12  |  * - URL: http://192.168.80.158:8104
  13  |  * - 浏览器: Chromium
  14  |  * - 分辨率: 1920x1080
  15  |  */
  16  | 
  17  | const BASE_URL = 'http://192.168.80.158:8104';
  18  | const CREDENTIALS = {
  19  |   username: 'liuming',
  20  |   password: 'lm123456',
  21  | };
  22  | 
  23  | // ============================================================
  24  | // 辅助函数
  25  | // ============================================================
  26  | 
  27  | /**
  28  |  * 登录系统
  29  |  */
  30  | async function login(page) {
  31  |   await page.goto(`${BASE_URL}/#/login`);
  32  |   await page.waitForLoadState('networkidle');
  33  | 
  34  |   // 检查是否已经在登录页面
  35  |   const loginForm = page.locator('input[type="password"], input[placeholder*="密码"], input[placeholder*="password"]').first();
  36  |   if (await loginForm.isVisible({ timeout: 3000 }).catch(() => false)) {
  37  |     // 输入用户名
  38  |     const usernameInput = page.locator('input[placeholder*="账号"], input[placeholder*="用户名"], input[placeholder*="user"]').first();
  39  |     await usernameInput.fill(CREDENTIALS.username);
  40  | 
  41  |     // 输入密码
  42  |     const passwordInput = page.locator('input[type="password"], input[placeholder*="密码"]').first();
  43  |     await passwordInput.fill(CREDENTIALS.password);
  44  | 
  45  |     // 点击登录按钮
  46  |     const loginButton = page.locator('button:has-text("登录"), button[type="submit"]').first();
> 47  |     await loginButton.click();
      |                       ^ Error: locator.click: Test timeout of 60000ms exceeded.
  48  | 
  49  |     // 等待登录完成
  50  |     await page.waitForLoadState('networkidle');
  51  |     await page.waitForTimeout(2000);
  52  |   }
  53  | }
  54  | 
  55  | /**
  56  |  * 导航到搜索历史页面
  57  |  */
  58  | async function navigateToSearchHistory(page) {
  59  |   // 展开综合搜索菜单
  60  |   const comprehensiveSearchMenu = page.locator('text=综合搜索').first();
  61  |   if (await comprehensiveSearchMenu.isVisible({ timeout: 3000 }).catch(() => false)) {
  62  |     await comprehensiveSearchMenu.click();
  63  |     await page.waitForTimeout(500);
  64  |   }
  65  | 
  66  |   // 点击搜索历史子菜单
  67  |   const searchHistoryMenu = page.locator('text=搜索历史').first();
  68  |   await searchHistoryMenu.click();
  69  |   await page.waitForLoadState('networkidle');
  70  |   await page.waitForTimeout(1000);
  71  | }
  72  | 
  73  | // ============================================================
  74  | // 测试用例
  75  | // ============================================================
  76  | 
  77  | test.describe('综合搜索系统 - 搜索历史菜单页', () => {
  78  | 
  79  |   test.beforeEach(async ({ page }) => {
  80  |     // 每个测试用例前先登录并导航到搜索历史页面
  81  |     await login(page);
  82  |     await navigateToSearchHistory(page);
  83  |   });
  84  | 
  85  |   test('TC-SH-001: 用户登录系统', async ({ page }) => {
  86  |     // 重新执行登录流程（不经过 beforeEach 的导航）
  87  |     await page.goto(`${BASE_URL}/#/home`);
  88  |     await page.waitForLoadState('networkidle');
  89  | 
  90  |     // 检查是否在登录页面
  91  |     const passwordInput = page.locator('input[type="password"]').first();
  92  |     if (await passwordInput.isVisible({ timeout: 3000 }).catch(() => false)) {
  93  |       const usernameInput = page.locator('input[type="text"], input:not([type="password"])').first();
  94  |       await usernameInput.fill(CREDENTIALS.username);
  95  |       await passwordInput.fill(CREDENTIALS.password);
  96  |       const loginButton = page.locator('button:has-text("登录")').first();
  97  |       await loginButton.click();
  98  |       await page.waitForLoadState('networkidle');
  99  |       await page.waitForTimeout(2000);
  100 |     }
  101 | 
  102 |     // 验证登录成功 - 页面应该跳转到首页
  103 |     await expect(page).toHaveURL(/#\/home/);
  104 |     // 验证页面标题或主要内容可见
  105 |     await expect(page.locator('body')).toBeVisible();
  106 |   });
  107 | 
  108 |   test('TC-SH-002: 导航到搜索历史页面', async ({ page }) => {
  109 |     // 验证页面标题包含搜索历史
  110 |     const pageTitle = page.locator('h1, h2, h3, h4, .page-title, .breadcrumb').filter({ hasText: /搜索历史|search/i }).first();
  111 |     await expect(pageTitle).toBeVisible({ timeout: 5000 });
  112 | 
  113 |     // 验证当前URL包含搜索历史相关路径
  114 |     await expect(page).toHaveURL(/search-history|search/i);
  115 |   });
  116 | 
  117 |   test('TC-SH-003: 搜索历史列表加载', async ({ page }) => {
  118 |     // 等待表格加载
  119 |     await page.waitForTimeout(2000);
  120 | 
  121 |     // 验证表格存在
  122 |     const table = page.locator('table, .el-table, .ant-table, .vxe-table, [class*="table"]').first();
  123 |     await expect(table).toBeVisible({ timeout: 5000 });
  124 | 
  125 |     // 验证表格有数据行或显示暂无数据
  126 |     const rows = page.locator('table tbody tr, .el-table__body tr, .ant-table-tbody tr').first();
  127 |     const noData = page.locator('text=暂无数据, text=暂无数据, text=No Data').first();
  128 | 
  129 |     // 要么有数据行，要么显示暂无数据
  130 |     const hasRows = await rows.isVisible({ timeout: 2000 }).catch(() => false);
  131 |     const hasNoData = await noData.isVisible({ timeout: 2000 }).catch(() => false);
  132 |     expect(hasRows || hasNoData).toBeTruthy();
  133 |   });
  134 | 
  135 |   test('TC-SH-004: 按关键词搜索筛选', async ({ page }) => {
  136 |     await page.waitForTimeout(1000);
  137 | 
  138 |     // 查找搜索输入框
  139 |     const searchInput = page.locator('input[placeholder*="搜索"], input[placeholder*="关键词"], input[placeholder*="keyword"]').first();
  140 |     await expect(searchInput).toBeVisible({ timeout: 5000 });
  141 | 
  142 |     // 输入搜索关键词
  143 |     await searchInput.fill('测试');
  144 | 
  145 |     // 点击搜索/查询按钮
  146 |     const searchButton = page.locator('button:has-text("搜索"), button:has-text("查询"), button:has-text("Search")').first();
  147 |     if (await searchButton.isVisible({ timeout: 2000 }).catch(() => false)) {
```