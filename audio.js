// Only the selected guide loads its recording. Cue times follow the audio file.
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
  ['Open the door|快速释放 · 打开门', 2, shortCues],
  [
    'Let go of overthinking',
    5,
    [
      'Get comfortable. Notice what is supporting your body.',
      'Bring to mind a moment from today.',
      'Which moment still has your attention?',
      'Are you still trying to figure anything out about it?',
      'Could you let go of wanting to figure it out?',
      'Could you let go of a little more?',
      'Can you allow the situation to be as it is right now?',
      'Are you wanting approval, wanting control, or wanting to feel safe?',
      'Could you release that want and see what it feels like to have enough now?',
      'Are you approving or disapproving of yourself?',
      'If you notice any self-disapproval, could you let it go?',
      'And a little more?',
      'Could you give yourself some approval, for no reason?',
      'Return to that moment. Is there anything else you notice now?',
      'Could you release the feeling you have now and notice if you feel lighter?',
      'Stay here for a while. Nothing needs to happen.',
      'Take your time. When you are ready, look around and return to your day.',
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
// Original videos on Release Technique's channel. Times point to related
// passages, not the sources of the independently written Allowing scripts.
const craneVideos = {
  fear: ['0pRyJddu-_M', 'Letting go of fear', 0, '2 min 45 sec'],
  passing: ['Qm7vKnYo77s', 'Letting fear pass through', 330],
  frustration: ['Qm7vKnYo77s', 'Working with frustration', 478],
  overthinking: ['zvl3tAZ597w', 'The urge to figure things out', 3267],
  cap: ['zvl3tAZ597w', 'Releasing again after a shift', 3732],
  attachment: ['zvl3tAZ597w', 'Letting go of attachment', 1369],
  approval: ['1A6TGV2ytJg', 'Giving yourself approval', 0, 'Full session', 'BV1Js1EYBEAw'],
  freedom: ['kfm1FNSRdHU', 'Choosing freedom', 0, '36 min 58 sec', 'BV1E41EYTEGY'],
  resolve: ['kfm1FNSRdHU', 'Feeling bigger than the problem', 52],
  wants: ['kfm1FNSRdHU', 'Recognising the three wants', 1119],
  work: ['XJ1hP2ucO8k', 'Releasing feelings about work', 0, 'Work exercise'],
  resistance: ['iicbY0--C2A', 'Letting go of resistance', 0, 'Demonstration'],
};
const relatedVideo = {
  'open-the-door': 'passing',
  overthinking: 'overthinking',
  'enter-cap': 'resolve',
  'release-from-cap': 'cap',
  'self-approval': 'approval',
  goal: 'attachment',
  morning: 'freedom',
  evening: 'frustration',
};
// These community uploads have bilingual captions. Start before the
// relevant prompt so the listener can follow the setup.
const guidedClips = {
  'open-the-door': ['BV1qC4B6rE5z', 'Open the door', 80],
  'enter-cap': ['BV1Tcaw6AEbr', 'Enter CAP', 80],
  'release-from-cap': ['BV1Tcaw6AEbr', 'Release from CAP', 720],
};
function guidedLink(name) {
  const [id, label, seconds] = guidedClips[name];
  return clipLink(
    'https://www.bilibili.com/video/' + id + '/?t=' + seconds,
    label,
    'Larry Crane · Start at ' + stamp(seconds) + '<br>Bilibili community upload',
  );
}
function videoLink(key, standalone = false) {
  const [id, label, seconds, length, mirror] = craneVideos[key];
  const link = 'https://www.youtube.com/watch?v=' + id + (seconds ? '&amp;t=' + seconds + 's' : '');
  const time = seconds
    ? 'Starts at ' +
      (seconds >= 3600
        ? Math.floor(seconds / 3600) + ':' + stamp(seconds % 3600).padStart(5, '0')
        : stamp(seconds))
    : length;
  return clipLink(
    link,
    label,
    (standalone ? 'Larry Crane · ' : '') + 'YouTube · ' + time,
    standalone ? null : mirror,
  );
}
function clipLink(link, label, details, mirror) {
  const external = ' target="_blank" rel="noopener noreferrer"';
  const arrow =
    '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return (
    '<div class="craneClip"><a class="sourceLink" href="' +
    link +
    '"' +
    external +
    '>' +
    '<span class="videoIcon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path fill="currentColor" d="M3 1.5v11L12 7Z"/></svg></span><span><b>' +
    label +
    '</b><small>' +
    details +
    '</small></span>' +
    arrow +
    '</a>' +
    (mirror
      ? '<a class="community" href="https://www.bilibili.com/video/' +
        mirror +
        '/"' +
        external +
        ' aria-label="Bilibili community upload of ' +
        label +
        '">Bilibili · community upload ' +
        arrow +
        '</a>'
      : '') +
    '</div>'
  );
}
function videoLibrary() {
  const expanded = new URLSearchParams(location.search).get('videos') === 'larry';
  return (
    '<details class="videoLibrary"' +
    (expanded ? ' open' : '') +
    '><summary>Practise with Larry Crane</summary>' +
    '<p>These links open at the exercise. If the video starts at the beginning, skip to the time shown.</p>' +
    Object.keys(guidedClips).map(guidedLink).join('') +
    '<p>More from the Release Technique YouTube channel</p>' +
    ['fear', 'approval', 'overthinking', 'freedom', 'wants', 'resistance', 'work']
      .map((key) => videoLink(key))
      .join('') +
    '</details>'
  );
}
// Keep the user’s place when another tab or app opens.
function pauseForVideo(event) {
  if (playTimer !== null && event.target.closest('.craneClip a')) pauseGuide();
}
document.addEventListener('click', pauseForVideo);
document.addEventListener('auxclick', pauseForVideo);

function audioList() {
  const main = [
    [0, 'Open the door'],
    [1, 'Let go of overthinking'],
    [3, 'Release from CAP'],
    [4, 'Evening self-approval'],
  ];
  const show = ([track, name]) =>
    row(['audio', name || tracks[track][0], tracks[track][1] + ' min'], 'listen', () =>
      start('audio', { track }),
    );
  return (
    intro('Guided audio', 'Choose a recording by Allowing or watch Larry Crane lead a practice.') +
    videoLibrary() +
    '<div class="rows">' +
    main.map(show).join('') +
    '</div>' +
    group(
      'More guided practices',
      [[6], [7], [2], [5, 'A goal and the feeling behind it']].map(show).join(''),
    )
  );
}
// Recording names and the start of each prompt in seconds, in tracks order.
const recordings = [
  ['open-the-door', [0, 10, 28, 42, 59, 76, 92, 110]],
  ['overthinking', [0, 10, 29, 47, 66, 84, 103, 121, 140, 158, 177, 195, 214, 232, 251, 269, 288]],
  ['enter-cap', [0, 10, 33, 56, 80, 103, 126, 149, 172, 195, 219, 242, 265, 288]],
  [
    'release-from-cap',
    [
      0, 10, 27, 43, 60, 76, 93, 109, 126, 142, 159, 175, 192, 208, 225, 241, 258, 274, 291, 307, 324,
      340, 357, 373, 390, 406, 423, 439, 456, 472, 489, 505, 522, 538, 555, 571, 588,
    ],
  ],
  [
    'self-approval',
    [0, 12, 28, 52, 78, 110, 143, 178, 202, 229, 262, 294, 332, 363, 394, 430, 466, 505, 542, 581],
  ],
  [
    'goal',
    [
      0, 10, 26, 42, 58, 74, 90, 106, 122, 138, 154, 170, 186, 202, 218, 233, 249, 265, 281, 297, 313,
      329, 345, 361, 377, 393, 409, 425, 441, 457, 473, 489, 505, 521, 537, 553, 569, 585, 601, 617, 633,
      649, 665, 680, 696, 712, 728, 744, 760, 776, 792, 808, 824, 840, 856, 872, 888,
    ],
  ],
  ['morning', [0, 10, 26, 42, 57, 73, 89, 105, 121, 136, 152, 168]],
  ['evening', [0, 10, 30, 50, 70, 89, 109, 129, 149, 169, 189, 209, 228, 248, 268, 288]],
];
let playTimer = null,
  elapsed = 0,
  since = 0,
  lastCue = -1,
  wakeLock,
  ambience;
let media,
  mediaTimeout,
  run = 0;

function stopSound() {
  run++;
  clearInterval(playTimer);
  playTimer = null;
  clearTimeout(mediaTimeout);
  if (media) {
    media.onended = media.onerror = media.onwaiting = media.onplaying = media.onpause = null;
    media.pause();
    media = null;
  }
  wakeLock?.release().catch(() => {});
  wakeLock = null;
  ambience?.close().catch(() => {});
  ambience = null;
}
function stopAudio() {
  stopSound();
  elapsed = 0;
  lastCue = -1;
}
const stamp = (sec) => Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
function audioView() {
  const [title, min, cues] = tracks[s.track];
  const name = recordings[s.track][0];
  const recording = './' + name + '.m4a';
  const youtube = videoLink(relatedVideo[name], true);
  return (
    '<section class="session player"><span class="eyebrow">' +
    min +
    ' min · Allowing audio</span><h2>' +
    t(title) +
    '</h2>' +
    (s.track === 0 ? illustration('door') : '<div class="orb" aria-hidden="true"></div>') +
    '<audio id="narration" preload="metadata" playsinline src="' +
    recording +
    '"></audio>' +
    '<p id="cue">' +
    t(cues[0]) +
    '</p>' +
    '<progress aria-label="Time" max="' +
    min * 60 +
    '" value="0"></progress>' +
    '<div class="line"><small id="time">0:00 / ' +
    min +
    ':00</small><small id="nextCue">Pauses between prompts</small></div>' +
    '<div class="cluster center playControls">' +
    button('Play', toggleAudio, 'primary') +
    button('Restart', () => {
      stopAudio();
      toggleAudio();
    }) +
    button('Finish', () => advance('finish')) +
    '</div>' +
    '<div class="cluster center soundOptions">' +
    '<label><input type="checkbox" id="voice" checked> Narration</label>' +
    (window.AudioContext ? '<label><input type="checkbox" id="wind"> Soft wind</label>' : '') +
    '</div><p id="status" role="status"></p>' +
    '<div id="soundHelp" hidden><a href="' +
    recording +
    '" target="_blank" rel="noopener">Open audio directly ↗</a></div>' +
    '<small>Keep this screen open during the guide.</small>' +
    '<div class="relatedVideo"><span class="eyebrow">Related practice</span>' +
    (guidedClips[name] ? guidedLink(name) : youtube) +
    '</div>' +
    group(
      'About this guide',
      credit(
        'guide',
        [null, ['T', '19'], null, null, ['T', '6, 19'], ['T', '58–61'], ['A', '99'], ['A', '99, 101']][
          s.track
        ],
      ) +
        '<p>Allowing’s English script, read by a generated voice.</p>' +
        (guidedClips[name] ? youtube : ''),
    ) +
    '</section>'
  );
}

// A quiet, low-pass filtered noise bed, generated locally and stopped on exit.
function wind() {
  if (!$('#wind')?.checked) return;
  try {
    const a = (ambience = new AudioContext());
    a.resume().catch(() => {});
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
function setControls(label) {
  $('.playControls .primary').textContent = label;
  for (const el of app.querySelectorAll('.soundOptions input')) el.disabled = playTimer !== null;
}
function pauseGuide() {
  elapsed = media ? media.currentTime : elapsed + (performance.now() - since) / 1000;
  stopSound();
  lastCue = -1;
  setControls('Resume');
  $('#nextCue').textContent = 'Paused';
}
function playbackError(message) {
  pauseGuide();
  setControls('Retry');
  $('#status').textContent = message;
  $('#soundHelp').hidden = false;
}
function toggleAudio() {
  if (playTimer !== null) {
    pauseGuide();
    return;
  }
  const session = ++run;
  const [, min, cues] = tracks[s.track],
    duration = min * 60;
  const times = recordings[s.track][1];
  const file = $('#voice').checked ? $('#narration') : null;
  const valid = () => session === run;
  const status = $('#status');
  status.textContent = '';
  $('#soundHelp').hidden = true;
  if (elapsed >= duration) elapsed = 0;
  since = performance.now();
  function tick() {
    if (!valid()) return;
    const sec = file ? file.currentTime : elapsed + (performance.now() - since) / 1000;
    if (sec >= duration) {
      advance('finish');
      return;
    }
    const i = times.findIndex((_, n) => sec < (times[n + 1] ?? duration));
    $('progress').value = sec;
    $('#time').textContent = stamp(sec) + ' / ' + min + ':00';
    $('#nextCue').textContent =
      i === cues.length - 1 ? 'Finishing soon' : 'Next prompt in ' + Math.ceil(times[i + 1] - sec) + 's';
    if (i === lastCue) return;
    lastCue = i;
    $('#cue').textContent = t(cues[i]);
  }
  playTimer = setInterval(tick, 250);
  setControls('Pause');
  // Start playback inside the original tap for mobile browsers.
  if (file) {
    media = file;
    const fail = () => {
      if (valid()) playbackError('The recording could not play. Retry or open the audio directly.');
    };
    file.onwaiting = () => {
      if (!valid()) return;
      status.textContent = 'Loading audio…';
      clearTimeout(mediaTimeout);
      mediaTimeout = setTimeout(fail, 12000);
    };
    file.onplaying = () => {
      if (valid()) {
        clearTimeout(mediaTimeout);
        status.textContent = '';
      }
    };
    file.onpause = () => {
      if (valid() && file.paused && !file.ended && !file.error) pauseGuide();
    };
    file.onended = () => {
      if (valid()) advance('finish');
    };
    file.onerror = fail;
    try {
      if (file.error) file.load();
      if (Math.abs(file.currentTime - elapsed) > 0.05) file.currentTime = elapsed;
      file.onwaiting();
      file.play()?.catch(fail);
    } catch {
      fail();
    }
  }
  tick();
  if (!valid()) return;
  wind();
  navigator.wakeLock
    ?.request('screen')
    .then((lock) => {
      if (valid()) wakeLock = lock;
      else return lock.release();
    })
    .catch(() => {});
}
window.addEventListener('pagehide', () => {
  if (playTimer !== null) pauseGuide();
});
