import { Route, Switch } from "wouter";
import Index from "./pages/index";
import ServiciosPage from "./pages/servicios";
import ContactoPage from "./pages/contacto";
import { Provider } from "./components/provider";
import { Layout } from "./components/Layout";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/servicios" component={ServiciosPage} />
          <Route path="/contacto" component={ContactoPage} />
        </Switch>
      </Layout>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
