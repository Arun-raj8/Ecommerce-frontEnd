export const CheckToken = () => {
  return localStorage.getItem('token') ? true : false;
};
