# 3D 설비 장면 묶음

랜딩 페이지의 3D 설비 배치 구간은 제품(sk-clx-diag-agent) 프런트엔드의 3D 장면 코드를 그대로 쓴다.
랜딩은 빌드 없는 정적 페이지라서, 장면 코드만 한 번 묶어 결과물을 커밋해 둔다.

- 진입점: `entry.js` (제품의 `src/workspace/plant3d-v2/scene.js` 와 `public/refinery-model.js` 를 가져온다)
- 결과물: `assets/plant3d/plant3d.js`
- 모형: `assets/models-v2/` (제품의 `public/models-v2/` 를 그대로 복사)

## 다시 만들기

제품의 3D 장면이나 모형이 바뀌면 다시 만든다. `<제품>` 은 제품 저장소의 `apps/frontend` 폴더, `<랜딩>` 은 이 저장소다.

```sh
cd <제품>/apps/frontend
npx vite build --config <랜딩>/tools/plant3d/vite.config.mjs
cp -R public/models-v2/. <랜딩>/assets/models-v2/
```

알람 표시는 제품에서 실시간 데이터로 그리는 것이라 랜딩의 장면에는 없다.
