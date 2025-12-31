

const React=(()=>{
    let state=[]
    let index=0;
     const useState=(initialValue)=>{

         state=initialValue
      

        const setter=(newState)=>{
            state=newState;
        }

        return [state,setter]
     };


     return {
        useState
     }
})()

const {useState}=React;

const Component=()=>{
    const [count,setCount]=useState(1);
    console.log(count)

    setCount(2)
    console.log(count)
}

Component()

import { useReducer } from "react";

function reducer(state,action){

}

function MyComponent(){
    const [state,dispatch]=useReducer(reducer,{age:42})
}

