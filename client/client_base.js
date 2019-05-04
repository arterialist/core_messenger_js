//import { Base64EncodeModule, Base64SendModule, SendAsJSONModule, AES256SendModule } from './modules.js'

// loadedModules = {
//     "transformer": SendAsJSONModule(),
//     "model": [Base64EncodeModule()],
//     "binary": [Base64SendModule(), AES256SendModule("yoursecretkey123", false)]
// }

var nickname = undefined
var local_port = undefined
var listening = false

var hasIncomingConnection = false
var incomingConnection = undefined
var incomingConnectionAddress = undefined

var incomingConnectionCallback = undefined
var newMessageCallback = undefined
var invalidMessageCallback = undefined
var peerDisconnectedCallback = undefined

var peers = {}
var incomingConnections = {}
var sockets = {}


function onSocketOpen() {

}

function onSocketClose(event) {

}

function onSocketMessage(event) {

}

function onSocketError(error) {

}

function serverConnect(remoteHost, remotePort, peerIdOverride) {
    const address = tuple(remoteHost, remotePort)
    var connection = null
    if (address in Object.keys(sockets)) {
        connection = sockets[address]["connection"]
        connected = sockets[address]["used"]

        if (connected) {
            return ["Already connected to {0}:{1}".format(address[0], address[1]), null]
        }
        sockets[address]["used"] = true

    } else {
        connection = new WebSocket("ws://{0}:{1}".format(remoteHost, remotePort))
        sockets[address] = {
            "connection": connection,
            "used": true
        }
    }

    peer = new Client(remoteHost, remotePort)

    connection.onopen = onSocketOpen
    connection.onclose = onSocketClose
    connection.onmessage = onSocketMessage
    connection.onerror = onSocketError

    if (peerIdOverride) {
        peer.peerId = peerIdOverride
    }

    peers[peer.peerId] = {
        "peer": peer,
        "socket": connection
    }

    return null, peer
}

function disconnect(peer) {
    if (peer.peerId in Object.keys(peers)) {
        peers.pop(peer.peerId)
    }

    if (tuple(peerHost, peerPort) in Object.keys(sockets)) {
        sockets[tuple(peerHost, peerPort)]['used'] = false
    }
}

function finish() {
    var peerIds = null
    if (peers != null) {
        if (peers.keys != null) {
            Object.assign(peerIds, Object.keys(peers))

            for (peerId in peerIds) {
                peers[peerId].socket.close()
                delete peers[peerId]
            }
        }
    }
}
