"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  AlertBanner,
  Button,
  InputField,
  Modal,
} from "@/components/outer-components";
import type { DiscountType, PromoFormValues } from "@/types/organizer";

interface PromoFormModalProps {
  isOpen: boolean;
  isSaving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (values: PromoFormValues) => void;
}

const INITIAL_PROMO_VALUES: PromoFormValues = {
  code: "",
  discountType: "PERCENTAGE",
  discountValue: "",
  maxUses: "50",
  expiresAtLocal: "",
};

function PromoFormModalContent({
  isSaving,
  error,
  onClose,
  onSubmit,
}: Omit<PromoFormModalProps, "isOpen">) {
  const [values, setValues] = useState<PromoFormValues>(INITIAL_PROMO_VALUES);

  const selectType = (discountType: DiscountType) => {
    setValues((current) => ({ ...current, discountType }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h2
          id="promo-modal-title"
          className="font-headline text-headline-md-mobile sm:text-headline-md text-on-surface"
        >
          New Promo Code
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-on-surface-variant hover:bg-background"
        >
          <Image
            unoptimized
            src="/icons/close.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <InputField
          id="new-promo-code"
          label="Promo Code"
          placeholder="SAVE20"
          value={values.code}
          onChange={(e) => setValues({ ...values, code: e.target.value })}
          onBlur={() =>
            setValues((current) => ({
              ...current,
              code: current.code.trim().toUpperCase(),
            }))
          }
          className="font-mono uppercase"
        />

        <div
          className="grid grid-cols-2 gap-2"
          role="radiogroup"
          aria-label="Discount type"
        >
          <button
            type="button"
            role="radio"
            aria-checked={values.discountType === "PERCENTAGE"}
            onClick={() => selectType("PERCENTAGE")}
            className={`min-h-[44px] px-3 rounded-[8px] font-body text-body-sm ${
              values.discountType === "PERCENTAGE"
                ? "border-2 border-primary bg-primary/5 text-primary font-semibold"
                : "border border-outline bg-surface text-on-surface"
            }`}
          >
            Percentage (%)
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={values.discountType === "FIXED_AMOUNT"}
            onClick={() => selectType("FIXED_AMOUNT")}
            className={`min-h-[44px] px-3 rounded-[8px] font-body text-body-sm ${
              values.discountType === "FIXED_AMOUNT"
                ? "border-2 border-primary bg-primary/5 text-primary font-semibold"
                : "border border-outline bg-surface text-on-surface"
            }`}
          >
            Fixed Amount (₹)
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InputField
            id="new-promo-val"
            label="Value"
            type="number"
            min={1}
            placeholder="Value (e.g. 20)"
            value={values.discountValue}
            onChange={(e) =>
              setValues({ ...values, discountValue: e.target.value })
            }
            className="tabular-nums"
          />
          <InputField
            id="new-promo-max"
            label="Max Uses"
            type="number"
            min={1}
            placeholder="Max Uses (e.g. 50)"
            value={values.maxUses}
            onChange={(e) => setValues({ ...values, maxUses: e.target.value })}
            className="tabular-nums"
          />
        </div>

        {error && <AlertBanner variant="error">{error}</AlertBanner>}

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="outline"
            size="md"
            disabled={isSaving}
            onClick={onClose}
            className="font-medium"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSaving}
            loadingLabel="Saving..."
          >
            Save Promo
          </Button>
        </div>
      </form>
    </>
  );
}

/** Modal for creating a percentage or fixed-amount promo code. */
export function PromoFormModal(props: PromoFormModalProps) {
  return (
    <Modal
      isOpen={props.isOpen}
      onClose={props.onClose}
      titleId="promo-modal-title"
      maxWidth="md"
    >
      {props.isOpen && (
        <PromoFormModalContent
          isSaving={props.isSaving}
          error={props.error}
          onClose={props.onClose}
          onSubmit={props.onSubmit}
        />
      )}
    </Modal>
  );
}

