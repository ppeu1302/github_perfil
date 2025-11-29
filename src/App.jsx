import Perfil from "./components/Perfil"
import ReposList from "./components/ReposList";
import Formulario from "./components/Formulario"
import { useState } from "react"

function App() {

  {/*const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true);*/}
  const [nomeUsuario, setNomeUsuario] = useState('');


  return(
    <>
      <input type="text" onBlur={(e) => setNomeUsuario(e.target.value)}/>

      {nomeUsuario.length > 4 &&(
        <>
        <Perfil nomeUsuario={nomeUsuario}/>
        <ReposList nomeUsuario={nomeUsuario}/>
        
        </>
      )}

      {/*{formularioEstaVisivel && (
        <Formulario/>
      )}
      <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">toogle form</button>*/}
    </>
  )
}

export default App
