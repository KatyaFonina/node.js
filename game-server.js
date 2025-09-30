const zmq = require('zeromq/v5-compat')
const server = zmq.socket('rep')

let min = 0
let max = 0
let guess = 0

server.on('message', data => {
    const message = JSON.parse(data)
    console.log('получено от клиента:', message)

    if (message.range) {
        const rangeParts = message.range.split('-')
        min = parseInt(rangeParts[0])
        max = parseInt(rangeParts[1])
        guess = Math.floor((min + max) / 2)
        
        server.send(JSON.stringify({ answer: guess }))
        console.log(`предположение: ${guess}`)
    } 
    else if (message.hint) {
        if (message.hint === 'more') {
            min = guess + 1
        } else if (message.hint === 'less') {
            max = guess - 1
        }

        guess = Math.floor((min + max) / 2)
        server.send(JSON.stringify({ answer: guess }))
        console.log(`предположение: ${guess}`)
    }
})

server.bind('tcp://*:60125', err => {
    if (err) throw err
    console.log('готов к игре...')
})
