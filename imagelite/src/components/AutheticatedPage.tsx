import Login from '@/app/login/page';
import { useAuth } from '@/resources';
import { useEffect, useState } from "react";

interface AuthenticatedPageProps {
    children: React.ReactNode
}

export const AuthenticatedPage : React.FC<AuthenticatedPageProps> = ({
    children
}) => {
    const auth = useAuth();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const user = auth.getUserSession();
        setIsAuthenticated(!!user);
    }, []);
    
    if (isAuthenticated === null) {
        return null;
    }

    if(!auth.isSessionValid()){
        return <Login/>
    }
    return (
        <>
            { children }
        </>
    )
}