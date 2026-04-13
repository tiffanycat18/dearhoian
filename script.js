const LETTERS = [
  {
    id: 1,
    type: 'historical',
    sender: 'Nguyen Du',
    year: '1813',
    subject: 'On passing through the ancient port',
    teaser: 'To the town that outlasted empires…',
    scene: 'river-dawn',
    modalImage: 'images/hoian1.jpg',
    stampImage: 'images/stamp1.jpg',
    sealImage: 'images/seal1.png',

    text: `I have passed through many towns that have forgotten what they were. Hội An has not. Even the dust here seems arranged with intention, it settles on the same windowsills where Dutch merchants once rested their elbows, watching the same river carry goods they could not name.

I stayed one night, then another, then a third. The landlady did not ask why. She brought rice and a single lantern and left me to the sounds of the canal.

What astonishes me is not the beauty; I have seen beauty. What astonishes me is the patience. This town has waited through every dynasty. It will wait through mine.`,
    closing: 'With reverence for the river and all who have crossed it,',
    signature: 'Nguyen Du'
  },
  {
    id: 2,
    type: 'yours',
    sender: 'A visitor',
    year: 'two years ago',
    subject: 'The tailor on Le Loi',
    teaser: 'I left the measurements behind and never came back…',
    scene: 'tailor-shop',
    modalImage: 'images/hoian2.jpg',
    stampImage: 'images/stamp2.jpg',
    sealImage: 'images/seal2.png',

    text: `You measured my shoulders and wrote something in Vietnamese in a small notebook. You said the shirt would be ready by Thursday. I said I would come Thursday.

I did not come Thursday. I came Friday, already late for my bus. You had finished it. You wrapped it in paper without saying anything about the day.

I wore it to a wedding six months later and someone asked where it was from. I said Hoi An They said, how lucky. I said, yes.

I still have the shirt. I still feel bad about Thursday.`,
    closing: 'Still meaning to apologise,',
    signature: 'A visitor who catches Thursday flights'
  },
  {
    id: 3,
    type: 'anonymous',
    sender: 'Unknown',
    year: 'undated',
    subject: 'Found tucked inside a lantern',
    teaser: 'This letter was found folded inside a paper lantern floating on the Thu Bon…',
    scene: 'lantern-night',
    modalImage: 'images/hoian3.jpg',
    stampImage: 'images/stamp3.jpg',
    sealImage: 'images/seal3.png',

    text: `The river is not moving the way I expected. I expected urgency. It moves like a person who has given up hurrying because everything eventually arrives.

I have been sitting on the Bạch Đằng embankment for two hours. A woman sold me sugar cane juice without looking at me. Two children are chasing a dog between the parked motorbikes. A man is sleeping in a plastic chair outside a closed shop.

Nobody is performing their town for me. That is the thing. They are just living inside it and I happen to be here.

I did not expect to feel this particular kind of loneliness. Not bad loneliness. The kind that means you are awake.`,
    closing: '—',
    signature: ''
  },
  {
    id: 4,
    type: 'historical',
    sender: 'A Fujian merchant',
    year: 'circa 1690',
    subject: 'To my brother in Quanzhou',
    teaser: 'The silk roads end here, where the land meets the water…',
    scene: 'trade-port',
    modalImage: 'images/hoian4.jpg',
    stampImage: 'images/stamp4.jpg',
    sealImage: 'images/seal4.png',

    text: `Brother, I write from the trading house on the street we have named for our home province. Thirty-two of us now, and the town receives us as it receives all people: with business first, then curiosity, then a kind of warmth that comes from having been visited by strangers for a very long time.

The silk moves well here. The pepper market is reliable. What I did not expect is that I would begin to feel, after two monsoons, that this place is mine also. The well water, the way the shutters are built to catch the breeze, the smell before rain.

I have started to learn a few words. The landlord's daughter laughs when I use them wrongly. She is teaching me the right ones.

Tell mother I have not forgotten where I am from. But I understand now how a person can belong in two places.`,
    closing: 'Your brother who has stayed too long and does not regret it,',
    signature: 'Lin'
  },
  {
    id: 5,
    type: 'yours',
    sender: 'You, the child',
    year: 'a childhood',
    subject: 'What I remember from the lantern festival',
    teaser: 'I was eight and the whole river was on fire with light…',
    scene: 'festival',
    modalImage: 'images/hoian5.jpg',
    stampImage: 'images/stamp5.jpg',
    sealImage: 'images/seal5.png',

    text: `I don't remember the name of the festival. I remember my grandmother holding my hand so tightly it almost hurt. I remember the lanterns, not floating, exactly, but moving in a way that was more like breathing than drifting.

Someone put a lantern in my hands and told me to make a wish. I couldn't think of one fast enough. The lantern left without my wish in it. I cried a little, which embarrassed me, so I cried facing away from everyone.

Later I asked my grandmother if the lanterns reached somewhere. She said: where do you think?

I am still thinking about that.`,
    closing: 'With a wish that was late but still meant,',
    signature: 'Someone who still watches lanterns leave'
  },
  {
    id: 6,
    type: 'anonymous',
    sender: 'Unknown',
    year: 'this morning',
    subject: 'Left at the Tran Phu well',
    teaser: 'I came back to return something I took without meaning to…',
    scene: 'morning-street',
    modalImage: 'images/hoian6.jpg',
    stampImage: 'images/stamp6.jpg',
    sealImage: 'images/seal6.png',

    text: `The stone. I took a small smooth stone from the edge of the ancient well on Tran Phu Street. I didn't mean to steal it; I was holding it while I read the plaque and then I just kept walking and it was in my pocket.

That was seven years ago. The stone has been on my desk through two apartments and three jobs. It is unremarkable: grey, egg-shaped, the size of a fifty-cent piece.

I have come back to return it. The well is still there. I stood at it for ten minutes this morning. I could not bring myself to drop the stone in. It seemed violent somehow, after all this time.

So I am writing this instead. Consider the stone returned in spirit. I will keep it a little longer.`,
    closing: '—',
    signature: 'The person with the stone'
  },
  {
    id: 7,
    type: 'historical',
    sender: 'A Japanese bridge-builder',
    year: 'circa 1593',
    subject: 'On the completion of the bridge',
    teaser: 'We built it so the two halves of the town could speak to each other…',
    scene: 'bridge',
    modalImage: 'images/hoian7.jpg',
    stampImage: 'images/stamp7.jpg',
    sealImage: 'images/seal7.png',

    text: `The bridge is finished. It took longer than planned because we disagreed on the curve of the arch. I wanted it steeper, to honour the way bridges are made at home. The foreman said flatter, because of the floods. The foreman was correct.

We have placed stone dogs and monkeys at the entrances. The dogs because the bridge was begun in the year of the dog. The monkeys because it was finished in the year of the monkey. This pleases me. A bridge should remember its own birth.

The Vietnamese quarter is on one side. Our quarter on the other. The bridge is for both. I have watched people cross it already: slowly, as if testing whether it will hold them. It will hold them.

I do not know how long a bridge made of wood can last. I hope longer than I can imagine.`,
    closing: 'With the satisfaction of a thing completed,',
    signature: 'A carpenter from Nagasaki whose name the bridge remembers for him'
  },
  {
    id: 8,
    type: 'yours',
    sender: 'A visitor',
    year: 'last spring',
    subject: 'The room above the silk shop',
    teaser: 'I calculated how much money I would need to stay another three months…',
    scene: 'room-above',
    modalImage: 'images/hoian8.jpg',
    stampImage: 'images/stamp8.jpg',
    sealImage: 'images/seal8.png',

    text: `I sat on the bed in the room above the silk shop on Nguyễn Thái Học and did the calculation. Rent: manageable. Food: cheap. Flights home: existentially complicated.

The woman who owned the room had a daughter who practised flute every evening at six. The flute was slightly out of tune in a way that, by the third evening, I had stopped noticing and started anticipating.

I didn't stay. I had a job beginning. I had a life that had been carefully arranged to begin on a specific date. The room above the silk shop was not in the arrangement.

Some days I think: the arrangement was the wrong shape. I had been shaped by the place I was supposed to return to, not by wherever I actually wanted to be.

The flute was probably back in tune by now. Or the girl grew up. Either way.`,
    closing: 'From a careful distance,',
    signature: 'The one who chose the arrangement'
  }
];

let currentIndex = 0;

const TYPE_STYLES = {
  yours: {
    bg: '#f9f7f0',
    bg2: '#f8f4e4ff',
    seal: '#d83a25'
  },
  historical: {
    bg: '#f9f7f0',
    bg2: '#f8f4e4ff',
    seal: '#d83a25'
  },
  anonymous: {
    bg: '#f9f7f0',
    bg2: '#f8f4e4ff',
    seal: '#d83a25'
  }
};

const SCENES = {
  'river-dawn': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#1a2a3a"/>
    <rect y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="#0f1e2e"/>
    ${[...Array(6)].map((_, i) => `<ellipse cx="${30 + i * 50}" cy="${h * 0.57}" rx="${15 + i * 5}" ry="3" fill="#c8922a" opacity="${0.3 + i * 0.05}"/>`).join('')}
    ${[...Array(8)].map((_, i) => `<rect x="${i * (w / 8)}" y="${h * 0.2 + Math.sin(i) * 20}" width="${w / 9}" height="${h * 0.38}" fill="#0a0e14" rx="2"/>`).join('')}
    <rect x="0" y="${h * 0.55}" width="${w}" height="2" fill="#c8922a" opacity="0.4"/>
    ${[...Array(12)].map(() => `<circle cx="${Math.random() * w}" cy="${Math.random() * h * 0.18 + 10}" r="1" fill="white" opacity="${0.4 + Math.random() * 0.6}"/>`).join('')}
    <ellipse cx="${w * 0.72}" cy="${h * 0.15}" rx="18" ry="17" fill="#f0e4a8" opacity="0.9"/>
  </svg>`,

  'tailor-shop': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#e8dcc8"/>
    <rect x="0" y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="#d4c4a8"/>
    ${[...Array(5)].map((_, i) => `<rect x="${i * 50}" y="0" width="40" height="${h * 0.62}" fill="${i % 2 ? '#2a4a7a' : '#9b2a1a'}" opacity="${0.15 + i * 0.03}"/>`).join('')}
    <rect x="${w * 0.35}" y="${h * 0.1}" width="${w * 0.3}" height="${h * 0.55}" fill="#f4ede0" rx="2"/>
    <line x1="${w * 0.35}" y1="${h * 0.62}" x2="${w * 0.65}" y2="${h * 0.62}" stroke="#b8922a" stroke-width="1.5"/>
    <ellipse cx="${w * 0.5}" cy="${h * 0.72}" rx="30" ry="8" fill="#2a2018" opacity="0.15"/>
  </svg>`,

  'lantern-night': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#0a0810"/>
    <rect y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="#060610"/>
    ${[...Array(6)].map((_, i) => [
      `<ellipse cx="${60 + i * 45}" cy="${20 + (i % 3) * 30}" rx="10" ry="14" fill="${['#c8692a', '#c8922a', '#2a7a9b', '#9b2a6a', '#2a9b5a', '#c8692a'][i]}" opacity="0.9"/>`,
      `<ellipse cx="${60 + i * 45}" cy="${20 + (i % 3) * 30}" rx="7" ry="10" fill="${['#f5a878', '#f5d878', '#78c8e8', '#e878b8', '#78e8a8', '#f5a878'][i]}" opacity="0.6"/>`,
      `<line x1="${60 + i * 45}" y1="${20 + (i % 3) * 30 - 14}" x2="${60 + i * 45}" y2="${20 + (i % 3) * 30 - 22}" stroke="#888" stroke-width="1" opacity="0.5"/>`
    ].join('')).join('')}
    ${[...Array(8)].map((_, i) => `<rect x="${i * (w / 8)}" y="${h * 0.3 + Math.cos(i) * 15}" width="${w / 9 - 2}" height="${h * 0.33}" fill="#080810" rx="1" opacity="0.9"/>`).join('')}
    <rect y="${h * 0.6}" width="${w}" height="2" fill="#1a1428" opacity="0.8"/>
    ${[...Array(5)].map((_, i) => `<ellipse cx="${40 + i * 55}" cy="${h * 0.62 + Math.sin(i) * 4}" rx="${12 + i * 3}" ry="3" fill="${['#c8692a', '#c8922a', '#9b2a6a', '#2a7a9b', '#2a9b5a'][i]}" opacity="0.25"/>`).join('')}
  </svg>`,

  'trade-port': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#b8d4c8"/>
    <rect y="${h * 0.5}" width="${w}" height="${h * 0.5}" fill="#7aaac0"/>
    ${[...Array(6)].map((_, i) => `<rect x="${20 + i * 48}" y="${h * 0.05}" width="36" height="${h * 0.48}" fill="#d4c8a8" rx="2" opacity="${0.6 + i * 0.06}"/>`).join('')}
    ${[...Array(3)].map((_, i) => `<polygon points="${80 + i * 100},${h * 0.52} ${80 + i * 100 + 14},${h * 0.72} ${80 + i * 100 - 14},${h * 0.72}" fill="#d4b878" opacity="0.8"/>`).join('')}
    <rect x="0" y="${h * 0.5}" width="${w}" height="3" fill="#5a8aaa"/>
    ${[...Array(10)].map((_, i) => `<line x1="${i * (w / 10) + Math.sin(i) * 8}" y1="${h * 0.52}" x2="${i * (w / 10) + 10}" y2="${h * 0.6}" stroke="#3a6a8a" stroke-width="0.8" opacity="0.5"/>`).join('')}
  </svg>`,

  'festival': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#0a0618"/>
    <rect y="${h * 0.65}" width="${w}" height="${h * 0.35}" fill="#080415"/>
    ${[...Array(14)].map((_, i) => `<ellipse cx="${20 + i * (w / 14)}" cy="${20 + Math.sin(i * 1.3) * 35 + (i % 3) * 18}" rx="9" ry="12" fill="${['#c8692a', '#c8922a', '#9b2a6a', '#2a9b5a', '#c8922a', '#2a7a9b'][i % 6]}" opacity="${0.75 + (i % 3) * 0.08}"/>`).join('')}
    ${[...Array(8)].map((_, i) => `<rect x="${i * (w / 8)}" y="${h * 0.38}" width="${w / 9 - 2}" height="${h * 0.3}" fill="#050315" rx="1"/>`).join('')}
    <rect y="${h * 0.65}" width="${w}" height="2" fill="#1a0a2a" opacity="0.8"/>
    ${[...Array(14)].map((_, i) => `<ellipse cx="${20 + i * (w / 14)}" cy="${h * 0.68 + Math.sin(i) * 5}" rx="8" ry="2" fill="${['#c8692a', '#c8922a', '#9b2a6a', '#2a9b5a', '#c8922a', '#2a7a9b'][i % 6]}" opacity="0.22"/>`).join('')}
    ${[...Array(20)].map(() => `<circle cx="${Math.random() * w}" cy="${Math.random() * h * 0.35 + 5}" r="${0.8 + Math.random()}" fill="white" opacity="${0.3 + Math.random() * 0.6}"/>`).join('')}
  </svg>`,

  'morning-street': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#e8d8c0"/>
    <rect y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="#c8b898"/>
    ${[...Array(7)].map((_, i) => `<rect x="${i * (w / 7)}" y="0" width="${w / 8}" height="${h * 0.58}" fill="${i % 2 ? '#a8b8a0' : '#b8c8b8'}" rx="2" opacity="0.7"/>`).join('')}
    <rect x="${w * 0.38}" y="${h * 0.58}" width="${w * 0.24}" height="${h * 0.42}" fill="#b8a888" rx="1"/>
    <ellipse cx="${w * 0.5}" cy="${h * 0.58}" rx="${w * 0.12}" ry="4" fill="#8a7858" opacity="0.2"/>
    ${[...Array(3)].map((_, i) => `<circle cx="${80 + i * 90}" cy="${h * 0.1 + i * 5}" r="14" fill="#f0e4a0" opacity="${0.12 + i * 0.04}"/>`).join('')}
    <rect x="0" y="${h * 0.55}" width="${w}" height="2" fill="#a89878" opacity="0.5"/>
  </svg>`,

  'bridge': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#c8d8e0"/>
    <rect y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="#8ab4c8"/>
    <rect x="${w * 0.1}" y="${h * 0.25}" width="${w * 0.8}" height="${h * 0.38}" fill="#d4b888" rx="2"/>
    <path d="M${w * 0.1},${h * 0.25} Q${w * 0.5},${h * 0.08} ${w * 0.9},${h * 0.25}" fill="none" stroke="#b89868" stroke-width="3"/>
    <rect x="${w * 0.08}" y="${h * 0.58}" width="${w * 0.84}" height="${h * 0.05}" fill="#a88858"/>
    ${[...Array(8)].map((_, i) => `<rect x="${w * 0.12 + i * (w * 0.72 / 8)}" y="${h * 0.28}" width="${w * 0.06}" height="${h * 0.32}" fill="#c8a868" opacity="0.6"/>`).join('')}
    <rect y="${h * 0.6}" width="${w}" height="2" fill="#5a8aaa"/>
    ${[...Array(5)].map((_, i) => `<ellipse cx="${60 + i * 70}" cy="${h * 0.63}" rx="${20 + i * 5}" ry="4" fill="#d4b888" opacity="0.2"/>`).join('')}
    <rect x="${w * 0.44}" y="${h * 0.14}" width="${w * 0.12}" height="${h * 0.14}" fill="#c8692a" opacity="0.7" rx="2"/>
  </svg>`,

  'room-above': (w, h) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${w}" height="${h}" fill="#f0e4cc"/>
    <rect x="${w * 0.1}" y="${h * 0.08}" width="${w * 0.38}" height="${h * 0.55}" fill="#e8d8b8" rx="2"/>
    <rect x="${w * 0.15}" y="${h * 0.13}" width="${w * 0.12}" height="${h * 0.18}" fill="#b8d4e8" rx="1" opacity="0.8"/>
    <rect x="${w * 0.32}" y="${h * 0.13}" width="${w * 0.12}" height="${h * 0.18}" fill="#b8d4e8" rx="1" opacity="0.8"/>
    <rect x="${w * 0.15}" y="${h * 0.38}" width="${w * 0.28}" height="${h * 0.25}" fill="#c8b898" rx="1"/>
    <rect x="${w * 0.55}" y="0" width="${w * 0.45}" height="${h}" fill="#c8d8c8" opacity="0.4"/>
    ${[...Array(5)].map((_, i) => `<rect x="${w * 0.57 + i * 20}" y="${h * 0.05 + i * 12}" width="12" height="18" fill="${['#9b2a1a', '#2a4a7a', '#2a7a4a', '#9b8a2a', '#6a2a7a'][i]}" rx="1" opacity="0.7"/>`).join('')}
    <ellipse cx="${w * 0.5}" cy="${h}" rx="${w * 0.5}" ry="${h * 0.12}" fill="#b8a888" opacity="0.2"/>
  </svg>`
};

function getStampContent(letter) {
  if (letter.stampImage) {
    return `<img src="${letter.stampImage}" alt="" class="env-stamp-img">`;
  }
  return ({
    yours: '✉',
    historical: '⊕',
    anonymous: '◈'
  })[letter.type];
}

function getSealContent(letter) {
  if (letter.sealImage) {
    return `<img src="${letter.sealImage}" alt="" class="env-seal-img">`;
  }
  return '✦';
}

function getModalVisual(letter) {
  if (letter.modalImage) {
    return `
      <div class="letter-image-real-wrap">
        <img src="${letter.modalImage}" alt="${letter.subject}" class="letter-image-real">
      </div>
    `;
  }
  const sceneFn = SCENES[letter.scene] || SCENES['morning-street'];
  const sceneHTML = sceneFn(640, 220);
  return `<div class="letter-image-placeholder">${sceneHTML}</div>`;
}

function renderEnvelopes() {
  const table = document.getElementById('letter-table');
  table.innerHTML = '';

  LETTERS.forEach((letter) => {
    const s = TYPE_STYLES[letter.type];

    const wrap = document.createElement('div');
    wrap.className = 'envelope-wrap';
    wrap.setAttribute('data-id', letter.id);

    wrap.innerHTML = `
      <div class="envelope" onclick="openLetter(${letter.id})">
        <div class="env-body" style="background:${s.bg}">
          <div class="env-liner"></div>
          <div class="env-flap">
            <div class="env-flap-inner" style="background:${s.bg2}"></div>
          </div>

          <div class="env-seal" style="background:${s.seal}">
            ${getSealContent(letter)}
          </div>

          <div class="env-stamp">
            ${getStampContent(letter)}
          </div>

          <div class="env-address">
            <div class="env-to">To Hoi An,</div>
            <div class="env-sender">${letter.sender}</div>
            <div class="env-year">${letter.year}</div>
          </div>
        </div>
      </div>

      <div style="margin-top:8px;padding:0 2px">
        <div style="font-family:'Panama Mono Italic';font-size:11px;color:black;line-height:1.5">
          ${letter.teaser}
        </div>
      </div>
    `;

    table.appendChild(wrap);
  });
}

function openLetter(id) {
  const letter = LETTERS.find((l) => l.id === id);
  if (!letter) return;

  currentIndex = LETTERS.findIndex((l) => l.id === id);
  renderModal(letter);

  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderModal(letter) {
  const pos = LETTERS.findIndex((l) => l.id === letter.id) + 1;
  document.getElementById('nav-counter').textContent = `${pos} of ${LETTERS.length}`;

  document.getElementById('modal-content').innerHTML = `
    ${getModalVisual(letter)}

    <div class="letter-body">
      <div class="letter-meta">
        <span class="letter-sender-name">${letter.sender}</span>
        <span class="letter-date">${letter.year}</span>
      </div>

      <div class="letter-salutation">Dear Hoi An,</div>

      <div class="letter-text">
        ${letter.text
          .split('\n\n')
          .map((p) => `<p style="margin-bottom:16px">${p}</p>`)
          .join('')}
      </div>

      ${letter.closing ? `<div class="letter-closing">${letter.closing}</div>` : ''}

      ${
        letter.signature
          ? `<div class="letter-signature">${letter.signature}</div>`
          : `<div class="letter-closing" style="font-size:28px;letter-spacing:.1em">— — —</div>`
      }
    </div>
  `;
}

function closeModal() {
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeOverlay(e) {
  if (e.target === document.getElementById('overlay')) {
    closeModal();
  }
}

function navLetter(dir) {
  if (!LETTERS.length) return;
  currentIndex = (currentIndex + dir + LETTERS.length) % LETTERS.length;
  renderModal(LETTERS[currentIndex]);
}

async function submitLetter() {
  const text = document.getElementById('user-letter').value.trim();
  const name = document.getElementById('writer-name').value.trim();
  const wantsPublished = document.getElementById('consent-publish').checked;
  const btn = document.querySelector('.write-submit');
  const errorEl = document.querySelector('.submit-error');

  errorEl.style.display = 'none';

  if (!text || text.length < 20) {
    document.getElementById('user-letter').style.outline = '1px solid #9b2a1a';
    return;
  }

  document.getElementById('user-letter').style.outline = '';
  btn.textContent = 'Sending…';
  btn.disabled = true;

  try {
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        letter: text,
        signed_as: name || 'Anonymous',
        permission_to_publish: wantsPublished
          ? 'Yes — may be curated for the collection'
          : 'No — private only',
        submitted_at: new Date().toLocaleString('en-GB', {
          dateStyle: 'long',
          timeStyle: 'short'
        })
      })
    });

    if (!res.ok) {
      throw new Error('Response not ok');
    }

    document.querySelector('.write-footer').style.display = 'none';
    document.getElementById('user-letter').style.display = 'none';
    document.querySelector('.write-optional-row').style.display = 'none';
    document.querySelector('.write-consent-row').style.display = 'none';

    document.getElementById('submitted-body').textContent = wantsPublished
      ? 'The curator will read it. If it joins the collection, it will arrive quietly, among the others.'
      : 'It has been received. Only the curator will read it.';

    document.getElementById('submitted-msg').style.display = 'block';

    const newLetter = {
      id: Date.now(),
      type: 'anonymous',
      sender: name ? name : 'Anonymous, just now',
      year: 'this moment',
      subject: 'Unsent',
      teaser: text.slice(0, 60) + (text.length > 60 ? '…' : ''),
      scene: 'morning-street',
      text,
      closing: '—',
      signature: ''
    };

    LETTERS.push(newLetter);
    renderEnvelopes();
  } catch (error) {
    btn.textContent = 'Seal & send';
    btn.disabled = false;
    errorEl.style.display = 'block';
  }
}

document.getElementById('consent-publish').addEventListener('change', function () {
  document.getElementById('anon-note').textContent = this.checked
    ? 'May be curated and added to the collection. Your name will appear as you signed it above.'
    : 'Sent privately. Only the curator will read this.';
});

document.addEventListener('keydown', (e) => {
  const overlayOpen = document.getElementById('overlay').classList.contains('open');

  if (e.key === 'Escape') {
    closeModal();
  }

  if (e.key === 'ArrowRight' && overlayOpen) {
    navLetter(1);
  }

  if (e.key === 'ArrowLeft' && overlayOpen) {
    navLetter(-1);
  }
});

renderEnvelopes();