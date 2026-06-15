// Creates sample jobs
// Filters by:
// keyword → Java
// type → Contract
// Returns matching jobs

const searchJobs = async (keyword, type) => {
  const jobs = [
    {
      title: 'Java Developer',
      company: 'Infosys',
      type: 'Contract',
      recruiterEmail: 'recruiter@inform.com',
      posted: '5 hours ago',
    },
    {
      title: 'Java Full Stack Developer',
      company: 'TCS',
      type: 'Full-Time',
      recruiterEmail: 'jobs@tlc.com',
      posted: '10 hours ago',
    },
    {
      title: 'Full Stack Developer',
      company: 'Cognizent',
      type: 'Full-Time',
      recruiterEmail: 'jobs@cogn.com',
      posted: '1 hours ago',
    },
    {
      title: 'Software Developer',
      company: 'Cognizent',
      type: 'Intern',
      recruiterEmail: 'jobs@cogn.com',
      posted: '1 day ago',
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(keyword.toLowerCase()) &&
      job.type.toLowerCase().includes(type.toLowerCase()),
  );

  return filteredJobs;
};

module.exports = { searchJobs };
