// // frontend helpers to read logged-in user

// export const getUser = () => {
//   const user = localStorage.getItem("user");
//   return user ? JSON.parse(user) : null;
// };

// export const isAdmin = () => getUser()?.role === "admin";
// export const isStaff = () => getUser()?.role === "staff";





// export const getUser = () => {
//   try {
//     const user = localStorage.getItem("user");
//     return user ? JSON.parse(user) : null;
//   } catch {
//     return null;
//   }
// };

// export const isAdmin = () => {
//   const user = getUser();
//   return user && user.role === "ADMIN";
// };

// export const isStaff = () => {
//   const user = getUser();
//   return user && user.role === "STAFF";
// };




export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const isAdmin = () => {
  const user = getUser();
  return user?.role?.toLowerCase() === "admin";
};

export const isStaff = () => {
  const user = getUser();
  return user?.role?.toLowerCase() === "staff";
};
