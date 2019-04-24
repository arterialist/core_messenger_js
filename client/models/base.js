export class Jsonable {
    fromJson(jsonString) {
        var obj = new Jsonable()
        var parsed = JSON.parse(jsonString)
        var keys = Object.keys(parsed)
        var values = Object.values(parsed)
        for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i]
        }
        return obj
    }

    fromJsonObj(jsonObj) {
        var obj = new Jsonable()
        var keys = Object.keys(jsonObj)
        var values = Object.values(jsonObj)
        for (var i = 0; i < keys.length; i++) {
            obj[keys[i]] = values[i]
        }
        return obj
    }

    toJson() {
        return JSON.stringify(this)
    }
}