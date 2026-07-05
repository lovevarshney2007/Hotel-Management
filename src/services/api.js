import axios from 'axios';

const BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

export const getHotels = async (params) => {
  try {
    const response = await axios.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching hotels:', error);
    throw error;
  }
};
