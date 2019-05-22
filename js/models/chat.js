class Dialog extends Jsonable {
	constructor(host, port, chat_type, peer_id, nickname) {
		super()
		this.host = host
		this.port = port
		this.chat_type = chat_type
		this.peer_id = peer_id
		this.nickname = nickname
	}
}

