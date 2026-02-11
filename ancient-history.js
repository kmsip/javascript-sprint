const day = 24 * 60 * 60 * 1000;
const year = 365 * day;
const now = Date.now();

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
    else {
        return "future";
    }
}