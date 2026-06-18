import React, { useState } from 'react'


const Nextprev = () => {
    const[num,setnum]=useState(1)
    
  return (
    <div className='flex justify-center'> 
      <button className='bg-yellow-300 text-2xl m-2 rounded-xl font-bold h-10 w-15 flex items-center justify-center cursor-pointer active:scale-95' 
      onClick={()=>{
        if(num>1){
            setnum(num-1)
        }
      }}>
        Prev
      </button>
      <p className='font-bold text-2xl mt-2 mx-2.5 text-blue-500'> page..{num}</p>
      <button className='bg-yellow-300 text-2xl m-2 rounded-xl font-bold h-10 w-15 flex items-center justify-center cursor-pointer active:scale-95'
      onClick={()=>{
        if(num>=1){
            setnum(num+1)
        }
      }}>
        Next
      </button>
    </div>
  )
}

export default Nextprev
