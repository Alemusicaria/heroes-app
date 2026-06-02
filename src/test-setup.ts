// React Router v7 uses Node's built-in undici to create Request objects during navigation.
// In vitest+jsdom, the AbortSignal produced by jsdom fails undici's `instanceof AbortSignal`
// check, so the navigation throws and never completes. We patch globalThis.Request via Proxy
// to drop the incompatible signal and let the navigation finish.
const OriginalRequest = globalThis.Request;

globalThis.Request = new Proxy(OriginalRequest, {
  construct(Target, [input, init]: [RequestInfo | URL, RequestInit?]) {
    if (init?.signal) {
      try {
        return new Target(input, init);
      } catch (e) {
        if (e instanceof TypeError) {
          const { signal: _signal, ...rest } = init;
          return new Target(input, rest as RequestInit);
        }
        throw e;
      }
    }
    return new Target(input, init);
  },
}) as typeof Request;
