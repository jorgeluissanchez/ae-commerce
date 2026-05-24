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
import { registerInputSchema, useRegister } from "@/core/lib/auth";

type RegisterFormProps = {
  onSuccess: () => void;
};

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const registering = useRegister({ onSuccess });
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
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: registerInputSchema,
    },
    onSubmit: async ({ value }) => {
      setErrorMessage("");
      try {
        await registering.mutateAsync(value);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Error al registrarse";
        if (message.toLowerCase().includes("already exists")) {
          setErrorMessage("Este correo ya está registrado");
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
          <form.Field name="firstName">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>Nombre</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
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

          <form.Field name="lastName">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>Apellido</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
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
          disabled={registering.isPending}
        >
          Registrarse
        </Button>

        {errorMessage && (
          <div className="text-sm text-red-500 text-center mt-2">
            {errorMessage}
          </div>
        )}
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
        Ingresar con Outlook
      </Button>

      <div className="mt-4 flex items-center justify-center">
        <div className="text-sm">
          ¿Ya tienes cuenta?
          <NextLink
            href={paths.auth.login.getHref(redirectTo)}
            className="font-medium text-primary hover:underline ml-1"
          >
            Inicia sesión
          </NextLink>
        </div>
      </div>
    </div>
  );
};
