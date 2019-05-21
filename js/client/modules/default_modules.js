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
		return JSON.parse(data)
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
		if (data.message != null & data.message.text != null) {
			data.message.text = atob(data.message.text)
		}
		return data
	}

	onSend(data) {
		super.onSend(data)
		if (data.message != null & data.message.text != null) {
			data.message.text = btoa(data.message.text)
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
		data = atob(data)
		return data
	}

	onSend(data) {
		super.onSend(data)
		data = btoa(data)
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
}
