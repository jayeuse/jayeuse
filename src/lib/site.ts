export const EMAIL = "ceejay.feruelo@gmail.com";
export const PHONE = "+639260491761";
export const PHONE_DISPLAY = "+63 926 049 1761";
export const LOCATION = "Pasig City, Philippines";

/**
 * Path of the public résumé PDF. Keep it null until the cleaned PDF
 * (no home address, no phone numbers) is in public/, e.g.
 * "/ceejay-feruelo-resume.pdf". Every résumé link hides while null.
 */
export const RESUME_URL: string | null = null;

/** Nav order defines the section numbers used in the headings. */
export const SECTIONS = [
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Stack", id: "techstack" },
  { label: "Research", id: "research" },
  { label: "Contact", id: "contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const SECTION_IDS: string[] = ["home", ...SECTIONS.map((s) => s.id)];

export function sectionNumber(id: SectionId): string {
  return String(SECTIONS.findIndex((s) => s.id === id) + 1).padStart(2, "0");
}
