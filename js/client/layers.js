function socketSendData(to, what, modules, errorCallback = false) {
    modulesCopy = Object.create(modules)
    preSend = modulesCopy["model"]  
    postSend = modulesCopy["binary"]
    transformer = modulesCopy["transformer"] 
    
    statusCode = statusOk
    whatCopy = Object.assign({}, what)
    for (let index = 0; index < preSend.length; index++) {
        const module = preSend[index]
        if (!(module.enabled))
            continue
        whatCopy = module.onSend(whatCopy)
        if (statusCode == statusError & errorCallback) {
            errorCallBack(module, whatCopy)
            return what, statusCode
        }

        if (statusCode == statusDrop) {
            return what, statusCode
        }
    }

    whatCopy = transformer.onSend(whatCopy)

    for (let index = 0; index < postSend.length; index++) {
        const module = postSend[index]
        if (!(module.enabled)) 
            continue
        whatCopy = module.onSend(whatCopy)
        if (statusCode == statusError & errorCallback) {
            errorCallBack(module, whatCopy) 
            return what, statusCode
        }

        if (statusCode == statusDrop) {
            return what, statusCode
        }
    }

    if (to) {
        dataLength = whatCopy.length
        if (dataLength > Math.pow(2, 16)) {
            return what, statusDrop
        }
        to.send("@{0}@{1}".format(String(dataLength).padStart(metadataLen, '0'), whatCopy))
    }
}

function socketHandleReceived(fromS, what, modules, errorCallback = false) {
    modulesCopy = Object.create(modules)
    preSend = modulesCopy["model"]
    preSend = preSend.reverse()
    postSend = modulesCopy["binary"]
    postSend = postSend.reverse()
    transformer = modulesCopy["transformer"] 
    
    statusCode = statusOk
    whatCopy = what.substring(metadataLen + 2, Infinity)
    for (let index = 0; index < postSend.length; index++) {
        const module = postSend[index]
        if (!(module.enabled))
            continue
        whatCopy = module.onReceive(whatCopy)
        if (statusCode == statusError & errorCallback) {
            errorCallBack(module, whatCopy)
            return what, statusCode
        }

        if (statusCode == statusDrop) {
            return what, statusCode
        }
    }

    whatCopy = transformer.onReceive(whatCopy, fromS)

    for (let index = 0; index < preSend.length; index++) {
        const module = preSend[index]
        if (!(module.enabled)) 
            continue
        whatCopy = module.onReceive(whatCopy, fromS)
        if (statusCode == statusError & errorCallback) {
            errorCallBack(module, whatCopy) 
            return what, statusCode
        }

        if (statusCode == statusDrop) {
            return what, statusCode
        }
    }

    return whatCopy

}