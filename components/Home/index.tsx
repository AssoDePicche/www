import { Contact } from './Contact';

import { Linktree } from './Linktree';

import Profile from './Profile';

import Research from './Research';

import FeaturedPost from './FeaturedPost';

export default function Home() {
    return (
        <>
            <Profile />

            <FeaturedPost />

            <Research />

            <Linktree />

            <Contact />
        </>
    );
}
