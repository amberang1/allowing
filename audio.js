// Only the authored cues go to speech synthesis. Entries never enter the player.
const settle =
  'Get comfortable. Notice what is supporting your body.|找个舒服的姿势。感受身体被支撑的地方。';
const ease = 'Could you let go of a little of that effort?|能否放下一点那份用力？';
const stay = 'Stay here for a while. Nothing needs to happen.|在这里停一会儿。什么都不必发生。';
const endCue =
  'Take your time. When you are ready, look around and return to your day.|慢慢来。准备好了，就看看周围，继续今天的生活。';
const shortCues = [
  settle,
  'What feeling or sensation is here right now?|此刻有什么感受或身体感觉？',
  'Could you let it be here for one breath?|能否让它停留一个呼吸？',
  'If there is an urge to change it, could you welcome that too?|如果想改变它，也能允许这份冲动吗？',
  ease,
  'What do you notice now? The feeling can stay or change.|现在你觉察到什么？感受可以留下，也可以改变。',
  endCue,
];
const arrive = [
  settle,
  'Notice the space around you. Let your eyes rest.|留意周围的空间。让眼睛休息一下。',
  'Bring to mind a small challenge. Pick one that feels manageable.|想起一件你觉得可以面对的小事。',
  'Could you decide that you can face it, even while the feeling is here?|即使感受还在，你能否决定自己可以面对它？',
  'Try saying quietly, I am bigger than this feeling.|试着轻声说，我比这份感受更强大。',
  'Allow that little bit of courage to be here.|让这一点勇气留在这里。',
  'Could you allow things to be as they are, just for now?|这一刻，能否允许事情如其所是？',
  'You can still choose what to do later.|稍后，你依然可以选择怎么做。',
  'What is it like to stop looking for an answer for a moment?|暂时不再寻找答案，感觉怎样？',
  'Notice any quiet alongside your thoughts.|留意想法之间的一点安静。',
  stay,
];
const fromState = [
  'Stay with whichever quality you noticed. A little willingness is enough.|留在刚才的状态里。一点点意愿就够了。',
  'Bring the situation to mind again, gently.|再轻轻想起那件事。',
  'Do you want someone to understand or approve of you?|你希望有人理解你或认可你吗？',
  wants.approval[4],
  wants.approval[5],
  'Do you want the outcome to go a particular way?|你希望事情一定要按某种方式发展吗？',
  wants.control[4],
  'Are you reaching for a guarantee?|你在寻求一个保证吗？',
  wants.security[4],
  'Return to that little bit of willingness or quiet.|回到刚才那一点意愿或安静中。',
  'Look again. How do you feel about the situation now?|再看一看。现在对这件事有什么感受？',
  stay,
];
const tracks = [
  ['Quick release|快速释放', 2, shortCues],
  [
    'Put down the search for an answer|放下寻找答案的执着',
    5,
    [
      settle,
      'What question keeps returning to your mind?|哪个问题一直在脑海中出现？',
      'Listen to the question once, without answering it.|听一遍这个问题，暂时不用回答。',
      'How does it feel to keep reaching for the answer?|不断寻找答案是什么感觉？',
      'Is there anything new to consider right now?|现在有新的信息可以参考吗？',
      'Could you let the question wait for one breath?|能否让问题等一个呼吸？',
      'What are you afraid might happen if you stop trying?|如果暂时不再努力，你怕发生什么？',
      'Let the concern be here for a moment.|让这份担忧在这里停留片刻。',
      ease,
      'You can come back to this when you have more information.|有更多信息后，可以再回到这件事。',
      'Is there one practical thing to do, or can this wait?|现在有什么事可以做？还是可以再等等？',
      endCue,
    ],
  ],
  ['Enter CAP|进入 CAP', 5, [...arrive, endCue]],
  ['Release from CAP|从 CAP 释放', 10, [...arrive, ...fromState, endCue]],
  [
    'Evening self-approval|睡前自我认可',
    10,
    [
      'Let your body settle into the bed. There is no need to answer out loud.|让身体安稳地躺在床上。不必说出答案。',
      'Let the day come to a close.|让今天慢慢结束。',
      'Is there a small moment you keep replaying?|有没有一个反复想起的片段？',
      'Notice how you speak to yourself about it.|留意你是怎样对自己说的。',
      'What is it like to listen to that voice?|听到这个声音，感觉怎样？',
      'Could the criticism rest for tonight?|今晚，能否让批评休息一下？',
      'You can keep what you learned.|学到的东西依然可以保留。',
      ease,
      'If you are still judging yourself, allow that feeling too.|如果还在评判自己，也允许这份感受。',
      'What would you say to a friend who had the same day?|如果朋友也经历了这样的一天，你会怎么对他说？',
      'Could you offer yourself that same patience?|可以把同样的耐心给自己吗？',
      stay,
      'Could you give yourself a little approval without earning it?|能否给自己一点无需争取的认可？',
      'If that feels far away, simply pause the criticism.|如果太难，就先暂停批评。',
      'Notice where that kindness comes from.|觉察这份善意从哪里来。',
      'Could you give yourself just a little more?|能再多给自己一点吗？',
      'You can let tomorrow wait until tomorrow.|明天的事可以留到明天。',
      stay,
      'There is nothing left to answer tonight.|今晚不用再回答任何问题。',
      'Let yourself rest.|安心休息吧。',
    ],
  ],
  [
    'A goal and the feeling behind it|目标与背后的感受',
    15,
    [
      settle,
      'Choose one goal you care about.|选一个你在乎的目标。',
      'Say it quietly to yourself, once.|在心里对自己说一遍。',
      'What do you hope it will give you?|你希望它带给你什么？',
      'And how would that feel?|那会是什么感觉？',
      'Picture an ordinary morning after reaching your goal.|想象目标实现后一个普通的早晨。',
      'How would you sit? What would feel different?|你会怎样坐着？有什么不同？',
      'What would you no longer worry about?|你不再担心什么？',
      'Is any of that ease available now?|现在能感到一点那份自在吗？',
      stay,
      'Notice the first objection that comes to mind.|留意第一个冒出来的顾虑。',
      'Could that thought be here without deciding for you?|能否让这个想法存在，而不让它替你决定？',
      ...fromState,
      ...goalQuestions.flatMap((q) => [
        q,
        'Let yourself notice your reaction. Could you soften your grip on it?|留意你的反应。能否松开一点对它的紧抓？',
      ]),
      'Would it be okay to have this?|拥有它，你可以接受吗？',
      'Would it be okay if you did not have it yet?|暂时没有它，也可以吗？',
      'You can keep your preference. There is no correct answer.|你可以保留自己的偏好。没有标准答案。',
      'What would you naturally do next?|接下来，你自然想做什么？',
      endCue,
    ],
  ],
];
function audioList() {
  return (
    intro(
      'Listen|语音引导',
      'Spoken prompts with quiet pauses, or follow the text in silence. Keep this page open.|聆听带有停顿的语音，或静静跟随文字。请保持页面打开。',
    ) +
    '<div class="rows">' +
    tracks
      .map(([title, min], track) =>
        row(['audio', title, min + ' min|' + min + ' 分钟'], 'listen', () => start('audio', { track })),
      )
      .join('') +
    '</div>'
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
    '</span><h2>' +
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
      render();
      toggleAudio();
    }) +
    button('Finish|结束', () => goTo('finish')) +
    '</div><p id="status" role="status">' +
    (voice ? '' : t('Voice unavailable. Follow the timed text.|语音不可用，请跟随定时文字。')) +
    '</p><small>' +
    t(
      'Keep your screen on. Switching languages restarts the guide.|请保持屏幕开启。切换语言会重新开始引导。',
    ) +
    '</small></section>'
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
        msg.lang = language === 'en' ? 'en-US' : 'zh-CN';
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
