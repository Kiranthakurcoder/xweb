


import React, { useState } from "react";
import { FaHeart, FaEdit, FaTrash } from "react-icons/fa";

const BASE_URL = "https://xdb-arz5.onrender.com";

function XView({ profile, reload, logout }) {
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  const handlePost = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("content", content);
    if (imageFile) form.append("image", imageFile);

    await fetch(`${BASE_URL}/create/post`, {
      method: "POST",
      credentials: "include",
      body: form,
    });

    setContent("");
    setImageFile(null);
    document.getElementById("postImage").value = "";
    reload();
  };

  const handleLike = async (id) => {
    await fetch(`${BASE_URL}/create/like/${id}`, {
      credentials: "include",
    });
    reload();
  };

  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/create/delete/${id}`, {
      credentials: "include",
    });
    reload();
  };

  const handleEditSubmit = async (id) => {
    await fetch(`${BASE_URL}/create/update/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ content: editingContent }),
    });
    setEditingId(null);
    setEditingContent("");
    reload();
  };

  const handleProfilePic = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const form = new FormData();
      form.append("images", file);
      await fetch(`${BASE_URL}/admin/upload`, {
        method: "POST",
        credentials: "include",
        body: form,
      });
      reload();
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={`${BASE_URL}/uploads/${profile.profilepic}`}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover cursor-pointer border-2 border-gray-300 hover:border-blue-500"
            onClick={() => document.getElementById("profilePicInput").click()}
          />
          <input
            type="file"
            id="profilePicInput"
            onChange={handleProfilePic}
            className="hidden"
          />
          <div className="flex gap-1">
            <h2 className="font-bold tracking-normal capitalize">
              {profile.name}
            </h2>
            <p className="text-sm text-gray-500">@{profile.username}</p>
          </div>
        </div>

        <form
          onSubmit={handlePost}
          className="bg-white p-4 rounded-xl shadow mb-6 space-y-2"
        >
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            className="w-full border rounded p-2 resize-none"
            rows="2"
          />
          <input
            type="file"
            id="postImage"
            onChange={(e) => setImageFile(e.target.files[0])}
          />
          <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
            Post
          </button>
        </form>

        {[...profile.posts].reverse().map((post) => (
          <div key={post._id} className="bg-white p-4 rounded-xl shadow mb-4">
            <div className="flex items-center gap-2 mb-2">
              <img
                src={`${BASE_URL}/uploads/${profile.profilepic}`}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold capitalize">{profile.name}</div>
                <div className="text-xs text-gray-400">
                  {new Date(post.date).toLocaleString()}
                </div>
              </div>
            </div>

            {editingId === post._id ? (
              <>
                <textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                  className="w-full border rounded p-2 resize-none"
                  rows="2"
                />
                <button
                  onClick={() => handleEditSubmit(post._id)}
                  className="mt-2 text-green-600"
                >
                  ✅ Save
                </button>
              </>
            ) : (
              <>
                <p className="mb-2 break-words">{post.content}</p>

                {post.image && (
                  <div className="sm:flex sm:justify-center">
                    <img
                      src={`${BASE_URL}/uploads/${post.image}`}
                      alt="Post"
                      className="w-full sm:w-55 rounded-xl mb-2"
                    />
                  </div>
                )}
                <div className="flex gap-4 text-gray-500">
                  <button onClick={() => handleLike(post._id)}>
                    <FaHeart
                      className={`inline ${
                        post.likes.includes(profile._id)
                          ? "text-red-500"
                          : "hover:text-red-500"
                      }`}
                    />{" "}
                    ({post.likes.length})
                  </button>
                  <button
                    onClick={() => {
                      setEditingId(post._id);
                      setEditingContent(post.content);
                    }}
                  >
                    <FaEdit className="inline hover:text-green-500" /> Edit
                  </button>
                  <button onClick={() => handleDelete(post._id)}>
                    <FaTrash className="inline hover:text-red-500" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default XView;

