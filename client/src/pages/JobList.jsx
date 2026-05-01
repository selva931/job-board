import { useEffect, useState } from "react";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  const addJob = async () => {
    const res = await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, company })
    });

    const newJob = await res.json();
    setJobs([...jobs, newJob]);
    setTitle("");
    setCompany("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Job Board</h1>

      <input
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <button onClick={addJob}>Add Job</button>

      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            {job.title} - {job.company}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobList;