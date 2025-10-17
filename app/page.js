"use client";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";

import { getUsers, addUser, updateUser, deleteUser } from "../lib/function";

const Page = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const [datas, setDatas] = useState({
    name: "",
    email: "",
  });

  const [editingId, setEditingId] = useState(null);

  const queryClient = useQueryClient();

  // Mutation untuk menambah user
  const addMutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setDatas({ name: "", email: "" });
    },
    onError: () => {
      alert("Failed to add user");
    },
  });

  // Mutation untuk update user
  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setDatas({ name: "", email: "" });
      setEditingId(null);
    },
    onError: () => {
      alert("Failed to update user");
    },
  });

  // Mutation untuk delete user
  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: () => {
      alert("Failed to delete user");
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">Error fetching users</div>
      </div>
    );
  }

  const handleChange = (e) => {
    setDatas({ ...datas, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!datas.name || !datas.email) {
      alert("Please fill in all fields");
      return;
    }

    if (editingId) {
      // Update user
      updateMutation.mutate({ id: editingId, ...datas });
    } else {
      // Add new user
      addMutation.mutate(datas);
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setDatas({
      name: user.name,
      email: user.email,
    });
    // Scroll ke form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setDatas({ name: "", email: "" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Tanstack Query CRUD</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">{editingId ? "Edit User" : "Add New User"}</h2>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                id="name"
                value={datas.name}
                className="border border-gray-300 w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none"
                type="text"
                placeholder="Enter name"
                name="name"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                value={datas.email}
                className="border border-gray-300 w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none"
                type="email"
                placeholder="Enter email"
                name="email"
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-3">
              <Button disabled={addMutation.isPending || updateMutation.isPending} type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors">
                {editingId ? (updateMutation.isPending ? "Updating..." : "Update User") : addMutation.isPending ? "Adding..." : "Add User"}
              </Button>
              {editingId && (
                <Button type="button" onClick={handleCancelEdit} className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg transition-colors">
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </form>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-gray-700 to-gray-800 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">User List</h2>
          </div>
          <div className="p-6">
            {data?.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No users found. Add your first user above.</p>
            ) : (
              <div className="space-y-3">
                {data?.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div>
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleEdit(user)} className="bg-green-600 hover:bg-green-700">
                        Edit
                      </Button>
                      <Button onClick={() => handleDelete(user.id)} disabled={deleteMutation.isPending} className="bg-red-600 hover:bg-red-700">
                        {deleteMutation.isPending ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
