import { useState } from "react";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  const addPost = (post) => {
    setPosts([...posts, { ...post, id: Date.now() }]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Content Creators Blog Manager</h1>

      <BlogForm addPost={addPost} />

      <input
        type="text"
        placeholder="Search Blog..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <BlogList
        posts={filteredPosts}
        deletePost={deletePost}
        viewPost={setSelectedPost}
      />

      {selectedPost && <BlogDetail post={selectedPost} />}
    </div>
  );
}

export default App;