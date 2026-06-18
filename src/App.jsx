import React, { useState } from 'react'
import axios from 'axios'
import Pictures from './Pictures'
import Nextprev from './Nextprev'

const App = () => {
  const [show, setShow] = useState(true)
  const [img, setImg] = useState([])
  const [loading, setLoading] = useState(false)

  const pics = async () => {
    setLoading(true)
    const data = await axios.get('https://picsum.photos/v2/list')
    setImg(data.data)
  }

  return (
    <>
      {show && (
        <div className='flex justify-center items-center h-screen'>
          <button className='bg-gray-700 text-xl text-red-500 rounded-md h-14 w-36'
            onClick={() => {
              setShow(false)
              pics()
            }}>
            GET IMAGES
          </button>
          
        </div>
        
      )}
      {loading ? <h1 className='flex items-center h-screen justify-center text-xl font-medium'>Loading...</h1> : <Pictures img={img} />}
      
      <Nextprev/>
    </>
  )
}

export default App