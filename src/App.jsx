import React from "react";

import FrontPage from "./components/FrontPage.jsx";
import SecondPage from "./components/SecondPage.jsx";
import CardPage from "./components/CardPage.jsx";
import FourthPage from "./components/FourthPage.jsx";
import FifthPage from "./components/FifthPage.jsx";
import LastPage from "./components/LastPage.jsx";

const App = () => {
  return (
    <>
      <FrontPage />
      <SecondPage/>
           <CardPage/>
           <FourthPage/>
           <FifthPage/>
           <LastPage/>
    </>
  );
};

export default App;
