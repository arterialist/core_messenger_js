String.prototype.format = String.prototype.f = function () {
	var args = arguments
	return this.replace(/\{(\d+)\}/g, function (m, n) {
		return args[n] ? args[n] : m
	})
}
const tuple = (...args) => Object.freeze(args)

console.log("Polyfills initialized")