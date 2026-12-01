import type { ReactNode } from "react";

type MainLayoutProp = {
    children: ReactNode
}

const MainLayout = ({children}:MainLayoutProp) => {
    return ( 
        <main>
            {children}
        </main>
     );
}
 
export default MainLayout;