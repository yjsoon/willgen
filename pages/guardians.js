import Head from "next/head";

import { useEffect } from "react";
import { useAppContext } from "../contexts/AppContext";

import PersonAdder from "../components/PersonAdder";
import NavButtons from "../components/NavButtons";
import { guardianTemplate } from "../constants/guardianTemplate";
import useArrayManager from "../components/useArrayManager";

const GuardiansPage = () => {
  const { guardians, setGuardians, hasGuardians, setHasGuardians } =
    useAppContext();
  const [setGuardian, addGuardian, removeGuardian] = useArrayManager(
    guardians,
    setGuardians
  );

  useEffect(() => {
    console.table(guardians);
  }, [guardians]);

  const handleToggle = (value) => {
    setHasGuardians(value);
    if (value && guardians.length === 0) {
      setGuardians([{ ...guardianTemplate }]);
    }
  };

  return (
    <>
      <Head>
        <title>Guardians</title>
      </Head>
      <h2 className="text-3xl font-bold mb-5 text-gray-500">
        Legal Guardians
      </h2>
      <p>
        If you have children below the age of 21, you may appoint a legal
        guardian to take care of them in the event of your passing. The guardian
        should be someone you trust and who is willing to take on this
        responsibility.
      </p>
      <p className="mt-2">
        Note: Guardianship appointments in a will are only effective if the
        other parent has also passed away or is unable to care for the children.
      </p>

      <div className="rounded bg-gray-100 px-8 py-8 my-4">
        <label className="block mb-4">
          <span className="text-gray-700 font-bold">
            Do you wish to appoint a legal guardian for your children?
          </span>
          <div className="mt-2">
            <span className="inline-flex items-center">
              <input
                type="radio"
                name="hasGuardians"
                checked={hasGuardians === true}
                onChange={() => handleToggle(true)}
              />
              <span className="ml-2">Yes</span>
            </span>
            <span className="inline-flex items-center ml-6">
              <input
                type="radio"
                name="hasGuardians"
                checked={hasGuardians === false}
                onChange={() => handleToggle(false)}
              />
              <span className="ml-2">No</span>
            </span>
          </div>
        </label>
      </div>

      {hasGuardians && (
        <>
          {guardians.map((guardian, index) => (
            <div key={index} className="relative">
              <PersonAdder
                person={guardian}
                setPerson={(guardian) => setGuardian(guardian, index)}
                description="Full Name of Guardian"
                showGender={false}
                showRelationship={true}
              />
              {guardians.length > 1 && (
                <button
                  className="absolute w-min bottom-4 right-4"
                  onClick={() => removeGuardian(index)}
                >
                  🗑️
                </button>
              )}
            </div>
          ))}
          <button
            className="p-4 rounded bg-green-100 block"
            onClick={() => addGuardian({ ...guardianTemplate })}
          >
            ➕ Add guardian
          </button>
        </>
      )}
      <NavButtons prev="/3_beneficiaries" next="4_property" />
    </>
  );
};

export default GuardiansPage;
