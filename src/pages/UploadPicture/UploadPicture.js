import React, { useState } from "react";
import Header from '../../components/Header/Header.js'

const UploadPicture = () => {
    const [file, setFile] = useState(null);
    const [date, setDate] = useState("");
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState("");
    const [imagePath, setImagePath] = useState("");

    const categoryAbbreviations = {
      "Social Welfare": "sw",
      "Education": "ed",
      "Rural Development": "rd",
      "Youth Development": "yd",
      "Women Empowerment": "we"
  };
  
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
    }

    const handleCategoriesChange = (e, category) => {
      const checked = e.target.checked;
      if (checked) {
        setCategories((prevCategories) => [...prevCategories, category]);
      } else {
        setCategories((prevCategories) =>
            prevCategories.filter((item) => item !== category)
        );
      }
    };
  
    // Handle form submission
    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!file) {
        setMessage("Please select a file.");
        return;
      }
      
      if (categories.length === 0) {
          alert("Please select at least one category.");
          return;
      }
      
      console.log("Form submitted with categories:", categories);
  
      const formData = new FormData();
      formData.append("image", file);
      formData.append("date", date);
      formData.append("categories", categories);
      console.log(typeof("type: ", categories))
      console.log(categories)
  
      try {
        const response = await fetch("http://localhost:5050/api/uploadpic", {
          method: "POST",
          body: formData,
        });
  
        const data = await response.json();
        console.log(data)
        if (response.ok) {
          setMessage("Image uploaded successfully!");
          setImagePath(`http://localhost:5050${data.image.path}`);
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
                  <label htmlFor="date">Date:</label>
                  <input
                    className="border border-black p-2 m-2"
                    type="date"
                    id="date"
                    value={date}
                    onChange={handleDateChange}
                    required
                    pattern="\d{4}-\d{2}-\d{2}"
                    // placeholder="Enter date (YYYY-MM-DD)"
                  />
                </div>
                <div>
                <label htmlFor="categories">Category/Categories:</label>
                <div className="border border-black p-2 m-2">
                  <p className="font-bold">Select Categories:</p>
                  {[
                      "Social Welfare",
                      "Education",
                      "Rural Development",
                      "Youth Development",
                      "Women Empowerment",
                  ].map((category) => (
                      <label key={category} className="flex items-center pl-[40vw] justify-start">
                          <input
                            type="checkbox"
                            value={categoryAbbreviations[category]}  // Using abbreviation value
                            checked={categories.includes(categoryAbbreviations[category])}  // Checking based on abbreviation
                            onChange={(e) => handleCategoriesChange(e, categoryAbbreviations[category])}  // Using abbreviation for change handler
                            // required
                          />
                          <span>{category}</span>
                      </label>
                  ))}
              </div>
                </div>
                <div>
                <label htmlFor="file">Select an image to upload:</label>
                <input className="border border-black p-2 m-2" type="file" id="file" onChange={handleFileChange} required />
                </div>
                <button className="border border-black p-2 m-2" type="submit">Upload</button>
            </form>
            {message && <p>{message}</p>}
            {imagePath && (
              <div>
                <h2>Uploaded Image:</h2>
                <img
                  src={imagePath}
                  alt="Uploaded"
                  style={{ width: "300px", height: "auto", marginTop: "20px" }}
                />
              </div>
            )}
        </div>
    )
}

export default UploadPicture