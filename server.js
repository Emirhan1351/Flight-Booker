import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Backend veritabanısız modda çalışıyor!');
});


app.post('/api/reservations', (req, res) => {
    console.log("✅ TEBRİKLER! Site sunucuya ulaştı.");
    console.log("Gelen Bilgi:", req.body);
    
   
    res.json({ message: "Başarılı! (Test Modu)" });
});

app.listen(PORT, () => {
    console.log(`🚀 Sunucu http://localhost:${PORT} adresinde hazır.`);
});