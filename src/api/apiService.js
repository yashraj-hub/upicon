import axios from "axios";

// 🌐 Base constants
export const BASE_URL = "https://upicon.in/";
export const API_PATH = "apis/root/listing.php";
export const IMAGE_PATH = `${BASE_URL}manage/app-assets/images/`;

// ------------------------------------------------------------
// Convert PDF file to Base64 (with MIME prefix automatically)
// ------------------------------------------------------------
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result); // Includes "data:application/pdf;base64,"
    reader.onerror = reject;
  });

// ------------------------------------------------------------
// APPLY JOB (operation.php)
// ------------------------------------------------------------
export const applyJob = async ({
  opening_id,
  name,
  mobile,
  email,
  experience,
  about,
  resumeFile,
}) => {
  try {
    let base64Resume = "";

    if (resumeFile) {
      base64Resume = await fileToBase64(resumeFile);
      // Format is: data:application/pdf;base64,JVBERi0...
    }

    const payload = {
      action: "applyJob",
      opening_id,
      name,
      mobile,
      email,
      experience,
      about,
      resume: base64Resume,
      resume_name: resumeFile ? resumeFile.name : "",
    };

    const response = await axios.post(
      `${BASE_URL}apis/root/operation.php`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    return response.data || { code: 500, message: "No response from server" };
  } catch (error) {
    console.error("Apply Job Error:", error);
    return { code: 500, message: "Something went wrong" };
  }
};

// ------------------------------------------------------------
// Contact Form (operation.php)
// ------------------------------------------------------------
export const addContact = async ({ name, email, phone, message }) => {
  try {
    const payload = {
      action: "addContact",
      name,
      email,
      mobile: phone,
      message,
      token: "7eabe3a1649ffa2b3ff8c02ebfd5659f5641",
    };

    const response = await axios.post(
      `${BASE_URL}apis/root/operation.php`,
      payload,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    return response.data || { code: 500, message: "No response from server" };
  } catch (error) {
    console.error("Contact Form Error:", error);
    return { code: 500, message: "Something went wrong" };
  }
};

// ------------------------------------------------------------
// LISTING APIs (listing.php)
// ------------------------------------------------------------
const apiRequest = async (action, extraParams = {}) => {
  try {
    const payload = {
      action,
      token: "7eabe3a1649ffa2b3ff8c02ebfd5659f5641",
      ...extraParams,
    };

    const response = await axios.post(`${BASE_URL}${API_PATH}`, payload);

    if (response?.data) return response.data;
    return { code: 500, message: "No response from server", data: [] };
  } catch (error) {
    return { code: 500, message: "Something went wrong", data: [] };
  }
};

export const getOpenings = () => apiRequest("openings");
export const getSchemes = () => apiRequest("schemes");
export const getInitiatives = () => apiRequest("initiatives");
export const getNews = () => apiRequest("news");
export const getHomeContents = () => apiRequest("homeContents");
export const getHomeInitiatives = () => apiRequest("homeInitiatives");

export const getContents = (category, offset = 0) =>
  apiRequest("contents", { category, offset });

export const getContentCategory = () => apiRequest("contentCategory");

// ------------------------------------------------------------
export default {
  getOpenings,
  getSchemes,
  getInitiatives,
  getNews,
  getContents,
  getHomeContents,
  getHomeInitiatives,
  getContentCategory,
  applyJob,
  addContact,
  IMAGE_PATH,
};
