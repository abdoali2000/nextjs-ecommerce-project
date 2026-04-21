import RecipesComponents from "@/components/RecipesComponents";
import React from "react";

const index = (recipes) => {
  //   console.log(recipes);

  return (
    <div>
      <RecipesComponents {...recipes} />
    </div>
  );
};

export default index;
export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  return {
    props: {
      recipes: data,
    },
  };
}
