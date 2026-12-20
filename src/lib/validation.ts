import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const CreateProjectSchema = z.object({
  title: z.string().min(3, "Título deve ter no mínimo 3 caracteres").max(200),
  titleEn: z.string().max(200).optional().or(z.literal("")),
  description: z
    .string()
    .min(10, "Descrição deve ter no mínimo 10 caracteres")
    .max(5000, "Descrição deve ter no máximo 5000 caracteres"),
  descriptionEn: z.string().max(5000, "Descrição (EN) deve ter no máximo 5000 caracteres").optional().or(z.literal("")),
  longDescription: z.string().max(50000, "Descrição longa deve ter no máximo 50000 caracteres").optional().or(z.literal("")),
  longDescriptionEn: z.string().max(50000, "Descrição longa (EN) deve ter no máximo 50000 caracteres").optional().or(z.literal("")),
  summary: z.string().max(220).optional().or(z.literal("")),
  summaryEn: z.string().max(220).optional().or(z.literal("")),
  highlights: z.array(z.string().max(140)).max(3).optional(),
  highlightsEn: z.array(z.string().max(140)).max(3).optional(),
  categories: z.array(z.enum(["WEB", "MOBILE", "DATA", "AI", "SECURITY", "SYSTEMS"])).optional(),
  featuredStack: z.array(z.string().max(40)).max(5).optional(),
  projectDate: z.string().nullable().optional(),
  order: z.number().int().optional(),
  coverImage: z.string().optional().or(z.literal("")),
  images: z.array(z.string().url()).max(12).optional(),
  repositoryUrl: z.string().optional().or(z.literal("")),
  liveUrl: z.string().optional().or(z.literal("")),
  status: z.enum(["IN_DEVELOPMENT", "IN_PRODUCTION", "FINISHED"]).optional(),
  projectRole: z.enum(["CREATOR", "CO_CREATOR", "COLLABORATOR"]).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  technologies: z.array(z.string()).optional(),
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

export const UpdateProjectSchema = CreateProjectSchema.partial();

export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;

export const TechnologySchema = z.object({
  name: z.string().trim().min(1, "Nome da tecnologia é obrigatório").max(50),
  slug: z.string().min(1).max(50).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  icon: z.string().optional(),
});

export type TechnologyInput = z.infer<typeof TechnologySchema>;
