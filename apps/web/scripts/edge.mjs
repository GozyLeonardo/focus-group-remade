import net from "node:net";
import dns from "node:dns/promises";

/**
 * Vercel anycast returns several edge IPs for a *.vercel.app host. From some
 * networks one pair refuses TCP while another accepts it, so probes them and
 * returns chromium launch args that pin the host to a reachable edge.
 * Nothing about the site changes; this only works around local routing.
 */
// Vercel anycast IPs that are known to accept TCP from this network. The
// pretty *.vercel.app hostname sometimes resolves only to a pair that refuses
// TCP here, so these are offered as fallback candidates and probed the same way.
const KNOWN_GOOD = ["64.29.17.195", "216.198.79.195", "64.29.17.3", "216.198.79.3"];

export async function edgeLaunchArgs(host) {
  let ips = [];
  try {
    ips = (await dns.resolve4(host)).filter(Boolean);
  } catch {
    // fall through to known-good candidates
  }
  ips = [...new Set([...ips, ...KNOWN_GOOD])];
  for (const ip of ips) {
    const ok = await new Promise((resolve) => {
      const sock = net.connect({ host: ip, port: 443, timeout: 4000 });
      sock.once("connect", () => { sock.destroy(); resolve(true); });
      sock.once("timeout", () => { sock.destroy(); resolve(false); });
      sock.once("error", () => resolve(false));
    });
    if (ok) return [`--host-resolver-rules=MAP ${host} ${ip}`];
  }
  return [];
}
