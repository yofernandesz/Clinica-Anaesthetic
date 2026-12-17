function MessageBox({ texto }) {
  return (
    <div style={{
      marginTop: "10px",
      padding: "10px",
      backgroundColor: "#f0f0f0",
      borderRadius: "8px",
      color: "#333",
      textAlign: "center"
    }}>
      {texto}
    </div>
  );
}

export default MessageBox;
