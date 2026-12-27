// PDF page numbers include covers. Instructions and examples are bilingual adaptations.
const books = {
  T: 'The Change Your Life Telecourse Workbook|改变人生电话课程手册',
  A: 'The Abundance Course|丰盛课程',
};
const bookRef = (key, pages) =>
  t(key === 'T' ? 'Change Your Life|改变人生' : books[key]) + ' · PDF ' + pages;
const gainTypes = [
  'Reflection|感想',
  'Feeling|感受',
  'Action|行动',
  'Insight|领悟',
  'Relationship|人际关系',
  'Accomplishment|成果',
];
const workbooks = {
  morning: {
    name: 'Morning preview|清晨预习',
    ref: ['A', '99'],
    focus: [
      'What do you notice as you wake up?|刚醒来时，你注意到了什么？',
      'Give the first sensation or thought a moment. There’s no need to plan the whole day.|给最初的感觉或念头一点空间。不必规划一整天。',
    ],
    prompts: [
      [
        'What do you want most right now?|此刻，你最渴求什么？',
        'See if you’re looking for approval, control or a sense of safety. Start with whatever you can feel.|留意你是否在寻求认可、掌控或安全感。从能感受到的部分开始。',
      ],
      [
        'Which part of today brings up a reaction?|想到今天哪件事时，你有了反应？',
        'Picture one meeting, task or conversation. Notice any resistance before you begin.|想象一次会议、一项任务或一段对话。开始前，留意有没有抗拒。',
      ],
      [
        'When could you pause again today?|今天什么时候可以再停一下？',
        'Choose an everyday cue, like opening your inbox. If remembering feels like another obligation, notice that too.|选个日常提醒，比如打开邮箱时。如果记得练习也成了负担，也可以觉察这份压力。',
      ],
    ],
  },
  pause: {
    name: 'During the day|日间停顿',
    ref: ['T', '62'],
    focus: [
      'What just caught your attention?|刚才什么引起了你的注意？',
      'Think of the last few minutes. Try a short check whenever you notice tension.|回想刚才几分钟。感觉紧绷时，可以做个简短的觉察练习。',
    ],
    prompts: [
      [
        'Is there something you’re afraid might happen?|你担心会发生什么吗？',
        'Notice the outcome you’re bracing for. Is worrying about it a way of trying to feel safer?|看看你在防备哪种结果。担心这件事，是想获得安全感吗？',
      ],
      [
        'Whose response are you trying to change or win over?|你想改变谁的反应，或得到谁的认可？',
        'Notice any pull to manage the situation, impress someone or get reassurance.|觉察是否想控制局面、给人留下好印象，或寻求安慰。',
      ],
      [
        'What are you resisting or pulling away from?|你在抗拒什么，或想远离什么？',
        'You can keep a boundary. Is there room to loosen the tension and see things another way?|你可以保留界限。能否放松一点，换个角度看看？',
      ],
    ],
  },
  evening: {
    name: 'Evening review|晚间回顾',
    ref: ['A', '99, 101'],
    focus: [
      'Which moment from today still lingers?|今天哪一刻还留在你心里？',
      'Replay one short scene as an observer. Leave the verdict on how you did aside.|像旁观者一样回看一个片段，暂时放下对自己表现的评价。',
    ],
    prompts: [
      [
        'What felt unfinished or went unsaid?|有什么事没做完，或有什么话没说出口？',
        'Notice what you were hoping would happen. Is there something worth learning from it?|当时你希望发生什么？这件事有什么值得记住的地方？',
      ],
      [
        'Which want is still there as you look back?|现在回想起来，还有哪份渴求？',
        'Perhaps you wanted someone to agree, an outcome to change or a guarantee that things would work out.|也许你希望对方赞同，事情有所改变，或想确定一切会顺利。',
      ],
      [
        'What would you like to notice sooner tomorrow?|明天你希望早点觉察到什么？',
        'You can take a lesson with you and let go of replaying the scene.|可以记住学到的事，放下反复回想的冲动。',
      ],
    ],
    again: 'Review another moment|回顾另一个片段',
  },
  conversation: {
    name: 'Before or after a conversation|对话前后',
    ref: ['A', '102–103'],
    focus: [
      'Who comes to mind?|你想到了谁？',
      'Picture one interaction, past or upcoming. Keep any boundaries you need. You can stop at any time.|想象一次过去或即将发生的互动。保留需要的界限，随时可以停下。',
    ],
    prompts: [
      [
        'Where do you feel pressure to change each other?|你们之间，谁希望谁改变？',
        'Consider both directions. Can you let them have their view while keeping your own choices?|从双方的角度看看。能否允许对方有自己的看法，同时保留你的选择？',
      ],
      [
        'Where do you notice disapproval?|你觉察到哪些不认可？',
        'Are you judging them or worried about how they judge you? See whether any goodwill feels possible.|你在评判对方，还是担心对方的评价？留意有没有一点善意。',
      ],
      [
        'What felt threatening or defensive on either side?|哪一方感到受威胁或想要防备？',
        'Notice any remaining wish for security. You can take protective action without forcing trust or closeness.|留意对安全感的渴求。你可以采取保护自己的行动，无需勉强信任或亲近对方。',
      ],
    ],
    again: 'Choose someone else|换一个人',
  },
  payment: {
    name: 'Paying a bill|付款时的感受',
    ref: ['T', '75'],
    focus: [
      'Think of a payment you made or need to make.|想一笔已付或将付的款项。',
      'This adapts the Check Exercise to bills and transfers. Leave out bank details and keep payment deadlines.|把支票练习用于账单或转账。请勿填写银行资料，也要按时付款。',
    ],
    prompts: [
      [
        'What happens as you imagine the money leaving?|想象钱付出去时，你有什么感受？',
        'Notice any clenching or sense of not having enough. Keep the practical question of affordability separate.|留意紧绷或觉得不够的感觉。是否负担得起，可以另外实际评估。',
      ],
      [
        'How do you feel towards the person or business being paid?|你对收款的人或机构有什么感受？',
        'Notice resentment, reluctance or the wish for a different amount.|留意不满、不情愿或希望金额有所不同的念头。',
      ],
      [
        'Picture that payment again. What remains?|再次想象付款，还有哪些感受？',
        'You can return to any remaining sense of lack. A feeling is only one part of a money decision.|可以再看看是否还有匮乏感。金钱决定还需要考虑实际情况。',
      ],
    ],
  },
  receiving: {
    name: 'Receiving money|收款时的感受',
    ref: ['T', '50–51'],
    own: true,
    focus: [
      'Imagine receiving a payment.|想象收到一笔款项。',
      'Perhaps it’s a salary, a sale or a refund. Keep amounts and personal details private.|也许是工资、销售款或退款。无需填写金额或个人资料。',
    ],
    prompts: [
      [
        'What would getting this money mean to you?|收到这笔钱对你意味着什么？',
        'What do you imagine it would prove, change or protect?|你觉得它可以证明、改变或保障什么？',
      ],
      [
        'Is any part of you reluctant to receive it?|你有不愿收下它的感觉吗？',
        'Perhaps there’s pressure to earn it again, or a worry about what others will expect.|也许有下次也得赚到的压力，或担心别人有更多期待。',
      ],
      [
        'What if the money were already yours?|如果这笔钱已经属于你呢？',
        'Notice what feels different and any remaining urge to hold on.|觉察有什么不同，以及是否还想紧抓不放。',
      ],
    ],
  },
  tasks: {
    name: 'Things I have to do|非做不可的事',
    ref: ['A', '100'],
    focus: [
      'What do you feel you have to do?|你觉得自己非做什么不可？',
      'Choose one task. Try saying “I have to…” and finish the sentence.|选一项任务。试着说完“我非得……不可”。',
    ],
    prompts: [
      [
        'What feeling comes with “I have to”?|说“非做不可”时，是什么感觉？',
        'Notice any pressure, reluctance or fear of disappointing someone.|留意压力、抗拒或害怕让别人失望的感觉。',
      ],
      [
        'Bring the task to mind again. What comes up next?|再次想起这项任务，又出现什么感受？',
        'A new reaction may be quite different. You can release again and then decide what to do.|新的反应可能很不同。可以再释放一次，再决定怎么做。',
      ],
    ],
    again: 'Choose another task|换一项任务',
  },
  pride: {
    name: 'Releasing pride|释放骄傲',
    ref: ['T', '70–72'],
    focus: [
      'What are you proud of?|你为哪件事感到自豪？',
      'Pick one achievement, trait or position. It could be something subtle, like always knowing the answer.|选一项成就、特质或立场。也可以是很细微的事，比如总是知道答案。',
    ],
    prompts: [
      [
        'What do you want others to recognise?|你希望别人认可什么？',
        'Notice any need for credit, to be right or to prove you can do it again.|留意自己是否渴求赞赏、想证明自己是对的，或想证明还能再做到。',
      ],
      [
        'Could you loosen your grip on that pride?|能否放松对这份自豪的执着？',
        'You can appreciate what you did. See how it feels to let the achievement stand on its own.|你依然可以欣赏自己的成果。试着让这份成绩本身就足够。',
      ],
    ],
    again: 'Explore another source of pride|看看另一件自豪的事',
  },
  deeper: {
    name: 'Judgement and comparison|评判与比较',
    ref: ['T', '73'],
    focus: [
      'Which person or situation brings up a strong reaction?|哪个人或哪件事让你反应强烈？',
      'Pick a manageable example. Try only the questions that fit.|选一个能承受的例子。只做适合你的部分。',
    ],
    prompts: [
      [
        'Where do you notice judgement or guilt?|你觉察到哪些评判或内疚？',
        'Notice whom you blame, including yourself. You can still repair a mistake.|留意自己在责怪谁，包括自己。仍然可以弥补错误。',
      ],
      [
        'Who or what are you pushing away?|你想推开什么人或事？',
        'Is there rejection, resistance or a wish to distance yourself? Your boundaries can stay.|有没有排斥、抗拒或想保持距离的感觉？可以保留你的界限。',
      ],
      [
        'What do you envy or feel jealous about?|你羡慕或嫉妒什么？',
        'What do you imagine the other person has that you lack?|你觉得对方有而你缺少的是什么？',
      ],
      [
        'Who are you placing above or below yourself?|你觉得谁比你强，或不如你？',
        'Can you see both of you as equals for a moment? What image of yourself are you protecting?|能否暂时把彼此看作平等的人？你在维护自己什么样的形象？',
      ],
    ],
  },
  judgements: {
    name: 'Good and bad|好与坏',
    ref: ['T', '74'],
    focus: [
      'What are you judging as good or bad?|你正在评价哪件事的好坏？',
      'Try one small event, such as a comment about your work.|试试一件小事，比如别人对你工作的评价。',
    ],
    prompts: [
      [
        'What feels good about this?|这件事好在哪里？',
        'Is there a part you’re trying to keep exactly as it is?|有没有什么是你想一直保留的？',
      ],
      [
        'What feels bad about this?|这件事不好在哪里？',
        'Notice any impulse to hide, dismiss or push that feeling away.|觉察有没有想掩饰、忽视或推开感受的冲动。',
      ],
    ],
    cycle: true,
  },
  happiness: {
    name: 'Conditions for happiness|快乐的条件',
    ref: ['T', '91'],
    focus: [
      'Where does happiness feel conditional?|在哪件事上，你觉得快乐是有条件的？',
      'Try work, love or money. Listen for “I’ll be happy when…”|可以选工作、感情或金钱。留意“等到……我才会快乐”。',
    ],
    prompts: [
      [
        'What do you believe must happen for you to be happy?|你觉得必须发生什么，你才会快乐？',
        'Notice the demand underneath the preference.|留意愿望背后非要如此的要求。',
      ],
      [
        'What do you feel you must avoid to be happy?|你觉得必须避免什么，才能快乐？',
        'See whether ease is possible for a moment while the situation is still uncertain.|在事情还不确定时，看看能否有片刻轻松。',
      ],
    ],
    cycle: true,
  },
  balance: {
    name: 'What keeps me stuck?|为什么会卡住？',
    ref: ['A', '72–73'],
    focus: [
      'What keeps repeating in your life?|生活中有什么反复出现？',
      'Choose a habit, decision or recurring situation. Alternate one benefit and one cost at a time.|选择一个习惯、决定或反复出现的情境。一次看一个好处，再看一个代价，交替进行。',
    ],
    prompts: [
      [
        'What’s one advantage of keeping things this way?|维持现状有什么好处？',
        'For example, putting off a decision might spare you criticism. If nothing comes up, move on.|例如，推迟决定可能让你避开批评。没有答案也可以继续。',
      ],
      [
        'What’s one disadvantage of keeping things this way?|维持现状有什么坏处？',
        'Perhaps the decision is taking up space in your mind. Notice which want is present now.|也许这个决定一直占据着你的心思。觉察现在有什么渴求。',
      ],
    ],
    cycle: true,
  },
};
// The three paired worksheets use the same sequence for different habits.
for (const [id, name, pages, pull, cost, absence, constant] of [
  [
    'worry',
    'Worrying|担心',
    '63–64',
    'Does worrying seem to keep you prepared?|担心是不是让你觉得有所准备？',
    'What does it cost you to rehearse what could go wrong?|反复预想坏结果有什么代价？',
    'Imagine being unable to worry about this again.|想象以后再也无法为此担心。',
    'Imagine that worrying never stopped.|想象担心一直持续下去。',
  ],
  [
    'analysing',
    'Thinking it over|反复思考',
    '65–66',
    'Does going over it again give you a sense of control?|再想一遍是否让你有掌控感？',
    'Does thinking delay a decision or take time away from something else?|思考有没有拖延决定，或占去其他事情的时间？',
    'Imagine you could never analyse this again.|想象以后再也无法分析这件事。',
    'Imagine that you kept analysing it without a break.|想象自己一刻不停地分析它。',
  ],
  [
    'doing',
    'Needing to do something|非得做点什么',
    '67–68',
    'Does staying busy give you relief or approval?|让自己忙起来，是否带来轻松或认可？',
    'Does rushing into action make it hard to see what matters?|匆忙行动是否让你难以看清什么才重要？',
    'Imagine you could take no further action on this.|想象自己再也无法为此做什么。',
    'Imagine you always had to be doing something about it.|想象自己总得为此做点什么。',
  ],
]) {
  workbooks[id] = {
    name,
    ref: ['T', pages],
    focus: [
      'When do you notice this habit?|什么时候你会注意到这个习惯？',
      'Recall a recent example. Let the thoughts come without editing them.|回想最近的一个例子，让念头自然浮现。',
    ],
    prompts: [
      ['What draws you to this habit?|是什么吸引你延续这个习惯？', pull],
      ['What’s the downside?|它有什么坏处？', cost],
      [
        absence,
        'What would you miss or fear? This is an experiment in imagination.|你会想念什么，或担心什么？这只是想象练习。',
      ],
      [
        'Could you loosen your attachment to it?|能否放下对这个习惯的执着？',
        'Notice any urge to keep it. You can still use your judgement.|觉察想保留它的冲动。你仍能自己做判断。',
      ],
      [
        'What do you like about it, even a little?|哪怕只有一点，你喜欢它什么？',
        'This time, start with the part of you that wants to get rid of it.|这一次，从想摆脱它的那部分感受开始。',
      ],
      [
        'What do you dislike about it?|你不喜欢它什么？',
        'Notice the effort to stop the habit by force.|觉察用力阻止这个习惯的感觉。',
      ],
      [
        constant,
        'If that feels manageable, notice the first reaction. You can skip this image.|如果能承受，就留意第一个反应。也可以跳过这个想象。',
      ],
      [
        'Could you let go of pushing it away?|能否放下推开它的冲动？',
        'See if a choice about what to do next feels clearer.|看看接下来要做什么，是否更清楚了。',
      ],
    ],
  };
}
const fastSteps = [
  [
    'Release first|先释放',
    'Before reaching for a result, pause and release the urgency. Then choose your next action.|急着要结果时，停下释放那份急切，再选择下一步行动。',
  ],
  [
    'Observe|旁观',
    'Watch one reaction unfold. Can you let it pass without immediately following it?|观察一个反应如何展开。能否让它经过，不急着跟着它行动？',
  ],
  [
    'Take responsibility|承担责任',
    'What part of your response can you choose? Other people remain responsible for their actions.|你可以选择如何回应？他人的行为仍由他们负责。',
  ],
  [
    'Notice joy within|觉察内在的喜悦',
    'Notice any enjoyment available before the situation changes.|事情还没有改变时，留意当下是否有一丝喜悦。',
  ],
  [
    'Give freely|自在地给予',
    'Could you give a little kindness without waiting for a return? Respect your limits.|能否给出一点善意，不等回报？也请尊重自己的限度。',
  ],
  [
    'Be yourself|做自己',
    'Notice the role you’re trying to play. What feels natural when you release the need to impress?|觉察自己努力扮演的角色。放下想表现的渴求，怎样做最自然？',
  ],
];
workbooks.fast = {
  name: 'Fast Steps to Freedom|通往自由的捷径',
  ref: ['A', '104'],
  focus: [
    'Choose one idea to try today.|选一个今天想尝试的方向。',
    'Lester Levenson’s six daily suggestions are a separate exercise from the Six Steps. Try one in an ordinary moment.|莱斯特·利文森的六个日常建议是独立于六步法的练习。选一个用在日常生活里。',
  ],
  prompts: fastSteps.map(([, body]) => ['What comes up as you try this?|练习时，浮现了什么？', body]),
};
function workbookView(state) {
  const id = Object.hasOwn(workbooks, state.page) ? state.page : state.book;
  const book = workbooks[id],
    i = state.prompt ?? 0;
  const base = {
    tag: book.name,
    reference: book.ref,
    credit: book.own ? 'own' : id === 'fast' ? 'lester' : 'guide',
  };
  const step = (index) => ({
    book: id,
    prompt: index,
    reaction: '',
    mood: null,
    want: null,
    fromCap: false,
    next: null,
  });
  if (state.page === id) {
    return {
      ...base,
      title: book.focus[0],
      body: book.focus[1],
      field: id === 'fast' ? null : 'focus',
      options:
        id === 'fast'
          ? fastSteps.map(([title], j) => [title, 'worksheet', step(j)])
          : [
              ['Begin|开始', 'worksheet', step(0)],
              ...(['morning', 'evening'].includes(id)
                ? [['Listen to this guide|听语音引导', 'audio', { track: id === 'morning' ? 6 : 7 }]]
                : []),
            ],
    };
  }
  if (state.page === 'bookEnd') {
    const again = book.cycle
      ? ['Try another pair|再看一组', 'worksheet', step(0)]
      : [book.again || 'Start again|重新开始', id, { ...step(0), focus: '' }];
    return {
      ...base,
      title: 'How do you feel about it now?|此刻，你对这件事有什么感受？',
      body: 'Return to the original situation for a moment. You can continue with what you feel now, even if it feels good.|再想起最初的情境。哪怕感觉不错，也可以从此刻的感受继续释放。',
      options: [
        ['Continue releasing · Step 6|继续释放 · 第六步', 'lighter'],
        again,
        ...(id === 'conversation'
          ? [['Review this person again|再回顾一次这个人', 'worksheet', step(0)]]
          : []),
        ['Finish and reflect|结束并回顾', 'finish'],
      ],
    };
  }
  const last = i === book.prompts.length - 1 || id === 'fast';
  const onward = [
    last ? 'Review|回顾' : 'Next question|下一题',
    last ? 'bookEnd' : 'worksheet',
    step(i + 1),
  ];
  const release = ['Find what I want', 'picker', { next: 'bookReturn' }];
  const side = ['worry', 'analysing', 'doing'].includes(id)
    ? i < 4
      ? ' · Attachment| · 执着'
      : ' · Aversion| · 抗拒'
    : '';
  const progress =
    id === 'fast'
      ? t(fastSteps[i][0])
      : t(book.name) + t(side) + ' · ' + (i + 1) + ' / ' + book.prompts.length;
  if (state.page === 'bookReturn')
    return {
      ...base,
      tag: progress,
      title: 'What do you notice now?|现在觉察到什么？',
      body: book.prompts[i][0],
      options: [onward, release, ['Revisit this question|再看这一题', 'worksheet']],
    };
  return {
    ...base,
    tag: progress,
    title: book.prompts[i][0],
    body: book.prompts[i][1],
    field: 'reaction',
    options: [
      release,
      onward,
      ['Stay with the feeling', 'release', { route: 'feeling', next: 'bookReturn' }],
    ],
  };
}

const practiceRefs = {
  goal: ['T', '58–61'],
  object: ['T', '61'],
  objectAgain: ['T', '61'],
  goalTask: ['A', '47'],
  taskFeel: ['A', '47'],
  lighter: ['T', '42–46'],
  finish: ['T', '33–34'],
  wants: ['T', '39–46'],
  compare: ['T', '39–40'],
  wanting: ['T', '39–46'],
  contrast: ['T', '39–40'],
  loosen: ['T', '44–46'],
  moreRelease: ['T', '44–46'],
  wantCheck: ['T', '44–46'],
  have: ['T', '44–46'],
  freedom: ['T', '42'],
  decide: ['T', '42'],
  effort: ['T', '42'],
  thinking: ['T', '19'],
  unwind: ['T', '19'],
  approvalCheck: ['T', '19'],
  self: ['T', '6, 19'],
  critic: ['T', '19'],
  lessCriticism: ['T', '19'],
  esteem: ['T', '19'],
  moreApproval: ['T', '19'],
  topic: ['T', '50–55'],
};
const studyUnits = [
  [
    'Everyday releasing|日常释放',
    [
      [
        'Making time to release|什么时候练习',
        'On waking, notice the first feeling and preview one event. Pause when you feel tension during the day. In the evening, review what you learned and what still bothers you.|醒来觉察最初的感受，预想一件事。白天感到紧张时停一停。晚上回顾学到的事和仍然在意的事。',
        'Before a meeting I notice I’m rehearsing every sentence. What am I trying to control?|会前我在反复排练每句话。我想掌控什么？',
        'morning',
        null,
        ['A', '99–101'],
      ],
      [
        'Working through a conversation|梳理一段对话',
        'Take one interaction through control, approval and security, in that order. Look at both sides of each exchange. You can release a reaction while keeping a boundary.|依次从掌控、认可和安全感去看一次互动。看看双方的反应。可以放下自己的反应，同时保留界限。',
        'I wanted them to agree. What did I imagine their disagreement meant about me?|我希望对方同意。对方不同意，我觉得这说明了自己什么？',
        'conversation',
        null,
        ['A', '102–103'],
      ],
      [
        'What counts as a gain?|什么算收获？',
        'A gain can be a small change in feeling, behaviour, communication or understanding. Date it and describe what you actually noticed. You can leave the page blank.|感受、行为、沟通或理解上的细小变化都可以是收获。记下日期和实际觉察到的事，也可以留空。',
        'I still felt nervous, but I asked for clarification instead of guessing.|我仍有点紧张，但我开口问清楚了。',
        'journal',
        null,
        ['T', '33–34'],
      ],
      [
        'Paying a bill|付款练习',
        'Crane’s Check Exercise uses the moment of paying to notice resistance, including feelings about the recipient. Here you can use a recent payment or transfer.|克兰的支票练习借付款时刻觉察抗拒，包括对收款方的感受。这里可以用最近一次付款或转账练习。',
        'When I pay an invoice I tense up. Is there a sense of lack I could release?|付账时我有点紧张。有没有一份匮乏感可以放下？',
        'payment',
        null,
        ['T', '75'],
      ],
      [
        'When you need an answer|急着找答案时',
        'Notice the wish to solve, decide, know or keep thinking. Ask whether you could release each urge in turn. Then notice self-criticism and offer yourself approval.|觉察想解决、决定、知道答案或继续想的冲动。逐一尝试放下，再觉察自我批评，给自己认可。',
        'I can send the question tomorrow. Could I let go of needing an answer tonight?|明天可以再问。今晚能否放下非得知道答案的渴求？',
        'think',
        null,
        ['T', '19'],
      ],
      [
        'Fast Steps to Freedom|通往自由的捷径',
        'Lester Levenson offers six directions for daily life. Pick just one and see what happens when you apply it. This is a companion to the Six Steps of releasing.|莱斯特·利文森提出六个生活方向。选一个亲自试试，观察结果。可配合释放六步法使用。',
        'Try observing your reaction the next time someone interrupts you.|下次被打断时，试着观察自己的反应。',
        'fast',
        null,
        ['A', '104'],
      ],
    ],
  ],
  [
    'Working with patterns|看见惯性',
    [
      [
        'A goal you can work with|怎样写目标',
        'Name one outcome in the present, in your own words. Make it positive, personal, concise and believable. Leave room for a better outcome and keep the action plan separate. Read it and work with the first reaction.|用自己的话，以现在时写一个目标。简洁、正面、与自己有关、让你觉得可能。为更好的结果留出空间，行动计划另外写。读一遍，觉察第一个反应。',
        '“I enjoy work that gives me time with my family.” What do you feel when you read that?|“我享受一份让我有时间陪伴家人的工作。”读到这里有什么感觉？',
        'goal',
        null,
        ['T', '58–61'],
      ],
      [
        'Pride and recognition|骄傲与认可',
        'Pride may show up as protecting an achievement or needing someone to acknowledge it. Look for the want behind one example at a time.|骄傲有时表现为紧抓成绩，或需要别人肯定。每次选一个例子，看看背后的渴求。',
        'I keep mentioning a past success. What do I hope people will say?|我总提起以前的成绩。我希望别人说什么？',
        'pride',
        null,
        ['T', '70–72'],
      ],
      [
        'Worrying, thinking and doing|担心、思考与行动',
        'Crane noticed how worry led him to analyse, then rush into action. Explore what attracts you to each habit and what you push away.|克兰发现，担心让他不断分析，然后急着行动。看看每个习惯有什么吸引你的地方，又有什么让你抗拒。',
        'I keep checking for a reply. What do I think would happen if I stopped?|我反复查看回复。如果不再查看，我觉得会发生什么？',
        'worry',
        null,
        ['T', '63–69'],
      ],
      [
        'What keeps a pattern going?|为什么习惯会延续？',
        'Alternate a benefit and a drawback of staying stuck. Find the want behind each response, release it and return to the next side.|交替看看维持现状的好处和坏处。找到每个反应背后的渴求，尝试释放，再回到另一面。',
        'Delaying a decision keeps my options open. It also leaves me uncertain.|推迟决定让我保留选择，也让我一直不确定。',
        'balance',
        null,
        ['A', '72–73'],
      ],
      [
        'Conditions for happiness|快乐的条件',
        'Explore both what you insist on having and what you feel you must avoid to be happy. Notice what each condition asks you to hold on to.|看看自己坚持要得到什么，又非得避开什么才会快乐。留意每个条件让你紧抓什么。',
        'I must do well and nobody can criticise me. Which part has the stronger pull?|我必须表现好，也不能有人批评我。哪一部分更强烈？',
        'happiness',
        null,
        ['T', '91'],
      ],
    ],
  ],
];
syllabus.push(...studyUnits);
lessons.push(...studyUnits.flatMap(([, items]) => items));
