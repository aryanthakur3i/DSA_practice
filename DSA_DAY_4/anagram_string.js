// s ='silent';
// t = "listen"


function isAnagram (s,t){
 s =  s.toLowerCase().replace(/\s+/g,"");
  t = t.toLowerCase().replace(/\s+/g, "");

  let freq ={};

  for(let ch of s){
    freq[ch] = (freq[ch] || 0) + 1; 
  }

  for(let ch of t){
    if(!freq[ch])
        return false;
    
    freq[ch]--;
  }

  return true
}

console.log(isAnagram("silent","Li  sten"));