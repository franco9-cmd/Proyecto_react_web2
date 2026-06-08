import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header({ contador, onAbrirCarrito }) {
  const [menuActivo, setMenuActivo] = useState(false)
  const [formActivo, setFormActivo] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const form = event.target
    var campoNombre = form.nombre.value.trim()
    var campoTel = form.telefono.value.trim()
    var campoCorreo = form.correo.value.trim()

    var regNombre = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(\s[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)+$/
    var regTel = /^[67][0-9]{7}$/
    var regCorreo = /^[a-zA-Z0-9._-]{3,}@[a-z]{3,}\.[a-z]{2,}$/

    var errores = []

    if (!campoNombre || !regNombre.test(campoNombre)) {
      errores.push('• Nombre: Debe contener nombre y apellido(s) con formato correcto (Ej: Juan Pérez)')
    }
    if (!campoTel || !regTel.test(campoTel)) {
      errores.push('• Teléfono: Debe empezar en 6 o 7 y tener exactamente 8 números')
    }
    if (!campoCorreo || !regCorreo.test(campoCorreo)) {
      errores.push('• Correo: Formato incorrecto (Ej: usuario@gmail.com)')
    }

    if (errores.length > 0) {
      alert('Por favor corrige los siguientes errores:\n\n' + errores.join('\n'))
    } else {
      alert('¡Formulario correcto! Enviando...')
      form.reset()
      setFormActivo(false)
    }
  }

  return (
    <header className="contenedor fixed-top">
      <div className="contenido caja">
        <button className="hamburguesa" type="button" onClick={() => setMenuActivo(!menuActivo)}>
          &#9776;
        </button>
        <div className="logo">
          <h1 className="letra">Luigi</h1>
        </div>

        <div className="elementos-nav">
          <ul className={`elementos${menuActivo ? ' active' : ''}`}>
            <li className="paginas"><Link to="/" className="links">Inicio</Link></li>
            <li className="paginas"><Link to="/nosotros" className="links">Nosostros</Link></li>
            <li className="paginas"><Link to="/tienda" className="links">Tienda</Link></li>
            <li className="paginas"><Link to="/contactos" className="links">Contactos</Link></li>
          </ul>
        </div>

        <div className="compras">
          <div className="inicio">
            <button className="paginas links" id="log-inicio" onClick={() => setFormActivo(!formActivo)}>
              <i className="fa-solid fa-user"></i>
            </button>
            <div className={`formulario${formActivo ? ' active' : ''}`}>
              <p>Ingrese sus datos</p>
              <p>Nombre, telefono, correo</p>
              <form id="miformulario" onSubmit={handleSubmit}>
                <label htmlFor="nombre" id="nombre"></label>
                <input type="text" name="nombre" placeholder="🧑🏻" /><br />
                <label htmlFor="telefono" id="telefono"></label>
                <input type="text" name="telefono" placeholder="📞" /><br />
                <label htmlFor="correo"></label>
                <input type="email" name="correo" id="correo" placeholder="@" /><br />
                <button type="submit" id="enviar">Enviar</button>
              </form>
            </div>
          </div>
          <div className="mis-compras">
            <button className="carrito" id="carrito" onClick={onAbrirCarrito}>
              <i className="fa-solid fa-cart-shopping"></i>
              <div className="notificacion" id="cuenta">{contador}</div>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
