const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const predictionRoutes = require("./routes/predictionRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const requestRoutes = require("./routes/requestRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const server = http.createServer(app);


/* ---------- SOCKET.IO ---------- */

const io = new Server(server,{
cors:{
origin:"http://localhost:5173",
methods:["GET","POST","PUT"]
}
});

io.on("connection",(socket)=>{

console.log("User connected:",socket.id);

/* MECHANIC SENDS LOCATION */

socket.on("mechanicLocation",(data)=>{

// data = {requestId, lat, lng}

io.emit("updateMechanicLocation",data);

});

});

app.set("io",io);


/* ---------- MIDDLEWARE ---------- */

app.use(cors());
app.use(express.json());


/* ---------- DATABASE ---------- */

mongoose.connect("mongodb://127.0.0.1:27017/onDemandService")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


/* ---------- ROUTES ---------- */

app.use("/api/predict-cost", predictionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/feedback", feedbackRoutes);


app.get("/", (req,res)=>{
res.send("On Demand Service API Running");
});


/* ---------- SERVER ---------- */

server.listen(5000,()=>{
console.log("Server running on port 5000");
});