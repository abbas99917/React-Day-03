import { useState } from "react";

function Form(){
    const [name,setName] = useState("")

    function handleClear(){
        setName("")
    }

    return(
        <>
        <div className="flex flex-col gap-4 bg-blue-950 text-white rounded-sm w-80 p-4 justify-between">
            <input type="text" className="border-2" placeholder="Enter Your Name" value={name} onChange={(e)=> setName(e.target.value)} />
            <h1 className="text-white">{name}</h1>
            <button className="bg-blue-700 p-1 px-3 rounded-sm" onClick={handleClear} >Clear</button>
        </div>
        </>
    )
}
export default Form;