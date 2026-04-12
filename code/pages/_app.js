import Layout from "../components/layout";
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps }) {
  const { session, ...rest } = pageProps;

  return (
    <SessionProvider session={session}>
      <Layout>
        <Component {...rest} />
      </Layout>
    </SessionProvider>
  );
}