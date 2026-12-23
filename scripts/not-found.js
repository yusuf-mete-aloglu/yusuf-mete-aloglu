(() => {
  const buttons = [...document.querySelectorAll('[data-language]')];
  function setLanguage(lang, save = false) {
    if (lang !== 'tr') lang = 'en';
    document.documentElement.lang = lang;
    for (const element of document.querySelectorAll('[data-en][data-tr]')) element.textContent = element.dataset[lang];
    for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.language === lang);
    document.title = (lang === 'tr' ? 'Sayfa bulunamadı' : 'Page not found') + ' · Yusuf Mete Aloğlu';
    if (save) try { localStorage.setItem('yma-language-choice', lang); } catch {}
  }
  let language = 'en';
  try { language = localStorage.getItem('yma-language-choice') || 'en'; } catch {}
  setLanguage(language);
  for (const button of buttons) button.addEventListener('click', () => setLanguage(button.dataset.language, true));
})();
