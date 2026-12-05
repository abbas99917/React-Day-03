import { useState } from "react";

function FormSubmit(){
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")


    const [submittedData, setSubmittedData] = useState(null);

    function handleSubmit(e){
        e.preventDefault()
        setSubmittedData({
            name: name,
            email: email
        })

    }

    function handleReset(){
        setName("")
        setEmail("")
        setSubmittedData(null)
    }


    return(
        <>
     <form  onSubmit={handleSubmit} className="bg-gray-400 w-100 rounded-2xl ml-50 h-60 gap-5 justify-center items-center flex flex-col mt-4">
        <div className="flex flex-col">
         <label htmlFor="name">Name</label>  
        <input className="w-60 h-10 px-2 rounded-sm border-2 outline-0" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Your Name" required />
       </div>
        <div className="flex flex-col">
         <label htmlFor="email">Email</label>
        <input className="w-60 h-10 px-2 rounded-sm border-2 outline-0" value={email} onChange={(e)=> setEmail(e.target.value)} type="email" required placeholder="Enter Your Email" />
       </div>
       <button type="submit" className="bg-blue-700 p-1 w-60 h-10  text-white px-3 rounded-sm">Submite</button>
     <div className="flex gap-5">
        {submittedData &&(
            <>
        <h1>{submittedData.name}</h1>
        <h1>{submittedData.email}</h1>
       </>
        )}
        <button type="button" onClick={handleReset} className="bg-blue-700 p-1 rounded-sm text-white px-2">Reset</button>
     </div>
     </form>

  
        </>
    )
}

export default FormSubmit