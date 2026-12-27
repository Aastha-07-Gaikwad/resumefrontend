import React, { useEffect, useState } from 'react';
import { http, SERVER_URL } from '../../api/api';

export default function MatchingJobs() {

  var username = JSON.parse(localStorage.getItem("user")).username;

  const [data, setData] = useState([]);
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    http.get("/resumes/" + username)
      .then((result) => {
        setResumes(result.data);
        console.log(result.data);
        console.log(username);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  function show() {
    if (resumes.length === 0) {
      alert("Please upload your resume first");
      return;
    }

    http.get("/match/" + resumes[0].id)
      .then((result) => {
        console.log(result.data);
        setData(result.data); 
      })
      .catch((error) => {
        console.log("Error fetching matching jobs:", error);
      });
  }

  return (
    <div className="container">

      <input
        type="button"
        value="Show Matching Jobs"
        onClick={show}
      />

      <h1>Matching Jobs</h1>

      {data.map((d) => {
        return (
          <div className="card" key={d.id}>

            <div className="card-header">
              Job Id = {d.id}
            </div>

            <div className="card-body">

              <h5 className="card-title">
                {d.title}
              </h5>

              <p className="card-text">
                JD: {d.description}
                <br /><br />

                Score: {d.score}
                <br /><br />

                Skill Score: {d.skill_score}
                <br /><br />

                Semantic Score: {d.semantic_score}
                <br /><br />

                Matched Skills: {d.matched_skills}
              </p>

            </div>
          </div>
        );
      })}

    </div>
  );
}