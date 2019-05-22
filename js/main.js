dialogsDOM = ""
messagesDOM = ""

currentDialog = tuple()

function main_getDialogHtml(dialog) {
	var chatIcon = "./img/p2p_icon.png"
	switch (dialog.chat_type) {
		case 0:
			chatIcon = "./img/p2p_icon.png"
			break;
		case 1:
			chatIcon = "./img/psp_icon.png"
			break;
		case 2:
			chatIcon = "./img/chat_icon.png"
			break;
	}

	var dialogHtml =
		"<div class='inside' data-peer-id='{0}'> <div> <img src='{1}' alt='icon'> </div> <div> <p>Dialog With {2}</p> <p>{3}:{4}</p> </div> </div>\n".format(
			dialog.peer_id, chatIcon, dialog.nickname, dialog.host, dialog.port)
	return dialogHtml
}

function main_addDialogToDom(dialog) {
	var dialogHtml = main_getDialogHtml(dialog)
	dialogsDOM = dialogsDOM + dialogHtml
	document.getElementsByClassName("case")[0].innerHTML = dialogsDOM
}

function main_connectToClient() {
	var host = prompt("Enter host:")
	if (host == null) return
	var port = prompt("Enter port:")
	if (port == null) return

	let peer = serverConnect(host, port)
	currentDialog = tuple(host, port)

	var dialog = new Dialog(host, port, 1, peer.peer_id, "")
	createDialog(host, port, 1, peer.peer_id, "")
	main_addDialogToDom(dialog)
}

function main_sendMessage() {
	if (sockets[currentDialog]) {
		messageText = document.getElementById("input-message-content").value

		message = new Message(null, null, messageText, null, true)
		packet = new Packet(new NewMessageAction(), message)
		sendMessage(sockets[currentDialog]["peer"].peer_id, packet)

		messageHtml = "<div class='message-container'> <div class='message message-my'> <div class='message-title'></div> <div class='message-body'>{0}</div> </div> </div>".format(messageText)
		messagesDOM = messagesDOM + messageHtml

		document.getElementsByClassName("message-list")[0].innerHTML = messagesDOM
	}
}

function main_onMessageReceivedCallback(message, peer) {

	var messageType = "their"

	var messageHtml = "<div class='message-container'> <div class='message message-{0}'> <div class='message-title'>{1}</div> <div class='message-body'>{2}</div> </div> </div>".format(messageType, peer.peer_id, message.message.text)
	messagesDOM = messagesDOM + messageHtml

	document.getElementsByClassName("message-list")[0].innerHTML = messagesDOM
}

function main_settingsShowGeneralTab() {
	main_settingsClearTabs()
	document.getElementsByClassName("general")[0].style.display = "block";
}

function main_settingsShowMessagingTab() {
	main_settingsClearTabs()
	document.getElementsByClassName("messaging")[0].style.display = "block";
}

function main_settingsShowUITab() {
	main_settingsClearTabs()
	document.getElementsByClassName("userinterface")[0].style.display = "block";
}

function main_settingsClearTabs() {
	for (i = 0; i < document.getElementsByClassName("settings-details").length; i++) {
		document.getElementsByClassName("settings-details")[i].style.display = "none"
	}
}

function main_showSettings() {
	window.open("./settings.html", "myWindow", 'width=800,height=600');
	return false
}

function main_closeSettings() {
	window.close()
}

onMessageReceivedCallback = main_onMessageReceivedCallback

function main_onLoaded() {
	var dialogs = getDialogs()

	dialogs.forEach(dialog => {
		main_addDialogToDom(dialog)
	});
}