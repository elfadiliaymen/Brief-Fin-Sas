//Comptage d’éléments
function isempty(tab) {
  if (tab.length > 0) {
    return true;
  } else {
    return false;
  }
}

function compterOccurrences(tab, valeur) {
  let c = 0;
  let v = isempty(tab);
  console.log(v);
  if (v == false) {
    console.log("affichage");
    return;
  }
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] == valeur) {
      c = c + 1;
    }
  }
  return c;
}

console.log(compterOccurrences([], 1));
