import axios from 'axios';

export const getAccessToken = async () => {
  try {
    const response = await axios.post('http://20.244.56.144/evaluation-service/auth', {
      companyName: "Your Full Name",
      clientID: "your_client_id",
      clientSecret: "your_client_secret",
      ownerName: "Your Name",
      ownerEmail: "your_email@example.com",
      rollNo: "Your_Roll_No"
    });

    return response.data.access_token;
  } catch (error) {
    return null;
  }
};