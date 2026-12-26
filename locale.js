const chinese = {
  'I allow myself to enjoy…': '我允许自己享受……',
  'I allow myself to enjoy a loving, playful, committed partnership.':
    '我允许自己享受一段相爱、轻松有趣、彼此承诺的关系。',
  'I allow myself to have and enjoy S$_____ in savings.': '我允许自己拥有并安心享有 S$_____ 的存款。',
  'I allow myself to enjoy S$_____ in monthly business profit.':
    '我允许自己享有每月 S$_____ 的经营利润。',
  'I allow myself to enjoy a peaceful home with room for a garden.':
    '我允许自己享有一个宁静、有地方种花种草的家。',
  'I allow myself to enjoy sharing writing that matters to me.': '我允许自己享受分享对我有意义的文字。',
  Practice: '练习',
};
const languageKey = 'allowing-language';
function readLanguage() {
  try {
    return localStorage.getItem(languageKey) === 'zh-CN' ? 'zh-CN' : 'en';
  } catch {
    return 'en';
  }
}
let language = readLanguage();
function translate(text) {
  if (language !== 'zh-CN') return text;
  return Object.hasOwn(chinese, text) ? chinese[text] : text;
}

function updateLanguage() {
  const isChinese = language === 'zh-CN';
  document.documentElement.lang = language;
  document.title = isChinese ? document.body.dataset.titleZh : document.body.dataset.titleEn;
  const brand = document.querySelector('.brand');
  brand.setAttribute('aria-label', isChinese ? 'Allowing · 首页' : 'Allowing — home');
  brand.title = isChinese ? '回到首页' : 'Return home';
  document.querySelector('[data-practice-link]').textContent = translate('Practice');
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
}
function setLanguage(next) {
  if (language === next) return;
  language = next;
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    /* use it for this visit */
  }
  updateLanguage();
  document.dispatchEvent(new Event('allowing-language-change'));
}
document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
window.addEventListener('pageshow', () => {
  const saved = readLanguage();
  if (saved !== language) setLanguage(saved);
});
updateLanguage();
