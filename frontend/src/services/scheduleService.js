import api from "./api";

export const createSchedule = async (data) => {
  const response = await api.post("/api/schedules", data);
  return response.data;
};

export const getSchedules = async () => {
  const response = await api.get("/api/schedules");
  return response.data;
};

export const getSchedule = async (id) => {
  const response = await api.get(`/api/schedules/${id}`);
  return response.data;
};

export const deleteSchedule = async (id) => {
  const response = await api.delete(`/api/schedules/${id}`);
  return response.data;
};

export const updateSchedule = async (
    id,
    data,
) => {

    const response =
        await api.put(
            `/api/schedules/${id}`,
            data
        );

    return response.data;

};