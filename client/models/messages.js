class Message extends Jsonable {
    constructor(message_id = null, timestamp = null, text = null, attachments = null, mine = false) {
        this.message_id = message_id ? this.message_id : md5(uuidv4())
        this.timestamp = timestamp ? this.timestamp : new Date.getTime()
        this.text = text
        this.attachments = attachments
        this.mine = mine
    }
}

class Attachment extends Jsonable {
    constructor(link = null) {
        this.link = link
    }
}

class Photo extends Attachment {
    constructor(link, image_format = null) {
        super(link)
        this.image_format = image_format
    }
}

class Audio extends Attachment {
    constructor(link, duration = null) {
        super(link)
        this.duration = duration
    }
}

class Data {
    consrtuctor(content = null) {
        if (content === null) {
            content = {}
            this.content = content
        }
    }
}