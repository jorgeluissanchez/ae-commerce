"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/core/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/core/components/ui/field";
import { Input } from "@/core/components/ui/input";
import { paths } from "@/core/config/paths";
import { loginInputSchema, useLogin } from "@/core/lib/auth";
import type { User } from "@/core/types/api";

type LoginFormProps = {
  onSuccess: (user?: User) => void;
};

export const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const login = useLogin({ onSuccess });
  const searchParams = useSearchParams();
  const redirectTo = searchParams?.get("redirectTo");

  const handleMicrosoftLogin = () => {
    const params = new URLSearchParams();

    if (redirectTo?.startsWith("/") && !redirectTo.startsWith("//")) {
      params.set("redirect", `redirect:${redirectTo}`);
    }

    const query = params.toString();
    const loginUrl = query
      ? `/api/auth/login/microsoft?${query}`
      : "/api/auth/login/microsoft";

    window.location.replace(loginUrl);
  };

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: loginInputSchema,
    },
    onSubmit: async ({ value }) => {
      setErrorMessage("");
      try {
        await login.mutateAsync(value);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Error al iniciar sesión";
        if (message.toLowerCase().includes("invalid username or password")) {
          setErrorMessage("Correo o contraseña incorrectos");
        } else if (message.toLowerCase().includes("unauthorized")) {
          setErrorMessage("Credenciales inválidas");
        } else {
          setErrorMessage(message);
        }
      }
    },
  });

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field name="email">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>
                    Correo electrónico
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    placeholder="tu@correo.com"
                  />
                  {isInvalid && (
                    <FieldError
                      errors={
                        field.state.meta.errors as Array<
                          { message?: string } | undefined
                        >
                      }
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>Contraseña</FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      )}
                    </button>
                  </div>
                  {isInvalid && (
                    <FieldError
                      errors={
                        field.state.meta.errors as Array<
                          { message?: string } | undefined
                        >
                      }
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>
        </FieldGroup>

        <Button
          type="submit"
          className="w-full mt-4"
          disabled={login.isPending}
        >
          Iniciar sesión
        </Button>

        {errorMessage && (
          <div className="text-sm text-red-500 text-center mt-2">
            {errorMessage}
          </div>
        )}

        <div className="w-full flex items-center justify-center">
          <NextLink
            href={paths.auth.forgot_password.getHref(redirectTo)}
            className="text-sm font-medium text-primary hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </NextLink>
        </div>
      </form>

      <div className="w-full flex items-center justify-center mb-2 mt-2">
        <span className="text-sm font-medium text-gray-400 text-center">
          Si eres usuario Uninorte, puedes:
        </span>
      </div>

      <Button
        className="w-full mb-4"
        onClick={handleMicrosoftLogin}
        type="button"
      >
        <Image
          src="/microsoft.webp"
          alt="Microsoft Logo"
          width={28}
          height={28}
          className="inline-block"
        />
        Iniciar sesión con Outlook
      </Button>

      <div className="w-full flex items-center justify-center mt-4">
        <div className="text-sm">
          ¿Eres nuevo?
          <NextLink
            href={paths.auth.signup.getHref(redirectTo)}
            className="font-medium text-primary hover:underline ml-1"
          >
            Crea tu cuenta
          </NextLink>
        </div>
      </div>
    </div>
  );
};
