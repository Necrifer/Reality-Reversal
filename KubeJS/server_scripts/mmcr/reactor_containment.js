// Reactor Containment Chamber: placeholder 13x13x13 shell around a Draconic reactor core.
// X = shell (infused obsidian or any item/energy port), R = reactor core (centre),
// C = controller (centre of the south face, authored facing south). Inside is free for
// the stabilizers, injectors and fuel port. The core only accepts stabilizers/injectors
// 4-7 blocks away facing it, so here they go 4 or 5 blocks from the core, leaving room
// behind them for cables (injectors take power from their back).
MMCREvents.server(event => {
    const api = event.getAPI()
    const SIZE = 13, MID = 6, LAST = SIZE - 1
    const cell = (x, y, z) => {
        if (z === LAST && y === MID && x === MID) return 'C'
        if (x === MID && y === MID && z === MID) return 'R'
        return (x === 0 || y === 0 || z === 0 || x === LAST || y === LAST || z === LAST) ? 'X' : ' '
    }
    // Rhino rejects const/let redeclared inside loops, so loop variables are declared once here.
    var slices = [], rows, row, x, y, z
    for (z = 0; z < SIZE; z++) {
        rows = []
        for (y = 0; y < SIZE; y++) { // first row is the lowest layer
            row = ''
            for (x = 0; x < SIZE; x++) row += cell(x, y, z)
            rows.push(row)
        }
        slices.push(rows)
    }
    event.createStructure('mmcr:reactor_containment')
        .patternAll(slices)
        .set('X', api.anyOf(api.block('draconicevolution:infused_obsidian'), api.anyOfItemInput(), api.anyOfItemOutput(), api.anyOfEnergyInput()))
        .set('R', api.block('draconicevolution:reactor_core'))
        .controller('C')
        .build()
})
