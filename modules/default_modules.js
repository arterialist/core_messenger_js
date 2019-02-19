class SendAsJSONModule extends Jsonable {
	constructor() {
		super()
	}
	
	onSend(data) {
		super(data)
		return strToBytes(JSON.stringify(data))
	}

	onReceive(data, sock) {
		super(data, sock)
		return Action.fromJsonObj(json.parse(data))
	}

	disable() {
		super()
		this.enabled = true
	}
}

class Base64EncodeModule extends BasePreModules {
	constructor(enabled = true) {
		super(enabled)
		this.enabled = enabled
	}

	onReceive(data, sock) {
		super(data, sock)
		data.message & data.message.text ? data.message.text = Base64.decode(data)
		return data 
	}

	onSend(data) {
		super(data)
		data.message & data.message.text ? data.message.text = Base64.encode(data)
		return data
	}
}

class Base64SendModule extends BasePostModule {
	constructor(enabled = true) {
		super(enabled)
		this.enabled = enabled
	}

	onReceive(data, sock) {
		super(data, sock)
		data = Base64.decode(data)
		return data
	}

	onSend(data) {
		super(enabled)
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

	pad(data) {
		return 
	}
}




function strToBytes(str) {
	var utf8 = unescape(encodeURLComponent(str))
	var arr = []
	for (var i = 0; i < utf8.length; i++) {
		arr.push(utf8.charCodeAt(i))
	}
	return str
}

 b