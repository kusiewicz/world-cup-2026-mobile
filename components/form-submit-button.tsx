import type { ReactNode } from "react";

import { Button } from "@/components/button";
import { useFormContext } from "@/hooks/use-app-form";

interface SubmitButtonProps {
    children: ReactNode;
    isLoading?: boolean;
}

export const FormSubmitButton = ({ children, isLoading: externalIsLoading }: SubmitButtonProps) => {
    const form = useFormContext();

    return (
        <form.Subscribe
            selector={(state: any) => [
                state.canSubmit,
                state.isPristine,
                state.isSubmitting,
            ]}
        >
            {([canSubmit, isPristine, isSubmitting]: any) => (
                <Button
                    variant="primary"
                    isLoading={externalIsLoading ?? Boolean(isSubmitting)}
                    disabled={!canSubmit || isPristine}
                    onPress={() => form.handleSubmit()}
                    title={String(children)}
                />
            )}
        </form.Subscribe>
    );
};

