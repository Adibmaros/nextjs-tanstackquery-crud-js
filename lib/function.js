const getUsers = async () => {
  try {
    const res = await fetch("/api/users");
    return res.json();
  } catch (error) {
    alert("Failed to fetch users");
  }
};

const addUser = async (data) => {
  try {
    const res = await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return res.json();
  } catch (error) {
    alert("Failed to add user");
  }
};

// Fungsi untuk update user
const updateUser = async ({ id, ...userData }) => {
  const response = await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  return response.json();
};

// Fungsi untuk delete user
const deleteUser = async (id) => {
  const response = await fetch(`/api/users/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }

  return response.json();
};

export { getUsers, addUser, updateUser, deleteUser };
