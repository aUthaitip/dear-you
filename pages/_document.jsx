import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return (
    <Html lang="th">
      <Head>
        <link rel="icon" type="image/svg+xml" href={basePath + '/dear-you.svg'} />
      </Head>
      <body><Main /><NextScript /></body>
    </Html>
  );
}
