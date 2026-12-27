import React, { useEffect, useState } from 'react';
import { http } from '../../api/api';

export default function AllJobs() {
  const [jobs, setJobs] = useState([]);

  function getJobs() {
    http.get('/jobs')
      .then((result) => {
        setJobs(result.data.data);
        console.log(result.data.data);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
      });
  }

  useEffect(() => {
    getJobs();
  }, []);

  return (
    <div className="container">
      <h1>All Jobs</h1>

      {jobs.length === 0 ? (
        <p>No Jobs Found</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job.id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px"
            }}
          >
            <h3>Job Title: {job.title}</h3>

            <p>
              <b>Job Description:</b> {job.description}
            </p>

            <p>
              <b>Skills Required:</b> {job.skills}
            </p>
          </div>
        ))
      )}
    </div>
  );
}