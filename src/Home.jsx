import { useEffect, useState } from "react";
import { FaHeart, FaRegComment, FaImage } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom"; // 1. Import kiya

const BASE_URL = "https://xdb-arz5.onrender.com";

function Home() {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("cachedPosts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  const [loading, setLoading] = useState(false);
  const [commentInput, setCommentInput] = useState({});
  const [showPostForm, setShowPostForm] = useState(false);
  const [showInput, setShowInput] = useState({});
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const location = useLocation(); // 2. Hook use kiya

  const loadPosts = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/admin/post`, {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts);
        localStorage.setItem("cachedPosts", JSON.stringify(data.posts));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    await fetch(`${BASE_URL}/create/like/${id}`, { credentials: "include" });
    loadPosts();
  };

  const handleComment = async (postId) => {
    const text = commentInput[postId];
    if (!text) return;
    await fetch(`${BASE_URL}/create/comment/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ text }),
    });
    setCommentInput({ ...commentInput, [postId]: "" });
    loadPosts();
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
    setShowPostForm(false);
    loadPosts();
  };

  // 3. useEffect update kiya
  useEffect(() => {
    if (posts.length === 0) {
      loadPosts(true);
    } else {
      loadPosts(false);
    }
  }, [location.pathname]);

  const PostSkeleton = () => (
    <div className="p-4 border-b border-gray-200 dark:border-gray-800 animate-pulse">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/5 mb-2"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen border-x border-gray-200 dark:border-gray-800 bg-white dark:bg-black pb-20 transition-colors">
      <button
        onClick={() => setShowPostForm(true)}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 bg-blue-500 text-white text-3xl font-light w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300 z-50"
      >
        +
      </button>

      <AnimatePresence>
        {showPostForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={handlePost}
              className="bg-white dark:bg-gray-900 w-full max-w-lg p-5 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800"
            >
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Create Post
              </h2>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-transparent text-lg resize-none focus:outline-none placeholder-gray-400 text-gray-900 dark:text-white"
                rows="4"
                placeholder="What's happening?"
              />

              {previewImage && (
                <div className="relative mt-2 mb-2 rounded-xl overflow-hidden">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-full max-h-60 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewImage(null);
                      setImageFile(null);
                    }}
                    className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 text-xs"
                  >
                    X
                  </button>
                </div>
              )}

              <div className="flex justify-between items-center mt-4 border-t border-gray-200 dark:border-gray-800 pt-3">
                <label className="cursor-pointer text-blue-500 p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/30">
                  <FaImage className="text-xl" />
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPostForm(false)}
                    className="px-4 py-1.5 rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!content && !imageFile}
                    className="bg-blue-500 text-white px-5 py-1.5 rounded-full font-bold hover:bg-blue-600 disabled:opacity-50"
                  >
                    Post
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <div>
        {loading && posts.length === 0 ? (
          <>
            <PostSkeleton />
            <PostSkeleton />
          </>
        ) : (
          posts.map((post) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors cursor-pointer"
            >
              <div className="flex gap-3">
                <img
                  src={
                    post.user?.profilepic ||
                    "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                  }
                  className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                  alt="Profile"
                />

                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="font-bold capitalize text-gray-900 dark:text-white">
                      {post.user?.name || "User"}
                    </span>
                    <span className="text-gray-500 text-sm truncate max-w-[80px] sm:max-w-full">
                      @{post.user?.username || "user"}
                    </span>
                    <span className="text-gray-500 text-sm">
                      · {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="mt-1 text-[15px] leading-relaxed break-words text-gray-800 dark:text-gray-200">
                    {post.content}
                  </p>

                  {post.image && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-auto max-h-[400px] object-cover hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-6 mt-3 text-gray-500">
                    <button
                      onClick={() => handleLike(post._id)}
                      className="flex items-center gap-2 hover:text-red-500 group transition-colors"
                    >
                      <div className="p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition">
                        <FaHeart
                          className={`${post.likes?.includes(post.user?._id) ? "text-red-500" : ""}`}
                        />
                      </div>
                      <span>{post.likes?.length || 0}</span>
                    </button>
                    <button
                      onClick={() =>
                        setShowInput({
                          ...showInput,
                          [post._id]: !showInput[post._id],
                        })
                      }
                      className="flex items-center gap-2 hover:text-blue-500 group transition-colors"
                    >
                      <div className="p-2 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition">
                        <FaRegComment />
                      </div>
                      <span>{post.comments?.length || 0}</span>
                    </button>
                  </div>

                  <AnimatePresence>
                    {showInput[post._id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 flex gap-2 overflow-hidden"
                      >
                        <input
                          type="text"
                          placeholder="Post your reply"
                          className="flex-1 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-gray-900 dark:text-white"
                          value={commentInput[post._id] || ""}
                          onChange={(e) =>
                            setCommentInput({
                              ...commentInput,
                              [post._id]: e.target.value,
                            })
                          }
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleComment(post._id)
                          }
                        />
                        <button
                          onClick={() => handleComment(post._id)}
                          className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-blue-600 transition"
                        >
                          Reply
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {post.comments?.map((comment, i) => (
                    <div key={i} className="mt-3 flex gap-2 pl-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex-shrink-0" />
                      <div className="bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-2xl rounded-tl-none w-full border border-gray-200 dark:border-gray-800">
                        <p className="text-xs font-bold capitalize text-gray-900 dark:text-gray-100">
                          {comment.user?.name || "User"}{" "}
                          <span className="text-gray-500 font-normal">
                            @{comment.user?.username || "user"}
                          </span>
                        </p>
                        <p className="text-sm mt-0.5 text-gray-800 dark:text-gray-200">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
