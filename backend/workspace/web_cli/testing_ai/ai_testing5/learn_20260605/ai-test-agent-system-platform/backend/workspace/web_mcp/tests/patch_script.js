const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, 'test-script_v2.spec.ts');
let c = fs.readFileSync(p, 'utf8');

// 1. Add serial mode
c = c.replace(
  "test.describe('综合搜索系统 - 搜索历史菜单页', () => {",
  "test.describe.configure({ mode: 'serial' });\ntest.describe('综合搜索系统 - 搜索历史菜单页', () => {"
);

// 2. Fix login function locators
c = c.replace(
  "input[type=\"password\"], input[placeholder*=\"密码\"], input[placeholder*=\"password\"]",
  "input.ivu-input[type=\"password\"]"
);
c = c.replace(
  "input[placeholder*=\"账号\"], input[placeholder*=\"用户名\"], input[placeholder*=\"user\"]",
  "input.ivu-input[type=\"text\"]"
);
c = c.replace(
  "button:has-text(\"登录\"), button[type=\"submit\"]",
  "button.login-btn"
);

// 3. Fix other password input references
c = c.replace(
  "input[type=\"password\"]",
  "input.ivu-input[type=\"password\"]"
);

// 4. Fix text input references
c = c.replace(
  "input[type=\"text\"], input:not([type=\"password\"])",
  "input.ivu-input[type=\"text\"]"
);

// 5. Fix login button references
c = c.replace(
  "button:has-text(\"登录\")",
  "button.login-btn"
);

// 6. Reduce waitForTimeout
c = c.replace(/await page\.waitForTimeout\(2000\)/g, 'await page.waitForTimeout(500)');
c = c.replace(/await page\.waitForTimeout\(1000\)/g, 'await page.waitForTimeout(300)');

// 7. Add timeout to waitForLoadState
c = c.replace(
  "await page.waitForLoadState('networkidle')",
  "await page.waitForLoadState('networkidle', { timeout: 10000 })"
);

// 8. Update BASE_URL to point to the correct system
c = c.replace(
  "const BASE_URL = 'http://192.168.80.158:8104';",
  "const BASE_URL = 'http://192.168.80.158:8888';"
);

fs.writeFileSync(p, c, 'utf8');
console.log('Patch applied successfully!');
console.log('New size:', c.length);
