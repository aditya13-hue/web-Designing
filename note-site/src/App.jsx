import { useState } from 'react'

import './App.css'

function App() {
  const [headtext,Newheadtext]=useState('')
  function heading(e){
    Newheadtext(e.target.value)
    
  }
   const [text,settext]=useState('')
  function body(e){
    settext(e.target.value)
    console.log(e.target.value)
  }
  

  const [color,Newcolor]=useState('bg-red-700')
   function formSubmit(e){
    e.preventDefault();
    Newcolor('bg-green-700')
    Newheadtext('')
    settext('')

   }
  return (
    <><div className='bg-black h-screen w-screen flex flex-col '>
      <form className='ml-6 mt-3'>
        <div className='flex flex-col gap-2 '>
          <input type="text" placeholder='Write Note Heading' className='h-[100px] w-[300px] flex left-4 bg-slate-500 text-center font-bold text-2xl text-black rounded-2xl p-2' value={headtext} onChange={(e)=>{ heading(e)}}  ></input>
          <textarea placeholder='Write Note' className='bg-stone-500 h-[250px] w-[300px] text-center font-bold text-3xl mt-2 py-2 rounded-xl mb-2' value={text} onChange={(e)=>{body(e)}}></textarea>
          <button className={`text-white ${color} w-[300px] h-[50px] rounded-md`} onClick={(e)=>{
            formSubmit(e)
          }}>Click to Submit </button>
        </div>
      </form>
      </div> 
    </>
  )
}

export default App
