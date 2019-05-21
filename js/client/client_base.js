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

loadedModules = {
    "transformer": new SendAsJSONModule(),
    "model": [new Base64EncodeModule()],
    "binary": [new Base64SendModule(), new AES256SendModule("yoursecretkey123", false)],
}

function onSocketOpen() {

}

function onSocketClose(event) {

}

function onSocketMessage(event) {
    var message = event.data
    var url = new URL(event.origin)
    if (onMessageReceivedCallback != undefined) {
        const sock = sockets[tuple(url.hostname, +url.port)]["peer"];
        var data = socketHandleReceived(sock, message, loadedModules)
        onMessageReceivedCallback(data, sock)
    }
}

function onSocketError(error) {

}

function serverConnect(remoteHost, remotePort, peerIdOverride) {
    const address = tuple(remoteHost, remotePort)
    var connection = null
    var peer = new Client(remoteHost, remotePort)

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
            "used": true,
            "peer": peer
        }
    }

    connection.onopen = onSocketOpen
    connection.onclose = onSocketClose
    connection.onmessage = onSocketMessage
    connection.onerror = onSocketError

    if (peerIdOverride) {
        peer.peer_id = peerIdOverride
    }

    peers[peer.peer_id] = {
        "peer": peer,
        "socket": connection
    }

    return null, peer
}

function disconnect(peer) {
    if (peer.peer_id in Object.keys(peers)) {
        peers.pop(peer.peer_id)
    }

    if (tuple(peerHost, peerPort) in Object.keys(sockets)) {
        sockets[tuple(peerHost, peerPort)]['used'] = false
    }
}

function sendMessage(peerId, message) {
    socketSendData(peers[peerId]["socket"], message, loadedModules)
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
