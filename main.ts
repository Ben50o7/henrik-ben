input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    radio.sendString("Hallo :)")
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    radio.sendString("Oh Hallo :)")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
let mein_Instrument = 0
radio.setGroup(123)
basic.pause(randint(100, 500))
radio.sendString("CLAIM:" + mein_Instrument)
