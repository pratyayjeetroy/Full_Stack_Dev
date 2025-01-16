import React, { useState, useEffect } from 'react';
import styles from './press.module.css'; // Import CSS module

const Press = () => {
  const [images, setImages] = useState([]); // Initialize as an empty array
  const [filteredImages, setFilteredImages] = useState([]); // Initialize as an empty array
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetch('http://localhost:5050/pressupload/images')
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
                <img src={`http://localhost:5050${image.path}`} alt={image.title} className={styles.image} />

                <div className={styles.imageInfo}>
                  <h3 className={styles.imageTitle}>{image.title}</h3>
                  <p className={styles.imageDate}>{image.date}</p>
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
