import { useRouter } from "next/router";
import React, { useReducer } from "react";

const Index = () => {
  const router = useRouter();
  const { params = [] } = router.query;

  if (params.length === 2) {
    return (
      <>
        {" "}
        <h1>The first param is {params[0]}</h1>
        <h1>The first param is {params[1]}</h1>
      </>
    );
  } else if (params.length === 1) {
    <div>
      <h1>The first param is {params[0]}</h1>
    </div>;
  } else {
    return <h1>Docs Page</h1>;
  }
};

export default Index;
