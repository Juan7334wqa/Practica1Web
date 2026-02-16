import { useEffect,useState } from 'react'
import './App.css'
import type { CharacterT } from "./types";
import { api } from "./api/api";
import { Character } from './components';

export const App = (params: {character?: CharacterT}) =>{

      const [lesson, setlesson] = useState<CharacterT | null>(params.character ? params.character : null);
  

  useEffect(() => {
        !params.character && api.get(`/`).then((e) => setlesson(e.data));
    }, [lesson]);

    return(
      <>
        <div className='TituloPequeno'>
          <h2>HTTP//WWW.THESOLAROPPOSITES.COM</h2></div>
        <div className='TituloGrande'>
          <h1>LESSONALYZER</h1>
          
        </div>  
        
          <Character />
      </>
        
    )
}

export default App
