// str = " i love javascript"
// output = "javascript love i"


function reverse_word_in_a_string(str){

    let strArr = str.split(" ");

    let start =0;
    let end = strArr.length-1;

    for(let i = 1; i < strArr.length; i++){
        let temp = strArr[start];
        strArr[start] = strArr[end];
        strArr[end] = temp;

        start++;
        end--;
     }
     str = strArr.join(" ");
     return str;
}

console.log(reverse_word_in_a_string("i love javascript"));