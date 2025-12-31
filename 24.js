

// const array=[ [ 'a', 1 ], [ 'b', 2 ] ]

// const entries=Object.fromEntries(array)
// console.log(entries)

const convertArray=(obj)=>{
    
     return Object.keys(obj).map(k=>[k,obj[k]+1])
}


console.log(convertArray({a:1,b:2,c:3}))