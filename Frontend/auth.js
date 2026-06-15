const API_URL = 'http://localhost:5000';

let resumeUploaded = false;

function checkLogin() {
  const token = localStorage.getItem('token');

  if (!token && window.location.pathname.includes('dashboard')) {
    alert('Please login first');

    window.location.href = 'login.html';
  }
}

checkLogin();

async function registerUser() {
  const name = document.getElementById('name').value;

  const email = document.getElementById('email').value;

  const password = document.getElementById('password').value;

  await fetch(`${API_URL}/api/auth/register`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  alert('Registered Successfully');

  window.location.href = 'login.html';
}

async function loginUser() {
  const email = document.getElementById('email').value;

  const password = document.getElementById('password').value;

  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  localStorage.setItem('token', data.token);

  window.location.href = 'dashboard.html';
}

async function searchJobs() {
  const keyword = document.getElementById('keyword').value;

  const type = document.getElementById('type').value;

  const response = await fetch(
    `${API_URL}/api/jobs?keyword=${keyword}&type=${type}`,
  );

  const jobs = await response.json();

  const results = document.getElementById('results');

  results.innerHTML = '';

  if (jobs.length === 0) {
    results.innerHTML = '<p>❌ Job Not Found</p>';

    return;
  }

  jobs.forEach((job) => {
    results.innerHTML += `

        <div class="job-card">

            <h3>${job.title}</h3>

            <p>
                <strong>Company:</strong>
                ${job.company}
            </p>

            <p>
                <strong>Type:</strong>
                ${job.type}
            </p>

            <p>
                <strong>Email:</strong>
                ${job.recruiterEmail}
            </p>

            <button
                class="apply-btn"
                onclick="applyJob(
                '${job.recruiterEmail}'
                )">

                Apply

            </button>

        </div>
        `;
  });
}

function applyJob(email) {
  document.getElementById('email').value = email;

  alert('Recruiter email selected');
}

async function uploadResume() {
  const token = localStorage.getItem('token');

  const fileInput = document.getElementById('resume');

  // Validation
  if (!fileInput.files[0]) {
    alert('Please choose a resume first');

    return;
  }

  const formData = new FormData();

  formData.append('resume', fileInput.files[0]);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: 'POST',

    headers: {
      Authorization: token,
    },

    body: formData,
  });

  const data = await response.json();

  if (response.ok) {
    resumeUploaded = true;

    alert('✅ Resume uploaded successfully');
  } else {
    alert(data.message);
  }
}

async function sendEmail() {
  if (!resumeUploaded) {
    alert('❌ Please upload resume before sending application');
    return;
  }
  const token = localStorage.getItem('token');

  const recruiterEmail = document.getElementById('email').value;

  const response = await fetch(`${API_URL}/api/email/send`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',

      Authorization: token,
    },

    body: JSON.stringify({
      to: recruiterEmail,

      subject: 'Application for Java Developer',

      message: 'Hello Recruiter, Please find my resume attached.',
    }),
  });

  const data = await response.json();

  alert(data.message);
}

function logout() {
  localStorage.removeItem('token');

  window.location.href = 'login.html';
}
