export class Action extends Jsonable {
    constructor(action = "new") {
        this.action = action
    }
}

export class NewMessageAction extends Action {
    constructor() {
        super(action = "new")
    }
}

export class EditMessageAction extends Action {
    constructor() {
        super(action = "edit")
    }
}

export class ForwardMessageAction extends Action {
    constructor() {
        super(action = "Forward")
    }
}

export class DeleteMessageAction extends Action {
    constructor() {
        super(action = "delate")
    }
}

export class PeerInfoAction extends Action {
    constructor() {
        super(action = "info")
    }
}

export class ChatSyncAction extends Action {
    constructor() {
        super(action = "chat_sync")
    }
}

export class ServiceAction extends Action {
    constructor() {
        super(action = "service")
    }
}

export class DisconnectAction extends Action {
    constructor() {
        super(action = "disconnect")
    }
}

export class ConnectAction extends Action {
    constructor() {
        super(action = "connect")
    }
}