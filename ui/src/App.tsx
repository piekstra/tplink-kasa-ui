import CssBaseline from '@material-ui/core/CssBaseline';
import Container from '@material-ui/core/Container';
import Header from './components/Header/Header'
import Dashboard from './components/Dashboard/Dashboard'
import Home from './components/Home/Home'
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";

function App() {
  return (
    <div>
      <CssBaseline />
      <Header />
      <Container maxWidth="xl">
        <Router>
          <Switch>
            <Route path="/power-usage-dashboard">              
              <Dashboard />
            </Route>
            <Route path="/">
              <Home />
            </Route>
          </Switch>
        </Router>
      </Container>
    </div>
  );
}

export default App;
