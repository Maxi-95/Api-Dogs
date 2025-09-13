import s from "./Landing.module.css";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className={s.figura}>
      <div>
        <h3 className={s.alumno}>Alumno:</h3>
        <h1 className={s.nombre}>Maximiliano Fonseca</h1>
        <p className={s.texto}>
          Este es un proyecto relacionado con las recetas de una variedad de
          comidas para el bootcamp soyHenry.
        </p>
      </div>
      <div>
        <button className={s.boton}>
          <Link to={"/home"} style={{ textDecoration: "none", color: "white" }}>
            <h1>Inicio</h1>
          </Link>
        </button>
      </div>
    </div>
  );
}

export default Landing;
