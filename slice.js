function extractContent(content, start, end) {
    const isArray = Array.isArray(content);
    const empty = isArray ? [] : '';

    const startIndex = content.indexOf(start);
    if (startIndex === -1) return empty;

    let endIndex;

    if (end !== undefined) {
        // IMPORTANT: must be AFTER start
        endIndex = content.indexOf(end, startIndex + 1);

        // 🔴 key fix: if start === end and no second occurrence → EMPTY
        if (endIndex === -1) {
            return empty;
        }
    } else {
        endIndex = content.length - 1;
    }

    if (endIndex < startIndex) return empty;

    return content.slice(startIndex, endIndex + 1);
}
