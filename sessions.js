// A want is the felt lack in this exercise. Keep the three prompts specific.
const wants = {
  approval: {
    name: 'Approval|认可',
    example: 'I need them to like or understand me.|我需要对方喜欢或理解我。',
    notice: 'Bring up the feeling of wanting approval.|让想要得到认可的感觉浮现。',
    contrast:
      'Does wanting approval feel like having approval or lacking it?|想要得到认可，感觉像已经拥有认可，还是缺少认可？',
    release: 'Could you let go of the feeling that you lack approval?|你能否放下这份缺少认可的感觉？',
    check:
      'Do you feel more approval, less approval or about the same?|现在，你感受到的认可多了、少了，还是差不多？',
    have: 'Could you give yourself approval right now?|此刻，你能给自己认可吗？',
  },
  control: {
    name: 'Control|掌控',
    example: 'I need this to go my way.|事情必须照我的意思发展。',
    notice: 'Bring up the feeling of wanting control.|让想要掌控的感觉浮现。',
    contrast:
      'Does wanting control feel like having control or lacking it?|想要掌控，感觉像已经有了掌控感，还是缺少掌控感？',
    release: 'Could you let go of the feeling that you lack control?|你能否放下这份缺少掌控感的感觉？',
    check:
      'Do you feel more in control, less in control or about the same?|现在，你的掌控感多了、少了，还是差不多？',
    have: 'Could you allow yourself to have a sense of control now?|此刻，你能允许自己拥有掌控感吗？',
  },
  security: {
    name: 'Security|安全感',
    example: 'I need to know everything will be okay.|我需要确定一切都会好。',
    notice: 'Bring up the feeling of wanting security.|让想要安全感的感觉浮现。',
    contrast:
      'Does wanting security feel like having security or lacking it?|想要安全感，感觉像已经有了安全感，还是缺少安全感？',
    release: 'Could you let go of the feeling that you lack security?|你能否放下这份缺少安全感的感觉？',
    check:
      'Do you feel more secure, less secure or about the same?|现在，你的安全感多了、少了，还是差不多？',
    have: 'Could you allow yourself to feel secure now?|此刻，你能允许自己感受到安全感吗？',
  },
};
const capStates = [
  ['Courageousness|勇气', 'Could you decide to face this?|你能否决定面对它？'],
  ['Acceptance|接纳', 'Could you allow this moment to be as it is?|你能否允许此刻如其所是？'],
  [
    'Peace|平静',
    'Could you let yourself be at peace with this for a moment?|你能否允许自己带着这件事，平静片刻？',
  ],
];
const pairs = [
  [
    'What feels good about having this?|拥有它有什么好处？',
    'What feels uncomfortable about having it?|拥有它有什么不舒服的地方？',
    'What would you miss if you could never have it?|如果一直无法拥有，你会想念什么？',
    'Could you soften the feeling that you must have it?|能否松开一些非要拥有它的感觉？',
  ],
  [
    'What do you dislike about this?|你不喜欢它的什么？',
    'Is there anything you like about it?|其中有你喜欢的部分吗？',
    'What comes up if you imagine this always being here?|想象它一直存在，你有什么反应？',
    'Could you loosen the need to push it away?|能否松开一点非要把它推开的需要？',
  ],
  [
    'What does holding on give you?|抓着不放给你带来什么？',
    'What does holding on cost you?|抓着不放让你付出了什么？',
    'What would be good about letting go?|放下有什么好处？',
    'What concerns you about letting go?|放下让你担心什么？',
  ],
];
const goalQuestions = [
  'Is there any attachment to having this goal?|对实现这个目标，还有什么执着吗？',
  'Is there any aversion to having it?|对实现它，还有什么抗拒吗？',
  'Is there any attachment to not having it?|对没有实现它，还有什么执着吗？',
  'Is there any aversion to not having it?|对没有实现它，还有什么抗拒吗？',
];
const goalExamples = [
  'What do you think you can only feel once you have it?|你认为只有实现目标后，才能有什么感受？',
  'Would getting it bring a change you would rather avoid?|实现目标后，有什么变化是你想避开的吗？',
  'What would you get to keep by leaving things as they are?|如果维持现状，你可以保留什么？',
  'What feels hardest about the possibility of going without it?|如果得不到，你最难接受的是什么？',
];
const outcomes = [
  'Is it okay if you have it?|拥有它，你可以接受吗？',
  'Is it okay if you don’t have it?|没有它，你可以接受吗？',
];
const more = 'Continue|继续',
  yes = 'Yes|可以',
  no = 'Not right now|暂时不行',
  unsure = 'I’m not sure|不确定',
  notice = 'Notice|觉察',
  done = 'Finish here|到这里结束';
const finish = [done, 'finish'];
const entryPoints = {
  guide: [
    'Guided release|引导释放',
    'What’s on your mind?|此刻你在意什么？',
    'Choose a feeling, a recent moment or a recurring thought. You can hold it in mind without writing.|选一种感受、最近发生的事或反复出现的想法。也可以只在心里想，不必写下来。',
    'freedom',
  ],
  wants: [
    'Releasing wants|释放渴求',
    'What are you holding on to?|你在紧抓什么？',
    'Think of a moment when you needed something to change.|想起一个很希望事情改变的时刻。',
    'freedom',
  ],
  feelings: [
    'Three questions|三个问题',
    'What are you feeling?|现在有什么感受？',
    'Notice the feeling itself or any sensation that comes with it.|觉察感受本身或伴随它的身体感觉。',
    'could',
  ],
  goal: [
    'Goals · 1 / 6|目标 · 1 / 6',
    'How would you describe one goal as already true?|如果一个目标已经实现，你会怎么说？',
    'Use a short, positive sentence about yourself that feels possible now. Name the result and leave the plan for later. Try “I enjoy work that leaves my evenings free.”|用简短、正面、让自己觉得可能的现在时句子描述结果。计划留到后面再想。比如“我享受一份让我晚上有空的工作”。',
    'behind',
  ],
  topic: [
    'Two sides|探索两面',
    'What would you like to explore?|你想探索什么？',
    'Try receiving money, being in a relationship or letting go itself.|比如收钱、进入一段关系，或放下这件事本身。',
    'sides',
  ],
  triple: [
    'Triple welcoming|三重允许',
    'What would you like to welcome?|你想允许什么？',
    'Bring a situation or recurring thought to mind.|想起一个情境或反复出现的念头。',
    'welcome1',
  ],
  self: [
    'Self-approval|自我认可',
    'What would you like to bring to mind?|你想起了哪件事？',
    'Notice the words you use towards yourself and how they feel.|留意你对自己说了什么，感受如何。',
    'approvalCheck',
  ],
  love: [
    'Exploring love|探索爱',
    'Who comes to mind?|你想到了谁？',
    'Choose yourself or someone else. You can keep your boundaries without forgiving or contacting anyone.|可以是自己或别人。你可以保留界限，无需原谅或联系任何人。',
    'loveWays',
  ],
};
function plan(s) {
  const { page: p, i = 0 } = s;
  if (Object.hasOwn(workbooks, p) || ['worksheet', 'bookReturn', 'bookEnd'].includes(p))
    return workbookView(s);
  const w = wants[s.want],
    state = capStates[s.cap],
    next = s.next || 'check';
  const view = (tag, title, body, options, extra = {}) => ({ tag, title, body, options, ...extra });
  const go = (to) => [more, to];
  const follow = (to) => [
    [yes, to],
    [no, 'resist'],
    [unsure, 'allow'],
  ];
  const choose = (to) => Object.entries(wants).map(([want, v]) => [v.example, to, { want }]);
  const complete = s.fromCap
    ? ['Return to CAP|回到 CAP', 'fromCap']
    : [s.next ? 'Return to practice|回到练习' : 'Check in|看看现在的感受', next];
  const rehearsal = (ahead) => [
    ['Release the want|释放渴求', 'picker', { next: ahead }],
    ['Next question|下一题', ahead],
    ['Start with the feeling|从感受开始', 'notice', { next: ahead }],
  ];
  const input = { field: 'focus' };
  if (Object.hasOwn(entryPoints, p)) {
    const [tag, title, body, to] = entryPoints[p];
    return view(tag, title, body, [['Begin|开始', to]], input);
  }
  switch (p) {
    case 'first':
      return view(
        'First practice|初次练习',
        'Try holding a pencil.|试着握住一支铅笔。',
        'Gently close your hand around it. Notice your grip. Open your fingers. The pencil can stay there or roll off. Try this with a small irritation.|轻轻握住它，感觉手上的力道。摊开手指，让铅笔留着或滚开。接着用一件有点烦心的小事试试。',
        [go('quick')],
        { image: 'pencil' },
      );
    case 'quick':
      return view(
        'Quick release · 1 / 2|快速释放 · 1 / 2',
        'What can you feel right now?|此刻你能感觉到什么？',
        'Notice a sensation or an emotion. You can leave it unnamed.|留意一种身体感觉或情绪。不必给它命名。',
        [
          go('allow'),
          ['Try the open door|试试开门练习', 'door'],
          ['Two-minute guide|两分钟引导', 'audio', { track: 0 }],
        ],
      );
    case 'door':
      return view(
        'Open the door|打开门',
        'Can you feel a contraction in your stomach or chest?|胃部或胸口有收紧的感觉吗？',
        'Imagine opening a door there. Let the feeling flow through it.|想象在那里打开一扇门，让感受从门里流出去。',
        [go('open'), ['I feel nothing|没什么感觉', 'blank']],
        { orb: true },
      );
    case 'open':
      return view(
        'Open the door|打开门',
        'Could you leave the door open?|能让门保持敞开吗？',
        'Let your attention return to the room. See if you can carry this openness into your next activity.|把注意力带回周围。看看能否带着这份敞开继续接下来的事。',
        [go(next), finish],
        { orb: true },
      );
    case 'allow':
      return view(
        s.start === 'quick' ? 'Quick release · 2 / 2|快速释放 · 2 / 2' : 'Allowing|允许',
        'Could you let this be here for a moment?|能否让这份感受在这里待一会儿？',
        'You can leave it alone, like a cloud in the sky. Even the wish for it to go away can be here.|像看着天上的云一样，让它自然存在。连希望它消失的念头也可以在。',
        [
          ['Three questions · Sedona|三个问题 · 塞多纳', 'could'],
          ['Find the want underneath|看看下面的渴求', 'picker'],
          ['It’s hard to allow|很难允许', 'resist'],
          [s.next ? 'Return to exercise|返回练习' : 'Check in|看看现在的感受', next],
          finish,
        ],
      );
    case 'focusTopic':
      return view(
        topics[i][0],
        topics[i][1],
        'Stay with the first reaction. You can keep it in mind or jot down a few words.|留意最初的反应。可以放在心里，也可以写几个字。',
        [go(topics[i][2] || 'notice'), ['Explore both sides|探索两面', 'sides']],
        input,
      );
    case 'notice':
      return view(
        notice,
        'What stands out most?|最明显的是什么？',
        'Start with what you can notice. You can change direction later.|从能觉察到的地方开始。之后可以随时换个方向。',
        [
          ['A feeling or body sensation|情绪或身体感觉', 'allow'],
          ['I keep thinking about it|一直在想', 'think'],
          ['I need something to change|很想改变什么', 'picker'],
          ['I’m resisting it|我在抗拒', 'resist'],
          ['I can’t tell|说不清', 'blank'],
        ],
      );
    case 'freedom':
      return view(
        '01 · Choose freedom|01 · 选择自由',
        'Would you choose freedom over wanting approval, control or security?|比起渴求认可、掌控或安全感，你是否更愿意选择自由？',
        'Could being at ease matter more, just for now, than getting the response you want? This is one way to understand imperturbability.|此刻，内心自在能否比得到想要的回应更重要一点？这就是内在不受扰动的一种体验。',
        [
          [yes, 'decide'],
          [unsure, 'resist'],
          ['Start with the feeling|从感受开始', 'notice'],
        ],
      );
    case 'decide':
      return view(
        '02 · Decide|02 · 做决定',
        'Could you decide that you can let go and be free?|你能否决定自己可以放下，获得自由？',
        'Try “I can let go, even a little.” Notice any objection without arguing with it.|试试“我可以放下，哪怕一点点”。留意反对的声音，不用争辩。',
        [
          ['I decide I can|我决定自己可以', 'picker'],
          ['There’s resistance|有抗拒', 'resist'],
        ],
      );
    case 'compare':
    case 'picker':
      return view(
        p === 'compare' ? 'Wanting and having|渴求与拥有' : '03 · Notice the want|03 · 觉察渴求',
        'Which sounds closest?|哪一句最贴近你？',
        'Several can fit. Pick one to start, or keep working with the feeling.|可能有几个都符合。先选一个，或直接和感受相处。',
        [...choose('wanting'), ['Several of these|不止一种', 'several'], [unsure, 'unknown']],
      );
    case 'several':
      return view(
        notice,
        'Which feels strongest right now?|现在哪一种最明显？',
        'Try one at a time. You can explore another after this round.|一次试一个。这一轮后可以再探索其他的。',
        [...choose('wanting'), ['Stay with the feeling|留在感受中', 'could']],
      );
    case 'unknown':
      return view(
        notice,
        'Leave the label aside.|先不用分类。',
        'Return to the sensation, an image or a few words in your mind. You can release from there.|回到身体感觉、画面或脑海里的几个字。从这里就能开始。',
        [
          ['Work with this feeling|和感受相处', 'could'],
          ['Nothing stands out|没什么明显感觉', 'blank'],
          finish,
        ],
      );
    case 'wanting':
      return view(w.name, w.notice, w.example, [
        go('contrast'),
        ['I can’t feel it|我感受不到', 'unknown'],
      ]);
    case 'contrast':
      return view(
        w.name,
        w.contrast,
        'Pause and sense the difference. Choose what feels true.|停下来感受两者的差别。选符合真实感受的答案。',
        [
          ['Lacking|缺少', 'loosen'],
          ['Having|拥有', 'have'],
          [unsure, 'same'],
        ],
      );
    case 'same':
      return view(
        w.name,
        'What does the wanting itself feel like?|渴求本身是什么感觉？',
        'Notice the pull to get something. If there is no sense of lack, you can leave it there.|留意想得到某样东西的冲动。如果没有匮乏感，就停在这里也可以。',
        [
          ['I notice a sense of lack|我觉察到了匮乏感', 'loosen'],
          ['Stay with the feeling|留在感受中', 'could', { want: null }],
          complete,
        ],
      );
    case 'loosen':
    case 'moreRelease':
      return view(
        w.name,
        p === 'loosen'
          ? w.release
          : s.repeat % 2
            ? 'And a little more?|还能再放下一点吗？'
            : 'Could you let go of a little more of that lack?|能否再放下一点那份匮乏感？',
        s.want === 'security'
          ? 'You can still take the practical steps you need to stay safe.|你仍可以采取必要的行动来保障安全。'
          : 'Keep your preference. Pay attention to the feeling of missing something.|可以保留你的愿望。留意那份觉得缺少了什么的感觉。',
        [
          [p === 'loosen' ? yes : 'A little more|再放一点', 'moreRelease'],
          ['Check how I feel|看看现在的感觉', 'wantCheck'],
          ['I’m forcing it|我在用力', 'effort'],
          [no, 'resist'],
        ],
      );
    case 'wantCheck':
      return view(
        w.name,
        w.check,
        'Compare this to the start of the round. Any answer is welcome.|和这一轮开始时比较一下。如实回答就好。',
        [
          ['More|多了', 'have'],
          ['Less|少了', 'stillWant'],
          ['About the same|差不多', 'stillWant'],
          [unsure, 'unknown'],
        ],
      );
    case 'stillWant':
      return view(
        w.name,
        'Is there still a feeling of wanting?|还有渴求的感觉吗？',
        'If nothing shifted, you can let that be true too.|如果没有变化，也可以如实感受。',
        [['Release some more|继续释放', 'loosen'], ['Notice the effort|觉察用力', 'effort'], complete],
      );
    case 'have':
      return view(
        w.name,
        w.have,
        'Take a moment to experience having it. No need to imagine anyone else changing.|停下来体会拥有的感觉。无需想象别人改变。',
        [
          ['I’m still wanting|仍在渴求', 'loosen'],
          ['Explore another want|探索另一种渴求', 'picker'],
          complete,
          ...(!s.next && !s.fromCap
            ? [['Continue releasing · Step 6|继续释放 · 第六步', 'lighter']]
            : []),
          ...(s.want === 'approval' ? [['Practise self-approval|练习自我认可', 'approvalCheck']] : []),
        ],
      );

    case 'could':
      return view(
        '1 / 3',
        'Could you let go of this feeling?|你能否放下这份感受？',
        'Explore the possibility for a moment. An honest no is welcome.|先看看有没有这个可能。真实的“不”也可以。',
        [
          [yes, 'would'],
          ['Maybe|也许', 'would'],
          [no, 'resist'],
        ],
      );
    case 'would':
      return view(
        '2 / 3',
        'Would you?|你愿意吗？',
        'If you could let go, would you choose to?|如果可以放下，你愿意选择放下吗？',
        follow('when'),
      );
    case 'when':
      return view(
        '3 / 3',
        'When?|什么时候？',
        'Take a moment before answering. You decide the timing.|停一停再回答。由你决定时机。',
        [['Now|现在', next], ['Not yet|还没准备好', 'resist'], finish],
      );
    case 'stuck':
      return view(
        'When you’re stuck|卡住时',
        'What feels difficult?|难在哪里？',
        'You can change what you focus on or stop at any point.|可以换个关注点，也可以随时停下。',
        [
          ['I can’t stop thinking|停不下来地想', 'think'],
          ['I’m trying too hard|太用力了', 'effort'],
          ['I don’t want to let go|我不愿意放下', 'resist'],
          ['I feel nothing|没什么感觉', 'blank'],
          ['I’m judging myself|我在批评自己', 'approvalCheck'],
        ],
      );
    case 'think':
      return view(
        'Overthinking|想太多',
        'What answer are you looking for?|你在寻找什么答案？',
        'Notice the urge to go over the same question again. Is there any new information available right now?|留意想再想一遍的冲动。此刻有新的信息吗？',
        [
          ['Yes, I can act on it|有，可以行动了', 'action'],
          ['No, I’m going in circles|没有，一直在绕圈', 'thinking'],
          [unsure, 'thinking'],
        ],
      );
    case 'unwind': {
      const i = s.unwind || 0;
      const prompts = [
        'Could you release the need to know what to do?|能否放下非要知道该怎么办的渴求？',
        'Could you let go of needing the answer now?|能否放下现在就要知道答案的渴求？',
        'For this moment, could you let go of needing to know anything?|这一刻，能否放下非要知道些什么的渴求？',
        'Could you let go of the urge to keep thinking?|能否放下继续想下去的冲动？',
      ];
      return view(
        'Overthinking|反复思考',
        s.repeat % 2 ? 'Once more. ' + prompts[i].replace('|', '|再问一次。') : prompts[i],
        'Pause for your own answer. You can return to the practical question later.|停一下，等自己的回答。之后可以再处理实际问题。',
        [
          i === 3
            ? ['Notice self-criticism|觉察自我批评', 'approvalCheck']
            : [more, 'unwind', { unwind: i + 1 }],
          ['Stay with this question|再问一次', 'unwind', { unwind: i }],
          complete,
        ],
      );
    }
    case 'thinking':
      return view(
        'Overthinking|想太多',
        'Could you let go of wanting to figure this out?|你能否放下非要想明白的渴求？',
        'If you fear something will go wrong when you stop thinking, allow that fear too.|如果担心停止思考就会出问题，也让那份担心在这里。',
        [
          [more, 'unwind', { unwind: 0 }],
          ['I need certainty|我需要确定感', 'wanting', { want: 'security' }],
          ['I need to fix it|我必须解决它', 'wanting', { want: 'control' }],
          [no, 'resist'],
        ],
      );
    case 'effort':
      return view(
        '05 · Stuckness|05 · 卡住时',
        'Could you let go of wanting to change or control this stuckness?|你能否放下想要改变或掌控这份卡住的感觉的渴求？',
        'Notice any checking, pushing or waiting. Could the effort soften, even if the original feeling stays?|留意检查、用力或等待。即使原来的感受还在，能否松一点力？',
        [[yes, next], [no, 'resist'], finish],
      );
    case 'resist':
      return view(
        'Resistance|抗拒',
        'Could the part that says “no” be here too?|能否也允许那个说“不”的部分存在？',
        'What might holding on protect you from? You do not have to let go before you are ready.|抓紧不放可能在保护你免受什么伤害？没有准备好就不必放下。',
        [
          ['Explore what I need|探索我的需要', 'picker'],
          ['Allow the reluctance|允许不情愿', next],
          ['Take a pause|停一停', 'blank'],
          finish,
        ],
      );
    case 'blank':
      return view(
        'Pause|暂停',
        'Notice where your body is supported.|感受身体被支撑的地方。',
        'Look around. Notice a colour or a sound. You don’t need to create a feeling.|看看四周。留意一种颜色或声音。无需制造感受。',
        [
          ['Something came up|有感觉了', 'allow'],
          [s.next ? 'Return to the exercise|回到练习' : 'Check in|看看现在的感受', next],
          finish,
        ],
      );
    case 'cap':
      return view(
        'CAP',
        'Which feels bigger right now, you or the problem?|此刻，你和问题相比，哪一方更强大？',
        'CAP stands for courageousness, acceptance and peace. Bring one problem to mind and notice how you feel about it.|CAP 指勇气、接纳与平静。想起一件困扰你的事，觉察面对它时的感受。',
        [
          ['The problem|问题', 'capDecide'],
          ['I do|我', 'capAgain'],
          [unsure, 'capDecide'],
          ['Begin in a familiar CAP state|从熟悉的 CAP 状态开始', 'capChoose'],
        ],
      );
    case 'capDecide':
      return view(
        'CAP',
        'Could you decide that you’re bigger than this problem?|你能否决定自己比这个问题更强大？',
        'If it feels genuine, say yes silently or out loud.|如果愿意，可以在心里或出声说“可以”。',
        [
          [yes, 'capAgain'],
          [no, 'resist'],
          ['Try a CAP state|试试一种 CAP 状态', 'capChoose'],
        ],
      );
    case 'capAgain':
      return view(
        'CAP',
        'Could you make that decision again?|你能否再做一次这个决定？',
        'I am bigger than this problem.|我比这个问题更强大。',
        [
          [yes, 'capNotice'],
          ['Pause and notice|停下来感受', 'capNotice'],
          [no, 'resist'],
        ],
      );
    case 'capNotice':
      return view(
        'CAP',
        'How do you feel about the problem now?|现在，你对这个问题有什么感受？',
        'The situation may be the same. Notice how you relate to it.|事情可能没有改变。留意自己面对它时的感受。',
        [go('capMind'), ['I’m pushing myself|我在勉强自己', 'effort']],
      );
    case 'capMind':
      return view(
        'CAP',
        'Could you decide that you’re in charge of your mind?|你能否决定由你来做头脑的主人？',
        'There is no need to stop a thought. Notice whether you can choose where to place your attention.|不必让念头停止。觉察自己能否选择把注意力放在哪里。',
        [
          [yes, 'fromCap'],
          ['Explore a CAP state|探索一种 CAP 状态', 'capChoose'],
          [no, 'resist'],
        ],
      );
    case 'capChoose':
      return view(
        'CAP',
        'Which state can you access right now?|此刻你能进入哪一种状态？',
        'You can start with any one of the three.|三种状态任选一种作为起点。',
        [
          ...capStates.map(([name], cap) => [name, 'state', { cap }]),
          ['I’m not sure|不确定', 'capDecide'],
        ],
      );
    case 'state':
      return view(state[0], state[1], 'Stay with that experience for a moment.|在这份体验中停留片刻。', [
        [yes, 'fromCap'],
        ['Try another state|试试其他状态', 'capChoose'],
        [no, 'resist'],
      ]);
    case 'fromCap':
      return view(
        'CAP',
        'Do you still want approval, control or security?|此刻，你还渴求认可、掌控或安全感吗？',
        'Think of the problem again. Choose the want you notice most, or rest here if none comes up.|再次想起问题，选择最明显的渴求。若没有，就在这里停留片刻。',
        [
          ...Object.entries(wants).map(([want, v]) => [v.name, 'wanting', { want, fromCap: true }]),
          ['I’m not sure|不确定', 'picker', { fromCap: true }],
          ['Rest here|在这里停留', next],
        ],
      );
    case 'approvalCheck':
      return view(
        'Self-approval|自我认可',
        'Are you approving or disapproving of yourself?|此刻，你在认可自己，还是否定自己？',
        'Notice how you feel towards yourself as you bring this situation to mind.|想到这件事时，觉察你对自己的感受。',
        [
          ['Disapproving|否定自己', 'critic'],
          ['Approving|认可自己', 'esteem'],
          [unsure, 'lookAgain'],
        ],
      );
    case 'critic':
    case 'lessCriticism':
      return view(
        'Self-approval|自我认可',
        p === 'critic'
          ? 'Could you let go of disapproving of yourself?|你能否放下对自己的否定？'
          : s.repeat % 2
            ? 'Could you let go of a little more?|还能再放下一点吗？'
            : 'Could you let go of a little more self-disapproval?|能否再放下一点对自己的否定？',
        'Feel the disapproval itself. Let it go as far as you are willing.|直接感受这份否定。愿意放多少，就放多少。',
        [
          [p === 'critic' ? yes : 'Let go of more|再放一点', 'lessCriticism'],
          ['Give myself approval|给自己认可', 'esteem'],
          [no, 'lookAgain'],
          complete,
        ],
      );
    case 'lookAgain':
      return view(
        'Self-approval|自我认可',
        'Can you feel any disapproval towards yourself right now?|此刻能否感觉到一点对自己的否定？',
        'Notice the feeling, even if it is very faint.|留意这份感觉，哪怕它很微弱。',
        [[yes, 'critic'], ['Try giving myself approval|试着给自己认可', 'esteem'], complete],
      );
    case 'esteem':
      return view(
        'Self-approval|自我认可',
        'Could you give yourself some approval for no reason?|能否无条件地给自己一些认可？',
        'You can give it to yourself as you are.|你可以认可此刻的自己。',
        [[yes, 'approvalSource'], ['I can’t right now|现在做不到', 'lookAgain'], complete],
      );
    case 'approvalSource':
      return view(
        'Self-approval|自我认可',
        'Where is that approval coming from?|这份认可来自哪里？',
        'Notice what it feels like to give it to yourself.|感受这份由自己给予的认可。',
        [go('moreApproval'), ['I feel disapproval|感到自我否定', 'critic']],
      );
    case 'moreApproval':
      return view(
        'Self-approval|自我认可',
        s.repeat % 2
          ? 'And a little more?|还能再多给自己一点吗？'
          : 'Could you give yourself even more approval?|能否再多给自己一些认可？',
        'Pause to feel it before repeating.|重复之前，停下来感受一下。',
        [
          ['Give a little more|再多给一点', 'moreApproval'],
          ['I notice disapproval|觉察到否定', 'critic'],
          complete,
          ['Evening practice|睡前练习', 'audio', { track: 4 }],
        ],
      );

    case 'loveWays':
      return view(
        'Exploring love|探索爱',
        'Which feels relevant?|你想探索哪一面？',
        'You can try another direction later.|之后还可以尝试其他方向。',
        [
          ['Wanting love|渴望被爱', 'wanting', { want: 'approval' }],
          ['Giving love|付出爱', 'give'],
          ['Receiving love|接受爱', 'receive'],
        ],
      );
    case 'give':
    case 'receive':
      return view(
        'Exploring love|探索爱',
        p === 'give'
          ? 'Could you wish them well, even from a distance?|即使保持距离，你能否愿对方安好？'
          : 'Could you receive a little kindness without having to earn it?|能否允许自己接受一点善意，不必先赢得它？',
        'If warmth is available, let yourself feel it. There is no need to manufacture anything.|若有温暖，就去感受。无需勉强。',
        follow(next),
      );
    case 'welcome1':
      return view(
        '1 / 3',
        'Could you welcome what’s here?|能否允许现在的体验？',
        'Let the thoughts, sensations and memories be here for one moment.|让想法、感觉和回忆在这里停留片刻。',
        [go('welcome2')],
      );
    case 'welcome2':
      return view(
        '2 / 3',
        'Could you welcome the urge to change it?|也能否允许想改变它的冲动？',
        'Notice any wish to fix it or push it away.|留意想解决或推开它的冲动。',
        [go('welcome3')],
      );
    case 'welcome3':
      return view(
        '3 / 3',
        'Could you welcome the sense of “me” in this?|能否允许其中那个“我”的感觉？',
        'Notice any label such as “I’m a failure.” Let the thought be here without having to believe it.|留意有没有“我是个失败者”之类的标签。让想法存在，无需相信它。',
        [go(next)],
      );

    case 'sides':
      return view(
        'Two sides|探索两面',
        'Which side would you like to explore?|你想探索哪一面？',
        'You can feel drawn to something and want to avoid it at the same time.|你可能既被吸引，又想回避。',
        ['Attachment|执着', 'Aversion|抗拒', 'Advantages and disadvantages|利与弊'].map((name, mode) => [
          name,
          'pair',
          { mode, n: 0, reaction: '' },
        ]),
      );
    case 'pair':
      return view(
        ['Attachment|执着', 'Aversion|抗拒', 'Advantages and disadvantages|利与弊'][s.mode],
        pairs[s.mode][s.n],
        'Pause to notice your first reaction. You can work with it before moving on.|停下来觉察第一反应。可以先释放，再继续。',
        rehearsal('pairNext'),
        { field: 'reaction', count: s.n + 1 },
      );
    case 'pairDone':
      return view(
        'Two sides|探索两面',
        'How does the topic feel now?|现在想到这个主题，感觉怎样？',
        'Try another side if you’re curious.|想继续的话，也可以看看另一面。',
        [['Explore another side|探索另一面', 'sides'], finish],
      );
    case 'behind':
      return view(
        'Goals · 2 / 6|目标 · 2 / 6',
        'What would having this give you?|拥有它会带给你什么？',
        'Perhaps freedom, recognition, relief or peace. And what would that let you feel?|也许是自由、认可、轻松或平静。有了它，你会有什么感受？',
        [go('imagine')],
        { field: 'quality' },
      );
    case 'imagine':
      return view(
        'Goals · 3 / 6|目标 · 3 / 6',
        'Imagine an ordinary day with your goal realised.|想象目标实现后一个平常的日子。',
        'How would you sit? What would you no longer worry about? See if even a trace of that feeling is available now.|你会怎样坐着？不再担心什么？看看现在能否感受到一点点。',
        [go('object'), ['I can’t picture it|我想象不出来', 'object']],
      );
    case 'object':
      return view(
        'Goals · 4 / 6|目标 · 4 / 6',
        'Read your goal again. What do you feel now?|再读一次目标。现在有什么感觉？',
        'Start with the first reaction, even excitement or doubt. Work with one feeling at a time. The goal stays.|从第一个反应开始，兴奋或怀疑都可以。一次处理一种感受，保留目标。',
        [
          ['Three questions · Sedona|三个问题 · 塞多纳', 'could', { next: 'objectAgain' }],
          ['Find the want|觉察渴求', 'picker', { next: 'objectAgain' }],
          ['Explore both outcomes|探索两种结果', 'either', { n: 0, reaction: '' }],
        ],
        { field: 'reaction' },
      );
    case 'objectAgain':
    case 'taskReview': {
      const task = p === 'taskReview';
      const logEntry = (result) => ({
        log: [
          ...(s.log || []),
          {
            label: task ? 'Action|行动' : 'Goal reaction|对目标的反应',
            value: task ? [s.task, s.reaction].filter(Boolean).join(' · ') : s.reaction,
            result,
          },
        ],
        reaction: '',
        mood: null,
        want: null,
      });
      return view(
        task ? 'Action review|行动回顾' : 'Goal review|目标回顾',
        'Did you let go? How do you feel now?|你放下了吗？现在感觉如何？',
        'Choose the closest answer. Review any rounds here before you finish. Your responses stay in this session.|选择最接近的答案。结束前可以回看记录。回答只保留在本次练习中。',
        [
          [
            'I let go and feel good|我放下了，感觉不错',
            task ? 'taskDone' : 'goalReview',
            logEntry('Released · feeling good|已放下 · 感觉不错'),
          ],
          [
            'Some release, still uneasy|放下一些，仍不安',
            task ? 'taskDone' : 'goalReview',
            logEntry('Some release · still uneasy|放下一些 · 仍不安'),
          ],
          [
            'No change or unsure|没变化或不确定',
            task ? 'taskDone' : 'goalReview',
            logEntry('Unchanged or unsure|没变化或不确定'),
          ],
          ['Try again with this feeling|再试一次', 'picker', { next: p }],
        ],
        { showLog: true, reference: task ? ['A', '47'] : ['T', '61'], credit: 'guide' },
      );
    }
    case 'goalReview':
      return view(
        'Goal chart|目标记录',
        'What else comes up when you read the goal?|再读一遍目标，还有什么浮现？',
        'Add another feeling or explore your reactions to both possible outcomes.|可以再看看另一份感受，或探索对两种结果的反应。',
        [
          ['Another feeling|另一种感受', 'object'],
          ['Explore both outcomes|探索两种结果', 'either', { n: 0, reaction: '' }],
          ['Consider an action|考虑一个行动', 'goalTask'],
        ],
        { showLog: true, reference: ['T', '61'], credit: 'guide' },
      );
    case 'goalTask':
      return view(
        'Goal actions|目标行动',
        'What’s one thing you could do towards this goal?|为这个目标，你可以做哪一件事？',
        'Keep this separate from your goal. For example, “Ask about the hours before applying.”|把行动和目标分开。例如，“申请前先问清工作时间”。',
        [[more, 'taskFeel', { reaction: '' }], finish],
        { field: 'task', showLog: true },
      );
    case 'taskFeel':
      return view(
        'Goal actions|目标行动',
        'How do you feel about doing that?|想到做这件事，你有什么感觉？',
        'Notice the reaction to this specific action.|觉察对这个具体行动的反应。',
        [
          ['Find the want|觉察渴求', 'picker', { next: 'taskReview' }],
          ['Work with the feeling|从感受开始', 'allow', { next: 'taskReview' }],
          ['Review this action|回顾这个行动', 'taskReview'],
        ],
        { field: 'reaction', showLog: true },
      );
    case 'taskDone':
      return view(
        'Goal actions|目标行动',
        'Is there another action to explore?|还有其他行动想探索吗？',
        'You can leave the plan here and come back to your day.|可以暂时放下计划，回到生活中。',
        [
          ['Add an action|再加一个行动', 'goalTask', { task: '' }],
          ['Return to goal|回到目标', 'holdGoal', { task: '' }],
          finish,
          ['Revisit this action|再看看这个行动', 'taskFeel'],
        ],
        { showLog: true, reference: ['A', '47'], credit: 'guide' },
      );
    case 'goalPair':
      return view(
        'Goals · 5 / 6|目标 · 5 / 6',
        goalQuestions[s.n],
        goalExamples[s.n],
        rehearsal('goalNext'),
        { field: 'reaction', count: s.n + 1 },
      );
    case 'either':
    case 'without': {
      const to = p === 'either' ? 'without' : 'goalPair';
      return view(
        p === 'either'
          ? 'Hootlessness · 1 / 2|两种结果都可以 · 1 / 2'
          : 'Hootlessness · 2 / 2|两种结果都可以 · 2 / 2',
        outcomes[p === 'either' ? 0 : 1],
        'Bring your goal to mind. You can still prefer it. Answer honestly, even if the answer is no.|想起你的目标。你仍然可以希望它实现。即使答案是不可以，也请如实回答。',
        [
          [yes, to, { n: 0, reaction: '' }],
          ['There’s a reaction|有反应', 'picker', { next: p }],
          ['Check the next question|看看下一题', to, { n: 0, reaction: '' }],
        ],
      );
    }
    case 'holdGoal':
      return view(
        'Goals · 6 / 6|目标 · 6 / 6',
        'What does it feel like to have your goal now?|此刻，已经实现目标是什么感觉？',
        'Picture one ordinary moment with it already yours. Hold that experience in mind. Notice whether you are reaching for it again.|想象已经拥有它时的一个日常片刻。体会拥有的感觉，留意是否又开始渴求。',
        [
          ['Rest with having it|停留在拥有的感觉中', 'finish'],
          ['I notice another want|还有渴求', 'picker', { next: 'holdGoal' }],
          ['Check both outcomes again|再看两种结果', 'either'],
          ['Consider a next step|考虑下一步', 'goalTask'],
        ],
      );

    case 'action':
      return view(
        'Next step|下一步',
        'What would you naturally do next?|接下来，你自然想做什么？',
        'There may be a practical step to take. It’s also okay to rest or come back later.|也许有一个实际可行的行动。也可以先休息，之后再回来。',
        [finish, ['I’m still pushing|我仍在用力', 'effort', { next: 'finish' }]],
      );
    case 'lighter':
      return view(
        '06 · Continue releasing|06 · 继续释放',
        s.repeat % 2
          ? 'Do you feel any lighter? Could you let go once more?|有轻松一点吗？能否再放下一点？'
          : 'Could you let go of the way you feel now?|能否放下此刻的感受？',
        'Even if you already feel good, pause and see if there’s more ease. There’s no need to make anything happen.|哪怕现在感觉不错，也可以停一停，看看是否更轻松了。无需勉强。',
        [
          ['Release once more|再释放一次', 'lighter'],
          ['I notice another want|我觉察到另一份渴求', 'picker', { next: 'lighter' }],
          ['Finish and reflect|结束并回顾', 'finish'],
        ],
      );
    case 'check':
      return view(
        'Check in|觉察变化',
        'What’s here now?|现在有什么感受？',
        'Bring the original situation to mind again. There’s no need to reach a particular state.|再次想起原来的情境。无需达到某种特定状态。',
        [
          ['Something shifted · continue releasing|有变化 · 继续释放', 'lighter'],
          ['The same feeling|还是一样', 'allow'],
          ['Something else came up|有新的反应', 'notice', { want: null }],
          ['I’m trying too hard|太用力了', 'effort'],
          ['I can’t tell|说不清', 'blank'],
          ['Explore another want|探索另一种渴求', 'picker'],
          finish,
        ],
      );
    case 'finish':
      return view(
        'Notice any gains|留意收获',
        'What, if anything, feels different?|有什么不同吗？',
        'You can stop here, even if nothing changed. When you return to your day, notice the next moment you find yourself holding on.|即使没有变化，也可以在这里结束。回到生活中，留意下一次紧抓的时刻。',
        [
          ['Done|完成', 'home'],
          [
            'Continue releasing · Step 6|继续释放 · 第六步',
            'lighter',
            { next: null, want: null, fromCap: false },
          ],
          ['Another round|再来一轮', 'notice', { want: null, next: null, reaction: '', fromCap: false }],
        ],
        { field: 'gain', showLog: true, credit: 'guide' },
      );
    default:
      throw Error('Unknown practice: ' + p);
  }
}
