import Tarjeta from '../components/Tarjeta'
import SeccionPagos from '../components/SeccionPagos'

function Tienda({ agregar }) {
  return (
    <>
      <main className="tienda">
        <div className="caja-tienda max-nosotros">
          <Tarjeta id="moosh" imagen="imagenes/moosh.jpg" nombre="Mosh de Fresa" precio={90} agregar={agregar} />
          <Tarjeta id="pinguino" imagen="imagenes/pastel_pinguino.jpg" nombre="Chocolate" precio={60} agregar={agregar} />
          <Tarjeta id="polleron" imagen="imagenes/tortaPolleron.jpg" nombre="Torta de mora" precio={85} agregar={agregar} />
          <Tarjeta id="corazon" imagen="imagenes/tortaCorazon.jpg" nombre="Pastel Cherry" precio={120} agregar={agregar} />
          <Tarjeta id="hulk" imagen="imagenes/tortaHulk.jpg" nombre="Torta Ambiental" precio={280} agregar={agregar} />
          <Tarjeta id="panda" imagen="imagenes/tortaPanda.jpg" nombre="Torta Panda" precio={95} agregar={agregar} />
          <Tarjeta id="strawberry" imagen="imagenes/pastel_strawberry.jpg" nombre="Pastel Strawberry" precio={240} agregar={agregar} />
          <Tarjeta id="tramisu" imagen="imagenes/pastel_tramisu.jpg" nombre="Pastel Tramisu" precio={100} agregar={agregar} />
          <Tarjeta id="porcion" imagen="imagenes/porsionPastel.jpg" nombre="Primavera" precio={20} agregar={agregar} />
        </div>
      </main>

      <aside>
        <section className="redes caja"></section>
        <video id="video_dona" src="video/video1.mp4" autoPlay muted loop width="100%"></video>
        <img id="pastel_tramisu" src="imagenes/pastel_tramisu.jpg" alt="" width="100%" />
        <SeccionPagos />
      </aside>
    </>
  )
}

export default Tienda
