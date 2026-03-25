import React from 'react'
import { MdOutlineMenu } from "react-icons/md";

const Navbar = () => {


  return (

    <div className='w-full flex bg-gray-800 justify-between items-center px-[1rem] py-[1rem]'>

        <h1 className='text-2xl font-bold'>Logo</h1>

        <div className='flex gap-9 items-center text-lg max-[720px]:hidden'>
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>
            <a href="">Service</a>
            <a href="">Help</a>
        </div>

        <div className='text-2xl flex items-center gap-5'>
            <span>🛒</span>
            <span>🛒</span>
            <MdOutlineMenu onClick={()=>{
                setMobileView(true)
            }} className='min-[720px]:hidden text-5xl'/>
        </div>

{/* Minimum screen width = 720px => min-[720px]
Means:
“Apply the style when screen width is 720px or MORE” */}

<div className={`absolute top-0 left-0 flex flex-col  bg-[black] h-screen w-[20rem] ${mobileView ? 'translate-x-0' :'-translate-x-[100%]'} transition-all duration-300` }>
            <button onClick={()=>{
                setMobileView(false)
            }} className='bg-[#242424] absolute top-[1rem] right-[1rem] p-3 rounded-2xl'>❌</button>
            <a href="" className='hover:bg-[#161414] p-5 mt-5 flex items-center justify-center'>Home</a>
            <a href="" className='hover:bg-[#161414] p-5 flex items-center justify-center'>About</a>
            <a href="" className='hover:bg-[#161414] p-5 flex items-center justify-center'>Contact</a>
            <a href="" className='hover:bg-[#161414] p-5 flex items-center justify-center'>Service</a>
            <a href="" className='hover:bg-[#161414] p-5 flex items-center justify-center'>Help</a>
          
        </div>
      
    </div>
  )
}

export default Navbar
