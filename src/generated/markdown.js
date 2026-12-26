async function Module(moduleArg = {}) {
  var Module = moduleArg;
  var aa = !!globalThis.window,
    ba = !!globalThis.WorkerGlobalScope,
    f =
      globalThis.process?.versions?.node &&
      globalThis.process?.type != 'renderer';
  if (f) {
    let { createRequire: a } =
      globalThis.process.getBuiltinModule('node:module');
    var g = a(import.meta.url);
  }
  var h = (a, b) => {
      throw b;
    },
    k = import.meta.url,
    l = '',
    m,
    n;
  if (f) {
    var p = g('node:fs');
    k.startsWith('file:') &&
      (l = g('node:path').dirname(g('node:url').fileURLToPath(k)) + '/');
    n = a => {
      a = q(a) ? new URL(a) : a;
      return p.readFileSync(a);
    };
    m = async a => {
      a = q(a) ? new URL(a) : a;
      return p.readFileSync(a, void 0);
    };
    process.argv.slice(2);
    h = (a, b) => {
      process.exitCode = a;
      throw b;
    };
  } else if (aa || ba) {
    try {
      l = new URL('.', k).href;
    } catch {}
    m = async a => {
      a = await fetch(a, { credentials: 'same-origin' });
      if (a.ok) return a.arrayBuffer();
      throw new Error(a.status + ' : ' + a.url);
    };
  }
  console.log.bind(console);
  var r = console.error.bind(console),
    t = !1,
    u,
    q = a => a.startsWith('file://');
  function v() {
    if (!w?.buffer?.resizable) {
      var a = x.buffer;
      Module.HEAP8 = w = new Int8Array(a);
      Module.HEAP16 = y = new Int16Array(a);
      Module.HEAPU8 = z = new Uint8Array(a);
      Module.HEAPU16 = new Uint16Array(a);
      Module.HEAP32 = A = new Int32Array(a);
      Module.HEAPU32 = B = new Uint32Array(a);
      Module.HEAPF32 = C = new Float32Array(a);
      Module.HEAPF64 = D = new Float64Array(a);
      Module.HEAP64 = E = new BigInt64Array(a);
      Module.HEAPU64 = new BigUint64Array(a);
    }
  }
  function F(a) {
    a = `Aborted(${a})`;
    r(a);
    t = !0;
    throw new WebAssembly.RuntimeError(
      a + '. Build with -sASSERTIONS for more info.'
    );
  }
  var G;
  async function ca(a) {
    try {
      var b = await m(a);
      return new Uint8Array(b);
    } catch {}
    if (n) a = n(a);
    else throw 'both async and sync fetching of the wasm failed';
    return a;
  }
  async function da(a, b) {
    try {
      var c = await ca(a);
      return await WebAssembly.instantiate(c, b);
    } catch (error) {
      (r(`failed to asynchronously prepare wasm: ${error}`), F(error));
    }
  }
  async function ea(a) {
    var b = G;
    if (!f)
      try {
        var c = fetch(b, { credentials: 'same-origin' });
        return await WebAssembly.instantiateStreaming(c, a);
      } catch (error) {
        (r(`wasm streaming compile failed: ${error}`),
          r('falling back to ArrayBuffer instantiation'));
      }
    return da(b, a);
  }
  class H {
    name = 'ExitStatus';
    constructor(a) {
      this.message = `Program terminated with exit(${a})`;
      this.status = a;
    }
  }
  var y,
    A,
    E,
    w,
    C,
    D,
    B,
    z,
    I = a => {
      for (; a.length > 0;) a.shift()(Module);
    },
    J = () => F(''),
    K = 0,
    L = () => {
      K = 0;
    },
    M = {},
    fa = a => {
      if (a instanceof H || a == 'unwind') return u;
      h(1, a);
    },
    N = a => {
      u = a;
      h(a, new H(a));
    },
    ha = a => {
      u = a;
      N(a);
    },
    ia = (a, ...b) => {
      if (!t)
        try {
          return a(...b);
        } catch (error) {
          fa(error);
        } finally {}
    },
    ka = (a, b) => {
      M[a] && (clearTimeout(M[a].id), delete M[a]);
      if (!b) return 0;
      var c = setTimeout(() => {
        delete M[a];
        ia(ja, a, performance.now());
      }, b);
      M[a] = { id: c, u: b };
      return 0;
    },
    la = a => {
      a = ((a - x.buffer.byteLength + 65_535) / 65_536) | 0;
      try {
        return (x.grow(a), v(), 1);
      } catch {}
    },
    ma = a => {
      var b = z.length;
      a >>>= 0;
      if (a > 2_147_483_648) return !1;
      for (var c = 1; c <= 4; c *= 2) {
        var d = b * (1 + 0.2 / c);
        d = Math.min(d, a + 100_663_296);
        if (la(Math.min(2_147_483_648, Math.ceil(Math.max(a, d) / 65_536) * 65_536)))
          return !0;
      }
      return !1;
    },
    O = [],
    R = a => {
      var b = O[a];
      b || (O[a] = b = P.get(a));
      return b;
    },
    na = (a, b) => {
      if (S)
        for (var c = a; c < a + b; c++) {
          var d = R(c);
          d && S.set(d, c);
        }
    },
    S,
    oa = a => {
      S || ((S = new WeakMap()), na(0, P.length));
      return S.get(a) || 0;
    },
    T = [],
    pa = () => (T.length > 0 ? T.pop() : P.grow(1)),
    U = (a, b) => {
      P.set(a, b);
      O[a] = P.get(a);
    },
    V = a => {
      var b = a.length;
      return [(b % 128) | 128, b >> 7, ...a];
    },
    qa = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 },
    W = a => V(Array.from(a, b => qa[b])),
    sa = (a, b) => {
      b = Uint8Array.of(
        0,
        97,
        115,
        109,
        1,
        0,
        0,
        0,
        1,
        ...V([1, 96, ...W(b.slice(1)), ...W(b[0] === 'v' ? '' : b[0])]),
        2,
        7,
        1,
        1,
        101,
        1,
        102,
        0,
        0,
        7,
        5,
        1,
        1,
        102,
        0,
        0
      );
      b = new WebAssembly.Module(b);
      return new WebAssembly.Instance(b, { e: { f: a } }).exports.f;
    },
    ta = (a, b) => {
      var c = oa(a);
      if (c) return c;
      c = pa();
      try {
        U(c, a);
      } catch (error) {
        if (!(error instanceof TypeError)) throw error;
        b = sa(a, b);
        U(c, b);
      }
      S.set(a, c);
      return c;
    },
    ua = a => {
      S.delete(R(a));
      U(a, null);
      T.push(a);
    },
    X = [],
    va = a => X.push(a),
    Y = globalThis.TextDecoder && new TextDecoder(),
    wa = (a, b, c, d) => {
      c = b + c;
      if (d) return c;
      for (; a[b] && !(b >= c);) ++b;
      return b;
    },
    xa = (a, b = 0, c, d) => {
      c = wa(a, b, c, d);
      if (c - b > 16 && a.buffer && Y) return Y.decode(a.subarray(b, c));
      for (d = ''; b < c;) {
        var e = a[b++];
        if (e & 128) {
          var Q = a[b++] & 63;
          if ((e & 224) == 192) d += String.fromCharCode(((e & 31) << 6) | Q);
          else {
            var ra = a[b++] & 63;
            e =
              (e & 240) == 224
                ? ((e & 15) << 12) | (Q << 6) | ra
                : ((e & 7) << 18) | (Q << 12) | (ra << 6) | (a[b++] & 63);
            e < 65_536
              ? (d += String.fromCharCode(e))
              : ((e -= 65_536),
                (d += String.fromCharCode(
                  55_296 | (e >> 10),
                  56_320 | (e & 1023)
                )));
          }
        } else d += String.fromCharCode(e);
      }
      return d;
    };
  Module.addOnPostRun = va;
  Module.addFunction = ta;
  Module.removeFunction = ua;
  Module.UTF8ArrayToString = xa;
  Module.ExitStatus = H;
  Module.callRuntimeCallbacks = I;
  Module.getValue = function (a, b = 'i8') {
    b.endsWith('*') && (b = '*');
    switch (b) {
      case 'i1':
        return w[a];
      case 'i8':
        return w[a];
      case 'i16':
        return y[a >> 1];
      case 'i32':
        return A[a >> 2];
      case 'i64':
        return E[a >> 3];
      case 'float':
        return C[a >> 2];
      case 'double':
        return D[a >> 3];
      case '*':
        return B[a >> 2];
      default:
        F(`invalid type for getValue: ${b}`);
    }
  };
  Module.setValue = function (a, b, c = 'i8') {
    c.endsWith('*') && (c = '*');
    switch (c) {
      case 'i1':
        w[a] = b;
        break;
      case 'i8':
        w[a] = b;
        break;
      case 'i16':
        y[a >> 1] = b;
        break;
      case 'i32':
        A[a >> 2] = b;
        break;
      case 'i64':
        E[a >> 3] = BigInt(b);
        break;
      case 'float':
        C[a >> 2] = b;
        break;
      case 'double':
        D[a >> 3] = b;
        break;
      case '*':
        B[a >> 2] = b;
        break;
      default:
        F(`invalid type for setValue: ${c}`);
    }
  };
  Module.stackRestore = a => ya(a);
  Module.stackSave = () => za();
  Module.__abort_js = J;
  Module.__emscripten_runtime_keepalive_clear = L;
  Module.runtimeKeepaliveCounter = K;
  Module.__setitimer_js = ka;
  Module.timers = M;
  Module.clearTimers = () => {
    for (var a of Object.values(M)) clearTimeout(a.id);
  };
  Module.callUserCallback = ia;
  Module.handleException = fa;
  Module.maybeExit = () => {};
  Module._exit = ha;
  Module.exitJS = ha;
  Module._proc_exit = N;
  Module.keepRuntimeAlive = () => !0;
  Module._emscripten_get_now = () => performance.now();
  Module._emscripten_resize_heap = ma;
  Module.getHeapMax = () => 2_147_483_648;
  Module.alignMemory = (a, b) => Math.ceil(a / b) * b;
  Module.growMemory = la;
  Module.ptrToString = function (a) {
    return '0x' + (a >>> 0).toString(16).padStart(8, '0');
  };
  Module.addFunction = ta;
  Module.getFunctionAddress = oa;
  Module.updateTableMap = na;
  Module.getWasmTableEntry = R;
  Module.wasmTableMirror = O;
  Module.functionsInTableMap = S;
  Module.getEmptyTableSlot = pa;
  Module.freeTableIndexes = T;
  Module.setWasmTableEntry = U;
  Module.convertJsFunctionToWasm = sa;
  Module.uleb128EncodeWithLen = V;
  Module.generateTypePack = W;
  Module.wasmTypeCodes = qa;
  Module.removeFunction = ua;
  Module.addOnPostRun = va;
  Module.onPostRuns = X;
  Module.UTF8ArrayToString = xa;
  Module.UTF8Decoder = Y;
  Module.findStringEnd = wa;
  var ja,
    ya,
    za,
    x,
    P,
    Aa = { e: J, d: L, a: ka, b: ma, c: N },
    Z;
  Z = await (async function () {
    var a = { a: Aa };
    G ??= Module.locateFile
      ? l + 'markdown.wasm'
      : new URL('markdown.wasm', import.meta.url).href;
    a = Z = (await ea(a)).instance.exports;
    Module._wrealloc = a.h;
    Module._wfree = a.i;
    Module._WErrGetCode = a.j;
    Module._WErrGetMsg = a.k;
    Module._WErrClear = a.l;
    Module._parseUTF8 = a.m;
    ja = Module.__emscripten_timeout = a.o;
    Module._setThrew = a.p;
    ya = Module.__emscripten_stack_restore = a.q;
    Module.__emscripten_stack_alloc = a.r;
    za = Module._emscripten_stack_get_current = a.s;
    Module.memory = x = a.f;
    Module.__indirect_function_table = P = a.n;
    v();
    return Z;
  })();
  await (async function () {
    t || (Z.g(), I(X));
  })();
  return Module;
}
export default Module;
