import React,{useEffect,useState} from 'react'
import Sidebar from '../components/Sidebar'
import { SupabaseOffers } from '../supabase/supabaseOffer'
import { SupabaseBiz } from '../supabase/supabaseBiz'
import {SupabaseEmp} from '../supabase/supabase'

export const Dashboard = () => {
  
  const [producttotal,setproductTotal] = useState("")
  const [brandtotal,setBrandTotal] = useState("")
  const [storestotal,setStoreTotal] = useState("")
  const [categorytotal,setCategoryTotal] = useState("")
  const [userstotal,setUsersTotal] = useState("")
  const [usersavingstotal,setUserSavingTotal] = useState("")
  const [b2buserstotal,setB2BUsersTotal] = useState("")

  useEffect(() => {
    productfetch()
    brandfetch()
    storefetch()
    categoryfetch()
    usersavingfetch()
    userfetch()
    b2busersfetch()

  }, [])
  //----------------------------------------------producttotal-----------------------------------------------
  async function productfetch() {
    const {data,error} = await SupabaseOffers
    .from("offer_detail")
    .select()
    if(data){
      setproductTotal(data.length)
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------brandtotal-----------------------------------------------
  async function brandfetch() {
    const {data,error} = await SupabaseOffers
    .from("brand_profile")
    .select()
    if(data){
      setBrandTotal(data.length)
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------storetotal-----------------------------------------------
  async function storefetch() {
    const {data,error} = await SupabaseOffers
    .from("store_location")
    .select()
    if(data){
      setStoreTotal(data.length)
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------categorytotal-----------------------------------------------
  async function categoryfetch() {
    const {data,error} = await SupabaseOffers
    .from("product_cate")
    .select()
    if(data){
      setCategoryTotal(data.length)
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------usertotal-----------------------------------------------
  async function userfetch() {
    const {data,error} = await SupabaseEmp
    .from("emp")
    .select()
    if(data){
      setUsersTotal(data.length)
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------usersavingfetch--------------------------------------------
  async function usersavingfetch(){
    const{data,error} = await SupabaseEmp
    .from("emp_user_db")
    .select()
    if(data){
      //----------total user saving--------//
      let usersavings=0
      for(let i =0;i<data.length;i++){
        usersavings = usersavings + data[i].total_saving
        setUserSavingTotal(usersavings)//totalusersavings
      }  
    }
    else {
      console.log(error)
    }
  }
  //----------------------------------------------b2busertotal-----------------------------------------------
  async function b2busersfetch() {
    const {data,error} = await SupabaseBiz
    .from("biz_user_db")
    .select()
    if(data){
      setB2BUsersTotal(data.length)//b2b user total
    }
    else {
      console.log(error)
    }
  }
  
  return (
    <div className='ml-60 min-h-screen bg-gray-200'>
      <h1 className='h-20 px-8 py-8 flex items-center bg-white text-2xl font-semibold shadow-lg'>Dashboard</h1>
      
      <section className='px-12 py-8 grid grid-cols-2 gap-5 text-xl font-medium'> 

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>Total products</p>
          <p>{producttotal}</p>
        </div>

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>No of users</p>
          <p>{userstotal}</p>
        </div>

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>Total brands</p>
          <p>{brandtotal}</p>
        </div>

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>Total user savings</p>
          <p>{usersavingstotal}</p>
        </div>

        {/* <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>No of stores</p>
          <p>{storestotal}</p>
        </div> */}

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>Total B2B users</p>
          <p>{b2buserstotal}</p>
        </div>

        <div className='h-16 px-4 bg-white flex items-center justify-between rounded-md border-2 border-gray-300'>
          <p className='font-normal'>No of category</p>
          <p>{categorytotal}</p>
        </div>

      </section>
    </div>
  )
}
