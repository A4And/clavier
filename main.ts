function decodeKey(code: number) {
    if (code == 225) {
        return "1"
    }
    if (code == 226) {
        return "2"
    }
    if (code == 227) {
        return "3"
    }
    if (code == 228) {
        return "4"
    }
    if (code == 229) {
        return "5"
    }
    if (code == 230) {
        return "6"
    }
    if (code == 231) {
        return "7"
    }
    if (code == 232) {
        return "8"
    }
    if (code == 233) {
        return "9"
    }
    if (code == 234) {
        return "*"
    }
    if (code == 235) {
        return "0"
    }
    if (code == 236) {
        return "#"
    }
    return ""
}
let k = ""
let buf: Buffer = null
serial.redirect(
    SerialPin.P1,
    SerialPin.P0,
    BaudRate.BaudRate9600
)
basic.showIcon(IconNames.Happy)
grove.lcd_init()
basic.forever(function () {
    // Lis 1 octet (bloquant)
    buf = serial.readBuffer(1)
    const code = buf.getUint8(0)
    k = decodeKey(code)
    if (k.length > 0) {
        basic.showString(k)
        // Optionnel: envoyer sur le moniteur série
        serial.writeLine(k)
        grove.lcd_show_number(code, 0, 0)
        grove.lcd_show_number(parseFloat(k), 0, 1)
    }
})
