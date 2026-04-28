import { useEffect, useState } from 'react'
import user_img from '../assets/images/user_img.png'
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { MdOutlineDashboard, MdOutlineBusiness, MdStoreMallDirectory, MdOutlineCategory } from "react-icons/md";
import { TbBrandDcos } from "react-icons/tb";
import { FaClipboardList } from "react-icons/fa";
import { BiMoneyWithdraw } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { RiLogoutBoxRFill } from "react-icons/ri";
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { SupabaseOffers } from '../supabase/supabaseOffer';
const Sidebar = () => {

    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [sideBar, setSideBar] = useState(false);
    const [cart, setCart] = useState("")
    const {user} = useAuth();

    useEffect(() => {
        idfetch()
      async function idfetch(){
        const{data,error} = await SupabaseOffers
        .from("user_table")
        .select()
        .eq("uid",user.id)
        .single()
        if(data){
            setId(data.id) // fetch id
        }
        else {
            console.log(error)
        }
      }
    }, [])
    

        const { signOut } = useAuth();
   





    var todayDate = new Date().toISOString().slice(0, 10);





    return (
        <div>
            <nav
                id="default-sidebar"
                className="sidebar-nav fixed hidden lg:block top-0 left-0 z-40 md:w-52 lg:w-60 h-screen"
                aria-label="Sidebar"
            >
                <div className="h-full px-3 py-4 overflow-y-auto bg-[#393646]">
                    <ul className="space-y-2 text-white">
                        {/*        Profile */}
                        <li>
                            <div className="user_profile grid grid-col-2 text-sm">
                                <img
                                    className="row-span-2 flex-shrink-0 w-10 h-10 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-[#F4EEE0] dark:group-hover:text-[#F4EEE0]"
                                    src={user_img}
                                    alt="user_img"
                                />
                                <p className="business_name col-start-2 col-end-7">{name}</p>
                                <p>
                                    <span className="acc-id">ID:100{id}</span>
                                </p>
                            </div>
                        </li>

                        <li>
                            <div className="d&t bg-white text-[#4C3CCE] text-center text-sm py-1 rounded-full mx-4">
                                <p>{todayDate}</p>
                            </div>
                        </li>

                        <li>
                            <NavLink
                                to="/dashboard"

                                className="flex items-center p-2 mt-6 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg hover:bg-[#4F4557] "
                            >
                                <MdOutlineDashboard className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="ml-3">Dashboard</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/products"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <FaClipboardList className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">
                                    Offers Entry
                                </span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/brands"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <TbBrandDcos className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Brand Entry</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/categories"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <MdOutlineCategory className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Categories</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/b2b"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <MdOutlineBusiness className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">B2B List</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/user"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <CgProfile className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">
                                    User List
                                </span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/"
                                onClick={signOut}
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <RiLogoutBoxRFill className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Logout</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </nav>









            {/* Responsive side bar */}

            <div className='text-xl fixed top-2.5 left-2 z-30 block lg:hidden' onClick={() => setSideBar(!sideBar)}>
                {
                    sideBar ? <AiOutlineClose className='text-white' /> : <GiHamburgerMenu />
                }
            </div>

            <nav
                id="default-sidebar"
                className={`sidebar-nav fixed block lg:hidden duration-500 top-0 ${sideBar ? "left-0" : "-left-[400px]"} z-10 w-60 h-screen shadow-[0_20px_0_0_rgba(0,1,1,0.65)]`}
                aria-label="Sidebar"
            >
                <div className="h-full px-5 pt-10 overflow-y-auto bg-[#39364]">
                    <ul className="space-y-2 text-white">
                        {/*        Profile */}
                        <li>
                            <div className="user_profile grid grid-col-2 text-sm">
                                <img
                                    className="row-span-2 flex-shrink-0 w-10 h-10 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-[#F4EEE0] dark:group-hover:text-[#F4EEE0]"
                                    src={user_img}
                                    alt="user_img"
                                />
                                <p className="business_name col-start-2 col-end-7">{name}</p>
                                <p>
                                    <span className="acc-id">ID:100{id}</span>
                                </p>
                            </div>
                        </li>

                        <li>
                            <div className="d&t bg-white text-[#4C3CCE] text-center text-sm py-1 rounded-full mx-4">
                                <p>{todayDate}</p>
                            </div>
                        </li>

                        <li>
                            <NavLink
                                to="/dashboard"

                                className="flex items-center p-2 mt-6 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg hover:bg-[#4F4557] "
                            >
                                <MdOutlineDashboard className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="ml-3">Dashboard</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/products"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <FaClipboardList className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">
                                    Products Entry
                                </span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/brands"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <TbBrandDcos className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Brand Entry</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/stores"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <MdStoreMallDirectory className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Store Entry</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/categories"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <MdOutlineCategory className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Categories</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/b2b"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <MdOutlineBusiness className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">B2B List</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/user"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <CgProfile className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">
                                    User List
                                </span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/"
                                className="flex items-center p-2 text-base font-normal text-gray-500 hover:text-[#F4EEE0] rounded-lg  hover:bg-[#4F4557] "
                            >
                                <RiLogoutBoxRFill className="flex-shrink-0 w-6 h-6 transition duration-75" />
                                <span className="flex-1 ml-3 whitespace-nowrap">Logout</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </nav>

        </div>
    )
}

export default Sidebar