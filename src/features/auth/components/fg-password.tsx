"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/core/components/ui/input";
import { Button } from "@/core/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/core/components/ui/field";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Requerido").email("Email inválido"),
});

export const ForgotPasswordForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: forgotPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await new Promise((r) => setTimeout(r, 700));
        setSubmitted(true);
        toast.success("Correo enviado", {
          description: `Se envió un enlace a ${value.email}`,
        });
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Verifica el correo ingresado";
        toast.error("Error", { description: message });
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
                  <FieldLabel>Correo</FieldLabel>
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
        </FieldGroup>

        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button
              type="submit"
              className="w-full mt-4"
              disabled={isSubmitting}
            >
              Enviar enlace
            </Button>
          )}
        </form.Subscribe>
      </form>

      {submitted && (
        <div className="text-xs text-center text-green-600">
          Si el correo existe se habrá enviado un enlace de recuperación.
        </div>
      )}
    </div>
  );
};

export default ForgotPasswordForm;
