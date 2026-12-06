import test from "node:test";
import assert from "node:assert/strict";
import {POLICY, acceptedBuild, relayAdmission, authorized, body, signalDescription, turnServers} from "../src/policy.mjs";
import worker from "../src/worker.mjs";
const now = Date.UTC(2026, 10, 24, 12);
const usage = {scope: "account-shared-realtime-egress", complete: true, bytes: 0, asOf: now,
  periodStart: Date.UTC(2026, 10, 1), periodEnd: Date.UTC(2026, 11, 1)};
const env = {TURN_MODE: "guarded-payg", TURN_PAYG_RISK_ACCEPTED: "true", TURN_CUTOFF_BYTES: String(POLICY.cutoffBytes)};
test("the 1.6 local and release pair fit without retiring any of twelve deployed identities",()=>{
  const previous=Array.from({length:12},(_,i)=>`approved-release-build-${i}`);
  const next=["approved-1.6.0-local-build19","approved-1.6.0-stable-release"];
  const vars={ACCEPTED_BUILD_IDS:JSON.stringify([...previous,...next])};
  for(const identity of [...previous,...next])assert.equal(acceptedBuild(identity,vars),identity);
  assert.throws(()=>acceptedBuild("unapproved-client-build",vars),{status:409,code:"matching_build_required"});
  const full=[...previous,...next,...Array.from({length:POLICY.maxAcceptedBuilds-previous.length-next.length},
    (_,i)=>`approved-future-test-build-${i}`)];
  assert.equal(full.length,POLICY.maxAcceptedBuilds);
  assert.equal(acceptedBuild(full.at(-1),{ACCEPTED_BUILD_IDS:JSON.stringify(full)}),full.at(-1));
  assert.throws(()=>acceptedBuild(next[0],{ACCEPTED_BUILD_IDS:JSON.stringify([...full,"one-build-too-many"])}),
    {status:503,code:"builds_not_configured"});
  assert.equal(POLICY.maxRooms,8);
  assert.equal(POLICY.maxPlayers,4);
  assert.equal(POLICY.cutoffBytes,800000000000);
});
test("disabled relay is the default; soft controls never advertise a hard billing cap", async () => {
  assert.throws(() => relayAdmission({env: {}, usage, now}), /turn_disabled/);
  assert.throws(() => relayAdmission({env: {...env, TURN_PAYG_RISK_ACCEPTED: "false"}, usage, now}), /turn_disabled/);
  const health = await worker.fetch(new Request("https://example.test/health"), {});
  assert.deepEqual(await health.json(), {service: "pokebonk-coop", enabled: false, turn: "disabled", hardBillingCap: false, maxPlayers: 4});
  const disabled = await worker.fetch(new Request("https://example.test/v1/connection-policy"), {});
  assert.equal(disabled.status, 503);
});
test("stale/missing/partial/other-service usage and exhausted reservations fail closed", () => {
  for (const value of [undefined, {...usage, asOf: now - 121000}, {...usage, complete: false},
    {...usage, scope: "this-app-only"}, {...usage, periodEnd: now}, {...usage, asOf: now + 1}])
    assert.throws(() => relayAdmission({env, usage: value, now}), /fresh_account_usage_required/);
  assert.throws(() => relayAdmission({env, usage: {...usage, bytes: POLICY.cutoffBytes}, now}), /budget_exhausted/);
  assert.throws(() => relayAdmission({env, usage, reservedBytes: POLICY.cutoffBytes, now}), /budget_exhausted/);
  assert.throws(() => relayAdmission({env: {...env, TURN_CUTOFF_BYTES: "900000000000"}, usage, now}), /invalid_budget/);
  assert.throws(() => relayAdmission({env, usage, activeLeases: POLICY.maxRelayLeases, now}), /capacity_reached/);
  assert.equal(relayAdmission({env, usage, now}).expiresAt, now + 300000);
});
test("secret validation, body limits, data-only SDP and fixed TURN origins reject unsafe input", async () => {
  assert.equal(await authorized("Bearer " + "a".repeat(43), "a".repeat(43)), true);
  assert.equal(await authorized("Bearer " + "b".repeat(43), "a".repeat(43)), false);
  assert.equal(await authorized("Bearer short", "short"), false);
  await assert.rejects(body(new Request("https://example.test", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({large: "x".repeat(200)})}), 100), /body_too_large/);
  assert.throws(() => signalDescription({type: "offer", sdp: "v=0\r\nm=video 9 UDP\r\n"}), /data_channel/);
  assert.throws(() => turnServers({iceServers: [{urls: ["turn:attacker.invalid:3478"], username: "user", credential: "x".repeat(32)}]}), /invalid_issuer/);
  const servers = turnServers({iceServers: {urls: ["stun:stun.cloudflare.com:3478", "turn:turn.cloudflare.com:3478?transport=udp"], username: "user", credential: "x".repeat(32)}});
  assert.equal(servers[0].urls.length, 1);
});
test("public routes, guessed admin routes and bad admin bearers never reflect permanent service credentials",async()=>{
  const privateEnv={...env,SERVICE_ENABLED:"true",ADMIN_TOKEN:"a".repeat(43),
    TURN_API_TOKEN:"issuer-fixture-not-a-live-secret",CF_USAGE_API_TOKEN:"monitor-fixture-not-a-live-secret"};
  for(const [path,status] of [["/health",200],["/v1/connection-policy",200],["/admin/status",401],
    ["/admin/issue",401],["/internal/issue",404],["/.env",404],["/cloudflare-coop.json",404]]){
    const response=await worker.fetch(new Request("https://example.test"+path,{
      headers:{Authorization:"Bearer "+"b".repeat(43)}}),privateEnv);
    assert.equal(response.status,status,path);
    const text=await response.text();
    for(const key of ["ADMIN_TOKEN","TURN_API_TOKEN","CF_USAGE_API_TOKEN"])
      assert.equal(text.includes(privateEnv[key]),false,"Permanent credential reflected by "+path);
    assert.equal(response.headers.get("Cache-Control"),"no-store");
  }
});
