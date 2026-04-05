import LocationDetails from "../../components/location-details";
import dbConnect from "../../middleware/mongodb.js";
import { getLocationById } from "../../mongoose/locations/services";

const LocationPage = ({ location }) => {
  if (!location) {
    return <div>Location not found.</div>;
  }

  return (
    <>
      <h1>{location.name}</h1>
      <LocationDetails location={location} />
    </>
  );
};

export async function getServerSideProps(context) {
  const { locationId } = context.params;

  await dbConnect();

  try {
    const locationDoc = await getLocationById(locationId);

    if (!locationDoc) {
      return {
        notFound: true,
      };
    }

    const location = JSON.parse(JSON.stringify(locationDoc));

    return {
      props: {
        location,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}

export default LocationPage;