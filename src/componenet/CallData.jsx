
import axios from "axios";

export async function getPosts() {
  const res = await axios.get("/posts.json");
  return res.data;
}
