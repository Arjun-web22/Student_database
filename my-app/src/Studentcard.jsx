function StudentCard({ name, course, onDelete }) {
  return (
    <div style={{ 
      border: "1px solid #ddd", 
      padding: "15px", 
      borderRadius: "10px", 
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)", 
      textAlign: "center", 
      background: "white" 
    }}>
      <h3>{name}</h3>
      <p style={{ marginBottom: "10px" }}>Course: {course}</p>
      <button 
        onClick={onDelete}
        style={{
          padding: "5px 10px",
          background: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default StudentCard;
