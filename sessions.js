const wants = {
  approval: [
    'Approval|认可',
    'I need them to like or understand me.|我需要对方喜欢或理解我。',
    'Picture waiting for someone to say you did well. What does that reaching feel like?|想象等着别人肯定你。那份渴望是什么感觉？',
    'Imagine feeling appreciated already. What happens when there is nothing to prove?|想象已经感到被欣赏。不需要证明什么时，感觉如何？',
    'Could you loosen the need for someone else’s approval?|你能否放下一点非得让别人认可自己的需要？',
    'Could you offer yourself some approval right now, even without a reply?|即使没有回应，你能否在此刻给自己一点认可？',
  ],
  control: [
    'Control|掌控',
    'I need this to go my way.|事情必须照我的意思发展。',
    'Picture waiting for someone to do exactly what you asked. Notice the effort to steer the outcome.|想象等着别人完全照你的要求做。留意那份想左右结果的用力。',
    'Imagine trusting yourself to respond even if the plan changes. How does that feel?|想象即使计划改变，你也相信自己能应对。感觉如何？',
    'Could you ease the need to make this go a certain way?|你能否放松一点非要事情按某种方式发展的执着？',
    'Could you let yourself choose your next move, even without controlling theirs?|即使无法掌控对方，你能否让自己选择下一步？',
  ],
  security: [
    'Security|安全感',
    'I need to know everything will be okay.|我需要确定一切都会好。',
    'Picture waiting for a guarantee about tomorrow. Where do you notice that need for certainty?|想象等待一个关于明天的保证。你在哪里感到那份对确定性的需要？',
    'Recall a moment when you felt supported. Is any of that steadiness available now?|想起曾感到被支持的一刻。此刻能感受到一点那份安稳吗？',
    'Could you ease the need to know exactly what will happen?|你能否放松一点非要知道结果的需要？',
    'What support is available to you now? Take any practical steps you need to stay safe.|现在有什么支持可以用得上？请先采取必要的行动，照顾好现实中的安全。',
  ],
};
const capStates = [
  [
    'Courageousness|勇气',
    'Could you decide that you are bigger than this feeling?|你能否决定自己比这份感受更强大？',
    'Try “I can face this.” Even a little willingness counts.|试着说“我可以面对”。哪怕只有一点意愿也可以。',
  ],
  [
    'Acceptance|接纳',
    'Could things be as they are for this moment?|这一刻，你能否允许事情如其所是？',
    'You can still disagree, set a boundary or make a change later.|你依然可以不同意、设立界限，或稍后作出改变。',
  ],
  [
    'Peace|平静',
    'Could you rest for a moment without needing an answer?|你能否暂时歇一歇，不急着找到答案？',
    'Notice any quiet alongside the thoughts. Let it be as small as it is.|留意想法之间的安静。哪怕只有一点也可以。',
  ],
];
const objections = [
  [
    'I don’t deserve it|我不配',
    'Can you notice the voice deciding what you deserve? Could it rest for one breath?|留意评判你配不配的声音。可以让它歇一个呼吸吗？',
  ],
  [
    'I should have done better|我本该做得更好',
    'Could you keep what you learned and let go of punishing yourself for a moment?|你能否保留学到的经验，暂时放下对自己的惩罚？',
  ],
  [
    'I might become complacent|我怕自己会松懈',
    'Is there a fear that criticism is what keeps you improving? Could you care about growing while being kind to yourself?|是否担心失去批评就不会进步？你能否对自己友善，同时依然在乎成长？',
  ],
  [
    'It feels fake|感觉很假',
    'You can skip praise. Could you simply stop arguing with yourself for a moment?|无需赞美自己。能否先暂停和自己争论？',
  ],
  [
    'I don’t know how|我不知道怎么做',
    'Imagine sitting beside a friend who feels this way. Could you offer yourself the same patience?|想象陪在有同样感受的朋友身边。你能否也这样耐心地陪伴自己？',
  ],
  [
    'Something else|其他',
    'What feels difficult about being on your own side? Allow that reaction too.|支持自己这件事，难在哪里？也允许这份反应存在。',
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
    'What if it stayed for a while?|如果它再持续一阵子呢？',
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
  'Why does this feel like something you must have?|为什么觉得自己非得到它不可？',
  'What might be difficult about getting it?|得到它可能带来什么困难？',
  'What feels familiar or comfortable about things staying as they are?|维持现状有什么熟悉或舒服之处？',
  'What do you fear about not reaching this goal?|如果目标没有实现，你害怕什么？',
];
const more = 'Continue|继续',
  yes = 'Yes|可以',
  no = 'Not right now|暂时不行',
  unsure = 'I’m not sure|不确定',
  notice = 'Notice|觉察',
  release = 'Letting go|放下',
  again = 'Try again|再试一次',
  done = 'Finish here|到这里结束';
const finish = [done, 'finish'];
const entryPoints = {
  guide: [
    'Guided release|引导释放',
    'What’s on your mind?|此刻你在意什么？',
    'Choose a feeling, a recent moment or a recurring thought. You can hold it in mind without writing.|选一种感受、最近发生的事或反复出现的想法。也可以只在心里想，不必写下来。',
    'notice',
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
    'What would you like to have, do or be?|你想拥有什么、做什么，或成为什么样的人？',
    'Try “I allow myself to enjoy…” Keep your goal throughout this exercise.|试试“我允许自己享有……” 整个练习中都可以保留你的目标。',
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
    'What have you been hard on yourself about?|最近你在为什么事苛责自己？',
    'Notice the words you use towards yourself and how they feel.|留意你对自己说了什么，感受如何。',
    'critic',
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
  const choose = (to) => Object.entries(wants).map(([want, v]) => [v[1], to, { want }]);
  const rehearsal = (ahead) => [
    ['Explore this reaction|释放这份反应', 'notice', { next: ahead }],
    ['Next question|下一题', ahead],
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
        'Where do you sense tightness?|哪里有紧绷感？',
        'Imagine a small door opening there. Allow the sensation to move if it wants to. There’s no need to push.|想象那里有一扇小门缓缓打开。让感受自然流动，不必用力。',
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
          ['Stay with the feeling|继续感受', 'could'],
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
        'Would you prefer a little freedom here?|你愿意在这件事上多一点自由吗？',
        'Could being at ease matter more, just for now, than getting the response you want? This is one way to understand imperturbability.|此刻，内心自在能否比得到想要的回应更重要一点？这就是内在不受扰动的一种体验。',
        [
          [yes, 'decide'],
          [unsure, 'resist'],
        ],
      );
    case 'decide':
      return view(
        '02 · Decide|02 · 做决定',
        'Could you decide that you can let go?|你能否决定自己可以放下？',
        'Try “I can let go, even a little.” Notice any objection without arguing with it.|试试“我可以放下，哪怕一点点”。留意反对的声音，不用争辩。',
        [
          ['I’m willing|我愿意', 'picker'],
          ['There’s resistance|有抗拒', 'resist'],
        ],
      );
    case 'compare':
    case 'picker':
      return view(
        p === 'compare' ? 'Wanting and having|渴求与拥有' : 'Notice the want|觉察渴求',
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
      return view(w[0], 'What does wanting feel like?|渴求是什么感觉？', w[2], [
        go('having'),
        ['Stay with my own situation|回到自己的情境', 'loosen'],
      ]);
    case 'having':
      return view(
        w[0],
        w[3],
        'Compare the feeling of reaching for it with the sense of already having it. Either answer is fine.|比较一下渴求与已经拥有的感受。任何答案都可以。',
        [
          ['I notice a difference|感觉到不同', 'loosen'],
          ['They feel the same|感觉一样', 'same'],
          [unsure, 'unknown'],
        ],
      );
    case 'same':
      return view(
        notice,
        'Could you let go of needing to feel a difference?|你能否放下非要感到不同的需要？',
        'You can work with the urge itself, even if the image didn’t help.|即使想象没有帮助，也可以直接感受这份冲动。',
        [go('loosen'), ['Try the three questions|试试三个问题', 'could']],
      );
    case 'loosen':
      return view(
        w[0],
        w[4],
        'You can still ask for what matters to you. Pause and listen for an honest answer.|你仍可以提出自己在乎的需要。停一下，听听真实的答案。',
        [
          [yes, 'have'],
          [no, 'resist'],
          ['I’m forcing it|我在用力', 'effort'],
        ],
      );
    case 'have':
      return view(w[0], w[5], 'Pause here. What is it like now?|在这里停一停。现在感觉怎样？', [
        ['Still wanting|仍在渴求', 'loosen'],
        ['Explore another want|探索另一种渴求', 'picker'],
        [more, next],
      ]);
    case 'could':
      return view(
        '1 / 3',
        w ? w[4] : 'Could you let go of this feeling?|你能否放下这份感受？',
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
          ['I’m judging myself|我在批评自己', 'critic'],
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
    case 'thinking':
      return view(
        'Overthinking|想太多',
        'Could you put down the search for an answer for one breath?|能否暂时放下寻找答案的需要，哪怕一个呼吸？',
        'If you fear something will go wrong when you stop thinking, allow that fear too.|如果担心停止思考就会出问题，也让那份担心在这里。',
        [
          [yes, next],
          ['I need certainty|我需要确定感', 'wanting', { want: 'security' }],
          ['I need to fix it|我必须解决它', 'wanting', { want: 'control' }],
          [no, 'resist'],
        ],
      );
    case 'effort':
      return view(
        '05 · Stuckness|05 · 卡住时',
        'Could you stop trying to make this work for a moment?|能否先放下非要让练习见效的用力？',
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
        'Where could you begin?|你可以从哪里开始？',
        'Bring a small difficulty to mind. Choose whichever quality feels accessible today.|想起一件小烦恼。选一个今天比较容易感受到的状态。',
        [
          ...capStates.map(([name], cap) => [name, 'state', { cap }]),
          ['None of these|都感受不到', 'blank'],
        ],
      );
    case 'state':
      return view(state[0], state[1], state[2], [
        ['I can sense a little|感到了一点', 'fromCap'],
        ['Try another state|试试其他状态', 'cap'],
        ['I feel resistance|感到抗拒', 'resist'],
      ]);
    case 'fromCap':
      return view(
        state[0],
        'Bring the situation back to mind.|再想起那件事。',
        'Stay with any steadiness you found. What do you still want to change, prove or guarantee?|带着刚才的安稳，看看还想改变、证明或确保什么。',
        [
          ['Explore a want|探索渴求', 'picker'],
          ['Release a feeling|释放感受', 'could'],
          ['Rest here|在此停留', next],
        ],
      );
    case 'critic':
      return view(
        'Self-approval|自我认可',
        'Could you ease up on criticising yourself?|你能否松开一点对自己的责备？',
        'Notice the tone you use with yourself. Try giving the criticism a brief rest.|留意自己对自己说话的语气。试着让批评歇一歇。',
        [
          [yes, 'esteem'],
          [no, 'blocks'],
        ],
      );
    case 'esteem':
      return view(
        'Self-approval|自我认可',
        'Could you give yourself a little approval, for no reason?|你能否无条件地给自己一点认可？',
        'You can still learn from what happened. Stay with any warmth or kindness that comes naturally.|你依然可以从经历中学习。让自然出现的温暖或善意停留一会儿。',
        [
          [yes, next],
          ['A little more|再多一点', 'moreApproval'],
          ['I can’t right now|现在做不到', 'blocks'],
        ],
      );
    case 'moreApproval':
      return view(
        'Self-approval|自我认可',
        'Where does this approval come from?|这份认可从哪里来？',
        'See if you can offer yourself a little more, just as you are.|看看能否再给此刻的自己多一点认可。',
        [go(next), ['Evening practice|睡前练习', 'audio', { track: 4 }]],
      );
    case 'blocks':
      return view(
        'Self-approval|自我认可',
        'What gets in the way?|是什么让你很难认可自己？',
        'Choose the thought that comes closest.|选一个最贴近的想法。',
        objections.map(([title], block) => [title, 'block', { block }]),
      );
    case 'block':
      return view('Self-approval|自我认可', objections[s.block][0], objections[s.block][1], [
        [again, 'esteem'],
        ['Stay with this feeling|和感受相处', 'could'],
        finish,
      ]);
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
        'What part of you says it isn’t possible?|内心有什么声音说这不可能？',
        'Perhaps “I don’t know how”, “It’s too late” or “What would I have to give up?”|也许是“我不知道怎么做”“太迟了”或“我必须放弃什么？”',
        [
          ['Release this feeling|释放这份感受', 'could', { next: 'objectAgain' }],
          ['Find the want|觉察渴求', 'picker', { next: 'objectAgain' }],
          ['Explore both outcomes|探索两种结果', 'goalPair', { n: 0, reaction: '' }],
        ],
        { field: 'reaction' },
      );
    case 'objectAgain':
      return view(
        'Goals · 4 / 6|目标 · 4 / 6',
        'Is there another objection?|还有其他顾虑吗？',
        'Notice what comes up when you revisit the goal.|再想起目标，留意浮现的反应。',
        [
          ['One more|还有一个', 'object', { reaction: '' }],
          ['Explore both outcomes|探索两种结果', 'goalPair', { n: 0, reaction: '' }],
        ],
      );
    case 'goalPair':
      return view(
        'Goals · 5 / 6|目标 · 5 / 6',
        goalQuestions[s.n],
        'Notice the pull towards or away from this possibility.|留意想靠近或避开这种可能性的感觉。',
        rehearsal('goalNext'),
        { field: 'reaction', count: s.n + 1 },
      );
    case 'either':
    case 'without':
      return view(
        'Okay either way · ' +
          (p === 'either' ? 1 : 2) +
          ' / 2|两种结果都可以 · ' +
          (p === 'either' ? 1 : 2) +
          ' / 2',
        p === 'either'
          ? 'Is it okay for you to have this?|拥有它，你可以接受吗？'
          : 'Is it okay if you don’t have it yet?|暂时没有它，你也可以接受吗？',
        'Keep your preference. You can explore any reaction without forcing a yes.|保留自己的偏好。可以探索任何反应，不必勉强说可以。',
        [
          [yes, p === 'either' ? 'without' : 'action'],
          ['There’s a reaction|有反应', 'notice', { next: p }],
          ['Skip for now|先跳过', p === 'either' ? 'without' : 'action'],
        ],
      );
    case 'action':
      return view(
        s.start === 'goal' ? 'Goals · 6 / 6|目标 · 6 / 6' : 'Next step|下一步',
        'What would you naturally do next?|接下来，你自然想做什么？',
        'There may be a practical step to take. It’s also okay to rest or come back later.|也许有一个实际可行的行动。也可以先休息，之后再回来。',
        [finish, ['I’m still pushing|我仍在用力', 'effort', { next: 'finish' }]],
      );
    case 'check':
      return view(
        'Check in|觉察变化',
        'What’s here now?|现在有什么感受？',
        'Bring the original situation to mind again. There’s no need to reach a particular state.|再次想起原来的情境。无需达到某种特定状态。',
        [
          ['Something shifted|有变化', 'finish'],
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
          ['Another round|再来一轮', 'notice', { want: null, next: null, reaction: '' }],
        ],
        { field: 'gain' },
      );
    default:
      throw Error('Unknown practice: ' + p);
  }
}
