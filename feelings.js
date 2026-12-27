function openCategory() {
  const category = document.getElementById(location.hash.slice(1));
  if (category?.tagName === 'DETAILS') category.open = true;
}
window.addEventListener('hashchange', openCategory);
openCategory();
