import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './UploadEvent.module.css';

const UploadEvent = () => {
  const [images, setImages] = useState([]);
  const [additionalImageFields, setAdditionalImageFields] = useState([]);
  const [coverImage, setCoverImage] = useState(null);

  const handleAddImageField = () => {
    setAdditionalImageFields([...additionalImageFields, additionalImageFields.length + 1]);
  };

  const handleAdditionalImageChange = (e, index) => {
    const files = [...images];
    files[index] = e.target.files[0];
    setImages(files);
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files); // Convert FileList to array
    setImages((prevImages) => [...prevImages, ...selectedFiles]); // Append new files to the existing images array
  };

  // Log images whenever the state changes
  useEffect(() => {
    console.log('Updated images:', images);
  }, [images]);

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append('name', e.target.name.value);
    formData.append('date', e.target.date.value);
    formData.append('location', e.target.location.value);
    formData.append('content', e.target.content.value);
  
    // Append all selected images to FormData
    images.forEach((image, index) => {
      formData.append(`images[${index}]`, image); // Append image with index
    });
  
    // Append cover image separately
    if (coverImage) {
      formData.append('coverImage', coverImage); // Ensure correct name 'coverImage'
    }
  
    try {
      await axios.post('http://localhost:5010/upload/add-event', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Event uploaded successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to upload event');
    }
  };
  
  

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Upload Event Details</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input name="name" placeholder="Add Name of the event" required className={styles.input} />
        <label htmlFor="date" className={styles.label}>Select Event Date:</label>
        <input
          name="date"
          id="date"
          type="date"
          required
          className={styles.input}
        />
        <input name="location" placeholder="Add Location of the event" required className={styles.input} />
        <textarea name="content" placeholder="Add Content" required className={styles.textarea} />

        <div className={styles.uploadSection}>
          <label className={styles.label}>Upload Images:</label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className={styles.fileInput}
          />

          {additionalImageFields.map((_, index) => (
            <input
              key={index}
              type="file"
              onChange={(e) => handleAdditionalImageChange(e, index)}
              className={styles.fileInput}
            />
          ))}

          <button
            type="button"
            onClick={handleAddImageField}
            className={styles.addButton}
          >
            + Add More Images
          </button>
        </div>

        <div className={styles.uploadSection}>
          <label className={styles.label}>Upload Cover Image:</label>
          <input
            type="file"
            onChange={(e) => setCoverImage(e.target.files[0])}
            className={styles.fileInput}
          />
        </div>

        <button type="submit" className={styles.submitButton}>Upload</button>
      </form>
    </div>
  );
};

export default UploadEvent;
