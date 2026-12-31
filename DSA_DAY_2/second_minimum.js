// arr = [ 10,23,56,34,70,45,]
// output = 23


function second_smallest (arr) {

    let smallest = Infinity;
    let second_smallest = Infinity;

    for(let i =0 ; i < arr.length;  i++){
        if(arr[i] < smallest){
            second_smallest = smallest;
            smallest = arr[i];
        }

        else if (arr[i] < second_smallest && second_smallest !== smallest){
            second_smallest = arr[i];
        }
    }
 return second_smallest;
}

console.log(second_smallest( [ 10,23,56,34,70,45,]));