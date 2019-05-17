String.prototype.format = String.prototype.f = function () {
	var args = arguments
	return this.replace(/\{(\d+)\}/g, function (m, n) {
		return args[n] ? args[n] : m
	})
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