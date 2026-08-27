/** Placa de un proyecto: el nombre en condensada, sin imagen. */
export default function Marca({ wordmark }) {
  return (
    <div className="marca">
      <span className="marca-txt">{wordmark}</span>
    </div>
  );
}
