// กำหนดความยาวสูงสุดของ Description ตาม Requirement (ไม่เกิน 100 ตัวอักษร)
const DEFAULT_MAX_DESCRIPTION_LENGTH = 100;

/**
 * จัดรูปแบบและตัดข้อความ Description ให้ไม่เกิน maxLength ตัวอักษร
 * พร้อมเติม "..." ต่อท้ายหากข้อความยาวเกินกำหนด
 */
export function truncateDescription(
  text = "",
  maxLength = DEFAULT_MAX_DESCRIPTION_LENGTH
) {
  const normalized = text.replace(/\s+/g, " ").trim();

  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 3).trimEnd()}...`;
}

/**
 * เพิ่มคำหมวดหมู่ (tag) เข้าไปในช่องค้นหา โดยไม่เพิ่มซ้ำถ้ามีคำนั้นอยู่แล้ว
 */
export function appendKeyword(currentQuery, tag) {
  const existingTokens = currentQuery
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (existingTokens.includes(tag)) {
    return currentQuery;
  }

  return [...existingTokens, tag].join(" ");
}
