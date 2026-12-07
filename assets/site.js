// Being Being 랜딩: 등장, 화면 탭, 스크롤에 따른 기울기. 외부 의존성 없음.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]

// 등장: 한 번만
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { rootMargin: '0px 0px -12% 0px' })
$$('.reveal').forEach(el => seen.observe(el))

// 메뉴: 지금 보고 있는 구간 표시
const links = $$('.island a'), sections = links.map(a => $(a.getAttribute('href')))
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('current', a.getAttribute('href') === '#' + e.target.id))
}), { rootMargin: '-40% 0px -55% 0px' })
sections.forEach(s => spy.observe(s))

// 화면 탭 (좌우 화살표로도 이동)
const captions = {
  dashboard: ['공정 흐름 위에서 보는 알람', '공장별 공정 흐름도에 알람이 난 설비와 영향 범위를 표시하고, 전체 설비 상태와 최근 7일 알람 현황을 함께 봅니다.'],
  alarms: ['우선순위 순으로 정리된 알람', '공장, 설비, 처리 상태로 걸러 봅니다. 줄마다 어떤 태그가 어떤 규칙에 걸렸는지 적혀 있습니다.'],
  equipment: ['설비 52대를 한곳에서', '설비의 유형, 소속, 센서 태그, 알람 상태를 찾아보고 트렌드와 실시간 알람으로 바로 넘어갑니다.'],
  trend: ['여러 태그를 한 차트에', '한 설비의 태그들을 겹쳐 놓고 기간과 알람 구간을 골라 비교합니다.'],
}
const tabs = $$('[role=tab]'), caption = $('#caption')
function pick(tab, focus) {
  tabs.forEach(t => {
    const on = t === tab, panel = $('#' + t.getAttribute('aria-controls'))
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1
    panel.hidden = !on; panel.classList.toggle('on', on)
  })
  if (focus) tab.focus()
  const [title, text] = captions[tab.id.slice(2)]
  caption.classList.add('swap')
  setTimeout(() => { $('h3', caption).textContent = title; $('p', caption).textContent = text; caption.classList.remove('swap') }, calm ? 0 : 200)
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t))
  t.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true) }
  })
})

// 스크롤: 첫 화면 캡처는 눕혀 있다가 일어서고, 3D 장면은 천천히 물러난다
const bar = $(".top"), shot = $('#heroShot'), scene = $('.scene-img img')
let queued = false
function frame() {
  queued = false
  bar.classList.toggle('scrolled', scrollY > 24)
  if (calm) return
  const vh = innerHeight, r = shot.getBoundingClientRect()
  shot.style.setProperty('--tilt', Math.min(1, Math.max(0, (r.top - vh * .12) / (vh * .7))).toFixed(3))
  const s = scene.parentElement.getBoundingClientRect()
  scene.style.setProperty('--zoom', Math.min(1, Math.max(0, (vh - s.top) / (vh + s.height))).toFixed(3))
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame) } }, { passive: true })
addEventListener('resize', frame)
frame()
