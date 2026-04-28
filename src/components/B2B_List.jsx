import React, {useEffect,useState} from 'react'


export const B2B_List = ({item}) => {
   
    


    return (
        
        

            <div className={`w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium`}>
                <p className='w-36 p-3 whitespace-nowrap'>{item.date}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{item.biz_name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{item.emp_total}</p>
                <p className='w-full p-3'>{item.biz_email}</p>
                <p className='w-36 p-3'>{item.biz_city}</p>
            </div>
        
    )
}