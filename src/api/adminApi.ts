import API from "./api";

export const adminLogin = async (
  username: string,
  password: string
) => {

  const response = await API.post("/admin/login", {
    username,
    password,
  });

  return response.data;
};