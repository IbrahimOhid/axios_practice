import { useState, useEffect } from "react";
import NewPost from "./NewPost";
import { api } from "../api/api";

const GetRequest = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editPost, setEditPost] = useState(null);

  const fetchGetPostData = async () => {
    try {
      setLoading(true);
      const response = await api.get("/posts");
      setPosts(response.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGetPostData();
  }, []);

  const handleEditPost = (updatePost) => setEditPost(updatePost);

  const handleDeletePost = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      const deletePost = posts.filter((post) => post.id !== postId);
      setPosts(deletePost);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="px-4 sm:px-6 lg:px-10 py-12 
bg-gradient-to-br from-[#020617] via-[#020024] to-[#1e1b4b] min-h-screen"
    >
      <h1
        className="text-3xl font-extrabold text-center 
bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-10"
      >
        Axios Example
      </h1>
      {/* New Post Form */}
      <NewPost
        posts={posts}
        setPosts={setPosts}
        editPost={editPost}
        setEditPost={setEditPost}
      />

      {/* Loading */}
      {loading && (
        <p className="text-center text-teal-600 font-semibold my-6">
          Loading posts...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-500 font-semibold my-6">
          {error.message}
        </p>
      )}

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
        {posts.map((post) => {
          const { id, title, body } = post;

          return (
            <article
              key={id}
              className="group bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col gap-3 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500 text-white text-sm font-bold rounded-full shadow">
                  {id}
                </span>

                <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-600 font-semibold">
                  Post
                </span>
              </div>

              {/* Title */}
              <h3 className="text-[15px] sm:text-base font-semibold text-gray-800 leading-snug line-clamp-2">
                {title}
              </h3>

              {/* Body */}
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
                {body}
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-2" />

              {/* Actions */}
              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => handleEditPost(post)}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold text-sm hover:opacity-90 transition cursor-pointer"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => handleDeletePost(id)}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 text-white font-semibold text-sm hover:opacity-90 transition cursor-pointer"
                >
                  🗑 Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default GetRequest;
