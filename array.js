

const array=(a)=>{

       a.push("chemistry")
       a.shift()
       a.pop()

       if(a.includes("chemistry")){
        console.log("Hey are you chemist???")
       }
       const e=[];
       a.forEach(element => {
            console.log(element)
            e.push(element)
       });
    return{a,e}
        
    

}



console.log(array(["biology","english","physics","math"]))