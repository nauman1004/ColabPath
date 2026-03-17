const mongoose = require("mongoose");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");

dotenv.config();

const PORT = process.env.PORT || 5000;

// create http server
const server = http.createServer(app);

// create socket server
const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

// socket connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // join project chat room
    socket.on("joinProject", (projectId) => {
        socket.join(projectId);
        console.log(`User joined project ${projectId}`);
    });

    // send message
    socket.on("sendMessage", ({ projectId, user, message }) => {

        io.to(projectId).emit("receiveMessage", {
            user,
            message,
            time: new Date(),
        });

    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });

});

// connect to MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {

        console.log("Mongo connected");

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    })
    .catch((err) => {

        console.log("Mongo Connection Failed");
        console.log(err.message);

    });
