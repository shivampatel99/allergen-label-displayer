import axios from "axios";

export const uploadRecipes = async (file) => {
  const formData = new FormData();
  formData.append("file", file); // must match multer field name

  const response = await axios.post(
    "http://localhost:3000/api/allergens/upload",
    formData
  );

  return response.data;
};
