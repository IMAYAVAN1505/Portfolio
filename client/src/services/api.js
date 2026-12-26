import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchPortfolioData = async () => {
  const [
    profileRes,
    educationRes,
    skillsRes,
    experienceRes,
    projectsRes,
    certificatesRes,
    achievementsRes,
    testimonialsRes,
  ] = await Promise.all([
    apiClient.get('/profile'),
    apiClient.get('/education'),
    apiClient.get('/skills'),
    apiClient.get('/experience'),
    apiClient.get('/projects'),
    apiClient.get('/certificates'),
    apiClient.get('/achievements'),
    apiClient.get('/testimonials'),
  ]);

  return {
    profile: profileRes.data.data,
    education: educationRes.data.data,
    skills: skillsRes.data.data,
    experience: experienceRes.data.data,
    projects: projectsRes.data.data,
    certificates: certificatesRes.data.data,
    achievements: achievementsRes.data.data,
    testimonials: testimonialsRes.data.data,
  };
};

export const submitContactForm = async (payload) => {
  const response = await apiClient.post('/contact', payload);
  return response.data;
};

// Admin APIs
export const updateProfile = async (payload) => {
  const response = await apiClient.put('/profile', payload);
  return response.data;
};

export const uploadResumeFile = async (fileName, base64Data) => {
  const response = await apiClient.post('/upload/resume', { fileName, base64Data });
  return response.data;
};

export const uploadImageFile = async (fileName, base64Data, target = 'profile') => {
  const response = await apiClient.post('/upload/image', { fileName, base64Data, target });
  return response.data;
};

export const createResource = async (resource, payload) => {
  const response = await apiClient.post(`/${resource}`, payload);
  return response.data;
};

export const updateResource = async (resource, id, payload) => {
  const response = await apiClient.put(`/${resource}/${id}`, payload);
  return response.data;
};

export const deleteResource = async (resource, id) => {
  const response = await apiClient.delete(`/${resource}/${id}`);
  return response.data;
};

export const fetchContactMessages = async () => {
  const response = await apiClient.get('/contact');
  return response.data.data;
};

export const updateContactStatus = async (id, status) => {
  const response = await apiClient.patch(`/contact/${id}`, { status });
  return response.data;
};

export const deleteContactMessage = async (id) => {
  const response = await apiClient.delete(`/contact/${id}`);
  return response.data;
};

export default apiClient;
