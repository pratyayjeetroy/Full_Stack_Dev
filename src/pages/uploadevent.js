import React, { useState } from 'react';
import axios from 'axios';
import styles from './UploadEvent.module.css';

const UploadEvent = () => {
  const [images, setImages] = useState([]);  // Array for storing selected images
  const [additionalImageFields, setAdditionalImageFields] = useState([]); // Additional image fields
  const [coverImage, setCoverImage] = useState(null);  // For storing the cover image

  const handleAddImageField = () => {
    setAdditionalImageFields([...additionalImageFields, additionalImageFields.length + 1]);
  };

  const handleAdditionalImageChange = (e, index) => {
    const files = [...images];  // Create a copy of the current images array
    files[index] = e.target.files[0];  // Update the specific index with the selected image
    setImages(files);  // Set the updated images array
  };

  // Handle multiple file input change
  const handleFileChange = (e) => {
    const selectedFiles = [...e.target.files];
    setImages((prevImages) => [...prevImages, ...selectedFiles]);  // Append new files to the existing images
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', e.target.name.value);
    formData.append('date', e.target.date.value);
    formData.append('location', e.target.location.value);
    formData.append('content', e.target.content.value);

    // Append all selected images to FormData
    images.forEach((image) => formData.append('images', image));

    formData.append('coverImage', coverImage);

    console.log(formData);  // For debugging to check the formData contents

    try {
      await axios.post('http://localhost:4000/add-event', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Event uploaded successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to upload event');
    }

    // Debugging: log FormData contents
    console.log('FormData contents:');
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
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

          {/* Render additional image input fields */}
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
