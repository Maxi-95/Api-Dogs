import { useState } from "react";
import Card from "../Card/Card";
import Pagination from "../Pagination/Pagination.jsx";
import s from "./CardsContainer.module.css";
import { useSelector } from "react-redux";

function CardContainer() {
  // const recetas = useSelector((state) => state.recipes);
  // const [currentPage, setCurrentPage] = useState(1);
  // const [postsPerPage, setPostsPerPage] = useState(8);

  // const lastPostIndex = currentPage * postsPerPage;
  // const firstPostIndex = lastPostIndex - postsPerPage;
  // const currentPosts = recetas.slice(firstPostIndex, lastPostIndex);
  return (
    <div>
      <div>
        {/* <div className={s.contenedor_cartas}>
          {currentPosts?.map((pokes) => (
            <Card pokes={pokes} />
          ))}
        </div> */}
        <div>
          {/* <Pagination
            totalPost={recetas.length}
            postsPerPage={postsPerPage}
            setCurrentPage={setCurrentPage}
            currentPage={currentPage}
          /> */}
        </div>
      </div>
    </div>
  );
}

export default CardContainer;
