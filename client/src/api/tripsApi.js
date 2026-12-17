import axios from "axios";

const API_BASE_URL = "http://localhost:4001";

export async function getTrips(keywords = "") {
  const response = await axios.get(`${API_BASE_URL}/trips`, {
    params: { keywords },
  });
  return response.data.data;
}