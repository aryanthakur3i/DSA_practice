 // arr = [ 10,23,56,34,70,45,]
 //output = 56


 function second_largest_number (arr) {

    let largest = -Infinity;
    let second_Largest = -Infinity;

    for(let i = 0 ; i < arr.length; i++){
        if(arr[i] > largest){
            second_Largest = largest;
            largest = arr[i];
        }

        else if(arr[i] > second_Largest && arr[i] !== largest){
            second_Largest = arr[i];
    }
    }

    return second_Largest;

 }

 console.log(second_largest_number( [ 10,23,56,34,70,45,]));