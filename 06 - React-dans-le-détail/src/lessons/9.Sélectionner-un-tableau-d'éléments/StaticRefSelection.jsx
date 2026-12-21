import { useState, useRef,useEffect } from "react";

export default function StaticRefSelection(){

    const inputsRef = unseRef([])
    
    function addInpurRef(el){
        if(el && !inputsRef.current.includes(el)){
            inputsRef.current.push(el)
        }
        console.log(inputsRef)
    }

    return(
        <div>
            <input ref={addInpurRef} type="text" />
            <input ref={addInpurRef} type="text" />
            <input ref={addInpurRef} type="text" />
        </div>
    )
}