String.prototype.format = String.prototype.f = function () {
	var args = arguments
	return this.replace(/\{(\d+)\}/g, function (m, n) {
		return args[n] != null ? args[n] : m
	})
}
Storage.prototype.set = function (key, obj) {
	return this.setItem(key, JSON.stringify(obj))
}
Storage.prototype.get = function (key) {
	return JSON.parse(this.getItem(key))
}
const tuple = (...args) => Object.freeze(args)
function strToBytes(str) {
	var utf8 = unescape(encodeURIComponent(str))
	var arr = []
	for (var i = 0; i < utf8.length; i++) {
		arr.push(utf8.charCodeAt(i))
	}
	return str
}

console.log("Polyfills initialized")