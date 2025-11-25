const School = require('./schoolEventRaise');
const school = new School();

// event listener 
school.on('Class start', (time) => {
    console.log(`Class start on ${time}`);
})

school.startPeriod();