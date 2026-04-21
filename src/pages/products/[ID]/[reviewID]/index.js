import { useRouter } from "next/router";

const Index = () => {
  const router = useRouter();
  const { ID, reviewID } = router.query;

  return (
    <div>
      <h1>
        The product id is: {ID} , reviewID is: {reviewID}
      </h1>
    </div>
  );
};

export default Index;
