dialogsDOM = ""

messagesDOM = ""

currentDialog = tuple()

function connect() {
	host = prompt("Enter host:")
	port = prompt("Enter port:")

	let peer = serverConnect(host, port)
	currentDialog = tuple(host, port)

	dialogHtml = "<div class='inside' data-peer-id='{0}'> <div> <img src='./img/p2p_icon.png' alt='z'> </div> <div> <p>Dialog With</p> <p>{1}:{2}</p> </div> </div>\n".format(peer.peerId, host, port)
	dialogsDOM = dialogsDOM + dialogHtml

	document.getElementsByClassName("case")[0].innerHTML = dialogsDOM
}

function sendMessage() {
	messageText = document.getElementById("input-message-content").value

	sockets[currentDialog]["connection"].send(messageText)

	messageHtml = "<div class='message-container'> <div class='message message-my'> <div class='message-title'></div> <div class='message-body'>{0}</div> </div> </div>".format(messageText)
	messagesDOM = messagesDOM + messageHtml

	document.getElementsByClassName("message-list")[0].innerHTML = messagesDOM
}

function onMessageReceivedCallback(messageText, peer) {

	messageType = "their"

	messageHtml = "<div class='message-container'> <div class='message message-{0}'> <div class='message-title'>{1}</div> <div class='message-body'>{2}</div> </div> </div>".format(messageType, peer.peer_id, messageText)
	messagesDOM = messagesDOM + messageHtml

	document.getElementsByClassName("message-list")[0].innerHTML = messagesDOM
}

function general() {
	clear()
 	document.getElementsByClassName("general")[0].style.display = "block";
}

function messaging() {
	clear()
	document.getElementsByClassName("messaging")[0].style.display = "block";
}

function userinterface() {
	clear()
	document.getElementsByClassName("userinterface")[0].style.display = "block";
}

function clear() {
	for (i = 0; i < document.getElementsByClassName("settings-details").length; i++) {
		document.getElementsByClassName("settings-details")[i].style.display = "none"
	}
}
