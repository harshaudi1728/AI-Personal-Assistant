import React, { useContext, useState } from 'react'
import { useNavigate } from "react-router-dom";
import { MdRemoveRedEye } from "react-icons/md";
import { IoEyeOff } from "react-icons/io5";
import axios from "axios"

import bg  from "../assets/authBg.png"
import { userDataContext } from '../context/UserContext';
function SignIn() {
  const [showPassword,setShowPassword] = useState(false)
  const {serverUrl,userData,setUserData} = useContext(userDataContext)
  const navigate = useNavigate()
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
    const [loading,setLoading]=useState(false)

  const [err,setErr] = useState("")
  const handleSignin = async(e)=>{
    e.preventDefault()
    setErr("")
    setLoading(true)
     try {
      let result = await axios.post(`${serverUrl}/api/auth/signin` ,{
        email,password
      },{withCredentials:true})
      setUserData(result.data)
       setLoading(false)
       navigate("/")
     } catch (error) {
       console.log(error)
       setUserData(null)
        setLoading(true)
       setErr(error.response.data.message)
     }
  }
    return (
    <div className='w-full h-[100vh] bg-cover flex justify-center items-center' style={{ backgroundImage: `url(${bg})` }}>
      <form className='w-[90%] h-[600px] max-w-[500px] bg-[#00000062]
      backdrop-blur-md shadow-lg shadow-black flex flex-col items-center justify-center gap[20px] px-[20px]' onSubmit={handleSignin}>
          <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Sign In  to <span className='text-blue-400'>Virtual Assistant</span></h1>
             <input type="Email"placeholder='Email' className='w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full ' required onChange={(e) => setEmail(e.target.value)} value = {email}/><br />
            <div className='w-full h-[60px]  border-2 border-white bg-transparent text-white rounded-full text-[18px] relative' >
            <input type={showPassword?"text":"password"} placeholder='password' className='w-full h-full rounded-full outline-none bg-transparent  placeholder-gray-300 px-[20px] py-[10px]' required onChange={(e) => setPassword(e.target.value)} value = {password}/>
            {!showPassword && <MdRemoveRedEye  className='absolute top-[18px] right-[20px] text-white w-[25px] h-[25px] cursor-pointer' onClick={() =>setShowPassword(true)}/>}
            {showPassword && <IoEyeOff   className='absolute top-[18px] right-[20px] text-white w-[25px] h-[25px] cursor-pointer' onClick={() =>setShowPassword(false)}/>}
            </div>
            {err.length > 0 && <p className='text-red-500 text-[17px]'>
                    *{err}
              </p>}
            <br />
            <button className='min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px]'disabled ={loading}> {loading?"Loading.....":"Sign In"}</button><br />
            <p className='text-[white] text-[18px] cursor-pointer'onClick={()=>navigate("/signup")} >Want to create a new account ?  <span className='text-blue-400'>Signup </span></p>
      </form>

    </div>
  )
}

export default SignIn