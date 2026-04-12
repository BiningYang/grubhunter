import { useSession, signIn, signOut } from "next-auth/react";
import Button from "../../button";

export default function AuthElement() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {status === "authenticated" ? (
        <>
          <span>Hello, {session.user.name}</span>

          <Button variant="outline">
            <a href={`/wishlist/${session.user.fdlst_private_userId}`}>              Your Wish List
            </a>
          </Button>

          <Button variant="blue" clickHandler={() => signOut()}>
            Sign Out
          </Button>
        </>
      ) : (
        <Button variant="blue" clickHandler={() => signIn()}>
          Sign In
        </Button>
      )}
    </div>
  );
}