import React, { useState, useEffect } from 'react';
import styles from './press.module.css'; // Import CSS module
import share from "../images/share.png";
import facebook from "../images/Facebook.png";
import instagram from "../images/Instagram.png";

import twiter from "../images/Twitter.png";
import whatsapp from "../images/whatsapp.jpg";
import gmail from "../images/gmail.png";
import message from "../images/message.jpg";

const Press = () => {
  const [images, setImages] = useState([]); // Initialize as an empty array
  const [filteredImages, setFilteredImages] = useState([]); // Initialize as an empty array
  const [selectedCategory, setSelectedCategory] = useState('All');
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
  
      
     

  useEffect(() => {
    fetch('http://:localhost5050/pressupload/images')
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data.images)) { // Check if 'images' is an array
          setImages(data.images);
          setFilteredImages(data.images);
          console.log(data); // Debugging the fetched data
        } else {
          console.error('Data.images is not an array:', data.images);
          setImages([]);
          setFilteredImages([]);
        }
      })
      .catch((error) => {
        console.error('Error fetching images:', error);
        setImages([]);
        setFilteredImages([]);
      });
  }, []);

  const filterImages = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredImages(images);
    } else {
      // Filter images based on categories
      setFilteredImages(images.filter((image) => image.categories?.includes(category.toLowerCase())));
    }
  };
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

  return (
    <div className={styles.galleryContainer}>
        <div className={styles.headcon}>
      <h2 className={styles.header}>A glimpse into the impactful journey of Meghna Bordikar—her initiatives, community interactions, and milestones. Use the filters below to explore moments that resonate with progress and purpose.</h2>
      

      {/* Filters */}
      <div className={styles.filters}>
        <button
          onClick={() => filterImages('All')}
          className={selectedCategory === 'All' ? styles.active : ''}
        >
          All
        </button>
        <button
          onClick={() => filterImages('News')}
          className={selectedCategory === 'News' ? styles.active : ''}
        >
          News
        </button>
        <button
          onClick={() => filterImages('Interviews')}
          className={selectedCategory === 'Interviews' ? styles.active : ''}
        >
          Interviews
        </button>
        <button
          onClick={() => filterImages('Press Release')}
          className={selectedCategory === 'Press Release' ? styles.active : ''}
        >
          Press Release
        </button>
        <button
          onClick={() => filterImages('Blogs')}
          className={selectedCategory === 'Blogs' ? styles.active : ''}
        >
          Blogs
        </button>
      </div>
      </div>
      {/* Image Grid */}
      <div className={styles.imageGrid}>
        {Array.isArray(filteredImages) && filteredImages.length > 0 ? (
          filteredImages.map((image) => (
            <div className={styles.imageCard} key={image._id}>
              <a href={image.url} target="_blank" rel="noopener noreferrer" className={styles.imageLink}>
                <img src={`https://www.meghnabordikar.com${image.path}`} alt={image.title} className={styles.image} />

                <div className={styles.imageInfo}>
                  <h3 className={styles.imageTitle}>{image.title}</h3>
                  <p className={styles.imageDate}>{image.date}</p>
                            <div className={styles.sharesection}>
                              {" "}
                              <img src={share} alt="share" className={styles.share}             onClick={() => toggleSharePopup(image._id)} ></img>
                            </div>{" "}
                            {visiblePopupIndex === image._id && (
                    <div className={styles.vanish}>
                      <div className={styles.sharePopup}>
                        
                  
                          <ul>
                            <li>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(image.link);
                                  alert("Link copied to clipboard!");
                                }}
                                className={styles.copylink}
                              >
                                Copy Link
                              </button>
                            </li>
                            <li>
                              <a
                                href={`https://wa.me/?text=${encodeURIComponent(image.link)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img src={whatsapp} alt="WhatsApp" className={styles.sicon} />
                              </a>
                            </li>
                            <li>
                              <a
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(image.link)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img src={facebook} alt="Facebook" className={styles.sicon} />
                              </a>
                            </li>
                            <li>
                              <a
                                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(image.description)}&url=${encodeURIComponent(image.link)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img src={twiter} alt="Twitter" className={styles.sicon} />
                              </a>
                            </li>
                            <li>
                              <a
                                href={`https://www.instagram.com/share?url=${encodeURIComponent(image.link)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img src={instagram} alt="Instagram" className={styles.sicon} />
                              </a>
                            </li>
                            <li>
                              <a
                                href={`mailto:?subject=${encodeURIComponent(image.title)}&body=${encodeURIComponent(image.link)}`}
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
              </a>
            </div>
          ))
        ) : (
          <p className={styles.noData}>No images available to display.</p>
        )}
      </div>
    </div>
  );
};

export default Press;
