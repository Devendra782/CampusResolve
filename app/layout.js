import { AuthContextProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";
import "@/styles/globals.css";

export const metadata = {
  title: "CampusResolve - Student Complaint System",
  description: "A digital platform for student complaint management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthContextProvider>
          {children}
          <Toaster position="top-right" />
        </AuthContextProvider>
      </body>
    </html>
  );
}