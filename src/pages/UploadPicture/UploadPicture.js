import React, { useState } from "react";
import Header from '../../components/Header/Header.js'

const UploadPicture = () => {
    const [file, setFile] = useState(null);
    const [date, setDate] = useState("");
    const [categories, setCategories] = useState("");
    const [message, setMessage] = useState("");
  
    // Handle file selection
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && !selectedFile.type.startsWith("image/")) {
          setMessage("Please upload a valid image file.");
          return;
        }
        setFile(selectedFile);
    };      
  
    // Handle form field changes
    const handleDateChange = (e) => {
      setDate(e.target.value);
    };
  
    const handleCategoriesChange = (e) => {
      setCategories(e.target.value);
    };
  
    // Handle form submission
    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!file) {
        setMessage("Please select a file.");
        return;
      }
  
      const formData = new FormData();
      formData.append("image", file);
      formData.append("date", date);
      formData.append("categories", JSON.stringify(categories.split(","))); // Split categories by commas and store as an array
  
      try {
        const response = await fetch("http://localhost:5050/api/uploadpic", {
          method: "POST",
          body: formData,
        });
  
        const data = await response.json();
        if (response.ok) {
          setMessage("Image uploaded successfully!");
        } else {
          setMessage(data.error || "An error occurred.");
        }
      } catch (error) {
        setMessage("Error uploading image.");
      }
    };
  
    return (
        <div>
            {/* <Header /> */}
            <h1>Image Upload</h1>
            <form onSubmit={handleSubmit}>
                <div>
                <label htmlFor="date">Date (YYYY-MM-DD):</label>
                <input className="border border-black p-2 m-2"
                    type="text"
                    id="date"
                    value={date}
                    onChange={handleDateChange}
                    placeholder="Enter date (YYYY-MM-DD)"
                    required
                />
                </div>
                <div>
                <label htmlFor="categories">Categories (comma-separated):</label>
                <input className="border border-black p-2 m-2"
                    type="text"
                    id="categories"
                    value={categories}
                    onChange={handleCategoriesChange}
                    placeholder="Enter categories"
                    required
                />
                </div>
                <div>
                <label htmlFor="file">Select an image to upload:</label>
                <input className="border border-black p-2 m-2" type="file" id="file" onChange={handleFileChange} required />
                </div>
                <button className="border border-black p-2 m-2" type="submit">Upload</button>
            </form>
            {message && <p>{message}</p>}

            <div className="w-full h-60 border border-black gap-5 mx-5 flex flex-row overflow-x-auto">
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
              <div className="h-full w-[23vw] bg-green-200 flex-shrink-0"></div>
            </div>
        </div>
    )
}

export default UploadPicture