// arr = [1,2,3,4,5]
// k= 2;
// rotate 2 from right


function rotate_array_from_right (arr,start,end){
    while (start < end){
        let temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;

        start++;
        end--;
    }

    return arr;
}

let arr = [1,2,3,4,5];
let k = 2;
k = k%arr.length;

rotate_array_from_right(arr,0,arr.length-1);
rotate_array_from_right(arr,0,k-1);
rotate_array_from_right(arr,k,arr.length-1);

console.log(arr);