function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-6">

      <div className="mb-4">
        {title}
      </div>

      {children}

    </div>
  );
}

export default Card;