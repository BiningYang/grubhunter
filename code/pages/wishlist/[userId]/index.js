import Head from "next/head";
import { useSession } from "next-auth/react";
import dbConnect from "../../../middleware/mongodb";
import { getWishlistLocations } from "../../../mongoose/locations/services";
import LocationsList from "../../../components/locations-list";

const WishlistPage = ({ locations, userId }) => {
  const { data: session } = useSession();
  const parsedLocations = JSON.parse(locations);

  const isOwnWishlist =
    session?.user?.fdlst_private_userId === userId;

  const pageTitle = isOwnWishlist ? "My Wishlist" : "Wishlist";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content="User wishlist locations" />
      </Head>

      <main style={{ padding: "1rem" }}>
        <h1>{pageTitle}</h1>

        {parsedLocations.length === 0 ? (
          <p>No locations in this wishlist.</p>
        ) : (
          <LocationsList locations={parsedLocations} />
        )}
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