export const pipSetAccessToken = (token) => {
    if (!token) return;
    localStorage.setItem("cti-user-token", token);
};

export const pipGetAccessToken = () => {
    return localStorage.getItem("cti-user-token");
};