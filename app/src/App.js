
function App() {
  const studentName = "Devika";
  const branch = "artificial intelligence";

  const year = 3;

  return (
    <div className="container">
      <h2>Displaying Text using String Literals in React</h2>
      <p>{`Hello, my name is ${studentName}.`}</p>
      <p>{`I am studying in ${branch} branch.`}</p>
      <p>{`I am currently in ${year}rd year.`}</p>
    </div>
  );
}

export default App;
