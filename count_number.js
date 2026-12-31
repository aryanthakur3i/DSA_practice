let num = 456767;
let count = 0;

while(num>0){
    num = Math.floor(num/10)
    count++;
}
console.log(count)