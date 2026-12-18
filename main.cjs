var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t, n) => () => {
    if (n) throw n[0];
    try {
      return (e && (t = e((e = 0))), t);
    } catch (e) {
      throw ((n = [e]), e);
    }
  },
  s = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)),
    t.exports
  ),
  c = (e, n) => {
    let r = Object.setPrototypeOf({}, null);
    for (var i in e) t(r, i, { get: e[i], enumerable: !0 });
    return (
      n & 1 || t(r, Symbol.toStringTag, { value: `Module` }),
      n & 2 ? r : Object.preventExtensions(r)
    );
  },
  l = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (let c of r(i))
        !a.call(e, c) &&
          c !== o &&
          ((s = n(i, c)),
          t(e, c, {
            get: s && s.get && !s.configurable ? s.get : () => i[c],
            enumerable: !s || s.enumerable,
          }));
    return e;
  },
  u = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    l(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  ),
  d = (e) =>
    a.call(e, `module.exports`)
      ? e[`module.exports`]
      : l(t({}, `__esModule`, { value: !0 }), e),
  f = (() => {
    var e = new WeakMap();
    return (t) => {
      var n = e.get(t);
      return n || ((n = d(t)), e.set(t, n), n);
    };
  })();
let p = require('electron'),
  m = require('node:path'),
  h = require('better-sqlite3'),
  g = require('node:crypto'),
  _ = require('node:worker_threads'),
  v = require('zlib'),
  y = require('stream'),
  b = require('node:fs'),
  x = require('node:buffer'),
  S = require('node:util'),
  C = require('node:stream'),
  w = require('module'),
  T = require('node:stream/consumers'),
  E = require('fs'),
  D = require('events'),
  O = require('path'),
  k = require('util');
m = u(m);
let A = u(h, 1);
((h = u(h)),
  (v = u(v, 1)),
  (b = u(b, 1)),
  (C = u(C, 1)),
  (E = u(E, 1)),
  (O = u(O, 1)),
  (k = u(k, 1)));
var j = s((e, t) => {
    var n = 1e3,
      r = n * 60,
      i = r * 60,
      a = i * 24,
      o = a * 365.25;
    t.exports = function (e, t) {
      t ||= {};
      var n = typeof e;
      if (n === `string` && e.length > 0) return s(e);
      if (n === `number` && isNaN(e) === !1) return t.long ? l(e) : c(e);
      throw Error(
        `val is not a non-empty string or a valid number. val=` +
          JSON.stringify(e),
      );
    };
    function s(e) {
      if (!((e = String(e)).length > 100)) {
        var t =
          /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
            e,
          );
        if (t) {
          var s = parseFloat(t[1]);
          switch ((t[2] || `ms`).toLowerCase()) {
            case `years`:
            case `year`:
            case `yrs`:
            case `yr`:
            case `y`:
              return s * o;
            case `days`:
            case `day`:
            case `d`:
              return s * a;
            case `hours`:
            case `hour`:
            case `hrs`:
            case `hr`:
            case `h`:
              return s * i;
            case `minutes`:
            case `minute`:
            case `mins`:
            case `min`:
            case `m`:
              return s * r;
            case `seconds`:
            case `second`:
            case `secs`:
            case `sec`:
            case `s`:
              return s * n;
            case `milliseconds`:
            case `millisecond`:
            case `msecs`:
            case `msec`:
            case `ms`:
              return s;
          }
        }
      }
    }
    function c(e) {
      return e >= a
        ? Math.round(e / a) + `d`
        : e >= i
          ? Math.round(e / i) + `h`
          : e >= r
            ? Math.round(e / r) + `m`
            : e >= n
              ? Math.round(e / n) + `s`
              : e + `ms`;
    }
    function l(e) {
      return (
        u(e, a, `day`) ||
        u(e, i, `hour`) ||
        u(e, r, `minute`) ||
        u(e, n, `second`) ||
        e + ` ms`
      );
    }
    function u(e, t, n) {
      if (!(e < t))
        return e < t * 1.5
          ? Math.floor(e / t) + ` ` + n
          : Math.ceil(e / t) + ` ` + n + `s`;
    }
  }),
  M = s((e, t) => {
    ((e = t.exports = i.debug = i.default = i),
      (e.coerce = function (e) {
        return e instanceof Error ? e.stack || e.message : e;
      }),
      (e.disable = function () {
        e.enable(``);
      }),
      (e.enable = function (t) {
        (e.save(t), (e.names = []), (e.skips = []));
        for (
          var n = (typeof t == `string` ? t : ``).split(/[\s,]+/),
            r = n.length,
            i = 0;
          i < r;
          i++
        )
          n[i] &&
            ((t = n[i].replace(/\*/g, `.*?`))[0] === `-`
              ? e.skips.push(RegExp(`^` + t.substr(1) + `$`))
              : e.names.push(RegExp(`^` + t + `$`)));
      }),
      (e.enabled = function (t) {
        for (var n = 0, r = e.skips.length; n < r; n++)
          if (e.skips[n].test(t)) return !1;
        for (n = 0, r = e.names.length; n < r; n++)
          if (e.names[n].test(t)) return !0;
        return !1;
      }),
      (e.humanize = j()),
      (e.names = []),
      (e.skips = []),
      (e.formatters = {}));
    var n;
    function r(t) {
      var n = 0,
        r;
      for (r in t) ((n = (n << 5) - n + t.charCodeAt(r)), (n |= 0));
      return e.colors[Math.abs(n) % e.colors.length];
    }
    function i(t) {
      function i() {
        if (i.enabled) {
          var t = i,
            r = +new Date();
          ((t.diff = r - (n || r)), (t.prev = n), (t.curr = r), (n = r));
          for (var a = Array(arguments.length), o = 0; o < a.length; o++)
            a[o] = arguments[o];
          ((a[0] = e.coerce(a[0])), typeof a[0] != `string` && a.unshift(`%O`));
          var s = 0;
          ((a[0] = a[0].replace(/%([a-zA-Z%])/g, function (n, r) {
            if (n === `%%`) return n;
            s++;
            var i = e.formatters[r];
            if (typeof i == `function`) {
              var o = a[s];
              ((n = i.call(t, o)), a.splice(s, 1), s--);
            }
            return n;
          })),
            e.formatArgs.call(t, a),
            (i.log || e.log || console.log.bind(console)).apply(t, a));
        }
      }
      return (
        (i.namespace = t),
        (i.enabled = e.enabled(t)),
        (i.useColors = e.useColors()),
        (i.color = r(t)),
        typeof e.init == `function` && e.init(i),
        i
      );
    }
  }),
  N = s((e, t) => {
    ((e = t.exports = M()),
      (e.log = function () {
        return (
          typeof console == `object` &&
          console.log &&
          Function.prototype.apply.call(console.log, console, arguments)
        );
      }),
      (e.formatArgs = function (t) {
        var n = this.useColors;
        if (
          ((t[0] =
            (n ? `%c` : ``) +
            this.namespace +
            (n ? ` %c` : ` `) +
            t[0] +
            (n ? `%c ` : ` `) +
            `+` +
            e.humanize(this.diff)),
          n)
        ) {
          var r = `color: ` + this.color;
          t.splice(1, 0, r, `color: inherit`);
          var i = 0,
            a = 0;
          (t[0].replace(/%[a-zA-Z%]/g, function (e) {
            e !== `%%` && (i++, e === `%c` && (a = i));
          }),
            t.splice(a, 0, r));
        }
      }),
      (e.save = function (t) {
        try {
          t == null ? e.storage.removeItem(`debug`) : (e.storage.debug = t);
        } catch {}
      }),
      (e.load = n),
      (e.useColors = function () {
        return typeof window < `u` &&
          window.process &&
          window.process.type === `renderer`
          ? !0
          : (typeof document < `u` &&
              document.documentElement &&
              document.documentElement.style &&
              document.documentElement.style.WebkitAppearance) ||
              (typeof window < `u` &&
                window.console &&
                (window.console.firebug ||
                  (window.console.exception && window.console.table))) ||
              (typeof navigator < `u` &&
                navigator.userAgent &&
                navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) &&
                parseInt(RegExp.$1, 10) >= 31) ||
              (typeof navigator < `u` &&
                navigator.userAgent &&
                navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/));
      }),
      (e.storage =
        typeof chrome < `u` && chrome.storage !== void 0
          ? chrome.storage.local
          : (function () {
              try {
                return window.localStorage;
              } catch {}
            })()),
      (e.colors = [
        `lightseagreen`,
        `forestgreen`,
        `goldenrod`,
        `dodgerblue`,
        `darkorchid`,
        `crimson`,
      ]),
      (e.formatters.j = function (e) {
        try {
          return JSON.stringify(e);
        } catch (e) {
          return `[UnexpectedJSONParseError]: ` + e.message;
        }
      }));
    function n() {
      var t;
      try {
        t = e.storage.debug;
      } catch {}
      return (
        !t &&
          typeof process < `u` &&
          `env` in process &&
          (t = process.env.DEBUG),
        t
      );
    }
    e.enable(n());
  }),
  P = s((e, t) => {
    var n = require('tty'),
      r = require('util');
    ((e = t.exports = M()),
      (e.init = function (t) {
        t.inspectOpts = {};
        for (var n = Object.keys(e.inspectOpts), r = 0; r < n.length; r++)
          t.inspectOpts[n[r]] = e.inspectOpts[n[r]];
      }),
      (e.log = function () {
        return a.write(
          r.format.apply(r, arguments) +
            `
`,
        );
      }),
      (e.formatArgs = function (t) {
        var n = this.namespace;
        if (this.useColors) {
          var r = this.color,
            i = `  \x1B[3` + r + `;1m` + n + ` \x1B[0m`;
          ((t[0] =
            i +
            t[0]
              .split(`
`)
              .join(
                `
` + i,
              )),
            t.push(`\x1B[3` + r + `m+` + e.humanize(this.diff) + `\x1B[0m`));
        } else t[0] = new Date().toUTCString() + ` ` + n + ` ` + t[0];
      }),
      (e.save = function (e) {
        e == null ? delete process.env.DEBUG : (process.env.DEBUG = e);
      }),
      (e.load = o),
      (e.useColors = function () {
        return `colors` in e.inspectOpts ? !!e.inspectOpts.colors : n.isatty(i);
      }),
      (e.colors = [6, 2, 3, 4, 5, 1]),
      (e.inspectOpts = Object.keys(process.env)
        .filter(function (e) {
          return /^debug_/i.test(e);
        })
        .reduce(function (e, t) {
          var n = t
              .substring(6)
              .toLowerCase()
              .replace(/_([a-z])/g, function (e, t) {
                return t.toUpperCase();
              }),
            r = process.env[t];
          return (
            (r = /^(yes|on|true|enabled)$/i.test(r)
              ? !0
              : /^(no|off|false|disabled)$/i.test(r)
                ? !1
                : r === `null`
                  ? null
                  : Number(r)),
            (e[n] = r),
            e
          );
        }, {})));
    var i = parseInt(process.env.DEBUG_FD, 10) || 2;
    i !== 1 &&
      i !== 2 &&
      r.deprecate(
        function () {},
        `except for stderr(2) and stdout(1), any other usage of DEBUG_FD is deprecated. Override debug.log if you want to use a different log function (https://git.io/debug_fd)`,
      )();
    var a =
      i === 1
        ? process.stdout
        : i === 2
          ? process.stderr
          : (function (e) {
              var t;
              switch (process.binding(`tty_wrap`).guessHandleType(e)) {
                case `TTY`:
                  ((t = new n.WriteStream(e)),
                    (t._type = `tty`),
                    t._handle && t._handle.unref && t._handle.unref());
                  break;
                case `FILE`:
                  ((t = new (require('fs').SyncWriteStream)(e, {
                    autoClose: !1,
                  })),
                    (t._type = `fs`));
                  break;
                case `PIPE`:
                case `TCP`:
                  ((t = new (require('net').Socket)({
                    fd: e,
                    readable: !1,
                    writable: !0,
                  })),
                    (t.readable = !1),
                    (t.read = null),
                    (t._type = `pipe`),
                    t._handle && t._handle.unref && t._handle.unref());
                  break;
                default:
                  throw Error(`Implement me. Unknown stream file type!`);
              }
              return ((t.fd = e), (t._isStdio = !0), t);
            })(i);
    ((e.formatters.o = function (e) {
      return (
        (this.inspectOpts.colors = this.useColors),
        r
          .inspect(e, this.inspectOpts)
          .split(`
`)
          .map(function (e) {
            return e.trim();
          })
          .join(` `)
      );
    }),
      (e.formatters.O = function (e) {
        return (
          (this.inspectOpts.colors = this.useColors),
          r.inspect(e, this.inspectOpts)
        );
      }));
    function o() {
      return process.env.DEBUG;
    }
    e.enable(o());
  }),
  F = s((e, t) => {
    t.exports = typeof process < `u` && process.type === `renderer` ? N() : P();
  }),
  ee = s((e, t) => {
    var n = require('path'),
      r = require('child_process').spawn,
      i = F()(`electron-squirrel-startup`),
      a = require('electron').app,
      o = function (e, t) {
        var a = n.resolve(n.dirname(process.execPath), `..`, `Update.exe`);
        (i('Spawning `%s` with args `%s`', a, e),
          r(a, e, { detached: !0 }).on(`close`, t));
      };
    t.exports = (function () {
      if (process.platform === `win32`) {
        var e = process.argv[1];
        i('processing squirrel command `%s`', e);
        var t = n.basename(process.execPath);
        if (e === `--squirrel-install` || e === `--squirrel-updated`)
          return (o([`--createShortcut=` + t], a.quit), !0);
        if (e === `--squirrel-uninstall`)
          return (o([`--removeShortcut=` + t], a.quit), !0);
        if (e === `--squirrel-obsolete`) return (a.quit(), !0);
      }
      return !1;
    })();
  }),
  I = s((e, t) => {
    var n = (e, t) => () => {
        try {
          return (t || e((t = { exports: {} }).exports, t), t.exports);
        } catch (e) {
          throw ((t = 0), e);
        }
      },
      r = n((e, t) => {
        function n(e) {
          return typeof e == `string`
            ? ![`false`, `0`, `no`, `off`, ``].includes(e.toLowerCase())
            : !!e;
        }
        t.exports = {
          parseBoolean: n,
          optionsFromEnv: function (e = process.env) {
            let t = {};
            for (let r of [
              `ENCODING`,
              `PATH`,
              `QUIET`,
              `DEBUG`,
              `OVERRIDE`,
              `FAST`,
            ]) {
              let i =
                e[`DOTENV_${r}`] == null
                  ? e[`DOTENV_CONFIG_${r}`]
                  : e[`DOTENV_${r}`];
              i != null &&
                (t[r.toLowerCase()] =
                  r === `ENCODING` || r === `PATH` ? i : n(i));
            }
            return t;
          },
        };
      }),
      i = n((e, t) => {
        var n = require('fs'),
          i = require('path'),
          a = require('os'),
          { URL: o, fileURLToPath: s } = require('url'),
          { parseBoolean: c, optionsFromEnv: l } = r(),
          u =
            /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/gm,
          d = new Uint8Array(256);
        for (let e = 48; e <= 57; e++) d[e] = 1;
        for (let e = 65; e <= 90; e++) d[e] = 1;
        for (let e = 97; e <= 122; e++) d[e] = 1;
        ((d[45] = 1), (d[46] = 1), (d[95] = 1));
        function f(e) {
          let t = {},
            n = e.toString(),
            r;
          for (
            n = n.replace(
              /\r\n?/gm,
              `
`,
            );
            (r = u.exec(n)) != null;
          ) {
            let e = r[1],
              n = r[2] || ``;
            n = n.trim();
            let i = n[0];
            ((n = n.replace(/^(['"`])([\s\S]*)\1$/gm, `$2`)),
              i === `"` &&
                ((n = n.replace(
                  /\\n/g,
                  `
`,
                )),
                (n = n.replace(/\\r/g, `\r`))),
              (t[e] = n));
          }
          return t;
        }
        function p(e) {
          return e <= 32
            ? e === 32 || (e >= 9 && e <= 13)
            : e >= 160 &&
                (e === 160 ||
                  e === 5760 ||
                  (e >= 8192 && e <= 8202) ||
                  e === 8232 ||
                  e === 8233 ||
                  e === 8239 ||
                  e === 8287 ||
                  e === 12288 ||
                  e === 65279);
        }
        function m(e) {
          return e === 10 || e === 8232 || e === 8233;
        }
        function h(e) {
          let t = {},
            n = typeof e == `string` ? e : e.toString();
          n.indexOf(`\r`) !== -1 &&
            (n = n.replace(
              /\r\n?/g,
              `
`,
            ));
          let r = n.length,
            i = 0;
          for (; i < r;) {
            let e = n.charCodeAt(i);
            for (; i < r && p(e);) (i++, (e = n.charCodeAt(i)));
            if (i >= r) break;
            if (e === 35) {
              for (; i < r && !m(n.charCodeAt(i));) i++;
              continue;
            }
            let a = -1;
            if (
              e === 101 &&
              i + 6 < r &&
              n.charCodeAt(i + 1) === 120 &&
              n.charCodeAt(i + 2) === 112 &&
              n.charCodeAt(i + 3) === 111 &&
              n.charCodeAt(i + 4) === 114 &&
              n.charCodeAt(i + 5) === 116
            ) {
              if (p(n.charCodeAt(i + 6))) {
                let e = i + 7;
                for (; e < r && p(n.charCodeAt(e));) e++;
                d[n.charCodeAt(e)] && ((a = i + 6), (i = e));
              } else e = n.charCodeAt(i);
            }
            let o = i,
              s = 0;
            for (; i < r && ((s = n.charCodeAt(i)), d[s]);) i++;
            if (i === o) {
              for (; i < r && !m(n.charCodeAt(i));) i++;
              continue;
            }
            let c = n.slice(o, i),
              l = i;
            if ((i >= r && (s = 0), p(s)))
              do (i++, (s = i < r ? n.charCodeAt(i) : 0));
              while (p(s));
            if (s === 61) i++;
            else if (s === 58 && i === l && i + 1 < r && p(n.charCodeAt(i + 1)))
              i += 2;
            else {
              for (i = a === -1 ? l : a; i < r && !m(n.charCodeAt(i));) i++;
              continue;
            }
            let u = i,
              f = i;
            for (; f < r && p(n.charCodeAt(f));) f++;
            let h = n.charCodeAt(f),
              g,
              _ = !1;
            if (h === 39 || h === 34 || h === 96) {
              let e = n[f],
                t = n.indexOf(e, f + 1),
                a = -1,
                o = -1;
              for (; t !== -1;) {
                let i = n.charCodeAt(t - 1) === 92,
                  s = t + 1;
                for (; s < r && !m(n.charCodeAt(s)) && p(n.charCodeAt(s));) s++;
                if (
                  ((s === r || m(n.charCodeAt(s)) || n.charCodeAt(s) === 35) &&
                    ((a = t), (o = s)),
                  !i)
                )
                  break;
                t = n.indexOf(e, t + 1);
              }
              if (a !== -1) {
                if (((g = n.slice(f + 1, a)), (i = o), n.charCodeAt(i) === 35))
                  for (; i < r && !m(n.charCodeAt(i));) i++;
                _ = !0;
              }
            }
            if (!_) {
              let e = n.indexOf(
                  `
`,
                  u,
                ),
                t;
              if ((e === -1 && (e = r), r < 4096))
                ((t = n.indexOf(`#`, u)) === -1 || t > e) && (t = e);
              else for (t = u; t < e && n.charCodeAt(t) !== 35;) t++;
              let a = u,
                o = t;
              for (; a < o && p(n.charCodeAt(a));) a++;
              for (; o > a && p(n.charCodeAt(o - 1));) o--;
              let s = n.charCodeAt(a);
              if (
                ((g = n.slice(a, o)),
                g.includes(`\u2028`) || g.includes(`\u2029`)
                  ? (g = g.replace(/^(['"`])([\s\S]*)\1$/gm, `$2`))
                  : o - a >= 2 &&
                    (s === 39 || s === 34 || s === 96) &&
                    n.charCodeAt(o - 1) === s &&
                    (g = n.slice(a + 1, o - 1)),
                (i = t),
                t < e)
              )
                for (; i < r && !m(n.charCodeAt(i));) i++;
            }
            (h === 34 &&
              (_ || f < i) &&
              g.indexOf(`\\`) !== -1 &&
              (g = g
                .replace(
                  /\\n/g,
                  `
`,
                )
                .replace(/\\r/g, `\r`)),
              (t[c] = g));
          }
          return t;
        }
        function g(e) {
          console.log(`┆ ${e}`);
        }
        function _(e) {
          console.error(`◇ ${e}`);
        }
        function v(e) {
          return e[0] === `~` ? i.join(a.homedir(), e.slice(1)) : e;
        }
        function y(e = {}) {
          let t = { ...e };
          for (let e of Object.keys(t)) t[e] === void 0 && delete t[e];
          return { ...l(), ...t };
        }
        var b = {
          configDotenv: function (e) {
            e = y(e);
            let t = i.resolve(process.cwd(), `.env`),
              r = `utf8`,
              a = process.env;
            e && e.processEnv != null && (a = e.processEnv);
            let u = c(e && e.debug);
            e && e.encoding
              ? (r = e.encoding)
              : u && g(`no encoding is specified (UTF-8 is used by default)`);
            let d = [t];
            if (e && e.path) {
              if (!Array.isArray(e.path)) d = [v(e.path)];
              else {
                d = [];
                for (let t of e.path) d.push(v(t));
              }
            }
            let f,
              p = {},
              m = { fast: e.fast };
            for (let t of d)
              try {
                let i = b.parse(n.readFileSync(t, { encoding: r }), m);
                b.populate(p, i, e);
              } catch (e) {
                (u && g(`failed to load ${t} ${e.message}`), (f = e));
              }
            let h = b.populate(a, p, e),
              x = c(
                Object.prototype.hasOwnProperty.call(e, `quiet`)
                  ? e.quiet
                  : l(a).quiet,
              );
            if (u || !x) {
              let e = Object.keys(h).length,
                t = [];
              for (let e of d)
                try {
                  let n = i.relative(process.cwd(), e instanceof o ? s(e) : e);
                  t.push(n);
                } catch (t) {
                  (u && g(`failed to load ${e} ${t.message}`), (f = t));
                }
              _(`injected env (${e}) from ${t.join(`,`)}`);
            }
            return f ? { parsed: p, error: f } : { parsed: p };
          },
          config: function (e) {
            return b.configDotenv(e);
          },
          parse: function (e, t) {
            return t && c(t.fast) ? h(e) : f(e);
          },
          populate: function (e, t, n = {}) {
            let r = c(n && n.debug),
              i = c(n && n.override),
              a = {};
            if (typeof e != `object` || !e || typeof t != `object` || !t) {
              let e = Error(
                `OBJECT_REQUIRED: Please check the processEnv argument being passed to populate`,
              );
              throw ((e.code = `OBJECT_REQUIRED`), e);
            }
            for (let n of Object.keys(t))
              Object.prototype.hasOwnProperty.call(e, n)
                ? (i === !0 && ((e[n] = t[n]), (a[n] = t[n])),
                  r &&
                    g(
                      i === !0
                        ? `"${n}" is already defined and WAS overwritten`
                        : `"${n}" is already defined and was NOT overwritten`,
                    ))
                : ((e[n] = t[n]), (a[n] = t[n]));
            return a;
          },
        };
        ((t.exports.configDotenv = b.configDotenv),
          (t.exports.config = b.config),
          (t.exports.parse = b.parse),
          (t.exports.populate = b.populate),
          (t.exports = b));
      })();
    ((t.exports = i),
      (t.exports.config = i.config),
      (t.exports.configDotenv = i.configDotenv),
      (t.exports.parse = i.parse),
      (t.exports.populate = i.populate));
  }),
  L = u(ee()),
  R = I(),
  z = Symbol.for(`drizzle:entityKind`);
function B(e, t) {
  if (!e || typeof e != `object`) return !1;
  if (e instanceof t) return !0;
  if (!Object.prototype.hasOwnProperty.call(t, z))
    throw Error(
      `Class "${t.name ?? `<unknown>`}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`,
    );
  let n = Object.getPrototypeOf(e).constructor;
  if (n)
    for (; n;) {
      if (z in n && n[z] === t[z]) return !0;
      n = Object.getPrototypeOf(n);
    }
  return !1;
}
var V = class {
    static [z] = `ConsoleLogWriter`;
    write(e) {
      console.log(e);
    }
  },
  te = class {
    static [z] = `DefaultLogger`;
    writer;
    constructor(e) {
      this.writer = e?.writer ?? new V();
    }
    logQuery(e, t) {
      let n = t.map((e) => {
          try {
            return JSON.stringify(e);
          } catch {
            return String(e);
          }
        }),
        r = n.length ? ` -- params: [${n.join(`, `)}]` : ``;
      this.writer.write(`Query: ${e}${r}`);
    }
  },
  ne = class {
    static [z] = `NoopLogger`;
    logQuery() {}
  },
  H = Symbol.for(`drizzle:Name`),
  re = Symbol.for(`drizzle:Schema`),
  ie = Symbol.for(`drizzle:Columns`),
  ae = Symbol.for(`drizzle:ExtraConfigColumns`),
  oe = Symbol.for(`drizzle:OriginalName`),
  se = Symbol.for(`drizzle:BaseName`),
  ce = Symbol.for(`drizzle:IsAlias`),
  le = Symbol.for(`drizzle:ExtraConfigBuilder`),
  ue = Symbol.for(`drizzle:IsDrizzleTable`),
  U = class {
    static [z] = `Table`;
    static Symbol = {
      Name: H,
      Schema: re,
      OriginalName: oe,
      Columns: ie,
      ExtraConfigColumns: ae,
      BaseName: se,
      IsAlias: ce,
      ExtraConfigBuilder: le,
    };
    [H];
    [oe];
    [re];
    [ie];
    [ae];
    [se];
    [ce] = !1;
    [ue] = !0;
    [le] = void 0;
    constructor(e, t, n) {
      ((this[H] = this[oe] = e), (this[re] = t), (this[se] = n));
    }
  };
function de(e) {
  return e[H];
}
function W(e) {
  return `${e[re] ?? `public`}.${e[H]}`;
}
var G = class {
    constructor(e, t) {
      ((this.table = e),
        (this.config = t),
        (this.name = t.name),
        (this.keyAsName = t.keyAsName),
        (this.notNull = t.notNull),
        (this.default = t.default),
        (this.defaultFn = t.defaultFn),
        (this.onUpdateFn = t.onUpdateFn),
        (this.hasDefault = t.hasDefault),
        (this.primary = t.primaryKey),
        (this.isUnique = t.isUnique),
        (this.uniqueName = t.uniqueName),
        (this.uniqueType = t.uniqueType),
        (this.dataType = t.dataType),
        (this.columnType = t.columnType),
        (this.generated = t.generated),
        (this.generatedIdentity = t.generatedIdentity));
    }
    static [z] = `Column`;
    name;
    keyAsName;
    primary;
    notNull;
    default;
    defaultFn;
    onUpdateFn;
    hasDefault;
    isUnique;
    uniqueName;
    uniqueType;
    dataType;
    columnType;
    enumValues = void 0;
    generated = void 0;
    generatedIdentity = void 0;
    config;
    mapFromDriverValue(e) {
      return e;
    }
    mapToDriverValue(e) {
      return e;
    }
    shouldDisableInsert() {
      return (
        this.config.generated !== void 0 &&
        this.config.generated.type !== `byDefault`
      );
    }
  },
  K = class {
    static [z] = `ColumnBuilder`;
    config;
    constructor(e, t, n) {
      this.config = {
        name: e,
        keyAsName: e === ``,
        notNull: !1,
        default: void 0,
        hasDefault: !1,
        primaryKey: !1,
        isUnique: !1,
        uniqueName: void 0,
        uniqueType: void 0,
        dataType: t,
        columnType: n,
        generated: void 0,
      };
    }
    $type() {
      return this;
    }
    notNull() {
      return ((this.config.notNull = !0), this);
    }
    default(e) {
      return ((this.config.default = e), (this.config.hasDefault = !0), this);
    }
    $defaultFn(e) {
      return ((this.config.defaultFn = e), (this.config.hasDefault = !0), this);
    }
    $default = this.$defaultFn;
    $onUpdateFn(e) {
      return (
        (this.config.onUpdateFn = e), (this.config.hasDefault = !0), this
      );
    }
    $onUpdate = this.$onUpdateFn;
    primaryKey() {
      return ((this.config.primaryKey = !0), (this.config.notNull = !0), this);
    }
    setName(e) {
      this.config.name === `` && (this.config.name = e);
    }
  },
  fe = Symbol.for(`drizzle:isPgEnum`);
function pe(e) {
  return !!e && typeof e == `function` && fe in e && e[fe] === !0;
}
var me = class {
    static [z] = `Subquery`;
    constructor(e, t, n, r = !1, i = []) {
      this._ = {
        brand: `Subquery`,
        sql: e,
        selectedFields: t,
        alias: n,
        isWith: r,
        usedTables: i,
      };
    }
  },
  he = class extends me {
    static [z] = `WithSubquery`;
  },
  ge = {
    startActiveSpan(e, t) {
      return t();
    },
  },
  _e = Symbol.for(`drizzle:ViewBaseConfig`);
function ve(e) {
  return e != null && typeof e.getSQL == `function`;
}
function ye(e) {
  let t = { sql: ``, params: [] };
  for (let n of e)
    ((t.sql += n.sql),
      t.params.push(...n.params),
      n.typings?.length && ((t.typings ||= []), t.typings.push(...n.typings)));
  return t;
}
var be = class {
    static [z] = `StringChunk`;
    value;
    constructor(e) {
      this.value = Array.isArray(e) ? e : [e];
    }
    getSQL() {
      return new q([this]);
    }
  },
  q = class e {
    constructor(e) {
      this.queryChunks = e;
      for (let t of e)
        if (B(t, U)) {
          let e = t[U.Symbol.Schema];
          this.usedTables.push(
            e === void 0 ? t[U.Symbol.Name] : e + `.` + t[U.Symbol.Name],
          );
        }
    }
    static [z] = `SQL`;
    decoder = Ce;
    shouldInlineParams = !1;
    usedTables = [];
    append(e) {
      return (this.queryChunks.push(...e.queryChunks), this);
    }
    toQuery(e) {
      return ge.startActiveSpan(`drizzle.buildSQL`, (t) => {
        let n = this.buildQueryFromSourceParams(this.queryChunks, e);
        return (
          t?.setAttributes({
            'drizzle.query.text': n.sql,
            'drizzle.query.params': JSON.stringify(n.params),
          }),
          n
        );
      });
    }
    buildQueryFromSourceParams(t, n) {
      let r = Object.assign({}, n, {
          inlineParams: n.inlineParams || this.shouldInlineParams,
          paramStartIndex: n.paramStartIndex || { value: 0 },
        }),
        {
          casing: i,
          escapeName: a,
          escapeParam: o,
          prepareTyping: s,
          inlineParams: c,
          paramStartIndex: l,
        } = r;
      return ye(
        t.map((t) => {
          if (B(t, be)) return { sql: t.value.join(``), params: [] };
          if (B(t, xe)) return { sql: a(t.value), params: [] };
          if (t === void 0) return { sql: ``, params: [] };
          if (Array.isArray(t)) {
            let e = [new be(`(`)];
            for (let [n, r] of t.entries())
              (e.push(r), n < t.length - 1 && e.push(new be(`, `)));
            return (e.push(new be(`)`)), this.buildQueryFromSourceParams(e, r));
          }
          if (B(t, e))
            return this.buildQueryFromSourceParams(t.queryChunks, {
              ...r,
              inlineParams: c || t.shouldInlineParams,
            });
          if (B(t, U)) {
            let e = t[U.Symbol.Schema],
              n = t[U.Symbol.Name];
            return {
              sql: e === void 0 || t[ce] ? a(n) : a(e) + `.` + a(n),
              params: [],
            };
          }
          if (B(t, G)) {
            let e = i.getColumnCasing(t);
            if (n.invokeSource === `indexes`) return { sql: a(e), params: [] };
            let r = t.table[U.Symbol.Schema];
            return {
              sql:
                t.table[ce] || r === void 0
                  ? a(t.table[U.Symbol.Name]) + `.` + a(e)
                  : a(r) + `.` + a(t.table[U.Symbol.Name]) + `.` + a(e),
              params: [],
            };
          }
          if (B(t, nt)) {
            let e = t[_e].schema,
              n = t[_e].name;
            return {
              sql: e === void 0 || t[_e].isAlias ? a(n) : a(e) + `.` + a(n),
              params: [],
            };
          }
          if (B(t, Te)) {
            if (B(t.value, Ee))
              return { sql: o(l.value++, t), params: [t], typings: [`none`] };
            let n =
              t.value === null ? null : t.encoder.mapToDriverValue(t.value);
            if (B(n, e)) return this.buildQueryFromSourceParams([n], r);
            if (c) return { sql: this.mapInlineParam(n, r), params: [] };
            let i = [`none`];
            return (
              s && (i = [s(t.encoder)]),
              { sql: o(l.value++, n), params: [n], typings: i }
            );
          }
          return B(t, Ee)
            ? { sql: o(l.value++, t), params: [t], typings: [`none`] }
            : B(t, e.Aliased) && t.fieldAlias !== void 0
              ? { sql: a(t.fieldAlias), params: [] }
              : B(t, me)
                ? t._.isWith
                  ? { sql: a(t._.alias), params: [] }
                  : this.buildQueryFromSourceParams(
                      [new be(`(`), t._.sql, new be(`) `), new xe(t._.alias)],
                      r,
                    )
                : pe(t)
                  ? t.schema
                    ? { sql: a(t.schema) + `.` + a(t.enumName), params: [] }
                    : { sql: a(t.enumName), params: [] }
                  : ve(t)
                    ? t.shouldOmitSQLParens?.()
                      ? this.buildQueryFromSourceParams([t.getSQL()], r)
                      : this.buildQueryFromSourceParams(
                          [new be(`(`), t.getSQL(), new be(`)`)],
                          r,
                        )
                    : c
                      ? { sql: this.mapInlineParam(t, r), params: [] }
                      : {
                          sql: o(l.value++, t),
                          params: [t],
                          typings: [`none`],
                        };
        }),
      );
    }
    mapInlineParam(e, { escapeString: t }) {
      if (e === null) return `null`;
      if (typeof e == `number` || typeof e == `boolean`) return e.toString();
      if (typeof e == `string`) return t(e);
      if (typeof e == `object`) {
        let n = e.toString();
        return t(n === `[object Object]` ? JSON.stringify(e) : n);
      }
      throw Error(`Unexpected param value: ` + e);
    }
    getSQL() {
      return this;
    }
    as(t) {
      return t === void 0 ? this : new e.Aliased(this, t);
    }
    mapWith(e) {
      return (
        (this.decoder = typeof e == `function` ? { mapFromDriverValue: e } : e),
        this
      );
    }
    inlineParams() {
      return ((this.shouldInlineParams = !0), this);
    }
    if(e) {
      return e ? this : void 0;
    }
  },
  xe = class {
    constructor(e) {
      this.value = e;
    }
    static [z] = `Name`;
    brand;
    getSQL() {
      return new q([this]);
    }
  };
function Se(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `mapToDriverValue` in e &&
    typeof e.mapToDriverValue == `function`
  );
}
var Ce = { mapFromDriverValue: (e) => e },
  we = { mapToDriverValue: (e) => e };
({ ...Ce, ...we });
var Te = class {
  constructor(e, t = we) {
    ((this.value = e), (this.encoder = t));
  }
  static [z] = `Param`;
  brand;
  getSQL() {
    return new q([this]);
  }
};
function J(e, ...t) {
  let n = [];
  (t.length > 0 || (e.length > 0 && e[0] !== ``)) && n.push(new be(e[0]));
  for (let [r, i] of t.entries()) n.push(i, new be(e[r + 1]));
  return new q(n);
}
{
  let e = (J ||= {});
  ((e.empty = function () {
    return new q([]);
  }),
    (e.fromList = function (e) {
      return new q(e);
    }),
    (e.raw = function (e) {
      return new q([new be(e)]);
    }),
    (e.join = function (e, t) {
      let n = [];
      for (let [r, i] of e.entries())
        (r > 0 && t !== void 0 && n.push(t), n.push(i));
      return new q(n);
    }),
    (e.identifier = function (e) {
      return new xe(e);
    }),
    (e.placeholder = function (e) {
      return new Ee(e);
    }),
    (e.param = function (e, t) {
      return new Te(e, t);
    }));
}
{
  let e = (q ||= {});
  class t {
    constructor(e, t) {
      ((this.sql = e), (this.fieldAlias = t));
    }
    static [z] = `SQL.Aliased`;
    isSelectionField = !1;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new t(this.sql, this.fieldAlias);
    }
  }
  e.Aliased = t;
}
var Ee = class {
  constructor(e) {
    this.name = e;
  }
  static [z] = `Placeholder`;
  getSQL() {
    return new q([this]);
  }
};
function et(e, t) {
  return e.map((e) => {
    if (B(e, Ee)) {
      if (!(e.name in t))
        throw Error(`No value for placeholder "${e.name}" was provided`);
      return t[e.name];
    }
    if (B(e, Te) && B(e.value, Ee)) {
      if (!(e.value.name in t))
        throw Error(`No value for placeholder "${e.value.name}" was provided`);
      return e.encoder.mapToDriverValue(t[e.value.name]);
    }
    return e;
  });
}
var tt = Symbol.for(`drizzle:IsDrizzleView`),
  nt = class {
    static [z] = `View`;
    [_e];
    [tt] = !0;
    constructor({ name: e, schema: t, selectedFields: n, query: r }) {
      this[_e] = {
        name: e,
        originalName: e,
        schema: t,
        selectedFields: n,
        query: r,
        isExisting: !r,
        isAlias: !1,
      };
    }
    getSQL() {
      return new q([this]);
    }
  };
((G.prototype.getSQL = function () {
  return new q([this]);
}),
  (U.prototype.getSQL = function () {
    return new q([this]);
  }),
  (me.prototype.getSQL = function () {
    return new q([this]);
  }));
function rt(e, t, n) {
  let r = {},
    i = e.reduce((e, { path: i, field: a }, o) => {
      let s;
      s = B(a, G)
        ? a
        : B(a, q)
          ? a.decoder
          : B(a, me)
            ? a._.sql.decoder
            : a.sql.decoder;
      let c = e;
      for (let [e, l] of i.entries())
        if (e < i.length - 1) (l in c || (c[l] = {}), (c = c[l]));
        else {
          let e = t[o],
            u = (c[l] = e === null ? null : s.mapFromDriverValue(e));
          if (n && B(a, G) && i.length === 2) {
            let e = i[0];
            e in r
              ? typeof r[e] == `string` && r[e] !== de(a.table) && (r[e] = !1)
              : (r[e] = u === null && de(a.table));
          }
        }
      return e;
    }, {});
  if (n && Object.keys(r).length > 0)
    for (let [e, t] of Object.entries(r))
      typeof t == `string` && !n[t] && (i[e] = null);
  return i;
}
function it(e, t) {
  return Object.entries(e).reduce((e, [n, r]) => {
    if (typeof n != `string`) return e;
    let i = t ? [...t, n] : [n];
    return (
      B(r, G) || B(r, q) || B(r, q.Aliased) || B(r, me)
        ? e.push({ path: i, field: r })
        : B(r, U)
          ? e.push(...it(r[U.Symbol.Columns], i))
          : e.push(...it(r, i)),
      e
    );
  }, []);
}
function at(e, t) {
  let n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (let [e, t] of n.entries()) if (t !== r[e]) return !1;
  return !0;
}
function ot(e, t) {
  let n = Object.entries(t)
    .filter(([, e]) => e !== void 0)
    .map(([t, n]) =>
      B(n, q) || B(n, G) ? [t, n] : [t, new Te(n, e[U.Symbol.Columns][t])],
    );
  if (n.length === 0) throw Error(`No values to set`);
  return Object.fromEntries(n);
}
function st(e) {
  return e[U.Symbol.Columns];
}
function ct(e) {
  return B(e, me)
    ? e._.alias
    : B(e, nt)
      ? e[_e].name
      : B(e, q)
        ? void 0
        : e[U.Symbol.IsAlias]
          ? e[U.Symbol.Name]
          : e[U.Symbol.BaseName];
}
function lt(e, t) {
  return {
    name: typeof e == `string` && e.length > 0 ? e : ``,
    config: typeof e == `object` ? e : t,
  };
}
function ut(e) {
  if (typeof e != `object` || !e || e.constructor.name !== `Object`) return !1;
  if (`logger` in e) {
    let t = typeof e.logger;
    return (
      t === `boolean` ||
      (t === `object` && typeof e.logger.logQuery == `function`) ||
      t === `undefined`
    );
  }
  if (`schema` in e) {
    let t = typeof e.schema;
    return t === `object` || t === `undefined`;
  }
  if (`casing` in e) {
    let t = typeof e.casing;
    return t === `string` || t === `undefined`;
  }
  if (`mode` in e)
    return (
      e.mode === 'default' && e.mode === `planetscale` && e.mode === void 0
    );
  if (`connection` in e) {
    let t = typeof e.connection;
    return t === `string` || t === `object` || t === `undefined`;
  }
  if (`client` in e) {
    let t = typeof e.client;
    return t === `object` || t === `function` || t === `undefined`;
  }
  return Object.keys(e).length === 0;
}
var dt = typeof TextDecoder > `u` ? null : new TextDecoder(),
  ft = Symbol.for(`drizzle:PgInlineForeignKeys`),
  pt = Symbol.for(`drizzle:EnableRLS`),
  mt = class extends U {
    static [z] = `PgTable`;
    static Symbol = Object.assign({}, U.Symbol, {
      InlineForeignKeys: ft,
      EnableRLS: pt,
    });
    [ft] = [];
    [pt] = !1;
    [U.Symbol.ExtraConfigBuilder] = void 0;
    [U.Symbol.ExtraConfigColumns] = {};
  },
  ht = class {
    static [z] = `PgPrimaryKeyBuilder`;
    columns;
    name;
    constructor(e, t) {
      ((this.columns = e), (this.name = t));
    }
    build(e) {
      return new gt(e, this.columns, this.name);
    }
  },
  gt = class {
    constructor(e, t, n) {
      ((this.table = e), (this.columns = t), (this.name = n));
    }
    static [z] = `PgPrimaryKey`;
    columns;
    name;
    getName() {
      return (
        this.name ??
        `${this.table[mt.Symbol.Name]}_${this.columns.map((e) => e.name).join(`_`)}_pk`
      );
    }
  };
function _t(e, t) {
  return Se(t) &&
    !ve(e) &&
    !B(e, Te) &&
    !B(e, Ee) &&
    !B(e, G) &&
    !B(e, U) &&
    !B(e, nt)
    ? new Te(e, t)
    : e;
}
var vt = (e, t) => J`${e} = ${_t(t, e)}`,
  yt = (e, t) => J`${e} <> ${_t(t, e)}`;
function bt(...e) {
  let t = e.filter((e) => e !== void 0);
  if (t.length !== 0)
    return t.length === 1
      ? new q(t)
      : new q([new be(`(`), J.join(t, new be(` and `)), new be(`)`)]);
}
function xt(...e) {
  let t = e.filter((e) => e !== void 0);
  if (t.length !== 0)
    return t.length === 1
      ? new q(t)
      : new q([new be(`(`), J.join(t, new be(` or `)), new be(`)`)]);
}
function St(e) {
  return J`not ${e}`;
}
var Ct = (e, t) => J`${e} > ${_t(t, e)}`,
  wt = (e, t) => J`${e} >= ${_t(t, e)}`,
  Tt = (e, t) => J`${e} < ${_t(t, e)}`,
  Et = (e, t) => J`${e} <= ${_t(t, e)}`;
function en(e, t) {
  return Array.isArray(t)
    ? t.length === 0
      ? J`false`
      : J`${e} in ${t.map((t) => _t(t, e))}`
    : J`${e} in ${_t(t, e)}`;
}
function tn(e, t) {
  return Array.isArray(t)
    ? t.length === 0
      ? J`true`
      : J`${e} not in ${t.map((t) => _t(t, e))}`
    : J`${e} not in ${_t(t, e)}`;
}
function nn(e) {
  return J`${e} is null`;
}
function rn(e) {
  return J`${e} is not null`;
}
function an(e) {
  return J`exists ${e}`;
}
function on(e) {
  return J`not exists ${e}`;
}
function sn(e, t, n) {
  return J`${e} between ${_t(t, e)} and ${_t(n, e)}`;
}
function cn(e, t, n) {
  return J`${e} not between ${_t(t, e)} and ${_t(n, e)}`;
}
function ln(e, t) {
  return J`${e} like ${t}`;
}
function un(e, t) {
  return J`${e} not like ${t}`;
}
function dn(e, t) {
  return J`${e} ilike ${t}`;
}
function fn(e, t) {
  return J`${e} not ilike ${t}`;
}
function pn(e) {
  return J`${e} asc`;
}
function mn(e) {
  return J`${e} desc`;
}
var hn = class {
    constructor(e, t, n) {
      ((this.sourceTable = e),
        (this.referencedTable = t),
        (this.relationName = n),
        (this.referencedTableName = t[U.Symbol.Name]));
    }
    static [z] = `Relation`;
    referencedTableName;
    fieldName;
  },
  gn = class {
    constructor(e, t) {
      ((this.table = e), (this.config = t));
    }
    static [z] = `Relations`;
  },
  _n = class e extends hn {
    constructor(e, t, n, r) {
      (super(e, t, n?.relationName), (this.config = n), (this.isNullable = r));
    }
    static [z] = `One`;
    withFieldName(t) {
      let n = new e(
        this.sourceTable,
        this.referencedTable,
        this.config,
        this.isNullable,
      );
      return ((n.fieldName = t), n);
    }
  },
  vn = class e extends hn {
    constructor(e, t, n) {
      (super(e, t, n?.relationName), (this.config = n));
    }
    static [z] = `Many`;
    withFieldName(t) {
      let n = new e(this.sourceTable, this.referencedTable, this.config);
      return ((n.fieldName = t), n);
    }
  };
function yn() {
  return {
    and: bt,
    between: sn,
    eq: vt,
    exists: an,
    gt: Ct,
    gte: wt,
    ilike: dn,
    inArray: en,
    isNull: nn,
    isNotNull: rn,
    like: ln,
    lt: Tt,
    lte: Et,
    ne: yt,
    not: St,
    notBetween: cn,
    notExists: on,
    notLike: un,
    notIlike: fn,
    notInArray: tn,
    or: xt,
    sql: J,
  };
}
function bn() {
  return { sql: J, asc: pn, desc: mn };
}
function xn(e, t) {
  Object.keys(e).length === 1 &&
    `default` in e &&
    !B(e.default, U) &&
    (e = e.default);
  let n = {},
    r = {},
    i = {};
  for (let [a, o] of Object.entries(e))
    if (B(o, U)) {
      let e = W(o),
        t = r[e];
      ((n[e] = a),
        (i[a] = {
          tsName: a,
          dbName: o[U.Symbol.Name],
          schema: o[U.Symbol.Schema],
          columns: o[U.Symbol.Columns],
          relations: t?.relations ?? {},
          primaryKey: t?.primaryKey ?? [],
        }));
      for (let e of Object.values(o[U.Symbol.Columns]))
        e.primary && i[a].primaryKey.push(e);
      let s = o[U.Symbol.ExtraConfigBuilder]?.(o[U.Symbol.ExtraConfigColumns]);
      if (s)
        for (let e of Object.values(s))
          B(e, ht) && i[a].primaryKey.push(...e.columns);
    } else if (B(o, gn)) {
      let e = W(o.table),
        a = n[e],
        s = o.config(t(o.table)),
        c;
      for (let [t, n] of Object.entries(s))
        if (a) {
          let e = i[a];
          e.relations[t] = n;
        } else
          (e in r || (r[e] = { relations: {}, primaryKey: c }),
            (r[e].relations[t] = n));
    }
  return { tables: i, tableNamesMap: n };
}
function Sn(e) {
  return function (t, n) {
    return new _n(
      e,
      t,
      n,
      n?.fields.reduce((e, t) => e && t.notNull, !0) ?? !1,
    );
  };
}
function Cn(e) {
  return function (t, n) {
    return new vn(e, t, n);
  };
}
function wn(e, t, n) {
  if (B(n, _n) && n.config)
    return { fields: n.config.fields, references: n.config.references };
  let r = t[W(n.referencedTable)];
  if (!r)
    throw Error(
      `Table "${n.referencedTable[U.Symbol.Name]}" not found in schema`,
    );
  let i = e[r];
  if (!i) throw Error(`Table "${r}" not found in schema`);
  let a = n.sourceTable,
    o = t[W(a)];
  if (!o) throw Error(`Table "${a[U.Symbol.Name]}" not found in schema`);
  let s = [];
  for (let e of Object.values(i.relations))
    ((n.relationName && n !== e && e.relationName === n.relationName) ||
      (!n.relationName && e.referencedTable === n.sourceTable)) &&
      s.push(e);
  if (s.length > 1)
    throw n.relationName
      ? Error(
          `There are multiple relations with name "${n.relationName}" in table "${r}"`,
        )
      : Error(
          `There are multiple relations between "${r}" and "${n.sourceTable[U.Symbol.Name]}". Please specify relation name`,
        );
  if (s[0] && B(s[0], _n) && s[0].config)
    return { fields: s[0].config.references, references: s[0].config.fields };
  throw Error(
    `There is not enough information to infer relation "${o}.${n.fieldName}"`,
  );
}
function Tn(e) {
  return { one: Sn(e), many: Cn(e) };
}
function En(e, t, n, r, i = (e) => e) {
  let a = {};
  for (let [o, s] of r.entries())
    if (s.isJson) {
      let r = t.relations[s.tsKey],
        c = n[o],
        l = typeof c == `string` ? JSON.parse(c) : c;
      a[s.tsKey] = B(r, _n)
        ? l && En(e, e[s.relationTableTsKey], l, s.selection, i)
        : l.map((t) => En(e, e[s.relationTableTsKey], t, s.selection, i));
    } else {
      let e = i(n[o]),
        t = s.field,
        r;
      ((r = B(t, G) ? t : B(t, q) ? t.decoder : t.sql.decoder),
        (a[s.tsKey] = e === null ? null : r.mapFromDriverValue(e)));
    }
  return a;
}
var er = class {
    constructor(e) {
      this.table = e;
    }
    static [z] = `ColumnAliasProxyHandler`;
    get(e, t) {
      return t === `table` ? this.table : e[t];
    }
  },
  tr = class {
    constructor(e, t) {
      ((this.alias = e), (this.replaceOriginalName = t));
    }
    static [z] = `TableAliasProxyHandler`;
    get(e, t) {
      if (t === U.Symbol.IsAlias) return !0;
      if (
        t === U.Symbol.Name ||
        (this.replaceOriginalName && t === U.Symbol.OriginalName)
      )
        return this.alias;
      if (t === _e) return { ...e[_e], name: this.alias, isAlias: !0 };
      if (t === U.Symbol.Columns) {
        let t = e[U.Symbol.Columns];
        if (!t) return t;
        let n = {};
        return (
          Object.keys(t).map((r) => {
            n[r] = new Proxy(t[r], new er(new Proxy(e, this)));
          }),
          n
        );
      }
      let n = e[t];
      return B(n, G) ? new Proxy(n, new er(new Proxy(e, this))) : n;
    }
  };
function nr(e, t) {
  return new Proxy(e, new tr(t, !1));
}
function rr(e, t) {
  return new Proxy(e, new er(new Proxy(e.table, new tr(t, !1))));
}
function ir(e, t) {
  return new q.Aliased(ar(e.sql, t), e.fieldAlias);
}
function ar(e, t) {
  return J.join(
    e.queryChunks.map((e) =>
      B(e, G) ? rr(e, t) : B(e, q) ? ar(e, t) : B(e, q.Aliased) ? ir(e, t) : e,
    ),
  );
}
var or = class e {
    static [z] = `SelectionProxyHandler`;
    config;
    constructor(e) {
      this.config = { ...e };
    }
    get(t, n) {
      if (n === `_`)
        return { ...t._, selectedFields: new Proxy(t._.selectedFields, this) };
      if (n === _e)
        return {
          ...t[_e],
          selectedFields: new Proxy(t[_e].selectedFields, this),
        };
      if (typeof n == `symbol`) return t[n];
      let r = (
        B(t, me) ? t._.selectedFields : B(t, nt) ? t[_e].selectedFields : t
      )[n];
      if (B(r, q.Aliased)) {
        if (this.config.sqlAliasedBehavior === `sql` && !r.isSelectionField)
          return r.sql;
        let e = r.clone();
        return ((e.isSelectionField = !0), e);
      }
      if (B(r, q)) {
        if (this.config.sqlBehavior === `sql`) return r;
        throw Error(
          `You tried to reference "${n}" field from a subquery, which is a raw SQL field, but it doesn't have an alias declared. Please add an alias to the field using ".as('alias')" method.`,
        );
      }
      return B(r, G)
        ? this.config.alias
          ? new Proxy(
              r,
              new er(
                new Proxy(
                  r.table,
                  new tr(
                    this.config.alias,
                    this.config.replaceOriginalName ?? !1,
                  ),
                ),
              ),
            )
          : r
        : typeof r != `object` || !r
          ? r
          : new Proxy(r, new e(this.config));
    }
  },
  sr = class {
    static [z] = `QueryPromise`;
    [Symbol.toStringTag] = `QueryPromise`;
    catch(e) {
      return this.then(void 0, e);
    }
    finally(e) {
      return this.then(
        (t) => (e?.(), t),
        (t) => {
          throw (e?.(), t);
        },
      );
    }
    then(e, t) {
      return this.execute().then(e, t);
    }
  },
  cr = class {
    static [z] = `SQLiteForeignKeyBuilder`;
    reference;
    _onUpdate;
    _onDelete;
    constructor(e, t) {
      ((this.reference = () => {
        let { name: t, columns: n, foreignColumns: r } = e();
        return {
          name: t,
          columns: n,
          foreignTable: r[0].table,
          foreignColumns: r,
        };
      }),
        t && ((this._onUpdate = t.onUpdate), (this._onDelete = t.onDelete)));
    }
    onUpdate(e) {
      return ((this._onUpdate = e), this);
    }
    onDelete(e) {
      return ((this._onDelete = e), this);
    }
    build(e) {
      return new lr(e, this);
    }
  },
  lr = class {
    constructor(e, t) {
      ((this.table = e),
        (this.reference = t.reference),
        (this.onUpdate = t._onUpdate),
        (this.onDelete = t._onDelete));
    }
    static [z] = `SQLiteForeignKey`;
    reference;
    onUpdate;
    onDelete;
    getName() {
      let { name: e, columns: t, foreignColumns: n } = this.reference(),
        r = t.map((e) => e.name),
        i = n.map((e) => e.name),
        a = [this.table[H], ...r, n[0].table[H], ...i];
      return e ?? `${a.join(`_`)}_fk`;
    }
  };
function ur(e, t) {
  return `${e[H]}_${t.join(`_`)}_unique`;
}
var dr = class extends K {
    static [z] = `SQLiteColumnBuilder`;
    foreignKeyConfigs = [];
    references(e, t = {}) {
      return (this.foreignKeyConfigs.push({ ref: e, actions: t }), this);
    }
    unique(e) {
      return ((this.config.isUnique = !0), (this.config.uniqueName = e), this);
    }
    generatedAlwaysAs(e, t) {
      return (
        (this.config.generated = {
          as: e,
          type: `always`,
          mode: t?.mode ?? `virtual`,
        }),
        this
      );
    }
    buildForeignKeys(e, t) {
      return this.foreignKeyConfigs.map(({ ref: n, actions: r }) =>
        ((n, r) => {
          let i = new cr(() => {
            let t = n();
            return { columns: [e], foreignColumns: [t] };
          });
          return (
            r.onUpdate && i.onUpdate(r.onUpdate),
            r.onDelete && i.onDelete(r.onDelete),
            i.build(t)
          );
        })(n, r),
      );
    }
  },
  fr = class extends G {
    constructor(e, t) {
      ((t.uniqueName ||= ur(e, [t.name])), super(e, t), (this.table = e));
    }
    static [z] = `SQLiteColumn`;
  },
  pr = class extends dr {
    static [z] = `SQLiteBigIntBuilder`;
    constructor(e) {
      super(e, `bigint`, `SQLiteBigInt`);
    }
    build(e) {
      return new mr(e, this.config);
    }
  },
  mr = class extends fr {
    static [z] = `SQLiteBigInt`;
    getSQLType() {
      return `blob`;
    }
    mapFromDriverValue(e) {
      if (typeof Buffer < `u` && Buffer.from) {
        let t = Buffer.isBuffer(e)
          ? e
          : e instanceof ArrayBuffer
            ? Buffer.from(e)
            : e.buffer
              ? Buffer.from(e.buffer, e.byteOffset, e.byteLength)
              : Buffer.from(e);
        return BigInt(t.toString(`utf8`));
      }
      return BigInt(dt.decode(e));
    }
    mapToDriverValue(e) {
      return Buffer.from(e.toString());
    }
  },
  hr = class extends dr {
    static [z] = `SQLiteBlobJsonBuilder`;
    constructor(e) {
      super(e, `json`, `SQLiteBlobJson`);
    }
    build(e) {
      return new gr(e, this.config);
    }
  },
  gr = class extends fr {
    static [z] = `SQLiteBlobJson`;
    getSQLType() {
      return `blob`;
    }
    mapFromDriverValue(e) {
      if (typeof Buffer < `u` && Buffer.from) {
        let t = Buffer.isBuffer(e)
          ? e
          : e instanceof ArrayBuffer
            ? Buffer.from(e)
            : e.buffer
              ? Buffer.from(e.buffer, e.byteOffset, e.byteLength)
              : Buffer.from(e);
        return JSON.parse(t.toString(`utf8`));
      }
      return JSON.parse(dt.decode(e));
    }
    mapToDriverValue(e) {
      return Buffer.from(JSON.stringify(e));
    }
  },
  _r = class extends dr {
    static [z] = `SQLiteBlobBufferBuilder`;
    constructor(e) {
      super(e, `buffer`, `SQLiteBlobBuffer`);
    }
    build(e) {
      return new vr(e, this.config);
    }
  },
  vr = class extends fr {
    static [z] = `SQLiteBlobBuffer`;
    mapFromDriverValue(e) {
      return Buffer.isBuffer(e) ? e : Buffer.from(e);
    }
    getSQLType() {
      return `blob`;
    }
  };
function yr(e, t) {
  let { name: n, config: r } = lt(e, t);
  return r?.mode === `json`
    ? new hr(n)
    : r?.mode === `bigint`
      ? new pr(n)
      : new _r(n);
}
var br = class extends dr {
    static [z] = `SQLiteCustomColumnBuilder`;
    constructor(e, t, n) {
      (super(e, `custom`, `SQLiteCustomColumn`),
        (this.config.fieldConfig = t),
        (this.config.customTypeParams = n));
    }
    build(e) {
      return new xr(e, this.config);
    }
  },
  xr = class extends fr {
    static [z] = `SQLiteCustomColumn`;
    sqlName;
    mapTo;
    mapFrom;
    constructor(e, t) {
      (super(e, t),
        (this.sqlName = t.customTypeParams.dataType(t.fieldConfig)),
        (this.mapTo = t.customTypeParams.toDriver),
        (this.mapFrom = t.customTypeParams.fromDriver));
    }
    getSQLType() {
      return this.sqlName;
    }
    mapFromDriverValue(e) {
      return typeof this.mapFrom == `function` ? this.mapFrom(e) : e;
    }
    mapToDriverValue(e) {
      return typeof this.mapTo == `function` ? this.mapTo(e) : e;
    }
  };
function Sr(e) {
  return (t, n) => {
    let { name: r, config: i } = lt(t, n);
    return new br(r, i, e);
  };
}
var Cr = class extends dr {
    static [z] = `SQLiteBaseIntegerBuilder`;
    constructor(e, t, n) {
      (super(e, t, n), (this.config.autoIncrement = !1));
    }
    primaryKey(e) {
      return (
        e?.autoIncrement && (this.config.autoIncrement = !0),
        (this.config.hasDefault = !0),
        super.primaryKey()
      );
    }
  },
  wr = class extends fr {
    static [z] = `SQLiteBaseInteger`;
    autoIncrement = this.config.autoIncrement;
    getSQLType() {
      return `integer`;
    }
  },
  Tr = class extends Cr {
    static [z] = `SQLiteIntegerBuilder`;
    constructor(e) {
      super(e, `number`, `SQLiteInteger`);
    }
    build(e) {
      return new Er(e, this.config);
    }
  },
  Er = class extends wr {
    static [z] = `SQLiteInteger`;
  },
  ei = class extends Cr {
    static [z] = `SQLiteTimestampBuilder`;
    constructor(e, t) {
      (super(e, `date`, `SQLiteTimestamp`), (this.config.mode = t));
    }
    defaultNow() {
      return this.default(
        J`(cast((julianday('now') - 2440587.5)*86400000 as integer))`,
      );
    }
    build(e) {
      return new ti(e, this.config);
    }
  },
  ti = class extends wr {
    static [z] = `SQLiteTimestamp`;
    mode = this.config.mode;
    mapFromDriverValue(e) {
      return this.config.mode === `timestamp` ? new Date(e * 1e3) : new Date(e);
    }
    mapToDriverValue(e) {
      let t = e.getTime();
      return this.config.mode === `timestamp` ? Math.floor(t / 1e3) : t;
    }
  },
  ni = class extends Cr {
    static [z] = `SQLiteBooleanBuilder`;
    constructor(e, t) {
      (super(e, `boolean`, `SQLiteBoolean`), (this.config.mode = t));
    }
    build(e) {
      return new ri(e, this.config);
    }
  },
  ri = class extends wr {
    static [z] = `SQLiteBoolean`;
    mode = this.config.mode;
    mapFromDriverValue(e) {
      return Number(e) === 1;
    }
    mapToDriverValue(e) {
      return +!!e;
    }
  };
function ii(e, t) {
  let { name: n, config: r } = lt(e, t);
  return r?.mode === `timestamp` || r?.mode === `timestamp_ms`
    ? new ei(n, r.mode)
    : r?.mode === `boolean`
      ? new ni(n, r.mode)
      : new Tr(n);
}
var ai = class extends dr {
    static [z] = `SQLiteNumericBuilder`;
    constructor(e) {
      super(e, `string`, `SQLiteNumeric`);
    }
    build(e) {
      return new oi(e, this.config);
    }
  },
  oi = class extends fr {
    static [z] = `SQLiteNumeric`;
    mapFromDriverValue(e) {
      return typeof e == `string` ? e : String(e);
    }
    getSQLType() {
      return `numeric`;
    }
  },
  si = class extends dr {
    static [z] = `SQLiteNumericNumberBuilder`;
    constructor(e) {
      super(e, `number`, `SQLiteNumericNumber`);
    }
    build(e) {
      return new ci(e, this.config);
    }
  },
  ci = class extends fr {
    static [z] = `SQLiteNumericNumber`;
    mapFromDriverValue(e) {
      return typeof e == `number` ? e : Number(e);
    }
    mapToDriverValue = String;
    getSQLType() {
      return `numeric`;
    }
  },
  li = class extends dr {
    static [z] = `SQLiteNumericBigIntBuilder`;
    constructor(e) {
      super(e, `bigint`, `SQLiteNumericBigInt`);
    }
    build(e) {
      return new ui(e, this.config);
    }
  },
  ui = class extends fr {
    static [z] = `SQLiteNumericBigInt`;
    mapFromDriverValue = BigInt;
    mapToDriverValue = String;
    getSQLType() {
      return `numeric`;
    }
  };
function di(e, t) {
  let { name: n, config: r } = lt(e, t),
    i = r?.mode;
  return i === `number` ? new si(n) : i === `bigint` ? new li(n) : new ai(n);
}
var fi = class extends dr {
    static [z] = `SQLiteRealBuilder`;
    constructor(e) {
      super(e, `number`, `SQLiteReal`);
    }
    build(e) {
      return new pi(e, this.config);
    }
  },
  pi = class extends fr {
    static [z] = `SQLiteReal`;
    getSQLType() {
      return `real`;
    }
  };
function mi(e) {
  return new fi(e ?? ``);
}
var hi = class extends dr {
    static [z] = `SQLiteTextBuilder`;
    constructor(e, t) {
      (super(e, `string`, `SQLiteText`),
        (this.config.enumValues = t.enum),
        (this.config.length = t.length));
    }
    build(e) {
      return new gi(e, this.config);
    }
  },
  gi = class extends fr {
    static [z] = `SQLiteText`;
    enumValues = this.config.enumValues;
    length = this.config.length;
    constructor(e, t) {
      super(e, t);
    }
    getSQLType() {
      return `text${this.config.length ? `(${this.config.length})` : ``}`;
    }
  },
  _i = class extends dr {
    static [z] = `SQLiteTextJsonBuilder`;
    constructor(e) {
      super(e, `json`, `SQLiteTextJson`);
    }
    build(e) {
      return new vi(e, this.config);
    }
  },
  vi = class extends fr {
    static [z] = `SQLiteTextJson`;
    getSQLType() {
      return `text`;
    }
    mapFromDriverValue(e) {
      return JSON.parse(e);
    }
    mapToDriverValue(e) {
      return JSON.stringify(e);
    }
  };
function yi(e, t = {}) {
  let { name: n, config: r } = lt(e, t);
  return r.mode === `json` ? new _i(n) : new hi(n, r);
}
function bi() {
  return {
    blob: yr,
    customType: Sr,
    integer: ii,
    numeric: di,
    real: mi,
    text: yi,
  };
}
var xi = Symbol.for(`drizzle:SQLiteInlineForeignKeys`),
  Si = class extends U {
    static [z] = `SQLiteTable`;
    static Symbol = Object.assign({}, U.Symbol, { InlineForeignKeys: xi });
    [U.Symbol.Columns];
    [xi] = [];
    [U.Symbol.ExtraConfigBuilder] = void 0;
  };
function Ci(e, t, n, r, i = e) {
  let a = new Si(e, r, i),
    o = typeof t == `function` ? t(bi()) : t,
    s = Object.fromEntries(
      Object.entries(o).map(([e, t]) => {
        let n = t;
        n.setName(e);
        let r = n.build(a);
        return (a[xi].push(...n.buildForeignKeys(r, a)), [e, r]);
      }),
    ),
    c = Object.assign(a, s);
  return (
    (c[U.Symbol.Columns] = s),
    (c[U.Symbol.ExtraConfigColumns] = s),
    n && (c[Si.Symbol.ExtraConfigBuilder] = n),
    c
  );
}
var wi = (e, t, n) => Ci(e, t, n),
  Ti = class {
    constructor(e, t) {
      ((this.name = e), (this.unique = t));
    }
    static [z] = `SQLiteIndexBuilderOn`;
    on(...e) {
      return new Ei(this.name, e, this.unique);
    }
  },
  Ei = class {
    static [z] = `SQLiteIndexBuilder`;
    config;
    constructor(e, t, n) {
      this.config = { name: e, columns: t, unique: n, where: void 0 };
    }
    where(e) {
      return ((this.config.where = e), this);
    }
    build(e) {
      return new ea(this.config, e);
    }
  },
  ea = class {
    static [z] = `SQLiteIndex`;
    config;
    constructor(e, t) {
      this.config = { ...e, table: t };
    }
  };
function ta(e) {
  return new Ti(e, !0);
}
function na(e) {
  return B(e, Si)
    ? [`${e[U.Symbol.BaseName]}`]
    : B(e, me)
      ? (e._.usedTables ?? [])
      : B(e, q)
        ? (e.usedTables ?? [])
        : [];
}
var ra = class extends sr {
  constructor(e, t, n, r) {
    (super(),
      (this.table = e),
      (this.session = t),
      (this.dialect = n),
      (this.config = { table: e, withList: r }));
  }
  static [z] = `SQLiteDelete`;
  config;
  where(e) {
    return ((this.config.where = e), this);
  }
  orderBy(...e) {
    if (typeof e[0] == `function`) {
      let t = e[0](
          new Proxy(
            this.config.table[U.Symbol.Columns],
            new or({ sqlAliasedBehavior: `alias`, sqlBehavior: `sql` }),
          ),
        ),
        n = Array.isArray(t) ? t : [t];
      this.config.orderBy = n;
    } else {
      let t = e;
      this.config.orderBy = t;
    }
    return this;
  }
  limit(e) {
    return ((this.config.limit = e), this);
  }
  returning(e = this.table[Si.Symbol.Columns]) {
    return ((this.config.returning = it(e)), this);
  }
  getSQL() {
    return this.dialect.buildDeleteQuery(this.config);
  }
  toSQL() {
    let { typings: e, ...t } = this.dialect.sqlToQuery(this.getSQL());
    return t;
  }
  _prepare(e = !0) {
    return this.session[e ? `prepareOneTimeQuery` : `prepareQuery`](
      this.dialect.sqlToQuery(this.getSQL()),
      this.config.returning,
      this.config.returning ? `all` : `run`,
      !0,
      void 0,
      { type: `delete`, tables: na(this.config.table) },
    );
  }
  prepare() {
    return this._prepare(!1);
  }
  run = (e) => this._prepare().run(e);
  all = (e) => this._prepare().all(e);
  get = (e) => this._prepare().get(e);
  values = (e) => this._prepare().values(e);
  async execute(e) {
    return this._prepare().execute(e);
  }
  $dynamic() {
    return this;
  }
};
function ia(e) {
  return (
    e
      .replace(/['\u2019]/g, ``)
      .match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? []
  )
    .map((e) => e.toLowerCase())
    .join(`_`);
}
function aa(e) {
  return (
    e
      .replace(/['\u2019]/g, ``)
      .match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? []
  ).reduce(
    (e, t, n) =>
      e + (n === 0 ? t.toLowerCase() : `${t[0].toUpperCase()}${t.slice(1)}`),
    ``,
  );
}
function oa(e) {
  return e;
}
var sa = class {
    static [z] = `CasingCache`;
    cache = {};
    cachedTables = {};
    convert;
    constructor(e) {
      this.convert = e === `snake_case` ? ia : e === `camelCase` ? aa : oa;
    }
    getColumnCasing(e) {
      if (!e.keyAsName) return e.name;
      let t = `${e.table[U.Symbol.Schema] ?? `public`}.${e.table[U.Symbol.OriginalName]}.${e.name}`;
      return (this.cache[t] || this.cacheTable(e.table), this.cache[t]);
    }
    cacheTable(e) {
      let t = `${e[U.Symbol.Schema] ?? `public`}.${e[U.Symbol.OriginalName]}`;
      if (!this.cachedTables[t]) {
        for (let n of Object.values(e[U.Symbol.Columns])) {
          let e = `${t}.${n.name}`;
          this.cache[e] = this.convert(n.name);
        }
        this.cachedTables[t] = !0;
      }
    }
    clearCache() {
      ((this.cache = {}), (this.cachedTables = {}));
    }
  },
  ca = class extends Error {
    static [z] = `DrizzleError`;
    constructor({ message: e, cause: t }) {
      (super(e), (this.name = `DrizzleError`), (this.cause = t));
    }
  },
  la = class e extends Error {
    constructor(t, n, r) {
      (super(`Failed query: ${t}
params: ${n}`),
        (this.query = t),
        (this.params = n),
        (this.cause = r),
        Error.captureStackTrace(this, e),
        r && (this.cause = r));
    }
  },
  ua = class extends ca {
    static [z] = `TransactionRollbackError`;
    constructor() {
      super({ message: `Rollback` });
    }
  },
  da = class extends nt {
    static [z] = `SQLiteViewBase`;
  },
  fa = class {
    static [z] = `SQLiteDialect`;
    casing;
    constructor(e) {
      this.casing = new sa(e?.casing);
    }
    escapeName(e) {
      return `"${e.replace(/"/g, `""`)}"`;
    }
    escapeParam(e) {
      return `?`;
    }
    escapeString(e) {
      return `'${e.replace(/'/g, `''`)}'`;
    }
    buildWithCTE(e) {
      if (!e?.length) return;
      let t = [J`with `];
      for (let [n, r] of e.entries())
        (t.push(J`${J.identifier(r._.alias)} as (${r._.sql})`),
          n < e.length - 1 && t.push(J`, `));
      return (t.push(J` `), J.join(t));
    }
    buildDeleteQuery({
      table: e,
      where: t,
      returning: n,
      withList: r,
      limit: i,
      orderBy: a,
    }) {
      let o = this.buildWithCTE(r),
        s = n
          ? J` returning ${this.buildSelection(n, { isSingleTable: !0 })}`
          : void 0,
        c = t ? J` where ${t}` : void 0,
        l = this.buildOrderBy(a),
        u = this.buildLimit(i);
      return J`${o}delete from ${e}${c}${s}${l}${u}`;
    }
    buildUpdateSet(e, t) {
      let n = e[U.Symbol.Columns],
        r = Object.keys(n).filter(
          (e) => t[e] !== void 0 || n[e]?.onUpdateFn !== void 0,
        ),
        i = r.length;
      return J.join(
        r.flatMap((e, r) => {
          let a = n[e],
            o = a.onUpdateFn?.(),
            s = t[e] ?? (B(o, q) ? o : J.param(o, a)),
            c = J`${J.identifier(this.casing.getColumnCasing(a))} = ${s}`;
          return r < i - 1 ? [c, J.raw(`, `)] : [c];
        }),
      );
    }
    buildUpdateQuery({
      table: e,
      set: t,
      where: n,
      returning: r,
      withList: i,
      joins: a,
      from: o,
      limit: s,
      orderBy: c,
    }) {
      let l = this.buildWithCTE(i),
        u = this.buildUpdateSet(e, t),
        d = o && J.join([J.raw(` from `), this.buildFromTable(o)]),
        f = this.buildJoins(a),
        p = r
          ? J` returning ${this.buildSelection(r, { isSingleTable: !0 })}`
          : void 0,
        m = n ? J` where ${n}` : void 0,
        h = this.buildOrderBy(c),
        g = this.buildLimit(s);
      return J`${l}update ${e} set ${u}${d}${f}${m}${p}${h}${g}`;
    }
    buildSelection(e, { isSingleTable: t = !1 } = {}) {
      let n = e.length,
        r = e.flatMap(({ field: e }, r) => {
          let i = [];
          if (B(e, q.Aliased) && e.isSelectionField)
            i.push(J.identifier(e.fieldAlias));
          else if (B(e, q.Aliased) || B(e, q)) {
            let n = B(e, q.Aliased) ? e.sql : e;
            (t
              ? i.push(
                  new q(
                    n.queryChunks.map((e) =>
                      B(e, G)
                        ? J.identifier(this.casing.getColumnCasing(e))
                        : e,
                    ),
                  ),
                )
              : i.push(n),
              B(e, q.Aliased) && i.push(J` as ${J.identifier(e.fieldAlias)}`));
          } else if (B(e, G)) {
            let n = e.table[U.Symbol.Name];
            e.columnType === `SQLiteNumericBigInt`
              ? t
                ? i.push(
                    J`cast(${J.identifier(this.casing.getColumnCasing(e))} as text)`,
                  )
                : i.push(
                    J`cast(${J.identifier(n)}.${J.identifier(this.casing.getColumnCasing(e))} as text)`,
                  )
              : t
                ? i.push(J.identifier(this.casing.getColumnCasing(e)))
                : i.push(
                    J`${J.identifier(n)}.${J.identifier(this.casing.getColumnCasing(e))}`,
                  );
          } else if (B(e, me)) {
            let t = Object.entries(e._.selectedFields);
            if (t.length === 1) {
              let n = t[0][1],
                r = B(n, q)
                  ? n.decoder
                  : B(n, G)
                    ? { mapFromDriverValue: (e) => n.mapFromDriverValue(e) }
                    : n.sql.decoder;
              r && (e._.sql.decoder = r);
            }
            i.push(e);
          }
          return (r < n - 1 && i.push(J`, `), i);
        });
      return J.join(r);
    }
    buildJoins(e) {
      if (!e || e.length === 0) return;
      let t = [];
      if (e)
        for (let [n, r] of e.entries()) {
          n === 0 && t.push(J` `);
          let i = r.table,
            a = r.on ? J` on ${r.on}` : void 0;
          if (B(i, Si)) {
            let e = i[Si.Symbol.Name],
              n = i[Si.Symbol.Schema],
              o = i[Si.Symbol.OriginalName],
              s = e === o ? void 0 : r.alias;
            t.push(
              J`${J.raw(r.joinType)} join ${n ? J`${J.identifier(n)}.` : void 0}${J.identifier(o)}${s && J` ${J.identifier(s)}`}${a}`,
            );
          } else t.push(J`${J.raw(r.joinType)} join ${i}${a}`);
          n < e.length - 1 && t.push(J` `);
        }
      return J.join(t);
    }
    buildLimit(e) {
      return typeof e == `object` || (typeof e == `number` && e >= 0)
        ? J` limit ${e}`
        : void 0;
    }
    buildOrderBy(e) {
      let t = [];
      if (e)
        for (let [n, r] of e.entries())
          (t.push(r), n < e.length - 1 && t.push(J`, `));
      return t.length > 0 ? J` order by ${J.join(t)}` : void 0;
    }
    buildFromTable(e) {
      return B(e, U) && e[U.Symbol.IsAlias]
        ? J`${J`${J.identifier(e[U.Symbol.Schema] ?? ``)}.`.if(e[U.Symbol.Schema])}${J.identifier(e[U.Symbol.OriginalName])} ${J.identifier(e[U.Symbol.Name])}`
        : e;
    }
    buildSelectQuery({
      withList: e,
      fields: t,
      fieldsFlat: n,
      where: r,
      having: i,
      table: a,
      joins: o,
      orderBy: s,
      groupBy: c,
      limit: l,
      offset: u,
      distinct: d,
      setOperators: f,
    }) {
      let p = n ?? it(t);
      for (let e of p)
        if (
          B(e.field, G) &&
          de(e.field.table) !==
            (B(a, me)
              ? a._.alias
              : B(a, da)
                ? a[_e].name
                : B(a, q)
                  ? void 0
                  : de(a)) &&
          !((e) =>
            o?.some(
              ({ alias: t }) =>
                t === (e[U.Symbol.IsAlias] ? de(e) : e[U.Symbol.BaseName]),
            ))(e.field.table)
        ) {
          let t = de(e.field.table);
          throw Error(
            `Your "${e.path.join(`->`)}" field references a column "${t}"."${e.field.name}", but the table "${t}" is not part of the query! Did you forget to join it?`,
          );
        }
      let m = !o || o.length === 0,
        h = this.buildWithCTE(e),
        g = d ? J` distinct` : void 0,
        _ = this.buildSelection(p, { isSingleTable: m }),
        v = this.buildFromTable(a),
        y = this.buildJoins(o),
        b = r ? J` where ${r}` : void 0,
        x = i ? J` having ${i}` : void 0,
        S = [];
      if (c)
        for (let [e, t] of c.entries())
          (S.push(t), e < c.length - 1 && S.push(J`, `));
      let C = S.length > 0 ? J` group by ${J.join(S)}` : void 0,
        w = this.buildOrderBy(s),
        T = this.buildLimit(l),
        E = u ? J` offset ${u}` : void 0,
        D = J`${h}select${g} ${_} from ${v}${y}${b}${C}${x}${w}${T}${E}`;
      return f.length > 0 ? this.buildSetOperations(D, f) : D;
    }
    buildSetOperations(e, t) {
      let [n, ...r] = t;
      if (!n) throw Error(`Cannot pass undefined values to any set operator`);
      return r.length === 0
        ? this.buildSetOperationQuery({ leftSelect: e, setOperator: n })
        : this.buildSetOperations(
            this.buildSetOperationQuery({ leftSelect: e, setOperator: n }),
            r,
          );
    }
    buildSetOperationQuery({
      leftSelect: e,
      setOperator: {
        type: t,
        isAll: n,
        rightSelect: r,
        limit: i,
        orderBy: a,
        offset: o,
      },
    }) {
      let s = J`${e.getSQL()} `,
        c = J`${r.getSQL()}`,
        l;
      if (a && a.length > 0) {
        let e = [];
        for (let t of a)
          if (B(t, fr)) e.push(J.identifier(t.name));
          else if (B(t, q)) {
            for (let e = 0; e < t.queryChunks.length; e++) {
              let n = t.queryChunks[e];
              B(n, fr) &&
                (t.queryChunks[e] = J.identifier(
                  this.casing.getColumnCasing(n),
                ));
            }
            e.push(J`${t}`);
          } else e.push(J`${t}`);
        l = J` order by ${J.join(e, J`, `)}`;
      }
      let u =
          typeof i == `object` || (typeof i == `number` && i >= 0)
            ? J` limit ${i}`
            : void 0,
        d = J.raw(`${t} ${n ? `all ` : ``}`),
        f = o ? J` offset ${o}` : void 0;
      return J`${s}${d}${c}${l}${u}${f}`;
    }
    buildInsertQuery({
      table: e,
      values: t,
      onConflict: n,
      returning: r,
      withList: i,
      select: a,
    }) {
      let o = [],
        s = e[U.Symbol.Columns],
        c = Object.entries(s).filter(([e, t]) => !t.shouldDisableInsert()),
        l = c.map(([, e]) => J.identifier(this.casing.getColumnCasing(e)));
      if (a) {
        let e = t;
        B(e, q) ? o.push(e) : o.push(e.getSQL());
      } else {
        let e = t;
        o.push(J.raw(`values `));
        for (let [t, n] of e.entries()) {
          let r = [];
          for (let [e, t] of c) {
            let i = n[e];
            if (i === void 0 || (B(i, Te) && i.value === void 0)) {
              let e;
              if (t.default !== null && t.default !== void 0)
                e = B(t.default, q) ? t.default : J.param(t.default, t);
              else if (t.defaultFn !== void 0) {
                let n = t.defaultFn();
                e = B(n, q) ? n : J.param(n, t);
              } else if (!t.default && t.onUpdateFn !== void 0) {
                let n = t.onUpdateFn();
                e = B(n, q) ? n : J.param(n, t);
              } else e = J`null`;
              r.push(e);
            } else r.push(i);
          }
          (o.push(r), t < e.length - 1 && o.push(J`, `));
        }
      }
      let u = this.buildWithCTE(i),
        d = J.join(o),
        f = r
          ? J` returning ${this.buildSelection(r, { isSingleTable: !0 })}`
          : void 0,
        p = n?.length ? J.join(n) : void 0;
      return J`${u}insert into ${e} ${l} ${d}${p}${f}`;
    }
    sqlToQuery(e, t) {
      return e.toQuery({
        casing: this.casing,
        escapeName: this.escapeName,
        escapeParam: this.escapeParam,
        escapeString: this.escapeString,
        invokeSource: t,
      });
    }
    buildRelationalQuery({
      fullSchema: e,
      schema: t,
      tableNamesMap: n,
      table: r,
      tableConfig: i,
      queryConfig: a,
      tableAlias: o,
      nestedQueryRelation: s,
      joinOn: c,
    }) {
      let l = [],
        u,
        d,
        f = [],
        p,
        m = [],
        h;
      if (a === !0)
        l = Object.entries(i.columns).map(([e, t]) => ({
          dbKey: t.name,
          tsKey: e,
          field: rr(t, o),
          relationTableTsKey: void 0,
          isJson: !1,
          selection: [],
        }));
      else {
        let r = Object.fromEntries(
          Object.entries(i.columns).map(([e, t]) => [e, rr(t, o)]),
        );
        if (a.where) {
          let e = typeof a.where == `function` ? a.where(r, yn()) : a.where;
          p = e && ar(e, o);
        }
        let s = [],
          c = [];
        if (a.columns) {
          let e = !1;
          for (let [t, n] of Object.entries(a.columns))
            n !== void 0 &&
              t in i.columns &&
              (!e && n === !0 && (e = !0), c.push(t));
          c.length > 0 &&
            (c = e
              ? c.filter((e) => a.columns?.[e] === !0)
              : Object.keys(i.columns).filter((e) => !c.includes(e)));
        } else c = Object.keys(i.columns);
        for (let e of c) {
          let t = i.columns[e];
          s.push({ tsKey: e, value: t });
        }
        let m = [],
          h;
        if (
          (a.with &&
            (m = Object.entries(a.with)
              .filter((e) => !!e[1])
              .map(([e, t]) => ({
                tsKey: e,
                queryConfig: t,
                relation: i.relations[e],
              }))),
          a.extras)
        ) {
          h =
            typeof a.extras == `function` ? a.extras(r, { sql: J }) : a.extras;
          for (let [e, t] of Object.entries(h))
            s.push({ tsKey: e, value: ir(t, o) });
        }
        for (let { tsKey: e, value: t } of s)
          l.push({
            dbKey: B(t, q.Aliased) ? t.fieldAlias : i.columns[e].name,
            tsKey: e,
            field: B(t, G) ? rr(t, o) : t,
            relationTableTsKey: void 0,
            isJson: !1,
            selection: [],
          });
        let g =
          typeof a.orderBy == `function`
            ? a.orderBy(r, bn())
            : (a.orderBy ?? []);
        (Array.isArray(g) || (g = [g]),
          (f = g.map((e) => (B(e, G) ? rr(e, o) : ar(e, o)))),
          (u = a.limit),
          (d = a.offset));
        for (let { tsKey: r, queryConfig: i, relation: a } of m) {
          let s = wn(t, n, a),
            c = n[W(a.referencedTable)],
            u = `${o}_${r}`,
            d = bt(
              ...s.fields.map((e, t) => vt(rr(s.references[t], u), rr(e, o))),
            ),
            f = this.buildRelationalQuery({
              fullSchema: e,
              schema: t,
              tableNamesMap: n,
              table: e[c],
              tableConfig: t[c],
              queryConfig: B(a, _n)
                ? i === !0
                  ? { limit: 1 }
                  : { ...i, limit: 1 }
                : i,
              tableAlias: u,
              joinOn: d,
              nestedQueryRelation: a,
            }),
            p = J`(${f.sql})`.as(r);
          l.push({
            dbKey: r,
            tsKey: r,
            field: p,
            relationTableTsKey: c,
            isJson: !0,
            selection: f.selection,
          });
        }
      }
      if (l.length === 0)
        throw new ca({
          message: `No fields selected for table "${i.tsName}" ("${o}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`,
        });
      if (((p = bt(c, p)), s)) {
        let e = J`json_array(${J.join(
          l.map(({ field: e }) =>
            B(e, fr)
              ? J.identifier(this.casing.getColumnCasing(e))
              : B(e, q.Aliased)
                ? e.sql
                : e,
          ),
          J`, `,
        )})`;
        B(s, vn) && (e = J`coalesce(json_group_array(${e}), json_array())`);
        let t = [
          {
            dbKey: `data`,
            tsKey: `data`,
            field: e.as(`data`),
            isJson: !0,
            relationTableTsKey: i.tsName,
            selection: l,
          },
        ];
        (u !== void 0 || d !== void 0 || f.length > 0
          ? ((h = this.buildSelectQuery({
              table: nr(r, o),
              fields: {},
              fieldsFlat: [{ path: [], field: J.raw(`*`) }],
              where: p,
              limit: u,
              offset: d,
              orderBy: f,
              setOperators: [],
            })),
            (f = d = u = p = void 0))
          : (h = nr(r, o)),
          (h = this.buildSelectQuery({
            table: B(h, Si) ? h : new me(h, {}, o),
            fields: {},
            fieldsFlat: t.map(({ field: e }) => ({
              path: [],
              field: B(e, G) ? rr(e, o) : e,
            })),
            joins: m,
            where: p,
            limit: u,
            offset: d,
            orderBy: f,
            setOperators: [],
          })));
      } else
        h = this.buildSelectQuery({
          table: nr(r, o),
          fields: {},
          fieldsFlat: l.map(({ field: e }) => ({
            path: [],
            field: B(e, G) ? rr(e, o) : e,
          })),
          joins: m,
          where: p,
          limit: u,
          offset: d,
          orderBy: f,
          setOperators: [],
        });
      return { tableTsKey: i.tsName, sql: h, selection: l };
    }
  },
  pa = class extends fa {
    static [z] = `SQLiteSyncDialect`;
    migrate(e, t, n) {
      let r =
          n === void 0 || typeof n == `string`
            ? `__drizzle_migrations`
            : (n.migrationsTable ?? `__drizzle_migrations`),
        i = J`
			CREATE TABLE IF NOT EXISTS ${J.identifier(r)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
      t.run(i);
      let a =
        t.values(
          J`SELECT id, hash, created_at FROM ${J.identifier(r)} ORDER BY created_at DESC LIMIT 1`,
        )[0] ?? void 0;
      t.run(J`BEGIN`);
      try {
        for (let n of e)
          if (!a || Number(a[2]) < n.folderMillis) {
            for (let e of n.sql) t.run(J.raw(e));
            t.run(
              J`INSERT INTO ${J.identifier(r)} ("hash", "created_at") VALUES(${n.hash}, ${n.folderMillis})`,
            );
          }
        t.run(J`COMMIT`);
      } catch (e) {
        throw (t.run(J`ROLLBACK`), e);
      }
    }
  },
  ma = class {
    static [z] = `TypedQueryBuilder`;
    getSelectedFields() {
      return this._.selectedFields;
    }
  },
  ha = class {
    static [z] = `SQLiteSelectBuilder`;
    fields;
    session;
    dialect;
    withList;
    distinct;
    constructor(e) {
      ((this.fields = e.fields),
        (this.session = e.session),
        (this.dialect = e.dialect),
        (this.withList = e.withList),
        (this.distinct = e.distinct));
    }
    from(e) {
      let t = !!this.fields,
        n;
      return (
        (n = this.fields
          ? this.fields
          : B(e, me)
            ? Object.fromEntries(
                Object.keys(e._.selectedFields).map((t) => [t, e[t]]),
              )
            : B(e, da)
              ? e[_e].selectedFields
              : B(e, q)
                ? {}
                : st(e)),
        new _a({
          table: e,
          fields: n,
          isPartialSelect: t,
          session: this.session,
          dialect: this.dialect,
          withList: this.withList,
          distinct: this.distinct,
        })
      );
    }
  },
  ga = class extends ma {
    static [z] = `SQLiteSelectQueryBuilder`;
    _;
    config;
    joinsNotNullableMap;
    tableName;
    isPartialSelect;
    session;
    dialect;
    cacheConfig = void 0;
    usedTables = new Set();
    constructor({
      table: e,
      fields: t,
      isPartialSelect: n,
      session: r,
      dialect: i,
      withList: a,
      distinct: o,
    }) {
      (super(),
        (this.config = {
          withList: a,
          table: e,
          fields: { ...t },
          distinct: o,
          setOperators: [],
        }),
        (this.isPartialSelect = n),
        (this.session = r),
        (this.dialect = i),
        (this._ = { selectedFields: t, config: this.config }),
        (this.tableName = ct(e)),
        (this.joinsNotNullableMap =
          typeof this.tableName == `string` ? { [this.tableName]: !0 } : {}));
      for (let t of na(e)) this.usedTables.add(t);
    }
    getUsedTables() {
      return [...this.usedTables];
    }
    createJoin(e) {
      return (t, n) => {
        let r = this.tableName,
          i = ct(t);
        for (let e of na(t)) this.usedTables.add(e);
        if (
          typeof i == `string` &&
          this.config.joins?.some((e) => e.alias === i)
        )
          throw Error(`Alias "${i}" is already used in this query`);
        if (
          !this.isPartialSelect &&
          (Object.keys(this.joinsNotNullableMap).length === 1 &&
            typeof r == `string` &&
            (this.config.fields = { [r]: this.config.fields }),
          typeof i == `string` && !B(t, q))
        ) {
          let e = B(t, me)
            ? t._.selectedFields
            : B(t, nt)
              ? t[_e].selectedFields
              : t[U.Symbol.Columns];
          this.config.fields[i] = e;
        }
        if (
          (typeof n == `function` &&
            (n = n(
              new Proxy(
                this.config.fields,
                new or({ sqlAliasedBehavior: `sql`, sqlBehavior: `sql` }),
              ),
            )),
          this.config.joins || (this.config.joins = []),
          this.config.joins.push({ on: n, table: t, joinType: e, alias: i }),
          typeof i == `string`)
        )
          switch (e) {
            case `left`:
              this.joinsNotNullableMap[i] = !1;
              break;
            case `right`:
              ((this.joinsNotNullableMap = Object.fromEntries(
                Object.entries(this.joinsNotNullableMap).map(([e]) => [e, !1]),
              )),
                (this.joinsNotNullableMap[i] = !0));
              break;
            case `cross`:
            case `inner`:
              this.joinsNotNullableMap[i] = !0;
              break;
            case `full`:
              ((this.joinsNotNullableMap = Object.fromEntries(
                Object.entries(this.joinsNotNullableMap).map(([e]) => [e, !1]),
              )),
                (this.joinsNotNullableMap[i] = !1));
          }
        return this;
      };
    }
    leftJoin = this.createJoin(`left`);
    rightJoin = this.createJoin(`right`);
    innerJoin = this.createJoin(`inner`);
    fullJoin = this.createJoin(`full`);
    crossJoin = this.createJoin(`cross`);
    createSetOperator(e, t) {
      return (n) => {
        let r = typeof n == `function` ? n(ya()) : n;
        if (!at(this.getSelectedFields(), r.getSelectedFields()))
          throw Error(
            `Set operator error (union / intersect / except): selected fields are not the same or are in a different order`,
          );
        return (
          this.config.setOperators.push({ type: e, isAll: t, rightSelect: r }),
          this
        );
      };
    }
    union = this.createSetOperator(`union`, !1);
    unionAll = this.createSetOperator(`union`, !0);
    intersect = this.createSetOperator(`intersect`, !1);
    except = this.createSetOperator(`except`, !1);
    addSetOperators(e) {
      return (this.config.setOperators.push(...e), this);
    }
    where(e) {
      return (
        typeof e == `function` &&
          (e = e(
            new Proxy(
              this.config.fields,
              new or({ sqlAliasedBehavior: `sql`, sqlBehavior: `sql` }),
            ),
          )),
        (this.config.where = e),
        this
      );
    }
    having(e) {
      return (
        typeof e == `function` &&
          (e = e(
            new Proxy(
              this.config.fields,
              new or({ sqlAliasedBehavior: `sql`, sqlBehavior: `sql` }),
            ),
          )),
        (this.config.having = e),
        this
      );
    }
    groupBy(...e) {
      if (typeof e[0] == `function`) {
        let t = e[0](
          new Proxy(
            this.config.fields,
            new or({ sqlAliasedBehavior: `alias`, sqlBehavior: `sql` }),
          ),
        );
        this.config.groupBy = Array.isArray(t) ? t : [t];
      } else this.config.groupBy = e;
      return this;
    }
    orderBy(...e) {
      if (typeof e[0] == `function`) {
        let t = e[0](
            new Proxy(
              this.config.fields,
              new or({ sqlAliasedBehavior: `alias`, sqlBehavior: `sql` }),
            ),
          ),
          n = Array.isArray(t) ? t : [t];
        this.config.setOperators.length > 0
          ? (this.config.setOperators.at(-1).orderBy = n)
          : (this.config.orderBy = n);
      } else {
        let t = e;
        this.config.setOperators.length > 0
          ? (this.config.setOperators.at(-1).orderBy = t)
          : (this.config.orderBy = t);
      }
      return this;
    }
    limit(e) {
      return (
        this.config.setOperators.length > 0
          ? (this.config.setOperators.at(-1).limit = e)
          : (this.config.limit = e),
        this
      );
    }
    offset(e) {
      return (
        this.config.setOperators.length > 0
          ? (this.config.setOperators.at(-1).offset = e)
          : (this.config.offset = e),
        this
      );
    }
    getSQL() {
      return this.dialect.buildSelectQuery(this.config);
    }
    toSQL() {
      let { typings: e, ...t } = this.dialect.sqlToQuery(this.getSQL());
      return t;
    }
    as(e) {
      let t = [];
      if ((t.push(...na(this.config.table)), this.config.joins))
        for (let e of this.config.joins) t.push(...na(e.table));
      return new Proxy(
        new me(this.getSQL(), this.config.fields, e, !1, [...new Set(t)]),
        new or({ alias: e, sqlAliasedBehavior: `alias`, sqlBehavior: `error` }),
      );
    }
    getSelectedFields() {
      return new Proxy(
        this.config.fields,
        new or({
          alias: this.tableName,
          sqlAliasedBehavior: `alias`,
          sqlBehavior: `error`,
        }),
      );
    }
    $dynamic() {
      return this;
    }
  },
  _a = class extends ga {
    static [z] = `SQLiteSelect`;
    _prepare(e = !0) {
      if (!this.session)
        throw Error(
          `Cannot execute a query on a query builder. Please use a database instance instead.`,
        );
      let t = it(this.config.fields),
        n = this.session[e ? `prepareOneTimeQuery` : `prepareQuery`](
          this.dialect.sqlToQuery(this.getSQL()),
          t,
          `all`,
          !0,
          void 0,
          { type: `select`, tables: [...this.usedTables] },
          this.cacheConfig,
        );
      return ((n.joinsNotNullableMap = this.joinsNotNullableMap), n);
    }
    $withCache(e) {
      return (
        (this.cacheConfig =
          e === void 0
            ? { config: {}, enable: !0, autoInvalidate: !0 }
            : e === !1
              ? { enable: !1 }
              : { enable: !0, autoInvalidate: !0, ...e }),
        this
      );
    }
    prepare() {
      return this._prepare(!1);
    }
    run = (e) => this._prepare().run(e);
    all = (e) => this._prepare().all(e);
    get = (e) => this._prepare().get(e);
    values = (e) => this._prepare().values(e);
    async execute() {
      return this.all();
    }
  };
(function (e, t) {
  for (let n of t)
    for (let t of Object.getOwnPropertyNames(n.prototype))
      t !== `constructor` &&
        Object.defineProperty(
          e.prototype,
          t,
          Object.getOwnPropertyDescriptor(n.prototype, t) ||
            Object.create(null),
        );
})(_a, [sr]);
function va(e, t) {
  return (n, r, ...i) => {
    let a = [r, ...i].map((n) => ({ type: e, isAll: t, rightSelect: n }));
    for (let e of a)
      if (!at(n.getSelectedFields(), e.rightSelect.getSelectedFields()))
        throw Error(
          `Set operator error (union / intersect / except): selected fields are not the same or are in a different order`,
        );
    return n.addSetOperators(a);
  };
}
var ya = () => ({ union: ba, unionAll: xa, intersect: Sa, except: Ca }),
  ba = va(`union`, !1),
  xa = va(`union`, !0),
  Sa = va(`intersect`, !1),
  Ca = va(`except`, !1),
  wa = class {
    static [z] = `SQLiteQueryBuilder`;
    dialect;
    dialectConfig;
    constructor(e) {
      ((this.dialect = B(e, fa) ? e : void 0),
        (this.dialectConfig = B(e, fa) ? void 0 : e));
    }
    $with = (e, t) => {
      let n = this;
      return {
        as: (r) => (
          typeof r == `function` && (r = r(n)),
          new Proxy(
            new he(
              r.getSQL(),
              t ??
                (`getSelectedFields` in r ? (r.getSelectedFields() ?? {}) : {}),
              e,
              !0,
            ),
            new or({
              alias: e,
              sqlAliasedBehavior: `alias`,
              sqlBehavior: `error`,
            }),
          )
        ),
      };
    };
    with(...e) {
      let t = this;
      return {
        select: function (n) {
          return new ha({
            fields: n ?? void 0,
            session: void 0,
            dialect: t.getDialect(),
            withList: e,
          });
        },
        selectDistinct: function (n) {
          return new ha({
            fields: n ?? void 0,
            session: void 0,
            dialect: t.getDialect(),
            withList: e,
            distinct: !0,
          });
        },
      };
    }
    select(e) {
      return new ha({
        fields: e ?? void 0,
        session: void 0,
        dialect: this.getDialect(),
      });
    }
    selectDistinct(e) {
      return new ha({
        fields: e ?? void 0,
        session: void 0,
        dialect: this.getDialect(),
        distinct: !0,
      });
    }
    getDialect() {
      return ((this.dialect ||= new pa(this.dialectConfig)), this.dialect);
    }
  },
  Ta = class {
    constructor(e, t, n, r) {
      ((this.table = e),
        (this.session = t),
        (this.dialect = n),
        (this.withList = r));
    }
    static [z] = `SQLiteInsertBuilder`;
    values(e) {
      if ((e = Array.isArray(e) ? e : [e]).length === 0)
        throw Error(`values() must be called with at least one value`);
      let t = e.map((e) => {
        let t = {},
          n = this.table[U.Symbol.Columns];
        for (let r of Object.keys(e)) {
          let i = e[r];
          t[r] = B(i, q) ? i : new Te(i, n[r]);
        }
        return t;
      });
      return new Ea(this.table, t, this.session, this.dialect, this.withList);
    }
    select(e) {
      let t = typeof e == `function` ? e(new wa()) : e;
      if (!B(t, q) && !at(this.table[ie], t._.selectedFields))
        throw Error(
          `Insert select error: selected fields are not the same or are in a different order compared to the table definition`,
        );
      return new Ea(
        this.table,
        t,
        this.session,
        this.dialect,
        this.withList,
        !0,
      );
    }
  },
  Ea = class extends sr {
    constructor(e, t, n, r, i, a) {
      (super(),
        (this.session = n),
        (this.dialect = r),
        (this.config = { table: e, values: t, withList: i, select: a }));
    }
    static [z] = `SQLiteInsert`;
    config;
    returning(e = this.config.table[Si.Symbol.Columns]) {
      return ((this.config.returning = it(e)), this);
    }
    onConflictDoNothing(e = {}) {
      if (
        (this.config.onConflict || (this.config.onConflict = []),
        e.target === void 0)
      )
        this.config.onConflict.push(J` on conflict do nothing`);
      else {
        let t = Array.isArray(e.target) ? J`${e.target}` : J`${[e.target]}`,
          n = e.where ? J` where ${e.where}` : J``;
        this.config.onConflict.push(J` on conflict ${t} do nothing${n}`);
      }
      return this;
    }
    onConflictDoUpdate(e) {
      if (e.where && (e.targetWhere || e.setWhere))
        throw Error(
          `You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.`,
        );
      this.config.onConflict || (this.config.onConflict = []);
      let t = e.where ? J` where ${e.where}` : void 0,
        n = e.targetWhere ? J` where ${e.targetWhere}` : void 0,
        r = e.setWhere ? J` where ${e.setWhere}` : void 0,
        i = Array.isArray(e.target) ? J`${e.target}` : J`${[e.target]}`,
        a = this.dialect.buildUpdateSet(
          this.config.table,
          ot(this.config.table, e.set),
        );
      return (
        this.config.onConflict.push(
          J` on conflict ${i}${n} do update set ${a}${t}${r}`,
        ),
        this
      );
    }
    getSQL() {
      return this.dialect.buildInsertQuery(this.config);
    }
    toSQL() {
      let { typings: e, ...t } = this.dialect.sqlToQuery(this.getSQL());
      return t;
    }
    _prepare(e = !0) {
      return this.session[e ? `prepareOneTimeQuery` : `prepareQuery`](
        this.dialect.sqlToQuery(this.getSQL()),
        this.config.returning,
        this.config.returning ? `all` : `run`,
        !0,
        void 0,
        { type: `insert`, tables: na(this.config.table) },
      );
    }
    prepare() {
      return this._prepare(!1);
    }
    run = (e) => this._prepare().run(e);
    all = (e) => this._prepare().all(e);
    get = (e) => this._prepare().get(e);
    values = (e) => this._prepare().values(e);
    async execute() {
      return this.config.returning ? this.all() : this.run();
    }
    $dynamic() {
      return this;
    }
  },
  eo = class {
    constructor(e, t, n, r) {
      ((this.table = e),
        (this.session = t),
        (this.dialect = n),
        (this.withList = r));
    }
    static [z] = `SQLiteUpdateBuilder`;
    set(e) {
      return new to(
        this.table,
        ot(this.table, e),
        this.session,
        this.dialect,
        this.withList,
      );
    }
  },
  to = class extends sr {
    constructor(e, t, n, r, i) {
      (super(),
        (this.session = n),
        (this.dialect = r),
        (this.config = { set: t, table: e, withList: i, joins: [] }));
    }
    static [z] = `SQLiteUpdate`;
    config;
    from(e) {
      return ((this.config.from = e), this);
    }
    createJoin(e) {
      return (t, n) => {
        let r = ct(t);
        if (
          typeof r == `string` &&
          this.config.joins.some((e) => e.alias === r)
        )
          throw Error(`Alias "${r}" is already used in this query`);
        if (typeof n == `function`) {
          let e = this.config.from
            ? B(t, Si)
              ? t[U.Symbol.Columns]
              : B(t, me)
                ? t._.selectedFields
                : B(t, da)
                  ? t[_e].selectedFields
                  : void 0
            : void 0;
          n = n(
            new Proxy(
              this.config.table[U.Symbol.Columns],
              new or({ sqlAliasedBehavior: `sql`, sqlBehavior: `sql` }),
            ),
            e &&
              new Proxy(
                e,
                new or({ sqlAliasedBehavior: `sql`, sqlBehavior: `sql` }),
              ),
          );
        }
        return (
          this.config.joins.push({ on: n, table: t, joinType: e, alias: r }),
          this
        );
      };
    }
    leftJoin = this.createJoin(`left`);
    rightJoin = this.createJoin(`right`);
    innerJoin = this.createJoin(`inner`);
    fullJoin = this.createJoin(`full`);
    where(e) {
      return ((this.config.where = e), this);
    }
    orderBy(...e) {
      if (typeof e[0] == `function`) {
        let t = e[0](
            new Proxy(
              this.config.table[U.Symbol.Columns],
              new or({ sqlAliasedBehavior: `alias`, sqlBehavior: `sql` }),
            ),
          ),
          n = Array.isArray(t) ? t : [t];
        this.config.orderBy = n;
      } else {
        let t = e;
        this.config.orderBy = t;
      }
      return this;
    }
    limit(e) {
      return ((this.config.limit = e), this);
    }
    returning(e = this.config.table[Si.Symbol.Columns]) {
      return ((this.config.returning = it(e)), this);
    }
    getSQL() {
      return this.dialect.buildUpdateQuery(this.config);
    }
    toSQL() {
      let { typings: e, ...t } = this.dialect.sqlToQuery(this.getSQL());
      return t;
    }
    _prepare(e = !0) {
      return this.session[e ? `prepareOneTimeQuery` : `prepareQuery`](
        this.dialect.sqlToQuery(this.getSQL()),
        this.config.returning,
        this.config.returning ? `all` : `run`,
        !0,
        void 0,
        { type: `insert`, tables: na(this.config.table) },
      );
    }
    prepare() {
      return this._prepare(!1);
    }
    run = (e) => this._prepare().run(e);
    all = (e) => this._prepare().all(e);
    get = (e) => this._prepare().get(e);
    values = (e) => this._prepare().values(e);
    async execute() {
      return this.config.returning ? this.all() : this.run();
    }
    $dynamic() {
      return this;
    }
  },
  no = class e extends q {
    constructor(t) {
      (super(e.buildEmbeddedCount(t.source, t.filters).queryChunks),
        (this.params = t),
        (this.session = t.session),
        (this.sql = e.buildCount(t.source, t.filters)));
    }
    sql;
    static [z] = `SQLiteCountBuilderAsync`;
    [Symbol.toStringTag] = `SQLiteCountBuilderAsync`;
    session;
    static buildEmbeddedCount(e, t) {
      return J`(select count(*) from ${e}${J.raw(` where `).if(t)}${t})`;
    }
    static buildCount(e, t) {
      return J`select count(*) from ${e}${J.raw(` where `).if(t)}${t}`;
    }
    then(e, t) {
      return Promise.resolve(this.session.count(this.sql)).then(e, t);
    }
    catch(e) {
      return this.then(void 0, e);
    }
    finally(e) {
      return this.then(
        (t) => (e?.(), t),
        (t) => {
          throw (e?.(), t);
        },
      );
    }
  },
  ro = class {
    constructor(e, t, n, r, i, a, o, s) {
      ((this.mode = e),
        (this.fullSchema = t),
        (this.schema = n),
        (this.tableNamesMap = r),
        (this.table = i),
        (this.tableConfig = a),
        (this.dialect = o),
        (this.session = s));
    }
    static [z] = `SQLiteAsyncRelationalQueryBuilder`;
    findMany(e) {
      return this.mode === `sync`
        ? new ao(
            this.fullSchema,
            this.schema,
            this.tableNamesMap,
            this.table,
            this.tableConfig,
            this.dialect,
            this.session,
            e || {},
            `many`,
          )
        : new io(
            this.fullSchema,
            this.schema,
            this.tableNamesMap,
            this.table,
            this.tableConfig,
            this.dialect,
            this.session,
            e || {},
            `many`,
          );
    }
    findFirst(e) {
      return this.mode === `sync`
        ? new ao(
            this.fullSchema,
            this.schema,
            this.tableNamesMap,
            this.table,
            this.tableConfig,
            this.dialect,
            this.session,
            e ? { ...e, limit: 1 } : { limit: 1 },
            `first`,
          )
        : new io(
            this.fullSchema,
            this.schema,
            this.tableNamesMap,
            this.table,
            this.tableConfig,
            this.dialect,
            this.session,
            e ? { ...e, limit: 1 } : { limit: 1 },
            `first`,
          );
    }
  },
  io = class extends sr {
    constructor(e, t, n, r, i, a, o, s, c) {
      (super(),
        (this.fullSchema = e),
        (this.schema = t),
        (this.tableNamesMap = n),
        (this.table = r),
        (this.tableConfig = i),
        (this.dialect = a),
        (this.session = o),
        (this.config = s),
        (this.mode = c));
    }
    static [z] = `SQLiteAsyncRelationalQuery`;
    mode;
    getSQL() {
      return this.dialect.buildRelationalQuery({
        fullSchema: this.fullSchema,
        schema: this.schema,
        tableNamesMap: this.tableNamesMap,
        table: this.table,
        tableConfig: this.tableConfig,
        queryConfig: this.config,
        tableAlias: this.tableConfig.tsName,
      }).sql;
    }
    _prepare(e = !1) {
      let { query: t, builtQuery: n } = this._toSQL();
      return this.session[e ? `prepareOneTimeQuery` : `prepareQuery`](
        n,
        void 0,
        this.mode === `first` ? `get` : `all`,
        !0,
        (e, n) => {
          let r = e.map((e) =>
            En(this.schema, this.tableConfig, e, t.selection, n),
          );
          return this.mode === `first` ? r[0] : r;
        },
      );
    }
    prepare() {
      return this._prepare(!1);
    }
    _toSQL() {
      let e = this.dialect.buildRelationalQuery({
        fullSchema: this.fullSchema,
        schema: this.schema,
        tableNamesMap: this.tableNamesMap,
        table: this.table,
        tableConfig: this.tableConfig,
        queryConfig: this.config,
        tableAlias: this.tableConfig.tsName,
      });
      return { query: e, builtQuery: this.dialect.sqlToQuery(e.sql) };
    }
    toSQL() {
      return this._toSQL().builtQuery;
    }
    executeRaw() {
      return this.mode === `first`
        ? this._prepare(!1).get()
        : this._prepare(!1).all();
    }
    async execute() {
      return this.executeRaw();
    }
  },
  ao = class extends io {
    static [z] = `SQLiteSyncRelationalQuery`;
    sync() {
      return this.executeRaw();
    }
  },
  oo = class extends sr {
    constructor(e, t, n, r, i) {
      (super(),
        (this.execute = e),
        (this.getSQL = t),
        (this.dialect = r),
        (this.mapBatchResult = i),
        (this.config = { action: n }));
    }
    static [z] = `SQLiteRaw`;
    config;
    getQuery() {
      return {
        ...this.dialect.sqlToQuery(this.getSQL()),
        method: this.config.action,
      };
    }
    mapResult(e, t) {
      return t ? this.mapBatchResult(e) : e;
    }
    _prepare() {
      return this;
    }
    isResponseInArrayMode() {
      return !1;
    }
  },
  so = class {
    constructor(e, t, n, r) {
      ((this.resultKind = e),
        (this.dialect = t),
        (this.session = n),
        (this._ = r
          ? {
              schema: r.schema,
              fullSchema: r.fullSchema,
              tableNamesMap: r.tableNamesMap,
            }
          : { schema: void 0, fullSchema: {}, tableNamesMap: {} }),
        (this.query = {}));
      let i = this.query;
      if (this._.schema)
        for (let [a, o] of Object.entries(this._.schema))
          i[a] = new ro(
            e,
            r.fullSchema,
            this._.schema,
            this._.tableNamesMap,
            r.fullSchema[a],
            o,
            t,
            n,
          );
      this.$cache = { invalidate: async (e) => {} };
    }
    static [z] = `BaseSQLiteDatabase`;
    query;
    $with = (e, t) => {
      let n = this;
      return {
        as: (r) => (
          typeof r == `function` && (r = r(new wa(n.dialect))),
          new Proxy(
            new he(
              r.getSQL(),
              t ??
                (`getSelectedFields` in r ? (r.getSelectedFields() ?? {}) : {}),
              e,
              !0,
            ),
            new or({
              alias: e,
              sqlAliasedBehavior: `alias`,
              sqlBehavior: `error`,
            }),
          )
        ),
      };
    };
    $count(e, t) {
      return new no({ source: e, filters: t, session: this.session });
    }
    with(...e) {
      let t = this;
      return {
        select: function (n) {
          return new ha({
            fields: n ?? void 0,
            session: t.session,
            dialect: t.dialect,
            withList: e,
          });
        },
        selectDistinct: function (n) {
          return new ha({
            fields: n ?? void 0,
            session: t.session,
            dialect: t.dialect,
            withList: e,
            distinct: !0,
          });
        },
        update: function (n) {
          return new eo(n, t.session, t.dialect, e);
        },
        insert: function (n) {
          return new Ta(n, t.session, t.dialect, e);
        },
        delete: function (n) {
          return new ra(n, t.session, t.dialect, e);
        },
      };
    }
    select(e) {
      return new ha({
        fields: e ?? void 0,
        session: this.session,
        dialect: this.dialect,
      });
    }
    selectDistinct(e) {
      return new ha({
        fields: e ?? void 0,
        session: this.session,
        dialect: this.dialect,
        distinct: !0,
      });
    }
    update(e) {
      return new eo(e, this.session, this.dialect);
    }
    $cache;
    insert(e) {
      return new Ta(e, this.session, this.dialect);
    }
    delete(e) {
      return new ra(e, this.session, this.dialect);
    }
    run(e) {
      let t = typeof e == `string` ? J.raw(e) : e.getSQL();
      return this.resultKind === `async`
        ? new oo(
            async () => this.session.run(t),
            () => t,
            `run`,
            this.dialect,
            this.session.extractRawRunValueFromBatchResult.bind(this.session),
          )
        : this.session.run(t);
    }
    all(e) {
      let t = typeof e == `string` ? J.raw(e) : e.getSQL();
      return this.resultKind === `async`
        ? new oo(
            async () => this.session.all(t),
            () => t,
            `all`,
            this.dialect,
            this.session.extractRawAllValueFromBatchResult.bind(this.session),
          )
        : this.session.all(t);
    }
    get(e) {
      let t = typeof e == `string` ? J.raw(e) : e.getSQL();
      return this.resultKind === `async`
        ? new oo(
            async () => this.session.get(t),
            () => t,
            `get`,
            this.dialect,
            this.session.extractRawGetValueFromBatchResult.bind(this.session),
          )
        : this.session.get(t);
    }
    values(e) {
      let t = typeof e == `string` ? J.raw(e) : e.getSQL();
      return this.resultKind === `async`
        ? new oo(
            async () => this.session.values(t),
            () => t,
            `values`,
            this.dialect,
            this.session.extractRawValuesValueFromBatchResult.bind(
              this.session,
            ),
          )
        : this.session.values(t);
    }
    transaction(e, t) {
      return this.session.transaction(e, t);
    }
  },
  co = class {
    static [z] = `Cache`;
  },
  lo = class extends co {
    strategy() {
      return `all`;
    }
    static [z] = `NoopCache`;
    async get(e) {}
    async put(e, t, n, r) {}
    async onMutate(e) {}
  };
async function uo(e, t) {
  let n = `${e}-${JSON.stringify(t)}`,
    r = new TextEncoder().encode(n),
    i = await crypto.subtle.digest(`SHA-256`, r);
  return [...new Uint8Array(i)]
    .map((e) => e.toString(16).padStart(2, `0`))
    .join(``);
}
var fo = class extends sr {
    constructor(e) {
      (super(), (this.resultCb = e));
    }
    static [z] = `ExecuteResultSync`;
    async execute() {
      return this.resultCb();
    }
    sync() {
      return this.resultCb();
    }
  },
  po = class {
    constructor(e, t, n, r, i, a) {
      ((this.mode = e),
        (this.executeMethod = t),
        (this.query = n),
        (this.cache = r),
        (this.queryMetadata = i),
        (this.cacheConfig = a),
        r &&
          r.strategy() === `all` &&
          a === void 0 &&
          (this.cacheConfig = { enable: !0, autoInvalidate: !0 }),
        this.cacheConfig?.enable || (this.cacheConfig = void 0));
    }
    static [z] = `PreparedQuery`;
    joinsNotNullableMap;
    async queryWithCache(e, t, n) {
      if (
        this.cache === void 0 ||
        B(this.cache, lo) ||
        this.queryMetadata === void 0 ||
        (this.cacheConfig && !this.cacheConfig.enable)
      )
        try {
          return await n();
        } catch (n) {
          throw new la(e, t, n);
        }
      if (
        (this.queryMetadata.type === `insert` ||
          this.queryMetadata.type === `update` ||
          this.queryMetadata.type === `delete`) &&
        this.queryMetadata.tables.length > 0
      )
        try {
          let [e] = await Promise.all([
            n(),
            this.cache.onMutate({ tables: this.queryMetadata.tables }),
          ]);
          return e;
        } catch (n) {
          throw new la(e, t, n);
        }
      if (!this.cacheConfig)
        try {
          return await n();
        } catch (n) {
          throw new la(e, t, n);
        }
      if (this.queryMetadata.type === `select`) {
        let r = await this.cache.get(
          this.cacheConfig.tag ?? (await uo(e, t)),
          this.queryMetadata.tables,
          this.cacheConfig.tag !== void 0,
          this.cacheConfig.autoInvalidate,
        );
        if (r === void 0) {
          let r;
          try {
            r = await n();
          } catch (n) {
            throw new la(e, t, n);
          }
          return (
            await this.cache.put(
              this.cacheConfig.tag ?? (await uo(e, t)),
              r,
              this.cacheConfig.autoInvalidate ? this.queryMetadata.tables : [],
              this.cacheConfig.tag !== void 0,
              this.cacheConfig.config,
            ),
            r
          );
        }
        return r;
      }
      try {
        return await n();
      } catch (n) {
        throw new la(e, t, n);
      }
    }
    getQuery() {
      return this.query;
    }
    mapRunResult(e, t) {
      return e;
    }
    mapAllResult(e, t) {
      throw Error(`Not implemented`);
    }
    mapGetResult(e, t) {
      throw Error(`Not implemented`);
    }
    execute(e) {
      return this.mode === `async`
        ? this[this.executeMethod](e)
        : new fo(() => this[this.executeMethod](e));
    }
    mapResult(e, t) {
      switch (this.executeMethod) {
        case `run`:
          return this.mapRunResult(e, t);
        case `all`:
          return this.mapAllResult(e, t);
        case `get`:
          return this.mapGetResult(e, t);
      }
    }
  },
  mo = class {
    constructor(e) {
      this.dialect = e;
    }
    static [z] = `SQLiteSession`;
    prepareOneTimeQuery(e, t, n, r, i, a, o) {
      return this.prepareQuery(e, t, n, r, i, a, o);
    }
    run(e) {
      let t = this.dialect.sqlToQuery(e);
      try {
        return this.prepareOneTimeQuery(t, void 0, `run`, !1).run();
      } catch (e) {
        throw new ca({
          cause: e,
          message: `Failed to run the query '${t.sql}'`,
        });
      }
    }
    extractRawRunValueFromBatchResult(e) {
      return e;
    }
    all(e) {
      return this.prepareOneTimeQuery(
        this.dialect.sqlToQuery(e),
        void 0,
        `run`,
        !1,
      ).all();
    }
    extractRawAllValueFromBatchResult(e) {
      throw Error(`Not implemented`);
    }
    get(e) {
      return this.prepareOneTimeQuery(
        this.dialect.sqlToQuery(e),
        void 0,
        `run`,
        !1,
      ).get();
    }
    extractRawGetValueFromBatchResult(e) {
      throw Error(`Not implemented`);
    }
    values(e) {
      return this.prepareOneTimeQuery(
        this.dialect.sqlToQuery(e),
        void 0,
        `run`,
        !1,
      ).values();
    }
    async count(e) {
      return (await this.values(e))[0][0];
    }
    extractRawValuesValueFromBatchResult(e) {
      throw Error(`Not implemented`);
    }
  },
  ho = class extends so {
    constructor(e, t, n, r, i = 0) {
      (super(e, t, n, r), (this.schema = r), (this.nestedIndex = i));
    }
    static [z] = `SQLiteTransaction`;
    rollback() {
      throw new ua();
    }
  },
  go = class extends mo {
    constructor(e, t, n, r = {}) {
      (super(t),
        (this.client = e),
        (this.schema = n),
        (this.logger = r.logger ?? new ne()),
        (this.cache = r.cache ?? new lo()));
    }
    static [z] = `BetterSQLiteSession`;
    logger;
    cache;
    prepareQuery(e, t, n, r, i, a, o) {
      return new vo(
        this.client.prepare(e.sql),
        e,
        this.logger,
        this.cache,
        a,
        o,
        t,
        n,
        r,
        i,
      );
    }
    transaction(e, t = {}) {
      let n = new _o(`sync`, this.dialect, this, this.schema);
      return this.client.transaction(e)[t.behavior ?? `deferred`](n);
    }
  },
  _o = class e extends ho {
    static [z] = `BetterSQLiteTransaction`;
    transaction(t) {
      let n = `sp${this.nestedIndex}`,
        r = new e(
          `sync`,
          this.dialect,
          this.session,
          this.schema,
          this.nestedIndex + 1,
        );
      this.session.run(J.raw(`savepoint ${n}`));
      try {
        let e = t(r);
        return (this.session.run(J.raw(`release savepoint ${n}`)), e);
      } catch (e) {
        throw (this.session.run(J.raw(`rollback to savepoint ${n}`)), e);
      }
    }
  },
  vo = class extends po {
    constructor(e, t, n, r, i, a, o, s, c, l) {
      (super(`sync`, s, t, r, i, a),
        (this.stmt = e),
        (this.logger = n),
        (this.fields = o),
        (this._isResponseInArrayMode = c),
        (this.customResultMapper = l));
    }
    static [z] = `BetterSQLitePreparedQuery`;
    run(e) {
      let t = et(this.query.params, e ?? {});
      return (this.logger.logQuery(this.query.sql, t), this.stmt.run(...t));
    }
    all(e) {
      let {
        fields: t,
        joinsNotNullableMap: n,
        query: r,
        logger: i,
        stmt: a,
        customResultMapper: o,
      } = this;
      if (!t && !o) {
        let t = et(r.params, e ?? {});
        return (i.logQuery(r.sql, t), a.all(...t));
      }
      let s = this.values(e);
      return o ? o(s) : s.map((e) => rt(t, e, n));
    }
    get(e) {
      let t = et(this.query.params, e ?? {});
      this.logger.logQuery(this.query.sql, t);
      let {
        fields: n,
        stmt: r,
        joinsNotNullableMap: i,
        customResultMapper: a,
      } = this;
      if (!n && !a) return r.get(...t);
      let o = r.raw().get(...t);
      if (o) return a ? a([o]) : rt(n, o, i);
    }
    values(e) {
      let t = et(this.query.params, e ?? {});
      return (
        this.logger.logQuery(this.query.sql, t), this.stmt.raw().all(...t)
      );
    }
    isResponseInArrayMode() {
      return this._isResponseInArrayMode;
    }
  },
  yo = class extends so {
    static [z] = `BetterSQLite3Database`;
  };
function bo(e, t = {}) {
  let n = new pa({ casing: t.casing }),
    r,
    i;
  if (
    (t.logger === !0 ? (r = new te()) : t.logger !== !1 && (r = t.logger),
    t.schema)
  ) {
    let e = xn(t.schema, Tn);
    i = {
      fullSchema: t.schema,
      schema: e.tables,
      tableNamesMap: e.tableNamesMap,
    };
  }
  let a = new yo(`sync`, n, new go(e, n, i, { logger: r }), i);
  return ((a.$client = e), a);
}
function xo(...e) {
  if (e[0] === void 0 || typeof e[0] == `string`)
    return bo(e[0] === void 0 ? new A.default() : new A.default(e[0]), e[1]);
  if (ut(e[0])) {
    let { connection: t, client: n, ...r } = e[0];
    if (n) return bo(n, r);
    if (typeof t == `object`) {
      let { source: e, ...n } = t;
      return bo(new A.default(e, n), r);
    }
    return bo(new A.default(t), r);
  }
  return bo(e[0], e[1]);
}
{
  let e = (xo ||= {});
  e.mock = function (e) {
    return bo({}, e);
  };
}
function So(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function Co(e, t = `|`) {
  return e.map((e) => xs(e)).join(t);
}
function wo(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
var To = class {
  constructor(e) {
    ((this._getter = e), (this._value = void 0));
  }
  get value() {
    let e = this._getter;
    return (
      e !== void 0 && ((this._value = e()), (this._getter = void 0)),
      this._value
    );
  }
};
function Eo(e) {
  return new To(e);
}
function es(e) {
  return e == null;
}
function ts(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function ns(e, t) {
  let n = e / t,
    r = Math.round(n),
    i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < i ? 0 : n - r;
}
function rs(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function is(e) {
  let t = Object.getOwnPropertyDescriptor(e, `shape`);
  return t?.get ? t.get.raw : t?.value;
}
function as(e) {
  return is(e._zod.def) ?? e._zod.def.shape;
}
function os(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return (rs(this, t, e), e);
    },
    enumerable: !0,
    configurable: !0,
  });
}
function ss(e, t, n) {
  t in e ? rs(e, t, n) : (e[t] = n);
}
function cs(e, t, n, r) {
  let i = as(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable &&
      (n.get
        ? os(e, a, () => {
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
          })
        : ss(e, a, r ? r(n.value, a) : n.value));
  }
}
function ls(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? os(e, n, () => t[n]) : ss(e, n, r.value));
  }
}
function us(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function ds(e) {
  return JSON.stringify(e);
}
function fs(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var ps = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function ms(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var hs = Eo(() => {
  if (
    ul.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function gs(e) {
  if (ms(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    ms(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function _s(e) {
  return gs(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
var vs = new Set([`string`, `number`, `symbol`]);
function ys(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function bs(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function Y(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw Error('Cannot specify both `message` and `error` params');
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == `string` ? { ...t, error: () => t.error } : t
  );
}
function xs(e) {
  return typeof e == `bigint`
    ? e.toString() + `n`
    : typeof e == `string`
      ? `"${e}"`
      : `${e}`;
}
function Ss(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`,
  );
}
var Cs = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-0x80000000, 0x7fffffff],
    uint32: [0, 0xffffffff],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  ws = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)],
  };
function Ts(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`,
    );
  let i = {};
  return (cs(i, e, Es(e, t)), bs(e, us(n, { shape: i, checks: [] })));
}
function Es(e, t) {
  let n = as(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable)
      throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e);
  }
  return r;
}
function ec(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`,
    );
  let i = new Set(Es(e, t)),
    a = {};
  return (
    cs(
      a,
      e,
      Reflect.ownKeys(as(e)).filter((e) => !i.has(e)),
    ),
    bs(e, us(n, { shape: a, checks: [] }))
  );
}
function tc(e, t) {
  if (!gs(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = as(e);
    for (let e of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          'Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.',
        );
  }
  return bs(e, us(e._zod.def, { shape: nc(e, t) }));
}
function nc(e, t) {
  let n = {};
  return (cs(n, e, Reflect.ownKeys(as(e))), ls(n, t), n);
}
function rc(e, t) {
  if (!gs(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return bs(e, us(e._zod.def, { shape: nc(e, t) }));
}
function ic(e, t) {
  if (!t?._zod?.def)
    throw Error(
      'Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.',
    );
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`,
    );
  let n = {};
  return (
    cs(n, e, Reflect.ownKeys(as(e))),
    cs(n, t, Reflect.ownKeys(as(t))),
    bs(
      e,
      us(e._zod.def, {
        shape: n,
        get catchall() {
          return t._zod.def.catchall;
        },
        checks: t._zod.def.checks ?? [],
      }),
    )
  );
}
function ac(e, t, n, r = `partial`) {
  let i = t._zod.def.checks;
  if (i && i.length > 0)
    throw Error(
      `.${r}() cannot be used on object schemas containing refinements`,
    );
  let a = n ? new Set(Es(t, n)) : void 0,
    o = {};
  return (
    cs(
      o,
      t,
      Reflect.ownKeys(as(t)),
      e &&
        ((t, n) =>
          a && !a.has(n) ? t : new e({ type: `optional`, innerType: t })),
    ),
    bs(t, us(t._zod.def, { shape: o, checks: [] }))
  );
}
function oc(e, t, n) {
  let r = n ? new Set(Es(t, n)) : void 0,
    i = {};
  return (
    cs(i, t, Reflect.ownKeys(as(t)), (t, n) =>
      r && !r.has(n) ? t : new e({ type: `nonoptional`, innerType: t }),
    ),
    bs(t, us(t._zod.def, { shape: i }))
  );
}
function sc(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function cc(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function lc(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function uc(e) {
  return typeof e == `string` ? e : e?.message;
}
function dc(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n]);
  }
  return t;
}
function fc(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function pc(e, t, n) {
  var r;
  let i = e.inst?._zod?.traits;
  i?.has(`$ZodType`) &&
    (i.has(`$ZodCheck`)
      ? ((r = e).schema ?? (r.schema = e.inst))
      : (e.schema = e.inst));
  let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error,
    o = e.message
      ? e.message
      : (uc(e.inst?._zod.def?.error?.(e)) ??
        uc(a?.(e)) ??
        uc(t?.error?.(e)) ??
        uc(n.customError?.(e)) ??
        uc(n.localeError?.(e)) ??
        `Invalid input`),
    s = {};
  for (let t of Object.keys(e))
    t !== `inst` &&
      t !== `schema` &&
      t !== `continue` &&
      t !== `input` &&
      t !== `__proto__` &&
      (s[t] = e[t]);
  return (
    (s.path ??= []), (s.message = o), t?.reportInput && (s.input = e.input), s
  );
}
var mc = /[\uD800-\uDBFF]/;
function hc(e) {
  let t = e.length;
  if (!mc.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) == 55296 &&
      (e.charCodeAt(r + 1) & 64512) == 56320 &&
      (n--, r++);
  return n;
}
function gc(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function _c(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (
        t &&
        Object.getPrototypeOf(t) !== Object.prototype &&
        `constructor` in t &&
        t.constructor
      )
        return t.constructor.name;
    }
  }
  return t;
}
function vc(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
function yc(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get
      ? Object.defineProperty(e, n, { ...r, enumerable: !1 })
      : Cc(e, n, r.value);
  }
}
function bc(e, t, n, r = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: r,
      value: n,
    }),
    n
  );
}
function xc(e, t, n) {
  return bc(e, t, n, !1);
}
function Sc(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return bc(this, n, r(this));
      },
      set(e) {
        bc(this, n, e);
      },
    });
  }
  return t;
}
function Cc(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : bc(this, t, n.bind(this));
    },
    set(e) {
      bc(this, t, e);
    },
  });
}
function wc(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
var Tc,
  Ec = !1,
  el = {
    configurable: !0,
    get() {
      Ec = !0;
    },
  };
function X(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  t in r && Tc !== e._zod
    ? (Tc = void 0)
    : ((Tc = e._zod),
      Object.defineProperty(r, t, {
        configurable: !0,
        get() {
          Object.defineProperty(this, t, el);
          let e = Ec;
          Ec = !1;
          try {
            let r = n(this);
            return (
              Ec
                ? delete this[t]
                : Object.defineProperty(this, t, {
                    configurable: !0,
                    writable: !0,
                    value: r,
                  }),
              (Ec ||= e),
              r
            );
          } catch (n) {
            throw (delete this[t], (Ec ||= e), n);
          }
        },
        set(e) {
          Object.defineProperty(this, t, {
            configurable: !0,
            writable: !0,
            value: e,
          });
        },
      }));
}
function tl(e, t, n, r) {
  let i = wc(e, t);
  i &&
    Object.defineProperty(i, t, {
      configurable: !0,
      get() {
        let e = {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: void 0,
        };
        return (
          Object.defineProperty(this, t, e),
          (e.value = n(this)),
          Object.defineProperty(this, t, e),
          e.value
        );
      },
      set(e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: e,
        });
      },
    });
}
var nl = `~constantCatch`;
function rl(e) {
  let t = () => e;
  return ((t[nl] = !0), t);
}
var il,
  al = { value: void 0, enumerable: !1 },
  ol = `captureStackTrace` in Error ? Error : null;
function sl(e) {
  let t = ol;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == `number`) {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return ((ol = null), new e());
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function Z(e, t, n, r) {
  function i(e) {
    ((this.def = e), (this.constr = u), (this.traits = new Set()));
  }
  i.prototype = {};
  let a = n,
    o = a && new WeakSet();
  function s(n, r) {
    if (!n._zod) {
      al.value = new i(r);
      try {
        Object.defineProperty(n, '_zod', al);
      } finally {
        al.value = void 0;
      }
    } else if (n._zod.traits.has(e)) return;
    if ((n._zod.traits.add(e), t(n, r), o)) {
      let e = Object.getPrototypeOf(n),
        t = n._zod.constr.prototype,
        r = e;
      for (; r && r !== t;) r = Object.getPrototypeOf(r);
      let i = r ?? e;
      o.has(i) || (o.add(i), yc(i, a));
    }
    let s = u.prototype;
    for (let e in s)
      Object.prototype.hasOwnProperty.call(s, e) &&
        (e in n || (n[e] = s[e].bind(n)));
  }
  let c = r?.Parent ?? Object;
  class l extends c {}
  Object.defineProperty(l, 'name', { value: e });
  function u(e) {
    let t = r?.Parent ? sl(l) : this;
    s(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0;
    }
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return (i && i(t), t);
  }
  return (
    Object.defineProperty(u, 'init', { value: s }),
    Object.defineProperty(u, Symbol.hasInstance, {
      value: (t) =>
        r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(u, 'name', { value: e }),
    u
  );
}
var cl = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  ll = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  };
(il = globalThis).__zod_globalConfig ?? (il.__zod_globalConfig = {});
var ul = globalThis.__zod_globalConfig;
function dl(e) {
  return (e && Object.assign(ul, e), ul);
}
var fl = {
    get: function () {
      let e = this._zod;
      return ((e.message ??= JSON.stringify(e.def, wo, 2)), e.message);
    },
    set: function (e) {
      this._zod.message = e;
    },
    enumerable: !0,
    configurable: !0,
  },
  pl = { value: void 0, enumerable: !1 },
  ml = new WeakSet([Object.prototype, Error.prototype]),
  hl = Z(`$ZodError`, (e, t) => {
    ((e.name = `$ZodError`),
      (pl.value = t),
      Object.defineProperty(e, 'issues', pl),
      (pl.value = void 0),
      Object.defineProperty(e, 'message', fl));
    let n = Object.getPrototypeOf(e);
    ml.has(n) ||
      (ml.add(n),
      Object.defineProperty(n, 'toString', {
        configurable: !0,
        enumerable: !1,
        get() {
          let e = () => this.message;
          return (
            Object.defineProperty(this, 'toString', {
              value: e,
              configurable: !0,
              writable: !0,
            }),
            e
          );
        },
        set(e) {
          Object.defineProperty(this, 'toString', {
            value: e,
            configurable: !0,
            writable: !0,
          });
        },
      }));
  });
function gl(e, t, n) {
  return (
    Object.prototype.hasOwnProperty.call(e, t) ||
      (t === `__proto__`
        ? Object.defineProperty(e, t, {
            value: n(),
            writable: !0,
            enumerable: !0,
            configurable: !0,
          })
        : (e[t] = n())),
    e[t]
  );
}
function _l(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0 ? gl(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function vl(e, t = (e) => e.message) {
  let n = { _errors: [] },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length)
          a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
        else if (a.code === `invalid_key`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else if (a.code === `invalid_element`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else {
          let e = [...i, ...a.path];
          if (e.length === 0) n._errors.push(t(a));
          else {
            let r = n,
              i = 0;
            for (; i < e.length;) {
              let n = e[i],
                o = i === e.length - 1;
              if (n === `_errors`) {
                (o && r._errors.push(t(a)), i++);
                continue;
              }
              Object.prototype.hasOwnProperty.call(r, n) ||
                Object.defineProperty(r, n, {
                  value: { _errors: [] },
                  enumerable: !0,
                  writable: !0,
                  configurable: !0,
                });
              let s = r[n];
              (o && s._errors.push(t(a)), (r = s), i++);
            }
          }
        }
    };
  return (r(e), n);
}
function yl(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
var bl = (e) => {
    let t = (n, r, i, a) => {
      let o = i ? { ...i, async: !1 } : { async: !1 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if (s instanceof Promise) throw new cl();
      if (s.issues.length) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => pc(e, o, dl())));
        throw (ps(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  xl = (e) => {
    let t = async (n, r, i, a) => {
      let o = i ? { ...i, async: !0 } : { async: !0 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if ((s instanceof Promise && (s = await s), s.issues.length)) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => pc(e, o, dl())));
        throw (ps(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  Sl = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, i);
    if (a instanceof Promise) throw new cl();
    return a.issues.length
      ? Cl(e, a.issues, i)
      : { success: !0, data: a.value };
  };
function Cl(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return (
        r || ((r = new e(t.map((e) => pc(e, n, dl())))), (n = t = void 0)), r
      );
    },
    set error(e) {
      ((r = e), (n = t = void 0));
    },
  };
}
var wl = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length ? Cl(e, a.issues, i) : { success: !0, data: a.value }
    );
  },
  Tl = Symbol.for(`zod.compile.invalid`),
  El = Symbol.for(`zod.compile.fallback`),
  eu = (e, t, n) => {
    let r = e._zod.bag.validator;
    if (r !== void 0) {
      if (r(t) !== Tl) return !0;
      if (r.definite === !0 && n === void 0) return !1;
    }
    return tu(e, t, n);
  };
function tu(e, t, n) {
  let r = n
      ? { ...n, async: !1, abortEarly: !0 }
      : { async: !1, abortEarly: !0 },
    i = e._zod.bag.fallbackRun,
    a;
  if (
    (i
      ? ((r[El] = !0), (a = i({ value: t, issues: [] }, r)))
      : (a = e._zod.run({ value: t, issues: [] }, r)),
    a instanceof Promise)
  )
    throw new cl();
  return a.issues.length === 0;
}
var nu = async (e, t, n) => {
    let r = n
        ? { ...n, async: !0, abortEarly: !0 }
        : { async: !0, abortEarly: !0 },
      i = e._zod.run({ value: t, issues: [] }, r);
    return (i instanceof Promise && (i = await i), i.issues.length === 0);
  },
  ru = (e) => {
    let t = bl(e),
      n = (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return t(e, r, o, yl(n, a));
      };
    return n;
  },
  iu = (e) => {
    let t = bl(e),
      n = (e, r, i, a) => t(e, r, i, yl(n, a));
    return n;
  },
  au = (e) => {
    let t = xl(e),
      n = async (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return await t(e, r, o, yl(n, a));
      };
    return n;
  },
  ou = (e) => {
    let t = xl(e),
      n = async (e, r, i, a) => await t(e, r, i, yl(n, a));
    return n;
  },
  su = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return Sl(e)(t, n, i);
  },
  cu = (e) => (t, n, r) => Sl(e)(t, n, r),
  lu = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return wl(e)(t, n, i);
  },
  uu = (e) => async (t, n, r) => wl(e)(t, n, r),
  du = /^[cC][0-9a-z]{6,}$/,
  fu = /^[0-9a-z]+$/,
  pu = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  mu = /^[0-9a-vA-V]{20}$/,
  hu = /^[A-Za-z0-9]{27}$/,
  gu = /^[a-zA-Z0-9_-]{21}$/;
function _u(e) {
  return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var vu =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  yu =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  bu = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  xu =
    /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Su = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function Cu() {
  return new RegExp(Su, `u`);
}
var wu =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Tu =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Eu =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  ed =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  td =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  nd = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
  rd = /^https?$/,
  id = /^\+[1-9]\d{6,14}$/,
  ad = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,
  od = (function (e) {
    return RegExp(`^${e}$`);
  })(ad);
function sd(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : e.seconds
      ? `${t}:[0-5]\\d(?:\\.\\d+)?`
      : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function cd(e) {
  return RegExp(`^${sd(e)}$`);
}
function ld(e) {
  let t = [`Z`];
  e.offset && t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  let n = `${sd({ precision: e.precision, seconds: !0 })}(?:${t.join(`|`)})`,
    r = e.local ? `${n}|${sd({ precision: e.precision })}` : n;
  return RegExp(`^${ad}T(?:${r})$`);
}
var ud = /^[\s\S]{0,}$/,
  dd = /^-?\d+$/,
  fd = /^-?\d+(?:\.\d+)?$/,
  pd = /^[^A-Z]*$/,
  md = /^[^a-z]*$/,
  hd = Z(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  gd = (e) => {
    let t = e.value;
    return !es(t) && t.length !== void 0;
  },
  _d = { number: `number`, bigint: `bigint`, object: `date` },
  vd = Z(`$ZodCheckLessThan`, (e, t) => {
    hd.init(e, t);
    let n = _d[typeof t.value];
    e._zod.check = (r) => {
      (t.inclusive ? r.value <= t.value : r.value < t.value) ||
        r.issues.push({
          origin: _d[typeof r.value] ?? n,
          code: `too_big`,
          maximum: typeof t.value == `object` ? t.value.getTime() : t.value,
          input: r.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  yd = Z(`$ZodCheckGreaterThan`, (e, t) => {
    hd.init(e, t);
    let n = _d[typeof t.value];
    e._zod.check = (r) => {
      (t.inclusive ? r.value >= t.value : r.value > t.value) ||
        r.issues.push({
          origin: _d[typeof r.value] ?? n,
          code: `too_small`,
          minimum: typeof t.value == `object` ? t.value.getTime() : t.value,
          input: r.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  bd = Z(`$ZodCheckMultipleOf`, (e, t) => {
    (hd.init(e, t),
      (e._zod.check = (n) => {
        if (typeof n.value != typeof t.value)
          throw Error(`Cannot mix number and bigint in multiple_of check.`);
        (typeof n.value == `bigint`
          ? t.value !== BigInt(0) && n.value % t.value === BigInt(0)
          : ns(n.value, t.value) === 0) ||
          n.issues.push({
            origin: typeof n.value,
            code: `not_multiple_of`,
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  xd = Z(`$ZodCheckNumberFormat`, (e, t) => {
    (hd.init(e, t), (t.format = t.format || `float64`));
    let n = t.format?.includes(`int`),
      r = n ? `int` : `number`,
      [i, a] = Cs[t.format];
    e._zod.check = (o) => {
      let s = o.value;
      if (n) {
        if (!Number.isInteger(s)) {
          o.issues.push({
            expected: r,
            format: t.format,
            code: `invalid_type`,
            continue: !1,
            input: s,
            inst: e,
          });
          return;
        }
        if (!Number.isSafeInteger(s)) {
          s > 0
            ? o.issues.push({
                input: s,
                code: `too_big`,
                maximum: 2 ** 53 - 1,
                note: `Integers must be within the safe integer range.`,
                inst: e,
                origin: r,
                inclusive: !0,
                continue: !t.abort,
              })
            : o.issues.push({
                input: s,
                code: `too_small`,
                minimum: -(2 ** 53 - 1),
                note: `Integers must be within the safe integer range.`,
                inst: e,
                origin: r,
                inclusive: !0,
                continue: !t.abort,
              });
          return;
        }
      }
      (s < i &&
        o.issues.push({
          origin: `number`,
          input: s,
          code: `too_small`,
          minimum: i,
          inclusive: !0,
          inst: e,
          continue: !t.abort,
        }),
        s > a &&
          o.issues.push({
            origin: `number`,
            input: s,
            code: `too_big`,
            maximum: a,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }));
    };
  }),
  Sd = Z(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (hd.init(e, t),
      (n = e._zod.def).when ?? (n.when = gd),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if ((typeof r == `string` && i > t.maximum ? hc(r) : i) <= t.maximum)
          return;
        let a = gc(r);
        n.issues.push({
          origin: a,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Cd = Z(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (hd.init(e, t),
      (n = e._zod.def).when ?? (n.when = gd),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (
          (typeof r == `string` && i >= t.minimum && i < t.minimum * 2
            ? hc(r)
            : i) >= t.minimum
        )
          return;
        let a = gc(r);
        n.issues.push({
          origin: a,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  wd = Z(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    (hd.init(e, t),
      (n = e._zod.def).when ?? (n.when = gd),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length,
          a =
            typeof r == `string` && i >= t.length && i <= t.length * 2
              ? hc(r)
              : i;
        if (a === t.length) return;
        let o = gc(r),
          s = a > t.length;
        n.issues.push({
          origin: o,
          ...(s
            ? { code: `too_big`, maximum: t.length }
            : { code: `too_small`, minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Td = Z(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    (hd.init(e, t),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            ((t.pattern.lastIndex = 0),
              t.pattern.test(n.value) ||
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: t.format,
                  input: n.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((r = e._zod).check ?? (r.check = () => {})));
  }),
  Ed = Z(`$ZodCheckRegex`, (e, t) => {
    (Td.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          t.pattern.test(n.value) ||
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  ef = Z(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= pd), Td.init(e, t));
  }),
  tf = Z(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= md), Td.init(e, t));
  }),
  nf = Z(`$ZodCheckIncludes`, (e, t) => {
    hd.init(e, t);
    let n = ys(t.includes);
    ((t.pattern = new RegExp(
      typeof t.position == `number` ? `^.{${t.position},}${n}` : n,
    )),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  rf = Z(`$ZodCheckStartsWith`, (e, t) => {
    hd.init(e, t);
    let n = RegExp(`^${ys(t.prefix)}.*`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  af = Z(`$ZodCheckEndsWith`, (e, t) => {
    hd.init(e, t);
    let n = RegExp(`.*${ys(t.suffix)}$`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  of = Z(`$ZodCheckOverwrite`, (e, t) => {
    (hd.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  }),
  sf = class {
    constructor(e = [], t = {}) {
      ((this.content = []),
        (this.indent = 0),
        (this.args = e),
        (this.closed = t));
    }
    indented(e) {
      this.indent += 1;
      try {
        e(this);
      } finally {
        --this.indent;
      }
    }
    write(e) {
      if (typeof e == `function`) {
        (e(this, { execution: `sync` }), e(this, { execution: `async` }));
        return;
      }
      let t = e
          .split(`
`)
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.content ?? [``];
      return new e(
        ...Object.keys(this.closed),
        `return function (${this.args.join(`, `)}) {
${t.join(`
`)}
};`,
      )(...Object.values(this.closed));
    }
  },
  cf = { major: 4, minor: 6, patch: 7 },
  lf = Z(
    `$ZodType`,
    (e, t) => {
      var n;
      ((e ??= {}),
        (e._zod.def = t),
        (e._zod.bag = e._zod.bag || {}),
        (e._zod.version = cf));
      let r = e._zod.def.checks,
        i = e._zod.traits.has(`$ZodCheck`)
          ? [e, ...(r ?? [])]
          : r?.length
            ? [...r]
            : [];
      for (let t of i) for (let n of t._zod.onattach) n(e);
      if (i.length === 0)
        ((n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          }));
      else {
        let t = (t, n, r) => {
            if (t.memo) return t;
            let i = sc(t),
              a;
            for (let o of n) {
              if (o._zod.def.when) {
                if (cc(t) || !o._zod.def.when(t)) continue;
              } else if (i) continue;
              let n = t.issues.length,
                s = o._zod.check(t);
              if (s instanceof Promise && r?.async === !1) throw new cl();
              if (a || s instanceof Promise)
                a = (a ?? Promise.resolve()).then(async () => {
                  (await s,
                    t.issues.length !== n &&
                      (fc(t.issues, n, e), (i ||= sc(t, n))));
                });
              else {
                if (t.issues.length === n) continue;
                (fc(t.issues, n, e), (i ||= sc(t, n)));
              }
            }
            return a ? a.then(() => t) : t;
          },
          n = (n, r, a) => {
            if (sc(n)) return ((n.aborted = !0), n);
            let o = t(r, i, a);
            if (o instanceof Promise) {
              if (a.async === !1) throw new cl();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (r, a) => {
          if (a.skipChecks) return e._zod.parse(r, a);
          if (a.direction === `backward`) {
            let t = e._zod.parse(
              { value: r.value, issues: [] },
              { ...a, skipChecks: !0 },
            );
            return t instanceof Promise
              ? t.then((e) => n(e, r, a))
              : n(t, r, a);
          }
          let o = e._zod.parse(r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new cl();
            return o.then((e) => t(e, i, a));
          }
          return t(o, i, a);
        };
      }
    },
    {
      get '~standard'() {
        return xc(this, `~standard`, ff(this));
      },
      set '~standard'(e) {
        bc(this, `~standard`, e);
      },
    },
  ),
  uf = (e, t) =>
    e.issues.length
      ? { issues: e.issues.map((e) => pc(e, t, dl())) }
      : { value: e.value };
async function df(e, t) {
  let n = { async: !0 };
  return uf(await e._zod.run({ value: t, issues: [] }, n), n);
}
function ff(e) {
  return {
    validate: (t) => {
      let n = { async: !1 };
      try {
        let r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise)) return uf(r, n);
      } catch {}
      return df(e, t);
    },
    vendor: `zod`,
    version: 1,
  };
}
var pf = Z(`$ZodString`, (e, t) => {
    (lf.init(e, t),
      (e._zod.pattern = t.pattern ?? ud),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  mf = Z(`$ZodStringFormat`, (e, t) => {
    (Td.init(e, t), pf.init(e, t));
  }),
  hf = Z(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= yu), mf.init(e, t));
  }),
  gf = Z(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= bu(e);
    } else t.pattern ??= bu();
    mf.init(e, t);
  }),
  _f = Z(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= xu), mf.init(e, t));
  });
function vf(e) {
  try {
    return typeof URL < `u` && typeof URL.canParse == `function`
      ? URL.canParse(e)
      : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function yf(e, t) {
  return !(`normalize` in t) && !(`hostname` in t) && !(`protocol` in t)
    ? vf(e) || 2
    : bf(e, t);
}
function bf(e, t) {
  if (
    !t.normalize &&
    t.protocol?.source === rd.source &&
    !/^https?:\/\//i.test(e)
  )
    return 1;
  try {
    if (typeof URL < `u`) {
      let t = URL;
      if (typeof t.parse == `function`) return t.parse(e) ?? 2;
    }
    return new URL(e);
  } catch {
    return 2;
  }
}
var xf = /[\t\n\r]/g;
function Sf(e) {
  return e.replace(xf, ``);
}
function Cf(e, t) {
  return ((t.lastIndex = 0), t.test(e.hostname));
}
function wf(e, t) {
  return (
    (t.lastIndex = 0),
    t.test(e.protocol.endsWith(`:`) ? e.protocol.slice(0, -1) : e.protocol)
  );
}
var Tf = Z(`$ZodURL`, (e, t) => {
    (mf.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim(),
            i = yf(r, t);
          if (i === 1) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid URL format`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === 2) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === !0) {
            n.value = Sf(r);
            return;
          }
          (t.hostname &&
            !Cf(i, t.hostname) &&
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid hostname`,
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort,
            }),
            t.protocol &&
              !wf(i, t.protocol) &&
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid protocol`,
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              }),
            (n.value = t.normalize ? i.href : Sf(r)));
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Ef = Z(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= Cu()), mf.init(e, t));
  }),
  ep = Z(`$ZodNanoID`, (e, t) => {
    if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
      throw Error(`Invalid nanoid length: ${t.length}`);
    ((t.pattern ??= t.length === void 0 ? gu : _u(t.length)), mf.init(e, t));
  }),
  tp = Z(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= du), mf.init(e, t));
  }),
  np = Z(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= fu), mf.init(e, t));
  }),
  rp = Z(`$ZodULID`, (e, t) => {
    ((t.pattern ??= pu), mf.init(e, t));
  }),
  ip = Z(`$ZodXID`, (e, t) => {
    ((t.pattern ??= mu), mf.init(e, t));
  }),
  ap = Z(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= hu), mf.init(e, t));
  }),
  op = Z(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= ld(t)), mf.init(e, t));
  }),
  sp = Z(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= od), mf.init(e, t));
  }),
  cp = Z(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= cd(t)), mf.init(e, t));
  }),
  lp = Z(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= vu), mf.init(e, t));
  }),
  up = Z(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= wu), mf.init(e, t));
  }),
  dp = /^[0-9a-fA-F:.]+$/;
function fp(e) {
  return dp.test(e) ? vf(`http://[${e}]`) : !1;
}
var pp = Z(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Tu),
      mf.init(e, t),
      (e._zod.check = (n) => {
        fp(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  mp = Z(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= Eu), mf.init(e, t));
  });
function hp(e) {
  let t = e.split(`/`);
  if (t.length !== 2) return !1;
  let [n, r] = t;
  if (!r) return !1;
  let i = Number(r);
  return `${i}` !== r || i < 0 || i > 128 ? !1 : fp(n);
}
var gp = Z(`$ZodCIDRv6`, (e, t) => {
  ((t.pattern ??= ed),
    mf.init(e, t),
    (e._zod.check = (n) => {
      hp(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `cidrv6`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function _p(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var vp = /^[0-9a-zA-Z+/]*={0,2}$/,
  yp = Z(`$ZodBase64`, (e, t) => {
    ((t.pattern ??= vp),
      mf.init(e, t),
      (e._zod.check = (n) => {
        _p(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  bp = /^[A-Za-z0-9_-]*$/;
function xp(e) {
  if (!bp.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return _p(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
var Sp = Z(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= bp),
      mf.init(e, t),
      (e._zod.check = (n) => {
        xp(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Cp = Z(`$ZodE164`, (e, t) => {
    ((t.pattern ??= id), mf.init(e, t));
  });
function wp(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var Tp = Z(`$ZodJWT`, (e, t) => {
    (mf.init(e, t),
      (e._zod.check = (n) => {
        wp(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Ep = Z(`$ZodNumber`, (e, t) => {
    (lf.init(e, t),
      (e._zod.pattern = fd),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch {}
        let i = n.value;
        if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i))
          return n;
        let a =
          typeof i == `number`
            ? Number.isNaN(i)
              ? `NaN`
              : Number.isFinite(i)
                ? void 0
                : String(i)
            : void 0;
        return (
          n.issues.push({
            expected: `number`,
            code: `invalid_type`,
            input: i,
            inst: e,
            ...(a ? { received: a } : {}),
          }),
          n
        );
      }));
  }),
  em = Z(`$ZodNumberFormat`, (e, t) => {
    (xd.init(e, t), Ep.init(e, t));
  }),
  tm = Z(`$ZodUnknown`, (e, t) => {
    (lf.init(e, t), (e._zod.parse = (e) => e));
  }),
  nm = Z(`$ZodNever`, (e, t) => {
    (lf.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  });
function rm(e, t) {
  let n = dc(e._zod.def.checks);
  if (!n.length) return;
  let r = Math.min(...n.map((e) => e[0])),
    i = e._zod.parse;
  e._zod.parse = (n, a) => {
    let o = t(n.value);
    if (o > r && !a?.skipChecks && a?.direction !== `backward`) {
      for (let [t, r] of dc(e._zod.def.checks))
        if (o > t && r._zod.def.when(n)) {
          let t = n.issues.length;
          return (
            r._zod.check(n), (n.issues[t].continue = !1), fc(n.issues, t, e), n
          );
        }
    }
    return i(n, a);
  };
}
var im = (e) => (Array.isArray(e) ? e.length : -1);
function am(e, t, n) {
  (e.issues.length && t.issues.push(...lc(n, e.issues)),
    (t.value[n] = e.value));
}
var om = Z(`$ZodArray`, (e, t) => {
  lf.init(e, t);
  let n = ul.memoizer;
  (n?.attach(e),
    (e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a))
        return (
          r.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: a,
            inst: e,
          }),
          r
        );
      r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
      let o = [],
        s = i?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          c = t.element._zod.run({ value: n, issues: [] }, i);
        if (c instanceof Promise) o.push(c.then((t) => am(t, r, e)));
        else if ((am(c, r, e), s && c.issues.length !== 0 && sc(c))) break;
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    }),
    rm(e, im));
});
function sm(e, t, n, r, i, a) {
  let o = n in r,
    s = a === `optional`;
  if (o || !s || i !== `optional`) {
    if (e.issues.length) {
      if (i !== void 0 && s && !o) return;
      t.issues.push(...lc(n, e.issues));
    }
    !o && i === void 0
      ? e.issues.length ||
        t.issues.push({
          code: `invalid_type`,
          expected: `nonoptional`,
          input: void 0,
          path: [n],
        })
      : e.value === void 0
        ? (o || (i === `defaulted` && !s)) && (t.value[n] = void 0)
        : (t.value[n] = e.value);
  }
}
var cm = [];
function lm(e) {
  let t = Object.keys(e.shape),
    n = Object.getOwnPropertySymbols(e.shape),
    r = n.length ? n : cm,
    i = r.length ? [...t, ...r] : t;
  for (let t of i)
    if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))
      throw Error(
        `Invalid element at key "${String(t)}": expected a Zod schema`,
      );
  let a = Ss(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: r,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(a),
  };
}
function um(e, t, n, r, i, a, o) {
  let s = [],
    c = i.keySet,
    l = i.catchall._zod,
    u = l.def.type,
    d = l.optin,
    f = l.optout,
    p = 0;
  for (let i in t) {
    if (o && n.issues.length !== p) {
      if (sc(n, p)) break;
      p = n.issues.length;
    }
    if (c.has(i)) continue;
    if (i === `__proto__`) {
      u === `never` && s.push(i);
      continue;
    }
    if (u === `never`) {
      s.push(i);
      continue;
    }
    let a = l.run({ value: t[i], issues: [] }, r);
    a instanceof Promise
      ? e.push(a.then((e) => sm(e, n, i, t, d, f)))
      : sm(a, n, i, t, d, f);
  }
  return (
    s.length &&
      n.issues.push({
        code: `unrecognized_keys`,
        keys: s,
        input: t,
        inst: a,
        continue: !0,
      }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var dm = Z(`$ZodObject`, (e, t) => {
    lf.init(e, t);
    let n = Object.getOwnPropertyDescriptor(t, `shape`),
      r = n?.get ? n.get.raw : (t.shape ?? {});
    if (r) {
      let e = () => {
        let n = { ...r };
        return (
          Object.defineProperty(t, 'shape', { value: n }), (e.raw = n), n
        );
      };
      ((e.raw = r), Object.defineProperty(t, 'shape', { get: e }));
    }
    let i = Eo(() => lm(t));
    X(e, `propValues`, (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          Object.prototype.hasOwnProperty.call(n, e) || rs(n, e, new Set());
          for (let t of r.values) n[e].add(t);
          r.optin !== void 0 && n[e].add(void 0);
        }
      }
      return n;
    });
    let a = ms,
      o = t.catchall,
      s,
      c = ul.memoizer;
    (c?.attach(e),
      (e._zod.parse = (t, n) => {
        s ??= i.value;
        let r = t.value;
        if (!a(r))
          return (
            t.issues.push({
              expected: `object`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
            t
          );
        t.value = c ? c.alloc(e, t, {}, n) : {};
        let l = [],
          u = s.shape,
          d = n?.abortEarly,
          f = t.issues.length;
        for (let e of s.allKeys) {
          if (d && t.issues.length !== f) {
            if (sc(t, f)) break;
            f = t.issues.length;
          }
          if (e === `__proto__`) continue;
          let i = u[e],
            a = i._zod.optin,
            o = i._zod.optout,
            s = i._zod.run({ value: r[e], issues: [] }, n);
          s instanceof Promise
            ? l.push(s.then((n) => sm(n, t, e, r, a, o)))
            : sm(s, t, e, r, a, o);
        }
        return o
          ? um(l, r, t, n, i.value, e, d === !0)
          : l.length
            ? Promise.all(l).then(() => t)
            : t;
      }));
  }),
  fm = Z(`$ZodObjectJIT`, (e, t) => {
    dm.init(e, t);
    let n = e._zod.parse,
      r = Eo(() => lm(t)),
      i = ul.memoizer,
      a = (t) => {
        let n = r.value,
          a = n.symbolKeys,
          o = new sf([`payload`, `ctx`], {
            shape: t,
            inst: e,
            memo: i,
            syms: a,
          }),
          s = (e) =>
            `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
          c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        o.write(`const input = payload.value;`);
        let l = Object.create(null),
          u = 0;
        for (let e of n.allKeys) l[e] = `key_${u++}`;
        o.write(
          i
            ? `const newResult = memo.alloc(inst, payload, {}, ctx);`
            : `const newResult = {};`,
        );
        for (let e of n.allKeys) {
          if (e === `__proto__`) continue;
          let n = l[e],
            r = typeof e == `symbol` ? `syms[${a.indexOf(e)}]` : ds(e),
            i = `${r} in input`,
            u = t[e],
            d = u?._zod?.optin,
            f = d !== void 0,
            p = u?._zod?.optout === `optional`;
          if ((o.write(`const ${n} = ${s(r)};`), f && p)) {
            let e =
              d === `optional`
                ? `${n}_present`
                : `${n}.value !== undefined || ${n}_present`;
            o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
          } else
            f
              ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `),
                d === `defaulted`
                  ? o.write(`newResult[${r}] = ${n}.value;`)
                  : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `))
              : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
        }
        return (
          o.write(`payload.value = newResult;`),
          o.write(`return payload;`),
          o.compile()
        );
      },
      o,
      s = ms,
      c = !ul.jitless,
      l = c && hs.value,
      u = t.catchall,
      d;
    e._zod.parse = (i, f) => {
      d ??= r.value;
      let p = i.value;
      return s(p)
        ? c && l && f?.async === !1 && f.jitless !== !0
          ? ((o ||= a(t.shape)),
            (i = o(i, f)),
            u ? um([], p, i, f, d, e, f?.abortEarly === !0) : i)
          : n(i, f)
        : (i.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e,
          }),
          i);
    };
  });
function pm(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !sc(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => pc(e, r, dl()))),
      }),
      t);
}
var mm = Z(`$ZodUnion`, (e, t) => {
    (lf.init(e, t),
      X(e, `optin`, (e) =>
        e.def.options.some((e) => e._zod.optin === `defaulted`)
          ? `defaulted`
          : e.def.options.some((e) => e._zod.optin !== void 0)
            ? `optional`
            : void 0,
      ),
      X(e, `optout`, (e) =>
        e.def.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0,
      ),
      X(e, `values`, (e) => {
        if (e.def.options.every((e) => e._zod.values))
          return new Set(
            e.def.options.flatMap((e) => Array.from(e._zod.values)),
          );
      }),
      X(e, `pattern`, (e) => {
        if (e.def.options.every((e) => e._zod.pattern)) {
          let t = e.def.options.map((e) => e._zod.pattern);
          return RegExp(`^(${t.map((e) => ts(e.source)).join(`|`)})$`);
        }
      }));
    let n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run({ value: r.value, issues: [] }, i);
        if (t instanceof Promise) (o.push(t), (a = !0));
        else {
          if (t.issues.length === 0) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => pm(t, r, e, i)) : pm(o, r, e, i);
    };
  }),
  hm = Z(`$ZodIntersection`, (e, t) => {
    (lf.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => _m(e, t, n))
          : _m(e, i, a);
      }));
  });
function gm(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (gs(e) && gs(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(i, `__proto__`) && delete i.__proto__;
    for (let n of r) {
      if (n === `__proto__`) continue;
      let r = gm(e[n], t[n]);
      if (!r.valid)
        return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = gm(e[r], t[r]);
      if (!i.valid)
        return { valid: !1, mergeErrorPath: [r, ...i.mergeErrorPath] };
      n.push(i.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function _m(e, t, n) {
  let r = new Map(),
    i,
    a = new Map(),
    o = (e, t) => {
      let n;
      if (e.code === `unrecognized_keys` && !e.path?.length)
        ((i ??= e), (n = e.keys));
      else if (
        e.code === `invalid_key` &&
        e.origin === `record` &&
        e.path?.length === 1
      ) {
        let t = String(e.path[0]);
        (a.has(t) || a.set(t, e), (n = [t]));
      } else return !1;
      for (let e of n) (r.has(e) || r.set(e, {}), (r.get(e)[t] = !0));
      return !0;
    };
  for (let n of t.issues) o(n, `l`) || e.issues.push(n);
  for (let t of n.issues) o(t, `r`) || e.issues.push(t);
  let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (s.length) {
    let t = i ? s.filter((e) => i.keys.includes(e)) : [];
    t.length && e.issues.push({ ...i, keys: t });
    for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
  }
  let c = gm(t.value, n.value);
  if (!c.valid) {
    if (sc(e)) return e;
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`,
    );
  }
  return ((e.value = c.data), e);
}
var vm = Z(`$ZodRecord`, (e, t) => {
    lf.init(e, t);
    let n = ul.memoizer;
    (n?.attach(e),
      (e._zod.parse = (r, i) => {
        let a = r.value;
        if (!gs(a))
          return (
            r.issues.push({
              expected: `record`,
              code: `invalid_type`,
              input: a,
              inst: e,
            }),
            r
          );
        let o = [],
          s = t.keyType._zod.values;
        if (s && !t.partial) {
          r.value = n ? n.alloc(e, r, {}, i) : {};
          let c = new Set(),
            l;
          for (let n of s)
            if (
              typeof n == `string` ||
              typeof n == `number` ||
              typeof n == `symbol`
            ) {
              if (
                (c.add(typeof n == `number` ? n.toString() : n),
                n === `__proto__`)
              )
                continue;
              let s = t.keyType._zod.run({ value: n, issues: [] }, i);
              if (s instanceof Promise)
                throw Error(
                  `Async schemas not supported in object keys currently`,
                );
              if (s.issues.length) {
                r.issues.push({
                  code: `invalid_key`,
                  origin: `record`,
                  issues: s.issues.map((e) => pc(e, i, dl())),
                  input: n,
                  path: [n],
                  inst: e,
                });
                continue;
              }
              let l = s.value;
              if (l === `__proto__`) continue;
              let u = t.valueType._zod.run({ value: a[n], issues: [] }, i);
              u instanceof Promise
                ? o.push(
                    u.then((e) => {
                      (e.issues.length && r.issues.push(...lc(n, e.issues)),
                        (r.value[l] = e.value));
                    }),
                  )
                : (u.issues.length && r.issues.push(...lc(n, u.issues)),
                  (r.value[l] = u.value));
            }
          for (let e in a)
            if (!c.has(e)) {
              if (t.mode === `loose`) {
                if (e === `__proto__`) continue;
                r.value[e] = a[e];
              } else (l ??= []).push(e);
            }
          l &&
            l.length > 0 &&
            r.issues.push({
              code: `unrecognized_keys`,
              input: a,
              inst: e,
              keys: l,
              continue: !0,
            });
        } else {
          r.value = n ? n.alloc(e, r, {}, i) : {};
          let c;
          for (let n of Reflect.ownKeys(a)) {
            if (
              n === `__proto__` ||
              !Object.prototype.propertyIsEnumerable.call(a, n)
            )
              continue;
            let l = t.keyType._zod.run({ value: n, issues: [] }, i);
            if (l instanceof Promise)
              throw Error(
                `Async schemas not supported in object keys currently`,
              );
            if (typeof n == `string` && fd.test(n) && l.issues.length) {
              let e = t.keyType._zod.run({ value: Number(n), issues: [] }, i);
              if (e instanceof Promise)
                throw Error(
                  `Async schemas not supported in object keys currently`,
                );
              e.issues.length === 0 && (l = e);
            }
            if (l.issues.length) {
              t.mode === `loose`
                ? (r.value[n] = a[n])
                : s
                  ? (c ??= []).push(n)
                  : r.issues.push({
                      code: `invalid_key`,
                      origin: `record`,
                      issues: l.issues.map((e) => pc(e, i, dl())),
                      input: n,
                      path: [n],
                      inst: e,
                    });
              continue;
            }
            let u = l.value;
            if (u === `__proto__`) continue;
            let d = t.valueType._zod.run({ value: a[n], issues: [] }, i);
            d instanceof Promise
              ? o.push(
                  d.then((e) => {
                    (e.issues.length && r.issues.push(...lc(n, e.issues)),
                      (r.value[u] = e.value));
                  }),
                )
              : (d.issues.length && r.issues.push(...lc(n, d.issues)),
                (r.value[u] = d.value));
          }
          c &&
            c.length > 0 &&
            r.issues.push({
              code: `unrecognized_keys`,
              input: a,
              inst: e,
              keys: c,
              continue: !0,
            });
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      }));
  }),
  ym = Z(`$ZodEnum`, (e, t) => {
    lf.init(e, t);
    let n = So(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      X(e, `pattern`, (e) => {
        let t = So(e.def.entries).filter((e) => vs.has(typeof e));
        return RegExp(
          t.length
            ? `^(${t.map((e) => ys(e.toString())).join(`|`)})$`
            : `^[^\\s\\S]$`,
        );
      }),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      }));
  }),
  bm = Z(`$ZodTransform`, (e, t) => {
    (lf.init(e, t),
      (e._zod.optin = `optional`),
      ul.memoizer?.guard(e),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new ll(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), n),
          );
        if (i instanceof Promise) throw new cl();
        return ((n.value = i), n);
      }));
  });
function xm(e, t) {
  return ((e.value = t.issues.length ? void 0 : t.value), e);
}
var Sm = Z(`$ZodOptional`, (e, t) => {
    (lf.init(e, t),
      X(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      (e._zod.optout = `optional`),
      X(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      X(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${ts(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (e.value === void 0) {
          if (t.innerType._zod.optin !== `defaulted`) return e;
          let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
          return r instanceof Promise ? r.then((t) => xm(e, t)) : xm(e, r);
        }
        return t.innerType._zod.run(e, n);
      }));
  }),
  Cm = Z(`$ZodExactOptional`, (e, t) => {
    (Sm.init(e, t),
      X(e, `values`, (e) => e.def.innerType._zod.values),
      X(e, `pattern`, (e) => e.def.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
  }),
  wm = Z(`$ZodNullable`, (e, t) => {
    (lf.init(e, t),
      X(e, `optin`, (e) => e.def.innerType._zod.optin),
      X(e, `optout`, (e) => e.def.innerType._zod.optout),
      X(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${ts(t.source)}|null)$`) : void 0;
      }),
      X(e, `values`, (e) =>
        e.def.innerType._zod.values
          ? new Set([...e.def.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  Tm = Z(`$ZodDefault`, (e, t) => {
    (lf.init(e, t),
      (e._zod.optin = `defaulted`),
      X(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Em(e, t)) : Em(r, t);
      }));
  });
function Em(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var eh = Z(`$ZodPrefault`, (e, t) => {
    (lf.init(e, t),
      (e._zod.optin = `defaulted`),
      X(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  th = Z(`$ZodNonOptional`, (e, t) => {
    (lf.init(e, t),
      X(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => nh(t, e)) : nh(i, e);
      }));
  });
function nh(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t,
      }),
    e
  );
}
function rh(e, t, n, r) {
  return t.issues.length
    ? ((e.value = n.catchValue({
        ...t,
        value: e.value,
        error: { issues: t.issues.map((e) => pc(e, r, dl())) },
        input: e.value,
      })),
      e)
    : ((e.value = t.value), t.memo && (e.memo = !0), e);
}
var ih = Z(`$ZodCatch`, (e, t) => {
    (lf.init(e, t),
      X(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      X(e, `optout`, (e) => e.def.innerType._zod.optout),
      X(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
        return r instanceof Promise
          ? r.then((r) => rh(e, r, t, n))
          : rh(e, r, t, n);
      }));
  }),
  ah = Z(`$ZodPipe`, (e, t) => {
    (lf.init(e, t),
      X(e, `values`, (e) => e.def.in._zod.values),
      X(e, `optin`, (e) => e.def.in._zod.optin),
      X(e, `optout`, (e) => e.def.out._zod.optout),
      X(e, `propValues`, (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => oh(e, t.in, n))
            : oh(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => oh(e, t.out, n))
          : oh(r, t.out, n);
      }));
  });
function oh(e, t, n) {
  return e.issues.some((e) => e.code !== `unrecognized_keys`)
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues }, n);
}
var sh = Z(`$ZodReadonly`, (e, t) => {
  (lf.init(e, t),
    X(e, `propValues`, (e) => e.def.innerType._zod.propValues),
    X(e, `values`, (e) => e.def.innerType._zod.values),
    X(e, `optin`, (e) => e.def.innerType?._zod?.optin),
    X(e, `optout`, (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(ch) : ch(r);
    }));
});
function ch(e) {
  return (e.memo || (e.value = Object.freeze(e.value)), e);
}
var lh = Z(`$ZodCustom`, (e, t) => {
  (hd.init(e, t),
    lf.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => uh(t, n, r, e));
      uh(i, n, r, e);
    }));
});
function uh(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(vc(e)));
  }
}
var dh = class extends Error {
    constructor() {
      (super(`Cannot parse a reference cycle that closes through a transform`),
        (this.name = `ZodCyclicError`));
    }
  },
  fh = `~memo`,
  ph = [];
function mh(e) {
  return typeof e == `object` && !!e;
}
function hh(e) {
  return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }));
}
var gh = new WeakMap(),
  _h = 0,
  vh = 1,
  yh = 2;
function bh(e, t, n) {
  let r = gh.get(e);
  if (r !== void 0) return r ? yh : _h;
  if (t.has(e)) return yh;
  t.add(e);
  let i = _h,
    a = (e) => {
      if (i !== yh && e?._zod) {
        let r = bh(e, t, n);
        r > i && (i = r);
      }
    },
    o = (e, r) => {
      let i = _h;
      for (let a of Reflect.ownKeys(e)) {
        let o = Object.getOwnPropertyDescriptor(e, a);
        if (r && !o.enumerable) continue;
        let s = o.get ? vh : o.value?._zod ? bh(o.value, t, n) : _h;
        s > i && (i = s);
      }
      return i;
    },
    s = (e) => {
      e > i && (i = e);
    },
    c = e._zod.def;
  switch (c.type) {
    case `object`: {
      let e = is(c);
      (s(e ? o(e, !0) : vh), a(c.catchall));
      break;
    }
    case `array`:
      a(c.element);
      break;
    case `tuple`:
      for (let e of c.items) a(e);
      a(c.rest);
      break;
    case `record`:
    case `map`:
      (a(c.keyType), a(c.valueType));
      break;
    case `set`:
      a(c.valueType);
      break;
    case `union`:
      for (let e of c.options) a(e);
      break;
    case `intersection`:
      (a(c.left), a(c.right));
      break;
    case `optional`:
    case `nullable`:
    case `default`:
    case `prefault`:
    case `catch`:
    case `readonly`:
    case `nonoptional`:
    case `promise`:
    case `success`:
      a(c.innerType);
      break;
    case `pipe`:
      (a(c.in), a(c.out));
      break;
    case `function`:
      (a(c.input), a(c.output));
      break;
    case `lazy`: {
      let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      s(r ? bh(r, t, !1) : vh);
      break;
    }
    case `template_literal`:
    case `string`:
    case `number`:
    case `int`:
    case `boolean`:
    case `bigint`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `void`:
    case `never`:
    case `any`:
    case `unknown`:
    case `date`:
    case `nan`:
    case `enum`:
    case `literal`:
    case `file`:
    case `transform`:
    case `custom`:
      break;
    default:
      for (let e in c) {
        let t = Object.getOwnPropertyDescriptor(c, e);
        if (!t || t.get) continue;
        let n = t.value;
        if (n && typeof n == `object`) {
          if (n._zod) a(n);
          else if (Array.isArray(n)) for (let e of n) a(e);
        }
      }
  }
  return (t.delete(e), xh(e, i));
}
function xh(e, t) {
  return (t !== vh && gh.set(e, t === yh), t);
}
function Sh(e, t) {
  let n = e.buckets.get(t);
  return (n || ((n = new WeakMap()), e.buckets.set(t, n)), n);
}
var Ch,
  wh = [],
  Th = {
    alloc(e, t, n) {
      let r = Ch;
      if (!r) return n;
      Ch = void 0;
      let i = { value: n, issues: null };
      return (r.set(t.value, i), wh.push(i), n);
    },
    guard(e) {
      var t;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              if (n.direction !== `backward` && eg(n, e.value)) throw new dh();
              return t(e, n);
            };
          ((e._zod.parse = n), e._zod.run === t && (e._zod.run = n));
        }));
    },
    attach(e) {
      var t;
      let n,
        r = !1,
        i,
        a;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            o = (s, c) => {
              if (n === void 0) {
                let i = bh(e, new Set(), !1);
                if (i === _h)
                  return (
                    (e._zod.parse = t),
                    e._zod.run === o && (e._zod.run = t),
                    t(s, c)
                  );
                i === yh || r ? (n = !0) : (r = !0);
              }
              let l = s.value;
              if (!mh(l)) return t(s, c);
              let u = c[fh],
                d;
              (u ||
                ((u = { buckets: new WeakMap(), backEdges: void 0 }),
                (c[fh] = u)),
                i === c ? (d = a) : ((d = Sh(u, e)), (i = c), (a = d)));
              let f = d.get(l);
              if (f)
                return (
                  (s.value = f.value),
                  f.issues
                    ? f.issues.length && s.issues.push(...hh(f.issues))
                    : ((s.memo = !0),
                      u.backEdges ?? (u.backEdges = new WeakSet()),
                      u.backEdges.add(f.value)),
                  s
                );
              Ch = d;
              let p = wh.length,
                m = t(s, c);
              Ch = void 0;
              let h = wh.length > p ? wh.pop() : void 0;
              return m instanceof Promise
                ? m.then(
                    (e) => (
                      h && (h.issues = e.issues.length ? hh(e.issues) : ph),
                      e
                    ),
                  )
                : (h && (h.issues = m.issues.length ? hh(m.issues) : ph), m);
            };
          ((e._zod.parse = o), e._zod.run === t && (e._zod.run = o));
        }));
    },
  };
function Eh() {
  return Th;
}
function eg(e, t) {
  let n = e[fh]?.backEdges;
  return n !== void 0 && mh(t) && n.has(t);
}
var tg = () => {
  let e = {
    string: { unit: `characters`, verb: `to have` },
    file: { unit: `bytes`, verb: `to have` },
    array: { unit: `items`, verb: `to have` },
    set: { unit: `items`, verb: `to have` },
    map: { unit: `entries`, verb: `to have` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      currency_code: `currency code`,
      credit_card: `credit card number`,
      iban: `IBAN`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  function i(e, t) {
    return e === `number` && typeof t == `number` && !Number.isFinite(t)
      ? String(t)
      : (r[e] ?? e);
  }
  return (e) => {
    switch (e.code) {
      case `invalid_type`:
        return `Invalid input: expected ${i(e.expected)}, received ${i(_c(e.input), e.input)}`;
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${xs(e.values[0])}`
          : `Invalid option: expected one of ${Co(e.values, `|`)}`;
      case `too_big`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Too big: expected ${e.origin ?? `value`} to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Too big: expected ${e.origin ?? `value`} to be ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`
          : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Invalid string: must start with "${t.prefix}"`
          : t.format === `ends_with`
            ? `Invalid string: must end with "${t.suffix}"`
            : t.format === `includes`
              ? `Invalid string: must include "${t.includes}"`
              : t.format === `regex`
                ? `Invalid string: must match pattern ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${Co(e.keys, `, `)}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0
          ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(` | `)}`
          : e.inclusive === !1
            ? `Invalid input: more than one option matched`
            : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function ng() {
  return { localeError: tg() };
}
var rg,
  ig = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(e, ...t) {
      let n = t[0];
      return (
        this._map.set(e, n),
        n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e),
        this
      );
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = { ...this.get(t) };
        delete n.id;
        let r = { ...n, ...this._map.get(e) };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
(rg = globalThis).__zod_globalRegistry ?? (rg.__zod_globalRegistry = new ig());
var ag = globalThis.__zod_globalRegistry;
function og(e) {
  return ((e.checks &&= [...e.checks]), e);
}
function sg(e, t) {
  return new e(og({ type: `string`, ...Y(t) }));
}
function cg(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function lg(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function ug(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function dg(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...Y(t),
  });
}
function fg(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...Y(t),
  });
}
function pg(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...Y(t),
  });
}
function mg(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function hg(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function gg(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function _g(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function vg(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function yg(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function bg(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function xg(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function Sg(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function Cg(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function wg(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function Tg(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function Eg(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function e_(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function t_(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function n_(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...Y(t),
  });
}
function r_(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...Y(t),
  });
}
function i_(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...Y(t),
  });
}
function a_(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...Y(t),
  });
}
function o_(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...Y(t),
  });
}
function s_(e, t) {
  return new e(og({ type: `number`, checks: [], ...Y(t) }));
}
function c_(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `safeint`,
    ...Y(t),
  });
}
function l_(e) {
  return new e({ type: `unknown` });
}
function u_(e, t) {
  return new e({ type: `never`, ...Y(t) });
}
function d_(e, t) {
  return new vd({ check: `less_than`, ...Y(t), value: e, inclusive: !1 });
}
function f_(e, t) {
  return new vd({ check: `less_than`, ...Y(t), value: e, inclusive: !0 });
}
function p_(e, t) {
  return new yd({ check: `greater_than`, ...Y(t), value: e, inclusive: !1 });
}
function m_(e, t) {
  return new yd({ check: `greater_than`, ...Y(t), value: e, inclusive: !0 });
}
function h_(e, t) {
  return new bd({ check: `multiple_of`, ...Y(t), value: e });
}
function g_(e, t) {
  return new Sd({ check: `max_length`, ...Y(t), maximum: e });
}
function __(e, t) {
  return new Cd({ check: `min_length`, ...Y(t), minimum: e });
}
function v_(e, t) {
  return new wd({ check: `length_equals`, ...Y(t), length: e });
}
function y_(e, t) {
  return new Ed({
    check: `string_format`,
    format: `regex`,
    ...Y(t),
    pattern: e,
  });
}
function b_(e) {
  return new ef({ check: `string_format`, format: `lowercase`, ...Y(e) });
}
function x_(e) {
  return new tf({ check: `string_format`, format: `uppercase`, ...Y(e) });
}
function S_(e, t) {
  return new nf({
    check: `string_format`,
    format: `includes`,
    ...Y(t),
    includes: e,
  });
}
function C_(e, t) {
  return new rf({
    check: `string_format`,
    format: `starts_with`,
    ...Y(t),
    prefix: e,
  });
}
function w_(e, t) {
  return new af({
    check: `string_format`,
    format: `ends_with`,
    ...Y(t),
    suffix: e,
  });
}
function T_(e) {
  return new of({ check: `overwrite`, tx: e });
}
function E_(e) {
  return T_((t) => t.normalize(e));
}
function e1() {
  return T_((e) => e.trim());
}
function t1() {
  return T_((e) => e.toLowerCase());
}
function n1() {
  return T_((e) => e.toUpperCase());
}
function r1() {
  return T_((e) => fs(e));
}
function i1(e, t, n) {
  return new e({ type: `array`, element: t, ...Y(n) });
}
function a1(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...Y(n) });
}
function o1(e, t) {
  let n = s1(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(vc(e, t.value, n._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            `input` in r || (r.input = t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(vc(r)));
        }
      }),
      e(t.value, t)
    ),
    t,
  );
  return n;
}
function s1(e, t) {
  let n = new hd({ check: `custom`, ...Y(t) });
  return ((n._zod.check = e), n);
}
function c1(e, ...t) {
  for (let n of t)
    for (let t of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, t) && rs(e, t, n[t]);
  return e;
}
function l1(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? ag,
      target: t,
      unrepresentable: e?.unrepresentable ?? `throw`,
      override: e?.override ?? (() => {}),
      io: e?.io ?? `output`,
      counter: 0,
      seen: new Map(),
      sharedDefsExtractedFor: void 0,
      sharedEmitDoneFor: void 0,
      cycles: e?.cycles ?? `ref`,
      reused: e?.reused ?? `inline`,
      intersections: [],
      deferred: [],
      external: e?.external ?? void 0,
    }
  );
}
function u1(e, t, n, r, i) {
  let a =
    typeof t.unrepresentable == `function`
      ? t.unrepresentable({ zodSchema: e, path: r.path, message: i })
      : t.unrepresentable;
  if (a === `any`) return !1;
  if (a === void 0 || a === `throw`) throw Error(i);
  return (Object.assign(n, a), !0);
}
function d1(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a)
    return (
      a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema
    );
  let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  (t.seen.set(e, o),
    (t.sharedDefsExtractedFor = void 0),
    (t.sharedEmitDoneFor = void 0));
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a)
        throw Error(
          `[toJSONSchema]: Non-representable type encountered: ${i.type}`,
        );
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && ((o.ref ||= a), d1(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && c1(o.schema, c),
    t.io === `input` &&
      x1(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function f1(e) {
  return e.replace(/~/g, `~0`).replace(/\//g, `~1`);
}
function p1(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? ((e) => e);
        if (n) return { ref: i(n) };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return (
          (t[1].defId = a), { defId: a, ref: `${i(`__shared`)}#/${r}/${f1(a)}` }
        );
      }
      let i = `#/${r}/`;
      if (t[1] === n && !t[1].schema.id) return { ref: `#` };
      let a = t[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: a, ref: i + f1(a) };
    },
    a = (e) => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        { ref: n, defId: r } = i(e);
      ((t.def = { ...t.schema }), r && (t.defId = r));
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n;
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) a(n);
    else {
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          a(n);
          continue;
        }
      }
      (e.metadataRegistry.get(n[0])?.id ||
        r.cycle ||
        (r.count > 1 && e.reused === `ref`)) &&
        a(n);
    }
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function m1(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  let n = [];
  for (let e of t) {
    if (!e || typeof e != `object`) return;
    m1(e);
    let t = Object.keys(e);
    if (t.length !== 1 || t[0] !== `type`) return;
    let r = e.type;
    for (let e of Array.isArray(r) ? r : [r]) {
      if (typeof e != `string`) return;
      n.includes(e) || n.push(e);
    }
  }
  (delete e.anyOf, (e.type = n.length === 1 ? n[0] : n));
}
var h1 = new Set([`type`, `properties`, `required`, `additionalProperties`]),
  g1 = [`oneOf`, `anyOf`];
function _1(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != `object` || !t
    ? null
    : Object.keys(t).length
      ? t
      : null;
}
function v1(e) {
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || n.type !== `object`) return null;
    for (let e in n) if (!h1.has(e)) return null;
    t.push(n);
  }
  let n = {},
    r = new Set();
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? _1(n);
        t != null &&
          (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      rs(n, r, e.length === 1 ? e[0] : (v1(e) ?? { allOf: e }));
    }
    for (let t of e.required ?? []) r.add(t);
  }
  let i = { type: `object`, properties: n };
  if (
    (r.size && (i.required = [...r]),
    t.every((e) => e.additionalProperties === !1))
  )
    i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = _1(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    e.length === 1
      ? (i.additionalProperties = e[0])
      : e.length > 1 && (i.additionalProperties = { allOf: e });
  }
  return i;
}
function y1(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (let t of h1) if (t in e) return;
  let n = t.filter((e) => g1.some((t) => Array.isArray(e[t]))),
    r = null;
  if (!n.length) r = v1(t);
  else {
    let e = n[0],
      i = g1.find((t) => Array.isArray(e[t]));
    if (Object.keys(e).length !== 1) return;
    let a = t.filter((t) => t !== e),
      o = e[i].map((e) => v1([...a, e]));
    if (o.some((e) => !e)) return;
    r = { [i]: o };
  }
  r && (delete e.allOf, c1(e, r));
}
function b1(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = (t) => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = { ...i },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (
        (s.$ref &&
        (e.target === `draft-07` ||
          e.target === `draft-04` ||
          e.target === `openapi-3.0`)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
          : c1(i, s),
        c1(i, a),
        t._zod.parent === o)
      )
        for (let e in i)
          e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if (e.target !== `openapi-3.0`)
      for (let t of e.seen.entries()) m1(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections) for (let e of t.get(n) ?? []) y1(e);
    }
  }
  let i = {};
  if (
    (e.target === `draft-2020-12`
      ? (i.$schema = `https://json-schema.org/draft/2020-12/schema`)
      : e.target === `draft-07`
        ? (i.$schema = `http://json-schema.org/draft-07/schema#`)
        : e.target === `draft-04`
          ? (i.$schema = `http://json-schema.org/draft-04/schema#`)
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error('Schema is missing an `id` property');
    i.$id = e.external.uri(n);
  }
  c1(i, n.defId ? n.schema : (n.def ?? n.schema));
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def &&
        e.defId &&
        (e.def.id === e.defId && delete e.def.id, rs(o, e.defId, e.def));
    }
  (e.external && (e.sharedEmitDoneFor = e.external),
    e.external ||
      (Object.keys(o).length > 0 &&
        (e.target === `draft-2020-12` ? (i.$defs = o) : (i.definitions = o))));
  try {
    let n = JSON.parse(JSON.stringify(i));
    return (
      Object.defineProperty(n, '~standard', {
        value: {
          ...t[`~standard`],
          jsonSchema: {
            input: C1(t, `input`, e.processors),
            output: C1(t, `output`, e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      n
    );
  } catch {
    throw Error(`Error converting schema to JSON.`);
  }
}
function x1(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return x1(r.element, n);
  if (r.type === `set`) return x1(r.valueType, n);
  if (r.type === `lazy`) return x1(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === 'default' ||
    r.type === `prefault` ||
    r.type === `catch`
  )
    return x1(r.innerType, n);
  if (r.type === `intersection`) return x1(r.left, n) || x1(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return x1(r.keyType, n) || x1(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : x1(r.in, n) || x1(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (x1(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (x1(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (x1(e, n)) return !0;
    return !!(r.rest && x1(r.rest, n));
  }
  return !1;
}
var S1 =
    (e, t = {}) =>
    (n) => {
      let r = l1({ ...n, processors: t });
      return (d1(e, r), p1(r, e), b1(r, e));
    },
  C1 =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = l1({ ...i, target: a, io: t, processors: n });
      return (d1(e, o), p1(o, e), b1(o, e));
    },
  w1 = (e, t, n) => {
    (e[t] === void 0 || n > e[t]) && (e[t] = n);
  },
  T1 = (e, t, n) => {
    (e[t] === void 0 || n < e[t]) && (e[t] = n);
  },
  E1 = (e, t) => {
    (w1(e, `minimum`, t), T1(e, `maximum`, t));
  },
  e0 = (e, t) => {
    ((e.multipleOf ??= []), e.multipleOf.includes(t) || e.multipleOf.push(t));
  },
  t0 = (e, t) => {
    ((e.patterns ??= new Set()), e.patterns.add(t));
  },
  n0 = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  r0 = (e, t) => {
    ((e.format = t), t.includes(`int`) && (e.isInt = !0));
  },
  i0 = (e, t) => w1(e, `minimum`, t.minimum),
  a0 = (e, t) => T1(e, `maximum`, t.maximum),
  o0 = (e) => (t, n) => {
    r0(t, n.format);
    let [r, i] = e[n.format];
    (w1(t, `minimum`, r), T1(t, `maximum`, i));
  },
  s0 = {
    greater_than: (e, t) =>
      w1(e, t.inclusive ? `minimum` : `exclusiveMinimum`, t.value),
    less_than: (e, t) =>
      T1(e, t.inclusive ? `maximum` : `exclusiveMaximum`, t.value),
    multiple_of: (e, t) => e0(e, t.value),
    number_format: o0(Cs),
    bigint_format: o0(ws),
    min_length: i0,
    max_length: a0,
    length_equals: (e, t) => E1(e, t.length),
    min_size: i0,
    max_size: a0,
    size_equals: (e, t) => E1(e, t.size),
    string_format: (e, t) => {
      (r0(e, t.format),
        t.pattern && t0(e, t.pattern),
        (t.format === `base64` || t.format === `base64url`) &&
          (e.contentEncoding = t.format),
        (t.local || t.precision === -1) && (e.laxFormat = !0));
    },
    mime_type: (e, t) => n0(e, t.mime),
  };
function c0(e) {
  let t = {},
    n = e._zod.def,
    r = e._zod.traits.has(`$ZodCheck`)
      ? [e, ...(n.checks ?? [])]
      : (n.checks ?? []);
  for (let e of r) s0[e._zod.def.check]?.(t, e._zod.def);
  let i = e._zod.bag;
  (i.minimum !== void 0 && w1(t, `minimum`, i.minimum),
    i.exclusiveMinimum !== void 0 &&
      w1(t, `exclusiveMinimum`, i.exclusiveMinimum),
    i.maximum !== void 0 && T1(t, `maximum`, i.maximum),
    i.exclusiveMaximum !== void 0 &&
      T1(t, `exclusiveMaximum`, i.exclusiveMaximum),
    i.multipleOf !== void 0 && e0(t, i.multipleOf),
    i.format !== void 0 &&
      ((t.format ??= i.format), i.format.includes(`int`) && (t.isInt = !0)),
    i.mime && n0(t, i.mime));
  for (let e of i.patterns ?? []) t0(t, e);
  return t;
}
var l0 = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``,
  },
  u0 = new Map([
    [vp, td],
    [bp, nd],
  ]),
  d0 = (e) => u0.get(e) ?? e,
  f0 = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
      laxFormat: u,
    } = c0(e);
    if (
      (typeof a == `number` && (i.minLength = a),
      typeof o == `number` && (i.maxLength = o),
      s &&
        ((i.format = l0[s] ?? s),
        i.format === `` && delete i.format,
        s === `time` || u) &&
        delete i.format,
      l && (i.contentEncoding = l),
      c && c.size > 0)
    ) {
      let e = [...c].map(d0);
      e.length === 1
        ? (i.pattern = e[0].source)
        : e.length > 1 &&
          (i.allOf = e.map((e) => ({
            ...(t.target === `draft-07` ||
            t.target === `draft-04` ||
            t.target === `openapi-3.0`
              ? { type: `string` }
              : {}),
            pattern: e.source,
          })));
    }
  },
  p0 = (e, t, n, r) => {
    let i = n,
      {
        minimum: a,
        maximum: o,
        multipleOf: s,
        exclusiveMaximum: c,
        exclusiveMinimum: l,
        isInt: u,
      } = c0(e);
    i.type = u ? `integer` : `number`;
    let d = typeof l == `number` && l >= (a ?? -1 / 0),
      f = typeof c == `number` && c <= (o ?? 1 / 0),
      p = t.target === `draft-04` || t.target === `openapi-3.0`;
    if (
      (d
        ? p
          ? ((i.minimum = l), (i.exclusiveMinimum = !0))
          : (i.exclusiveMinimum = l)
        : typeof a == `number` && (i.minimum = a),
      f
        ? p
          ? ((i.maximum = c), (i.exclusiveMaximum = !0))
          : (i.exclusiveMaximum = c)
        : typeof o == `number` && (i.maximum = o),
      s)
    ) {
      let n = new Set();
      for (let a of s)
        Number.isFinite(a) && a !== 0
          ? n.add(Math.abs(a))
          : u1(
              e,
              t,
              i,
              r,
              `A multipleOf divisor of ${a} cannot be represented in JSON Schema`,
            );
      let [a, ...o] = n;
      (a !== void 0 && (i.multipleOf = a),
        o.length &&
          (i.allOf = [
            ...(i.allOf ?? []),
            ...o.map((e) => ({ multipleOf: e })),
          ]));
    }
  },
  m0 = (e, t, n, r) => {
    n.not = {};
  },
  h0 = (e, t, n, r) => {
    let i = So(e._zod.def.entries);
    i.length === 0
      ? (n.not = {})
      : (i.every((e) => typeof e == `number`) && (n.type = `number`),
        i.every((e) => typeof e == `string`) && (n.type = `string`),
        (n.enum = i));
  },
  g0 = (e, t, n, r) => {
    u1(e, t, n, r, `Custom types cannot be represented in JSON Schema`);
  },
  _0 = (e, t, n, r) => {
    u1(e, t, n, r, `Transforms cannot be represented in JSON Schema`);
  },
  v0 = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = c0(e);
    (typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = d1(a.element, t, { ...r, path: [...r.path, `items`] })));
  };
function y0(e) {
  let t = e._zod.def;
  return t.type === `pipe` && t.in._zod.traits.has(`$ZodTransform`)
    ? y0(t.out)
    : t.type === `catch`
      ? y0(t.innerType)
      : e._zod.optin;
}
var b0 = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      o = a.shape;
    if (
      Object.getOwnPropertySymbols(o).length &&
      u1(e, t, i, r, `Symbol keys cannot be represented in JSON Schema`)
    )
      return;
    ((i.type = `object`), (i.properties = {}));
    for (let e in o)
      rs(
        i.properties,
        e,
        d1(o[e], t, { ...r, path: [...r.path, `properties`, e] }),
      );
    let s = [];
    for (let e of Object.keys(o)) {
      let n = a.shape[e];
      (t.io === `input` ? y0(n) === void 0 : n._zod.optout === void 0) &&
        s.push(e);
    }
    (s.length > 0 && (i.required = s),
      a.catchall?._zod.def.type === `never`
        ? (i.additionalProperties = !1)
        : a.catchall
          ? a.catchall &&
            (i.additionalProperties = d1(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`],
            }))
          : t.io === `output` && (i.additionalProperties = !1));
  },
  x0 = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        d1(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] }),
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  S0 = (e, t, n, r) => {
    let i = e._zod.def,
      a = d1(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = d1(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1,
      c = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
    ((n.allOf = c), t.intersections.push(c));
  };
function C0(e, t, n) {
  if (t.$ref) {
    if (n.has(t)) return t;
    n.add(t);
    let r = e.get(t)?.def;
    if (!r) return t;
    let i = C0(e, r, n);
    return i === r ? t : i;
  }
  for (let r of [`anyOf`, `oneOf`]) {
    let i = t[r];
    if (!Array.isArray(i)) continue;
    let a = i.map((t) => C0(e, t, n));
    a.some((e, t) => e !== i[t]) && (t = { ...t, [r]: a });
  }
  let r = Array.isArray(t.type) ? t.type : [t.type],
    i =
      !r.includes(`string`) && r.some((e) => e === `number` || e === `integer`),
    a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
  if (!i && !a?.some((e) => typeof e == `number`)) return t;
  let {
    minimum: o,
    maximum: s,
    exclusiveMinimum: c,
    exclusiveMaximum: l,
    multipleOf: u,
    format: d,
    id: f,
    ...p
  } = t;
  return (
    p.enum
      ? (p.enum = p.enum.map((e) => (typeof e == `number` ? String(e) : e)))
      : typeof p.const == `number` && (p.const = String(p.const)),
    i &&
      ((p.type = `string`),
      a || (p.pattern = (r.includes(`number`) ? fd : dd).source)),
    p
  );
}
var w0 = new WeakMap();
function T0(e) {
  let t = new Map();
  for (let n of e.seen.values())
    n.def && !t.has(n.schema) && t.set(n.schema, n);
  let n = new Map();
  for (let r of w0.get(e) ?? []) {
    let i = e.seen.get(r),
      a = (i?.def ?? i?.schema)?.propertyNames;
    if (!a || a === !0 || n.has(a)) continue;
    let o = C0(t, a, new Set());
    o !== a && n.set(a, o);
  }
  if (n.size)
    for (let t of e.seen.values())
      for (let e of [t.schema, t.def]) {
        let t = e && n.get(e.propertyNames);
        t && (e.propertyNames = t);
      }
}
var E0 = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `object`;
    let o = a.keyType,
      s = c0(o).patterns;
    if (a.mode === `loose` && s && s.size > 0) {
      let e = d1(a.valueType, t, {
        ...r,
        path: [...r.path, `patternProperties`, `*`],
      });
      i.patternProperties = {};
      for (let t of s) rs(i.patternProperties, d0(t).source, e);
    } else {
      if (t.target === `draft-07` || t.target === `draft-2020-12`) {
        i.propertyNames = d1(a.keyType, t, {
          ...r,
          path: [...r.path, `propertyNames`],
        });
        let n = w0.get(t);
        (n || ((n = []), w0.set(t, n), t.deferred.push(() => T0(t))),
          n.push(e));
      }
      i.additionalProperties = d1(a.valueType, t, {
        ...r,
        path: [...r.path, `additionalProperties`],
      });
    }
    let c = o._zod.values,
      l = t.io === `input` && y0(a.valueType) !== void 0;
    if (c && !a.partial && !l) {
      let e = [...c].filter(
        (e) => typeof e == `string` || typeof e == `number`,
      );
      e.length > 0 && (i.required = e.map(String));
    }
  },
  ev = (e, t, n, r) => {
    let i = e._zod.def,
      a = d1(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  tv = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  nv = Symbol();
function rv(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) =>
      typeof t == `bigint` ? ((a = !0), null) : t,
    );
  return a
    ? (u1(t, n, r, i, `BigInt defaults cannot be represented in JSON Schema`),
      nv)
    : JSON.parse(o);
}
var iv = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o = rv(i.defaultValue, e, t, n, r);
    o !== nv && (n.default = o);
  },
  av = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e);
    if (((a.ref = i.innerType), t.io !== `input`)) return;
    let o = rv(i.defaultValue, e, t, n, r);
    o !== nv && (n._prefault = o);
  },
  ov = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e),
      o;
    a.ref = i.innerType;
    try {
      o = i.catchValue(void 0);
    } catch {
      u1(e, t, n, r, `Dynamic catch values are not supported in JSON Schema`);
      return;
    }
    n.default = o;
  },
  sv = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    d1(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  cv = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType), (n.readOnly = !0));
  },
  lv = (e, t, n, r) => {
    let i = e._zod.def;
    d1(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  uv = new WeakSet([Object.prototype, Error.prototype]);
function dv(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return (
        Object.defineProperty(this, t, {
          value: e,
          configurable: !0,
          writable: !0,
        }),
        e
      );
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0,
      });
    },
  });
}
var fv = Z(
    `ZodError`,
    (e, t) => {
      (hl.init(e, t), (e.name = `ZodError`));
      let n = Object.getPrototypeOf(e);
      uv.has(n) ||
        (uv.add(n),
        dv(n, `format`, (e) => (t) => vl(e, t)),
        dv(n, `flatten`, (e) => (t) => _l(e, t)),
        dv(n, `addIssue`, (e) => (t) => {
          (e.issues.push(t), (e.message = JSON.stringify(e.issues, wo, 2)));
        }),
        dv(n, `addIssues`, (e) => (t) => {
          (e.issues.push(...t), (e.message = JSON.stringify(e.issues, wo, 2)));
        }),
        Object.defineProperty(n, 'isEmpty', {
          configurable: !0,
          enumerable: !1,
          get() {
            return this.issues.length === 0;
          },
        }));
    },
    void 0,
    { Parent: Error },
  ),
  pv = bl(fv),
  mv = xl(fv),
  hv = Sl(fv),
  gv = wl(fv),
  _v = ru(fv),
  vv = iu(fv),
  yv = au(fv),
  bv = ou(fv),
  xv = su(fv),
  Sv = cu(fv),
  Cv = lu(fv),
  wv = uu(fv);
function Tv() {
  ul.localeError || dl(ng());
}
function Ev() {
  ul.memoizer || dl({ memoizer: Eh() });
}
var ey = Z(
    `ZodType`,
    (e, t) => (Tv(), lf.init(e, t), (e.def = t), (e.type = t.type), e),
    {
      check(...e) {
        let t = this.def;
        return this.clone(
          us(t, {
            checks: [
              ...(t.checks ?? []),
              ...e.map((e) =>
                typeof e == `function`
                  ? {
                      _zod: {
                        check: e,
                        def: { check: `custom` },
                        onattach: [],
                      },
                    }
                  : e,
              ),
            ],
          }),
          { parent: !0 },
        );
      },
      with(...e) {
        return this.check(...e);
      },
      clone(e, t) {
        return bs(this, e, t);
      },
      brand() {
        return this;
      },
      register(e, t) {
        return (e.add(this, t), this);
      },
      refine(e, t) {
        return this.check(h4(e, t));
      },
      superRefine(e, t) {
        return this.check(g4(e, t));
      },
      overwrite(e) {
        return this.check(T_(e));
      },
      optional() {
        return w2(this);
      },
      exactOptional() {
        return E2(this);
      },
      nullable() {
        return t4(this);
      },
      nullish() {
        return w2(t4(this));
      },
      nonoptional(e) {
        return s4(this, e);
      },
      array() {
        return u2(this);
      },
      or(e) {
        return m2([this, e]);
      },
      and(e) {
        return g2(this, e);
      },
      transform(e) {
        return d4(this, S2(e));
      },
      default(e) {
        return r4(this, e);
      },
      prefault(e) {
        return a4(this, e);
      },
      catch(e) {
        return l4(this, e);
      },
      pipe(e) {
        return d4(this, e);
      },
      readonly() {
        return p4(this);
      },
      describe(e) {
        let t = this.clone();
        return (ag.add(t, { description: e }), t);
      },
      meta(...e) {
        if (e.length === 0) return ag.get(this);
        let t = this.clone();
        return (ag.add(t, e[0]), t);
      },
      isOptional() {
        return this.safeParse(void 0).success;
      },
      isNullable() {
        return this.safeParse(null).success;
      },
      apply(e, ...t) {
        return t.length === 0 ? e(this) : e(this, ...t);
      },
      get '~standard'() {
        return xc(this, `~standard`, {
          ...ff(this),
          jsonSchema: { input: C1(this, `input`), output: C1(this, `output`) },
        });
      },
      set '~standard'(e) {
        bc(this, `~standard`, e);
      },
      parse: function e(t, n) {
        return pv(this, t, n, { callee: e });
      },
      parseAsync: async function e(t, n) {
        return await mv(this, t, n, { callee: e });
      },
      safeParse(e, t) {
        return hv(this, e, t);
      },
      async safeParseAsync(e, t) {
        return gv(this, e, t);
      },
      get spa() {
        return this?.safeParseAsync;
      },
      set spa(e) {
        bc(this, `spa`, e);
      },
      validate(e, t) {
        return eu(this, e, t);
      },
      validateAsync(e, t) {
        return nu(this, e, t);
      },
      encode: function e(t, n) {
        return _v(this, t, n, { callee: e });
      },
      decode: function e(t, n) {
        return vv(this, t, n, { callee: e });
      },
      encodeAsync: async function e(t, n) {
        return await yv(this, t, n, { callee: e });
      },
      decodeAsync: async function e(t, n) {
        return await bv(this, t, n, { callee: e });
      },
      safeEncode(e, t) {
        return xv(this, e, t);
      },
      safeDecode(e, t) {
        return Sv(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return Cv(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return wv(this, e, t);
      },
      toJSONSchema(e) {
        return S1(this, {})(e);
      },
      get description() {
        return ag.get(this)?.description;
      },
      get _def() {
        return this._zod.def;
      },
    },
  ),
  ty = Z(
    `_ZodString`,
    (e, t) => {
      (pf.init(e, t),
        ey.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => f0(e, t, n, r)));
    },
    Sc(
      {
        format: (e) => c0(e).format ?? null,
        minLength: (e) => c0(e).minimum ?? null,
        maxLength: (e) => c0(e).maximum ?? null,
      },
      {
        regex(...e) {
          return this.check(y_(...e));
        },
        includes(...e) {
          return this.check(S_(...e));
        },
        startsWith(...e) {
          return this.check(C_(...e));
        },
        endsWith(...e) {
          return this.check(w_(...e));
        },
        min(...e) {
          return this.check(__(...e));
        },
        max(...e) {
          return this.check(g_(...e));
        },
        length(...e) {
          return this.check(v_(...e));
        },
        nonempty(...e) {
          return this.check(__(1, ...e));
        },
        lowercase(e) {
          return this.check(b_(e));
        },
        uppercase(e) {
          return this.check(x_(e));
        },
        trim() {
          return this.check(e1());
        },
        normalize(...e) {
          return this.check(E_(...e));
        },
        toLowerCase() {
          return this.check(t1());
        },
        toUpperCase() {
          return this.check(n1());
        },
        slugify() {
          return this.check(r1());
        },
      },
    ),
  ),
  ny = Z(
    `ZodString`,
    (e, t) => {
      (pf.init(e, t), ty.init(e, t));
    },
    {
      email(e) {
        return this.check(cg(ly, e));
      },
      url(e) {
        return this.check(mg(fy, e));
      },
      jwt(e) {
        return this.check(n_(e2, e));
      },
      emoji(e) {
        return this.check(hg(py, e));
      },
      guid(e) {
        return this.check(lg(uy, e));
      },
      uuid(e) {
        return this.check(ug(dy, e));
      },
      uuidv4(e) {
        return this.check(dg(dy, e));
      },
      uuidv6(e) {
        return this.check(fg(dy, e));
      },
      uuidv7(e) {
        return this.check(pg(dy, e));
      },
      nanoid(e) {
        return this.check(gg(my, e));
      },
      cuid(e) {
        return this.check(_g(hy, e));
      },
      cuid2(e) {
        return this.check(vg(gy, e));
      },
      ulid(e) {
        return this.check(yg(_y, e));
      },
      base64(e) {
        return this.check(Eg(wy, e));
      },
      base64url(e) {
        return this.check(e_(Ty, e));
      },
      xid(e) {
        return this.check(bg(vy, e));
      },
      ksuid(e) {
        return this.check(xg(yy, e));
      },
      ipv4(e) {
        return this.check(Sg(by, e));
      },
      ipv6(e) {
        return this.check(Cg(xy, e));
      },
      cidrv4(e) {
        return this.check(wg(Sy, e));
      },
      cidrv6(e) {
        return this.check(Tg(Cy, e));
      },
      e164(e) {
        return this.check(t_(Ey, e));
      },
      datetime(e) {
        return this.check(r_(ay, e));
      },
      date(e) {
        return this.check(i_(oy, e));
      },
      time(e) {
        return this.check(a_(sy, e));
      },
      duration(e) {
        return this.check(o_(cy, e));
      },
    },
  );
function ry(e) {
  return sg(ny, e);
}
var iy = Z(`ZodStringFormat`, (e, t) => {
    (mf.init(e, t), ty.init(e, t));
  }),
  ay = Z(`ZodISODateTime`, (e, t) => {
    (op.init(e, t), iy.init(e, t));
  }),
  oy = Z(`ZodISODate`, (e, t) => {
    (sp.init(e, t), iy.init(e, t));
  }),
  sy = Z(`ZodISOTime`, (e, t) => {
    (cp.init(e, t), iy.init(e, t));
  }),
  cy = Z(`ZodISODuration`, (e, t) => {
    (lp.init(e, t), iy.init(e, t));
  }),
  ly = Z(`ZodEmail`, (e, t) => {
    (_f.init(e, t), iy.init(e, t));
  }),
  uy = Z(`ZodGUID`, (e, t) => {
    (hf.init(e, t), iy.init(e, t));
  }),
  dy = Z(`ZodUUID`, (e, t) => {
    (gf.init(e, t), iy.init(e, t));
  }),
  fy = Z(`ZodURL`, (e, t) => {
    (Tf.init(e, t), iy.init(e, t));
  }),
  py = Z(`ZodEmoji`, (e, t) => {
    (Ef.init(e, t), iy.init(e, t));
  }),
  my = Z(`ZodNanoID`, (e, t) => {
    (ep.init(e, t), iy.init(e, t));
  }),
  hy = Z(`ZodCUID`, (e, t) => {
    (tp.init(e, t), iy.init(e, t));
  }),
  gy = Z(`ZodCUID2`, (e, t) => {
    (np.init(e, t), iy.init(e, t));
  }),
  _y = Z(`ZodULID`, (e, t) => {
    (rp.init(e, t), iy.init(e, t));
  }),
  vy = Z(`ZodXID`, (e, t) => {
    (ip.init(e, t), iy.init(e, t));
  }),
  yy = Z(`ZodKSUID`, (e, t) => {
    (ap.init(e, t), iy.init(e, t));
  }),
  by = Z(`ZodIPv4`, (e, t) => {
    (up.init(e, t), iy.init(e, t));
  }),
  xy = Z(`ZodIPv6`, (e, t) => {
    (pp.init(e, t), iy.init(e, t));
  }),
  Sy = Z(`ZodCIDRv4`, (e, t) => {
    (mp.init(e, t), iy.init(e, t));
  }),
  Cy = Z(`ZodCIDRv6`, (e, t) => {
    (gp.init(e, t), iy.init(e, t));
  }),
  wy = Z(`ZodBase64`, (e, t) => {
    (yp.init(e, t), iy.init(e, t));
  }),
  Ty = Z(`ZodBase64URL`, (e, t) => {
    (Sp.init(e, t), iy.init(e, t));
  }),
  Ey = Z(`ZodE164`, (e, t) => {
    (Cp.init(e, t), iy.init(e, t));
  }),
  e2 = Z(`ZodJWT`, (e, t) => {
    (Tp.init(e, t), iy.init(e, t));
  }),
  t2 = Z(
    `ZodNumber`,
    (e, t) => {
      (Ep.init(e, t),
        ey.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => p0(e, t, n, r)),
        (e.isFinite = !0));
    },
    Sc(
      {
        minValue: (e) => {
          let { minimum: t, exclusiveMinimum: n } = c0(e);
          return Math.max(t ?? -1 / 0, n ?? -1 / 0);
        },
        maxValue: (e) => {
          let { maximum: t, exclusiveMaximum: n } = c0(e);
          return Math.min(t ?? 1 / 0, n ?? 1 / 0);
        },
        isInt: (e) => {
          let { isInt: t, multipleOf: n } = c0(e);
          return !!t || !!n?.some(Number.isSafeInteger);
        },
        format: (e) => c0(e).format ?? null,
      },
      {
        gt(e, t) {
          return this.check(p_(e, t));
        },
        gte(e, t) {
          return this.check(m_(e, t));
        },
        min(e, t) {
          return this.check(m_(e, t));
        },
        lt(e, t) {
          return this.check(d_(e, t));
        },
        lte(e, t) {
          return this.check(f_(e, t));
        },
        max(e, t) {
          return this.check(f_(e, t));
        },
        int(e) {
          return this.check(i2(e));
        },
        safe(e) {
          return this.check(i2(e));
        },
        positive(e) {
          return this.check(p_(0, e));
        },
        nonnegative(e) {
          return this.check(m_(0, e));
        },
        negative(e) {
          return this.check(d_(0, e));
        },
        nonpositive(e) {
          return this.check(f_(0, e));
        },
        multipleOf(e, t) {
          return this.check(h_(e, t));
        },
        step(e, t) {
          return this.check(h_(e, t));
        },
        finite() {
          return this;
        },
      },
    ),
  );
function n2(e) {
  return s_(t2, e);
}
var r2 = Z(`ZodNumberFormat`, (e, t) => {
  (em.init(e, t), t2.init(e, t));
});
function i2(e) {
  return c_(r2, e);
}
var a2 = Z(`ZodUnknown`, (e, t) => {
  (tm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => void 0));
});
function o2() {
  return l_(a2);
}
var s2 = Z(`ZodNever`, (e, t) => {
  (nm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => m0(e, t, n, r)));
});
function c2(e) {
  return u_(s2, e);
}
var l2 = Z(
  `ZodArray`,
  (e, t) => {
    (Ev(),
      om.init(e, t),
      ey.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => v0(e, t, n, r)),
      (e.element = t.element));
  },
  {
    min(e, t) {
      return this.check(__(e, t));
    },
    nonempty(e) {
      return this.check(__(1, e));
    },
    max(e, t) {
      return this.check(g_(e, t));
    },
    length(e, t) {
      return this.check(v_(e, t));
    },
    unwrap() {
      return this.element;
    },
  },
);
function u2(e, t) {
  return i1(l2, e, t);
}
var d2 = Z(
  `ZodObject`,
  (e, t) => {
    (Ev(),
      fm.init(e, t),
      ey.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => b0(e, t, n, r)),
      tl(e, `shape`, (e) => e._zod.def.shape, !1));
  },
  {
    keyof() {
      return b2(Object.keys(this._zod.def.shape));
    },
    catchall(e) {
      return this.clone(us(this._zod.def, { catchall: e }));
    },
    passthrough() {
      return this.clone(us(this._zod.def, { catchall: o2() }));
    },
    loose() {
      return this.clone(us(this._zod.def, { catchall: o2() }));
    },
    strict() {
      return this.clone(us(this._zod.def, { catchall: c2() }));
    },
    strip() {
      return this.clone(us(this._zod.def, { catchall: void 0 }));
    },
    extend(e) {
      return tc(this, e);
    },
    safeExtend(e) {
      return rc(this, e);
    },
    merge(e) {
      return ic(this, e);
    },
    pick(e) {
      return Ts(this, e);
    },
    omit(e) {
      return ec(this, e);
    },
    partial(...e) {
      return ac(C2, this, e[0]);
    },
    exactPartial(...e) {
      return ac(T2, this, e[0], `exactPartial`);
    },
    required(...e) {
      return oc(o4, this, e[0]);
    },
  },
);
function f2(e, t) {
  return new d2({ type: `object`, shape: e ?? {}, ...Y(t) });
}
var p2 = Z(`ZodUnion`, (e, t) => {
  (mm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => x0(e, t, n, r)),
    (e.options = t.options));
});
function m2(e, t) {
  return new p2({ type: `union`, options: e, ...Y(t) });
}
var h2 = Z(`ZodIntersection`, (e, t) => {
  (hm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => S0(e, t, n, r)));
});
function g2(e, t) {
  return new h2({ type: `intersection`, left: e, right: t });
}
var _2 = Z(`ZodRecord`, (e, t) => {
  (Ev(),
    vm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => E0(e, t, n, r)),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType));
});
function v2(e, t, n) {
  return !t || !t._zod
    ? new _2({ type: `record`, keyType: ry(), valueType: e, ...Y(t) })
    : new _2({ type: `record`, keyType: e, valueType: t, ...Y(n) });
}
var y2 = Z(`ZodEnum`, (e, t) => {
  (ym.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => h0(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = [...e._zod.values]));
  let n = new Set(Object.keys(t.entries));
  ((e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new y2({ ...t, checks: [], ...Y(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new y2({ ...t, checks: [], ...Y(r), entries: i });
    }));
});
function b2(e, t) {
  return new y2({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...Y(t),
  });
}
var x2 = Z(`ZodTransform`, (e, t) => {
  (Ev(),
    bm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => _0(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new ll(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(vc(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            `input` in t || (t.input = n.value),
            (t.inst ??= e),
            n.issues.push(vc(t)));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), n))
        : ((n.value = i), n);
    }));
});
function S2(e) {
  return new x2({ type: `transform`, transform: e });
}
var C2 = Z(`ZodOptional`, (e, t) => {
  (Sm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => lv(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function w2(e) {
  return new C2({ type: `optional`, innerType: e });
}
var T2 = Z(`ZodExactOptional`, (e, t) => {
  (Cm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => lv(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function E2(e) {
  return new T2({ type: `optional`, innerType: e });
}
var e4 = Z(`ZodNullable`, (e, t) => {
  (wm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ev(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function t4(e) {
  return new e4({ type: `nullable`, innerType: e });
}
var n4 = Z(`ZodDefault`, (e, t) => {
  (Tm.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => iv(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function r4(e, t) {
  return new n4({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : _s(t);
    },
  });
}
var i4 = Z(`ZodPrefault`, (e, t) => {
  (eh.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => av(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function a4(e, t) {
  return new i4({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : _s(t);
    },
  });
}
var o4 = Z(`ZodNonOptional`, (e, t) => {
  (th.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => tv(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function s4(e, t) {
  return new o4({ type: `nonoptional`, innerType: e, ...Y(t) });
}
var c4 = Z(`ZodCatch`, (e, t) => {
  (ih.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ov(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function l4(e, t) {
  return new c4({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : rl(t),
  });
}
var u4 = Z(`ZodPipe`, (e, t) => {
  (ah.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => sv(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function d4(e, t) {
  return new u4({ type: `pipe`, in: e, out: t });
}
var f4 = Z(`ZodReadonly`, (e, t) => {
  (sh.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => cv(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function p4(e) {
  return new f4({ type: `readonly`, innerType: e });
}
var m4 = Z(`ZodCustom`, (e, t) => {
  (lh.init(e, t),
    ey.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => g0(e, t, n, r)));
});
function h4(e, t = {}) {
  return a1(m4, e, t);
}
function g4(e, t) {
  return o1(e, t);
}
var _4 = wi(`questions`, {
    id: ii(`id`).primaryKey({ autoIncrement: !0 }),
    chapter: yi(`chapter`).notNull(),
    text: yi(`text`).notNull(),
    optionA: yi(`option_a`).notNull(),
    optionB: yi(`option_b`).notNull(),
    optionC: yi(`option_c`).notNull(),
    optionD: yi(`option_d`).notNull(),
    correctAnswer: ii(`correct_answer`).notNull(),
  }),
  v4 = wi(
    `students`,
    {
      id: ii(`id`).primaryKey({ autoIncrement: !0 }),
      groupName: yi(`group_name`).notNull(),
      surname: yi(`surname`).notNull(),
      name: yi(`name`).notNull(),
      patronymic: yi(`patronymic`).notNull(),
      passwordHash: yi(`password_hash`),
    },
    (e) => [
      ta(`students_fio_group_unique`).on(
        e.groupName,
        e.surname,
        e.name,
        e.patronymic,
      ),
    ],
  ),
  y4 = wi(`exam_settings`, {
    id: ii(`id`).primaryKey(),
    questionCount: ii(`question_count`).notNull(),
    timeLimitMin: ii(`time_limit_min`).notNull(),
  }),
  b4 = wi(`grade_thresholds`, {
    id: ii(`id`).primaryKey(),
    grade5Percent: ii(`grade_5_percent`).notNull(),
    grade4Percent: ii(`grade_4_percent`).notNull(),
    grade3Percent: ii(`grade_3_percent`).notNull(),
  }),
  x4 = wi(`teacher_credentials`, {
    id: ii(`id`).primaryKey(),
    passwordHash: yi(`password_hash`),
    updatedAt: yi(`updated_at`).notNull(),
  }),
  S4 = wi(`exam_results`, {
    id: ii(`id`).primaryKey({ autoIncrement: !0 }),
    studentId: ii(`student_id`).notNull(),
    groupName: yi(`group_name`).notNull(),
    surname: yi(`surname`).notNull(),
    name: yi(`name`).notNull(),
    patronymic: yi(`patronymic`).notNull(),
    score: ii(`score`).notNull(),
    grade: yi(`grade`),
    status: yi(`status`).notNull(),
    questionsJson: yi(`questions_json`).notNull(),
    createdAt: yi(`created_at`).notNull(),
  }),
  C4 = `
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  chapter TEXT NOT NULL,
  text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer INTEGER NOT NULL CHECK (correct_answer BETWEEN 1 AND 4)
);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  group_name TEXT NOT NULL,
  surname TEXT NOT NULL,
  name TEXT NOT NULL,
  patronymic TEXT NOT NULL,
  password_hash TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS students_fio_group_unique
  ON students (group_name, surname, name, patronymic);

CREATE TABLE IF NOT EXISTS exam_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  question_count INTEGER NOT NULL,
  time_limit_min INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS grade_thresholds (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  grade_5_percent INTEGER NOT NULL,
  grade_4_percent INTEGER NOT NULL,
  grade_3_percent INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS teacher_credentials (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  password_hash TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS exam_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  group_name TEXT NOT NULL,
  surname TEXT NOT NULL,
  name TEXT NOT NULL,
  patronymic TEXT NOT NULL,
  score INTEGER NOT NULL,
  grade TEXT,
  status TEXT NOT NULL CHECK (status IN ('passed','failed','left','cheated')),
  questions_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS exam_results_student_idx
  ON exam_results (student_id);
`;
function w4(e) {
  let t = new h.default(e);
  (t.pragma(`journal_mode = WAL`),
    t.pragma(`foreign_keys = ON`),
    t.exec(C4),
    t
      .prepare(`INSERT OR IGNORE INTO exam_settings (id, question_count, time_limit_min)
     VALUES (1, 10, 30)`)
      .run(),
    t
      .prepare(`INSERT OR IGNORE INTO grade_thresholds
       (id, grade_5_percent, grade_4_percent, grade_3_percent)
     VALUES (1, 90, 75, 60)`)
      .run(),
    t.close());
}
var T4 = {
    questions: _4,
    students: v4,
    examSettings: y4,
    gradeThresholds: b4,
    examResults: S4,
    teacherCredentials: x4,
  },
  E4 = f2({
    chapter: ry().min(1),
    text: ry().min(1),
    optionA: ry().min(1),
    optionB: ry().min(1),
    optionC: ry().min(1),
    optionD: ry().min(1),
    correctAnswer: n2().int().min(1).max(4),
  });
function e3(e, t) {
  e.transaction((e) => {
    e.delete(_4).run();
    for (let n of t) e.insert(_4).values(n).run();
  });
}
function t3(e, t) {
  return t === void 0
    ? e.select().from(_4).orderBy(pn(_4.chapter), pn(_4.id)).all()
    : e.select().from(_4).where(vt(_4.chapter, t)).orderBy(pn(_4.id)).all();
}
function n3(e) {
  return e
    .selectDistinct({ chapter: _4.chapter })
    .from(_4)
    .orderBy(pn(_4.chapter))
    .all()
    .map((e) => e.chapter);
}
var r3 = f2({
  groupName: ry().min(1),
  surname: ry().min(1),
  name: ry().min(1),
  patronymic: ry().min(1),
});
function i3(e, t) {
  let n = 0,
    r = 0;
  return (
    e.transaction((e) => {
      for (let i of t)
        e
          .select({ id: v4.id })
          .from(v4)
          .where(
            bt(
              vt(v4.groupName, i.groupName),
              vt(v4.surname, i.surname),
              vt(v4.name, i.name),
              vt(v4.patronymic, i.patronymic),
            ),
          )
          .get()
          ? (r += 1)
          : (e.insert(v4).values(i).run(), (n += 1));
    }),
    { added: n, duplicates: r }
  );
}
function a3(e) {
  return e.select().from(v4).orderBy(pn(v4.surname), pn(v4.name)).all();
}
function o3(e, t) {
  return e.select().from(v4).where(vt(v4.id, t)).get();
}
function s3(e, t) {
  return e.delete(v4).where(vt(v4.id, t)).run().changes > 0;
}
function c3(e, t, n) {
  return (
    e.update(v4).set({ passwordHash: n }).where(vt(v4.id, t)).run().changes > 0
  );
}
var l3 = f2({
  questionCount: n2().int().min(5).max(30),
  timeLimitMin: n2().int().min(10).max(60),
});
function u3(e) {
  return e.select().from(y4).where(vt(y4.id, 1)).get();
}
function d3(e, t) {
  let n = l3.parse(t);
  return (
    e
      .update(y4)
      .set({ questionCount: n.questionCount, timeLimitMin: n.timeLimitMin })
      .where(vt(y4.id, 1))
      .run(),
    u3(e)
  );
}
var f3 = f2({
  grade5Percent: n2().int().min(0).max(100),
  grade4Percent: n2().int().min(0).max(100),
  grade3Percent: n2().int().min(0).max(100),
}).refine(
  (e) => e.grade5Percent > e.grade4Percent && e.grade4Percent > e.grade3Percent,
  { message: `Пороги должны строго убывать: 5 > 4 > 3` },
);
function p3(e) {
  return e.select().from(b4).where(vt(b4.id, 1)).get();
}
function m3(e, t) {
  let n = f3.parse(t);
  return (
    e
      .update(b4)
      .set({
        grade5Percent: n.grade5Percent,
        grade4Percent: n.grade4Percent,
        grade3Percent: n.grade3Percent,
      })
      .where(vt(b4.id, 1))
      .run(),
    p3(e)
  );
}
function h3(e) {
  return e.select().from(x4).where(vt(x4.id, 1)).get();
}
function g3(e, t) {
  e.insert(x4)
    .values({ id: 1, passwordHash: t, updatedAt: new Date().toISOString() })
    .onConflictDoUpdate({
      target: x4.id,
      set: { passwordHash: t, updatedAt: new Date().toISOString() },
    })
    .run();
}
function _3(e, t, n) {
  let r = h3(e);
  r?.passwordHash ||
    (t
      ? g3(e, n(t))
      : r ||
        e
          .insert(x4)
          .values({
            id: 1,
            passwordHash: null,
            updatedAt: new Date().toISOString(),
          })
          .run());
}
var v3 = f2({
  studentId: n2().int().positive(),
  score: n2().int().min(0).max(100),
  grade: b2([`2`, `3`, `4`, `5`]).nullable(),
  status: b2([`passed`, `failed`, `left`, `cheated`]),
  questionsJson: ry(),
  createdAt: ry().min(1),
});
function y3(e, t) {
  let n = o3(e, t.studentId);
  if (!n) throw Error(`Student ${t.studentId} not found`);
  let r = {
      ...t,
      groupName: n.groupName,
      surname: n.surname,
      name: n.name,
      patronymic: n.patronymic,
    },
    i = e.insert(S4).values(r).run();
  return Number(i.lastInsertRowid);
}
function b3(e, t) {
  return e
    .select()
    .from(S4)
    .where(vt(S4.studentId, t))
    .orderBy(pn(S4.id))
    .all()
    .reverse();
}
function x3(e) {
  return e.select().from(S4).orderBy(pn(S4.id)).all();
}
var S3 = 64,
  C3 = 16;
function w3(e) {
  let t = (0, g.randomBytes)(C3).toString(`hex`);
  return `${t}:${(0, g.scryptSync)(e, t, S3).toString(`hex`)}`;
}
function T3(e, t) {
  let [n, r] = t.split(`:`);
  if (!n || !r) return !1;
  let i = (0, g.scryptSync)(e, n, S3),
    a = Buffer.from(r, `hex`);
  return i.length === a.length && (0, g.timingSafeEqual)(i, a);
}
function E3(e) {
  return e.length >= 3 && e.length <= 20;
}
function e6(e, t, n) {
  if (!n) return !1;
  if (t.MASTER_PASSWORD && n === t.MASTER_PASSWORD) return !0;
  _3(e, t.TEACHER_PASSWORD, w3);
  let r = h3(e);
  return r?.passwordHash ? T3(n, r.passwordHash) : !1;
}
function t6(e, t, n, r) {
  _3(e, t.TEACHER_PASSWORD, w3);
  let i = h3(e)?.passwordHash;
  return !i || !T3(n, i)
    ? { ok: !1, reason: `wrong_current` }
    : E3(r)
      ? (g3(e, w3(r)), { ok: !0 })
      : { ok: !1, reason: `invalid_new` };
}
var n6 = /^[$_\u0080-\uFFFFa-zA-Z][$_\u0080-\uFFFF\w]*$/;
function r6(e) {
  let t = {},
    n = {},
    r = e(),
    i = e.toString(),
    a = i
      .slice(i.indexOf(`[`) + 1, i.lastIndexOf(`]`))
      .split(`,`)
      .map((e) => e.trim());
  for (let e of a)
    if (!n6.test(e)) throw Error(`Invalid dependency name: ${e}`);
  let o = 0;
  for (; o < r.length;) {
    let e = a[o],
      i = r[o];
    (typeof i == `function` ? (t[e] = i6(i, e)) : (n[e] = i), o++);
  }
  return { functions: t, variables: n };
}
function i6(e, t) {
  let n = e.toString();
  if (e.prototype) {
    if (n.indexOf(`[native code]`) >= 0) {
      let e = n.indexOf(` `, 8) + 1,
        t = n.indexOf(`(`, e);
      return n.slice(e, t);
    }
    {
      let r = n;
      for (let n in e.prototype)
        r += `;` + t + `.prototype.` + n + `=` + e.prototype[n].toString();
      return r;
    }
  }
  return n;
}
function a6(e, t, n, r, i, a) {
  let o = !1,
    s,
    c = () => {
      s.stop();
    },
    l = (e, t) => {
      try {
        s.ingest(e, t);
      } catch (e) {
        throw (c(), e);
      }
    };
  return {
    start: (c, u) => {
      if (o) throw Error(`Was started`);
      o = !0;
      let d = i();
      d || ((d = s6(t, c)), a(d));
      let [f, p] = d;
      ((s = e(f, n, r)), p && l(p, u));
    },
    stop: c,
    ingest: l,
  };
}
var o6 = `)(postMessage)}`;
function s6(e, t) {
  let [n, r] = c6(t);
  return [
    n +
      `;var onMessage = function(data) {for (var key in data) {self[key] = data[key]}onMessage = (` +
      e.toString() +
      o6,
    r,
  ];
}
function c6(e) {
  let t = {},
    n = {};
  for (let r of e) {
    let { functions: e, variables: i } = r6(r);
    ((t = Object.assign(Object.assign({}, t), e)),
      (n = Object.assign(Object.assign({}, n), i)));
  }
  return [
    Object.keys(t)
      .map((e) => e + `=` + t[e])
      .join(`;`),
    n,
  ];
}
function l6(e, t, n, r, i, a) {
  let o = !1,
    s = !1,
    c = [],
    l = () => [],
    u = () => [],
    d,
    f,
    p = (e) => u6[e],
    m = (e, t) => {
      u6[e] = t;
    },
    h = () => {
      if (!o) throw Error(`Not started`);
    },
    g = () => {
      if (o) throw Error(`Was started`);
    },
    _ = () => {
      if (s) throw Error(`Was stopped`);
    },
    v = () => {
      if (d) throw Error(`Has alias`);
    },
    y = (e) => {
      if (typeof e != `function`)
        throw TypeError(`Argument must be a function`);
    },
    b;
  if (typeof t == `string`) {
    if (((d = t), !(f = p(d)) || !f.$)) throw Error(`Not found`);
    ((b = f.$[0]), (c = f.$[1]), (l = f.$[2]), (u = f.$[3]), f.$[4]);
  } else b = t;
  y(b);
  let x,
    S = (e) => {
      (_(), g(), y(e), c.push(e));
    },
    C = () => {
      (_(), g(), S(() => [b, u, r]), (o = !0), x.start(c, void 0));
    },
    w = () => {
      ((s = !0), x.stop());
    },
    T = (e) => {
      x.ingest([Date.now(), e], l(...e));
    },
    E,
    D = Object.assign(
      {
        inputLatency: E,
        outputLatency: E,
        addDependencies(e) {
          (v(), S(e));
        },
        inputTransferList: (e) => {
          (_(), g(), v(), y(e), (l = e));
        },
        outputTransferList: (e) => {
          (_(), g(), v(), y(e), (u = e));
        },
        alias(e) {
          (_(), g(), v(), (d = e), m(d, { $: [b, c, l, u] }));
        },
        start: C,
        stop: w,
      },
      n(C, w, o, s, T, h, g, _),
    );
  return (
    (x = a6(
      e,
      (e) => {
        let t = -1,
          n = -1,
          i = r(b, (r) => {
            e([t, n, Date.now(), r], u(r));
          });
        return ([e, r]) => ((t = e), (n = Date.now()), i(r));
      },
      (e) => {
        s || i(e);
      },
      ([e, t, n, r]) => {
        s ||
          (e !== -1 && (D.inputLatency = t - e),
          (D.outputLatency = Date.now() - n),
          a(r, w));
      },
      () => {
        if (d) {
          let e = p(d);
          if (e) return e.other;
        }
      },
      (e) => {
        d && m(d, Object.assign(Object.assign({}, p(d)), { other: e }));
      },
    )),
    D
  );
}
var u6 = {};
function d6(e, t) {
  let n, r;
  return l6(
    e,
    t,
    (e, t, i, a, o, s, c, l) => ({
      call(...e) {
        if ((l(), s(), n || r)) throw Error(`Previous call not finished`);
        return new Promise((t, i) => {
          ((n = t), (r = i), o(e));
        });
      },
      callOnce(...n) {
        return (e(), this.call(...n).finally(t));
      },
    }),
    (e, t) => {
      let n = (e) => typeof e == `object` && !!e && typeof e.then == `function`;
      return (r) => {
        let i = e(...r);
        n(i) ? i.then(t) : t(i);
      };
    },
    (e) => {
      if (r) (r(e), (n = void 0), (r = void 0));
      else throw Error('`reject` callback not found');
    },
    (e, t) => {
      if (n) (n(e), (n = void 0), (r = void 0));
      else throw Error('`resolve` callback not found');
    },
  );
}
function f6(e, t, n) {
  let r = !1,
    i = !1,
    a = p6(e),
    o = new _.Worker(a, { eval: !0 })
      .on(`error`, (e) => {
        ((i = !0), t(e));
      })
      .on(`message`, (e) => {
        n(e);
      })
      .on(`exit`, (e) => {
        e && !i && !r && t(Error(`Exited with code ` + e));
      });
  return {
    stop: () => {
      ((r = !0), _.Worker.prototype.terminate.call(o));
    },
    ingest: o.postMessage.bind(o),
  };
}
function p6(e) {
  return e + `;` + m6;
}
var m6 = `var workerThreads = require("worker_threads");workerThreads.parentPort.on("message", function(data) {onMessage(data)});var postMessage = function(data, transferList) {workerThreads.parentPort.postMessage(data, transferList)};self = global`;
function h6(e) {
  return d6(f6, e);
}
function g6(e) {
  '@babel/helpers - typeof';
  return (
    (g6 =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    g6(e)
  );
}
function _6(e) {
  var t = String.fromCodePoint,
    n = Object.prototype.hasOwnProperty,
    r = /&#(\d+);|&#x([0-9a-fA-F]+);|&(\w+);/g,
    i = { amp: `&`, apos: `'`, gt: `>`, lt: `<`, quot: `"` };
  Object.keys(i).forEach(function (e) {
    i[e.toUpperCase()] = i[e];
  });
  function a(e, r, a, o) {
    return o ? (n.call(i, o) ? i[o] : `&` + o + `;`) : t(r || parseInt(a, 16));
  }
  function o(e) {
    return e.length > 3 && e.indexOf(`&`) !== -1 ? e.replace(r, a) : e;
  }
  var s = `non-whitespace outside of root node`;
  function c(e) {
    return Error(e);
  }
  function l(e) {
    return `missing namespace for prefix <` + e + `>`;
  }
  function u(e) {
    return { get: e, enumerable: !0 };
  }
  function d(e, t, n, r) {
    (n in t || (t[n] = n in e ? e[n] : null), (e[n] = r));
  }
  function f(e, t) {
    var n, r;
    for (n in t) (r = t[n]) === null ? delete e[n] : (e[n] = r);
  }
  function p(e) {
    return e + `$uri`;
  }
  function m(e) {
    var t = Object.create(null),
      n,
      r;
    for (n in e) ((r = e[n]), (t[r] = r), (t[p(r)] = n));
    return t;
  }
  function h(e, t) {
    for (
      var n = e.charCodeAt(t + 2) === 120, r = t + (n ? 3 : 2), i = r, a = 0, o;
      r < e.length;
      r++
    ) {
      if ((o = e.charCodeAt(r)) === 59)
        return (
          r !== i &&
          (a === 9 ||
            a === 10 ||
            a === 13 ||
            (a >= 32 && a <= 55295) ||
            (a >= 57344 && a <= 65533) ||
            (a >= 65536 && a <= 1114111))
        );
      if (o >= 48 && o <= 57) o -= 48;
      else if (n && o >= 65 && o <= 70) o -= 55;
      else if (n && o >= 97 && o <= 102) o -= 87;
      else return !1;
      a = a * (n ? 16 : 10) + o;
    }
    return !1;
  }
  function g(e, t) {
    for (var n = e.indexOf(`&#`, t); n !== -1;) {
      if (!h(e, n)) return n;
      n = e.indexOf(`&#`, n + 2);
    }
    return -1;
  }
  function _(e) {
    return (
      (e > 191 && e < 215) ||
      (e > 215 && e < 247) ||
      (e > 247 && e < 768) ||
      (e > 879 && e < 894) ||
      (e > 894 && e < 8192) ||
      (e > 8203 && e < 8206) ||
      (e > 8303 && e < 8592) ||
      (e > 11263 && e < 12272) ||
      (e > 12288 && e < 55296) ||
      (e > 55295 && e < 56192) ||
      (e > 63743 && e < 64976) ||
      (e > 65007 && e < 65534)
    );
  }
  function v(e) {
    return (
      _(e) ||
      e === 183 ||
      (e > 767 && e < 880) ||
      (e > 8254 && e < 8257) ||
      (e > 56319 && e < 57344)
    );
  }
  function y() {
    return { line: 0, column: 0 };
  }
  function b(e) {
    throw e;
  }
  function x(e) {
    if (!this) return new x(e);
    var t = e && e.proxy,
      n,
      r,
      i,
      a,
      h = b,
      S,
      C,
      w,
      T,
      E = y,
      D = !1,
      O = !1,
      k = ``,
      A = !1,
      j = !1,
      M = null,
      N = !1,
      P,
      F,
      ee,
      I;
    function L(e) {
      (e instanceof Error || (e = c(e)), (M = e), h(e, E));
    }
    function R(e) {
      S && (e instanceof Error || (e = c(e)), S(e, E));
    }
    ((this.on = function (e, t) {
      if (typeof t != `function`) throw c(`required args <name, cb>`);
      switch (e) {
        case `openTag`:
          r = t;
          break;
        case `text`:
          n = t;
          break;
        case `closeTag`:
          i = t;
          break;
        case `error`:
          h = t;
          break;
        case `warn`:
          S = t;
          break;
        case `cdata`:
          a = t;
          break;
        case `attention`:
          T = t;
          break;
        case `question`:
          w = t;
          break;
        case `comment`:
          C = t;
          break;
        default:
          throw c(`unsupported event: ` + e);
      }
      return this;
    }),
      (this.ns = function (e) {
        if ((e === void 0 && (e = {}), g6(e) !== `object`))
          throw c(`required args <nsMap={}>`);
        var t = Object.create(null),
          n;
        for (n in e) t[n] = e[n];
        return ((j = !0), (I = t), this);
      }));
    function z() {
      ((P = j ? [] : null),
        (F = j ? m(I) : null),
        (ee = []),
        (E = y),
        (N = !1),
        (M = null),
        (O = !1),
        (k = ``));
    }
    ((this.parse = function (e) {
      if (typeof e != `string`) throw c(`required args <xml=string>`);
      if (D) throw c(`parse during stream; call end() first`);
      return (z(), B(e), (E = y), (N = !1), M);
    }),
      (this.write = function (e) {
        if (typeof e != `string`) throw c(`required args <xml=string>`);
        return ((D ||= (z(), !0)), M || (k = B(k + e, !0) || ``), this);
      }),
      (this.end = function () {
        return (D || z(), (D = !1), M || B(k), (k = ``), (E = y), (N = !1), M);
      }),
      (this.stop = function () {
        N = !0;
      }));
    function B(e) {
      var c = arguments.length > 1 && arguments[1] !== void 0 && arguments[1],
        m = null,
        h,
        y,
        b = 0,
        x = !1,
        S = !1,
        D = 0,
        k = 0,
        M,
        z,
        B,
        V,
        te,
        ne,
        H,
        re,
        ie,
        ae,
        oe = ``,
        se = 0,
        ce;
      function le(e, t) {
        var n = e.indexOf(`:`);
        if (n === -1) return e;
        var r = F[e.substring(0, n)];
        return r
          ? t === r
            ? e.substr(n + 1)
            : r + e.substr(n)
          : (R(l(e.substring(0, n))), null);
      }
      function ue() {
        if (ce !== null) return ce;
        var e,
          t,
          n = j && F.xmlns,
          r = j && A ? [] : null,
          i = se,
          a = oe,
          s = a.length,
          c,
          l,
          u,
          f,
          g = {},
          x = new Set(),
          S,
          C,
          w;
        e: for (; i < s; i++)
          if (
            ((S = !1), !((C = a.charCodeAt(i)) === 32 || (C < 14 && C > 8)))
          ) {
            for (
              (C < 65 || C > 122 || (C > 90 && C < 97)) &&
                C !== 95 &&
                C !== 58 &&
                !(C > 127 && _(C)) &&
                (R(`illegal first char attribute name`), (S = !0)),
                w = i + 1;
              w < s;
              w++
            )
              if (
                !(
                  ((C = a.charCodeAt(w)) > 96 && C < 123) ||
                  (C > 64 && C < 91) ||
                  (C > 47 && C < 59) ||
                  C === 46 ||
                  C === 45 ||
                  C === 95 ||
                  (C > 127 && v(C))
                )
              ) {
                if (C === 32 || (C < 14 && C > 8)) {
                  (R(`missing attribute value`), (i = w));
                  continue e;
                }
                if (C === 61) break;
                (R(`illegal attribute name char`), (S = !0));
              }
            if (
              ((f = a.substring(i, w)) === `xmlns:xmlns` &&
                (R(`illegal declaration of xmlns`), (S = !0)),
              (C = a.charCodeAt(w + 1)) === 34)
            )
              (w = a.indexOf(`"`, (i = w + 2))) === -1 &&
                (w = a.indexOf(`'`, i)) !== -1 &&
                (R(`attribute value quote missmatch`), (S = !0));
            else if (C === 39)
              (w = a.indexOf(`'`, (i = w + 2))) === -1 &&
                (w = a.indexOf(`"`, i)) !== -1 &&
                (R(`attribute value quote missmatch`), (S = !0));
            else
              for (
                R(`missing attribute value quotes`), S = !0, w += 1;
                w < s &&
                !((C = a.charCodeAt(w + 1)) === 32 || (C < 14 && C > 8));
                w++
              );
            for (
              w === -1 && (R(`missing closing quotes`), (w = s), (S = !0)),
                S || (l = a.substring(i, w)),
                f === `xmlns:xml` &&
                  l !== `http://www.w3.org/XML/1998/namespace` &&
                  L(`illegal value of xmlns:xml`),
                i = w;
              w + 1 < s &&
              !((C = a.charCodeAt(w + 1)) === 32 || (C < 14 && C > 8));
              w++
            )
              i === w && (R(`illegal character after attribute end`), (S = !0));
            if (((i = w + 1), S)) continue;
            if (x.has(f)) R(`attribute <` + f + `> already defined`);
            else if ((x.add(f), !j)) g[f] = l;
            else if (A) {
              if (
                (c =
                  f === `xmlns`
                    ? `xmlns`
                    : f.charCodeAt(0) === 120 && f.substr(0, 6) === `xmlns:`
                      ? f.substr(6)
                      : null) !== null
              ) {
                if (((e = o(l)), (t = p(c)), !(u = I[e]))) {
                  if (c === `xmlns` || (t in F && F[t] !== e))
                    do u = `ns` + b++;
                    while (F[u] !== void 0);
                  else u = c;
                  I[e] = u;
                }
                (F[c] !== u &&
                  ((h ||= Object.create(null)),
                  (y = m = null),
                  d(F, h, c, u),
                  c === `xmlns` && (d(F, h, p(u), e), (n = u)),
                  d(F, h, t, e)),
                  (g[f] = l));
                continue;
              }
              r.push(f, l);
            } else (f = le(f, n)) !== null && (g[f] = l);
          }
        if (A)
          for (i = 0, s = r.length; i < s; i++)
            ((f = le(r[i++], n)), (l = r[i]), f !== null && (g[f] = l));
        return (ce = g);
      }
      for (
        E = function () {
          for (
            var t = /(\r\n|\r|\n)/g, n = 0, r = 0, i = 0, a = k, o, s;
            D >= i && !(!(o = t.exec(e)) || (a = o[0].length + o.index) > D);
          )
            ((n += 1), (i = a));
          return (
            D == -1
              ? ((r = a), (s = e.substring(k)))
              : k === 0
                ? (s = e.substring(k, D))
                : ((r = D - i),
                  (s = k == -1 ? e.substring(D) : e.substring(D, k + 1))),
            { data: s, line: n, column: r }
          );
        },
          t &&
            (ie = Object.create(
              {},
              {
                name: u(function () {
                  return H;
                }),
                originalName: u(function () {
                  return re;
                }),
                attrs: u(ue),
                ns: u(function () {
                  return (y ||= Object.assign(Object.create(null), F));
                }),
              },
            ));
        k !== -1;
      ) {
        if ((D = e.charCodeAt(k) === 60 ? k : e.indexOf(`<`, k)) === -1) {
          if (c) return e.substring(k);
          if (ee.length) return L(`unexpected end of file`);
          if (!O) return L(`missing start tag`);
          k < e.length && e.substring(k).trim() && R(s);
          return;
        }
        if (((O ||= !0), k !== D)) {
          if (ee.length) {
            if (((ae = e.substring(k, D)), (M = g(ae, 0)) !== -1))
              return ((D = k + M), L(`invalid character reference`));
            if (n && (n(ae, o, E), N)) return;
          } else if (e.substring(k, D).trim() && (R(s), N)) return;
        }
        if ((V = e.charCodeAt(D + 1)) === 33) {
          if (
            (B = e.charCodeAt(D + 2)) === 91 &&
            e.substr(D + 3, 6) === `CDATA[`
          ) {
            if ((k = e.indexOf(`]]>`, D)) === -1)
              return c ? e.substring(D) : L(`unclosed cdata`);
            if (a && (a(e.substring(D + 9, k), E), N)) return;
            k += 3;
            continue;
          }
          if (B === 45 && e.charCodeAt(D + 3) === 45) {
            if ((k = e.indexOf(`-->`, D)) === -1)
              return c ? e.substring(D) : L(`unclosed comment`);
            if (C && (C(e.substring(D + 4, k), o, E), N)) return;
            k += 3;
            continue;
          }
        }
        if (V === 63) {
          if ((k = e.indexOf(`?>`, D)) === -1)
            return c ? e.substring(D) : L(`unclosed question`);
          if (w && (w(e.substring(D, k + 2), E), N)) return;
          k += 2;
        } else {
          for (M = D + 1; ; M++) {
            if (((te = e.charCodeAt(M)), isNaN(te)))
              return c ? e.substring(D) : ((k = -1), L(`unclosed tag`));
            if (te === 34) {
              if ((B = e.indexOf(`"`, M + 1)) === -1 && c)
                return e.substring(D);
              M = B === -1 ? M : B;
            } else if (te === 39) {
              if ((B = e.indexOf(`'`, M + 1)) === -1 && c)
                return e.substring(D);
              M = B === -1 ? M : B;
            } else if (te === 62) {
              k = M;
              break;
            }
          }
          if (V === 33) {
            if (T && (T(e.substring(D, k + 1), o, E), N)) return;
            k += 1;
          } else {
            if (((ce = {}), V === 47)) {
              if (((x = !1), (S = !0), !ee.length))
                return L(`missing open tag`);
              if (
                ((M = H = ee.pop()),
                (B = D + 2 + M.length),
                e.substring(D + 2, B) !== M)
              )
                return L(`closing tag mismatch`);
              for (; B < k; B++)
                if (!((V = e.charCodeAt(B)) === 32 || (V > 8 && V < 14)))
                  return L(`close tag`);
            } else {
              if (
                (e.charCodeAt(k - 1) === 47
                  ? ((M = H = e.substring(D + 1, k - 1)), (S = x = !0))
                  : ((M = H = e.substring(D + 1, k)), (x = !0), (S = !1)),
                !(
                  (V > 96 && V < 123) ||
                  (V > 64 && V < 91) ||
                  V === 95 ||
                  V === 58 ||
                  (V > 127 && _(V))
                ))
              )
                return L(`illegal first char nodeName`);
              for (B = 1, z = M.length; B < z; B++)
                if (
                  !(
                    ((V = M.charCodeAt(B)) > 96 && V < 123) ||
                    (V > 64 && V < 91) ||
                    (V > 47 && V < 59) ||
                    V === 45 ||
                    V === 95 ||
                    V == 46 ||
                    (V > 127 && v(V))
                  )
                ) {
                  if (V === 32 || (V < 14 && V > 8)) {
                    ((H = M.substring(0, B)), (ce = null));
                    break;
                  }
                  return L(`invalid nodeName`);
                }
              if ((z = g(M, B)) !== -1)
                return ((D += z + 1), L(`invalid character reference`));
              S || ee.push(H);
            }
            if (j) {
              (x &&
                ((h = null),
                ce === null &&
                  (A = M.indexOf(`xmlns`, B) !== -1) &&
                  ((se = B), (oe = M), ue(), (A = !1)),
                S || P.push(h)),
                (re = H),
                m === null && (m = Object.create(null)));
              var U = m[H];
              if (U !== void 0) H = U;
              else {
                if ((V = H.indexOf(`:`)) !== -1) {
                  if (!(ne = F[H.substring(0, V)]))
                    return L(`missing namespace on <` + re + `>`);
                  H = H.substr(V + 1);
                } else ne = F.xmlns;
                (ne && (H = ne + `:` + H), (m[re] = H));
              }
            }
            if (
              x &&
              ((se = B),
              (oe = M),
              r && (t ? r(ie, o, S, E) : r(H, ue, o, S, E), N))
            )
              return;
            if (S) {
              if (i && (i(t ? ie : H, o, x, E), N)) return;
              j && (x || (h = P.pop()), h && (f(F, h), (y = m = h = null)));
            }
            k += 1;
          }
        }
      }
    }
  }
  return new x(e);
}
function v6(e, t, n, r) {
  var i = !1,
    a = function () {
      if (i) throw Error(`Errored`);
    },
    o,
    s = new _6();
  return {
    promise: new Promise(function (a, c) {
      ((o = a),
        s.on(`error`, function (e) {
          throw ((i = !0), e);
        }),
        s.on(`text`, function (t, n) {
          r && r(n(t), e);
        }),
        s.on(`openTag`, function (n, r, i, a, o) {
          if (t) {
            var s = r();
            for (var c in s) s[y6(c, !0)] = i(s[c]);
            t(y6(n), s, e);
          }
        }),
        s.on(`closeTag`, function (t) {
          n && n(y6(t), e);
        }));
    }),
    write: function (e) {
      (a(), s.write(e));
    },
    end: function () {
      (a(), s.end(), o());
    },
  };
}
function y6(e, t) {
  for (var n = 0; n < e.length;) {
    if (e[n] === `:` && !(t && n === 5 && e.slice(0, 5) === `xmlns`))
      return e.slice(n + 1);
    n++;
  }
  return e;
}
function b6(e) {
  '@babel/helpers - typeof';
  return (
    (b6 =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    b6(e)
  );
}
function x6(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, C6(r.key), r));
  }
}
function S6(e, t, n) {
  return (
    t && x6(e.prototype, t),
    n && x6(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function C6(e) {
  var t = w6(e, `string`);
  return b6(t) === `symbol` ? t : String(t);
}
function w6(e, t) {
  if (b6(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (b6(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function T6(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function E6(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && sb(e, t));
}
function eb(e) {
  var t = ab();
  return function () {
    var n = cb(e),
      r;
    if (t) {
      var i = cb(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return tb(this, r);
  };
}
function tb(e, t) {
  if (t && (b6(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return nb(e);
}
function nb(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function rb(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (rb = function (e) {
      if (e === null || !ob(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return ib(e, arguments, cb(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        sb(n, e)
      );
    }),
    rb(e)
  );
}
function ib(e, t, n) {
  return (ib = ab()
    ? Reflect.construct.bind()
    : function (e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r))();
        return (n && sb(i, n.prototype), i);
      }).apply(null, arguments);
}
function ab() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function ob(e) {
  return Function.toString.call(e).indexOf(`[native code]`) !== -1;
}
function sb(e, t) {
  return (
    (sb = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    sb(e, t)
  );
}
function cb(e) {
  return (
    (cb = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    cb(e)
  );
}
var lb = (function (e) {
  E6(n, e);
  var t = eb(n);
  function n(e) {
    var r;
    return (
      T6(this, n),
      (r = t.call(this, e)),
      (r.name = `InvalidSpreadsheetError`),
      r
    );
  }
  return S6(n);
})(rb(Error));
function ub(e, t, n, r, i, a) {
  var o = v6(t, n, r, i);
  return (
    a
      ? (function (e, t, n) {
          for (
            var r = 65536,
              i = 0,
              a = r,
              o = function () {
                i++;
                var o = Date.now();
                if (t.length > a) {
                  (e.write(t.slice(0, a)), n && n(!1), (t = t.slice(a)));
                  var s = Date.now() - o;
                  return (
                    s < 3.5 ? (a *= 2) : s > 7 && a >= 2 * r && (a /= 2), !0
                  );
                }
                return (e.write(t), e.end(), n && n(!0), !1);
              };
            o();
          );
        })(o, e, a)
      : (o.write(e), o.end()),
    o.promise.then(
      function (e) {
        return e;
      },
      function (e) {
        var t = new lb(e.message);
        throw ((t.stack = e.stack), (t.cause = e), t);
      },
    )
  );
}
var db = class extends Error {
  constructor(e, t) {
    (super(t || e), (this.code = e));
  }
};
function fb(e) {
  let t = new db(e.code, e.message);
  return (
    e.stack && (t.stack = e.stack),
    Error.captureStackTrace(t, fb),
    (t.cause = e),
    t
  );
}
var pb = `function`,
  mb = function () {
    this.buffer = Buffer.from(``);
    let e = this;
    e.on(`finish`, function () {
      ((e.finished = !0), e.emit(`chunk`, !1));
    });
  },
  hb = function (e, t, n) {
    ((this.buffer = Buffer.concat([this.buffer, e])),
      (this.cb = n),
      this.emit(`chunk`));
  },
  gb = function (e, t) {
    let n = new y.PassThrough(),
      r,
      i = this;
    function a() {
      if (typeof i.cb === pb) {
        let e = i.cb;
        return ((i.cb = void 0), e());
      }
    }
    function o() {
      let s;
      if (i.buffer && i.buffer.length) {
        if (typeof e == `number`)
          ((s = i.buffer.slice(0, e)),
            (i.buffer = i.buffer.slice(e)),
            (e -= s.length),
            (r ||= !e));
        else {
          let n = i.buffer.indexOf(e);
          if (n !== -1)
            ((i.match = n),
              t && (n += e.length),
              (s = i.buffer.slice(0, n)),
              (i.buffer = i.buffer.slice(n)),
              (r = !0));
          else {
            let t = i.buffer.length - e.length;
            t <= 0
              ? a()
              : ((s = i.buffer.slice(0, t)), (i.buffer = i.buffer.slice(t)));
          }
        }
        s &&
          n.write(s, function () {
            (i.buffer.length === 0 ||
              (e.length && i.buffer.length <= e.length)) &&
              a();
          });
      }
      r
        ? (i.removeListener(`chunk`, o), n.end())
        : i.finished &&
          (i.removeListener(`chunk`, o), i.emit(`error`, new db(`FILE_ENDED`)));
    }
    return (i.on(`chunk`, o), o(), n);
  },
  _b = function (e, t) {
    if (e === 0) return Promise.resolve(``);
    if (!isNaN(e) && this.buffer.length > e) {
      let t = this.buffer.slice(0, e);
      return ((this.buffer = this.buffer.slice(e)), Promise.resolve(t));
    }
    let n = Buffer.from(``),
      r = this,
      i = new y.Transform({
        transform: function (e, t, r) {
          ((n = Buffer.concat([n, e])), r());
        },
      }),
      a,
      o;
    return new Promise(function (s, c) {
      if (
        ((a = c),
        (o = function (e) {
          ((r.__emittedError = e), c(e));
        }),
        r.finished)
      )
        return c(new db(`FILE_ENDED`));
      (r.once(`error`, o),
        r
          .stream(e, t)
          .on(`error`, c)
          .pipe(i)
          .on(`finish`, function () {
            s(n);
          })
          .on(`error`, c));
    }).finally(function () {
      (r.removeListener(`error`, a), r.removeListener(`error`, o));
    });
  },
  vb = class extends y.Duplex {
    constructor() {
      (super({ decodeStrings: !1, objectMode: !0 }), mb.call(this));
    }
    _write(e, t, n) {
      return hb.call(this, e, t, n);
    }
    stream(e, t) {
      return gb.call(this, e, t);
    }
    pull(e, t) {
      return _b.call(this, e, t);
    }
    _read() {}
  },
  yb = class extends y.Transform {
    _transform(e, t, n) {
      n();
    }
  };
function bb(e) {
  return new Promise(function (t, n) {
    let r = [],
      i = new y.Transform({
        transform: function (e, t, n) {
          (r.push(e), n());
        },
      })
        .on(`finish`, function () {
          t(Buffer.concat(r));
        })
        .on(`error`, n);
    e.on(`error`, n).pipe(i);
  });
}
function xb(e, t, n) {
  let r;
  switch (n) {
    case 1:
      r = e.readUInt8(t);
      break;
    case 2:
      r = e.readUInt16LE(t);
      break;
    case 4:
      r = e.readUInt32LE(t);
      break;
    case 8:
      r = Number(e.readBigUInt64LE(t));
      break;
    default:
      throw Error(`Unsupported UInt LE size!`);
  }
  return r;
}
function Sb(e, t) {
  let n = {},
    r = 0;
  for (let [i, a] of t)
    ((n[i] = e.length >= r + a ? xb(e, r, a) : null), (r += a));
  return n;
}
function Cb(e, t) {
  let n;
  for (; !n && e && e.length;) {
    let r = Sb(e, [
      [`signature`, 2],
      [`partSize`, 2],
    ]);
    if (r.signature === 1) {
      let r = [];
      (t.uncompressedSize === 0xffffffff && r.push([`uncompressedSize`, 8]),
        t.compressedSize === 0xffffffff && r.push([`compressedSize`, 8]),
        t.offsetToLocalFileHeader === 0xffffffff &&
          r.push([`offsetToLocalFileHeader`, 8]),
        (n = Sb(e.slice(4), r)));
    } else e = e.slice(r.partSize + 4);
  }
  return (
    (n ||= {}),
    t.compressedSize === 0xffffffff && (t.compressedSize = n.compressedSize),
    t.uncompressedSize === 0xffffffff &&
      (t.uncompressedSize = n.uncompressedSize),
    t.offsetToLocalFileHeader === 0xffffffff &&
      (t.offsetToLocalFileHeader = n.offsetToLocalFileHeader),
    n
  );
}
function wb(e, t) {
  let n = e & 31,
    r = (e >> 5) & 15,
    i = ((e >> 9) & 127) + 1980,
    a = t ? (t & 31) * 2 : 0,
    o = t ? (t >> 5) & 63 : 0,
    s = t ? t >> 11 : 0;
  return new Date(Date.UTC(i, r - 1, n, s, o, a));
}
var Tb = Buffer.alloc(4);
Tb.writeUInt32LE(0x6054b50, 0);
function Eb(e) {
  return new c8(e);
}
var e8 = function (e) {
    this._opts = e;
    let t = this;
    (t.on(`finish`, function () {
      (t.emit(`end`), t.emit(`close`));
    }),
      t._readRecord().catch(function (e) {
        (t.__emittedError && t.__emittedError === e) || t.emit(`error`, e);
      }));
  },
  t8 = function () {
    let e = this;
    return e
      .pull(4)
      .then(function (t) {
        if (t.length === 0) return;
        let n = t.readUInt32LE(0);
        if (n === 875721283) return e._readCrxHeader();
        if (n === 67324752) return e._readFile();
        if (n === 33639248)
          return ((e.reachedCD = !0), e._readCentralDirectoryFileHeader());
        if (n === 0x6054b50) return e._readEndOfCentralDirectoryRecord();
        if (e.reachedCD)
          return e.pull(Tb, !0).then(function () {
            return e._readEndOfCentralDirectoryRecord();
          });
        e.emit(
          `error`,
          new db(`INVALID_SIGNATURE`, `invalid signature: 0x` + n.toString(16)),
        );
      })
      .then(function (t) {
        if (t) return e._readRecord();
      });
  },
  n8 = function () {
    let e = this;
    return e
      .pull(12)
      .then(function (t) {
        return (
          (e.crxHeader = Sb(t, [
            [`version`, 4],
            [`pubKeyLength`, 4],
            [`signatureLength`, 4],
          ])),
          e.pull(e.crxHeader.pubKeyLength + e.crxHeader.signatureLength)
        );
      })
      .then(function (t) {
        return (
          (e.crxHeader.publicKey = t.slice(0, e.crxHeader.pubKeyLength)),
          (e.crxHeader.signature = t.slice(e.crxHeader.pubKeyLength)),
          e.emit(`crx-header`, e.crxHeader),
          !0
        );
      });
  },
  r8 = function () {
    let e = this;
    return e.pull(26).then(function (t) {
      let n = Sb(t, [
        [`versionsNeededToExtract`, 2],
        [`flags`, 2],
        [`compressionMethod`, 2],
        [`lastModifiedTime`, 2],
        [`lastModifiedDate`, 2],
        [`crc32`, 4],
        [`compressedSize`, 4],
        [`uncompressedSize`, 4],
        [`fileNameLength`, 2],
        [`extraFieldLength`, 2],
      ]);
      return (
        (n.lastModifiedDateTime = wb(n.lastModifiedDate, n.lastModifiedTime)),
        e.crxHeader && (n.crxHeader = e.crxHeader),
        e.pull(n.fileNameLength).then(function (t) {
          let r = t.toString(`utf8`),
            i = new y.PassThrough(),
            a = !1;
          return (
            (i.autodrain = function () {
              a = !0;
              let e = i.pipe(new yb());
              return (
                (e.promise = function () {
                  return new Promise(function (t, n) {
                    (e.on(`finish`, t), e.on(`error`, n));
                  });
                }),
                e
              );
            }),
            (i.buffer = function () {
              return bb(i);
            }),
            (i.path = r),
            (i.props = {}),
            (i.props.path = r),
            (i.props.pathBuffer = t),
            (i.props.flags = { isUnicode: !!(n.flags & 2048) }),
            (i.type =
              n.uncompressedSize === 0 && /[/\\]$/.test(r)
                ? `Directory`
                : `File`),
            e._opts.verbose &&
              (i.type === `Directory`
                ? console.log(`   creating:`, r)
                : i.type === `File` &&
                  (n.compressionMethod === 0
                    ? console.log(` extracting:`, r)
                    : console.log(`  inflating:`, r))),
            e.pull(n.extraFieldLength).then(function (t) {
              let o = Cb(t, n);
              ((i.vars = n),
                (i.extra = o),
                e._opts.forceStream
                  ? e.push(i)
                  : (e.emit(`entry`, i),
                    (e._readableState.pipesCount ||
                      (e._readableState.pipes &&
                        e._readableState.pipes.length)) &&
                      e.push(i)),
                e._opts.verbose &&
                  console.log({ filename: r, vars: n, extra: o }));
              let s = !(n.flags & 8) || n.compressedSize > 0,
                c;
              i.__autodraining = a;
              let l =
                n.compressionMethod && !a
                  ? v.default.createInflateRaw()
                  : (0, y.PassThrough)();
              return (
                s
                  ? ((i.size = n.uncompressedSize), (c = n.compressedSize))
                  : (c = Buffer.alloc(4)).writeUInt32LE(0x8074b50, 0),
                new Promise(function (t, n) {
                  (0, y.pipeline)(e.stream(c), l, i, function (r) {
                    return r
                      ? (r.code === `Z_DATA_ERROR` && (r = fb(r)), n(r))
                      : s
                        ? t(s)
                        : e._processDataDescriptor(i).then(t).catch(n);
                  });
                })
              );
            })
          );
        })
      );
    });
  },
  i8 = function (e) {
    return this.pull(16).then(function (t) {
      return (
        (e.size = Sb(t, [
          [`dataDescriptorSignature`, 4],
          [`crc32`, 4],
          [`compressedSize`, 4],
          [`uncompressedSize`, 4],
        ]).uncompressedSize),
        !0
      );
    });
  },
  a8 = function () {
    let e = this;
    return e.pull(42).then(function (t) {
      let n = Sb(t, [
        [`versionMadeBy`, 2],
        [`versionsNeededToExtract`, 2],
        [`flags`, 2],
        [`compressionMethod`, 2],
        [`lastModifiedTime`, 2],
        [`lastModifiedDate`, 2],
        [`crc32`, 4],
        [`compressedSize`, 4],
        [`uncompressedSize`, 4],
        [`fileNameLength`, 2],
        [`extraFieldLength`, 2],
        [`fileCommentLength`, 2],
        [`diskNumber`, 2],
        [`internalFileAttributes`, 2],
        [`externalFileAttributes`, 4],
        [`offsetToLocalFileHeader`, 4],
      ]);
      return e
        .pull(n.fileNameLength)
        .then(function (t) {
          return (
            (n.fileName = t.toString(`utf8`)), e.pull(n.extraFieldLength)
          );
        })
        .then(function () {
          return e.pull(n.fileCommentLength);
        })
        .then(function () {
          return !0;
        });
    });
  },
  o8 = function () {
    let e = this;
    return e.pull(18).then(function (t) {
      let n = Sb(t, [
        [`diskNumber`, 2],
        [`diskStart`, 2],
        [`numberOfRecordsOnDisk`, 2],
        [`numberOfRecords`, 2],
        [`sizeOfCentralDirectory`, 4],
        [`offsetToStartOfCentralDirectory`, 4],
        [`commentLength`, 2],
      ]);
      return e.pull(n.commentLength).then(function () {
        (e.end(), e.push(null));
      });
    });
  },
  s8 = function () {
    let e = this;
    return new Promise(function (t, n) {
      (e.on(`finish`, t), e.on(`error`, n));
    });
  },
  c8 = class extends vb {
    constructor(e = { verbose: !1 }) {
      (super(e), e8.call(this, e));
    }
    _readRecord() {
      return t8.call(this);
    }
    _readCrxHeader() {
      return n8.call(this);
    }
    _readFile() {
      return r8.call(this);
    }
    _processDataDescriptor(e) {
      return i8.call(this, e);
    }
    _readCentralDirectoryFileHeader() {
      return a8.call(this);
    }
    _readEndOfCentralDirectoryRecord() {
      return o8.call(this);
    }
    promise() {
      return s8.call(this);
    }
  },
  l8 = s((e, t) => {
    var n = require('constants'),
      r = process.cwd,
      i = null,
      a = process.env.GRACEFUL_FS_PLATFORM || process.platform;
    process.cwd = function () {
      return (i ||= r.call(process));
    };
    try {
      process.cwd();
    } catch {}
    if (typeof process.chdir == `function`) {
      var o = process.chdir;
      ((process.chdir = function (e) {
        ((i = null), o.call(process, e));
      }),
        Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, o));
    }
    t.exports = function (e) {
      (n.hasOwnProperty(`O_SYMLINK`) &&
        process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) &&
        (function (e) {
          ((e.lchmod = function (t, r, i) {
            e.open(t, n.O_WRONLY | n.O_SYMLINK, r, function (t, n) {
              t
                ? i && i(t)
                : e.fchmod(n, r, function (t) {
                    e.close(n, function (e) {
                      i && i(t || e);
                    });
                  });
            });
          }),
            (e.lchmodSync = function (t, r) {
              var i = e.openSync(t, n.O_WRONLY | n.O_SYMLINK, r),
                a = !0,
                o;
              try {
                ((o = e.fchmodSync(i, r)), (a = !1));
              } finally {
                if (a)
                  try {
                    e.closeSync(i);
                  } catch {}
                else e.closeSync(i);
              }
              return o;
            }));
        })(e),
        e.lutimes ||
          (function (e) {
            n.hasOwnProperty(`O_SYMLINK`) && e.futimes
              ? ((e.lutimes = function (t, r, i, a) {
                  e.open(t, n.O_SYMLINK, function (t, n) {
                    t
                      ? a && a(t)
                      : e.futimes(n, r, i, function (t) {
                          e.close(n, function (e) {
                            a && a(t || e);
                          });
                        });
                  });
                }),
                (e.lutimesSync = function (t, r, i) {
                  var a = e.openSync(t, n.O_SYMLINK),
                    o,
                    s = !0;
                  try {
                    ((o = e.futimesSync(a, r, i)), (s = !1));
                  } finally {
                    if (s)
                      try {
                        e.closeSync(a);
                      } catch {}
                    else e.closeSync(a);
                  }
                  return o;
                }))
              : e.futimes &&
                ((e.lutimes = function (e, t, n, r) {
                  r && process.nextTick(r);
                }),
                (e.lutimesSync = function () {}));
          })(e),
        (e.chown = i(e.chown)),
        (e.fchown = i(e.fchown)),
        (e.lchown = i(e.lchown)),
        (e.chmod = t(e.chmod)),
        (e.fchmod = t(e.fchmod)),
        (e.lchmod = t(e.lchmod)),
        (e.chownSync = o(e.chownSync)),
        (e.fchownSync = o(e.fchownSync)),
        (e.lchownSync = o(e.lchownSync)),
        (e.chmodSync = r(e.chmodSync)),
        (e.fchmodSync = r(e.fchmodSync)),
        (e.lchmodSync = r(e.lchmodSync)),
        (e.stat = s(e.stat)),
        (e.fstat = s(e.fstat)),
        (e.lstat = s(e.lstat)),
        (e.statSync = c(e.statSync)),
        (e.fstatSync = c(e.fstatSync)),
        (e.lstatSync = c(e.lstatSync)),
        e.chmod &&
          !e.lchmod &&
          ((e.lchmod = function (e, t, n) {
            n && process.nextTick(n);
          }),
          (e.lchmodSync = function () {})),
        e.chown &&
          !e.lchown &&
          ((e.lchown = function (e, t, n, r) {
            r && process.nextTick(r);
          }),
          (e.lchownSync = function () {})),
        a === `win32` &&
          (e.rename =
            typeof e.rename == `function`
              ? (function (t) {
                  function n(n, r, i) {
                    var a = Date.now(),
                      o = 0;
                    t(n, r, function s(c) {
                      c &&
                      (c.code === `EACCES` ||
                        c.code === `EPERM` ||
                        c.code === `EBUSY`) &&
                      Date.now() - a < 6e4
                        ? (setTimeout(function () {
                            e.stat(r, function (e, a) {
                              e && e.code === `ENOENT` ? t(n, r, s) : i(c);
                            });
                          }, o),
                          o < 100 && (o += 10))
                        : i && i(c);
                    });
                  }
                  return (
                    Object.setPrototypeOf && Object.setPrototypeOf(n, t), n
                  );
                })(e.rename)
              : e.rename),
        (e.read =
          typeof e.read == `function`
            ? (function (t) {
                function n(n, r, i, a, o, s) {
                  var c;
                  if (s && typeof s == `function`) {
                    var l = 0;
                    c = function (u, d, f) {
                      if (u && u.code === `EAGAIN` && l < 10)
                        return (l++, t.call(e, n, r, i, a, o, c));
                      s.apply(this, arguments);
                    };
                  }
                  return t.call(e, n, r, i, a, o, c);
                }
                return (
                  Object.setPrototypeOf && Object.setPrototypeOf(n, t), n
                );
              })(e.read)
            : e.read),
        (e.readSync =
          typeof e.readSync == `function`
            ? (function (t) {
                return function (n, r, i, a, o) {
                  for (var s = 0; ;)
                    try {
                      return t.call(e, n, r, i, a, o);
                    } catch (e) {
                      if (e.code === `EAGAIN` && s < 10) {
                        s++;
                        continue;
                      }
                      throw e;
                    }
                };
              })(e.readSync)
            : e.readSync));
      function t(t) {
        return (
          t &&
          function (n, r, i) {
            return t.call(e, n, r, function (e) {
              (l(e) && (e = null), i && i.apply(this, arguments));
            });
          }
        );
      }
      function r(t) {
        return (
          t &&
          function (n, r) {
            try {
              return t.call(e, n, r);
            } catch (e) {
              if (!l(e)) throw e;
            }
          }
        );
      }
      function i(t) {
        return (
          t &&
          function (n, r, i, a) {
            return t.call(e, n, r, i, function (e) {
              (l(e) && (e = null), a && a.apply(this, arguments));
            });
          }
        );
      }
      function o(t) {
        return (
          t &&
          function (n, r, i) {
            try {
              return t.call(e, n, r, i);
            } catch (e) {
              if (!l(e)) throw e;
            }
          }
        );
      }
      function s(t) {
        return (
          t &&
          function (n, r, i) {
            typeof r == `function` && ((i = r), (r = null));
            function a(e, t) {
              (t &&
                (t.uid < 0 && (t.uid += 4294967296),
                t.gid < 0 && (t.gid += 4294967296)),
                i && i.apply(this, arguments));
            }
            return r ? t.call(e, n, r, a) : t.call(e, n, a);
          }
        );
      }
      function c(t) {
        return (
          t &&
          function (n, r) {
            var i = r ? t.call(e, n, r) : t.call(e, n);
            return (
              i &&
                (i.uid < 0 && (i.uid += 4294967296),
                i.gid < 0 && (i.gid += 4294967296)),
              i
            );
          }
        );
      }
      function l(e) {
        return !(
          e &&
          e.code !== `ENOSYS` &&
          ((process.getuid && process.getuid() === 0) ||
            (e.code !== `EINVAL` && e.code !== `EPERM`))
        );
      }
    };
  }),
  u8 = s((e, t) => {
    var n = require('stream').Stream;
    t.exports = function (e) {
      return { ReadStream: t, WriteStream: r };
      function t(r, i) {
        if (!(this instanceof t)) return new t(r, i);
        n.call(this);
        var a = this;
        ((this.path = r),
          (this.fd = null),
          (this.readable = !0),
          (this.paused = !1),
          (this.flags = `r`),
          (this.mode = 438),
          (this.bufferSize = 65536),
          (i ||= {}));
        for (var o = Object.keys(i), s = 0, c = o.length; s < c; s++) {
          var l = o[s];
          this[l] = i[l];
        }
        if (
          (this.encoding && this.setEncoding(this.encoding),
          this.start !== void 0)
        ) {
          if (typeof this.start != `number`)
            throw TypeError(`start must be a Number`);
          if (this.end === void 0) this.end = 1 / 0;
          else if (typeof this.end != `number`)
            throw TypeError(`end must be a Number`);
          if (this.start > this.end) throw Error(`start must be <= end`);
          this.pos = this.start;
        }
        this.fd === null
          ? e.open(this.path, this.flags, this.mode, function (e, t) {
              e
                ? (a.emit(`error`, e), (a.readable = !1))
                : ((a.fd = t), a.emit(`open`, t), a._read());
            })
          : process.nextTick(function () {
              a._read();
            });
      }
      function r(t, i) {
        if (!(this instanceof r)) return new r(t, i);
        (n.call(this),
          (this.path = t),
          (this.fd = null),
          (this.writable = !0),
          (this.flags = `w`),
          (this.encoding = `binary`),
          (this.mode = 438),
          (this.bytesWritten = 0),
          (i ||= {}));
        for (var a = Object.keys(i), o = 0, s = a.length; o < s; o++) {
          var c = a[o];
          this[c] = i[c];
        }
        if (this.start !== void 0) {
          if (typeof this.start != `number`)
            throw TypeError(`start must be a Number`);
          if (this.start < 0) throw Error(`start must be >= zero`);
          this.pos = this.start;
        }
        ((this.busy = !1),
          (this._queue = []),
          this.fd === null &&
            ((this._open = e.open),
            this._queue.push([
              this._open,
              this.path,
              this.flags,
              this.mode,
              void 0,
            ]),
            this.flush()));
      }
    };
  }),
  d8 = s((e, t) => {
    t.exports = function (e) {
      if (typeof e != `object` || !e) return e;
      if (e instanceof Object) var t = { __proto__: n(e) };
      else var t = Object.create(null);
      return (
        Object.getOwnPropertyNames(e).forEach(function (n) {
          Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
        }),
        t
      );
    };
    var n =
      Object.getPrototypeOf ||
      function (e) {
        return e.__proto__;
      };
  }),
  f8 = s((e, t) => {
    var n = require('fs'),
      r = l8(),
      i = u8(),
      a = d8(),
      o = require('util'),
      s,
      c;
    typeof Symbol == `function` && typeof Symbol.for == `function`
      ? ((s = Symbol.for(`graceful-fs.queue`)),
        (c = Symbol.for(`graceful-fs.previous`)))
      : ((s = `___graceful-fs.queue`), (c = `___graceful-fs.previous`));
    function l(e, t) {
      Object.defineProperty(e, s, {
        get: function () {
          return t;
        },
      });
    }
    var u = function () {};
    (o.debuglog
      ? (u = o.debuglog(`gfs4`))
      : /\bgfs4\b/i.test(process.env.NODE_DEBUG || ``) &&
        (u = function () {
          var e = o.format.apply(o, arguments);
          ((e =
            `GFS4: ` +
            e.split(/\n/).join(`
GFS4: `)),
            console.error(e));
        }),
      n[s] ||
        (l(n, global[s] || []),
        (n.close = (function (e) {
          function t(t, r) {
            return e.call(n, t, function (e) {
              (e || m(), typeof r == `function` && r.apply(this, arguments));
            });
          }
          return (Object.defineProperty(t, c, { value: e }), t);
        })(n.close)),
        (n.closeSync = (function (e) {
          function t(t) {
            (e.apply(n, arguments), m());
          }
          return (Object.defineProperty(t, c, { value: e }), t);
        })(n.closeSync)),
        /\bgfs4\b/i.test(process.env.NODE_DEBUG || ``) &&
          process.on(`exit`, function () {
            (u(n[s]), require('assert').equal(n[s].length, 0));
          })),
      global[s] || l(global, n[s]),
      (t.exports = d(a(n))),
      process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH &&
        !n.__patched &&
        ((t.exports = d(n)), (n.__patched = !0)));
    function d(e) {
      (r(e),
        (e.gracefulify = d),
        (e.createReadStream = function (t, n) {
          return new e.ReadStream(t, n);
        }),
        (e.createWriteStream = function (t, n) {
          return new e.WriteStream(t, n);
        }));
      var t = e.readFile;
      e.readFile = function (e, n, r) {
        return (typeof n == `function` && ((r = n), (n = null)), i(e, n, r));
        function i(e, n, r, a) {
          return t(e, n, function (t) {
            t && (t.code === `EMFILE` || t.code === `ENFILE`)
              ? f([i, [e, n, r], t, a || Date.now(), Date.now()])
              : typeof r == `function` && r.apply(this, arguments);
          });
        }
      };
      var n = e.writeFile;
      e.writeFile = function (e, t, r, i) {
        return (typeof r == `function` && ((i = r), (r = null)), a(e, t, r, i));
        function a(e, t, r, i, o) {
          return n(e, t, r, function (n) {
            n && (n.code === `EMFILE` || n.code === `ENFILE`)
              ? f([a, [e, t, r, i], n, o || Date.now(), Date.now()])
              : typeof i == `function` && i.apply(this, arguments);
          });
        }
      };
      var a = e.appendFile;
      a &&
        (e.appendFile = function (e, t, n, r) {
          return (
            typeof n == `function` && ((r = n), (n = null)), i(e, t, n, r)
          );
          function i(e, t, n, r, o) {
            return a(e, t, n, function (a) {
              a && (a.code === `EMFILE` || a.code === `ENFILE`)
                ? f([i, [e, t, n, r], a, o || Date.now(), Date.now()])
                : typeof r == `function` && r.apply(this, arguments);
            });
          }
        });
      var o = e.copyFile;
      o &&
        (e.copyFile = function (e, t, n, r) {
          return (typeof n == `function` && ((r = n), (n = 0)), i(e, t, n, r));
          function i(e, t, n, r, a) {
            return o(e, t, n, function (o) {
              o && (o.code === `EMFILE` || o.code === `ENFILE`)
                ? f([i, [e, t, n, r], o, a || Date.now(), Date.now()])
                : typeof r == `function` && r.apply(this, arguments);
            });
          }
        });
      var s = e.readdir;
      e.readdir = function (e, t, n) {
        typeof t == `function` && ((n = t), (t = null));
        var r = c.test(process.version)
          ? function (e, t, n, r) {
              return s(e, i(e, t, n, r));
            }
          : function (e, t, n, r) {
              return s(e, t, i(e, t, n, r));
            };
        return r(e, t, n);
        function i(e, t, n, i) {
          return function (a, o) {
            a && (a.code === `EMFILE` || a.code === `ENFILE`)
              ? f([r, [e, t, n], a, i || Date.now(), Date.now()])
              : (o && o.sort && o.sort(),
                typeof n == `function` && n.call(this, a, o));
          };
        }
      };
      var c = /^v[0-5]\./;
      if (process.version.substr(0, 4) === `v0.8`) {
        var l = i(e);
        ((g = l.ReadStream), (_ = l.WriteStream));
      }
      var u = e.ReadStream;
      u &&
        ((g.prototype = Object.create(u.prototype)),
        (g.prototype.open = function () {
          var e = this;
          y(e.path, e.flags, e.mode, function (t, n) {
            t
              ? (e.autoClose && e.destroy(), e.emit(`error`, t))
              : ((e.fd = n), e.emit(`open`, n), e.read());
          });
        }));
      var p = e.WriteStream;
      (p &&
        ((_.prototype = Object.create(p.prototype)),
        (_.prototype.open = function () {
          var e = this;
          y(e.path, e.flags, e.mode, function (t, n) {
            t
              ? (e.destroy(), e.emit(`error`, t))
              : ((e.fd = n), e.emit(`open`, n));
          });
        })),
        Object.defineProperty(e, 'ReadStream', {
          get: function () {
            return g;
          },
          set: function (e) {
            g = e;
          },
          enumerable: !0,
          configurable: !0,
        }),
        Object.defineProperty(e, 'WriteStream', {
          get: function () {
            return _;
          },
          set: function (e) {
            _ = e;
          },
          enumerable: !0,
          configurable: !0,
        }));
      var m = g;
      Object.defineProperty(e, 'FileReadStream', {
        get: function () {
          return m;
        },
        set: function (e) {
          m = e;
        },
        enumerable: !0,
        configurable: !0,
      });
      var h = _;
      Object.defineProperty(e, 'FileWriteStream', {
        get: function () {
          return h;
        },
        set: function (e) {
          h = e;
        },
        enumerable: !0,
        configurable: !0,
      });
      function g(e, t) {
        return this instanceof g
          ? (u.apply(this, arguments), this)
          : g.apply(Object.create(g.prototype), arguments);
      }
      function _(e, t) {
        return this instanceof _
          ? (p.apply(this, arguments), this)
          : _.apply(Object.create(_.prototype), arguments);
      }
      var v = e.open;
      e.open = y;
      function y(e, t, n, r) {
        return (typeof n == `function` && ((r = n), (n = null)), i(e, t, n, r));
        function i(e, t, n, r, a) {
          return v(e, t, n, function (o, s) {
            o && (o.code === `EMFILE` || o.code === `ENFILE`)
              ? f([i, [e, t, n, r], o, a || Date.now(), Date.now()])
              : typeof r == `function` && r.apply(this, arguments);
          });
        }
      }
      return e;
    }
    function f(e) {
      (u(`ENQUEUE`, e[0].name, e[1]), n[s].push(e), h());
    }
    var p;
    function m() {
      for (var e = Date.now(), t = 0; t < n[s].length; ++t)
        n[s][t].length > 2 && ((n[s][t][3] = e), (n[s][t][4] = e));
      h();
    }
    function h() {
      if ((clearTimeout(p), (p = void 0), n[s].length !== 0)) {
        var e = n[s].shift(),
          t = e[0],
          r = e[1],
          i = e[2],
          a = e[3],
          o = e[4];
        if (a === void 0) (u(`RETRY`, t.name, r), t.apply(null, r));
        else if (Date.now() - a >= 6e4) {
          u(`TIMEOUT`, t.name, r);
          var c = r.pop();
          typeof c == `function` && c.call(null, i);
        } else {
          var l = Date.now() - o,
            d = Math.max(o - a, 1);
          l >= Math.min(d * 1.2, 100)
            ? (u(`RETRY`, t.name, r), t.apply(null, r.concat([a])))
            : n[s].push(e);
        }
        p === void 0 && (p = setTimeout(h, 0));
      }
    }
  });
(s((e, t) => {
  for (var n = 4294967296, r = [], i = 0; i < 256; i++)
    r[i] = (i > 15 ? `` : `0`) + i.toString(16);
  var a = (t.exports = function (e, t) {
    e instanceof Buffer
      ? ((this.buffer = e), (this.offset = t || 0))
      : Object.prototype.toString.call(e) == `[object Uint8Array]`
        ? ((this.buffer = new Buffer(e)), (this.offset = t || 0))
        : ((this.buffer = this.buffer || new Buffer(8)),
          (this.offset = 0),
          this.setValue.apply(this, arguments));
  });
  ((a.MAX_INT = 2 ** 53),
    (a.MIN_INT = -(2 ** 53)),
    (a.prototype = {
      constructor: a,
      _2scomp: function () {
        for (
          var e = this.buffer, t = this.offset, n = 1, r = t + 7;
          r >= t;
          r--
        ) {
          var i = (e[r] ^ 255) + n;
          ((e[r] = i & 255), (n = i >> 8));
        }
      },
      setValue: function (e, t) {
        var r = !1;
        if (arguments.length == 1) {
          if (typeof e == `number`) {
            if (((r = e < 0), (e = Math.abs(e)), (t = e % n), (e /= n) > n))
              throw RangeError(e + ` is outside Int64 range`);
            e |= 0;
          } else if (typeof e == `string`)
            ((e = (e + ``).replace(/^0x/, ``)),
              (t = e.substr(-8)),
              (e = e.length > 8 ? e.substr(0, e.length - 8) : ``),
              (e = parseInt(e, 16)),
              (t = parseInt(t, 16)));
          else throw Error(e + ` must be a Number or String`);
        }
        for (var i = this.buffer, a = this.offset, o = 7; o >= 0; o--)
          ((i[a + o] = t & 255), (t = o == 4 ? e : t >>> 8));
        r && this._2scomp();
      },
      toNumber: function (e) {
        for (
          var t = this.buffer,
            n = this.offset,
            r = t[n] & 128,
            i = 0,
            o = 1,
            s = 7,
            c = 1;
          s >= 0;
          s--, c *= 256
        ) {
          var l = t[n + s];
          (r && ((l = (l ^ 255) + o), (o = l >> 8), (l &= 255)), (i += l * c));
        }
        return !e && i >= a.MAX_INT ? (r ? -1 / 0 : 1 / 0) : r ? -i : i;
      },
      valueOf: function () {
        return this.toNumber(!1);
      },
      toString: function (e) {
        return this.valueOf().toString(e || 10);
      },
      toOctetString: function (e) {
        for (
          var t = Array(8), n = this.buffer, i = this.offset, a = 0;
          a < 8;
          a++
        )
          t[a] = r[n[i + a]];
        return t.join(e || ``);
      },
      toBuffer: function (e) {
        if (e && this.offset === 0) return this.buffer;
        var t = new Buffer(8);
        return (this.buffer.copy(t, 0, this.offset, this.offset + 8), t);
      },
      copy: function (e, t) {
        this.buffer.copy(e, t || 0, this.offset, this.offset + 8);
      },
      compare: function (e) {
        if ((this.buffer[this.offset] & 128) != (e.buffer[e.offset] & 128))
          return e.buffer[e.offset] - this.buffer[this.offset];
        for (var t = 0; t < 8; t++)
          if (this.buffer[this.offset + t] !== e.buffer[e.offset + t])
            return this.buffer[this.offset + t] - e.buffer[e.offset + t];
        return 0;
      },
      equals: function (e) {
        return this.compare(e) === 0;
      },
      inspect: function () {
        return (
          `[Int64 value:` + this + ` octets:` + this.toOctetString(` `) + `]`
        );
      },
    }));
})(),
  Buffer.alloc(4).writeUInt32LE(0x6054b50, 0),
  f8());
function p8(e) {
  '@babel/helpers - typeof';
  return (
    (p8 =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    p8(e)
  );
}
function m8(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, g8(r.key), r));
  }
}
function h8(e, t, n) {
  return (
    t && m8(e.prototype, t),
    n && m8(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function g8(e) {
  var t = _8(e, `string`);
  return p8(t) === `symbol` ? t : String(t);
}
function _8(e, t) {
  if (p8(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (p8(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function v8(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function y8(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && ex(e, t));
}
function b8(e) {
  var t = T8();
  return function () {
    var n = tx(e),
      r;
    if (t) {
      var i = tx(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return x8(this, r);
  };
}
function x8(e, t) {
  if (t && (p8(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return S8(e);
}
function S8(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function C8(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (C8 = function (e) {
      if (e === null || !E8(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return w8(e, arguments, tx(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        ex(n, e)
      );
    }),
    C8(e)
  );
}
function w8(e, t, n) {
  return (w8 = T8()
    ? Reflect.construct.bind()
    : function (e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r))();
        return (n && ex(i, n.prototype), i);
      }).apply(null, arguments);
}
function T8() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function E8(e) {
  return Function.toString.call(e).indexOf(`[native code]`) !== -1;
}
function ex(e, t) {
  return (
    (ex = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    ex(e, t)
  );
}
function tx(e) {
  return (
    (tx = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    tx(e)
  );
}
var nx = (function (e) {
  y8(n, e);
  var t = b8(n);
  function n() {
    return (v8(this, n), t.apply(this, arguments));
  }
  return h8(n);
})(C8(Error));
function rx(e) {
  var t = new nx(e.message);
  return (
    e.stack && (t.stack = e.stack),
    Error.captureStackTrace && Error.captureStackTrace(t, rx),
    (t.cause = e),
    t
  );
}
var ix = void 0;
function ax(e, t, n, r) {
  return new Promise(function (i, a) {
    var o = [],
      s = !1,
      c = function (e) {
        (e instanceof db && (e = rx(e)), s || ((s = !0), a(e)));
      };
    e.on(`error`, c)
      .pipe(Eb())
      .on(`error`, c)
      .on(`finish`, function () {
        s ||
          Promise.all(o).then(function () {
            i(ix);
          }, c);
      })
      .on(`entry`, function (e) {
        var i = !1;
        (e.type === `Directory` && (i = !0), s && (i = !0));
        var a =
          !(e.vars.flags & 8) || e.vars.compressedSize > 0
            ? e.vars.uncompressedSize
            : void 0;
        (t(e.path, a) === !1 && (i = !0),
          i
            ? e.autodrain().on(`error`, c)
            : o.push(
                new Promise(function (t) {
                  e.on(`data`, function (t) {
                    n(e.path, t);
                  })
                    .on(`error`, function (e) {
                      c(e);
                    })
                    .on(`finish`, function () {
                      (r(e.path), t());
                    });
                }),
              ));
      });
  });
}
function ox(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = sx(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sx(e, t) {
  if (e) {
    if (typeof e == `string`) return cx(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return cx(e, t);
  }
}
function cx(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function lx(e) {
  var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {})
      .filter,
    n = {},
    r = {};
  return ax(
    e,
    function (e, n) {
      if (t && !t({ path: e })) return !1;
      r[e] = {
        size: n,
        chunks: [],
        buffer: n === void 0 ? void 0 : Buffer.alloc(n),
        position: 0,
      };
    },
    function (e, t) {
      r[e].size === void 0
        ? r[e].chunks.push(t)
        : (r[e].position += t.copy(r[e].buffer, r[e].position));
    },
    function (e) {
      ((n[e] = r[e].size === void 0 ? ux(r[e].chunks) : r[e].buffer),
        delete r[e]);
    },
  ).then(function () {
    return n;
  });
}
function ux(e) {
  for (
    var t = e.reduce(function (e, t) {
        return e + t.length;
      }, 0),
      n = Buffer.allocUnsafeSlow(t),
      r = 0,
      i = ox(e),
      a;
    !(a = i()).done;
  ) {
    var o = a.value;
    (o.copy(n, r), (r += o.length));
  }
  return n;
}
function dx(e) {
  '@babel/helpers - typeof';
  return (
    (dx =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    dx(e)
  );
}
function fx(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, mx(r.key), r));
  }
}
function px(e, t, n) {
  return (
    t && fx(e.prototype, t),
    n && fx(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function mx(e) {
  var t = hx(e, `string`);
  return dx(t) === `symbol` ? t : String(t);
}
function hx(e, t) {
  if (dx(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (dx(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function gx(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function _x(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && Tx(e, t));
}
function vx(e) {
  var t = Cx();
  return function () {
    var n = Ex(e),
      r;
    if (t) {
      var i = Ex(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return yx(this, r);
  };
}
function yx(e, t) {
  if (t && (dx(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return bx(e);
}
function bx(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function xx(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (xx = function (e) {
      if (e === null || !wx(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return Sx(e, arguments, Ex(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        Tx(n, e)
      );
    }),
    xx(e)
  );
}
function Sx(e, t, n) {
  return (Sx = Cx()
    ? Reflect.construct.bind()
    : function (e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r))();
        return (n && Tx(i, n.prototype), i);
      }).apply(null, arguments);
}
function Cx() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function wx(e) {
  return Function.toString.call(e).indexOf(`[native code]`) !== -1;
}
function Tx(e, t) {
  return (
    (Tx = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    Tx(e, t)
  );
}
function Ex(e) {
  return (
    (Ex = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    Ex(e)
  );
}
var e5 = {
    XLS_FILE_NOT_SUPPORTED:
      'You passed a legacy `.xls` file. Only `.xlsx` files are supported',
    FILE_NOT_SUPPORTED: "Doesn't look like an `.xlsx` file",
    INVALID_ZIP: "Couldn't unzip `.xlsx` file contents",
    NO_DATA: `No data`,
  },
  t5 = (function (e) {
    _x(n, e);
    var t = vx(n);
    function n(e, r) {
      var i;
      return (
        gx(this, n),
        (i = t.call(this, e5[e] || e)),
        (i.code = e),
        (i.name = `InvalidInputError`),
        (i.cause = r),
        i
      );
    }
    return px(n);
  })(xx(Error));
function n5(e) {
  return e instanceof C.default
    ? e
    : S.types.isArrayBuffer(e)
      ? C.Readable.from(Buffer(e))
      : ArrayBuffer.isView(e)
        ? C.Readable.from([e])
        : e instanceof Buffer
          ? C.Readable.from(e)
          : e instanceof x.Blob
            ? C.Readable.fromWeb(e.stream())
            : typeof e == `string`
              ? b.default.createReadStream(e)
              : (function () {
                  throw new t5(`INPUT_TYPE_NOT_SUPPORTED`);
                })();
}
function r5(e) {
  var t = e.path;
  return t.endsWith(`.xml`) || t.endsWith(`.xml.rels`);
}
var i5 = [80, 75],
  a5 = [208, 207, 17, 224],
  o5 = [i5, a5];
o5.indexOf(i5);
var s5 = o5.indexOf(a5);
function c5() {
  var e,
    t = l5(o5),
    n = 0;
  return function (r) {
    if (isNaN(e)) {
      var i;
      (t = t.filter(function (e) {
        if (r === o5[e][n]) return (o5[e].length === n + 1 && (i = e), !0);
      })).length === 1
        ? (e = i)
        : t.length === 0 && (e = -1);
    }
    return (n++, e);
  };
}
function l5(e) {
  for (var t = [], n = 0; n < e.length;) (t.push(n), n++);
  return t;
}
function u5(e, t) {
  var n = t(e);
  if (n !== void 0) {
    if (n === s5) throw new t5(`XLS_FILE_NOT_SUPPORTED`);
    if (n < 0) throw new t5(`FILE_NOT_SUPPORTED`);
    return !0;
  }
}
function d5(e) {
  throw new t5(e === 0 ? `NO_DATA` : `FILE_NOT_SUPPORTED`);
}
function f5(e) {
  '@babel/helpers - typeof';
  return (
    (f5 =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    f5(e)
  );
}
function p5(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = m5(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function m5(e, t) {
  if (e) {
    if (typeof e == `string`) return h5(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return h5(e, t);
  }
}
function h5(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function g5(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function _5(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, y5(r.key), r));
  }
}
function v5(e, t, n) {
  return (
    t && _5(e.prototype, t),
    n && _5(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function y5(e) {
  var t = b5(e, `string`);
  return f5(t) === `symbol` ? t : String(t);
}
function b5(e, t) {
  if (f5(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (f5(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function x5(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && S5(e, t));
}
function S5(e, t) {
  return (
    (S5 = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    S5(e, t)
  );
}
function C5(e) {
  var t = E5();
  return function () {
    var n = e7(e),
      r;
    if (t) {
      var i = e7(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return w5(this, r);
  };
}
function w5(e, t) {
  if (t && (f5(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return T5(e);
}
function T5(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function E5() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function e7(e) {
  return (
    (e7 = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    e7(e)
  );
}
var t7 = (function (e) {
    x5(n, e);
    var t = C5(n);
    function n() {
      var e;
      return (
        g5(this, n),
        (e = t.call(this)),
        (e.d = c5()),
        (e.i = 0),
        (e.chunks = []),
        e
      );
    }
    return (
      v5(n, [
        {
          key: `_transform`,
          value: function (e, t, n) {
            if (this.d) {
              this.chunks.push(e);
              for (var r = p5(e), i; !(i = r()).done;) {
                var a = i.value;
                try {
                  if (u5(a, this.d)) {
                    ((this.d = void 0),
                      (e = Buffer.concat(this.chunks)),
                      (this.chunks = void 0));
                    break;
                  }
                } catch (e) {
                  return n(e);
                }
                this.i++;
              }
              if (this.d) return n();
            }
            (this.push(e), n());
          },
        },
        {
          key: `_flush`,
          value: function (e) {
            if (this.d)
              try {
                d5(this.i);
              } catch (t) {
                return e(t);
              }
            e();
          },
        },
      ]),
      n
    );
  })(C.Transform),
  n7;
function r7(e) {
  var t = Date.now();
  ((typeof global < `u`
    ? global.READ_EXCEL_FILE_CHECKPOINTS
    : typeof window < `u` && window.READ_EXCEL_FILE_CHECKPOINTS) &&
    (n7 && console.log(`  -`, t - n7, `ms`), console.log(`*`, e)),
    (n7 = t));
}
function i7() {
  n7 = void 0;
}
function a7(e, t) {
  (i7(), r7(`unpack files`));
  var n = n5(e);
  return new Promise(function (e, t) {
    lx(n.on(`error`, t).pipe(new t7()), { filter: r5 }).then(e, function (e) {
      e instanceof nx ? t(new t5(`INVALID_ZIP`, e.cause)) : t(e);
    });
  });
}
function o7(e) {
  return e.indexOf(`_x`) < 0
    ? e
    : e.replace(/_x([0-9A-Fa-f]{4})_/g, function (e, t) {
        return String.fromCharCode(parseInt(t, 16));
      });
}
function s7(e) {
  if (e === `1` || e === `true`) return !0;
  if (e === `0` || e === `false`) return !1;
  throw new lb(`Not a boolean: ${e}`);
}
function c7(e, t) {
  var n = { workbookPr: void 0, sheets: [] };
  return t(
    e,
    n,
    function (e, t, n) {
      e === `workbookPr`
        ? n.workbookPr ||
          ((n.workbookPr = {}),
          t.date1904 && (n.workbookPr.epoch1904 = s7(t.date1904)))
        : e === `sheet` &&
          t.name &&
          n.sheets.push({
            id: Number(t.sheetId),
            name: o7(t.name),
            relationId: t.id,
          });
    },
    null,
    null,
  ).then(function () {
    return r(n);
  });
  function r(e) {
    return {
      epoch1904: e.workbookPr ? e.workbookPr.epoch1904 : !1,
      sheets: e.sheets,
    };
  }
}
function l7(e, t) {
  var n = `http://schemas.openxmlformats.org/officeDocument/2006/relationships/`,
    r = `http://purl.oclc.org/ooxml/officeDocument/relationships/`,
    i = { sheets: Object.create(null), sharedStrings: void 0, styles: void 0 };
  return t(
    e,
    i,
    function (e, t, n) {
      e === `Relationship` && o(n, t.Id, t.Type, t.Target);
    },
    null,
    null,
  ).then(function () {
    return a(i);
  });
  function a(e) {
    return e;
  }
  function o(e, t, i, a) {
    switch (i) {
      case n + `styles`:
      case r + `styles`:
        e.styles = s(a);
        break;
      case n + `sharedStrings`:
      case r + `sharedStrings`:
        e.sharedStrings = s(a);
        break;
      case n + `worksheet`:
      case r + `worksheet`:
        e.sheets[t] = s(a);
    }
  }
  function s(e) {
    return e[0] === `/` ? e.slice(1) : `xl/` + e;
  }
}
function u7(e) {
  '@babel/helpers - typeof';
  return (
    (u7 =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    u7(e)
  );
}
var d7 = [`xfId`];
function f7(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function p7(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? f7(Object(n), !0).forEach(function (t) {
          m7(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : f7(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function m7(e, t, n) {
  return (
    (t = h7(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function h7(e) {
  var t = g7(e, `string`);
  return u7(t) === `symbol` ? t : String(t);
}
function g7(e, t) {
  if (u7(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (u7(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function _7(e, t) {
  if (e == null) return {};
  var n = v7(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        t.indexOf(r) >= 0 ||
          (Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r])));
  }
  return n;
}
function v7(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), t.indexOf(i) >= 0 || (n[i] = e[i]));
  return n;
}
function y7(e, t) {
  var n = {
    numberFormats: [],
    baseStyles: [],
    styles: [],
    cellStyleXfs: !1,
    cellXfs: !1,
  };
  return t(
    e,
    n,
    function (e, t, n) {
      if (e === `numFmt`) {
        var r = Number(t.numFmtId),
          a = { id: r };
        (r >= 100 && (a.template = o7(t.formatCode)), (n.numberFormats[r] = a));
      } else if (e === `cellStyleXfs`) n.cellStyleXfs = !0;
      else if (e === `cellXfs`) n.cellXfs = !0;
      else if (e === `xf`) {
        if (n.cellStyleXfs) n.baseStyles.push(i(t));
        else if (n.cellXfs) {
          var o = i(t, n.numberFormats);
          (t.xfId && (o.xfId = Number(t.xfId)), n.styles.push(o));
        }
      }
    },
    function (e, t) {
      e === `cellStyleXfs`
        ? (t.cellStyleXfs = !1)
        : e === `cellXfs` && (t.cellXfs = !1);
    },
    null,
  ).then(function () {
    return r(n);
  });
  function r(e) {
    return e.styles.map(function (t) {
      if (t.xfId) {
        var n = t.xfId,
          r = _7(t, d7);
        return p7(p7({}, e.baseStyles[n]), r);
      }
      return t;
    });
  }
  function i(e, t) {
    var n = {};
    if (e.numFmtId) {
      var r = Number(e.numFmtId);
      n.numberFormat = t && t[r] ? t[r] : { id: r };
    }
    return n;
  }
}
function b7(e, t) {
  var n = { si: void 0, strings: [] };
  return t(
    e,
    n,
    function (e, t, n) {
      e === `si` ? (n.si = i()) : n.si && a(e, t, n.si);
    },
    function (e, t) {
      e === `si`
        ? (t.strings.push(o7(t.si.string)), (t.si = void 0))
        : t.si && o(e, t.si);
    },
    function (e, t) {
      t.si && s(e, t.si);
    },
  ).then(function () {
    return r(n);
  });
  function r(e) {
    return e.strings;
  }
  function i() {
    return { t: !1, r: !1, rPh: !1, string: `` };
  }
  function a(e, t, n) {
    e === `t`
      ? (n.t = !0)
      : e === `r`
        ? (n.r = !0)
        : e === `rPh` && (n.rPh = !0);
  }
  function o(e, t) {
    e === `t`
      ? (t.t = !1)
      : e === `r`
        ? (t.r = !1)
        : e === `rPh` && (t.rPh = !1);
  }
  function s(e, t) {
    t.rPh || (t.t && (t.r ? (t.string += e) : (t.string = e)));
  }
}
function x7(e, t) {
  var n = 1,
    r = 1,
    i = 864e5;
  t && (e += 1462);
  var a = e - n - (e >= 60 ? r : 0) - 25567;
  return Math.round(a * i);
}
var S7 = /;@$/,
  C7 = /[^a-z0#\?%]+/;
function w7(e, t, n) {
  var r = n[e];
  return r === void 0 ? (n[e] = T7(t)) : r;
}
function T7(e) {
  return (
    (e = e.toLowerCase()),
    (e = e.replace(S7, ``)),
    (e = e.replace(/\\./g, ` `)).split(`;`).some(function (e) {
      ((e = e.replace(/"[^"]*"/g, ` `)),
        (e = e.replace(/(\[([smh])\2*\]|[smh]{1,2})[\.\,]00?0?/g, `$1`)),
        (e = e.replace(/\[([smh])\1*\]/g, `$1`)),
        (e = e.replace(/\[[^\]]*\]/g, ``)),
        (e = e.replace(/g(?=e)/g, `g `)));
      var t = e.split(C7).filter(function (e) {
        return e;
      });
      return (
        t.length !== 0 &&
        t.every(function (e) {
          return (
            E7.indexOf(e) >= 0 ||
            (/^[a-z]+$/.test(e) &&
              e.match(/([a-z])\1*/g).every(function (e) {
                return E7.indexOf(e) >= 0;
              }))
          );
        })
      );
    })
  );
}
var E7 =
  `s.ss.m.mm.h.hh.am.pm.a.p.d.dd.ddd.dddd.aaa.aaaa.aaaaa.m.mm.mmm.mmmm.mmmmm.y.yy.yyyy.e.ee.eeee.g.gg.ggg.b.bb.bbbb`.split(
    `.`,
  );
function e9(e, t, n, r) {
  return e.numberFormat
    ? !!(
        i9.indexOf(e.numberFormat.id) >= 0 ||
        (t && e.numberFormat.template === t) ||
        (n &&
          e.numberFormat.template &&
          w7(e.numberFormat.id, e.numberFormat.template, r))
      )
    : !1;
}
var t9 = [14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47],
  n9 = [
    27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 50, 51, 52, 53, 54, 55, 56, 57, 58,
  ],
  r9 = [
    27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 50, 51, 52, 53, 54, 55, 56, 57, 58,
  ],
  i9 = t9
    .concat(n9)
    .concat(
      r9.filter(function (e) {
        return n9.indexOf(e) < 0;
      }),
    )
    .concat(
      [71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81]
        .filter(function (e) {
          return n9.indexOf(e) < 0;
        })
        .filter(function (e) {
          return r9.indexOf(e) < 0;
        }),
    ),
  a9 = /^(\d{2}):(\d{2})(?::(\d{2})(\.\d+)?)?$/,
  o9 = /^\d{4}-\d{2}-\d{2}T[\d:.]+$/;
function s9(e, t) {
  var n = e.match(a9);
  if (n) {
    var r = Number(n[1]),
      i = Number(n[2]),
      a = n[3] ? Number(n[3]) : 0,
      o = n[4] ? Number(n[4]) : 0;
    return r > 23 || i > 59 || a > 59
      ? new Date(1 / 0)
      : new Date(x7((r * 60 * 60 + i * 60 + a + o) / 86400, t));
  }
  return (o9.test(e) && (e += `Z`), new Date(e));
}
function c9(e, t) {
  return p9(e) || f9(e, t) || u9(e, t) || l9();
}
function l9() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function u9(e, t) {
  if (e) {
    if (typeof e == `string`) return d9(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return d9(e, t);
  }
}
function d9(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function f9(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function p9(e) {
  if (Array.isArray(e)) return e;
}
var m9 = [null, null];
function h9(e, t, n, r, i) {
  var a = c9(i, 7),
    o = a[0],
    s = a[1],
    c = a[2],
    l = a[3],
    u = a[4],
    d = a[5],
    f = a[6];
  switch (e || `n`) {
    case `str`:
      return n === void 0 ? `VALUE_MISSING` : n ? [`s`, n] : m9;
    case `inlineStr`:
      return r === void 0 ? `VALUE_MISSING` : [`s`, r];
    case `s`:
      if (!n) return `VALUE_MISSING`;
      var p = Number(n);
      return isNaN(p) || o[p] === void 0 ? `VALUE_INVALID` : [`s`, o[p]];
    case `b`:
      if (!n) return `VALUE_MISSING`;
      try {
        return [`b`, s7(n)];
      } catch {
        return `VALUE_INVALID`;
      }
    case `e`:
      return n ? [`e`, n] : `VALUE_MISSING`;
    case `d`:
      if (!n) return m9;
      var m = s9(n, c);
      return isNaN(m.valueOf()) ? `VALUE_INVALID` : [`d`, m.getTime()];
    case `n`:
      if (!n) return m9;
      if (t) {
        var h = Number(t);
        if (isNaN(h) || s[h] === void 0) return `FORMAT_INVALID`;
        if (e9(s[h], u, d, l)) {
          var g = Number(n);
          return isNaN(g) ? `VALUE_INVALID` : [`d`, x7(g, c)];
        }
      }
      if (f) return [`n`, n];
      var _ = Number(n);
      return isNaN(_) ? `VALUE_INVALID` : [`n`, _];
    default:
      return `TYPE_INVALID`;
  }
}
function g9(e) {
  for (var t = 0, n = 0; n < e.length;) {
    var r = e.charCodeAt(n);
    if (r >= 48 && r <= 57) {
      var i = Number(e.slice(n));
      return (isNaN(i) && _9(e), [i, t]);
    }
    ((t *= 26), (t += e.charCodeAt(n) - 64), n++);
  }
  _9(e);
}
function _9(e) {
  throw Error(`<c r="${e}">`);
}
function v9(e, t) {
  return x9(e) || b9(e, t) || C9(e, t) || y9();
}
function y9() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function b9(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function x9(e) {
  if (Array.isArray(e)) return e;
}
function S9(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = C9(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function C9(e, t) {
  if (e) {
    if (typeof e == `string`) return w9(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return w9(e, t);
  }
}
function w9(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var T9 = null;
function E9(e, t, n) {
  var r = n.sharedStrings,
    i = n.styles,
    a = n.epoch1904,
    o = n.dateFormatDetectionCache,
    s = n.options,
    c = [r, i, a, o, s.dateFormat, s.smartDateParser !== !1, s.parseNumber],
    l = [],
    u = [],
    d = { dimension: void 0, sheetData: void 0 };
  return t(
    e,
    d,
    function (e, t, n) {
      e === `dimension`
        ? (n.dimension = y(t.ref))
        : e === `sheetData`
          ? (n.sheetData = b())
          : n.sheetData && x(e, t, n.sheetData);
    },
    function (e, t) {
      t.sheetData && S(e, t.sheetData);
    },
    function (e, t) {
      t.sheetData && C(e, t.sheetData);
    },
    function (e) {
      if (d.sheetData) {
        var t = f(d),
          n = m(d);
        if (e) ((l = l.concat(t)), (u = u.concat(n)).length > 0 && g(u[0]));
        else if (t.length > 1) {
          var r = t.slice(0, -1);
          ((l = l.concat(r)), (u = u.concat(n)), p(d, t.slice(-1)), h(d, []));
        }
      }
    },
  ).then(function () {
    var e = d.sheetData,
      t = e.rowCount,
      n = e.columnCount,
      r = e.dataRowCount,
      i = e.dataColumnCount;
    if ((r < t && (l = l.slice(0, r)), i < n))
      for (var a = 0; a < l.length;)
        (l[a].length > i && (l[a] = l[a].slice(0, i)), a++);
    for (var o = S9(l), s; !(s = o()).done;)
      for (var c = s.value; c.length < i;) c.push(T9);
    return l;
  });
  function f(e) {
    return e.sheetData.rows;
  }
  function p(e, t) {
    ((e.sheetData.rowIndexShift += e.sheetData.rows.length - t.length),
      (e.sheetData.rows = t));
  }
  function m(e) {
    return e.sheetData.errors;
  }
  function h(e, t) {
    e.sheetData.errors = t;
  }
  function g(e) {
    throw new lb(`<c/> at row ${e.row}, col ${e.column}: ${e.error}`);
  }
  function _(e) {
    return e.rowIndexShift + e.rows.length;
  }
  function v(e, t) {
    return e.r
      ? g9(e.r)
      : ((t.rowNumber ||= _(t) + 1),
        [t.rowNumber, t.prevCell[0] === t.rowNumber ? t.prevCell[1] + 1 : 1]);
  }
  function y(e) {
    var t = e.split(`:`).map(g9);
    return (t.length === 1 && (t = [t[0], t[0]]), t);
  }
  function b() {
    return {
      c: void 0,
      row: void 0,
      rowNumber: void 0,
      rows: [],
      rowIndexShift: 0,
      prevCell: [0, 0],
      rowCount: 0,
      columnCount: 0,
      dataRowCount: 0,
      dataColumnCount: 0,
      errors: [],
    };
  }
  function x(e, t, n) {
    e === `row`
      ? (t.r && (n.rowNumber = Number(t.r)), (n.row = []))
      : e === `c`
        ? ((n.c = O()), (n.c.attributes = t))
        : n.c && k(e, t, n.c);
  }
  function S(e, t) {
    if (e === `row`) {
      if (t.rowNumber) {
        if (t.rowNumber <= _(t))
          throw new lb(
            `Out-of-place <row/> number ${t.rowNumber} follows <row/> number ${_(t)}`,
          );
        for (; t.rowNumber > _(t) + 1;) t.rows.push([]);
      } else t.rowNumber = _(t) + 1;
      (t.rows.push(t.row),
        t.row.length > 0 && (t.dataRowCount = t.rowNumber),
        t.rowNumber > t.rowCount && (t.rowCount = t.rowNumber),
        (t.row = void 0),
        (t.rowNumber = void 0));
    } else if (e === `c`) {
      var n = w(t.c, t);
      if (
        n.row < t.prevCell[0] ||
        (n.row === t.prevCell[0] && n.column <= t.prevCell[1])
      )
        throw new lb(
          `Out-of-place <c/> at row ${n.row} col ${n.column} follows <c/> at row ${t.prevCell[0]} col ${t.prevCell[1]}`,
        );
      if (
        ((t.prevCell[0] = n.row),
        (t.prevCell[1] = n.column),
        (t.rowNumber ||= n.row),
        n.error)
      )
        (M && g(n), t.errors.push(n));
      else if (n.value !== T9) {
        for (; n.column > t.row.length + 1;) t.row.push(T9);
        (t.row.push(n.value),
          n.column > t.dataColumnCount && (t.dataColumnCount = n.column));
      }
      (n.column > t.columnCount && (t.columnCount = n.column), (t.c = void 0));
    } else t.c && A(e, t.c);
  }
  function C(e, t) {
    t.c && j(e, t.c);
  }
  function w(e, t) {
    var n = e.attributes,
      r = e.inlineString,
      i = e.vText,
      a = v9(v(n, t), 2),
      o = a[0],
      l = a[1],
      u = T(n.t, n.s, i, r, c, s.trim !== !1);
    return typeof u == `string`
      ? { row: o, column: l, error: u }
      : { row: o, column: l, value: D(u[1], u[0]) };
  }
  function T(e, t, n, r, i, a) {
    var o = E(e, t, n, r, i);
    return Array.isArray(o) &&
      o[0] === `s` &&
      (a && (o[1] = o[1].trim()), o[1] === ``)
      ? m9
      : o;
  }
  function E(e, t, n, r, i) {
    var a = h9(e, t, n, r, i);
    if (a === `VALUE_MISSING`)
      switch (e || `n`) {
        case `str`:
        case `inlineStr`:
        case `s`:
        case `b`:
          return m9;
      }
    return e === `e` ? m9 : a;
  }
  function D(e, t) {
    return t === `n`
      ? s.parseNumber
        ? s.parseNumber(e)
        : e
      : t === `d`
        ? new Date(e)
        : e;
  }
  function O() {
    return {
      v: !1,
      is: !1,
      t: !1,
      r: !1,
      rPh: !1,
      vText: void 0,
      inlineString: void 0,
      attributes: void 0,
    };
  }
  function k(e, t, n) {
    e === `v`
      ? (n.v = !0)
      : e === `is`
        ? ((n.is = !0), (n.inlineString = ``))
        : e === `t`
          ? (n.t = !0)
          : e === `r`
            ? (n.r = !0)
            : e === `rPh` && (n.rPh = !0);
  }
  function A(e, t) {
    e === `v`
      ? ((t.v = !1),
        (t.vText ||= ``),
        t.attributes.t === `str` && (t.vText = o7(t.vText)))
      : e === `is`
        ? ((t.is = !1), (t.inlineString = o7(t.inlineString)))
        : e === `t`
          ? (t.t = !1)
          : e === `r`
            ? (t.r = !1)
            : e === `rPh` && (t.rPh = !1);
  }
  function j(e, t) {
    t.v
      ? (t.vText = e)
      : t.is &&
        (t.rPh ||
          (t.t && (t.r ? (t.inlineString += e) : (t.inlineString = e))));
  }
  var M;
}
var eS = (0, w.createRequire)(`/`),
  tS;
try {
  ((tS = eS(`worker_threads`)).Worker, tS.isMarkedAsUntransferable);
} catch {}
var nS = Uint8Array,
  rS = Uint16Array,
  iS = Int32Array,
  aS = new nS([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0, 0, 0, 0,
  ]),
  oS = new nS([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13, 0, 0,
  ]);
new nS([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var sS = function (e, t) {
    for (var n = new rS(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
    for (var i = new iS(n[30]), r = 1; r < 30; ++r)
      for (var a = n[r]; a < n[r + 1]; ++a) i[a] = ((a - n[r]) << 5) | r;
    return { b: n, r: i };
  },
  tS = sS(aS, 2),
  cS = tS.b,
  lS = tS.r;
((cS[28] = 258), (lS[258] = 28));
var uS = sS(oS, 0);
(uS.b, uS.r);
for (var dS = new rS(32768), fS = 0; fS < 32768; ++fS) {
  var pS = ((fS & 43690) >> 1) | ((fS & 21845) << 1);
  ((pS = ((pS & 52428) >> 2) | ((pS & 13107) << 2)),
    (pS = ((pS & 61680) >> 4) | ((pS & 3855) << 4)),
    (dS[fS] = (((pS & 65280) >> 8) | ((pS & 255) << 8)) >> 1));
}
for (var mS = new nS(288), fS = 0; fS < 144; ++fS) mS[fS] = 8;
for (var fS = 144; fS < 256; ++fS) mS[fS] = 9;
for (var fS = 256; fS < 280; ++fS) mS[fS] = 7;
for (var fS = 280; fS < 288; ++fS) mS[fS] = 8;
for (var hS = new nS(32), fS = 0; fS < 32; ++fS) hS[fS] = 5;
var gS = function (e, t, n) {
    return (
      (t == null || t < 0) && (t = 0),
      (n == null || n > e.length) && (n = e.length),
      new nS(e.subarray(t, n))
    );
  },
  _S = [
    `unexpected EOF`,
    `invalid block type`,
    `invalid length/literal`,
    `invalid distance`,
    `stream finished`,
    `no stream handler`,
    ,
    `no callback`,
    `invalid UTF-8 data`,
    `invalid extra field`,
    `date not in range 1980-2099`,
    `filename too long`,
    `stream finishing`,
    `invalid zip data`,
    `comment too long`,
  ],
  vS = function (e, t, n) {
    var r = Error(t || _S[e]);
    if (
      ((r.code = e),
      Error.captureStackTrace && Error.captureStackTrace(r, vS),
      !n)
    )
      throw r;
    return r;
  },
  yS = new nS(0),
  bS = typeof TextEncoder < `u` && new TextEncoder(),
  xS = typeof TextDecoder < `u` && new TextDecoder();
try {
  xS.decode(yS, { stream: !0 });
} catch {}
var SS = function (e) {
  for (var t = ``, n = 0; ;) {
    var r = e[n++],
      i = (r > 127) + (r > 223) + (r > 239);
    if (n + i > e.length) return { s: t, r: gS(e, n - 1) };
    i
      ? i == 3
        ? ((r =
            (((r & 15) << 18) |
              ((e[n++] & 63) << 12) |
              ((e[n++] & 63) << 6) |
              (e[n++] & 63)) -
            65536),
          (t += String.fromCharCode(55296 | (r >> 10), 56320 | (r & 1023))))
        : i & 1
          ? (t += String.fromCharCode(((r & 31) << 6) | (e[n++] & 63)))
          : (t += String.fromCharCode(
              ((r & 15) << 12) | ((e[n++] & 63) << 6) | (e[n++] & 63),
            ))
      : (t += String.fromCharCode(r));
  }
};
function CS(e, t) {
  if (t) {
    for (var n = new nS(e.length), r = 0; r < e.length; ++r)
      n[r] = e.charCodeAt(r);
    return n;
  }
  if (bS) return bS.encode(e);
  for (
    var i = e.length,
      a = new nS(e.length + (e.length >> 1)),
      o = 0,
      s = function (e) {
        a[o++] = e;
      },
      r = 0;
    r < i;
    ++r
  ) {
    if (o + 5 > a.length) {
      var c = new nS(o + 8 + ((i - r) << 1));
      (c.set(a), (a = c));
    }
    var l = e.charCodeAt(r);
    l < 128 || t
      ? s(l)
      : l < 2048
        ? (s(192 | (l >> 6)), s(128 | (l & 63)))
        : l > 55295 && l < 57344
          ? ((l = (65536 + ((l & 1023) << 10)) | (e.charCodeAt(++r) & 1023)),
            s(240 | (l >> 18)),
            s(128 | ((l >> 12) & 63)),
            s(128 | ((l >> 6) & 63)),
            s(128 | (l & 63)))
          : (s(224 | (l >> 12)), s(128 | ((l >> 6) & 63)), s(128 | (l & 63)));
  }
  return gS(a, 0, o);
}
function wS(e, t) {
  if (t) {
    for (var n = ``, r = 0; r < e.length; r += 16384)
      n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
    return n;
  }
  if (xS) return xS.decode(e);
  var i = SS(e),
    a = i.s,
    n = i.r;
  return (n.length && vS(8), a);
}
function TS(e) {
  r7(`convert files to strings`);
  for (var t = {}, n = 0, r = Object.keys(e); n < r.length; n++) {
    var i = r[n];
    t[i] = ES(e[i]);
  }
  return t;
}
function ES(e) {
  return typeof TextDecoder < `u` ? new TextDecoder().decode(e) : wS(e);
}
function eC(e) {
  '@babel/helpers - typeof';
  return (
    (eC =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    eC(e)
  );
}
function tC(e) {
  return eC(e) === `object` && typeof e.then == `function`;
}
function nC(e) {
  '@babel/helpers - typeof';
  return (
    (nC =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    nC(e)
  );
}
function rC(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, aC(r.key), r));
  }
}
function iC(e, t, n) {
  return (
    t && rC(e.prototype, t),
    n && rC(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function aC(e) {
  var t = oC(e, `string`);
  return nC(t) === `symbol` ? t : String(t);
}
function oC(e, t) {
  if (nC(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (nC(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function sC(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function cC(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && gC(e, t));
}
function lC(e) {
  var t = mC();
  return function () {
    var n = _C(e),
      r;
    if (t) {
      var i = _C(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return uC(this, r);
  };
}
function uC(e, t) {
  if (t && (nC(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return dC(e);
}
function dC(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function fC(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (fC = function (e) {
      if (e === null || !hC(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return pC(e, arguments, _C(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        gC(n, e)
      );
    }),
    fC(e)
  );
}
function pC(e, t, n) {
  return (pC = mC()
    ? Reflect.construct.bind()
    : function (e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r))();
        return (n && gC(i, n.prototype), i);
      }).apply(null, arguments);
}
function mC() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function hC(e) {
  return Function.toString.call(e).indexOf(`[native code]`) !== -1;
}
function gC(e, t) {
  return (
    (gC = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    gC(e, t)
  );
}
function _C(e) {
  return (
    (_C = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    _C(e)
  );
}
var vC = (function (e) {
  cC(n, e);
  var t = lC(n);
  function n(e, r) {
    var i;
    return (
      sC(this, n),
      (i = t.call(
        this,
        `Sheet not found: ${typeof e == `number` ? e + `. Sheet count: ` + r.length : e + `. Available sheets: ` + r.join(`, `)}`,
      )),
      (i.name = `SheetNotFoundError`),
      (i.sheet = e),
      (i.sheets = r),
      i
    );
  }
  return iC(n);
})(fC(Error));
function yC(e) {
  '@babel/helpers - typeof';
  return (
    (yC =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    yC(e)
  );
}
function bC(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = xC(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xC(e, t) {
  if (e) {
    if (typeof e == `string`) return SC(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return SC(e, t);
  }
}
function SC(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function CC(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function wC(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? CC(Object(n), !0).forEach(function (t) {
          TC(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : CC(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function TC(e, t, n) {
  return (
    (t = EC(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function EC(e) {
  var t = ew(e, `string`);
  return yC(t) === `symbol` ? t : String(t);
}
function ew(e, t) {
  if (yC(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (yC(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function tw(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
    r = TS(t);
  return (
    r7(`parse spreadsheet info and file paths`),
    cw(aw(), r, e).then(function (t) {
      var i = t.spreadsheetInfo,
        a = t.filePaths;
      return (
        r7(`parse "shared strings" and "styles"`),
        cw(ow(a), r, e).then(function (t) {
          var o = t.sharedStrings,
            s = t.styles,
            c = n.sheets
              ? n.sheets.map(function (e) {
                  return rw(e, i.sheets);
                })
              : i.sheets.map(function (e) {
                  return e.relationId;
                });
          return (
            r7(`parse sheet${c.length === 1 ? `` : `s`} data`),
            cw(
              sw(a, c, {
                sharedStrings: o,
                styles: s,
                epoch1904: i.epoch1904,
                dateFormatDetectionCache: [],
                options: n,
              }),
              r,
              e,
            ).then(function (e) {
              return (
                r7(`end`),
                c.map(function (t) {
                  return { sheet: iw(t, i.sheets), data: e[t] };
                })
              );
            })
          );
        })
      );
    })
  );
}
function nw(e, t, n, r) {
  return (
    (r && r.parseNumber) || (r = wC(wC({}, r), {}, { parseNumber: null })),
    tw(t, n, r)
  );
}
function rw(e, t) {
  if (typeof e == `string`)
    for (var n = bC(t), r; !(r = n()).done;) {
      var i = r.value;
      if (i.name === e) return i.relationId;
    }
  else if (e <= t.length) return t[e - 1].relationId;
  throw new vC(
    e,
    t.map(function (e) {
      return e.name;
    }),
  );
}
function iw(e, t) {
  for (var n = bC(t), r; !(r = n()).done;) {
    var i = r.value;
    if (i.relationId === e) return i.name;
  }
  throw Error(`Sheet relation ID not found: ${e}`);
}
function aw() {
  return {
    'xl/_rels/workbook.xml.rels': { name: `filePaths`, parse: l7 },
    'xl/workbook.xml': { name: `spreadsheetInfo`, parse: c7 },
  };
}
function ow(e) {
  var t = {};
  return (
    TC(t, e.sharedStrings || `xl/sharedStrings.xml`, {
      name: `sharedStrings`,
      parse: b7,
      fallback: Promise.resolve([]),
    }),
    TC(t, e.styles || `xl/styles.xml`, {
      name: `styles`,
      parse: y7,
      fallback: {},
    }),
    t
  );
}
function sw(e, t, n) {
  return Object.keys(e.sheets)
    .filter(function (e) {
      return t.includes(e);
    })
    .reduce(function (t, r) {
      return wC(
        wC({}, t),
        {},
        TC({}, e.sheets[r], {
          name: r,
          parse: function (e, t) {
            return E9(e, t, n);
          },
        }),
      );
    }, {});
}
function cw(e, t, n) {
  for (
    var r = Object.create(null),
      i = function () {
        var i = o[a],
          s = e[i];
        r[s.name] =
          t[i] === void 0
            ? s.fallback === void 0
              ? (function () {
                  throw new lb(
                    `"${i}" file not found inside the \`.xlsx\` file`,
                  );
                })()
              : s.fallback
            : s.parse(t[i], n);
      },
      a = 0,
      o = Object.keys(e);
    a < o.length;
    a++
  )
    i();
  for (
    var s = [],
      c = function () {
        var e = u[l];
        tC(r[e]) &&
          s.push(
            r[e].then(function (t) {
              r[e] = t;
            }),
          );
      },
      l = 0,
      u = Object.keys(r);
    l < u.length;
    l++
  )
    c();
  return s.length > 0
    ? Promise.all(s).then(function () {
        return r;
      })
    : r;
}
var lw = {}.constructor;
function uw(e) {
  return e != null && e.constructor === lw;
}
function dw(e) {
  return typeof e == `string`
    ? { column: e }
    : typeof e.column == `string` || uw(e.schema)
      ? e
      : { schema: e };
}
function fw(e) {
  '@babel/helpers - typeof';
  return (
    (fw =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    fw(e)
  );
}
function pw(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, hw(r.key), r));
  }
}
function mw(e, t, n) {
  return (
    t && pw(e.prototype, t),
    n && pw(e, n),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    e
  );
}
function hw(e) {
  var t = gw(e, `string`);
  return fw(t) === `symbol` ? t : String(t);
}
function gw(e, t) {
  if (fw(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (fw(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function _w(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function vw(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, 'prototype', { writable: !1 }),
    t && Ew(e, t));
}
function yw(e) {
  var t = ww();
  return function () {
    var n = eT(e),
      r;
    if (t) {
      var i = eT(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else r = n.apply(this, arguments);
    return bw(this, r);
  };
}
function bw(e, t) {
  if (t && (fw(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return xw(e);
}
function xw(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function Sw(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (Sw = function (e) {
      if (e === null || !Tw(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return Cw(e, arguments, eT(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        Ew(n, e)
      );
    }),
    Sw(e)
  );
}
function Cw(e, t, n) {
  return (Cw = ww()
    ? Reflect.construct.bind()
    : function (e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r))();
        return (n && Ew(i, n.prototype), i);
      }).apply(null, arguments);
}
function ww() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function Tw(e) {
  return Function.toString.call(e).indexOf(`[native code]`) !== -1;
}
function Ew(e, t) {
  return (
    (Ew = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    Ew(e, t)
  );
}
function eT(e) {
  return (
    (eT = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    eT(e)
  );
}
var tT = (function (e) {
  vw(n, e);
  var t = yw(n);
  function n(e) {
    var r;
    return (_w(this, n), (r = t.call(this, `invalid`)), (r.reason = e), r);
  }
  return mw(n);
})(Sw(Error));
function nT(e) {
  if (typeof e == `string`) {
    var t = e;
    if (((e = Number(e)), String(e) !== t)) throw new tT(`not_a_number`);
  }
  if (typeof e != `number`) throw new tT(`not_a_number`);
  if (isNaN(e)) throw new tT(`invalid_number`);
  if (!isFinite(e)) throw new tT(`out_of_bounds`);
  return e;
}
function rT(e) {
  if (typeof e == `string`) return e;
  if (typeof e == `number`) {
    if (isNaN(e)) throw new tT(`invalid_number`);
    if (!isFinite(e)) throw new tT(`out_of_bounds`);
    return String(e);
  }
  throw new tT(`not_a_string`);
}
function iT(e) {
  if (typeof e == `boolean`) return e;
  throw new tT(`not_a_boolean`);
}
function aT(e) {
  if (e instanceof Date) {
    if (isNaN(e.valueOf())) throw new tT(`out_of_bounds`);
    return e;
  }
  throw new tT(`not_a_date`);
}
function oT(e) {
  '@babel/helpers - typeof';
  return (
    (oT =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    oT(e)
  );
}
function sT(e, t) {
  return fT(e) || cT(e, t) || yT(e, t) || uT();
}
function cT(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function lT(e) {
  return fT(e) || dT(e) || yT(e) || uT();
}
function uT() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dT(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function fT(e) {
  if (Array.isArray(e)) return e;
}
function pT(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function mT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? pT(Object(n), !0).forEach(function (t) {
          hT(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : pT(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function hT(e, t, n) {
  return (
    (t = gT(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function gT(e) {
  var t = _T(e, `string`);
  return oT(t) === `symbol` ? t : String(t);
}
function _T(e, t) {
  if (oT(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (oT(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function vT(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = yT(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yT(e, t) {
  if (e) {
    if (typeof e == `string`) return bT(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return bT(e, t);
  }
}
function bT(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var xT = null;
function ST(e, t, n) {
  r7(`parse sheet data using schema`);
  for (
    var r = [], i = [], a = CT(e, t, n), o = 0, s = vT(a), c;
    !(c = s()).done;
  ) {
    var l = c.value,
      u = l.object,
      d = l.errors;
    (d
      ? (i = i.concat(
          d.map(function (e) {
            return mT(mT({}, e), {}, { row: o + 1 });
          }),
        ))
      : r.push(u),
      o++);
  }
  return (
    r7(`end`),
    i.length > 0
      ? { errors: i, columns: e[0] }
      : { objects: r, columns: e[0] || [] }
  );
}
function CT(e, t, n) {
  mE(t);
  var r = vE(n),
    i = lT(e),
    a = i[0];
  return i.slice(1).map(function (e) {
    return wT(e, t, a, r);
  });
}
function wT(e, t, n, r) {
  var i = { schema: t },
    a = ET(e, i, void 0, n, r),
    o = a.value,
    s = a.isEmptyValue,
    c = a.errors,
    l = a.children,
    u = { value: yE, isEmptyValue: s, errors: c, isRequired: void 0 },
    d = dE(i, o, s, c, l, u.isRequired, u.value, u.isEmptyValue, u.errors, n);
  return c || d
    ? { errors: (c || []).concat(d || []) }
    : { object: lE(o, s, !1, void 0, r) };
}
function TT(e, t, n, r, i) {
  for (
    var a = {}, o = !0, s = [], c = [], l = 0, u = Object.keys(t);
    l < u.length;
    l++
  ) {
    var d = u[l],
      f = dw(t[d]),
      p = ET(e, f, uE(d, n), r, i);
    (p.errors
      ? (s = s.concat(p.errors))
      : ((a[d] = lE(
          p.value,
          p.isEmptyValue,
          Array.isArray(f.type),
          uE(d, n),
          i,
        )),
        o && !p.isEmptyValue && (o = !1)),
      c.push(mT(mT({}, p), {}, { schemaEntry: f })));
  }
  return s.length > 0
    ? { errors: s, children: c }
    : { value: a, isEmptyValue: o, children: c };
}
function ET(e, t, n, r, i) {
  var a = t.column ? r.indexOf(t.column) : void 0,
    o = t.column ? a < 0 : void 0,
    s = t.column
      ? o
        ? { value: i.propertyValueWhenColumnIsMissing, isEmptyValue: !0 }
        : eE(e[a], t, a, i)
      : TT(e, t.schema, n, r, i),
    c = s.value,
    l = s.isEmptyValue,
    u = s.errors,
    d = s.children;
  return u
    ? { errors: u, children: d }
    : { value: c, isEmptyValue: l, children: d };
}
function eE(e, t, n, r) {
  var i = tE(e, t, r),
    a = i.value,
    o = i.isEmptyValue,
    s = i.error,
    c = i.reason;
  return s
    ? {
        errors: [
          pE({
            error: s,
            reason: c,
            column: t.column,
            columnIndex: n,
            valueType: t.type,
            value: e,
          }),
        ],
      }
    : { value: a, isEmptyValue: o };
}
function tE(e, t, n) {
  return e === void 0
    ? { value: n.propertyValueWhenColumnIsMissing, isEmptyValue: !0 }
    : e === xT
      ? { value: n.propertyValueWhenCellIsEmpty, isEmptyValue: !0 }
      : Array.isArray(t.type)
        ? nE(e, t, n)
        : rE(e, t, n);
}
function nE(e, t, n) {
  if (typeof e != `string`) return { error: `not_a_string` };
  var r = !0,
    i = [],
    a = [],
    o = cE(e, n.separatorCharacter).map(function (e) {
      if (!(i.length > 0)) {
        if (!e) (i.push(`invalid`), a.push(`syntax`));
        else {
          var o = rE(e, t, n),
            s = o.value,
            c = o.isEmptyValue,
            l = o.error,
            u = o.reason;
          if (l) (i.push(l), a.push(u));
          else return (r && !c && (r = !1), s);
        }
      }
    });
  return i.length > 0
    ? { error: i[0], reason: a[0] }
    : { value: o, isEmptyValue: r };
}
function rE(e, t, n) {
  if (e === xT) return { value: e, isEmptyValue: !0 };
  var r = t.type
    ? aE(e, Array.isArray(t.type) ? t.type[0] : t.type, n)
    : { value: e };
  if (r.error) return r;
  if (e === xT) return { value: e, isEmptyValue: !0 };
  if (t.oneOf) {
    var i = iE(r.value, t.oneOf);
    if (i) return i;
  }
  if (t.validate)
    try {
      t.validate(r.value);
    } catch (e) {
      return { error: e.message };
    }
  return { value: r.value, isEmptyValue: gE(r.value) };
}
function iE(e, t) {
  if (t.indexOf(e) < 0) return { error: `invalid`, reason: `unknown` };
}
function aE(e, t) {
  switch (t) {
    case String:
      return oE(e, rT);
    case Number:
      return oE(e, nT);
    case Date:
      return oE(e, aT);
    case Boolean:
      return oE(e, iT);
    default:
      if (typeof t != `function`)
        throw Error(`Unsupported schema \`type\`: ${(t && t.name) || t}`);
      return oE(e, t);
  }
}
function oE(e, t) {
  try {
    var n = t(e);
    return n === void 0 ? { value: xT } : { value: n };
  } catch (e) {
    var r = { error: e.message };
    return (e.reason && (r.reason = e.reason), r);
  }
}
function sE(e, t, n) {
  for (var r = 0, i = ``; n + r < e.length;) {
    var a = e[n + r];
    if (a === t) return [i, r];
    ((i += a), r++);
  }
  return [i, r];
}
function cE(e, t) {
  for (var n = [], r = 0; r < e.length;) {
    var i = sT(sE(e, t, r), 2),
      a = i[0],
      o = i[1];
    ((r += o + t.length), n.push(a.trim()));
  }
  return n;
}
function lE(e, t, n, r, i) {
  if (t) {
    if (uw(e)) return i.transformEmptyObject(e, { path: r });
    if (n) return i.transformEmptyArray(e, { path: r });
  }
  return e;
}
function uE(e, t) {
  return `${t ? t + `.` : ``}${e}`;
}
function dE(e, t, n, r, i, a, o, s, c, l) {
  var u = [],
    d = fE(e, a, o, s, c);
  if (
    (d &&
      n &&
      u.push(
        pE({
          error: `required`,
          column: e.column,
          columnIndex: l.indexOf(e.column),
          valueType: e.type,
          value: t,
        }),
      ),
    i)
  )
    for (var f = vT(i), p; !(p = f()).done;) {
      var m = p.value,
        h = dE(
          m.schemaEntry,
          m.value,
          m.isEmptyValue,
          m.errors,
          m.children,
          d,
          t,
          n,
          r,
          l,
        );
      h && (u = u.concat(h));
    }
  if (u.length > 0) return u;
}
function fE(e, t, n, r, i) {
  return t === !1 && (r || i)
    ? !1
    : e.required &&
        (typeof e.required == `boolean` ? e.required : !i && e.required(n));
}
function pE(e) {
  var t = e.column,
    n = e.columnIndex,
    r = e.valueType,
    i = e.value,
    a = e.error,
    o = e.reason,
    s = { error: a, column: t, columnIndex: n, value: i };
  return (o && (s.reason = o), r && (s.type = r), s);
}
function mE(e) {
  for (var t = 0, n = Object.keys(e); t < n.length; t++) {
    var r = n[t],
      i = dw(e[r]);
    if (oT(i.type) === `object` && !Array.isArray(i.type))
      throw Error(
        'When defining a nested schema, use a `schema` property instead of a `type` property',
      );
    if (!i.schema && !i.column)
      throw Error(`"column" not defined for schema entry "${r}".`);
  }
  hE(e, void 0);
}
function hE(e, t) {
  if (t !== void 0 && t !== !1)
    throw Error(
      `In a schema, a nested object can have a \`required\` property but the only allowed value is \`undefined\` or \`false\`. Otherwise, a "required" error for a nested object would have to include a specific \`column\` title and a nested object doesn't have one. You've specified the following \`required\`: ${t}`,
    );
  for (var n = 0, r = Object.keys(e); n < r.length; n++) {
    var i = r[n];
    if (uw(e[i].schema)) {
      if (e[i].column)
        throw Error(`In a schema, \`column\` property is only allowed when describing a property value rather than a nested object. Key: ${i}. Schema:
${JSON.stringify(e[i], null, 2)}`);
      hE(e[i].schema, e[i].required);
    }
  }
}
function gE(e) {
  return e == null;
}
var _E = {
  propertyValueWhenColumnIsMissing: void 0,
  propertyValueWhenCellIsEmpty: null,
  transformEmptyObject: function () {
    return null;
  },
  transformEmptyArray: function () {
    return null;
  },
  separatorCharacter: `,`,
};
function vE(e) {
  return e ? mT(mT({}, _E), e) : _E;
}
var yE = {};
function bE(e) {
  '@babel/helpers - typeof';
  return (
    (bE =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    bE(e)
  );
}
var xE = [`schema`];
function SE(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function CE(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? SE(Object(n), !0).forEach(function (t) {
          wE(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : SE(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function wE(e, t, n) {
  return (
    (t = TE(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function TE(e) {
  var t = EE(e, `string`);
  return bE(t) === `symbol` ? t : String(t);
}
function EE(e, t) {
  if (bE(e) !== `object` || e === null) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (bE(r) !== `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function eD(e, t) {
  if (e == null) return {};
  var n = tD(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        t.indexOf(r) >= 0 ||
          (Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r])));
  }
  return n;
}
function tD(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), t.indexOf(i) >= 0 || (n[i] = e[i]));
  return n;
}
function nD(e, t, n, r, i) {
  var a = i || {},
    o = a.schema,
    s = eD(a, xE);
  return nw(
    e,
    t,
    n,
    CE(CE({}, s), {}, { sheets: [r === void 0 ? 1 : r] }),
  ).then(function (e) {
    var t = e[0].data;
    return o ? ST(t, o, s) : t;
  });
}
function rD(e, t, n) {
  return (
    !n &&
      t &&
      typeof t != `number` &&
      typeof t != `string` &&
      ((n = t), (t = void 0)),
    a7(e).then(function (e) {
      return nD(h6, ub, e, t, n);
    })
  );
}
function iD(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = aD(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aD(e, t) {
  if (e) {
    if (typeof e == `string`) return oD(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? oD(e, t)
          : void 0
    );
  }
}
function oD(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function sD(e, t, n, r) {
  for (var i = ``, a = iD(t), o; !(o = a()).done;) {
    var s = o.value,
      c = s.files && s.files.transform && s.files.transform[e];
    if (c && c.insert) {
      var l = c.insert(n, r);
      l && (i += l);
    }
  }
  return i;
}
function cD(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = lD(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function lD(e, t) {
  if (e) {
    if (typeof e == `string`) return uD(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? uD(e, t)
          : void 0
    );
  }
}
function uD(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function dD(e, t, n, r, i) {
  for (var a = cD(n), o; !(o = a()).done;) {
    var s = o.value,
      c = s.files && s.files.transform && s.files.transform[t];
    c && c.transform && (e = c.transform(e, r, i));
  }
  return e;
}
function fD(e, t) {
  var n = t.isAttributeValue;
  return (
    (e = pD(e, `&`, `&amp;`)),
    (e = pD(e, `>`, `&gt;`)),
    (e = pD(e, `<`, `&lt;`)),
    n && ((e = pD(e, `'`, `&apos;`)), (e = pD(e, `"`, `&quot;`))),
    e
  );
}
function pD(e, t, n) {
  return e.replaceAll ? e.replaceAll(t, n) : e.replace(new RegExp(t, `g`), n);
}
var mD =
    /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\0-\x08\x0B\f\x0E-\x1F\uD800-\uDFFF\uFFFD\uFFFE\uFFFF]/g,
  hD = RegExp(
    `([\\x7F-\\x84]|[\\x86-\\x9F]|[\\uFDD0-\\uFDEF]|(?:\\uD83F[\\uDFFE\\uDFFF])|(?:\\uD87F[\\uDFFE\\uDFFF])|(?:\\uD8BF[\\uDFFE\\uDFFF])|(?:\\uD8FF[\\uDFFE\\uDFFF])|(?:\\uD93F[\\uDFFE\\uDFFF])|(?:\\uD97F[\\uDFFE\\uDFFF])|(?:\\uD9BF[\\uDFFE\\uDFFF])|(?:\\uD9FF[\\uDFFE\\uDFFF])|(?:\\uDA3F[\\uDFFE\\uDFFF])|(?:\\uDA7F[\\uDFFE\\uDFFF])|(?:\\uDABF[\\uDFFE\\uDFFF])|(?:\\uDAFF[\\uDFFE\\uDFFF])|(?:\\uDB3F[\\uDFFE\\uDFFF])|(?:\\uDB7F[\\uDFFE\\uDFFF])|(?:\\uDBBF[\\uDFFE\\uDFFF])|(?:\\uDBFF[\\uDFFE\\uDFFF]))`,
    `g`,
  );
function gD(e) {
  return (
    (e = e.replace(mD, function (e) {
      return e.length === 2 ? e : ``;
    })),
    (e = e.replace(hD, ``))
  );
}
var _D = /_(?=x[0-9A-Fa-f]{4}_)/g;
function vD(e) {
  return e.replace(_D, `_x005F_`);
}
function yD(e) {
  if (typeof e != `string`) throw TypeError(`Argument must be a string`);
  return ((e = gD(e)), (e = vD(e)), fD(e, { isAttributeValue: !0 }));
}
function bD(e) {
  if (typeof e != `string`) throw TypeError(`Argument must be a string`);
  return (e = gD(e))
    .replace(/[^a-zA-Z_0-9-.:]/g, ``)
    .replace(/^[^a-zA-Z_]+/, ``);
}
function xD(e) {
  return Object.keys(e)
    .map(function (t) {
      return `${bD(t)}="${yD(String(e[t]))}"`;
    })
    .reduce(function (e, t) {
      return e + ` ` + t;
    }, ``);
}
function SD(e, t) {
  return `<` + e + (t ? xD(t) : ``) + `>`;
}
function CD(e) {
  return `</` + e + `>`;
}
function wD(e, t) {
  return SD(e, t).slice(0, -1) + `/>`;
}
function TD(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ED(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ED(e, t) {
  if (e) {
    if (typeof e == `string`) return eO(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? eO(e, t)
          : void 0
    );
  }
}
function eO(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function tO(e, t, n, r, i, a, o, s) {
  for (var c = TD(s), l; !(l = c()).done;) {
    var u = l.value,
      d = u.files && u.files.transform && u.files.transform[e];
    if (d) {
      if (
        d.transformElementAttributes &&
        (n = d.transformElementAttributes(t, n || nO, i, o, a)) === void 0
      )
        throw Error("`transformElementAttributes()` can't return `undefined`");
      if (
        d.transformElementContent &&
        (r = d.transformElementContent(t, r || null, i, o, a)) === void 0
      )
        throw Error("`transformElementContent()` can't return `undefined`");
    }
  }
  return r ? SD(t, n) + r + CD(t) : wD(t, n);
}
var nO = {};
function rO(e, t, n) {
  var r = function (e, r, i, a) {
      return tO(`xl/workbook.xml`, e, r, i, a, iO, n, t);
    },
    i =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:mx="http://schemas.microsoft.com/office/mac/excel/2008/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:mv="urn:schemas-microsoft-com:mac:vml" xmlns:x14="http://schemas.microsoft.com/office/spreadsheetml/2009/9/main" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" xmlns:xm="http://schemas.microsoft.com/office/excel/2006/main">` +
      r(`workbookPr`) +
      r(`bookViews`, null, r(`workbookView`, null, null, 0)) +
      r(
        `sheets`,
        null,
        e
          .map(function (e, t) {
            var n = e.sheetId,
              i = e.sheetName;
            return r(
              `sheet`,
              { 'r:id': `rId${n}`, sheetId: n, name: i },
              null,
              t,
            );
          })
          .join(``),
      ) +
      r(`definedNames`) +
      r(`calcPr`) +
      sD(`xl/workbook.xml`, t, n) +
      `</workbook>`;
  return (i = dD(i, `xl/workbook.xml`, t, n));
}
var iO = {};
function aO(e, t, n) {
  var r =
    `<?xml version="1.0" ?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    e
      .map(function (e) {
        return `<Relationship Id="rId${e}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${e}.xml"/>`;
      })
      .join(``) +
    `<Relationship Id="rId${e.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/><Relationship Id="rId${e.length + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
    sD(`xl/_rels/workbook.xml.rels`, t, n) +
    `</Relationships>`;
  return (r = dD(r, `xl/_rels/workbook.xml.rels`, t, n));
}
function oO(e, t) {
  var n =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId-workbook-1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
    sD(`_rels/.rels`, e, t) +
    `</Relationships>`;
  return (n = dD(n, `_rels/.rels`, e, t));
}
function sO(e, t, n) {
  var r =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default ContentType="application/xml" Extension="xml"/><Default ContentType="application/vnd.openxmlformats-package.relationships+xml" Extension="rels"/><Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml" PartName="/xl/workbook.xml"/><Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml" PartName="/xl/sharedStrings.xml"/><Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml" PartName="/xl/styles.xml"/>` +
    e
      .map(function (e) {
        return `<Override ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml" PartName="/xl/worksheets/sheet${e}.xml"/>`;
      })
      .join(``) +
    e
      .map(function (e) {
        return cO(e);
      })
      .join(``) +
    sD(`[Content_Types].xml`, t, n) +
    `</Types>`;
  return (r = dD(r, `[Content_Types].xml`, t, n));
}
function cO(e) {
  return `<Override ContentType="application/vnd.openxmlformats-officedocument.drawing+xml" PartName="/xl/drawings/drawing${e}.xml"/>`;
}
function lO(e, t, n, r) {
  var i =
    uO +
    sD(`xl/drawings/drawing{id}.xml`, r, n, { sheetIndex: e, sheetId: t }) +
    dO;
  return (i = dD(i, `xl/drawings/drawing{id}.xml`, r, n, {
    sheetIndex: e,
    sheetId: t,
  }));
}
var uO = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">`,
  dO = `</xdr:wsDr>`;
function fO(e, t, n, r) {
  var i =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    sD(`xl/drawings/_rels/drawing{id}.xml.rels`, r, n, {
      sheetIndex: e,
      sheetId: t,
    }) +
    `</Relationships>`;
  return (i = dD(i, `xl/drawings/_rels/drawing{id}.xml.rels`, r, n, {
    sheetIndex: e,
    sheetId: t,
  }));
}
function pO(e, t, n, r) {
  return `${r ? `$` : ``}${hO(t + 1)}${n ? `$` : ``}${e + 1}`;
}
var mO = 26;
function hO(e) {
  var t = (e - 1) % mO,
    n = Math.floor((e - 1) / mO),
    r = String.fromCharCode(t + 97).toUpperCase();
  return n === 0 ? r : hO(n) + r;
}
function gO(e, t) {
  return xO(e) || bO(e, t) || vO(e, t) || _O();
}
function _O() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vO(e, t) {
  if (e) {
    if (typeof e == `string`) return yO(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? yO(e, t)
          : void 0
    );
  }
}
function yO(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function bO(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function xO(e) {
  if (Array.isArray(e)) return e;
}
function SO(e, t) {
  var n = gO(CO(t), 2),
    r = n[0],
    i = n[1];
  return !r || !i
    ? `<dimension ref="A1"/>`
    : `<dimension ref="${pO(0, 0)}:${pO(r - 1, i - 1)}"/>`;
}
function CO(e) {
  for (var t = e.length, n = 0, r = 0; r < t;)
    (n < e[r].length && (n = e[r].length), r++);
  return [t, n];
}
function wO(e, t, n, r, i) {
  if (!TO(n, r, i)) return ``;
  var a = { tabSelected: +(t === 0), workbookViewId: 0 };
  return (
    n === !1 && (a.showGridLines = !1),
    r && (a.rightToLeft = 1),
    typeof i == `number` && (a.zoomScale = Math.round(i * 100)),
    e(`sheetViews`, null, e(`sheetView`, a, null, 0))
  );
}
function TO(e, t, n) {
  return e === !1 || t || typeof n == `number`;
}
function EO(e, t, n) {
  if (!t) return ``;
  var r = t.width;
  if (!r) return ``;
  var i = n + 1;
  return e(`col`, { min: i, max: i, width: r, customWidth: 1 }, null, n);
}
function ek(e, t) {
  if (t) {
    var n = t
      .map(function (t, n) {
        return EO(e, t, n);
      })
      .join(``);
    if (n) return e(`cols`, null, n);
  }
  return ``;
}
function tk(e) {
  if (typeof e != `string`) throw TypeError(`Argument must be a string`);
  return ((e = gD(e)), (e = vD(e)), fD(e, { isAttributeValue: !1 }));
}
var nk = 864e5;
function rk(e) {
  var t = e.getTime() / nk + 25568;
  return (t >= 60 && t++, t);
}
function ik(e, t) {
  return lk(e) || ck(e, t) || ok(e, t) || ak();
}
function ak() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ok(e, t) {
  if (e) {
    if (typeof e == `string`) return sk(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? sk(e, t)
          : void 0
    );
  }
}
function sk(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ck(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function lk(e) {
  if (Array.isArray(e)) return e;
}
function uk(e, t, n, r, i, a, o) {
  if (r === null && a === void 0) return ``;
  var s = function () {
      return ` in row ${n + 1} colum ${t + 1}`;
    },
    c = function (e) {
      throw Error(`Invalid cell type${s()}: ${(e && e.name) || e}`);
    },
    l = { r: pO(n, t) };
  if ((a !== void 0 && (l.s = String(a)), r === null))
    return e(`c`, l, null, t);
  if (i === Date && a === void 0)
    throw Error(
      `No \`format\` for \`Date\`${s()}. Perhaps set a global \`dateFormat\``,
    );
  var u = fk(i, r, o, s, c),
    d = dk(i, c);
  d && (l.t = d);
  var f = ik(mk(i), 2),
    p = f[0],
    m = f[1];
  return e(`c`, l, p + u + m, t);
}
function dk(e, t) {
  switch (e) {
    case String:
      return `s`;
    case Number:
    case Date:
      return;
    case Boolean:
      return `b`;
    case `Formula`:
      return;
    default:
      t(e);
  }
}
function fk(e, t, n, r, i) {
  var a = function (e) {
    throw Error(`Invalid cell value${r()}: ${t}. Expected a ${e}`);
  };
  switch (e) {
    case String:
      if (typeof t == `string`) return n(t);
      a(`string`);
    case Number:
      if (typeof t == `number`) return String(t);
      a(`number`);
    case Date:
      if (t instanceof Date) return String(rk(t));
      a(`Date`);
    case Boolean:
      if (typeof t == `boolean`) return t ? `1` : `0`;
      a(`boolean`);
    case `Formula`:
      if (typeof t == `string`) return tk(t);
      a(`string`);
    default:
      i(e);
  }
}
var pk = /</g;
function mk(e) {
  var t = hk(e);
  return [t, t.replace(pk, `</`)];
}
function hk(e) {
  return e === `Formula` ? `<f>` : `<v>`;
}
function gk(e) {
  var t = e.align,
    n = e.alignVertical,
    r = e.textRotation,
    i = e.indent,
    a = e.wrap;
  return !!(t || n || typeof r == `number` || i || a);
}
function _k(e) {
  var t = e.borderColor,
    n = e.borderStyle,
    r = e.leftBorderColor,
    i = e.leftBorderStyle,
    a = e.rightBorderColor,
    o = e.rightBorderStyle,
    s = e.topBorderColor,
    c = e.topBorderStyle,
    l = e.bottomBorderColor,
    u = e.bottomBorderStyle;
  return !!(t || n || r || i || a || o || s || c || l || u);
}
function vk(e) {
  var t = e.backgroundColor,
    n = e.fillPatternStyle,
    r = e.fillPatternColor;
  return !!(t || (n && r));
}
function yk(e) {
  var t = e.fontFamily,
    n = e.fontSize,
    r = e.fontWeight,
    i = e.fontStyle,
    a = e.textDecoration,
    o = e.textColor;
  return !!(
    t ||
    typeof n == `number` ||
    r ||
    i ||
    (a && Object.keys(a).length > 0) ||
    o
  );
}
function bk(e, t) {
  var n = e.align,
    r = e.alignVertical,
    i = e.textRotation,
    a = e.indent,
    o = e.wrap,
    s = e.fontFamily,
    c = e.fontSize,
    l = e.fontWeight,
    u = e.fontStyle,
    d = e.textDecoration,
    f = e.textColor,
    p = e.backgroundColor,
    m = e.fillPatternStyle,
    h = e.fillPatternColor,
    g = e.borderColor,
    _ = e.borderStyle,
    v = e.leftBorderColor,
    y = e.leftBorderStyle,
    b = e.rightBorderColor,
    x = e.rightBorderStyle,
    S = e.topBorderColor,
    C = e.topBorderStyle,
    w = e.bottomBorderColor,
    T = e.bottomBorderStyle;
  if (
    gk({ align: n, alignVertical: r, textRotation: i, indent: a, wrap: o }) ||
    yk({
      fontFamily: s,
      fontSize: c,
      fontWeight: l,
      fontStyle: u,
      textDecoration: d,
      textColor: f,
    }) ||
    vk({ backgroundColor: p, fillPatternStyle: m, fillPatternColor: h }) ||
    _k({
      borderColor: g,
      borderStyle: _,
      leftBorderColor: v,
      leftBorderStyle: y,
      rightBorderColor: b,
      rightBorderStyle: x,
      topBorderColor: S,
      topBorderStyle: C,
      bottomBorderColor: w,
      bottomBorderStyle: T,
    })
  )
    return xk({
      align: n,
      alignVertical: r,
      textRotation: i,
      indent: a,
      wrap: o,
      fontFamily: s,
      fontSize: c,
      fontWeight: l,
      fontStyle: u,
      textDecoration: d,
      textColor: f,
      backgroundColor: p,
      fillPatternStyle: m,
      fillPatternColor: h,
      borderColor: g,
      borderStyle: _,
      leftBorderColor: v,
      leftBorderStyle: y,
      rightBorderColor: b,
      rightBorderStyle: x,
      topBorderColor: S,
      topBorderStyle: C,
      bottomBorderColor: w,
      bottomBorderStyle: T,
    });
}
function xk(e) {
  var t = {};
  for (var n in e) e[n] !== void 0 && (t[n] = e[n]);
  return t;
}
var Sk = {}.constructor;
function Ck(e) {
  return e != null && e.constructor === Sk;
}
function wk(e) {
  return Ck(e);
}
function Tk(e) {
  '@babel/helpers - typeof';
  return (
    (Tk =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    Tk(e)
  );
}
function Ek(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function eA(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ek(Object(n), !0).forEach(function (t) {
          tA(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ek(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function tA(e, t, n) {
  return (
    (t = nA(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function nA(e) {
  var t = rA(e, `string`);
  return Tk(t) == `symbol` ? t : t + ``;
}
function rA(e, t) {
  if (Tk(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (Tk(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function iA(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = aA(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aA(e, t) {
  if (e) {
    if (typeof e == `string`) return oA(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? oA(e, t)
          : void 0
    );
  }
}
function oA(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function sA(e, t, n) {
  for (
    var r = arguments.length, i = Array(r > 3 ? r - 3 : 0), a = 3;
    a < r;
    a++
  )
    i[a - 3] = arguments[a];
  for (var o, s = iA(t), c; !(c = s()).done;) {
    var l = c.value;
    wk(l) && l.height && (o === void 0 || o < l.height) && (o = l.height);
  }
  var u = n,
    d = t.map(function (t, n) {
      return cA.apply(void 0, [e, t, n, u].concat(i));
    }),
    f = { r: n + 1 };
  return (o && ((f.ht = o), (f.customHeight = 1)), e(`row`, f, d.join(``), n));
}
function cA(e, t, n, r, i, a, o, s, c) {
  if (lA(t)) return ``;
  var l = wk(t) ? t : { value: t },
    u = bk(l, c),
    d = l.type,
    f = l.value,
    p = l.format;
  if (
    (lA(f)
      ? (f = null)
      : d === void 0 &&
        (d = uA(f)) === void 0 &&
        ((d = String), (f = String(f))),
    p)
  ) {
    var m = function () {
      return ` in row ${r + 1} column ${n + 1}`;
    };
    if (d !== Date && d !== Number && d !== String && d !== `Formula`)
      throw Error(`\`format\` not supported for cell${m()}`);
    if (d === String && p !== `@`)
      throw Error(`Unsupported \`format\` for text cell${m()}: ${p}`);
  } else d === Date && (p = s);
  var h = !!p,
    g = !!u,
    _;
  return (
    (o || h || g) && (_ = i(eA({ format: p }, u))), uk(e, n, r, f, d, _, a)
  );
}
function lA(e) {
  return e == null || e === ``;
}
function uA(e) {
  switch (Tk(e)) {
    case `string`:
      return String;
    case `number`:
      return Number;
    case `boolean`:
      return Boolean;
    default:
      if (e instanceof Date) return Date;
  }
}
function dA(e, t) {
  for (
    var n = arguments.length, r = Array(n > 2 ? n - 2 : 0), i = 2;
    i < n;
    i++
  )
    r[i - 2] = arguments[i];
  return e(
    `sheetData`,
    null,
    t
      .map(function (t, n) {
        return sA.apply(void 0, [e, t, n].concat(r));
      })
      .join(``),
  );
}
function fA(e, t) {
  for (
    var n = [],
      r = function () {
        e = e.slice();
        for (var t = 0; t < e.length;) ((e[t] = e[t].slice()), t++);
        return (
          (r = function () {
            return e;
          }),
          e
        );
      },
      i = 0;
    i < e.length;
  ) {
    for (var a = e[i], o = 0; o < a.length;) {
      var s = a[o];
      if (s) {
        var c = s.rowSpan,
          l = c === void 0 ? 1 : c,
          u = typeof s.span == `number` ? s.span : s.columnSpan;
        (typeof u != `number` && (u = 1),
          (u > 1 || l > 1) &&
            (pA(e, i, o, u, l, r, t),
            n.push([
              [i, o],
              [i + (l ? l - 1 : 0), o + (u ? u - 1 : 0)],
            ])));
      }
      o++;
    }
    i++;
  }
  return { sheetData: e, mergedCells: n };
}
function pA(e, t, n, r, i, a, o) {
  var s = bk(e[t][n], o);
  s && (e = a());
  for (var c = t; c <= t + (i - 1);) {
    for (var l = n; l <= n + (r - 1);) {
      var u = e[c][l];
      if (c > t || l > n) {
        if (u != null)
          throw Error(
            `When a cell has \`columnSpan\` or \`rowSpan\`, any overshadowed cells must be \`null\` or \`undefined\`. Cell in row ${t + 1} column ${n + 1} has \`columnSpan\` ${r} and \`rowSpan\` ${i}. Cell in row ${c + 1} column ${l + 1} is neither \`null\` nor \`undefined\`: ${JSON.stringify(u)}`,
          );
        s && (e[c][l] = s);
      }
      l++;
    }
    c++;
  }
}
function mA(e, t) {
  return yA(e) || vA(e, t) || gA(e, t) || hA();
}
function hA() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gA(e, t) {
  if (e) {
    if (typeof e == `string`) return _A(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? _A(e, t)
          : void 0
    );
  }
}
function _A(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function vA(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function yA(e) {
  if (Array.isArray(e)) return e;
}
function bA(e, t) {
  if (t.length === 0) return ``;
  var n = t
    .map(function (t, n) {
      var r = mA(t, 2),
        i = r[0],
        a = r[1];
      return e(
        `mergeCell`,
        { ref: pO(i[0], i[1]) + `:` + pO(a[0], a[1]) },
        null,
        n,
      );
    })
    .join(``);
  return e(`mergeCells`, { count: t.length }, n);
}
function xA(e, t) {
  return t
    ? e(`pageMargins`, {
        left: 0.7,
        right: 0.7,
        top: 0.75,
        bottom: 0.75,
        header: 0.3,
        footer: 0.3,
      })
    : ``;
}
function SA(e, t) {
  return t ? e(`pageSetup`, { paperSize: 9, orientation: yD(t) }) : ``;
}
function CA(e) {
  return e(`drawing`, { 'r:id': `rId-drawing-1` });
}
function wA(e, t, n) {
  var r = e.sheetData,
    i = e.sheetOptions,
    a = e.sheetIndex,
    o = e.sheetId,
    s = e.hasDefaultFont,
    c = e.findOrCreateCellStyle,
    l = e.findOrCreateSharedString,
    u = i.columns,
    d = i.dateFormat,
    f = i.orientation,
    p = i.showGridLines,
    m = i.rightToLeft,
    h = i.zoomScale,
    g = fA(r, { features: n }),
    _ = g.sheetData,
    v = g.mergedCells,
    y = { sheetIndex: a, sheetId: o },
    b = function (e, t, r, a) {
      return tO(`xl/worksheets/sheet{id}.xml`, e, t, r, a, y, i, n);
    },
    x =
      `<?xml version="1.0" ?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:mv="urn:schemas-microsoft-com:mac:vml" xmlns:mx="http://schemas.microsoft.com/office/mac/excel/2008/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:x14="http://schemas.microsoft.com/office/spreadsheetml/2009/9/main" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" xmlns:xm="http://schemas.microsoft.com/office/excel/2006/main">` +
      SO(b, _) +
      wO(b, a, p, m, h) +
      ek(b, u) +
      dA(b, _, c, l, s, d, n) +
      bA(b, v) +
      xA(b, f) +
      SA(b, f) +
      (t ? `` : CA(b)) +
      sD(`xl/worksheets/sheet{id}.xml`, n, i, { sheetIndex: a, sheetId: o }) +
      `</worksheet>`;
  return (x = dD(x, `xl/worksheets/sheet{id}.xml`, n, i, {
    sheetIndex: a,
    sheetId: o,
  }));
}
function TA(e, t, n, r, i) {
  var a =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    (r
      ? ``
      : `<Relationship Id="rId-drawing-1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${t}.xml"/>`) +
    sD(`xl/worksheets/_rels/sheet{id}.xml.rels`, i, n, {
      sheetIndex: e,
      sheetId: t,
    }) +
    `</Relationships>`;
  return (a = dD(a, `xl/worksheets/_rels/sheet{id}.xml.rels`, i, n, {
    sheetIndex: e,
    sheetId: t,
  }));
}
function EA(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ej(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ej(e, t) {
  if (e) {
    if (typeof e == `string`) return tj(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? tj(e, t)
          : void 0
    );
  }
}
function tj(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function nj(e) {
  var t = `<?xml version="1.0"?>`;
  t += `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`;
  for (var n = EA(e), r; !(r = n()).done;) {
    var i = r.value,
      a = i.trim().length === i.length ? `` : ` xml:space="preserve"`;
    ((t += `<si><t${a}>`), (t += tk(i)), (t += `</t></si>`));
  }
  return (t += `</sst>`);
}
function rj(e) {
  if (e[0] !== `#`) throw Error(`Color must start with "#": ${e}`);
  return `FF${e.slice(1).toUpperCase()}`;
}
function ij(e) {
  var t = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {})
      .conditionalFormatting,
    n = e.backgroundColor,
    r = e.fillPatternStyle,
    i = e.fillPatternColor,
    a = !r || r === `solid`;
  if (!vk(e)) return `<fill><patternFill patternType="none"/></fill>`;
  var o = `<fill>`;
  return (
    (o += `<patternFill patternType="${a ? `solid` : r}">`),
    (o += `<fgColor rgb="${yD(rj(a ? n : i))}"/>`),
    (o += `<bgColor ${a && !t ? `indexed="64"` : `rgb="` + yD(rj(n)) + `"`}/>`),
    (o += `</patternFill>`),
    (o += `</fill>`)
  );
}
function aj(e) {
  var t = e.borderColor,
    n = e.borderStyle,
    r = e.leftBorderColor,
    i = e.leftBorderStyle,
    a = e.rightBorderColor,
    o = e.rightBorderStyle,
    s = e.topBorderColor,
    c = e.topBorderStyle,
    l = e.bottomBorderColor,
    u = e.bottomBorderStyle,
    d = { style: i || n, color: r || t },
    f = { style: o || n, color: a || t },
    p = { style: c || n, color: s || t },
    m = { style: u || n, color: l || t },
    h = `<border>`;
  return (
    (h += oj(`left`, d)),
    (h += oj(`right`, f)),
    (h += oj(`top`, p)),
    (h += oj(`bottom`, m)),
    (h += `<diagonal/>`),
    (h += `</border>`)
  );
}
function oj(e, t) {
  var n = t.style,
    r = t.color;
  r && !n && (n = `thin`);
  var i = !!r;
  return (
    `<${e}` +
    (n ? ` style="${yD(n)}"` : ``) +
    (i ? `>` : `/>`) +
    (r ? `<color rgb="${yD(rj(r))}"/>` : ``) +
    (i ? `</${e}>` : ``)
  );
}
function sj(e) {
  (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {})
    .isDefaultGenericFont;
  var t = e.fontFamily,
    n = e.fontSize,
    r = e.fontWeight,
    i = e.fontStyle,
    a = e.textDecoration,
    o = e.textColor,
    s = `<font>`;
  return (
    t && (s += `<name val="${yD(t)}"/>`),
    typeof n == `number` && (s += `<sz val="${n}"/>`),
    (s += `<family val="2"/>`),
    t || typeof n == `number` || (s += `<scheme val="minor"/>`),
    r === `bold` && (s += `<b/>`),
    i === `italic` && (s += `<i/>`),
    a &&
      (a.strikethrough && (s += `<strike/>`),
      a.underline
        ? (s += `<u/>`)
        : a.doubleUnderline && (s += `<u val="double"/>`)),
    (s += o ? `<color rgb="${yD(rj(o))}"/>` : `<color theme="1"/>`),
    (s += `</font>`)
  );
}
function cj(e) {
  var t = e.align,
    n = e.alignVertical,
    r = e.textRotation,
    i = e.indent,
    a = e.wrap;
  return (
    `<alignment` +
    (t ? ` horizontal="${yD(t)}"` : ``) +
    (n ? ` vertical="${yD(n)}"` : ``) +
    (r ? ` textRotation="${uj(lj(r))}"` : ``) +
    (i ? ` indent="${yD(String(i))}"` : ``) +
    (a ? ` wrapText="1"` : ``) +
    `/>`
  );
}
function lj(e) {
  if (!(e >= -90 && e <= 90))
    throw Error(`Invalid text rotation angle: ${e}. Must be -90 to 90`);
  return e;
}
function uj(e) {
  return e < 0 ? 90 - e : e;
}
function dj(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = fj(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fj(e, t) {
  if (e) {
    if (typeof e == `string`) return pj(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? pj(e, t)
          : void 0
    );
  }
}
function pj(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function mj(e) {
  return gj[e];
}
for (
  var hj = [
      [
        `General`,
        `0`,
        `0.00`,
        `#,##0`,
        `#,##0.00`,
        ,
        ,
        ,
        ,
        `0%`,
        `0.00%`,
        `0.00E+00`,
        `# ?/?`,
        `# ??/??`,
        `mm-dd-yy`,
        `d-mmm-yy`,
        `d-mmm`,
        `mmm-yy`,
        `h:mm AM/PM`,
        `h:mm:ss AM/PM`,
        `h:mm`,
        `h:mm:ss`,
        `m/d/yy h:mm`,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        `#,##0 ;(#,##0)`,
        `#,##0 ;[Red](#,##0)`,
        `#,##0.00;(#,##0.00)`,
        `#,##0.00;[Red](#,##0.00)`,
        ,
        ,
        ,
        ,
        `mm:ss`,
        `[h]:mm:ss`,
        `mmss.0`,
        `##0.0E+0`,
        `@`,
      ],
      [
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        `m/d/yyyy`,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        `m/d/yyyy h:mm`,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        `#,##0_);(#,##0)`,
        `#,##0_);[Red](#,##0)`,
        `#,##0.00_);(#,##0.00)`,
        `#,##0.00_);[Red](#,##0.00)`,
        ,
        ,
        ,
        ,
        ,
        ,
        `mm:ss.0`,
      ],
    ],
    gj = {},
    _j = 0,
    vj = hj;
  _j < vj.length;
  _j++
)
  for (var yj = vj[_j], bj = 0, xj = dj(yj), Sj; !(Sj = xj()).done;) {
    var Cj = Sj.value;
    (Cj && (gj[Cj] = bj), bj++);
  }
function wj(e) {
  '@babel/helpers - typeof';
  return (
    (wj =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    wj(e)
  );
}
function Tj(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ej(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Tj(Object(n), !0).forEach(function (t) {
          eM(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Tj(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function eM(e, t, n) {
  return (
    (t = tM(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function tM(e) {
  var t = nM(e, `string`);
  return wj(t) == `symbol` ? t : t + ``;
}
function nM(e, t) {
  if (wj(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (wj(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function rM(e) {
  var t = [],
    n = {},
    r = [],
    i = {},
    a = [],
    o = {},
    s = [],
    c = {},
    l = [],
    u = {},
    d = a.length;
  ((o[iM(e)] = d), a.push(e || {}));
  var f = {};
  ((c[iM(f)] = s.length), s.push(f));
  var p = {};
  ((u[iM(p)] = l.length), l.push(p), s.push({ gray125: !0 }));
  function m(f) {
    var p = f.format,
      m = f.align,
      h = f.alignVertical,
      g = f.textRotation,
      _ = f.indent,
      v = f.wrap,
      y = f.fontFamily,
      b = f.fontSize,
      x = f.fontWeight,
      S = f.fontStyle,
      C = f.textDecoration,
      w = f.textColor,
      T = f.backgroundColor,
      E = f.fillPatternStyle,
      D = f.fillPatternColor,
      O = f.borderColor,
      k = f.borderStyle,
      A = f.leftBorderColor,
      j = f.leftBorderStyle,
      M = f.rightBorderColor,
      N = f.rightBorderStyle,
      P = f.topBorderColor,
      F = f.topBorderStyle,
      ee = f.bottomBorderColor,
      I = f.bottomBorderStyle,
      L = {
        fontFamily: y,
        fontSize: b,
        fontWeight: x,
        fontStyle: S,
        textDecoration: C,
        textColor: w,
      },
      R = { backgroundColor: T, fillPatternStyle: E, fillPatternColor: D },
      z = {
        borderColor: O,
        borderStyle: k,
        leftBorderColor: A,
        leftBorderStyle: j,
        rightBorderColor: M,
        rightBorderStyle: N,
        topBorderColor: P,
        topBorderStyle: F,
        bottomBorderColor: ee,
        bottomBorderStyle: I,
      },
      B = { align: m, alignVertical: h, textRotation: g, indent: _, wrap: v },
      V = iM(p),
      te = iM(L),
      ne = iM(R),
      H = iM(z),
      re = iM(f);
    return i[re] === void 0
      ? (function () {
          var f;
          p &&
            ((f = mj(p)) === void 0 && (f = n[V]),
            f === void 0 && ((f = 164 + t.length), (n[V] = f), t.push(p)));
          var m;
          yk(L)
            ? (m = o[te]) === void 0 &&
              ((m = a.length),
              (o[te] = m),
              a.push(
                Ej(
                  Ej({}, L),
                  {},
                  {
                    fontSize: L.fontSize || (e && e.fontSize),
                    fontFamily: L.fontFamily || (e && e.fontFamily),
                  },
                ),
              ))
            : e && (m = d);
          var h;
          vk(R) &&
            (h = c[ne]) === void 0 &&
            ((h = s.length),
            (c[ne] = h),
            s.push({
              backgroundColor: T,
              fillPatternStyle: E,
              fillPatternColor: D,
            }));
          var g;
          _k(z) &&
            (g = u[H]) === void 0 &&
            ((g = l.length), (u[H] = g), l.push(z));
          var _ = r.length;
          return (
            (i[re] = _),
            r.push({
              formatId: f,
              fontId: m,
              fillId: h,
              borderId: g,
              alignment: B,
            }),
            _
          );
        })()
      : i[re];
  }
  return (
    m({}),
    {
      getCellStyles: function () {
        return { formats: t, styles: r, fonts: a, fills: s, borders: l };
      },
      findOrCreateCellStyle: m,
    }
  );
}
function iM(e) {
  return JSON.stringify(e);
}
function aM(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = oM(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oM(e, t) {
  if (e) {
    if (typeof e == `string`) return sM(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? sM(e, t)
          : void 0
    );
  }
}
function sM(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function cM(e, t, n) {
  var r = e.formats,
    i = e.styles,
    a = e.fonts,
    o = e.fills,
    s = e.borders,
    c = `<?xml version="1.0" ?>`;
  if (
    ((c += `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`),
    r.length > 0)
  ) {
    c += `<numFmts count="${r.length}">`;
    for (var l = 0; l < r.length; l++)
      c += `<numFmt numFmtId="${164 + l}" formatCode="${yD(r[l])}"/>`;
    c += `</numFmts>`;
  }
  c += `<fonts count="${a.length}">`;
  for (var u = aM(a), d; !(d = u()).done;) {
    var f = d.value;
    c += sj(f);
  }
  ((c += `</fonts>`), (c += `<fills count="${o.length}">`));
  for (var p = aM(o), m; !(m = p()).done;) {
    var h = m.value;
    h.gray125
      ? ((c += `<fill>`),
        (c += `<patternFill patternType="gray125"/>`),
        (c += `</fill>`))
      : (c += ij(h));
  }
  ((c += `</fills>`), (c += `<borders count="${s.length}">`));
  for (var g = aM(s), _; !(_ = g()).done;) {
    var v = _.value;
    c += aj(v);
  }
  ((c += `</borders>`), (c += `<cellXfs count="${i.length}">`));
  for (var y = aM(i), b; !(b = y()).done;) {
    var x = b.value,
      S = x.fontId,
      C = x.fillId,
      w = x.borderId,
      T = x.alignment,
      E = x.formatId;
    c +=
      `<xf ` +
      [
        E === void 0 ? void 0 : `numFmtId="${E}" applyNumberFormat="1"`,
        S === void 0 ? void 0 : `fontId="${S}" applyFont="1"`,
        C === void 0 ? void 0 : `fillId="${C}" applyFill="1"`,
        w === void 0 ? void 0 : `borderId="${w}" applyBorder="1"`,
        gk(T) ? `applyAlignment="1"` : void 0,
      ]
        .filter(function (e) {
          return e;
        })
        .join(` `) +
      `>` +
      (gk(T) ? cj(T) : ``) +
      `</xf>`;
  }
  return (
    (c += `</cellXfs>`),
    (c += sD(`xl/styles.xml`, n, t)),
    (c += `</styleSheet>`),
    (c = dD(c, `xl/styles.xml`, n, t))
  );
}
function lM(e) {
  return (
    e &&
    e.some(function (e) {
      return typeof (e.cell || e.value) == `function`;
    })
  );
}
function uM(e, t) {
  var n;
  return (
    t.some(function (e) {
      return e.header;
    }) &&
      (n = t.map(function (e) {
        return e.header || null;
      })),
    (n ? [n] : []).concat(
      e.map(function (e, n) {
        return t.map(function (t) {
          var r = t.cell,
            i = t.value,
            a = t.type;
          return r ? r(e, n) : { type: a, value: i(e, n) };
        });
      }),
    )
  );
}
var dM = [`data`, `objects`];
function fM(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = pM(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function pM(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function mM(e, t, n) {
  if (Array.isArray(e)) {
    if (hM(e)) {
      if (Array.isArray(e[0]) && e[0].length > 0 && Array.isArray(e[0][0]))
        throw Error(`To write multiple sheets, pass an array of sheet objects`);
      return gM(e, null, t, n);
    }
    if (Ck(e[0]))
      return Ck(t) && lM(t.columns)
        ? gM(null, e, t, n)
        : {
            sheets: e.map(function (e, t) {
              var n = e.data,
                r = e.objects,
                i = fM(e, dM);
              if (!n) throw Error(`No \`data\` for sheet #${t + 1}`);
              if (i.schema)
                throw Error('Rename `schema` parameter to `columns`');
              return { data: r ? uM(r, i.columns) : n, options: i };
            }),
            options: t || {},
          };
  }
  throw Error(`Invalid argument`);
}
function hM(e) {
  return e.length === 0 || Array.isArray(e[0]);
}
function gM(e, t, n, r) {
  return {
    sheets: [{ data: t ? uM(t, n.columns) : e, options: n || {} }],
    options: r || {},
  };
}
function _M(e) {
  for (
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      n = t.tagName,
      r = t.stopAfterFirstMatch,
      i = new RegExp(yM(n), r ? void 0 : `g`),
      a = [],
      o;
    (o = i.exec(e)) !== null;
  ) {
    for (
      var s = o[0],
        c = n || o[1],
        l = {},
        u = RegExp(`\\s+([^\\s=>]+)(?:="([^\\s=>]+)")`, `g`),
        d = void 0;
      (d = u.exec(s)) !== null;
    )
      l[d[1]] = d[2];
    var f = {
      tagName: c,
      openingTagStartIndex: o.index,
      openingTagEndIndex: o.index + s.length - 1,
      openingTagAttributes: l,
      selfClosingTag: !1,
      closingTagStartIndex: void 0,
      closingTagEndIndex: void 0,
    };
    if (s[s.length - 2] === `/`) f.selfClosingTag = !0;
    else {
      var p = vM(e, f.openingTagEndIndex + 1, c);
      if (!p) throw Error(`Invalid XML: No closing tag: </${c}>`);
      ((f.closingTagStartIndex = p[0]), (f.closingTagEndIndex = p[1]));
    }
    if ((a.push(f), r)) break;
    i.lastIndex = f.selfClosingTag
      ? f.openingTagEndIndex + 1
      : f.closingTagEndIndex + 1;
  }
  return a;
}
function vM(e, t, n) {
  var r = RegExp(`<(/)?` + n + `(?:\\s+[^>]+|/)?>`, `g`);
  r.lastIndex = t;
  for (var i = 0, a; (a = r.exec(e)) !== null;) {
    var o = a[0];
    if (a[1]) {
      if (i > 0) i--;
      else return [a.index, a.index + o.length - 1];
    } else i++;
  }
}
function yM(e) {
  return `<` + (e || `([^\\s/>]+)`) + `(?:\\s+[^>]+|/)?>`;
}
function bM(e, t) {
  return _M(e, { tagName: t, stopAfterFirstMatch: !0 })[0];
}
function xM(e, t, n) {
  return n
    ? t.selfClosingTag
      ? e.slice(0, t.openingTagEndIndex - 1) +
        `>` +
        n +
        `</` +
        t.tagName +
        `>` +
        e.slice(t.openingTagEndIndex + 1)
      : e.slice(0, t.openingTagEndIndex + 1) +
        n +
        e.slice(t.closingTagStartIndex)
    : t.selfClosingTag
      ? e
      : e.slice(0, t.openingTagEndIndex) +
        `/>` +
        e.slice(t.closingTagEndIndex + 1);
}
function SM(e, t, n) {
  return t.selfClosingTag
    ? xM(e, t, n)
    : e.slice(0, t.closingTagStartIndex) + n + e.slice(t.closingTagStartIndex);
}
function CM(e, t) {
  return t.selfClosingTag
    ? ``
    : e.substring(t.openingTagEndIndex + 1, t.closingTagStartIndex);
}
function wM(e, t) {
  var n = t.openingTagEndIndex + 1;
  ((e.openingTagStartIndex += n),
    (e.openingTagEndIndex += n),
    e.selfClosingTag ||
      ((e.closingTagStartIndex += n), (e.closingTagEndIndex += n)));
}
function TM(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = EM(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function EM(e, t) {
  if (e) {
    if (typeof e == `string`) return eN(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? eN(e, t)
          : void 0
    );
  }
}
function eN(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function tN(e, t) {
  for (var n = _M(CM(e, t)), r = TM(n), i; !(i = r()).done;) wM(i.value, t);
  return n;
}
function nN(e, t, n) {
  return t.selfClosingTag
    ? xM(e, t, n)
    : e.slice(0, t.openingTagEndIndex + 1) +
        n +
        e.slice(t.openingTagEndIndex + 1);
}
var rN = {
  'xl/workbook.xml': [
    [
      `workbook`,
      [
        `workbookPr`,
        `bookViews`,
        `sheets`,
        `pivotCaches`,
        `definedNames`,
        `calcPr`,
      ],
    ],
  ],
  'xl/styles.xml': [
    [
      `styleSheet`,
      [
        `numFmts`,
        `fonts`,
        `fills`,
        `borders`,
        `cellStyleXfs`,
        `cellXfs`,
        `cellStyles`,
        `dxfs`,
        `tableStyles`,
      ],
    ],
  ],
  'xl/worksheets/sheet{id}.xml': [
    [
      `worksheet`,
      `sheetPr.dimension.sheetViews.sheetFormatPr.cols.sheetData.sheetCalcPr.sheetProtection.protectedRanges.scenarios.autoFilter.sortState.dataConsolidate.customSheetViews.mergeCells.phoneticPr.conditionalFormatting.dataValidations.hyperlinks.printOptions.pageMargins.pageSetup.headerFooter.rowBreaks.colBreaks.drawing.legacyDrawing.picture.oleObjects.controls.tableParts.extLst`.split(
        `.`,
      ),
    ],
  ],
};
function iN(e) {
  var t = rN[e];
  if (t) {
    for (
      var n = arguments.length, r = Array(n > 1 ? n - 1 : 0), i = 1;
      i < n;
      i++
    )
      r[i - 1] = arguments[i];
    if (r.length === 0) throw Error(`Parent element tag name(s) required`);
    for (
      var a = function () {
          var e = c[s],
            n = t.find(function (t) {
              return Array.isArray(t) ? t[0] === e : t === e;
            });
          if (!n) return { v: void 0 };
          if (Array.isArray(n)) t = n[1];
          else return { v: void 0 };
        },
        o,
        s = 0,
        c = r;
      s < c.length;
      s++
    )
      if ((o = a())) return o.v;
    if (t)
      return t.map(function (e) {
        return Array.isArray(e) ? e[0] : e;
      });
  }
}
function aN(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = oN(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oN(e, t) {
  if (e) {
    if (typeof e == `string`) return sN(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? sN(e, t)
          : void 0
    );
  }
}
function sN(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function cN(e, t, n) {
  for (
    var r = arguments.length, i = Array(r > 3 ? r - 3 : 0), a = 3;
    a < r;
    a++
  )
    i[a - 3] = arguments[a];
  if (typeof n == `string`) {
    var o = t,
      s = n;
    ((t = i.pop()), i.unshift(s), (n = iN.apply(void 0, [o].concat(i))));
  } else i.reverse();
  if (i.length === 0) throw Error(`Parent element tag name(s) required`);
  for (
    var c,
      l = function () {
        var t = d[u];
        if (
          !(c = c
            ? tN(e, c).find(function (e) {
                return e.tagName === t;
              })
            : bM(e, t))
        )
          throw Error(`Element not found: <${t}>`);
      },
      u = 0,
      d = i;
    u < d.length;
    u++
  )
    l();
  var f = t.match(lN);
  if (!f) throw Error(`No tag name found in: ${t}`);
  var p = f[1];
  if (!n || n.length < 2) return SM(e, c, t);
  var m = tN(e, c);
  if (m.length === 0) return SM(e, c, t);
  var h = n.indexOf(p);
  if (h < 0) return SM(e, c, t);
  for (
    var g = n.slice(0, h).reverse(),
      _ = function () {
        var n = b.value,
          r = m.find(function (e) {
            return e.tagName === n;
          });
        if (r)
          return {
            v:
              e.slice(
                0,
                r.selfClosingTag
                  ? r.openingTagEndIndex + 1
                  : r.closingTagEndIndex + 1,
              ) +
              t +
              e.slice(
                r.selfClosingTag
                  ? r.openingTagEndIndex + 1
                  : r.closingTagEndIndex + 1,
              ),
          };
      },
      v,
      y = aN(g),
      b;
    !(b = y()).done;
  )
    if ((v = _())) return v.v;
  return nN(e, c, t);
}
var lN = new RegExp(yM());
function uN(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = dN(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dN(e, t) {
  if (e) {
    if (typeof e == `string`) return fN(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? fN(e, t)
          : void 0
    );
  }
}
function fN(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var pN = {
  files: {
    transform: {
      'xl/worksheets/sheet{id}.xml': {
        transform: function (e, t, n) {
          (n.sheetIndex, n.sheetId);
          var r = t.conditionalFormatting;
          return r
            ? cN(e, `xl/worksheets/sheet{id}.xml`, `worksheet`, mN(r))
            : e;
        },
      },
      'xl/styles.xml': {
        insert: function (e) {
          var t = e
            .map(function (e) {
              return e.conditionalFormatting;
            })
            .filter(Boolean)
            .map(function (e) {
              return e.filter(function (e) {
                return e.style;
              });
            })
            .filter(function (e) {
              return e.length > 0;
            });
          if (t.length > 0) return vN(t);
        },
      },
    },
  },
};
function mN(e) {
  for (var t = ``, n = 0, r = uN(e), i; !(i = r()).done;) {
    var a = i.value,
      o = a.cellRange,
      s = o.from,
      c = o.to,
      l = pO(s.row - 1, s.column - 1) + `:` + pO(c.row - 1, c.column - 1);
    t += `<conditionalFormatting sqref="${l}">`;
    var u = n + 1;
    ((t += hN(a, u)), (t += `</conditionalFormatting>`), n++);
  }
  return t;
}
function hN(e, t) {
  var n = e.condition,
    r = e.dataBar,
    i = e.dxfId;
  if (n) {
    var a = n.formula,
      o = n.operator,
      s = n.value,
      c = n.value2;
    if (a)
      return `<cfRule type="expression" dxfId="${i}" priority="${t}"><formula>${tk(a)}</formula></cfRule>`;
    if (o)
      return (
        `<cfRule type="cellIs" operator="${_N(o)}" dxfId="${i}" priority="${t}"><formula>${tk(gN(s))}</formula>` +
        (_N(o) === `between` ? `<formula>${tk(gN(c))}</formula>` : ``) +
        `</cfRule>`
      );
  }
  if (r) {
    var l = r.color,
      u = r.showValue;
    return (
      `<cfRule type="dataBar" priority="${t}"><dataBar` +
      (u === !1 ? ` showValue="0"` : ``) +
      `><cfvo type="min"/><cfvo type="max"/><color rgb="${yD(rj(l))}"/></dataBar></cfRule>`
    );
  }
  throw Error(`Invalid conditional formatting rule:
${JSON.stringify(e, null, 2)}`);
}
function gN(e) {
  return typeof e == `string` ? `"` + e.replace(/"/g, `""`) + `"` : String(e);
}
function _N(e) {
  switch (e) {
    case `<`:
      return `lessThan`;
    case `>`:
      return `greaterThan`;
    case `<=`:
      return `lessThanOrEqual`;
    case `>=`:
      return `greaterThanOrEqual`;
    case `=`:
      return `equal`;
    case `!=`:
      return `notEqual`;
    case `...`:
      return `between`;
    default:
      throw Error(`Unknown conditional formatting operator: ${e}`);
  }
}
function vN(e) {
  for (var t = 0, n = uN(e), r; !(r = n()).done;) {
    var i = r.value;
    i && (t += i.length);
  }
  var a = ``;
  a += `<dxfs count="${t}">`;
  for (var o = uN(e), s; !(s = o()).done;) {
    var c = s.value;
    if (c)
      for (var l = uN(c), u; !(u = l()).done;) {
        var d = u.value.style,
          f = d.fontFamily,
          p = d.fontSize,
          m = d.fontWeight,
          h = d.fontStyle,
          g = d.textDecoration,
          _ = d.textColor,
          v = d.backgroundColor,
          y = d.fillPatternStyle,
          b = d.fillPatternColor,
          x = d.borderColor,
          S = d.borderStyle,
          C = d.leftBorderColor,
          w = d.leftBorderStyle,
          T = d.rightBorderColor,
          E = d.rightBorderStyle,
          D = d.topBorderColor,
          O = d.topBorderStyle,
          k = d.bottomBorderColor,
          A = d.bottomBorderStyle;
        a += `<dxf>`;
        var j = {
          fontFamily: f,
          fontSize: p,
          fontWeight: m,
          fontStyle: h,
          textDecoration: g,
          textColor: _,
        };
        if (yk(j)) {
          if (f)
            throw Error('Conditional formatting: `fontFamily` not allowed');
          if (typeof p == `number`)
            throw Error('Conditional formatting: `fontSize` not allowed');
          a += sj(j);
        }
        var M = {
          backgroundColor: v,
          fillPatternStyle: y,
          fillPatternColor: b,
        };
        vk(M) && (a += ij(M, { conditionalFormatting: !0 }));
        var N = {
          borderColor: x,
          borderStyle: S,
          leftBorderColor: C,
          leftBorderStyle: w,
          rightBorderColor: T,
          rightBorderStyle: E,
          topBorderColor: D,
          topBorderStyle: O,
          bottomBorderColor: k,
          bottomBorderStyle: A,
        };
        (_k(N) && (a += aj(N)), (a += `</dxf>`));
      }
  }
  return (a += `</dxfs>`);
}
function yN(e) {
  if (!e) throw Error('`contentType` required');
  var t = e.toLowerCase().replace(/.*\//, ``);
  if (!t) throw Error('Unsupported `contentType`: ' + e);
  return t;
}
function bN(e) {
  '@babel/helpers - typeof';
  return (
    (bN =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    bN(e)
  );
}
function xN(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = wN(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function SN(e) {
  return EN(e) || TN(e) || wN(e) || CN();
}
function CN() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wN(e, t) {
  if (e) {
    if (typeof e == `string`) return eP(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? eP(e, t)
          : void 0
    );
  }
}
function TN(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function EN(e) {
  if (Array.isArray(e)) return eP(e);
}
function eP(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function tP(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function nP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? tP(Object(n), !0).forEach(function (t) {
          rP(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : tP(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function rP(e, t, n) {
  return (
    (t = iP(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function iP(e) {
  var t = aP(e, `string`);
  return bN(t) == `symbol` ? t : t + ``;
}
function aP(e, t) {
  if (bN(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (bN(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var oP = {
  files: {
    transform: {
      '[Content_Types].xml': {
        insert: function (e) {
          var t = e.map(function (e) {
            return e.images;
          });
          if (t.some(Boolean)) return sP(t);
        },
      },
      'xl/drawings/drawing{id}.xml': {
        insert: function (e, t) {
          (t.sheetIndex, t.sheetId);
          var n = e.images;
          if (n) return uP({ images: n });
        },
      },
      'xl/drawings/_rels/drawing{id}.xml.rels': {
        insert: function (e, t) {
          var n = t.sheetIndex;
          t.sheetId;
          var r = e.images;
          if (r) return dP({ images: r, sheetIndex: n });
        },
      },
    },
    write: {
      files: function (e, t) {
        t.read;
        var n = e.map(function (e) {
          return e.images;
        });
        if (n.some(Boolean))
          return n
            .map(function (e, t) {
              return e
                ? e.reduce(function (e, n, r) {
                    return nP(
                      nP({}, e),
                      {},
                      rP(
                        {},
                        `xl/media/${lP(n, { sheetIndex: t, imageIndex: r })}`,
                        n.content,
                      ),
                    );
                  }, {})
                : {};
            })
            .reduce(function (e, t) {
              return nP(nP({}, e), t);
            }, {});
      },
    },
  },
};
function sP(e) {
  for (
    var t = e.reduce(function (e, t) {
        return [].concat(SN(e), SN(t || []));
      }, []),
      n = ``,
      r = xN(cP(t)),
      i;
    !(i = r()).done;
  ) {
    var a = i.value,
      o = a.fileExtension,
      s = a.contentType;
    n += `<Default Extension="${o}" ContentType="${s}"/>`;
  }
  return n;
}
function cP(e) {
  for (
    var t = [],
      n = function (e) {
        var n = yN(e.contentType);
        t.find(function (e) {
          return e.fileExtension === n;
        }) || t.push({ fileExtension: n, contentType: e.contentType });
      },
      r = xN(e),
      i;
    !(i = r()).done;
  )
    n(i.value);
  return t;
}
function lP(e, t) {
  var n = t.sheetIndex,
    r = t.imageIndex;
  return `sheet${n + 1}-image${r + 1}.${yN(e.contentType)}`;
}
function uP(e) {
  for (
    var t = e.images,
      n = ``,
      r = 0,
      i = function () {
        var e = o.value,
          t = r + 1,
          i = function (t) {
            return mP(t, e.dpi);
          };
        ((n += `<xdr:oneCellAnchor>`),
          (n += `<xdr:from>`),
          (n += `<xdr:col>${e.anchor.column - 1}</xdr:col>`),
          (n += `<xdr:colOff>${typeof e.offsetX == `number` ? i(e.offsetX) : 0}</xdr:colOff>`),
          (n += `<xdr:row>${e.anchor.row - 1}</xdr:row>`),
          (n += `<xdr:rowOff>${typeof e.offsetY == `number` ? i(e.offsetY) : 0}</xdr:rowOff>`),
          (n += `</xdr:from>`),
          (n += `<xdr:ext cx="${i(e.width)}" cy="${i(e.height)}"/>`),
          (n += `<xdr:pic>`),
          (n += `<xdr:nvPicPr>`),
          (n += `<xdr:cNvPr id="${t}" name="${e.title ? yD(e.title) : `Picture ` + t}" descr="${e.description ? yD(e.description) : ``}"/>`),
          (n += `<xdr:cNvPicPr>`),
          (n += `<a:picLocks noChangeAspect="1"/>`),
          (n += `</xdr:cNvPicPr>`),
          (n += `</xdr:nvPicPr>`),
          (n += `<xdr:blipFill>`),
          (n += `<a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="rId-image-${t}" cstate="print"/>`),
          (n += `<a:stretch>`),
          (n += `<a:fillRect/>`),
          (n += `</a:stretch>`),
          (n += `</xdr:blipFill>`),
          (n += `<xdr:spPr>`),
          (n += `<a:prstGeom prst="rect">`),
          (n += `<a:avLst/>`),
          (n += `</a:prstGeom>`),
          (n += `</xdr:spPr>`),
          (n += `</xdr:pic>`),
          (n += `<xdr:clientData/>`),
          (n += `</xdr:oneCellAnchor>`),
          r++);
      },
      a = xN(t),
      o;
    !(o = a()).done;
  )
    i();
  return n;
}
function dP(e) {
  var t = e.images,
    n = e.sheetIndex;
  return t
    .map(function (e, t) {
      return `<Relationship Id="rId-image-${t + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${lP(e, { sheetIndex: n, imageIndex: t })}"/>`;
    })
    .join(``);
}
var fP = 96,
  pP = 96;
function mP(e, t) {
  var n = fP;
  return Math.round(e * 9525 * (fP / n) * (pP / t));
}
function hP(e, t, n) {
  return t.selfClosingTag
    ? e.slice(0, t.openingTagStartIndex) + n + e.slice(t.openingTagEndIndex + 1)
    : e.slice(0, t.openingTagStartIndex) +
        n +
        e.slice(t.closingTagEndIndex + 1);
}
function gP(e, t, n) {
  var r = bM(CM(e, n), t);
  if (r) return (wM(r, n), r);
}
var _P = {
  files: {
    transform: {
      'xl/worksheets/sheet{id}.xml': {
        transform: function (e, t, n) {
          var r = n.sheetIndex,
            i = n.sheetId;
          if (vP(t)) {
            var a = t.stickyRowsCount,
              o = t.stickyColumnsCount,
              s = {
                ySplit: a || 0,
                xSplit: o || 0,
                topLeftCell: pO(a || 0, o || 0),
                activePane: `bottomRight`,
                state: `frozen`,
              },
              c = bM(e, `sheetView`);
            if (c) {
              var l = gP(e, `pane`, c),
                u = wD(`pane`, s);
              e = l ? hP(e, l, u) : SM(e, c, u);
            } else {
              if (bM(e, `sheetViews`))
                throw Error(
                  `xl/worksheets/sheet${i}.xml: <sheetView/> not found`,
                );
              var d = { tabSelected: +(r === 0), workbookViewId: 0 },
                f =
                  SD(`sheetViews`) +
                  SD(`sheetView`, d) +
                  wD(`pane`, s) +
                  CD(`sheetView`, d) +
                  CD(`sheetViews`);
              (bM(e, `worksheet`),
                (e = cN(e, `xl/worksheets/sheet{id}.xml`, `worksheet`, f)));
            }
          }
          return e;
        },
      },
      'xl/workbook.xml': {
        transform: function (e, t) {
          if (t.some(vP) && !bM(e, `workbookView`)) {
            if (bM(e, `bookViews`))
              throw Error(`xl/workbook.xml: <workbookView/> not found`);
            return cN(
              e,
              `xl/workbook.xml`,
              `workbook`,
              `<bookViews><workbookView/></bookViews>`,
            );
          }
          return e;
        },
      },
    },
  },
};
function vP(e) {
  return !!e.stickyRowsCount || !!e.stickyColumnsCount;
}
function yP(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = bP(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function bP(e, t) {
  if (e) {
    if (typeof e == `string`) return xP(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? xP(e, t)
          : void 0
    );
  }
}
function xP(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
var SP = {
  files: {
    transform: {
      'xl/worksheets/sheet{id}.xml': {
        transform: function (e, t, n) {
          n.sheetIndex;
          var r = t.autoFilter;
          return r
            ? cN(
                e,
                `xl/worksheets/sheet{id}.xml`,
                `worksheet`,
                `<autoFilter ref="${eF(r, t, !1)}"/>`,
              )
            : e;
        },
      },
      'xl/workbook.xml': {
        needsRowCounts: !0,
        transform: function (e, t) {
          var n = EP(t);
          if (n) {
            var r = bM(e, `definedNames`);
            return r
              ? SM(e, r, n)
              : cN(
                  e,
                  `xl/workbook.xml`,
                  `workbook`,
                  `<definedNames>${n}</definedNames>`,
                );
          }
          return e;
        },
      },
    },
  },
};
function CP(e, t) {
  return e === !0
    ? {
        from: { row: 1, column: 1 },
        to: { row: wP(t) || 1, column: TP(t) || 1 },
      }
    : e;
}
function wP(e) {
  var t = e.rowCount;
  if (isNaN(t)) throw Error(`Row count unknown`);
  return t;
}
function TP(e) {
  if (e.columns && lM(e.columns)) return e.columns.length;
  throw Error(`Column count unknown`);
}
function EP(e) {
  for (var t = ``, n = 0, r = yP(e), i; !(i = r()).done;) {
    var a = i.value,
      o = a.autoFilter,
      s = a.sheet;
    (o &&
      ((t += `<definedName name="_xlnm._FilterDatabase" localSheetId="${n}" hidden="1">`),
      (t += tk(`'${s.replace(/'/g, `''`)}'!${eF(o, a, !0)}`)),
      (t += `</definedName>`)),
      n++);
  }
  return t;
}
function eF(e, t, n) {
  e = CP(e, t);
  var r = pO(e.from.row - 1, e.from.column - 1, n, n),
    i = pO(e.to.row - 1, e.to.column - 1, n, n);
  return r + `:` + i;
}
function tF(e) {
  var t = [];
  return (
    t.push(pN),
    t.push(oP),
    t.push(_P),
    t.push(SP),
    e && (e.forEach(rF), (t = t.concat(e))),
    t
  );
}
var nF = [
  `[Content_Types].xml`,
  `_rels/.rels`,
  `xl/styles.xml`,
  `xl/workbook.xml`,
  `xl/_rels/workbook.xml.rels`,
  `xl/worksheets/sheet{id}.xml`,
  `xl/worksheets/_rels/sheet{id}.xml.rels`,
  `xl/drawings/drawing{id}.xml`,
  `xl/drawings/_rels/drawing{id}.xml.rels`,
];
function rF(e) {
  if (e.files && e.files.transform)
    for (var t = 0, n = Object.keys(e.files.transform); t < n.length; t++) {
      var r = n[t];
      if (nF.indexOf(r) < 0) throw Error(`Unknown file to transform: ${r}`);
    }
}
function iF() {
  var e = [],
    t = Object.create(null);
  return {
    getSharedStrings: function () {
      return e;
    },
    findOrCreateSharedString: function (n) {
      var r = t[n];
      return (r === void 0 && ((r = e.length), (t[n] = r), e.push(n)), r);
    },
  };
}
function aF(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = oF(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oF(e, t) {
  if (e) {
    if (typeof e == `string`) return sF(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? sF(e, t)
          : void 0
    );
  }
}
function sF(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function cF(e) {
  for (var t = aF(e), n; !(n = t()).done;) uF(n.value);
  dF(e);
}
var lF = /[\[\]\/\\:*?]+/;
function uF(e) {
  if (!e) throw Error(`Sheet name is ""`);
  if (e.length > 31) throw Error(`Sheet name too long (> 31): "${e}"`);
  if (lF.test(e)) throw Error(`Sheet name has illegal chars: "${e}"`);
  if (e[0] === `'` || e[e.length - 1] === `'`)
    throw Error(`Sheet name starts or ends with an apostrophe: "${e}"`);
}
function dF(e) {
  for (
    var t = e.map(function (e) {
        return e.toLowerCase();
      }),
      n = 0;
    n < e.length;
  ) {
    if (t.indexOf(e[n].toLowerCase()) !== n)
      throw Error(`Duplicate sheet name: "${e[n]}"`);
    n++;
  }
}
function fF(e, t, n) {
  var r = iF(),
    i = r.getSharedStrings,
    a = r.findOrCreateSharedString,
    o = mF(n),
    s = rM(o),
    c = s.getCellStyles,
    l = s.findOrCreateCellStyle,
    u = t.map(function (e) {
      return e.sheet;
    });
  cF(u);
  for (var d = [], f = 0; f < u.length;)
    (d.push({
      sheetData: e[f],
      sheetOptions: t[f],
      sheetIndex: f,
      sheetId: pF(f),
      hasDefaultFont: !!o,
      findOrCreateCellStyle: l,
      findOrCreateSharedString: a,
    }),
      f++);
  return {
    sheets: u.map(function (e, t) {
      var n = t;
      return { sheetId: pF(n), sheetName: e, sheetXmlParameters: d[n] };
    }),
    getSharedStrings: i,
    getCellStyles: c,
  };
}
function pF(e) {
  return String(e + 1);
}
function mF(e) {
  var t = e.fontFamily,
    n = e.fontSize;
  if (t || typeof n == `number`) return { fontFamily: t, fontSize: n };
}
function hF(e) {
  '@babel/helpers - typeof';
  return (
    (hF =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    hF(e)
  );
}
function gF(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function _F(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? gF(Object(n), !0).forEach(function (t) {
          vF(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : gF(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function vF(e, t, n) {
  return (
    (t = yF(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function yF(e) {
  var t = bF(e, `string`);
  return hF(t) == `symbol` ? t : t + ``;
}
function bF(e, t) {
  if (hF(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (hF(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function xF(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = SF(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function SF(e, t) {
  if (e) {
    if (typeof e == `string`) return CF(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? CF(e, t)
          : void 0
    );
  }
}
function CF(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function wF(e, t, n) {
  for (var r = n.read, i = {}, a = xF(e), o; !(o = a()).done;) {
    var s = o.value;
    if (s.files && s.files.write && s.files.write.files) {
      var c = s.files.write.files(t, { read: r });
      c && (i = _F(_F({}, i), c));
    }
  }
  return i;
}
function TF(e) {
  '@babel/helpers - typeof';
  return (
    (TF =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    TF(e)
  );
}
function EF(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function eI(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? EF(Object(n), !0).forEach(function (t) {
          tI(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : EF(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function tI(e, t, n) {
  return (
    (t = nI(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function nI(e) {
  var t = rI(e, `string`);
  return TF(t) == `symbol` ? t : t + ``;
}
function rI(e, t) {
  if (TF(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (TF(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function iI(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = aI(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aI(e, t) {
  if (e) {
    if (typeof e == `string`) return oI(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? oI(e, t)
          : void 0
    );
  }
}
function oI(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function sI(e, t, n) {
  var r = mM(e, t, n),
    i = r.sheets,
    a = r.options,
    o = i.map(function (e) {
      return e.data;
    }),
    s = i.map(function (e) {
      return e.options;
    });
  ((s = dI(s)), (s = fI(s)), (s = pI(s, o)));
  var c = tF(a.features),
    l = {},
    u = function (e) {
      return l[e];
    },
    d = function (e) {
      for (var t = 0, n = Object.keys(e); t < n.length; t++) {
        var r = n[t];
        (lI(r), uI(r, e[r]), (l[r] = e[r]));
      }
    },
    f = fF(o, s, a),
    p = f.sheets,
    m = f.getSharedStrings,
    h = f.getCellStyles;
  ((l[`[Content_Types].xml`] = sO(
    p.map(function (e) {
      return e.sheetId;
    }),
    c,
    s,
  )),
    (l[`_rels/.rels`] = oO(c, s)),
    (l[`xl/_rels/workbook.xml.rels`] = aO(
      p.map(function (e) {
        return e.sheetId;
      }),
      c,
      s,
    )),
    (l[`xl/workbook.xml`] = rO(
      p.map(function (e) {
        return { sheetId: e.sheetId, sheetName: e.sheetName };
      }),
      c,
      s,
    )));
  for (var g = 0, _ = iI(p), v; !(v = _()).done;) {
    var y = v.value,
      b = y.sheetId,
      x = y.sheetXmlParameters,
      S = s[g],
      C = lO(g, b, S, c),
      w = C === uO + dO;
    (w
      ? cI(l, `[Content_Types].xml`, cO(b))
      : ((l[`xl/drawings/drawing${b}.xml`] = C),
        (l[`xl/drawings/_rels/drawing${b}.xml.rels`] = fO(g, b, S, c))),
      (l[`xl/worksheets/sheet${b}.xml`] = wA(x, w, c)),
      (l[`xl/worksheets/_rels/sheet${b}.xml.rels`] = TA(g, b, S, w, c)),
      g++);
  }
  return (
    d(wF(c, s, { read: u })),
    (l[`xl/styles.xml`] = cM(h(), s, c)),
    (l[`xl/sharedStrings.xml`] = nj(m())),
    l
  );
}
function cI(e, t, n) {
  e[t] = e[t].replace(n, ``);
}
function lI(e) {
  if (e[0] === `/`) throw Error(`File path must not start with a slash (/)`);
}
function uI(e, t) {
  if (!t) throw Error(`File \`content\` not specified: ${e}`);
}
function dI(e) {
  return e.map(function (e, t) {
    return eI(eI({}, e), {}, { sheet: e.sheet || `Sheet${t + 1}` });
  });
}
function fI(e) {
  var t = 0;
  return e.map(function (e) {
    return eI(
      eI({}, e),
      {},
      {
        conditionalFormatting:
          e.conditionalFormatting &&
          e.conditionalFormatting.map(function (e) {
            return eI(eI({}, e), {}, { dxfId: e.style ? t++ : -1 });
          }),
      },
    );
  });
}
function pI(e, t) {
  return e.map(function (e, n) {
    return eI(eI({}, e), {}, { rowCount: t[n].length });
  });
}
function mI(e, t) {
  var n = {};
  return Promise.all(
    Object.keys(e).map(function (r) {
      if (e[r] instanceof Uint8Array) n[r] = e[r];
      else if (typeof e[r] == `string`) n[r] = hI(e[r]);
      else
        return t(e[r]).then(function (e) {
          n[r] = e;
        });
    }),
  ).then(function () {
    return n;
  });
}
function hI(e) {
  return CS(e);
}
function gI(e) {
  if (e instanceof C.default) return _I(e);
  if (e instanceof x.Blob) return vI(e);
  if (e instanceof x.Buffer) return Promise.resolve(e);
  throw Error(
    'Unsupported file content type. Expected: `Stream`, `Buffer` or `Blob`',
  );
}
function _I(e) {
  return new Promise(function (t, n) {
    var r = [];
    (e.on(`data`, function (e) {
      r.push(e);
    }),
      e.on(`end`, function () {
        t(x.Buffer.concat(r));
      }),
      e.on(`error`, n));
  });
}
function vI(e) {
  return e.arrayBuffer().then(function (e) {
    return new Uint8Array(e);
  });
}
function yI(e, { checkOpen: t = !0 } = {}) {
  return (
    typeof e == `object` &&
    !!e &&
    (e.writable ||
      e.readable ||
      !t ||
      (e.writable === void 0 && e.readable === void 0)) &&
    typeof e.pipe == `function`
  );
}
var bI = (e, t, n) => {
    let r,
      i,
      a,
      o,
      s,
      c = n.indexOf(e),
      l = n.indexOf(t, c + 1),
      u = c;
    if (c >= 0 && l > 0) {
      if (e === t) return [c, l];
      for (r = [], a = n.length; u >= 0 && !s;) {
        if (u === c) (r.push(u), (c = n.indexOf(e, u + 1)));
        else if (r.length === 1) {
          let e = r.pop();
          e !== void 0 && (s = [e, l]);
        } else
          ((i = r.pop()) !== void 0 && i < a && ((a = i), (o = l)),
            (l = n.indexOf(t, u + 1)));
        u = c < l && c >= 0 ? c : l;
      }
      r.length && o !== void 0 && (s = [a, o]);
    }
    return s;
  },
  xI = `\0SLASH` + Math.random().toFixed(16) + ``,
  SI = `\0OPEN` + Math.random().toFixed(16) + ``,
  CI = `\0CLOSE` + Math.random().toFixed(16) + ``,
  wI = `\0COMMA` + Math.random().toFixed(16) + ``,
  TI = `\0PERIOD` + Math.random().toFixed(16) + ``,
  EI = `\0RCLOS` + Math.random().toFixed(16) + ``,
  eL = new RegExp(xI, `g`),
  tL = new RegExp(SI, `g`),
  nL = new RegExp(CI, `g`),
  rL = new RegExp(wI, `g`),
  iL = new RegExp(TI, `g`),
  aL = new RegExp(EI, `g`),
  oL = /\\\\/g,
  sL = /\\{/g,
  cL = /\\}/g,
  lL = /\\,/g,
  uL = /\\\./g,
  dL = 1e5,
  fL = 4e6,
  pL = 1e3,
  mL = 1e3,
  hL = 2e7,
  gL = 16;
function _L(e) {
  return isNaN(e) ? e.charCodeAt(0) : parseInt(e, 10);
}
function vL(e) {
  return e.indexOf(`\\`) === -1
    ? e
    : e
        .replace(oL, xI)
        .replace(sL, SI)
        .replace(cL, CI)
        .replace(lL, wI)
        .replace(uL, TI);
}
function yL(e) {
  return e.indexOf(`\0`) === -1
    ? e
    : e
        .replace(eL, `\\`)
        .replace(tL, `{`)
        .replace(nL, `}`)
        .replace(aL, `}`)
        .replace(rL, `,`)
        .replace(iL, `.`);
}
function bL(e, t) {
  for (let n = 0; n < t.length; n++) e.push(t[n]);
}
function xL(e, t) {
  return t.escaped || t.rewrote ? yL(e).length : e.length;
}
function SL(e, t, n) {
  if (n.remaining < 0) return;
  let r = bI(`{`, `}`, t),
    i = r !== void 0 && t.indexOf(`{`) < r[0];
  if (
    ((n.remaining -= r && !i ? r[1] + 1 : e.length), !(!r || n.remaining < 0))
  )
    return {
      end: r[1],
      pre: e.slice(0, r[0]),
      body: e.slice(r[0] + 1, r[1]),
      post: e.slice(r[1] + 1),
      unmatched: i,
    };
}
function CL(e, t) {
  t.remaining -= e.length;
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = e.charCodeAt(t);
    r === 123 ? n.push(t) : r === 125 && n.length && n.pop();
  }
  let r = ``,
    i = 0;
  for (let t = 0; t < n.length; t++) {
    let a = n[t];
    ((r += e.slice(i, a) + `\0`), (i = a + 1));
  }
  return r + e.slice(i);
}
function wL(e, t) {
  if (((t.remaining -= e.length), t.remaining < 0)) return !1;
  let n = !1;
  for (let t = e.length - 1; t >= 0; t--) {
    let r = e.charCodeAt(t);
    if (r === 125) n = !0;
    else if (r === 10 || r === 13 || r === 8232 || r === 8233) n = !1;
    else if (r === 44 && n && e.charCodeAt(t + 1) !== 44) return !0;
  }
  return !1;
}
var TL = /^[-+]?\d+\.\.[-+]?\d+(?:\.\.[-+]?\d+)?$/,
  EL = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.[-+]?\d+)?$/;
function eR(e, t, n) {
  if (e.indexOf(`..`) === -1 || ((n.remaining -= e.length), n.remaining < 0))
    return `none`;
  let r = [],
    i = !1;
  for (let n = 0; n < e.length; n++) {
    let a = e.charCodeAt(n);
    if (a === 123) {
      let t = r[r.length - 1];
      (t && (t.hasChild = !0),
        r.push({
          start: n,
          dollar: n > 0 && e.charCodeAt(n - 1) === 36,
          hasChild: !1,
          hasSeqDots: !1,
          hasValid: !1,
        }));
    } else if (a === 125) {
      let a = r.pop();
      if (!a) continue;
      let o = r.length + 1,
        s = !1;
      if (!a.dollar) {
        if (a.hasChild) s = !a.hasSeqDots && a.hasValid;
        else if (a.hasSeqDots && o <= t) {
          let t = e.slice(a.start + 1, n);
          s = TL.test(t) || EL.test(t);
        }
      }
      if (s) {
        let e = r[r.length - 1];
        e ? (e.hasValid = !0) : (i = !0);
      }
    } else if (a === 46 && e.charCodeAt(n + 1) === 46) {
      let t = r[r.length - 1];
      if (t)
        e.charCodeAt(n + 2) !== 125 &&
          !e.startsWith(EI, n + 2) &&
          (t.hasSeqDots = !0);
      else if (n + 2 < e.length && !e.startsWith(EI, n + 2))
        return `topLevelSeq`;
    }
  }
  return i ? `nestedSeq` : `none`;
}
function tR(e, t) {
  let n = Math.min(e.length, t.remaining + 1),
    r = 0,
    i = !1;
  for (let a = 0; a < n; a++) {
    let n = e.charCodeAt(a);
    if (n === 123) r++;
    else if (n === 125) {
      if (r > 0) r--;
      else if (i) return ((t.remaining -= a + 1), a);
    } else
      r === 0 &&
        (n === 44 ||
          (n === 46 &&
            e.charCodeAt(a + 1) === 46 &&
            e.charCodeAt(a + 2) !== 125 &&
            !e.startsWith(EI, a + 2))) &&
        (i = !0);
  }
  return ((t.remaining -= e.length), -1);
}
function nR(e, t) {
  let n = [],
    r = ``;
  for (;;) {
    let i = SL(e, e, t);
    if (t.remaining < 0) return;
    if (!i) {
      let t = e.split(`,`);
      return ((t[0] = r + t[0]), bL(n, t), n);
    }
    let { pre: a, body: o, post: s } = i,
      c = a.split(`,`);
    if (((c[0] = r + c[0]), (c[c.length - 1] += `{` + o + `}`), !s.length))
      return (bL(n, c), n);
    ((r = c.pop()), bL(n, c), (e = s));
  }
}
function rR(e, t) {
  return e === void 0 || isNaN(e) ? t : e;
}
function iR(e, t = {}) {
  if (!e) return [];
  let n = rR(t.max, dL),
    r = rR(t.maxLength, fL),
    i = rR(t.maxDepth, pL),
    a = rR(t.maxRewrites, mL),
    o = rR(t.maxSteps, hL);
  e.slice(0, 2) === `{}` && (e = `\\{\\}` + e.slice(2));
  let s = vL(e),
    c = { remaining: o, rewrote: !1, escaped: s !== e },
    l = dR(s, n, r, i, 0, a, c, !0);
  return s === e && !c.rewrote ? l : l.map(yL);
}
function aR(e) {
  return `{` + e + `}`;
}
function oR(e) {
  return /^-?0\d/.test(e);
}
function sR(e, t) {
  return e <= t;
}
function cR(e, t) {
  return e >= t;
}
function lR(e, t, n, r, i, a, o, s, c = []) {
  let l = [],
    u = 0,
    d,
    f = s.escaped || s.rewrote,
    p = xL(n, s),
    m = [],
    h = [];
  e: for (let s = 0; s < e.length; s++) {
    let g = e[s] + n,
      _ = f ? (t[s] ?? e[s].length) + p : g.length,
      v = r,
      y = m;
    o && !g && ((v = d ||= r.filter((e) => e)), (y = h));
    for (let e = 0; e < v.length; e++) {
      if (l.length >= i) break e;
      let t = v[e],
        n = _ + (f ? (y[e] ??= yL(t).length) : t.length);
      if (u + n > a) break e;
      (l.push(g + t), f && c.push(n), (u += n));
    }
  }
  return ((s.remaining -= l.length), l);
}
function uR(e, t, n, r, i) {
  let a = e.split(/\.\./),
    o = [];
  if (a[0] === void 0 || a[1] === void 0) return o;
  let s = _L(a[0]),
    c = _L(a[1]),
    l = Math.max(a[0].length, a[1].length),
    u = a.length === 3 && a[2] !== void 0 ? Math.max(Math.abs(_L(a[2])), 1) : 1,
    d = sR;
  c < s && ((u *= -1), (d = cR));
  let f = oR(a[0]) || oR(a[1]),
    p = f ? l : 1,
    m = 0;
  for (let e = s; d(e, c) && o.length < n; e += u) {
    if (((i.remaining -= p), i.remaining < 0)) return;
    let n;
    if (t) (n = String.fromCharCode(e)) === `\\` && (n = ``);
    else if (((n = String(e)), f)) {
      let t = l - n.length;
      if (t > 0) {
        let r = Array(t + 1).join(`0`);
        n = e < 0 ? `-` + r + n.slice(1) : r + n;
      }
    }
    if (m + n.length > r) break;
    (o.push(n), (m += n.length));
  }
  return o;
}
function dR(e, t, n, r, i, a, o, s) {
  if (((o.remaining -= gL), i > r)) return [e];
  let c = [``],
    l = [],
    u = 0,
    d = !1,
    f = !0,
    p = e,
    m = !1,
    h = !1,
    g = ``;
  for (;;) {
    let _ = SL(e, p, o);
    if (!_) {
      let r = g + e;
      return lR(c, l, r, [``], t, n, d, o);
    }
    _.unmatched && (p = CL(p, o));
    let v = g + _.pre,
      y = () => lR(c, l, v + `{` + _.body + `}` + _.post, [``], t, n, d, o);
    if (_.pre.endsWith('$')) {
      g = ``;
      let r = [];
      if (
        ((c = lR(
          c,
          l,
          v + `{` + _.body + `}`,
          [``],
          t,
          n,
          d && !_.post.length,
          o,
          r,
        )),
        (l = r),
        (f = !1),
        !_.post.length)
      )
        break;
      ((e = _.post), (p = p.slice(_.end + 1)));
      continue;
    }
    let b = TL.test(_.body),
      x = EL.test(_.body),
      S = b || x,
      C = _.body.indexOf(`,`) >= 0,
      w;
    if (!S && !C) {
      let b = eR(_.body, r - i, o);
      if (o.remaining < 0) return y();
      if (_.post.length && b !== `topLevelSeq`) {
        if (!m && u < a) {
          if (wL(_.post, o)) {
            (u++,
              (o.rewrote = !0),
              (e = _.pre + `{` + _.body + EI + _.post),
              (p = p.slice(0, _.end) + EI + p.slice(_.end + 1)),
              (s = !0));
            continue;
          }
          if (o.remaining < 0) return y();
          m = !0;
        }
        if (!h) {
          let t = tR(_.post, o);
          if (o.remaining < 0) return y();
          if (t >= 0) {
            ((f = !1),
              (g = v + `{` + _.body + `}` + _.post.slice(0, t + 1)),
              (e = _.post.slice(t + 1)),
              (p = p.slice(_.end + 1 + t + 1)));
            continue;
          }
          h = !0;
        }
      }
      if (b === `nestedSeq`) {
        let s = dR(_.body, t, n, r, i + 1, a, o, !1);
        if (o.remaining < 0) return y();
        ((g = ``), (f = !1));
        let u = [],
          m = lR(c, l, v, s.map(aR), t, n, d && !_.post.length, o, u);
        if (o.remaining < 0) return y();
        if (((c = m), (l = u), !_.post.length)) break;
        ((e = _.post), (p = p.slice(_.end + 1)));
        continue;
      }
      ((f = !1),
        (g = v + `{` + _.body + `}`),
        (e = _.post),
        (p = p.slice(_.end + 1)));
      continue;
    }
    if (((g = ``), (f &&= ((d = s && !S), !1)), S)) {
      if (!(w = uR(_.body, x, t, n, o))) return y();
    } else {
      let s = nR(_.body, o);
      if (!s) return y();
      if (s.length === 1 && s[0] !== void 0) {
        if (((s = dR(s[0], t, n, r, i + 1, a, o, !1).map(aR)), o.remaining < 0))
          return y();
        if (s.length === 1) {
          let r = [],
            i = lR(c, l, v + s[0], [``], t, n, d && !_.post.length, o, r);
          if (o.remaining < 0) return y();
          if (((c = i), (l = r), !_.post.length)) break;
          ((e = _.post), (p = p.slice(_.end + 1)));
          continue;
        }
      }
      let u = d && !_.post.length && !v;
      for (let e = 0; u && e < c.length; e++) c[e] && (u = !1);
      w = [];
      let f = 0;
      e: for (let e = 0; e < s.length; e++) {
        let c = dR(s[e], t, n, r, i + 1, a, o, !1);
        if (o.remaining < 0) return y();
        for (let e = 0; e < c.length; e++) {
          let r = c[e];
          if (u && !r) continue;
          let i = xL(r, o);
          if (w.length >= t || f + i > n) break e;
          (w.push(r), (f += i));
        }
      }
    }
    let T = [],
      E = lR(c, l, v, w, t, n, d && !_.post.length, o, T);
    if (o.remaining < 0) return y();
    if (((c = E), (l = T), !_.post.length)) break;
    ((e = _.post), (p = p.slice(_.end + 1)));
  }
  return c;
}
var fR = (e, t) =>
    e === t
      ? { t: `lit`, ch: String(e) }
      : { t: `class`, re: RegExp(`^[${e}-${t}]$`) },
  pR = (e, t) => t.map((t) => [fR(e, e), ...t]),
  mR = (e, t) => {
    if (!e) return [[]];
    let n = +e[0],
      r = +t[0],
      i = e.slice(1),
      a = t.slice(1);
    if (n === r) return pR(n, mR(i, a));
    let o = `0`.repeat(i.length),
      s = `9`.repeat(i.length),
      c = [];
    i !== o && c.push(...pR(n++, mR(i, s)));
    let l = a === s ? [] : pR(r--, mR(o, a));
    return (
      n <= r && c.push([fR(n, r), ...Array.from(i, () => fR(0, 9))]),
      c.push(...l),
      c
    );
  },
  hR = (e, t, n) => {
    if (n) return mR(String(e).padStart(n, `0`), String(t).padStart(n, `0`));
    let r = [];
    for (let n = String(e).length; n <= String(t).length; n++) {
      let i = Math.max(e, n === 1 ? 0 : 10 ** (n - 1)),
        a = Math.min(t, 10 ** n - 1);
      r.push(...mR(String(i), String(a)));
    }
    return r;
  },
  gR = (e, t) => {
    let n = Number(e),
      r = Number(t);
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(r)) return;
    n > r && ([n, r] = [r, n]);
    let i =
        /^-?0\d/.test(e) || /^-?0\d/.test(t) ? Math.max(e.length, t.length) : 0,
      a = [];
    if (n < 0) {
      let e = hR(Math.max(-r, 1), -n, i && i - 1);
      a.push(...e.map((e) => [{ t: `lit`, ch: `-` }, ...e]));
    }
    return (r >= 0 && a.push(...hR(Math.max(n, 0), r, i)), a);
  },
  _R = {
    '[:alnum:]': [`\\p{L}\\p{Nl}\\p{Nd}`],
    '[:alpha:]': [`\\p{L}\\p{Nl}`],
    '[:ascii:]': [`\\x00-\\x7f`],
    '[:blank:]': [`\\p{Zs}\\t`],
    '[:cntrl:]': [`\\p{Cc}`],
    '[:digit:]': [`\\p{Nd}`],
    '[:graph:]': [`\\p{Z}\\p{C}`, !0],
    '[:lower:]': [`\\p{Ll}`],
    '[:print:]': [`\\p{C}`, !0],
    '[:punct:]': [`\\p{P}\\p{S}`],
    '[:space:]': [`\\p{Z}\\t\\r\\n\\v\\f`],
    '[:upper:]': [`\\p{Lu}`],
    '[:word:]': [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`],
    '[:xdigit:]': [`A-Fa-f0-9`],
  },
  vR = (e) => e.replace(/[[\]\\-]/g, `\\$&`),
  yR = /$./,
  bR = (e, t, n = !1, r) => {
    let i = (e) => {
        let t = r ? e.normalize(r) : e;
        return [...t].length === 1 ? t : e;
      },
      a = t;
    if (e.charAt(a) !== `[`) throw Error(`not in a brace expression`);
    let o = [],
      s = [],
      c = a + 1,
      l = !1,
      u = !1,
      d = !1,
      f = a,
      p = ``;
    e: for (; c < e.length;) {
      let t = String.fromCodePoint(e.codePointAt(c));
      if ((t === `!` || t === `^`) && c === a + 1) {
        ((d = !0), c++);
        continue;
      }
      if (t === `]` && l && !u) {
        f = c + 1;
        break;
      }
      if (((l = !0), t === `\\` && !u)) {
        ((u = !0), c++);
        continue;
      }
      if (t === `[` && !u) {
        for (let [t, [n, r]] of Object.entries(_R))
          if (e.startsWith(t, c)) {
            if (p) return [yR, e.length - a];
            ((c += t.length), r ? s.push(n) : o.push(n));
            continue e;
          }
      }
      u = !1;
      let n = i(t);
      p
        ? (n.codePointAt(0) > p.codePointAt(0)
            ? o.push(vR(p) + `-` + vR(n))
            : n === p && o.push(vR(n)),
          (p = ``),
          (c += t.length))
        : e.startsWith(`-]`, c + t.length)
          ? (o.push(vR(n + `-`)), (c += t.length + 1))
          : e.startsWith(`-`, c + t.length)
            ? ((p = n), (c += t.length + 1))
            : (o.push(vR(n)), (c += t.length));
    }
    if (f < c) return [yR, 0];
    if (!o.length && !s.length) return [yR, e.length - a];
    let m = `[` + (d ? `^` : ``) + o.join(``) + `]`,
      h = `[` + (d ? `` : `^`) + s.join(``) + `]`,
      g =
        `^` +
        (o.length && s.length ? `(` + m + `|` + h + `)` : o.length ? m : h);
    return [new RegExp(g, n ? `iu` : `u`), f - a];
  },
  xR = { t: `match`, id: 0 },
  SR = `!?+*@`,
  CR = (e) => ({ t: `lit`, ch: e }),
  wR = (e) => e.replace(/[\\^$.*+?()[\]{}|/]/g, `\\$&`),
  TR = (e) => RegExp(`^${wR(e)}$`, `iu`),
  ER = new Map(),
  ez = (e) => {
    let t = ER.get(e);
    return (t || ((t = TR(e)), ER.size >= 1e3 && ER.clear(), ER.set(e, t)), t);
  },
  tz = (e, t) => {
    if (t === e.ch) return !0;
    if (!e.re) return !1;
    let n = t.charCodeAt(0);
    if (n >= 128) return e.re.test(t);
    let r = (e.ascii ??= new Uint8Array(128));
    return ((r[n] ||= e.re.test(t) ? 1 : 2), r[n] === 1);
  },
  nz = (e, t, n, r, i) => {
    let a = [];
    for (let o = 0; o < e.length;) {
      let s = String.fromCodePoint(e.codePointAt(o));
      if (i) {
        let t = s === `\\` && e.startsWith(i, o + 1) ? 1 : 0;
        if (t || s === i) {
          let n = o + t + i.length,
            r = e.indexOf(i, n),
            s = /^(-?\d+)\.\.(-?\d+)$/.exec(e.slice(n, r)),
            c = r !== -1 && s && gR(s[1], s[2]);
          if (c) {
            (a.push({ t: `ext`, type: `@`, alts: c }), (o = r + i.length));
            continue;
          }
        }
      }
      if (s === `\\`) {
        let t = e.codePointAt(o + 1),
          n = t === void 0 ? s : String.fromCodePoint(t);
        (a.push(CR(n)), (o += 1 + n.length));
      } else {
        if (s === `[`) {
          let [n, i] = bR(e, o, t, r);
          if (i) {
            (a.push({ t: `class`, re: n }), (o += i));
            continue;
          }
        }
        !n && SR.includes(s) && e[o + 1] === `(`
          ? (a.push({ t: `open`, type: s }), (o += 2))
          : (a.push(
              !n && s === `|`
                ? { t: `bar` }
                : !n && s === `)`
                  ? { t: `close` }
                  : s === `*`
                    ? { t: `star` }
                    : s === `?`
                      ? { t: `any` }
                      : CR(s),
            ),
            (o += s.length));
      }
    }
    return a;
  },
  rz = (e) => {
    let t = new Map(),
      n = [];
    return (
      e.forEach((e, r) => {
        e.t === `open`
          ? n.push(r)
          : e.t === `close` && n.length && t.set(n.pop(), r);
      }),
      t
    );
  },
  iz = (e, t, n, r, i) => {
    let a = [],
      o = [a];
    for (let s = n; s < r; s++) {
      let n = e[s],
        r = t.get(s);
      if (n.t === `open` && r !== void 0) {
        let i = iz(e, t, s + 1, r, !1);
        (a.push({ t: `ext`, type: n.type, alts: i }), (s = r));
      } else
        n.t === `bar` && !i
          ? o.push((a = []))
          : n.t === `open`
            ? a.push(CR(n.type), CR(`(`))
            : n.t === `bar`
              ? a.push(CR(`|`))
              : n.t === `close`
                ? a.push(CR(`)`))
                : a.push(n);
    }
    return o;
  },
  az = (e, t) => {
    let n = [],
      r = ``,
      i = () => {
        for (let e of r.normalize(t)) n.push(CR(e));
        r = ``;
      };
    for (let a of e)
      a.t === `lit`
        ? (r += a.ch)
        : (i(),
          n.push(
            a.t === `ext` ? { ...a, alts: a.alts.map((e) => az(e, t)) } : a,
          ));
    return (i(), n);
  },
  oz = (e, t) => {
    let n = 1,
      r = (e) => ({ t: `split`, id: n++, out: e }),
      i = (e, t) => e.reduceRight((e, t) => a(t, e), t),
      a = (e, a) => {
        switch (e.t) {
          case `lit`:
            let r = t ? ez(e.ch) : void 0;
            return { t: `lit`, id: n++, ch: e.ch, re: r, next: a };
          case `any`:
          case `star`:
            return { t: e.t, id: n++, next: a };
          case `class`:
            return { t: `class`, id: n++, re: e.re, next: a };
        }
        let o = (t) => e.alts.map((e) => i(e, t));
        switch (e.type) {
          case `@`:
            return r(o(a));
          case `?`:
            return r([a, ...o(a)]);
          case `!`:
            return { t: `neg`, id: n++, sub: r(o(xR)), next: a };
        }
        let s = r([]),
          c = r(o(s));
        return (s.out.push(a, c), e.type === `*` ? s : c);
      };
    return [i(e, xR), n];
  },
  sz = (e) => {
    let t = [],
      n = new Set(),
      r = (e) => (e.t === `match` ? `match` : String(e.id)),
      i = (e, a) => {
        if (e.t === `match` || n.has(e)) return;
        n.add(e);
        let o = (n) => t.push(`${a}${e.id}: ${n}`);
        switch (e.t) {
          case `split`:
            o(`split -> ${e.out.map(r).join(`, `)}`);
            for (let t of e.out) i(t, a);
            return;
          case `neg`:
            return (
              o(`!(${r(e.sub)}) -> ${r(e.next)}`),
              i(e.sub, a + `  `),
              i(e.next, a)
            );
          case `lit`:
            o(`${JSON.stringify(e.ch)} -> ${r(e.next)}`);
            break;
          case `class`:
            o(`${e.re} -> ${r(e.next)}`);
            break;
          default:
            o(`${e.t === `any` ? `?` : `*`} -> ${r(e.next)}`);
        }
        i(e.next, a);
      };
    return (
      i(e, ``),
      [`start -> ${r(e)}`, ...t].join(`
`)
    );
  },
  cz = class {
    gen;
    threads = [];
    match = !1;
    runs = [];
    ids = [];
    constructor(e) {
      this.gen = e;
    }
    get dead() {
      return !this.threads.length && !this.match && !this.runs.length;
    }
  },
  lz = (e, t) =>
    e.ids.length !== t.ids.length ||
    e.runs.length !== t.runs.length ||
    e.ids.some((e, n) => e !== t.ids[n])
      ? !1
      : e.runs.every((e) =>
          t.runs.some((t) => t.neg === e.neg && lz(t.state, e.state)),
        ),
  uz = (e) => ({ has: new Float64Array(e), seen: new Float64Array(e), gen: 0 }),
  dz = class {
    dots;
    dotStart;
    #e;
    constructor(e, t, n) {
      ((this.dots = e), (this.dotStart = t), (this.#e = n));
    }
    state() {
      return new cz(++this.#e.gen);
    }
    done(e) {
      return (
        (e.ids = e.threads.map((e) => e.id).sort((e, t) => e - t)),
        e.match && e.ids.unshift(xR.id),
        e
      );
    }
    #t(e, t) {
      let { seen: n } = this.#e;
      return n[t.id] !== e.gen && ((n[t.id] = e.gen), !0);
    }
    #n(e, t) {
      let { has: n } = this.#e;
      return n[t.id] !== e.gen && ((n[t.id] = e.gen), e.threads.push(t), !0);
    }
    restricted(e, t) {
      return t && (this.dots || (this.dotStart && e === 0));
    }
    add(e, t, n, r) {
      switch (t.t) {
        case `split`:
          if (!this.#t(e, t)) return;
          for (let i of t.out) this.add(e, i, n, r);
          return;
        case `neg`:
          if (!this.#t(e, t)) return;
          let i = this.state();
          return (
            this.add(i, t.sub, n, !1),
            this.done(i),
            this.addRun(e, { t: `run`, neg: t, state: i }, n, r)
          );
        case `star`:
          if (this.restricted(n, r)) return;
          this.#n(e, t) && this.add(e, t.next, n, r);
          return;
        case `match`:
          e.match = !0;
          return;
        default:
          this.#n(e, t);
      }
    }
    addRun(e, t, n, r) {
      for (let n of e.runs) if (n.neg === t.neg && lz(n.state, t.state)) return;
      (e.runs.push(t), t.state.match || this.add(e, t.neg.next, n, r));
    }
    step(e, t, n, r) {
      let i = this.state();
      for (let a of e.threads)
        switch (a.t) {
          case `lit`:
            tz(a, t) && this.add(i, a.next, n + 1, r);
            break;
          case `any`:
            this.restricted(n, r) || this.add(i, a.next, n + 1, r);
            break;
          case `class`:
            !this.restricted(n, r) &&
              a.re.test(t) &&
              this.add(i, a.next, n + 1, r);
            break;
          case `star`:
            this.restricted(n, r) || this.add(i, a, n + 1, r);
        }
      if (!this.restricted(n, r))
        for (let a of e.runs) {
          if (a.state.dead) {
            this.addRun(i, a, n + 1, r);
            continue;
          }
          let e = this.step(a.state, t, n, !1);
          this.addRun(i, { t: `run`, neg: a.neg, state: e }, n + 1, r);
        }
      return this.done(i);
    }
  },
  fz = (e) => {
    let t = e.ids.join();
    return e.runs.length
      ? `${t}|${e.runs
          .map((e) => `${e.neg.id}(${fz(e.state)})`)
          .sort()
          .join(`|`)}`
      : t;
  },
  pz = 1 << 18,
  mz = class {
    #e;
    #t = new Map();
    #n = 0;
    #r;
    #i;
    #a;
    #o;
    constructor(e, t) {
      ((this.#e = e),
        (this.#a = new dz(!1, !1, t)),
        (this.#o = new dz(!1, !0, t)));
    }
    #s(e) {
      return { state: e, match: e.match, dead: e.dead, next: new Map() };
    }
    #c(e) {
      let t = fz(e),
        n = this.#t.get(t);
      if (n) return n;
      this.#n > pz && this.#l();
      let r = this.#s(e);
      return (this.#t.set(t, r), (this.#n += t.length + 1), r);
    }
    #l() {
      (this.#t.clear(), (this.#n = 0), (this.#r = void 0), (this.#i = void 0));
    }
    start(e) {
      if (e) {
        if (this.#i) return this.#i;
        let e = this.#o.state();
        return (
          this.#o.add(e, this.#e, 0, !0), (this.#i = this.#s(this.#o.done(e)))
        );
      }
      if (this.#r) return this.#r;
      let t = this.#a.state();
      return (
        this.#a.add(t, this.#e, 0, !0), (this.#r = this.#c(this.#a.done(t)))
      );
    }
    next(e, t) {
      let n = t.charCodeAt(0),
        r = n < 128 ? void 0 : e.next.get(t);
      if (r) return r;
      let i =
        e === this.#i
          ? this.#c(this.#o.step(e.state, t, 0, !0))
          : this.#c(this.#a.step(e.state, t, 1, !0));
      return (
        n < 128
          ? (e.ascii || ((e.ascii = Array(128)), (this.#n += 128)),
            (e.ascii[n] = i))
          : e.next.set(t, i),
        this.#n++,
        i
      );
    }
  },
  hz = (e) => {
    let t = [];
    for (let n = e; n.t !== `match`; n = n.next) {
      if (n.t === `split` || n.t === `neg`) return;
      t.push(n);
    }
    return t;
  },
  gz = (e, t, n, r) => {
    let i = 0,
      a = n,
      o = -1,
      s = 0;
    for (; a < r;) {
      let n = e[i];
      if (n?.t === `star`) {
        ((o = i++), (s = a));
        continue;
      }
      let r = t[a];
      if (
        n &&
        (n.t === `any` ||
          (n.t === `lit` && tz(n, r)) ||
          (n.t === `class` && n.re.test(r)))
      )
        (i++, a++);
      else {
        if (o === -1) return !1;
        ((i = o + 1), (a = ++s));
      }
    }
    for (; e[i]?.t === `star`;) i++;
    return i === e.length;
  },
  _z = (e) => {
    let t = 0,
      n = 0;
    for (let r of e) {
      let [e, i] = vz(r);
      ((t += e), (n += i));
    }
    return [t, n];
  },
  vz = (e) => {
    if (e.t === `star`) return [0, 1 / 0];
    if (e.t !== `ext`) return [1, 1];
    if (e.type === `!`) return [0, 1 / 0];
    let t = e.alts.map(_z),
      n = Math.min(...t.map((e) => e[0])),
      r = Math.max(...t.map((e) => e[1])),
      i = r === 0 ? 0 : 1 / 0;
    return e.type === `@`
      ? [n, r]
      : e.type === `?`
        ? [0, r]
        : e.type === `*`
          ? [0, i]
          : [n, i];
  },
  yz = (e, t, n) => {
    for (let r = 0; r < e.length; r++) if (!tz(e[r], t[n + r])) return !1;
    return !0;
  },
  bz = /[/\ud800-\udfff]/,
  xz = /[\ud800-\udfff]/,
  Sz = (e) => (xz.test(e) ? [...e] : e),
  Cz = (e) => {
    if (e.includes(`/`))
      throw Error(`can only match a single path portion, got: ` + e);
  },
  wz = class {
    pattern;
    options;
    #e;
    #t;
    #n;
    #r;
    #i;
    #a = !1;
    #o;
    #s;
    #c = !1;
    #l = 0;
    #u = 1 / 0;
    #d = [];
    #f = [];
    #p;
    #m;
    #h = !1;
    #g;
    #_;
    constructor(e, t = {}) {
      if (e.includes(`/`))
        throw Error(`can only match a single path portion, got pattern: ` + e);
      ((this.pattern = e), (this.options = t));
      let { nocase: n = !1, noext: r = !1, normalize: i } = t;
      this.#_ = i === !0 ? `NFC` : i || void 0;
      let a = /^[?*+@]\(\)$/.test(e),
        o = nz(e, n, r || a, this.#_, t.rangeMark),
        [s] = iz(o, rz(o), 0, o.length, !0);
      this.#_ && (s = az(s, this.#_));
      let [c, l] = oz(s, n);
      if (((this.#e = c), (this.#t = l), s.every((e) => e.t === `lit`)))
        ((this.#i = s.map((e) => e.ch).join(``)), (this.#a = n));
      else {
        let e = (e) =>
          e.t === `lit`
            ? n
              ? { ch: e.ch, re: ez(e.ch) }
              : { ch: e.ch }
            : void 0;
        for (let t of s) {
          let n = e(t);
          if (!n) break;
          this.#d.push(n);
        }
        for (let t = s.length - 1; t >= 0; t--) {
          let n = e(s[t]);
          if (!n) break;
          this.#f.unshift(n);
        }
        ((this.#h = !!(this.#d.length || this.#f.length)),
          n ||
            ((this.#p = this.#d.map((e) => e.ch).join(``)),
            (this.#m = this.#f.map((e) => e.ch).join(``))),
          (this.#s = hz(this.#e)?.slice(
            this.#d.length,
            -this.#f.length || void 0,
          )),
          (this.#c = !!this.#s?.every((e) => e.t === `star` || e.t === `any`)));
        let [t, r] = _z(s);
        ((this.#l = t), (this.#u = r));
      }
    }
    test(e) {
      return this.#_
        ? (Cz(e), this.#v(e.normalize(this.#_)))
        : bz.test(e)
          ? (Cz(e), this.#v(e, [...e]))
          : this.#v(e, e);
    }
    testUnchecked(e) {
      return this.#v(this.#_ ? e.normalize(this.#_) : e);
    }
    #v(e, t) {
      if (this.#i !== void 0)
        return this.#a ? (this.#o ??= TR(this.#i)).test(e) : e === this.#i;
      let n = this.#l,
        r = this.#u;
      if (t === void 0) {
        let i = e.length,
          a = (i + 1) >> 1;
        if (i < n || a > r) return !1;
        (a < n || i > r) && (t = Sz(e));
      }
      if (t !== void 0 && (t.length < n || t.length > r)) return !1;
      let i = this.#d.length;
      if (this.#h) {
        if (this.#p !== void 0 && this.#m !== void 0) {
          if (!e.startsWith(this.#p) || !e.endsWith(this.#m)) return !1;
        } else {
          t ??= Sz(e);
          let n = t.length - this.#f.length;
          if (!yz(this.#d, t, 0) || !yz(this.#f, t, n)) return !1;
        }
      }
      let a = !this.options.dot && e.startsWith(`.`);
      if (this.#s) {
        if (e === `.` || e === `..` || (a && !i)) return !1;
        if (this.#c) return !0;
        t ??= Sz(e);
        let n = t.length - this.#f.length;
        return gz(this.#s, t, i, n);
      }
      if (((t ??= Sz(e)), e === `.` || e === `..`)) {
        this.#n ??= uz(this.#t);
        let e = (this.#r ??= new dz(!0, !1, this.#n)),
          n = e.state();
        e.add(n, this.#e, 0, !0);
        let r = e.done(n);
        for (let n = 0; n < t.length; n++) r = e.step(r, t[n], n, !0);
        return r.match;
      }
      this.#n ??= uz(this.#t);
      let o = (this.#g ??= new mz(this.#e, this.#n)),
        s = o.start(a),
        c = t === e;
      for (let n = 0; n < t.length; n++) {
        if (s.dead) return !1;
        let r = c ? e.charCodeAt(n) : t[n].charCodeAt(0);
        s = s.ascii?.[r] ?? o.next(s, t[n]);
      }
      return s.match;
    }
    toString() {
      return sz(this.#e);
    }
  },
  Tz = 65536,
  Ez = (e) => {
    if (typeof e != `string`) throw TypeError(`invalid pattern`);
    if (e.length > Tz) throw TypeError(`pattern is too long`);
  },
  eB = (e, { windowsPathsNoEscape: t = !1, magicalBraces: n = !1 } = {}) => {
    let r = n
        ? t
          ? e.replace(/[?*()[\]{}]/g, `[$&]`)
          : e.replace(/[?*()[\]\\{}]/g, `\\$&`)
        : t
          ? e.replace(/[?*()[\]]/g, `[$&]`)
          : e.replace(/[?*()[\]\\]/g, `\\$&`),
      i = r.charAt(0);
    return i === `#`
      ? (t ? `[#]` : `\\#`) + r.slice(1)
      : i === `!`
        ? (t ? `@(!)` : `\\!`) + r.slice(1)
        : r;
  },
  tB = (e, { windowsPathsNoEscape: t = !1, magicalBraces: n = !0 } = {}) =>
    t && e.startsWith(`@(!)`)
      ? `!` + tB(e.slice(4), { windowsPathsNoEscape: t, magicalBraces: n })
      : n
        ? t
          ? e.replace(/\[([^/\\])\]/g, `$1`)
          : e
              .replace(/\\.|\[([^/\\])\]/g, (e, t) => t ?? e)
              .replace(/\\([^/])/g, `$1`)
        : t
          ? e.replace(/\[([^/\\{}])\]/g, `$1`)
          : e
              .replace(/\\.|\[([^/\\{}])\]/g, (e, t) => t ?? e)
              .replace(/\\([^/{}])/g, `$1`),
  nB = 1e5,
  rB = 200,
  iB = (e) => (Number.isFinite(e) ? e : void 0),
  aB = `allowWindowsEscape`,
  oB = (e, t, n) => (
    Ez(t),
    !n?.nocomment && t.charAt(0) === `#` ? !1 : xB(t, n).match(e)
  ),
  sB = new Map(),
  cB = new Map(),
  lB = 0,
  uB = 0,
  dB = 256,
  fB = 32768,
  pB = 4096,
  mB = (e) => {
    let t = e.pattern.length;
    for (let n of e.globSet) if ((t += n.length + 1) > pB) break;
    return t;
  },
  hB = (e) => (e === void 0 ? 0 : e ? 2 : 1),
  gB = new Map(
    Object.keys({
      nobrace: 0,
      nocomment: 0,
      nonegate: 0,
      noglobstar: 0,
      noext: 0,
      nonull: 0,
      partial: 0,
      dot: 0,
      nocase: 0,
      nocaseMagicOnly: 0,
      magicalBraces: 0,
      matchBase: 0,
      flipNegate: 0,
      preserveMultipleSlashes: 0,
      windowsNoMagicRoot: 0,
    }).map((e, t) => [e, 24 * 3 ** t]),
  ),
  _B = (e) =>
    JSON.stringify(yB(e), (e, t) =>
      typeof t == `string`
        ? `s` + t
        : typeof t == `number` && !Number.isFinite(t)
          ? `n` + t
          : t,
    ),
  vB = (e) => {
    let t = 0,
      n = !1;
    for (let r in e) {
      let i = e[r];
      switch (r) {
        case `windowsPathsNoEscape`:
          i && (n = !0);
          break;
        case aB:
          i === !1 && (n = !0);
          break;
        case `platform`: {
          let n = i || SB;
          if (n === SB) break;
          if (n === `darwin`) t += 3;
          else if (n === `win32`) t += 6;
          else if (n === `linux`) t += 9;
          else return _B(e);
          break;
        }
        case `optimizationLevel`:
          if (i === void 0) break;
          t += i >= 2 ? 1 : i >= 1 ? 0 : 2;
          break;
        case `braceExpandMax`:
          if ((iB(i) ?? nB) !== nB) return _B(e);
          break;
        case `maxGlobstarRecursion`:
          if ((iB(i) ?? rB) !== rB) return _B(e);
          break;
        case `normalize`:
          if (i !== void 0) return _B(e);
          break;
        default:
          t += (gB.get(r) ?? 0) * hB(i);
      }
    }
    return n ? t + 12 : t;
  },
  yB = (e) => {
    let t = Object.create(null);
    for (let n in e) t[n] = e[n];
    return t;
  },
  bB = {},
  xB = (e, t) => {
    t ||= bB;
    let n = vB(t),
      r = sB.get(n)?.get(e);
    if (r) return r;
    r = cB.get(n)?.get(e) ?? new wV(e, yB(t));
    let i = mB(r);
    if (i > pB) return r;
    (lB >= dB || uB + i > fB) && ((cB = sB), (sB = new Map()), (uB = lB = 0));
    let a = sB.get(n);
    return (a || sB.set(n, (a = new Map())), a.set(e, r), lB++, (uB += i), r);
  },
  SB =
    typeof process == `object` && process
      ? process.env?.__MINIMATCH_TESTING_PLATFORM__ || process.platform
      : `posix`,
  CB = { win32: { sep: `\\` }, posix: { sep: `/` } };
oB.sep = SB === `win32` ? CB.win32.sep : CB.posix.sep;
var wB = Symbol(`globstar **`);
((oB.GLOBSTAR = wB),
  (oB.filter = (e, t) => {
    let n;
    return (r) => (n ??= xB(e, t)).match(r);
  }));
var TB = (e, t = {}) => Object.assign({}, e, t);
oB.defaults = (e) => {
  if (!e || typeof e != `object` || !Object.keys(e).length) return oB;
  let t = oB;
  return Object.assign((n, r, i = {}) => t(n, r, TB(e, i)), {
    Minimatch: class extends t.Minimatch {
      constructor(t, n = {}) {
        super(t, TB(e, n));
      }
      static defaults(n) {
        return t.defaults(TB(e, n)).Minimatch;
      }
    },
    unescape: (n, r = {}) => t.unescape(n, TB(e, r)),
    escape: (n, r = {}) => t.escape(n, TB(e, r)),
    filter: (n, r = {}) => t.filter(n, TB(e, r)),
    defaults: (n) => t.defaults(TB(e, n)),
    braceExpand: (n, r = {}) => t.braceExpand(n, TB(e, r)),
    match: (n, r, i = {}) => t.match(n, r, TB(e, i)),
    sep: t.sep,
    GLOBSTAR: wB,
  });
};
var EB = (e, t = {}) => {
  if ((Ez(e), t.nobrace || !/\{(?:(?!\{).)*\}/.test(e))) return [e];
  let n = e.replace(/\\\\/g, `\\\\\\\\`);
  return (
    (t.windowsPathsNoEscape || t[aB] === !1) &&
      (n = n.replace(/\[([{}])\]/g, `[\\$1]`)),
    iR(n, { max: iB(t.braceExpandMax) })
  );
};
oB.braceExpand = EB;
var eV = 100,
  tV = /(?<![\\$])\{(-?\d+)\.\.(-?\d+)\}/g,
  nV = (e, t) => {
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e.charAt(r);
      if (i === `\\`) r++;
      else if (i === t) {
        if (n.some((e) => e !== `@` && e !== `?`)) return !0;
      } else
        e.charAt(r + 1) === `(` && `!?+*@`.includes(i)
          ? (n.push(i), r++)
          : i === `)` && n.pop();
    }
    return !1;
  };
oB.match = (e, t, n = {}) => {
  let r = new wV(t, n);
  return (
    (e = e.filter((e) => r.match(e))),
    r.options.nonull && !e.length && e.push(t),
    e
  );
};
var rV = /[?*]|[+@!]\(.*?\)|\[|\]/,
  iV = (e, t) => {
    let n = t + 1;
    (e.charAt(n) === `!` || e.charAt(n) === `^`) && n++;
    let r = !1;
    for (; n < e.length; n++) {
      let t = e.charAt(n);
      if (t === `]` && r) return n;
      ((r = !0), t === `\\` && n++);
    }
    return -1;
  },
  aV = (e, t) => {
    if (!t && (e === `+()` || e === `@()`)) return e;
    let n = ``;
    for (let r = 0; r < e.length; r++) {
      let i = e.charAt(r);
      if (i === `\\`) n += e.charAt(++r) || i;
      else if (i === `*` || i === `?`) return;
      else if (i === `[`) {
        let t = iV(e, r);
        if (t === -1) {
          n += i;
          continue;
        }
        let a = e.slice(r + 1, t);
        if (
          (a.startsWith(`\\`) && (a = a.slice(1)),
          [...a].length !== 1 || `!^`.includes(e.charAt(r + 1)))
        )
          return;
        ((n += a), (r = t));
      } else if (
        !t &&
        `+@!`.includes(i) &&
        e.charAt(r + 1) === `(` &&
        e.includes(`)`, r + 2)
      )
        return;
      else n += i;
    }
    return n;
  },
  oV = 256,
  sV = (e) => {
    let t = 0;
    for (let n = 0; n < e.length - 1; n++) {
      let r = e.charAt(n);
      r === `\\`
        ? n++
        : `+@!?*`.includes(r) && e.charAt(n + 1) === `(` && (t++, n++);
    }
    return t;
  },
  cV = (e) => {
    if (sV(e) > oV) throw TypeError(`pattern has too many extglobs`);
  },
  lV = (e) => {
    if (/^[?*+@]\(\)$/.test(e) || e.includes(`[:`)) return !1;
    let t = 0;
    for (let n = 0; n < e.length; n++) {
      let r = e.charAt(n);
      if (r === `\\`) {
        if (++n === e.length) return !1;
      } else if (r === `[`) {
        let t = iV(e, n);
        if (t === -1) return !1;
        n = t;
      } else if (`+@!?*`.includes(r) && e.charAt(n + 1) === `(`) (t++, n++);
      else if (r === `)`) {
        if (!t--) return !1;
      } else if (r === `|` && !t) return !1;
    }
    return !t;
  },
  uV,
  dV,
  fV = (e, t) =>
    typeof e == `string` ? t === e : t !== `` && e.testUnchecked(t),
  pV = (e, t, n, r, i) => (fV(e, t) ? n : r !== void 0 && fV(e, r) ? i : -1),
  mV = (e) => e === `.` || e === `..`,
  hV = (e) => typeof e == `string` && /^[a-z]:$/i.test(e),
  gV = (e) => typeof e == `string` && /^unc$/i.test(e),
  _V = (e) => {
    if (e[0] !== `` || e[1] !== ``) return -1;
    let t = e[2] === `?` ? (gV(e[3]) ? 4 : -1) : 2,
      n = e[t],
      r = e[t + 1];
    return t !== -1 &&
      n !== void 0 &&
      n !== `` &&
      n !== wB &&
      r !== void 0 &&
      r !== `` &&
      r !== wB
      ? t
      : -1;
  },
  vV = (e, t) => !mV(e) && (t || !e.startsWith(`.`)),
  yV = (e, t, n, r, i) => {
    for (let a = t; a < n;) {
      if (e.charCodeAt(a) === 46) {
        if (!r) return !0;
        let t = e.charCodeAt(a + 1) === 46 ? a + 2 : a + 1;
        if (t >= n || bV(e.charCodeAt(t), i)) return !0;
      }
      let t = xV(e, a, i);
      if (t === -1) return !1;
      for (a = t + 1; a < n && bV(e.charCodeAt(a), i);) a++;
    }
    return !1;
  },
  bV = (e, t) =>
    t === `/` ? e === 47 : t === `\\` ? e === 92 : e === 47 || e === 92,
  xV = (e, t, n) => {
    if (n !== `both`) return e.indexOf(n, t);
    let r = e.indexOf(`/`, t),
      i = e.indexOf(`\\`, t);
    return r === -1 ? i : i === -1 ? r : Math.min(r, i);
  },
  SV = (e, t, n) =>
    n === `both`
      ? Math.max(e.lastIndexOf(`/`, t), e.lastIndexOf(`\\`, t))
      : e.lastIndexOf(n, t),
  CV = {},
  wV = class {
    options;
    set;
    pattern;
    windowsPathsNoEscape;
    nonegate;
    negate;
    comment;
    empty;
    preserveMultipleSlashes;
    partial;
    globSet;
    globParts;
    nocase;
    isWindows;
    platform;
    windowsNoMagicRoot;
    maxGlobstarRecursion;
    #e;
    #t;
    #n;
    #r;
    #i = [];
    #a = [];
    #o = [];
    #s = new Map();
    #c = !1;
    #l;
    #u = new WeakMap();
    constructor(e, t = {}) {
      (Ez(e),
        (t ||= {}),
        (this.options = t),
        (this.maxGlobstarRecursion = iB(t.maxGlobstarRecursion) ?? rB),
        (this.pattern = e),
        (this.platform = t.platform || SB),
        (this.isWindows = this.platform === `win32`),
        (this.windowsPathsNoEscape = !!t.windowsPathsNoEscape || t[aB] === !1),
        this.windowsPathsNoEscape &&
          (this.pattern = this.pattern.replace(/\\/g, `/`)),
        (this.preserveMultipleSlashes = !!t.preserveMultipleSlashes),
        (this.negate = !1),
        (this.nonegate = !!t.nonegate),
        (this.comment = !1),
        (this.empty = !1),
        (this.partial = !!t.partial),
        (this.nocase = !!this.options.nocase),
        (this.windowsNoMagicRoot =
          t.windowsNoMagicRoot === void 0
            ? !!(this.isWindows && this.nocase)
            : t.windowsNoMagicRoot),
        (this.globSet = []),
        (this.globParts = []),
        (this.set = []),
        (this.#e = !this.preserveMultipleSlashes),
        (this.#n = (t.optimizationLevel ?? 1) >= 2));
      let n = t.normalize;
      ((this.#r = n === !0 ? `NFC` : n || void 0), this.make());
      let r = this.set.map((e) => this.#f(e));
      ((this.#o = this.set.map((e, t) => this.#e && e.length - 1 > r[t])),
        (this.#i = this.set.map((e, t) => {
          let n = this.#o[t] ? e.length - 1 : e.length,
            i = e.slice(r[t] + 1, n).filter((e) => typeof e == `string` && !!e);
          return [...new Set(i)];
        })),
        (this.#t = this.#i.some((e) => e.length)),
        (this.#a = this.set.map((e, n) => {
          let [i, a, o] = e;
          if (this.#o[n] && e.length === 2 && i === wB && a !== wB)
            return `tail`;
          if (
            this.#o[n] &&
            t.matchBase &&
            e.length === 1 &&
            i !== wB &&
            i !== ``
          )
            return `base`;
          if (this.#e && r[n] === -1) {
            if (
              e.length === 3 &&
              i === wB &&
              o === wB &&
              a !== wB &&
              a !== `` &&
              this.maxGlobstarRecursion > 0
            )
              return `mid`;
            if (e.length === 2 && a === wB && i !== wB && i !== ``)
              return `head`;
          }
        })));
    }
    #d(e) {
      return this.#r ? e.normalize(this.#r) : e;
    }
    #f(e) {
      if (!this.isWindows) return -1;
      if (hV(e[0])) return 0;
      if (e[0] === `` && e[1] === `` && e[2] === `?` && hV(e[3])) return 3;
      let t = _V(e);
      return t === -1 ? -1 : t + 1;
    }
    hasMagic() {
      if (this.options.magicalBraces && this.set.length > 1) return !0;
      for (let e of this.set)
        for (let t of e) if (typeof t != `string`) return !0;
      return !1;
    }
    make() {
      let e = this.pattern,
        t = this.options;
      if (!t.nocomment && e.charAt(0) === `#`) {
        this.comment = !0;
        return;
      }
      if (!e) {
        this.empty = !0;
        return;
      }
      (this.parseNegate(), (this.globSet = [...new Set(this.#T())]));
      let n = this.globSet.map((e) => this.#E(e));
      ((this.globParts = this.preprocess(n)), (this.#c = !0));
      let r = this.globParts.map((e, t, n) => {
        if (this.isWindows && this.windowsNoMagicRoot) {
          let t = e[2] === `?` && gV(e[3]) ? 6 : 4,
            n =
              e[0] === `` &&
              e[1] === `` &&
              (e[2] === `?` || !rV.test(e[2])) &&
              e.slice(3, t).every((e) => !rV.test(e)),
            r = /^[a-z]:/i.test(e[0]);
          if (n)
            return [
              ...e.slice(0, t).map((e) => this.#d(e)),
              ...e.slice(t).map((e) => this.parse(e)),
            ];
          if (r)
            return [this.#d(e[0]), ...e.slice(1).map((e) => this.parse(e))];
        }
        return e.map((e) => this.parse(e));
      });
      if (((this.set = r.filter((e) => e.indexOf(!1) === -1)), this.isWindows))
        for (let e = 0; e < this.set.length; e++) {
          let t = this.set[e];
          t[0] === `` &&
            t[1] === `` &&
            this.globParts[e][2] === `?` &&
            (hV(t[3]) || gV(this.globParts[e][3])) &&
            (gV(this.globParts[e][3]) && (t[3] = `UNC`), (t[2] = `?`));
        }
      (t.noext || this.mergeRows(),
        (this.#c = !1),
        this.set.forEach((e, t) => {
          for (let n = 0; n < e.length; n++)
            e[n] === CV && (e[n] = this.parse(this.globParts[t][n]));
        }));
    }
    mergeRows() {
      let e = !0;
      for (; e;) {
        if (((e = !1), this.set.length < 2)) return;
        let t = this.#p(),
          n = Math.max(0, ...this.set.map((e) => e.length));
        for (let r = 0; r < n; r++) {
          let n = new Map(),
            i = this.set.length + 1;
          this.set.forEach((e, a) => {
            if (
              !(e[r] instanceof wz || e[r] === CV) ||
              !lV(this.globParts[a][r])
            )
              return;
            let { pre: o, suf: s } = t[a],
              c = o[r] * i + s[r + 1],
              l = n.get(c);
            l ? l.push(a) : n.set(c, [a]);
          });
          let a = new Set();
          for (let e of n.values()) {
            if (e.length < 2) continue;
            let [t, ...n] = e,
              i = `@(${e.map((e) => this.globParts[e][r]).join(`|`)})`;
            if (!(sV(i) > oV)) {
              ((this.globParts[t][r] = i), (this.set[t][r] = this.parse(i)));
              for (let e of n) a.add(e);
            }
          }
          if (a.size) {
            if (
              ((e = !0),
              (this.set = this.set.filter((e, t) => !a.has(t))),
              (this.globParts = this.globParts.filter((e, t) => !a.has(t))),
              this.set.length < 2)
            )
              return;
            t = this.#p();
          }
        }
      }
    }
    #p() {
      let e = new Map(),
        t = this.globParts.map((t) =>
          t.map((t) => {
            let n = e.get(t);
            return (n === void 0 && e.set(t, (n = e.size)), n);
          }),
        ),
        n = e.size,
        r = Math.max(0, ...t.map((e) => e.length)),
        i = t.map((e) => ({ pre: [0], suf: Array(e.length + 1).fill(0) }));
      for (let e = 0; e < r; e++) {
        let r = new Map();
        t.forEach((t, a) => {
          if (e >= t.length) return;
          let { pre: o } = i[a],
            s = o[e] * n + t[e],
            c = r.get(s);
          (c === void 0 && r.set(s, (c = r.size + 1)), o.push(c));
        });
      }
      for (let e = r - 1; e >= 0; e--) {
        let r = new Map();
        t.forEach((t, a) => {
          if (e >= t.length) return;
          let { suf: o } = i[a],
            s = o[e + 1] * n + t[e],
            c = r.get(s);
          (c === void 0 && r.set(s, (c = r.size + 1)), (o[e] = c));
        });
      }
      return i;
    }
    preprocess(e) {
      if (this.options.noglobstar)
        for (let t of e)
          for (let e = 0; e < t.length; e++) t[e] === `**` && (t[e] = `*`);
      let { optimizationLevel: t = 1 } = this.options;
      return (
        t >= 2
          ? ((e = this.firstPhasePreProcess(e)),
            (e = this.secondPhasePreProcess(e)))
          : (e =
              t >= 1
                ? this.levelOneOptimize(e)
                : this.adjascentGlobstarOptimize(e)),
        e
      );
    }
    adjascentGlobstarOptimize(e) {
      return e.map((e) => {
        let t = -1;
        for (; (t = e.indexOf(`**`, t + 1)) !== -1;) {
          let n = t;
          for (; e[n + 1] === `**`;) n++;
          n !== t && e.splice(t, n - t);
        }
        return e;
      });
    }
    levelOneOptimize(e) {
      return e.map((e) => {
        let t = this.#f(e) + 1;
        return (e = e.reduce((e, n) => {
          let r = e[e.length - 1];
          return n === `**` && r === `**`
            ? e
            : n === `..` &&
                e.length > t &&
                r &&
                r !== `..` &&
                r !== `.` &&
                r !== `**`
              ? (e.pop(), e)
              : (e.push(n), e);
        }, [])).length === 0
          ? [``]
          : e;
      });
    }
    #m(e) {
      let t =
          !this.isWindows || !e.includes(`\\`)
            ? `/`
            : e.includes(`/`)
              ? `both`
              : `\\`,
        n = this.#e ? 0 : -1,
        r = ``,
        i = 0,
        a,
        o = 0,
        s = !!this.options.dot;
      e: for (let c = 0; c < this.set.length; c++) {
        let l = this.set[c],
          u = l[l.length - 1],
          d = n !== -1 && this.#o[c] && u !== wB;
        if (d && n === 0) {
          let s = SV(e, e.length, t);
          if (((i = s + 1), (r = e.slice(i)) === `` && s >= 0)) {
            let n = s;
            for (; n > 0 && bV(e.charCodeAt(n - 1), t);) n--;
            ((o = n === 0 ? 0 : SV(e, n - 1, t) + 1), (a = e.slice(o, n)));
          }
          let c = this.#n && (mV(r) || (r === `` && a !== void 0 && mV(a)));
          ((n = c ? -1 : 1), (d = !c));
        }
        let f = -1;
        if (d && typeof u == `string` && (f = pV(u, r, i, a, o)) === -1)
          continue;
        if (this.#t) {
          for (let t of this.#i[c]) if (!e.includes(t)) continue e;
        }
        if (d && typeof u == `object` && (f = pV(u, r, i, a, o)) === -1)
          continue;
        let p = this.#a[c];
        if (p === `base` && d) return `yes`;
        if (p === `tail` && d) {
          if (this.#n && yV(e, 0, f, !0, t)) return `maybe`;
          if (!yV(e, 0, f, s, t)) return `yes`;
        } else if (p === `mid` || p === `head`) {
          let n = this.#g(e, l, p === `head`, s, t);
          if (n !== `no`) return n;
        } else return `maybe`;
      }
      return `no`;
    }
    #h(e, t, n) {
      let r = !!this.options.dot,
        i = e.length;
      if (n === `head`) {
        if (i < 2 || !fV(t[0], e[0])) return !1;
        for (let t = 1; t < i; t++) if (!vV(e[t], r)) return !1;
        return !0;
      }
      let a = t[1];
      if (n === `tail`) {
        let t = i - 1;
        if (!fV(a, e[t]) && (e[t] !== `` || i === 1 || !fV(a, e[--t])))
          return !1;
        for (let n = 0; n < t; n++) if (!vV(e[n], r)) return !1;
        return !0;
      }
      for (let t = 0; t < i; t++) {
        if (fV(a, e[t]) && t + 1 < i) {
          let n = t + 1;
          for (; n < i && vV(e[n], r);) n++;
          if (n === i) return !0;
        }
        if (!vV(e[t], r)) return !1;
      }
      return !1;
    }
    #g(e, t, n, r, i) {
      if (this.#n && yV(e, 0, e.length, !0, i)) return `maybe`;
      let a = t[+!n],
        o = 0;
      for (let t = xV(e, o, i); t !== -1; t = xV(e, o, i)) {
        let s = t + 1;
        for (; s < e.length && bV(e.charCodeAt(s), i);) s++;
        if (
          (typeof a == `string`
            ? t - o === a.length && e.startsWith(a, o)
            : t > o && a.testUnchecked(e.slice(o, t))) &&
          !yV(e, s, e.length, r, i)
        )
          return `yes`;
        if (n || yV(e, o, s, r, i)) return `no`;
        o = s;
      }
      return `no`;
    }
    #_(e) {
      let t = uV;
      return t?.f === e &&
        t.isWindows === this.isWindows &&
        t.preserveMultipleSlashes === this.preserveMultipleSlashes &&
        t.normalize === this.#r
        ? t
        : void 0;
    }
    #v(e) {
      let { isWindows: t, preserveMultipleSlashes: n } = this,
        r = this.#E(t ? e.split(`\\`).join(`/`) : e),
        i = this.#r;
      return (
        i && (r = r.map((e) => e.normalize(i))),
        (uV = {
          f: e,
          isWindows: t,
          preserveMultipleSlashes: n,
          normalize: i,
          parts: r,
        })
      );
    }
    #y(e) {
      let t = [...e],
        n = !1;
      do {
        if (((n = !1), !this.preserveMultipleSlashes)) {
          for (let e = 1; e < t.length - 1; e++) {
            let r = t[e];
            (e === 1 && r === `` && t[0] === ``) ||
              (r !== `.` && r !== ``) ||
              ((n = !0), t.splice(e, 1), e--);
          }
          t[0] === `.` &&
            t.length === 2 &&
            (t[1] === `.` || t[1] === ``) &&
            ((n = !0), t.pop());
        }
        let e = this.#f(t) + 1,
          r = e;
        for (; (r = t.indexOf(`..`, r + 1)) !== -1;) {
          let i = t[r - 1];
          i &&
            i !== `.` &&
            i !== `..` &&
            i !== `**` &&
            ((n = !0), t.splice(r - 1, 2), (r = Math.max(r - 2, e)));
        }
      } while (n);
      return t.length === 0 ? [``] : t;
    }
    firstPhasePreProcess(e) {
      let t = iB(this.options.braceExpandMax) ?? nB,
        n = 0,
        r = !1;
      do {
        r = !1;
        for (let i of e) {
          let a = -1;
          for (; (a = i.indexOf(`**`, a + 1)) !== -1;) {
            let o = a;
            for (; i[o + 1] === `**`;) o++;
            o > a && i.splice(a + 1, o - a);
            let s = i[a + 1],
              c = i[a + 2],
              l = i[a + 3];
            if (
              s !== `..` ||
              !c ||
              c === `.` ||
              c === `..` ||
              !l ||
              l === `.` ||
              l === `..`
            )
              continue;
            let u = i.length - 1;
            if (e.length >= t || n + u > 1e6)
              throw RangeError(
                `optimizationLevel 2: too many patterns from '**/..'`,
              );
            ((r = !0), i.splice(a, 1));
            let d = i.slice(0);
            ((d[a] = `**`), (n += u), e.push(d), a--);
          }
          if (!this.preserveMultipleSlashes) {
            for (let e = 1; e < i.length - 1; e++) {
              let t = i[e];
              (e === 1 && t === `` && i[0] === ``) ||
                (t !== `.` && t !== ``) ||
                ((r = !0), i.splice(e, 1), e--);
            }
            i[0] === `.` &&
              i.length === 2 &&
              (i[1] === `.` || i[1] === ``) &&
              ((r = !0), i.pop());
          }
          let o = this.#f(i) + 1,
            s = o;
          for (; (s = i.indexOf(`..`, s + 1)) !== -1;) {
            let e = i[s - 1];
            if (e && e !== `.` && e !== `..` && e !== `**`) {
              r = !0;
              let e = s === 1 && i[s + 1] === `**` ? [`.`] : [];
              (i.splice(s - 1, 2, ...e),
                i.length === 0 && i.push(``),
                (s = Math.max(s - 2, o)));
            }
          }
        }
      } while (r);
      return e;
    }
    secondPhasePreProcess(e) {
      let t = new Set(),
        n = e.filter((e) => {
          let n = e.join(`/`);
          return !t.has(n) && (t.add(n), !0);
        }),
        r = new Map();
      for (let e of n) {
        let t = [];
        for (let n = 0; n < e.length; n++) e[n] === `*` && t.push(n);
        t.length && r.set(t.join(`,`), t);
      }
      if (!r.size || n.length * r.size > 1e5) return n;
      let { dot: i } = this.options;
      return n.filter((e) => {
        for (let n of r.values()) {
          if (n[n.length - 1] >= e.length) continue;
          let r = [...e],
            a = !0,
            o = !1;
          for (let t of n) {
            let n = e[t];
            if (n !== `*`) {
              if (!n || n === `**` || (!i && n.startsWith(`.`))) {
                a = !1;
                break;
              }
              ((r[t] = `*`), (o = !0));
            }
          }
          if (a && o && t.has(r.join(`/`))) return !1;
        }
        return !0;
      });
    }
    parseNegate() {
      if (this.nonegate) return;
      let e = this.pattern,
        t = !1,
        n = 0;
      for (let r = 0; r < e.length && e.charAt(r) === `!`; r++) ((t = !t), n++);
      (n && (this.pattern = e.slice(n)), (this.negate = t));
    }
    #b(e, t, n, r) {
      let i = 0,
        a = 0,
        o = this.isWindows ? _V(t) : -1,
        s = o === -1 ? -1 : _V(n);
      if (s !== -1) {
        let e = n[s],
          r = n[s + 1];
        typeof e != `string` || typeof r != `string`
          ? ((i = o), (a = s))
          : t[o].toLowerCase() === e.toLowerCase() &&
            t[o + 1].toLowerCase() === r.toLowerCase() &&
            ((i = o + 2), (a = s + 2));
      } else if (this.isWindows) {
        let t = typeof e[0] == `string` && /^[a-z]:$/i.test(e[0]),
          r =
            !t &&
            e[0] === `` &&
            e[1] === `` &&
            e[2] === `?` &&
            /^[a-z]:$/i.test(e[3]),
          o = typeof n[0] == `string` && /^[a-z]:$/i.test(n[0]),
          s =
            !o &&
            n[0] === `` &&
            n[1] === `` &&
            n[2] === `?` &&
            typeof n[3] == `string` &&
            /^[a-z]:$/i.test(n[3]),
          c = r ? 3 : t ? 0 : void 0,
          l = s ? 3 : o ? 0 : void 0;
        if (typeof c == `number` && typeof l == `number`) {
          let [t, r] = [e[c], n[l]];
          t.toLowerCase() === r.toLowerCase() && ((a = l + 1), (i = c + 1));
        }
      }
      return (
        (e = t),
        n.includes(wB) ? this.#x(e, n, r, i, a) : this.#w(e, n, r, i, a)
      );
    }
    #x(e, t, n, r, i) {
      let { head: a, body: o, tail: s, segments: c } = this.#S(t, n, i);
      if (a.length) {
        let t = r + a.length;
        if (!this.#w(e, a, n, r, 0, t)) return !1;
        ((r += a.length), (i += a.length));
      }
      let l = 0;
      if (s.length) {
        if (s.length + r > e.length) return !1;
        let t = e.length - s.length;
        if (this.#w(e, s, n, t, 0)) l = s.length;
        else {
          if (
            e[e.length - 1] !== `` ||
            r + s.length === e.length ||
            (t--, !this.#w(e, s, n, t, 0))
          )
            return !1;
          l = s.length + 1;
        }
      }
      if (!o.length) {
        let t = !!l;
        for (let n = r; n < e.length - l; n++) {
          let r = String(e[n]);
          if (
            ((t = !0),
            r === `.` || r === `..` || (!this.options.dot && r.startsWith(`.`)))
          )
            return !1;
        }
        return n || t;
      }
      return !!this.#C(
        e,
        c,
        e.length - l,
        r,
        0,
        n,
        0,
        !!l,
        Array(c.length).fill(-1),
      );
    }
    #S(e, t, n) {
      let r = this.#u.get(e);
      r || ((r = []), this.#u.set(e, r));
      let i = n * 2 + +!!t,
        a = r[i];
      if (a) return a;
      let o = e.indexOf(wB, n),
        s = e.lastIndexOf(wB),
        c = e.slice(n, o),
        l = e.slice(o + 1, t ? void 0 : s),
        u = t ? [] : e.slice(s + 1),
        d = [[[], 0]],
        f = d[0],
        p = 0,
        m = [0];
      for (let e of l)
        e === wB ? (m.push(p), (f = [[], 0]), d.push(f)) : (f[0].push(e), p++);
      d.forEach((e, t) => {
        e[1] = p - m[t];
      });
      let h = { head: c, body: l, tail: u, segments: d };
      return ((r[i] = h), h);
    }
    #C(e, t, n, r, i, a, o, s, c) {
      let l = t[i];
      if (!l) {
        if (a) return r >= n || (r === n - 1 && e[r] === ``);
        for (let t = r; t < n; t++) {
          s = !0;
          let n = e[t];
          if (
            n === `.` ||
            n === `..` ||
            (!this.options.dot && n.startsWith(`.`))
          )
            return !1;
        }
        return s;
      }
      let [u, d] = l,
        f = a ? n : n - d;
      for (; r <= f;) {
        if (r <= c[i]) return !1;
        if (
          ((c[i] = r),
          this.#w(e, u, a, r, 0, r + u.length) && o < this.maxGlobstarRecursion)
        ) {
          let l = this.#C(e, t, n, r + u.length, i + 1, a, o + 1, s, c);
          if (l !== !1) return l;
        }
        if (r === f) break;
        let l = e[r];
        if (l === `.` || l === `..` || (!this.options.dot && l.startsWith(`.`)))
          return !1;
        r++;
      }
      return a || null;
    }
    #w(e, t, n, r, i, a = e.length) {
      let o, s, c, l;
      for (
        o = r, s = i, l = Math.min(a, e.length), c = t.length;
        o < l && s < c;
        o++, s++
      ) {
        let n = t[s],
          r = e[o];
        if (n === !1 || n === wB || !fV(n, r)) return !1;
      }
      if (o === l && s === c) return !0;
      if (o === l) return n;
      if (s === c) return o === l - 1 && e[o] === ``;
      throw Error(`wtf?`);
    }
    braceExpand() {
      return EB(this.pattern, this.options);
    }
    #T() {
      let { pattern: e } = this;
      if (this.options.nobrace) return this.braceExpand();
      let t = 57344;
      for (; e.includes(String.fromCharCode(t));)
        if (++t > 63743) return this.braceExpand();
      let n = String.fromCharCode(t),
        r = !1,
        i = e.replace(tV, (e, t, i) => {
          let a = Number(t),
            o = Number(i);
          return !Number.isSafeInteger(a) ||
            !Number.isSafeInteger(o) ||
            Math.abs(a - o) + 1 < eV
            ? e
            : ((r = !0), `${n}${t}..${i}${n}`);
        });
      if (!r) return this.braceExpand();
      let a = EB(i, this.options);
      for (let e of a)
        for (let t of e.split(`/`)) {
          let e = t.indexOf(`[`);
          if (
            (e !== -1 && e < t.lastIndexOf(n)) ||
            (!this.options.noext && nV(t, n))
          )
            return this.braceExpand();
        }
      return ((this.#l = n), a);
    }
    parse(e) {
      Ez(e);
      let t = this.options;
      if (e === `**`) return wB;
      if (e === ``) return ``;
      let {
          nocase: n,
          nocaseMagicOnly: r,
          noext: i = !1,
          dot: a,
          normalize: o,
        } = t,
        s = this.#l,
        c = s && e.includes(s) ? void 0 : aV(e, i);
      if (c !== void 0 && (!n || r || e.toUpperCase() === e.toLowerCase()))
        return this.#d(c);
      if (this.#c) return CV;
      let l = this.#s.get(e);
      return (
        l ||
          (i || cV(e),
          (l = new wz(e, {
            nocase: n,
            noext: i,
            dot: a,
            normalize: o,
            ...(s && { rangeMark: s }),
          })),
          this.#s.set(e, l)),
        l
      );
    }
    #E(e) {
      return this.preserveMultipleSlashes
        ? e.split(`/`)
        : this.isWindows && /^\/\/[^/]+/.test(e)
          ? [``, ...e.split(/\/+/)]
          : e.split(/\/+/);
    }
    match(e, t = this.partial) {
      if (this.comment) return !1;
      if (this.empty) return e === ``;
      if (e === `/` && t) return !0;
      let n = this.options,
        r = this.#_(e);
      if (!r) {
        if (!t && !this.#r && (this.#e || this.#t) && dV !== e) {
          dV = e;
          let t = this.#m(e);
          if (t === `no`) return !n.flipNegate && this.negate;
          if (t === `yes`) return n.flipNegate ? !0 : !this.negate;
        }
        r = this.#v(e);
      }
      let i = r.parts,
        a = this.#n ? (r.resolved ??= this.#y(i)) : i,
        o = this.set,
        s = i[i.length - 1];
      if (!s) for (let e = i.length - 2; !s && e >= 0; e--) s = i[e];
      for (let e = 0; e < o.length; e++) {
        let r = o[e],
          c = t ? void 0 : this.#a[e];
        if (
          c === `base`
            ? fV(r[0], s)
            : c
              ? this.#h(a, r, c)
              : n.matchBase && r.length === 1
                ? this.#b([s], [s], r, t)
                : this.#b(i, a, r, t)
        )
          return n.flipNegate ? !0 : !this.negate;
      }
      return !n.flipNegate && this.negate;
    }
    static defaults(e) {
      return oB.defaults(e).Minimatch;
    }
  };
((oB.Minimatch = wV), (oB.escape = eB), (oB.unescape = tB));
function TV(e, t) {
  return new Promise((n, r) => {
    E.readdir(e, { withFileTypes: !0 }, (e, i) => {
      if (e)
        switch (e.code) {
          case `ENOTDIR`:
            t ? r(e) : n([]);
            break;
          case `ENOTSUP`:
          case `ENOENT`:
          case `ENAMETOOLONG`:
          case `UNKNOWN`:
            n([]);
            break;
          default:
            r(e);
        }
      else n(i);
    });
  });
}
function EV(e, t) {
  return new Promise((n) => {
    (t ? E.stat : E.lstat)(e, (r, i) => {
      r ? (r.code === `ENOENT` ? n(t ? EV(e, !1) : null) : n(null)) : n(i);
    });
  });
}
async function* eH(e, t, n, r, i, a) {
  let o = await TV(t + e, a);
  for (let a of o) {
    let o = a.name,
      s = e + `/` + o,
      c = s.slice(1),
      l = t + `/` + c,
      u = a;
    ((r || n) && (u = (await EV(l, n)) ?? u),
      u.isDirectory()
        ? i(c) ||
          (yield { relative: c, absolute: l, stat: u },
          yield* eH(s, t, n, r, i, !1))
        : yield { relative: c, absolute: l, stat: u });
  }
}
async function* tH(e, t, n, r) {
  yield* eH(``, e, t, n, r, !0);
}
function nH(e) {
  return {
    pattern: e.pattern,
    dot: !!e.dot,
    noglobstar: !!e.noglobstar,
    matchBase: !!e.matchBase,
    nocase: !!e.nocase,
    ignore: e.ignore,
    skip: e.skip,
    follow: !!e.follow,
    stat: !!e.stat,
    nodir: !!e.nodir,
    mark: !!e.mark,
    silent: !!e.silent,
    absolute: !!e.absolute,
  };
}
var rH = class extends D.EventEmitter {
    options;
    matchers;
    ignoreMatchers;
    skipMatchers;
    paused;
    aborted;
    inactive;
    iterator;
    constructor(e, t, n) {
      if (
        (super(),
        typeof t == `function` && ((n = t), (t = void 0)),
        (this.options = nH(t || {})),
        (this.matchers = []),
        this.options.pattern)
      ) {
        let e = Array.isArray(this.options.pattern)
          ? this.options.pattern
          : [this.options.pattern];
        this.matchers = e.map(
          (e) =>
            new wV(e, {
              dot: this.options.dot,
              noglobstar: this.options.noglobstar,
              matchBase: this.options.matchBase,
              nocase: this.options.nocase,
            }),
        );
      }
      if (((this.ignoreMatchers = []), this.options.ignore)) {
        let e = Array.isArray(this.options.ignore)
          ? this.options.ignore
          : [this.options.ignore];
        this.ignoreMatchers = e.map((e) => new wV(e, { dot: !0 }));
      }
      if (((this.skipMatchers = []), this.options.skip)) {
        let e = Array.isArray(this.options.skip)
          ? this.options.skip
          : [this.options.skip];
        this.skipMatchers = e.map((e) => new wV(e, { dot: !0 }));
      }
      if (
        ((this.iterator = tH(
          (0, O.resolve)(e || `.`),
          this.options.follow,
          this.options.stat,
          this._shouldSkipDirectory.bind(this),
        )),
        (this.paused = !1),
        (this.inactive = !1),
        (this.aborted = !1),
        n)
      ) {
        let e = n,
          t = [];
        (this.on(`match`, (e) =>
          t.push(this.options.absolute ? e.absolute : e.relative),
        ),
          this.on(`error`, (t) => e(t)),
          this.on(`end`, () => e(null, t)));
      }
      setTimeout(() => this._next());
    }
    _shouldSkipDirectory(e) {
      return this.skipMatchers.some((t) => t.match(e));
    }
    _fileMatches(e, t) {
      let n = e + (t ? `/` : ``);
      return (
        (this.matchers.length === 0 || this.matchers.some((e) => e.match(n))) &&
        !this.ignoreMatchers.some((e) => e.match(n)) &&
        (!this.options.nodir || !t)
      );
    }
    _next() {
      !this.paused && !this.aborted
        ? this.iterator
            .next()
            .then((e) => {
              if (e.done) this.emit(`end`);
              else {
                let t = e.value.stat.isDirectory();
                if (this._fileMatches(e.value.relative, t)) {
                  let n = e.value.relative,
                    r = e.value.absolute;
                  (this.options.mark && t && ((n += `/`), (r += `/`)),
                    this.options.stat
                      ? this.emit(`match`, {
                          relative: n,
                          absolute: r,
                          stat: e.value.stat,
                        })
                      : this.emit(`match`, { relative: n, absolute: r }));
                }
                this._next();
              }
            })
            .catch((e) => {
              (this.abort(),
                this.emit(`error`, e),
                !e.code && !this.options.silent && console.error(e));
            })
        : (this.inactive = !0);
    }
    abort() {
      this.aborted = !0;
    }
    pause() {
      this.paused = !0;
    }
    resume() {
      ((this.paused = !1),
        this.inactive && ((this.inactive = !1), this._next()));
    }
  },
  iH = (e, t, n) => new rH(e, t, n);
iH.ReaddirGlob = rH;
var aH = iH;
function oH(e, t, n) {
  e[t] = function (...r) {
    return (delete e[t], n.apply(this, r), this[t].apply(this, r));
  };
}
var sH = class e extends C.PassThrough {
  constructor(t, n) {
    if ((super(n), !(this instanceof e))) return new e(t, n);
    (oH(this, `_read`, function () {
      let e = t.call(this, n),
        r = this.emit.bind(this, `error`);
      (e.on(`error`, r), e.pipe(this));
    }),
      this.emit(`readable`));
  }
};
function cH(e) {
  return function (...t) {
    var n = t.pop();
    return e.call(this, t, n);
  };
}
var lH = typeof queueMicrotask == `function` && queueMicrotask,
  uH = typeof setImmediate == `function` && setImmediate,
  dH = typeof process == `object` && typeof process.nextTick == `function`,
  fH = (function (e) {
    return (t, ...n) => e(() => t(...n));
  })(
    lH
      ? queueMicrotask
      : uH
        ? setImmediate
        : dH
          ? process.nextTick
          : function (e) {
              setTimeout(e, 0);
            },
  );
function pH(e) {
  return gH(e)
    ? function (...t) {
        let n = t.pop();
        return mH(e.apply(this, t), n);
      }
    : cH(function (t, n) {
        var r;
        try {
          r = e.apply(this, t);
        } catch (e) {
          return n(e);
        }
        if (r && typeof r.then == `function`) return mH(r, n);
        n(null, r);
      });
}
function mH(e, t) {
  return e.then(
    (e) => {
      hH(t, null, e);
    },
    (e) => {
      hH(t, e && (e instanceof Error || e.message) ? e : Error(e));
    },
  );
}
function hH(e, t, n) {
  try {
    e(t, n);
  } catch (e) {
    fH((e) => {
      throw e;
    }, e);
  }
}
function gH(e) {
  return e[Symbol.toStringTag] === `AsyncFunction`;
}
function _H(e) {
  return e[Symbol.toStringTag] === `AsyncGenerator`;
}
function vH(e) {
  return typeof e[Symbol.asyncIterator] == `function`;
}
function yH(e) {
  if (typeof e != `function`) throw Error(`expected a function`);
  return gH(e) ? pH(e) : e;
}
function Q(e, t) {
  if (!(t ||= e.length)) throw Error(`arity is undefined`);
  return function (...n) {
    return typeof n[t - 1] == `function`
      ? e.apply(this, n)
      : new Promise((r, i) => {
          ((n[t - 1] = (e, ...t) => {
            if (e) return i(e);
            r(t.length > 1 ? t : t[0]);
          }),
            e.apply(this, n));
        });
  };
}
function bH(e, t, n, r) {
  t ||= [];
  var i = [],
    a = 0,
    o = yH(n);
  return e(
    t,
    (e, t, n) => {
      var r = a++;
      o(e, (e, t) => {
        ((i[r] = t), n(e));
      });
    },
    (e) => {
      r(e, i);
    },
  );
}
function xH(e) {
  return e && typeof e.length == `number` && e.length >= 0 && e.length % 1 == 0;
}
var SH = {};
function CH(e) {
  function t(...t) {
    if (e !== null) {
      var n = e;
      ((e = null), n.apply(this, t));
    }
  }
  return (Object.assign(t, e), t);
}
function wH(e) {
  return e[Symbol.iterator] && e[Symbol.iterator]();
}
function TH(e) {
  var t = -1,
    n = e.length;
  return function () {
    return ++t < n ? { value: e[t], key: t } : null;
  };
}
function EH(e) {
  var t = -1;
  return function () {
    var n = e.next();
    return n.done ? null : (t++, { value: n.value, key: t });
  };
}
function eU(e) {
  var t = e ? Object.keys(e) : [],
    n = -1,
    r = t.length;
  return function i() {
    var a = t[++n];
    return a === `__proto__` ? i() : n < r ? { value: e[a], key: a } : null;
  };
}
function tU(e) {
  if (xH(e)) return TH(e);
  var t = wH(e);
  return t ? EH(t) : eU(e);
}
function nU(e) {
  return function (...t) {
    if (e === null) throw Error(`Callback was already called.`);
    var n = e;
    ((e = null), n.apply(this, t));
  };
}
function rU(e, t, n, r) {
  let i = !1,
    a = !1,
    o = !1,
    s = 0,
    c = 0;
  function l() {
    s >= t ||
      o ||
      i ||
      ((o = !0),
      e
        .next()
        .then(({ value: e, done: t }) => {
          a ||
            i ||
            ((o = !1),
            t ? ((i = !0), s <= 0 && r(null)) : (s++, n(e, c, u), c++, l()));
        })
        .catch(d));
  }
  function u(e, t) {
    if ((--s, !a)) {
      if (e) return d(e);
      if (e === !1) ((i = !0), (a = !0));
      else {
        if (t === SH || (i && s <= 0)) return ((i = !0), r(null));
        l();
      }
    }
  }
  function d(e) {
    a || ((o = !1), (i = !0), r(e));
  }
  l();
}
var iU = (e) => (t, n, r) => {
    if (((r = CH(r)), e <= 0))
      throw RangeError(`concurrency limit cannot be less than 1`);
    if (!t) return r(null);
    if (_H(t)) return rU(t, e, n, r);
    if (vH(t)) return rU(t[Symbol.asyncIterator](), e, n, r);
    var i = tU(t),
      a = !1,
      o = !1,
      s = 0,
      c = !1;
    function l(e, t) {
      if (!o) {
        if ((--s, e)) ((a = !0), r(e));
        else if (e === !1) o = a = !0;
        else if (t === SH || (a && s <= 0)) return ((a = !0), r(null));
        else c || u();
      }
    }
    function u() {
      for (c = !0; s < e && !a;) {
        var t = i();
        if (t === null) {
          ((a = !0), s <= 0 && r(null));
          return;
        }
        ((s += 1), n(t.value, t.key, nU(l)));
      }
      c = !1;
    }
    u();
  },
  aU = Q(function (e, t, n, r) {
    return iU(t)(e, yH(n), r);
  }, 4);
function oU(e, t, n) {
  n = CH(n);
  var r = 0,
    i = 0,
    { length: a } = e,
    o = !1;
  a === 0 && n(null);
  function s(e, t) {
    (e === !1 && (o = !0),
      o !== !0 && (e ? n(e) : (++i === a || t === SH) && n(null)));
  }
  for (; r < a; r++) t(e[r], r, nU(s));
}
function sU(e, t, n) {
  return aU(e, 1 / 0, t, n);
}
var cU = Q(function (e, t, n) {
    return (xH(e) ? oU : sU)(e, yH(t), n);
  }, 3),
  lU = Q(function (e, t, n) {
    return bH(cU, e, t, n);
  }, 3),
  uU = Q(function (e, t, n) {
    return aU(e, 1, t, n);
  }, 3);
Q(function (e, t, n) {
  return bH(uU, e, t, n);
}, 3);
var dU = class {
  constructor() {
    ((this.head = this.tail = null), (this.length = 0));
  }
  removeLink(e) {
    return (
      e.prev ? (e.prev.next = e.next) : (this.head = e.next),
      e.next ? (e.next.prev = e.prev) : (this.tail = e.prev),
      (e.prev = e.next = null),
      --this.length,
      e
    );
  }
  empty() {
    for (; this.head;) this.shift();
    return this;
  }
  insertAfter(e, t) {
    ((t.prev = e),
      (t.next = e.next),
      e.next ? (e.next.prev = t) : (this.tail = t),
      (e.next = t),
      (this.length += 1));
  }
  insertBefore(e, t) {
    ((t.prev = e.prev),
      (t.next = e),
      e.prev ? (e.prev.next = t) : (this.head = t),
      (e.prev = t),
      (this.length += 1));
  }
  unshift(e) {
    this.head ? this.insertBefore(this.head, e) : fU(this, e);
  }
  push(e) {
    this.tail ? this.insertAfter(this.tail, e) : fU(this, e);
  }
  shift() {
    return this.head && this.removeLink(this.head);
  }
  pop() {
    return this.tail && this.removeLink(this.tail);
  }
  toArray() {
    return [...this];
  }
  *[Symbol.iterator]() {
    for (var e = this.head; e;) (yield e.data, (e = e.next));
  }
  remove(e) {
    for (var t = this.head; t;) {
      var { next: n } = t;
      (e(t) && this.removeLink(t), (t = n));
    }
    return this;
  }
};
function fU(e, t) {
  ((e.length = 1), (e.head = e.tail = t));
}
function pU(e, t, n) {
  if (t == null) t = 1;
  else if (t === 0) throw RangeError(`Concurrency must not be zero`);
  var r = yH(e),
    i = 0,
    a = [];
  let o = { error: [], drain: [], saturated: [], unsaturated: [], empty: [] };
  function s(e, t) {
    o[e].push(t);
  }
  function c(e, t) {
    let n = (...r) => {
      (l(e, n), t(...r));
    };
    o[e].push(n);
  }
  function l(e, t) {
    if (!e) return Object.keys(o).forEach((e) => (o[e] = []));
    if (!t) return (o[e] = []);
    o[e] = o[e].filter((e) => e !== t);
  }
  function u(e, ...t) {
    o[e].forEach((e) => e(...t));
  }
  var d = !1;
  function f(e, t, n, r) {
    if (r != null && typeof r != `function`)
      throw Error(`task callback must be a function`);
    _.started = !0;
    var i, a;
    function o(e, ...t) {
      if (e) return n ? a(e) : i();
      if (t.length <= 1) return i(t[0]);
      i(t);
    }
    var s = _._createTaskItem(e, n ? o : r || o);
    if (
      (t ? _._tasks.unshift(s) : _._tasks.push(s),
      d ||
        ((d = !0),
        fH(() => {
          ((d = !1), _.process());
        })),
      n || !r)
    )
      return new Promise((e, t) => {
        ((i = e), (a = t));
      });
  }
  function p(e) {
    return function (t, ...n) {
      --i;
      for (var r = 0, o = e.length; r < o; r++) {
        var s = e[r],
          c = a.indexOf(s);
        (c === 0 ? a.shift() : c > 0 && a.splice(c, 1),
          s.callback(t, ...n),
          t != null && u(`error`, t, s.data));
      }
      (i <= _.concurrency - _.buffer && u(`unsaturated`),
        _.idle() && u(`drain`),
        _.process());
    };
  }
  function m(e) {
    return e.length === 0 && _.idle() ? (fH(() => u(`drain`)), !0) : !1;
  }
  let h = (e) => (t) => {
    if (!t)
      return new Promise((t, n) => {
        c(e, (e, r) => {
          if (e) return n(e);
          t(r);
        });
      });
    (l(e), s(e, t));
  };
  var g = !1,
    _ = {
      _tasks: new dU(),
      _createTaskItem(e, t) {
        return { data: e, callback: t };
      },
      *[Symbol.iterator]() {
        yield* _._tasks[Symbol.iterator]();
      },
      concurrency: t,
      payload: n,
      buffer: t / 4,
      started: !1,
      paused: !1,
      push(e, t) {
        return Array.isArray(e)
          ? m(e)
            ? void 0
            : e.map((e) => f(e, !1, !1, t))
          : f(e, !1, !1, t);
      },
      pushAsync(e, t) {
        return Array.isArray(e)
          ? m(e)
            ? void 0
            : e.map((e) => f(e, !1, !0, t))
          : f(e, !1, !0, t);
      },
      kill() {
        (l(), _._tasks.empty());
      },
      unshift(e, t) {
        return Array.isArray(e)
          ? m(e)
            ? void 0
            : e.map((e) => f(e, !0, !1, t))
          : f(e, !0, !1, t);
      },
      unshiftAsync(e, t) {
        return Array.isArray(e)
          ? m(e)
            ? void 0
            : e.map((e) => f(e, !0, !0, t))
          : f(e, !0, !0, t);
      },
      remove(e) {
        _._tasks.remove(e);
      },
      process() {
        if (!g) {
          for (g = !0; !_.paused && i < _.concurrency && _._tasks.length;) {
            var e = [],
              t = [],
              n = _._tasks.length;
            _.payload && (n = Math.min(n, _.payload));
            for (var o = 0; o < n; o++) {
              var s = _._tasks.shift();
              (e.push(s), a.push(s), t.push(s.data));
            }
            ((i += 1),
              _._tasks.length === 0 && u(`empty`),
              i === _.concurrency && u(`saturated`),
              r(t, nU(p(e))));
          }
          g = !1;
        }
      },
      length() {
        return _._tasks.length;
      },
      running() {
        return i;
      },
      workersList() {
        return a;
      },
      idle() {
        return _._tasks.length + i === 0;
      },
      pause() {
        _.paused = !0;
      },
      resume() {
        _.paused !== !1 && ((_.paused = !1), fH(_.process));
      },
    };
  return (
    Object.defineProperties(_, {
      saturated: { writable: !1, value: h(`saturated`) },
      unsaturated: { writable: !1, value: h(`unsaturated`) },
      empty: { writable: !1, value: h(`empty`) },
      drain: { writable: !1, value: h(`drain`) },
      error: { writable: !1, value: h(`error`) },
    }),
    _
  );
}
Q(function (e, t, n, r) {
  r = CH(r);
  var i = yH(n);
  return uU(
    e,
    (e, n, r) => {
      i(t, e, (e, n) => {
        ((t = n), r(e));
      });
    },
    (e) => r(e, t),
  );
}, 4);
var mU = Q(function (e, t, n, r) {
    return bH(iU(t), e, n, r);
  }, 4),
  hU = Q(function (e, t, n, r) {
    var i = yH(n);
    return mU(
      e,
      t,
      (e, t) => {
        i(e, (e, ...n) => (e ? t(e) : t(e, n)));
      },
      (e, t) => {
        for (var n = [], i = 0; i < t.length; i++)
          t[i] && (n = n.concat(...t[i]));
        return r(e, n);
      },
    );
  }, 4);
(Q(function (e, t, n) {
  return hU(e, 1 / 0, t, n);
}, 3),
  Q(function (e, t, n) {
    return hU(e, 1, t, n);
  }, 3));
function gU(e, t) {
  return (n, r, i, a) => {
    var o = !1,
      s;
    let c = yH(i);
    n(
      r,
      (n, r, i) => {
        c(n, (r, a) => {
          if (r || r === !1) return i(r);
          if (e(a) && !s) return ((o = !0), (s = t(!0, n)), i(null, SH));
          i();
        });
      },
      (e) => {
        if (e) return a(e);
        a(null, o ? s : t(!1));
      },
    );
  };
}
(Q(function (e, t, n) {
  return gU(
    (e) => e,
    (e, t) => t,
  )(cU, e, t, n);
}, 3),
  Q(function (e, t, n, r) {
    return gU(
      (e) => e,
      (e, t) => t,
    )(iU(t), e, n, r);
  }, 4),
  Q(function (e, t, n) {
    return gU(
      (e) => e,
      (e, t) => t,
    )(iU(1), e, t, n);
  }, 3),
  Q(function (e, t, n) {
    n = nU(n);
    var r = yH(e),
      i = yH(t),
      a;
    function o(e, ...t) {
      if (e) return n(e);
      e !== !1 && ((a = t), i(...t, s));
    }
    function s(e, t) {
      if (e) return n(e);
      if (e !== !1) {
        if (!t) return n(null, ...a);
        r(o);
      }
    }
    return s(null, !0);
  }, 3));
function _U(e) {
  return (t, n, r) => e(t, r);
}
Q(function (e, t, n) {
  return cU(e, _U(yH(t)), n);
}, 3);
var vU = Q(function (e, t, n, r) {
    return iU(t)(e, _U(yH(n)), r);
  }, 4),
  yU = Q(function (e, t, n) {
    return vU(e, 1, t, n);
  }, 3);
function bU(e) {
  return gH(e)
    ? e
    : function (...t) {
        var n = t.pop(),
          r = !0;
        (t.push((...e) => {
          r ? fH(() => n(...e)) : n(...e);
        }),
          e.apply(this, t),
          (r = !1));
      };
}
(Q(function (e, t, n) {
  return gU(
    (e) => !e,
    (e) => !e,
  )(cU, e, t, n);
}, 3),
  Q(function (e, t, n, r) {
    return gU(
      (e) => !e,
      (e) => !e,
    )(iU(t), e, n, r);
  }, 4),
  Q(function (e, t, n) {
    return gU(
      (e) => !e,
      (e) => !e,
    )(uU, e, t, n);
  }, 3));
function xU(e, t, n, r) {
  var i = Array(t.length);
  e(
    t,
    (e, t, r) => {
      n(e, (e, n) => {
        ((i[t] = !!n), r(e));
      });
    },
    (e) => {
      if (e) return r(e);
      for (var n = [], a = 0; a < t.length; a++) i[a] && n.push(t[a]);
      r(null, n);
    },
  );
}
function SU(e, t, n, r) {
  var i = [];
  e(
    t,
    (e, t, r) => {
      n(e, (n, a) => {
        if (n) return r(n);
        (a && i.push({ index: t, value: e }), r(n));
      });
    },
    (e) => {
      if (e) return r(e);
      r(
        null,
        i.sort((e, t) => e.index - t.index).map((e) => e.value),
      );
    },
  );
}
function CU(e, t, n, r) {
  return (xH(t) ? xU : SU)(e, t, yH(n), r);
}
(Q(function (e, t, n) {
  return CU(cU, e, t, n);
}, 3),
  Q(function (e, t, n, r) {
    return CU(iU(t), e, n, r);
  }, 4),
  Q(function (e, t, n) {
    return CU(uU, e, t, n);
  }, 3),
  Q(function (e, t) {
    var n = nU(t),
      r = yH(bU(e));
    function i(e) {
      if (e) return n(e);
      e !== !1 && r(i);
    }
    return i();
  }, 2),
  Q(function (e, t, n, r) {
    var i = yH(n);
    return mU(
      e,
      t,
      (e, t) => {
        i(e, (n, r) => (n ? t(n) : t(n, { key: r, val: e })));
      },
      (e, t) => {
        for (
          var n = {}, { hasOwnProperty: i } = Object.prototype, a = 0;
          a < t.length;
          a++
        )
          if (t[a]) {
            var { key: o } = t[a],
              { val: s } = t[a];
            i.call(n, o) ? n[o].push(s) : (n[o] = [s]);
          }
        return r(e, n);
      },
    );
  }, 4),
  Q(function (e, t, n, r) {
    r = CH(r);
    var i = {},
      a = yH(n);
    return iU(t)(
      e,
      (e, t, n) => {
        a(e, t, (e, r) => {
          if (e) return n(e);
          ((i[t] = r), n(e));
        });
      },
      (e) => r(e, i),
    );
  }, 4),
  dH ? process.nextTick : uH && setImmediate,
  Q((e, t, n) => {
    var r = xH(t) ? [] : {};
    e(
      t,
      (e, t, n) => {
        yH(e)((e, ...i) => {
          (i.length < 2 && ([i] = i), (r[t] = i), n(e));
        });
      },
      (e) => n(e, r),
    );
  }, 3));
function wU(e, t) {
  var n = yH(e);
  return pU(
    (e, t) => {
      n(e[0], t);
    },
    t,
    1,
  );
}
Q(function (e, t) {
  if (((t = CH(t)), !Array.isArray(e)))
    return t(TypeError(`First argument to race must be an array of functions`));
  if (!e.length) return t();
  for (var n = 0, r = e.length; n < r; n++) yH(e[n])(t);
}, 2);
function TU(e, t, n, r) {
  let i = yH(n);
  return CU(
    e,
    t,
    (e, t) => {
      i(e, (e, n) => {
        t(e, !n);
      });
    },
    r,
  );
}
(Q(function (e, t, n) {
  return TU(cU, e, t, n);
}, 3),
  Q(function (e, t, n, r) {
    return TU(iU(t), e, n, r);
  }, 4),
  Q(function (e, t, n) {
    return TU(uU, e, t, n);
  }, 3),
  Q(function (e, t, n) {
    return gU(Boolean, (e) => e)(cU, e, t, n);
  }, 3),
  Q(function (e, t, n, r) {
    return gU(Boolean, (e) => e)(iU(t), e, n, r);
  }, 4),
  Q(function (e, t, n) {
    return gU(Boolean, (e) => e)(uU, e, t, n);
  }, 3),
  Q(function (e, t, n) {
    var r = yH(t);
    return lU(
      e,
      (e, t) => {
        r(e, (n, r) => {
          if (n) return t(n);
          t(n, { value: e, criteria: r });
        });
      },
      (e, t) => {
        if (e) return n(e);
        n(
          null,
          t.sort(i).map((e) => e.value),
        );
      },
    );
    function i(e, t) {
      var n = e.criteria,
        r = t.criteria;
      return n < r ? -1 : +(n > r);
    }
  }, 3),
  Q(function (e, t) {
    var n = null,
      r;
    return yU(
      e,
      (e, t) => {
        yH(e)((e, ...i) => {
          if (e === !1) return t(e);
          (i.length < 2 ? ([r] = i) : (r = i), (n = e), t(e ? null : {}));
        });
      },
      () => t(n, r),
    );
  }),
  Q(function (e, t, n) {
    n = nU(n);
    var r = yH(t),
      i = yH(e),
      a = [];
    function o(e, ...t) {
      if (e) return n(e);
      ((a = t), e !== !1 && i(s));
    }
    function s(e, t) {
      if (e) return n(e);
      if (e !== !1) {
        if (!t) return n(null, ...a);
        r(o);
      }
    }
    return i(s);
  }, 3),
  Q(function (e, t) {
    if (((t = CH(t)), !Array.isArray(e)))
      return t(
        Error(`First argument to waterfall must be an array of functions`),
      );
    if (!e.length) return t();
    var n = 0;
    function r(t) {
      yH(e[n++])(...t, nU(i));
    }
    function i(i, ...a) {
      if (i !== !1) {
        if (i || n === e.length) return t(i, ...a);
        r(a);
      }
    }
    r([]);
  }));
var EU = {
  ABORTED: `archive was aborted`,
  DIRECTORYDIRPATHREQUIRED: `diretory dirpath argument must be a non-empty string value`,
  DIRECTORYFUNCTIONINVALIDDATA: `invalid data returned by directory custom data function`,
  ENTRYNAMEREQUIRED: `entry name must be a non-empty string value`,
  FILEFILEPATHREQUIRED: `file filepath argument must be a non-empty string value`,
  FINALIZING: `archive already finalizing`,
  QUEUECLOSED: `queue closed`,
  NOENDMETHOD: `no suitable finalize/end method defined by module`,
  DIRECTORYNOTSUPPORTED: `support for directory entries not defined by module`,
  FORMATSET: `archive format already set`,
  INPUTSTEAMBUFFERREQUIRED: `input source must be valid Stream or Buffer instance`,
  MODULESET: `module already set`,
  SYMLINKNOTSUPPORTED: `support for symlink entries not defined by module`,
  SYMLINKFILEPATHREQUIRED: `symlink filepath argument must be a non-empty string value`,
  SYMLINKTARGETREQUIRED: `symlink target argument must be a non-empty string value`,
  ENTRYNOTSUPPORTED: `entry not supported`,
};
function eW(e, t) {
  (Error.captureStackTrace(this, this.constructor),
    (this.message = EU[e] || e),
    (this.code = e),
    (this.data = t));
}
k.default.inherits(eW, Error);
var tW = s((e, t) => {
    t.exports = {
      AggregateError: class extends Error {
        constructor(e) {
          if (!Array.isArray(e))
            throw TypeError(`Expected input to be an Array, got ${typeof e}`);
          let t = ``;
          for (let n = 0; n < e.length; n++)
            t += `    ${e[n].stack}
`;
          (super(t), (this.name = `AggregateError`), (this.errors = e));
        }
      },
      ArrayIsArray(e) {
        return Array.isArray(e);
      },
      ArrayPrototypeIncludes(e, t) {
        return e.includes(t);
      },
      ArrayPrototypeIndexOf(e, t) {
        return e.indexOf(t);
      },
      ArrayPrototypeJoin(e, t) {
        return e.join(t);
      },
      ArrayPrototypeMap(e, t) {
        return e.map(t);
      },
      ArrayPrototypePop(e, t) {
        return e.pop(t);
      },
      ArrayPrototypePush(e, t) {
        return e.push(t);
      },
      ArrayPrototypeSlice(e, t, n) {
        return e.slice(t, n);
      },
      Error,
      FunctionPrototypeCall(e, t, ...n) {
        return e.call(t, ...n);
      },
      FunctionPrototypeSymbolHasInstance(e, t) {
        return Function.prototype[Symbol.hasInstance].call(e, t);
      },
      MathFloor: Math.floor,
      Number,
      NumberIsInteger: Number.isInteger,
      NumberIsNaN: Number.isNaN,
      NumberMAX_SAFE_INTEGER: 2 ** 53 - 1,
      NumberMIN_SAFE_INTEGER: -(2 ** 53 - 1),
      NumberParseInt: Number.parseInt,
      ObjectDefineProperties(e, t) {
        return Object.defineProperties(e, t);
      },
      ObjectDefineProperty(e, t, n) {
        return Object.defineProperty(e, t, n);
      },
      ObjectGetOwnPropertyDescriptor(e, t) {
        return Object.getOwnPropertyDescriptor(e, t);
      },
      ObjectKeys(e) {
        return Object.keys(e);
      },
      ObjectSetPrototypeOf(e, t) {
        return Object.setPrototypeOf(e, t);
      },
      Promise,
      PromisePrototypeCatch(e, t) {
        return e.catch(t);
      },
      PromisePrototypeThen(e, t, n) {
        return e.then(t, n);
      },
      PromiseReject(e) {
        return Promise.reject(e);
      },
      PromiseResolve(e) {
        return Promise.resolve(e);
      },
      ReflectApply: Reflect.apply,
      RegExpPrototypeTest(e, t) {
        return e.test(t);
      },
      SafeSet: Set,
      String,
      StringPrototypeSlice(e, t, n) {
        return e.slice(t, n);
      },
      StringPrototypeToLowerCase(e) {
        return e.toLowerCase();
      },
      StringPrototypeToUpperCase(e) {
        return e.toUpperCase();
      },
      StringPrototypeTrim(e) {
        return e.trim();
      },
      Symbol,
      SymbolFor: Symbol.for,
      SymbolAsyncIterator: Symbol.asyncIterator,
      SymbolHasInstance: Symbol.hasInstance,
      SymbolIterator: Symbol.iterator,
      SymbolDispose: Symbol.dispose || Symbol(`Symbol.dispose`),
      SymbolAsyncDispose: Symbol.asyncDispose || Symbol(`Symbol.asyncDispose`),
      TypedArrayPrototypeSet(e, t, n) {
        return e.set(t, n);
      },
      Boolean,
      Uint8Array,
    };
  }),
  nW = s((e, t) => {
    t.exports = {
      format(e, ...t) {
        return e.replace(/%([sdifj])/g, function (...[e, n]) {
          let r = t.shift();
          return n === `f`
            ? r.toFixed(6)
            : n === `j`
              ? JSON.stringify(r)
              : n === `s` && typeof r == `object`
                ? `${r.constructor === Object ? `` : r.constructor.name} {}`.trim()
                : r.toString();
        });
      },
      inspect(e) {
        switch (typeof e) {
          case `string`:
            if (e.includes(`'`)) {
              if (!e.includes(`"`)) return `"${e}"`;
              if (!e.includes('`') && !e.includes('${')) return `\`${e}\``;
            }
            return `'${e}'`;
          case `number`:
            return isNaN(e) ? `NaN` : Object.is(e, -0) ? String(e) : e;
          case `bigint`:
            return `${String(e)}n`;
          case `boolean`:
          case `undefined`:
            return String(e);
          case `object`:
            return `{}`;
        }
      },
    };
  }),
  rW = s((e, t) => {
    var { format: n, inspect: r } = nW(),
      { AggregateError: i } = tW(),
      a = globalThis.AggregateError || i,
      o = Symbol(`kIsNodeError`),
      s = [
        `string`,
        `function`,
        `number`,
        `object`,
        `Function`,
        `Object`,
        `boolean`,
        `bigint`,
        `symbol`,
      ],
      c = /^([A-Z][a-z0-9]*)+$/,
      l = `__node_internal_`,
      u = {};
    function d(e, t) {
      if (!e) throw new u.ERR_INTERNAL_ASSERTION(t);
    }
    function f(e) {
      let t = ``,
        n = e.length,
        r = +(e[0] === `-`);
      for (; n >= r + 4; n -= 3) t = `_${e.slice(n - 3, n)}${t}`;
      return `${e.slice(0, n)}${t}`;
    }
    function p(e, t, r) {
      if (typeof t == `function`)
        return (
          d(
            t.length <= r.length,
            `Code: ${e}; The provided arguments length (${r.length}) does not match the required ones (${t.length}).`,
          ),
          t(...r)
        );
      let i = (t.match(/%[dfijoOs]/g) || []).length;
      return (
        d(
          i === r.length,
          `Code: ${e}; The provided arguments length (${r.length}) does not match the required ones (${i}).`,
        ),
        r.length === 0 ? t : n(t, ...r)
      );
    }
    function m(e, t, n) {
      n ||= Error;
      class r extends n {
        constructor(...n) {
          super(p(e, t, n));
        }
        toString() {
          return `${this.name} [${e}]: ${this.message}`;
        }
      }
      (Object.defineProperties(r.prototype, {
        name: { value: n.name, writable: !0, enumerable: !1, configurable: !0 },
        toString: {
          value() {
            return `${this.name} [${e}]: ${this.message}`;
          },
          writable: !0,
          enumerable: !1,
          configurable: !0,
        },
      }),
        (r.prototype.code = e),
        (r.prototype[o] = !0),
        (u[e] = r));
    }
    function h(e) {
      let t = l + e.name;
      return (Object.defineProperty(e, 'name', { value: t }), e);
    }
    var g = class extends Error {
      constructor(e = `The operation was aborted`, t = void 0) {
        if (t !== void 0 && typeof t != `object`)
          throw new u.ERR_INVALID_ARG_TYPE(`options`, `Object`, t);
        (super(e, t), (this.code = `ABORT_ERR`), (this.name = `AbortError`));
      }
    };
    (m(`ERR_ASSERTION`, `%s`, Error),
      m(
        `ERR_INVALID_ARG_TYPE`,
        (e, t, n) => {
          (d(typeof e == `string`, `'name' must be a string`),
            Array.isArray(t) || (t = [t]));
          let i = `The `;
          (e.endsWith(` argument`)
            ? (i += `${e} `)
            : (i += `"${e}" ${e.includes(`.`) ? `property` : `argument`} `),
            (i += `must be `));
          let a = [],
            o = [],
            l = [];
          for (let e of t)
            (d(
              typeof e == `string`,
              `All expected entries have to be of type string`,
            ),
              s.includes(e)
                ? a.push(e.toLowerCase())
                : c.test(e)
                  ? o.push(e)
                  : (d(
                      e !== `object`,
                      `The value "object" should be written as "Object"`,
                    ),
                    l.push(e)));
          if (o.length > 0) {
            let e = a.indexOf(`object`);
            e !== -1 && (a.splice(a, e, 1), o.push(`Object`));
          }
          if (a.length > 0) {
            switch (a.length) {
              case 1:
                i += `of type ${a[0]}`;
                break;
              case 2:
                i += `one of type ${a[0]} or ${a[1]}`;
                break;
              default: {
                let e = a.pop();
                i += `one of type ${a.join(`, `)}, or ${e}`;
              }
            }
            (o.length > 0 || l.length > 0) && (i += ` or `);
          }
          if (o.length > 0) {
            switch (o.length) {
              case 1:
                i += `an instance of ${o[0]}`;
                break;
              case 2:
                i += `an instance of ${o[0]} or ${o[1]}`;
                break;
              default: {
                let e = o.pop();
                i += `an instance of ${o.join(`, `)}, or ${e}`;
              }
            }
            l.length > 0 && (i += ` or `);
          }
          switch (l.length) {
            case 0:
              break;
            case 1:
              (l[0].toLowerCase() !== l[0] && (i += `an `), (i += `${l[0]}`));
              break;
            case 2:
              i += `one of ${l[0]} or ${l[1]}`;
              break;
            default: {
              let e = l.pop();
              i += `one of ${l.join(`, `)}, or ${e}`;
            }
          }
          if (n == null) i += `. Received ${n}`;
          else if (typeof n == `function` && n.name)
            i += `. Received function ${n.name}`;
          else if (typeof n == `object`) {
            var u;
            if ((u = n.constructor) != null && u.name)
              i += `. Received an instance of ${n.constructor.name}`;
            else {
              let e = r(n, { depth: -1 });
              i += `. Received ${e}`;
            }
          } else {
            let e = r(n, { colors: !1 });
            (e.length > 25 && (e = `${e.slice(0, 25)}...`),
              (i += `. Received type ${typeof n} (${e})`));
          }
          return i;
        },
        TypeError,
      ),
      m(
        `ERR_INVALID_ARG_VALUE`,
        (e, t, n = `is invalid`) => {
          let i = r(t);
          return (
            i.length > 128 && (i = i.slice(0, 128) + `...`),
            `The ${e.includes(`.`) ? `property` : `argument`} '${e}' ${n}. Received ${i}`
          );
        },
        TypeError,
      ),
      m(
        `ERR_INVALID_RETURN_VALUE`,
        (e, t, n) => {
          var r;
          return `Expected ${e} to be returned from the "${t}" function but got ${n != null && (r = n.constructor) != null && r.name ? `instance of ${n.constructor.name}` : `type ${typeof n}`}.`;
        },
        TypeError,
      ),
      m(
        `ERR_MISSING_ARGS`,
        (...e) => {
          d(e.length > 0, `At least one arg needs to be specified`);
          let t,
            n = e.length;
          switch (
            ((e = (Array.isArray(e) ? e : [e])
              .map((e) => `"${e}"`)
              .join(` or `)),
            n)
          ) {
            case 1:
              t += `The ${e[0]} argument`;
              break;
            case 2:
              t += `The ${e[0]} and ${e[1]} arguments`;
              break;
            default: {
              let n = e.pop();
              t += `The ${e.join(`, `)}, and ${n} arguments`;
            }
          }
          return `${t} must be specified`;
        },
        TypeError,
      ),
      m(
        `ERR_OUT_OF_RANGE`,
        (e, t, n) => {
          d(t, `Missing "range" argument`);
          let i;
          if (Number.isInteger(n) && Math.abs(n) > 2 ** 32) i = f(String(n));
          else if (typeof n == `bigint`) {
            i = String(n);
            let e = BigInt(2) ** BigInt(32);
            ((n > e || n < -e) && (i = f(i)), (i += `n`));
          } else i = r(n);
          return `The value of "${e}" is out of range. It must be ${t}. Received ${i}`;
        },
        RangeError,
      ),
      m(`ERR_MULTIPLE_CALLBACK`, `Callback called multiple times`, Error),
      m(
        `ERR_METHOD_NOT_IMPLEMENTED`,
        `The %s method is not implemented`,
        Error,
      ),
      m(
        `ERR_STREAM_ALREADY_FINISHED`,
        `Cannot call %s after a stream was finished`,
        Error,
      ),
      m(`ERR_STREAM_CANNOT_PIPE`, `Cannot pipe, not readable`, Error),
      m(
        `ERR_STREAM_DESTROYED`,
        `Cannot call %s after a stream was destroyed`,
        Error,
      ),
      m(
        `ERR_STREAM_NULL_VALUES`,
        `May not write null values to stream`,
        TypeError,
      ),
      m(`ERR_STREAM_PREMATURE_CLOSE`, `Premature close`, Error),
      m(`ERR_STREAM_PUSH_AFTER_EOF`, `stream.push() after EOF`, Error),
      m(
        `ERR_STREAM_UNSHIFT_AFTER_END_EVENT`,
        `stream.unshift() after end event`,
        Error,
      ),
      m(`ERR_STREAM_WRITE_AFTER_END`, `write after end`, Error),
      m(`ERR_UNKNOWN_ENCODING`, `Unknown encoding: %s`, TypeError),
      (t.exports = {
        AbortError: g,
        aggregateTwoErrors: h(function (e, t) {
          if (e && t && e !== t) {
            if (Array.isArray(t.errors)) return (t.errors.push(e), t);
            let n = new a([t, e], t.message);
            return ((n.code = t.code), n);
          }
          return e || t;
        }),
        hideStackFrames: h,
        codes: u,
      }));
  });
function $(e) {
  let t = xW.get(e);
  return (
    console.assert(t != null, `'this' is expected an Event object, but got`, e),
    t
  );
}
function iW(e) {
  e.passiveListener == null
    ? e.event.cancelable &&
      ((e.canceled = !0),
      typeof e.event.preventDefault == `function` && e.event.preventDefault())
    : typeof console < `u` &&
      typeof console.error == `function` &&
      console.error(
        `Unable to preventDefault inside passive event listener invocation.`,
        e.passiveListener,
      );
}
function aW(e, t) {
  (xW.set(this, {
    eventTarget: e,
    event: t,
    eventPhase: 2,
    currentTarget: e,
    canceled: !1,
    stopped: !1,
    immediateStopped: !1,
    passiveListener: null,
    timeStamp: t.timeStamp || Date.now(),
  }),
    Object.defineProperty(this, 'isTrusted', { value: !1, enumerable: !0 }));
  let n = Object.keys(t);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    t in this || Object.defineProperty(this, t, oW(t));
  }
}
function oW(e) {
  return {
    get() {
      return $(this).event[e];
    },
    set(t) {
      $(this).event[e] = t;
    },
    configurable: !0,
    enumerable: !0,
  };
}
function sW(e) {
  return {
    value() {
      let t = $(this).event;
      return t[e].apply(t, arguments);
    },
    configurable: !0,
    enumerable: !0,
  };
}
function cW(e, t) {
  let n = Object.keys(t);
  if (n.length === 0) return e;
  function r(t, n) {
    e.call(this, t, n);
  }
  r.prototype = Object.create(e.prototype, {
    constructor: { value: r, configurable: !0, writable: !0 },
  });
  for (let i = 0; i < n.length; ++i) {
    let a = n[i];
    if (!(a in e.prototype)) {
      let e = typeof Object.getOwnPropertyDescriptor(t, a).value == `function`;
      Object.defineProperty(r.prototype, a, e ? sW(a) : oW(a));
    }
  }
  return r;
}
function lW(e) {
  if (e == null || e === Object.prototype) return aW;
  let t = SW.get(e);
  return (t ?? ((t = cW(lW(Object.getPrototypeOf(e)), e)), SW.set(e, t)), t);
}
function uW(e, t) {
  return new (lW(Object.getPrototypeOf(t)))(e, t);
}
function dW(e) {
  return $(e).immediateStopped;
}
function fW(e, t) {
  $(e).eventPhase = t;
}
function pW(e, t) {
  $(e).currentTarget = t;
}
function mW(e, t) {
  $(e).passiveListener = t;
}
function hW(e) {
  return typeof e == `object` && !!e;
}
function gW(e) {
  let t = CW.get(e);
  if (t == null)
    throw TypeError(
      `'this' is expected an EventTarget object, but got another value.`,
    );
  return t;
}
function _W(e) {
  return {
    get() {
      let t = gW(this).get(e);
      for (; t != null;) {
        if (t.listenerType === EW) return t.listener;
        t = t.next;
      }
      return null;
    },
    set(t) {
      typeof t != `function` && !hW(t) && (t = null);
      let n = gW(this),
        r = null,
        i = n.get(e);
      for (; i != null;)
        (i.listenerType === EW
          ? r === null
            ? i.next === null
              ? n.delete(e)
              : n.set(e, i.next)
            : (r.next = i.next)
          : (r = i),
          (i = i.next));
      if (t !== null) {
        let i = {
          listener: t,
          listenerType: EW,
          passive: !1,
          once: !1,
          next: null,
        };
        r === null ? n.set(e, i) : (r.next = i);
      }
    },
    configurable: !0,
    enumerable: !0,
  };
}
function vW(e, t) {
  Object.defineProperty(e, `on${t}`, _W(t));
}
function yW(e) {
  function t() {
    bW.call(this);
  }
  t.prototype = Object.create(bW.prototype, {
    constructor: { value: t, configurable: !0, writable: !0 },
  });
  for (let n = 0; n < e.length; ++n) vW(t.prototype, e[n]);
  return t;
}
function bW() {
  if (this instanceof bW) CW.set(this, new Map());
  else {
    if (arguments.length === 1 && Array.isArray(arguments[0]))
      return yW(arguments[0]);
    if (arguments.length > 0) {
      let e = Array(arguments.length);
      for (let t = 0; t < arguments.length; ++t) e[t] = arguments[t];
      return yW(e);
    }
    throw TypeError(`Cannot call a class as a function`);
  }
}
var xW,
  SW,
  CW,
  wW,
  TW,
  EW,
  eG = o(() => {
    ((xW = new WeakMap()),
      (SW = new WeakMap()),
      (aW.prototype = {
        get type() {
          return $(this).event.type;
        },
        get target() {
          return $(this).eventTarget;
        },
        get currentTarget() {
          return $(this).currentTarget;
        },
        composedPath() {
          let e = $(this).currentTarget;
          return e == null ? [] : [e];
        },
        get NONE() {
          return 0;
        },
        get CAPTURING_PHASE() {
          return 1;
        },
        get AT_TARGET() {
          return 2;
        },
        get BUBBLING_PHASE() {
          return 3;
        },
        get eventPhase() {
          return $(this).eventPhase;
        },
        stopPropagation() {
          let e = $(this);
          ((e.stopped = !0),
            typeof e.event.stopPropagation == `function` &&
              e.event.stopPropagation());
        },
        stopImmediatePropagation() {
          let e = $(this);
          ((e.stopped = !0),
            (e.immediateStopped = !0),
            typeof e.event.stopImmediatePropagation == `function` &&
              e.event.stopImmediatePropagation());
        },
        get bubbles() {
          return !!$(this).event.bubbles;
        },
        get cancelable() {
          return !!$(this).event.cancelable;
        },
        preventDefault() {
          iW($(this));
        },
        get defaultPrevented() {
          return $(this).canceled;
        },
        get composed() {
          return !!$(this).event.composed;
        },
        get timeStamp() {
          return $(this).timeStamp;
        },
        get srcElement() {
          return $(this).eventTarget;
        },
        get cancelBubble() {
          return $(this).stopped;
        },
        set cancelBubble(e) {
          if (!e) return;
          let t = $(this);
          ((t.stopped = !0),
            typeof t.event.cancelBubble == `boolean` &&
              (t.event.cancelBubble = !0));
        },
        get returnValue() {
          return !$(this).canceled;
        },
        set returnValue(e) {
          e || iW($(this));
        },
        initEvent() {},
      }),
      Object.defineProperty(aW.prototype, 'constructor', {
        value: aW,
        configurable: !0,
        writable: !0,
      }),
      typeof window < `u` &&
        window.Event !== void 0 &&
        (Object.setPrototypeOf(aW.prototype, window.Event.prototype),
        SW.set(window.Event.prototype, aW)),
      (CW = new WeakMap()),
      (wW = 1),
      (TW = 2),
      (EW = 3),
      (bW.prototype = {
        addEventListener(e, t, n) {
          if (t == null) return;
          if (typeof t != `function` && !hW(t))
            throw TypeError(`'listener' should be a function or an object.`);
          let r = gW(this),
            i = hW(n),
            a = (i ? n.capture : n) ? wW : TW,
            o = {
              listener: t,
              listenerType: a,
              passive: i && !!n.passive,
              once: i && !!n.once,
              next: null,
            },
            s = r.get(e);
          if (s === void 0) {
            r.set(e, o);
            return;
          }
          let c = null;
          for (; s != null;) {
            if (s.listener === t && s.listenerType === a) return;
            ((c = s), (s = s.next));
          }
          c.next = o;
        },
        removeEventListener(e, t, n) {
          if (t == null) return;
          let r = gW(this),
            i = (hW(n) ? n.capture : n) ? wW : TW,
            a = null,
            o = r.get(e);
          for (; o != null;) {
            if (o.listener === t && o.listenerType === i) {
              a === null
                ? o.next === null
                  ? r.delete(e)
                  : r.set(e, o.next)
                : (a.next = o.next);
              return;
            }
            ((a = o), (o = o.next));
          }
        },
        dispatchEvent(e) {
          if (e == null || typeof e.type != `string`)
            throw TypeError(`"event.type" should be a string.`);
          let t = gW(this),
            n = e.type,
            r = t.get(n);
          if (r == null) return !0;
          let i = uW(this, e),
            a = null;
          for (; r != null;) {
            if (
              (r.once
                ? a === null
                  ? r.next === null
                    ? t.delete(n)
                    : t.set(n, r.next)
                  : (a.next = r.next)
                : (a = r),
              mW(i, r.passive ? r.listener : null),
              typeof r.listener == `function`)
            )
              try {
                r.listener.call(this, i);
              } catch (e) {
                typeof console < `u` &&
                  typeof console.error == `function` &&
                  console.error(e);
              }
            else
              r.listenerType !== EW &&
                typeof r.listener.handleEvent == `function` &&
                r.listener.handleEvent(i);
            if (dW(i)) break;
            r = r.next;
          }
          return (mW(i, null), fW(i, 0), pW(i, null), !i.defaultPrevented);
        },
      }),
      Object.defineProperty(bW.prototype, 'constructor', {
        value: bW,
        configurable: !0,
        writable: !0,
      }),
      typeof window < `u` &&
        window.EventTarget !== void 0 &&
        Object.setPrototypeOf(bW.prototype, window.EventTarget.prototype));
  }),
  tG = c({
    AbortController: () => sG,
    AbortSignal: () => aG,
    default: () => sG,
  });
function nG() {
  let e = Object.create(aG.prototype);
  return (bW.call(e), oG.set(e, !1), e);
}
function rG(e) {
  oG.get(e) === !1 && (oG.set(e, !0), e.dispatchEvent({ type: `abort` }));
}
function iG(e) {
  let t = cG.get(e);
  if (t == null)
    throw TypeError(
      `Expected 'this' to be an 'AbortController' object, but got ${e === null ? `null` : typeof e}`,
    );
  return t;
}
var aG,
  oG,
  sG,
  cG,
  lG = o(() => {
    (eG(),
      (aG = class extends bW {
        constructor() {
          throw (
            super(), TypeError(`AbortSignal cannot be constructed directly`)
          );
        }
        get aborted() {
          let e = oG.get(this);
          if (typeof e != `boolean`)
            throw TypeError(
              `Expected 'this' to be an 'AbortSignal' object, but got ${this === null ? `null` : typeof this}`,
            );
          return e;
        }
      }),
      vW(aG.prototype, `abort`),
      (oG = new WeakMap()),
      Object.defineProperties(aG.prototype, { aborted: { enumerable: !0 } }),
      typeof Symbol == `function` &&
        typeof Symbol.toStringTag == `symbol` &&
        Object.defineProperty(aG.prototype, Symbol.toStringTag, {
          configurable: !0,
          value: `AbortSignal`,
        }),
      (sG = class {
        constructor() {
          cG.set(this, nG());
        }
        get signal() {
          return iG(this);
        }
        abort() {
          rG(iG(this));
        }
      }),
      (cG = new WeakMap()),
      Object.defineProperties(sG.prototype, {
        signal: { enumerable: !0 },
        abort: { enumerable: !0 },
      }),
      typeof Symbol == `function` &&
        typeof Symbol.toStringTag == `symbol` &&
        Object.defineProperty(sG.prototype, Symbol.toStringTag, {
          configurable: !0,
          value: `AbortController`,
        }));
  }),
  uG = s((e, t) => {
    var n = require('buffer'),
      { format: r, inspect: i } = nW(),
      {
        codes: { ERR_INVALID_ARG_TYPE: a },
      } = rW(),
      { kResistStopPropagation: o, AggregateError: s, SymbolDispose: c } = tW(),
      l = globalThis.AbortSignal || (lG(), f(tG)).AbortSignal,
      u = globalThis.AbortController || (lG(), f(tG)).AbortController,
      d = Object.getPrototypeOf(async function () {}).constructor,
      p = globalThis.Blob || n.Blob,
      m =
        p === void 0
          ? function (e) {
              return !1;
            }
          : function (e) {
              return e instanceof p;
            },
      h = (e, t) => {
        if (e !== void 0 && (typeof e != `object` || !e || !(`aborted` in e)))
          throw new a(t, `AbortSignal`, e);
      },
      g = (e, t) => {
        if (typeof e != `function`) throw new a(t, `Function`, e);
      };
    ((t.exports = {
      AggregateError: s,
      kEmptyObject: Object.freeze({}),
      once(e) {
        let t = !1;
        return function (...n) {
          t || ((t = !0), e.apply(this, n));
        };
      },
      createDeferredPromise: function () {
        let e, t;
        return {
          promise: new Promise((n, r) => {
            ((e = n), (t = r));
          }),
          resolve: e,
          reject: t,
        };
      },
      promisify(e) {
        return new Promise((t, n) => {
          e((e, ...r) => (e ? n(e) : t(...r)));
        });
      },
      debuglog() {
        return function () {};
      },
      format: r,
      inspect: i,
      types: {
        isAsyncFunction(e) {
          return e instanceof d;
        },
        isArrayBufferView(e) {
          return ArrayBuffer.isView(e);
        },
      },
      isBlob: m,
      deprecate(e, t) {
        return e;
      },
      addAbortListener:
        require('events').addAbortListener ||
        function (e, t) {
          if (e === void 0) throw new a(`signal`, `AbortSignal`, e);
          (h(e, `signal`), g(t, `listener`));
          let n;
          return (
            e.aborted
              ? queueMicrotask(() => t())
              : (e.addEventListener(`abort`, t, {
                  __proto__: null,
                  once: !0,
                  [o]: !0,
                }),
                (n = () => {
                  e.removeEventListener(`abort`, t);
                })),
            {
              __proto__: null,
              [c]() {
                var e;
                (e = n) == null || e();
              },
            }
          );
        },
      AbortSignalAny:
        l.any ||
        function (e) {
          if (e.length === 1) return e[0];
          let t = new u(),
            n = () => t.abort();
          return (
            e.forEach((e) => {
              (h(e, `signals`), e.addEventListener(`abort`, n, { once: !0 }));
            }),
            t.signal.addEventListener(
              `abort`,
              () => {
                e.forEach((e) => e.removeEventListener(`abort`, n));
              },
              { once: !0 },
            ),
            t.signal
          );
        },
    }),
      (t.exports.promisify.custom = Symbol.for(
        `nodejs.util.promisify.custom`,
      )));
  }),
  dG = s((e, t) => {
    var {
        ArrayIsArray: n,
        ArrayPrototypeIncludes: r,
        ArrayPrototypeJoin: i,
        ArrayPrototypeMap: a,
        NumberIsInteger: o,
        NumberIsNaN: s,
        NumberMAX_SAFE_INTEGER: c,
        NumberMIN_SAFE_INTEGER: l,
        NumberParseInt: u,
        ObjectPrototypeHasOwnProperty: d,
        RegExpPrototypeExec: f,
        String: p,
        StringPrototypeToUpperCase: m,
        StringPrototypeTrim: h,
      } = tW(),
      {
        hideStackFrames: g,
        codes: {
          ERR_SOCKET_BAD_PORT: _,
          ERR_INVALID_ARG_TYPE: v,
          ERR_INVALID_ARG_VALUE: y,
          ERR_OUT_OF_RANGE: b,
          ERR_UNKNOWN_SIGNAL: x,
        },
      } = rW(),
      { normalizeEncoding: S } = uG(),
      { isAsyncFunction: C, isArrayBufferView: w } = uG().types,
      T = {},
      E = /^[0-7]+$/,
      D = `must be a 32-bit unsigned integer or an octal string`,
      O = g((e, t, n = l, r = c) => {
        if (typeof e != `number`) throw new v(t, `number`, e);
        if (!o(e)) throw new b(t, `an integer`, e);
        if (e < n || e > r) throw new b(t, `>= ${n} && <= ${r}`, e);
      }),
      k = g((e, t, n = -0x80000000, r = 0x7fffffff) => {
        if (typeof e != `number`) throw new v(t, `number`, e);
        if (!o(e)) throw new b(t, `an integer`, e);
        if (e < n || e > r) throw new b(t, `>= ${n} && <= ${r}`, e);
      }),
      A = g((e, t, n = !1) => {
        if (typeof e != `number`) throw new v(t, `number`, e);
        if (!o(e)) throw new b(t, `an integer`, e);
        let r = +!!n,
          i = 0xffffffff;
        if (e < r || e > i) throw new b(t, `>= ${r} && <= ${i}`, e);
      });
    function j(e, t) {
      if (typeof e != `string`) throw new v(t, `string`, e);
    }
    var M = g((e, t, n) => {
      if (!r(n, e))
        throw new y(
          t,
          e,
          `must be one of: ` +
            i(
              a(n, (e) => (typeof e == `string` ? `'${e}'` : p(e))),
              `, `,
            ),
        );
    });
    function N(e, t) {
      if (typeof e != `boolean`) throw new v(t, `boolean`, e);
    }
    function P(e, t, n) {
      return e == null || !d(e, t) ? n : e[t];
    }
    var F = g((e, t, r = null) => {
        let i = P(r, `allowArray`, !1),
          a = P(r, `allowFunction`, !1);
        if (
          (!P(r, `nullable`, !1) && e === null) ||
          (!i && n(e)) ||
          (typeof e != `object` && (!a || typeof e != `function`))
        )
          throw new v(t, `Object`, e);
      }),
      ee = g((e, t) => {
        if (e != null && typeof e != `object` && typeof e != `function`)
          throw new v(t, `a dictionary`, e);
      }),
      I = g((e, t, r = 0) => {
        if (!n(e)) throw new v(t, `Array`, e);
        if (e.length < r) throw new y(t, e, `must be longer than ${r}`);
      }),
      L = g((e, t = `buffer`) => {
        if (!w(e)) throw new v(t, [`Buffer`, `TypedArray`, `DataView`], e);
      }),
      R = g((e, t) => {
        if (e !== void 0 && (typeof e != `object` || !e || !(`aborted` in e)))
          throw new v(t, `AbortSignal`, e);
      }),
      z = g((e, t) => {
        if (typeof e != `function`) throw new v(t, `Function`, e);
      }),
      B = g((e, t) => {
        if (typeof e != `function` || C(e)) throw new v(t, `Function`, e);
      }),
      V = g((e, t) => {
        if (e !== void 0) throw new v(t, `undefined`, e);
      }),
      te = /^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;
    function ne(e, t) {
      if (e === void 0 || !f(te, e))
        throw new y(
          t,
          e,
          `must be an array or string of format "</styles.css>; rel=preload; as=style"`,
        );
    }
    t.exports = {
      isInt32: function (e) {
        return e === (e | 0);
      },
      isUint32: function (e) {
        return e === e >>> 0;
      },
      parseFileMode: function (e, t, n) {
        if ((e === void 0 && (e = n), typeof e == `string`)) {
          if (f(E, e) === null) throw new y(t, e, D);
          e = u(e, 8);
        }
        return (A(e, t), e);
      },
      validateArray: I,
      validateStringArray: function (e, t) {
        I(e, t);
        for (let n = 0; n < e.length; n++) j(e[n], `${t}[${n}]`);
      },
      validateBooleanArray: function (e, t) {
        I(e, t);
        for (let n = 0; n < e.length; n++) N(e[n], `${t}[${n}]`);
      },
      validateAbortSignalArray: function (e, t) {
        I(e, t);
        for (let n = 0; n < e.length; n++) {
          let r = e[n],
            i = `${t}[${n}]`;
          if (r == null) throw new v(i, `AbortSignal`, r);
          R(r, i);
        }
      },
      validateBoolean: N,
      validateBuffer: L,
      validateDictionary: ee,
      validateEncoding: function (e, t) {
        let n = S(t),
          r = e.length;
        if (n === `hex` && r % 2 != 0)
          throw new y(`encoding`, t, `is invalid for data of length ${r}`);
      },
      validateFunction: z,
      validateInt32: k,
      validateInteger: O,
      validateNumber: function (e, t, n = void 0, r) {
        if (typeof e != `number`) throw new v(t, `number`, e);
        if (
          (n != null && e < n) ||
          (r != null && e > r) ||
          ((n != null || r != null) && s(e))
        )
          throw new b(
            t,
            `${n == null ? `` : `>= ${n}`}${n != null && r != null ? ` && ` : ``}${r == null ? `` : `<= ${r}`}`,
            e,
          );
      },
      validateObject: F,
      validateOneOf: M,
      validatePlainFunction: B,
      validatePort: function (e, t = `Port`, n = !0) {
        if (
          (typeof e != `number` && typeof e != `string`) ||
          (typeof e == `string` && h(e).length === 0) ||
          +e != e >>> 0 ||
          e > 65535 ||
          (e === 0 && !n)
        )
          throw new _(t, e, n);
        return e | 0;
      },
      validateSignalName: function (e, t = `signal`) {
        if ((j(e, t), T[e] === void 0))
          throw T[m(e)] === void 0
            ? new x(e)
            : new x(e + ` (signals must use all capital letters)`);
      },
      validateString: j,
      validateUint32: A,
      validateUndefined: V,
      validateUnion: function (e, t, n) {
        if (!r(n, e)) throw new v(t, `('${i(n, `|`)}')`, e);
      },
      validateAbortSignal: R,
      validateLinkHeaderValue: function (e) {
        if (typeof e == `string`) return (ne(e, `hints`), e);
        if (n(e)) {
          let t = e.length,
            n = ``;
          if (t === 0) return n;
          for (let r = 0; r < t; r++) {
            let i = e[r];
            (ne(i, `hints`), (n += i), r !== t - 1 && (n += `, `));
          }
          return n;
        }
        throw new y(
          `hints`,
          e,
          `must be an array or string of format "</styles.css>; rel=preload; as=style"`,
        );
      },
    };
  }),
  fG = s((e, t) => {
    t.exports = global.process;
  }),
  pG = s((e, t) => {
    t.exports = ((e, t, n, r) => {
      if (t in e && e[t] === !0) {
        let t;
        for (let i of n) if (i in e && ((t = e[i]), r(t))) return t;
      }
      return e;
    })(fG(), `__esModule`, [`default`, `process`], (e) => `nextTick` in e);
  }),
  mG = s((e, t) => {
    var { SymbolAsyncIterator: n, SymbolIterator: r, SymbolFor: i } = tW(),
      a = i(`nodejs.stream.destroyed`),
      o = i(`nodejs.stream.errored`),
      s = i(`nodejs.stream.readable`),
      c = i(`nodejs.stream.writable`),
      l = i(`nodejs.stream.disturbed`);
    function u(e, t = !1) {
      return !(
        !e ||
        typeof e.pipe != `function` ||
        typeof e.on != `function` ||
        (t &&
          (typeof e.pause != `function` || typeof e.resume != `function`)) ||
        (e._writableState && e._readableState?.readable === !1) ||
        (e._writableState && !e._readableState)
      );
    }
    function d(e) {
      return !(
        !e ||
        typeof e.write != `function` ||
        typeof e.on != `function` ||
        (e._readableState && e._writableState?.writable === !1)
      );
    }
    function f(e) {
      return (
        e &&
        (e._readableState ||
          e._writableState ||
          (typeof e.write == `function` && typeof e.on == `function`) ||
          (typeof e.pipe == `function` && typeof e.on == `function`))
      );
    }
    function p(e) {
      return !(
        !e ||
        f(e) ||
        typeof e.pipeThrough != `function` ||
        typeof e.getReader != `function` ||
        typeof e.cancel != `function`
      );
    }
    function m(e) {
      return !(
        !e ||
        f(e) ||
        typeof e.getWriter != `function` ||
        typeof e.abort != `function`
      );
    }
    function h(e) {
      return !(
        !e ||
        f(e) ||
        typeof e.readable != `object` ||
        typeof e.writable != `object`
      );
    }
    function g(e) {
      if (!f(e)) return null;
      let t = e._writableState,
        n = e._readableState,
        r = t || n;
      return !!(e.destroyed || e[a] || (r != null && r.destroyed));
    }
    function _(e) {
      if (!d(e)) return null;
      if (e.writableEnded === !0) return !0;
      let t = e._writableState;
      return t != null && t.errored
        ? !1
        : typeof t?.ended == `boolean`
          ? t.ended
          : null;
    }
    function v(e, t) {
      if (!u(e)) return null;
      let n = e._readableState;
      return n != null && n.errored
        ? !1
        : typeof n?.endEmitted == `boolean`
          ? !!(n.endEmitted || (t === !1 && n.ended === !0 && n.length === 0))
          : null;
    }
    function y(e) {
      return e && e[s] != null
        ? e[s]
        : typeof e?.readable == `boolean`
          ? !g(e) && u(e) && e.readable && !v(e)
          : null;
    }
    function b(e) {
      return e && e[c] != null
        ? e[c]
        : typeof e?.writable == `boolean`
          ? !g(e) && d(e) && e.writable && !_(e)
          : null;
    }
    function x(e) {
      return (
        typeof e._closed == `boolean` &&
        typeof e._defaultKeepAlive == `boolean` &&
        typeof e._removedConnection == `boolean` &&
        typeof e._removedContLen == `boolean`
      );
    }
    function S(e) {
      return typeof e._sent100 == `boolean` && x(e);
    }
    t.exports = {
      isDestroyed: g,
      kIsDestroyed: a,
      isDisturbed: function (e) {
        return !!(e && (e[l] ?? (e.readableDidRead || e.readableAborted)));
      },
      kIsDisturbed: l,
      isErrored: function (e) {
        return !!(
          e &&
          (e[o] ??
            e.readableErrored ??
            e.writableErrored ??
            e._readableState?.errorEmitted ??
            e._writableState?.errorEmitted ??
            e._readableState?.errored ??
            e._writableState?.errored)
        );
      },
      kIsErrored: o,
      isReadable: y,
      kIsReadable: s,
      kIsClosedPromise: i(`nodejs.webstream.isClosedPromise`),
      kControllerErrorFunction: i(`nodejs.webstream.controllerErrorFunction`),
      kIsWritable: c,
      isClosed: function (e) {
        if (!f(e)) return null;
        if (typeof e.closed == `boolean`) return e.closed;
        let t = e._writableState,
          n = e._readableState;
        return typeof t?.closed == `boolean` || typeof n?.closed == `boolean`
          ? t?.closed || n?.closed
          : typeof e._closed == `boolean` && x(e)
            ? e._closed
            : null;
      },
      isDuplexNodeStream: function (e) {
        return !!(
          e &&
          typeof e.pipe == `function` &&
          e._readableState &&
          typeof e.on == `function` &&
          typeof e.write == `function`
        );
      },
      isFinished: function (e, t) {
        return f(e)
          ? g(e)
            ? !0
            : !((t?.readable !== !1 && y(e)) || (t?.writable !== !1 && b(e)))
          : null;
      },
      isIterable: function (e, t) {
        return e == null
          ? !1
          : t === !0
            ? typeof e[n] == `function`
            : t === !1
              ? typeof e[r] == `function`
              : typeof e[n] == `function` || typeof e[r] == `function`;
      },
      isReadableNodeStream: u,
      isReadableStream: p,
      isReadableEnded: function (e) {
        if (!u(e)) return null;
        if (e.readableEnded === !0) return !0;
        let t = e._readableState;
        return !t || t.errored
          ? !1
          : typeof t?.ended == `boolean`
            ? t.ended
            : null;
      },
      isReadableFinished: v,
      isReadableErrored: function (e) {
        return f(e)
          ? e.readableErrored
            ? e.readableErrored
            : (e._readableState?.errored ?? null)
          : null;
      },
      isNodeStream: f,
      isWebStream: function (e) {
        return p(e) || m(e) || h(e);
      },
      isWritable: b,
      isWritableNodeStream: d,
      isWritableStream: m,
      isWritableEnded: _,
      isWritableFinished: function (e, t) {
        if (!d(e)) return null;
        if (e.writableFinished === !0) return !0;
        let n = e._writableState;
        return n != null && n.errored
          ? !1
          : typeof n?.finished == `boolean`
            ? !!(n.finished || (t === !1 && n.ended === !0 && n.length === 0))
            : null;
      },
      isWritableErrored: function (e) {
        return f(e)
          ? e.writableErrored
            ? e.writableErrored
            : (e._writableState?.errored ?? null)
          : null;
      },
      isServerRequest: function (e) {
        return (
          typeof e._consuming == `boolean` &&
          typeof e._dumped == `boolean` &&
          e.req?.upgradeOrConnect === void 0
        );
      },
      isServerResponse: S,
      willEmitClose: function (e) {
        if (!f(e)) return null;
        let t = e._writableState,
          n = e._readableState,
          r = t || n;
        return (
          (!r && S(e)) ||
          !!(r && r.autoDestroy && r.emitClose && r.closed === !1)
        );
      },
      isTransformStream: h,
    };
  }),
  hG = s((e, t) => {
    var n = pG(),
      { AbortError: r, codes: i } = rW(),
      { ERR_INVALID_ARG_TYPE: a, ERR_STREAM_PREMATURE_CLOSE: o } = i,
      { kEmptyObject: s, once: c } = uG(),
      {
        validateAbortSignal: l,
        validateFunction: u,
        validateObject: d,
        validateBoolean: f,
      } = dG(),
      { Promise: p, PromisePrototypeThen: m, SymbolDispose: h } = tW(),
      {
        isClosed: g,
        isReadable: _,
        isReadableNodeStream: v,
        isReadableStream: y,
        isReadableFinished: b,
        isReadableErrored: x,
        isWritable: S,
        isWritableNodeStream: C,
        isWritableStream: w,
        isWritableFinished: T,
        isWritableErrored: E,
        isNodeStream: D,
        willEmitClose: O,
        kIsClosedPromise: k,
      } = mG(),
      A;
    function j(e) {
      return e.setHeader && typeof e.abort == `function`;
    }
    var M = () => {};
    function N(e, t, i) {
      if (
        (arguments.length === 2
          ? ((i = t), (t = s))
          : t == null
            ? (t = s)
            : d(t, `options`),
        u(i, `callback`),
        l(t.signal, `options.signal`),
        (i = c(i)),
        y(e) || w(e))
      )
        return P(e, t, i);
      if (!D(e))
        throw new a(
          `stream`,
          [`ReadableStream`, `WritableStream`, `Stream`],
          e,
        );
      let f = t.readable ?? v(e),
        p = t.writable ?? C(e),
        m = e._writableState,
        k = e._readableState,
        N = () => {
          e.writable || I();
        },
        F = O(e) && v(e) === f && C(e) === p,
        ee = T(e, !1),
        I = () => {
          ((ee = !0),
            e.destroyed && (F = !1),
            (F && (!e.readable || f)) || (f && !L) || i.call(e));
        },
        L = b(e, !1),
        R = () => {
          ((L = !0),
            e.destroyed && (F = !1),
            (F && (!e.writable || p)) || (p && !ee) || i.call(e));
        },
        z = (t) => {
          i.call(e, t);
        },
        B = g(e),
        V = () => {
          B = !0;
          let t = E(e) || x(e);
          if (t && typeof t != `boolean`) return i.call(e, t);
          if ((f && !L && v(e, !0) && !b(e, !1)) || (p && !ee && !T(e, !1)))
            return i.call(e, new o());
          i.call(e);
        },
        te = () => {
          B = !0;
          let t = E(e) || x(e);
          if (t && typeof t != `boolean`) return i.call(e, t);
          i.call(e);
        },
        ne = () => {
          e.req.on(`finish`, I);
        };
      (j(e)
        ? (e.on(`complete`, I),
          F || e.on(`abort`, V),
          e.req ? ne() : e.on(`request`, ne))
        : p && !m && (e.on(`end`, N), e.on(`close`, N)),
        !F && typeof e.aborted == `boolean` && e.on(`aborted`, V),
        e.on(`end`, R),
        e.on(`finish`, I),
        t.error !== !1 && e.on(`error`, z),
        e.on(`close`, V),
        B
          ? n.nextTick(V)
          : (m != null && m.errorEmitted) || (k != null && k.errorEmitted)
            ? F || n.nextTick(te)
            : ((!f && (!F || _(e)) && (ee || S(e) === !1)) ||
                (!p && (!F || S(e)) && (L || _(e) === !1)) ||
                (k && e.req && e.aborted)) &&
              n.nextTick(te));
      let H = () => {
        ((i = M),
          e.removeListener(`aborted`, V),
          e.removeListener(`complete`, I),
          e.removeListener(`abort`, V),
          e.removeListener(`request`, ne),
          e.req && e.req.removeListener(`finish`, I),
          e.removeListener(`end`, N),
          e.removeListener(`close`, N),
          e.removeListener(`finish`, I),
          e.removeListener(`end`, R),
          e.removeListener(`error`, z),
          e.removeListener(`close`, V));
      };
      if (t.signal && !B) {
        let a = () => {
          let n = i;
          (H(), n.call(e, new r(void 0, { cause: t.signal.reason })));
        };
        if (t.signal.aborted) n.nextTick(a);
        else {
          A ||= uG().addAbortListener;
          let n = A(t.signal, a),
            r = i;
          i = c((...t) => {
            (n[h](), r.apply(e, t));
          });
        }
      }
      return H;
    }
    function P(e, t, i) {
      let a = !1,
        o = M;
      if (t.signal) {
        if (
          ((o = () => {
            ((a = !0), i.call(e, new r(void 0, { cause: t.signal.reason })));
          }),
          t.signal.aborted)
        )
          n.nextTick(o);
        else {
          A ||= uG().addAbortListener;
          let n = A(t.signal, o),
            r = i;
          i = c((...t) => {
            (n[h](), r.apply(e, t));
          });
        }
      }
      let s = (...t) => {
        a || n.nextTick(() => i.apply(e, t));
      };
      return (m(e[k].promise, s, s), M);
    }
    ((t.exports = N),
      (t.exports.finished = function (e, t) {
        var n;
        let r = !1;
        return (
          t === null && (t = s),
          (n = t) != null &&
            n.cleanup &&
            (f(t.cleanup, `cleanup`), (r = t.cleanup)),
          new p((n, i) => {
            let a = N(e, t, (e) => {
              (r && a(), e ? i(e) : n());
            });
          })
        );
      }));
  }),
  gG = s((e, t) => {
    var n = pG(),
      {
        aggregateTwoErrors: r,
        codes: { ERR_MULTIPLE_CALLBACK: i },
        AbortError: a,
      } = rW(),
      { Symbol: o } = tW(),
      {
        kIsDestroyed: s,
        isDestroyed: c,
        isFinished: l,
        isServerRequest: u,
      } = mG(),
      d = o(`kDestroy`),
      f = o(`kConstruct`);
    function p(e, t, n) {
      e &&
        (e.stack,
        t && !t.errored && (t.errored = e),
        n && !n.errored && (n.errored = e));
    }
    function m(e, t, r) {
      let i = !1;
      function a(t) {
        if (i) return;
        i = !0;
        let a = e._readableState,
          o = e._writableState;
        (p(t, o, a),
          o && (o.closed = !0),
          a && (a.closed = !0),
          typeof r == `function` && r(t),
          t ? n.nextTick(h, e, t) : n.nextTick(g, e));
      }
      try {
        e._destroy(t || null, a);
      } catch (e) {
        a(e);
      }
    }
    function h(e, t) {
      (_(e, t), g(e));
    }
    function g(e) {
      let t = e._readableState,
        n = e._writableState;
      (n && (n.closeEmitted = !0),
        t && (t.closeEmitted = !0),
        ((n != null && n.emitClose) || (t != null && t.emitClose)) &&
          e.emit(`close`));
    }
    function _(e, t) {
      let n = e._readableState,
        r = e._writableState;
      (r != null && r.errorEmitted) ||
        (n != null && n.errorEmitted) ||
        (r && (r.errorEmitted = !0),
        n && (n.errorEmitted = !0),
        e.emit(`error`, t));
    }
    function v(e, t, r) {
      let i = e._readableState,
        a = e._writableState;
      if ((a != null && a.destroyed) || (i != null && i.destroyed)) return this;
      (i != null && i.autoDestroy) || (a != null && a.autoDestroy)
        ? e.destroy(t)
        : t &&
          (t.stack,
          a && !a.errored && (a.errored = t),
          i && !i.errored && (i.errored = t),
          r ? n.nextTick(_, e, t) : _(e, t));
    }
    function y(e) {
      let t = !1;
      function r(r) {
        if (t) {
          v(e, r ?? new i());
          return;
        }
        t = !0;
        let a = e._readableState,
          o = e._writableState,
          s = o || a;
        (a && (a.constructed = !0),
          o && (o.constructed = !0),
          s.destroyed ? e.emit(d, r) : r ? v(e, r, !0) : n.nextTick(b, e));
      }
      try {
        e._construct((e) => {
          n.nextTick(r, e);
        });
      } catch (e) {
        n.nextTick(r, e);
      }
    }
    function b(e) {
      e.emit(f);
    }
    function x(e) {
      return e?.setHeader && typeof e.abort == `function`;
    }
    function S(e) {
      e.emit(`close`);
    }
    function C(e, t) {
      (e.emit(`error`, t), n.nextTick(S, e));
    }
    t.exports = {
      construct: function (e, t) {
        if (typeof e._construct != `function`) return;
        let r = e._readableState,
          i = e._writableState;
        (r && (r.constructed = !1),
          i && (i.constructed = !1),
          e.once(f, t),
          e.listenerCount(f) > 1 || n.nextTick(y, e));
      },
      destroyer: function (e, t) {
        e &&
          !c(e) &&
          (!t && !l(e) && (t = new a()),
          u(e)
            ? ((e.socket = null), e.destroy(t))
            : x(e)
              ? e.abort()
              : x(e.req)
                ? e.req.abort()
                : typeof e.destroy == `function`
                  ? e.destroy(t)
                  : typeof e.close == `function`
                    ? e.close()
                    : t
                      ? n.nextTick(C, e, t)
                      : n.nextTick(S, e),
          e.destroyed || (e[s] = !0));
      },
      destroy: function (e, t) {
        let n = this._readableState,
          i = this._writableState,
          a = i || n;
        return (i != null && i.destroyed) || (n != null && n.destroyed)
          ? (typeof t == `function` && t(), this)
          : (p(e, i, n),
            i && (i.destroyed = !0),
            n && (n.destroyed = !0),
            a.constructed
              ? m(this, e, t)
              : this.once(d, function (n) {
                  m(this, r(n, e), t);
                }),
            this);
      },
      undestroy: function () {
        let e = this._readableState,
          t = this._writableState;
        (e &&
          ((e.constructed = !0),
          (e.closed = !1),
          (e.closeEmitted = !1),
          (e.destroyed = !1),
          (e.errored = null),
          (e.errorEmitted = !1),
          (e.reading = !1),
          (e.ended = e.readable === !1),
          (e.endEmitted = e.readable === !1)),
          t &&
            ((t.constructed = !0),
            (t.destroyed = !1),
            (t.closed = !1),
            (t.closeEmitted = !1),
            (t.errored = null),
            (t.errorEmitted = !1),
            (t.finalCalled = !1),
            (t.prefinished = !1),
            (t.ended = t.writable === !1),
            (t.ending = t.writable === !1),
            (t.finished = t.writable === !1)));
      },
      errorOrDestroy: v,
    };
  }),
  _G = s((e, t) => {
    var { ArrayIsArray: n, ObjectSetPrototypeOf: r } = tW(),
      { EventEmitter: i } = require('events');
    function a(e) {
      i.call(this, e);
    }
    (r(a.prototype, i.prototype),
      r(a, i),
      (a.prototype.pipe = function (e, t) {
        let n = this;
        function r(t) {
          e.writable && e.write(t) === !1 && n.pause && n.pause();
        }
        n.on(`data`, r);
        function i() {
          n.readable && n.resume && n.resume();
        }
        (e.on(`drain`, i),
          e._isStdio ||
            (t && t.end === !1) ||
            (n.on(`end`, s), n.on(`close`, c)));
        let a = !1;
        function s() {
          a || ((a = !0), e.end());
        }
        function c() {
          a || ((a = !0), typeof e.destroy == `function` && e.destroy());
        }
        function l(e) {
          (u(),
            this.listenerCount?.call(this, `error`) === 0 &&
              this.emit(`error`, e));
        }
        (o(n, `error`, l), o(e, `error`, l));
        function u() {
          (n.removeListener(`data`, r),
            e.removeListener(`drain`, i),
            n.removeListener(`end`, s),
            n.removeListener(`close`, c),
            n.removeListener(`error`, l),
            e.removeListener(`error`, l),
            n.removeListener(`end`, u),
            n.removeListener(`close`, u),
            e.removeListener(`close`, u));
        }
        return (
          n.on(`end`, u),
          n.on(`close`, u),
          e.on(`close`, u),
          e.emit(`pipe`, n),
          e
        );
      }));
    function o(e, t, r) {
      if (typeof e.prependListener == `function`)
        return e.prependListener(t, r);
      !e._events || !e._events[t]
        ? e.on(t, r)
        : n(e._events[t])
          ? e._events[t].unshift(r)
          : (e._events[t] = [r, e._events[t]]);
    }
    t.exports = { Stream: a, prependListener: o };
  }),
  vG = s((e, t) => {
    var { SymbolDispose: n } = tW(),
      { AbortError: r, codes: i } = rW(),
      { isNodeStream: a, isWebStream: o, kControllerErrorFunction: s } = mG(),
      c = hG(),
      { ERR_INVALID_ARG_TYPE: l } = i,
      u,
      d = (e, t) => {
        if (typeof e != `object` || !(`aborted` in e))
          throw new l(t, `AbortSignal`, e);
      };
    ((t.exports.addAbortSignal = function (e, n) {
      if ((d(e, `signal`), !a(n) && !o(n)))
        throw new l(
          `stream`,
          [`ReadableStream`, `WritableStream`, `Stream`],
          n,
        );
      return t.exports.addAbortSignalNoValidate(e, n);
    }),
      (t.exports.addAbortSignalNoValidate = function (e, t) {
        if (typeof e != `object` || !(`aborted` in e)) return t;
        let i = a(t)
          ? () => {
              t.destroy(new r(void 0, { cause: e.reason }));
            }
          : () => {
              t[s](new r(void 0, { cause: e.reason }));
            };
        return (
          e.aborted ? i() : ((u ||= uG().addAbortListener), c(t, u(e, i)[n])), t
        );
      }));
  }),
  yG = s((e, t) => {
    var {
        StringPrototypeSlice: n,
        SymbolIterator: r,
        TypedArrayPrototypeSet: i,
        Uint8Array: a,
      } = tW(),
      { Buffer: o } = require('buffer'),
      { inspect: s } = uG();
    t.exports = class {
      constructor() {
        ((this.head = null), (this.tail = null), (this.length = 0));
      }
      push(e) {
        let t = { data: e, next: null };
        (this.length > 0 ? (this.tail.next = t) : (this.head = t),
          (this.tail = t),
          ++this.length);
      }
      unshift(e) {
        let t = { data: e, next: this.head };
        (this.length === 0 && (this.tail = t), (this.head = t), ++this.length);
      }
      shift() {
        if (this.length === 0) return;
        let e = this.head.data;
        return (
          (this.head = this.length === 1 ? (this.tail = null) : this.head.next),
          --this.length,
          e
        );
      }
      clear() {
        ((this.head = this.tail = null), (this.length = 0));
      }
      join(e) {
        if (this.length === 0) return ``;
        let t = this.head,
          n = `` + t.data;
        for (; (t = t.next) !== null;) n += e + t.data;
        return n;
      }
      concat(e) {
        if (this.length === 0) return o.alloc(0);
        let t = o.allocUnsafe(e >>> 0),
          n = this.head,
          r = 0;
        for (; n;) (i(t, n.data, r), (r += n.data.length), (n = n.next));
        return t;
      }
      consume(e, t) {
        let n = this.head.data;
        if (e < n.length) {
          let t = n.slice(0, e);
          return ((this.head.data = n.slice(e)), t);
        }
        return e === n.length
          ? this.shift()
          : t
            ? this._getString(e)
            : this._getBuffer(e);
      }
      first() {
        return this.head.data;
      }
      *[r]() {
        for (let e = this.head; e; e = e.next) yield e.data;
      }
      _getString(e) {
        let t = ``,
          r = this.head,
          i = 0;
        do {
          let a = r.data;
          if (e > a.length) ((t += a), (e -= a.length));
          else {
            e === a.length
              ? ((t += a),
                ++i,
                (this.head = r.next ? r.next : (this.tail = null)))
              : ((t += n(a, 0, e)), (this.head = r), (r.data = n(a, e)));
            break;
          }
          ++i;
        } while ((r = r.next) !== null);
        return ((this.length -= i), t);
      }
      _getBuffer(e) {
        let t = o.allocUnsafe(e),
          n = e,
          r = this.head,
          s = 0;
        do {
          let o = r.data;
          if (e > o.length) (i(t, o, n - e), (e -= o.length));
          else {
            e === o.length
              ? (i(t, o, n - e),
                ++s,
                (this.head = r.next ? r.next : (this.tail = null)))
              : (i(t, new a(o.buffer, o.byteOffset, e), n - e),
                (this.head = r),
                (r.data = o.slice(e)));
            break;
          }
          ++s;
        } while ((r = r.next) !== null);
        return ((this.length -= s), t);
      }
      [Symbol.for(`nodejs.util.inspect.custom`)](e, t) {
        return s(this, { ...t, depth: 0, customInspect: !1 });
      }
    };
  }),
  bG = s((e, t) => {
    var { MathFloor: n, NumberIsInteger: r } = tW(),
      { validateInteger: i } = dG(),
      { ERR_INVALID_ARG_VALUE: a } = rW().codes,
      o = 16384,
      s = 16;
    function c(e, t, n) {
      return e.highWaterMark == null ? (t ? e[n] : null) : e.highWaterMark;
    }
    function l(e) {
      return e ? s : o;
    }
    t.exports = {
      getHighWaterMark: function (e, t, i, o) {
        let s = c(t, o, i);
        if (s != null) {
          if (!r(s) || s < 0)
            throw new a(o ? `options.${i}` : `options.highWaterMark`, s);
          return n(s);
        }
        return l(e.objectMode);
      },
      getDefaultHighWaterMark: l,
      setDefaultHighWaterMark: function (e, t) {
        (i(t, `value`, 0), e ? (s = t) : (o = t));
      },
    };
  }),
  xG = s((e, t) => {
    var n = require('buffer'),
      r = n.Buffer;
    function i(e, t) {
      for (var n in e) t[n] = e[n];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow
      ? (t.exports = n)
      : (i(n, e), (e.Buffer = a));
    function a(e, t, n) {
      return r(e, t, n);
    }
    ((a.prototype = Object.create(r.prototype)),
      i(r, a),
      (a.from = function (e, t, n) {
        if (typeof e == `number`)
          throw TypeError(`Argument must not be a number`);
        return r(e, t, n);
      }),
      (a.alloc = function (e, t, n) {
        if (typeof e != `number`) throw TypeError(`Argument must be a number`);
        var i = r(e);
        return (
          t === void 0
            ? i.fill(0)
            : typeof n == `string`
              ? i.fill(t, n)
              : i.fill(t),
          i
        );
      }),
      (a.allocUnsafe = function (e) {
        if (typeof e != `number`) throw TypeError(`Argument must be a number`);
        return r(e);
      }),
      (a.allocUnsafeSlow = function (e) {
        if (typeof e != `number`) throw TypeError(`Argument must be a number`);
        return n.SlowBuffer(e);
      }));
  }),
  SG = s((e) => {
    var t = xG().Buffer,
      n =
        t.isEncoding ||
        function (e) {
          switch ((e = `` + e) && e.toLowerCase()) {
            case `hex`:
            case `utf8`:
            case `utf-8`:
            case `ascii`:
            case `binary`:
            case `base64`:
            case `ucs2`:
            case `ucs-2`:
            case `utf16le`:
            case `utf-16le`:
            case `raw`:
              return !0;
            default:
              return !1;
          }
        };
    function r(e) {
      if (!e) return `utf8`;
      for (var t; ;)
        switch (e) {
          case `utf8`:
          case `utf-8`:
            return `utf8`;
          case `ucs2`:
          case `ucs-2`:
          case `utf16le`:
          case `utf-16le`:
            return `utf16le`;
          case `latin1`:
          case `binary`:
            return `latin1`;
          case `base64`:
          case `ascii`:
          case `hex`:
            return e;
          default:
            if (t) return;
            ((e = (`` + e).toLowerCase()), (t = !0));
        }
    }
    function i(e) {
      var i = r(e);
      if (typeof i != `string` && (t.isEncoding === n || !n(e)))
        throw Error(`Unknown encoding: ` + e);
      return i || e;
    }
    e.StringDecoder = a;
    function a(e) {
      this.encoding = i(e);
      var n;
      switch (this.encoding) {
        case `utf16le`:
          ((this.text = u), (this.end = d), (n = 4));
          break;
        case `utf8`:
          ((this.fillLast = l), (n = 4));
          break;
        case `base64`:
          ((this.text = f), (this.end = p), (n = 3));
          break;
        default:
          ((this.write = m), (this.end = h));
          return;
      }
      ((this.lastNeed = 0),
        (this.lastTotal = 0),
        (this.lastChar = t.allocUnsafe(n)));
    }
    ((a.prototype.write = function (e) {
      if (e.length === 0) return ``;
      var t, n;
      if (this.lastNeed) {
        if ((t = this.fillLast(e)) === void 0) return ``;
        ((n = this.lastNeed), (this.lastNeed = 0));
      } else n = 0;
      return n < e.length
        ? t
          ? t + this.text(e, n)
          : this.text(e, n)
        : t || ``;
    }),
      (a.prototype.end = function (e) {
        var t = e && e.length ? this.write(e) : ``;
        return this.lastNeed ? t + `�` : t;
      }),
      (a.prototype.text = function (e, t) {
        var n = s(this, e, t);
        if (!this.lastNeed) return e.toString(`utf8`, t);
        this.lastTotal = n;
        var r = e.length - (n - this.lastNeed);
        return (e.copy(this.lastChar, 0, r), e.toString(`utf8`, t, r));
      }),
      (a.prototype.fillLast = function (e) {
        if (this.lastNeed <= e.length)
          return (
            e.copy(
              this.lastChar,
              this.lastTotal - this.lastNeed,
              0,
              this.lastNeed,
            ),
            this.lastChar.toString(this.encoding, 0, this.lastTotal)
          );
        (e.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, e.length),
          (this.lastNeed -= e.length));
      }));
    function o(e) {
      return e <= 127
        ? 0
        : e >> 5 == 6
          ? 2
          : e >> 4 == 14
            ? 3
            : e >> 3 == 30
              ? 4
              : e >> 6 == 2
                ? -1
                : -2;
    }
    function s(e, t, n) {
      var r = t.length - 1;
      if (r < n) return 0;
      var i = o(t[r]);
      return i >= 0
        ? (i > 0 && (e.lastNeed = i - 1), i)
        : --r < n || i === -2
          ? 0
          : (i = o(t[r])) >= 0
            ? (i > 0 && (e.lastNeed = i - 2), i)
            : --r < n || i === -2
              ? 0
              : (i = o(t[r])) >= 0
                ? (i > 0 && (i === 2 ? (i = 0) : (e.lastNeed = i - 3)), i)
                : 0;
    }
    function c(e, t, n) {
      if ((t[0] & 192) != 128) return ((e.lastNeed = 0), `�`);
      if (e.lastNeed > 1 && t.length > 1) {
        if ((t[1] & 192) != 128) return ((e.lastNeed = 1), `�`);
        if (e.lastNeed > 2 && t.length > 2 && (t[2] & 192) != 128)
          return ((e.lastNeed = 2), `�`);
      }
    }
    function l(e) {
      var t = this.lastTotal - this.lastNeed,
        n = c(this, e, t);
      if (n !== void 0) return n;
      if (this.lastNeed <= e.length)
        return (
          e.copy(this.lastChar, t, 0, this.lastNeed),
          this.lastChar.toString(this.encoding, 0, this.lastTotal)
        );
      (e.copy(this.lastChar, t, 0, e.length), (this.lastNeed -= e.length));
    }
    function u(e, t) {
      if ((e.length - t) % 2 == 0) {
        var n = e.toString(`utf16le`, t);
        if (n) {
          var r = n.charCodeAt(n.length - 1);
          if (r >= 55296 && r <= 56319)
            return (
              (this.lastNeed = 2),
              (this.lastTotal = 4),
              (this.lastChar[0] = e[e.length - 2]),
              (this.lastChar[1] = e[e.length - 1]),
              n.slice(0, -1)
            );
        }
        return n;
      }
      return (
        (this.lastNeed = 1),
        (this.lastTotal = 2),
        (this.lastChar[0] = e[e.length - 1]),
        e.toString(`utf16le`, t, e.length - 1)
      );
    }
    function d(e) {
      var t = e && e.length ? this.write(e) : ``;
      if (this.lastNeed) {
        var n = this.lastTotal - this.lastNeed;
        return t + this.lastChar.toString(`utf16le`, 0, n);
      }
      return t;
    }
    function f(e, t) {
      var n = (e.length - t) % 3;
      return n === 0
        ? e.toString(`base64`, t)
        : ((this.lastNeed = 3 - n),
          (this.lastTotal = 3),
          n === 1
            ? (this.lastChar[0] = e[e.length - 1])
            : ((this.lastChar[0] = e[e.length - 2]),
              (this.lastChar[1] = e[e.length - 1])),
          e.toString(`base64`, t, e.length - n));
    }
    function p(e) {
      var t = e && e.length ? this.write(e) : ``;
      return this.lastNeed
        ? t + this.lastChar.toString(`base64`, 0, 3 - this.lastNeed)
        : t;
    }
    function m(e) {
      return e.toString(this.encoding);
    }
    function h(e) {
      return e && e.length ? this.write(e) : ``;
    }
  }),
  CG = s((e, t) => {
    var n = pG(),
      {
        PromisePrototypeThen: r,
        SymbolAsyncIterator: i,
        SymbolIterator: a,
      } = tW(),
      { Buffer: o } = require('buffer'),
      { ERR_INVALID_ARG_TYPE: s, ERR_STREAM_NULL_VALUES: c } = rW().codes;
    t.exports = function (e, t, l) {
      let u;
      if (typeof t == `string` || t instanceof o)
        return new e({
          objectMode: !0,
          ...l,
          read() {
            (this.push(t), this.push(null));
          },
        });
      let d;
      if (t && t[i]) ((d = !0), (u = t[i]()));
      else if (t && t[a]) ((d = !1), (u = t[a]()));
      else throw new s(`iterable`, [`Iterable`], t);
      let f = new e({ objectMode: !0, highWaterMark: 1, ...l }),
        p = !1;
      ((f._read = function () {
        p || ((p = !0), h());
      }),
        (f._destroy = function (e, t) {
          r(
            m(e),
            () => n.nextTick(t, e),
            (r) => n.nextTick(t, r || e),
          );
        }));
      async function m(e) {
        let t = e != null,
          n = typeof u.throw == `function`;
        if (t && n) {
          let { value: t, done: n } = await u.throw(e);
          if ((await t, n)) return;
        }
        if (typeof u.return == `function`) {
          let { value: e } = await u.return();
          await e;
        }
      }
      async function h() {
        for (;;) {
          try {
            let { value: e, done: t } = d ? await u.next() : u.next();
            if (t) f.push(null);
            else {
              let t = e && typeof e.then == `function` ? await e : e;
              if (t === null) throw ((p = !1), new c());
              if (f.push(t)) continue;
              p = !1;
            }
          } catch (e) {
            f.destroy(e);
          }
          break;
        }
      }
      return f;
    };
  }),
  wG = s((e, t) => {
    var n = pG(),
      {
        ArrayPrototypeIndexOf: r,
        NumberIsInteger: i,
        NumberIsNaN: a,
        NumberParseInt: o,
        ObjectDefineProperties: s,
        ObjectKeys: c,
        ObjectSetPrototypeOf: l,
        Promise: u,
        SafeSet: d,
        SymbolAsyncDispose: f,
        SymbolAsyncIterator: p,
        Symbol: m,
      } = tW();
    ((t.exports = K), (K.ReadableState = G));
    var { EventEmitter: h } = require('events'),
      { Stream: g, prependListener: _ } = _G(),
      { Buffer: v } = require('buffer'),
      { addAbortSignal: y } = vG(),
      b = hG(),
      x = uG().debuglog(`stream`, (e) => {
        x = e;
      }),
      S = yG(),
      C = gG(),
      { getHighWaterMark: w, getDefaultHighWaterMark: T } = bG(),
      {
        aggregateTwoErrors: E,
        codes: {
          ERR_INVALID_ARG_TYPE: D,
          ERR_METHOD_NOT_IMPLEMENTED: O,
          ERR_OUT_OF_RANGE: k,
          ERR_STREAM_PUSH_AFTER_EOF: A,
          ERR_STREAM_UNSHIFT_AFTER_END_EVENT: j,
        },
        AbortError: M,
      } = rW(),
      { validateObject: N } = dG(),
      P = m(`kPaused`),
      { StringDecoder: F } = SG(),
      ee = CG();
    (l(K.prototype, g.prototype), l(K, g));
    var I = () => {},
      { errorOrDestroy: L } = C,
      R = 1,
      z = 2,
      B = 4,
      V = 8,
      te = 16,
      ne = 32,
      H = 64,
      re = 128,
      ie = 256,
      ae = 512,
      oe = 1024,
      se = 2048,
      ce = 4096,
      le = 8192,
      ue = 16384,
      U = 32768,
      de = 65536;
    function W(e) {
      return {
        enumerable: !1,
        get() {
          return (this.state & e) !== 0;
        },
        set(t) {
          t ? (this.state |= e) : (this.state &= ~e);
        },
      };
    }
    s(G.prototype, {
      objectMode: W(R),
      ended: W(z),
      endEmitted: W(B),
      reading: W(V),
      constructed: W(te),
      sync: W(ne),
      needReadable: W(H),
      emittedReadable: W(re),
      readableListening: W(ie),
      resumeScheduled: W(ae),
      errorEmitted: W(oe),
      emitClose: W(se),
      autoDestroy: W(ce),
      destroyed: W(le),
      closed: W(ue),
      closeEmitted: W(U),
      multiAwaitDrain: W(de),
      readingMore: W(1 << 17),
      dataEmitted: W(1 << 18),
    });
    function G(e, t, n) {
      (typeof n != `boolean` && (n = t instanceof eK()),
        (this.state = 6192),
        e && e.objectMode && (this.state |= R),
        n && e && e.readableObjectMode && (this.state |= R),
        (this.highWaterMark = e
          ? w(this, e, `readableHighWaterMark`, n)
          : T(!1)),
        (this.buffer = new S()),
        (this.length = 0),
        (this.pipes = []),
        (this.flowing = null),
        (this[P] = null),
        e && e.emitClose === !1 && (this.state &= -2049),
        e && e.autoDestroy === !1 && (this.state &= -4097),
        (this.errored = null),
        (this.defaultEncoding = (e && e.defaultEncoding) || `utf8`),
        (this.awaitDrainWriters = null),
        (this.decoder = null),
        (this.encoding = null),
        e &&
          e.encoding &&
          ((this.decoder = new F(e.encoding)), (this.encoding = e.encoding)));
    }
    function K(e) {
      if (!(this instanceof K)) return new K(e);
      let t = this instanceof eK();
      ((this._readableState = new G(e, this, t)),
        e &&
          (typeof e.read == `function` && (this._read = e.read),
          typeof e.destroy == `function` && (this._destroy = e.destroy),
          typeof e.construct == `function` && (this._construct = e.construct),
          e.signal && !t && y(e.signal, this)),
        g.call(this, e),
        C.construct(this, () => {
          this._readableState.needReadable && be(this, this._readableState);
        }));
    }
    ((K.prototype.destroy = C.destroy),
      (K.prototype._undestroy = C.undestroy),
      (K.prototype._destroy = function (e, t) {
        t(e);
      }),
      (K.prototype[h.captureRejectionSymbol] = function (e) {
        this.destroy(e);
      }),
      (K.prototype[f] = function () {
        let e;
        return (
          this.destroyed ||
            ((e = this.readableEnded ? null : new M()), this.destroy(e)),
          new u((t, n) => b(this, (r) => (r && r !== e ? n(r) : t(null))))
        );
      }),
      (K.prototype.push = function (e, t) {
        return fe(this, e, t, !1);
      }),
      (K.prototype.unshift = function (e, t) {
        return fe(this, e, t, !0);
      }));
    function fe(e, t, n, r) {
      x(`readableAddChunk`, t);
      let i = e._readableState,
        a;
      if (
        ((i.state & R) === 0 &&
          (typeof t == `string`
            ? ((n ||= i.defaultEncoding),
              i.encoding !== n &&
                (r && i.encoding
                  ? (t = v.from(t, n).toString(i.encoding))
                  : ((t = v.from(t, n)), (n = ``))))
            : t instanceof v
              ? (n = ``)
              : g._isUint8Array(t)
                ? ((t = g._uint8ArrayToBuffer(t)), (n = ``))
                : t != null &&
                  (a = new D(`chunk`, [`string`, `Buffer`, `Uint8Array`], t))),
        a)
      )
        L(e, a);
      else if (t === null) ((i.state &= -9), _e(e, i));
      else if ((i.state & R) !== 0 || (t && t.length > 0)) {
        if (r) {
          if ((i.state & B) !== 0) L(e, new j());
          else if (i.destroyed || i.errored) return !1;
          else pe(e, i, t, !0);
        } else if (i.ended) L(e, new A());
        else if (i.destroyed || i.errored) return !1;
        else
          ((i.state &= -9),
            i.decoder && !n
              ? ((t = i.decoder.write(t)),
                i.objectMode || t.length !== 0 ? pe(e, i, t, !1) : be(e, i))
              : pe(e, i, t, !1));
      } else r || ((i.state &= -9), be(e, i));
      return !i.ended && (i.length < i.highWaterMark || i.length === 0);
    }
    function pe(e, t, n, r) {
      (t.flowing && t.length === 0 && !t.sync && e.listenerCount(`data`) > 0
        ? ((t.state & de) === 0
            ? (t.awaitDrainWriters = null)
            : t.awaitDrainWriters.clear(),
          (t.dataEmitted = !0),
          e.emit(`data`, n))
        : ((t.length += t.objectMode ? 1 : n.length),
          r ? t.buffer.unshift(n) : t.buffer.push(n),
          (t.state & H) !== 0 && ve(e)),
        be(e, t));
    }
    ((K.prototype.isPaused = function () {
      let e = this._readableState;
      return e[P] === !0 || e.flowing === !1;
    }),
      (K.prototype.setEncoding = function (e) {
        let t = new F(e);
        ((this._readableState.decoder = t),
          (this._readableState.encoding =
            this._readableState.decoder.encoding));
        let n = this._readableState.buffer,
          r = ``;
        for (let e of n) r += t.write(e);
        return (
          n.clear(),
          r !== `` && n.push(r),
          (this._readableState.length = r.length),
          this
        );
      }));
    var me = 0x40000000;
    function he(e) {
      if (e > me) throw new k(`size`, `<= 1GiB`, e);
      return (
        e--,
        (e |= e >>> 1),
        (e |= e >>> 2),
        (e |= e >>> 4),
        (e |= e >>> 8),
        (e |= e >>> 16),
        ++e
      );
    }
    function ge(e, t) {
      return e <= 0 || (t.length === 0 && t.ended)
        ? 0
        : (t.state & R) === 0
          ? a(e)
            ? t.flowing && t.length
              ? t.buffer.first().length
              : t.length
            : e <= t.length
              ? e
              : t.ended
                ? t.length
                : 0
          : 1;
    }
    K.prototype.read = function (e) {
      (x(`read`, e), e === void 0 ? (e = NaN) : i(e) || (e = o(e, 10)));
      let t = this._readableState,
        n = e;
      if (
        (e > t.highWaterMark && (t.highWaterMark = he(e)),
        e !== 0 && (t.state &= -129),
        e === 0 &&
          t.needReadable &&
          ((t.highWaterMark === 0
            ? t.length > 0
            : t.length >= t.highWaterMark) ||
            t.ended))
      )
        return (
          x(`read: emitReadable`, t.length, t.ended),
          t.length === 0 && t.ended ? nt(this) : ve(this),
          null
        );
      if ((e = ge(e, t)) === 0 && t.ended)
        return (t.length === 0 && nt(this), null);
      let r = (t.state & H) !== 0,
        a;
      if (
        (x(`need readable`, r),
        (t.length === 0 || t.length - e < t.highWaterMark) &&
          ((r = !0), x(`length less than watermark`, r)),
        t.ended || t.reading || t.destroyed || t.errored || !t.constructed)
      )
        ((r = !1), x(`reading, ended or constructing`, r));
      else if (r) {
        (x(`do read`), (t.state |= 40), t.length === 0 && (t.state |= H));
        try {
          this._read(t.highWaterMark);
        } catch (e) {
          L(this, e);
        }
        ((t.state &= -33), t.reading || (e = ge(n, t)));
      }
      return (
        (a = e > 0 ? tt(e, t) : null) === null
          ? ((t.needReadable = t.length <= t.highWaterMark), (e = 0))
          : ((t.length -= e),
            t.multiAwaitDrain
              ? t.awaitDrainWriters.clear()
              : (t.awaitDrainWriters = null)),
        t.length === 0 &&
          (t.ended || (t.needReadable = !0), n !== e && t.ended && nt(this)),
        a !== null &&
          !t.errorEmitted &&
          !t.closeEmitted &&
          ((t.dataEmitted = !0), this.emit(`data`, a)),
        a
      );
    };
    function _e(e, t) {
      if ((x(`onEofChunk`), !t.ended)) {
        if (t.decoder) {
          let e = t.decoder.end();
          e &&
            e.length &&
            (t.buffer.push(e), (t.length += t.objectMode ? 1 : e.length));
        }
        ((t.ended = !0),
          t.sync
            ? ve(e)
            : ((t.needReadable = !1), (t.emittedReadable = !0), ye(e)));
      }
    }
    function ve(e) {
      let t = e._readableState;
      (x(`emitReadable`, t.needReadable, t.emittedReadable),
        (t.needReadable = !1),
        t.emittedReadable ||
          (x(`emitReadable`, t.flowing),
          (t.emittedReadable = !0),
          n.nextTick(ye, e)));
    }
    function ye(e) {
      let t = e._readableState;
      (x(`emitReadable_`, t.destroyed, t.length, t.ended),
        !t.destroyed &&
          !t.errored &&
          (t.length || t.ended) &&
          (e.emit(`readable`), (t.emittedReadable = !1)),
        (t.needReadable =
          !t.flowing && !t.ended && t.length <= t.highWaterMark),
        J(e));
    }
    function be(e, t) {
      !t.readingMore &&
        t.constructed &&
        ((t.readingMore = !0), n.nextTick(q, e, t));
    }
    function q(e, t) {
      for (
        ;
        !t.reading &&
        !t.ended &&
        (t.length < t.highWaterMark || (t.flowing && t.length === 0));
      ) {
        let n = t.length;
        if ((x(`maybeReadMore read 0`), e.read(0), n === t.length)) break;
      }
      t.readingMore = !1;
    }
    ((K.prototype._read = function (e) {
      throw new O(`_read()`);
    }),
      (K.prototype.pipe = function (e, t) {
        let r = this,
          i = this._readableState;
        (i.pipes.length === 1 &&
          (i.multiAwaitDrain ||
            ((i.multiAwaitDrain = !0),
            (i.awaitDrainWriters = new d(
              i.awaitDrainWriters ? [i.awaitDrainWriters] : [],
            )))),
          i.pipes.push(e),
          x(`pipe count=%d opts=%j`, i.pipes.length, t));
        let a =
          (!t || t.end !== !1) && e !== n.stdout && e !== n.stderr ? s : v;
        (i.endEmitted ? n.nextTick(a) : r.once(`end`, a), e.on(`unpipe`, o));
        function o(e, t) {
          (x(`onunpipe`),
            e === r && t && t.hasUnpiped === !1 && ((t.hasUnpiped = !0), u()));
        }
        function s() {
          (x(`onend`), e.end());
        }
        let c,
          l = !1;
        function u() {
          (x(`cleanup`),
            e.removeListener(`close`, h),
            e.removeListener(`finish`, g),
            c && e.removeListener(`drain`, c),
            e.removeListener(`error`, m),
            e.removeListener(`unpipe`, o),
            r.removeListener(`end`, s),
            r.removeListener(`end`, v),
            r.removeListener(`data`, p),
            (l = !0),
            c &&
              i.awaitDrainWriters &&
              (!e._writableState || e._writableState.needDrain) &&
              c());
        }
        function f() {
          (l ||
            (i.pipes.length === 1 && i.pipes[0] === e
              ? (x(`false write response, pause`, 0),
                (i.awaitDrainWriters = e),
                (i.multiAwaitDrain = !1))
              : i.pipes.length > 1 &&
                i.pipes.includes(e) &&
                (x(`false write response, pause`, i.awaitDrainWriters.size),
                i.awaitDrainWriters.add(e)),
            r.pause()),
            c || ((c = xe(r, e)), e.on(`drain`, c)));
        }
        r.on(`data`, p);
        function p(t) {
          x(`ondata`);
          let n = e.write(t);
          (x(`dest.write`, n), n === !1 && f());
        }
        function m(t) {
          if (
            (x(`onerror`, t),
            v(),
            e.removeListener(`error`, m),
            e.listenerCount(`error`) === 0)
          ) {
            let n = e._writableState || e._readableState;
            n && !n.errorEmitted ? L(e, t) : e.emit(`error`, t);
          }
        }
        _(e, `error`, m);
        function h() {
          (e.removeListener(`finish`, g), v());
        }
        e.once(`close`, h);
        function g() {
          (x(`onfinish`), e.removeListener(`close`, h), v());
        }
        e.once(`finish`, g);
        function v() {
          (x(`unpipe`), r.unpipe(e));
        }
        return (
          e.emit(`pipe`, r),
          e.writableNeedDrain === !0
            ? f()
            : i.flowing || (x(`pipe resume`), r.resume()),
          e
        );
      }));
    function xe(e, t) {
      return function () {
        let n = e._readableState;
        (n.awaitDrainWriters === t
          ? (x(`pipeOnDrain`, 1), (n.awaitDrainWriters = null))
          : n.multiAwaitDrain &&
            (x(`pipeOnDrain`, n.awaitDrainWriters.size),
            n.awaitDrainWriters.delete(t)),
          (!n.awaitDrainWriters || n.awaitDrainWriters.size === 0) &&
            e.listenerCount(`data`) &&
            e.resume());
      };
    }
    ((K.prototype.unpipe = function (e) {
      let t = this._readableState,
        n = { hasUnpiped: !1 };
      if (t.pipes.length === 0) return this;
      if (!e) {
        let e = t.pipes;
        ((t.pipes = []), this.pause());
        for (let t = 0; t < e.length; t++)
          e[t].emit(`unpipe`, this, { hasUnpiped: !1 });
        return this;
      }
      let i = r(t.pipes, e);
      return (
        i === -1 ||
          (t.pipes.splice(i, 1),
          t.pipes.length === 0 && this.pause(),
          e.emit(`unpipe`, this, n)),
        this
      );
    }),
      (K.prototype.on = function (e, t) {
        let r = g.prototype.on.call(this, e, t),
          i = this._readableState;
        return (
          e === `data`
            ? ((i.readableListening = this.listenerCount(`readable`) > 0),
              i.flowing !== !1 && this.resume())
            : e === `readable` &&
              !i.endEmitted &&
              !i.readableListening &&
              ((i.readableListening = i.needReadable = !0),
              (i.flowing = !1),
              (i.emittedReadable = !1),
              x(`on readable`, i.length, i.reading),
              i.length ? ve(this) : i.reading || n.nextTick(Ce, this)),
          r
        );
      }),
      (K.prototype.addListener = K.prototype.on),
      (K.prototype.removeListener = function (e, t) {
        let r = g.prototype.removeListener.call(this, e, t);
        return (e === `readable` && n.nextTick(Se, this), r);
      }),
      (K.prototype.off = K.prototype.removeListener),
      (K.prototype.removeAllListeners = function (e) {
        let t = g.prototype.removeAllListeners.apply(this, arguments);
        return ((e === `readable` || e === void 0) && n.nextTick(Se, this), t);
      }));
    function Se(e) {
      let t = e._readableState;
      ((t.readableListening = e.listenerCount(`readable`) > 0),
        t.resumeScheduled && t[P] === !1
          ? (t.flowing = !0)
          : e.listenerCount(`data`) > 0
            ? e.resume()
            : t.readableListening || (t.flowing = null));
    }
    function Ce(e) {
      (x(`readable nexttick read 0`), e.read(0));
    }
    K.prototype.resume = function () {
      let e = this._readableState;
      return (
        e.flowing ||
          (x(`resume`), (e.flowing = !e.readableListening), we(this, e)),
        (e[P] = !1),
        this
      );
    };
    function we(e, t) {
      t.resumeScheduled || ((t.resumeScheduled = !0), n.nextTick(Te, e, t));
    }
    function Te(e, t) {
      (x(`resume`, t.reading),
        t.reading || e.read(0),
        (t.resumeScheduled = !1),
        e.emit(`resume`),
        J(e),
        t.flowing && !t.reading && e.read(0));
    }
    K.prototype.pause = function () {
      return (
        x(`call pause flowing=%j`, this._readableState.flowing),
        this._readableState.flowing !== !1 &&
          (x(`pause`), (this._readableState.flowing = !1), this.emit(`pause`)),
        (this._readableState[P] = !0),
        this
      );
    };
    function J(e) {
      let t = e._readableState;
      for (x(`flow`, t.flowing); t.flowing && e.read() !== null;);
    }
    ((K.prototype.wrap = function (e) {
      let t = !1;
      (e.on(`data`, (n) => {
        !this.push(n) && e.pause && ((t = !0), e.pause());
      }),
        e.on(`end`, () => {
          this.push(null);
        }),
        e.on(`error`, (e) => {
          L(this, e);
        }),
        e.on(`close`, () => {
          this.destroy();
        }),
        e.on(`destroy`, () => {
          this.destroy();
        }),
        (this._read = () => {
          t && e.resume && ((t = !1), e.resume());
        }));
      let n = c(e);
      for (let t = 1; t < n.length; t++) {
        let r = n[t];
        this[r] === void 0 &&
          typeof e[r] == `function` &&
          (this[r] = e[r].bind(e));
      }
      return this;
    }),
      (K.prototype[p] = function () {
        return Ee(this);
      }),
      (K.prototype.iterator = function (e) {
        return (e !== void 0 && N(e, `options`), Ee(this, e));
      }));
    function Ee(e, t) {
      typeof e.read != `function` && (e = K.wrap(e, { objectMode: !0 }));
      let n = et(e, t);
      return ((n.stream = e), n);
    }
    async function* et(e, t) {
      let n = I;
      function r(t) {
        this === e ? (n(), (n = I)) : (n = t);
      }
      e.on(`readable`, r);
      let i,
        a = b(e, { writable: !1 }, (e) => {
          ((i = e ? E(i, e) : null), n(), (n = I));
        });
      try {
        for (;;) {
          let t = e.destroyed ? null : e.read();
          if (t !== null) yield t;
          else if (i) throw i;
          else if (i === null) return;
          else await new u(r);
        }
      } catch (e) {
        throw (i = E(i, e));
      } finally {
        (i || t?.destroyOnReturn !== !1) &&
        (i === void 0 || e._readableState.autoDestroy)
          ? C.destroyer(e, null)
          : (e.off(`readable`, r), a());
      }
    }
    (s(K.prototype, {
      readable: {
        __proto__: null,
        get() {
          let e = this._readableState;
          return (
            !!e &&
            e.readable !== !1 &&
            !e.destroyed &&
            !e.errorEmitted &&
            !e.endEmitted
          );
        },
        set(e) {
          this._readableState && (this._readableState.readable = !!e);
        },
      },
      readableDidRead: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.dataEmitted;
        },
      },
      readableAborted: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return !(
            this._readableState.readable === !1 ||
            (!this._readableState.destroyed && !this._readableState.errored) ||
            this._readableState.endEmitted
          );
        },
      },
      readableHighWaterMark: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.highWaterMark;
        },
      },
      readableBuffer: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState && this._readableState.buffer;
        },
      },
      readableFlowing: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return this._readableState.flowing;
        },
        set: function (e) {
          this._readableState && (this._readableState.flowing = e);
        },
      },
      readableLength: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState.length;
        },
      },
      readableObjectMode: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.objectMode : !1;
        },
      },
      readableEncoding: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.encoding : null;
        },
      },
      errored: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.errored : null;
        },
      },
      closed: {
        __proto__: null,
        get() {
          return this._readableState ? this._readableState.closed : !1;
        },
      },
      destroyed: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.destroyed : !1;
        },
        set(e) {
          this._readableState && (this._readableState.destroyed = e);
        },
      },
      readableEnded: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._readableState ? this._readableState.endEmitted : !1;
        },
      },
    }),
      s(G.prototype, {
        pipesCount: {
          __proto__: null,
          get() {
            return this.pipes.length;
          },
        },
        paused: {
          __proto__: null,
          get() {
            return this[P] !== !1;
          },
          set(e) {
            this[P] = !!e;
          },
        },
      }),
      (K._fromList = tt));
    function tt(e, t) {
      if (t.length === 0) return null;
      let n;
      return (
        t.objectMode
          ? (n = t.buffer.shift())
          : !e || e >= t.length
            ? ((n = t.decoder
                ? t.buffer.join(``)
                : t.buffer.length === 1
                  ? t.buffer.first()
                  : t.buffer.concat(t.length)),
              t.buffer.clear())
            : (n = t.buffer.consume(e, t.decoder)),
        n
      );
    }
    function nt(e) {
      let t = e._readableState;
      (x(`endReadable`, t.endEmitted),
        t.endEmitted || ((t.ended = !0), n.nextTick(rt, t, e)));
    }
    function rt(e, t) {
      if (
        (x(`endReadableNT`, e.endEmitted, e.length),
        !e.errored && !e.closeEmitted && !e.endEmitted && e.length === 0)
      ) {
        if (
          ((e.endEmitted = !0),
          t.emit(`end`),
          t.writable && t.allowHalfOpen === !1)
        )
          n.nextTick(it, t);
        else if (e.autoDestroy) {
          let e = t._writableState;
          (!e || (e.autoDestroy && (e.finished || e.writable === !1))) &&
            t.destroy();
        }
      }
    }
    function it(e) {
      e.writable && !e.writableEnded && !e.destroyed && e.end();
    }
    K.from = function (e, t) {
      return ee(K, e, t);
    };
    var at;
    function ot() {
      return (at === void 0 && (at = {}), at);
    }
    ((K.fromWeb = function (e, t) {
      return ot().newStreamReadableFromReadableStream(e, t);
    }),
      (K.toWeb = function (e, t) {
        return ot().newReadableStreamFromStreamReadable(e, t);
      }),
      (K.wrap = function (e, t) {
        return new K({
          objectMode: e.readableObjectMode ?? e.objectMode ?? !0,
          ...t,
          destroy(t, n) {
            (C.destroyer(e, t), n(t));
          },
        }).wrap(e);
      }));
  }),
  TG = s((e, t) => {
    var n = pG(),
      {
        ArrayPrototypeSlice: r,
        Error: i,
        FunctionPrototypeSymbolHasInstance: a,
        ObjectDefineProperty: o,
        ObjectDefineProperties: s,
        ObjectSetPrototypeOf: c,
        StringPrototypeToLowerCase: l,
        Symbol: u,
        SymbolHasInstance: d,
      } = tW();
    ((t.exports = N), (N.WritableState = j));
    var { EventEmitter: f } = require('events'),
      p = _G().Stream,
      { Buffer: m } = require('buffer'),
      h = gG(),
      { addAbortSignal: g } = vG(),
      { getHighWaterMark: _, getDefaultHighWaterMark: v } = bG(),
      {
        ERR_INVALID_ARG_TYPE: y,
        ERR_METHOD_NOT_IMPLEMENTED: b,
        ERR_MULTIPLE_CALLBACK: x,
        ERR_STREAM_CANNOT_PIPE: S,
        ERR_STREAM_DESTROYED: C,
        ERR_STREAM_ALREADY_FINISHED: w,
        ERR_STREAM_NULL_VALUES: T,
        ERR_STREAM_WRITE_AFTER_END: E,
        ERR_UNKNOWN_ENCODING: D,
      } = rW().codes,
      { errorOrDestroy: O } = h;
    (c(N.prototype, p.prototype), c(N, p));
    function k() {}
    var A = u(`kOnFinished`);
    function j(e, t, n) {
      (typeof n != `boolean` && (n = t instanceof eK()),
        (this.objectMode = !!(e && e.objectMode)),
        n &&
          (this.objectMode = this.objectMode || !!(e && e.writableObjectMode)),
        (this.highWaterMark = e
          ? _(this, e, `writableHighWaterMark`, n)
          : v(!1)),
        (this.finalCalled = !1),
        (this.needDrain = !1),
        (this.ending = !1),
        (this.ended = !1),
        (this.finished = !1),
        (this.destroyed = !1));
      let r = !!(e && e.decodeStrings === !1);
      ((this.decodeStrings = !r),
        (this.defaultEncoding = (e && e.defaultEncoding) || `utf8`),
        (this.length = 0),
        (this.writing = !1),
        (this.corked = 0),
        (this.sync = !0),
        (this.bufferProcessing = !1),
        (this.onwrite = L.bind(void 0, t)),
        (this.writecb = null),
        (this.writelen = 0),
        (this.afterWriteTickInfo = null),
        M(this),
        (this.pendingcb = 0),
        (this.constructed = !0),
        (this.prefinished = !1),
        (this.errorEmitted = !1),
        (this.emitClose = !e || e.emitClose !== !1),
        (this.autoDestroy = !e || e.autoDestroy !== !1),
        (this.errored = null),
        (this.closed = !1),
        (this.closeEmitted = !1),
        (this[A] = []));
    }
    function M(e) {
      ((e.buffered = []),
        (e.bufferedIndex = 0),
        (e.allBuffers = !0),
        (e.allNoop = !0));
    }
    ((j.prototype.getBuffer = function () {
      return r(this.buffered, this.bufferedIndex);
    }),
      o(j.prototype, `bufferedRequestCount`, {
        __proto__: null,
        get() {
          return this.buffered.length - this.bufferedIndex;
        },
      }));
    function N(e) {
      let t = this instanceof eK();
      if (!t && !a(N, this)) return new N(e);
      ((this._writableState = new j(e, this, t)),
        e &&
          (typeof e.write == `function` && (this._write = e.write),
          typeof e.writev == `function` && (this._writev = e.writev),
          typeof e.destroy == `function` && (this._destroy = e.destroy),
          typeof e.final == `function` && (this._final = e.final),
          typeof e.construct == `function` && (this._construct = e.construct),
          e.signal && g(e.signal, this)),
        p.call(this, e),
        h.construct(this, () => {
          let e = this._writableState;
          (e.writing || V(this, e), re(this, e));
        }));
    }
    (o(N, d, {
      __proto__: null,
      value: function (e) {
        return a(this, e)
          ? !0
          : this === N && e && e._writableState instanceof j;
      },
    }),
      (N.prototype.pipe = function () {
        O(this, new S());
      }));
    function P(e, t, r, i) {
      let a = e._writableState,
        o;
      if (typeof r == `function`) ((i = r), (r = a.defaultEncoding));
      else {
        if (!r) r = a.defaultEncoding;
        else if (r !== `buffer` && !m.isEncoding(r)) throw new D(r);
        typeof i != `function` && (i = k);
      }
      if (t === null) throw new T();
      if (!a.objectMode) {
        if (typeof t == `string`)
          a.decodeStrings !== !1 && ((t = m.from(t, r)), (r = `buffer`));
        else if (t instanceof m) r = `buffer`;
        else if (p._isUint8Array(t))
          ((t = p._uint8ArrayToBuffer(t)), (r = `buffer`));
        else throw new y(`chunk`, [`string`, `Buffer`, `Uint8Array`], t);
      }
      return (
        a.ending ? (o = new E()) : a.destroyed && (o = new C(`write`)),
        o
          ? (n.nextTick(i, o), O(e, o, !0), o)
          : (a.pendingcb++, F(e, a, t, r, i))
      );
    }
    ((N.prototype.write = function (e, t, n) {
      return P(this, e, t, n) === !0;
    }),
      (N.prototype.cork = function () {
        this._writableState.corked++;
      }),
      (N.prototype.uncork = function () {
        let e = this._writableState;
        e.corked && (e.corked--, e.writing || V(this, e));
      }),
      (N.prototype.setDefaultEncoding = function (e) {
        if ((typeof e == `string` && (e = l(e)), !m.isEncoding(e)))
          throw new D(e);
        return ((this._writableState.defaultEncoding = e), this);
      }));
    function F(e, t, n, r, i) {
      let a = t.objectMode ? 1 : n.length;
      t.length += a;
      let o = t.length < t.highWaterMark;
      return (
        o || (t.needDrain = !0),
        t.writing || t.corked || t.errored || !t.constructed
          ? (t.buffered.push({ chunk: n, encoding: r, callback: i }),
            t.allBuffers && r !== `buffer` && (t.allBuffers = !1),
            t.allNoop && i !== k && (t.allNoop = !1))
          : ((t.writelen = a),
            (t.writecb = i),
            (t.writing = !0),
            (t.sync = !0),
            e._write(n, r, t.onwrite),
            (t.sync = !1)),
        o && !t.errored && !t.destroyed
      );
    }
    function ee(e, t, n, r, i, a, o) {
      ((t.writelen = r),
        (t.writecb = o),
        (t.writing = !0),
        (t.sync = !0),
        t.destroyed
          ? t.onwrite(new C(`write`))
          : n
            ? e._writev(i, t.onwrite)
            : e._write(i, a, t.onwrite),
        (t.sync = !1));
    }
    function I(e, t, n, r) {
      (--t.pendingcb, r(n), B(t), O(e, n));
    }
    function L(e, t) {
      let r = e._writableState,
        i = r.sync,
        a = r.writecb;
      typeof a == `function`
        ? ((r.writing = !1),
          (r.writecb = null),
          (r.length -= r.writelen),
          (r.writelen = 0),
          t
            ? (t.stack,
              (r.errored ||= t),
              e._readableState &&
                !e._readableState.errored &&
                (e._readableState.errored = t),
              i ? n.nextTick(I, e, r, t, a) : I(e, r, t, a))
            : (r.buffered.length > r.bufferedIndex && V(e, r),
              i
                ? r.afterWriteTickInfo !== null && r.afterWriteTickInfo.cb === a
                  ? r.afterWriteTickInfo.count++
                  : ((r.afterWriteTickInfo = {
                      count: 1,
                      cb: a,
                      stream: e,
                      state: r,
                    }),
                    n.nextTick(R, r.afterWriteTickInfo))
                : z(e, r, 1, a)))
        : O(e, new x());
    }
    function R({ stream: e, state: t, count: n, cb: r }) {
      return ((t.afterWriteTickInfo = null), z(e, t, n, r));
    }
    function z(e, t, n, r) {
      for (
        !t.ending &&
        !e.destroyed &&
        t.length === 0 &&
        t.needDrain &&
        ((t.needDrain = !1), e.emit(`drain`));
        n-- > 0;
      )
        (t.pendingcb--, r());
      (t.destroyed && B(t), re(e, t));
    }
    function B(e) {
      if (e.writing) return;
      for (let t = e.bufferedIndex; t < e.buffered.length; ++t) {
        let { chunk: n, callback: r } = e.buffered[t],
          i = e.objectMode ? 1 : n.length;
        ((e.length -= i), r(e.errored ?? new C(`write`)));
      }
      let t = e[A].splice(0);
      for (let n = 0; n < t.length; n++) t[n](e.errored ?? new C(`end`));
      M(e);
    }
    function V(e, t) {
      if (t.corked || t.bufferProcessing || t.destroyed || !t.constructed)
        return;
      let { buffered: n, bufferedIndex: i, objectMode: a } = t,
        o = n.length - i;
      if (!o) return;
      let s = i;
      if (((t.bufferProcessing = !0), o > 1 && e._writev)) {
        t.pendingcb -= o - 1;
        let i = t.allNoop
            ? k
            : (e) => {
                for (let t = s; t < n.length; ++t) n[t].callback(e);
              },
          a = t.allNoop && s === 0 ? n : r(n, s);
        ((a.allBuffers = t.allBuffers), ee(e, t, !0, t.length, a, ``, i), M(t));
      } else {
        do {
          let { chunk: r, encoding: i, callback: o } = n[s];
          ((n[s++] = null), ee(e, t, !1, a ? 1 : r.length, r, i, o));
        } while (s < n.length && !t.writing);
        s === n.length
          ? M(t)
          : s > 256
            ? (n.splice(0, s), (t.bufferedIndex = 0))
            : (t.bufferedIndex = s);
      }
      t.bufferProcessing = !1;
    }
    ((N.prototype._write = function (e, t, n) {
      if (this._writev) this._writev([{ chunk: e, encoding: t }], n);
      else throw new b(`_write()`);
    }),
      (N.prototype._writev = null),
      (N.prototype.end = function (e, t, r) {
        let a = this._writableState,
          o;
        if (
          (typeof e == `function`
            ? ((r = e), (t = e = null))
            : typeof t == `function` && ((r = t), (t = null)),
          e != null)
        ) {
          let n = P(this, e, t);
          n instanceof i && (o = n);
        }
        return (
          a.corked && ((a.corked = 1), this.uncork()),
          o ||
            (!a.errored && !a.ending
              ? ((a.ending = !0), re(this, a, !0), (a.ended = !0))
              : a.finished
                ? (o = new w(`end`))
                : a.destroyed && (o = new C(`end`))),
          typeof r == `function` &&
            (o || a.finished ? n.nextTick(r, o) : a[A].push(r)),
          this
        );
      }));
    function te(e) {
      return (
        e.ending &&
        !e.destroyed &&
        e.constructed &&
        e.length === 0 &&
        !e.errored &&
        e.buffered.length === 0 &&
        !e.finished &&
        !e.writing &&
        !e.errorEmitted &&
        !e.closeEmitted
      );
    }
    function ne(e, t) {
      let r = !1;
      function i(i) {
        if (r) O(e, i ?? x());
        else if (((r = !0), t.pendingcb--, i)) {
          let n = t[A].splice(0);
          for (let e = 0; e < n.length; e++) n[e](i);
          O(e, i, t.sync);
        } else
          te(t) &&
            ((t.prefinished = !0),
            e.emit(`prefinish`),
            t.pendingcb++,
            n.nextTick(ie, e, t));
      }
      ((t.sync = !0), t.pendingcb++);
      try {
        e._final(i);
      } catch (e) {
        i(e);
      }
      t.sync = !1;
    }
    function H(e, t) {
      !t.prefinished &&
        !t.finalCalled &&
        (typeof e._final == `function` && !t.destroyed
          ? ((t.finalCalled = !0), ne(e, t))
          : ((t.prefinished = !0), e.emit(`prefinish`)));
    }
    function re(e, t, r) {
      te(t) &&
        (H(e, t),
        t.pendingcb === 0 &&
          (r
            ? (t.pendingcb++,
              n.nextTick(
                (e, t) => {
                  te(t) ? ie(e, t) : t.pendingcb--;
                },
                e,
                t,
              ))
            : te(t) && (t.pendingcb++, ie(e, t))));
    }
    function ie(e, t) {
      (t.pendingcb--, (t.finished = !0));
      let n = t[A].splice(0);
      for (let e = 0; e < n.length; e++) n[e]();
      if ((e.emit(`finish`), t.autoDestroy)) {
        let t = e._readableState;
        (!t || (t.autoDestroy && (t.endEmitted || t.readable === !1))) &&
          e.destroy();
      }
    }
    s(N.prototype, {
      closed: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.closed : !1;
        },
      },
      destroyed: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.destroyed : !1;
        },
        set(e) {
          this._writableState && (this._writableState.destroyed = e);
        },
      },
      writable: {
        __proto__: null,
        get() {
          let e = this._writableState;
          return (
            !!e &&
            e.writable !== !1 &&
            !e.destroyed &&
            !e.errored &&
            !e.ending &&
            !e.ended
          );
        },
        set(e) {
          this._writableState && (this._writableState.writable = !!e);
        },
      },
      writableFinished: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.finished : !1;
        },
      },
      writableObjectMode: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.objectMode : !1;
        },
      },
      writableBuffer: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.getBuffer();
        },
      },
      writableEnded: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.ending : !1;
        },
      },
      writableNeedDrain: {
        __proto__: null,
        get() {
          let e = this._writableState;
          return e ? !e.destroyed && !e.ending && e.needDrain : !1;
        },
      },
      writableHighWaterMark: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.highWaterMark;
        },
      },
      writableCorked: {
        __proto__: null,
        get() {
          return this._writableState ? this._writableState.corked : 0;
        },
      },
      writableLength: {
        __proto__: null,
        get() {
          return this._writableState && this._writableState.length;
        },
      },
      errored: {
        __proto__: null,
        enumerable: !1,
        get() {
          return this._writableState ? this._writableState.errored : null;
        },
      },
      writableAborted: {
        __proto__: null,
        enumerable: !1,
        get: function () {
          return !(
            this._writableState.writable === !1 ||
            (!this._writableState.destroyed && !this._writableState.errored) ||
            this._writableState.finished
          );
        },
      },
    });
    var ae = h.destroy;
    ((N.prototype.destroy = function (e, t) {
      let r = this._writableState;
      return (
        !r.destroyed &&
          (r.bufferedIndex < r.buffered.length || r[A].length) &&
          n.nextTick(B, r),
        ae.call(this, e, t),
        this
      );
    }),
      (N.prototype._undestroy = h.undestroy),
      (N.prototype._destroy = function (e, t) {
        t(e);
      }),
      (N.prototype[f.captureRejectionSymbol] = function (e) {
        this.destroy(e);
      }));
    var oe;
    function se() {
      return (oe === void 0 && (oe = {}), oe);
    }
    ((N.fromWeb = function (e, t) {
      return se().newStreamWritableFromWritableStream(e, t);
    }),
      (N.toWeb = function (e) {
        return se().newWritableStreamFromStreamWritable(e);
      }));
  }),
  EG = s((e, t) => {
    var n = pG(),
      r = require('buffer'),
      {
        isReadable: i,
        isWritable: a,
        isIterable: o,
        isNodeStream: s,
        isReadableNodeStream: c,
        isWritableNodeStream: l,
        isDuplexNodeStream: u,
        isReadableStream: d,
        isWritableStream: p,
      } = mG(),
      m = hG(),
      {
        AbortError: h,
        codes: { ERR_INVALID_ARG_TYPE: g, ERR_INVALID_RETURN_VALUE: _ },
      } = rW(),
      { destroyer: v } = gG(),
      y = eK(),
      b = wG(),
      x = TG(),
      { createDeferredPromise: S } = uG(),
      C = CG(),
      w = globalThis.Blob || r.Blob,
      T =
        w === void 0
          ? function (e) {
              return !1;
            }
          : function (e) {
              return e instanceof w;
            },
      E = globalThis.AbortController || (lG(), f(tG)).AbortController,
      { FunctionPrototypeCall: D } = tW(),
      O = class extends y {
        constructor(e) {
          (super(e),
            e?.readable === !1 &&
              ((this._readableState.readable = !1),
              (this._readableState.ended = !0),
              (this._readableState.endEmitted = !0)),
            e?.writable === !1 &&
              ((this._writableState.writable = !1),
              (this._writableState.ending = !0),
              (this._writableState.ended = !0),
              (this._writableState.finished = !0)));
        }
      };
    t.exports = function e(t, r) {
      if (u(t)) return t;
      if (c(t)) return A({ readable: t });
      if (l(t)) return A({ writable: t });
      if (s(t)) return A({ writable: !1, readable: !1 });
      if (d(t)) return A({ readable: b.fromWeb(t) });
      if (p(t)) return A({ writable: x.fromWeb(t) });
      if (typeof t == `function`) {
        let { value: e, write: i, final: a, destroy: s } = k(t);
        if (o(e))
          return C(O, e, { objectMode: !0, write: i, final: a, destroy: s });
        let c = e?.then;
        if (typeof c == `function`) {
          let t,
            r = D(
              c,
              e,
              (e) => {
                if (e != null) throw new _(`nully`, `body`, e);
              },
              (e) => {
                v(t, e);
              },
            );
          return (t = new O({
            objectMode: !0,
            readable: !1,
            write: i,
            final(e) {
              a(async () => {
                try {
                  (await r, n.nextTick(e, null));
                } catch (t) {
                  n.nextTick(e, t);
                }
              });
            },
            destroy: s,
          }));
        }
        throw new _(`Iterable, AsyncIterable or AsyncFunction`, r, e);
      }
      if (T(t)) return e(t.arrayBuffer());
      if (o(t)) return C(O, t, { objectMode: !0, writable: !1 });
      if (d(t?.readable) && p(t?.writable)) return O.fromWeb(t);
      if (typeof t?.writable == `object` || typeof t?.readable == `object`)
        return A({
          readable:
            t != null && t.readable
              ? c(t?.readable)
                ? t?.readable
                : e(t.readable)
              : void 0,
          writable:
            t != null && t.writable
              ? l(t?.writable)
                ? t?.writable
                : e(t.writable)
              : void 0,
        });
      let i = t?.then;
      if (typeof i == `function`) {
        let e;
        return (
          D(
            i,
            t,
            (t) => {
              (t != null && e.push(t), e.push(null));
            },
            (t) => {
              v(e, t);
            },
          ),
          (e = new O({ objectMode: !0, writable: !1, read() {} }))
        );
      }
      throw new g(
        r,
        [
          `Blob`,
          `ReadableStream`,
          `WritableStream`,
          `Stream`,
          `Iterable`,
          `AsyncIterable`,
          `Function`,
          `{ readable, writable } pair`,
          `Promise`,
        ],
        t,
      );
    };
    function k(e) {
      let { promise: t, resolve: r } = S(),
        i = new E(),
        a = i.signal;
      return {
        value: e(
          (async function* () {
            for (;;) {
              let e = t;
              t = null;
              let { chunk: i, done: o, cb: s } = await e;
              if ((n.nextTick(s), o)) return;
              if (a.aborted) throw new h(void 0, { cause: a.reason });
              (({ promise: t, resolve: r } = S()), yield i);
            }
          })(),
          { signal: a },
        ),
        write(e, t, n) {
          let i = r;
          ((r = null), i({ chunk: e, done: !1, cb: n }));
        },
        final(e) {
          let t = r;
          ((r = null), t({ done: !0, cb: e }));
        },
        destroy(e, t) {
          (i.abort(), t(e));
        },
      };
    }
    function A(e) {
      let t =
          e.readable && typeof e.readable.read != `function`
            ? b.wrap(e.readable)
            : e.readable,
        n = e.writable,
        r = !!i(t),
        o = !!a(n),
        s,
        c,
        l,
        u,
        d;
      function f(e) {
        let t = u;
        ((u = null), t ? t(e) : e && d.destroy(e));
      }
      return (
        (d = new O({
          readableObjectMode: !!(t != null && t.readableObjectMode),
          writableObjectMode: !!(n != null && n.writableObjectMode),
          readable: r,
          writable: o,
        })),
        o &&
          (m(n, (e) => {
            ((o = !1), e && v(t, e), f(e));
          }),
          (d._write = function (e, t, r) {
            n.write(e, t) ? r() : (s = r);
          }),
          (d._final = function (e) {
            (n.end(), (c = e));
          }),
          n.on(`drain`, function () {
            if (s) {
              let e = s;
              ((s = null), e());
            }
          }),
          n.on(`finish`, function () {
            if (c) {
              let e = c;
              ((c = null), e());
            }
          })),
        r &&
          (m(t, (e) => {
            ((r = !1), e && v(t, e), f(e));
          }),
          t.on(`readable`, function () {
            if (l) {
              let e = l;
              ((l = null), e());
            }
          }),
          t.on(`end`, function () {
            d.push(null);
          }),
          (d._read = function () {
            for (;;) {
              let e = t.read();
              if (e === null) {
                l = d._read;
                return;
              }
              if (!d.push(e)) return;
            }
          })),
        (d._destroy = function (e, r) {
          (!e && u !== null && (e = new h()),
            (l = null),
            (s = null),
            (c = null),
            u === null ? r(e) : ((u = r), v(n, e), v(t, e)));
        }),
        d
      );
    }
  }),
  eK = s((e, t) => {
    var {
      ObjectDefineProperties: n,
      ObjectGetOwnPropertyDescriptor: r,
      ObjectKeys: i,
      ObjectSetPrototypeOf: a,
    } = tW();
    t.exports = c;
    var o = wG(),
      s = TG();
    (a(c.prototype, o.prototype), a(c, o));
    {
      let e = i(s.prototype);
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        c.prototype[n] || (c.prototype[n] = s.prototype[n]);
      }
    }
    function c(e) {
      if (!(this instanceof c)) return new c(e);
      (o.call(this, e),
        s.call(this, e),
        e
          ? ((this.allowHalfOpen = e.allowHalfOpen !== !1),
            e.readable === !1 &&
              ((this._readableState.readable = !1),
              (this._readableState.ended = !0),
              (this._readableState.endEmitted = !0)),
            e.writable === !1 &&
              ((this._writableState.writable = !1),
              (this._writableState.ending = !0),
              (this._writableState.ended = !0),
              (this._writableState.finished = !0)))
          : (this.allowHalfOpen = !0));
    }
    n(c.prototype, {
      writable: { __proto__: null, ...r(s.prototype, `writable`) },
      writableHighWaterMark: {
        __proto__: null,
        ...r(s.prototype, `writableHighWaterMark`),
      },
      writableObjectMode: {
        __proto__: null,
        ...r(s.prototype, `writableObjectMode`),
      },
      writableBuffer: { __proto__: null, ...r(s.prototype, `writableBuffer`) },
      writableLength: { __proto__: null, ...r(s.prototype, `writableLength`) },
      writableFinished: {
        __proto__: null,
        ...r(s.prototype, `writableFinished`),
      },
      writableCorked: { __proto__: null, ...r(s.prototype, `writableCorked`) },
      writableEnded: { __proto__: null, ...r(s.prototype, `writableEnded`) },
      writableNeedDrain: {
        __proto__: null,
        ...r(s.prototype, `writableNeedDrain`),
      },
      destroyed: {
        __proto__: null,
        get() {
          return this._readableState === void 0 ||
            this._writableState === void 0
            ? !1
            : this._readableState.destroyed && this._writableState.destroyed;
        },
        set(e) {
          this._readableState &&
            this._writableState &&
            ((this._readableState.destroyed = e),
            (this._writableState.destroyed = e));
        },
      },
    });
    var l;
    function u() {
      return (l === void 0 && (l = {}), l);
    }
    ((c.fromWeb = function (e, t) {
      return u().newStreamDuplexFromReadableWritablePair(e, t);
    }),
      (c.toWeb = function (e) {
        return u().newReadableWritablePairFromDuplex(e);
      }));
    var d;
    c.from = function (e) {
      return ((d ||= EG()), d(e, `body`));
    };
  }),
  tK = s((e, t) => {
    var { ObjectSetPrototypeOf: n, Symbol: r } = tW();
    t.exports = c;
    var { ERR_METHOD_NOT_IMPLEMENTED: i } = rW().codes,
      a = eK(),
      { getHighWaterMark: o } = bG();
    (n(c.prototype, a.prototype), n(c, a));
    var s = r(`kCallback`);
    function c(e) {
      if (!(this instanceof c)) return new c(e);
      let t = e ? o(this, e, `readableHighWaterMark`, !0) : null;
      (t === 0 &&
        (e = {
          ...e,
          highWaterMark: null,
          readableHighWaterMark: t,
          writableHighWaterMark: e.writableHighWaterMark || 0,
        }),
        a.call(this, e),
        (this._readableState.sync = !1),
        (this[s] = null),
        e &&
          (typeof e.transform == `function` && (this._transform = e.transform),
          typeof e.flush == `function` && (this._flush = e.flush)),
        this.on(`prefinish`, u));
    }
    function l(e) {
      typeof this._flush == `function` && !this.destroyed
        ? this._flush((t, n) => {
            t
              ? e
                ? e(t)
                : this.destroy(t)
              : (n != null && this.push(n), this.push(null), e && e());
          })
        : (this.push(null), e && e());
    }
    function u() {
      this._final !== l && l.call(this);
    }
    ((c.prototype._final = l),
      (c.prototype._transform = function (e, t, n) {
        throw new i(`_transform()`);
      }),
      (c.prototype._write = function (e, t, n) {
        let r = this._readableState,
          i = this._writableState,
          a = r.length;
        this._transform(e, t, (e, t) => {
          e
            ? n(e)
            : (t != null && this.push(t),
              i.ended || a === r.length || r.length < r.highWaterMark
                ? n()
                : (this[s] = n));
        });
      }),
      (c.prototype._read = function () {
        if (this[s]) {
          let e = this[s];
          ((this[s] = null), e());
        }
      }));
  }),
  nK = s((e, t) => {
    var { ObjectSetPrototypeOf: n } = tW();
    t.exports = i;
    var r = tK();
    (n(i.prototype, r.prototype), n(i, r));
    function i(e) {
      if (!(this instanceof i)) return new i(e);
      r.call(this, e);
    }
    i.prototype._transform = function (e, t, n) {
      n(null, e);
    };
  }),
  rK = s((e, t) => {
    var n = pG(),
      {
        ArrayIsArray: r,
        Promise: i,
        SymbolAsyncIterator: a,
        SymbolDispose: o,
      } = tW(),
      s = hG(),
      { once: c } = uG(),
      l = gG(),
      u = eK(),
      {
        aggregateTwoErrors: d,
        codes: {
          ERR_INVALID_ARG_TYPE: p,
          ERR_INVALID_RETURN_VALUE: m,
          ERR_MISSING_ARGS: h,
          ERR_STREAM_DESTROYED: g,
          ERR_STREAM_PREMATURE_CLOSE: _,
        },
        AbortError: v,
      } = rW(),
      { validateFunction: y, validateAbortSignal: b } = dG(),
      {
        isIterable: x,
        isReadable: S,
        isReadableNodeStream: C,
        isNodeStream: w,
        isTransformStream: T,
        isWebStream: E,
        isReadableStream: D,
        isReadableFinished: O,
      } = mG(),
      k = globalThis.AbortController || (lG(), f(tG)).AbortController,
      A,
      j,
      M;
    function N(e, t, n) {
      let r = !1;
      return (
        e.on(`close`, () => {
          r = !0;
        }),
        {
          destroy: (t) => {
            r || ((r = !0), l.destroyer(e, t || new g(`pipe`)));
          },
          cleanup: s(e, { readable: t, writable: n }, (e) => {
            r = !e;
          }),
        }
      );
    }
    function P(e) {
      return (y(e[e.length - 1], `streams[stream.length - 1]`), e.pop());
    }
    function F(e) {
      if (x(e)) return e;
      if (C(e)) return ee(e);
      throw new p(`val`, [`Readable`, `Iterable`, `AsyncIterable`], e);
    }
    async function* ee(e) {
      yield* (j ||= wG()).prototype[a].call(e);
    }
    async function I(e, t, n, { end: r }) {
      let a,
        o = null,
        c = (e) => {
          if ((e && (a = e), o)) {
            let e = o;
            ((o = null), e());
          }
        },
        l = () =>
          new i((e, t) => {
            a
              ? t(a)
              : (o = () => {
                  a ? t(a) : e();
                });
          });
      t.on(`drain`, c);
      let u = s(t, { readable: !1 }, c);
      try {
        t.writableNeedDrain && (await l());
        for await (let n of e) t.write(n) || (await l());
        (r && (t.end(), await l()), n());
      } catch (e) {
        n(a === e ? e : d(a, e));
      } finally {
        (u(), t.off(`drain`, c));
      }
    }
    async function L(e, t, n, { end: r }) {
      T(t) && (t = t.writable);
      let i = t.getWriter();
      try {
        for await (let t of e) (await i.ready, i.write(t).catch(() => {}));
        (await i.ready, r && (await i.close()), n());
      } catch (e) {
        try {
          (await i.abort(e), n(e));
        } catch (e) {
          n(e);
        }
      }
    }
    function R(e, t, i) {
      if ((e.length === 1 && r(e[0]) && (e = e[0]), e.length < 2))
        throw new h(`streams`);
      let a = new k(),
        s = a.signal,
        c = i?.signal,
        l = [];
      b(c, `options.signal`);
      function d() {
        ee(new v());
      }
      M ||= uG().addAbortListener;
      let f;
      c && (f = M(c, d));
      let g,
        _,
        y = [],
        O = 0,
        j;
      function P(e) {
        ee(e, --O === 0);
      }
      function ee(e, r) {
        var i;
        if (
          (e && (!g || g.code === `ERR_STREAM_PREMATURE_CLOSE`) && (g = e),
          g || r)
        ) {
          for (; y.length;) y.shift()(g);
          ((i = f) == null || i[o](),
            a.abort(),
            r && (g || l.forEach((e) => e()), n.nextTick(t, g, _)));
        }
      }
      for (let t = 0; t < e.length; t++) {
        let r = e[t],
          a = t < e.length - 1,
          o = t > 0,
          c = a || i?.end !== !1,
          d = t === e.length - 1;
        if (w(r)) {
          if (c) {
            let { destroy: e, cleanup: t } = N(r, a, o);
            (y.push(e), S(r) && d && l.push(t));
          }
          function R(e) {
            e &&
              e.name !== `AbortError` &&
              e.code !== `ERR_STREAM_PREMATURE_CLOSE` &&
              P(e);
          }
          (r.on(`error`, R),
            S(r) &&
              d &&
              l.push(() => {
                r.removeListener(`error`, R);
              }));
        }
        if (t === 0) {
          if (typeof r == `function`) {
            if (((j = r({ signal: s })), !x(j)))
              throw new m(`Iterable, AsyncIterable or Stream`, `source`, j);
          } else j = x(r) || C(r) || T(r) ? r : u.from(r);
        } else if (typeof r == `function`) {
          if (
            ((j = T(j) ? F(j?.readable) : F(j)), (j = r(j, { signal: s })), a)
          ) {
            if (!x(j, !0))
              throw new m(`AsyncIterable`, `transform[${t - 1}]`, j);
          } else {
            A ||= nK();
            let e = new A({ objectMode: !0 }),
              t = j?.then;
            if (typeof t == `function`)
              (O++,
                t.call(
                  j,
                  (t) => {
                    ((_ = t),
                      t != null && e.write(t),
                      c && e.end(),
                      n.nextTick(P));
                  },
                  (t) => {
                    (e.destroy(t), n.nextTick(P, t));
                  },
                ));
            else if (x(j, !0)) (O++, I(j, e, P, { end: c }));
            else if (D(j) || T(j)) {
              let t = j.readable || j;
              (O++, I(t, e, P, { end: c }));
            } else throw new m(`AsyncIterable or Promise`, `destination`, j);
            j = e;
            let { destroy: r, cleanup: i } = N(j, !1, !0);
            (y.push(r), d && l.push(i));
          }
        } else if (w(r)) {
          if (C(j)) {
            O += 2;
            let e = z(j, r, P, { end: c });
            S(r) && d && l.push(e);
          } else if (T(j) || D(j)) {
            let e = j.readable || j;
            (O++, I(e, r, P, { end: c }));
          } else if (x(j)) (O++, I(j, r, P, { end: c }));
          else
            throw new p(
              `val`,
              [
                `Readable`,
                `Iterable`,
                `AsyncIterable`,
                `ReadableStream`,
                `TransformStream`,
              ],
              j,
            );
          j = r;
        } else if (E(r)) {
          if (C(j)) (O++, L(F(j), r, P, { end: c }));
          else if (D(j) || x(j)) (O++, L(j, r, P, { end: c }));
          else if (T(j)) (O++, L(j.readable, r, P, { end: c }));
          else
            throw new p(
              `val`,
              [
                `Readable`,
                `Iterable`,
                `AsyncIterable`,
                `ReadableStream`,
                `TransformStream`,
              ],
              j,
            );
          j = r;
        } else j = u.from(r);
      }
      return (
        ((s != null && s.aborted) || (c != null && c.aborted)) && n.nextTick(d),
        j
      );
    }
    function z(e, t, r, { end: i }) {
      let a = !1;
      if (
        (t.on(`close`, () => {
          a || r(new _());
        }),
        e.pipe(t, { end: !1 }),
        i)
      ) {
        function o() {
          ((a = !0), t.end());
        }
        O(e) ? n.nextTick(o) : e.once(`end`, o);
      } else r();
      return (
        s(e, { readable: !0, writable: !1 }, (t) => {
          let n = e._readableState;
          t &&
          t.code === `ERR_STREAM_PREMATURE_CLOSE` &&
          n &&
          n.ended &&
          !n.errored &&
          !n.errorEmitted
            ? e.once(`end`, r).once(`error`, r)
            : r(t);
        }),
        s(t, { readable: !1, writable: !0 }, r)
      );
    }
    t.exports = {
      pipelineImpl: R,
      pipeline: function (...e) {
        return R(e, c(P(e)));
      },
    };
  }),
  iK = s((e, t) => {
    var { pipeline: n } = rK(),
      r = eK(),
      { destroyer: i } = gG(),
      {
        isNodeStream: a,
        isReadable: o,
        isWritable: s,
        isWebStream: c,
        isTransformStream: l,
        isWritableStream: u,
        isReadableStream: d,
      } = mG(),
      {
        AbortError: f,
        codes: { ERR_INVALID_ARG_VALUE: p, ERR_MISSING_ARGS: m },
      } = rW(),
      h = hG();
    t.exports = function (...e) {
      if (e.length === 0) throw new m(`streams`);
      if (e.length === 1) return r.from(e[0]);
      let t = [...e];
      if (
        (typeof e[0] == `function` && (e[0] = r.from(e[0])),
        typeof e[e.length - 1] == `function`)
      ) {
        let t = e.length - 1;
        e[t] = r.from(e[t]);
      }
      for (let n = 0; n < e.length; ++n)
        if (a(e[n]) || c(e[n])) {
          if (n < e.length - 1 && !(o(e[n]) || d(e[n]) || l(e[n])))
            throw new p(`streams[${n}]`, t[n], `must be readable`);
          if (n > 0 && !(s(e[n]) || u(e[n]) || l(e[n])))
            throw new p(`streams[${n}]`, t[n], `must be writable`);
        }
      let g,
        _,
        v,
        y,
        b,
        x = e[0],
        S = n(e, function (e) {
          let t = y;
          ((y = null), t ? t(e) : e ? b.destroy(e) : !w && !C && b.destroy());
        }),
        C = !!(s(x) || u(x) || l(x)),
        w = !!(o(S) || d(S) || l(S));
      if (
        ((b = new r({
          writableObjectMode: !!(x != null && x.writableObjectMode),
          readableObjectMode: !!(S != null && S.readableObjectMode),
          writable: C,
          readable: w,
        })),
        C)
      ) {
        if (a(x))
          ((b._write = function (e, t, n) {
            x.write(e, t) ? n() : (g = n);
          }),
            (b._final = function (e) {
              (x.end(), (_ = e));
            }),
            x.on(`drain`, function () {
              if (g) {
                let e = g;
                ((g = null), e());
              }
            }));
        else if (c(x)) {
          let e = (l(x) ? x.writable : x).getWriter();
          ((b._write = async function (t, n, r) {
            try {
              (await e.ready, e.write(t).catch(() => {}), r());
            } catch (e) {
              r(e);
            }
          }),
            (b._final = async function (t) {
              try {
                (await e.ready, e.close().catch(() => {}), (_ = t));
              } catch (e) {
                t(e);
              }
            }));
        }
        h(l(S) ? S.readable : S, () => {
          if (_) {
            let e = _;
            ((_ = null), e());
          }
        });
      }
      if (w) {
        if (a(S))
          (S.on(`readable`, function () {
            if (v) {
              let e = v;
              ((v = null), e());
            }
          }),
            S.on(`end`, function () {
              b.push(null);
            }),
            (b._read = function () {
              for (;;) {
                let e = S.read();
                if (e === null) {
                  v = b._read;
                  return;
                }
                if (!b.push(e)) return;
              }
            }));
        else if (c(S)) {
          let e = (l(S) ? S.readable : S).getReader();
          b._read = async function () {
            for (;;)
              try {
                let { value: t, done: n } = await e.read();
                if (!b.push(t)) return;
                if (n) {
                  b.push(null);
                  return;
                }
              } catch {
                return;
              }
          };
        }
      }
      return (
        (b._destroy = function (e, t) {
          (!e && y !== null && (e = new f()),
            (v = null),
            (g = null),
            (_ = null),
            y === null ? t(e) : ((y = t), a(S) && i(S, e)));
        }),
        b
      );
    };
  }),
  aK = s((e, t) => {
    var n = globalThis.AbortController || (lG(), f(tG)).AbortController,
      {
        codes: {
          ERR_INVALID_ARG_VALUE: r,
          ERR_INVALID_ARG_TYPE: i,
          ERR_MISSING_ARGS: a,
          ERR_OUT_OF_RANGE: o,
        },
        AbortError: s,
      } = rW(),
      { validateAbortSignal: c, validateInteger: l, validateObject: u } = dG(),
      d = tW().Symbol(`kWeak`),
      p = tW().Symbol(`kResistStopPropagation`),
      { finished: m } = hG(),
      h = iK(),
      { addAbortSignalNoValidate: g } = vG(),
      { isWritable: _, isNodeStream: v } = mG(),
      { deprecate: y } = uG(),
      {
        ArrayPrototypePush: b,
        Boolean: x,
        MathFloor: S,
        Number: C,
        NumberIsNaN: w,
        Promise: T,
        PromiseReject: E,
        PromiseResolve: D,
        PromisePrototypeThen: O,
        Symbol: k,
      } = tW(),
      A = k(`kEmpty`),
      j = k(`kEof`);
    function M(e, t) {
      if (typeof e != `function`)
        throw new i(`fn`, [`Function`, `AsyncFunction`], e);
      (t != null && u(t, `options`),
        t?.signal != null && c(t.signal, `options.signal`));
      let n = 1;
      t?.concurrency != null && (n = S(t.concurrency));
      let r = n - 1;
      return (
        t?.highWaterMark != null && (r = S(t.highWaterMark)),
        l(n, `options.concurrency`, 1),
        l(r, `options.highWaterMark`, 0),
        (r += n),
        async function* () {
          let i = uG().AbortSignalAny([t?.signal].filter(x)),
            a = this,
            o = [],
            c = { signal: i },
            l,
            u,
            d = !1,
            f = 0;
          function p() {
            ((d = !0), m());
          }
          function m() {
            (--f, h());
          }
          function h() {
            u && !d && f < n && o.length < r && (u(), (u = null));
          }
          (async function () {
            try {
              for await (let t of a) {
                if (d) return;
                if (i.aborted) throw new s();
                try {
                  if ((t = e(t, c)) === A) continue;
                  t = D(t);
                } catch (e) {
                  t = E(e);
                }
                ((f += 1),
                  O(t, m, p),
                  o.push(t),
                  (l &&= (l(), null)),
                  !d &&
                    (o.length >= r || f >= n) &&
                    (await new T((e) => {
                      u = e;
                    })));
              }
              o.push(j);
            } catch (e) {
              let t = E(e);
              (O(t, m, p), o.push(t));
            } finally {
              ((d = !0), (l &&= (l(), null)));
            }
          })();
          try {
            for (;;) {
              for (; o.length > 0;) {
                let e = await o[0];
                if (e === j) return;
                if (i.aborted) throw new s();
                (e !== A && (yield e), o.shift(), h());
              }
              await new T((e) => {
                l = e;
              });
            }
          } finally {
            ((d = !0), (u &&= (u(), null)));
          }
        }.call(this)
      );
    }
    async function N(e, t = void 0) {
      for await (let n of P.call(this, e, t)) return !0;
      return !1;
    }
    function P(e, t) {
      if (typeof e != `function`)
        throw new i(`fn`, [`Function`, `AsyncFunction`], e);
      return M.call(
        this,
        async function (t, n) {
          return (await e(t, n)) ? t : A;
        },
        t,
      );
    }
    var F = class extends a {
      constructor() {
        (super(`reduce`),
          (this.message = `Reduce of an empty stream requires an initial value`));
      }
    };
    function ee(e) {
      if (((e = C(e)), w(e))) return 0;
      if (e < 0) throw new o(`number`, `>= 0`, e);
      return e;
    }
    ((t.exports.streamReturningOperators = {
      asIndexedPairs: y(function (e = void 0) {
        return (
          e != null && u(e, `options`),
          e?.signal != null && c(e.signal, `options.signal`),
          async function* () {
            let t = 0;
            for await (let r of this) {
              var n;
              if (e != null && (n = e.signal) != null && n.aborted)
                throw new s({ cause: e.signal.reason });
              yield [t++, r];
            }
          }.call(this)
        );
      }, `readable.asIndexedPairs will be removed in a future version.`),
      drop: function (e, t = void 0) {
        return (
          t != null && u(t, `options`),
          t?.signal != null && c(t.signal, `options.signal`),
          (e = ee(e)),
          async function* () {
            var n;
            if (t != null && (n = t.signal) != null && n.aborted) throw new s();
            for await (let n of this) {
              var r;
              if (t != null && (r = t.signal) != null && r.aborted)
                throw new s();
              e-- <= 0 && (yield n);
            }
          }.call(this)
        );
      },
      filter: P,
      flatMap: function (e, t) {
        let n = M.call(this, e, t);
        return async function* () {
          for await (let e of n) yield* e;
        }.call(this);
      },
      map: M,
      take: function (e, t = void 0) {
        return (
          t != null && u(t, `options`),
          t?.signal != null && c(t.signal, `options.signal`),
          (e = ee(e)),
          async function* () {
            var n;
            if (t != null && (n = t.signal) != null && n.aborted) throw new s();
            for await (let n of this) {
              var r;
              if (t != null && (r = t.signal) != null && r.aborted)
                throw new s();
              if ((e-- > 0 && (yield n), e <= 0)) return;
            }
          }.call(this)
        );
      },
      compose: function (e, t) {
        if (
          (t != null && u(t, `options`),
          t?.signal != null && c(t.signal, `options.signal`),
          v(e) && !_(e))
        )
          throw new r(`stream`, e, `must be writable`);
        let n = h(this, e);
        return (t != null && t.signal && g(t.signal, n), n);
      },
    }),
      (t.exports.promiseReturningOperators = {
        every: async function (e, t = void 0) {
          if (typeof e != `function`)
            throw new i(`fn`, [`Function`, `AsyncFunction`], e);
          return !(await N.call(this, async (...t) => !(await e(...t)), t));
        },
        forEach: async function (e, t) {
          if (typeof e != `function`)
            throw new i(`fn`, [`Function`, `AsyncFunction`], e);
          async function n(t, n) {
            return (await e(t, n), A);
          }
          for await (let e of M.call(this, n, t));
        },
        reduce: async function (e, t, r) {
          var a;
          if (typeof e != `function`)
            throw new i(`reducer`, [`Function`, `AsyncFunction`], e);
          (r != null && u(r, `options`),
            r?.signal != null && c(r.signal, `options.signal`));
          let o = arguments.length > 1;
          if (r != null && (a = r.signal) != null && a.aborted) {
            let e = new s(void 0, { cause: r.signal.reason });
            throw (this.once(`error`, () => {}), await m(this.destroy(e)), e);
          }
          let l = new n(),
            f = l.signal;
          if (r != null && r.signal) {
            let e = { once: !0, [d]: this, [p]: !0 };
            r.signal.addEventListener(`abort`, () => l.abort(), e);
          }
          let h = !1;
          try {
            for await (let n of this) {
              var g;
              if (((h = !0), r != null && (g = r.signal) != null && g.aborted))
                throw new s();
              o ? (t = await e(t, n, { signal: f })) : ((t = n), (o = !0));
            }
            if (!h && !o) throw new F();
          } finally {
            l.abort();
          }
          return t;
        },
        toArray: async function (e) {
          (e != null && u(e, `options`),
            e?.signal != null && c(e.signal, `options.signal`));
          let t = [];
          for await (let r of this) {
            var n;
            if (e != null && (n = e.signal) != null && n.aborted)
              throw new s(void 0, { cause: e.signal.reason });
            b(t, r);
          }
          return t;
        },
        some: N,
        find: async function (e, t) {
          for await (let n of P.call(this, e, t)) return n;
        },
      }));
  }),
  oK = s((e, t) => {
    var { ArrayPrototypePop: n, Promise: r } = tW(),
      { isIterable: i, isNodeStream: a, isWebStream: o } = mG(),
      { pipelineImpl: s } = rK(),
      { finished: c } = hG();
    (sK(),
      (t.exports = {
        finished: c,
        pipeline: function (...e) {
          return new r((t, r) => {
            let c,
              l,
              u = e[e.length - 1];
            if (u && typeof u == `object` && !a(u) && !i(u) && !o(u)) {
              let t = n(e);
              ((c = t.signal), (l = t.end));
            }
            s(
              e,
              (e, n) => {
                e ? r(e) : t(n);
              },
              { signal: c, end: l },
            );
          });
        },
      }));
  }),
  sK = s((e, t) => {
    var { Buffer: n } = require('buffer'),
      { ObjectDefineProperty: r, ObjectKeys: i, ReflectApply: a } = tW(),
      {
        promisify: { custom: o },
      } = uG(),
      { streamReturningOperators: s, promiseReturningOperators: c } = aK(),
      {
        codes: { ERR_ILLEGAL_CONSTRUCTOR: l },
      } = rW(),
      u = iK(),
      { setDefaultHighWaterMark: d, getDefaultHighWaterMark: f } = bG(),
      { pipeline: p } = rK(),
      { destroyer: m } = gG(),
      h = hG(),
      g = oK(),
      _ = mG(),
      v = (t.exports = _G().Stream);
    ((v.isDestroyed = _.isDestroyed),
      (v.isDisturbed = _.isDisturbed),
      (v.isErrored = _.isErrored),
      (v.isReadable = _.isReadable),
      (v.isWritable = _.isWritable),
      (v.Readable = wG()));
    for (let e of i(s)) {
      let t = s[e];
      function y(...e) {
        if (new.target) throw l();
        return v.Readable.from(a(t, this, e));
      }
      (r(y, `name`, { __proto__: null, value: t.name }),
        r(y, `length`, { __proto__: null, value: t.length }),
        r(v.Readable.prototype, e, {
          __proto__: null,
          value: y,
          enumerable: !1,
          configurable: !0,
          writable: !0,
        }));
    }
    for (let e of i(c)) {
      let t = c[e];
      function n(...e) {
        if (new.target) throw l();
        return a(t, this, e);
      }
      (r(n, `name`, { __proto__: null, value: t.name }),
        r(n, `length`, { __proto__: null, value: t.length }),
        r(v.Readable.prototype, e, {
          __proto__: null,
          value: n,
          enumerable: !1,
          configurable: !0,
          writable: !0,
        }));
    }
    ((v.Writable = TG()),
      (v.Duplex = eK()),
      (v.Transform = tK()),
      (v.PassThrough = nK()),
      (v.pipeline = p));
    var { addAbortSignal: b } = vG();
    ((v.addAbortSignal = b),
      (v.finished = h),
      (v.destroy = m),
      (v.compose = u),
      (v.setDefaultHighWaterMark = d),
      (v.getDefaultHighWaterMark = f),
      r(v, `promises`, {
        __proto__: null,
        configurable: !0,
        enumerable: !0,
        get() {
          return g;
        },
      }),
      r(p, o, {
        __proto__: null,
        enumerable: !0,
        get() {
          return g.pipeline;
        },
      }),
      r(h, o, {
        __proto__: null,
        enumerable: !0,
        get() {
          return g.finished;
        },
      }),
      (v.Stream = v),
      (v._isUint8Array = function (e) {
        return e instanceof Uint8Array;
      }),
      (v._uint8ArrayToBuffer = function (e) {
        return n.from(e.buffer, e.byteOffset, e.byteLength);
      }));
  }),
  cK = s((e, t) => {
    var n = require('stream');
    if (n && process.env.READABLE_STREAM === `disable`) {
      let e = n.promises;
      ((t.exports._uint8ArrayToBuffer = n._uint8ArrayToBuffer),
        (t.exports._isUint8Array = n._isUint8Array),
        (t.exports.isDisturbed = n.isDisturbed),
        (t.exports.isErrored = n.isErrored),
        (t.exports.isReadable = n.isReadable),
        (t.exports.Readable = n.Readable),
        (t.exports.Writable = n.Writable),
        (t.exports.Duplex = n.Duplex),
        (t.exports.Transform = n.Transform),
        (t.exports.PassThrough = n.PassThrough),
        (t.exports.addAbortSignal = n.addAbortSignal),
        (t.exports.finished = n.finished),
        (t.exports.destroy = n.destroy),
        (t.exports.pipeline = n.pipeline),
        (t.exports.compose = n.compose),
        Object.defineProperty(n, 'promises', {
          configurable: !0,
          enumerable: !0,
          get() {
            return e;
          },
        }),
        (t.exports.Stream = n.Stream));
    } else {
      let e = sK(),
        n = oK(),
        r = e.Readable.destroy;
      ((t.exports = e.Readable),
        (t.exports._uint8ArrayToBuffer = e._uint8ArrayToBuffer),
        (t.exports._isUint8Array = e._isUint8Array),
        (t.exports.isDisturbed = e.isDisturbed),
        (t.exports.isErrored = e.isErrored),
        (t.exports.isReadable = e.isReadable),
        (t.exports.Readable = e.Readable),
        (t.exports.Writable = e.Writable),
        (t.exports.Duplex = e.Duplex),
        (t.exports.Transform = e.Transform),
        (t.exports.PassThrough = e.PassThrough),
        (t.exports.addAbortSignal = e.addAbortSignal),
        (t.exports.finished = e.finished),
        (t.exports.destroy = e.destroy),
        (t.exports.destroy = r),
        (t.exports.pipeline = e.pipeline),
        (t.exports.compose = e.compose),
        Object.defineProperty(e, 'promises', {
          configurable: !0,
          enumerable: !0,
          get() {
            return n;
          },
        }),
        (t.exports.Stream = e.Stream));
    }
    t.exports.default = t.exports;
  }),
  lK = u(
    s((e, t) => {
      t.exports = function (e, t) {
        if (typeof e != `string`)
          throw TypeError(`expected path to be a string`);
        if (e === `\\` || e === `/`) return `/`;
        var n = e.length;
        if (n <= 1) return e;
        var r = ``;
        if (n > 4 && e[3] === `\\`) {
          var i = e[2];
          (i === `?` || i === `.`) &&
            e.slice(0, 2) === `\\\\` &&
            ((e = e.slice(2)), (r = `//`));
        }
        var a = e.split(/[/\\]+/);
        return (t !== !1 && a[a.length - 1] === `` && a.pop(), r + a.join(`/`));
      };
    })(),
    1,
  ),
  uK = cK();
function dK(e) {
  return (
    (e ||= new Date()),
    (e =
      e instanceof Date ? e : typeof e == `string` ? new Date(e) : new Date())
  );
}
function fK(e) {
  return e === null
    ? Buffer.alloc(0)
    : typeof e == `string`
      ? Buffer.from(e)
      : yI(e, { canOpen: !1 })
        ? e.pipe(new uK.PassThrough())
        : e;
}
function pK(e) {
  return (0, lK.default)(e, !1)
    .replace(/^\w+:/, ``)
    .replace(/^(\.\.\/|\/)+/, ``);
}
function mK(e) {
  return e.slice(-1) === `/` ? e : e + `/`;
}
var { ReaddirGlob: hK } = aH,
  gK = process.platform === `win32`,
  _K = class extends uK.Transform {
    _supportsDirectory = !1;
    _supportsSymlink = !1;
    constructor(e) {
      ((e = { highWaterMark: 1048576, statConcurrency: 4, ...e }),
        super(e),
        (this.options = e),
        (this._format = !1),
        (this._module = !1),
        (this._pending = 0),
        (this._pointer = 0),
        (this._entriesCount = 0),
        (this._entriesProcessedCount = 0),
        (this._fsEntriesTotalBytes = 0),
        (this._fsEntriesProcessedBytes = 0),
        (this._queue = wU(this._onQueueTask.bind(this), 1)),
        this._queue.drain(this._onQueueDrain.bind(this)),
        (this._statQueue = wU(
          this._onStatQueueTask.bind(this),
          e.statConcurrency,
        )),
        this._statQueue.drain(this._onQueueDrain.bind(this)),
        (this._state = {
          aborted: !1,
          finalize: !1,
          finalizing: !1,
          finalized: !1,
          modulePiped: !1,
        }),
        (this._streams = []));
    }
    _abort() {
      ((this._state.aborted = !0),
        this._queue.kill(),
        this._statQueue.kill(),
        this._queue.idle() && this._shutdown());
    }
    _append(e, t) {
      t ||= {};
      let n = { source: null, filepath: e };
      (t.name || (t.name = e),
        (t.sourcePath = e),
        (n.data = t),
        this._entriesCount++,
        t.stats && t.stats instanceof E.Stats
          ? (n = this._updateQueueTaskWithStats(n, t.stats)) &&
            (t.stats.size && (this._fsEntriesTotalBytes += t.stats.size),
            this._queue.push(n))
          : this._statQueue.push(n));
    }
    _finalize() {
      this._state.finalizing ||
        this._state.finalized ||
        this._state.aborted ||
        ((this._state.finalizing = !0),
        this._moduleFinalize(),
        (this._state.finalizing = !1),
        (this._state.finalized = !0));
    }
    _maybeFinalize() {
      return this._state.finalizing ||
        this._state.finalized ||
        this._state.aborted
        ? !1
        : this._state.finalize &&
            this._pending === 0 &&
            this._queue.idle() &&
            this._statQueue.idle()
          ? (this._finalize(), !0)
          : !1;
    }
    _moduleAppend(e, t, n) {
      this._state.aborted
        ? n()
        : this._module.append(
            e,
            t,
            function (e) {
              ((this._task = null),
                this._state.aborted
                  ? this._shutdown()
                  : e
                    ? (this.emit(`error`, e), setImmediate(n))
                    : (this.emit(`entry`, t),
                      this._entriesProcessedCount++,
                      t.stats &&
                        t.stats.size &&
                        (this._fsEntriesProcessedBytes += t.stats.size),
                      this.emit(`progress`, {
                        entries: {
                          total: this._entriesCount,
                          processed: this._entriesProcessedCount,
                        },
                        fs: {
                          totalBytes: this._fsEntriesTotalBytes,
                          processedBytes: this._fsEntriesProcessedBytes,
                        },
                      }),
                      setImmediate(n)));
            }.bind(this),
          );
    }
    _moduleFinalize() {
      typeof this._module.finalize == `function`
        ? this._module.finalize()
        : typeof this._module.end == `function`
          ? this._module.end()
          : this.emit(`error`, new eW(`NOENDMETHOD`));
    }
    _modulePipe() {
      (this._module.on(`error`, this._onModuleError.bind(this)),
        this._module.pipe(this),
        (this._state.modulePiped = !0));
    }
    _moduleUnpipe() {
      (this._module.unpipe(this), (this._state.modulePiped = !1));
    }
    _normalizeEntryData(e, t) {
      ((e = {
        type: `file`,
        name: null,
        date: null,
        mode: null,
        prefix: null,
        sourcePath: null,
        stats: !1,
        ...e,
      }),
        t && e.stats === !1 && (e.stats = t));
      let n = e.type === `directory`;
      return (
        e.name &&
          (typeof e.prefix == `string` &&
            e.prefix !== `` &&
            ((e.name = e.prefix + `/` + e.name), (e.prefix = null)),
          (e.name = pK(e.name)),
          e.type !== `symlink` && e.name.slice(-1) === `/`
            ? ((n = !0), (e.type = `directory`))
            : n && (e.name += `/`)),
        typeof e.mode == `number`
          ? gK
            ? (e.mode &= 511)
            : (e.mode &= 4095)
          : e.stats && e.mode === null
            ? (gK
                ? (e.mode = e.stats.mode & 511)
                : (e.mode = e.stats.mode & 4095),
              gK && n && (e.mode = 493))
            : e.mode === null && (e.mode = n ? 493 : 420),
        e.stats && e.date === null
          ? (e.date = e.stats.mtime)
          : (e.date = dK(e.date)),
        e
      );
    }
    _onModuleError(e) {
      this.emit(`error`, e);
    }
    _onQueueDrain() {
      this._state.finalizing ||
        this._state.finalized ||
        this._state.aborted ||
        (this._state.finalize &&
          this._pending === 0 &&
          this._queue.idle() &&
          this._statQueue.idle() &&
          this._finalize());
    }
    _onQueueTask(e, t) {
      let n = () => {
        (e.data.callback && e.data.callback(), t());
      };
      this._state.finalizing || this._state.finalized || this._state.aborted
        ? n()
        : ((this._task = e), this._moduleAppend(e.source, e.data, n));
    }
    _onStatQueueTask(e, t) {
      this._state.finalizing || this._state.finalized || this._state.aborted
        ? t()
        : (0, E.lstat)(
            e.filepath,
            function (n, r) {
              this._state.aborted
                ? setImmediate(t)
                : n
                  ? (this._entriesCount--,
                    this.emit(`warning`, n),
                    setImmediate(t))
                  : ((e = this._updateQueueTaskWithStats(e, r)) &&
                      (r.size && (this._fsEntriesTotalBytes += r.size),
                      this._queue.push(e)),
                    setImmediate(t));
            }.bind(this),
          );
    }
    _shutdown() {
      (this._moduleUnpipe(), this.end());
    }
    _transform(e, t, n) {
      (e && (this._pointer += e.length), n(null, e));
    }
    _updateQueueTaskWithStats(e, t) {
      if (t.isFile())
        ((e.data.type = `file`),
          (e.data.sourceType = `stream`),
          (e.source = new sH(function () {
            return (0, E.createReadStream)(e.filepath);
          })));
      else if (t.isDirectory() && this._supportsDirectory)
        ((e.data.name = mK(e.data.name)),
          (e.data.type = `directory`),
          (e.data.sourcePath = mK(e.filepath)),
          (e.data.sourceType = `buffer`),
          (e.source = Buffer.concat([])));
      else if (t.isSymbolicLink() && this._supportsSymlink) {
        let t = (0, E.readlinkSync)(e.filepath),
          n = (0, O.dirname)(e.filepath);
        ((e.data.type = `symlink`),
          (e.data.linkname = (0, O.relative)(n, (0, O.resolve)(n, t))),
          (e.data.sourceType = `buffer`),
          (e.source = Buffer.concat([])));
      } else
        return (
          t.isDirectory()
            ? this.emit(`warning`, new eW(`DIRECTORYNOTSUPPORTED`, e.data))
            : t.isSymbolicLink()
              ? this.emit(`warning`, new eW(`SYMLINKNOTSUPPORTED`, e.data))
              : this.emit(`warning`, new eW(`ENTRYNOTSUPPORTED`, e.data)),
          null
        );
      return ((e.data = this._normalizeEntryData(e.data, t)), e);
    }
    abort() {
      return (
        this._state.aborted || this._state.finalized || this._abort(), this
      );
    }
    append(e, t) {
      if (this._state.finalize || this._state.aborted)
        return (this.emit(`error`, new eW(`QUEUECLOSED`)), this);
      if (
        typeof (t = this._normalizeEntryData(t)).name != `string` ||
        t.name.length === 0
      )
        return (this.emit(`error`, new eW(`ENTRYNAMEREQUIRED`)), this);
      if (t.type === `directory` && !this._supportsDirectory)
        return (
          this.emit(`error`, new eW(`DIRECTORYNOTSUPPORTED`, { name: t.name })),
          this
        );
      if (((e = fK(e)), Buffer.isBuffer(e))) t.sourceType = `buffer`;
      else if (yI(e)) t.sourceType = `stream`;
      else
        return (
          this.emit(
            `error`,
            new eW(`INPUTSTEAMBUFFERREQUIRED`, { name: t.name }),
          ),
          this
        );
      return (
        this._entriesCount++, this._queue.push({ data: t, source: e }), this
      );
    }
    directory(e, t, n) {
      if (this._state.finalize || this._state.aborted)
        return (this.emit(`error`, new eW(`QUEUECLOSED`)), this);
      if (typeof e != `string` || e.length === 0)
        return (this.emit(`error`, new eW(`DIRECTORYDIRPATHREQUIRED`)), this);
      (this._pending++, t === !1 ? (t = ``) : typeof t != `string` && (t = e));
      var r = !1;
      typeof n == `function`
        ? ((r = n), (n = {}))
        : typeof n != `object` && (n = {});
      let i = aH(e, { stat: !0, dot: !0 });
      return (
        i.on(
          `error`,
          function (e) {
            this.emit(`error`, e);
          }.bind(this),
        ),
        i.on(
          `match`,
          function (a) {
            i.pause();
            let o = !1,
              s = Object.assign({}, n);
            ((s.name = a.relative),
              (s.prefix = t),
              (s.stats = a.stat),
              (s.callback = i.resume.bind(i)));
            try {
              if (r) {
                if ((s = r(s)) === !1) o = !0;
                else if (typeof s != `object`)
                  throw new eW(`DIRECTORYFUNCTIONINVALIDDATA`, { dirpath: e });
              }
            } catch (e) {
              this.emit(`error`, e);
              return;
            }
            o ? i.resume() : this._append(a.absolute, s);
          }.bind(this),
        ),
        i.on(
          `end`,
          function () {
            (this._pending--, this._maybeFinalize());
          }.bind(this),
        ),
        this
      );
    }
    file(e, t) {
      return this._state.finalize || this._state.aborted
        ? (this.emit(`error`, new eW(`QUEUECLOSED`)), this)
        : typeof e != `string` || e.length === 0
          ? (this.emit(`error`, new eW(`FILEFILEPATHREQUIRED`)), this)
          : (this._append(e, t), this);
    }
    glob(e, t, n) {
      (this._pending++, (t = { stat: !0, pattern: e, ...t }));
      let r = new hK(t.cwd || `.`, t);
      return (
        r.on(
          `error`,
          function (e) {
            this.emit(`error`, e);
          }.bind(this),
        ),
        r.on(
          `match`,
          function (e) {
            r.pause();
            let t = Object.assign({}, n);
            ((t.callback = r.resume.bind(r)),
              (t.stats = e.stat),
              (t.name = e.relative),
              this._append(e.absolute, t));
          }.bind(this),
        ),
        r.on(
          `end`,
          function () {
            (this._pending--, this._maybeFinalize());
          }.bind(this),
        ),
        this
      );
    }
    finalize() {
      if (this._state.aborted) {
        var e = new eW(`ABORTED`);
        return (this.emit(`error`, e), Promise.reject(e));
      }
      if (this._state.finalize) {
        var t = new eW(`FINALIZING`);
        return (this.emit(`error`, t), Promise.reject(t));
      }
      ((this._state.finalize = !0),
        this._pending === 0 &&
          this._queue.idle() &&
          this._statQueue.idle() &&
          this._finalize());
      var n = this;
      return new Promise(function (e, t) {
        var r;
        (n._module.on(`end`, function () {
          r || e();
        }),
          n._module.on(`error`, function (e) {
            ((r = !0), t(e));
          }));
      });
    }
    symlink(e, t, n) {
      if (this._state.finalize || this._state.aborted)
        return (this.emit(`error`, new eW(`QUEUECLOSED`)), this);
      if (typeof e != `string` || e.length === 0)
        return (this.emit(`error`, new eW(`SYMLINKFILEPATHREQUIRED`)), this);
      if (typeof t != `string` || t.length === 0)
        return (
          this.emit(`error`, new eW(`SYMLINKTARGETREQUIRED`, { filepath: e })),
          this
        );
      if (!this._supportsSymlink)
        return (
          this.emit(`error`, new eW(`SYMLINKNOTSUPPORTED`, { filepath: e })),
          this
        );
      var r = {};
      return (
        (r.type = `symlink`),
        (r.name = e.replace(/\\/g, `/`)),
        (r.linkname = t.replace(/\\/g, `/`)),
        (r.sourceType = `buffer`),
        typeof n == `number` && (r.mode = n),
        this._entriesCount++,
        this._queue.push({ data: r, source: Buffer.concat([]) }),
        this
      );
    }
    pointer() {
      return this._pointer;
    }
  },
  vK = class {
    getName() {}
    getSize() {}
    getLastModifiedDate() {}
    isDirectory() {}
  };
function yK(e, t) {
  t ||= !1;
  var n = t ? e.getFullYear() : e.getUTCFullYear();
  if (n < 1980) return 2162688;
  if (n >= 2044) return 0x7f9fbf7d;
  var r = {
    year: n,
    month: t ? e.getMonth() : e.getUTCMonth(),
    date: t ? e.getDate() : e.getUTCDate(),
    hours: t ? e.getHours() : e.getUTCHours(),
    minutes: t ? e.getMinutes() : e.getUTCMinutes(),
    seconds: t ? e.getSeconds() : e.getUTCSeconds(),
  };
  return (
    ((r.year - 1980) << 25) |
    ((r.month + 1) << 21) |
    (r.date << 16) |
    (r.hours << 11) |
    (r.minutes << 5) |
    (r.seconds / 2)
  );
}
function bK(e) {
  return new Date(
    ((e >> 25) & 127) + 1980,
    ((e >> 21) & 15) - 1,
    (e >> 16) & 31,
    (e >> 11) & 31,
    (e >> 5) & 63,
    (e & 31) << 1,
  );
}
function xK(e) {
  var t = Buffer.alloc(8);
  return (
    t.writeUInt32LE(e % 4294967296, 0),
    t.writeUInt32LE((e / 4294967296) | 0, 4),
    t
  );
}
function SK(e) {
  var t = Buffer.alloc(2);
  return (t.writeUInt16LE((e & 65535) >>> 0, 0), t);
}
function CK(e, t) {
  return e.readUInt16LE(t);
}
function wK(e) {
  var t = Buffer.alloc(4);
  return (t.writeUInt32LE(e >>> 0, 0), t);
}
var TK = 8,
  EK = 1,
  eq = 4,
  tq = 2,
  nq = 64,
  rq = 2048,
  iq = class e {
    constructor() {
      return (
        (this.descriptor = !1),
        (this.encryption = !1),
        (this.utf8 = !1),
        (this.numberOfShannonFanoTrees = 0),
        (this.strongEncryption = !1),
        (this.slidingDictionarySize = 0),
        this
      );
    }
    encode() {
      return SK(
        (this.descriptor ? TK : 0) |
          (this.utf8 ? rq : 0) |
          (this.encryption ? EK : 0) |
          (this.strongEncryption ? nq : 0),
      );
    }
    static parse(t, n) {
      var r = CK(t, n),
        i = new e();
      return (
        i.useDataDescriptor((r & TK) !== 0),
        i.useUTF8ForNames((r & rq) !== 0),
        i.useStrongEncryption((r & nq) !== 0),
        i.useEncryption((r & EK) !== 0),
        i.setSlidingDictionarySize((r & tq) === 0 ? 4096 : 8192),
        i.setNumberOfShannonFanoTrees((r & eq) === 0 ? 2 : 3),
        i
      );
    }
    setNumberOfShannonFanoTrees(e) {
      this.numberOfShannonFanoTrees = e;
    }
    getNumberOfShannonFanoTrees() {
      return this.numberOfShannonFanoTrees;
    }
    setSlidingDictionarySize(e) {
      this.slidingDictionarySize = e;
    }
    getSlidingDictionarySize() {
      return this.slidingDictionarySize;
    }
    useDataDescriptor(e) {
      this.descriptor = e;
    }
    usesDataDescriptor() {
      return this.descriptor;
    }
    useEncryption(e) {
      this.encryption = e;
    }
    usesEncryption() {
      return this.encryption;
    }
    useStrongEncryption(e) {
      this.strongEncryption = e;
    }
    usesStrongEncryption() {
      return this.strongEncryption;
    }
    useUTF8ForNames(e) {
      this.utf8 = e;
    }
    usesUTF8ForNames() {
      return this.utf8;
    }
  },
  aq = {
    PERM_MASK: 4095,
    FILE_TYPE_FLAG: 61440,
    LINK_FLAG: 40960,
    FILE_FLAG: 32768,
    DIR_FLAG: 16384,
    DEFAULT_LINK_PERM: 511,
    DEFAULT_DIR_PERM: 493,
    DEFAULT_FILE_PERM: 420,
  },
  oq = Buffer.alloc(0),
  sq = 65535,
  cq = Buffer.from([, ,]),
  lq = Buffer.from([, , , ,]),
  uq = 67324752,
  dq = 0x8074b50,
  fq = 33639248,
  pq = 0x6054b50,
  mq = 0x6064b50,
  hq = 0x7064b50,
  gq = 65535,
  _q = 0xffffffff,
  vq = 4095,
  yq = 16384,
  bq = 32768,
  xq = class extends vK {
    constructor(e) {
      (super(),
        (this.platform = 0),
        (this.method = -1),
        (this.name = null),
        (this.size = 0),
        (this.csize = 0),
        (this.gpb = new iq()),
        (this.crc = 0),
        (this.time = -1),
        (this.minver = 10),
        (this.mode = -1),
        (this.extra = null),
        (this.exattr = 0),
        (this.inattr = 0),
        (this.comment = null),
        e && this.setName(e));
    }
    getCentralDirectoryExtra() {
      return this.getExtra();
    }
    getComment() {
      return this.comment === null ? `` : this.comment;
    }
    getCompressedSize() {
      return this.csize;
    }
    getCrc() {
      return this.crc;
    }
    getExternalAttributes = function () {
      return this.exattr;
    };
    getExtra() {
      return this.extra === null ? oq : this.extra;
    }
    getGeneralPurposeBit() {
      return this.gpb;
    }
    getInternalAttributes() {
      return this.inattr;
    }
    getLastModifiedDate() {
      return this.getTime();
    }
    getLocalFileDataExtra() {
      return this.getExtra();
    }
    getMethod() {
      return this.method;
    }
    getName() {
      return this.name;
    }
    getPlatform() {
      return this.platform;
    }
    getSize() {
      return this.size;
    }
    getTime() {
      return this.time === -1 ? -1 : bK(this.time);
    }
    getTimeDos() {
      return this.time === -1 ? 0 : this.time;
    }
    getUnixMode() {
      return this.platform === 3
        ? (this.getExternalAttributes() >> 16) & sq
        : 0;
    }
    getVersionNeededToExtract() {
      return this.minver;
    }
    setComment(e) {
      (Buffer.byteLength(e) !== e.length &&
        this.getGeneralPurposeBit().useUTF8ForNames(!0),
        (this.comment = e));
    }
    setCompressedSize(e) {
      if (e < 0) throw Error(`invalid entry compressed size`);
      this.csize = e;
    }
    setCrc(e) {
      if (e < 0) throw Error(`invalid entry crc32`);
      this.crc = e;
    }
    setExternalAttributes(e) {
      this.exattr = e >>> 0;
    }
    setExtra(e) {
      this.extra = e;
    }
    setGeneralPurposeBit(e) {
      if (!(e instanceof iq)) throw Error(`invalid entry GeneralPurposeBit`);
      this.gpb = e;
    }
    setInternalAttributes(e) {
      this.inattr = e;
    }
    setMethod(e) {
      if (e < 0) throw Error(`invalid entry compression method`);
      this.method = e;
    }
    setName(e, t = !1) {
      ((e = (0, lK.default)(e, !1)
        .replace(/^\w+:/, ``)
        .replace(/^(\.\.\/|\/)+/, ``)),
        t && (e = `/${e}`),
        Buffer.byteLength(e) !== e.length &&
          this.getGeneralPurposeBit().useUTF8ForNames(!0),
        (this.name = e));
    }
    setPlatform(e) {
      this.platform = e;
    }
    setSize(e) {
      if (e < 0) throw Error(`invalid entry size`);
      this.size = e;
    }
    setTime(e, t) {
      if (!(e instanceof Date)) throw Error(`invalid entry time`);
      this.time = yK(e, t);
    }
    setUnixMode(e) {
      e |= this.isDirectory() ? yq : bq;
      var t = 0;
      ((t |= (e << 16) | (this.isDirectory() ? 16 : 32)),
        this.setExternalAttributes(t),
        (this.mode = e & vq),
        (this.platform = 3));
    }
    setVersionNeededToExtract(e) {
      this.minver = e;
    }
    isDirectory() {
      return this.getName().slice(-1) === `/`;
    }
    isUnixSymlink() {
      return (this.getUnixMode() & aq.FILE_TYPE_FLAG) === aq.LINK_FLAG;
    }
    isZip64() {
      return this.csize > 0xffffffff || this.size > 0xffffffff;
    }
  };
function Sq(e) {
  if (e === null) return Buffer.alloc(0);
  if (typeof e == `string`) return Buffer.from(e);
  if (yI(e) && !e._readableState) {
    var t = new uK.PassThrough();
    return (e.pipe(t), t);
  }
  return e;
}
var Cq = class extends uK.Transform {
    constructor(e) {
      (super(e),
        (this.offset = 0),
        (this._archive = { finish: !1, finished: !1, processing: !1 }));
    }
    _appendBuffer(e, t, n) {}
    _appendStream(e, t, n) {}
    _emitErrorCallback = function (e) {
      e && this.emit(`error`, e);
    };
    _finish(e) {}
    _normalizeEntry(e) {}
    _transform(e, t, n) {
      n(null, e);
    }
    entry(e, t, n) {
      if (
        ((t ||= null),
        typeof n != `function` && (n = this._emitErrorCallback.bind(this)),
        !(e instanceof vK))
      )
        n(Error(`not a valid instance of ArchiveEntry`));
      else if (this._archive.finish || this._archive.finished)
        n(Error(`unacceptable entry after finish`));
      else if (this._archive.processing)
        n(Error(`already processing an entry`));
      else {
        if (
          ((this._archive.processing = !0),
          this._normalizeEntry(e),
          (this._entry = e),
          (t = Sq(t)),
          Buffer.isBuffer(t))
        )
          this._appendBuffer(e, t, n);
        else if (yI(t)) this._appendStream(e, t, n);
        else {
          ((this._archive.processing = !1),
            n(Error(`input source must be valid Stream or Buffer instance`)));
          return;
        }
        return this;
      }
    }
    finish() {
      this._archive.processing ? (this._archive.finish = !0) : this._finish();
    }
    getBytesWritten() {
      return this.offset;
    }
    write(e, t) {
      return (e && (this.offset += e.length), super.write(e, t));
    }
  },
  wq = u(
    s((e) => {
      var t;
      (function (n) {
        typeof DO_NOT_EXPORT_CRC > `u`
          ? typeof e == `object`
            ? n(e)
            : typeof t == `function` && t.amd
              ? t(function () {
                  var e = {};
                  return (n(e), e);
                })
              : n({})
          : n({});
      })(function (e) {
        e.version = `1.2.2`;
        var t = (function () {
            for (var e = 0, t = Array(256), n = 0; n != 256; ++n)
              ((e = n),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (e = e & 1 ? -306674912 ^ (e >>> 1) : e >>> 1),
                (t[n] = e));
            return typeof Int32Array < `u` ? new Int32Array(t) : t;
          })(),
          n = (function (e) {
            var t = 0,
              n = 0,
              r = 0,
              i = typeof Int32Array < `u` ? new Int32Array(4096) : Array(4096);
            for (r = 0; r != 256; ++r) i[r] = e[r];
            for (r = 0; r != 256; ++r)
              for (n = e[r], t = 256 + r; t < 4096; t += 256)
                n = i[t] = (n >>> 8) ^ e[n & 255];
            var a = [];
            for (r = 1; r != 16; ++r)
              a[r - 1] =
                typeof Int32Array < `u`
                  ? i.subarray(r * 256, r * 256 + 256)
                  : i.slice(r * 256, r * 256 + 256);
            return a;
          })(t),
          r = n[0],
          i = n[1],
          a = n[2],
          o = n[3],
          s = n[4],
          c = n[5],
          l = n[6],
          u = n[7],
          d = n[8],
          f = n[9],
          p = n[10],
          m = n[11],
          h = n[12],
          g = n[13],
          _ = n[14];
        ((e.table = t),
          (e.bstr = function (e, n) {
            for (var r = n ^ -1, i = 0, a = e.length; i < a;)
              r = (r >>> 8) ^ t[(r ^ e.charCodeAt(i++)) & 255];
            return ~r;
          }),
          (e.buf = function (e, n) {
            for (var v = n ^ -1, y = e.length - 15, b = 0; b < y;)
              v =
                _[e[b++] ^ (v & 255)] ^
                g[e[b++] ^ ((v >> 8) & 255)] ^
                h[e[b++] ^ ((v >> 16) & 255)] ^
                m[e[b++] ^ (v >>> 24)] ^
                p[e[b++]] ^
                f[e[b++]] ^
                d[e[b++]] ^
                u[e[b++]] ^
                l[e[b++]] ^
                c[e[b++]] ^
                s[e[b++]] ^
                o[e[b++]] ^
                a[e[b++]] ^
                i[e[b++]] ^
                r[e[b++]] ^
                t[e[b++]];
            for (y += 15; b < y;) v = (v >>> 8) ^ t[(v ^ e[b++]) & 255];
            return ~v;
          }),
          (e.str = function (e, n) {
            for (var r = n ^ -1, i = 0, a = e.length, o = 0, s = 0; i < a;)
              (o = e.charCodeAt(i++)) < 128
                ? (r = (r >>> 8) ^ t[(r ^ o) & 255])
                : o < 2048
                  ? ((r = (r >>> 8) ^ t[(r ^ (192 | ((o >> 6) & 31))) & 255]),
                    (r = (r >>> 8) ^ t[(r ^ (128 | (o & 63))) & 255]))
                  : o >= 55296 && o < 57344
                    ? ((o = (o & 1023) + 64),
                      (s = e.charCodeAt(i++) & 1023),
                      (r = (r >>> 8) ^ t[(r ^ (240 | ((o >> 8) & 7))) & 255]),
                      (r = (r >>> 8) ^ t[(r ^ (128 | ((o >> 2) & 63))) & 255]),
                      (r =
                        (r >>> 8) ^
                        t[
                          (r ^ (128 | ((s >> 6) & 15) | ((o & 3) << 4))) & 255
                        ]),
                      (r = (r >>> 8) ^ t[(r ^ (128 | (s & 63))) & 255]))
                    : ((r =
                        (r >>> 8) ^ t[(r ^ (224 | ((o >> 12) & 15))) & 255]),
                      (r = (r >>> 8) ^ t[(r ^ (128 | ((o >> 6) & 63))) & 255]),
                      (r = (r >>> 8) ^ t[(r ^ (128 | (o & 63))) & 255]));
            return ~r;
          }));
      });
    })(),
    1,
  ),
  Tq = class extends uK.Transform {
    constructor(e) {
      (super(e),
        (this.checksum = Buffer.allocUnsafe(4)),
        this.checksum.writeInt32BE(0, 0),
        (this.rawSize = 0));
    }
    _transform(e, t, n) {
      (e &&
        ((this.checksum = wq.default.buf(e, this.checksum) >>> 0),
        (this.rawSize += e.length)),
        n(null, e));
    }
    digest(e) {
      let t = Buffer.allocUnsafe(4);
      return (t.writeUInt32BE(this.checksum >>> 0, 0), e ? t.toString(e) : t);
    }
    hex() {
      return this.digest(`hex`).toUpperCase();
    }
    size() {
      return this.rawSize;
    }
  },
  Eq = class extends v.DeflateRaw {
    constructor(e) {
      (super(e),
        (this.checksum = Buffer.allocUnsafe(4)),
        this.checksum.writeInt32BE(0, 0),
        (this.rawSize = 0),
        (this.compressedSize = 0));
    }
    push(e, t) {
      return (e && (this.compressedSize += e.length), super.push(e, t));
    }
    _transform(e, t, n) {
      (e &&
        ((this.checksum = wq.default.buf(e, this.checksum) >>> 0),
        (this.rawSize += e.length)),
        super._transform(e, t, n));
    }
    digest(e) {
      let t = Buffer.allocUnsafe(4);
      return (t.writeUInt32BE(this.checksum >>> 0, 0), e ? t.toString(e) : t);
    }
    hex() {
      return this.digest(`hex`).toUpperCase();
    }
    size(e = !1) {
      return e ? this.compressedSize : this.rawSize;
    }
  };
function eJ(e) {
  return (
    typeof e != `object` && (e = {}),
    typeof e.zlib != `object` && (e.zlib = {}),
    typeof e.zlib.level != `number` && (e.zlib.level = 1),
    (e.forceZip64 = !!e.forceZip64),
    (e.forceLocalTime = !!e.forceLocalTime),
    e
  );
}
var tJ = class extends Cq {
  constructor(e) {
    let t = eJ(e);
    (super(t),
      (this.options = t),
      (this._entry = null),
      (this._entries = []),
      (this._archive = {
        centralLength: 0,
        centralOffset: 0,
        comment: ``,
        finish: !1,
        finished: !1,
        processing: !1,
        forceZip64: t.forceZip64,
        forceLocalTime: t.forceLocalTime,
      }));
  }
  _afterAppend(e) {
    (this._entries.push(e),
      e.getGeneralPurposeBit().usesDataDescriptor() &&
        this._writeDataDescriptor(e),
      (this._archive.processing = !1),
      (this._entry = null),
      this._archive.finish && !this._archive.finished && this._finish());
  }
  _appendBuffer(e, t, n) {
    t.length === 0 && e.setMethod(0);
    var r = e.getMethod();
    (r === 0 &&
      (e.setSize(t.length),
      e.setCompressedSize(t.length),
      e.setCrc(wq.default.buf(t) >>> 0)),
      this._writeLocalFileHeader(e),
      r === 0
        ? (this.write(t), this._afterAppend(e), n(null, e))
        : r === 8
          ? this._smartStream(e, n).end(t)
          : n(Error(`compression method ` + r + ` not implemented`)));
  }
  _appendStream(e, t, n) {
    (e.getGeneralPurposeBit().useDataDescriptor(!0),
      e.setVersionNeededToExtract(20),
      this._writeLocalFileHeader(e));
    var r = this._smartStream(e, n);
    (t.once(`error`, function (e) {
      (r.emit(`error`, e), r.end());
    }),
      t.pipe(r));
  }
  _finish() {
    ((this._archive.centralOffset = this.offset),
      this._entries.forEach(
        function (e) {
          this._writeCentralFileHeader(e);
        }.bind(this),
      ),
      (this._archive.centralLength = this.offset - this._archive.centralOffset),
      this.isZip64() && this._writeCentralDirectoryZip64(),
      this._writeCentralDirectoryEnd(),
      (this._archive.processing = !1),
      (this._archive.finish = !0),
      (this._archive.finished = !0),
      this.end());
  }
  _normalizeEntry(e) {
    (e.getMethod() === -1 && e.setMethod(8),
      e.getMethod() === 8 &&
        (e.getGeneralPurposeBit().useDataDescriptor(!0),
        e.setVersionNeededToExtract(20)),
      e.getTime() === -1 && e.setTime(new Date(), this._archive.forceLocalTime),
      (e._offsets = { file: 0, data: 0, contents: 0 }));
  }
  _smartStream(e, t) {
    var n = e.getMethod() === 8 ? new Eq(this.options.zlib) : new Tq(),
      r = null;
    return (
      n.once(
        `end`,
        function () {
          var i = n.digest().readUInt32BE(0);
          (e.setCrc(i),
            e.setSize(n.size()),
            e.setCompressedSize(n.size(!0)),
            this._afterAppend(e),
            t(r, e));
        }.bind(this),
      ),
      n.once(`error`, function (e) {
        r = e;
      }),
      n.pipe(this, { end: !1 }),
      n
    );
  }
  _writeCentralDirectoryEnd() {
    var e = this._entries.length,
      t = this._archive.centralLength,
      n = this._archive.centralOffset;
    (this.isZip64() && ((e = gq), (n = t = _q)),
      this.write(wK(pq)),
      this.write(cq),
      this.write(cq),
      this.write(SK(e)),
      this.write(SK(e)),
      this.write(wK(t)),
      this.write(wK(n)));
    var r = this.getComment(),
      i = Buffer.byteLength(r);
    (this.write(SK(i)), this.write(r));
  }
  _writeCentralDirectoryZip64() {
    (this.write(wK(mq)),
      this.write(xK(44)),
      this.write(SK(45)),
      this.write(SK(45)),
      this.write(lq),
      this.write(lq),
      this.write(xK(this._entries.length)),
      this.write(xK(this._entries.length)),
      this.write(xK(this._archive.centralLength)),
      this.write(xK(this._archive.centralOffset)),
      this.write(wK(hq)),
      this.write(lq),
      this.write(xK(this._archive.centralOffset + this._archive.centralLength)),
      this.write(wK(1)));
  }
  _writeCentralFileHeader(e) {
    var t = e.getGeneralPurposeBit(),
      n = e.getMethod(),
      r = e._offsets.file,
      i = e.getSize(),
      a = e.getCompressedSize();
    if (e.isZip64() || r > 0xffffffff) {
      ((r = a = i = _q), e.setVersionNeededToExtract(45));
      var o = Buffer.concat(
        [
          SK(1),
          SK(24),
          xK(e.getSize()),
          xK(e.getCompressedSize()),
          xK(e._offsets.file),
        ],
        28,
      );
      e.setExtra(o);
    }
    (this.write(wK(fq)),
      this.write(SK((e.getPlatform() << 8) | 45)),
      this.write(SK(e.getVersionNeededToExtract())),
      this.write(t.encode()),
      this.write(SK(n)),
      this.write(wK(e.getTimeDos())),
      this.write(wK(e.getCrc())),
      this.write(wK(a)),
      this.write(wK(i)));
    var s = e.getName(),
      c = e.getComment(),
      l = e.getCentralDirectoryExtra();
    (t.usesUTF8ForNames() && ((s = Buffer.from(s)), (c = Buffer.from(c))),
      this.write(SK(s.length)),
      this.write(SK(l.length)),
      this.write(SK(c.length)),
      this.write(cq),
      this.write(SK(e.getInternalAttributes())),
      this.write(wK(e.getExternalAttributes())),
      this.write(wK(r)),
      this.write(s),
      this.write(l),
      this.write(c));
  }
  _writeDataDescriptor(e) {
    (this.write(wK(dq)),
      this.write(wK(e.getCrc())),
      e.isZip64()
        ? (this.write(xK(e.getCompressedSize())), this.write(xK(e.getSize())))
        : (this.write(wK(e.getCompressedSize())), this.write(wK(e.getSize()))));
  }
  _writeLocalFileHeader(e) {
    var t = e.getGeneralPurposeBit(),
      n = e.getMethod(),
      r = e.getName(),
      i = e.getLocalFileDataExtra();
    (e.isZip64() && (t.useDataDescriptor(!0), e.setVersionNeededToExtract(45)),
      t.usesUTF8ForNames() && (r = Buffer.from(r)),
      (e._offsets.file = this.offset),
      this.write(wK(uq)),
      this.write(SK(e.getVersionNeededToExtract())),
      this.write(t.encode()),
      this.write(SK(n)),
      this.write(wK(e.getTimeDos())),
      (e._offsets.data = this.offset),
      t.usesDataDescriptor()
        ? (this.write(lq), this.write(lq), this.write(lq))
        : (this.write(wK(e.getCrc())),
          this.write(wK(e.getCompressedSize())),
          this.write(wK(e.getSize()))),
      this.write(SK(r.length)),
      this.write(SK(i.length)),
      this.write(r),
      this.write(i),
      (e._offsets.contents = this.offset));
  }
  getComment(e) {
    return this._archive.comment === null ? `` : this._archive.comment;
  }
  isZip64() {
    return (
      this._archive.forceZip64 ||
      this._entries.length > 65535 ||
      this._archive.centralLength > 0xffffffff ||
      this._archive.centralOffset > 0xffffffff
    );
  }
  setComment(e) {
    this._archive.comment = e;
  }
};
function nJ(e) {
  return (
    (e ||= new Date()),
    (e =
      e instanceof Date ? e : typeof e == `string` ? new Date(e) : new Date())
  );
}
function rJ(e) {
  return (0, lK.default)(e, !1)
    .replace(/^\w+:/, ``)
    .replace(/^(\.\.\/|\/)+/, ``);
}
var iJ = class extends tJ {
    constructor(e) {
      ((e ||= {}),
        (e.zlib = e.zlib || {}),
        typeof e.level == `number` &&
          e.level >= 0 &&
          ((e.zlib.level = e.level), delete e.level),
        !e.forceZip64 &&
          typeof e.zlib.level == `number` &&
          e.zlib.level === 0 &&
          (e.store = !0),
        (e.namePrependSlash = e.namePrependSlash || !1),
        super(e),
        e.comment && e.comment.length > 0 && this.setComment(e.comment));
    }
    _normalizeFileData(e) {
      e = {
        type: `file`,
        name: null,
        namePrependSlash: this.options.namePrependSlash,
        linkname: null,
        date: null,
        mode: null,
        store: this.options.store,
        comment: ``,
        ...e,
      };
      let t = e.type === `directory`,
        n = e.type === `symlink`;
      return (
        e.name &&
          ((e.name = rJ(e.name)),
          !n && e.name.slice(-1) === `/`
            ? ((t = !0), (e.type = `directory`))
            : t && (e.name += `/`)),
        (t || n) && (e.store = !0),
        (e.date = nJ(e.date)),
        e
      );
    }
    entry(e, t, n) {
      if (
        (typeof n != `function` && (n = this._emitErrorCallback.bind(this)),
        (t = this._normalizeFileData(t)).type !== `file` &&
          t.type !== `directory` &&
          t.type !== `symlink`)
      ) {
        n(Error(t.type + ` entries not currently supported`));
        return;
      }
      if (typeof t.name != `string` || t.name.length === 0) {
        n(Error(`entry name must be a non-empty string value`));
        return;
      }
      if (t.type === `symlink` && typeof t.linkname != `string`) {
        n(
          Error(
            `entry linkname must be a non-empty string value when type equals symlink`,
          ),
        );
        return;
      }
      let r = new xq(t.name);
      return (
        r.setTime(t.date, this.options.forceLocalTime),
        t.namePrependSlash && r.setName(t.name, !0),
        t.store && r.setMethod(0),
        t.comment.length > 0 && r.setComment(t.comment),
        t.type === `symlink` && typeof t.mode != `number` && (t.mode = 40960),
        typeof t.mode == `number` &&
          (t.type === `symlink` && (t.mode |= 40960), r.setUnixMode(t.mode)),
        t.type === `symlink` &&
          typeof t.linkname == `string` &&
          (e = Buffer.from(t.linkname)),
        super.entry(r, e, n)
      );
    }
    finalize() {
      this.finish();
    }
  },
  aJ = class {
    constructor(e) {
      ((e = this.options =
        { comment: ``, forceUTC: !1, namePrependSlash: !1, store: !1, ...e }),
        (this.engine = new iJ(e)));
    }
    append(e, t, n) {
      this.engine.entry(e, t, n);
    }
    finalize() {
      this.engine.finalize();
    }
    on() {
      return this.engine.on.apply(this.engine, arguments);
    }
    pipe() {
      return this.engine.pipe.apply(this.engine, arguments);
    }
    unpipe() {
      return this.engine.unpipe.apply(this.engine, arguments);
    }
  },
  oJ = class extends _K {
    constructor(e) {
      (super(e),
        (this._format = `zip`),
        (this._module = new aJ(e)),
        (this._supportsDirectory = !0),
        (this._supportsSymlink = !0),
        this._modulePipe());
    }
  },
  sJ = class {
    constructor(e) {
      let t = new oJ(e);
      ((this._archive = t), (this._stream = new C.PassThrough()));
      let n = !1,
        r;
      ((this.stream = cJ(
        () => ((n = !0), r ? t.emit(`error`, r) : t.finalize(), this._stream),
      )),
        this._stream.on(`error`, (e) => {
          n || (r = e);
        }),
        (this._abortListeners = []),
        (this.size = void 0),
        (this._promise = new Promise((e, n) => {
          (this._stream.on(`close`, () => {
            ((this.size = t.pointer()), e());
          }),
            t.on(`warning`, function (e) {
              t.emit(`error`, e);
            }));
          let r = !1;
          (t.on(`error`, (e) => {
            if (!r) {
              r = !0;
              for (let e of this._abortListeners) e();
              (t.abort(),
                this._stream.destroyed || this._stream.destroy(e),
                n(e));
            }
          }),
            t.pipe(this._stream));
        })));
    }
    onAbort(e) {
      this._abortListeners.push(e);
    }
    add(e, t) {
      if (e instanceof C.default)
        e.on(`error`, (e) => {
          this._archive.emit(`error`, e);
        });
      else if (!(e instanceof Buffer) && typeof e != `string`) {
        let t = `Unsupported type of content attempted to be added to a .zip archive`;
        throw (console.log(t + `:`), console.log(e), Error(t));
      }
      this._archive.append(e, { name: t });
    }
    includeFile(e, t) {
      this._archive.file(e, { name: t });
    }
    includeFilesByMatch(e, t) {
      this._archive.glob(t, { cwd: e });
    }
    includeDirectory(e, t) {
      this._archive.directory(e, t || !1);
    }
    write() {
      return this.stream;
    }
    get promise() {
      return (
        this._promiseMode ||
          ((this._promiseMode = !0), this.stream.on(`error`, (e) => {})),
        this._promise
      );
    }
  };
function cJ(e, t) {
  return C.Readable.from(
    (async function* () {
      yield* e();
    })(),
    { objectMode: !1 },
  );
}
function lJ(e) {
  for (var t = new sJ(), n = 0, r = Object.keys(e); n < r.length; n++) {
    var i = r[n];
    t.add(uJ(e[i], i), i);
  }
  return t.write();
}
function uJ(e, t) {
  if (e instanceof C.Readable) return e;
  if (e instanceof Uint8Array) return x.Buffer.from(e);
  throw Error(`File "${t}" data not supported: ${e}`);
}
function dJ(e, t, n) {
  var r = sI(e, t, n),
    i = function () {
      return mI(r, gI).then(function (e) {
        return lJ(e);
      });
    };
  return {
    toArrayBuffer: function () {
      return i().then(T.arrayBuffer);
    },
    toBuffer: function () {
      return i().then(fJ);
    },
    toStream: function (e) {
      return e
        ? i().then(function (t) {
            return pJ(t, e);
          })
        : i();
    },
    toFile: function (e) {
      return i().then(function (t) {
        return pJ(t, b.default.createWriteStream(e));
      });
    },
  };
}
function fJ(e) {
  return new Promise(function (t, n) {
    var r = [];
    (e.on(`data`, function (e) {
      r.push(e);
    }),
      e.on(`end`, function () {
        t(Buffer.concat(r));
      }),
      e.on(`error`, n));
  });
}
function pJ(e, t) {
  return new Promise(function (n, r) {
    e.pipe(t).on(`finish`, n).on(`error`, r);
  });
}
var mJ = [`Глава`, `Вопрос`, `A`, `B`, `C`, `D`, `Правильный ответ`];
function hJ(e) {
  return e == null ? `` : String(e).trim();
}
function gJ(e) {
  let t = (e[0] ?? []).map(hJ),
    n = mJ.filter((e) => !t.includes(e));
  if (n.length > 0) throw Error(`Отсутствуют колонки: ${n.join(`, `)}`);
  let r = mJ.map((e) => t.indexOf(e)),
    i = [],
    a = [];
  for (let t = 1; t < e.length; t++) {
    let n = t + 1,
      o = e[t] ?? [],
      s = hJ(o[r[0]]),
      c = hJ(o[r[1]]),
      l = hJ(o[r[2]]),
      u = hJ(o[r[3]]),
      d = hJ(o[r[4]]),
      f = hJ(o[r[5]]),
      p = hJ(o[r[6]]),
      m = [s, c, l, u, d, f, p].some((e) => e === ``),
      h = Number(p),
      g = p === `` || !Number.isInteger(h) || h < 1 || h > 4;
    if (m || g) {
      let e = g
        ? `«Правильный ответ» должен быть целым числом 1–4`
        : `Есть пустые поля`;
      a.push({ row: n, reason: e });
    } else
      i.push({
        chapter: s,
        text: c,
        optionA: l,
        optionB: u,
        optionC: d,
        optionD: f,
        correctAnswer: h,
      });
  }
  return { valid: i, skipped: a };
}
async function _J(e, t) {
  let { valid: n, skipped: r } = gJ(await rD(e));
  if (n.length === 0) throw Error(`В файле нет валидных строк с вопросами`);
  return (e3(t, n), { loaded: n.length, skipped: r });
}
async function vJ(e) {
  await dJ([[...mJ]]).toFile(e);
}
var yJ = [`Группа`, `Фамилия`, `Имя`, `Отчество`];
function bJ(e) {
  return e == null ? `` : String(e).trim();
}
function xJ(e) {
  let t = (e[0] ?? []).map(bJ),
    n = yJ.filter((e) => !t.includes(e));
  if (n.length > 0) throw Error(`Отсутствуют колонки: ${n.join(`, `)}`);
  let r = yJ.map((e) => t.indexOf(e)),
    i = [],
    a = [];
  for (let t = 1; t < e.length; t++) {
    let n = t + 1,
      o = e[t] ?? [],
      s = bJ(o[r[0]]),
      c = bJ(o[r[1]]),
      l = bJ(o[r[2]]),
      u = bJ(o[r[3]]);
    !s || !c || !l || !u
      ? a.push({ row: n, reason: `Есть пустые поля` })
      : i.push({ groupName: s, surname: c, name: l, patronymic: u });
  }
  return { valid: i, skipped: a };
}
async function SJ(e, t) {
  let { valid: n, skipped: r } = xJ(await rD(e));
  if (n.length === 0) throw Error(`В файле нет валидных строк со студентами`);
  let { added: i, duplicates: a } = i3(t, n);
  return { added: i, duplicates: a, skipped: r };
}
async function CJ(e) {
  await dJ([[...yJ]]).toFile(e);
}
async function wJ(e, t, n) {
  await dJ([[...t], ...n]).toFile(e);
}
var TJ = {
  passed: `сдан`,
  failed: `не сдан`,
  left: `покинул`,
  cheated: `списывал`,
};
function EJ(e) {
  return TJ[e] ?? e;
}
function eY(e) {
  let t = new Date(e);
  if (Number.isNaN(t.getTime())) return e;
  let n = (e) => String(e).padStart(2, `0`);
  return `${n(t.getDate())}.${n(t.getMonth() + 1)}.${t.getFullYear()} ${n(t.getHours())}:${n(t.getMinutes())}`;
}
function tY(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return e;
  }
  let n = t.questions;
  return Array.isArray(n)
    ? n.map((e, t) =>
        [
          `${t + 1}. ${e.text}`,
          ...e.options.map(
            (e) => `${e.key}: ${e.text}${e.correct ? ` ✓` : ``}`,
          ),
          `Правильный ответ: ${e.options.find((e) => e.correct)?.key ?? `—`}`,
          `Ответ студента: ${e.answer ?? `—`}`,
        ].join(`
`),
      ).join(`

`)
    : e;
}
var nY = () => (0, g.randomInt)(0, 4294967296) / 4294967296;
function rY(e, t = nY) {
  let n = [...e];
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    [n[e], n[r]] = [n[r], n[e]];
  }
  return n;
}
function iY(e, t, n = nY) {
  if (e.length === 0) throw Error(`Question bank is empty`);
  return rY(e, n).slice(0, Math.min(t, e.length));
}
var aY = [`A`, `B`, `C`, `D`];
function oY(e) {
  let t = rY([
    { text: e.optionA, correct: e.correctAnswer === 1 },
    { text: e.optionB, correct: e.correctAnswer === 2 },
    { text: e.optionC, correct: e.correctAnswer === 3 },
    { text: e.optionD, correct: e.correctAnswer === 4 },
  ]);
  return {
    id: e.id,
    chapter: e.chapter,
    text: e.text,
    options: t.map((e, t) => ({
      key: aY[t],
      text: e.text,
      correct: e.correct,
    })),
  };
}
function sY(e) {
  return e.map(({ key: e, text: t }) => ({ key: e, text: t }));
}
function cY(e) {
  let t = e.options.find((e) => e.correct);
  if (!t) throw Error(`Question ${e.id} has no correct option`);
  return t.key;
}
function lY(e, t) {
  return e >= t.grade5Percent
    ? `5`
    : e >= t.grade4Percent
      ? `4`
      : e >= t.grade3Percent
        ? `3`
        : `2`;
}
function uY(e, t) {
  let n = e.length,
    r = 0;
  for (let n of e) {
    let e = t[n.id];
    e !== void 0 && e === cY(n) && (r += 1);
  }
  let i = n === 0 ? 0 : Math.ceil((r / n) * 100);
  return { correct: r, total: n, percent: i };
}
var dY = class {
    db;
    rng;
    sessions = new Map();
    constructor(e, t = () => Math.random()) {
      ((this.db = e), (this.rng = t));
    }
    createExam(e) {
      if (!o3(this.db, e)) throw Error(`Student ${e} not found`);
      let t = u3(this.db),
        n = t3(this.db),
        r = t?.questionCount ?? 10,
        i = iY(n, r, this.rng).map(oY),
        a = n.length < r;
      return this.register(`exam`, e, i, {
        timeLimitMin: t?.timeLimitMin ?? 30,
        insufficient: a,
      });
    }
    createPractice(e) {
      let t = t3(this.db, e);
      if (t.length === 0) throw Error(`No questions in chapter "${e}"`);
      let n = rY(t, this.rng).map(oY);
      return this.register(`practice`, null, n, {
        timeLimitMin: null,
        insufficient: !1,
      });
    }
    reportViolation(e, t = {}) {
      let n = this.getActive(e);
      if (((n.violations += 1), n.violations < 3))
        return { violations: n.violations };
      let r = this.finishInternal(e, t, `cheated`);
      return { violations: n.violations, finished: r };
    }
    finish(e, t, n) {
      return this.finishInternal(e, t, n);
    }
    discard(e) {
      this.sessions.delete(e);
    }
    hasActiveExam() {
      for (let e of this.sessions.values()) if (e.mode === `exam`) return !0;
      return !1;
    }
    finishInternal(e, t, n) {
      let r = this.sessions.get(e);
      if (!r) throw Error(`Session ${e} not found or finished`);
      this.sessions.delete(e);
      let { correct: i, total: a, percent: o } = uY(r.questions, t),
        s = p3(this.db),
        c = n === `completed` && s ? lY(o, s) : `2`,
        l =
          n === `completed`
            ? c !== null && c >= `3`
              ? `passed`
              : `failed`
            : n;
      if (r.mode === `exam` && r.studentId !== null) {
        let e = JSON.stringify({
          questions: r.questions.map((e) => ({
            id: e.id,
            chapter: e.chapter,
            text: e.text,
            options: e.options.map((e) => ({
              key: e.key,
              text: e.text,
              correct: e.correct,
            })),
            answer: t[e.id] ?? null,
          })),
        });
        y3(this.db, {
          studentId: r.studentId,
          score: o,
          grade: c,
          status: l,
          questionsJson: e,
          createdAt: new Date().toISOString(),
        });
      }
      return { correct: i, total: a, percent: o, grade: c, status: l };
    }
    register(e, t, n, r) {
      let i = (0, g.randomUUID)();
      return (
        this.sessions.set(i, {
          id: i,
          mode: e,
          studentId: t,
          questions: n,
          violations: 0,
          startedAt: new Date().toISOString(),
        }),
        {
          sessionId: i,
          mode: e,
          questions: n.map((e) => ({
            id: e.id,
            chapter: e.chapter,
            text: e.text,
            options: sY(e.options),
          })),
          timeLimitMin: r.timeLimitMin,
          insufficient: r.insufficient,
        }
      );
    }
    getActive(e) {
      let t = this.sessions.get(e);
      if (!t) throw Error(`Session ${e} not found or finished`);
      return t;
    }
  },
  fY = f2({ studentId: n2().int().positive(), password: ry() }),
  pY = f2({ current: ry(), next: ry() }),
  mY = f2({ studentId: n2().int().positive() }),
  hY = f2({ chapter: ry().min(1) }),
  gY = b2([`A`, `B`, `C`, `D`]),
  _Y = f2({
    sessionId: ry().min(1),
    answers: v2(ry(), gY),
    reason: b2([`completed`, `left`, `cheated`]),
  }),
  vY = f2({ sessionId: ry().min(1), answers: v2(ry(), gY).optional() }),
  yY = f2({ sessionId: ry().min(1) });
function bY(e, t) {
  let { db: n, env: r } = t,
    i = t.examStore ?? new dY(n);
  (e.handle(`ping`, () => `pong`),
    e.handle(`db:questions:replaceAll`, (e, t) => {
      e3(n, u2(E4).parse(t));
    }),
    e.handle(`db:questions:list`, (e, t) => t3(n, t)),
    e.handle(`db:questions:chapters`, () => n3(n)),
    e.handle(`db:students:add`, (e, t) => i3(n, u2(r3).parse(t))),
    e.handle(`db:students:list`, () => a3(n)),
    e.handle(`db:students:get`, (e, t) => o3(n, t)),
    e.handle(`db:students:delete`, (e, t) => s3(n, t)),
    e.handle(`db:students:setPasswordHash`, (e, t, r) => c3(n, t, r)),
    e.handle(`db:settings:getExam`, () => u3(n)),
    e.handle(`db:settings:setExam`, (e, t) => d3(n, l3.parse(t))),
    e.handle(`db:settings:getThresholds`, () => p3(n)),
    e.handle(`db:settings:setThresholds`, (e, t) => m3(n, f3.parse(t))),
    e.handle(`db:results:add`, (e, t) => y3(n, v3.parse(t))),
    e.handle(`db:results:listByStudent`, (e, t) => b3(n, t)),
    e.handle(`db:results:listAll`, () => x3(n)),
    e.handle(`files:pickXlsx`, () => t.files?.pickXlsx() ?? null),
    e.handle(
      `files:saveXlsx`,
      (e, n) => t.files?.saveXlsx(String(n ?? `questions.xlsx`)) ?? null,
    ),
    e.handle(`questions:importFile`, (e, t) => _J(String(t), n)),
    e.handle(`questions:downloadTemplate`, (e, t) => vJ(String(t))),
    e.handle(`students:importFile`, (e, t) => SJ(String(t), n)),
    e.handle(`students:downloadTemplate`, (e, t) => CJ(String(t))),
    e.handle(`results:exportXlsx`, async (e, t) => {
      let r = x3(n).map((e) => [
        e.id,
        e.studentId,
        e.groupName,
        e.surname,
        e.name,
        e.patronymic,
        e.score,
        e.grade,
        EJ(e.status),
        tY(e.questionsJson),
        eY(e.createdAt),
      ]);
      await wJ(
        String(t),
        [
          `ID`,
          `ID студента`,
          `Группа`,
          `Фамилия`,
          `Имя`,
          `Отчество`,
          `Баллы (%)`,
          `Оценка`,
          `Статус`,
          `Вопросы`,
          `Дата`,
        ],
        r,
      );
    }),
    e.handle(`auth:verifyTeacherPassword`, (e, t) => e6(n, r, String(t ?? ``))),
    e.handle(`auth:changeTeacherPassword`, (e, t) => {
      let { current: i, next: a } = pY.parse(t);
      return t6(n, r, i, a);
    }),
    e.handle(`auth:setStudentPassword`, (e, t) => {
      let { studentId: r, password: i } = fY.parse(t);
      return E3(i) ? c3(n, r, w3(i)) : !1;
    }),
    e.handle(`auth:verifyStudentPassword`, (e, t) => {
      let { studentId: r, password: i } = fY.parse(t),
        a = o3(n, r);
      return a
        ? a.passwordHash
          ? T3(i, a.passwordHash)
            ? `ok`
            : `wrong`
          : `no_password`
        : `wrong`;
    }),
    e.handle(`auth:resetStudentPassword`, (e, t) => c3(n, t, null)),
    e.handle(`exam:create`, (e, t) => {
      let { studentId: n } = mY.parse(t);
      return i.createExam(n);
    }),
    e.handle(`exam:createPractice`, (e, t) => {
      let { chapter: n } = hY.parse(t);
      return i.createPractice(n);
    }),
    e.handle(`exam:finish`, (e, t) => {
      let { sessionId: n, answers: r, reason: a } = _Y.parse(t),
        o = Object.fromEntries(
          Object.entries(r).map(([e, t]) => [Number(e), t]),
        );
      return i.finish(n, o, a);
    }),
    e.handle(`exam:reportViolation`, (e, t) => {
      let { sessionId: n, answers: r } = vY.parse(t),
        a = Object.fromEntries(
          Object.entries(r ?? {}).map(([e, t]) => [Number(e), t]),
        );
      return i.reportViolation(n, a);
    }),
    e.handle(`exam:discard`, (e, t) => {
      let { sessionId: n } = yY.parse(t);
      i.discard(n);
    }));
}
L.default && p.app.quit();
var xY = (function (e) {
    return (0, R.config)({ path: e, quiet: !0 }).parsed ?? {};
  })(m.default.join(p.app.getAppPath(), `.env`)),
  SY = (function (e) {
    w4(e);
    let t = new h.default(e);
    return (
      t.pragma(`journal_mode = WAL`),
      t.pragma(`foreign_keys = ON`),
      xo(t, { schema: T4 })
    );
  })(m.default.join(p.app.getPath(`userData`), `vlr-professor.db`)),
  CY = new dY(SY),
  wY = () => {
    let e = new p.BrowserWindow({
      width: 1280,
      height: 800,
      backgroundColor: `#000000`,
      webPreferences: { preload: m.default.join(__dirname, `preload.cjs`) },
    });
    (e.loadFile(
      m.default.join(__dirname, `../renderer/main_window/index.html`),
    ),
      p.app.isPackaged || e.webContents.openDevTools(),
      e.on(`close`, (t) => {
        CY.hasActiveExam() &&
          (t.preventDefault(), e.webContents.send(`exam:antiCheatEvent`));
      }),
      e.on(`minimize`, () => {
        CY.hasActiveExam() && e.webContents.send(`exam:antiCheatEvent`);
      }));
  },
  TY = [{ name: `Excel`, extensions: [`xlsx`] }];
(p.app.whenReady().then(() => {
  (bY(p.ipcMain, {
    db: SY,
    env: xY,
    examStore: CY,
    files: {
      pickXlsx: async () => {
        let e = await p.dialog.showOpenDialog({
          properties: [`openFile`],
          filters: TY,
        });
        return e.canceled ? null : (e.filePaths[0] ?? null);
      },
      saveXlsx: async (e) => {
        let t = await p.dialog.showSaveDialog({ defaultPath: e, filters: TY });
        return t.canceled ? null : (t.filePath ?? null);
      },
    },
  }),
    wY(),
    p.app.on(`activate`, () => {
      p.BrowserWindow.getAllWindows().length === 0 && wY();
    }));
}),
  p.app.on(`window-all-closed`, () => {
    process.platform !== `darwin` && p.app.quit();
  }));
