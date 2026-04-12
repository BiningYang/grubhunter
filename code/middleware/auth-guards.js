import { GraphQLError } from "graphql";

export function authGuard(param, context) {
  const { user_id } = param;
  const { token } = context;

  if (!token || !token.fdlst_private_userId) {
    return new GraphQLError("User not authenticated", {
      extensions: {
        code: "UNAUTHENTICATED",
        http: { status: 500 },
      },
    });
  }

  if (token.fdlst_private_userId !== user_id) {
    return new GraphQLError("User not authorized", {
      extensions: {
        code: "UNAUTHORIZED",
        http: { status: 500 },
      },
    });
  }

  return true;
}