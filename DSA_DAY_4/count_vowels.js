// let str = "javascript";

function count_vowels(str){
let count = 0;
    for(let ch = 0; ch < str.length; ch++){
        if("aeiou".includes(str[ch])){
            count++
        }
    }

    return count;
}

console.log(count_vowels("javascript"));