import apiRequest from "../services/apiClient";

export const updateUserProfile = async (userData) => {
  const data = await apiRequest({
    method: "PUT",
    url: "/user/update-profile",
    data: userData,
  });

  return data;
};
