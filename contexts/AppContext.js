import { createContext, useState, useContext } from "react";
import useLocalStorage from "use-local-storage";
import { personTemplate } from "../constants/personTemplate";
import { propertyTemplate } from "../constants/propertyTemplate";
import { guardianTemplate } from "../constants/guardianTemplate";
import { advisorTemplate } from "../constants/advisorTemplate";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [author, setAuthor] = useLocalStorage("author", { ...personTemplate });
  const [executors, setExecutors] = useLocalStorage("executors", [
    { ...personTemplate },
  ]);
  const [beneficiaries, setBeneficiaries] = useLocalStorage("beneficiaries", [
    { ...personTemplate },
  ]);
  const [properties, setProperties] = useLocalStorage("properties", [
    { ...propertyTemplate },
  ]);
  const [moneys, setMoneys] = useLocalStorage("sumOfMoney", [
    { money: "", beneficiary: "" },
  ]);
  const [assets, setAssets] = useLocalStorage("assets", [
    { name: "", category: "", value: "", description: "" },
  ]);
  const [guardians, setGuardians] = useLocalStorage("guardians", []);
  const [hasGuardians, setHasGuardians] = useLocalStorage(
    "hasGuardians",
    false
  );
  const [advisors, setAdvisors] = useLocalStorage("advisors", []);

  return (
    <AppContext.Provider
      value={{
        author,
        setAuthor,
        executors,
        setExecutors,
        beneficiaries,
        setBeneficiaries,
        properties,
        setProperties,
        moneys,
        setMoneys,
        assets,
        setAssets,
        guardians,
        setGuardians,
        hasGuardians,
        setHasGuardians,
        advisors,
        setAdvisors,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;

export function useAppContext() {
  return useContext(AppContext);
}
