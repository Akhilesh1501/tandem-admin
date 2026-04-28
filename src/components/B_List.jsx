import React, { useState } from 'react'
import { MdDeleteForever } from 'react-icons/md';
import Confirmation_Pop from './Confirmation_Pop'

export const B_List = ({ bdata, deleteData }) => {

    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleConfirm = () => {
        // Handle confirmation logic
        setShowConfirmation(false);
        deleteData(bdata.id)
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
                    message="Are you sure you want delete this Brand ?"
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            }
            <div className={`w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium`}>
                <p className='w-36 p-3 whitespace-nowrap'>{bdata.brand_name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{bdata.no_of_stores} </p>
                <p className='w-36 p-3 whitespace-nowrap'>{bdata.brand_type} </p>
                <p className='w-full p-3'>{bdata.address}</p>
                <p className='w-full p-3'>{bdata.brand_email} </p>
                <MdDeleteForever onClick={() => handleClick()} className='absolute text-xl right-14 cursor-pointer text-red-600' />
            </div>
        </>
    )
}