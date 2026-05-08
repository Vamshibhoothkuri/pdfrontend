import API from "./api";

export const uploadImage = async (
  file: File
) => {

  const formData = new FormData();

  formData.append("file", file);

  const response = await API.post(
    "/upload/image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};


export const uploadVideo = async (
  file: File
) => {

  const formData = new FormData();

  formData.append("file", file);

  const response = await API.post(
    "/upload/video",
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return response.data;
};