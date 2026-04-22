import React from "react";

const index = ({ recipe }) => {
  return (
    <div>
      <h1>Recipe Details</h1>
    </div>
  );
};

export default index;

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: "blocking",
  };
}

export async function getStaticProps(context) {
  const { params } = context;
  const res = await fetch(`https://dummyjson.com/recipes/${params.ID}`);
  const data = await res.json();
  return {
    props: {
      recipe: data,
    },
  };
}
