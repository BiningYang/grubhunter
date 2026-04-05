import Head from "next/head";
import LocationsList from "../components/locations-list";
import dbConnect from "../middleware/mongodb";
import { getAllLocations } from "../mongoose/locations/services";

const HomePage = ({ locations }) => {
  const parsedLocations = JSON.parse(locations);
  const pageTitle = "Grub Hunter";

  console.log("FRONTEND parsedLocations:", parsedLocations);

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content="List of all locations" />
      </Head>

      <main style={{ padding: "1rem" }}>
        <h1>{pageTitle}</h1>
        <p>Total locations: {parsedLocations.length}</p>
        <LocationsList locations={parsedLocations} />
      </main>
    </>
  );
};

export async function getStaticProps() {
  await dbConnect();
  const locations = await getAllLocations();

  console.log("SERVER locations length:", locations.length);
  console.log("SERVER first location:", locations[0]);

  return {
    props: {
      locations: JSON.stringify(locations),
    },
  };
}

export default HomePage;