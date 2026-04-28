import React, { useEffect, useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';
import { P_List } from '../components/P_List';
import { SupabaseOffers } from '../supabase/supabaseOffer';
import uuid from 'react-uuid';
import { useAuth } from '../context/AuthProvider';
import Loading from '../components/Loading';

export const Product = () => {
    const [searchInput, setSearchInput] = useState("")                      //search input from user
    const [loading, setLoading] = useState(false)                              // used to control loading annimation 
    const [searchClose, setSearchClose] = useState(false)                   //clear search button
    const [brandName, setBrandName] = useState([])                          // brand name feetched from db
    const [cateName, setCateName] = useState([])                            //categpory name feetched from db
    const [subCate, setSubCate] = useState([])                              //sub category name feetchef from db
    const [selectedCateName, setSelectedCateName] = useState("")            //user selected category used to fetch sub category
    const [toggle, setToggle] = useState(false)                             // add product popup toogle
    const [mounted, setMounted] = useState(true)                            //used to prevent useEffect to run during initial render
    const [productData, setProductData] = useState([])                      //product data fetched from db to display it on product page 
    const [render, setRender] = useState(true)                              //user to run useEffect when specific event is triggerred
    const [searchedData, setSearchedData] = useState([])                    //searched data from user
    const { user } = useAuth()                                              //taking user details from loged in session
    const [file, setFile] = useState(null)                                  //change the name of image
    const uniqueName = user.id + "/" + uuid()
    const [NoDataFound, setNoDataFound] = useState(true)
    const [productDetails, setProductDetails] = useState({                  //taking product details from user
        brandName: "",
        categoryName: "",
        subCateName: "",
        productName: "",
        offerDetail: "",
        validity: "",
        redeemLink: "",
        locationLink: "",
        couponCode: "",
        terms: "",
        discounts: "",
        availableLocation: "",
        videoUrl: "",

    })

    //taking search input from user

    function handleSearchState(e) {
        setSearchInput(e.target.value)
        setSearchClose(true)
        setSearchedData("")
        setNoDataFound(true)
    }

    //feetching searhed data from db acccording to user input

    async function search(e) {


        if (e.key === "Enter") {
            setLoading(true)
            const { data, error } = await SupabaseOffers
                .from('offer_detail')
                .select()
                .textSearch("fts", searchInput)

            if (data.length == 0) {
                setTimeout(() => {

                    setLoading(false)
                    setNoDataFound(false)
                }, 700)
                // console.log("no data found")
            }
            else if (data) {
                setTimeout(() => {
                    setLoading(false)
                    setSearchedData(data)
                }, 700)

                // console.log(data)
            }
            else if (error) {
                console.log(error)
            }
        }

    }

    //feetching offer list from db when page loads

    useEffect(() => {
        setLoading(true)
        fetchOffers();
        async function fetchOffers() {


            const { data, error } = await SupabaseOffers
                .from('offer_detail')
                .select()
                .order("id", { ascending: true })
            if (data) {
                setTimeout(() => {
                    setProductData(data)
                    setLoading(false)

                }, 700)
                //console.log(data);

            } else {
                console.log(error);
            }


        }
    }, [render])

    // feetching brand and category name when page loads

    useEffect(() => {
        fetchBrandName();
        fetchProductCategoryName();


        async function fetchProductCategoryName() {


            const { data, error } = await SupabaseOffers
                .from('product_cate')
                .select()


            if (data) {
                setCateName(data)
                // console.log(data);

            } else {
                console.log(error);
            }


        }

        async function fetchBrandName() {


            const { data, error } = await SupabaseOffers
                .from('brand_profile')
                .select("brand_name")


            if (data) {
                setBrandName(data)
                //  console.log(data);

            } else {
                console.log(error);
            }

        }


    }, [])

    //taking input of selected category from user
    function handleCateChange(event) {
        setSelectedCateName(event.target.value);
    }

    //taking product details from user and saving them in a state
    function handleChange(e) {
        const { name, value } = e.target;
        setProductDetails((prev) => {
            return { ...prev, [name]: value }
        })

    }

    //saving image file in a state

    function handleFileChange(e) {
        setFile(e.target.files[0]);
    }









    /*------------------------------------- Image Insertion Below -------------------------------------   */

    async function handleImgSubmit(e) {
        e.preventDefault();
        setLoading(true)

        const { data: fileData, error: fileError } = await SupabaseOffers.storage
            .from('products')
            .upload(uniqueName, file)

        if (fileData) {
            const link = `${import.meta.env.VITE_SUPABASE_PROJECT_URL_OFFERS}/storage/v1/object/public/products/${uniqueName}`

            const { error } = await SupabaseOffers
                .from('offer_detail')
                .insert({
                    product_name: productDetails.brandName,
                    offer_detail: productDetails.offerDetail,
                    validity: productDetails.validity,
                    redeem_link: productDetails.redeemLink,
                    video_link: productDetails.videoUrl,
                    location_link: productDetails.locationLink,
                    coupon_code: productDetails.couponCode,
                    term_cond: productDetails.terms,
                    discount: productDetails.discounts,
                    cate_name: productDetails.categoryName,
                    sub_cate_name: productDetails.subCateName,
                    brand_name: productDetails.brandName,
                    location_list: productDetails.availableLocation,
                    offer_img: link,

                })
            if (!error) {
                // console.log("success");
                setTimeout(() => {
                    setRender(!render)
                    setToggle(false)
                    setLoading(false)

                    setProductDetails({
                        brandName: "",
                        categoryName: "",
                        subCateName: "",
                        productName: "",
                        offerDetail: "",
                        validity: "",
                        redeemLink: "",
                        locationLink: "",
                        couponCode: "",
                        terms: "",
                        discounts: "",
                        availableLocation: "",
                        videoUrl: "",
                    })


                }, 700)
            } else {
                console.log(error);

            }


        }

        else {
            console.log(fileError);
        }

    }

    /*------------------------------------- Image Insertion Above -------------------------------------   */


    async function deleteOffer(id) {

        const { error } = await SupabaseOffers
            .from('offer_detail')
            .delete()
            .eq('id', id)
        if (!error) {
            setRender(!render)
        }

    }


    return (
        <div className='lg:ml-60 min-h-screen bg-gray-200'>
            {loading && <Loading />}
            <div className='h-20 px-8 flex items-center bg-white text-2xl text-center lg:text-left font-semibold shadow-lg'>
                <h1 className='mx-auto lg:mx-0'>Offer List</h1>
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
                            onChange={handleSearchState}
                            name="search"
                            id="search"

                        />
                        {
                            searchInput && <button onClick={() => {
                                setSearchInput("")
                                setSearchedData("")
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
                        <button type='button' onClick={() => setToggle(true)} className='h-12 w-40 flex justify-center rounded-md items-center text-white font-semibold bg-green-600 hover:bg-green-700'>Add New Offer </button>
                    </div>
                </section>

                <section className='overflow-auto rounded-b-lg border-2 border-gray-300 bg-white text-sm text-center'>
                    <div className='min-w-full'>
                        <div className='w-[800px] md:w-full grid grid-cols-5 place-items-center bg-gray-100 text-gray-400 font-medium'>
                            <p className='w-36 p-4 whitespace-nowrap'>Date</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Offer Name</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Discount</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Category</p>
                            <p className='w-36 p-4 whitespace-nowrap'>Status</p>
                        </div>
                        {!searchedData.length ? <div>

                            {productData.map((item, index) => (
                                <div key={index}>
                                    <P_List
                                        data={item}
                                        deleteOffer={deleteOffer}
                                    />
                                </div>
                            ))}
                        </div> : <div>

                            {searchedData.map((item, index) => (
                                <div key={index}>
                                    <P_List
                                        data={item}
                                        deleteOffer={deleteOffer}
                                    />
                                </div>
                            ))}
                        </div>}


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
                        <form onSubmit={handleImgSubmit} className={`w-5/6 bg-white border-t-2 border-gray-300 rounded-xl drop-shadow-lg grid grid-cols-2 place-content-start place-items-start text-left duration-500 backdrop-filter ${toggle ? "h-fit" : "h-0"}`}>
                            <div className='grid grid-cols-5 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-5 mb-8'>Offer Details</h1>

                                <label htmlFor="text" className='col-span-2'>Brand name :</label>
                                <select required onChange={handleChange} name="brandName" defaultValue={"DEFAULT"} className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md'>
                                    <option value="DEFAULT" hidden>Select brand name</option>
                                    {brandName.map((item, index) => (
                                        <option key={index} value={item.brandName}>{item.brand_name}</option>))}

                                </select>

                                <label htmlFor="text" className='col-span-2'>Category :</label>
                                <select onChange={(e) => {
                                    handleCateChange(e);
                                    handleChange(e);


                                }} required name="categoryName" defaultValue={"DEFAULT"} className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md'>
                                    <option value="DEFAULT" hidden>Select Category</option>
                                    {cateName.map((item, index) => (
                                        <option value={item.cate_name} key={index}  >{item.cate_name}</option>))}

                                </select>


                                <label htmlFor="text" className='col-span-2'>Offer name :</label>
                                <input required onChange={handleChange} value={productDetails.productName} type="text" name="productName" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>Offer detail :</label>
                                <input required type="text" onChange={handleChange} value={productDetails.offerDetail} name="offerDetail" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>validity :</label>
                                <input required type="text" onChange={handleChange} value={productDetails.validity} name="validity" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>Redeem link :</label>
                                <input required type="url" onChange={handleChange} value={productDetails.redeemLink} name="redeemLink" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>location link :</label>
                                <input required type="url" onChange={handleChange} value={productDetails.locationLink} name="locationLink" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>coupon code :</label>
                                <input required type="text" onChange={handleChange} value={productDetails.couponCode} name="couponCode" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />


                                <label htmlFor="text" className='col-span-2'>Discount :</label>
                                <input required type="text" onChange={handleChange} value={productDetails.discounts} name="discounts" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>Available location :</label>
                                <input required type="text" onChange={handleChange} value={productDetails.availableLocation} name="availableLocation" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>Terms & Condition :</label>
                                <textarea required type="text" onChange={handleChange} value={productDetails.terms} name="terms" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                            </div>

                            <div className='grid grid-cols-5 w-full px-20 py-14 gap-3 items-center place-content-center place-items-start'>
                                <h1 className='text-lg font-medium col-span-5 mb-8'>Image & Video</h1>

                                <label htmlFor="text" className='col-span-2'>Offer Image :</label>
                                <input required onChange={handleFileChange} type="file" name="offerImg" accept="image/*" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <label htmlFor="text" className='col-span-2'>How to Video :</label>
                                <input required onChange={handleChange} value={productDetails.videoUrl} type="url" name="videoUrl" className='col-span-3 w-full border-[1.5px] border-gray-300 p-[6px] rounded-md' />

                                <div className='col-span-3 w-full flex justify-end gap-4 mt-5 text-white font-semibold'>
                                    <button type="submit" className=' w-[340px] h-12 rounded-md bg-green-600 hover:bg-green-700'>Add Offer</button>
                                    <button type="button" onClick={() => {
                                        setToggle(false);
                                        setProductDetails({
                                            brandName: "",
                                            categoryName: "",
                                            subCateName: "",
                                            productName: "",
                                            offerDetail: "",
                                            validity: "",
                                            redeemLink: "",
                                            locationLink: "",
                                            couponCode: "",
                                            terms: "",
                                            discounts: "",
                                            availableLocation: "",
                                            offerImg: "",
                                            videoUrl: "",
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
