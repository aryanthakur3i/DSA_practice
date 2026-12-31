// arr = [ 10,23,56,34,70,45,]
 

function sum_of_array (arr){

     let sum = arr[0];

     for(let i = 1 ; i < arr.length ; i++){
        sum += arr[i];
     }

     return sum;
}

console.log(sum_of_array( [ 10,23,56,34,70,45,]));