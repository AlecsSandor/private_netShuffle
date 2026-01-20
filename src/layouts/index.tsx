import { Outlet } from "react-router";
import classes from "./index.module.scss";
import Header from "../components/Header";

export const DefaultLayout = () => {

  return (
    <div className={classes.defaultLayoutContainer}>
      <Header />
      <main className={classes.mainContent}>
        <div className={classes.pageContent}>
          <Outlet/>
        </div>
      </main>
    </div>
  );
};

export default DefaultLayout;
