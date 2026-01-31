const arr = [2,3,4,5,6]


// if number if even replace bia its sqaure and if odd print that number as it is

for(let i = 0; i<arr.length; i++){
    if(arr[i]%2===0){
        arr[i] = arr[i] * arr[i]
    }
}


console.log(arr);