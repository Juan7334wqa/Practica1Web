import { useEffect, useState } from "react";
import type { CharacterT } from "../types";
import { api } from "../api/api";
import "./style.css";
import imagenDerecha from "../imagenes/imagedch.png";



export const Character = (params: { character?: CharacterT }) => {
  const [lesson, setLesson] = useState<CharacterT>();

  const fetchLesson = async () => {
    try {
      if (params.character) {
        setLesson(params.character);
        return;
      }

      const res = await api.get(`/`);
      setLesson(res.data);
    } catch (err) {
      console.error("Error al obtener lesson:", err);
    }
  };

  useEffect(() => {
    fetchLesson();
  }, []);

  return (
    <div className="mainContainer">

        <div className='ImagenIz'>
          <img src={imagenDerecha}/>
          </div>
          
        {lesson ? (<button className="characterDataContainer" onClick={fetchLesson}>     
                <h2>Lesson</h2>
            <h2>{lesson.wisdom}</h2>
            </button>
        ) : (
            <h1>Loading...</h1>
        )}

        <div className='ImagenDch'>
          <img src={imagenDerecha}/>
          </div>
          
    </div>
  );
};
