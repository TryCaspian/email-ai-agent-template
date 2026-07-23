// An AI agent with its own email inbox, in one handler.
//
// connectEmail() provisions a real inbox instantly — no domain, no DNS, no
// server. Every incoming email routes into respond(); swap its body for a call
// to your LLM or agent framework and reply.

import { CommClient } from "caspian-sdk";

// Your agent's brain. Replace this with a call to your LLM or agent.
function respond(text) {
  return `You said: ${text}`;
}

const client = new CommClient();

const connection = await client.connectEmail({ displayName: "My Agent" });
console.log(`Agent inbox ready: ${connection.address}`);

client.onMessage(async (message) => {
  await message.reply(respond(message.text));
});

console.log("Listening for email (Ctrl+C to stop)...");
await client.listen();
