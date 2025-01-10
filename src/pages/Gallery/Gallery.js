import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header.js';
import Footer from '../../components/Footer/Footer.js';
import classes from '../Social/Social.module.css';
import { motion, AnimatePresence } from 'framer-motion';

// Import images
import ed1 from '../../images/galleryImages/ed1.png';
import ed2 from '../../images/galleryImages/ed2.png';
import ed3 from '../../images/galleryImages/ed3.png';
import rd1 from '../../images/galleryImages/rd1.png';
import rd2 from '../../images/galleryImages/rd2.png';
import rd3 from '../../images/galleryImages/rd3.png';
import rd4 from '../../images/galleryImages/rd4.png';
import rd5 from '../../images/galleryImages/rd5.png';
import rdsw1 from '../../images/galleryImages/rdsw1.png';
import rdsw2 from '../../images/galleryImages/rdsw2.png';
import rdsw3 from '../../images/galleryImages/rdsw3.png';
import rdsw4 from '../../images/galleryImages/rdsw4.png';
import sw1 from '../../images/galleryImages/sw1.png';
import sw2 from '../../images/galleryImages/sw2.png';
import sw3 from '../../images/galleryImages/sw3.png';
import sw4 from '../../images/galleryImages/sw4.png';
import sw5 from '../../images/galleryImages/sw5.png';
import we1 from '../../images/galleryImages/we1.png';
import we2 from '../../images/galleryImages/we2.png';
import we3 from '../../images/galleryImages/we3.png';
import we4 from '../../images/galleryImages/we4.png';
import we5 from '../../images/galleryImages/we5.png';
import wesw1 from '../../images/galleryImages/wesw1.png';
import ye1 from '../../images/galleryImages/ye1.png';
import ye2 from '../../images/galleryImages/ye2.png';

const Gallery = () => {
  const images = [
    { id: 1, src: ed1, categories: ['ed'], date: '2023-12-01' },
    { id: 2, src: ed2, categories: ['ed'], date: '2023-12-02' },
    { id: 3, src: ed3, categories: ['ed'], date: '2023-12-03' },
    { id: 4, src: rd1, categories: ['rd'], date: '2023-12-04' },
    { id: 5, src: rd2, categories: ['rd'], date: '2023-12-05' },
    { id: 6, src: rd3, categories: ['rd'], date: '2023-12-06' },
    { id: 7, src: rd4, categories: ['rd'], date: '2023-12-07' },
    { id: 8, src: rd5, categories: ['rd'], date: '2023-12-08' },
    { id: 9, src: rdsw1, categories: ['rd', 'sw'], date: '2023-12-09' },
    { id: 10, src: rdsw2, categories: ['rd', 'sw'], date: '2023-12-10' },
    { id: 11, src: rdsw3, categories: ['rd', 'sw'], date: '2023-12-11' },
    { id: 12, src: rdsw4, categories: ['rd', 'sw'], date: '2023-12-12' },
    { id: 13, src: sw1, categories: ['sw'], date: '2023-12-13' },
    { id: 14, src: sw2, categories: ['sw'], date: '2023-12-14' },
    { id: 15, src: sw3, categories: ['sw'], date: '2023-12-15' },
    { id: 16, src: sw4, categories: ['sw'], date: '2023-12-16' },
    { id: 17, src: sw5, categories: ['sw'], date: '2023-12-17' },
    { id: 18, src: we1, categories: ['we'], date: '2023-12-18' },
    { id: 19, src: we2, categories: ['we'], date: '2023-12-19' },
    { id: 20, src: we3, categories: ['we'], date: '2023-12-20' },
    { id: 21, src: we4, categories: ['we'], date: '2023-12-21' },
    { id: 22, src: we5, categories: ['we'], date: '2023-12-22' },
    { id: 23, src: wesw1, categories: ['we', 'sw'], date: '2023-12-23' },
    { id: 24, src: ye1, categories: ['yd'], date: '2023-12-24' },
    { id: 25, src: ye2, categories: ['yd'], date: '2023-12-25' }
  ];

  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
      window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    document.getElementById(newFilter).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const filteredImages = filter === 'all'
    ? images
    : filter === 'Timeline'
    ? [...images].sort((a, b) => new Date(b.date) - new Date(a.date))
    : images.filter(image => image.categories.includes(filter));

  const buttonClasses = (buttonFilter) => {
    const baseClasses = 'w-fit px-[1vw] py-[0.5vw] text-[0.8vw] font-poppinsMedium flex justify-start flex-shrink-0 rounded-full border-2 border-cor transition-all duration-200 ease-in-out hover:bg-cor hover:text-white';
    const activeClasses = filter === buttonFilter ? 'bg-cor text-white' : 'text-cor bg-white';
    return `${baseClasses} ${activeClasses}`;
  };

  const buttonClassesMob = (buttonFilter) => {
    const baseClasses = 'min-w-fit px-[3.5vw] py-[1vw] text-[2.75vw] font-poppinsMedium box-border flex justify-start flex-shrink-0 rounded-full border-2 border-cor transition-all duration-200 ease-in-out hover:bg-cor hover:text-white';
    const activeClasses = filter === buttonFilter ? 'bg-cor text-white' : 'text-cor bg-white';
    return `${baseClasses} ${activeClasses}`;
  };

  return (
    <div>
      <Header />
      {/* D E S K T O P */}
      <div className='h-fit pt-[5vw] pb-[6.5vw] font-poppins flex xxs:hidden tabPt:flex flex-col justify-start items-center'>
        <div className='bg-cbg2 pb-[2.5vw]'>
          <div className='pt-[4vw] px-[3vw] font-poppinsSemiBold text-[1.4vw] text-start'>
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
            <div className='h-fit w-full flex flex-row justify-start gap-[2vw]'>
              <button className={buttonClasses('all')} onClick={() => handleFilterChange('all')}>All</button>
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
        <div className='h-fit w-full mt-[2.5vw] px-[3vw]'>
          <div className='grid grid-cols-3 gap-[2vw]'>
            {filteredImages.map(image => (
              <img
                src={image.src}
                alt={image.categories.join(', ')}
                className="h-[22vw] w-full rounded-none transition-transform duration-300 ease-in-out hover:scale-110"
              />            
            ))}
          </div>
        </div>
      </div>

      {/* M O B I L E */}
      <div className='h-fit min-h-[70vh] pt-[10vw] pb-[6.5vw] font-poppins flex tabPt:hidden flex-col justify-start items-center flex-grow'>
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
        <div className='h-fit w-full mt-[2.5vw] px-[3vw]'>
          <div className='grid grid-cols-2 gap-[2vw]'>
            {filteredImages.map(image => (
              <img
                src={image.src}
                alt={image.categories.join(', ')}
                className="h-[30vw] w-full rounded-none transition-transform duration-300 ease-in-out hover:"
                onClick={() => setSelectedImage(image.src)}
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