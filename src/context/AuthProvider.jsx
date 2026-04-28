import { createContext, useContext, useEffect, useState } from "react";
import { SupabaseOffers } from "../supabase/supabaseOffer";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

const login = (email, password) =>
SupabaseOffers.auth.signInWithPassword({ email, password });

const signOut = () => SupabaseOffers.auth.signOut();

const passwordReset = (email) =>
SupabaseOffers.auth.resetPasswordForEmail(email, {
    redirectTo: "http://localhost:5173/reset"
  });

const updatePassword = (updatedPassword) =>
SupabaseOffers.auth.updateUser({ password: updatedPassword });

const AuthProvider = ({ children }) => {

  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [session ,setSession]=useState(null)
  const [loading, setLoading] = useState(true);
  const [update,setUpdate]=useState(true)



 

  useEffect(() => {
    setLoading(true);
    const getUser = async () => {
      const { data } = await SupabaseOffers.auth.getUser();
      const { user: currentUser } = data;
      setUser(currentUser ?? null);
      setSession(data.session)
      setAuth(currentUser ? true : false);
      setLoading(false);
      
    };
    getUser();
    const { data } = SupabaseOffers.auth.onAuthStateChange(async (event, session) => {
      if (event == "PASSWORD_RECOVERY") {
        setAuth(false);
      } else if (event === "SIGNED_IN") {
        setUser(session.user);
        setSession(session)
        setAuth(true);
        
      } else if (event === "SIGNED_OUT") {
        setAuth(false);
        setUser(null);
        setSession(null)
      }
    });
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        update,
        setUpdate,
        session,
        auth,
        user,
        login,
        signOut,
        passwordReset,
        updatePassword
      }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
