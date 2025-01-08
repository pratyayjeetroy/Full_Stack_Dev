import React, { useState } from 'react'
import { useNavigate, useNavigation } from 'react-router-dom'

import logo from '../../images/header_logo.png'
import fb from '../../images/Facebook.png'
import insta from '../../images/Instagram.png'
import X from '../../images/Twitter.png'
import yt from '../../images/YouTube.png'

const Footer = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');

    const handleClearInput = (e) => {
        e.preventDefault();
        setEmail('');
        console.log('Subscription action:', email);
    };

    return (
        <div className='w-full h-fit bg-transparent'>
            {/* D E S K T O P */}
            <div className='min-h-[31vw] w-full px-[2vw] pt-[4vw] bg-cor flex flex-col justify-start items-center text-white'>
                <div className='bg-white text-cor flex flex-row justify-between rounded-[0.4vw] shadow-cs1 py-[2.35vw] px-[7vw] w-[57vw]'>
                    <div className='text-[1.35vw] font-medium flex justify-center items-center'>Subscribe Newsletters</div>
                    <form className='border border-cor rounded-[0.3vw] p-[0.5vw]' onSubmit={handleClearInput} action="">
                        <input 
                            className='ml-[1vw] h-[2.8vw] w-[13.5vw] text-[1vw] focus:outline-none text-black' 
                            type='email' 
                            placeholder='Enter your email'
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button className='bg-cor text-white h-[2.8vw] w-[10vw] rounded-[0.2vw]'>Subcribe Now</button>
                    </form>
                </div>
                <div className='flex flex-row justify-between items-center h-[2vw] w-[59vw] mt-[2.75vw]'>
                    <div className='flex flex-row justify-between items-center gap-[4vw] text-[0.95vw] font-semibold'>
                        <div className='cursor-pointer' onClick={() => {navigate('/gallery')}}>Home</div>
                        <div className='cursor-pointer' onClick={() => {navigate('/gallery')}}>About</div>
                        <div className='cursor-pointer' onClick={() => {navigate('/')}}>Social work</div>
                        <div className='cursor-pointer' onClick={() => {navigate('/gallery')}}>Gallery</div>
                        <div className='cursor-pointer' onClick={() => {navigate('/gallery')}}>Blog</div>
                    </div>
                    <div className='flex flex-row justify-between items-center gap-[0.5vw]'>
                        <a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/share/k7dRVumPPVobTUG7/"><img className='h-[1.85vw] bg-white rounded-full cursor-pointer hover:scale-[120%] transition duration-200' src={fb}/></a>
                        <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/meghnabordikar/profilecard/?igsh=MXJxYzJqZnZ4ZWVmOA=="><img className='h-[1.85vw] bg-white rounded-full cursor-pointer hover:scale-[120%] transition duration-200' src={insta}/></a>
                        <a target="_blank" rel="noopener noreferrer" href="https://youtube.com/@mlameghnabordikardidi?si=RPE6Veo_Jy4hi8t2"><img className='h-[1.85vw] bg-white rounded-full cursor-pointer hover:scale-[120%] transition duration-200' src={yt}/></a>
                        <a target="_blank" rel="noopener noreferrer" href="https://x.com/MeghnaBordikar?t=IaPNJd19XTgT4PBpPTxBiA&s=08"><img className='h-[1.85vw] bg-white rounded-full cursor-pointer hover:scale-[120%] transition duration-200' src={X}/></a>
                    </div>
                </div>
                <div className='h-[0.2vw] w-[59vw] mt-[1vw] bg-white bg-opacity-20'></div>
                <div className='flex flex-row justify-between items-center w-[59vw] mt-[2.5vw] text-[0.95vw]'>
                    <div className='w-[15vw] opacity-70 text-start'>© 2022 ABC. All rights reserved.</div>
                    <img src={logo} className='h-[4.25vw]'/>
                    <div className='flex flex-row justify-between w-[15vw]'>
                        <div>Terms of Service</div>
                        <div>Privacy Policy</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer