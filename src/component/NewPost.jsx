import { useEffect, useState } from "react";
import { api } from "../api/api";

const NewPost = ({ posts, setPosts, editPost, setEditPost }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("Title and Body are required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (!editPost) {
        {
          const response = await api.post("/posts", {
            title,
            body,
            userId: 1,
          });

          setPosts([...posts, response.data]);
        }
      } else {
        const response = await api.put(`/posts/${editPost.id}`, {
          title,
          body,
          userId: 1,
        });

        setPosts(
          posts.map((post) => (post.id === editPost.id ? response.data : post)),
        );

        setEditPost(null); 
      }

      setTitle("");
      setBody("");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setBody(editPost.body);
    }
  }, [editPost]);

  return (
    <section>
      <form onSubmit={handleSubmit} className=" mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Title */}
          <input
            type="text"
            placeholder="Add Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full md:flex-1 p-3 bg-gray-100 placeholder-gray-600 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          {/* Body */}
          <input
            type="text"
            placeholder="Add Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full md:flex-1 p-3 bg-gray-100 placeholder-gray-600 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full md:w-auto px-6 py-3 text-white font-semibold rounded-lg transition duration-300 cursor-pointer ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-teal-500 hover:bg-teal-600"
            }`}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mt-3 text-center">{error}</p>
        )}
      </form>
    </section>
  );
};

export default NewPost;
