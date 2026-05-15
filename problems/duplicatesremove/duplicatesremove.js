export function duplicatesremove(str1) {
  let removedups = "";
  let set = new Set();

  for(let i=0;i<str1.length;i++){
    
    if(!set.has(str1[i])){
      set.add(str1[i]);
      removedups += str1[i];
    }
  }

  return removedups;
}
