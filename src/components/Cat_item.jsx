import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdDeleteForever } from 'react-icons/md';
import Confirmation_Pop from './Confirmation_Pop'

export const Cat_item = ({ data, deleteData }) => {

    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleConfirm = () => {
        // Handle confirmation logic
        setShowConfirmation(false);
        deleteData(data.id)
    };

    const handleCancel = () => {
        setShowConfirmation(false);
    };

    const handleClick = () => {
        setShowConfirmation(true);
    };


    return (
        <>
            {
                showConfirmation &&
                <Confirmation_Pop
                    message="Are you sure you want delete this Category ?"
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            }
            <div to={`#`} className='w-[220px] h-[240px] cursor-pointer bg-white flex flex-col justify-center items-center pt-6 gap-2 rounded-lg drop-shadow-lg'>
                <div className='w-36 h-36 overflow-hidden -mt-6 rounded-md flex justify-center items-center'>
                    <img src={data.cate_img} alt="" />
                </div>
                <div className='h-[50px] w-full flex flex-col justify-center items-center'>
                    <p className='text-lg font-medium'>{data.cate_name}</p>
                    <button type='button' onClick={() => handleClick()} className='flex justify-center items-center text-white bg-red-500 hover:bg-red-600 w-36 rounded-md mt-2'>
                        <MdDeleteForever className='text-xl' /> <span>Delete</span>
                    </button>
                </div>
            </div>
        </>
    )
}
