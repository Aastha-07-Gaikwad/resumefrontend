import React, { useState } from 'react';
import { http } from '../../api/api';

export default function ResumeUpload() {

  const [file, setFile] = useState(null);

  function handleUpload(e) {

    e.preventDefault();

    if (!file) {
      alert("Please select a resume file");
      return;
    }

    const formData = new FormData();

    var user = JSON.parse(localStorage.getItem("user"));
    var username = user.username;

    formData.append("file", file);
    formData.append("username", username);

    http.post("/upload-resume/", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
      .then((result) => {
        alert(result.data.message);
      })
      .catch((err) => {
        console.log(err);
        alert("Resume upload failed");
      });
  }

  return (
    <div className="container">

      <h2 className="text-center">Resume Upload</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>
        Upload Resume
      </button>

    </div>
  );
}