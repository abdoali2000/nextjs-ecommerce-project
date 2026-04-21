import ErrorComponent from "@/components/ErrorComponent";
import React from "react";
import index from "./blog";

const Index = () => {
  return (
    <div>
      <ErrorComponent />
    </div>
  );
};

export default Index;
// Hide NavBar
Index.getLayout = function (page) {
  return <>{page}</>;
};
