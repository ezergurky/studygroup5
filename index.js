"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var swaggerUI = require("swagger-ui-express");
var yamljs_1 = require("yamljs");
var app = (0, express_1.default)();
var PORT = 3000;
var books = [];
// Load Swagger
var swaggerDocument = yamljs_1.default.load('./swagger.yaml');
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));
// Routes
// Create
app.post('/books', function (req, res) {
    var _a = req.body, title = _a.title, author = _a.author;
    if (!title || author)
        return res.status(400).json({ message: "Data tidak lengkap" });
    var newBook = { id: Date.now(), title: title, author: author };
    books.push(newBook);
    res.status(201).json(newBook);
});
// Read
app.get('/books', function (req, res) {
    res.status(200).json(books);
});
// Update
app.put('/books', function (req, res) {
    var id = parseInt(String(req.params.is));
    var index = books.findIndex(function (b) { return b.id === id; });
    if (index !== -1) {
        books[index] = __assign(__assign(__assign({}, books[index]), req.body), { id: id });
        res.status(200).json(books[index]);
    }
    else {
        res.status(404).json({ message: 'Buku tidak ditemukan' });
    }
});
// Delete
app.delete('/books', function (req, res) {
    var id = parseInt(String(req.params.is));
    var initialLength = books.length;
    books = books.filter(function (b) { return b.id !== id; });
    if (books.length < initialLength) {
        res.status(200).json({ message: 'Buku berhasil dihapus' });
    }
    else {
        res.status(404).json({ message: 'Buku tidak ditemukan' });
    }
});
app.get('/', function (req, res) {
    res.send('<h1> Server API Ready! </h1>');
});
app.listen(PORT, function () {
    console.log("Server Running on http://localhost:".concat(PORT));
    console.log("Swagger: http://localhost:".concat(PORT, "/api-docs"));
});
