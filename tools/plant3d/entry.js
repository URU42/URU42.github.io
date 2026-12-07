// 랜딩용 3D 설비 장면 묶음의 진입점. 제품(sk-clx-diag-agent) 프런트엔드의 3D 장면 코드를 그대로 가져와 감싼다.
// 빌드 방법은 tools/plant3d/README.md. 결과물은 assets/plant3d/plant3d.js.
import '@app/public/refinery-model.js' // window.refineryModel (공정 배치)
import { PlantScene, watchAssetLoading } from '@app/src/workspace/plant3d-v2/scene.js'

const LAYERS = { process: true, utility: true, drives: true, rack: true, labels: true, flow: true, quality: true, flowColor: true }

// stage: 캔버스가 들어갈 상자, labels: 이름표가 들어갈 상자, onLoading(n): 아직 받고 있는 모형 수, onShow(id): 지금 보는 플랜트('' = 전체)
export function mountPlant({ stage, labels, onLoading, onShow }) {
  const models = window.refineryModel
  let plant = 'CDU', site = true
  const scene = new PlantScene({ container: stage, labelLayer: labels, onPlantPick: id => api.show(id) })
  // 휠은 페이지 스크롤에 양보한다. 돌려 보기(끌기)와 플랜트 고르기만 남긴다.
  scene.controls.enableZoom = false
  labels.removeEventListener('wheel', scene.handlers.labelWheel)
  scene.setLayers(LAYERS)
  const stop = watchAssetLoading(n => onLoading?.(n))
  const api = {
    // id 가 비었으면 다섯 플랜트 전체 보기, 아니면 그 플랜트로 들어간다. 이미 보는 플랜트를 다시 고르면 전체 보기로 돌아간다.
    show(id) {
      if (!id || (!site && id === plant)) { site = true; scene.setSiteView(true); scene.goOverview(); return onShow?.('') }
      site = false
      scene.setSiteView(false)
      if (id !== plant) { plant = id; scene.loadPlant(id, models[id]) }
      scene.goHome()
      onShow?.(id)
    },
    pause: () => scene.pause(),
    resume: () => scene.resume(),
    dispose() { stop(); scene.dispose() },
  }
  scene.setSiteView(true)
  scene.loadPlant(plant, models[plant])
  scene.goOverview(false)
  return api
}
