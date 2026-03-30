import { createBrowserRouter } from "react-router";
import Welcome from "./screens/Welcome";
import AccountSetup from "./screens/AccountSetup";
import OnboardingQuiz from "./screens/OnboardingQuiz";
import MatchingLoading from "./screens/MatchingLoading";
import Dashboard from "./screens/Dashboard";
import CircleDetails from "./screens/CircleDetails";
import ActivityPlanning from "./screens/ActivityPlanning";
import Confirmation from "./screens/Confirmation";
import PostEventSurvey from "./screens/PostEventSurvey";
import MatchOutcomes from "./screens/MatchOutcomes";
import Profile from "./screens/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Welcome,
  },
  {
    path: "/setup",
    Component: AccountSetup,
  },
  {
    path: "/quiz",
    Component: OnboardingQuiz,
  },
  {
    path: "/matching",
    Component: MatchingLoading,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/circle",
    Component: CircleDetails,
  },
  {
    path: "/activity",
    Component: ActivityPlanning,
  },
  {
    path: "/confirmation",
    Component: Confirmation,
  },
  {
    path: "/survey",
    Component: PostEventSurvey,
  },
  {
    path: "/outcomes",
    Component: MatchOutcomes,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);
