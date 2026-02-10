import { Field, Input, Label, Textarea, Description } from "@headlessui/react";
import { Form, useActionData, useNavigation } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { Button } from "~/components/Button";
import { Container } from "~/components/Container";
import { sendEmail } from "~/services/mail";

export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");

    const errors: Record<string, string> = {};

    if (!email || typeof email !== "string" || !email.includes("@")) {
        errors.email = "Por favor, introduce un correo electrónico válido.";
    }
    if (!message || typeof message !== "string" || message.length < 10) {
        errors.message = "El mensaje debe tener al menos 10 caracteres.";
    }

    if (Object.keys(errors).length > 0) {
        return { success: false, errors };
    }

    try {
        await sendEmail(
            email as string,
            `Nuevo mensaje de contacto: ${email}`,
            `De: ${email}\nTeléfono: ${phone}\n\nMensaje:\n${message}`
        );
        return { success: true };
    } catch (error) {
        console.error("Email error:", error);
        return { success: false, error: "No se pudo enviar el correo. Por favor, inténtalo de nuevo más tarde." };
    }
}

export default function Contact() {
    const actionData = useActionData() as { success: boolean; errors?: Record<string, string>; error?: string } | undefined;
    const navigation = useNavigation();
    const isSubmitting = navigation.state === "submitting";

    return (
        <main className="py-16">
            <Container>
                <div className="mx-auto max-w-lg space-y-3 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                        Contacto
                    </p>
              
                    <p className="text-sm text-muted-foreground">
                       si necesitas ayuda, tienes alguna pregunta o simplemente quieres saludar puedes mandarme mensaje 
                    </p>
                </div>
                <div className="mt-12 max-w-lg mx-auto">
                    {actionData?.success ? (
                        <div className="rounded-3xl border border-success/30 bg-success/10 p-6 text-center text-success shadow-sm">
                            <p className="text-lg font-semibold">Mensaje enviado</p>
                            <p className="mt-2 text-sm">Gracias por contactarme. Te responderé lo antes posible.</p>
                            <Button
                                onClick={() => window.location.reload()}
                                variant="secondary"
                                className="mt-6"
                            >
                                Enviar otro mensaje
                            </Button>
                        </div>
                    ) : (
                        <Form method="post" className="space-y-6">
                            {actionData?.error && (
                                <div className="rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">
                                    {actionData.error}
                                </div>
                            )}

                            <Field>
                                <Label className="block text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
                                    Correo electronico
                                </Label>
                                <Input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="tu@email.com"
                                    className="mt-3 w-full rounded-full border border-border bg-surface px-5 py-3 text-sm text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                                />
                                {actionData?.errors?.email && (
                                    <Description className="mt-2 text-xs text-danger">{actionData.errors.email}</Description>
                                )}
                            </Field>

                            <Field>
                                <Label className="block text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
                                    Numero de telefono (opcional)
                                </Label>
                                <Input
                                    name="phone"
                                    type="tel"
                                    placeholder="+52 (624) 123-4567"
                                    className="mt-3 w-full rounded-full border border-border bg-surface px-5 py-3 text-sm text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                                />
                            </Field>

                            <Field>
                                <Label className="block text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
                                    Mensaje
                                </Label>
                                <Textarea
                                    name="message"
                                    required
                                    placeholder="¿En que puedo ayudarte?"
                                    className="mt-3 w-full h-40 rounded-3xl border border-border bg-surface px-5 py-4 text-sm text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                                />
                                {actionData?.errors?.message && (
                                    <Description className="mt-2 text-xs text-danger">{actionData.errors.message}</Description>
                                )}
                            </Field>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                            </Button>
                        </Form>
                    )}
                </div>
            </Container>
        </main>
    );
}
