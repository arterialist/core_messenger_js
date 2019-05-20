class Action extends Jsonable {
    constructor(action) {
        super()
        this.action = action == null ? "new" : action
    }
}

class NewMessageAction extends Action {
    constructor() {
        super("new")
    }
}

class EditMessageAction extends Action {
    constructor() {
        super("edit")
    }
}

class ForwardMessageAction extends Action {
    constructor() {
        super("forward")
    }
}

class DeleteMessageAction extends Action {
    constructor() {
        super("delete")
    }
}

class PeerInfoAction extends Action {
    constructor() {
        super("info")
    }
}

class ChatSyncAction extends Action {
    constructor() {
        super("chat_sync")
    }
}

class ServiceAction extends Action {
    constructor() {
        super("service")
    }
}

class DisconnectAction extends Action {
    constructor() {
        super("disconnect")
    }
}

class ConnectAction extends Action {
    constructor() {
        super("connect")
    }
}