import axios from "axios";

const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:8080/api";

const api = axios.create({
    baseURL: `${API_URL}/applications`
});

api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

const ApplicationService = {

    getAllApplications() {
        return api.get("");
    },

    getApplicationById(id) {
        return api.get(`/${id}`);
    },

    addApplication(application) {
        return api.post("", application);
    },

    updateApplication(id, application) {
        return api.put(`/${id}`, application);
    },

    deleteApplication(id) {
        return api.delete(`/${id}`);
    },

    getPaginatedApplications(params) {
        return api.get("/paginated", { params });
    }
};

export default ApplicationService;