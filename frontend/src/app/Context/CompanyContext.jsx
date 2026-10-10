import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

const CompanyContext = createContext()

export const CompanyProvider = ({ children }) => {
    const router = useRouter();
    const [currentCompany, setCurrentCompany] = useState(null);
    const [companyLoggedIn, setCompanyLoggedIn] = useState(false);

    useEffect(() => {
        const storedCompany = sessionStorage.getItem('company');
        if (storedCompany) {
            const company = JSON.parse(storedCompany);
            setCurrentCompany(company);
            setCompanyLoggedIn(company !== null);
        }
    }, []);

    const companyLogout = () => {
        sessionStorage.removeItem('company');
        setCompanyLoggedIn(false)
        router.push('/compLogin')
    }
    return (
        <CompanyContext.Provider value={{ companyLoggedIn, setCompanyLoggedIn, currentCompany, setCurrentCompany, companyLogout }}>
            {children}
        </CompanyContext.Provider>
    )
}

const useCompanyContext = () => useContext(CompanyContext);
export default useCompanyContext;