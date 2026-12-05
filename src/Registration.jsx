import { useState } from "react";

function Registration(){
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [confirm,setConfirm] = useState("")

    const [errors, setErrors] = useState({});

    const [success,setSuccess] = useState("")



    // validations
    function validateForm() {
    let newErrors = {};

    if (name.trim() === "") {
        newErrors.name = "Name is required";
    }

    if (email.trim() === "") {
        newErrors.email = "Email is required";
    }

    if (password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
    }

    if (password !== confirm) {
        newErrors.confirm = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
}


function handleSubmit(e){
    e.preventDefault()

    if(validateForm()){
        console.log("Registratin Successfull")
        setSuccess("Registeration Successfull")
        setName("")
        setEmail("")
        setPassword("")
        setConfirm("")
        setErrors({})
      setTimeout(() => {
        setSuccess("")
      }, 3000);
    }

     
}


    return(
        <>
        <div className="min-h-screen flex justify-center items-center">
            <form onSubmit={handleSubmit}  className="bg-gray-300  w-100 flex rounded-2xl p-5 flex-col gap-2">
                <div className="flex flex-col gap-4">
                    <label htmlFor="name">Name</label>
                    <input className="border-1 px-3 py-2 rounded-sm outline" id="name" value={name} onChange={(e) => {setName(e.target.value);setErrors((prevErrors) => ({
                     ...prevErrors,
                        name: ""}));}} type="text" placeholder="Enter your name"  />
                    <p className="text-red-600 text-sm">{errors.name}</p>
                </div>
                <div className="flex flex-col gap-4">
                    <label htmlFor="email">Email</label>
                    <input className="border-1 px-3 py-2 rounded-sm outline" id="email" value={email}   onChange={(e) => {setEmail(e.target.value);setErrors((prevErrors) => ({
                    ...prevErrors,
                        email: ""
                    }));
                 }} type="email" placeholder="Enter your Email"  />
                    <p className="text-red-600 text-sm">{errors.email}</p>
                </div>

                {/* password  */}
                <div className="flex flex-col gap-4">
                    <label htmlFor="password">Password</label>
                    <input className="border-1 px-3 py-2 rounded-sm outline" id="password" value={password} onChange={(e) => {setPassword(e.target.value);setErrors((prevErrors) => ({
                    ...prevErrors,
                        password: ""
                    }));
                 }} type="Password" placeholder="Enter your Password" />
                    <p className="text-red-600 text-sm">{errors.password}</p>
                </div>
                <div className="flex flex-col gap-4">
                    <label htmlFor="confirm">Confirm Password</label>
                    <input className="border-1 px-3 py-2 rounded-sm outline" id="confirm" value={confirm} onChange={(e) => {setConfirm(e.target.value);setErrors((prevErrors) => ({
                    ...prevErrors,
                        confirm: ""
                    }));
                 }} type="Password" placeholder="Confirm Password" />
                    <p className="text-red-600 text-sm">{errors.confirm}</p>
                </div>
                <button className="bg-blue-700 px-4 rounded-sm text-white cursor-pointer py-2" type="submit">Submit</button>
                <p>{success}</p>
            </form>
        </div>
        </>
    )
}
export default Registration;