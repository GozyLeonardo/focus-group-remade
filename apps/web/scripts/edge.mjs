import net from "node:net";
import dns from "node:dns/promises";

/**
 * Vercel anycast returns several edge IPs for a *.vercel.app host. From some
 * networks one pair refuses TCP while another accepts it, so probes them and
 * returns chromium launch args that pin the host to a reachable edge.
 * Nothing about the site changes; this only works around local routing.
 */
export async function edgeLaunchArgs(host) {
  let ips = [];
  try {
    ips = (await dns.resolve4(host)).filter(Boolean);
  } catch {
    return [];
  }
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
