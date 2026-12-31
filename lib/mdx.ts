import { compileMDX } from 'next-mdx-remote/rsc';
import fs from 'fs';
import rehypeCodeTitles from 'rehype-code-titles';
import rehypeImagePlaceholder from 'rehype-image-placeholder';
import rehypePrism from 'rehype-prism-plus';
import remarkGfm from 'remark-gfm';
import remarkHeadings from 'remark-autolink-headings';
import remarkSlug from 'remark-slug';
import remarkSmartypants from '@silvenon/remark-smartypants';
import remarkTableofContents from 'remark-toc';
import remarkUnwrapImages from 'remark-unwrap-images';
import Card from '@components/Blog/Card';
import { useMDXComponents } from '@components/Blog/MDX';

export const fetchMd = async (filePath: string) => {
    const fileContents = fs.readFileSync(filePath, 'utf-8');

    const mdxComponents = useMDXComponents();

    const { content, frontmatter } = await compileMDX({
        source: fileContents,
        options: {
            parseFrontmatter: true,
            mdxOptions: {
                format: 'mdx',
                remarkPlugins: [
                    remarkGfm,
                    remarkSlug,
                    remarkHeadings,
                    remarkSmartypants,
                    [remarkTableofContents, { heading: 'sumário|table of contents', maxDepth: 2, tight: true }],
                    remarkUnwrapImages,
                ],
                rehypePlugins: [
                    rehypeCodeTitles,
                    rehypePrism,
                    [rehypeImagePlaceholder, { dir: 'public' }],
                ],
            },
        },
        components: {
            ...mdxComponents,
            Card,
        },
    });

    return { content, frontmatter };
};

