function splitByDelimiter(string, delimiter) {
    return string.split(delimiter);
}

function joinWithDelimiter(array, delimiter) {
    return array.join(delimiter);
}

console.log(splitByDelimiter('One, Two, Three', ', '))
console.log(joinWithDelimiter(['Four', 'Five', 'Six'], '-*-'))