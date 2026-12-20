type Rule = { min: number; max: number; valid: (value: string) => boolean; hint: string };

export const contactRules: Record<string, Rule> = {
  username: {
    min: 2, max: 80,
    valid: value => /^\p{L}[\p{L}\p{M}]*(?:(?:[.'’-] ?| )\p{L}[\p{L}\p{M}]*)*\.?$/u.test(value)
      && (value.match(/\p{L}/gu)?.length ?? 0) >= 2,
    hint: "Enter 2–80 characters using letters, spaces, apostrophes, full stops or hyphens.",
  },
  phone: {
    min: 10, max: 10,
    valid: value => /^[6-9][0-9]{9}$/.test(value),
    hint: "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.",
  },
  email: {
    min: 6, max: 254,
    valid: value => {
      const [local, domain, extra] = value.split("@");
      return extra === undefined && !!domain && local.length <= 64
        && /^[a-z0-9_+%'-]+(?:\.[a-z0-9_+%'-]+)*$/i.test(local)
        && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain);
    },
    hint: "Enter a complete email address, for example name@example.com.",
  },
  project_location: {
    min: 2, max: 120,
    valid: value => /\p{L}/u.test(value) && /^[\p{L}\p{M}\p{N} .,'’()/#&-]+$/u.test(value),
    hint: "Enter a city or area in 2–120 characters. Include at least one letter.",
  },
  message: {
    min: 5, max: 1500,
    valid: value => /\p{L}/u.test(value) && /^[\p{L}\p{M}\p{N}\p{P}\p{Sc} +=×°\r\n]+$/u.test(value),
    hint: "Describe your project in 5–1,500 characters using text, numbers and punctuation.",
  },
  budget: {
    min: 1, max: 30,
    valid: value => /\d/.test(value) && /^[\d₹ ,.\-]+(?:lakh[s]?|crore[s]?|cr|l|k)?$/i.test(value),
    hint: "Enter a budget such as 500000 or 5 lakh.",
  },
};

export function contactError(name: string, raw: string) {
  const rule = contactRules[name];
  const value = raw.trim().normalize("NFC");
  if (!rule || (name === "budget" && !value)) return "";
  if (!value) return "This field is required.";
  return value.length >= rule.min && raw.length <= rule.max && rule.valid(value) ? "" : rule.hint;
}
