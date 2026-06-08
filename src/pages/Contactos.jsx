import SeccionPagos from '../components/SeccionPagos'

function Contactos() {
  return (
    <>
      <main className="contactos">
        <div className="caja-contactos max-nosotros">
          <div className="mapa">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d804.1967535690432!2d-68.13182738747668!3d-16.50457726523803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915f207ad2aeca49%3A0x8a57920f1aed7e08!2sPlaza%20del%20Estudiante!5e0!3m2!1ses-419!2sbo!4v1764406288089!5m2!1ses-419!2sbo"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Pastelería Luigi"
            ></iframe>
          </div>
          <div className="direcciones">
            <div className="box-direccion">
              <img src="imagenes/pasteleria1.jpg" alt="" className="imagen-sucursal" />
              <h3 className="grande">Centro histórico</h3>
              <p>Pastelería Luigi – Sucursal Centro
                Calle Comercio 145, entre Yanacocha y Socabaya, Edif. Miraflores, local 3
                La Paz, Bolivia</p>
            </div>
            <div className="box-direccion">
              <img src="imagenes/pasteleria2.jpg" alt="" className="imagen-sucursal" />
              <h3 className="grande">Zona Sur (Calacoto)</h3>
              <p>Pastelería Luigi – Sucursal Calacoto
                Av. Montenegro 789, esquina Calle 18 de Calacoto, Galería La Estación
                La Paz, Bolivia</p>
            </div>
            <div className="box-direccion">
              <img src="imagenes/pasteleria3.jpg" alt="" className="imagen-sucursal" />
              <h3 className="grande">Sopocachi</h3>
              <p>Pastelería Luigi – Sucursal Sopocachi
                Av. 20 de Octubre 1021, entre Campos y Belisario Salinas, frente a la Plaza Abaroa
                La Paz, Bolivia</p>
            </div>
          </div>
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

export default Contactos
