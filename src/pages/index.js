import Head from "next/head";
import Image from "next/image";
import HomeComponent from "@/components/HomeComponent";

export default function Home() {
  return (
    <>
      <Head>
        <title>Home</title>
        <meta name="viewport" content="width=width-device, initial-scale=1" />
        <link rel="icon" href="/favicon.icon" />
      </Head>

      <div>
        <main>
          {/* <h1>Page /</h1> */}
          <HomeComponent />
        </main>
      </div>
    </>
  );
}
