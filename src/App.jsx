import { useState, useEffect } from "react";
import "./profile.css";

export default function ProfilePic() {
  const [image, setImage] = useState(null);

 
  useEffect(() => {
    const saved = localStorage.getItem("profilePic");
    if (saved) setImage(saved);
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      localStorage.setItem("profilePic", reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="full-page">

      <h1 className="main-title">Profile Picture Setup</h1>

      <div className="profile-box">
        <p className="info">
          Upload your profile picture to personalize your account.<br />
          You can change it anytime.
        </p>

        <input
          type="file"
          id="upload"
          accept="image/*"
          onChange={handleImage}
          style={{ display: "none" }}
        />

        <button
          className="upload-btn"
          onClick={() => document.getElementById("upload").click()}
        >
          {image ? "Change Profile Picture" : "Upload Profile Picture"}
        </button>

        {image && (
          <div className="preview-section">
            <img src={image} alt="Preview" className="preview-img" />
            <p className="preview-text">Your current profile picture</p>
          </div>
        )}
      </div>
    </div>
  );
}
