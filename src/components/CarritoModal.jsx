function CarritoModal({ carrito, acumular, modalAbierto, onCerrar, vaciar, eliminar, incrementar, decrementar, finalizar }) {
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
          <div style={{ overflowY: 'auto', flex: 1, padding: '10px' }}>
            {carrito.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px',
                  marginBottom: '8px',
                  borderRadius: '8px',
                  boxShadow: '0 1px 6px rgba(0,0,0,0.12)',
                  backgroundColor: '#fff'
                }}
              >
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  style={{ width: '65px', height: '65px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 'bold', fontSize: '14px', color: '#4f2d34' }}>{item.nombre}</p>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'brown', fontWeight: 'bold' }}>
                    Bs {item.precio * item.cantidad}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                    <button
                      onClick={() => decrementar(item.id)}
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid #ccc', background: '#f5f5f5', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', lineHeight: 1 }}
                    >−</button>
                    <span style={{ fontWeight: 'bold', minWidth: '16px', textAlign: 'center' }}>{item.cantidad}</span>
                    <button
                      onClick={() => incrementar(item.id)}
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid #ccc', background: '#f5f5f5', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', lineHeight: 1 }}
                    >+</button>
                  </div>
                </div>
                <button
                  onClick={() => eliminar(item.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaa', fontSize: '16px', padding: '0', alignSelf: 'flex-start' }}
                  title="Eliminar"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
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
