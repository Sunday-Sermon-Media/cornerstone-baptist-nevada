import { renderToString } from "react-dom/server";
import { HomePage } from "./home-page";
import { PrivacyPage } from "./privacy-page";
export const renderHome = () => renderToString(<HomePage />);
export const renderPrivacy = () => renderToString(<PrivacyPage />);
