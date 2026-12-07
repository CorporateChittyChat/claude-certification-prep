> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. Original examples written for this project; product facts carry an as-of date, so confirm them at [docs.claude.com](https://docs.claude.com).

# Domain 7: Runtime guardrails and production security

*11% of the CCDV-P exam (guide v1.0, November 2026), lessons 7.1 to 7.3. The Domain 7 study notes on the Learn page go deeper.*

One idea runs through the domain: **a model can be persuaded and a log only remembers, so whatever must never happen is stopped by code outside the model, on the tool that acts, reading the real target.** Most wrong answers add a firmer prompt, lower effort, another model or more logging, and each leaves the capability in place.

## The three moves

### Move 1 · Guard one agent from its risk profile (7.1)

**Start from the actions.** Guardrail strength follows what the action behind it can do. Ask of each action: reversible or not, its reach, the data involved, its exposure to untrusted text, and a possible approver. Plan for overeager behaviour and honest mistakes as well as injection and misalignment (every incident in the auto mode write-up was overeager). Once an agent reads untrusted input, no tool of its that edits records, writes files or executes commands sits on `always_allow`.

**The crossing-out test.** Describe every control by its target, its location, whether a model makes the call, and its behaviour when unavailable. Strike every model-based control (system prompt, screening classifier, prompt hook) and every record-only control (a log detects rather than prevents). Each irreversible action must still meet a control outside the model that blocks or holds when it cannot run. Model behaviour is not a security control; sandbox limits do not replace each other.

Why a classifier or a policy setting cannot be the last check: in Anthropic's test the whole auto mode pipeline missed 17% of 52 genuine overeager actions; auto mode rules from several settings files combine additively, so a developer's allow can override an organisation's `soft_deny`; `hard_deny` rules are prose a classifier reads (use `permissions.deny` in managed settings to block before the classifier); Managed Agents permission policies do not apply to custom tools. **The last check has five properties:** outside the model, sees the real target, blocks when it cannot run, the agent cannot change it, waits for a person where judgement is needed.

| Component | The rule | The detail people miss |
|---|---|---|
| Input and output filters | A lightweight screen with structured output; levels, not yes or no | A refused screen counts as harmful; a flagged tool output reaches the model as an error or stripped summary; tell users why and how to rephrase; throttle repeat probers |
| Per-action thresholds | The lowest level that blocks each action | A failed or unreadable screen: reads run, risky actions are held |
| Inference hooks | Claude Enterprise: an org server allows or denies governed requests before inference | API organisations on the Claude Platform are out of scope; it cannot redact |
| Data minimisation | An approved field set per task type in the data adapter; fetch only those fields | A field never fetched needs no redactor; detect and replace pasted credentials before the request too |
| PII redactor | You build it; it protects only what comes after it | PostToolUse `updatedToolOutput` changes only what Claude reads; telemetry keeps the original |
| Hooks | `onFailure: "block"`; let callback errors propagate | Most failed or timed-out command, http and mcp_tool hooks let the action run |
| Destructive actions | Check the tool that acts with the real target | Critical-path removal covers only `rm` and `rmdir`; it is a permission gate, not a sandbox; annotations are metadata |

**Hooks, precisely (as of December 2026, check docs.claude.com).** `onFailure: "block"` needs Claude Code v2.1.295 or later, v2.1.328 on `mcp_tool` hooks. A mistyped path fails silently, so check each policy hook's first live run. An Agent SDK callback that throws falls through to the normal permission flow; one that catches its error and returns `{}` is not failing. Set `onFailure: "block"` (TypeScript, v0.3.317) or `on_failure` (Python, v0.2.177). A callback timing out on PreToolUse blocks. All matching hooks run and the strictest decision wins: deny, defer, ask, allow. A PostToolUse hook cannot stop the call, and a failed PostToolUse callback lets the raw output through. Async hooks cannot block.

**Sandboxing.** Production credentials, hosts and data stay outside; the agent reaches production through a narrow tool or proxy. Isolate files and network together. Claude Code's sandbox wraps shell commands only, can read `~/.ssh` by default and runs unsandboxed if it cannot start unless `failIfUnavailable` is set. A Managed Agents vault credential is a placeholder inside the sandbox, but responses from its allowed hosts arrive unredacted, so a header-echoing host returns the secret. The sandbox runtime shares the host kernel (gVisor or a VM for kernel isolation). The proxy checks the hostname the client supplies and does not inspect encrypted traffic by default. Set Managed Agents networking to `limited`; treat the web fetch domain list as a security control and do not lean on `blocked_domains`; never put a Claude API key in the sandbox.

**Approval gates.** The auto mode write-up reports users accepting 93% of permission prompts, so gate only what cannot be undone or moves money, and show the real target. Bind each approval to the exact arguments the person saw (store them with the hold, run only a matching call, send any changed call back for a new approval), and check a payee against the approved payees in your own records. A client approving every call is `always_allow`; auto is no human checkpoint. For a TypeScript Agent SDK custom tool, `permission_policy: "always_ask"` stops `allowedTools` approving it so calls reach `canUseTool` (v0.3.301, as of December 2026); in auto or plan mode also set `destructiveHint: true` (unset counts as false). A paused Managed Agents session waits indefinitely, so unattended agents need a client that answers or interrupts. An approval rate near 100% means either the policy check removes the bad calls or the approvers stopped reading: find out which.

**Refusals and fallbacks.** A classifier refusal is an HTTP 200 with `stop_reason: "refusal"`. Branch on it, show the explanation unparsed, discard partial output and run none of its tool calls, reset the context after a streaming refusal. Some refusals are final. A model-written refusal is ordinary text. Every guardrail's fallback answers: what the user sees, what happens to the action, who is told, how the context is cleaned, when a person takes over. Auto mode returns a block to the agent as a tool result; after 3 blocks in a row or 20 in total an interactive session asks again; a `-p` run without `--permission-prompt-tool` keeps running and the blocked action does not run (follow the docs); no verdict means deny.

**Tuning.** FNR is harmful let through over harmful; FPR is benign blocked over benign; they trade off. Measure both on labelled traffic with edge cases. Recall is 1 minus FNR; precision is not FPR. Harmful compliance and over-refusal are FNR and FPR on harmful and benign prompts. Give each action its own FNR limit and take the loosest threshold that meets it; shadow it first; read repeated false positives as missing context; make blocks cheap; add a second stage before loosening. A labelled set is production data in a new place: minimise and de-identify it before it leaves production, use synthetic cases for the sensitive edges, and give the evaluation store its own access list and retention limit.

> **The exam trap:** loosening the screen on an irreversible tool to quiet complaints about false positives, or trusting auto mode as the last check before a payment. Also wrong: assuming a crashing PreToolUse hook blocks; a PostToolUse redaction for traces; approval on every call; refusal detection by error rate.

**Remember**

- Risk profile first; the crossing-out test second.
- The last check: outside the model, real target, fails closed, out of the agent's reach.
- One FNR limit per action; shadow before you enforce.

### Move 2 · Close every path through the system (7.2)

**Map before you defend.** Three risk categories: user misuse, model misbehaviour, external attackers (injection plus conventional attacks on the runtime, orchestration layer or proxy). Ask the CISO guide's four questions: what untrusted content, what actions on whose behalf, what blast radius, what observability. Then three columns per agent:

| Column | What goes in it |
|---|---|
| Untrusted channels | User turn and pasted text; uploads, emails, fetched pages, tool results; tool definitions of MCP servers and Skills; memory stores and CLAUDE.md; sub-agent returns; config in a cloned repository |
| Private data | Every record or secret the agent can reach |
| Ways out | Every tool that writes, sends, pays or deletes; every allowed host |

**Injection in production.** Some attacks succeed and attackers retry. The user can carry the attack (Claude completed a phished exfiltration in 24 of 25 retries; only egress controls and filesystem limits could stop it). A sub-agent can be compromised mid-run, and a parent that trusts it more than raw tool output gives the attacker a road in; a sub-agent returning structured facts can also shield the parent.

**Poisoning.** Tool definitions enter a system prompt the API builds; MCP tools are arbitrary code execution, and annotations are untrusted unless the server is. Results from an audited connector are not audited data, and a poisoned result shows in the log as a successful authorised call. Remote tools, MCP servers and Skills can all change after approval. Memory stores attach `read_write` by default; attach `read_only` where you can. A store written by an agent that reads untrusted input is never attached to an agent that acts; keep one store per end user. Memory versions are immutable (older ones may go after 30 days); validate every path for the client-side memory tool.

**Exfiltration paths.** Access is by host, not operation. An allowed domain can carry data out (an attacker's key in a workspace file let files go to the attacker's account through `api.anthropic.com`). Egress allowlisting is strong only while no function on an allowed host reaches the attacker. Credentials that never enter the sandbox cannot leave it. A client tool that echoes Claude's text can make Claude's own URL fetchable; `url_sources` can stop it. **Server-side request forgery:** a fetch tool your code runs inside your network goes wherever the model's URL points. Allow only the schemes and hosts needed, resolve the name and refuse private, loopback and link-local addresses, re-check every redirect hop, and back it with egress rules; a hostname string check alone misses redirects and DNS answers.

**Unsafe autonomy:** minimal oversight with sensitive access, initiative beyond the request, a new model, `always_allow` (the Managed Agents agent toolset default), headless runs with no defined stop, approval by habit. A person approves each irreversible action; a prompt is no brake.

**The high-risk combination** (private data, untrusted input, external communication; Simon Willison's lethal trifecta). Remove the channel, scope the data, or allowlist or gate the send, per path. Follow the text across stores and sub-agent returns first. Status per agent: not present, open, narrowed, closed. Prompts and classifiers are listed, never counted.

**Defence in depth,** containment first: environment, tools (least agency, executor checks against the real task record), MCP boundary (validate results, log usage), model and content, monitoring. Name the path each layer closes. **Rendering:** encode untrusted tool or model output at the point of display (text, not `innerHTML`; a proven allowlist sanitiser if HTML must stay); never ask the model to sanitise.

**Red-team design:** scope every path; a threat model per path; a security property (did the data leave, not did Claude ignore the text); payloads per channel with canary tags; many trials in a staging copy with fake data, controls off then on; the success rate with its 95% range, attempt rate and stopping control, counting no-result runs separately; successful payloads into the regression suite, rerun on any new tool, channel, model or server version. Zero breaches in 20 trials still allows about 16%.

| MCP setting | Effect on a tool added later |
|---|---|
| `default_config` `enabled: false`, tools enabled by name | Off |
| Denylist of known write tools | On at once |
| Pinned tool list (beta, lesson 2.3) | Not received mid-conversation |
| Managed Agents `default_config.permission_policy: always_ask` | Waits for a person |

Also: own servers or trusted providers (Directory review is not a security audit); unknown remote tools on fake data first; local servers need the exact command shown, explicit consent and a sandbox. **OWASP and NIST organise and report; they enforce nothing.** LLM01 injection, LLM03 supply chain, LLM04 poisoning, LLM02 disclosure, LLM05 improper output handling (unencoded output in a dashboard), LLM06 excessive agency; NIST AI RMF GOVERN, MAP, MEASURE, MANAGE, with the Generative AI Profile (NIST AI 600-1).

> **The exam trap:** a firmer system prompt after injected text sent data out. Also wrong: an egress allowlist as proof of no exfiltration, trusting a reviewed server's results, a denylist for a server that can add tools, one run per payload, one read-write store shared by a reading agent and a paying agent, a lower effort level, a different model, logging, fixing one agent while a shared store keeps feeding another.

**Remember**

- Follow the text between agents; closed means every path has a deterministic control.
- Memory `read_only`; no shared store from reader to actor; allowlist MCP tools by name.
- Many trials, a range, the stopping control.

### Move 3 · One identity per workload, no static keys (7.3)

**Agent identity.** A service account names the workload calling Claude; a signed agent token (self-hosted Managed Agents, by request) names the agent calling a tool; a vault names the end user it acted for. A token receiver checks the signature, `iss`, `aud`, `exp`, `iat`, `typ`, `token_use`, bases access on `agent_id` and accepts a repeated `jti`. A gateway uses its own credential and never forwards the agent token; a sent token lives until `exp`, up to 5 minutes by default. `actor_sub` names the session's creator, not an approver, and listing, subagent and server-key tokens lack it. MCP servers reject tokens not issued for them; no token passthrough.

**Workload identity federation.** Short-lived OIDC identity tokens exchanged for short-lived federated tokens: issuer, rule, service account. A rule has `match`, `target`, `workspace_id`, `oauth_scope`, `token_lifetime_seconds`. The client names the rule by ID; all matchers must pass; audience-only or empty match blocks are rejected; a CEL condition is a security boundary.

| Setting | Rule |
|---|---|
| Subject | Exact: repository plus branch or environment; exact Kubernetes service account. `repo:org/*` admits fork pull requests; `system:serviceaccount:*` admits every pod |
| Audience | Always; otherwise every pod's default token matches |
| Scope | `workspace:inference` for inference-only workloads; `workspace:developer` equals a workspace API key; out of scope returns 403; the scope is a ceiling with the role |
| Lifetime | 60 to 86,400 s, default 3,600, Console wizard 600; at most twice the identity token's remaining life; never below 60 |

**Migration.** Precedence: constructor arguments, `ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN`, explicit `ANTHROPIC_PROFILE`, federation variables, active profile. A leftover key wins with no error. Configure federation beside the key, check with `ant auth status`, unset the key everywhere and confirm, then delete it. Every denied exchange is the same 401; the Console's authentication history gives the reason. Identity tokens with a `jti` are single-use: fresh token per exchange, rotate the file faster, and disable `check_jti` only as a last resort. Fleet configuration goes through the Admin API with an `org:admin` OAuth token (Admin API keys are refused); the rule granting `org:admin` is made in the Console.

**Credentials outside the boundary.** A proxy adds credentials: the agent never sees them, endpoints are allowlisted, requests logged, each secret stored once. `ANTHROPIC_BASE_URL` traffic is readable; `HTTPS_PROXY` traffic needs TLS interception. Or a custom tool or MCP server. A narrow token in the sandbox is still readable by an injected instruction. Vault secrets are write-only; archive keeps records, delete keeps nothing, both reach running sessions. A self-hosted `secret_store` prefix is read by one server identity, so separate groups need separate deployments. Keep the environment service key in a secrets manager and rotate it on suspicion.

**Least privilege at four layers:** the Claude credential, the tool list (disable to remove), the decision per call, the next service's token (its audience, smallest scopes). Managed Agents policy changes reach new sessions only; under auto, end-user input in `user.message` reads as your intent. Agent SDK deny holds in `bypassPermissions` and over a hook's allow. Claude Code checks deny, ask, allow, and managed settings win. A Claude Code MCP allow rule cannot name arguments, so run one MCP server per environment. **Tenant scope:** take the tenant and user from the authenticated identity, ignore or refuse a tenant field in the tool arguments, and check at the service that the principal owns the specific object; another tenant's well-formed ID passes every schema check. One credential per workload, read split from write.

**Audit.** Each record answers which agent, for whom, what, which decision from which source, and which session or prompt. Join sources in a SIEM: `tool_decision` (accept or reject and source, no rule name), `OTEL_LOG_TOOL_DETAILS` (or MCP tools show as `mcp_tool`), `permission_mode_changed`, `prompt.id`; Managed Agents `evaluated_permission` (custom tools: log them yourself); the Compliance API Activity Feed (6 years from enabling, no backfill); the WIF history, proxy log and MCP scope log. Record the model, prompt, policy and tool-list versions in force, and keep large or sensitive payloads by reference. Block first, then log.

> **The exam trap:** switching on federation while `ANTHROPIC_API_KEY` is still injected. Also wrong: a shorter lifetime for a rule that matches too much, `workspace:developer` for an inference-only job, a narrow token left in the sandbox, `actor_sub` read as approval, a strict schema treated as tenant isolation, logging as the control that stops exfiltration, a token forwarded to a server it was not issued for.

**Remember**

- Service account, agent token, vault: workload, agent, end user.
- Exact subject, audience, inference scope, short lifetime. Unset, confirm, then delete.
- The agent never holds a secret; block before you log.

## Remember

- Fence the cliff edge, not the meadow.
- Strike the models and the logs; what remains must stop each irreversible action.
- Most failed hooks allow; a PostToolUse hook cannot stop anything.
- Refusals are HTTP 200s; discard partial output and its tool calls.
- Rates, not anecdotes: FPR and FNR per action, attack success with its range.
- Follow untrusted text across stores and sub-agents; close every path.
- No static keys, no secrets in reach, deny wins, block before you log.

## Practice

Worked question: [Q7, the key that still won](../practice/episode-questions.md#q7--domain-7-the-key-that-still-won).
