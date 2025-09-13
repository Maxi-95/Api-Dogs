import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDogs } from "../../Redux/Actions/actions";
import Card from "../../Components/Card/Card"; // Asegúrate de que la ruta sea correcta
import "./Home.module.css"; // O el archivo de estilos que uses

const Home = () => {
  const dispatch = useDispatch();
  const dogs = useSelector((state) => state.dogs);
  const loading = useSelector((state) => state.loading);
  const error = useSelector((state) => state.error);
  const orden = "orden";

  useEffect(() => {
    dispatch(fetchDogs());
  }, [dispatch]);

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="home-container">
      {dogs.map((dog) => (
        <Card key={dog._id} dog={dog} />
      ))}
    </div>
  );
};

export default Home;
