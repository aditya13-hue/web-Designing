import React from 'react'

const Pictures = ({ img }) => {
  return (
    <div className='flex flex-wrap flex-1 min-w-full gap-1'>
      {img.map((items) => (
        <img key={items.id} src={items.download_url} className='flex object-cover w-48 flex-1 mt-1 rounded-md' onClick={()=>{
            
        }} />
      ))}
    </div>
  )
}

export default Pictures