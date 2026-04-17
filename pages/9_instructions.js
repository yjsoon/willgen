import Head from "next/head";

import { useEffect } from "react";
import { useAppContext } from "../contexts/AppContext";

import NavButtons from "../components/NavButtons";

const Page9 = () => {
  const { author, setAuthor } = useAppContext();
  useEffect(() => {
    console.table(author);
  }, [author]);

  return (
    <>
      <Head>
        <title>9 - Additional instructions</title>
      </Head>
      <h2 className="text-3xl font-bold mb-5 text-gray-500">
        Additional instructions
      </h2>

      <div className="rounded bg-gray-100 px-8 py-8 my-4">
        <label className="block mb-4">
          <span className="text-gray-700 font-bold">
            Revocation of previous wills
          </span>
          <p className="text-sm text-gray-500 mt-1">
            It is standard practice to revoke all previous wills and codicils
            when creating a new will. This ensures only your latest will is
            valid.
          </p>
          <div className="mt-2">
            <span className="inline-flex items-center">
              <input
                type="radio"
                name="revokesPreviousWills"
                checked={author.revokesPreviousWills !== false}
                onChange={() =>
                  setAuthor({ ...author, revokesPreviousWills: true })
                }
              />
              <span className="ml-2">
                Yes, revoke all my previous wills and codicils
              </span>
            </span>
          </div>
          <div className="mt-1">
            <span className="inline-flex items-center">
              <input
                type="radio"
                name="revokesPreviousWills"
                checked={author.revokesPreviousWills === false}
                onChange={() =>
                  setAuthor({ ...author, revokesPreviousWills: false })
                }
              />
              <span className="ml-2">
                No, do not include a revocation clause
              </span>
            </span>
          </div>
        </label>
      </div>

      <p className="mt-4">
        The information collected below will be attached as an appendix to the
        Will. You can include detailed instructions regarding funeral
        arrangements, last messages to loved ones, etc.
      </p>
      <p>
        These instructions are not compulsory and may not be legally binding,
        but they will help the executor carry out your wishes.
      </p>

      <div className="rounded bg-gray-100 px-8 py-8 my-4">
        <label className="block mb-4" htmlFor="description">
          <span className="text-gray-700">Instructions</span>
          <textarea
            type="text"
            name="description"
            className="mt-2 block w-full"
            value={author.additionalInstructions}
            onChange={(e) =>
              setAuthor({ ...author, additionalInstructions: e.target.value })
            }
            placeholder="Any additional instructions for your executor..."
            rows={5}
          />
        </label>
      </div>
      <NavButtons prev="advisors" next="10_review" />
    </>
  );
};

export default Page9;
