import React, { useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { User_List } from '../components/User_List';
import { SupabaseEmp } from '../supabase/supabase';
import { useEffect } from 'react';
import Loading from '../components/Loading';

export const User = () => {
    const [searchInput, setSearchInput] = useState("");
    const [searchClose, setSearchClose] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [loading,setLoading]=useState(false)
    const [searchedUser, setSearchedUser] = useState([])
    const [userdata, setUserData] = useState([])
    const [NoDataFound,setNoDataFound]=useState(true)


    useEffect(() => {
        userdatafetch()
        setLoading(true)
        async function userdatafetch() {
            const { data, error } = await SupabaseEmp
                .from("emp_user_db")
                .select()
                .order("id",{ascending:false})
            if (data) {
                // console.log(data)
                setTimeout(()=>{
                    
                    setUserData(data)
                    setLoading(false)
                },700)
            }
            else {
                console.log(error)
            }
        }



    }, [])

    function handleSearch(e) {
        setSearchInput(e.target.value)
        setSearchClose(true)
        setSearchedUser("")
        setNoDataFound(true)
    }

    async function search(e) {

        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseEmp
                .from("emp_user_db")
                .select()
                .textSearch("fts", searchInput)

            if (data.length == 0) {
                // console.log("no data found")
                setTimeout(()=>{
                    setNoDataFound(false)
                    setLoading(false)
                },700)
 
            }
            else if (data) {
                setTimeout(()=>{
                    
                    setSearchedUser(data)
                    setLoading(false)
                },700)

                //console.log(data)
            }
            else if (error) {
                console.log(error)
            }
        }

    }

    return (
        <div className='lg:ml-60 min-h-screen bg-gray-200'>
        {loading && <Loading/>}
            <div className='h-20 px-8 flex items-center bg-white text-2xl text-center lg:text-left font-semibold shadow-lg'>
                <h1 className='mx-auto lg:mx-0'>User List</h1>
            </div>

            <div className='px-12 py-8 w-full h-full space-y-8'>

                <section className='h-20 px-5 flex justify-between items-center bg-white rounded-t-lg border-2 border-gray-300'>
                    <div className='flex rounded border-[1.5px] w-[420px] h-12 px-3 border-gray-300'>
                        <input
                            className='bg-transparent h-full outline-none w-[calc(100%-26px)]'
                            type="text"
                            value={searchInput}
                            placeholder="Search :"
                            onKeyDown={search}
                            onChange={handleSearch}
                            name="search"
                            id="search"

                        />
                        {
                            searchInput && <button onClick={() => {
                                setSearchInput("")
                                setSearchedUser("")
                                setNoDataFound(true)
                            }}>
                                <IoMdCloseCircleOutline className='text-lg text-gray-400 font-semibold' />
                            </button>
                        }
                    </div>

                    <p hidden={NoDataFound} className='text-red-600'>No data found.</p>
                    <p></p>
                    <p></p>
                    <p></p>
                    <p></p>
                    <p></p>

                </section>

                <section className='overflow-auto rounded-b-lg border-2 border-gray-300 bg-white text-sm text-center'>
                    <div className='min-w-full'>
                        <div className='w-[800px] md:w-full grid grid-cols-5 place-items-center bg-gray-100 text-gray-400 font-medium'>
                            <p className='w-36 p-4 whitespace-nowrap'>Date</p>
                            <p className='w-36 p-4 whitespace-nowrap'>User Name</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Total spending</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Contact email</p>
                            <p className='w-36 p-4 whitespace-nowrap'>City</p>
                        </div>
                       {searchedUser.length? <>
                        {searchedUser.map((item,index)=>(
                        <User_List 
                        key={index}
                        item={item}

                        />

                        ))}

                        </>:<>
                        {userdata.map((item,index)=>(
                        <User_List 
                        key={index}
                        item={item}

                        />

                        ))}

                        </>}



                        {/* <div className='w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium'>
                            <p className='col-span-5 p-3 text-blue-500 cursor-pointer'>See All Transactions</p>
                        </div> */}
                    </div>
                </section>
            </div>
        </div>
    )
}
