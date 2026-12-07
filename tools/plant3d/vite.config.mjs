// 랜딩용 3D 장면 묶음 빌드 설정. 제품 프런트엔드 폴더에서 실행한다(three.js 를 그쪽 node_modules 에서 찾는다).
// 이 저장소에는 vite 가 없어서 defineConfig 를 가져오지 않고 설정 객체만 내보낸다.
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const here = fileURLToPath(new URL('.', import.meta.url))
const app = process.cwd() // 제품의 apps/frontend
const site = resolve(here, '../..')

export default {
  root: app,
  base: '/assets/', // 장면 코드가 모형을 `${BASE_URL}models-v2/…` 에서 받는다 → /assets/models-v2/
  publicDir: false,
  resolve: { alias: { '@app': app } },
  build: {
    outDir: resolve(site, 'assets/plant3d'),
    emptyOutDir: false,
    lib: { entry: resolve(here, 'entry.js'), formats: ['es'], fileName: () => 'plant3d.js' },
  },
}
