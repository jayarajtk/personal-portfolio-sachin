import { PERSONAL_INFO } from '../data/portfolioData';

export const RESUME_DOWNLOAD_NAME = 'Sachin-Lal-CP-Resume.pdf';

/** Starts a download of the resume PDF under a friendly file name. */
const downloadResume = () => {
  const link = document.createElement('a');
  link.href = PERSONAL_INFO.resumeFile;
  link.download = RESUME_DOWNLOAD_NAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default downloadResume;
