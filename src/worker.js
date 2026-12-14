import { withAgentLens } from "agentlens-collector";
import site from "./site.js";

// AgentLens (https://app.asktraffic.ai) classifies every request (people, AI agents, crawlers) at the edge
// and injects its beacon into HTML. Needs the AL_KEY Worker secret plus the AL_DASHBOARD var in wrangler.jsonc;
// without both, the collector does nothing and the site handler runs untouched.
export default withAgentLens(site);
