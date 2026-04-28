import React, { useEffect, useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { Cat_item } from '../components/Cat_item';
import { func } from 'prop-types';
import { SupabaseOffers } from '../supabase/supabaseOffer';
import { useAuth } from '../context/AuthProvider';
import uuid from 'react-uuid';
import Loading from '../components/Loading';

export const Category = () => {
    const [searchInput, setSearchInput] = useState("");
    const [searchClose, setSearchClose] = useState(false)
    const [loading, setLoading] = useState(false)
    const [toggle, setToggle] = useState(false)
    const [cat, setCat] = useState()
    const [file, setFile] = useState(null);
    const [path, setPath] = useState("")
    const [imglink, setImgLink] = useState("")
    const { user } = useAuth();
    const fname = user.id + "/" + uuid() //change the name of image
    const [error, setError] = useState("")
    const [categoryData, setCategoryData] = useState([])
    const [render, setRender] = useState(true)
    const [searchedCategory, setSearchedCategory] = useState([])
    const [NoDataFound,setNoDataFound]=useState(true)

    function handleSearch(e) {
        setSearchInput(e.target.value)
        setSearchClose(true)
        setSearchedCategory("")
        setNoDataFound(true)
    }

    async function search(e) {

        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseOffers
                .from('product_cate')
                .select()
                .textSearch("fts", searchInput)

            if (data.length == 0) {
                setTimeout(()=>{
                    setLoading(false)
                    setNoDataFound(false)

                },700)
                // console.log("no data found")
            }
            else if (data) {

                setTimeout(()=>{
                    setSearchedCategory(data)
                    setLoading(false)

                },700)

                //console.log(data)
            }
            else if (error) {
                console.log(error)
            }
        }

    }


    /*------------------------------------   Do Not Toch Below Code ------------------------------------------- */

    function handleChange(e) {
        setCat(e.target.value)
        setError("")
    }

    function handleFileChange(e) {
        setFile(e.target.files[0]);
    }


    /*-------------------------------  Renaming Uploaded Images and setting up in Bucket ------------------------------- */

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)


        const { data: fileData, error: fileError } = await SupabaseOffers.storage
            .from('image')
            .upload(fname, file,)


        if (fileData) {

            /*------------------------- Inserting Public Url -------------------------------------------------  */

            const link = `${import.meta.env.VITE_SUPABASE_PROJECT_URL_OFFERS}/storage/v1/object/public/image/${fname}`

            /*--------------------------------- Inserting Category name and image in Supabase -----------------------------------------  */


            // if (imagedata) {
            const { data, error } = await SupabaseOffers
                .from('product_cate')
                .insert({
                    cate_name: cat,
                    cate_img: link,
                })
                .select()

            if (data) {
                setTimeout(() => {
                    setLoading(false)

                    setToggle(false)
                    // console.log(data)
                    setRender(!render)
                }, 700)
            }
            else {
                // console.log(error);
                setTimeout(() => {
                    setLoading(false)
                    setError("Category already exists")
                    setToggle(true)

                }, 700)

            }


        } else {
            console.log(fileError);

        }
    }


    /* ---------------------------------------------- Accessible code below ---------------------------------------    */


    //feetching category data
    useEffect(() => {
        cateData();
        setLoading(true)

        async function cateData() {
            const { data, error } = await SupabaseOffers
                .from('product_cate')
                .select()
                .order("id", { ascending: false })

            if (data) {
                //console.log(data);
                setTimeout(() => {
                    setCategoryData(data)
                    setLoading(false)
                }, 700)

            } else {
                console.log(error);

            }

        }
    }, [render])


    async function deleteData(id){
        const { error } = await SupabaseOffers
                .from('product_cate')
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
                <h1 className='mx-auto lg:mx-0'>Category</h1>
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
                                setSearchedCategory("")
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
                        <button type='button' onClick={() => setToggle(true)} className='h-12 w-40 flex justify-center rounded-md items-center text-white font-semibold bg-green-600 hover:bg-green-700'>Add Category </button>
                    </div>
                </section>

                <section className='grid grid-cols-2 gap-6 place-content-center place-items-center md:grid-cols-3 lg:grid-cols-5'>
                    {searchedCategory.length ?
                        <>

                            {searchedCategory.map((item, key) => (

                                <Cat_item
                                    key={key}
                                    data={item}
                                    deleteData={deleteData}
                                />
                            ))}
                        </> : <>
                            {categoryData.map((item, key) => (

                                <Cat_item
                                    key={key}
                                    data={item}
                                    deleteData={deleteData}
                                />


                            ))}
                        </>
                    }


                </section>


                {/* popup */}
                {
                    toggle &&
                    <section className='absolute flex justify-center items-center z-50 ml-60 w-[calc((100%-15rem))] min-h-screen py-10 -top-8 left-0 bg-gray-400/80'>
                        {loading && <Loading />}
                        <form onSubmit={handleSubmit} className={`w-[700px] bg-white border-t-2 border-gray-300 rounded-xl drop-shadow-lg flex justify-center items-center text-left duration-500 backdrop-filter ${toggle ? "h-fit" : "h-0"}`}>
                            <div className='grid grid-cols-3 w-full px-20 py-14 gap-3 items-center place-content-center'>
                                <h1 className='text-lg font-medium col-span-3 mb-8'>Category Entry</h1>

                                <label htmlFor="text">Category Name :</label>
                                <input required type="text" onChange={handleChange} name="cat" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text">Image :</label>
                                <input required type="file" accept="image/png, image/jpg, image/jpeg" onChange={handleFileChange} name="file" className='col-span-2 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                {error && <p className='col-span-3 text-center text-red-500 mx-auto w-full'> {error} </p>}

                                <div className='col-span-3 w-full flex justify-center gap-4 mt-5 text-white font-semibold'>
                                    <button className=' w-[340px] h-12 rounded-md bg-green-600 hover:bg-green-700'>Add Category</button>
                                    <button type="button" onClick={() => { setToggle(false); setError("") }} className=' w-[340px] h-12 rounded-md bg-gray-200 hover:bg-gray-300 text-black border border-gray-500'>Cancel</button>
                                </div>

                            </div>

                        </form>
                    </section>
                }

            </div>
        </div>
    )
}

