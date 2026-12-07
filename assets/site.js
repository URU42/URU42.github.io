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
// 탭은 스크롤 위치가 정한다. 누르면 그 탭 구간으로 스크롤해서 같은 길로 바뀐다.
const track = $('.track'), pin = $('.pin')
const pinTop = () => parseFloat(getComputedStyle(pin).top)
let shown = 0
const room = () => track.offsetHeight - pin.offsetHeight
const goTab = i => scrollTo(0, track.getBoundingClientRect().top + scrollY - pinTop() + (i + .5) / tabs.length * room())
function syncTab() {
  const p = Math.min(.999, Math.max(0, (pinTop() - track.getBoundingClientRect().top) / room()))
  const i = Math.floor(p * tabs.length)
  if (i !== shown) { shown = i; pick(tabs[i], tabs.includes(document.activeElement)) }
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => goTab(i))
  t.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; tabs[n].focus(); goTab(n) }
  })
})

// 첫 화면 스크롤 연출: 글자는 위로 사라지고, 뒤의 대시보드 창이 올라오며 선명해지고, 이어서 수치 카드가 나타난다
const hero = $('.hero'), copy = $('.hero-copy'), heroBg = $('.hero-bg'), wide = matchMedia('(min-width: 1101px)')
const clamp01 = v => Math.min(1, Math.max(0, v)), ease = v => v * v * (3 - 2 * v)
let lift = 0
if (!calm) { document.documentElement.classList.add('motion'); copy.append($('.facts')) }
// 창이 올라갈 거리: 처음 위치(소개 문장 위쪽)에서 상단 메뉴 바로 아래까지
function measureHero() { lift = heroBg.parentElement.offsetTop - parseFloat(getComputedStyle(copy).getPropertyValue('--dock')) }
function syncHero() {
  const p = clamp01(-hero.getBoundingClientRect().top / (hero.offsetHeight - innerHeight))
  const t = ease(clamp01(p / .37)), e = ease(clamp01((p - .055) / .46)), f = ease(clamp01((p - .6) / .2))
  // 넓은 화면에서는 끝에서 제자리에서 옅어지고, 이어서 흐름 구간의 글자가 같은 자리에 나타난다
  copy.style.setProperty('--o', wide.matches ? (1 - ease(clamp01((p - .9) / .1))).toFixed(3) : '1')
  copy.style.setProperty('--t', t.toFixed(3)); copy.style.setProperty('--e', e.toFixed(3)); copy.style.setProperty('--f', f.toFixed(3)); copy.style.setProperty('--rise', (e * lift).toFixed(1))
  copy.classList.toggle('past', t >= 1)
}

// 흐름 구간: 넓은 화면에서는 스크롤한 만큼 카드가 왼쪽에서 한 장씩 들어와 네 장을 채운다
const ftrack = $('.ftrack'), fpin = $('.fpin'), cards = $$('.steps .card')
function syncFlow() {
  const on = wide.matches
  const q = on ? clamp01((parseFloat(getComputedStyle(fpin).top) - ftrack.getBoundingClientRect().top) / (ftrack.offsetHeight - fpin.offsetHeight)) : 1
  const raw = (parseFloat(getComputedStyle(fpin).top) - ftrack.getBoundingClientRect().top) / (ftrack.offsetHeight - fpin.offsetHeight)
  ftrack.parentElement.classList.toggle('live', !on || raw >= 0)
  $('.head', fpin).style.setProperty('--h', on ? ease(clamp01(q / .07)).toFixed(3) : '1')
  cards.forEach((c, i) => c.style.setProperty('--c', on ? ease(clamp01((q - .1 - i * .21) / .19)).toFixed(3) : '1'))
}

// 스크롤: 3D 장면은 천천히 물러난다
const bar = $(".top"), scene = $('.scene-img img')
let queued = false
function frame() {
  queued = false
  bar.classList.toggle('scrolled', scrollY > 24)
  syncTab()
  if (calm) return
  syncHero(); syncFlow()
  const vh = innerHeight
  const s = scene.parentElement.getBoundingClientRect()
  scene.style.setProperty('--zoom', Math.min(1, Math.max(0, (vh - s.top) / (vh + s.height))).toFixed(3))
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame) } }, { passive: true })
addEventListener('resize', () => { if (!calm) measureHero(); frame() })
if (!calm) measureHero()
frame()
