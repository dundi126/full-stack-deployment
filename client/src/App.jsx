import "./App.css";
import { useEffect } from "react";
import { useState } from "react";

function App() {
	const [message, setMessage] = useState("");

	useEffect(() => {
		fetch("http://localhost:4000/api/message")
			.then((res) => res.json())
			.then((data) => setMessage(data.message));
	});

	return (
		<>
			<h2>Welcome!To full stack deployment</h2>
			<p className="read-the-docs">Data Received from backend : {message}</p>
		</>
	);
}

export default App;
