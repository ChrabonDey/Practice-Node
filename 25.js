
const amountBoxes=(step)=>{
    let boxcount=0;
    for(let i=1;i<step;i++){
       
        if(i%2==0){
             boxcount+=3
        }
        else {
            boxcount-=1
        }
    }
    return boxcount;
}
console.log(amountBoxes(3))