function Card({ judul, deskripsi }) {
  return (
    <div style={{ border: "1px solid gray", padding: "1rem", borderRadius: "8px", marginTop: "1rem" }}>
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </div>
  )
}

export default Card