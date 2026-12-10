import React, { useState } from "react";
import {
  FaHeart,
  FaEdit,
  FaTrash,
  FaImage,
  FaArrowLeft,
  FaCamera,
} from "react-icons/fa";
import { motion } from "framer-motion";

const BASE_URL = "https://xdb-arz5.onrender.com";

function XView({ profile, reload, logout }) {
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  // --- DP Change Function ---
  const handleProfilePic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Photo preview dikhane ke liye (optional)
    const previewUrl = URL.createObjectURL(file);
    // Yahan hum direct API call kar rahe hain
    const form = new FormData();
    form.append("image", file);

    try {
      await fetch(`${BASE_URL}/admin/upload`, {
        method: "POST",
        credentials: "include",
        body: form,
      });
      reload(); // Photo upload hote hi profile reload hogi
    } catch (error) {
      console.error("Error uploading DP", error);
      alert("DP update nahi ho payi, try again!");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim() && !imageFile) return;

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
    setPreviewImage(null);
    document.getElementById("postImage").value = "";
    reload();
  };

  const handleLike = async (id) => {
    await fetch(`${BASE_URL}/create/like/${id}`, { credentials: "include" });
    reload();
  };

  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/create/delete/${id}`, { credentials: "include" });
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

  return (
    <div className="max-w-2xl mx-auto border-x border-gray-200 dark:border-gray-800 min-h-screen bg-white dark:bg-black transition-colors duration-300">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center gap-6">
        <button
          onClick={() => window.history.back()}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition"
        >
          <FaArrowLeft className="dark:text-white text-lg" />
        </button>
        <div>
          <h2 className="text-xl font-bold capitalize text-gray-900 dark:text-white">
            {profile?.name || "Profile"}
          </h2>
          <p className="text-xs text-gray-500">
            {profile?.posts?.length || 0} Posts
          </p>
        </div>
      </div>

      {/* Cover / Banner Area */}
      <div className="h-32 sm:h-48 w-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900"></div>

      {/* Profile Info (DP and Details) */}
      <div className="px-4 pb-4 border-b border-gray-200 dark:border-gray-800 relative">
        <div className="flex justify-between items-end -mt-12 sm:-mt-16 mb-3">
          {/* DP Change Logic (Image + Camera Icon) */}
          <div
            className="relative group cursor-pointer"
            onClick={() => document.getElementById("dpInput").click()}
          >
            <img
              src={
                profile?.profilepic ||
                "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
              }
              alt="Profile"
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white dark:border-black bg-gray-200 relative z-10"
            />
            {/* Hover karne par Camera icon dikhega */}
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <FaCamera className="text-white text-2xl" />
            </div>
            <input
              type="file"
              id="dpInput"
              className="hidden"
              accept="image/*"
              onChange={handleProfilePic}
            />
          </div>

          {/* Edit Profile Button (Dikhne mein attractive) */}
          <button className="border border-gray-300 dark:border-gray-600 px-4 py-1.5 rounded-full text-sm font-bold text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            Edit Profile
          </button>
        </div>

        {/* Name & Username */}
        <div>
          <h2 className="text-2xl font-extrabold capitalize text-gray-900 dark:text-white flex items-center gap-2">
            {profile?.name || "User Name"}
          </h2>
          <p className="text-gray-500 text-sm mt-0.5">
            @{profile?.username || "username"}
          </p>
        </div>

        {/* Bio */}
        <p className="mt-3 text-[15px] leading-relaxed text-gray-800 dark:text-gray-200">
          Frontend Developer | React Enthusiast 🚀 <br />
          Building cool things for the web.
        </p>

        {/* Joined Date (Fake, attractive look ke liye) */}
        <div className="mt-3 text-gray-500 text-sm flex items-center gap-1">
          <span>📅 Joined November 2026</span>
        </div>
      </div>

      {/* Create Post Form */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <form onSubmit={handlePost} className="flex gap-3">
          <img
            src={
              profile?.profilepic ||
              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
            }
            className="w-10 h-10 rounded-full object-cover"
            alt="me"
          />
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What is happening?!"
              className="w-full bg-transparent resize-none focus:outline-none text-lg placeholder-gray-500 mt-1 text-gray-900 dark:text-white"
              rows="2"
            />

            {previewImage && (
              <div className="relative mt-2 mb-2 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-auto max-h-60 object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewImage(null);
                    setImageFile(null);
                    document.getElementById("postImage").value = "";
                  }}
                  className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 text-xs"
                >
                  {" "}
                  X{" "}
                </button>
              </div>
            )}

            <div className="flex justify-between items-center mt-2 border-t border-gray-100 dark:border-gray-800 pt-3">
              <label className="cursor-pointer text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-full transition">
                <FaImage className="text-xl" />
                <input
                  type="file"
                  id="postImage"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
              <button
                disabled={!content && !imageFile}
                className="bg-blue-500 text-white px-5 py-1.5 rounded-full font-bold hover:bg-blue-600 disabled:opacity-50 transition"
              >
                Post
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Posts Feed */}
      <div>
        {profile?.posts &&
          [...profile.posts].reverse().map((post) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors"
            >
              <div className="flex gap-3">
                <img
                  src={
                    profile?.profilepic ||
                    "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                  }
                  className="w-10 h-10 rounded-full object-cover"
                  alt="Profile"
                />

                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="font-bold capitalize text-gray-900 dark:text-white">
                      {profile?.name}
                    </span>
                    <span className="text-gray-500 text-sm truncate max-w-[80px] sm:max-w-full">
                      @{profile?.username || "user"}
                    </span>
                    <span className="text-gray-500 text-sm">
                      · {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>

                  {editingId === post._id ? (
                    <div className="mt-2">
                      <textarea
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                        className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg p-2 resize-none focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white"
                        rows="2"
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleEditSubmit(post._id)}
                          className="bg-black dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-full text-sm font-bold"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="border border-gray-300 dark:border-gray-700 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1 text-[15px] leading-relaxed break-words text-gray-800 dark:text-gray-200">
                      {post.content}
                    </p>
                  )}

                  {post.image && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-auto max-h-80 object-cover"
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between mt-3 max-w-md text-gray-500">
                    <button
                      onClick={() => handleLike(post._id)}
                      className="flex items-center gap-1.5 hover:text-red-500 group"
                    >
                      <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition">
                        <FaHeart
                          className={`${post.likes.includes(profile._id) ? "text-red-500" : ""}`}
                        />
                      </div>
                      <span>{post.likes.length}</span>
                    </button>

                    <button
                      onClick={() => {
                        setEditingId(post._id);
                        setEditingContent(post.content);
                      }}
                      className="flex items-center gap-1.5 hover:text-green-500 group"
                    >
                      <div className="p-2 rounded-full group-hover:bg-green-50 dark:group-hover:bg-green-900/20 transition">
                        <FaEdit />
                      </div>
                      <span>Edit</span>
                    </button>

                    <button
                      onClick={() => handleDelete(post._id)}
                      className="flex items-center gap-1.5 hover:text-red-500 group"
                    >
                      <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition">
                        <FaTrash />
                      </div>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
      </div>
    </div>
  );
}

export default XView;
