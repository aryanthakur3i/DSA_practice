// arr = [ 10,23,56,34,70,45,]
// output = 70


function maximum_number_in_array (arr) {

    let max = arr[0];

    for(let i = 1 ; i < arr.length ; i++){
        if(max < arr[i]){
            max = arr[i]
        }
    }
    return max;
}

console.log(maximum_number_in_array([ 10,23,56,34,70,45,]))