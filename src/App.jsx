import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const fetchImages = async () => {
    try {
      const rdata = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
      setUserData(rdata.data);
      console.log(rdata.data);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  }

  useEffect(() => {
    fetchImages();
  }, [index]);

  let printData = <h2 className='absolute top-1/2 lefy-1/2 translate-x-1/2 -translate-y-1/2 font-bold'>Loading...</h2>

  if(userData.length > 0){
    printData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      )
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen text-white p-4'>
      <div className="flex justify-center flex-wrap p-2 h-[90%]">
        {printData}
      </div>
      <div className='flex justify-center items-center p-4 gap-8'>
        <button onClick={()=>{
          if(index>1){
          setIndex(index-1)
          setUserData([]);
          }}
        }
        className='bg-amber-400 px-4.5 py-2 rounded active:scale-95 text-black text-sm font-bold cursor-pointer'
        >
        Prev
        </button>
        <h4>Page {index}</h4>
        <button onClick={()=>{
            setIndex(index+1)
            setUserData([]);
          }
        }
        className='bg-amber-400 px-4.5 py-2 rounded active:scale-95 text-black text-sm font-bold cursor-pointer'
        >
        Next
        </button>
      </div>
    </div>
  )
}

export default App
