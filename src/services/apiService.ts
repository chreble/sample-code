import axios from '../axiosConfig';
import { logError } from '../utils/logger';

// CHANGE: Added service for handling API requests
export const fetchData = async (endpoint: string) => {
  try {
    const response = await axios.get(endpoint);
    return response.data;
  } catch (error) {
    logError(`Failed to fetch data from ${endpoint}`);
    throw error;
  }
};

export const postData = async (endpoint: string, data: any) => {
  try {
    const response = await axios.post(endpoint, data);
    return response.data;
  } catch (error) {
    logError(`Failed to post data to ${endpoint}`);
    throw error;
  }
};