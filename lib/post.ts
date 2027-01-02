export default interface Post {
    abstract: string;
    background: string;
    content: string;
    isPublished: boolean;
    lastModifiedDate: Date;
    path: string;
    tags: string[];
    title: string;
}
