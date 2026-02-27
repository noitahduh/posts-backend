import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

interface Post {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
}

let posts: Post[] = [];
let currentId = 1;

app.get("/posts", (req: Request, res: Response) => {
  res.json(posts);
});

app.post("/posts", (req: Request, res: Response) => {
  const { imageUrl, title, description } = req.body;

  if (!imageUrl || !title || !description) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newPost: Post = {
    id: currentId++,
    imageUrl,
    title,
    description,
  };

  posts.push(newPost);

  res.status(201).json(newPost);
});

app.delete("/posts/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  posts = posts.filter(post => post.id !== id);

  res.json({ message: "Post deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});