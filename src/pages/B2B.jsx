import React, { useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { B2B_List } from '../components/B2B_List';
import { SupabaseBiz } from '../supabase/supabaseBiz';
import { useEffect } from 'react';
import Loading from '../components/Loading';
import { TbCarTurbine } from 'react-icons/tb';

export const B2B = () => {
    const [searchInput, setSearchInput] = useState("");
    const [searchClose, setSearchClose] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [b2bdata, setB2BData] = useState([])
    const [loading,setLoading]=useState(false)
    const [searchedBiz, setSearchedBiz] = useState([])
    const [NoDataFound,setNoDataFound]=useState(true)
    useEffect(() => {
        b2bdatafetch()
        setLoading(true)
        async function b2bdatafetch() {
            const { data, error } = await SupabaseBiz
                .from("biz_user_db")
                .select()
                .order("id",{ascending:false})
            if (data) {
                // console.log(data)
                setTimeout(()=>{
                    
                    setB2BData(data)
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
        setSearchedBiz("")
        setNoDataFound(true)
    }

    async function search(e) {

        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseBiz
                .from("biz_user_db")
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
                    
                    setSearchedBiz(data)
                    setLoading(false)
                },700)

               // console.log(data)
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
                <h1 className='mx-auto lg:mx-0'>B2B List</h1>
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
                                setSearchedBiz("")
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
                            <p className='w-36 p-4 whitespace-nowrap'>Business Name</p>
                            <p className='w-36 p-4 whitespace-nowrap'>NO of employees</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Contact email</p>
                            <p className='w-36 p-4 whitespace-nowrap'>City</p>
                        </div>
                       { searchedBiz.length?
                       <>

                        {searchedBiz.map((item, index) => (
                            <B2B_List
                                key={index}
                                item={item}
                                />

                        ))}
                        </> : <>

                        {b2bdata.map((item, index) => (
                            <B2B_List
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


                {/* popup */}
                {
                    toggle &&
                    <section className='absolute flex justify-center items-center z-50 ml-60 w-[calc((100%-15rem))] min-h-screen py-10 -top-8 left-0 bg-gray-400/80'>
                        {loading && <Loading/>}
                        <form method='post' className={`w-[700px] bg-white border-t-2 border-gray-300 rounded-xl drop-shadow-lg flex justify-center items-center text-left duration-500 backdrop-filter ${toggle ? "h-fit" : "h-0"}`}>
                            <div className='grid grid-cols-3 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-3 mb-8'>Store Location Entry</h1>

                                <label htmlFor="text">Brand name :</label>
                                <input required type="text" name="sName" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Address :</label>
                                <textarea cols={30} rows={3} required type="text" name="sAdd" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">City :</label>
                                <input required type="text" name="sCity" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Zip Code :</label>
                                <input required type="tel" name="sZip" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Country :</label>
                                <input required type="url" name="sCountry :" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Location url :</label>
                                <input required type="url" name="sLocation" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <div className='col-span-3 w-full flex justify-center gap-4 mt-5 text-white font-semibold'>
                                    <button type="submit" className=' w-[340px] h-12 rounded-md bg-green-600 hover:bg-green-700'>Add Store</button>
                                    <button type="button" onClick={() => setToggle(false)} className=' w-[340px] h-12 rounded-md bg-gray-200 hover:bg-gray-300 text-black border border-gray-500'>Cancel</button>
                                </div>

                            </div>

                        </form>
                    </section>
                }

            </div>
        </div>
    )
}
