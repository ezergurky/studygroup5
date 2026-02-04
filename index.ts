import express, { Request, Response, Application } from 'express';
import * as swaggerUI from 'swagger-ui-express';
import YAML from 'yamljs';

const app: Application = express();
const PORT: number = 3000;

app.use(express.json());

interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
};

let books: Book[] = [];

// Load Swagger
const swaggerDocument = YAML.load('./swagger.yaml');
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

// Routes

// Search
app.get('/books/search', (req: Request, res: Response) => {
    const titleQ = req.query.title as string;

    if (!titleQ) return res.status(400).json({message: "Mohon sertakan parameter judul"});

    const found = books.filter(b => b.title.toLowerCase().includes(titleQ.toLowerCase()));

    res.status(200).json(found);
});

// Create
app.post('/books', (req: Request, res: Response) => {
    const { title, author, year } = req.body;
    if (!title || !author || !year) return res.status(400).json({message: "Data tidak lengkap"});
    
    const newBook: Book = {id: Date.now(), title, author, year};
    books.push(newBook);
    res.status(201).json(newBook);
});

// Read
app.get('/books', (req: Request, res: Response) => {
    res.status(200).json(books);
}); 

app.get('/books/:bookId', (req: Request, res: Response) => {
    const id: number = parseInt(String(req.params.bookId));
    const book = books.find(b => b.id === id);

    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({message: 'Buku tidak ditemukan'});
    }
});

// Update
app.put('/books/:bookId', (req: Request, res: Response) => {
    const id: number = parseInt(String(req.params.bookId));
    const index = books.findIndex(b => b.id === id);

    if (index !== - 1) {
        books[index] = {...books[index], ...req.body, id};
        res.status(200).json(books[index]);
    } else {
        res.status(404).json({message: 'Buku tidak ditemukan'});
    }
});

// Delete
app.delete('/books/:bookId', (req: Request, res: Response) => {
    const id: number = parseInt(String(req.params.bookId));
    const initialLength = books.length;
    books = books.filter(b => b.id !== id);
    if (books.length < initialLength) {
        res.status(200).json({message: 'Buku berhasil dihapus'});
    } else {
        res.status(404).json({message: 'Buku tidak ditemukan'});
    }
});

app.get('/', (req: Request, res: Response) => {
    res.send('<h1> Server API Ready! </h1>');
});

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api-docs`);
});