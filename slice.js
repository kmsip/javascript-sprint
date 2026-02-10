function extractContent(content, start, end) {
    const isArray = Array.isArray(content);
    const length = content.length;

    let startIndex = start ? content.indexOf(start) : 0;
    if (startIndex === -1) startIndex = 0;

    let endIndex = end ? content.indexOf(end, startIndex) : length - 1;
    if (endIndex === -1) endIndex = length - 1;

    if (isArray) endIndex += 1;

    return content.slice(startIndex, endIndex + 1);
}

const blogPosts = ['post1', 'post2', 'post3', 'post4', 'post5'];
const blogPost = 'The big brown fox';

extractContent(blogPosts, 'post2', 'post4');
extractContent(blogPosts, '', '');
extractContent(blogPost, '', '');
extractContent(blogPost, 'b', 'b');
extractContent(blogPost, 'big', 'fox');
extractContent(blogPost, '', 'brown');
extractContent(blogPost, 'jump', '');