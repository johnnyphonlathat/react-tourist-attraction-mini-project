import axios from "axios";

export async function searchTrips(keywords) {
  const response = await axios.get(`http://localhost:4001/trips`, {
    params: { keywords },
  });

  return response.data.data;
}
