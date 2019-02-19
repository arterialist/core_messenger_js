String.prototype.format = String.prototype.f = function(){
	var args = arguments;
	return this.replace(/\{(\d+)\}/g, function(m,n){
		return args[n] ? args[n] : m;
	});
};

statusOk = Math.pow(2, 0)
statusError = Math.pow(2, 1)
statusDrop = Math.pow(2, 2)

class PacketDropException extends Exception {
}

function processingMethod(func) {
    function wrapper(args, kwargs) {
        try {
            result = func(args, kwargs)
            return statusOk, result
        } catch (err) {
            if (err.name == 'PacketDropException') {
                return statusDrop, null
            } else if (err.name == 'Exception') {
                return statusError, err
            }
        }

    } return wrapper
}

class BaseModule {
    constructor(enabled = true) {
        console.log("Module {} loaded".format())
        this.enabled = enabled
    }

    onSend(data) {
        if (this.enabled) {
          
        }
    }

    onReceive(data, sock) {
        if (this.enabled) {

        }
    }

    enable() {
        this.enabled = true
    }

    disable() {
        this.enabled = false
    }
}

class BasePreModule extends BaseModule {
    onReceive(data, sock) {
        super(data, sock)
        if (data instanceof Array) {
            throw new Exception("Invalid module usage. Got <bytes> data")
        }
    }

    onSend(data) {
        super(data)
        if (data instanceof Array) {
            throw new Exception("Invalid module usage. Got <bytes> data")
        }
    }
}

class BasePostModule extends BaseModule {
    onReceive(data, sock) {
        super(data, sock)
        if (!(data instanceof Array)) {
            throw new Exception("Invalid module usage. Got {0} data instead of <bytes>".format(typeof(data)))
    
        }
    }

    onSend(data) {
        super(data)
        if (!(data instanceof Array)) {
            throw new Exception("Invalid module usage. Got {0} data instead of <bytes>".format(typeof(data)))
        }
    }
}

