import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { ID, Models } from "react-native-appwrite";
import { account } from "./appwrite";

 
type AuthContectType = {
    user: Models.User<Models.Preferences> | null;
    signUp: (email: string, password: string) => Promise<string | null>;
    signIn: (email: string, password: string) => Promise<string | null>;
    signOut: () => Promise<void>;
}

const AuthContect = createContext<AuthContectType | undefined>(undefined);


export function AuthProvider({children}: {children: ReactNode}){
const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);


 useEffect(() => {
    const fetchUser = async () => {
      try {
        const sessionUser = await account.get();
        setUser(sessionUser);
      } catch {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

    const signUp = async (email: string, password: string): Promise<string | null> => {
        try{
            await account.create({
               userId: ID.unique(),
                email,
                password
            
            });

            return await signIn(email, password);
                
        } 
        catch(error){
            if(error instanceof Error){
                return error.message;
            }

        return "Error Occured During SignUp";
        }
    };

    const signIn = async (email: string, password: string): Promise<string | null> => {
        try{
            await account.createEmailPasswordSession({
                email,
                password
            });
            const sessionUser = await account.get();
            setUser(sessionUser);
            return null;
        } 
        catch(error){
            if(error instanceof Error){
                return error.message;
            }
        return "An Error occured during SignIn";
        }
    };

    const signOut = async () => {
        try{
        await account.deleteSession({sessionId:"current"});
        setUser(null); 
        }
        catch(error){
            console.log(error);
        }
        }

    return (
         <AuthContect.Provider 
        value={{ user, signUp, signIn, signOut}}>
            {children}
    </AuthContect.Provider>

    );}
 
export function useAuth(){
   const context = useContext(AuthContect);

   if(context === undefined){
    throw new Error("useAuth must be inside the AuthProvider");
   }

   return context;
}