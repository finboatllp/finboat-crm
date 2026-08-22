import Button from "./Button";

export default function FormActions({
  onCancel,
  submitText = "Save",
  loading = false,
}) {
  return (
    <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">

      <Button
        type="button"
        variant="secondary"
        onClick={onCancel}
        className="w-full sm:w-auto"
      >
        Cancel
      </Button>

      <Button
        type="submit"
        loading={loading}
        className="w-full sm:w-auto"
      >
        {submitText}
      </Button>

    </div>
  );
}