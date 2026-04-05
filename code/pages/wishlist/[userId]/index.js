import Head from "next/head";
import dbConnect from "../../../middleware/mongodb";
import { getWishlistLocations } from "../../../mongoose/locations/services";
import LocationsList from "../../../components/locations-list";

const WishlistPage = ({ locations, userId }) => {
  const parsedLocations = JSON.parse(locations);
  const pageTitle = `${userId}'s Wishlist`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content="User wishlist locations" />
      </Head>

      <main style={{ padding: "1rem" }}>
        <h1>{pageTitle}</h1>
        <LocationsList locations={parsedLocations} />
      </main>
    </>
  );
};

export async function getServerSideProps(context) {
  await dbConnect();

  const { userId } = context.params;
  const locations = await getWishlistLocations(userId);

  return {
    props: {
      locations: JSON.stringify(locations),
      userId,
    },
  };
}

export default WishlistPage;