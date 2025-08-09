import Header from "./components/Header";

function App() {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <main className="flex-1 bg-gray-100 px-10 py-4">Content</main>
      <footer className="bg-gray-300 p-4 px-10 py-4">Footer</footer>
    </div>
  );
}

export default App;
