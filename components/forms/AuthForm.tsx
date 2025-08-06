"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { parseAuthError } from "@/lib/auth-error";
import { useAuthActions } from "@convex-dev/auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { z } from "zod";
import GitHub from "../icons/Github";
import Google from "../icons/Google";
import ToastMessege from "../ToastMessege";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const formSchema = z.object({
  email: z.string().optional(),
  password: z.string().min(1).optional(),
  confirmPassword: z.string().min(1).optional(),
});

type AuthView = "signIn" | "signUp" | "forgotPassword";

export default function AuthForm() {
  const [authView, setAuthView] = useState<AuthView>("signIn");
  const [isLoading, setIsLoading] = useState(false);

  const { signIn } = useAuthActions();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      await signIn("password", {
        email: values.email || "",
        password: values.password || "",
        flow: authView === "signUp" ? "signUp" : "signIn",
      });
      toast.success(
        authView === "signUp"
          ? "Account created successfully!"
          : "Signed in successfully!",
      );
    } catch (error) {
      if (error instanceof Error) {
        const authError = parseAuthError(error);
        toast.error(
          <ToastMessege
            title={authError.message}
            description={authError.details || ""}
          />,
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleOAuthSignIn = async (provider: "github" | "google") => {
    setIsLoading(true);
    try {
      await signIn(provider);
      toast.success(`Signed in with ${provider} successfully!`);
    } catch (err) {
      if (err instanceof Error) {
        switch (err.message) {
          case "POPUP_BLOCKED":
            toast.error("Popup was blocked. Please allow popups and try again");
            break;
          case "OAUTH_ERROR":
            toast.error(`${provider} authentication failed`);
            break;
          case "NETWORK_ERROR":
            toast.error("Network error. Check your connection");
            break;
          default:
            toast.error(`Failed to sign in with ${provider}`);
        }
      } else {
        toast.error("An unspecified error occurred during authentication");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold ">
          {authView === "signUp"
            ? "Create your account"
            : "Sign in to your account"}
        </CardTitle>
      </CardHeader>

      {/* Email/Password Form */}
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-2 max-w-3xl mx-auto "
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel></FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your password."
                      type="email"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel></FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your password"
                      type="password"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            {authView === "signIn" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setAuthView("forgotPassword")}
                  className="text-sm text-primary -mt-2 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}
            {authView === "signUp" && (
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel></FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Comfirm your password"
                        type="password"
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={!form.formState.isValid || isLoading}
                className="w-full cursor-pointer"
                variant={isLoading ? "secondary" : "default"}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="h-5 w-5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]"></div>
                    <div className="h-5 w-5 animate-bounce rounded-full bg-primary [animation-delay:-0.13s]"></div>
                    <div className="h-5 w-5 animate-bounce rounded-full bg-primary"></div>
                  </div>
                ) : authView === "signUp" ? (
                  "Sign Up"
                ) : (
                  "Sign In"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-card text-card-foreground rounded">
            Or continue with:
          </span>
        </div>
      </div>
      {/* OAuth Buttons */}
      <CardFooter className="flex flex-col">
        <div className="flex flex-row justify-center items-center gap-2">
          <Button
            type="button"
            onClick={() => handleOAuthSignIn("google")}
            disabled={isLoading}
            className="w-full cursor-pointer"
            variant={"outline"}
          >
            <Google />
            Google
          </Button>

          <Button
            type="button"
            onClick={() => handleOAuthSignIn("github")}
            disabled={isLoading}
            className="w-full cursor-pointer"
            variant={"outline"}
          >
            <GitHub />
            GitHub
          </Button>
        </div>
        <p className=" text-sm text-muted-foreground">
          {authView === "signUp"
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <Button
            type="button"
            variant={"link"}
            onClick={() =>
              setAuthView(authView === "signUp" ? "signIn" : "signUp")
            }
            className="font-medium cursor-pointer px-0"
          >
            {authView === "signUp" ? "Sign in" : "Sign up"}
          </Button>
        </p>
      </CardFooter>
    </Card>
  );
}
