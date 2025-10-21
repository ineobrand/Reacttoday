import React, { useEffect, useState } from 'react'

function Fetch() {
    let [holddata, setholddata] = useState([])

    useEffect(()=>{

         fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setholddata(data));
    },[])
  return (
    <div className='min-h-screen bg-gray-600 grid grid-cols-4 gap-5 place-items-center p-4'>
        {
            holddata.map((item)=>(
                <div className='h-[300px] flex flex-col gap-4 p-3 bg-amber-100 w-[300px] rounded-3xl'>
                    <div className=' h-[200px] '>
                        <img src={item.image} className=" h-full w-full" />
                    </div>

                    <div className=' h-[100px] flex flex-col gap-2'>
                        <h1 className=' font-bold text-ellipsis overflow-hidden whitespace-nowrap'>{item.title}</h1>
                        <p className='text-center text-3xl'>${item.price}</p>
                    </div>


                </div>
                
            ))
        }


    </div>
  )
}

export default Fetch