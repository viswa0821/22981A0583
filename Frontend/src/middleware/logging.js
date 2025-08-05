import axios from 'axios';

export const Log = async (stack, level, packageName, message, accessToken) => {
  try {
    await axios.post('http://20.244.56.144/evaluation-service/logs', {
      stack,
      level,
      package: packageName,
      message
    }, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });
  } catch (error) {
  }
};