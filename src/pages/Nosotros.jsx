import SeccionPagos from '../components/SeccionPagos'

function Nosotros() {
  return (
    <>
      <main className="nosotros">
        <section className="img-nosotros">
          <img src="imagenes/pastel_pinguino.jpg" alt="" />
        </section>
        <h1>Nuestra historia</h1>
        <section className="historia max-nosotros">
          <div className="nosotros-texto">
            <p>Luigi llegó al barrio con una libreta de recetas manchada de café y la certeza de que el buen pan dulzón cura días grises. Abrió su pastelería en un local estrecho, con mosaicos gastados y una ventana que olía a mantequilla. El primer horno encendió de madrugada y, cuando salió el sol, ya había una fila tímida atraída por los croissants que crujían como hojas secas.</p>
            <p>No todo fue azúcar glas. La nevera se averió la semana inaugural, una hornada completa se quemó por un descuido y el alquiler parecía una cuesta empinada. Luigi, testarudo y amable, aprendió a leer el horno como se lee un reloj y a medir la paciencia en gramos. Entre ensayo y error, encontró el punto exacto en su cheesecake de limón y la crema pastelera que brillaba sin trucos.</p>
          </div>
          <div className="nosotros-texto">
            <p>La gente adoptó la pastelería como si fuera una plaza pequeña. Allí se celebraban ascensos con milhojas, se curaban rupturas con brownies tibios y se tejían amistades entre migas de brioche. Luigi reconocía a los clientes por su dulce favorito: a Martina le guardaba un cannoli extra relleno en el momento; a don Ernesto, un babá al ron con menos siesta de almíbar.</p>
            <p>Con los años, la vitrina empezó a hablar de estaciones: higos en septiembre, castañas en noviembre, fresas tímidas en primavera. Llegó una mesa comunal donde las cucharas sonaban como campanitas, y un curso de masas donde las manos aprendían que el hojaldre respira. La fachada se pintó de verde oliva, pero el corazón quedó igual: masa, mantequilla y tiempo.</p>
          </div>
          <div className="nosotros-texto">
            <p>Hoy, Pastelería Luigi es un lugar donde el reloj parece servir al horno, no al revés. Luigi, canas de azúcar y sonrisa de horno abierto, sigue pesando la harina con una balanza antigua y una precisión nueva. En cada bocado se guarda su promesa inicial: que la tradición no es un museo, sino un aroma que vuelve a casa cada mañana.</p>
            <hr />
            <p className="grande"><i>"Nuestro proposito es ser parte de la alegria en tu mesa"</i></p>
          </div>
        </section>

        <section className="equipo max-nosotros">
          <h1>Nuestros chef pasteleros</h1>
          <div className="chef-pastel">
            <div className="personal">
              <div className="img-person">
                <img src="imagenes/chef1.jpg" alt="" />
              </div>
              <div className="persona-describ">
                <h3 className="grande">Carlos Saucedo</h3>
                <p>10 años de experiencia endulzando tu vida.</p>
              </div>
            </div>
            <div className="personal">
              <div className="img-person">
                <img src="imagenes/chef2.jpg" alt="" />
              </div>
              <div className="persona-describ">
                <h3 className="grande">Alejandra Valverde</h3>
                <p>Con sus 2 años de experience demostro que los años de experiencia solo son números</p>
              </div>
            </div>
            <div className="personal">
              <div className="img-person">
                <img src="imagenes/chef3.jpg" alt="" />
              </div>
              <div className="persona-describ">
                <h3 className="grande">Miguel Salvatierra</h3>
                <p>Con sus 5 años de experiencia a logrado consolidarse en esta profesion.</p>
              </div>
            </div>
          </div>
        </section>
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

export default Nosotros
