import API from "./api";

export const getDesigns = async () => {
  const response = await API.get("/designs");

  return response.data;
};

export const getDesignBySlug = async (slug: string) => {
  const response = await API.get(`/designs/${slug}`);

  return response.data;
};


export const createDesign = async (
  design: any
) => {

  const response = await API.post(
    "/designs",
    design
  );

  return response.data;
};

export const deleteDesign = async (
  id: string
) => {

  const response = await API.delete(
    `/designs/${id}`
  );

  return response.data;
};


export const browseDesigns = async (
  category?: string,
  section?: string,
  type?: string
) => {
  const response = await API.get("/designs/browse/", {
    params: {
      category,
      section,
      type,
    },
  });

  return response.data;
};