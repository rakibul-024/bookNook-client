import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const productionOrigin = "https://booknook-client-rose.vercel.app";
const getOptionalOrigin = (
  value: string | undefined,
  variableName: string,
) => {
  const trimmedValue = value?.trim();
  if (!trimmedValue) return undefined;

  try {
    const url = new URL(
      /^https?:\/\//i.test(trimmedValue)
        ? trimmedValue
        : `https://${trimmedValue}`,
    );

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Unsupported protocol");
    }

    return url.origin;
  } catch {
    console.warn(
      `Ignoring invalid ${variableName}; expected an HTTP(S) origin.`,
    );
    return undefined;
  }
};

const isProduction = process.env.VERCEL_ENV === "production";
const configuredBaseURL = getOptionalOrigin(
  process.env.BETTER_AUTH_URL,
  "BETTER_AUTH_URL",
);
const vercelDeploymentOrigin = getOptionalOrigin(
  process.env.VERCEL_URL,
  "VERCEL_URL",
);
const vercelBranchOrigin = getOptionalOrigin(
  process.env.VERCEL_BRANCH_URL,
  "VERCEL_BRANCH_URL",
);
const vercelProductionOrigin = getOptionalOrigin(
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  "VERCEL_PROJECT_PRODUCTION_URL",
);
const baseURL =
  configuredBaseURL ||
  (isProduction
    ? productionOrigin
    : vercelDeploymentOrigin || "http://localhost:3000");
const trustedOrigins = [
  ...new Set(
    [
      baseURL,
      productionOrigin,
      configuredBaseURL,
      vercelDeploymentOrigin,
      vercelBranchOrigin,
      vercelProductionOrigin,
    ].filter((origin): origin is string => Boolean(origin)),
  ),
];

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("bookNookDB");

export const auth = betterAuth({
  baseURL,
  trustedOrigins,
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    minPasswordLength: 6,
  },
  plugins: [
    jwt({
      jwt: {
        definePayload: ({ user }) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          emailVerified: user.emailVerified,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        }),
      },
    }),
  ],
  session: {
    cookieCache: {
      enabled: false,
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});