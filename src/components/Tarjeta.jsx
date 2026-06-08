function Tarjeta({ id, imagen, nombre, precio, agregar, carrito = [] }) {
  const estaEnCarrito = carrito.some(item => item.id === id)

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
          onClick={() => agregar({ id, nombre, precio, imagen })}
          style={{ backgroundColor: estaEnCarrito ? '#16a34a' : '' }}
        >
          {estaEnCarrito ? 'AGREGADO' : 'AGREGAR'} <i className={`fa-solid ${estaEnCarrito ? 'fa-check' : 'fa-cart-shopping'}`}></i>
        </button>
      </div>
    </div>
  )
}

export default Tarjeta
