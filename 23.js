
const generation =(x,y)=>{
    const genObj={

         "-3":{"m":"great grandfather","f":"great grandmother"},
         "-2":{"m":"grandfather","f":"grandmother"},
         "-1":{"m":"father","f":"mother"},
         "0":{"m":"me","f":"me"}
    }
    return genObj[x][y];
}

console.log(generation(0,"f"))