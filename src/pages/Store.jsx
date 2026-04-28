import React, { useState, useEffect } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { S_List } from '../components/S_List';
import { SupabaseOffers } from "../supabase/supabaseOffer"
import Loading from '../components/Loading';


export const Store = () => {
    const [searchInput, setSearchInput] = useState("");
    const [searchClose, setSearchClose] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [brandName, setBrandName] = useState([])
    const [storeList,setStoreList]=useState([])
    const[render,setRender]=useState(true)
    const [loading,setLoading]=useState(false)
    const [storeData, setStoreData] = useState({

        brandName: "",
        phone: "",
        brandAddress: "",
        brandCity: "",
        zip: "",
        brandCountry: "",
        brandLocation: ""
    })
    const [searchedStore,setSearchedStore]=useState([])

    function handleSearch(e) {
        setSearchInput(e.target.value)
        setSearchClose(true)
        setSearchedStore("")
    }

    async function search(e) {

        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseOffers
                .from('store_location')
                .select()
                .textSearch("fts", searchInput)

            if (data.length == 0) {
                // console.log("no data found")
                setTimeout(()=>{
                    
                    setLoading(false)
                },700)
            }
            else if (data) {
                setTimeout(()=>{
                    
                    setSearchedStore(data)
                    setLoading(false)
                },700)

               // console.log(data)
            }
            else if (error) {
                console.log(error)
            }
        }

    }

   

    function handleChange(e) {
        const { name, value } = e.target;
        setStoreData((prev) => {
            return { ...prev, [name]: value }
        })


    }

    useEffect(()=>{

        fetchStoreRecord();
        setLoading(true)
        async function fetchStoreRecord(){

            const { data, error } = await SupabaseOffers
            .from('store_location')
            .select()
            .order("id",{ascending:false})
        if (data) {
            // setBrandName(data)
            setTimeout(()=>{
                setStoreList(data)
                    
                setLoading(false)
            },700)

            //console.log(data);

        } else {
            console.log(error);
        }


        }

    },[render])

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)

        const { error } = await SupabaseOffers
            .from('store_location')
            .insert({ 
                brand_name: storeData.brandName,
                store_phone: storeData.phone,
                direction_link:storeData.brandLocation,
                store_address:storeData.brandAddress,
                city:storeData.brandCity,
                brand_zip:storeData.zip,
                brand_country:storeData.brandCountry

                    
                    })
                    if (!error) {
                        //console.log("success");
                        setTimeout(()=>{
                    
                            setToggle(false)
                            setStoreData({
                                brandName: "",
                                brandAddress: "",
                                brandCity: "",
                                zip: "",
                                brandCountry: "",
                                brandLocation: ""
                            })
                            setRender(!render)
                            setLoading(false)
                        },300)
                        
                    } else {
                        console.log(error);
                        
                    }

    }


    useEffect(() => {
        fetchBrandName();
        async function fetchBrandName() {

            const { data, error } = await SupabaseOffers
                .from('brand_profile')
                .select("brand_name")
            if (data) {
                setBrandName(data)

                //console.log(data);

            } else {
                console.log(error);
            }


        }
    }, [])

    return (
        <div className='lg:ml-60 min-h-screen bg-gray-200'>
        {loading && <Loading/>}
            <div className='h-20 px-8 flex items-center bg-white text-2xl text-center lg:text-left font-semibold shadow-lg'>
                <h1 className='mx-auto lg:mx-0'>Store List</h1>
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
                                setSearchedStore("")
                            }}>
                                <IoMdCloseCircleOutline className='text-lg text-gray-400 font-semibold' />
                            </button>
                        }
                    </div>

                    <div>
                        <button type='button' onClick={() => setToggle(true)} className='h-12 w-40 flex justify-center rounded-md items-center text-white font-semibold bg-green-600 hover:bg-green-700'>Add Store </button>
                    </div>
                </section>

                <section className='overflow-auto rounded-b-lg border-2 border-gray-300 bg-white text-sm text-center'>
                    <div className='min-w-full'>
                        <div className='w-[800px] md:w-full grid grid-cols-6 place-items-center bg-gray-100 text-gray-400 font-medium'>
                            <p className='w-36 p-4 whitespace-nowrap'>Date</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Brand Name</p>
                            <p className='w-36 p-4 whitespace-nowrap'>City</p>
                            <p className='col-span-2 tracking-wider p-4'>Address</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Loaction</p>
                        </div>
                       {searchedStore.length? <>

                            {searchedStore.map((item,index)=>(
                                <div key={index}>
                                <S_List data={item} />
                                </div>
                                
                            ))}
                        </>:<>

                            {storeList.map((item,index)=>(
                                <div key={index}>
                                <S_List data={item} />
                                </div>
                                
                            ))}
                        </>}
                       

                        {/* <div className='w-[800px] md:w-full grid grid-cols-5 place-items-center border-t-2 border-gray-300 font-medium'>
                            <p className='col-span-7 p-3 text-blue-500 cursor-pointer'>See All Transactions</p>
                        </div> */}
                    </div>
                </section>


                {/* popup */}
                {
                    toggle &&
                    <section className='absolute flex justify-center items-center z-50 ml-60 w-[calc((100%-15rem))] min-h-screen py-10 -top-8 left-0 bg-gray-400/80'>
                        {loading && <Loading/>}
                        <form onSubmit={handleSubmit} method='post' className={`w-[700px] bg-white border-t-2 border-gray-300 rounded-xl drop-shadow-lg flex justify-center items-center text-left duration-500 backdrop-filter ${toggle ? "h-fit" : "h-0"}`}>
                            <div className='grid grid-cols-3 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-3 mb-8'>Store Location Entry</h1>

                                <label htmlFor="text">Brand name :</label>
                                <select onChange={handleChange} required name="brandName" defaultValue={"DEFAULT"} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' >
                                    <option hidden value="DEFAULT">Select Brand Name</option>
                                    {brandName.map((item, index) => (

                                        <option key={index} value={item.brand_name}>{item.brand_name}</option>
                                    ))}

                                </select>

                                <label htmlFor="text">Phone :</label>
                                <input required onChange={handleChange} value={storeData.phone} type="tel" name="phone" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Address :</label>
                                <textarea onChange={handleChange} cols={30} rows={3} required type="text" value={storeData.brandAddress} name="brandAddress" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">City :</label>
                                <input onChange={handleChange} required type="text" name="brandCity" value={storeData.brandCity} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Zip Code :</label>
                                <input onChange={handleChange} required type="tel" name="zip" value={storeData.zip} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Country :</label>
                                <input onChange={handleChange} required type="text" name="brandCountry" value={storeData.brandCountry} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Location url :</label>
                                <input onChange={handleChange} required type="url" name="brandLocation" value={storeData.brandLocation} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <div className='col-span-3 w-full flex justify-center gap-4 mt-5 text-white font-semibold'>
                                    <button type="submit" className=' w-[340px] h-12 rounded-md bg-green-600 hover:bg-green-700'>Add Store</button>
                                    <button type="button" onClick={() => {
                                        setToggle(false)
                                        setStoreData({
                                            brandName: "",
                                            brandAddress: "",
                                            brandCity: "",
                                            zip: "",
                                            brandCountry: "",
                                            brandLocation: ""
                                        })
                                    }} className=' w-[340px] h-12 rounded-md bg-gray-200 hover:bg-gray-300 text-black border border-gray-500'>Cancel</button>
                                </div>

                            </div>

                        </form>
                    </section>
                }

            </div>
        </div>
    )
}
