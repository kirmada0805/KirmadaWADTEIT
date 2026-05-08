require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGODB_URI);

const Item = mongoose.model('Item', { name: String, price: Number });

// CREATE
app.post('/items', async (req, res) => {
    const item = await new Item(req.body).save();
    res.json(item);
});

// READ
app.get('/items', async (req, res) => {
    res.json(await Item.find());
});

// UPDATE
app.put('/items/:id', async (req, res) => {
    res.json(await Item.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// DELETE
app.delete('/items/:id', async (req, res) => {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
