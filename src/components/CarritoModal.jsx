function CarritoModal({ carrito, acumular, modalAbierto, onCerrar, vaciar, finalizar }) {
  return (
    <div className={`mi-carrito${modalAbierto ? ' active' : ''}`}>
      <div className="contenido-carrito">
        <div className="cabecera">
          <i className="fa-solid fa-cart-shopping"></i>
          <p>Mi Carrito de Compras</p>
          <button className="cerrar" type="button" onClick={onCerrar}>
            <div className="line"></div>
            <div className="line"></div>
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="contenido-modal">
            <i className="fa-solid fa-cart-shopping"></i>
            <h3>Tu carrito está vacío</h3>
            <p>Añade productos para comenzar tu compra</p>
          </div>
        ) : (
          <div className="contenido-modal" style={{ opacity: 1, overflowY: 'auto' }}>
            {carrito.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid #eee'
                }}
              >
                <span style={{ flex: 1 }}>{item.nombre}</span>
                <span style={{ margin: '0 10px' }}>x{item.cantidad}</span>
                <span style={{ fontWeight: 'bold', color: 'brown' }}>
                  Bs {item.precio * item.cantidad}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="opciones">
          <div className="calcular">
            <h2>Total</h2>
            <p id="total">Bs {acumular}</p>
          </div>
          <button id="vaciar-carrito" type="button" onClick={vaciar}>
            Vaciar Carrito
          </button>
          <button id="finalizar-compra" type="button" onClick={finalizar}>
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  )
}

export default CarritoModal
