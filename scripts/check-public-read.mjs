// Only report status metadata. Upstream messages may contain URLs or credentials.
export async function checkPublicRead(client, table) {
  const start = performance.now()
  const signal = AbortSignal.timeout(10_000)
  const elapsed = () => Math.round(performance.now() - start)
  let failure = 'network or client error'
  try {
    const { count, error, status } = await client.from(table)
      .select('id', { count: 'exact', head: true })
      .abortSignal(signal)
    if (!error) {
      return { ok: true, message: `✓ ${table}: public read works (${count ?? 'unknown'} rows, ${elapsed()} ms)` }
    }
    if (status) failure = `HTTP ${status}`
  } catch {
    // Handle transport exceptions as well as errors returned by the SDK.
  }
  if (signal.aborted) failure = 'timed out after 10 seconds'
  return { ok: false, message: `✗ ${table}: ${failure} (${elapsed()} ms)` }
}
