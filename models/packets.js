export class Packet extends Jsonable {
    constructor(action = null, message = null, data = null) {
        this.action = action
        this.message = message
        this.data = data
    }

    fromJsonObj(jsonObj) {
        packet = new Packet(
            Action.fromJsonObj,
            jsonObj["action"],
            Message.fromJsonObj,
            jsonObj["message"]
        )

        if (josnObj["data"]) {
            Data.formJsonObj,
                jsonObj["data"]
        }

        return packet
    }
}