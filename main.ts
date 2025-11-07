basic.forever(function () {
    probots.LcdInit(probots.brickPort(ConnectionPorts.CON7))
    probots.on()
    probots.ShowString("Hello", 0, 0)
})
