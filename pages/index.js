import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Hello! I'm a software engineer eager to master Next.js and build scalable web applications.
        </p>
        
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
          
          <li style={{ marginBottom: '20px' }}>
            <strong>1. UI/UX vs Logic?</strong><br />
            I am more drawn to the <strong>UI/UX</strong> aspects. While logic makes a site work, the interface is what the user actually experiences. I love the challenge of making complex systems feel simple and intuitive through clean layouts and smooth animations.
          </li>

          <li style={{ marginBottom: '20px' }}>
            <strong>2. Technologies I want to learn?</strong><br />
            I am particularly eager to master <strong>Next.js and Tailwind CSS</strong>. I want to understand Server-Side Rendering (SSR) deeply and use Tailwind to speed up my styling workflow without leaving my HTML structure.
          </li>

          <li style={{ marginBottom: '20px' }}>
            <strong>3. A feature I wonder how to build?</strong><br />
            I have always been curious about how to build <strong>real-time collaborative editing</strong> (like in Google Docs or Figma), where updates are synced instantly across different users without page reloads.
          </li>

        </ul>

        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}