import styles from "./index.module.css";
import Button from "../button";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

const LocationDetails = ({ location }) => {
  const { data: session } = useSession();
  const [onWishlist, setOnWishlist] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userId = session?.user?.fdlst_private_userId;

    if (userId) {
      setOnWishlist(location?.on_wishlist?.includes(userId) ?? false);
    }
  }, [session, location]);

  async function wishlistAction(locationId, userId) {
    if (loading) return;

    setLoading(true);

    const mutationName = onWishlist ? "removeWishlist" : "addWishlist";

    const query = `
      mutation {
        ${mutationName}(locationId: "${locationId}", user_id: "${userId}") {
          location_id
          on_wishlist
        }
      }
    `;

    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const result = await response.json();

      if (!result.errors) {
        setOnWishlist(!onWishlist);
      } else {
        console.log(result.errors);
      }
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  if (!location) return null;

  const userId = session?.user?.fdlst_private_userId;

  return (
    <div>
      <ul className={styles.root}>
        <li><strong>Address:</strong> {location.address}</li>
        <li><strong>Zipcode:</strong> {location.zipcode}</li>
        <li><strong>Borough:</strong> {location.borough}</li>
        <li><strong>Cuisine:</strong> {location.cuisine}</li>
        <li><strong>Grade:</strong> {location.grade}</li>
      </ul>

      {userId && (
        <div style={{ marginTop: "12px" }}>
          <Button
            variant={onWishlist ? "outline" : "blue"}
            disabled={loading}
            clickHandler={() => wishlistAction(location._id, userId)}
          >
            {onWishlist
              ? "Remove from your Wishlist"
              : "Add to your Wishlist"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default LocationDetails;