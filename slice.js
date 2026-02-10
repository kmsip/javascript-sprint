function extractContent(content, start, end) {
    const isArray = Array.isArray(content);
    const empty = isArray ? [] : '';

    const startIndex = content.indexOf(start);
    if (startIndex === -1) return empty;

    let endIndex;

    if (end !== undefined) {
        // look for end AFTER start
        endIndex = content.indexOf(end, startIndex + 1);

        if (endIndex === -1) {
            endIndex = content.length - 1;
        }
    } else {
        endIndex = content.length - 1;
    }

    if (endIndex < startIndex) return empty;

    return isArray
        ? content.slice(startIndex, endIndex + 1)
        : content.slice(startIndex, endIndex + 1);
}
