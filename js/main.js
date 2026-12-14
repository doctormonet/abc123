// 모바일 메뉴 토글
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // 로스팅 레벨 슬라이더 (roasting.html)
  const range = document.getElementById('roastRange');
  if (range) {
    const levels = [
      { name: '라이트 로스트', alias: '시나몬 · 라이트', temp: '약 196~205℃ (1차 크랙 직후)', color: '#b07a45',
        desc: '원두 본연의 꽃·과일 향과 밝은 산미가 가장 잘 살아 있습니다. 핸드드립으로 산지의 개성을 맛보기 좋습니다.',
        acid: 90, body: 30, bitter: 15 },
      { name: '미디엄 로스트', alias: '하이 · 시티', temp: '약 210~220℃', color: '#8a5a32',
        desc: '산미와 단맛의 균형이 좋고 캐러멜·견과류 향이 올라옵니다. 가장 무난하게 즐기는 단계입니다.',
        acid: 65, body: 55, bitter: 35 },
      { name: '미디엄 다크', alias: '풀시티', temp: '약 225℃ 전후 (2차 크랙 시작)', color: '#5e3a1f',
        desc: '초콜릿 같은 단맛과 묵직한 바디감이 중심이 됩니다. 에스프레소와 라테 베이스로 많이 쓰입니다.',
        acid: 40, body: 75, bitter: 60 },
      { name: '다크 로스트', alias: '프렌치 · 이탈리안', temp: '약 230~240℃', color: '#33200f',
        desc: '표면에 오일이 배어 나오고 스모키한 쌉쌀함이 강합니다. 산미는 거의 남지 않습니다.',
        acid: 15, body: 85, bitter: 90 }
    ];
    const $ = id => document.getElementById(id);
    const render = () => {
      const l = levels[range.value];
      $('roastName').textContent = l.name;
      $('roastAlias').textContent = l.alias;
      $('roastTemp').textContent = l.temp;
      $('roastDesc').textContent = l.desc;
      $('bean').style.setProperty('--roast', l.color);
      $('mAcid').style.width = l.acid + '%';
      $('mBody').style.width = l.body + '%';
      $('mBitter').style.width = l.bitter + '%';
    };
    range.addEventListener('input', render);
    render();
  }

  // 산지 필터 (origins.html)
  const filterBtns = document.querySelectorAll('.filters button');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const f = btn.dataset.filter;
      document.querySelectorAll('.origin-card').forEach(card => {
        card.classList.toggle('hide', f !== 'all' && card.dataset.region !== f);
      });
    });
  });
});
