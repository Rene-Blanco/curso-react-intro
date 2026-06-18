import './TodoTitle.css'

function TodoTitle({Totales, Completados}){
  return(
    <h1>Has Completado {Completados} de {Totales} Todo's</h1>
  );
}

export {TodoTitle}