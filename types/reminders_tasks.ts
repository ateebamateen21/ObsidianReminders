type ReminderType = "absolute" | "relative";

type Reminder = {
  id: string;                       // from YAML
  type: ReminderType;               // absolute | relative
  absoluteTime?: string;            // e.g., "2025-08-23T13:29:00"
  relatedTo?: "scheduled" | "due";  // for relative
  offset?: string;     // raw ISO duration
offsetMs?: number;   // computed helper (not from YAML, you add it)

  triggerAt?: string;               // computed ISO timestamp (local)
};



export type Task = {
  id: string;            // filename without extension
  title: string;         // filename (user’s input when creating)
  details: string;       // markdown body
  status: string;        // dynamic, from plugin settings
  priority: string;      // dynamic, from plugin settings
  tags: string[];        // from YAML
  due?: string;          // ISO string or undefined
  scheduled?: string;    // ISO string or undefined
  reminders: Reminder[];
  dateCreated: string;
  dateModified: string;
  project?: string;      // optional, link to project note
};
