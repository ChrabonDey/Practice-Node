const match=(ste)=>{
     let str=[];
     const obj={
         ")":"(",
         "}":"{",
         "]":"["
     }

     for(let char of ste){
           if(char ==="(" || char==="{" || char==="["){
             str.push(char)
           }
           else{
            if(str.pop()!==obj[char]){
                return false
            }
           }
     }
     return str.length===0

}


 console.log(match('({}[)'))


