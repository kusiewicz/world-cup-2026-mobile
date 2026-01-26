import { FormTextInput } from "@/components/form-text-input";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { FormErrorField } from "../components/form-error-field";
import { FormFieldsContainer } from "../components/form-fields-container";
import { FormSubmitButton } from "../components/form-submit-button";


export const { fieldContext, formContext, useFieldContext, useFormContext } =
    createFormHookContexts();

export const { useAppForm, withFieldGroup } = createFormHook({
    fieldComponents: { TextInput: FormTextInput },
    formComponents: { ErrorField: FormErrorField, FieldsContainer: FormFieldsContainer, SubmitButton: FormSubmitButton },
    fieldContext,
    formContext,
});
