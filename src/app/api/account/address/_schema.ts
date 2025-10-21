import { z } from "zod";

export const phoneRegex = /^[+()\-\s\d]{8,32}$/;
export const postalRegex = /^[0-9A-Za-z\-\s.]{4,20}$/;

export const AddressCreateSchema = z.object({
  label: z.string().trim().max(40).optional(),
  recipient: z.string().trim().max(120).optional(),
  phone: z.string().trim().regex(phoneRegex, "Telefone inválido").optional(),
  street: z.string().trim().min(2).max(160),
  number: z.string().trim().max(20).optional(),
  complement: z.string().trim().max(80).optional(),
  district: z.string().trim().max(80).optional(),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(40),
  postalCode: z.string().trim().regex(postalRegex, "CEP inválido"),
  country: z.string().trim().length(2).default("BR"),
  isDefault: z.boolean().optional(),
});

export const AddressUpdateSchema = AddressCreateSchema.partial();
