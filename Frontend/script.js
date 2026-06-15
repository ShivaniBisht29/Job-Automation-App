const API_URL = 'http://localhost:5000';

async function searchJobs() {
  const keyword = document.getElementById('keyword').value;

  const type = document.getElementById('type').value;

  const response = await fetch(
    `${API_URL}/api/jobs?keyword=${keyword}&type=${type}`,
  );

  const jobs = await response.json();

  const results = document.getElementById('results');

  results.innerHTML = '';

  // If no jobs found
  if (jobs.length === 0) {
    results.innerHTML = `
            <p>❌ Job Not Found</p>
        `;
    return;
  }

  // Show jobs if found
  jobs.forEach((job) => {
    results.innerHTML += `
            <p>
                <strong>${job.title}</strong>
                - ${job.company}
                - ${job.type}
                <br>
                Recruiter:
                ${job.recruiterEmail}
            </p>
        `;
  });
}

async function uploadResume() {
  const fileInput = document.getElementById('resume');

  const formData = new FormData();

  formData.append('resume', fileInput.files[0]);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();

  alert(data.message);
}

async function sendEmail() {
  const recruiterEmail = document.getElementById('email').value;

  const response = await fetch(`${API_URL}/api/email/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      to: recruiterEmail,
      subject: 'Application for Java Developer Role',
      message: 'Hello Recruiter, Please find my resume attached.',
    }),
  });

  const data = await response.json();

  alert(data.message);
}
