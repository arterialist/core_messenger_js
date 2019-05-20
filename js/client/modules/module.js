const statusOk = Math.pow(2, 0)
const statusError = Math.pow(2, 1)
const statusDrop = Math.pow(2, 2)

class PacketDropException extends Error { }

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

    }
    return wrapper
}

class BaseModule {
    constructor(enabled = true) {
        console.log("Module {0} loaded".format(this.constructor.name))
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
        super.onReceive(data, sock)
        if (data instanceof Array) {
            throw new Error("Invalid module usage. Got <bytes> data")
        }
    }

    onSend(data) {
        super.onSend(data)
        if (data instanceof Array) {
            throw new Error("Invalid module usage. Got <bytes> data")
        }
    }
}

class BasePostModule extends BaseModule {
    onReceive(data, sock) {
        super.onReceive(data, sock)
        if (!(data instanceof Array)) {
            //temporary comment
            //throw new Error("Invalid module usage. Got {0} data instead of <bytes>".format(typeof(data)))
        }
    }

    onSend(data) {
        super.onSend(data)
        if (!(data instanceof Array)) {
            //temporary comment
            //throw new Error("Invalid module usage. Got {0} data instead of <bytes>".format(typeof(data)))
        }
    }
}