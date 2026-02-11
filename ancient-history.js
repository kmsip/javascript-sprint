const day = 24 * 60 * 60 * 1000;
const year = 365 * day;
const dateNow = Date.now();
const now = dateNow.getMilliseconds();


function classifyDate(date) {
    if (date.getMilliseconds() < now - year) {
        return "ancient";
    }
    else if (date.getMilliseconds() <= now) {
        return "past";
    }
    else if (date.getMilliseconds() > now + year) {
        return "distant future";
    }
    else if (date.getMilliseconds() > now) {
        return "future";
    }
}