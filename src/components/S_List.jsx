import React from 'react'
import { Link } from 'react-router-dom'

export const S_List = ({data}) => {


    return (
        <>
            <div className={`w-[800px] md:w-full grid grid-cols-6 place-items-center border-t-2 border-gray-300 font-medium`}>
                <p className='w-36 p-3 whitespace-nowrap'>{data.date}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.brand_name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.city}</p>
                <p className='col-span-2 h-auto p-3'>{data.store_address}</p>
                <Link to={data.direction_link}  className='w-36 p-3 bg-gray-700 hover:bg-gray-800 my-2 text-white whitespace-nowrap'>Direction</Link>
            </div>
        </>
    )
}