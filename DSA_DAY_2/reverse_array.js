// arr = [ 10,20,30,40,50]

function reverse_array (arr) {

    let start = 0;
    let end = arr.length-1;

    while(start < end){
        let temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;

        start++;
        end--;
    }

    return arr;
}

console.log(reverse_array([ 10,20,30,40,50]));