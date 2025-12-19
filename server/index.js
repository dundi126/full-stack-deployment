import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(
	cors({
		origin: ["http://localhost:5173"],
		credentials: true,
		// methods: [GET, POST],
		allowedHeaders: ["content-type", "Authorization"],
	})
);

app.get("/api/message", (req, res) => {
	res.json({ message: "Hello this is full stack deployment" });
});

app.listen(PORT, () => console.log(`Server is running at port ${4000}`));
