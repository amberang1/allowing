// Only the authored cues go to speech synthesis. Entries never enter the player.
const settle =
  'Get comfortable. Notice what is supporting your body.|找个舒服的姿势。感受身体被支撑的地方。';
const moreCue = 'Could you let go of a little more?|能否再放下一点？';
const stay = 'Stay here for a while. Nothing needs to happen.|在这里停一会儿。什么都不必发生。';
const endCue =
  'Take your time. When you are ready, look around and return to your day.|慢慢来。准备好了，就看看周围，继续今天的生活。';
const shortCues = [
  settle,
  'Think of a small irritation. Do you notice any tightness in your chest or stomach?|想起一件小烦恼。胸口或胃部有没有紧绷的感觉？',
  'Imagine opening a door where you feel it.|想象在感受到紧绷的地方打开一扇门。',
  'Could you let the feeling flow through that door?|你能否让这份感受从门里流出去？',
  moreCue,
  'Think of that moment again. What do you feel now?|再次想起那个时刻。现在感觉怎样？',
  'Can you leave the door open as you go about your day?|继续今天的生活时，能让那扇门保持敞开吗？',
  endCue,
];
const arrive = [
  settle,
  'Think of a problem you are willing to face today.|想起一件今天愿意面对的事。',
  'Does the problem seem bigger than you, or do you feel bigger than the problem?|问题似乎比你强大，还是你比问题更强大？',
  'Could you decide that you are bigger than this problem?|你能否决定自己比这个问题更强大？',
  'If you are willing, say yes to yourself.|如果愿意，在心里说一声可以。',
  'Could you make the decision again? I am bigger than this problem.|能否再决定一次？我比这个问题更强大。',
  'How do you feel about it now?|你现在对这件事有什么感受？',
  'Could you decide that you are in charge of your mind?|你能否决定由你来做头脑的主人？',
  'Notice any courage, acceptance or peace that is here.|留意此刻有没有勇气、接纳或平静。',
  'Is there a sense of being able to face it?|有没有一种我能面对的感觉？',
  'Can you allow the situation to be as it is right now?|此刻你能否允许事情如其所是？',
  'Is there any peace available to you now?|现在，能否感受到一些平静？',
  stay,
];
const fromState = [
  'Bring the situation back to mind. From here, notice which wants are present. Skip any that do not fit.|重新想起这件事。从此刻的状态看看有哪些渴求。没有的就跳过。',
  ...Object.values(wants).flatMap((w) => [w.notice, w.contrast, w.release, moreCue, w.check, w.have]),
  'Could you release the feeling you have now and notice if you feel lighter?|你能否放下现在的感受，看看是否更轻松？',
  moreCue,
  'Look at the situation again. How do you feel towards it now?|再次看看这件事。现在你对它有什么感受？',
  stay,
];
const releaseWant =
  'If there’s a reaction, is it wanting approval, control or security? Could you let go of that want?|若有反应，是想要认可、掌控还是安全感？能否放下这份渴求？';
const tracks = [
  ['Quick release · Open the door|快速释放 · 打开门', 2, shortCues],
  [
    'Let go of figuring it out|放下想明白的渴求',
    5,
    [
      settle,
      'What are you trying to figure out?|你一直想弄明白什么？',
      'Does your mind have the answer right now?|此刻，你的头脑有答案吗？',
      'Notice the feeling of searching for that answer.|觉察不断寻找答案的感觉。',
      'Could you let go of wanting to figure it out?|能否放下非要想明白的渴求？',
      moreCue,
      'Could you release the need to know what to do?|能否放下非要知道该怎么办的渴求？',
      'Could you let go of needing the answer now?|能否放下现在就要知道答案的渴求？',
      'For a moment, could you let go of needing to know anything?|这一刻，能否放下非要知道些什么的渴求？',
      'Could you let go of the urge to keep thinking?|能否放下继续想下去的冲动？',
      moreCue,
      'Bring up the question again. Are you still reaching for an answer?|再想起那个问题。你还在急于寻找答案吗？',
      releaseWant,
      moreCue,
      'Are you disapproving of yourself for not knowing?|你是否因为不知道答案而否定自己？',
      'Could you let go of that disapproval?|能否放下这份否定？',
      'Could you give yourself approval now, even without an answer?|即使没有答案，现在能否给自己认可？',
      'Notice how you feel about the question now.|觉察现在你对这个问题的感受。',
      endCue,
    ],
  ],
  ['Enter CAP|进入 CAP', 5, [...arrive, endCue]],
  ['Release from CAP|从 CAP 释放', 10, [...arrive, ...fromState, endCue]],
  [
    'Evening self-approval · Esteem Bath|睡前自我认可 · 自尊浴',
    10,
    [
      'Let your body settle into the bed. You can answer silently.|让身体安稳地躺在床上。在心里回答就好。',
      'Bring to mind a moment from today.|想起今天的一个片刻。',
      'Are you still trying to figure anything out about it?|你还想把什么事情弄明白吗？',
      'Could you let go of wanting to figure it out?|你能否放下非要想明白的渴求？',
      moreCue,
      'Are you approving or disapproving of yourself?|此刻你在认可自己，还是否定自己？',
      'If you notice any self-disapproval, could you let it go?|如果觉察到自我否定，你能放下它吗？',
      moreCue,
      'And a little more?|再放下一点呢？',
      'Could you give yourself some approval, for no reason?|你能否无条件地给自己一些认可？',
      'If that is difficult, notice any remaining disapproval.|如果做不到，留意还有没有对自己的否定。',
      'Could you let go of that disapproval?|能否放下那份否定？',
      moreCue,
      'Now, could you give yourself some approval?|现在，能给自己一些认可吗？',
      'Where is that approval coming from?|这份认可来自哪里？',
      'Notice yourself giving it to yourself.|感受自己给自己的这份认可。',
      'Could you give yourself more approval?|能否再多给自己一些认可？',
      'And a little more?|再多一点呢？',
      stay,
      'As you drift off, you can keep giving yourself approval.|入睡时，可以继续给自己认可。',
    ],
  ],
  [
    'A goal and the feeling behind it|目标与背后的感受',
    15,
    [
      settle,
      'Describe one believable goal in the present. Focus on the result.|用现在时描述一个你觉得可能实现的目标。专注于结果。',
      'What would having it give you?|拥有它会带给你什么？',
      'And how would you feel then?|那时，你会有什么感受？',
      'Picture an ordinary day with your goal already realised.|想象目标已经实现后的一个平常日子。',
      'How would you sit? How would you feel?|你会怎样坐着？会是什么感觉？',
      'Hold that experience in mind now.|此刻，体会这份拥有的感觉。',
      'Read your goal again. What feeling comes up right now?|再读一遍目标。此刻有什么感受？',
      'What objection comes up, if any?|有什么顾虑浮现吗？',
      releaseWant,
      moreCue,
      'Could you decide that you are bigger than this objection?|能否决定自己比这份顾虑更强大？',
      'Notice any courage, acceptance or peace that is here.|留意此刻的勇气、接纳或平静。',
      ...fromState,
      'Bring your goal back to mind. Be honest with each answer.|再想起你的目标。如实回答每个问题。',
      ...[...outcomes, ...goalQuestions].flatMap((q) => [q, releaseWant]),
      'Come back to the experience of already having your goal.|回到已经拥有目标的体验中。',
      'See it, hear it, feel it. What is it like to have it now?|看一看，听一听，感受一下。现在拥有它是什么感觉？',
      'Consider one action towards the goal. How does it feel to do it?|想一个接近目标的行动。做这件事感觉如何？',
      releaseWant,
      'Could you release how you feel right now, even if you already feel good?|即使已经感觉不错，你能否放下此刻的感受？',
      moreCue,
      stay,
      endCue,
    ],
  ],
  [
    'Morning preview|清晨预习',
    3,
    [
      settle,
      'What feeling did you wake up with today?|今天醒来时有什么感受？',
      'Notice the first thought that goes with it.|觉察伴随它出现的第一个念头。',
      releaseWant,
      moreCue,
      'Picture one moment coming up today. Perhaps a meeting or a task.|想象今天即将发生的一个片段。也许是开会，或做一项任务。',
      'Is there any resistance to that moment? Could you let it go?|你对那个时刻有什么抗拒吗？能否放下一点？',
      'Are you wanting approval, wanting control, or wanting to feel safe?|你想得到认可、掌控局面，还是获得安全感？',
      'Could you release that want and see what it feels like to have enough now?|能否放下那份渴求，体会此刻已经足够的感觉？',
      'Imagine the same moment again. How does it feel now?|再次想象那个片段。现在感觉如何？',
      'Choose a moment today to stop and notice what you feel.|选一个今天可以停下来觉察感受的时刻。',
      endCue,
    ],
  ],
  [
    'Evening review|晚间回顾',
    5,
    [
      settle,
      'Let the last few hours come to mind, as if you were watching from a little distance.|稍微退后一点，像旁观者一样回望过去几个小时。',
      'Which moment still has your attention?|哪个片段还牵动着你？',
      'Is there anything unsaid or unfinished?|有没有没说出口的话或没做完的事？',
      'Pause. Is there anything you can learn from that moment?|停一下。那个时刻有什么值得你学习的地方？',
      'Were you wanting someone’s approval? Could you let go of that want?|你是否想得到某个人的认可？能否放下这份渴求？',
      'Was there something you wanted to control? Could you release that urge?|你想掌控什么吗？能否放下那份冲动？',
      'Were you seeking a guarantee? Could you let go of wanting certainty for a moment?|你是否在寻求保证？能否暂时放下对确定感的渴求？',
      moreCue,
      'Return to that moment. Is there anything else you notice now?|回到那个片段。现在还觉察到什么？',
      releaseWant,
      'Could you release what you feel now, and notice whether you feel any lighter?|能否放下此刻的感受，看看是否轻松了一些？',
      'What would you like to notice sooner tomorrow?|明天你希望早点觉察到什么？',
      'Notice any small change worth remembering.|留意有没有值得记下的细小变化。',
      stay,
      'Let the review end here. Return your attention to the room when you’re ready.|今天的回顾就到这里。准备好时，把注意力带回周围。',
    ],
  ],
];
function audioList() {
  const main = [
    [0, 'Quick release'],
    [1, 'Let go of overthinking'],
    [3, 'Release from CAP'],
    [4, 'Evening self-approval'],
  ];
  const show = ([track, name]) =>
    row(['audio', name || tracks[track][0], tracks[track][1] + ' min'], 'listen', () =>
      start('audio', { track }),
    );
  return (
    intro('Guided audio', 'Listen with your device voice or follow the words in silence.') +
    '<div class="rows">' +
    main.map(show).join('') +
    '</div>' +
    group(
      'More guided practices',
      [[6], [7], [2], [5, 'A goal and the feeling behind it']].map(show).join(''),
    )
  );
}
let playTimer,
  elapsed = 0,
  since = 0,
  lastCue = -1,
  wakeLock,
  ambience,
  voiceError = false;
function stopSound() {
  clearInterval(playTimer);
  playTimer = null;
  window.speechSynthesis?.cancel();
  wakeLock?.release().catch(() => {});
  wakeLock = null;
  ambience?.close().catch(() => {});
  ambience = null;
}
function stopAudio() {
  stopSound();
  elapsed = 0;
  lastCue = -1;
  voiceError = false;
}
const stamp = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
function audioView() {
  const [title, min, cues] = tracks[s.track];
  const voice = window.speechSynthesis && window.SpeechSynthesisUtterance;
  return (
    '<section class="session"><span class="eyebrow">' +
    min +
    t(' min| 分钟') +
    '</span>' +
    '<h2>' +
    t(title) +
    '</h2><div class="orb"></div><p id="cue">' +
    t(cues[0]) +
    '</p><progress aria-label="' +
    t('Time|时间') +
    '" max="' +
    min * 60 +
    '" value="0"></progress><small id="time">0:00 / ' +
    min +
    ':00</small><div class="cluster center">' +
    (voice
      ? '<label><input type="checkbox" id="voice" checked> ' + t('Device voice|设备语音') + '</label>'
      : '') +
    (window.AudioContext
      ? '<label><input type="checkbox" id="wind"> ' + t('Soft wind|轻风声') + '</label>'
      : '') +
    '</div><div class="cluster center">' +
    button('Start|开始', toggleAudio, 'primary') +
    button('Restart|重新开始', () => {
      stopAudio();
      toggleAudio();
    }) +
    button('Finish|结束', () => goTo('finish')) +
    '</div><p id="status" role="status">' +
    (voice ? '' : t('Voice unavailable. Follow the timed text.|语音不可用，请跟随定时文字。')) +
    '</p><small>' +
    t('Keep this screen open during the guide.|请保持屏幕开启。切换语言会重新开始引导。') +
    '</small>' +
    group(
      'About this guide',
      credit(
        'guide',
        [null, ['T', '19'], null, null, ['T', '6, 19'], ['T', '58–61'], ['A', '99'], ['A', '99, 101']][
          s.track
        ],
      ),
    ) +
    '</section>'
  );
}
// A quiet, low-pass filtered noise bed, generated locally and stopped on exit.
function wind() {
  if (!$('#wind')?.checked) return;
  try {
    const a = (ambience = new AudioContext());
    const buf = a.createBuffer(1, a.sampleRate * 6, a.sampleRate),
      samples = buf.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const source = a.createBufferSource(),
      filter = a.createBiquadFilter(),
      gain = a.createGain();
    source.buffer = buf;
    source.loop = true;
    filter.frequency.value = 580;
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.08, a.currentTime + 2);
    source.connect(filter).connect(gain).connect(a.destination);
    source.start();
  } catch {
    $('#wind').checked = false;
  }
}
function toggleAudio() {
  const play = $('.session .primary');
  if (playTimer) {
    elapsed += (performance.now() - since) / 1000;
    stopSound();
    play.textContent = t('Resume|继续');
    lastCue = -1;
  } else {
    since = performance.now();
    play.textContent = t('Pause|暂停');
    wind();
    const [title, min, cues] = tracks[s.track],
      duration = min * 60;
    function tick() {
      const sec = elapsed + (performance.now() - since) / 1000;
      if (sec >= duration) {
        goTo('finish');
        return;
      }
      const i = Math.floor((sec * cues.length) / duration);
      $('progress').value = sec;
      $('#time').textContent = stamp(sec) + ' / ' + min + ':00';
      if (i === lastCue) return;
      lastCue = i;
      const text = t(cues[i]);
      $('#cue').textContent = text;
      if ($('#voice')?.checked && !voiceError) {
        const msg = new SpeechSynthesisUtterance(text);
        msg.lang = 'en-US';
        msg.rate = 0.9;
        const local = speechSynthesis
          .getVoices()
          .find(
            (v) => v.localService && v.lang.replace('_', '-').toLowerCase() === msg.lang.toLowerCase(),
          );
        if (local) msg.voice = local;
        msg.onerror = (e) => {
          if (!playTimer || ['canceled', 'interrupted'].includes(e.error)) return;
          voiceError = true;
          $('#status').textContent = t(
            'Voice unavailable. Timed text will continue.|语音不可用，定时文字将继续。',
          );
        };
        speechSynthesis.speak(msg);
      }
    }
    playTimer = setInterval(tick, 250);
    tick();
    navigator.wakeLock
      ?.request('screen')
      .then((lock) => {
        if (playTimer) wakeLock = lock;
        else lock.release();
      })
      .catch(() => {});
  }
  for (const el of app.querySelectorAll('input')) el.disabled = !!playTimer;
}
window.addEventListener('pagehide', () => {
  if (playTimer) toggleAudio();
});
window.speechSynthesis?.getVoices();
