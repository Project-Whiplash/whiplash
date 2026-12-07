# Split-Pool Paging & Warm-Up Notes

- Keep a fixed 16–32 GB NVMe pagefile when running 4K ray-tracing on 32 GB system RAM hosts.
- Complete one full shader pre-warm pass before enabling RT reflections.
