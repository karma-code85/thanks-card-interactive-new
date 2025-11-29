import React from "react";


export default function Btns({text, src}){
return(
    <>
    <button className="rounded-full p-3 bg-gray-500 hover:bg-gray-700">
     {src && <img src={src} alt="img" className="size-5"/> }
     
     {text}
    </button>
    </>
)
}
