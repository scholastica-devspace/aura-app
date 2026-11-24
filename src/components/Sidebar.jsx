import React, { useEffect, useState } from 'react'
import SidebarLink from '../components/SidebarLink'

import Image from '../components/Image'
import Icon from '../assets/icon-01.png'
import { IoHomeOutline } from "react-icons/io5";
import { AiOutlineMessage } from "react-icons/ai";
import { IoNotificationsOutline } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { TbLogout } from "react-icons/tb";
import { Link, useLocation } from 'react-router-dom';

import { IoMdCloudUpload } from "react-icons/io";
import { useSelector } from 'react-redux';
import { getAuth, signOut } from "firebase/auth";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { getDatabase, ref, onValue } from "firebase/database";



const Sidebar = () => {

  const db = getDatabase();
  const auth = getAuth();
  let navigate = useNavigate()
  const [allusers, setAllusers] = useState([])

  const location = useLocation()
  const active = location.pathname.split("/").pop()
  const data = useSelector(state => state.activeuser.value)

  const handleLogout = () => {
    signOut(auth).then(() => {
      toast.success("Logging Out")
      localStorage.removeItem("userinfo", "")

      setTimeout(() => {
        navigate("/login")

      }, 1000)


    }).catch((error) => {
      console.log(error.name)

    });

  }

  useEffect(() => {
    const usersRef = ref(db, 'users');
    onValue(usersRef, (snapshot) => {

      let arr = []
      snapshot.forEach(item => {

        if (data.uid == item.val().userid) {
          arr.push(item.val())

        }
      })
      setAllusers(arr)

    });

  }, [])

  return (

    <div className='w-full h-screen bg-heading rounded-r-3xl flex flex-col justify-around items-center'>
      {
        allusers.map(item => (

          <div className='relative w-30 h-30 bg-transparent group'>
            <Image className='rounded-full' src={Icon} />
            <div className='flex justify-center items-center absolute top-0 left-0 bg-transparent w-full h-full rounded-full group-hover:bg-white/30'><IoMdCloudUpload className='text-4xl text-transparent group-hover:text-heading' />
            </div>
            <h2 className='font-poppins font-semibold text-sm text-white text-center mt-4'>{item.name}</h2>
          </div>

        ))

      }

      <div className='flex flex-col items-center gap-y-5'>

        {/* after:inset-0 is a cleaner alternative to writing after:w-full after:h-full after:top-1/2 after:-translate-y-1/2 after:left-0. */}

        <SidebarLink active={active} name="home" to="/dashboard/home" icon={IoHomeOutline} />
        <SidebarLink active={active} name="message" to="/dashboard/message" icon={AiOutlineMessage} />
        <SidebarLink active={active} name="notification" to="/dashboard/notification" icon={IoNotificationsOutline} />
        <SidebarLink active={active} name="settings" to="/dashboard/settings" icon={IoSettingsOutline} />

      </div>

      <TbLogout onClick={handleLogout} className='text-6xl text-mute mt-30' />

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default Sidebar


