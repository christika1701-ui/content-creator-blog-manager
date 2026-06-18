function BlogList({ posts, deletePost, viewPost }) {
  return (
    <div>
      {posts.map((post) => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>Status: {post.status}</p>

          <button onClick={() => viewPost(post)}>
            View
          </button>

          <button onClick={() => deletePost(post.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default BlogList;