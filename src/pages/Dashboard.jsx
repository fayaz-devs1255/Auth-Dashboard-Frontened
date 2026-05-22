/* eslint-disable react-hooks/exhaustive-deps */

import {useEffect} from 'react';
import { useSelector , useDispatch } from 'react-redux';
import axios from 'axios';
import {login} from '../store/userSlice'

const Dashboard = () => {
  const user = useSelector((state)=>state.user.user)
  const dispatch = useDispatch();
  useEffect(() => {

    const fetchProfile = async () => {

      try {

        // token localStorage se
        const token = localStorage.getItem("token");

        // backend request
        const response = await axios.get(
          "http://localhost:3000/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("Profile:", response.data);
        // redux update
        dispatch(login(response.data.user));
      } catch (error) {

        console.log(error.response?.data);
      }
    };
    fetchProfile();
  }, []);


  
  return (
    <div className=" min-h-screen flex items-center justify-center 
     bg-white overflow-hidden">
      <div className="relative z-10 text-center px-6">
        
     
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide
         text-blue-600 uppercase
         bg-blue-50 rounded-full">
          New v1.0 is live
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Welcome<br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-[#F97316]">
            {user?.name}
          </span>
        </h1>


        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
          Scale your ideas with the world's most intuitive dashboard. 
          Manage your users, track your growth, and build your future—all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-[#F97316] text-slate-700 px-8 py-4 rounded-lg  duration-300 shadow-md
          font-bold active:scale-95
          hover:cursor-pointer ">
            Get Started Free
          </button>
          
          <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold
           transition-all active:scale-95 hover:cursor-pointer"
           >
           Analytics
          </button>
        </div>


        <p className="mt-12 text-sm text-slate-400 font-medium">
          Trusted by over <span className="text-slate-600">500+</span> developers worldwide
        </p>
      </div>

    </div>
  )
}

export default Dashboard