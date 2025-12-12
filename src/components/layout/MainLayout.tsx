import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

interface MainLayoutProps {
  children: React.ReactNode;
  user?: {
    name: string;
    email: string;
    role: "recruiter" | "candidate";
  };
}

export default function MainLayout({ children, user }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header user={user} />
      <div className="flex flex-1">
        {user && <Sidebar role={user.role} />}
        <main className="flex-1 p-4 sm:p-6 md:p-8 w-full overflow-x-hidden">{children}</main>
      </div>
      <Footer />
    </div>
  );
}

