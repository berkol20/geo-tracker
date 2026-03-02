import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import path from "path";

// Araç Tipi Tanımla
interface Vehicle {
  id: string;
  lat: number;
  lng: number;
}

const app = express();
app.use(cors());

// Frontend dosyalarını servis et
app.use(express.static(path.join(__dirname, "../public")));

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Araç Verilerini Simüle Et
let vehicles: Vehicle[] = [
  { id: "arac_1", lat: 39.9334, lng: 32.8597 }, // Ankara
  { id: "arac_2", lat: 41.0082, lng: 28.9784 }, // İstanbul
];

io.on("connection", (socket) => {
  console.log("Kullanıcı bağlandı:", socket.id);

  // Bağlanan kullanıcıya mevcut araç konumlarını gönder
  socket.emit("initialPositions", vehicles);

  // Her 2 saniyede bir konumları rastgele güncelle ve gönder
  const interval = setInterval(() => {
    vehicles = vehicles.map((v) => ({
      ...v,
      lat: v.lat + (Math.random() - 0.5) * 0.01,
      lng: v.lng + (Math.random() - 0.5) * 0.01,
    }));

    io.emit("vehicleUpdate", vehicles);
  }, 2000);

  socket.on("disconnect", () => {
    console.log("Kullanıcı ayrıldı");
    clearInterval(interval);
  });
});

const PORT = 3000;
httpServer.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} adresinde çalışıyor...`);
});
