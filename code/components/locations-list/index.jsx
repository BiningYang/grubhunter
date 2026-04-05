import styles from "./index.module.css";
import LocationsListItem from "../locations-list-item";

const LocationsList = ({ locations }) => {
  return (
    <ul className={styles.root}>
      {locations.map((location) => (
        <LocationsListItem key={location._id} location={location} />
      ))}
    </ul>
  );
};

export default LocationsList;