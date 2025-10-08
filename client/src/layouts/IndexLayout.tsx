import { Outlet } from "react-router-dom";
import { IndexHeader } from "../components/IndexHeader";
import { IndexFooter } from "../components/IndexFooter";

export const IndexLayout = () => {
  return (
    <>
      <IndexHeader />

      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="w-full flex flex-col md:flex-row gap-8 py-16">
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      <IndexFooter />
    </>
  );
};
