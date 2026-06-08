import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CarritoModal from './components/CarritoModal'
import Inicio from './pages/Inicio'
import Nosotros from './pages/Nosotros'
import Tienda from './pages/Tienda'
import Contactos from './pages/Contactos'

function App() {
  const [carrito, setCarrito] = useState([])
  const [modalAbierto, setModalAbierto] = useState(false)

  function agregar(producto) {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === producto.id)
      if (existe) {
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  function eliminar(id) {
    setCarrito(prev => prev.filter(item => item.id !== id))
  }

  function incrementar(id) {
    setCarrito(prev => prev.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    ))
  }

  function decrementar(id) {
    setCarrito(prev =>
      prev
        .map(item => item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item)
        .filter(item => item.cantidad > 0)
    )
  }

  function vaciar() {
    setCarrito([])
  }

  function finalizar() {
    if (carrito.length === 0) {
      alert('NO REALIZO NINGUNA COMPRA')
    } else {
      alert('Gracias por su compra')
      setCarrito([])
      setModalAbierto(false)
    }
  }

  const contador = carrito.length
  const acumular = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0)

  return (
    <BrowserRouter>
      <Header contador={contador} onAbrirCarrito={() => setModalAbierto(true)} />
      <CarritoModal
        carrito={carrito}
        acumular={acumular}
        modalAbierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        vaciar={vaciar}
        eliminar={eliminar}
        incrementar={incrementar}
        decrementar={decrementar}
        finalizar={finalizar}
      />
      <Routes>
        <Route path="/" element={<Inicio agregar={agregar} carrito={carrito} />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/tienda" element={<Tienda agregar={agregar} carrito={carrito} />} />
        <Route path="/contactos" element={<Contactos />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
