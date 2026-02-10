function extractContent(content, start, end) {
    const isArray = Array.isArray(content);

    if (isArray) {
        const startIndex = content.indexOf(start);
        if (startIndex === -1) return '';

        const endIndex = content.indexOf(end, startIndex);
        if (endIndex === -1) return content[startIndex]; // if end not found, return start element

        return content.slice(startIndex, endIndex + 1).join(',');
    } else { // string
        const startIndex = content.indexOf(start);
        if (startIndex === -1) return '';

        let endIndex;
        if (end) {
            endIndex = content.indexOf(end, startIndex + 1);
            if (endIndex === -1) endIndex = content.length - 1;
        } else {
            endIndex = content.length - 1;
        }

        return content.slice(startIndex, endIndex + 1);
    }
}
