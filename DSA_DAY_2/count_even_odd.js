// arr = [ 10,23,56,34,70,45,]


function count_event_odd (arr) {
let even = 0;
let odd = 0;

for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] % 2 == 0 ){
        even++;
    }
    else{
        odd++;
    }
}
 return {even , odd};
}

console.log(count_event_odd( [ 10,23,56,34,70,45,]));