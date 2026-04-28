import React,{useEffect,useState} from 'react'
import { SupabaseEmp } from '../supabase/supabase'

export const User_List = ({item}) => {

    


    return (
      

            <div  className={`w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium`}>
                <p className='w-36 p-3 whitespace-nowrap'>{item.date}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{item.name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{item.total_spending}</p>
                <p className='w-full p-3'>{item.work_email}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{item.city}</p>
            </div>
        
    )
}