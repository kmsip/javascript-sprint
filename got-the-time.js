const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

function printPrettyDate(date) {
    const day = weekday[date.getDay()];
    const month = months[date.getMonth()];
    const dateNow = date.getDate();
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    let amPm = ""
    if (hours > 12) {
        amPm = "PM"
        hours = hours - 12
    } else {
        amPm = "AM"
    }
    console.log("Today is " + day + ", " + month + " " + dateNow + ", " + year + ", and the time is " + hours + ":" + minutes + ":" + seconds + " " + amPm)
}