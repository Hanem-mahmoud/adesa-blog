
import axios from "axios";

export async function getPosts() {
  const res = await axios.get(`${import.meta.env.BASE_URL}posts.json`);
  return res.data;
}
