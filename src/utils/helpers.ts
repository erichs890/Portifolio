import slug from "slug";
import { ZodError } from "zod";

export function generateSlug(text: string): string {
  return slug(text, { lower: true });
}

export function sanitizeHtml(html: string): string {
  return html
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

export function formatDatetime(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("pt-BR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    return {
      success: false,
      error: error.message,
      status: error.status,
    };
  }

  // Validação (zod): devolve qual campo falhou, em vez de um 500 genérico.
  if (error instanceof ZodError) {
    const issue = error.issues[0];
    const field = issue?.path.join(".");
    return {
      success: false,
      error: field ? `${field}: ${issue.message}` : issue?.message ?? "Dados inválidos",
      status: 400,
    };
  }

  // Prisma: violação de campo único (ex.: slug de projeto ou tecnologia repetido).
  if (typeof error === "object" && error !== null && (error as { code?: string }).code === "P2002") {
    return {
      success: false,
      error: "Já existe um registro com esse nome.",
      status: 409,
    };
  }

  if (error instanceof Error) {
    return {
      success: false,
      error: error.message,
      status: 500,
    };
  }

  return {
    success: false,
    error: "Erro desconhecido",
    status: 500,
  };
}
