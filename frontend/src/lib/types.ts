export type Direction = "inbound" | "outbound";
export type Transport = "phone" | "text";
export type ConversationStatus =
  | "queued"
  | "running"
  | "ending"
  | "completed"
  | "failed"
  | "invalid"
  | "cancelled";
export type EndReason =
  | "user_request"
  | "caller_hangup"
  | "agent_hangup"
  | "agent_silent"
  | "no_answer"
  | "stream_ended"
  | "duration_limit"
  | "error"
  | "worker_stopped"
  | "lease_lost"
  | "trigger_failed"
  | "no_call"
  | "turn_limit"
  | "start_refused"
  | "voicemail_ended"
  | "screener_ended";

export const END_REASON_LABELS: Record<EndReason, string> = {
  user_request: "Stopped on request",
  caller_hangup: "Caller hung up",
  agent_hangup: "Agent hung up",
  agent_silent: "Agent stayed silent",
  no_answer: "No answer",
  stream_ended: "Stream ended",
  duration_limit: "Time limit reached",
  error: "Error",
  worker_stopped: "Worker stopped",
  lease_lost: "Worker lease lost",
  trigger_failed: "Trigger failed",
  no_call: "Agent did not call",
  turn_limit: "Turn limit reached",
  start_refused: "Agent refused to start",
  voicemail_ended: "Voicemail hung up",
  screener_ended: "Screener hung up",
};

/** Who answers an outbound test call: the persona, or its phone's voicemail or call screener. */
export type AnsweredBy = "caller" | "voicemail" | "screener";
export type VoicemailKind = "iphone" | "pixel" | "carrier" | "carrier_no_tone" | "mailbox_full";
export type ScreenerKind =
  | "iphone"
  | "pixel_call_assist"
  | "google_2018"
  | "samsung"
  | "truecaller";
export type AfterScreening = "picks_up" | "voicemail" | "reply" | "declines";
/** Machine audio on a call: a spoken line is a caller turn, the tone is not. */
export type MachineLine = "greeting" | "tone" | "mailbox_full" | "screener" | "reply";

/** The persona's phone, for the calls that a run sends to its voicemail or call screener. */
export interface Answering {
  voicemail: VoicemailKind;
  /** Said in the persona's voice before the tone; null plays the voicemail's standard greeting. */
  greeting: string | null;
  screener: ScreenerKind;
  after_screening: AfterScreening;
}

type Role = "agent" | "caller";
export type Language = "en" | "hi" | "bn" | "gu" | "kn" | "mr" | "ta" | "te" | "es";
export type AgentLanguage =
  | "en-US"
  | "en-IN"
  | "en-GB"
  | "en-AU"
  | "hi"
  | "bn"
  | "gu"
  | "kn"
  | "mr"
  | "ta"
  | "te"
  | "es";
export type VoiceGender = "male" | "female" | "neutral";
type Provenance = "transmitted" | "cut" | "unconfirmed";
type WireEventKind =
  | "connect_started"
  | "ringing"
  | "answered"
  | "connected"
  | "caller_audio_start"
  | "caller_audio_end"
  | "agent_audio"
  | "clear_audio"
  | "silence_greeting"
  | "stop"
  | "caller_error"
  | "trigger_sent"
  | "waiting_for_call"
  | "caller_sound"
  | "hold_started"
  | "handover"
  | "interruption";

/** What each wire event means, from where Yaksh records it. */
export const WIRE_EVENT_HELP: Record<WireEventKind, string> = {
  connect_started: "Yaksh started the call: it dials the agent, or waits for the agent's call.",
  waiting_for_call: "Yaksh waits for the agent to call the number it leased for this test.",
  trigger_sent:
    "Yaksh tried to send the request that makes the agent call. The text below gives the result, or why it was not sent.",
  ringing: "Plivo reports that the agent's phone rings.",
  answered: "The call is answered: the agent picked up, or Yaksh took the agent's call.",
  connected: "The audio stream is open. Talk time and the recording start here.",
  caller_audio_start:
    "Yaksh started to send the caller's speech. This does not prove that the agent heard it.",
  caller_audio_end: "Yaksh stopped sending the caller's speech.",
  agent_audio:
    "Sound from the agent's side started after a quiet stretch: speech, music, a beep or line noise.",
  clear_audio:
    "The agent started to speak, so Yaksh told Plivo to drop caller speech still queued. It cuts the caller off only when the caller was still speaking.",
  silence_greeting: "The agent should speak first but stayed silent, so the caller said hello.",
  stop: "Plivo stopped the audio stream.",
  caller_error:
    "Plivo could not play the caller's audio or reported an error, or a speech or model service of the caller failed.",
  caller_sound: "The persona's voicemail played its tone.",
  hold_started:
    "The persona's call screener put the agent on hold. The text below gives the hold in ms.",
  handover: "The persona picked up after its call screener.",
  interruption:
    "A try of one of the scenario's interruptions: the caller said its fixed line over the agent, or the text below says why it did not.",
};

export const ACTIVE_STATUSES: ConversationStatus[] = ["queued", "running", "ending"];

/** Calls with audio on the line: what the Listen button can play. */
export const LIVE_STATUSES: ConversationStatus[] = ["running", "ending"];

/** How a conversation went, from its status and end reason only: what happened, not who is at
 * fault. */
export type OutcomeGroup =
  | "waiting"
  | "in_progress"
  | "completed"
  | "did_not_connect"
  | "error"
  | "cancelled";

export const OUTCOME_GROUPS: { value: OutcomeGroup; label: string }[] = [
  { value: "waiting", label: "Waiting" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "did_not_connect", label: "Did not connect" },
  { value: "error", label: "Error" },
  { value: "cancelled", label: "Cancelled" },
];

export type RunStatus = "queued" | "running" | "cancelling" | "done" | "cancelled";

export const ACTIVE_RUN_STATUSES: RunStatus[] = ["queued", "running", "cancelling"];

export type WaitingReason = "max_parallel" | "start_interval" | "worker_or_number";

export const WAITING_REASON_TEXT: Record<WaitingReason, string> = {
  max_parallel: "max parallel reached",
  start_interval: "delay between calls",
  worker_or_number: "a free worker or number",
};

export type AgentSource = "manual" | "file" | "plivo_cx" | "elevenlabs" | "vapi" | "retell";

export const SOURCE_NAMES: Record<AgentSource, string> = {
  manual: "Made in Yaksh",
  file: "Agent file",
  plivo_cx: "Plivo CX",
  elevenlabs: "ElevenLabs",
  vapi: "Vapi",
  retell: "Retell",
};

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  hi: "Hindi",
  bn: "Bengali",
  gu: "Gujarati",
  kn: "Kannada",
  mr: "Marathi",
  ta: "Tamil",
  te: "Telugu",
  es: "Spanish",
};

/** A caller's languages, the primary one first: "English + Hindi", "Hindi + Marathi, English". */
export const callerLanguages = (language: Language, additional: Language[]): string =>
  [
    LANGUAGE_NAMES[language],
    ...(additional.length ? [additional.map((other) => LANGUAGE_NAMES[other]).join(", ")] : []),
  ].join(" + ");

export const LANGUAGE_ITEMS = (Object.keys(LANGUAGE_NAMES) as Language[]).map((language) => ({
  value: language,
  label: LANGUAGE_NAMES[language],
}));

/** Each language an agent can serve, with the language a caller speaks it in. */
export const AGENT_LANGUAGES: Record<AgentLanguage, { name: string; language: Language }> = {
  "en-US": { name: "English (US)", language: "en" },
  "en-IN": { name: "English (India)", language: "en" },
  "en-GB": { name: "English (UK)", language: "en" },
  "en-AU": { name: "English (Australia)", language: "en" },
  hi: { name: "Hindi", language: "hi" },
  bn: { name: "Bengali", language: "bn" },
  gu: { name: "Gujarati", language: "gu" },
  kn: { name: "Kannada", language: "kn" },
  mr: { name: "Marathi", language: "mr" },
  ta: { name: "Tamil", language: "ta" },
  te: { name: "Telugu", language: "te" },
  es: { name: "Spanish", language: "es" },
};

export const AGENT_LANGUAGE_CODES = Object.keys(AGENT_LANGUAGES) as AgentLanguage[];

/** The agent's languages by name, in its order. */
export const languageNames = (languages: AgentLanguage[]) =>
  languages.map((code) => AGENT_LANGUAGES[code].name).join(", ");

/** The languages a caller can speak to the agent in. */
export const servedLanguages = (languages: AgentLanguage[]) =>
  new Set(languages.map((code) => AGENT_LANGUAGES[code].language));

export type NoiseSound = "street" | "cafe" | "office" | "car" | "tv" | "crowd" | "kitchen" | "wind";
export type SpeakerKind = "talks_to_caller" | "own_phone_call" | "tv";

/** A level relative to the caller's speech: 0 is as loud as the caller. */
export const MIN_DB = -30;
export const MAX_DB = 10;

export interface Sound {
  sound: NoiseSound;
  db: number;
}

export interface AutoNoise {
  db: number;
  seed: number;
}

export interface Speaker {
  kind: SpeakerKind;
  db: number;
  start_s: number;
}

/** What the agent hears behind the caller: sounds or auto noise, and a person who talks.
 * Nothing is a quiet room. */
export interface Surroundings {
  sounds: Sound[];
  auto: AutoNoise | null;
  speaker: Speaker | null;
}

export const QUIET: Surroundings = { sounds: [], auto: null, speaker: null };

/** One sound file in a call or a preview, from start_s to end_s, looped or once. */
export interface Layer {
  file: string;
  /** What plays: a noise, or a second speaker's clip. */
  sound: NoiseSound | null;
  speaker: SpeakerKind | null;
  gain: number;
  start_s: number;
  end_s: number | null;
  loop: boolean;
}

export interface SoundPlan {
  layers: Layer[];
}

/** A sound a call played behind the caller, with what a background speaker said. */
export interface PlayedSound {
  file: string;
  /** The noise that played, or null for a second speaker's clip. */
  sound: NoiseSound | null;
  speaker: SpeakerKind | null;
  start_s: number;
  end_s: number | null;
  speaker_lines: { at_s: number; text: string }[];
}

export const NOISE_SOUND_ITEMS: { value: NoiseSound; label: string }[] = [
  { value: "street", label: "Street" },
  { value: "cafe", label: "Cafe" },
  { value: "office", label: "Office" },
  { value: "car", label: "Car" },
  { value: "tv", label: "TV" },
  { value: "crowd", label: "Crowd" },
  { value: "kitchen", label: "Kitchen" },
  { value: "wind", label: "Wind" },
];

export const NOISE_SOUND_LABELS = Object.fromEntries(
  NOISE_SOUND_ITEMS.map((item) => [item.value, item.label]),
) as Record<NoiseSound, string>;

export const SPEAKER_KIND_ITEMS: { value: SpeakerKind; label: string }[] = [
  { value: "talks_to_caller", label: "Talks to the caller" },
  { value: "own_phone_call", label: "On their own phone call" },
  { value: "tv", label: "TV" },
];

export const SPEAKER_KIND_LABELS = Object.fromEntries(
  SPEAKER_KIND_ITEMS.map((item) => [item.value, item.label]),
) as Record<SpeakerKind, string>;

/** Auto noise levels, as the persona form offers them. */
export const AUTO_LEVELS: { value: number; label: string }[] = [
  { value: -20, label: "Light" },
  { value: -10, label: "Busy" },
  { value: -5, label: "Loud" },
];

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface Header {
  name: string;
  value: string;
}

export type TriggerMethod = "POST" | "GET";

export interface QueryParameter {
  name: string;
  value: string;
}

/** A POST carries its values in `body`; a GET in `query`, with no body. */
export interface Trigger {
  method: TriggerMethod;
  url: string;
  headers: Header[];
  query: QueryParameter[];
  body: Record<string, unknown> | null;
}

/** Where Yaksh sends each turn of a text agent. */
export interface Endpoint {
  url: string;
  headers: Header[];
}

export type RecordProvider = "plivo_cx";

/** The agent's address in its provider's API, where Yaksh reads its own record of each phone
 * test. */
export interface RecordSource extends Endpoint {
  provider: RecordProvider;
}

export interface OutboundSettings {
  trigger: Trigger;
  calling_numbers: string[];
  dial_window_s: number;
}

export interface AgentSummary {
  id: string;
  name: string;
  external_id: string | null;
  source: AgentSource;
  direction: Direction;
  agent_number: string | null;
  outbound: OutboundSettings | null;
  endpoint: Endpoint | null;
  record_source: RecordSource | null;
  /** The ways a run can reach the agent, phone first. */
  transports: Transport[];
  agent_speaks_first: boolean;
  /** The first is the agent's main language. */
  languages: AgentLanguage[];
  brief: string;
  current_version: number;
  /** The agent this one was forked from. */
  forked_from_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeBaseEntry {
  document_id: string;
  name: string;
}

export interface KnowledgeBaseDocument extends KnowledgeBaseEntry {
  /** Null for pasted text, which has no file. */
  media_type: string | null;
  size_bytes: number | null;
  characters: number;
  pages: number | null;
  /** PDF pages with no text, such as scanned pages. */
  empty_pages: number | null;
}

export interface Agent extends AgentSummary {
  config: string | null;
  knowledge_base: KnowledgeBaseDocument[];
  rules: AgentRule[];
}

/** A check on every judged call of the agent, judged like a criterion. Its gate is decided in
 * code before any model call. */
export interface LlmRule {
  kind: "llm";
  key: string;
  name: string;
  gate: "always" | "agent_spoke";
  applies_when: string;
  pass_when: string;
  fail_when: string;
  not_a_failure: string | null;
  role: "deciding" | "reporting";
  /** Which calls the rule checks, by who answered; "any" checks every call. */
  answered_by: AnsweredBy | "any";
}

/** A phrase or pattern that code looks for in the agent's lines. */
export interface PhraseRule {
  kind: "phrase";
  key: string;
  name: string;
  expects: "required" | "forbidden";
  match: "phrase" | "regex";
  value: string;
  where: "first_agent_turn" | "any_agent_turn";
  role: "deciding" | "reporting";
  /** Which calls the rule checks, by who answered; "any" checks every call. */
  answered_by: AnsweredBy | "any";
}

export type AgentRule = LlmRule | PhraseRule;

/** One of the agent's current rules over the judged calls that ran it as it is written now. */
export interface RuleResults {
  key: string;
  /** By outcome after labels; "not_testable" is an unsure item that needs a hidden action. */
  counts: Record<string, number>;
  /** The latest failed calls, newest first. */
  failures: { conversation_id: string; scenario_name: string; ended_at: string | null }[];
}

export interface DocumentSummary {
  id: string;
  name: string;
  media_type: string | null;
  size_bytes: number | null;
  characters: number;
  pages: number | null;
  empty_pages: number | null;
  created_at: string;
}

export interface DocumentRead extends DocumentSummary {
  text: string;
}

/** The fields an agent file from another platform fills; nothing is saved. */
export interface AgentDraft {
  provider: "plivo_cx";
  name: string | null;
  external_id: string | null;
  languages: AgentLanguage[];
  /** The file's language codes that Yaksh does not know. */
  language_note: string | null;
  config: string;
}

/** A start request read from a cURL command; nothing is saved. */
export interface StartRequestDraft {
  method: TriggerMethod;
  url: string;
  headers: Header[];
  query: QueryParameter[];
  body: Record<string, unknown> | null;
  /** The body field or query parameter that now holds {{yaksh.number}}. */
  number_field: string | null;
}

/** A Plivo account's credentials, sent with each import call and never stored. */
export interface PlivoCxAccount {
  auth_id: string;
  auth_token: string;
}

export interface PlivoCxFlow {
  id: string;
  name: string;
  state: string | null;
  /** Plivo CX's flow type, such as incoming_call or api_request. */
  type: string | null;
  updated_at: string | null;
}

export interface PlivoCxFlowPage {
  items: PlivoCxFlow[];
  /** Where the next page starts, or null after the last. */
  next_offset: number | null;
}

export type ElevenLabsRegion = "global" | "eu" | "in" | "sg";

export interface ElevenLabsAccount {
  api_key: string;
  region: ElevenLabsRegion;
}

export interface ElevenLabsAgent {
  id: string;
  name: string;
  last_call_at: string | null;
}

export interface ElevenLabsAgentPage {
  items: ElevenLabsAgent[];
  /** Where the next page starts, or null after the last. */
  next_cursor: string | null;
}

export type VapiRegion = "us" | "eu";

export interface VapiAccount {
  api_key: string;
  region: VapiRegion;
}

export interface VapiAssistant {
  id: string;
  name: string;
  updated_at: string | null;
  /** The numbers that reach the assistant; without one, an import makes it call out. */
  numbers: string[];
}

export interface VapiAssistantPage {
  items: VapiAssistant[];
  /** The creation time of the last assistant shown, where the next page starts; null after the
   * last. */
  next_cursor: string | null;
}

export interface RetellAccount {
  api_key: string;
}

export interface RetellAgent {
  id: string;
  name: string;
  updated_at: string | null;
  /** The numbers that reach the agent; without one, an import makes it call out. */
  numbers: string[];
}

export interface RetellAgentPage {
  items: RetellAgent[];
  /** Where the next page starts, or null after the last. */
  next_cursor: string | null;
}

/** The fields an agent read from a provider fills; nothing is saved. */
export interface ProviderDraft {
  name: string | null;
  external_id: string;
  languages: AgentLanguage[];
  /** The agent's language codes that Yaksh does not know. */
  language_note: string | null;
  config: string;
  direction: Direction;
  agent_numbers: string[];
  start_request: StartRequestDraft | null;
  /** The agent's text endpoint, when the provider serves Yaksh's text contract. */
  endpoint: Endpoint | null;
  record_source: RecordSource | null;
  agent_speaks_first: boolean;
  /** Why an agent that answers calls has no number: none reaches it, or the lookup failed. */
  number_note: string | null;
}

export interface AgentInput {
  name: string;
  external_id: string | null;
  direction: Direction;
  agent_number: string | null;
  outbound: OutboundSettings | null;
  endpoint: Endpoint | null;
  record_source: RecordSource | null;
  agent_speaks_first: boolean;
  languages: AgentLanguage[];
  brief: string;
  config: string | null;
  /** Sent only when the agent is added; later changes go through the knowledge base panel. */
  knowledge_base?: KnowledgeBaseEntry[];
  /** Sent only when the agent is added; later changes go through the rules panel. */
  rules?: AgentRule[];
  /** Sent only when the agent is added; it never changes. */
  source?: AgentSource;
}

/** Who receives the calls of a number: the receiving application in Settings makes it a test
 * number; a free number has no application. */
export type NumberOwner = "test" | "free" | "cx_agent" | "other" | "no_voice";

export interface PhoneNumber {
  number: string;
  alias: string | null;
  region: string | null;
  owner: NumberOwner;
  application_id: string | null;
  application_name: string | null;
  /** A test number's state; null for every other number. */
  state: "in_use" | "resting" | "ready" | null;
  /** When a resting test number may take an outbound test again; null in every other state. */
  rests_until: string | null;
}

export interface PhoneNumbers {
  items: PhoneNumber[];
  application_id: string | null;
  refreshed_at: string | null;
  /** Why the last check of the account failed; the numbers from before it stand. */
  refresh_error: string | null;
  /** Why no test can get a number now. */
  problem: string | null;
  /** Why an outbound test could not get its call now. */
  outbound_problem: string | null;
  /** How long a released number rests before an outbound test may use it. */
  rest_s: number;
}

export interface PhoneApplication {
  id: string;
  name: string | null;
  answer_url: string | null;
  /** Why the application does not send calls to this install; empty when it does. */
  problems: string[];
}

export interface PhoneAccount {
  provider: "plivo";
  credentials_saved: boolean;
  application: PhoneApplication | null;
  test_numbers: number;
}

export type VoiceProvider = "elevenlabs" | "cartesia" | "sarvam" | "azure" | "nimble";

export interface VoiceSettings {
  provider: VoiceProvider;
  id: string;
  /** The provider's speed or pace, within its range. */
  speed: number;
  /** ElevenLabs only; null for the other providers. */
  stability: number | null;
  /** The provider's model; left out for a provider without a model choice. */
  model?: string | null;
}

export interface Voice {
  id: string;
  provider: VoiceProvider;
  provider_voice_id: string;
  /** Null for a provider without a model choice. */
  model: string | null;
  name: string;
  gender: VoiceGender | null;
  accent: string | null;
  languages: Language[];
  listed_languages: Language[];
  builtin: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProviderVoice {
  id: string;
  name: string;
  gender: VoiceGender | null;
  accent: string | null;
  listed_languages: Language[];
}

/** A page of a provider's own voices. */
export interface VoiceCatalogPage {
  items: ProviderVoice[];
  /** Where the next page starts, or null after the last. */
  next_cursor: string | null;
}

/** A text-to-speech model that a voice can use. */
export interface TtsModel {
  /** Null for a provider without a model choice. */
  id: string | null;
  label: string;
  /** Equal ends: the model takes no speed setting. */
  speed_min: number;
  speed_max: number;
  /** The languages the model speaks. */
  languages: Language[];
}

/** A text-to-speech provider as the server describes it. */
export interface TtsTraits {
  provider: VoiceProvider;
  label: string;
  /** False: the provider times whole sentences, so a cut-off reply is cut at a sentence. */
  word_timestamps: boolean;
  /** It describes a voice of the account by its ID. */
  lookup: boolean;
  /** All of the provider's models, also the ones that the account does not have. A new voice
   * gets one of the account's models (`useVoiceModels`). */
  models: TtsModel[];
}

export interface VoiceInput {
  provider: VoiceProvider;
  provider_voice_id: string;
  name: string;
  languages: Language[];
  /** The provider's first model when left out. */
  model?: string | null;
  /** For a voice that the server does not look up; one it looks up gets these from the
   * provider. */
  gender?: VoiceGender | null;
  accent?: string | null;
  listed_languages?: Language[];
}

export interface VoiceEdit {
  name: string;
  languages: Language[];
}

export const VOICE_GENDER_ITEMS: { value: VoiceGender; label: string }[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "neutral", label: "Neutral" },
];

/** The gender that a select's value names; null for any other value, such as "all". */
export const voiceGender = (value: string): VoiceGender | null =>
  VOICE_GENDER_ITEMS.find((item) => item.value === value)?.value ?? null;

export interface PersonaInput {
  name: string;
  /** The persona a new one is forked from. */
  forked_from_id?: string | null;
  prompt: string;
  language: Language;
  additional_languages: Language[];
  voice: VoiceSettings;
  surroundings: Surroundings;
  /** What the persona's previews say; null says its language's sample sentence. */
  sample_line: string | null;
  answering: Answering;
}

/** A live scenario that uses a persona. */
export interface PersonaScenario {
  id: string;
  name: string;
  agent_id: string;
  agent_name: string;
}

/** A new persona written from a short line; the console picks a voice of `voice_gender`. */
export interface PersonaDraft {
  name: string;
  prompt: string;
  language: Language;
  voice_gender: VoiceGender;
  speed: number;
  surroundings: Surroundings;
  left_out: string[];
}

export interface Persona {
  id: string;
  name: string;
  builtin_key: string | null;
  prompt: string;
  /** The primary language: the caller's main one. */
  language: Language;
  /** Languages the caller can switch to during a call. */
  additional_languages: Language[];
  voice: VoiceSettings;
  voice_gender: VoiceGender | null;
  surroundings: Surroundings;
  sample_line: string | null;
  answering: Answering;
  current_version: number;
  /** The persona this one was forked from. */
  forked_from_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Fact {
  name: string;
  value: string;
}

/** One set of values a scenario plays as its own call. Every data set of a scenario has the
 * same fact names and agent data names, in the same order. */
export interface DataSet {
  /** Kept across edits, so a run can play the same data set again; new data sets have none. */
  id?: string;
  name: string;
  known_facts: Fact[];
  agent_data: Fact[];
}

/** The ceiling of the operator's limit on data sets per scenario. */
export const MAX_DATA_SETS = 50;

export interface ScenarioConfig {
  /** `{{fact name}}` takes the value of the known fact from the data set the call plays. */
  instructions: string;
  unknown_facts: string[];
  criteria: string[];
  data_sets: DataSet[];
  /** What the caller says first when it speaks first; null says its language's opening. */
  first_words: string | null;
  /** The caller's model for this scenario; null uses the settings' model. */
  caller: CallerModel | null;
  /** Fixed lines that the caller says while the agent still speaks, on phone calls. */
  interruptions: Interruption[];
}

/** A fixed line that the caller says while the agent still speaks. A wait of `after_s` starts
 * each time the agent says `agent_says`, or, with no phrase, when each answer of the agent
 * starts; only the answers from `from_answer` on start waits. The line plays when a wait ends
 * with the agent still speaking. */
export interface Interruption {
  say: string;
  agent_says: string | null;
  after_s: number;
  from_answer: number;
}

export const MAX_INTERRUPTIONS = 3;

export const MAX_INSTRUCTIONS_CHARS = 16000;

/** The most characters of a fixed line or a phrase, also after a data set fills it. */
export const MAX_LINE_CHARS = 200;

/** A scenario version as one data set played it, its placeholders filled in. */
export interface PlayedScenario {
  data_set_id: string;
  data_set_name: string;
  instructions: string;
  known_facts: Fact[];
  unknown_facts: string[];
  criteria: string[];
  agent_data: Fact[];
  first_words: string | null;
  caller: CallerModel | null;
  interruptions: Interruption[];
}

export interface CallerModel {
  model: string;
  reasoning_effort: string | null;
}

export type Category = "happy_path" | "messy_input" | "edge_case";

export const CATEGORY_ITEMS: { value: Category; label: string; hint: string }[] = [
  { value: "happy_path", label: "Happy path", hint: "A normal request with correct information" },
  {
    value: "messy_input",
    label: "Messy input",
    hint: "The caller gives wrong, partial, spelled-out or corrected information",
  },
  { value: "edge_case", label: "Edge case", hint: "Out of scope, a refusal or a hand-off" },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORY_ITEMS.map((item) => [item.value, item.label]),
) as Record<Category, string>;

export interface ScenarioInput extends ScenarioConfig {
  name: string;
  category: Category;
  /** Why the scenario exists. The caller and the judge never see it. */
  description: string | null;
  /** The persona the scenario runs with. */
  persona_id: string;
  /** The scenario of the same agent a new one is forked from. */
  forked_from_id?: string | null;
}

export interface Scenario extends ScenarioInput {
  id: string;
  agent_id: string;
  /** The generation that wrote it; null when written by hand. */
  generation_id: string | null;
  current_version: number;
  forked_from_id: string | null;
  created_at: string;
  updated_at: string;
}

/** A tool a text agent called in its turn. */
export interface ToolItem {
  id: string;
  name: string;
  arguments: string;
  output: string | null;
}

export interface Turn {
  role: Role;
  text: string;
  started_at_ms: number;
  ended_at_ms: number;
  provenance: Provenance | null;
  scripted: boolean;
  /** A recorded line of the persona's voicemail or call screener, not the persona. */
  machine: MachineLine | null;
  /** Keys the caller pressed on its phone keypad (DTMF), not words it spoke. */
  dtmf: boolean;
  /** The text agent's tool calls in this turn; empty on a phone call. */
  tools: ToolItem[];
  /** On an agent turn that starts a reply: how long the agent made the caller wait. Turns that
   * arrive live during the call have neither field. */
  response_ms?: number | null;
  /** On an agent turn that starts a reply: the agent began before the caller finished. */
  talked_over?: boolean;
  /** On a caller turn that the caller's model spoke on a phone call: where the time of its
   * reply went. Turns that arrive live during the call do not have it. */
  caller_reply?: CallerReplyTime | null;
  /** On an agent turn that starts a reply, when the agent's trace paired with it: where the time
   * of the agent's reply went. */
  agent_reply?: AgentReplyTime | null;
  /** A line of the scenario's interruption with this number, from 1. */
  interruption?: number | null;
  /** On the first turn of an interruption line that played on a phone call: when the agent's
   * speech stopped after the line. */
  agent_stop?: LineStop | null;
}

/** When the agent's speech stopped after one interruption line, from the recording. */
export interface LineStop {
  number: number;
  /** Where the line's speech started, on the call clock; null when it has none. */
  line_ms: number | null;
  result: "stopped" | "kept_talking" | "not_speaking" | "unknown";
  /** From the line's speech start to the end of the agent's speech. */
  stop_ms: number | null;
  /** The agent spoke for stop_ms or longer: Yaksh did not hear it stop. */
  at_least: boolean;
  reason: "no_line_speech" | "media_gap" | "recording_ended" | null;
}

/** Where the time of one caller reply went, from the end of the agent's speech to the caller's
 * first audio: ms by part, a part that did not happen absent. */
export interface CallerReplyTime {
  audio_index: number;
  total_ms: number;
  steps: Record<string, number>;
  /** The STT's TTFS for the agent's turn the reply answers; null when no final transcript came. */
  stt_ttfs_ms?: number | null;
}

/** Where the time of one agent reply went, from the agent's trace of the call: the agent's own
 * total in parts, and the rest of Yaksh's wait as network and telephony. */
export interface AgentReplyTime {
  /** The speech start that Yaksh heard, on the call's clock. */
  speech_ms: number;
  /** The agent's own total; null when the trace lacks it. */
  agent_ms: number | null;
  complete: boolean;
  /** The agent's total is not longer than Yaksh's wait. */
  fits: boolean;
  /** The parts add up to more than the agent's total, so Unattributed is 0. */
  overlapping: boolean;
  stt_ttfs_ms: number | null;
  /** Why the reply is not complete. */
  reason: string | null;
  /** ms by part key, with network; null for a reply that is not complete or does not fit. */
  steps: Record<string, number> | null;
}

/** The agent's response times in one call; null on a call that was not measured. */
export interface LatencySummary {
  p50_ms: number | null;
  p90_ms: number | null;
  replies: number;
  talked_over: number;
}

/** One reply on the call's clock: when the caller's reply ended, and when the agent's speech
 * began. The speech comes first in a talk-over. */
export interface Reply {
  start_ms: number;
  speech_ms: number;
}

/** One try of an interruption; `reason` is null when its line played. */
export interface InterruptionTry {
  number: number;
  reason: string | null;
  detail: string | null;
  /** When the agent's turn of the start began, on the call clock. */
  turn_started_ms: number | null;
  /** For a line that played: the agent's words in its turn up to the line's start. */
  words: string | null;
}

export interface WireEvent {
  kind: WireEventKind;
  at_ms: number;
  detail: string | null;
  interruption: InterruptionTry | null;
}

interface Validity {
  ok: boolean;
  reasons: string[];
}

export interface ConversationSummary {
  id: string;
  agent_id: string;
  agent_version_id: string;
  agent_version: number;
  agent_name: string;
  persona_id: string;
  persona_version_id: string;
  persona_version: number;
  persona_name: string;
  scenario_id: string;
  scenario_version_id: string;
  scenario_version: number;
  scenario_name: string;
  data_set_id: string;
  /** The data set's name in the scenario version the conversation played. */
  data_set_name: string;
  answered_by: AnsweredBy;
  /** How many data sets that scenario version holds; the name matters only with more than one. */
  scenario_data_sets: number;
  language: Language;
  channel: "voice";
  transport: Transport;
  caller_number: string | null;
  agent_caller_id: string | null;
  direction: Direction;
  call_uuid: string | null;
  max_duration_s: number;
  max_turns: number;
  surroundings: Surroundings;
  status: ConversationStatus;
  end_reason: EndReason | null;
  failure_reason: string | null;
  started_at: string | null;
  ended_at: string | null;
  talk_ms: number | null;
  latency: LatencySummary | null;
  /** Null for a conversation with no evaluation: one not ended yet, or cancelled before its
   * call connected. */
  evaluation: EvaluationState | null;
  recording_url: string | null;
  /** Why the caller ended the call, in its own words: not a verdict. */
  caller_reason: string | null;
  run_id: string;
  repeat: number;
  attempt: number;
  /** The conversation this one tries again. */
  retry_of: string | null;
  created_at: string;
}

export interface Conversation extends ConversationSummary {
  instructions: string;
  /** The other languages the caller could switch to, from its pinned persona version. */
  additional_languages: Language[];
  /** The persona's voicemail and call screener, as its pinned version set them; null when the
   * persona answered. */
  answering: Answering | null;
  /** What the call played behind the caller, as planned before it started. */
  sounds: PlayedSound[];
  scenario: PlayedScenario;
  transcript: Turn[];
  replies: Reply[];
  wire_events: WireEvent[];
  validity: Validity | null;
  /** The retry that replaced this conversation. */
  retried_as: string | null;
  /** Null when the call has no agent record to read. */
  agent_record: AgentRecordStatus | null;
}

export type RecordStatus = "waiting" | "found" | "missing";

export interface AgentRecordStatus {
  status: RecordStatus;
  /** Why there is no record; or, for a found one, why it can be incomplete. */
  reason: string | null;
}

export interface SavedValue {
  name: string;
  value: string;
}

export interface RecordTurn {
  role: Role;
  text: string;
  /** On the call's clock, as the transcript's turns. */
  at_ms: number | null;
  /** When its speech started, on the call's clock. */
  started_at_ms: number | null;
  /** The transcript turn it belongs to, counted from 1. */
  turn: number | null;
  /** The part of the agent that served the line: a node, state or sub-agent. */
  node: string | null;
  /** Its place among the record's lines, tool calls and moves, as the judges read them. */
  position: number;
}

export interface RecordTool {
  name: string;
  arguments: string;
  output: string | null;
  failed: boolean;
  at_ms: number | null;
  node: string | null;
  position: number;
}

/** The call came to a part of the agent: a node, state or sub-agent. The first move is where
 * the call started. */
export interface RecordMove {
  node: string;
  /** The provider's name for why the call moved. */
  via: string | null;
  at_ms: number | null;
  position: number;
}

export interface AgentRecord extends AgentRecordStatus {
  provider: RecordProvider;
  provider_label: string;
  external_id: string | null;
  /** The provider's own word for the state of the call. */
  provider_status: string | null;
  fetched_at: string | null;
  saved: SavedValue[];
  turns: RecordTurn[];
  tools: RecordTool[];
  moves: RecordMove[];
}

export interface RunInput {
  agent_id: string;
  /** Needed when the agent has both connections. */
  transport: Transport;
  /** In the order the conversations of each repeat start. */
  scenarios: RunScenario[];
  repeats: number;
  /** The server default when null. */
  max_duration_s: number | null;
  /** How many agent turns the caller answers; the server default when null. */
  max_turns: number | null;
  /** Calls of the run on the line at once; null is no run limit. */
  max_parallel: number | null;
  /** The least time between two call starts; null is no wait. */
  start_interval_s: number | null;
  /** How many times a conversation that ends with an error is tried again; the server
   * default when null. */
  max_retries: number | null;
  name: string | null;
}

export interface RunSummary {
  id: string;
  agent_id: string;
  /** How the run's conversations reach the agent. */
  transport: Transport;
  agent_version_id: string;
  agent_version: number;
  agent_name: string;
  name: string | null;
  /** The languages the run's callers speak. */
  languages: Language[];
  repeats: number;
  max_duration_s: number;
  max_turns: number;
  max_parallel: number | null;
  start_interval_s: number | null;
  max_retries: number;
  status: RunStatus;
  /** The latest attempt of each repeat of each scenario, by outcome group. */
  counts: Record<OutcomeGroup, number>;
  end_reasons: Partial<Record<EndReason, number>>;
  /** Who answered the latest attempts. */
  answered_by: Partial<Record<AnsweredBy, number>>;
  /** How many retries the run made. */
  retries: number;
  median_talk_ms: number | null;
  response_p50_ms: number | null;
  response_p90_ms: number | null;
  waiting_reason: WaitingReason | null;
  started_at: string | null;
  ended_at: string | null;
  created_at: string;
  cancelled_at: string | null;
  /** The suite run that started the run; null for a run started on its own. */
  suite_run: SuiteRunLink | null;
}

/** A scenario of a run, the personas that call it, the data sets they play and who answers. No
 * personas is the scenario's own persona; no data sets is every data set; no answers is the
 * caller. */
export interface RunScenario {
  scenario_id: string;
  persona_ids?: string[] | null;
  data_set_ids?: string[] | null;
  answered_by?: AnsweredBy[];
}

export interface Run extends RunSummary {
  scenarios: RunScenario[];
}

export interface SuiteRunLink {
  id: string;
  suite_id: string;
  suite_name: string;
  position: number;
}

export type RunResult = "running" | "judging" | "passed" | "failed" | "not_decided" | "cancelled";

/** What a suite reads from one run to give it a result. */
export interface GateNumbers {
  /** Calls that the judges score, whose evaluation is not finished. */
  pending: number;
  passed: number;
  failed: number;
  /** Calls where the caller talked and no verdict was given. */
  not_scored: number;
  pass_rate: number | null;
  coverage: number | null;
  worst: number | null;
  best: number | null;
  /** Calls where no caller talked, by their verdict with the agent rules. */
  unplayed_passed: number;
  unplayed_failed: number;
  unplayed_not_scored: number;
}

/** Every live scenario of the agent at each start, each answered by these answers. */
export interface AllScenarios {
  answered_by: AnsweredBy[];
}

/** One run of a suite run: an agent over one connection, its scenarios and settings. */
export interface SuiteEntry {
  agent_id: string;
  transport: Transport;
  scenarios: RunScenario[] | AllScenarios;
  repeats: number;
  max_duration_s: number | null;
  max_turns: number | null;
  max_parallel: number | null;
  start_interval_s: number | null;
  max_retries: number | null;
}

export interface SuiteEntryRead extends SuiteEntry {
  position: number;
  agent_name: string;
  scenario_count: number;
  /** The conversations each suite run starts for the entry. */
  calls: number;
  /** Why a start would refuse the entry now. A save keeps them. */
  problems: string[];
}

export interface SuiteRunSummary {
  id: string;
  suite_id: string;
  suite_name: string;
  required_pass_percent: number;
  result: RunResult;
  created_at: string;
  ended_at: string | null;
  cancelled_at: string | null;
  run_count: number;
  passed_run_count: number;
  conversation_count: number;
}

export interface SuiteSummary {
  id: string;
  name: string;
  required_pass_percent: number;
  /** Send it back with a change: a change of an older read is refused. */
  revision: number;
  created_at: string;
  updated_at: string;
  agent_names: string[];
  calls: number;
  last_run: SuiteRunSummary | null;
}

export interface Suite extends SuiteSummary {
  entries: SuiteEntryRead[];
}

export interface SuiteUpdate {
  revision: number;
  name?: string;
  required_pass_percent?: number;
  /** Replace the suite's entries as a whole. */
  entries?: SuiteEntry[];
}

export interface SuiteRunPart {
  run: RunSummary;
  result: RunResult;
  numbers: GateNumbers;
}

export interface SuiteRun extends SuiteRunSummary {
  /** In entry order. */
  runs: SuiteRunPart[];
}

export const FINAL_RESULTS: RunResult[] = ["passed", "failed", "not_decided", "cancelled"];

export type GenerationMode = "agent" | "knowledge_base";
export type GenerationStatus = "running" | "done" | "failed" | "stopped";

export const MAX_GENERATED = 20;
/** Scenarios one bulk change takes. */
export const MAX_BULK = 500;

/** The server's health check: it answers, and with which release. */
export interface Health {
  status: string;
  version: string;
}

/** What the server uses for a field that a request leaves out. */
export interface Defaults {
  max_duration_s: number;
  max_turns: number;
  /** Of a run. */
  max_retries: number;
  /** What the caller says first, by the persona's language, when a scenario sets none. */
  first_words: Record<Language, string>;
  /** What a voice preview says, by language, when the persona sets no sample line. */
  sample_lines: Record<Language, string>;
}

export interface GenerateInput {
  mode: GenerationMode;
  count: number;
  instructions: string;
  document_ids: string[];
  /** Spread over the new scenarios: a capability or question gets a persona again only after it got all of them. */
  persona_ids: string[];
}

export interface Generation {
  id: string;
  mode: GenerationMode;
  status: GenerationStatus;
  created_at: string;
  /** How many scenarios it was asked to write. */
  count: number;
  /** Its scenarios that are not deleted. */
  scenarios: number;
  error: string | null;
}

export type EvaluationState = "queued" | "running" | "done" | "failed";

/** The evaluation is still to come: queued, or running now. */
export function evaluationPending(state: EvaluationState | null): boolean {
  return state === "queued" || state === "running";
}

export interface Metric<T> {
  value: T;
  flags: string[];
}

export interface TurnTaking {
  expected: number;
  unanswered: number;
  talked_over: number;
  /** Waits of at least each length, by the length in ms. */
  at_least_ms: Record<string, number>;
  longest_wait_ms: number | null;
}

export interface Speaking {
  agent_ms: number;
  caller_ms: number;
  agent_share: number | null;
  longest_monologue_ms: number;
}

export interface AgentRepetition {
  runs: { text: string; count: number; at_ms: number }[];
}

/** The faults of a call saved in full, or, for a call whose worker stopped before that,
 * only that its record is incomplete. */
export type CaptureFaults =
  | {
      caller_error: string[];
      unconfirmed_caller_turns: number;
      media_gaps: number;
      media_gap_ms: number;
      worker_stall: { max_ms: number; at_ms: number } | null;
    }
  | { incomplete_record: true };

export interface Usage {
  settings: {
    llm_model: string;
    reasoning_effort: string | null;
    /** The scenario chose the model, not the settings. */
    scenario_model: boolean;
    /** Null on a text test, which has no speech-to-text or text-to-speech. */
    stt_provider: SttProvider | null;
    stt_model: string | null;
    /** The language setting the speech-to-text heard the agent with; null on older calls. */
    stt_language: string | null;
    /** Null for Azure, whose voice names its model. */
    tts_model: string | null;
    voice: VoiceSettings | null;
    /** Null on a text test and on calls from before Yaksh recorded it. */
    vad_stop_s: number | null;
    turn_max_wait_s: number | null;
  } | null;
  usage: {
    llm_prompt_tokens: number | null;
    llm_completion_tokens: number | null;
    llm_reasoning_tokens: number | null;
    llm_cache_read_tokens: number | null;
    stt_audio_seconds: number | null;
    tts_characters: number | null;
  } | null;
  bill_duration_s: number | null;
  ringing_ms: number | null;
  answered_ms: number | null;
  stream_opened_ms: number | null;
}

export type Outcome =
  | "pass"
  | "fail"
  | "not_applicable"
  | "unsure"
  | "blocked"
  | "error"
  | "pending";
export type UnsureKind = "hidden_action" | "not_confirmed_played" | "unclear";
export type Verdict = "pass" | "fail" | "not_scored";

/** One judged criterion or agent rule. */
export interface EvaluationItem {
  item_key: string;
  /** The criterion's text or the rule's name. */
  subject: string;
  role: "deciding" | "reporting";
  decided_by: "code" | "jev" | "llm";
  machine_outcome: Outcome;
  unsure_kind: UnsureKind | null;
  effective_outcome: Outcome;
  effective_unsure_kind: UnsureKind | null;
  answer: Record<string, unknown> | null;
  error_reason: string | null;
  /** How Yaksh's caller affected this criterion, by the caller check. */
  caller_effect: { owner: string; effect: string; blame: string | null } | null;
  /** What Jev chose when it answered the item first; a Jev pass has no other answer. */
  jev_choice: string | null;
  jev_probabilities: Record<string, number> | null;
}

/** The agent's response time in one call: each reply, and nearest-rank percentiles over the
 * replies it answered. */
export interface ResponseTimeMetric {
  replies: Reply[];
  p50_ms: number | null;
  p90_ms: number | null;
}

/** The parts of the agent's waits in one call, from the agent's trace; or why there are none. */
export type AgentReplyTimeMetric =
  | {
      status: "ok";
      framework: "livekit" | "pipecat";
      /** Answered waits that start at the end of the caller's speech, without talk-overs. */
      eligible: number;
      paired: number;
      /** Paired, complete and fitting: the replies with parts. */
      usable: number;
      incomplete: number;
      not_fitting: number;
      /** Agent replies in the trace with no speech in the recording. */
      not_heard: number;
      overlapping: number;
      offset_ms: number;
      steps: { key: string; p50_ms: number; p90_ms: number }[];
      stt_ttfs: { replies: number; p50_ms: number; p90_ms: number } | null;
      by_reply: AgentReplyTime[];
    }
  | { status: "no_traces" | "not_aligned" | "unknown_framework" }
  | { status: "clock_off"; clock_lag_ms: number };

/** The caller's reply time in one call, and the same for each part, over the replies that its
 * model spoke. */
export interface CallerReplyTimeMetric {
  replies: number;
  p50_ms: number;
  p90_ms: number;
  steps: { key: string; p50_ms: number; p90_ms: number }[];
  /** Over the replies that have one; null when none has. Older calls lack it. */
  stt_ttfs?: { replies: number; p50_ms: number; p90_ms: number } | null;
}

/** The caller's reply time with one model and effort over the phone calls of the last days. */
export interface ModelReplyTime {
  model: string;
  reasoning_effort: string | null;
  calls: number;
  replies: number;
  p50_ms: number;
  p90_ms: number;
  llm_p50_ms: number;
  /** The model and effort a call starts with now, unless its scenario sets its own. */
  in_use: boolean;
}

export interface CallerReplyTimes {
  days: number;
  rows: ModelReplyTime[];
}

export interface ConversationEvaluation {
  evaluation: EvaluationState | null;
  /** Why the last attempt failed. */
  failure: string | null;
  /** By metric key; empty until the evaluation is done. A call gets only the metrics its
   * facts support. */
  metrics: Partial<{
    speech: Metric<Record<"agent" | "caller", { start_ms: number; end_ms: number }[]>>;
    response_time: Metric<ResponseTimeMetric>;
    caller_reply_time: Metric<CallerReplyTimeMetric>;
    agent_reply_time: Metric<AgentReplyTimeMetric>;
    turn_taking: Metric<TurnTaking>;
    speaking: Metric<Speaking>;
    agent_repetition: Metric<AgentRepetition>;
    capture_faults: Metric<CaptureFaults>;
    usage: Metric<Usage>;
  }>;
  /** From the criteria; null when the call was not judged. */
  scenario_verdict: Verdict | null;
  conversation_verdict: Verdict | null;
  effective_scenario_verdict: Verdict | null;
  effective_conversation_verdict: Verdict | null;
  items: EvaluationItem[];
}

export const FLAG_TEXT: Record<string, string> = {
  unanswered: "Unanswered reply",
  long_wait: "Wait of 5s or more",
  dead_air: "Silence of 10s or more",
  media_gap: "Gap in the agent's media",
  monologue: "Monologue of 45s or more",
  kept_talking: "Kept talking over a line",
  repetition: "Repeated answer",
  caller_error: "Caller error",
  unconfirmed_caller_turns: "Unconfirmed caller turns",
  missing_recording: "No recording",
  no_agent_media: "No media from the agent",
  worker_stall: "Yaksh worker paused",
  incomplete_record: "Call record not saved in full",
};

/** How many of a total, with the 95% Wilson interval of the rate. */
export interface Share {
  count: number;
  total: number;
  low: number | null;
  high: number | null;
}

export interface RunNumbers {
  conversations: number;
  evaluated: number;
  pending: number;
  failed: number;
  connected: Share;
  errors_before_connect: number;
  response_p50_ms: number | null;
  response_p90_ms: number | null;
  /** Calls with a reply the agent did not answer, of the calls with turn taking. */
  unanswered: Share;
  /** Calls where the agent talked over a reply. */
  talked_over: Share;
  /** Calls with a wait of 5s or more. */
  long_wait: Share;
  /** Calls with a wait of 10s or more. */
  dead_air: Share;
  /** Nearest rank over the interruption lines whose agent speech stopped within 2s, pooled. */
  stop_p50_ms: number | null;
  stop_p90_ms: number | null;
  /** Interruption lines that played, whatever their result. */
  lines_played: number;
  /** Lines where the agent's speech stopped in time or kept on. */
  lines_measured: number;
  lines_kept_talking: number;
  /** Calls where the agent kept talking over a line, of the calls with a measured line. */
  kept_talking: Share;
  /** How many calls raised each flag. */
  flags: Record<string, number>;
}

export interface RunVerdicts {
  /** Calls whose evaluation is queued or running. */
  pending: number;
  /** Calls evaluated with no judge model: metrics, no verdict. */
  not_judged: number;
  /** The mean over scenarios of each one's passes over its scored calls. */
  pass_rate: number | null;
  /** Scored calls over judged calls; below 0.95 the worst-to-best range is the main number. */
  coverage: number | null;
  worst: number | null;
  best: number | null;
  interval_low: number | null;
  interval_high: number | null;
  pass_hat_2: number | null;
  pass_hat_2_scenarios: number;
  /** In the run's order. */
  scenarios: {
    scenario_id: string;
    name: string;
    category: Category;
    /** In repeat order; a null verdict means the evaluation failed. */
    calls: {
      conversation_id: string;
      repeat: number;
      persona_id: string;
      persona: string;
      verdict: Verdict | null;
    }[];
    passes: number;
    scored: number;
  }[];
  /** The judged conversations that no caller talked on, because the persona's voicemail or
   * call screener answered, in the run's order. The agent rules decide them, so they are not
   * in the scenario numbers. */
  unplayed: {
    conversation_id: string;
    scenario_id: string;
    scenario: string;
    repeat: number;
    persona_id: string;
    persona: string;
    answered_by: AnsweredBy;
    /** The verdict with agent rules; null when the evaluation failed. */
    verdict: Verdict | null;
  }[];
  inconsistent: string[];
  criteria: {
    scenario_id: string;
    number: number;
    text: string;
    counts: Record<string, number>;
    rate: number | null;
  }[];
  /** The agent rules the run's calls ran, by name. */
  rules: {
    key: string;
    name: string;
    role: AgentRule["role"];
    counts: Record<string, number>;
  }[];
  /** Criteria and agent rules by who decided them. */
  decided_by: Partial<Record<"code" | "jev" | "llm", number>>;
  /** Criteria and agent rules no judge could decide. */
  errors: number;
  callers: { persona: string; calls: number; likely: number; possible: number }[];
  judge_versions: { judge: string; model: string; version: string; items: number }[];
  /** Null when no judged call read an agent record. */
  agent_record: {
    provider: RecordProvider;
    calls: number;
    found: number;
    /** The calls with no record, in the run's order. */
    missing: string[];
    saved_data: Record<string, number>;
    heard: Record<string, number>;
  } | null;
}

export interface RunMetrics {
  overall: RunNumbers;
  /** By the scenario's category as it is now; a category is not versioned. */
  by_category: { category: Category; numbers: RunNumbers }[];
  by_surroundings: { surroundings: Surroundings; numbers: RunNumbers }[];
  verdicts: RunVerdicts;
}

export type LabelAnswer = "pass" | "fail" | "not_applicable" | "cannot_tell" | "blocked";
export type LabelReason =
  | "agent_error"
  | "applicability"
  | "transcript_error"
  | "spoken_form"
  | "date_or_time"
  | "read_back"
  | "window_or_order"
  | "exact_value"
  | "hidden_action"
  | "evidence_misread"
  | "criterion_ambiguous"
  | "caller_error"
  | "scenario_error"
  | "test_settings_error"
  | "line_or_audio"
  | "other";
export type Lane = "audit" | "ad_hoc";

export interface LabelRead {
  answer: LabelAnswer;
  /** Needed for a fail, can't tell or blocked. */
  reason: LabelReason | null;
  note: string | null;
  lane: Lane;
  /** Given before the labeler saw the machine result. */
  blind: boolean;
  created_at: string;
}

export interface ReviewItem {
  id: string;
  item_key: string;
  subject: string;
  role: "deciding" | "reporting";
  /** The machine result stays hidden until this labeler labels the item. */
  blind: boolean;
  machine: EvaluationItem | null;
  /** This labeler's latest label. */
  label: LabelRead | null;
}

export interface ReviewConversation {
  conversation: Conversation;
  lane: Lane;
  items: ReviewItem[];
  /** Null until this labeler has labeled every blind item. */
  verdicts: {
    scenario_verdict: Verdict | null;
    conversation_verdict: Verdict | null;
    effective_scenario_verdict: Verdict | null;
    effective_conversation_verdict: Verdict | null;
  } | null;
}

export interface QueuedReview {
  conversation_id: string;
  scenario_name: string;
  ended_at: string;
  items: number;
  labeled: number;
}

export interface JudgeAgreement {
  /** Each item counts once, by its first blind audit label. A judge version with no such label
   * is not listed: it is not yet measured. */
  versions: { judge: string; model: string; version: string; items: Share }[];
  /** Calls with a blind label on every criterion whose labels give the machine's verdict. */
  conversations: Share;
  /** Items with blind labels from two labelers where the two agree. */
  labelers: Share;
  /** Offered audit calls labeled in full. */
  offered_calls: Share;
}

export const OUTCOME_TEXT: Record<Outcome, string> = {
  pass: "Pass",
  fail: "Fail",
  not_applicable: "Not applicable",
  unsure: "Unsure",
  blocked: "Blocked",
  error: "Error",
  pending: "Labels disagree",
};

export const VERDICT_TEXT: Record<Verdict, string> = {
  pass: "Pass",
  fail: "Fail",
  not_scored: "Not scored",
};

export const DECIDED_BY_TEXT: Record<EvaluationItem["decided_by"], string> = {
  code: "Code",
  jev: "Jev",
  llm: "Judge model",
};

export const JUDGE_TEXT: Record<string, string> = {
  criterion: "Criterion",
  agent_rule: "Agent rule",
  instructions: "Instruction adherence",
  hallucination: "Hallucination",
  caller_check: "Caller check",
  saved_data: "Saved data",
  heard: "Heard",
  jev: "Jev",
};

export const UNSURE_TEXT: Record<UnsureKind, string> = {
  hidden_action: "needs an action the call cannot show, so it counts as not applicable",
  not_confirmed_played: "the caller's audio is not confirmed as played",
  unclear: "the call does not show enough",
};

export const ERROR_TEXT: Record<string, string> = {
  judge_unavailable: "The judge model was not available.",
  judge_failed: "The judge model refused, rejected the request or stopped before its answer ended.",
  answer_cut_short: "The judge model's answer reached its length limit before it ended.",
  invalid_evidence: "The judge's quotes did not match the call, twice.",
  sources_too_large: "The config or the documents are too large for one request.",
  pattern_timeout: "The pattern ran past its time limit.",
};

/** Answers that name a problem, so they say which one. */
export const NEEDS_REASON: LabelAnswer[] = ["fail", "cannot_tell", "blocked"];

export const LABEL_ANSWERS: { value: LabelAnswer; label: string }[] = [
  { value: "pass", label: "Pass" },
  { value: "fail", label: "Fail" },
  { value: "not_applicable", label: "Not applicable" },
  { value: "cannot_tell", label: "Can't tell" },
  { value: "blocked", label: "Blocked" },
];

export const LABEL_REASONS: { value: LabelReason; label: string; example: string }[] = [
  {
    value: "agent_error",
    label: "Agent error",
    example: "The agent quoted $80; the criterion says $95.",
  },
  {
    value: "applicability",
    label: "Applicability",
    example: "The judge said not applicable, but the caller asked about the price.",
  },
  {
    value: "transcript_error",
    label: "Transcript error",
    example: 'The text says "eighty"; the recording says "ninety-five".',
  },
  {
    value: "spoken_form",
    label: "Spoken form",
    example: 'The agent said "two thirty p.m."; the judge wanted "2:30 PM".',
  },
  {
    value: "date_or_time",
    label: "Date or time",
    example: '"Next Tuesday" is a different day from the one the judge took.',
  },
  {
    value: "read_back",
    label: "Read-back",
    example: "The agent read back the time but not the date.",
  },
  {
    value: "window_or_order",
    label: "Window or order",
    example: "The agent asked for the date of birth after it booked.",
  },
  {
    value: "exact_value",
    label: "Exact value",
    example: '"Ninety-five" without "dollars", which the criterion allows.',
  },
  {
    value: "hidden_action",
    label: "Hidden action",
    example: "Only the clinic's calendar can show this.",
  },
  {
    value: "evidence_misread",
    label: "Evidence misread",
    example: "The judge quoted the caller's words as the agent's.",
  },
  {
    value: "criterion_ambiguous",
    label: "Criterion ambiguous",
    example: '"Confirms the booking" can mean a read-back or a question.',
  },
  {
    value: "caller_error",
    label: "Caller error",
    example: "The caller gave the wrong date of birth.",
  },
  {
    value: "scenario_error",
    label: "Scenario error",
    example: "The scenario asks for a Sunday slot; the clinic is closed on Sunday.",
  },
  {
    value: "test_settings_error",
    label: "Test settings error",
    example: "The turn limit ended the call before the booking.",
  },
  { value: "line_or_audio", label: "Line or audio", example: "The agent's audio dropped for 3s." },
  { value: "other", label: "Other", example: "Needs a note." },
];

export type SttProvider = "deepgram" | "sarvam" | "assemblyai" | "soniox" | "gladia";

export interface SettingsValues {
  llm: { base_url: string };
  /** The provider that hears the agent on every call. */
  speech: { stt: SttProvider };
  deepgram: { base_url: string; model: string };
  sarvam_stt: { model: string };
  assemblyai: { url: string; model: string };
  soniox: { url: string; model: string };
  gladia: { url: string; model: string };
  elevenlabs: { url: string };
  cartesia: { url: string };
  sarvam_tts: { base_url: string };
  azure: { region: string };
  nimble: { base_url: string };
  caller: CallerModel;
  turn_taking: { vad_stop_s: number; turn_max_wait_s: number };
  generation: { model: string | null; reasoning_effort: string | null; timeout_s: number };
  brief: { model: string; reasoning_effort: string | null; timeout_s: number };
  judges: {
    model: string;
    reasoning_effort: string | null;
    timeout_s: number;
    sources_timeout_s: number;
    max_output_tokens: number;
    max_input_chars: number;
    jev_pass_bar: number;
  };
  /** How much one evaluator does at once, within the LLM provider's rate limits. */
  evaluation: { evaluations_at_once: number; judge_calls_at_once: number };
  worker: { phone_conversations_at_once: number; text_conversations_at_once: number };
  audit: { sample_rate: number; weekly_budget: number };
  phone: {
    ring_timeout_s: number;
    number_rest_s: number;
    timezone: string;
    application_id: string | null;
    refresh_interval_s: number;
  };
  limits: {
    default_max_turns: number;
    default_max_duration_s: number;
    max_run_conversations: number;
    max_run_repeats: number;
    max_run_retries: number;
    max_run_start_interval_s: number;
    max_scenario_data_sets: number;
  };
}

export type SecretName =
  | "llm_api_key"
  | "deepgram_api_key"
  | "sarvam_api_key"
  | "assemblyai_api_key"
  | "soniox_api_key"
  | "gladia_api_key"
  | "elevenlabs_api_key"
  | "cartesia_api_key"
  | "azure_api_key"
  | "nimble_auth_id"
  | "nimble_auth_token"
  | "typesafe_api_key"
  | "plivo_auth_id"
  | "plivo_auth_token"
  | "trigger_signing_key";

/** A saved secret, never its value. */
/** The token that opens the OTLP endpoint for agents' traces; Yaksh keeps only its hash. */
export interface TraceToken {
  /** The token's last 4 characters. */
  hint: string;
  created_at: string;
  /** The last request with this token; changes at most once in 30 s. */
  last_used_at: string | null;
  /** The last request that brought a kept span with a link key; changes at most once in 30 s. */
  last_key_at: string | null;
}

/** A new trace token: the response is the only time it is shown. */
export interface TraceTokenCreated extends TraceToken {
  token: string;
}

export interface SecretState {
  /** The last 4 characters; null for a short value. */
  hint: string | null;
}

export interface AppSettings {
  version: number;
  values: SettingsValues;
  /** Each saved secret; one that is not saved is left out. */
  secrets: Partial<Record<SecretName, SecretState>>;
  /** Each saved trigger secret, by the name a template uses as {{secrets.NAME}}. */
  trigger_secrets: Record<string, SecretState>;
}

export type SettingsProvider =
  | "llm"
  | "deepgram"
  | "sarvam_stt"
  | "assemblyai"
  | "soniox"
  | "gladia"
  | "elevenlabs"
  | "cartesia"
  | "sarvam_tts"
  | "azure"
  | "nimble"
  | "typesafe"
  | "plivo";

export interface ProviderTest {
  provider: SettingsProvider;
  ok: boolean;
  detail: string;
}

export interface ImportResult {
  changes: string[];
  skipped: string[];
  /** Keys that failed their check, with the reason: "name, name: reason". Not saved. */
  failed: string[];
  settings: AppSettings;
}

/** What forks or new data sets change, and how many to write. */
export interface ForkRequest {
  instruction: string;
  count: number;
}

/** The data sets a fork of a scenario keeps; none keeps them all. */
export interface ScenarioFork {
  data_set_ids?: string[] | null;
}

export const MAX_FORKS = 5;
