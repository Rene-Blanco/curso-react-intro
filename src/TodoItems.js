function TodoItems(prom) {
  return(
    <li>
      <span>V</span>
      <p>{prom.text}</p>
      <span>X</span>
    </li>
  );
}

export {TodoItems}