const EventsEmitter = require('events');

class School extends EventsEmitter {
    startPeriod(){
        console.log("Start the class");

        // event raise
        setTimeout(() => {
            this.emit('Class start', '9AM')
        }, 2000)
    }
}

module.exports = School;