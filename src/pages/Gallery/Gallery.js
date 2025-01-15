import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header.js';
import Footer from '../../components/Footer/Footer.js';
import classes from '../Social/Social.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
      window.scrollTo(0, 0);
      // console.log(images)
  }, []);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("http://localhost:5050/api/images");
        const data = await response.json();
        if (response.ok) {
          // console.log(data)
          setImages(data.images);
        } else {
          console.error("Failed to fetch images:", data.error);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };

    fetchImages();
  }, []);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    document.getElementById(newFilter).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const filteredImages = filter === 'all'
    ? images
    : filter === 'Timeline'
    ? [...images].sort((a, b) => new Date(b.date) - new Date(a.date))
    : filter === 'date'
    ? images.filter(image => image.date === selectedDate)
    : images.filter(image => image.categories.includes(filter));

  const buttonClasses = (buttonFilter) => {
    const baseClasses = 'w-fit px-[1vw] py-[0.2vw] text-[0.95vw] font-poppinsMedium flex flex-row justify-start items-center flex-shrink-0 rounded-full border-2 border-cor transition-all duration-200 ease-in-out hover:bg-cor hover:text-white cursor-pointer';
    const activeClasses = filter === buttonFilter ? 'bg-cor text-white' : 'text-cor bg-white';
    return `${baseClasses} ${activeClasses}`;
  };

  const buttonClassesMob = (buttonFilter) => {
    const baseClasses = 'min-w-fit px-[3.5vw] py-[1vw] text-[2.75vw] font-poppinsMedium box-border flex flex-row justify-start items-center flex-shrink-0 rounded-full border-2 border-cor transition-all duration-200 ease-in-out hover:bg-cor hover:text-white';
    const activeClasses = filter === buttonFilter ? 'bg-cor text-white' : 'text-cor bg-white';
    return `${baseClasses} ${activeClasses}`;
  };

  return (
    <div>
      <Header />
      {/* D E S K T O P */}
      <div className='h-fit pt-[5vw] pb-[6.5vw] font-poppins flex xxs:hidden tabPt:flex flex-col justify-start items-center'>
        <div className='bg-cbg2 pb-[2.5vw]'>
          <div className='pt-[4vw] px-[3vw] font-poppinsSemiBold text-[1.2vw] text-start'>
            A glimpse into the impactful journey of Meghna Bordikar—her initiatives, community interactions, and milestones. Use the filters below to explore moments that resonate with progress and purpose.
          </div>
          {/* Filter Buttons */}
          <div className='hidden h-fit w-full mt-[2.5vw] px-[3vw]'>
            <div className='h-fit w-full flex flex-row justify-start gap-[2vw]'>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>Content type</button>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>State</button>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>Select Date</button>
            </div>
          </div>
          <div className='h-fit w-full mt-[2vw] px-[3vw]'>
            <div className='w-full mb-[1vw] border-b-2 border-[#D0CCCB]'></div>
            <div className='h-fit w-full flex flex-row justify-start gap-[2vw]'>
              <button className={buttonClasses('all')} onClick={() => handleFilterChange('all')}>All</button>
              <div className={`${buttonClasses('date')} group`}>
                Selec Date:
                <input
                  className={`${buttonClasses('date')} border-none group-hover:bg-cor group-hover:text-white pr-0 pl-[0.5vw] focus:outline-none ring-0`}
                  type="date"
                  value={selectedDate}
                  onChange={(e) => { handleFilterChange('date'); setSelectedDate(e.target.value); }}
                />
              </div>
              <button className={buttonClasses('Timeline')} onClick={() => handleFilterChange('Timeline')}>Timeline</button>
              <button className={buttonClasses('sw')} onClick={() => handleFilterChange('sw')}>Social Welfare</button>
              <button className={buttonClasses('ed')} onClick={() => handleFilterChange('ed')}>Education</button>
              <button className={buttonClasses('rd')} onClick={() => handleFilterChange('rd')}>Rural Development</button>
              <button className={buttonClasses('yd')} onClick={() => handleFilterChange('yd')}>Youth Development</button>
              <button className={buttonClasses('we')} onClick={() => handleFilterChange('we')}>Women Empowerment</button>
            </div>
          </div>
        </div>

        {/* Display Images */}
        <div className='h-fit w-full mt-[2.5vw] px-[3vw] min-h-[20vw]'>
          <div className='grid grid-cols-3 gap-[2vw]'>
            {filteredImages.map(image => (
              <img
                key={image.id}
                src={`http://localhost:5050${image.path}`}
                alt={image.date}
                className="h-[22vw] w-full rounded-none transition-transform duration-300 ease-in-out hover:scale-110"
              />            
            ))}
          </div>
        </div>
      </div>

      {/* M O B I L E */}
      <div className='h-fit min-h-[7git0vh] pt-[10vw] pb-[6.5vw] font-poppins flex tabPt:hidden flex-col justify-start items-center flex-grow'>
        <div className='bg-cbg2 pb-[2.5vw]'>
          <div className='pt-[7.5vw] px-[3vw] font-poppinsSemiBold text-[3vw] text-start leading-[7.5vw]'>
            A glimpse into the impactful journey of Meghna Bordikar—her initiatives, community interactions, and milestones. Use the filters below to explore moments that resonate with progress and purpose.
          </div>
          {/* Filter Buttons */}
          <div className='hidden h-fit w-full mt-[2.5vw] px-[3vw]'>
            <div className='h-fit w-full flex flex-row justify-start gap-[2vw]'>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>Content type</button>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>State</button>
              <button className='w-[9.75vw] px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start text-cor rounded-full border-2 border-cor'>Select Date</button>
            </div>
          </div>
          <div className='h-fit w-full mt-[2.5vw] px-[3vw]'>
            <div className='w-full mb-[1vw] border-b-2 border-[#D0CCCB]'></div>
            <div className={`h-fit w-[94vw] py-[2vw] flex flex-row justify-start gap-[2vw] overflow-x-auto scroll-smooth ${classes.noScroll}`}>
              <button id="all" className={buttonClassesMob('all')} onClick={() => handleFilterChange('all')}>All</button>
              <div id="date" className={`${buttonClassesMob('date')} group`}>
                Selec Date:
                <input
                  className={`${buttonClassesMob('date')} border-none group-hover:bg-cor group-hover:text-white pr-0 pl-[0.5vw] focus:outline-none ring-0`}
                  type="date"
                  value={selectedDate}
                  onChange={(e) => { handleFilterChange('date'); setSelectedDate(e.target.value); }}
                />
              </div>
              <button id="Timeline" className={buttonClassesMob('Timeline')} onClick={() => handleFilterChange('Timeline')}>Timeline</button>
              <button id="sw" className={buttonClassesMob('sw')} onClick={() => handleFilterChange('sw')}>Social Welfare</button>
              <button id="ed" className={buttonClassesMob('ed')} onClick={() => handleFilterChange('ed')}>Education</button>
              <button id="rd" className={buttonClassesMob('rd')} onClick={() => handleFilterChange('rd')}>Rural Development</button>
              <button id="yd" className={buttonClassesMob('yd')} onClick={() => handleFilterChange('yd')}>Youth Development</button>
              <button id="we" className={buttonClassesMob('we')} onClick={() => handleFilterChange('we')}>Women Empowerment</button>
            </div>
          </div>
        </div>

        {/* Display Images */}
        <div className='h-fit min-h-[35vh] w-full mt-[2.5vw] px-[3vw]'>
          <div className='grid grid-cols-2 gap-[2vw]'>
            {filteredImages.map(image => (
              <img
                src={`http://localhost:5050${image.path}`}
                alt={image.date}
                className="h-[30vw] w-full rounded-none transition-transform duration-300 ease-in-out hover:"
                onClick={() => setSelectedImage(`http://localhost:5050${image.path}`)}
              />            
            ))}

            {selectedImage && (
              <AnimatePresence>
                <div
                  className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50"
                  onClick={() => setSelectedImage(null)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 0 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 0 }}
                    transition={{
                      type: 'tween',
                      duration: 0.2,
                      ease: 'easeIn',
                    }}
                    className="relative"
                  >
                    <img
                      src={selectedImage}
                      alt="Selected"
                      className="max-h-[80vh] max-w-[90vw] rounded-md"
                      onClick={(e) => {e.stopPropagation()}}
                    />
                    <button
                      className="absolute top-[2vw] right-[2vw] text-black bg-white border-2 border-black h-[6vw] w-[6vw] text-[2vw] font-semibold flex justify-center items-center rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage(null);
                      }}
                    >
                      ✕
                    </button>
                  </motion.div>
                </div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;