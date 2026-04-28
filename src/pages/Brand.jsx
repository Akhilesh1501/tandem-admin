import React, { useEffect, useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { B_List } from '../components/B_List';
import { useAuth } from '../context/AuthProvider';
import uuid from 'react-uuid';
import { SupabaseOffers } from '../supabase/supabaseOffer';
import Loading from '../components/Loading';

export const Brand = () => {
    const [searchInput, setSearchInput] = useState("");
    const [searchClose, setSearchClose] = useState(false)
    const [loading, setLoading] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [brandprofile, setBrandProfile] = useState([])
    const { user } = useAuth()
    const [render, setRender] = useState(true)
    const [file, setFile] = useState(null)                                    //change the name of image
    const uniqueName = user.id + "/" + uuid()
    const [NoDataFound, setNoDataFound] = useState(true)
    const [brandDetail, setBrandDetail] = useState({
        brandname: "",
        address: "",
        bEmail: "",
        Bphone: "",
        url: "",
        brandtype: "",
        storeno: "",
        name: "",
        phone: "",
        pemail: "",

    })
    const [searchedBrand, setSearchedBrand] = useState([])

    function handleSearch(e) {
        setSearchInput(e.target.value)
        setSearchClose(true)
        setSearchedBrand("")
        setNoDataFound(true)
    }

    async function search(e) {

        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseOffers
                .from('brand_profile')
                .select()
                .textSearch("fts", searchInput)

            if (data.length == 0) {
                // console.log("no data found")
                setTimeout(() => {
                    setNoDataFound(false)
                    setLoading(false)
                }, 700)
            }
            else if (data) {
                setTimeout(() => {
                    setSearchedBrand(data)

                    setLoading(false)
                }, 700)

                // console.log(data)
            }
            else if (error) {
                console.log(error)
            }
        }

    }





    useEffect(() => {
        fetchBrandDetail();
        setLoading(true)

        async function fetchBrandDetail() {
            const { data, error } = await SupabaseOffers
                .from('brand_profile')
                .select()
                .order("id", { ascending: false })

            if (data) {
                // console.log(data);
                setTimeout(() => {

                    setBrandProfile(data)
                    setLoading(false)
                }, 700)
            }

            else {
                console.log(error);
            }

        }

    }, [render])





    function handleChange(e) {
        const { name, value } = e.target;
        setBrandDetail((prev) => {
            return { ...prev, [name]: value }
        })

    }

    function handleFileChange(e) {
        setFile(e.target.files[0]);
    }







    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)

        const { data: fileData, error: fileError } = await SupabaseOffers.storage
            .from('brands')
            .upload(uniqueName, file)


        if (fileData) {
            const link = `${import.meta.env.VITE_SUPABASE_PROJECT_URL_OFFERS}/storage/v1/object/public/brands/${uniqueName}`

            const { data, error } = await SupabaseOffers
                .from('brand_profile')
                .insert({
                    brand_name: brandDetail.brandname,
                    address: brandDetail.address,
                    brand_email: brandDetail.bEmail,
                    brand_phone: brandDetail.Bphone,
                    brand_url: brandDetail.url,
                    brand_type: brandDetail.brandtype,
                    no_of_stores: brandDetail.storeno,
                    brand_img: link,
                    user_name: brandDetail.name,
                    user_email: brandDetail.pemail,
                    user_phone: brandDetail.phone,
                })

            if (!error) {

                setTimeout(() => {

                    setRender(!render)
                    // console.log("Sucess");
                    setBrandDetail({
                        brandname: "",
                        address: "",
                        bEmail: "",
                        Bphone: "",
                        url: "",
                        brandtype: "",
                        storeno: "",
                        name: "",
                        phone: "",
                        pemail: "",

                    })
                    setLoading(false)
                }, 700)
            }
            else {
                console.log(error);
            }
            setToggle(false)
        }
        else {
            console.log(fileError);
        }
    }

   async function deleteData(id){
    const { error } = await SupabaseOffers
            .from('brand_profile')
            .delete()
            .eq('id', id)
            if (error) {
                console.log(error);
                
            }else{
                setRender(!render)
            }

   }









    return (
        <div className='lg:ml-60 min-h-screen bg-gray-200'>
            {loading && <Loading />}
            <div className='h-20 px-8 flex items-center bg-white text-2xl text-center lg:text-left font-semibold shadow-lg'>
                <h1 className='mx-auto lg:mx-0'>Brand List</h1>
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
                                setSearchedBrand("")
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

                    <div>
                        <button type='button' onClick={() => setToggle(true)} className='h-12 w-40 flex justify-center rounded-md items-center text-white font-semibold bg-green-600 hover:bg-green-700'>Add Brand </button>
                    </div>
                </section>

                <section className='overflow-auto rounded-b-lg border-2 border-gray-300 bg-white text-sm text-center'>
                    <div className='min-w-full'>
                        <div className='w-[800px] md:w-full grid grid-cols-5 place-items-center bg-gray-100 text-gray-400 font-medium'>
                            <p className='w-36 p-4 whitespace-nowrap'>Brand Name</p>
                            <p className='w-36 p-4 whitespace-nowrap'>No Of Stores</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Store Type</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Adress</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Email</p>
                        </div>
                        {searchedBrand.length ? <>
                            {searchedBrand.map((item) => (
                                <div key={item.id}>

                                    <B_List bdata={item} deleteData={deleteData} />
                                </div>
                            ))}

                        </> : <>
                            {brandprofile.map((item) => (
                                <div key={item.id}>

                                    <B_List bdata={item} deleteData={deleteData} />
                                </div>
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
                        {loading && <Loading />}
                        <form onSubmit={handleSubmit} className={`w-5/6 bg-white border-t-2 border-gray-300 rounded-xl drop-shadow-lg grid grid-cols-2 place-content-start place-items-start text-left duration-500 backdrop-filter ${toggle ? "h-fit" : "h-0"}`}>
                            <div className='grid grid-cols-3 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-3 mb-8'>Brand Entry</h1>

                                <label htmlFor="text">Brand name :</label>
                                <input required onChange={handleChange} type="text" name="brandname" value={brandDetail.brandname} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Address :</label>
                                <textarea cols={30} rows={3} required type="text" onChange={handleChange} value={brandDetail.address} name="address" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Brand email :</label>
                                <input required onChange={handleChange} type="email" name="bEmail" value={brandDetail.bEmail} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Brand phone :</label>
                                <input required onChange={handleChange} type="tel" maxLength={10} name="Bphone" value={brandDetail.Bphone} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Brand url :</label>
                                <input required onChange={handleChange} type="url" name="url" value={brandDetail.url} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Brand type :</label>
                                <select required onChange={handleChange} value={brandDetail.brandtype} name="brandtype" defaultValue={"DEFAULT"} className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md'>
                                    <option value="DEFAULT" className='text-gray-400' hidden>Select Brand Type</option>
                                    <option value="Online">Online</option>
                                    <option value="Offline">Offline</option>
                                </select>

                                <label htmlFor="text">No of stores :</label>
                                <input required onChange={handleChange} value={brandDetail.storeno} type="number" name="storeno" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Brand logo :</label>
                                <input required onChange={handleFileChange} type="file" accept='image/*' className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                            </div>

                            <div className='grid grid-cols-3 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-3 mb-8'>Contact Information:</h1>

                                <label htmlFor="text">Name :</label>
                                <input required onChange={handleChange} value={brandDetail.name} type="text" name="name" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Phone number :</label>
                                <input required onChange={handleChange} value={brandDetail.phone} type="tel" name="phone" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Email :</label>
                                <input required onChange={handleChange} value={brandDetail.pemail} type="email" name="pemail" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <div className='col-span-3 w-full flex justify-end gap-4 mt-5 text-white font-semibold'>
                                    <button type="submit" className=' w-[340px] h-12 rounded-md bg-green-600 hover:bg-green-700'>Add Brand</button>
                                    <button type="button" onClick={() => {
                                        setToggle(false);
                                        setBrandDetail({
                                            brandname: "",
                                            address: "",
                                            bEmail: "",
                                            Bphone: "",
                                            url: "",
                                            brandtype: "",
                                            storeno: "",
                                            name: "",
                                            phone: "",
                                            pemail: "",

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
