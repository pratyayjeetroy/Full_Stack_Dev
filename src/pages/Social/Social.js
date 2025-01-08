import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import classes from './Social.module.css'
import Header from '../../components/Header/Header.js'
import Footer from '../../components/Footer/Footer.js'
import sun from '../../images/circle.png'
import s1 from '../../images/social1.png'
import s2 from '../../images/social2.png'
import s3 from '../../images/social3.png'
import s4 from '../../images/social4.png'
import s5 from '../../images/social5.png'
import s6 from '../../images/social6.png'
import tree from '../../images/tree_bg.png'
import arrow from '../../images/uparrow.svg'

const Social = () => {
  const carouselRef = useRef(null);
  const edRef = useRef(null);
  const rdRef = useRef(null);
  const envRef = useRef(null);
  const ythRef = useRef(null);
  const fwRef = useRef(null);
  const womenRef = useRef(null);
  const dotRefs = useRef([]);

  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
      window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (targetRef) => {
    if (targetRef.current) {
      const targetPosition = targetRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = window.innerWidth * 0.05;
      window.scrollTo({ top: targetPosition - offset, behavior: 'smooth' });
    }  
  }

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    const sectionRefs = {
      edSec: edRef,
      rdSec: rdRef,
      envSec: envRef,
      ythSec: ythRef,
      fwSec: fwRef,
      wSec: womenRef,
    };
  
    if (sectionRefs[hash]?.current) {
      const targetPosition = sectionRefs[hash].current.getBoundingClientRect().top + window.scrollY;
      const offset = window.innerWidth * 0.05;
      window.scrollTo({ top: targetPosition - offset });
  
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);
  
  const scrollToGroup = (index) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.scrollWidth / 5;
      carouselRef.current.scrollTo({
        left: scrollAmount * index,
        behavior: 'smooth',
      });
    }
  };
  
  const updateActiveDot = () => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.scrollWidth / 6;
      const currentIndex = Math.floor(carouselRef.current.scrollLeft / scrollAmount);
      
      // Set the active dot by adding/removing bg-cor class
      dotRefs.current.forEach((dot, index) => {
        if (dot) {
          if (index === currentIndex) {
            dot.classList.add('bg-cor');
            dot.classList.remove('bg-gray-200');
          } else {
            dot.classList.add('bg-gray-200');
            dot.classList.remove('bg-cor');
          }
        }
      });
    }
  };

  useEffect(() => {
    updateActiveDot();

    const handleScroll = () => {
      updateActiveDot();
    };

    const carouselElement = carouselRef.current;
    carouselElement?.addEventListener('scroll', handleScroll);

    return () => {
      carouselElement?.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className='relative'>
        <Header/>
        {/* D E S K T O P */}
        <div className='h-fit pt-[8vw] pb-[6.5vw] font-poppins select-none'>
          <AnimatePresence>
            {isVisible && (
              <motion.div
                onClick={handleScrollToTop}
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 20,
                }}
                className="fixed top-[7vw] right-[1vw] bg-transparent flex flex-col justify-center items-center select-none cursor-pointer"
              >
                <div className="w-0 h-0 border-l-[0.5vw] border-r-[0.5vw] border-b-[0.8vw] border-transparent border-b-gray-100"></div>
                <div className='h-[2.75vw] w-[2.75vw] rounded-[0.5vw] bg-cbg-radial shadow-cs1 flex flex-col justify-center items-center font-medium relative ' title="Click to get to top of the page">
                  <img src={arrow} alt="Upward Arrow" className="h-[1.2vw]" />
                  <div className='absolute top-[4vw] right-0 w-[14vw] p-[0.5vw] rounded-[0.5vw] bg-opacity-80 bg-black text-white text-[0.8vw] opacity-0 group-hover:opacity-100 transition-opacity duration-300'>Click to get to top of the page</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className='h-fit w-full pt-[2vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-col justify-between items-center w-full p-[1.65vw] gap-[1.65vw] shadow-cs1 rounded-[0.5vw] text-[1.3vw] font-semibold'>
              <div className='flex flex-row justify-between items-center gap-[4vw]'>
                <div className='cursor-pointer select-none text-cor' onClick={() => {scrollToSection(edRef)}}>Education</div>
                <div className='cursor-pointer select-none' onClick={() => {scrollToSection(rdRef)}}>Rural Development</div>
                <div className='cursor-pointer select-none' onClick={() => {scrollToSection(envRef)}}>Environment</div>
                <div className='cursor-pointer select-none' onClick={() => {scrollToSection(ythRef)}}>Youth Empowerment</div>
              </div>
              <div className='flex flex-row justify-between items-center gap-[4vw]'>
                <div className='cursor-pointer select-none' onClick={() => {scrollToSection(fwRef)}}>Farmer Welfare</div>
                <div className='cursor-pointer select-none' onClick={() => {scrollToSection(womenRef)}}>Women Empowerment</div>
              </div>
            </div>
          </div>
          <div id='edSec' ref={edRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Meghna Bordikar's Mission for Change</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full flex-grow px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] p-[1.65vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65'>
                Meghna Sakore-Bordikar envisions an inclusive future where every child in Parbhani has access to quality education, skill development, and opportunities to contribute to sustainable development.
              </div>
            </div>
          </div>
          <div className='h-fit w-full pt-[3vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center w-full gap-[2vw]'>
              <div className='flex flex-col justify-between items-center w-fit p-[1.65vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4'>
                <img className='h-[36.5vw] w-[33vw] rounded-[0.5vw]' src={s1}/>
              </div>
              <div className='flex flex-col justify-start items-center w-[50vw] h-[39.8vw] pt-[1vw]'>
                <div className='text-[1vw]'>Meghna Sakore-Bordikar firmly believes that:</div>
                <div className='font-poppinsBold tracking-wide leading-[3vw] text-[1.5vw] py-[1.5vw]'>"If you educate a man, you educate an individual, but if you educate a woman, you educate a nation."</div>
                <div className='text-justify text-[0.95vw] leading-[3.2vw]'>
                  The Deepstambha Pratishthan, led by Meghna Sakore-Bordikar, is dedicated to upholding social justice and the values enshrined in the Indian Constitution. Education, particularly the education of girl children, is at the heart of this mission. The organization aims to challenge societal mindsets and instill the belief that men and women are equal. This ideology is emphasized at every level—starting from the home—to create lasting change for future generations. To achieve this vision:
                  <ul className='list-outside list-disc ml-[2vw]'>
                    <li><span className='font-poppinsMedium'>Campus Interviews:</span> Multiple campus recruitment drives have been organized in Parbhani to ensure that young women who graduate can enter the workforce.</li>
                    <li><span className='font-poppinsMedium'>Collaboration with IT Companies:</span> Efforts to bring placement fairs to the Parbhani region have led to hundreds of youth securing jobs.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className='h-fit w-full pt-[2.8vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-col justify-between items-center w-full p-[1.5vw] pb-[1.7vw] gap-[1.25vw] rounded-[0.5vw] border border-cor shadow-cs2 bg-black bg-opacity-[0.03]'>
              <div className='flex flex-row justify-between items-center text-[1.6vw] font-poppinsSemiBold'>Chidimaar Abhiyaan: Empowering Women, Transforming Communities</div>
              <div className='flex flex-row justify-between items-center text-[1.075vw] font-poppinsSemiBold opacity-65'>
                A focused initiative by Meghna Sakore-Bordikar to address societal challenges and empower women.
              </div>
            </div>
            <div className='h-fit w-full pt-[2.8vw] px-[4.8vw] grid grid-cols-3 gap-[2vw]'>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Combatting Eve Teasing:</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Groups were formed to stop eve teasing in schools and colleges, fostering a safer environment for girls.</div>
              </div>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Self-Defence Training:</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Girls were provided with self-defence education to build confidence and resilience.</div>
              </div>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Promoting Hygiene and Sanitation</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Awareness campaigns were conducted to address women’s hygiene and sanitation issues.</div>
              </div>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Preventing School Dropouts:</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Personal interactions with parents helped to bring dropout students, especially girls, back to school.</div>
              </div>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Strengthening Self-Help Groups:</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Women’s self-help groups were brought together to contribute to the betterment of Parbhani residents.</div>
              </div>
              <div className='h-full flex flex-col justify-center items-center border border-cor shadow-cs2 rounded-[0.5vw] px-[1vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] hover:scale-[110%] transition duration-200'>
                <div className='flex flex-row justify-between items-center text-[1.25vw] font-poppinsSemiBold'>Addressing Critical Challenges</div>
                <div className='flex flex-row justify-between items-center text-[1vw] font-poppinsMedium leading-[2.5vw]'>Issues like child marriage and inadequate school hygiene facilities were highlighted and addressed.</div>
              </div>
            </div>
          </div>
          <div id='rdSec' ref={rdRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Rural Development: Initiatives</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full w-[48vw] px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] p-[1.65vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65'>
                To transform rural communities by improving education, healthcare, and infrastructure, while empowering farmers and creating sustainable livelihoods through collective efforts and innovative solutions.
              </div>
            </div>
          </div>
          <div className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <img className='w-full' src={s2}/>
          </div>
          <div className='h-fit w-full pt-[2.8vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-col justify-between items-center w-full p-[1.5vw] pb-[1.7vw] gap-[1.25vw] rounded-[0.5vw] border border-cor shadow-cs2 bg-black bg-opacity-[0.03]'>
              <div className='flex flex-row justify-between items-center text-[1.6vw] font-poppinsSemiBold'>Key Focus Areas and Initiatives</div>
            </div>
            <div className={`h-[20vw] min-h-fit w-full pt-[2.7vw] pb-[0.5vw] flex flex-row gap-[2vw] overflow-x-auto snap-x snap-mandatory scroll-smooth ${classes.noScroll}`} ref={carouselRef}>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Primary Education Awareness</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                    <li>Highlighting the role of education in improving lives.</li>
                    <li>Encouraging education for the girl child and reducing the gender gap.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Agricultural Advancement</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                    <li>Promoting better seed supply and improved land and water management techniques.</li>
                    <li>Encouraging double and triple cropping systems to increase farmers’ income.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Digital and Financial Inclusion</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                    <li>Supporting digital literacy and access to financial services in rural areas.</li>
                    <li>Empowering rural capacities and creating sustainable livelihoods.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Addressing Literacy and Gender Divide</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start'>
                    <li>Targeting the 25% of Indian adults who remain illiterate.</li>
                    <li>Investing in rural women's education and vocational training to bridge the gender divide.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Infrastructure Development</div>
                <div className='flex flex-col justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  Advocating for substantial investments in:
                  <ul className='list-outside list-disc ml-[-4vw] text-start'>
                    <li>Power supply.</li>
                    <li>Broadband connectivity.</li>
                    <li>Transportation networks.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Scientific Engagement for Students</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start'>
                    <li>Organizing science festivals to spark curiosity and innovation.</li>
                    <li>Hosting research festivals and science workshops for secondary school and junior college students.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Health Awareness</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start'>
                    <li>Hygienic food preparation and consumption.</li>
                    <li>Access to pure drinking water.</li>
                    <li>Awareness of heart disease care.</li>
                    <li>Solutions for malnutrition challenges.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Job Creation and Industrial Development</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start'>
                    <li>Encouraging theoretical knowledge combined with practical fieldwork to prepare the youth for industrial roles.</li>
                    <li>Advocating for industrial clusters in Parbhani to boost employment, particularly in horticulture and organic farming.</li>
                  </ul>
                </div>
              </div>
              <div className='h-full w-[36vw] flex flex-col justify-start items-start border border-cor shadow-cs2 rounded-[0.5vw] px-[1.75vw] pt-[2vw] pb-[1.3vw] gap-[1.25vw] box-border flex-shrink-0 hover:-translate-y-[0.5vw] transition duration-200'>
                <div className='flex flex-row justify-start items-center text-[1.25vw] font-poppinsSemiBold'>Support for Farmers</div>
                <div className='flex flex-row justify-start items-center text-[1vw] font-poppinsMedium leading-[3vw]'>
                  <ul className='list-outside list-disc ml-[2vw] text-start'>
                    <li>Advocacy for proper crop pricing and fair electricity supply.</li>
                    <li>Improving transportation infrastructure and connectivity.</li>
                    <li>Establishing storage facilities such as warehouses/godowns for produce.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="dots-container flex justify-center mt-4">
              {[...Array(5)].map((_, index) => (
                <button
                  key={index}
                  ref={(el) => (dotRefs.current[index] = el)}
                  className="dot w-[1vw] h-[1vw] rounded-full mx-[0.25vw] my-[1vw] bg-gray-200"
                  onClick={() => scrollToGroup(index)}
                />
              ))}
            </div>
          </div>
          <div id='envSec' ref={envRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Environmental Sustainability</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full w-[48vw] px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] pt-[1.65vw] px-[4.5vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65'>
                To promote environmental sustainability by balancing development with nature, addressing climate challenges, and fostering community-driven initiatives that preserve and restore ecosystems for future generations.
              </div>
            </div>
          </div>
          <div className='h-fit w-full px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center w-full mt-[2.75vw] p-[3vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] border border-cor shadow-cs4 hover:scale-[102%] transition duration-200'>
              <div className='flex flex-col items-start justify-center text-start text-[0.95vw] leading-[2.5vw]'>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Initiatives</span>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Green drives</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppins'>
                  <li>Annual tree plantation campaigns during monsoons to enhance greenery and arrest soil erosion.</li>
                  <li>Efforts to improve groundwater table levels through afforestation.</li>
                  <li>Integrating environment-friendly practices in infrastructure development and road widening projects.</li>
                </ul>

                <span className='text-[1.05vw] font-poppinsSemiBold'>Water Conservation</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppins'>
                  <li>Programs to address frequent droughts and ensure equitable water distribution for communities and agriculture.</li>
                  <li>Awareness campaigns on efficient water usage in households and industries.</li>
                </ul>
              </div>
              <img className='h-[22vw] rounded-[0.5vw]' src={s3}/>
            </div>
          </div>
          <div className='h-fit w-full px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='mt-[2.75vw] relative'>
              <img className='h-[33vw]' src={tree}/>
              <div className='bg-black h-full w-full absolute top-0 opacity-20 rounded-[0.5vw]'></div>
              <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-between items-center w-[77vw] p-[3vw] gap-[1.25vw] rounded-[0.5vw] shadow-cs2 bg-white bg-opacity-[0.8]'>
                <div className='flex flex-row justify-between items-center text-[1.6vw] font-poppinsSemiBold'>Achievements and Impact</div>
                <div className='flex flex-row justify-between items-center text-[1.075vw] font-poppins'>
                  <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium text-[0.95vw] leading-[2vw]'>
                    <li>Improved groundwater levels and soil stability in regions with plantation drives.</li>
                    <li>Encouraged community participation in environmental conservation efforts.</li>
                    <li>Struck a balance between urbanization and environmental preservation.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div id='ythSec' ref={ythRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Empowering the Future: Youth Empowerment</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full flex-grow px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] p-[1.65vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65 px-[2.5vw]'>
                To promote environmental sustainability by balancing development with nature, addressing climate challenges, and fostering community-driven initiatives that preserve and restore ecosystems for future generations.
              </div>
            </div>
          </div>
          <div className='h-fit w-full px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center w-full mt-[2.75vw] p-[3vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] border border-cor shadow-cs4 hover:scale-[102%] transition duration-200'>
              <div className='flex flex-col items-start justify-center text-start text-[0.95vw] leading-[3vw]'>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Initiatives</span>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Educational Support:</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppins'>
                  <li>Distribution of educational materials to underprivileged students to improve access to education.</li>
                  <li>fforts to reduce school dropouts through awareness campaigns and financial aid programs.</li>
                </ul>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Skill Development:</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppins'>
                  <li>Programs to enhance decision-making, self-control, and leadership skills among youth.</li>
                  <li>Workshops focused on developing a positive sense of self and a moral belief system.</li>
                </ul>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Community Transformation:</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppins'>
                  <li>Encouraging youth to engage in projects that improve their communities.</li>
                  <li>Creating mentorship programs where educated youth inspire and guide others.</li>
                </ul>
              </div>
              <img className='h-[32.5vw] rounded-[0.5vw]' src={s4}/>
            </div>
          </div>
          <div id='fwSec' ref={fwRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Empowering Farmers for a Sustainable Future</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full flex-grow px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] p-[1.65vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65 px-[3vw]'>
                To empower farmers with sustainable solutions, improve productivity, and promote education for holistic rural development by addressing challenges like water scarcity, low crop prices, and soil degradation.
              </div>
            </div>
          </div>
          <div className='h-fit w-full px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center w-full mt-[2.75vw] p-[3vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] border border-cor shadow-cs4 hover:scale-[102%] transition duration-200'>
              <div className='flex flex-col items-start justify-center text-start text-[0.95vw] leading-[2.5vw]'>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Meghna Didi has taken significant initiatives to support farmers by addressing their fundamental challenges and promoting sustainable practices:</span>
                <br/>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                  <li><span className='font-poppinsSemiBold'>Seminars for Farmer Welfare:</span> Organized to understand and address farmer concerns effectively.</li>
                  <li><span className='font-poppinsSemiBold'>Encouraging Organic Farming:</span> Promoted organic farming as a cost-effective and eco-friendly alternative, emphasizing soil fertility, human health, and environmental protection.</li>
                  <li><span className='font-poppinsSemiBold'>Advocating for Farmers' Rights:</span> Striving for loan waivers and better prices for crops to ensure financial stability for farmers.</li>
                  <li><span className='font-poppinsSemiBold'>Commitment to Good Growth:</span> Supporting farmers in intensive farming methods that balance productivity with sustainability.</li>
                </ul>
              </div>
              <img className='h-[22vw] rounded-[0.5vw]' src={s5}/>
            </div>
          </div>
          <div id='wSec' ref={womenRef} className='h-fit w-full pt-[4.25vw] px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center bg-cor w-full rounded-[1.25vw]'>
              <div className='w-fit py-[1.5vw] pl-[2.5vw] pr-[3.5vw] text-start text-white text-[1.6vw] tracking-wider font-semibold'>Empowering Women, Enriching Communities</div>
              <div className='flex items-center rounded-l-[2.9vw] h-full flex-grow px-[2.5vw] pl-0 bg-white'>
                <img className='h-[6vw]' src={sun}/>
              </div>
            </div>
            <div className='flex flex-col justify-between items-center w-full mt-[2.75vw] p-[1.65vw] pb-[4vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] font-semibold border border-cor shadow-cs4 bg-black bg-opacity-[0.07]'>
              <div className='flex flex-row justify-between items-center italic font-poppinsMedium text-cor text-[1.75vw]'>Vision</div>
              <div className='flex flex-row justify-between items-center italic font-garamondItalic text-[1.6vw] opacity-65 px-[3vw]'>
                To empower women by providing them with a voice in decision-making, economic opportunities, and access to education and work. By uplifting women, we aim to create a ripple effect that enhances the well-being of families, strengthens communities, and drives societal progress.
              </div>
            </div>
          </div>
          <div className='h-fit w-full px-[4.8vw] flex flex-col justify-between items-center'>
            <div className='flex flex-row justify-between items-center w-full mt-[2.75vw] p-[3vw] gap-[2vw] rounded-[0.5vw] text-[1.3vw] border border-cor shadow-cs4 hover:scale-[102%] transition duration-200'>
              <div className='flex flex-col items-start justify-center text-start text-[0.95vw] leading-[2.25vw]'>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Initiatives</span>
                <span className='text-[1.05vw] font-poppinsSemiBold'>Anganwadi Group Support</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                  <li>Addressed the issue of women in Anganwadi groups being deprived of their jobs due to stay orders and delays.</li>
                  <li>Collaborated with the Honourable CM of Maharashtra to resolve the issue, benefiting hundreds of women in Jintur and Sailu.</li>
                </ul>

                <span className='text-[1.05vw] font-poppinsSemiBold'>Promoting Self-Help Groups</span>
                <ul className='list-outside list-disc ml-[2vw] text-start font-poppinsMedium'>
                  <li>Encouraged and supported various self-help groups in the constituency.</li>
                  <li>Aimed at fostering self-reliance among housewives by creating opportunities for financial independence.</li>
                </ul>
              </div>
              <img className='h-[23.5vw] rounded-[0.5vw]' src={s6}/>
            </div>
          </div>
        </div>
        <Footer/>
    </div>
  )
}

export default Social