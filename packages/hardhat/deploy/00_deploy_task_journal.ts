import { deployScript, artifacts } from "../rocketh/deploy.js";

export default deployScript(async env => {
  await env.deploy("TaskJournal", {
    account: env.namedAccounts.deployer,
    artifact: artifacts.TaskJournal,
    args: [],
  });
}, { tags: ["TaskJournal"] });
