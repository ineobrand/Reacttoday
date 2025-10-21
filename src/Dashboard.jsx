import React from 'react'
import { useLocation } from 'react-router-dom'

function Dashboard() {
    let location = useLocation()
    console.log(location)

  return (
    <div className=' h-screen flex'>
        <section className=' w-[20%] bg-amber-900 grid place-items-center'>
            <ol className=' flex flex-col gap-5 text-2xl font-semibold text-white'>
                <li>profile</li>
                <li>profile</li>
                <li>profile</li>
                <li>profile</li>
            </ol>
        </section>
        <section className=' flex-1 bg-amber-200'>
            <h1 className=' text-3xl font-extrabold p-3'> Good morning, <span className=' italic font-light'>{location.state}</span></h1>
        </section>
    </div>
  )
}

// Assignment 
//     The functions of  
//         - useState-usestate c 
//         - useRef 
//         - useEffect 
//         - useNav 
//         - useLocation 
//         - useContext  
//         - useFormStatus

export default Dashboard