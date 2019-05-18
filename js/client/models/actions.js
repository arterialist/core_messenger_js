class Action extends Jsonable {
    constructor(action = "new") {
        this.action = action
    }
}

class NewMessageAction extends Action {
    constructor() {
        super(action = "new")
    }
}

class EditMessageAction extends Action {
    constructor() {
        super(action = "edit")
    }
}

class ForwardMessageAction extends Action {
    constructor() {
        super(action = "Forward")
    }
}

class DeleteMessageAction extends Action {
    constructor() {
        super(action = "delate")
    }
}

class PeerInfoAction extends Action {
    constructor() {
        super(action = "info")
    }
}

class ChatSyncAction extends Action {
    constructor() {
        super(action = "chat_sync")
    }
}

class ServiceAction extends Action {
    constructor() {
        super(action = "service")
    }
}

class DisconnectAction extends Action {
    constructor() {
        super(action = "disconnect")
    }
}

class ConnectAction extends Action {
    constructor() {
        super(action = "connect")
    }
}