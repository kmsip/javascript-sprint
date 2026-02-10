function extractContent(content, start, end) {
    const isArray = Array.isArray(content);
    const length = content.length;

    const startIndex = content.indexOf(start);
    if (startIndex === -1) return isArray ? [] : '';

    let endIndex = end ? content.indexOf(end, startIndex) : length - 1;
    if (endIndex === -1) endIndex = length - 1;

    // If end appears before start → return empty
    if (endIndex < startIndex) return isArray ? [] : '';

    // For arrays, slice is exclusive, so +1 to include end element
    if (isArray) return content.slice(startIndex, endIndex + 1);

    // For strings, slice endIndex +1 to include end character
    return content.slice(startIndex, endIndex + 1);
}
