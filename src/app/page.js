import HomeComponent from "@/components/HomeComponent";
import Image from "next/image";
import styles from "./page.module.css";

//SSR by default
export default async function Home() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "force-cache", //SSG
    next: {
      revalidate: 60, //ISR
    },
  });
  const data = await res.json();
  console.log(data);

  return (
    <div>
      <main>
        <HomeComponent />
      </main>
    </div>
  );
}
