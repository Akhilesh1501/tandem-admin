import React, { useState } from 'react'
import { MdDeleteForever } from 'react-icons/md';
import Confirmation_Pop from './Confirmation_Pop'

export const P_List = ({ data, deleteOffer }) => {

    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleConfirm = () => {
        // Handle confirmation logic
        setShowConfirmation(false);
        deleteOffer(data.id)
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
                    message="Are you sure you want delete this Offer ?"
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            }
            <div className={`w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium`}>
                <p className='w-36 p-3 whitespace-nowrap'>{data.date}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.product_name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.discount}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.cate_name}</p>
                <p className='w-36 p-3 whitespace-nowrap'>{data.status ? "Running" : "Disabled"}</p>
                <MdDeleteForever onClick={() => handleClick()} className='absolute text-xl right-14 cursor-pointer text-red-600' />
            </div>
        </>
    )
}