import React, { useState } from "react";
import Btns from "./Btn";

export default function App(){
  const [rating,setRating]=useState(false)
  const [submit, setSubmit]=useState(false)

  function handleSubmit(){
    if(rating){
      return setSubmit(true)
    }
    else{
      alert("pls enter your rate first then try again")
    }
  }
  return(
    <div className="flex items-center justify-center bg-black h-screen text-white ">
      <div className="bg-neutral-900 text-center rounded-lg p-6 w-full mx-4 max-w-sm  space-y-3">
        {!submit?(
          <>
          <Btns src="/images/icon-star.svg"/>
          <h1 className="font-bold text-lg ">How did we do?</h1>
          <p>pleas let's us know how you can support us and we keep going all feedback are appreacit thanks in advanc to taking time to do this </p>
          <div className=" flex space-between gap-4 ">
          {[1,2,3,4,5].map((num)=>(
            <button 
            key={num}
            onClick={()=>setRating(num)}
            className="rounded-full w-10 h-10 bg-gray-500 hover:gray-700 p-2 items-cnter justify-center ">{num}</button>
          ))}
          </div>
          <button onClick={handleSubmit} type="button" className="w-full rounded-lg shadow-xlg p-3 bg-orange-500 hover:orange-700">submit  </button>
          </>
        ):(
          <>
          <img src="/images/illustration-thank-you.svg" alt="img thanls" />
          <div className="bg-gray-500 text-yellow-500 rounded-full p-2 text-bold text-lg ">you select {rating} out of 5</div>
          <h1 className="font-bold text-lg ">thank you !</h1>
          <p> We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!</p>
          </>
        )}

      </div>
    </div>
  )
}