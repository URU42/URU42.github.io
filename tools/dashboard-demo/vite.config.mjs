// 랜딩용 제품 화면 데모 빌드 설정. 제품 프런트엔드 폴더에서 실행한다(vue·tailwind 등을 그쪽 node_modules 에서 찾는다).
// 이 저장소에는 node_modules 가 없어서 플러그인을 제품 폴더에서 직접 불러온다.
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const here = fileURLToPath(new URL('.', import.meta.url))
const app = process.cwd() // 제품의 apps/frontend
const site = resolve(here, '../..')

async function fromApp(name) {
  const dir = resolve(app, 'node_modules', name), pkg = JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8'))
  const entry = pkg.exports?.['.']?.import ?? pkg.exports?.['.']?.default ?? pkg.module ?? pkg.main
  const mod = await import(pathToFileURL(resolve(dir, typeof entry === 'string' ? entry : entry.default)).href)
  return mod.default ?? mod
}

// 서버 데이터를 받던 제품 모듈을 표본 모듈로 바꿔 끼운다. 모듈마다 고른 이유는 README.md 에 있다.
const SWAPS = {
  'src/api/http.js': 'mocks/http.js',
  'src/stores/ae-alarm-snapshots.js': 'mocks/ae-alarm-snapshots.js',
  'src/stores/live-alarms.js': 'mocks/live-alarms.js',
  'src/workspace/store.js': 'mocks/store.js',
  'src/workspace/team-handlings.js': 'mocks/team-handlings.js',
  'src/api/sensor-data.js': 'mocks/sensor-data.js',
  'src/api/history.js': 'mocks/history.js',
  'src/workspace/AnalysisTools.vue': 'mocks/AnalysisTools.js',
}
function swap() {
  const map = new Map(Object.entries(SWAPS).map(([from, to]) => [resolve(app, from), resolve(here, to)]))
  return {
    name: 'demo-swap', enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!importer) return null
      // 이 폴더의 파일이 쓰는 패키지(vue 등)는 제품 폴더 기준으로 찾는다.
      const from = importer.startsWith(here) && !/^[./]|^@app\//.test(source) ? resolve(app, 'src/main.js') : importer
      const found = await this.resolve(source, from, { ...options, skipSelf: true })
      const mock = found && map.get(found.id.split('?')[0])
      return mock && !importer.startsWith(resolve(here, 'mocks')) ? mock : found
    },
  }
}

export default async () => ({
  root: app,
  base: '/assets/dashboard-demo/',
  publicDir: false,
  plugins: [swap(), (await fromApp('@vitejs/plugin-vue'))(), (await fromApp('@tailwindcss/vite'))()],
  resolve: { alias: { '@app': app } },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: resolve(site, 'assets/dashboard-demo'),
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: { entry: resolve(here, 'main.js'), formats: ['es'], fileName: () => 'demo.js', cssFileName: 'demo' },
  },
})
