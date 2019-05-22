function getDialogs() {
	var dialogs = localStorage.get("dialogs")
	if (dialogs == null) {
		dialogs = []
	}

	return dialogs
}

function createDialog(host, port, chat_type, peer_id, nickname) {
	var dialogs = getDialogs()
	dialogs.push(new Dialog(host, port, chat_type, peer_id, nickname))
	localStorage.set("dialogs", dialogs)
	createMessagesStorage(peer_id)
}

function deleteDialog(peer_id) {
	var dialogs = getDialogs()
	if (dialogs == null) {
		dialogs = []
	}
	for (let index = 0; index < dialogs.length; index++) {
		if (dialogs[index].peer_id == peer_id) {
			dialogs.pop(dialogs[index])
			break
		}
	}
	localStorage.set("dialogs", dialogs)
	deleteMessagesStorage(peer_id)
}

function updateDialogInfo(peer_id, nickname, port) {
	var dialogs = getDialogs()
	for (let index = 0; index < dialogs.length; index++) {
		if (dialogs[index].peer_id == peer_id) {
			dialogs[index].nickname = nickname != null ? nickname : dialogs[index].nickname
			dialogs[index].port = port != null ? port : dialogs[index].port
			break
		}
	}
	localStorage.set("dialogs", dialogs)
}

function updateDialog(host, port, chat_type, peer_id) {
	var dialogs = getDialogs()
	for (let index = 0; index < dialogs.length; index++) {
		if (dialogs[index].peer_id == peer_id) {
			dialogs[index].host = host != null ? host : dialogs[index].host
			dialogs[index].port = port != null ? port : dialogs[index].port
			dialogs[index].chat_type = chat_type != null ? chat_type : dialogs[index].chat_type
			break
		}
	}
	localStorage.set("dialogs", dialogs)
}

function getDrafts() {
	var drafts = localStorage.get("drafts")
	if (drafts == null) {
		drafts = {}
	}
	return drafts
}

function saveDraft(peer_id, draft) {
	var drafts = getDrafts()
	drafts[peer_id] = draft
	localStorage.set("drafts", drafts)
}

function getDraft(peer_id) {
	var drafts = getDrafts()
	return drafts[peer_id] != null ? drafts[peer_id] : ""
}

function createMessagesStorage(peer_id) {
	localStorage.set("messages_{0}".format(peer_id), [])
}

function deleteMessagesStorage(peer_id) {
	localStorage.removeItem("messages_{0}".format(peer_id))
}

function getMessages(peer_id) {
	var messages = localStorage.get("messages_{0}".format(peer_id))
	if (messages == null) {
		messages = []
	}

	return messages
}

function saveMessage(peer_id, message) {
	var messages = getMessages(peer_id)
	messages.push(message)
	localStorage.set("messages_{0}".format(peer_id), messages)
}

function deleteMessage(peer_id, message_id) {
	var messages = getMessages()
	for (let index = 0; index < messages.length; index++) {
		if (messages[index].message_id == message_id) {
			messages.pop(messages[index])
			break
		}
	}
	localStorage.set("messages_{0}".format(peer_id), messages, messages)
}

function editMessage(peer_id, message) {
	var messages = getMessages()
	for (let index = 0; index < messages.length; index++) {
		if (messages[index].message_id == message.message_id) {
			messages[index].text = message.text
			break
		}
	}
	localStorage.set("messages_{0}".format(peer_id), messages, messages)
}

