const app = document.querySelector('#app');
const $ = (sel) => document.querySelector(sel);
const t = (pair) => pair.split('|')[language === 'zh-CN' ? 1 : 0] ?? pair.split('|')[0];
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
const paths = {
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
const directory = [
  ['quick', 'Quick release|快速释放', 'A moment to let a feeling be here.|给此刻的感受一点空间。'],
  [
    'guide',
    'Guided release|引导释放',
    'Follow a feeling to the want underneath.|从感受出发，找到背后的渴求。',
  ],
  [
    'cap',
    'Release from CAP|从 CAP 释放',
    'Face a problem from courage, acceptance or peace.|从勇气、接纳或平静出发，面对问题。',
  ],
  [
    'stuck',
    'I’m feeling stuck|我卡住了',
    'For overthinking, resistance or trying too hard.|当你想太多、抗拒或太用力时。',
  ],
];
const deeper = [
  [
    'goal',
    'Explore a goal|探索目标',
    'Discover what you hope it will give you.|发现目标背后真正想体验的感受。',
  ],
  ['self', 'Self-approval|自我认可', 'When you’ve been hard on yourself.|放下责备，试着支持自己。'],
  [
    'topic',
    'Attachment and aversion|执着与抗拒',
    'See what draws you in and what pushes you away.|看看是什么在吸引你，又是什么让你抗拒。',
  ],
];
const methods = [
  ['wants', 'Releasing wants|释放渴求'],
  ['feelings', 'Three questions|三个问题'],
  ['compare', 'Wanting and having|渴求与拥有'],
  ['door', 'Open the door|打开门'],
  ['triple', 'Triple welcoming|三重允许'],
  ['love', 'Exploring love|探索爱'],
  ['think', 'Overthinking|想太多'],
  ['either', 'Okay either way|两种结果都可以'],
];
const tabs = ['home', 'deep', 'explore', 'learn'];
const tabNames = ['Daily|日常', 'Go deeper|深入', 'Life|生活', 'Study|学习'];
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
  handlers = [],
  simple = false;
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
function home() {
  return (
    '<div class="banner"><h1>' +
    t('Daily practice|日常练习') +
    '</h1><p>' +
    t('What do you notice right now?|此刻，你觉察到什么？') +
    '</p></div>' +
    '<div class="rows">' +
    directory
      .slice(0, 2)
      .map((r) => row(r, r[0]))
      .join('') +
    '</div>' +
    '<div class="day">' +
    [
      ['morning', 'Morning|早晨', 'Preview the day|预想今天'],
      ['pause', 'Daytime|白天', 'Take a pause|停一停'],
      ['evening', 'Evening|晚上', 'Review the day|回顾今天'],
    ]
      .map(
        ([id, name, sub]) =>
          '<button data-tap="' +
          (handlers.push(() => start(id)) - 1) +
          '"><b>' +
          t(name) +
          '</b><small>' +
          t(sub) +
          '</small></button>',
      )
      .join('') +
    '</div>' +
    '<div class="cluster center">' +
    launch('self', 'Self-approval|自我认可') +
    launch('journal', 'Gains journal|收获日记') +
    launch('stuck', 'I’m stuck|我卡住了') +
    '</div>' +
    '<div class="links">' +
    button('Try your first practice|第一次练习', () => start('first'), 'plain', icon('book')) +
    button('Listen to a guide|听语音引导', () => start('listen'), 'plain', icon('listen')) +
    '</div>'
  );
}
function exerciseLinks(ids) {
  return (
    '<div class="cluster">' +
    ids.map((id) => launch(id, workbooks[id]?.name || methods.find(([key]) => key === id)[1])).join('') +
    '</div>'
  );
}
function deep() {
  return (
    intro(
      'Deep releasing|深入释放',
      'Work with a reaction or look for a pattern that keeps returning.|从眼前的反应开始，或探索反复出现的习惯。',
    ) +
    '<div class="rows">' +
    row(directory[2], 'cap') +
    row(
      [
        'wants',
        'Release a want|释放渴求',
        'Explore approval, control or security.|探索认可、掌控或安全感。',
      ],
      'guide',
    ) +
    row(deeper[2], 'quick') +
    '</div>' +
    heading('When you feel stuck|卡住时') +
    exerciseLinks(['balance', 'think', 'pride', 'deeper', 'judgements', 'happiness']) +
    heading('Habits to explore|探索习惯') +
    exerciseLinks(['worry', 'analysing', 'doing']) +
    heading('Release Technique|释放技巧') +
    exerciseLinks(['compare', 'door', 'either', 'fast']) +
    heading('The Sedona Method|塞多纳释放法') +
    '<div class="cluster">' +
    launch('first', 'Pencil exercise|铅笔练习') +
    launch('feelings', methods[1][1]) +
    launch('triple', methods[4][1]) +
    '</div>'
  );
}
function explore() {
  return (
    intro(
      'Life situations|生活情境',
      'Choose something you’re dealing with today.|选择今天想面对的一件事。',
    ) +
    '<div class="rows">' +
    row(deeper[0], 'guide') +
    row(
      [
        'conversation',
        'Before or after a conversation|对话前后',
        'Work through a difficult interaction.|回顾或预想一次不容易的交流。',
      ],
      'cap',
    ) +
    row(
      [
        'tasks',
        'Things I have to do|非做不可的事',
        'Notice the pressure behind a task.|觉察任务背后的压力。',
      ],
      'stuck',
    ) +
    '</div>' +
    heading('Money|金钱') +
    exerciseLinks(['payment', 'receiving']) +
    heading('More situations|更多情境') +
    groups
      .map(([title, items]) =>
        group(
          title,
          '<div class="cluster">' +
            items
              .map((item) => button(item[0], () => start('focusTopic', { i: topics.indexOf(item) })))
              .join('') +
            '</div>',
        ),
      )
      .join('') +
    heading('Relationships with yourself and others|与自己和他人相处') +
    '<div class="cluster">' +
    launch('self', 'Self-approval|自我认可') +
    launch('love', 'Exploring love|探索爱') +
    '</div>'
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
function journal() {
  return section(
    'Gains journal|收获日记',
    '<p>' +
      t(
        'Keep a dated example of what changed in how you felt, acted or related to someone. Save a note here only if you wish. Anyone using this browser profile can read it.|用日期记录感受、行动或人际互动的变化。可以选择是否保存笔记。使用此浏览器的人都可以看到已保存的内容。',
      ) +
      '</p>' +
      gainForm() +
      button('Save note on this device|在本机保存笔记', () => saveItem('gain'), 'primary') +
      '<p role="status" id="status"></p>' +
      button('Read saved notes|查看已存笔记', () => goTo('saved', { gainsOnly: true }), 'plain') +
      '<small class="credit">' +
      bookRef('A', '106–108') +
      '</small>',
  );
}
function gainForm() {
  return (
    '<label for="category">' +
    t('Type of gain|收获类别') +
    '</label><select id="category">' +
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
    '</select>' +
    field('gain')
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
function learn() {
  return (
    intro(
      'Study|学习',
      'A short explanation, an everyday example and a chance to try it.|简单说明、日常例子，再亲自试一试。',
    ) +
    '<div class="cluster">' +
    launch('first', 'First practice|第一次练习') +
    button('Six Steps|释放六步法', () => goTo('six')) +
    button('Feelings chart|情绪表', () => goTo('chart')) +
    '</div><br>' +
    syllabus
      .map(([name, items]) =>
        group(
          name,
          items
            .map((item) => button(item[0], () => goTo('lesson', { i: lessons.indexOf(item) }), 'plain'))
            .join(''),
        ),
      )
      .join('') +
    workbookSources() +
    references() +
    group(
      'About Allowing|关于 Allowing',
      '<p>' +
        t(
          'Independent practice prompts inspired by Lester Levenson, Larry Crane’s Release Technique and The Sedona Method. These are adaptations for personal reflection. Choose manageable situations, pause whenever needed and seek support if something feels overwhelming.|本应用是独立创作的自我觉察练习，灵感来自莱斯特·利文森、拉里·克兰的释放技巧和塞多纳释放法。请选择能承受的情境，随时暂停。若感到难以承受，请寻求支持。',
        ) +
        '</p><p><a href="https://www.releasetechnique.com/" target="_blank" rel="noopener">Release Technique ↗</a> · <a href="https://www.sedona.com/" target="_blank" rel="noopener">The Sedona Method ↗</a></p>',
    )
  );
}
function illustration(key) {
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
    'AGFLAP–CAP',
    '<p>' +
      t(
        'Choose a state by the feeling or action you recognise. The first six initials form AGFLAP. The final three form CAP. Several may fit.|从感受或行动选一个相近的状态。前六种英文首字母为 AGFLAP，后三种为 CAP。可能不止一种符合。',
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
    t(fieldNames[key]) +
    t(' (optional)|（选填）') +
    '</label><textarea id="entry" maxlength="1000" rows="2" data-key="' +
    key +
    '">' +
    esc(s[key] || '') +
    '</textarea>'
  );
}
function practiceHint(v) {
  const essential =
    v.field ||
    v.reference ||
    [
      'first',
      'door',
      'open',
      'blank',
      'cap',
      'wanting',
      'capAgain',
      'fromCap',
      'imagine',
      'holdGoal',
      'block',
      'finish',
      'think',
      'lighter',
      'unwind',
      'welcome1',
      'welcome2',
      'welcome3',
    ].includes(s.page);
  if (simple && s.page === 'worksheet' && s.book !== 'fast') return '';
  if (simple && !essential) return '';
  if (!essential && ['crane', 'lester', 'guide'].includes(practiceCredit(s))) {
    return (
      '<details class="explain"><summary>' +
      t('What does this mean?|这是什么意思？') +
      '</summary><p>' +
      t(v.body) +
      '</p></details>'
    );
  }
  return '<p>' + t(v.body) + '</p>';
}
function practice() {
  const v = plan(s);
  const resume = s.page === 'worksheet' ? { next: 'bookReturn' } : {};
  const previousPrompt =
    s.next === 'bookReturn' && s.book && !s.reaction?.trim()
      ? t(workbooks[s.book].prompts[s.prompt][0])
      : null;
  const showFocus = [
    previousPrompt,
    s.focus,
    v.field === 'task' ? null : s.task,
    v.field === 'quality' ? null : s.quality,
    v.field === 'reaction' ? null : s.reaction,
    s.mood != null ? t(feelings[s.mood]) : '',
  ].filter(Boolean);
  const context = ['focus', 'gain'].includes(v.field) ? '' : showFocus.map(esc).join(' · ');
  const save =
    v.field === 'gain' || v.field === 'focus'
      ? button(
          v.field === 'gain'
            ? 'Save note on this device|在本机保存笔记'
            : 'Save focus on this device|在本机保存主题',
          () => saveItem(v.field),
          'plain',
          icon('saved', 17),
        )
      : '';
  return (
    '<section class="session"><span class="eyebrow">' +
    t(v.tag) +
    (v.count ? ' · ' + v.count + ' / 4' : '') +
    '</span>' +
    (simple && s.page !== 'finish'
      ? ''
      : credit(v.credit || practiceCredit(s), v.reference || practiceRefs[s.page])) +
    (context ? '<div class="focus">' + context + '</div>' : '') +
    (v.orb ? '<div class="orb"></div>' : '') +
    '<h2>' +
    t(v.title) +
    '</h2>' +
    (v.image ? illustration(v.image) : '') +
    practiceHint(v) +
    (v.field === 'gain' ? gainForm() : v.field ? field(v.field) : '') +
    (v.showLog ? renderLog() : '') +
    save +
    '<div id="status" role="status"></div>' +
    '<div class="answers">' +
    v.options
      .map(([label, page, patch], i) =>
        button(
          label,
          () => advance(page, patch),
          i === 0 && [more, done, 'Begin|开始', 'Done|完成'].includes(label) ? 'primary' : '',
        ),
      )
      .join('') +
    '</div></section>' +
    (s.page === 'finish'
      ? ''
      : '<div class="tools">' +
        button('I need help|需要帮助', () => goTo('help', resume), 'plain') +
        button('Feelings|情绪', () => goTo('chart', resume), 'plain') +
        button('Six Steps|六步法', () => goTo('six'), 'plain') +
        button('CAP', () => goTo('cap', { ...resume, fromCap: false, want: null }), 'plain') +
        '</div>')
  );
}
function help() {
  return section(
    'What would help?|需要哪种帮助？',
    '<p>' +
      t(
        'Keep your focus and try another approach. Use Back to return.|保留当前主题，换一种方式试试。点返回即可回到刚才的步骤。',
      ) +
      '</p><div class="cluster">' +
      [
        ['think', 'I keep analysing|我总在分析'],
        ['blank', 'I feel nothing|没感觉'],
        ['effort', 'I’m forcing it|我在用力'],
        ['resist', 'I’m reluctant|我不情愿'],
        ['approvalCheck', 'I’m judging myself|我在苛责自己'],
        ['unknown', 'I can’t name it|我说不清'],
      ]
        .map(([page, label]) => button(label, () => goTo(page)))
        .join('') +
      '</div>' +
      group('Loosening your grip|松开紧抓', illustration('pencil') + '<p>' + t(lessons[3][1]) + '</p>') +
      group(
        'Allowing a feeling|允许感受',
        illustration('cloud') +
          '<p>' +
          t(
            'A cloud can stay in the sky. Let the feeling be here without making it move.|云可以停在空中。让感受留在这里，不必让它移动。',
          ) +
          '</p>',
      ) +
      button('Return to my practice|返回练习', back, 'primary'),
  );
}
// Only a deliberate save writes personal content. Browser history contains numeric positions.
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
          (key === 'focus' ||
            ((x.category || 0) === category &&
              new Date(x.date).toDateString() === new Date().toDateString())),
      )
    ) {
      list.unshift({ key, value, category, date: Date.now(), start: s.start, i: s.i });
      localStorage.setItem(storageKey, JSON.stringify(list));
    }
    status.textContent = t(
      'Saved on this device. Open the bookmark to view or delete.|已保存在本机。点书签即可查看或删除。',
    );
  } catch {
    status.textContent = t(
      'Storage unavailable. Your entry was not saved.|本机存储不可用，内容未保存。',
    );
  }
}
function saved() {
  let list;
  try {
    list = readItems();
  } catch {
    return section(
      'Saved|已保存',
      '<p>' + t('Saved items are unavailable in this browser.|此浏览器无法读取保存的内容。') + '</p>',
    );
  }
  return (
    intro(
      s.gainsOnly ? 'Saved gains|已保存的收获' : 'Saved|已保存',
      'Only items you choose to save are kept in this browser. Others using this profile can read them. Clearing site data removes them.|仅在本浏览器保留你选择保存的内容。使用此浏览器的人也可以看到。清除网站数据会移除这些内容。',
    ) +
    (s.gainsOnly ? ['gain'] : ['focus', 'gain'])
      .map(
        (key) =>
          heading(key === 'focus' ? 'Saved focuses|保存的主题' : 'Gains journal|收获日记') +
          (list
            .filter((x) => x.key === key)
            .map(
              (item) =>
                '<div class="note">' +
                (key === 'focus'
                  ? '<button class="plain" data-tap="' +
                    (handlers.push(() =>
                      start(
                        Object.hasOwn(entryPoints, item.start) ||
                          Object.hasOwn(workbooks, item.start) ||
                          item.start === 'focusTopic'
                          ? item.start
                          : 'guide',
                        { focus: item.value, i: item.i },
                      ),
                    ) -
                      1) +
                    '">' +
                    esc(item.value) +
                    '</button>'
                  : '<small>' +
                    t(gainTypes[item.category] || gainTypes[0]) +
                    '</small><p>' +
                    esc(item.value) +
                    '</p>') +
                '<div class="line"><small>' +
                esc(new Date(item.date).toLocaleDateString(language)) +
                '</small>' +
                button(
                  'Delete|删除',
                  () => {
                    if (!confirm(t('Delete this saved entry?|删除这条内容吗？'))) return;
                    try {
                      localStorage.setItem(
                        storageKey,
                        JSON.stringify(
                          readItems().filter(
                            (x) =>
                              x.date !== item.date ||
                              x.value !== item.value ||
                              x.key !== item.key ||
                              x.category !== item.category,
                          ),
                        ),
                      );
                      render();
                    } catch {
                      alert(t('Could not delete this item.|无法删除这条内容。'));
                    }
                  },
                  'plain',
                ) +
                '</div></div>',
            )
            .join('') ||
            '<p>' +
              t(
                key === 'focus'
                  ? 'Use Save focus at the beginning of a guided practice.|在引导练习开始时可保存主题。'
                  : 'At the end of a practice, choose Save note to keep a reflection.|练习结束时可以选择保存笔记。',
              ) +
              '</p>'),
      )
      .join('')
  );
}
const views = {
  home,
  deep,
  journal,
  explore,
  learn,
  lesson,
  chart,
  help,
  saved,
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
  const open = [...app.querySelectorAll('details')].map((d) => d.open);
  handlers = [];
  const tab = tabs.indexOf(s.tab);
  document.querySelectorAll('nav a').forEach((el, j) => {
    el.textContent = t(tabNames[j]);
    if (tab === j) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  $('#saved').innerHTML =
    icon('saved') +
    '<span class="visually">' +
    t('Saved focuses and notes|保存的主题和笔记') +
    '</span>';
  $('#saved').classList.toggle('active', s.page === 'saved');
  const active = !Object.hasOwn(views, s.page);
  const bar = tabs.includes(s.page)
    ? ''
    : '<div class="bar">' +
      button('Back|返回', back, 'plain', icon('back', 18)) +
      (active && s.page !== 'finish'
        ? button(
            simple ? 'Show guidance|显示说明' : 'Simple mode|精简模式',
            () => {
              simple = !simple;
              render(true);
            },
            'plain',
          )
        : '') +
      (s.start && !['finish', 'audio'].includes(s.page)
        ? button('Finish|结束', () => goTo('finish'), 'plain')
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
  const reading = Object.hasOwn(views, page);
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
  if (page === 'unwind' && s.page === 'unwind' && patch.unwind === s.unwind) {
    s.repeat = (s.repeat || 0) + 1;
    render();
    return;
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
  if (e.target.id === 'entry') s[e.target.dataset.key] = e.target.value;
});
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tap]');
  if (el) handlers[Number(el.dataset.tap)]();
});
document.addEventListener('allowing-language-change', () => {
  stopAudio();
  render(true);
});
$('#saved').onclick = () => (s.page === 'saved' ? back() : goTo('saved'));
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
          'journal',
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
      : ['tasks', 'conversation', 'payment', 'receiving', 'goal', 'love'].includes(page)
        ? 'explore'
        : ['chart', 'six', 'first'].includes(page)
          ? 'learn'
          : [
                'pause',
                'morning',
                'evening',
                'guide',
                'quick',
                'self',
                'journal',
                'listen',
                'saved',
                'stuck',
              ].includes(page)
            ? 'home'
            : 'deep',
    start: Object.hasOwn(views, page) ? null : page,
  };
  if (page === 'goal' && Object.hasOwn(examples, example)) s.focus = translate(examples[example]);
  history.replaceState({ id: sessionId, level: 0 }, '');
  render();
}

init();
