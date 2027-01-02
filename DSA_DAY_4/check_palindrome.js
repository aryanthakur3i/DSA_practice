// str = madam

function palindrome (str){
str = str.toLowerCase().replace(/[^a-z0-9],/g,"");

let start = 0;
let end = str.length-1;

while(start < end){
    if(!start === end){
        return false;
    }

    start++;
    end--;
}
return true;
}

console.log(palindrome("Mada=   m"))