import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UploadPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin"); // Redirect to login page if no token
    }
  }, [navigate]);

  return (
    <div>
      <h1>Upload Page</h1>
      <div>fyfyff</div>
      {/* Upload functionality goes here */}
    </div>
  );
};

export default UploadPage;
