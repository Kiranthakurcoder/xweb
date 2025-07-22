


import { useEffect, useState } from "react";
import { FaCommentDots } from "react-icons/fa";

const BASE_URL = "https://xdb-arz5.onrender.com";

function Home() {
  const [posts, setPosts] = useState([]);
  const [commentInput, setCommentInput] = useState({});
  const [showPostForm, setShowPostForm] = useState(false);
  const [showInput, setShowInput] = useState({});
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const loadPosts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/admin/post`, {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (err) {
      console.error("Error loading posts", err);
    }
  };

  const handleLike = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/create/like/${id}`, {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        loadPosts();
      }
    } catch (err) {
      console.error("Error liking post", err);
    }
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
    setShowPostForm(false);
    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="max-w-xl mx-auto p-4  relative">
      <button
        onClick={() => setShowPostForm(true)}
        className="fixed bottom-4 right-4 bg-blue-600 mb-16 mr-5 sm:mr-86 sm:mb-10 text-white text-xl w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition duration-300 z-50"
      >
        +
      </button>

      {showPostForm && (
        <div className="fixed inset-0 backdrop-blur bg-opacity-50 flex items-center justify-center z-40">
          <form
            onSubmit={handlePost}
            className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md space-y-4"
          >
            <h2 className="text-xl font-bold">Create a Post</h2>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border p-2 rounded"
              rows="3"
              placeholder="What's happening?"
            />
            <input
              type="file"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setShowPostForm(false)}
                className="text-gray-500 hover:text-red-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
              >
                Post
              </button>
            </div>
          </form>
        </div>
      )}

      {posts.map((post) => (
        <div
          key={post._id}
          className="bg-white p-4  border-b border-gray-400 mb-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <img
              src={`${BASE_URL}/uploads/${post.user.profilepic}`}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="font-semibold capitalize">{post.user.name}</div>
              <div className="text-xs text-gray-400">
                {new Date(post.date).toLocaleString()}
              </div>
            </div>
          </div>

          <p className="mb-2 break-words">{post.content}</p>

          {post.image && (
            <div className="sm:flex sm:justify-center">
              <img
                src={`${BASE_URL}/uploads/${post.image}`}
                alt="Post"
                className="w-full sm:w-66 h-64 object-cover rounded-xl mb-2"
              />
            </div>
          )}

          <div className="flex gap-6 text-gray-600 mt-2">
            <button
              onClick={() => handleLike(post._id)}
              className="hover:text-red-500"
            >
              ❤️ Like ({post.likes.length})
            </button>
            <button
              onClick={() =>
                setShowInput({ ...showInput, [post._id]: !showInput[post._id] })
              }
              className="hover:text-blue-500 flex items-center gap-1"
            >
              <FaCommentDots /> Comment
            </button>
          </div>

          {showInput[post._id] && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Add a comment..."
                className="w-full border p-2 rounded"
                value={commentInput[post._id] || ""}
                onChange={(e) =>
                  setCommentInput({
                    ...commentInput,
                    [post._id]: e.target.value,
                  })
                }
              />
              <button
                onClick={() => handleComment(post._id)}
                className="bg-green-500 text-white px-3 py-1 mt-1 rounded"
              >
                Comment
              </button>
            </div>
          )}

          {post.comments?.map((comment, i) => (
            <div
              key={i}
              className="text-sm text-gray-800 bg-gray-100 px-3 py-1 rounded mt-2"
            >
              <strong>@{comment.user?.username || "user"}</strong>:{" "}
              {comment.text}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Home;

