export function anagram(str1, str2) {
  let testmap = new Map();
   
  str1 = str1.toLowerCase().replace(/[^a-z0-9]/g,"");
  str2 = str2.toLowerCase().replace(/[^a-z0-9]/g,"");

  if (str1.length !== str2.length) {
    return false;
  }

  for(let i=0;i<str1.length;i++){
    if(testmap.has(str1[i])){
       let count = testmap.get(str1[i]);
       testmap.set(str1[i],count+1);
    }
    else{
      testmap.set(str1[i],1);
    }
  }

  for(let i=0;i<str2.length;i++){
      
     const char = str2[i];
     if(!testmap.has(char)){
         return false;
     }
     
    let count = testmap.get(char);
    if(count===1){
       testmap.delete(char);
    }else{
    testmap.set(char,count-1);
    }
  }
  
  return testmap.size===0;
}
