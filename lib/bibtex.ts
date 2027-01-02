export const createBibTex = (authors: string[], title: string, year: string, publisher: string, url: string): string => {
    const firstAuthor: string = authors[0]
        .split(',')[0]
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '');

    const firstWord: string = title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)[0];

    const cite: string = `${firstAuthor}${year}${firstWord}`;

    const fields: string[] = [
        `   author      = ${authors.join(' and ')}`,
        `   title       = ${title}`,
        `   year        = ${year}`,
        `   publisher   = ${publisher}`,
        `   url         = ${url}`,
    ].filter(Boolean);

    return `@misc{${cite},\n${fields.join(',\n')}}`;
};
