function Tarjeta({ id, imagen, nombre, precio, agregar }) {
  return (
    <div className="tarjeta">
      <figure>
        <img src={imagen} alt="" width="100%" />
        <figcaption>{nombre}</figcaption>
      </figure>
      <div className="compra">
        <div className="precio">Bs {precio}</div>
        <button
          className="agregar"
          onClick={() => agregar({ id, nombre, precio })}
        >
          AGREGAR <i className="fa-solid fa-cart-shopping"></i>
        </button>
      </div>
    </div>
  )
}

export default Tarjeta
