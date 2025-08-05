import React from 'react'
import logo from '../assets/logo.png'
import rocket from '../assets/rocket.png'
import people from '../assets/people.png'
import learning from '../assets/learning.png'
import jobs from '../assets/jobs.png'
import game from '../assets/game.png'
import getapps from '../assets/getapp.png'







function Header() {
  return (
    <div className='flex p-2 justify-around ml-5 mr-5 md:ml-0 md:mr-0 flex-wrap order-3 '>
        <div className='flex mt-3 -ml-8 flex-wrap order-0 md:order-0'>
            <div className='text-[#0A66C2] text-2xl   font-bold hidden md:block'>Linked</div>
            
            <div className='h-[25.5px] w-[25.5px] mt-1 ml-1'>
                <img src={logo} alt="" />

            </div>
        </div>
        <div className='flex gap-7 flex-wrap order-1 md:ml-40'>
            <div className='mt-3'>
                <div className='w-[19.02px] h-[19.3px] ml-8'>
                    <img src={rocket} alt="" />
                </div>
                
                <p className='text-sm text-gray-500'>Top Content</p>
            </div>

            <div className='mt-1'>
        
                    <img src={people} className='w-[49.02px] h-[28.3px]' alt="" />

                
                <p className='text-sm text-gray-500'>People</p>
            </div>
            <div className='mt-3'>
                <div className='w-[19.02px] h-[19.3px] ml-5'>
                    <img src={learning} alt="" />
                </div>
                
                <p className='text-sm text-gray-500'>Learning</p>
            </div>
            <div className='mt-3'>
                <div className='w-[19.02px] h-[19.3px] ml-1'>
                    <img src={jobs} alt="" />
                </div>
                
                <p className='text-sm text-gray-500'>Jobs</p>
            </div>
            <div className='mt-3'>
                <div className='w-[19.02px] h-[19.3px] ml-3 '>
                    <img src={game} alt="" />
                </div>
                
                <p className='text-sm text-gray-500'>Games</p>

            </div>
            <div className='border-l border-r border-gray-300 pl-4 pr-4 mt-2 '>
                <div className='w-[19.02px] h-[19.3px] ml-7'>
                    <img src={getapps} alt="" />
                </div>
                
                <p className='text-sm text-gray-500 mt-1'>Get the app</p>

            </div>
            </div>
            <div className='relative flex gap-5 md:flex-wrap md:order-1 md:-ml-40 flex-wrap order-0'>
            <div className=' text-gray-700 font-semibold mt-3.5'>
                Join Now
            </div>
            <div className='text-blue-800 border rounded-full font-semibold w-25 flex justify-center items-center'>
                Sign in
            </div>
        </div>

    </div>
  )
}

export default Header
