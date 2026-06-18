function BlogDetail({ post }) {
  return (
    <div className="detail">
      <h2>{post.title}</h2>

      <p>
        <strong>Status:</strong> {post.status}
      </p>

      <p>{post.content}</p>
    </div>
  );
}

export default BlogDetail;