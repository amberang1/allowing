const app = document.querySelector('#app');
const $ = (sel) => document.querySelector(sel);
// Keep existing translated content available for future editions.
const t = (pair) => pair.split('|')[0];
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
const paths = {
  heart: 'M14 24 4 14C-3 5 9 0 14 8 19 0 31 5 24 14Z',
  moon: 'M22 19A10 10 0 0 1 10 5 10 10 0 1 0 22 19Z',

  quick: 'M2 13h6a3 3 0 1 0-3-3M2 17h13a3 3 0 1 1-3 3M11 12h10a4 4 0 1 0-4-4',
  guide: 'M3 18q7 0 11 7 4-7 11-7M14 22Q4 17 6 9q8 3 8 13Q24 17 22 9q-8 3-8 13M10 11l4-8 4 8',
  cap: 'M2 18h24M6 18a8 8 0 0 1 16 0M14 3v3M3 7l2 2m20-2-2 2M6 22h16m-12 4h8',
  stuck: 'M4 22C3 9 20 3 20 12S4 20 6 11 23 2 24 16Q24 23 17 24',
  arrow: 'M4 14h19m-7-7 7 7-7 7',
  back: 'M24 14H5l7-7m-7 7 7 7',
  saved: 'M6 4h16v21l-8-5-8 5z',
  listen: 'M4 17v-3a10 10 0 0 1 20 0v3M4 16h5v8H6q-2 0-2-2zM24 16h-5v8h3q2 0 2-2z',
  book: 'M14 7Q8 4 2 6v17q6-2 12 1 6-3 12-1V6Q20 4 14 7v17',
};
function icon(name, size = 21) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 28 28" width="' +
    size +
    '" height="' +
    size +
    '"><path d="' +
    paths[name] +
    '" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"/></svg>'
  );
}
const tabs = ['home', 'library', 'journal'];
const fieldNames = {
  focus: 'Your focus|关注的事',
  reaction: 'Your reaction|你的反应',
  quality: 'The feeling behind your goal|目标背后的感受',
  task: 'One action|一个行动',
  gain: 'A note for yourself|给自己的一句话',
};
const examples = {
  love: 'I allow myself to enjoy a loving, playful, committed partnership.',
  money: 'I allow myself to have and enjoy S$_____ in savings.',
  business: 'I allow myself to enjoy S$_____ in monthly business profit.',
  home: 'I allow myself to enjoy a peaceful home with room for a garden.',
  writing: 'I allow myself to enjoy sharing writing that matters to me.',
};
let s,
  stack = [],
  handlers = [];
let sessionId = Date.now();
function button(label, fn, style = '', prefix = '') {
  return (
    '<button type="button" class="' +
    style +
    '" data-tap="' +
    (handlers.push(fn) - 1) +
    '">' +
    prefix +
    esc(t(label)) +
    '</button>'
  );
}
function row([page, title, sub], symbol, fn) {
  return (
    '<button class="row" data-tap="' +
    (handlers.push(fn || (() => start(page))) - 1) +
    '">' +
    (symbol ? '<i class="mark">' + icon(symbol, 28) + '</i>' : '') +
    '<span><b>' +
    esc(t(title)) +
    '</b><small>' +
    esc(t(sub)) +
    '</small></span>' +
    icon('arrow') +
    '</button>'
  );
}
function intro(title, description) {
  return '<div class="intro"><h1>' + t(title) + '</h1><p>' + t(description) + '</p></div>';
}
function group(title, body) {
  return '<details><summary>' + t(title) + '</summary>' + body + '</details>';
}
const heading = (x) => '<h3>' + t(x) + '</h3>';
const section = (x, y) => '<div class="sheet"><h2>' + t(x) + '</h2>' + y + '</div>';
const launch = (page, title) => button(title, () => start(page));
const refLink = () =>
  '<a href="./feelings.html" target="_blank" rel="noopener">' +
  t('Full feelings chart ↗|完整情绪表 ↗') +
  '</a>';
const situations = [
  ['thinking', 'I’m overthinking', 'quick'],
  ['criticism', 'I’m being hard on myself', 'heart'],
  ['goal', 'I’m holding on to a goal', 'guide'],
  ['stuck', 'I feel stuck', 'stuck'],
];
function suggestion(hour) {
  if (hour >= 5 && hour < 12) return ['morning', 'Morning preview', 'Look ahead to your day', 6];
  if (hour >= 12 && hour < 18) return ['pause', 'A daytime pause', 'Take a moment between tasks', 0];
  return ['evening', 'Evening review', 'Set down what’s still on your mind', 7];
}
function home() {
  const [id, title, desc, track] = suggestion(new Date().getHours());
  return (
    '<div class="landing"><div><div class="banner"><h1>What’s on your mind?</h1><p>Take a moment to notice what’s here.</p>' +
    button('Begin releasing', () => start('guide'), 'primary begin', icon('arrow')) +
    '</div>' +
    '<div class="practiceLinks">' +
    button(
      'Open the door',
      () => start('door'),
      'plain',
      '<img src="./door.webp" alt="" width="42" height="27">',
    ) +
    button('Guided audio', () => start('listen'), 'plain', icon('listen')) +
    '</div>' +
    '</div><div class="situations"><h2>Something more specific?</h2>' +
    situations
      .map(([id, title, symbol]) =>
        button(
          title,
          () => (Object.hasOwn(prompts, id) ? start('release', { route: id }) : start(id)),
          'shortcut',
          icon(symbol),
        ),
      )
      .join('') +
    button('Explore other situations', () => start('explore'), 'plain moreLink') +
    '</div></div>' +
    '<aside class="suggestion">' +
    icon(id === 'evening' ? 'moon' : 'cap', 27) +
    '<div><b>' +
    title +
    '</b><small>' +
    desc +
    '</small></div><div class="cluster">' +
    button('Read', () => start(id), 'plain') +
    button(tracks[track][1] + ' min', () => start('audio', { track }), 'plain', icon('listen', 18)) +
    '</div></aside>'
  );
}
const collections = [
  [
    'Release',
    [
      ['guide', 'Guided release'],
      ['quick', 'A quick pause'],
      ['wants', 'Release a want'],
      ['compare', 'Wanting and having'],
      ['door', 'Open the door'],
    ],
  ],
  [
    'Release from CAP',
    [
      ['cap', 'Courage, acceptance and peace'],
      [2, 'Enter CAP · 5 min'],
      [3, 'Release from CAP · 10 min'],
    ],
  ],
  [
    'Self-approval',
    [
      ['self', 'Let go of self-criticism'],
      [4, 'Evening self-approval · 10 min'],
    ],
  ],
  [
    'Overthinking',
    [['think', 'Let go of needing an answer'], ['worry'], ['analysing'], ['doing'], ['tasks']],
  ],
  [
    'Goals',
    [
      ['goal', 'Work through a goal'],
      ['either', 'Being okay either way'],
      [5, 'Guided goal practice · 15 min'],
    ],
  ],
  [
    'Explore both sides',
    [['topic', 'Attachment and aversion'], ['balance'], ['judgements'], ['happiness']],
  ],
  ['Judgement and comparison', [['deeper', 'Judgement, guilt and comparison'], ['pride']]],
  ['Relationships', [['conversation'], ['love', 'Giving and receiving love']]],
  ['Money', [['payment'], ['receiving']]],
  ['Daily practice', [['morning'], ['pause'], ['evening'], ['fast']]],
];
function menu(id, label) {
  if (typeof id === 'number')
    return button(label, () => start('audio', { track: id }), 'plain', icon('listen', 17));
  return button(label || workbooks[id].name, () => start(id), 'plain');
}
const pinKey = 'allowing-pins';
const practices = new Map(
  collections.flatMap(([, items]) => items).filter(([id]) => typeof id === 'string'),
);
function readPins() {
  try {
    const saved = JSON.parse(localStorage.getItem(pinKey) || '[]');
    return saved.filter((id) => practices.has(id));
  } catch {
    return [];
  }
}
function pinButton(id) {
  if (!practices.has(id)) return '';
  const pinned = readPins().includes(id);
  return button(
    pinned ? 'Unpin from Library' : 'Pin to Library',
    () => {
      const ids = readPins().filter((key) => key !== id);
      if (!pinned) ids.unshift(id);
      try {
        localStorage.setItem(pinKey, JSON.stringify(ids));
      } catch {
        alert('Your browser could not save this preference.');
        return;
      }
      render(true);
      $('.pinButton').focus({ preventScroll: true });
    },
    'plain pinButton',
  );
}
function library() {
  const pins = readPins();
  return (
    intro('Library', 'Choose a practice or learn how it works.') +
    (pins.length
      ? heading('Pinned') +
        '<div class="cluster pinned">' +
        pins.map((id) => menu(id, practices.get(id))).join('') +
        '</div>'
      : '') +
    '<div class="rows">' +
    row(['learn', 'Start here', 'Short lessons and the Six Steps'], 'book') +
    row(['listen', 'Guided audio', 'Listen or follow the words on screen'], 'listen') +
    '</div>' +
    heading('Practices') +
    collections
      .map(([label, items]) => group(label, items.map(([id, name]) => menu(id, name)).join('')))
      .join('') +
    group(
      'Sedona Method',
      menu('first', 'The pencil exercise') +
        menu('feelings', 'Three questions') +
        menu('triple', 'Triple welcoming'),
    ) +
    heading('Reference') +
    '<div class="cluster">' +
    launch('chart', 'Feelings chart') +
    launch('six', 'Six Steps') +
    launch('explore', 'By situation') +
    '</div>' +
    workbookSources() +
    references()
  );
}
function explore() {
  return (
    intro('Situations', 'Choose the closest match.') +
    groups
      .map(([name, items]) =>
        group(
          name,
          items
            .map((item) =>
              button(item[0], () => start('focusTopic', { i: topics.indexOf(item) }), 'plain'),
            )
            .join(''),
        ),
      )
      .join('') +
    heading('More ways to start') +
    '<div class="cluster">' +
    launch('tasks', 'A task I’m avoiding') +
    launch('conversation', 'A difficult conversation') +
    launch('payment', 'Paying a bill') +
    launch('receiving', 'Receiving money') +
    '</div>'
  );
}
function learn() {
  const basics = [
    'What is releasing?',
    'How do I let go?',
    'The Six Steps',
    'What lies underneath a feeling?',
    'What is CAP?',
  ];
  return (
    intro('Start here', 'Try one short lesson, then put it into practice.') +
    '<div class="rows">' +
    row(['first', 'My first practice', 'Try letting go with a pencil.'], 'guide') +
    '</div>' +
    heading('The basics') +
    basics
      .map((name, j) => {
        const i = lessons.findIndex((item) => t(item[0]) === name);
        return button(j === 3 ? 'The three wants' : name, () => goTo('lesson', { i }), 'shortcut');
      })
      .join('') +
    heading('More lessons') +
    syllabus
      .map(([name, items]) => [name, items.filter((item) => !basics.includes(t(item[0])))])
      .filter(([, items]) => items.length)
      .map(([name, items]) =>
        group(
          name,
          items
            .map((item) => button(item[0], () => goTo('lesson', { i: lessons.indexOf(item) }), 'plain'))
            .join(''),
        ),
      )
      .join('') +
    references() +
    group(
      'About Allowing',
      '<p>These independent exercises are for personal reflection. Choose a manageable situation, take breaks and stop whenever you need to.</p>',
    )
  );
}
function journal() {
  let items;
  try {
    items = readItems();
  } catch {
    return section('Journal', '<p>Saved entries are unavailable in this browser.</p>');
  }
  const types = [
    ['goals', 'My goals', 'Save a goal when you start a goal practice.'],
    ['situations', 'Saved situations', 'Save a situation at the beginning of a practice.'],
    ['gains', 'My gains', 'Record a change you noticed, however small.'],
  ];
  return (
    intro(
      'Journal',
      'Only what you choose to save appears here. Anyone using this browser profile can read it.',
    ) +
    '<div class="cluster">' +
    button('Add a gain', () => start('newGain'), 'primary') +
    launch('goal', 'New goal') +
    '</div>' +
    types
      .map(([key, label, empty]) => {
        const selected = items.filter(
          (item) =>
            key === (item.key === 'gain' ? 'gains' : item.start === 'goal' ? 'goals' : 'situations'),
        );
        return (
          heading(label) +
          (selected
            .map((item) => {
              const reopen = () => {
                const id =
                  Object.hasOwn(entryPoints, item.start) ||
                  Object.hasOwn(workbooks, item.start) ||
                  (item.start === 'focusTopic' && topics[item.i])
                    ? item.start
                    : 'guide';
                start(id, { focus: item.value, i: item.i });
              };
              const del = () => {
                if (!confirm('Delete this entry from this browser?')) return;
                try {
                  localStorage.setItem(
                    storageKey,
                    JSON.stringify(
                      readItems().filter(
                        (x) =>
                          x.date !== item.date ||
                          x.value !== item.value ||
                          x.key !== item.key ||
                          x.category !== item.category ||
                          x.start !== item.start,
                      ),
                    ),
                  );
                  render(true);
                } catch {
                  alert('Could not delete this item.');
                }
              };
              return (
                '<div class="note">' +
                (item.key === 'gain'
                  ? '<small>' +
                    t(gainTypes[item.category] || gainTypes[0]) +
                    '</small><p>' +
                    esc(item.value) +
                    '</p>'
                  : '<button class="plain openNote" data-tap="' +
                    (handlers.push(reopen) - 1) +
                    '">' +
                    esc(item.value) +
                    icon('arrow', 18) +
                    '</button>') +
                '<div class="line"><small>' +
                esc(
                  new Date(item.date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }),
                ) +
                '</small>' +
                button('Delete', del, 'plain') +
                '</div></div>'
              );
            })
            .join('') || '<p>' + empty + '</p>')
        );
      })
      .join('')
  );
}
function newGain() {
  return section(
    'What changed for you?',
    '<p>Think of something you noticed, felt or did differently.</p>' +
      gainForm() +
      button('Save to journal', () => saveItem('gain'), 'primary') +
      '<p role="status" id="status"></p>' +
      button('View journal', () => start('journal'), 'plain'),
  );
}
function gainForm() {
  return (
    field('gain') +
    group(
      'Add a category',
      '<label for="category">Type of gain</label><select id="category">' +
        gainTypes
          .map(
            (name, i) =>
              '<option value="' +
              i +
              '"' +
              (i === (s.category || 0) ? ' selected' : '') +
              '>' +
              t(name) +
              '</option>',
          )
          .join('') +
        '</select>',
    )
  );
}
function workbookSources() {
  return group(
    'Workbook page guide|课程手册页码索引',
    '<p>' +
      t(
        'Larry Crane’s two workbooks are the main sources for these exercises. Page numbers count from each PDF cover. Exercises use original wording and optional stopping points. The payment exercise adapts cheque writing to transfers. Receiving money is an Allowing exercise.|这些练习主要参考拉里·克兰的两本课程手册。页码从各份 PDF 封面算起。练习以自己的话改写，可随时停下。支票练习扩展到转账。收款练习由 Allowing 编写。',
      ) +
      '</p>' +
      Object.entries(books)
        .map(
          ([code, title]) =>
            '<h3>' +
            t(title) +
            '</h3>' +
            (code === 'T'
              ? [
                  ['6, 19', 'Overthinking and self-approval|反复思考与自我认可', 'think'],
                  ['20–32', 'AGFLAP–CAP and the four responses|情绪表与四种回应', 'chart'],
                  ['33–34', 'Gains and benefits|收获与益处', 'journal'],
                  ['36–46', 'The three wants and Six Steps|三种渴求与六步法', 'six'],
                  ['50–55', 'Attachment and aversion|执着与抗拒', 'topic'],
                  ['58–61', 'Goal statement and chart|目标陈述与记录', 'goal'],
                  ['62', 'Daytime pause|日间停顿', 'pause'],
                  ['63–69', 'Worrying, thinking and doing|担心、思考与行动', 'worry'],
                  ['70–72', 'Pride|骄傲', 'pride'],
                  ['73', 'Digging deeper|深入探索', 'deeper'],
                  ['74', 'Good and bad|好与坏', 'judgements'],
                  ['75', 'Check Exercise|支票练习', 'payment'],
                  ['91', 'Happiness|快乐', 'happiness'],
                ]
              : [
                  ['40–47', 'Goals and action list|目标与行动清单', 'goal'],
                  ['72–73', 'Releasing stuckness|释放卡住感', 'balance'],
                  ['97', 'The Six Steps|六步法', 'six'],
                  ['99', 'Morning preview|清晨预习', 'morning'],
                  ['100', 'Things I have to do|非做不可的事', 'tasks'],
                  ['101', 'Daily review|每日回顾', 'evening'],
                  ['102–103', 'Relationship clean-up|梳理人际互动', 'conversation'],
                  ['104', 'Fast Steps to Freedom|通往自由的捷径', 'fast'],
                  ['106–108', 'Gains journal|收获日记', 'journal'],
                ]
            )
              .map(([pages, label, id]) =>
                button(label, () => start(id), 'plain', '<span class="pageRef">' + pages + '</span>'),
              )
              .join(''),
        )
        .join(''),
  );
}
function renderLog() {
  if (!s.log?.length) return '';
  return group(
    'Review this session|查看本次记录',
    '<p>' +
      t('These rows stay in this session only.|这些记录只保留在本次练习中。') +
      '</p>' +
      s.log
        .map(
          (item) =>
            '<div class="note"><small>' +
            t(item.label) +
            '</small><p>' +
            esc(item.value || '—') +
            '</p>' +
            t(item.result) +
            '</div>',
        )
        .join(''),
  );
}
function credit(key, ref) {
  return (
    '<small class="credit">' + t(sourceLabels[key]) + (ref ? ' · ' + bookRef(...ref) : '') + '</small>'
  );
}
function references() {
  return group(
    'Methods and sources|方法与出处',
    '<p>' +
      t(
        'Larry Crane’s Release Technique guides the work with wants, CAP and self-approval. The Six Steps come from Lester Levenson. The pencil exercise, three questions and Triple Welcoming are taught in The Sedona Method.|渴求、CAP 与自我认可的练习参考了拉里·克兰的释放技巧。六步法源自莱斯特·利文森。铅笔练习、三个问题和三重允许见于塞多纳释放法。',
      ) +
      '</p><p>' +
      t(
        'Allowing wrote the prompts, examples, response paths and audio scripts. The readings below give background on the methods. No guide is an original recording or transcript.|练习提示、例子、回答分支和语音稿均由 Allowing 编写。下列资料介绍相关方法。所有引导均为改编，并非原声或逐字稿。',
      ) +
      '</p><ul>' +
      readingLinks
        .map(
          ([title, url]) =>
            '<li><a target="_blank" rel="noopener noreferrer" href="' +
            url +
            '">' +
            t(title) +
            ' ↗</a></li>',
        )
        .join('') +
      '</ul>',
  );
}
function illustration(key) {
  if (key === 'door')
    return '<img class="openDoor" src="./door.webp" alt="Leaves drift out through an open doorway on a gentle breeze.">';
  const pencil = key === 'pencil';
  return (
    '<figure><img src="./' +
    (pencil ? 'pencil-release' : 'cloud-welcoming') +
    '.webp" alt="' +
    t(
      pencil
        ? 'A hand opens and lets a pencil drop.|一只手摊开，让铅笔落下。'
        : 'A cloud changes shape in the sky.|云在天空中变换形状。',
    ) +
    '"></figure>'
  );
}
const listSteps = () => '<ol>' + steps.map((x) => '<li>' + t(x) + '</li>').join('') + '</ol>';
function lesson() {
  const [title, body, example, to, art] = lessons[s.i];
  return section(
    title,
    credit(
      to === 'fast' ? 'lester' : lessons[s.i][5] ? 'guide' : lessonCredit(lessons[s.i]),
      lessons[s.i][5] ||
        (art === 'steps'
          ? ['T', '42–46']
          : to === 'chart'
            ? ['T', '20–31']
            : ['self', 'approval', 'control', 'security', 'compare', 'picker'].includes(to)
              ? ['T', to === 'self' ? '19' : '36–46']
              : null),
    ) +
      (art && art !== 'steps' ? illustration(art) : '') +
      '<p>' +
      t(body) +
      '</p>' +
      (art === 'steps' ? listSteps() : '') +
      '<blockquote>' +
      t(example) +
      '</blockquote>' +
      button('Try it now|现在试试', () => start(to), 'primary'),
  );
}
function chart() {
  return section(
    'Feelings chart',
    '<p>' +
      t(
        'Choose a state by the feeling or action you recognise. Several may fit. The initials of the nine states form AGFLAP–CAP.|从感受或行动选一个相近的状态。前六种英文首字母为 AGFLAP，后三种为 CAP。可能不止一种符合。',
      ) +
      '</p><small>' +
      bookRef('T', '20–31') +
      '</small><div class="scale">' +
      feelings
        .map((name, mood) =>
          button(
            name,
            () => (s.start ? goTo('allow', { mood, want: null }) : start('allow', { mood })),
            'scaleRow',
            '<span>' + t(feelingHints[mood]) + '</span>',
          ),
        )
        .join('') +
      '</div><p>' +
      refLink() +
      '</p>' +
      button(
        'Continue without a label|不命名，继续',
        () => (s.start ? goTo('allow') : start('allow')),
        'primary',
      ),
  );
}
function field(key) {
  return (
    '<label for="entry">' +
    t(key === 'focus' && s.page === 'goal' ? 'Your goal' : fieldNames[key]) +
    t(' (optional)|（选填）') +
    '</label><textarea id="entry" placeholder=" " maxlength="1000" rows="2" data-key="' +
    key +
    '">' +
    esc(s[key] || '') +
    '</textarea>'
  );
}
// The short practice branches only on explicit choices. Personal text stays in the browser.
const prompts = {
  criticism: [
    'Self-approval',
    'Could you let go of judging yourself for a moment?',
    'Notice how it feels to be hard on yourself. Let your grip soften a little if you can.',
    'Could you give yourself some approval, just as you are?',
  ],
  approval: [
    'Wanting approval',
    'Could you let go of wanting approval for a moment?',
    'Notice the wish to be liked or understood.',
    'Could you give yourself some approval now?',
  ],
  control: [
    'Wanting control',
    'Could you let go of needing this to go your way?',
    'You can still choose what to do next.',
    'Can you feel a little more in charge of your own response?',
  ],
  security: [
    'Wanting security',
    'Could you let go of wanting certainty for a moment?',
    'You can still take steps to keep yourself safe.',
    'Is there any sense of safety here right now?',
  ],
  thinking: [
    'Overthinking',
    'Could you let go of needing an answer right now?',
    'You can return to the question later.',
    'What’s it like to leave the question open for a moment?',
  ],
  feeling: [
    'The feeling',
    'Could you loosen your hold on this feeling?',
    'Let it be there first. Imagine opening your hand around it.',
    'What do you notice in your body now?',
  ],
  uncertain: [
    'A pause',
    'Could you let go of trying to name this feeling?',
    'Notice the chair or the floor supporting you.',
    'Could you rest here for a moment?',
  ],
  effort: [
    'Trying hard',
    'Could you let go of trying to make this change?',
    'Let the effort itself be the focus.',
    'Could you give yourself a moment off from trying?',
  ],
};
function shortPractice(state) {
  const { page, route = 'feeling', next } = state;
  const [tag, question, hint, having] = prompts[route];
  const toRelease = (name) => ['release', { route: name }];
  const done = next
    ? [
        next === 'bookReturn'
          ? t(workbookView({ ...state, page: 'bookReturn' }).options[0][0])
          : 'Return to exercise',
        next,
      ]
    : ['Finish here', 'finish'];
  const feelOptions = [
    ['A feeling in my body', ...toRelease('feeling')],
    ['A lot of thoughts', ...toRelease('thinking')],
    ['I need something to change', 'recognise'],
    ['I’m not sure', ...toRelease('uncertain')],
  ];
  const result = { tag: 'Guided release', credit: 'own' };
  switch (page) {
    case 'guide':
      return {
        ...result,
        title: 'Bring one situation to mind.',
        body: 'Choose something manageable. You can keep it in mind or write it below.',
        field: 'focus',
        options: [['Continue', 'sense']],
      };
    case 'sense':
      return {
        ...result,
        title: 'What do you notice?',
        body: 'Start with what you feel right now.',
        options: feelOptions,
      };
    case 'recognise':
      return {
        ...result,
        title: 'Which feels closest?',
        body: 'If several fit, start with the strongest.',
        options: [
          ['I want to feel good enough.', ...toRelease('approval')],
          ['I want things to go my way.', ...toRelease('control')],
          ['I want to know I’ll be okay.', ...toRelease('security')],
          ['I can’t tell', ...toRelease('feeling')],
        ],
      };
    case 'release':
      return {
        ...result,
        tag,
        title: question,
        body: hint,
        credit: ['uncertain', 'feeling'].includes(route) ? 'own' : 'guide',
        orb: true,
        reference: wants[route]
          ? ['T', '39–46']
          : ['thinking', 'criticism'].includes(route)
            ? ['T', '19']
            : null,
        options: [['Release again', 'release'], ['Check in', 'pulse'], ...(next ? [done] : [])],
      };
    case 'pulse':
      return {
        ...result,
        title: 'How do you feel now?',
        body: 'Think of the situation again. Any answer is fine.',
        options: [
          ['Lighter', 'havingNow'],
          ['About the same', 'steady'],
          ['Something else came up', 'sense'],
          [next ? 'At peace · return' : 'At peace', done[1]],
        ],
      };
    case 'steady':
      return {
        ...result,
        title: 'What would help right now?',
        body: 'You can stay with what you feel or stop here.',
        options: [
          ['Stay with this feeling', 'release'],
          wants[route]
            ? ['I’m trying too hard', ...toRelease('effort')]
            : ['Look for what I want', 'recognise'],
          done,
        ],
      };
    case 'havingNow':
      return {
        ...result,
        tag,
        title: having,
        body: 'Take a moment to feel it. There’s nothing to force.',
        credit: ['uncertain', 'feeling'].includes(route) ? 'own' : 'guide',
        options: [
          done,
          ['Release what I feel now', ...toRelease('feeling')],
          ['Something else came up', 'sense'],
        ],
      };
    case 'finish':
      return {
        ...result,
        tag: '',
        title: 'Take a moment.',
        body: 'Notice what feels different, if anything.',
        options: [['Done', 'home']],
        showLog: true,
      };
  }
}
const helpTopics = [
  [
    'I don’t know how to let go',
    'Try gently closing your hand, then opening it. Notice the difference in effort. See if you can soften your grip on the feeling in the same way.',
  ],
  [
    'I can’t feel anything',
    'Notice where your feet touch the floor or your back meets the chair. You can begin with that sensation or simply rest.',
  ],
  [
    'I’m trying too hard',
    'Notice the effort to make something happen. Could you let go of trying to control the result for one moment?',
  ],
  [
    'I keep thinking',
    'Ask yourself if you need an answer this very second. If you can wait, could you let go of the urge to figure it out?',
  ],
  [
    'I don’t want to let go',
    'Let the answer be no. Notice any tension around holding on. You decide whether to continue.',
  ],
  [
    'Nothing is changing',
    'Take a break from checking. Notice whether you want proof that this is working. You can stop here even if nothing changes.',
  ],
];
function helpList() {
  return helpTopics.map(([title, body]) => group(title, '<p>' + body + '</p>')).join('');
}
function stuck() {
  return section(
    'What feels difficult?',
    helpList() +
      button('Begin releasing', () => start('guide'), 'primary') +
      button('Explore what keeps me stuck', () => start('balance'), 'plain'),
  );
}
function assistance() {
  const el = $('#assistance');
  el.innerHTML =
    '<h2 id="helpTitle">What feels difficult?</h2>' +
    helpList() +
    '<form method="dialog"><button class="primary">Return to my practice</button></form>';
  el.showModal();
}
function aboutPractice(v) {
  const source = credit(v.credit || practiceCredit(s), v.reference || practiceRefs[s.page]);
  const related =
    s.page === 'release'
      ? 'The prompt follows the choice you made. Take your time. You can repeat it, check how you feel or finish whenever you like.'
      : '';
  return group(
    'About this practice',
    source + (related ? '<p>' + related + '</p>' : '') + pinButton(s.start),
  );
}
function practice() {
  const v = shortPractice(s) || plan(s);
  const previous =
    s.next === 'bookReturn' && s.book && !s.reaction?.trim()
      ? t(workbooks[s.book].prompts[s.prompt][0])
      : null;
  const context =
    s.page === 'finish' || ['focus', 'gain'].includes(v.field)
      ? ''
      : [
          previous,
          s.focus,
          v.field !== 'task' && s.task,
          v.field !== 'quality' && s.quality,
          v.field !== 'reaction' && s.reaction,
          s.mood != null && t(feelings[s.mood]),
        ]
          .filter(Boolean)
          .map(esc)
          .join(' · ');
  const ending = s.page === 'finish';
  const repeat = s.page === 'release';
  const save = button(
    s.start === 'goal' ? 'Save goal' : 'Save situation',
    () => saveItem('focus'),
    'plain saveFocus',
    icon('saved', 16),
  );
  const note = group(
    'Add a note to my journal',
    gainForm() +
      button('Save note', () => saveItem('gain'), 'plain', icon('saved', 16)) +
      '<p role="status" id="status"></p>',
  );
  const answers = v.options
    .map(([label, page, patch], i) =>
      button(
        label,
        () => advance(page, patch),
        i === 0 &&
          [
            'Open the door',
            'Leave the door open',
            'Begin',
            'Continue',
            'Done',
            'Finish here',
            'Return to exercise',
            'Release again',
          ].includes(t(label))
          ? 'primary'
          : '',
      ),
    )
    .join('');
  return (
    '<section class="session">' +
    (v.tag ? '<span class="eyebrow">' + esc(t(v.tag)) + '</span>' : '') +
    (context ? '<div class="focus">' + context + '</div>' : '') +
    '<h2>' +
    esc(t(v.title)) +
    '</h2>' +
    (v.image ? illustration(v.image) : '') +
    (v.orb ? '<div class="orb" aria-hidden="true"></div>' : '') +
    (repeat
      ? '<p id="repeatHint" aria-live="polite">' + repeatHint(v) + '</p>'
      : '<p>' + esc(t(v.body)) + '</p>') +
    (v.field ? field(v.field) : '') +
    (v.field === 'focus' ? save + '<div id="status" role="status"></div>' : '') +
    (v.showLog ? renderLog() : '') +
    '<div class="answers">' +
    answers +
    '</div>' +
    (ending
      ? note +
        button('Continue releasing', () => advance('lighter', { next: null, fromCap: false }), 'plain')
      : '') +
    '</section>' +
    (ending
      ? ''
      : '<div class="tools">' + button('I’m stuck', assistance, 'plain') + aboutPractice(v) + '</div>')
  );
}
function repeatHint(v) {
  return s.repeat ? (s.repeat % 2 ? 'And a little more?' : 'Pause. Could you let go again?') : v.body;
}

const storageKey = 'allowing-personal-v2';
function readItems() {
  const list = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (!Array.isArray(list)) throw Error('storage');
  return list;
}
function saveItem(key) {
  const value = s[key]?.trim();
  const status = $('#status');
  if (!value) {
    status.textContent = t(
      'Write something first, or continue without saving.|请先输入内容，或不保存直接继续。',
    );
    return;
  }
  try {
    const list = readItems();
    const category = key === 'gain' ? s.category || 0 : undefined;
    if (
      !list.some(
        (x) =>
          x.key === key &&
          x.value === value &&
          (key !== 'focus' || (x.start === 'goal') === (s.start === 'goal')) &&
          (key === 'focus' ||
            ((x.category || 0) === category &&
              new Date(x.date).toDateString() === new Date().toDateString())),
      )
    ) {
      list.unshift({ key, value, category, date: Date.now(), start: s.start, i: s.i });
      localStorage.setItem(storageKey, JSON.stringify(list));
    }
    status.textContent = t('Saved to Journal on this device.|已保存在本机。点书签即可查看或删除。');
  } catch {
    status.textContent = t(
      'Storage unavailable. Your entry was not saved.|本机存储不可用，内容未保存。',
    );
  }
}
const views = {
  home,
  library,
  journal,
  newGain,
  stuck,
  explore,
  learn,
  lesson,
  chart,

  listen: audioList,
  audio: audioView,
  six: () =>
    section(
      'Six Steps|释放六步法',
      credit('lester', ['T', '42–46']) +
        '<p>' +
        t(stepNote) +
        '</p>' +
        listSteps() +
        button(
          s.start ? 'Return to practice|返回练习' : 'Try it now|现在试试',
          s.start ? back : () => start('wants'),
          'primary',
        ) +
        button(
          'Practise Step 6|练习第六步',
          () => (s.start ? goTo('lighter', { next: null, fromCap: false }) : start('lighter')),
          'plain',
        ),
    ),
};
function render(preserve = false) {
  $('#assistance').close();
  const open = [...app.querySelectorAll('details')].map((d) => d.open);
  handlers = [];
  const tab = tabs.indexOf(s.tab);
  document.querySelectorAll('nav a').forEach((el, j) => {
    if (tab === j) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  const active = !Object.hasOwn(views, s.page);
  const bar = tabs.includes(s.page)
    ? ''
    : '<div class="bar">' +
      button('Back|返回', back, 'plain', icon('back', 18)) +
      (s.start && !['finish', 'audio'].includes(s.page)
        ? button('Finish|结束', () => advance('finish'), 'plain')
        : '') +
      '</div>';
  app.innerHTML = bar + (active ? practice() : views[s.page]());
  const headingEl = app.querySelector('h1,h2');
  headingEl.tabIndex = -1;
  if (preserve) {
    app.querySelectorAll('details').forEach((d, i) => (d.open = !!open[i]));
  } else {
    headingEl.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function move(nextState, reset = false) {
  stopAudio();
  if (reset) {
    stack = [];
    sessionId++;
  } else
    stack.push({
      ...s,
      scroll: window.scrollY,
      expanded: [...app.querySelectorAll('details')].map((d) => d.open),
    });
  s = nextState;
  history[reset ? 'replaceState' : 'pushState'](
    { id: sessionId, level: stack.length },
    '',
    tabs.includes(s.page) && s.page !== 'home' ? '?practice=' + s.page : './',
  );
  render();
}
function start(page, extra = {}) {
  if (Object.hasOwn(wants, page)) return start('wanting', { want: page });
  const reading = Object.hasOwn(views, page) && page !== 'audio';
  move({
    page,
    start: reading ? null : page,
    tab: tabs.includes(page) ? page : s?.tab || 'home',
    ...extra,
  });
}
function goTo(page, patch = {}) {
  move({ ...s, page, ...patch });
}
function advance(page, patch = {}) {
  if (s.page === 'door' && page === 'audio') {
    goTo(page, patch);
    toggleAudio();
    return;
  }
  if (page === 'release' && s.page === 'release') {
    s.repeat = (s.repeat || 0) + 1;
    $('#repeatHint').textContent = repeatHint(shortPractice(s));
    return;
  }
  if (page === 'unwind' && s.page === 'unwind' && patch.unwind === s.unwind) {
    s.repeat = (s.repeat || 0) + 1;
    render();
    return;
  }
  if (page === 'picker' && patch.next && !s.fromCap) page = 'recognise';
  if (page === 'bookReturn' && s.book) {
    const [, to, info] = workbookView({ ...s, page: 'bookReturn' }).options[0];
    return goTo(to, info);
  }
  if (page === 'home') return move({ page: 'home', tab: 'home' }, true);
  if (page === 'finish') patch = { next: null, fromCap: false, ...patch };
  if (page === s.page && ['moreRelease', 'lessCriticism', 'moreApproval', 'lighter'].includes(page)) {
    s.repeat = (s.repeat || 0) + 1;
    render();
    return;
  }
  patch = { repeat: 0, ...patch };
  if (page === 'fromCap' || page === 'finish' || page === 'check' || page === s.next)
    patch.fromCap = false;
  if (page === 'pairNext' || page === 'goalNext') {
    const pair = page === 'pairNext';
    return goTo(s.n === 3 ? (pair ? 'pairDone' : 'holdGoal') : pair ? 'pair' : 'goalPair', {
      n: s.n + 1,
      fromCap: false,
      next: null,
      want: null,
      reaction: '',
      mood: null,
    });
  }
  if (page === 'bookReturn' || page === 'objectAgain' || page === 'taskReview')
    patch = { want: null, mood: null, next: null, ...patch };
  if (page === s.next) patch = { next: null, want: null, mood: null, ...patch };
  if (['picker', 'notice', 'allow', 'cap'].includes(page)) patch = { want: null, ...patch };
  goTo(page, patch);
}
function back() {
  if (stack.length) history.back();
  else move({ page: 'home', tab: 'home' }, true);
}
window.addEventListener('popstate', (e) => {
  stopAudio();
  const n = e.state?.level;
  if (e.state?.id !== sessionId || !stack[n]) return move({ page: 'home', tab: 'home' }, true);
  s = stack[n];
  stack.length = n;
  render();
  app.querySelectorAll('details').forEach((d, i) => (d.open = !!s.expanded?.[i]));
  window.scrollTo(0, s.scroll || 0);
});
app.addEventListener('input', (e) => {
  if (e.target.id === 'category') s.category = Number(e.target.value);
  if (e.target.id === 'entry') {
    s[e.target.dataset.key] = e.target.value;
    if ($('#status')) $('#status').textContent = '';
  }
});
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tap]');
  if (el) handlers[Number(el.dataset.tap)]();
});
document.querySelectorAll('nav a,.brand').forEach((el) =>
  el.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const page = tabs[[...document.querySelectorAll('nav a')].indexOf(el)] || 'home';
    if (s.page !== page) move({ page, tab: page }, true);
  }),
);
function init() {
  const params = new URLSearchParams(location.search);
  const aliases = {
    daily: 'home',
    deep: 'library',
    saved: 'journal',
    life: 'explore',
    study: 'learn',
    welcoming: 'quick',
    topics: 'topic',
    goals: 'goal',
    'self-approval': 'self',
    'exploring-love': 'love',
  };
  const key = params.get('practice');
  const page = Object.hasOwn(aliases, key)
    ? aliases[key]
    : [
          ...tabs,
          ...Object.keys(entryPoints),
          ...Object.keys(workbooks),
          'guide',
          'learn',
          'explore',
          'lighter',
          'quick',
          'cap',
          'door',
          'stuck',
          'listen',
          'chart',
          'saved',
          'first',
          'think',
          'compare',
          'either',
          'six',
        ].includes(key)
      ? key
      : 'home';
  const example = params.get('example');
  s = {
    page,
    tab: tabs.includes(page)
      ? page
      : [
            'guide',
            'door',
            'stuck',
            'quick',
            'self',
            'goal',
            'think',
            'morning',
            'evening',
            'pause',
            'listen',
          ].includes(page)
        ? 'home'
        : 'library',
    start: Object.hasOwn(views, page) ? null : page,
  };
  if (page === 'listen') {
    const guide = params.get('guide');
    const track = recordings.findIndex(
      ([name]) => name === (guide === 'door' ? 'open-the-door' : guide),
    );
    if (track >= 0) Object.assign(s, { page: 'audio', track, start: 'audio' });
  }
  if (page === 'goal' && Object.hasOwn(examples, example)) s.focus = examples[example];
  history.replaceState({ id: sessionId, level: 0 }, '');
  render();
}

init();
