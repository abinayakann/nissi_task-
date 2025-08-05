// Get all users
export const getAllUsers = async () => {
  try {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    return data.users;
  } catch (err) {
    console.error('Error fetching users:', err);
  }
};

// Get single user by ID
export const getUserById = async (id) => {
  try {
    const res = await fetch(`https://dummyjson.com/users/${id}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Error fetching user by ID:', err);
  }
};