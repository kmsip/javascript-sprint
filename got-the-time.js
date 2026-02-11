const now = Date.now()

function printPrettyDate(date) {
    const day = date.getDay();
    const month = date.getMonth();
    const dateNow = date.getDate();
    const year = date.getYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const amPm = ""
    if (hours < 12) {
        amPm = "AM"
    } else {
        amPm = "PM"
    }
    console.log("Today is " + day + ", " + month + " " + dateNow + ", " + year + ", and the time is " + hours + ": " + minutes + ": " + seconds + " " + amPm)
}