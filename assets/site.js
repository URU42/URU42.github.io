// Being Being 랜딩: 스크롤 연출, 화면 탭, 메뉴 표시. 외부 의존성 없음.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const wide = matchMedia('(min-width: 1101px)')
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const clamp01 = v => Math.min(1, Math.max(0, v)), ease = v => v * v * (3 - 2 * v)
// 넓은 화면에서는 구간을 화면에 붙여 두고 제자리에서 바꾼다. 좁은 화면과 움직임 줄이기에서는 일반 스크롤.
const staged = () => !calm && wide.matches

// 등장: 한 번만
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { rootMargin: '0px 0px -12% 0px' })
$$('.reveal').forEach(el => seen.observe(el))

// 구간(act): 긴 스크롤 길(atrack) 안에 화면 높이의 내용(apin)이 붙어 있다.
// 앞 구간이 끝나는 스크롤 위치에서 다음 구간이 붙도록 CSS 가 화면 높이만큼 겹쳐 놓는다.
const acts = $$('.act').map(el => ({ el, track: $('.atrack', el), pin: $('.apin', el) }))
function actState(a) {
  const last = a === acts[acts.length - 1]
  const range = a.track.offsetHeight - innerHeight
  const fin = innerHeight * .5 / range, fout = last ? 0 : fin // 나타나고 사라지는 데 쓰는 몫(화면 높이 절반만큼의 스크롤)
  const q = clamp01(-a.track.getBoundingClientRect().top / range)
  const v = Math.min(ease(clamp01(q / fin)), fout ? 1 - ease(clamp01((q - 1 + fout) / fout)) : 1)
  return { range, fin, fout, v, inner: clamp01((q - fin) / (1 - fin - fout)) } // inner: 다 보이는 동안의 진행도
}
// 구간 안에서 inner 가 k 인 지점의 스크롤 위치
const actY = (a, k) => { const s = actState(a); return a.track.getBoundingClientRect().top + scrollY + s.range * (s.fin + k * (1 - s.fin - s.fout)) }

// 화면 탭
const captions = {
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
  showLive(tab)
  const [title, text] = captions[tab.id.slice(2)]
  caption.classList.add('swap')
  setTimeout(() => { $('h3', caption).textContent = title; $('p', caption).textContent = text; caption.classList.remove('swap') }, calm ? 0 : 200)
}
// 넓은 화면에서는 캡처 대신 제품의 실제 화면(assets/dashboard-demo, 표본 데이터)을 틀 안에 띄우고, 탭이 바뀌면 그 화면으로 바꾼다.
const panels = $('.panels'), panelsLive = $('.panels-live'), LIVE = { alarms: '#/alarms', equipment: '#/equip', trend: '#/trend' }
function fitPanelsLive() { const k = panels.clientWidth / 1548; panelsLive.style.setProperty('--k', k.toFixed(4)); panelsLive.style.height = Math.ceil(panels.clientHeight / k) + 'px' }
// 뒤로 가기 기록이 쌓이지 않게 replace 로 해시만 바꾼다(같은 문서 안 이동이라 다시 불러오지 않는다)
function showLive(tab) { if (panelsLive.hasAttribute('src')) panelsLive.contentWindow.location.replace(new URL('assets/dashboard-demo/' + LIVE[tab.id.slice(2)], location.href)) }
function loadPanelsLive() {
  if (!wide.matches || panelsLive.hasAttribute('src')) return
  panelsLive.addEventListener('load', () => setTimeout(() => { fitPanelsLive(); panels.classList.add('live'); $('#screens').classList.add('has-live') }, 900), { once: true })
  fitPanelsLive()
  panelsLive.src = 'assets/dashboard-demo/' + LIVE[tabs.find(t => t.getAttribute('aria-selected') === 'true').id.slice(2)]
}
new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) loadPanelsLive() }), { rootMargin: '100% 0px' }).observe($('#screens'))

// 탭은 스크롤 위치가 정한다. 누르면 그 탭 위치로 스크롤해서 같은 길로 바뀐다.
const tabAct = acts.find(a => a.el.id === 'screens'), tabPin = $('.pin')
const tabRoom = () => tabAct.track.offsetHeight - tabPin.offsetHeight, tabTop = () => parseFloat(getComputedStyle(tabPin).top)
let shown = 0
function goTab(i) {
  const k = (i + .5) / tabs.length
  scrollTo(0, staged() ? actY(tabAct, k) : tabAct.track.getBoundingClientRect().top + scrollY - tabTop() + k * tabRoom())
}
function syncTab() {
  const p = staged() ? actState(tabAct).inner : clamp01((tabTop() - tabAct.track.getBoundingClientRect().top) / tabRoom())
  const i = Math.floor(Math.min(.999, p) * tabs.length)
  // 세로 탭의 선: 첫 탭 가운데에서 0, 마지막 탭 가운데에서 1
  tabs[0].parentElement.style.setProperty('--tp', clamp01((p * tabs.length - .5) / (tabs.length - 1)).toFixed(3))
  tabs.forEach((t, n) => t.classList.toggle('done', n < i))
  if (i !== shown) { shown = i; pick(tabs[i], tabs.includes(document.activeElement)) }
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => goTab(i))
  t.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (d) { e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; tabs[n].focus(); goTab(n) }
  })
})

// 첫 화면: 글자는 위로 사라지고, 뒤의 대시보드 창이 올라오며 선명해지고, 수치 카드가 나타난 뒤, 제자리에서 옅어진다
const hero = $('.hero'), copy = $('.hero-copy'), heroBg = $('.hero-bg')
let lift = 0
if (!calm) { document.documentElement.classList.add('motion'); copy.append($('.facts')) }
// 창이 올라갈 거리: 처음 위치(소개 문장 위쪽)에서 상단 메뉴 바로 아래까지
function measureHero() { lift = heroBg.parentElement.offsetTop - parseFloat(getComputedStyle(copy).getPropertyValue('--dock')) }
function syncHero() {
  const p = clamp01(-hero.getBoundingClientRect().top / (hero.offsetHeight - innerHeight))
  const t = ease(clamp01(p / .37)), e = ease(clamp01((p - .055) / .46)), f = ease(clamp01((p - .6) / .2))
  const o = staged() ? 1 - ease(clamp01((p - .9) / .1)) : 1, d = ease(clamp01((p - .42) / .14))
  for (const [k, v] of [['--t', t], ['--e', e], ['--f', f], ['--o', o], ['--d', d]]) copy.style.setProperty(k, v.toFixed(3))
  copy.style.setProperty('--rise', (e * lift).toFixed(1))
  copy.classList.toggle('past', t >= 1)
  copy.classList.toggle('sharp', e >= 1 && o > .5)
}

// 첫 화면의 대시보드: 넓은 화면에서는 캡처 대신 제품의 실제 대시보드 화면(assets/dashboard-demo, 표본 데이터)을 틀 안에 띄운다.
// 좁은 화면에서는 캡처가 그대로 남는다.
const heroLive = $('.hero-live')
function fitHeroLive() { const k = heroBg.clientWidth / 1548; heroLive.style.setProperty('--k', k.toFixed(4)); heroLive.style.height = Math.ceil(heroBg.clientHeight / k) + 'px' }
function loadHeroLive() {
  if (!wide.matches || heroLive.hasAttribute('src')) return
  heroLive.addEventListener('load', () => setTimeout(() => { heroBg.classList.add('live'); copy.classList.add('has-live') }, 900), { once: true })
  fitHeroLive()
  heroLive.src = 'assets/dashboard-demo/'
}
addEventListener('load', () => setTimeout(loadHeroLive, 500))

// 첫 화면의 아래 화살표: 대시보드가 다 올라와 제목이 보이는 지점으로 내려간다. 움직임 줄이기에서는 다음 구간으로.
$('.scroll-cue').addEventListener('click', () => calm ? $('#flow').scrollIntoView() : scrollTo(0, (hero.offsetHeight - innerHeight) * .6))

// 구간마다 보이는 정도(--v)를 정하고, 메뉴에 지금 구간을 표시한다. 흐름 구간은 카드를 왼쪽에서 한 장씩(--c) 채운다.
const links = $$('.island a'), cards = $$('.steps .card')
const arch = $('.arch'), parts = [...arch.children, $('#stack .note')] // Frontend, 연결, Backend, 연결, AI, 안내
const closing = [$('.close .box'), ...$('.close .box').children] // 상자, 제목, 문장, 버튼
function syncActs() {
  const on = staged()
  let now = null
  for (const a of acts) {
    if (!on) { a.pin.style.removeProperty('--v'); a.el.classList.add('live'); continue }
    const s = actState(a)
    a.pin.style.setProperty('--v', s.v.toFixed(3)); a.el.classList.toggle('live', s.v > .4)
    if (s.v > .4) now = a
    if (a.el.id === 'flow') cards.forEach((c, i) => c.style.setProperty('--c', ease(clamp01((s.inner - i * .24) / .2)).toFixed(3)))
    if (a.el.classList.contains('close')) closing.forEach((el, i) => el.style.setProperty('--c', ease(clamp01((s.inner - i * .2) / .2)).toFixed(3)))
    if (a.el.id === 'stack') {
      parts.forEach((el, i) => el.style.setProperty('--c', ease(clamp01((s.inner - i * .15) / .14)).toFixed(3)))
      arch.style.setProperty('--line', clamp01((s.inner - .1) / .5).toFixed(3))
    }
  }
  if (!on) { [...cards, ...parts, ...closing].forEach(c => c.style.setProperty('--c', '1')); arch.style.setProperty('--line', '1'); now = [...acts].reverse().find(a => a.el.getBoundingClientRect().top < innerHeight * .45) }
  links.forEach(l => l.classList.toggle('current', !!now && l.getAttribute('href') === '#' + now.el.id))
}
// 붙여 둔 구간은 맨 앞이 아직 안 보이는 지점이라, 메뉴와 버튼은 내용이 다 보이는 지점으로 보낸다
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]')
  // #top 은 화면에 고정된 상단 메뉴라서 브라우저가 스크롤하지 않는다. 직접 맨 위로 보낸다.
  if (link?.getAttribute('href') === '#top') { e.preventDefault(); return scrollTo(0, 0) }
  const a = link && staged() && acts.find(x => x.el.id && '#' + x.el.id === link.getAttribute('href'))
  if (a) { e.preventDefault(); scrollTo(0, actY(a, 0) + 2) }
})

// 3D 설비 장면: 넓은 화면에서 구간이 가까워지면 제품의 실제 장면(assets/plant3d)을 불러와 캡처 위에 올린다.
// 좁은 화면이거나 WebGL 을 못 쓰면 캡처가 그대로 남는다.
const p3box = $('#plant .scene'), p3status = $('.p3-status'), plantButtons = $$('.plants button')
let p3 = null, p3asked = false
async function loadPlant3d() {
  if (p3asked || !wide.matches) return
  p3asked = true
  p3status.textContent = '3D 장면을 불러오는 중'
  try {
    const { mountPlant } = await import('./plant3d/plant3d.js') // 이 파일(assets/site.js) 기준 경로
    let busy = false
    p3 = mountPlant({
      stage: $('.p3-stage'), labels: $('.p3-labels'),
      // 모형을 다 받으면(받기 시작한 뒤 0 이 되면) 캡처 위로 보여 준다
      onLoading: n => { if (n) busy = true; else if (busy) { p3status.textContent = ''; p3box.classList.add('live'); $('#plant').classList.add('scene-live') } },
      onShow: id => plantButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.plant === id)),
    })
    plantButtons.forEach(b => { b.disabled = false; b.addEventListener('click', () => p3.show(b.dataset.plant)) })
  } catch (err) { p3status.textContent = ''; console.warn('3D 장면을 시작하지 못해 캡처를 그대로 둡니다.', err) }
}
// 구간이 한 화면 앞까지 오면 불러오기 시작하고, 화면에 없을 때는 그리기를 멈춘다
new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) loadPlant3d() }), { rootMargin: '100% 0px' }).observe($('#plant'))
new IntersectionObserver(es => es.forEach(e => { if (p3) e.isIntersecting ? p3.resume() : p3.pause() })).observe(p3box)

const bar = $('.top'), scene = $('.scene-img img')
let queued = false
function frame() {
  queued = false
  bar.classList.toggle('scrolled', scrollY > 24)
  if (!calm) syncHero()
  syncActs(); syncTab()
  if (calm) return
  // 3D 장면은 천천히 물러난다
  const vh = innerHeight, s = scene.parentElement.getBoundingClientRect()
  scene.style.setProperty('--zoom', clamp01((vh - s.top) / (vh + s.height)).toFixed(3))
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame) } }, { passive: true })
addEventListener('resize', () => { if (!calm) measureHero(); fitHeroLive(); fitPanelsLive(); frame() })
if (!calm) measureHero()
frame()
