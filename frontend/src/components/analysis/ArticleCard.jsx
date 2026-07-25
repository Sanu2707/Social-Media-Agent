function ArticleCard({ article }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>{article.title}</h2>

      <p>
        <strong>Author:</strong>{" "}
        {article.author || "Unknown"}
      </p>

      <p>
        <strong>Published:</strong>{" "}
        {article.publish_date || "Unknown"}
      </p>

      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: "100%",
            maxHeight: "400px",
            objectFit: "cover",
            borderRadius: "10px",
            margin: "15px 0",
          }}
        />
      )}

      <p>{article.content}</p>
    </div>
  );
}

export default ArticleCard;