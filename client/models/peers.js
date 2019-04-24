import { md5 } from 'tools';

export class Peer extends Jsonable {
    constructor(host, port, peer_id = null) {
        this.host = host
        this.port = port
        this.peer_id = peer_id ? this.peer_id : md5(uuidv4())
    }
}

export class Client extends Peer {
    constructor(host, port, nickname = null, peer_id = null) {
        super(host, port, peer_id)
        this.nickname = nickname
    }

    fromPeer(peer, nickname) {
        return new Client(peer.host, peer.port, nickname, peer.peer_id)
    }
}

export class Server extends Peer {
    constructor(host, port, peer_id = null) {
        super(host, port, peer_id)
    }

    fromPeer(peer) {
        return new Server(peer.host, peer.port, peer.peer_id)
    }
}