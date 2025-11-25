// Events
const EventsEmitter = require('events');
const emitter = new EventsEmitter();
const player = new EventsEmitter();
const engineStart = new EventsEmitter();

// register a listener for bellRing event
emitter.on('bellRing', () => {
    console.log("We need to run");
})

// raise an event
emitter.emit('bellRing');

// pass an arguments. one arguments recommended
player.on('start play', (period) => {
    console.log(`All player carefully start playing at ${period} PM`);
})
setTimeout(() => {
    player.emit('start play', '4');
}, 1000)

// pass multiple arguments
engineStart.on('pushStart', ({time, location}) => {
    console.log(`Start the engine within the ${time} to reach ${location}`);
})
setTimeout(() => {
    engineStart.emit('pushStart', {
        time: '4PM',
        location: "Dhaka"
    })
}, 2000);