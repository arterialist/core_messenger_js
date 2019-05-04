class SendAsJSONModule extends BaseModule {
	constructor() {
		super()
	}

	onSend(data) {
		super.onSend(data)
		return strToBytes(JSON.stringify(data))
	}

	onReceive(data, sock) {
		super.onReceive(data, sock)
		return Action.fromJsonObj(json.parse(data))
	}

	disable() {
		super.disable()
		this.enabled = true
	}
}

class Base64EncodeModule extends BasePreModule {
	constructor(enabled = true) {
		super(enabled)
		this.enabled = enabled
	}

	onReceive(data, sock) {
		super.onReceive(data, sock)
		if (data.message & data.message.text) {
			data.message.text = Base64.decode(data)
		}
		return data
	}

	onSend(data) {
		super.onSend(data)
		if (data.message & data.message.text) {
			data.message.text = Base64.encode(data)
		}
		return data
	}
}

class Base64SendModule extends BasePostModule {
	constructor(enabled = true) {
		super(enabled)
		this.enabled = enabled
	}

	onReceive(data, sock) {
		super.onReceive(data, sock)
		data = Base64.decode(data)
		return data
	}

	onSend(data) {
		super.onSend(enabled)
		data = Base64.encode(data)
		return data
	}
}

class AES256SendModule extends BasePostModule {
	constructor(secret, enabled = true) {
		super(enabled)
		this.secret = secret
		this.enabled = enabled
	}
	onSend(data) {
		super.onSend(data)
		if (secret.length != blockSize) {
			throw new Error('Key length is invalid, must be 16 chars.')
		}
		return CryptoJS.AES.encrypt(data)
	}

	onReceive(data, sock) {
		super.onReceive(data, sock)
		if (secret.length != blockSize) {
			throw new Error('Key length is invalid, must be 16 chars.')
		}
		return CryptoJS.AES.decrypt(data)
	}

	strToBytes(str) {
		var utf8 = unescape(encodeURLComponent(str))
		var arr = []
		for (var i = 0; i < utf8.length; i++) {
			arr.push(utf8.charCodeAt(i))
		}
		return str
	}
}
