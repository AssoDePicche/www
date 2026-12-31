import { Contact } from '@components/Home/Contact';

import { Linktree } from '@components/Home/Linktree';

import { Profile } from '@components/Home/Profile';

import { Research } from '@components/Home/Research';

import { FeaturedPost } from '@components/Home/FeaturedPost';

import { fetchPosts } from '@lib/blog';

export default function Page() {
      const [latestPost] = fetchPosts();
    return (
        <>
            <Profile />

             {latestPost && (
        <FeaturedPost
          abstract={latestPost.abstract}
          background={latestPost.background}
          lastModifiedDate={latestPost.lastModifiedDate}
          slug={latestPost.path}
          tags={latestPost.tags}
          title={latestPost.title}
        />
      )}

            <Research />

            <Linktree />

            <Contact />
        </>
    );
}
