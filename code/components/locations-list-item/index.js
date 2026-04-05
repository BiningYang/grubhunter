import Link from "next/link";

const LocationsListItem = ({ location }) => {
  return (
    <li>
      <Link href={`/location/${location._id}`}>
        {location.name}
      </Link>
      <div>
        {location.cuisine} | {location.borough}
      </div>
    </li>
  );
};

export default LocationsListItem;