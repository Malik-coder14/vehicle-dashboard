function Card({ vehicle }) {
  return (
    <div className="card">
      <img src={vehicle.image} alt={vehicle.name} />
      <h3>{vehicle.name}</h3>
      <p>${vehicle.price}</p>
    </div>
  );
}

export default Card;