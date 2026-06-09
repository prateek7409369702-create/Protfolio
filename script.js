
function toggleTheme(){
  const root = document.documentElement;
  if(root.getAttribute('data-theme')==='light'){
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme','light');
  }
}
