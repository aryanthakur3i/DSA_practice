// s = icecream;
// output = acecreim

// function reverse_vowel (s){

//     for(let i=0; i<s.length; i++){
//     if(s.includes("a,e,i,o,u")){
        
//         let start = 0;
//         let end = s.length-1;

//         while(start<end){
//             let temp = s[start];
//             s[start] = s[end];
//             s[end] =temp;

//             start++;
//             end--;
//         }
//     }
// }
// return s;
// }

// console.log(reverse_vowel("icecream"))


function reverse_vowel (s){
     let arr = s.split("");
     let start = 0;
     let end = arr.length-1;

     while(start < end){
        if(!"aeiou".includes(arr[start].toLowerCase())){
            start++;
        }
        else if(!"aeiou".includes(arr[end].toLowerCase())){
            end--;
        }
        else{
            let temp = arr[start];
             arr[start] = arr[end];
             arr[end] =temp;

             start++;
             end--;
        }
     }

     s = arr.join("");
     return s;
}

console.log(reverse_vowel("icEcream"))