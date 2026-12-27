// English and Simplified Chinese live together so each prompt has a matching translation.
const steps = [
  'Choose freedom. Would I choose inner freedom over the urge to win approval, take control or feel secure?|选择自由。比起追求认可、掌控或安全感，我是否更想要内在的自由？',
  'Decide that you can let go and be free.|决定自己可以放下，获得自由。',
  'Trace the feeling to a want. Can I let go of wanting approval, control or security?|从感受找到背后的渴求。我能否放下对认可、掌控或安全感的渴求？',
  'Keep releasing as wants arise, on your own and with others.|持续释放。无论独处还是与人相处，渴求出现时就练习放下。',
  'If stuck, release wanting to control or change the stuckness.|卡住时，放下想要掌控或改变这份卡住感的渴求。',
  'Continue releasing. Let go of the feeling that’s here now, even after a shift. Notice whether you feel lighter or happier, and repeat if you wish.|持续释放。即使已有变化，也可以放下当下的感受，看看是否更轻松、更快乐。愿意的话，可以继续。',
];
const stepNote =
  'This adaptation follows the three wants in Crane’s Six Steps. The Sedona workbook also lists separation. In this version, step six invites you to continue without requiring a particular result.|这里采用克兰课程六步法中的三种渴求。塞多纳手册还列出分离。第六步邀请你继续释放，不要求达到某种结果。';
const feelings = [
  'Apathy|冷漠',
  'Grief|悲伤',
  'Fear|恐惧',
  'Lust / craving|强烈渴望',
  'Anger|愤怒',
  'Pride|骄傲',
  'Courageousness|勇气',
  'Acceptance|接纳',
  'Peace|平静',
];
const feelingHints = [
  'Numb or withdrawn|麻木、退缩',
  'Sad or missing someone|伤心、思念',
  'Hesitating or bracing|犹豫、戒备',
  'Reaching for more|渴望得到更多',
  'An urge to lash out|想反击',
  'Defending your position|维护自己的立场',
  'Ready to act|愿意行动',
  'Letting things be|允许现状',
  'A sense of stillness|内心安定',
];
const groups = [
  [
    'Everyday experiences|日常生活',
    [
      [
        'Overthinking|想太多',
        'What are you hoping to solve by thinking it through one more time?|再想一遍，你希望解决什么？',
        'think',
      ],
      [
        'Procrastination|拖延',
        'Imagine starting for just two minutes. What do you resist about that?|想象只开始做两分钟。你在抗拒什么？',
      ],
      [
        'Uncertainty|不确定感',
        'What would you need to know before you could relax?|你觉得必须先知道什么，才能放松？',
      ],
      [
        'Comparison|比较',
        'What would being ahead of them mean about you?|如果你比对方优秀，那对你意味着什么？',
      ],
      ['Regret|后悔', 'What moment do you keep trying to rewrite?|你一直希望改写哪一刻？'],
      [
        'A difficult decision|难以抉择',
        'Picture choosing one option. What do you fear losing?|想象选了其中一个。你怕失去什么？',
      ],
      ['Expectations|期待', 'How do you feel things should have gone?|你认为事情本来应该怎样发展？'],
      [
        'Self-criticism|自我批评',
        'What are you telling yourself you should have done?|你在责怪自己本来应该做什么？',
        'approvalCheck',
      ],
    ],
  ],
  [
    'Relationships|人际关系',
    [
      [
        'Wanting love|渴望被爱',
        'What are you waiting for this person to say or do?|你在等对方说什么或做什么？',
        'love',
      ],
      [
        'Wanting someone to change|希望对方改变',
        'Which behaviour do you keep trying to change? You can keep your boundaries.|你一直想改变对方的哪个行为？你可以保留自己的界限。',
      ],
      [
        'Being understood|渴望被理解',
        'What would it mean if they never understood your side?|如果对方始终无法理解你的立场，那意味着什么？',
      ],
      [
        'Resentment|怨恨',
        'What still feels unfair? You do not need to forgive anyone here.|你仍觉得什么不公平？你不必原谅任何人。',
      ],
      [
        'Fear of rejection|害怕被拒绝',
        'What would a “no” seem to say about you?|如果被拒绝，你会怎样看自己？',
      ],
      [
        'Giving and receiving love|付出与接受爱',
        'What happens when you imagine accepting kindness without repaying it?|想象接受善意而不必回报，你有什么感受？',
        'love',
      ],
      [
        'Attachment to someone|对某人的依恋',
        'What do you feel only this person can give you?|你觉得只有这个人能给你什么？',
      ],
    ],
  ],
  [
    'Money and success|金钱与成功',
    [
      [
        'Not having enough|害怕不够',
        'What specific moment comes to mind when you think about running short?|想到钱不够时，首先浮现哪个场景？',
      ],
      [
        'Financial security|财务安全感',
        'What would having enough saved allow you to feel?|如果存够了钱，你会有什么感受？',
      ],
      [
        'Receiving money|收钱',
        'Imagine being paid well for something that came easily to you. What comes up?|想象轻松完成一件事还得到丰厚报酬。你有什么感受？',
      ],
      [
        'Spending money|花钱',
        'Think of a recent purchase. Is there a judgement about it?|想想最近的一次消费。你对此有什么评判？',
      ],
      [
        'Losing money|害怕损失',
        'What would you like to be able to guarantee about the future?|对于未来，你希望得到什么保证？',
      ],
      [
        'Success and responsibility|成功与责任',
        'If things took off tomorrow, what would you miss about today?|如果明天一切都成功了，你会怀念现在的什么？',
      ],
      [
        'Business results|业务表现',
        'When sales fall short, what do you make that mean about you?|当业绩不如预期，你会怎样评价自己？',
      ],
    ],
  ],
  [
    'Beliefs and resistance|信念与抗拒',
    [
      [
        'A limiting belief|限制性信念',
        'Finish “I could never …” What happens as you hear yourself say it?|补完整“我永远做不到……” 听见自己这么说时，有什么感受？',
      ],
      [
        'Resisting release|抗拒释放',
        'What might you lose if you let go of this feeling?|如果放下这份感受，你可能会失去什么？',
      ],
      [
        'Wanting to be free|渴求自由',
        'Do you feel you have to be free before you can be okay?|你是否觉得非得先获得自由，才能安心？',
      ],
      [
        'Holding on|紧抓不放',
        'What does holding on seem to protect you from?|紧抓不放似乎在保护你免受什么伤害？',
      ],
      [
        'Being right|坚持自己是对的',
        'If nobody agreed with you, what would that feel like?|如果没有人赞同你，你会有什么感受？',
      ],
    ],
  ],
];
const syllabus = [
  [
    'Getting started|开始练习',
    [
      [
        'What is releasing?|什么是释放？',
        'Releasing here means exploring whether you can loosen your grip on a reaction. You can still care about the situation and act on it.|这里的释放，是探索自己能否放松对某个反应的紧抓。你依然可以在乎这件事，也可以采取行动。',
        'You can feel hurt by a message and wait before replying. Is there room for that pause?|看到消息后很受伤，也可以等一下再回复。能给自己这一点空间吗？',
        'first',
      ],
      [
        'How do I let go?|怎样放下？',
        'Notice something small. Allow it for one breath. Ask whether you could ease your hold on it. Give yourself time to feel the answer.|从小事开始。让感受在这里停留一个呼吸。问自己能不能松开一点，给自己时间感受答案。',
        'Try it with the impatience of waiting for a lift. Nothing needs to vanish.|等电梯时可以用那份不耐烦来练习。感受不必消失。',
        'quick',
      ],
      [
        'Four ways to handle a feeling|面对感受的四种方式',
        'Crane distinguishes hiding a feeling, acting it out, distracting yourself from it and releasing your hold on it. Notice which you’re doing. You can still choose to speak up.|克兰区分四种方式：压抑、发泄、转移注意和释放。觉察自己正在做什么。你仍然可以选择表达意见。',
        'After a difficult email, do you bottle it up, snap back, scroll to escape or pause and let go of the urge to react?|收到棘手的邮件时，你是憋着、冲动回击、刷手机逃避，还是停下放开那份冲动？',
        'quick',
        null,
        ['T', '32'],
      ],
      [
        'The pencil exercise|铅笔练习',
        'Gently hold a pencil, then open your palm. It can rest there freely. If you like, let it roll onto a table.|轻握一支铅笔，然后摊开手。它可以自然地留在手上，也可以滚到桌面上。',
        'Try opening your hand around a worry. Can you let it rest without making it leave?|想象自己对着一份担忧摊开手。可以让它停留，不急着赶走吗？',
        'first',
        'pencil',
      ],
      [
        'Three questions|三个问题',
        '“Could I?” is about possibility. “Would I?” asks about willingness. “When?” lets you choose the timing. Pause between questions.|“能不能”问的是可能性，“愿不愿意”问的是意愿，“什么时候”让你选择时机。每问一句，停一下。',
        '“I could, but I don’t want to” is an honest answer. Explore the reluctance if you like.|“我能，但我不愿意”也是真实的回答。你可以继续探索这份不情愿。',
        'feelings',
      ],
      [
        'The Six Steps|释放六步法',
        stepNote,
        'If you are pushing for a result, go straight to step five.|如果你正急着看到结果，可以直接试试第五步。',
        'wants',
        'steps',
      ],
    ],
  ],
  [
    'Understanding wants|理解渴求',
    [
      [
        'What lies underneath a feeling?|感受下面有什么？',
        'In Larry Crane’s approach, a want is the pull to get something you feel you lack. The three wants are useful prompts. You can skip the label.|在拉里·克兰的方法里，渴求是急于获得自己觉得缺少的东西。三种渴求只是提示，你也可以不分类。',
        'Waiting for a reply might involve wanting to be liked, to speed things up or to know all is well.|等回复时，你可能想被喜欢，想催促对方，或想确认一切都好。',
        'picker',
      ],
      [
        'Approval|认可',
        'Look for the wish to feel liked, understood or valued. See whether some of that acceptance can come from you.|留意想被喜欢、理解或重视的愿望。看看自己能否给自己一些接纳。',
        'After a meeting, are you replaying your words to check that everyone liked you?|开完会后反复回想自己的发言，是想确认大家都喜欢你吗？',
        'approval',
      ],
      [
        'Control|掌控',
        'Notice the demand that events, people or even your feelings must change. You can still make decisions and set limits.|觉察那份非要事情、别人或自己的感受改变的冲动。你依然可以做决定，设定界限。',
        'Could you ask someone to meet a deadline without needing to dictate every detail?|你可以请对方按时完成，而不要求每个细节都由你决定吗？',
        'control',
      ],
      [
        'Security|安全感',
        'Wanting a guarantee can feel like lacking security. Notice that feeling, release what you can, then check what changed. Take care of any immediate danger first.|想得到保证时，也许会感到缺少安全感。觉察这份匮乏，试着放下，再感受有什么变化。若有现实危险，请先保障安全。',
        'Once you have checked your plans, is part of you still looking for a guarantee?|确认计划后，你是否仍在寻求一个保证？',
        'security',
      ],
      [
        'Wanting and having|渴求与拥有',
        'In this practice, wanting points to a felt lack. Notice how wanting something feels. Let go of the lack if you can, then check how it feels to have it. Repeat only if you wish.|在这个练习里，渴求指向内心的匮乏感。先感受想要，再试着放下匮乏感，然后体会拥有的感觉。愿意的话可以重复。',
        'Think of waiting for praise. Can you let go of the feeling of lacking approval and give yourself some now?|想起等待赞美的时刻。能否放下缺少认可的感觉，现在就给自己一些认可？',
        'compare',
      ],
      [
        'Can I still want things?|我还能有愿望吗？',
        'Preferences and ambition can stay. Explore the pressure you put on a particular outcome.|你依然可以有偏好和抱负。试着看看自己给某个结果附加了多少压力。',
        'I would love my business to grow. Could I let go of needing it to prove my worth?|我希望事业发展。我能否放下非得靠它证明自己价值的需要？',
        'goal',
      ],
    ],
  ],
  [
    'Going deeper|深入了解',
    [
      [
        'Nine emotional states|九种情绪状态',
        'The chart groups experiences into apathy, grief, fear, lust or craving, anger, pride, courageousness, acceptance and peace. They can overlap.|情绪表分为冷漠、悲伤、恐惧、强烈渴望、愤怒、骄傲、勇气、接纳与平静。它们可以同时出现。',
        'You might feel afraid and willing at once. Pick a word that fits today without ranking yourself.|你可以既害怕又愿意面对。选一个贴切的词就好，无需给自己打分。',
        'chart',
      ],
      [
        'What is CAP?|什么是 CAP？',
        'CAP stands for courageousness, acceptance and peace. Begin by deciding you can face a problem. You can also start in a state you already recognise.|CAP 指勇气、接纳与平静。先决定自己可以面对问题，也可以从熟悉的状态开始。',
        '“I can face this” may feel possible even on a day when peace feels far away.|即使今天无法平静，你也许仍能感到“我可以面对”。',
        'cap',
      ],
      [
        'Releasing from CAP|从 CAP 释放',
        'Decide that you are bigger than the problem. Make that decision again. Notice how you relate to it, then look for any remaining want for approval, control or security.|决定自己比问题更强大，再做一次这个决定。觉察你对问题的感受，然后看看是否还在渴求认可、掌控或安全感。',
        'Before a difficult call, could you decide to face it and let go of needing the other person to agree?|在一通难打的电话前，能否决定面对它，放下非要对方同意的渴求？',
        'cap',
      ],
      [
        'Attachment and aversion|执着与抗拒',
        'Look at both having a goal and going without it. For each outcome, notice what pulls you towards it and what makes you push it away.|分别想象实现与没有实现目标。对每种结果，看看自己想抓住什么，又想推开什么。',
        'You may long for a promotion and dread having less time at home.|你可能盼望升职，也担心陪伴家人的时间变少。',
        'topic',
      ],
      [
        'The goal behind the goal|目标背后的目标',
        'Ask what reaching your goal would let you experience. See whether a trace of that quality is available today.|问自己实现目标后会体验到什么。看看今天能否感受到其中的一点。',
        'Perhaps what you want from more savings is a quiet morning without worry.|也许你想从更多存款中得到的，是一个不用担忧的清晨。',
        'goal',
      ],
      [
        'Being okay either way|两种结果都可以',
        'Hootlessness means you can accept either outcome, even if you prefer one. Try both possibilities without assuming that the goal will eventually happen. Then hold in mind the feeling of having it.|这里的放下执着，指的是即使有所偏好，也能接受两种结果。不要预设目标最终一定会实现。感受这两种可能，再体会已经拥有它的感觉。',
        'You would love the job. Is it okay if you get it? Is it okay if you don’t? If there’s a reaction, start there.|你很想得到这份工作。得到它，可以吗？没有得到它，也可以吗？若有反应，就从那里开始。',
        'either',
      ],
      [
        'Giving yourself approval|给自己认可',
        'Let go of self-disapproval, a little at a time. Offer yourself approval without needing a reason. Notice where it comes from and give yourself more. If that feels difficult, check for disapproval again.|一点点放下对自己的否定。无需理由地给自己认可，觉察它从哪里来，再给自己更多。若做不到，再看看有没有自我否定。',
        'You can correct a mistake without calling yourself a failure.|你可以改正错误，无需认定自己很失败。',
        'self',
      ],
      [
        'Releasing during the day|日常持续释放',
        'Notice a contraction in the chest or stomach. Imagine opening a door there. Let the feeling flow through and leave the door open as you return to your day.|留意胸口或胃部的收紧感。想象在那里打开一扇门，让感受流出去。继续日常活动时，保持那扇门敞开。',
        'Before opening your inbox, picture a little space around the tension. Leave that space open as you read.|打开邮箱前，想象紧张感周围有一点空间。阅读时让这份空间保持敞开。',
        'door',
      ],
    ],
  ],
  [
    'When it feels difficult|遇到困难时',
    [
      [
        'I say yes but nothing happens|我说可以，却没有变化',
        'Let the question land before answering. Notice whether you are checking for a result.|先感受问题再回答。留意自己是否一直在检查结果。',
        'Could the wish for proof be here too?|能否也允许这份想看到证明的心情？',
        'effort',
      ],
      [
        'I feel nothing|我没有感觉',
        'Blankness is enough to begin with. You can also look around and leave the exercise here.|空白也可以是起点。你可以环顾四周，先结束练习。',
        'Can you notice the chair supporting you?|能感觉到椅子支撑着你吗？',
        'blank',
      ],
      [
        'It keeps coming back|感受反复出现',
        'A feeling can return. Work with what is present today without judging the earlier round.|感受可能再次出现。和当下的感受相处，无需评判之前的练习。',
        'Is today’s worry the same, or is there something new to notice?|今天的担忧和以前一样吗？有没有新的发现？',
        'quick',
      ],
      [
        'I am forcing it|我在用力释放',
        'The effort to get a result can become its own focus. See whether you can let go of wanting to control the stuckness itself.|想要练习见效的那份用力，本身也可以是释放的对象。看看能否放下想要掌控卡住感的渴求。',
        'Can you give yourself one breath off from trying?|能给自己一个呼吸的时间，先不努力吗？',
        'effort',
      ],
      [
        'I am afraid to let go|我害怕放下',
        'Respect the part of you that wants to hold on. You can explore its concern without agreeing to release anything.|尊重想抓紧的那一部分。你可以了解它的担忧，无需答应放下任何东西。',
        'Do you worry you might forget something important if you stop holding on?|你是否担心松手后会忘记重要的事情？',
        'resist',
      ],
      [
        'I can’t identify the want|分不清是哪种渴求',
        'Try the closest phrase or stay with the feeling. Several wants may be present.|选一句最贴近的话，或留在感受中。几种渴求可能同时存在。',
        '“I want them to agree” may be about being liked, changing their mind, or both.|“我希望对方同意”可能是想讨人喜欢，也可能想改变对方，或两者都有。',
        'picker',
      ],
      [
        'Am I suppressing it?|我在压抑吗？',
        'If you are pushing a feeling away, notice that push too. You can leave room for both reactions.|如果你想把感受推开，也觉察那份推力。两者都可以存在。',
        'Can you allow sadness and the wish to stop feeling sad?|能否同时允许难过和不想再难过的心情？',
        'triple',
        'cloud',
      ],
      [
        'When am I finished?|什么时候可以结束？',
        'You decide. Stop when you have had enough, even if a feeling remains. If it becomes too much, pause and reconnect with your surroundings.|由你决定。即使感受还在，觉得够了就可以结束。如果感受太强烈，先暂停，留意周围环境。',
        'Would another round help, or would you rather get on with your day?|再来一轮有帮助吗？还是想继续今天的生活？',
        'quick',
      ],
    ],
  ],
];
const lessons = syllabus.flatMap((g) => g[1]);
const topics = groups.flatMap((g) => g[1]);

// Credit the method separately from the wording, examples and navigation.
const sourceLabels = {
  crane: 'Adapted from Larry Crane’s Release Technique|改编自拉里·克兰的释放技巧',
  lester: 'Lester Levenson · Adapted by Allowing|莱斯特·利文森 · Allowing 改编',
  sedona: 'Adapted from The Sedona Method|改编自塞多纳释放法',
  own: 'Allowing exercise|Allowing 原创练习',
  topic: 'Allowing exercise using the three wants|Allowing 原创练习 · 运用三种渴求',
  guide: 'Allowing guide to the Release Technique|Allowing 编写的释放技巧引导',
  notes: 'Allowing practice notes|Allowing 练习笔记',
};
const readingLinks = [
  [
    'Three wants, having and hootlessness|三种渴求、拥有与放下执着',
    'https://www.releasetechnique.com/how-to-hold-in-mind-what-you-want/',
  ],
  [
    'CAP, figuring things out and goal work|CAP、反复思考与目标练习',
    'https://www.releasetechnique.com/the-simple-decision-to-move-your-life-forward/',
  ],
  ['Giving yourself approval|给自己认可', 'https://www.releasetechnique.com/looking-for-love/'],
  [
    'Six Steps · Sedona workbook, p. 70 (PDF)|六步法 · 塞多纳手册第 70 页（PDF）',
    'https://s3.amazonaws.com/Sedona.Method/sedona-method-workbook2.pdf#page=70',
  ],
  ['Pencil exercise and three questions|铅笔练习和三个问题', 'https://www.sedona.com/how-it-works.asp'],
  [
    'Triple Welcoming · Happiness Is Free|三重允许 · Happiness Is Free',
    'https://www.sedona.com/programs/happiness-is-free',
  ],
];
function lessonCredit([title, body, example, to, art]) {
  if (art === 'steps') return 'lester';
  if (art === 'pencil' || to === 'feelings' || to === 'triple') return 'sedona';
  if (
    [
      'approval',
      'control',
      'security',
      'compare',
      'picker',
      'cap',
      'self',
      'door',
      'either',
      'goal',
      'topic',
      'effort',
    ].includes(to)
  )
    return 'guide';
  return 'notes';
}
function practiceCredit({ page, mode }) {
  if (
    [
      'first',
      'feelings',
      'could',
      'would',
      'when',
      'triple',
      'welcome1',
      'welcome2',
      'welcome3',
    ].includes(page)
  )
    return 'sedona';
  if (['freedom', 'decide', 'effort'].includes(page)) return 'lester';
  if (['focusTopic', 'guide', 'notice'].includes(page)) return 'topic';
  if (
    [
      'goal',
      'goalTask',
      'taskFeel',
      'taskReview',
      'unwind',
      'lighter',
      'behind',
      'imagine',
      'object',
      'objectAgain',
      'goalPair',
      'either',
      'without',
      'holdGoal',
      'topic',
      'sides',
      'pair',
      'pairDone',
    ].includes(page)
  )
    return mode === 2 && ['pair', 'pairDone'].includes(page) ? 'own' : 'guide';
  if (
    [
      'cap',
      'capDecide',
      'capAgain',
      'capNotice',
      'capMind',
      'capChoose',
      'state',
      'fromCap',
      'wants',
      'picker',
      'compare',
      'several',
      'wanting',
      'contrast',
      'loosen',
      'moreRelease',
      'wantCheck',
      'have',
      'approvalCheck',
      'self',
      'critic',
      'lessCriticism',
      'lookAgain',
      'esteem',
      'approvalSource',
      'moreApproval',
      'door',
      'open',
      'thinking',
    ].includes(page)
  )
    return 'crane';
  return 'own';
}
