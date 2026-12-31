// arr = [ 10,23,56,34,70,45,]
// output = 10

function minimum_number_in_array (arr) {

    let min = arr[0];

    for(let i=1 ; i < arr.length ; i++){
        if(min > arr[i]){
            min = arr[i];
        }
    }
    return min;
} 

console.log(minimum_number_in_array( [ 10,23,56,34,70,45,]));