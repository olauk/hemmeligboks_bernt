function sjekkRetning () {
    if (input.isGesture(Gesture.LogoUp)) {
        basic.showArrow(ArrowNames.North)
        basic.clearScreen()
        basic.showArrow(ArrowNames.North)
        basic.clearScreen()
        basic.showArrow(ArrowNames.North)
        kombinasjon.push("O")
    } else if (input.isGesture(Gesture.LogoDown)) {
        basic.showArrow(ArrowNames.South)
        basic.clearScreen()
        basic.showArrow(ArrowNames.South)
        basic.clearScreen()
        basic.showArrow(ArrowNames.South)
        basic.clearScreen()
        kombinasjon.push("N")
    } else if (input.isGesture(Gesture.TiltLeft)) {
        basic.showArrow(ArrowNames.West)
        basic.clearScreen()
        basic.showArrow(ArrowNames.West)
        basic.clearScreen()
        basic.showArrow(ArrowNames.West)
        basic.clearScreen()
        kombinasjon.push("V")
    } else if (input.isGesture(Gesture.TiltRight)) {
        basic.showArrow(ArrowNames.East)
        basic.clearScreen()
        basic.showArrow(ArrowNames.East)
        basic.clearScreen()
        basic.showArrow(ArrowNames.East)
        basic.clearScreen()
        kombinasjon.push("H")
    }
}
input.onButtonPressed(Button.A, function () {
    for (let verdi of kombinasjon) {
        kode += verdi
    }
    if (kode == "ONVH") {
        aktiv = false
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
        kombinasjon = []
        kode = ""
    }
})
let aktiv = false
let kode = ""
let kombinasjon: string[] = []
kombinasjon = []
kode = ""
aktiv = true
basic.showArrow(ArrowNames.North)
basic.pause(500)
basic.showArrow(ArrowNames.South)
basic.pause(500)
basic.showArrow(ArrowNames.West)
basic.pause(500)
basic.showArrow(ArrowNames.East)
basic.pause(500)
basic.forever(function () {
    if (aktiv) {
        basic.clearScreen()
        sjekkRetning()
        basic.pause(500)
    }
})
