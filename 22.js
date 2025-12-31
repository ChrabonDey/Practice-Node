
const input=(te,to)=>{
    if((te===10 && to===10) || te+to===10){
         return true;
    }
    else {
        return false;
    }
}

//Another way to do 

const checkTen=(x,y)=>[x,y,x+y].includes(10);

//Another way to do 

const check= (x,y)=>x===10 || y===10 || x+y===10