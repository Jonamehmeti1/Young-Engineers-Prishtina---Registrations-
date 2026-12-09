import { programs, codingTracks } from "./programs";
import { ages, schedules, otherSchool, noSchool } from "./registration";
import { schoolsByLocation } from "./schools";
export function registrationRow(input: unknown, submittedAt = new Date().toISOString()): string[] | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const data = input as Record<string, unknown>;
  const field = (key: string, max: number) => {
    const value = data[key];
    return typeof value === "string" && value.trim().length <= max ? value.trim() : "";
  };
  const parent = field("parent_name", 100), phone = field("phone", 40), child = field("child_name", 100), age = field("child_age", 2);
  const program = programs.find(p => p.id === field("program", 60));
  const track = field("coding_track", 100), schedule = field("schedule", 40), school = field("school", 150), customSchool = field("school_other", 150);
  if ((data.website !== undefined && data.website !== "") || data.consent !== "yes" || !parent || !child || !/^[+\d\s().-]{6,40}$/.test(phone) || phone.replace(/\D/g, "").length < 6 || !ages.some(a => String(a) === age) || !program || (program.id === "coding" && !codingTracks.includes(track)) || (schedule !== "" && !schedules.includes(schedule)) || (school !== "" && !(school === otherSchool ? !!customSchool : school === noSchool || Object.values(schoolsByLocation).flat().includes(school)))) return null;
  return [submittedAt, parent, phone, child, age, program.id === "coding" ? `${program.name} — ${track}` : program.name, schedule, school === otherSchool ? customSchool : school, "", "", ""];
}
