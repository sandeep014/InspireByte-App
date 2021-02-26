import React from "react";
import { Switch, Route } from "react-router-dom";

import Login from "../screens/loginPages/Login";
import SignUp from "../screens/loginPages/SignUp";
import ForgotPassword from "../screens/loginPages/ForgotPassword";
import ResetPassword from "../screens/loginPages/ResetPassword";
import HomePage from "../screens/home";
import Agreement from "../screens/agreement/Agreement";
import Privacy from "../screens/privacy/Privacy";
import { BasicSurvey } from "../screens/beforeBookDemo";
import Calendly from "../screens/beforeBookDemo/calendly";

const NotUser = () => (
  <Switch>
    <Route exact path="/" component={HomePage} />
    <Route path="/agreement" component={Agreement} />
    <Route path="/privacy" component={Privacy} />
    <Route path="/login" component={Login} />
    <Route path="/register" component={SignUp} />
    <Route path="/forgotPassword" component={ForgotPassword} />
    <Route path="/resetPassword/:token" component={ResetPassword} />
    <Route path="/bookDemo" component={BasicSurvey} />
    <Route path="/calendly" component={Calendly} />
  </Switch>
);

export default NotUser;
