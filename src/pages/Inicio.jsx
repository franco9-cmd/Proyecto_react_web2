import { Link } from 'react-router-dom'
import Tarjeta from '../components/Tarjeta'
import SeccionPagos from '../components/SeccionPagos'

function Inicio({ agregar, carrito }) {
  return (
    <>
      <div
        id="carouselExampleCaptions"
        className="carousel slide tamaño"
        data-bs-ride="carousel"
        style={{ paddingTop: '50px' }}
      >
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner w-100">
          <div className="carousel-item active w-100">
            <img src="imagenes/pastel_tramisu.jpg" className="d-block w-100" alt="" />
          </div>
          <div className="carousel-item">
            <img src="imagenes/pastel_strawberry.jpg" className="d-block w-100" alt="" />
          </div>
          <div className="carousel-item">
            <img src="imagenes/pastel_pinguino.jpg" className="d-block w-100" alt="" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <main>
        <section className="especiales caja">
          <h1 className="letra">Nuestros especiales del mes</h1>
          <div className="row-especiales">
            <Tarjeta id="moosh" imagen="imagenes/moosh.jpg" nombre="Mosh de Fresa" precio={90} agregar={agregar} carrito={carrito} />
            <Tarjeta id="pinguino" imagen="imagenes/pastel_pinguino.jpg" nombre="Pastel de chocolate" precio={60} agregar={agregar} carrito={carrito} />
            <Tarjeta id="corazon" imagen="imagenes/tortaCorazon.jpg" nombre="Pastel cherry" precio={120} agregar={agregar} carrito={carrito} />
          </div>
          <Link to="/tienda" id="ordenar">ORDENAR EN LINEA</Link>
        </section>

        <section className="describcion caja">
          <div className="describcion-row">
            <h1 className="letra izquierda">
              Endulzamos tus momentos mas especiales <hr />
            </h1>
            <div className="texto">
              <p>En cada detalle y sabor, ponemos el corazón para que tus momentos especiales sean aún más dulces. Nos apasiona crear experiencias únicas, llenas de calidad y dedicación, porque sabemos que cada celebración merece lo mejor. </p>
              <p>Confía en nosotros para endulzar tus recuerdos más importantes. Te acompañamos en cada paso, ofreciendo productos frescos y personalizados que harán que tus momentos sean inolvidables. ¡Permítenos ser parte de tu felicidad! </p>
            </div>
          </div>
          <div className="img-video">
            <img src="imagenes/pastel_tramisu.jpg" alt="" width="100%" />
            <video src="video/video2.mp4" width="100%" autoPlay muted loop playsInline></video>
          </div>
        </section>

        <section className="preferencias caja">
          <div className="preferencias-texto">
            <h1 className="letra izquierda">Los mas buscados</h1>
            <p>Eleva tu dia con el pan y pasteles favoritos de nuestros invitados</p>
            <Link to="/tienda" id="visitar">VISITAR TIENDA</Link>
          </div>
          <div className="preferencias-productos">
            <Tarjeta id="pinguino" imagen="imagenes/pastel_pinguino.jpg" nombre="Chocolate" precio={90} agregar={agregar} carrito={carrito} />
            <Tarjeta id="strawberry" imagen="imagenes/pastel_strawberry.jpg" nombre="Pastel Strawberry" precio={240} agregar={agregar} carrito={carrito} />
            <Tarjeta id="tramisu" imagen="imagenes/pastel_tramisu.jpg" nombre="Pastel Tramisu" precio={100} agregar={agregar} carrito={carrito} />
            <Tarjeta id="porcion" imagen="imagenes/porsionPastel.jpg" nombre="Primavera" precio={20} agregar={agregar} carrito={carrito} />
            <Tarjeta id="corazon" imagen="imagenes/tortaCorazon.jpg" nombre="Pastel de Fresa" precio={120} agregar={agregar} carrito={carrito} />
            <Tarjeta id="hulk" imagen="imagenes/tortaHulk.jpg" nombre="Torta ambiental" precio={280} agregar={agregar} carrito={carrito} />
          </div>
          <Link to="/tienda" id="conocer">CONOCELOS A TODOS</Link>
        </section>
      </main>

      <aside>
        <section className="redes caja">
          <h1 className="letra">#Eleva tu dia</h1>
          <p>Siguenos en redes sociales y se parte de nuestra comunidad</p>
        </section>
        <video id="video_dona" src="video/video1.mp4" autoPlay muted loop width="100%"></video>
        <img id="pastel_tramisu" src="imagenes/pastel_tramisu.jpg" alt="" width="100%" />
        <SeccionPagos />
      </aside>
    </>
  )
}

export default Inicio
