// make a simple http server using nodejs and ws library
import http from 'http';
import {WebSocketServer} from 'ws';

const PORT = process.env.PORT || 9000;

const httpServer = http.createServer(async(req, res) => {

});

const wsServer = new WebSocketServer({server: httpServer});
// handler functions
wsServer.on('connection', (webSocket) => {
    console.log('Websocket connection established .. .. .. ');
});


httpServer.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});