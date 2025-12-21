import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import OrderPizza from "./pages/OrderPizza";
import Success from "./pages/Success";

function App() {
  const [order, setOrder] = useState(null);

  return (
    <Router>
      <Switch>
        <Route exact path="/">
          <Header variant="full" />
          <Home />
          <Footer />
        </Route>

        <Route path="/order">
          <Header variant="minimal" />
          <OrderPizza setOrder={setOrder} />
          <Footer />
        </Route>

        <Route path="/success">
          <Header variant="minimal" />
          <Success order={order} />
        </Route>
      </Switch>
    </Router>
  );
}

export default App;



