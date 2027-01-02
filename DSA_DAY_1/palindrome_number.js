let num = 121;
let orignal = num;
let reverse = 0;

while(num>0){
    let lastdigit = num % 10;
    reverse = reverse * 10 + lastdigit;
    num = Math.floor(num/10);
}

if(reverse === orignal){
    console.log("orignal :" , orignal);
    console.log("reverse :", reverse);
    console.log("its a palindrome number " )
}
else(console.log("its not a palindrome number"));