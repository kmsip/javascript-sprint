function extractContent(content, start, end) {
    if (Array.isArray(content)) {
        const startIndex = content.indexOf(start);
        if (startIndex === -1) return [];

        const endIndex = end ? content.indexOf(end, startIndex) : content.length - 1;
        const safeEnd = endIndex === -1 ? content.length - 1 : endIndex;

        return content.slice(startIndex, safeEnd + 1);
    }

    if (typeof content === 'string') {
        const startIndex = content.indexOf(start);
        if (startIndex === -1) return '';

        const endIndex = end ? content.indexOf(end, startIndex) : content.length;
        const safeEnd = endIndex === -1 ? content.length : endIndex;

        return content.slice(startIndex, safeEnd);
    }

    return null; // not array or string
}
