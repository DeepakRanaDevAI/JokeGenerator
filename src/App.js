import "./styles.css";
import useFetch from './useFetch';
// import the custom hook to use in this document
export default function App() {
  const url = "https://v2.jokeapi.dev/joke/Programming?type=single";
  const { data, loading, error, getJoke } = useFetch(url);
  // Use the custom hook here

  if (loading) return <div>Loading...</div>;
  // Display loading text here

  if (error) return <div>Something went wrong...</div>;
  // Display something went wrong here
  
  return (
    <div className="App">
      <h1>Joke Generator</h1>
      {/* Do not modify the below code */}
      <h2>{data?.joke}</h2>
      <button className="btn" onClick={getJoke}>New Joke</button>
    </div>
  );
}
