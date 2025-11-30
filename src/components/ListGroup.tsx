function ListGroup() {
  const elems = ["caine", "paine", "rasa", "masa", "casa"];

  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        {elems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
