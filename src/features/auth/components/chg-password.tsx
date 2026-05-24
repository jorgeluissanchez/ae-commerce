"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/core/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/core/components/ui/field";
import { Input } from "@/core/components/ui/input";
import { api } from "@/core/lib/api-client";

const changePasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Mínimo 8 caracteres")
      .regex(/[A-Z]/, "Debe tener al menos una mayúscula")
      .regex(/[a-z]/, "Debe tener al menos una minúscula")
      .regex(/[^a-zA-Z0-9]/, "Debe tener al menos un caracter especial"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

type ChangePasswordFormProps = {
  onTokenValidated?: (tokenType: "ACCOUNT_SETUP" | "RESET_PASSWORD") => void;
};

export const ChangePasswordForm = ({
  onTokenValidated,
}: ChangePasswordFormProps = {}) => {
  const [isValidating, setIsValidating] = useState(true);
  const [tokenType, setTokenType] = useState<
    "ACCOUNT_SETUP" | "RESET_PASSWORD" | null
  >(null);
  const [isValidToken, setIsValidToken] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");

  const isAccountSetup = tokenType === "ACCOUNT_SETUP";
  const isPasswordReset = tokenType === "RESET_PASSWORD";

  const texts = {
    passwordLabel: isAccountSetup ? "Contraseña" : "Nueva contraseña",
    buttonText: isAccountSetup ? "Activar cuenta" : "Cambiar contraseña",
    successTitle: isAccountSetup ? "Cuenta activada" : "Contraseña actualizada",
    successMessage: isAccountSetup
      ? "Tu cuenta ha sido activada exitosamente. Ahora puedes iniciar sesión."
      : "Tu contraseña ha sido actualizada exitosamente.",
    errorTitle: isAccountSetup
      ? "No se pudo activar la cuenta"
      : "No se pudo cambiar la contraseña",
    microsoftText: isAccountSetup
      ? "Si eres usuario Uninorte, también puedes:"
      : "O si eres usuario Uninorte:",
  };

  const form = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: changePasswordSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await api.post("/auth/reset-password", {
          token,
          password: value.password,
        });

        if (isAccountSetup) {
          await api.post("/invitations/accept", {
            token,
            password: value.password,
          });
        }

        toast.success(texts.successTitle, { description: texts.successMessage });

        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : texts.errorTitle;
        toast.error("Error", { description: message });
      }
    },
  });

  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setIsValidating(false);
        return;
      }

      try {
        const response = await api.get<{
          valid: boolean;
          tokenType: "ACCOUNT_SETUP" | "RESET_PASSWORD";
        }>(`/auth/validate-token?token=${token}`);

        if (response.valid) {
          setIsValidToken(true);
          setTokenType(response.tokenType);
          onTokenValidated?.(response.tokenType);
        } else {
          setIsValidToken(false);
        }
      } catch {
        setIsValidToken(false);
        toast.error("Token inválido", {
          description: "El token ha expirado o no es válido.",
        });
      } finally {
        setIsValidating(false);
      }
    };

    validateToken();
  }, [token, onTokenValidated]);

  if (!token) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-destructive">No se proporcionó un token</p>
      </div>
    );
  }

  if (isValidating) {
    return (
      <div className="space-y-4 text-center">
        <p>Validando token...</p>
      </div>
    );
  }

  if (!isValidToken) {
    return (
      <div className="space-y-4">
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-center">
          <p className="text-red-500 font-medium">
            El token ha expirado o no es válido.
          </p>
        </div>
        <Button onClick={() => router.push("/auth/login")} className="w-full">
          Ir al inicio de sesión
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>
                    {texts.passwordLabel}
                  </FieldLabel>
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

          <form.Field name="confirmPassword">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel>
                    Confirmar contraseña
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showConfirmPassword ? "text" : "password"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? (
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

        <div className="text-sm text-muted-foreground space-y-2 px-1 mt-4">
          <p className="font-medium">La contraseña debe contener:</p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-gray-400">
            <li>Al menos 8 caracteres</li>
            <li>Al menos una letra mayúscula</li>
            <li>Al menos una letra minúscula</li>
            <li>Al menos un caracter especial (ej. !@#$)</li>
          </ul>
        </div>

        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button
              type="submit"
              className="w-full mt-4"
              disabled={isSubmitting}
            >
              {texts.buttonText}
            </Button>
          )}
        </form.Subscribe>
      </form>

      {isAccountSetup && (
        <>
          <div className="w-full flex items-center justify-center mb-2 mt-2">
            <span className="text-sm font-medium text-gray-400 text-center">
              {texts.microsoftText}
            </span>
          </div>
          <Button
            className="w-full"
            onClick={() =>
              window.location.replace(
                `/api/auth/login/microsoft?invitation_token=${token}`
              )
            }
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
        </>
      )}

      {isPasswordReset && (
        <div className="w-full flex items-center justify-center mb-2 mt-2">
          <Button
            className="w-full"
            variant="outline"
            onClick={() => router.push("/auth/login")}
            type="button"
          >
            Volver al inicio de sesión
          </Button>
        </div>
      )}
    </div>
  );
};

export default ChangePasswordForm;
