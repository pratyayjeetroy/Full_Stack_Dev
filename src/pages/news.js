import React from "react";
import styles from "./news.module.css";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import n1 from "../images/n1.png";
import share from "../images/share.png";
import facebook from "../images/Facebook.png";
import instagram from "../images/Instagram.png";

import twiter from "../images/Twitter.png";
import whatsapp from "../images/whatsapp.jpg";
import gmail from "../images/gmail.png";
import message from "../images/message.jpg";

import bridge from "../images/bridge.png";
import charity from "../images/charity.jpg";
import pub from "../images/public.jpg";
import speech from "../images/speech.jpg";
import publichearing from "../images/publichearing.jpg";
import women from "../images/women.jpg";
import daughter from "../images/daughter.jpg";
import interview from "../images/interview2.jpg";


import { useLanguage } from '../context/LanguageContext';
import translations from '../components/translation.js';


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import news2 from "../images/news2.png";
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js'

const News = () => {
  const { language } = useLanguage();
  const t = translations[language];
  // console.log("//////////////////:",language);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [visiblePopupIndex, setVisiblePopupIndex] = useState(null);
    const [originalHeight, setOriginalHeight] = useState("auto"); // Default height
    const [isMobile, setIsMobile] = useState(false); // Track mobile view
    
    
    useEffect(() => {
        window.scrollTo(0, 0); // Scroll to the top of the page
    }, []);

    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 768); // Set breakpoint at 768px for mobile
      };
  
      handleResize(); // Check the size initially
      window.addEventListener("resize", handleResize); // Listen for resize events
  
      return () => window.removeEventListener("resize", handleResize); // Clean up the event listener
    }, []);

    
    const toggleSharePopup = (index) => {
      setVisiblePopupIndex(visiblePopupIndex === index ? null : index);
      const card = document.getElementById("card");
      if (card) {
        if (originalHeight === "auto") {
          setOriginalHeight(card.style.height || "auto");
        }
  
        card.style.height = "350px";
      }    };
      const resetHeight = () => {
        const card = document.getElementById("card");
        if (card) {
          // On mobile, restore the height to 200px, else leave it as 350px
          if (isMobile) {
            card.style.height = "200px"; // Set to 200px for mobile
          } else {
            card.style.height = originalHeight; // Restore original height on desktop
          }
        }
    
        setVisiblePopupIndex(null);
      };
   
    const content = {
        All: [
          { title: "Event 1", date: "May 18, 2023", image: n1, description: "Mrs. Meghna Sakore Bordikar is the MLA for the Jintur constituency in the Parbhani district of Marathwada, Maharashtra." ,link:"https://www.oneindia.com/jintur-assembly-elections-mh-95/"},
          { title: "Event 2", date: "Nov 23, 2024", image: news2, description: "Maharashtra Assembly Polls: 21 Women Among 288 Winners, Meghna Bordikar Re-elected from Jintur" ,link:"https://timesofindia.indiatimes.com/elections/assembly-elections/maharashtra/maharashtra-assembly-polls-21-women-among-288-winning-candidates-only-one-in-oppn-ranks/articleshow/115606850.cms"},
          { title: "News 1", date: "Jan 5, 2024", image: bridge, description: "आमदार मेघना बोर्डीकर यांच्या प्रयतनातुन साकारतोय मराठवाड्यातील पहिला केबल स्टे पुल.",link:"https://youtu.be/8pqwnUikWGU?si=9LAXpUsXOTM--1Dh" },
          { title: "News 2", date: "Feb 10, 2023", image: charity, description: "जनसेवा हाच ध्यास, जनतेसाठी प्रत्येक श्वास." ,link:"https://youtu.be/_8mLr6GPsQw?si=e6An7eGt7_O8gPSY"},
          { title: "News 2", date: "March 10, 2023", image: daughter, description: "संघर्ष कन्या मेघना दिदि बोर्डीकर",link:"https://youtu.be/jGc7eEXEmNg?si=w1gd3nVaeLNiKYF3" },
          { title: "News 2", date: "Feb 10, 2024", image: women, description: "उपजिल्हा रूग्णालय सेलु इमारत भुमीपुजन कार्यक्रम ",link:"https://youtu.be/Ik8LkLbENec?si=2sUw2uY2bncGaFfu" },
          { title: "News 2", date: "Feb 10, 2024", image: news2, description: "जिंतुरच्या लाडक्या बहिणींचा मंत्री मंडळात समावेश..!",link:"https://youtu.be/_YjRk_43D2g?si=zyVymByv-n94Se6N" },
          { title: "News 2", date: "Feb 10, 2024", image: speech, description: "आदरणीय पंतप्रधान नरेद्रजी मोदी साहेब यांच्या सभेतील माझे भाषण..!" ,link:"https://youtu.be/buOD7LplfR8?si=JYq5_TQiCA7BMAWS"},
          { title: "News 2", date: "Feb 10, 2024", image: publichearing, description: "दमदार वाटचाल विकासाच्या प्रगतीपथावर,आधुनिक सुविधांनी सुसज्ज होतंय आपलं सेलू शहर..!",link:"https://youtu.be/TOyvyA1hmYM?si=xoeOdiBhnjMyWjQg" },
          { title: "News 2", date: "Feb 10, 2024", image: pub, description: "जनता दरबार",link:"https://youtu.be/t3z1yZ5Vypg?si=61H1TWmL1Cl2sN4r" },
          { title: "News 2", date: "Feb 10, 2024", image: interview, description: "Interview Session",link:"https://youtu.be/RfzQVUfrDiM?si=TA8exiVF5x8HBVMC" },


        ],
        News: [
          { title: "News 2", date: "Feb 10, 2024", image: news2, description: "जिंतुरच्या लाडक्या बहिणींचा मंत्री मंडळात समावेश..!",link:"https://youtu.be/_YjRk_43D2g?si=zyVymByv-n94Se6N" },
          { title: "News 2", date: "Feb 10, 2024", image: speech, description: "आदरणीय पंतप्रधान नरेद्रजी मोदी साहेब यांच्या सभेतील माझे भाषण..!" ,link:"https://youtu.be/buOD7LplfR8?si=JYq5_TQiCA7BMAWS"},
          { title: "News 2", date: "Feb 10, 2024", image: publichearing, description: "दमदार वाटचाल विकासाच्या प्रगतीपथावर,आधुनिक सुविधांनी सुसज्ज होतंय आपलं सेलू शहर..!",link:"https://youtu.be/TOyvyA1hmYM?si=xoeOdiBhnjMyWjQg" },
        ],
        Interviews: [
          { title: "News 2", date: "Feb 10, 2024", image: speech, description: "आदरणीय पंतप्रधान नरेद्रजी मोदी साहेब यांच्या सभेतील माझे भाषण..!" ,link:"https://youtu.be/buOD7LplfR8?si=JYq5_TQiCA7BMAWS"},
          { title: "News 2", date: "Feb 10, 2024", image: interview, description: "Interview Session",link:"https://youtu.be/RfzQVUfrDiM?si=TA8exiVF5x8HBVMC" },

        ],
        PressRelease: [
          { title: "Event 1", date: "May 18, 2023", image: n1, description: "Mrs. Meghna Sakore Bordikar is the MLA for the Jintur constituency in the Parbhani district of Marathwada, Maharashtra." ,link:"https://www.oneindia.com/jintur-assembly-elections-mh-95/"},
          { title: "Event 2", date: "Nov 23, 2024", image: news2, description: "Maharashtra Assembly Polls: 21 Women Among 288 Winners, Meghna Bordikar Re-elected from Jintur" ,link:"https://timesofindia.indiatimes.com/elections/assembly-elections/maharashtra/maharashtra-assembly-polls-21-women-among-288-winning-candidates-only-one-in-oppn-ranks/articleshow/115606850.cms"},
        ],
        Blogs: [
          { title: "News 2", date: "Feb 10, 2024", image: charity, description: "जनसेवा हाच ध्यास, जनतेसाठी प्रत्येक श्वास." ,link:"https://youtu.be/_8mLr6GPsQw?si=e6An7eGt7_O8gPSY"},
          { title: "News 2", date: "Feb 10, 2024", image: daughter, description: "संघर्ष कन्या मेघना दिदि बोर्डीकर",link:"https://youtu.be/jGc7eEXEmNg?si=w1gd3nVaeLNiKYF3" },
        ],
      
      };
      
      
  const renderContent = () => {
    return (content[selectedCategory] || []).map((item, index) => (
      <div
        key={index}
        className={styles.card}
        style={{ backgroundImage: `url(${item.image})` }}
      >
        <div className={styles.cardContent}>
          <p>
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              {item.description}..read more...
            </a>
          </p>
          <div className={styles.sharesection}>
          <span>{item.date}</span>
            {" "}
            <img src={share} alt="share" className={styles.share}             onClick={() => toggleSharePopup(index)} ></img>
          </div>{" "}
          {visiblePopupIndex === index && (
  <div className={styles.vanish}>
    <div className={styles.sharePopup}>
      

        <ul>
          <li>
            <button
              onClick={() => {
                navigator.clipboard.writeText(item.link);
                alert("Link copied to clipboard!");
              }}
              className={styles.copylink}
            >
              Copy Link
            </button>
          </li>
          <li>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={whatsapp} alt="WhatsApp" className={styles.sicon} />
            </a>
          </li>
          <li>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={facebook} alt="Facebook" className={styles.sicon} />
            </a>
          </li>
          <li>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(item.description)}&url=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={twiter} alt="Twitter" className={styles.sicon} />
            </a>
          </li>
          <li>
            <a
              href={`https://www.instagram.com/share?url=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={instagram} alt="Instagram" className={styles.sicon} />
            </a>
          </li>
          <li>
            <a
              href={`mailto:?subject=${encodeURIComponent(item.title)}&body=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={gmail} alt="Gmail" className={styles.sgicon} />
            </a>
          </li>
          {/* <li>
            <a
              href={`sms:?body=${encodeURIComponent(item.link)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={message} alt="Message" className={styles.sicon} />
            </a>
          </li> */}
          <li><button
        className={styles.closelink}
        onClick={resetHeight} // Replace this with the actual state updater
      >
        Close All ✖
      </button></li>
          
        </ul>
      </div>
    </div>
)}

        </div>
      </div>
    ));
  };
  return (
    <div>
      <Header/>
    <div className={styles.container} >
      {/* Header Section */}
      <div className={styles.header}>
          {t.press_header}
      </div>

      {/* Filter Section */}
      {/* <div className={styles.filterSection}>
        <select className={styles.dropdown}>
          <option value="">State</option>
        </select>
        <select className={styles.dropdown}>
          <option value="">Select Date</option>
        </select>
      </div> */}

      {/* Category Buttons */}
      <div className={styles.categoryButtons}>
        {Object.keys(content).map((category) => (
          <button
            key={category}
            className={`${styles.button} ${selectedCategory === category ? styles.active : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
 {t[category] || category}     </button>
        ))}
      </div>

      {/* Content */}
      <div className={styles.contentGrid}>{renderContent()}</div>

    </div>
    <Footer/></div>
  );
};

export default News;
