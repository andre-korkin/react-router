import NavBar from "./components/navBar";
import { Route, Switch } from "react-router-dom";
import Home from './components/home'
import Login from './components/login'
import Posts from './components/posts'
import Dashboard from './components/dashboard'


function App() {
  return (
      <>
          <NavBar />
          <Switch>
              <Route path='/login' component={Login} />
              <Route path='/posts' component={Posts} />
              <Route path='/dashboard' component={Dashboard} />
              <Route path='/' component={Home} />
          </Switch>
      </>
  );
};

export default App;
