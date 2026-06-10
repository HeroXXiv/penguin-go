/**
 * 通过微信开发者工具 HTTP V2 接口驱动本地 IDE。
 * 文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/http.html
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const projectPath = process.env.WECHAT_PROJECT ?? frontendRoot;
const port = process.env.WECHAT_DEVTOOLS_PORT ?? '57445';
const baseUrl = `http://127.0.0.1:${port}/v2`;

const COMMANDS = {
  open: '/open',
  preview: '/preview',
  refresh: '/resetfileutils',
  islogin: '/islogin',
};

function usage() {
  console.error(`用法: node scripts/wechat-devtools.mjs <${Object.keys(COMMANDS).join('|')}>`);
  console.error('');
  console.error('环境变量（见仓库根 .env.example，npm scripts 通过 --env-file=../.env 加载）:');
  console.error('  WECHAT_DEVTOOLS_PORT  HTTP 服务端口，默认 57445');
  console.error('  WECHAT_PROJECT        项目绝对路径，默认 frontend/ 目录');
  console.error('  WECHAT_CLI            cli.bat 路径，供手动 CLI 调用');
  console.error('  WECHAT_DEVTOOLS_EXE   可执行文件路径，供手动启动参考');
  process.exit(1);
}

async function request(command) {
  const pathname = COMMANDS[command];
  if (!pathname) {
    usage();
  }

  const params = new URLSearchParams();
  if (command !== 'islogin') {
    params.set('project', projectPath);
  }
  if (command === 'preview') {
    params.set('qr-format', 'base64');
  }

  const url = `${baseUrl}${pathname}?${params.toString()}`;
  console.log(`→ ${url}`);

  const response = await fetch(url);
  const contentType = response.headers.get('content-type') ?? '';

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HTTP ${response.status}: ${body.slice(0, 500)}`);
  }

  if (command === 'islogin') {
    const result = await response.json();
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (command === 'preview' && contentType.includes('json')) {
    const result = await response.json();
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (command === 'preview') {
    const qr = await response.text();
    console.log('预览二维码 (base64，可在浏览器 data URL 中查看):');
    console.log(qr.slice(0, 120) + (qr.length > 120 ? '...' : ''));
    console.log('');
    console.log('完整 base64 已输出；也可在微信开发者工具窗口中查看预览二维码。');
    return;
  }

  const body = await response.text();
  if (body) {
    console.log(body);
  } else {
    console.log(`✓ ${command} 完成`);
  }
}

const command = process.argv[2];
request(command).catch((error) => {
  console.error(`✗ ${error.message}`);
  console.error('');
  console.error('请确认：');
  console.error('  1. 微信开发者工具已启动');
  console.error('  2. 设置 → 安全 → 服务端口已开启');
  console.error(`  3. 端口 ${port} 正确（可通过 WECHAT_DEVTOOLS_PORT 覆盖）`);
  process.exit(1);
});
