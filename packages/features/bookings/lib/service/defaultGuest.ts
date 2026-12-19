// For a collective event awaiting its second host, invite a configured
// guest without including their address in the public booking link.
export function withDefaultGuest(
  guests: readonly string[],
  eventId: number,
  collective: boolean,
  hosts: readonly { email: string }[],
  booker: string,
  configuredId?: string,
  configuredEmail?: string
): string[] {
  const email = configuredEmail?.trim().toLowerCase();
  if (!collective || hosts.length !== 1 || eventId <= 0 || String(eventId) !== configuredId ||
      !email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return [...guests];
  const present = [booker, hosts[0].email, ...guests].some(value => value.trim().toLowerCase() === email);
  return present ? [...guests] : [...guests, email];
}
