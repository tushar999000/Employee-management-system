import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  // console.log(props)

  const [email , setEmail] = useState('');
  const [password , setPassword] = useState('');

const submitHandler = (e) => {
  e.preventDefault();
  handleLogin(email,password);
  setEmail("");
  setPassword("");
}


  return (
    <div className='flex h-screen w-screen justify-center items-center'>
      <div
      onSubmit={(e)=>{
        submitHandler(e)
      }}
      className='border-2 border-emerald-600 rounded-xl p-20'>
        <form className='flex flex-col justify-center items-center'>
          <input 
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value);
            }}
          required type='email' placeholder='Enter Your Email' className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg px-6 rounded-full placeholder:text-gray-400'/>
          <input
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value);
            }}
          required type='password' placeholder='Enter Password' className='outline-none bg-transparent mt-3 border-2 border-emerald-600 font-medium text-lg px-6 rounded-full placeholder:text-gray-400'/>
          <button className='mt-7 text-white outline-none bg-emerald-600 hover:bg-emerald-600 border-none font-semibold-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white'>Log in</button>
        </form>
      </div>
      
    </div>
  )
}

export default Login
