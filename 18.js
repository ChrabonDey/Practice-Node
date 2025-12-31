function AddNumber(arg){
     if(arg===0){
        return 0;
     }
     else{
        return arg+AddNumber(arg-1)
     }
}

//2

function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    return [...result, ...left.slice(i)];
}

// console.log(mergeSort([5, 3, 8, 1, 7]));


let obj=[
    {
        a:10,
        b:20
    },{
        a:20,
        b:20
    }
]
let suma=0;
let sumb=0


for(let i=0;i<obj.length;i++){
     suma+=obj[i].a;
     sumb+=obj[i].b
}




