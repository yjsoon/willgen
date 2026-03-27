import Head from "next/head";

import { useEffect } from "react";
import { useAppContext } from "../contexts/AppContext";

import NavButtons from "../components/NavButtons";
import FieldInputText from "../components/FieldInputText";
import FieldDropDown from "../components/FieldDropDown";
import useArrayManager from "../components/useArrayManager";
import { advisorTemplate } from "../constants/advisorTemplate";

const professions = ["", "Lawyer", "Accountant", "Financial Advisor", "Others"];

const AdvisorsPage = () => {
  const { advisors, setAdvisors } = useAppContext();
  const [setAdvisor, addAdvisor, removeAdvisor] = useArrayManager(
    advisors,
    setAdvisors
  );

  useEffect(() => {
    console.table(advisors);
  }, [advisors]);

  return (
    <>
      <Head>
        <title>Advisors</title>
      </Head>
      <h2 className="text-3xl font-bold mb-5 text-gray-500">
        Professional Advisors
      </h2>
      <p>
        You may name professional advisors (such as lawyers, accountants, or
        financial advisors) who can assist your executor in administering your
        estate. This is optional but can be helpful for complex estates.
      </p>
      <p className="mt-2 text-sm text-gray-500">
        This information will be included in the appendix of your will for the
        executor&apos;s reference.
      </p>

      {advisors.map((advisor, index) => (
        <div key={index} className="relative">
          <div className="rounded bg-gray-100 px-8 py-8 my-4">
            <section className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 items-start mb-4">
              <FieldInputText
                object={advisor}
                setObject={(advisor) => setAdvisor(advisor, index)}
                description="Full Name"
                keyName="name"
              />
              <FieldDropDown
                object={advisor}
                setObject={(advisor) => setAdvisor(advisor, index)}
                description="Profession"
                keyName="profession"
                values={professions}
              />
              <FieldInputText
                object={advisor}
                setObject={(advisor) => setAdvisor(advisor, index)}
                description="Company / Firm"
                keyName="company"
                placeholder="e.g. ABC Law LLP"
              />
              <FieldInputText
                object={advisor}
                setObject={(advisor) => setAdvisor(advisor, index)}
                description="Contact Number"
                keyName="contact"
                placeholder="e.g. +65 9123 4567"
              />
            </section>
          </div>
          {advisors.length > 1 && (
            <button
              className="absolute w-min bottom-4 right-4"
              onClick={() => removeAdvisor(index)}
            >
              🗑️
            </button>
          )}
        </div>
      ))}
      <button
        className="p-4 rounded bg-green-100 block"
        onClick={() => addAdvisor({ ...advisorTemplate })}
      >
        ➕ Add advisor
      </button>
      <NavButtons prev="8_assets" next="9_instructions" />
    </>
  );
};

export default AdvisorsPage;
