const day = 24 * 60 * 60 * 1000;
const year = 365 * day;


function classifyDate(date) {
    if (date < Date.now - year) {
        return "ancient";
    }
    else if (date <= Date.now) {
        return "past";
    }
    else if (date > Date.now + year) {
        return "distant future";
    }
    else if (date > Date.now) {
        return "future";
    }
}