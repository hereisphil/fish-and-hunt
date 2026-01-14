import "bootstrap/dist/js/bootstrap.bundle.min.js";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router-dom";
import { StoreProvider } from "./hooks/useGlobalReducer";
import { router } from "./routes";
import "./styles/custom.scss";
import "./styles/index.css";
import { MapProvider } from "./utils/MapProvider";

const Main = () => {
    return (
        <StoreProvider>
            <MapProvider>
                <RouterProvider router={router}></RouterProvider>
            </MapProvider>
            <Toaster />
        </StoreProvider>
    );
};

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);
