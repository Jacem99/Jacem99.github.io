(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l2 = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var x2 = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z3 = Symbol.iterator;
      function A2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z3 && a[z3] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B2 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E3(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      E3.prototype.isReactComponent = {};
      E3.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E3.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F2() {
      }
      F2.prototype = E3.prototype;
      function G2(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      var H2 = G2.prototype = new F2();
      H2.constructor = G2;
      C(H2, E3.prototype);
      H2.isPureReactComponent = true;
      var I3 = Array.isArray;
      var J2 = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L2 = { key: true, ref: true, __self: true, __source: true };
      function M2(a, b, e2) {
        var d, c = {}, k3 = null, h2 = null;
        if (null != b) for (d in void 0 !== b.ref && (h2 = b.ref), void 0 !== b.key && (k3 = "" + b.key), b) J2.call(b, d) && !L2.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e2;
        else if (1 < g) {
          for (var f2 = Array(g), m = 0; m < g; m++) f2[m] = arguments[m + 2];
          c.children = f2;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l2, type: a, key: k3, ref: h2, props: c, _owner: K2.current };
      }
      function N3(a, b) {
        return { $$typeof: l2, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O2(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l2;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P2 = /\/+/g;
      function Q2(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R3(a, b, e2, d, c) {
        var k3 = typeof a;
        if ("undefined" === k3 || "boolean" === k3) a = null;
        var h2 = false;
        if (null === a) h2 = true;
        else switch (k3) {
          case "string":
          case "number":
            h2 = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l2:
              case n:
                h2 = true;
            }
        }
        if (h2) return h2 = a, c = c(h2), a = "" === d ? "." + Q2(h2, 0) : d, I3(c) ? (e2 = "", null != a && (e2 = a.replace(P2, "$&/") + "/"), R3(c, b, e2, "", function(a2) {
          return a2;
        })) : null != c && (O2(c) && (c = N3(c, e2 + (!c.key || h2 && h2.key === c.key ? "" : ("" + c.key).replace(P2, "$&/") + "/") + a)), b.push(c)), 1;
        h2 = 0;
        d = "" === d ? "." : d + ":";
        if (I3(a)) for (var g = 0; g < a.length; g++) {
          k3 = a[g];
          var f2 = d + Q2(k3, g);
          h2 += R3(k3, b, e2, f2, c);
        }
        else if (f2 = A2(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k3 = a.next()).done; ) k3 = k3.value, f2 = d + Q2(k3, g++), h2 += R3(k3, b, e2, f2, c);
        else if ("object" === k3) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h2;
      }
      function S(a, b, e2) {
        if (null == a) return a;
        var d = [], c = 0;
        R3(a, d, "", "", function(a2) {
          return b.call(e2, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U3 = { current: null };
      var V2 = { transition: null };
      var W3 = { ReactCurrentDispatcher: U3, ReactCurrentBatchConfig: V2, ReactCurrentOwner: K2 };
      function X3() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e2) {
        S(a, function() {
          b.apply(this, arguments);
        }, e2);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O2(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E3;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G2;
      exports.StrictMode = q2;
      exports.Suspense = w2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W3;
      exports.act = X3;
      exports.cloneElement = function(a, b, e2) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k3 = a.ref, h2 = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k3 = b.ref, h2 = K2.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f2 in b) J2.call(b, f2) && !L2.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
        }
        var f2 = arguments.length - 2;
        if (1 === f2) d.children = e2;
        else if (1 < f2) {
          g = Array(f2);
          for (var m = 0; m < f2; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l2, type: a.type, key: c, ref: k3, props: d, _owner: h2 };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M2;
      exports.createFactory = function(a) {
        var b = M2.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O2;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x2, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V2.transition;
        V2.transition = {};
        try {
          a();
        } finally {
          V2.transition = b;
        }
      };
      exports.unstable_act = X3;
      exports.useCallback = function(a, b) {
        return U3.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U3.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U3.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U3.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U3.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e2) {
        return U3.current.useImperativeHandle(a, b, e2);
      };
      exports.useInsertionEffect = function(a, b) {
        return U3.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U3.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U3.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e2) {
        return U3.current.useReducer(a, b, e2);
      };
      exports.useRef = function(a) {
        return U3.current.useRef(a);
      };
      exports.useState = function(a) {
        return U3.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e2) {
        return U3.current.useSyncExternalStore(a, b, e2);
      };
      exports.useTransition = function() {
        return U3.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f2(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e2 = a[d];
          if (0 < g(e2, b)) a[d] = b, a[c] = e2, c = d;
          else break a;
        }
      }
      function h2(a) {
        return 0 === a.length ? null : a[0];
      }
      function k3(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e2 = a.length, w2 = e2 >>> 1; d < w2; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x2 = a[n];
            if (0 > g(C, c)) n < e2 && 0 > g(x2, C) ? (a[d] = x2, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e2 && 0 > g(x2, c)) a[d] = x2, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l2 = performance;
        exports.unstable_now = function() {
          return l2.now();
        };
      } else {
        p = Date, q2 = p.now();
        exports.unstable_now = function() {
          return p.now() - q2;
        };
      }
      var l2;
      var p;
      var q2;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z3 = false;
      var A2 = false;
      var B2 = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E3 = "function" === typeof clearTimeout ? clearTimeout : null;
      var F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G2(a) {
        for (var b = h2(t); null !== b; ) {
          if (null === b.callback) k3(t);
          else if (b.startTime <= a) k3(t), b.sortIndex = b.expirationTime, f2(r, b);
          else break;
          b = h2(t);
        }
      }
      function H2(a) {
        B2 = false;
        G2(a);
        if (!A2) if (null !== h2(r)) A2 = true, I3(J2);
        else {
          var b = h2(t);
          null !== b && K2(H2, b.startTime - a);
        }
      }
      function J2(a, b) {
        A2 = false;
        B2 && (B2 = false, E3(L2), L2 = -1);
        z3 = true;
        var c = y;
        try {
          G2(b);
          for (v = h2(r); null !== v && (!(v.expirationTime > b) || a && !M2()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e2 = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e2 ? v.callback = e2 : v === h2(r) && k3(r);
              G2(b);
            } else k3(r);
            v = h2(r);
          }
          if (null !== v) var w2 = true;
          else {
            var m = h2(t);
            null !== m && K2(H2, m.startTime - b);
            w2 = false;
          }
          return w2;
        } finally {
          v = null, y = c, z3 = false;
        }
      }
      var N3 = false;
      var O2 = null;
      var L2 = -1;
      var P2 = 5;
      var Q2 = -1;
      function M2() {
        return exports.unstable_now() - Q2 < P2 ? false : true;
      }
      function R3() {
        if (null !== O2) {
          var a = exports.unstable_now();
          Q2 = a;
          var b = true;
          try {
            b = O2(true, a);
          } finally {
            b ? S() : (N3 = false, O2 = null);
          }
        } else N3 = false;
      }
      var S;
      if ("function" === typeof F2) S = function() {
        F2(R3);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U3 = T.port2;
        T.port1.onmessage = R3;
        S = function() {
          U3.postMessage(null);
        };
      } else S = function() {
        D2(R3, 0);
      };
      var T;
      var U3;
      function I3(a) {
        O2 = a;
        N3 || (N3 = true, S());
      }
      function K2(a, b) {
        L2 = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z3 || (A2 = true, I3(J2));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h2(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e2 = -1;
            break;
          case 2:
            e2 = 250;
            break;
          case 5:
            e2 = 1073741823;
            break;
          case 4:
            e2 = 1e4;
            break;
          default:
            e2 = 5e3;
        }
        e2 = c + e2;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e2, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f2(t, a), null === h2(r) && a === h2(t) && (B2 ? (E3(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e2, f2(r, a), A2 || z3 || (A2 = true, I3(J2)));
        return a;
      };
      exports.unstable_shouldYield = M2;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa2 = require_react();
      var ca2 = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da2 = /* @__PURE__ */ new Set();
      var ea2 = {};
      function fa2(a, b) {
        ha2(a, b);
        ha2(a + "Capture", b);
      }
      function ha2(a, b) {
        ea2[a] = b;
        for (a = 0; a < b.length; a++) da2.add(b[a]);
      }
      var ia2 = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la2 = {};
      var ma2 = {};
      function oa2(a) {
        if (ja.call(ma2, a)) return true;
        if (ja.call(la2, a)) return false;
        if (ka2.test(a)) return ma2[a] = true;
        la2[a] = true;
        return false;
      }
      function pa2(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa2(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa2(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e2, f2, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e2;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f2;
        this.removeEmptyString = g;
      }
      var z3 = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z3[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z3[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z3[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z3[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z3[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z3[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z3[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra2 = /[\-:]([a-z])/g;
      function sa2(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra2,
          sa2
        );
        z3[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z3.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta2(a, b, c, d) {
        var e2 = z3.hasOwnProperty(b) ? z3[b] : null;
        if (null !== e2 ? 0 !== e2.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa2(b, c, e2, d) && (c = null), d || null === e2 ? oa2(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e2.mustUseProperty ? a[e2.propertyName] = null === c ? 3 === e2.type ? false : "" : c : (b = e2.attributeName, d = e2.attributeNamespace, null === c ? a.removeAttribute(b) : (e2 = e2.type, c = 3 === e2 || 4 === e2 && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua2 = aa2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va2 = /* @__PURE__ */ Symbol.for("react.element");
      var wa2 = /* @__PURE__ */ Symbol.for("react.portal");
      var ya2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var za2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa2 = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba2 = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca2 = /* @__PURE__ */ Symbol.for("react.context");
      var Da2 = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa2 = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga2 = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha2 = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia2 = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja2 = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja2 && a[Ja2] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A2 = Object.assign;
      var La2;
      function Ma2(a) {
        if (void 0 === La2) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La2 = b && b[1] || "";
        }
        return "\n" + La2 + a;
      }
      var Na2 = false;
      function Oa2(a, b) {
        if (!a || Na2) return "";
        Na2 = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l2) {
              var d = l2;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l2) {
              d = l2;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l2) {
              d = l2;
            }
            a();
          }
        } catch (l2) {
          if (l2 && d && "string" === typeof l2.stack) {
            for (var e2 = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e2.length - 1, h2 = f2.length - 1; 1 <= g && 0 <= h2 && e2[g] !== f2[h2]; ) h2--;
            for (; 1 <= g && 0 <= h2; g--, h2--) if (e2[g] !== f2[h2]) {
              if (1 !== g || 1 !== h2) {
                do
                  if (g--, h2--, 0 > h2 || e2[g] !== f2[h2]) {
                    var k3 = "\n" + e2[g].replace(" at new ", " at ");
                    a.displayName && k3.includes("<anonymous>") && (k3 = k3.replace("<anonymous>", a.displayName));
                    return k3;
                  }
                while (1 <= g && 0 <= h2);
              }
              break;
            }
          }
        } finally {
          Na2 = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma2(a) : "";
      }
      function Pa2(a) {
        switch (a.tag) {
          case 5:
            return Ma2(a.type);
          case 16:
            return Ma2("Lazy");
          case 13:
            return Ma2("Suspense");
          case 19:
            return Ma2("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa2(a.type, false), a;
          case 11:
            return a = Oa2(a.type.render, false), a;
          case 1:
            return a = Oa2(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa2(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya2:
            return "Fragment";
          case wa2:
            return "Portal";
          case Aa2:
            return "Profiler";
          case za2:
            return "StrictMode";
          case Ea2:
            return "Suspense";
          case Fa2:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca2:
            return (a.displayName || "Context") + ".Consumer";
          case Ba2:
            return (a._context.displayName || "Context") + ".Provider";
          case Da2:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga2:
            return b = a.displayName || null, null !== b ? b : Qa2(a.type) || "Memo";
          case Ha2:
            b = a._payload;
            a = a._init;
            try {
              return Qa2(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra2(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa2(b);
          case 8:
            return b === za2 ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa2(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta2(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta2(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e2 = c.get, f2 = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e2.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f2.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va2(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa2(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta2(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa2(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya2(a, b) {
        var c = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa2(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta2(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa2(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa2(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa2(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e2 = 0; e2 < c.length; e2++) b["$" + c[e2]] = true;
          for (c = 0; c < a.length; c++) e2 = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e2 && (a[c].selected = e2), e2 && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa2(c);
          b = null;
          for (e2 = 0; e2 < a.length; e2++) {
            if (a[e2].value === c) {
              a[e2].selected = true;
              d && (a[e2].defaultSelected = true);
              return;
            }
            null !== b || a[e2].disabled || (b = a[e2]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa2(c) };
      }
      function ib(a, b) {
        var c = Sa2(b.value), d = Sa2(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e2) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e2);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e2 = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e2) : a[c] = e2;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia2) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e2, f2, g, h2, k3) {
        var l2 = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l2);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e2, f2, g, h2, k3) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e2, f2, g, h2, k3) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l2 = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l2);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e2 = c.return;
          if (null === e2) break;
          var f2 = e2.alternate;
          if (null === f2) {
            d = e2.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e2.child === f2.child) {
            for (f2 = e2.child; f2; ) {
              if (f2 === c) return Xb(e2), a;
              if (f2 === d) return Xb(e2), b;
              f2 = f2.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e2, d = f2;
          else {
            for (var g = false, h2 = e2.child; h2; ) {
              if (h2 === c) {
                g = true;
                c = e2;
                d = f2;
                break;
              }
              if (h2 === d) {
                g = true;
                d = e2;
                c = f2;
                break;
              }
              h2 = h2.sibling;
            }
            if (!g) {
              for (h2 = f2.child; h2; ) {
                if (h2 === c) {
                  g = true;
                  c = f2;
                  d = e2;
                  break;
                }
                if (h2 === d) {
                  g = true;
                  d = f2;
                  c = e2;
                  break;
                }
                h2 = h2.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca2.unstable_scheduleCallback;
      var bc2 = ca2.unstable_cancelCallback;
      var cc2 = ca2.unstable_shouldYield;
      var dc2 = ca2.unstable_requestPaint;
      var B2 = ca2.unstable_now;
      var ec2 = ca2.unstable_getCurrentPriorityLevel;
      var fc2 = ca2.unstable_ImmediatePriority;
      var gc2 = ca2.unstable_UserBlockingPriority;
      var hc2 = ca2.unstable_NormalPriority;
      var ic2 = ca2.unstable_LowPriority;
      var jc2 = ca2.unstable_IdlePriority;
      var kc2 = null;
      var lc2 = null;
      function mc2(a) {
        if (lc2 && "function" === typeof lc2.onCommitFiberRoot) try {
          lc2.onCommitFiberRoot(kc2, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc2 = Math.clz32 ? Math.clz32 : nc2;
      var pc2 = Math.log;
      var qc = Math.LN2;
      function nc2(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc2(a) / qc | 0) | 0;
      }
      var rc2 = 64;
      var sc2 = 4194304;
      function tc2(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc2(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e2 = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h2 = g & ~e2;
          0 !== h2 ? d = tc2(h2) : (f2 &= g, 0 !== f2 && (d = tc2(f2)));
        } else g = c & ~e2, 0 !== g ? d = tc2(g) : 0 !== f2 && (d = tc2(f2));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e2) && (e2 = d & -d, f2 = b & -b, e2 >= f2 || 16 === e2 && 0 !== (f2 & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc2(b), e2 = 1 << c, d |= a[c], b &= ~e2;
        return d;
      }
      function vc2(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc2(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e2 = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
          var g = 31 - oc2(f2), h2 = 1 << g, k3 = e2[g];
          if (-1 === k3) {
            if (0 === (h2 & c) || 0 !== (h2 & d)) e2[g] = vc2(h2, b);
          } else k3 <= b && (a.expiredLanes |= h2);
          f2 &= ~h2;
        }
      }
      function xc2(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc2() {
        var a = rc2;
        rc2 <<= 1;
        0 === (rc2 & 4194240) && (rc2 = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac2(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc2(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e2 = 31 - oc2(c), f2 = 1 << e2;
          b[e2] = 0;
          d[e2] = -1;
          a[e2] = -1;
          c &= ~f2;
        }
      }
      function Cc2(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc2(c), e2 = 1 << d;
          e2 & b | a[d] & b && (a[d] |= b);
          c &= ~e2;
        }
      }
      var C = 0;
      function Dc2(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec2;
      var Fc2;
      var Gc;
      var Hc2;
      var Ic2;
      var Jc2 = false;
      var Kc = [];
      var Lc2 = null;
      var Mc2 = null;
      var Nc2 = null;
      var Oc2 = /* @__PURE__ */ new Map();
      var Pc2 = /* @__PURE__ */ new Map();
      var Qc2 = [];
      var Rc2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc2(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc2 = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc2 = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc2 = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc2.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc2.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e2, f2) {
        if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e2] }, null !== b && (b = Cb(b), null !== b && Fc2(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e2 && -1 === b.indexOf(e2) && b.push(e2);
        return a;
      }
      function Uc2(a, b, c, d, e2) {
        switch (b) {
          case "focusin":
            return Lc2 = Tc(Lc2, a, b, c, d, e2), true;
          case "dragenter":
            return Mc2 = Tc(Mc2, a, b, c, d, e2), true;
          case "mouseover":
            return Nc2 = Tc(Nc2, a, b, c, d, e2), true;
          case "pointerover":
            var f2 = e2.pointerId;
            Oc2.set(f2, Tc(Oc2.get(f2) || null, a, b, c, d, e2));
            return true;
          case "gotpointercapture":
            return f2 = e2.pointerId, Pc2.set(f2, Tc(Pc2.get(f2) || null, a, b, c, d, e2)), true;
        }
        return false;
      }
      function Vc2(a) {
        var b = Wc2(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic2(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc2(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc2(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc2(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc2(a) && c.delete(b);
      }
      function $c() {
        Jc2 = false;
        null !== Lc2 && Xc2(Lc2) && (Lc2 = null);
        null !== Mc2 && Xc2(Mc2) && (Mc2 = null);
        null !== Nc2 && Xc2(Nc2) && (Nc2 = null);
        Oc2.forEach(Zc);
        Pc2.forEach(Zc);
      }
      function ad2(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc2 || (Jc2 = true, ca2.unstable_scheduleCallback(ca2.unstable_NormalPriority, $c)));
      }
      function bd2(a) {
        function b(b2) {
          return ad2(b2, a);
        }
        if (0 < Kc.length) {
          ad2(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc2 && ad2(Lc2, a);
        null !== Mc2 && ad2(Mc2, a);
        null !== Nc2 && ad2(Nc2, a);
        Oc2.forEach(b);
        Pc2.forEach(b);
        for (c = 0; c < Qc2.length; c++) d = Qc2[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc2.length && (c = Qc2[0], null === c.blockedOn); ) Vc2(c), null === c.blockedOn && Qc2.shift();
      }
      var cd2 = ua2.ReactCurrentBatchConfig;
      var dd = true;
      function ed2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function gd2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e2 = Yc2(a, b, c, d);
          if (null === e2) hd2(a, b, d, id2, c), Sc2(a, d);
          else if (Uc2(e2, a, b, c, d)) d.stopPropagation();
          else if (Sc2(a, d), b & 4 && -1 < Rc2.indexOf(a)) {
            for (; null !== e2; ) {
              var f2 = Cb(e2);
              null !== f2 && Ec2(f2);
              f2 = Yc2(a, b, c, d);
              null === f2 && hd2(a, b, d, id2, c);
              if (f2 === e2) break;
              e2 = f2;
            }
            null !== e2 && d.stopPropagation();
          } else hd2(a, b, d, null, c);
        }
      }
      var id2 = null;
      function Yc2(a, b, c, d) {
        id2 = null;
        a = xb(d);
        a = Wc2(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id2 = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec2()) {
              case fc2:
                return 1;
              case gc2:
                return 4;
              case hc2:
              case ic2:
                return 16;
              case jc2:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd2 = null;
      var ld2 = null;
      var md2 = null;
      function nd() {
        if (md2) return md2;
        var a, b = ld2, c = b.length, d, e2 = "value" in kd2 ? kd2.value : kd2.textContent, f2 = e2.length;
        for (a = 0; a < c && b[a] === e2[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e2[f2 - d]; d++) ;
        return md2 = e2.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od2(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd2() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e2, f2, g) {
          this._reactName = b2;
          this._targetInst = e2;
          this.type = d;
          this.nativeEvent = f2;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
          this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd2 : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd2);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd2);
        }, persist: function() {
        }, isPersistent: pd2 });
        return b;
      }
      var sd2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td2 = rd(sd2);
      var ud2 = A2({}, sd2, { view: 0, detail: 0 });
      var vd2 = rd(ud2);
      var wd2;
      var xd2;
      var yd2;
      var Ad2 = A2({}, ud2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd2 && (yd2 && "mousemove" === a.type ? (wd2 = a.screenX - yd2.screenX, xd2 = a.screenY - yd2.screenY) : xd2 = wd2 = 0, yd2 = a);
        return wd2;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd2;
      } });
      var Bd2 = rd(Ad2);
      var Cd = A2({}, Ad2, { dataTransfer: 0 });
      var Dd2 = rd(Cd);
      var Ed2 = A2({}, ud2, { relatedTarget: 0 });
      var Fd2 = rd(Ed2);
      var Gd = A2({}, sd2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd2 = rd(Gd);
      var Id2 = A2({}, sd2, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id2);
      var Kd = A2({}, sd2, { data: 0 });
      var Ld2 = rd(Kd);
      var Md2 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od2 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd2(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od2[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd2;
      }
      var Qd2 = A2({}, ud2, { key: function(a) {
        if (a.key) {
          var b = Md2[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od2(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od2(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od2(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd2 = rd(Qd2);
      var Sd = A2({}, Ad2, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td2 = rd(Sd);
      var Ud = A2({}, ud2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd2 = rd(Ud);
      var Wd = A2({}, sd2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd2 = A2({}, Ad2, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd2 = rd(Yd2);
      var $d2 = [9, 13, 27, 32];
      var ae3 = ia2 && "CompositionEvent" in window;
      var be3 = null;
      ia2 && "documentMode" in document && (be3 = document.documentMode);
      var ce3 = ia2 && "TextEvent" in window && !be3;
      var de3 = ia2 && (!ae3 || be3 && 8 < be3 && 11 >= be3);
      var ee2 = String.fromCharCode(32);
      var fe3 = false;
      function ge2(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d2.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he3(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie3 = false;
      function je3(a, b) {
        switch (a) {
          case "compositionend":
            return he3(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe3 = true;
            return ee2;
          case "textInput":
            return a = b.data, a === ee2 && fe3 ? null : a;
          default:
            return null;
        }
      }
      function ke3(a, b) {
        if (ie3) return "compositionend" === a || !ae3 && ge2(a, b) ? (a = nd(), md2 = ld2 = kd2 = null, ie3 = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de3 && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le3 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le3[a.type] : "textarea" === b ? true : false;
      }
      function ne3(a, b, c, d) {
        Eb(d);
        b = oe3(b, "onChange");
        0 < b.length && (c = new td2("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe3 = null;
      var qe3 = null;
      function re3(a) {
        se3(a, 0);
      }
      function te3(a) {
        var b = ue3(a);
        if (Wa2(b)) return a;
      }
      function ve3(a, b) {
        if ("change" === a) return b;
      }
      var we3 = false;
      if (ia2) {
        if (ia2) {
          ye3 = "oninput" in document;
          if (!ye3) {
            ze3 = document.createElement("div");
            ze3.setAttribute("oninput", "return;");
            ye3 = "function" === typeof ze3.oninput;
          }
          xe3 = ye3;
        } else xe3 = false;
        we3 = xe3 && (!document.documentMode || 9 < document.documentMode);
      }
      var xe3;
      var ye3;
      var ze3;
      function Ae3() {
        pe3 && (pe3.detachEvent("onpropertychange", Be3), qe3 = pe3 = null);
      }
      function Be3(a) {
        if ("value" === a.propertyName && te3(qe3)) {
          var b = [];
          ne3(b, qe3, a, xb(a));
          Jb(re3, b);
        }
      }
      function Ce3(a, b, c) {
        "focusin" === a ? (Ae3(), pe3 = b, qe3 = c, pe3.attachEvent("onpropertychange", Be3)) : "focusout" === a && Ae3();
      }
      function De3(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te3(qe3);
      }
      function Ee3(a, b) {
        if ("click" === a) return te3(b);
      }
      function Fe2(a, b) {
        if ("input" === a || "change" === a) return te3(b);
      }
      function Ge3(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He3 = "function" === typeof Object.is ? Object.is : Ge3;
      function Ie3(a, b) {
        if (He3(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e2 = c[d];
          if (!ja.call(b, e2) || !He3(a[e2], b[e2])) return false;
        }
        return true;
      }
      function Je3(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke3(a, b) {
        var c = Je3(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je3(c);
        }
      }
      function Le3(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le3(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me3() {
        for (var a = window, b = Xa2(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa2(a.document);
        }
        return b;
      }
      function Ne3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe3(a) {
        var b = Me3(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le3(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne3(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e2 = c.textContent.length, f2 = Math.min(d.start, e2);
              d = void 0 === d.end ? f2 : Math.min(d.end, e2);
              !a.extend && f2 > d && (e2 = d, d = f2, f2 = e2);
              e2 = Ke3(c, f2);
              var g = Ke3(
                c,
                d
              );
              e2 && g && (1 !== a.rangeCount || a.anchorNode !== e2.node || a.anchorOffset !== e2.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e2.node, e2.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe3 = ia2 && "documentMode" in document && 11 >= document.documentMode;
      var Qe3 = null;
      var Re3 = null;
      var Se3 = null;
      var Te3 = false;
      function Ue3(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te3 || null == Qe3 || Qe3 !== Xa2(d) || (d = Qe3, "selectionStart" in d && Ne3(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se3 && Ie3(Se3, d) || (Se3 = d, d = oe3(Re3, "onSelect"), 0 < d.length && (b = new td2("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe3)));
      }
      function Ve2(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We3 = { animationend: Ve2("Animation", "AnimationEnd"), animationiteration: Ve2("Animation", "AnimationIteration"), animationstart: Ve2("Animation", "AnimationStart"), transitionend: Ve2("Transition", "TransitionEnd") };
      var Xe3 = {};
      var Ye3 = {};
      ia2 && (Ye3 = document.createElement("div").style, "AnimationEvent" in window || (delete We3.animationend.animation, delete We3.animationiteration.animation, delete We3.animationstart.animation), "TransitionEvent" in window || delete We3.transitionend.transition);
      function Ze3(a) {
        if (Xe3[a]) return Xe3[a];
        if (!We3[a]) return a;
        var b = We3[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye3) return Xe3[a] = b[c];
        return a;
      }
      var $e3 = Ze3("animationend");
      var af = Ze3("animationiteration");
      var bf = Ze3("animationstart");
      var cf = Ze3("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa2(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e3, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha2("onMouseEnter", ["mouseout", "mouseover"]);
      ha2("onMouseLeave", ["mouseout", "mouseover"]);
      ha2("onPointerEnter", ["pointerout", "pointerover"]);
      ha2("onPointerLeave", ["pointerout", "pointerover"]);
      fa2("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa2("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa2("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa2("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se3(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e2 = d.event;
          d = d.listeners;
          a: {
            var f2 = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h2 = d[g], k3 = h2.instance, l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
            else for (g = 0; g < d.length; g++) {
              h2 = d[g];
              k3 = h2.instance;
              l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da2.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e2 = ed2;
            break;
          case 4:
            e2 = gd2;
            break;
          default:
            e2 = fd;
        }
        c = e2.bind(null, b, c, a);
        e2 = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e2 = true);
        d ? void 0 !== e2 ? a.addEventListener(b, c, { capture: true, passive: e2 }) : a.addEventListener(b, c, true) : void 0 !== e2 ? a.addEventListener(b, c, { passive: e2 }) : a.addEventListener(b, c, false);
      }
      function hd2(a, b, c, d, e2) {
        var f2 = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h2 = d.stateNode.containerInfo;
            if (h2 === e2 || 8 === h2.nodeType && h2.parentNode === e2) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k3 = g.tag;
              if (3 === k3 || 4 === k3) {
                if (k3 = g.stateNode.containerInfo, k3 === e2 || 8 === k3.nodeType && k3.parentNode === e2) return;
              }
              g = g.return;
            }
            for (; null !== h2; ) {
              g = Wc2(h2);
              if (null === g) return;
              k3 = g.tag;
              if (5 === k3 || 6 === k3) {
                d = f2 = g;
                continue a;
              }
              h2 = h2.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f2, e3 = xb(c), g2 = [];
          a: {
            var h3 = df.get(a);
            if (void 0 !== h3) {
              var k4 = td2, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od2(c)) break a;
                case "keydown":
                case "keyup":
                  k4 = Rd2;
                  break;
                case "focusin":
                  n = "focus";
                  k4 = Fd2;
                  break;
                case "focusout":
                  n = "blur";
                  k4 = Fd2;
                  break;
                case "beforeblur":
                case "afterblur":
                  k4 = Fd2;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k4 = Bd2;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k4 = Dd2;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k4 = Vd2;
                  break;
                case $e3:
                case af:
                case bf:
                  k4 = Hd2;
                  break;
                case cf:
                  k4 = Xd;
                  break;
                case "scroll":
                  k4 = vd2;
                  break;
                case "wheel":
                  k4 = Zd2;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k4 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k4 = Td2;
              }
              var t = 0 !== (b & 4), J2 = !t && "scroll" === a, x2 = t ? null !== h3 ? h3 + "Capture" : null : h3;
              t = [];
              for (var w2 = d2, u; null !== w2; ) {
                u = w2;
                var F2 = u.stateNode;
                5 === u.tag && null !== F2 && (u = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t.push(tf(w2, F2, u))));
                if (J2) break;
                w2 = w2.return;
              }
              0 < t.length && (h3 = new k4(h3, n, null, c, e3), g2.push({ event: h3, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h3 = "mouseover" === a || "pointerover" === a;
              k4 = "mouseout" === a || "pointerout" === a;
              if (h3 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc2(n) || n[uf])) break a;
              if (k4 || h3) {
                h3 = e3.window === e3 ? e3 : (h3 = e3.ownerDocument) ? h3.defaultView || h3.parentWindow : window;
                if (k4) {
                  if (n = c.relatedTarget || c.toElement, k4 = d2, n = n ? Wc2(n) : null, null !== n && (J2 = Vb(n), n !== J2 || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k4 = null, n = d2;
                if (k4 !== n) {
                  t = Bd2;
                  F2 = "onMouseLeave";
                  x2 = "onMouseEnter";
                  w2 = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td2, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
                  J2 = null == k4 ? h3 : ue3(k4);
                  u = null == n ? h3 : ue3(n);
                  h3 = new t(F2, w2 + "leave", k4, c, e3);
                  h3.target = J2;
                  h3.relatedTarget = u;
                  F2 = null;
                  Wc2(e3) === d2 && (t = new t(x2, w2 + "enter", n, c, e3), t.target = u, t.relatedTarget = J2, F2 = t);
                  J2 = F2;
                  if (k4 && n) b: {
                    t = k4;
                    x2 = n;
                    w2 = 0;
                    for (u = t; u; u = vf(u)) w2++;
                    u = 0;
                    for (F2 = x2; F2; F2 = vf(F2)) u++;
                    for (; 0 < w2 - u; ) t = vf(t), w2--;
                    for (; 0 < u - w2; ) x2 = vf(x2), u--;
                    for (; w2--; ) {
                      if (t === x2 || null !== x2 && t === x2.alternate) break b;
                      t = vf(t);
                      x2 = vf(x2);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k4 && wf(g2, h3, k4, t, false);
                  null !== n && null !== J2 && wf(g2, J2, n, t, true);
                }
              }
            }
            a: {
              h3 = d2 ? ue3(d2) : window;
              k4 = h3.nodeName && h3.nodeName.toLowerCase();
              if ("select" === k4 || "input" === k4 && "file" === h3.type) var na2 = ve3;
              else if (me3(h3)) if (we3) na2 = Fe2;
              else {
                na2 = De3;
                var xa2 = Ce3;
              }
              else (k4 = h3.nodeName) && "input" === k4.toLowerCase() && ("checkbox" === h3.type || "radio" === h3.type) && (na2 = Ee3);
              if (na2 && (na2 = na2(a, d2))) {
                ne3(g2, na2, c, e3);
                break a;
              }
              xa2 && xa2(a, h3, d2);
              "focusout" === a && (xa2 = h3._wrapperState) && xa2.controlled && "number" === h3.type && cb(h3, "number", h3.value);
            }
            xa2 = d2 ? ue3(d2) : window;
            switch (a) {
              case "focusin":
                if (me3(xa2) || "true" === xa2.contentEditable) Qe3 = xa2, Re3 = d2, Se3 = null;
                break;
              case "focusout":
                Se3 = Re3 = Qe3 = null;
                break;
              case "mousedown":
                Te3 = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te3 = false;
                Ue3(g2, c, e3);
                break;
              case "selectionchange":
                if (Pe3) break;
              case "keydown":
              case "keyup":
                Ue3(g2, c, e3);
            }
            var $a2;
            if (ae3) b: {
              switch (a) {
                case "compositionstart":
                  var ba2 = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba2 = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba2 = "onCompositionUpdate";
                  break b;
              }
              ba2 = void 0;
            }
            else ie3 ? ge2(a, c) && (ba2 = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba2 = "onCompositionStart");
            ba2 && (de3 && "ko" !== c.locale && (ie3 || "onCompositionStart" !== ba2 ? "onCompositionEnd" === ba2 && ie3 && ($a2 = nd()) : (kd2 = e3, ld2 = "value" in kd2 ? kd2.value : kd2.textContent, ie3 = true)), xa2 = oe3(d2, ba2), 0 < xa2.length && (ba2 = new Ld2(ba2, a, null, c, e3), g2.push({ event: ba2, listeners: xa2 }), $a2 ? ba2.data = $a2 : ($a2 = he3(c), null !== $a2 && (ba2.data = $a2))));
            if ($a2 = ce3 ? je3(a, c) : ke3(a, c)) d2 = oe3(d2, "onBeforeInput"), 0 < d2.length && (e3 = new Ld2("onBeforeInput", "beforeinput", null, c, e3), g2.push({ event: e3, listeners: d2 }), e3.data = $a2);
          }
          se3(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe3(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e2 = a, f2 = e2.stateNode;
          5 === e2.tag && null !== f2 && (e2 = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e2)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e2)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e2) {
        for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
          var h2 = c, k3 = h2.alternate, l2 = h2.stateNode;
          if (null !== k3 && k3 === d) break;
          5 === h2.tag && null !== l2 && (h2 = l2, e2 ? (k3 = Kb(c, f2), null != k3 && g.unshift(tf(c, k3, h2))) : e2 || (k3 = Kb(c, f2), null != k3 && g.push(tf(c, k3, h2))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e2 = c.nextSibling;
          a.removeChild(c);
          if (e2 && 8 === e2.nodeType) if (c = e2.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e2);
              bd2(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e2;
        } while (c);
        bd2(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc2(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue3(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E3(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G2(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H2 = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e2 = {}, f2;
        for (f2 in c) e2[f2] = b[f2];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e2);
        return e2;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E3(Wf);
        E3(H2);
      }
      function ag(a, b, c) {
        if (H2.current !== Vf) throw Error(p(168));
        G2(H2, b);
        G2(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e2 in d) if (!(e2 in b)) throw Error(p(108, Ra2(a) || "Unknown", e2));
        return A2({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H2.current;
        G2(H2, a);
        G2(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E3(Wf), E3(H2), G2(H2, a)) : E3(Wf);
        G2(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e2) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc2, jg), e2;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e2 = 32 - oc2(d) - 1;
        d &= ~(1 << e2);
        c += 1;
        var f2 = 32 - oc2(b) + e2;
        if (30 < f2) {
          var g = e2 - e2 % 5;
          f2 = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e2 -= g;
          rg = 1 << 32 - oc2(b) + e2 | c << e2 | d;
          sg = f2 + a;
        } else rg = 1 << f2 | c << e2 | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I3 = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I3) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I3 = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I3 = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I3) return Fg(a), I3 = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I3 = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua2.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e2 = d, f2 = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
            b = function(a2) {
              var b2 = e2.refs;
              null === a2 ? delete b2[f2] : b2[f2] = a2;
            };
            b._stringRef = f2;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e2(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f2(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h2(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k3(a2, b2, c2, d2) {
          var f3 = c2.type;
          if (f3 === ya2) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha2 && Ng(f3) === b2.type)) return d2 = e2(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l2(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f3) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q2(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va2:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa2:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha2:
                var d2 = b2._init;
                return q2(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e3 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e3 ? null : h2(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va2:
                return c2.key === e3 ? k3(a2, b2, c2, d2) : null;
              case wa2:
                return c2.key === e3 ? l2(a2, b2, c2, d2) : null;
              case Ha2:
                return e3 = c2._init, r(
                  a2,
                  b2,
                  e3(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e3 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e3) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h2(b2, a2, "" + d2, e3);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k3(b2, a2, d2, e3);
              case wa2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e3);
              case Ha2:
                var f3 = d2._init;
                return y(a2, b2, c2, f3(d2._payload), e3);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e3, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e3, g2, h3, k4) {
          for (var l3 = null, m2 = null, u = g2, w2 = g2 = 0, x2 = null; null !== u && w2 < h3.length; w2++) {
            u.index > w2 ? (x2 = u, u = null) : x2 = u.sibling;
            var n2 = r(e3, u, h3[w2], k4);
            if (null === n2) {
              null === u && (u = x2);
              break;
            }
            a && u && null === n2.alternate && b(e3, u);
            g2 = f2(n2, g2, w2);
            null === m2 ? l3 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x2;
          }
          if (w2 === h3.length) return c(e3, u), I3 && tg(e3, w2), l3;
          if (null === u) {
            for (; w2 < h3.length; w2++) u = q2(e3, h3[w2], k4), null !== u && (g2 = f2(u, g2, w2), null === m2 ? l3 = u : m2.sibling = u, m2 = u);
            I3 && tg(e3, w2);
            return l3;
          }
          for (u = d(e3, u); w2 < h3.length; w2++) x2 = y(u, e3, w2, h3[w2], k4), null !== x2 && (a && null !== x2.alternate && u.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m2 ? l3 = x2 : m2.sibling = x2, m2 = x2);
          a && u.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function t(e3, g2, h3, k4) {
          var l3 = Ka(h3);
          if ("function" !== typeof l3) throw Error(p(150));
          h3 = l3.call(h3);
          if (null == h3) throw Error(p(151));
          for (var u = l3 = null, m2 = g2, w2 = g2 = 0, x2 = null, n2 = h3.next(); null !== m2 && !n2.done; w2++, n2 = h3.next()) {
            m2.index > w2 ? (x2 = m2, m2 = null) : x2 = m2.sibling;
            var t2 = r(e3, m2, n2.value, k4);
            if (null === t2) {
              null === m2 && (m2 = x2);
              break;
            }
            a && m2 && null === t2.alternate && b(e3, m2);
            g2 = f2(t2, g2, w2);
            null === u ? l3 = t2 : u.sibling = t2;
            u = t2;
            m2 = x2;
          }
          if (n2.done) return c(
            e3,
            m2
          ), I3 && tg(e3, w2), l3;
          if (null === m2) {
            for (; !n2.done; w2++, n2 = h3.next()) n2 = q2(e3, n2.value, k4), null !== n2 && (g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
            I3 && tg(e3, w2);
            return l3;
          }
          for (m2 = d(e3, m2); !n2.done; w2++, n2 = h3.next()) n2 = y(m2, e3, w2, n2.value, k4), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w2 : n2.key), g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function J2(a2, d2, f3, h3) {
          "object" === typeof f3 && null !== f3 && f3.type === ya2 && null === f3.key && (f3 = f3.props.children);
          if ("object" === typeof f3 && null !== f3) {
            switch (f3.$$typeof) {
              case va2:
                a: {
                  for (var k4 = f3.key, l3 = d2; null !== l3; ) {
                    if (l3.key === k4) {
                      k4 = f3.type;
                      if (k4 === ya2) {
                        if (7 === l3.tag) {
                          c(a2, l3.sibling);
                          d2 = e2(l3, f3.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l3.elementType === k4 || "object" === typeof k4 && null !== k4 && k4.$$typeof === Ha2 && Ng(k4) === l3.type) {
                        c(a2, l3.sibling);
                        d2 = e2(l3, f3.props);
                        d2.ref = Lg(a2, l3, f3);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l3);
                      break;
                    } else b(a2, l3);
                    l3 = l3.sibling;
                  }
                  f3.type === ya2 ? (d2 = Tg(f3.props.children, a2.mode, h3, f3.key), d2.return = a2, a2 = d2) : (h3 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h3), h3.ref = Lg(a2, d2, f3), h3.return = a2, a2 = h3);
                }
                return g(a2);
              case wa2:
                a: {
                  for (l3 = f3.key; null !== d2; ) {
                    if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                      c(a2, d2.sibling);
                      d2 = e2(d2, f3.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f3, a2.mode, h3);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha2:
                return l3 = f3._init, J2(a2, d2, l3(f3._payload), h3);
            }
            if (eb(f3)) return n(a2, d2, f3, h3);
            if (Ka(f3)) return t(a2, d2, f3, h3);
            Mg(a2, f3);
          }
          return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e2(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h3), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J2;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E3(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e2 = b.interleaved;
        null === e2 ? (c.next = c, gh(b)) : (c.next = e2.next, e2.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e2 = d.pending;
          null === e2 ? b.next = b : (b.next = e2.next, e2.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e2 = d.interleaved;
        null === e2 ? (b.next = b, gh(d)) : (b.next = e2.next, e2.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e2 = null, f2 = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f2 ? e2 = f2 = g : f2 = f2.next = g;
              c = c.next;
            } while (null !== c);
            null === f2 ? e2 = f2 = b : f2 = f2.next = b;
          } else e2 = f2 = b;
          c = { baseState: d.baseState, firstBaseUpdate: e2, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e2 = a.updateQueue;
        jh = false;
        var f2 = e2.firstBaseUpdate, g = e2.lastBaseUpdate, h2 = e2.shared.pending;
        if (null !== h2) {
          e2.shared.pending = null;
          var k3 = h2, l2 = k3.next;
          k3.next = null;
          null === g ? f2 = l2 : g.next = l2;
          g = k3;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h2 = m.lastBaseUpdate, h2 !== g && (null === h2 ? m.firstBaseUpdate = l2 : h2.next = l2, m.lastBaseUpdate = k3));
        }
        if (null !== f2) {
          var q2 = e2.baseState;
          g = 0;
          m = l2 = k3 = null;
          h2 = f2;
          do {
            var r = h2.lane, y = h2.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h2.tag,
                payload: h2.payload,
                callback: h2.callback,
                next: null
              });
              a: {
                var n = a, t = h2;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q2 = n.call(y, q2, r);
                      break a;
                    }
                    q2 = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q2, r) : n;
                    if (null === r || void 0 === r) break a;
                    q2 = A2({}, q2, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h2.callback && 0 !== h2.lane && (a.flags |= 64, r = e2.effects, null === r ? e2.effects = [h2] : r.push(h2));
            } else y = { eventTime: y, lane: r, tag: h2.tag, payload: h2.payload, callback: h2.callback, next: null }, null === m ? (l2 = m = y, k3 = q2) : m = m.next = y, g |= r;
            h2 = h2.next;
            if (null === h2) if (h2 = e2.shared.pending, null === h2) break;
            else r = h2, h2 = r.next, r.next = null, e2.lastBaseUpdate = r, e2.shared.pending = null;
          } while (1);
          null === m && (k3 = q2);
          e2.baseState = k3;
          e2.firstBaseUpdate = l2;
          e2.lastBaseUpdate = m;
          b = e2.shared.interleaved;
          if (null !== b) {
            e2 = b;
            do
              g |= e2.lane, e2 = e2.next;
            while (e2 !== b);
          } else null === f2 && (e2.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q2;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e2 = d.callback;
          if (null !== e2) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e2) throw Error(p(191, e2));
            e2.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G2(wh, b);
        G2(vh, a);
        G2(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E3(uh);
        G2(uh, b);
      }
      function zh() {
        E3(uh);
        E3(vh);
        E3(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G2(vh, a), G2(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E3(uh), E3(vh));
      }
      var L2 = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua2.ReactCurrentDispatcher;
      var Gh = ua2.ReactCurrentBatchConfig;
      var Hh = 0;
      var M2 = null;
      var N3 = null;
      var O2 = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P2() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He3(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e2, f2) {
        Hh = f2;
        M2 = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e2);
        if (Jh) {
          f2 = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f2) throw Error(p(301));
            f2 += 1;
            O2 = N3 = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e2);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N3 && null !== N3.next;
        Hh = 0;
        O2 = N3 = M2 = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        return O2;
      }
      function Uh() {
        if (null === N3) {
          var a = M2.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N3.next;
        var b = null === O2 ? M2.memoizedState : O2.next;
        if (null !== b) O2 = b, N3 = a;
        else {
          if (null === a) throw Error(p(310));
          N3 = a;
          a = { memoizedState: N3.memoizedState, baseState: N3.baseState, baseQueue: N3.baseQueue, queue: N3.queue, next: null };
          null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        }
        return O2;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N3, e2 = d.baseQueue, f2 = c.pending;
        if (null !== f2) {
          if (null !== e2) {
            var g = e2.next;
            e2.next = f2.next;
            f2.next = g;
          }
          d.baseQueue = e2 = f2;
          c.pending = null;
        }
        if (null !== e2) {
          f2 = e2.next;
          d = d.baseState;
          var h2 = g = null, k3 = null, l2 = f2;
          do {
            var m = l2.lane;
            if ((Hh & m) === m) null !== k3 && (k3 = k3.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
            else {
              var q2 = {
                lane: m,
                action: l2.action,
                hasEagerState: l2.hasEagerState,
                eagerState: l2.eagerState,
                next: null
              };
              null === k3 ? (h2 = k3 = q2, g = d) : k3 = k3.next = q2;
              M2.lanes |= m;
              rh |= m;
            }
            l2 = l2.next;
          } while (null !== l2 && l2 !== f2);
          null === k3 ? g = d : k3.next = h2;
          He3(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k3;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e2 = a;
          do
            f2 = e2.lane, M2.lanes |= f2, rh |= f2, e2 = e2.next;
          while (e2 !== a);
        } else null === e2 && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e2 = c.pending, f2 = b.memoizedState;
        if (null !== e2) {
          c.pending = null;
          var g = e2 = e2.next;
          do
            f2 = a(f2, g.action), g = g.next;
          while (g !== e2);
          He3(f2, b.memoizedState) || (dh = true);
          b.memoizedState = f2;
          null === b.baseQueue && (b.baseState = f2);
          c.lastRenderedState = f2;
        }
        return [f2, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M2, d = Uh(), e2 = b(), f2 = !He3(d.memoizedState, e2);
        f2 && (d.memoizedState = e2, dh = true);
        d = d.queue;
        $h(ai2.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f2 || null !== O2 && O2.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi2(9, ci2.bind(null, c, d, e2, b), void 0, null);
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e2);
        }
        return e2;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci2(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei2(b) && fi(a);
      }
      function ai2(a, b, c) {
        return c(function() {
          ei2(b) && fi(a);
        });
      }
      function ei2(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He3(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi2(b, a, 1, -1);
      }
      function hi2(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii2.bind(null, M2, a);
        return [b.memoizedState, a];
      }
      function bi2(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji2() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e2 = Th();
        M2.flags |= a;
        e2.memoizedState = bi2(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li2(a, b, c, d) {
        var e2 = Uh();
        d = void 0 === d ? null : d;
        var f2 = void 0;
        if (null !== N3) {
          var g = N3.memoizedState;
          f2 = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e2.memoizedState = bi2(b, c, f2, d);
            return;
          }
        }
        M2.flags |= a;
        e2.memoizedState = bi2(1 | b, c, f2, d);
      }
      function mi2(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li2(2048, 8, a, b);
      }
      function ni2(a, b) {
        return li2(4, 2, a, b);
      }
      function oi2(a, b) {
        return li2(4, 4, a, b);
      }
      function pi2(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi2(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li2(4, 4, pi2.bind(null, b, a), c);
      }
      function ri2() {
      }
      function si2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui2(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He3(c, b) || (c = yc2(), M2.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi2(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi2() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e2 = R3();
          gi2(c, a, d, e2);
          Bi2(c, b, d);
        }
      }
      function ii2(a, b, c) {
        var d = yi(a), e2 = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, e2);
        else {
          var f2 = a.alternate;
          if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
            var g = b.lastRenderedState, h2 = f2(g, c);
            e2.hasEagerState = true;
            e2.eagerState = h2;
            if (He3(h2, g)) {
              var k3 = b.interleaved;
              null === k3 ? (e2.next = e2, gh(b)) : (e2.next = k3.next, k3.next = e2);
              b.interleaved = e2;
              return;
            }
          } catch (l2) {
          } finally {
          }
          c = hh(a, b, e2, d);
          null !== c && (e2 = R3(), gi2(c, a, d, e2), Bi2(c, b, d));
        }
      }
      function zi2(a) {
        var b = a.alternate;
        return a === M2 || null !== b && b === M2;
      }
      function Ai2(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi2(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P2, useContext: P2, useEffect: P2, useImperativeHandle: P2, useInsertionEffect: P2, useLayoutEffect: P2, useMemo: P2, useReducer: P2, useRef: P2, useState: P2, useDebugValue: P2, useDeferredValue: P2, useTransition: P2, useMutableSource: P2, useSyncExternalStore: P2, useId: P2, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi2, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi2.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M2, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi2, useDebugValue: ri2, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi2(false), b = a[0];
        a = vi2.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M2, e2 = Th();
        if (I3) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e2.memoizedState = c;
        var f2 = { value: c, getSnapshot: b };
        e2.queue = f2;
        mi2(ai2.bind(
          null,
          d,
          f2,
          a
        ), [a]);
        d.flags |= 2048;
        bi2(9, ci2.bind(null, d, f2, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q2.identifierPrefix;
        if (I3) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc2(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si2,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi2,
        useInsertionEffect: ni2,
        useLayoutEffect: oi2,
        useMemo: ti2,
        useReducer: Wh,
        useRef: ji2,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri2,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui2(b, N3.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi2,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si2, useContext: eh, useEffect: $h, useImperativeHandle: qi2, useInsertionEffect: ni2, useLayoutEffect: oi2, useMemo: ti2, useReducer: Xh, useRef: ji2, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri2, useDeferredValue: function(a) {
        var b = Uh();
        return null === N3 ? b.memoizedState = a : ui2(b, N3.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi2, unstable_isNewReconciler: false };
      function Ci2(a, b) {
        if (a && a.defaultProps) {
          b = A2({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di2(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A2({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei2 = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.tag = 1;
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R3(), d = yi(a), e2 = mh(c, d);
        e2.tag = 2;
        void 0 !== b && null !== b && (e2.callback = b);
        b = nh(a, e2, d);
        null !== b && (gi2(b, a, d, c), oh(b, a, d));
      } };
      function Fi2(a, b, c, d, e2, f2, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie3(c, d) || !Ie3(e2, f2) : true;
      }
      function Gi2(a, b, c) {
        var d = false, e2 = Vf;
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e2 = Zf(b) ? Xf : H2.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e2) : Vf);
        b = new b(c, f2);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei2;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e2, a.__reactInternalMemoizedMaskedChildContext = f2);
        return b;
      }
      function Hi2(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei2.enqueueReplaceState(b, b.state, null);
      }
      function Ii2(a, b, c, d) {
        var e2 = a.stateNode;
        e2.props = c;
        e2.state = a.memoizedState;
        e2.refs = {};
        kh(a);
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? e2.context = eh(f2) : (f2 = Zf(b) ? Xf : H2.current, e2.context = Yf(a, f2));
        e2.state = a.memoizedState;
        f2 = b.getDerivedStateFromProps;
        "function" === typeof f2 && (Di2(a, b, f2, c), e2.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e2.getSnapshotBeforeUpdate || "function" !== typeof e2.UNSAFE_componentWillMount && "function" !== typeof e2.componentWillMount || (b = e2.state, "function" === typeof e2.componentWillMount && e2.componentWillMount(), "function" === typeof e2.UNSAFE_componentWillMount && e2.UNSAFE_componentWillMount(), b !== e2.state && Ei2.enqueueReplaceState(e2, e2.state, null), qh(a, c, e2, d), e2.state = a.memoizedState);
        "function" === typeof e2.componentDidMount && (a.flags |= 4194308);
      }
      function Ji2(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa2(d), d = d.return;
          while (d);
          var e2 = c;
        } catch (f2) {
          e2 = "\nError generating stack: " + f2.message + "\n" + f2.stack;
        }
        return { value: a, source: b, stack: e2, digest: null };
      }
      function Ki2(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li2(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi2 = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni2(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi2 || (Oi2 = true, Pi2 = d);
          Li2(a, b);
        };
        return c;
      }
      function Qi2(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e2 = b.value;
          c.payload = function() {
            return d(e2);
          };
          c.callback = function() {
            Li2(a, b);
          };
        }
        var f2 = a.stateNode;
        null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
          Li2(a, b);
          "function" !== typeof d && (null === Ri2 ? Ri2 = /* @__PURE__ */ new Set([this]) : Ri2.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si2(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi2();
          var e2 = /* @__PURE__ */ new Set();
          d.set(b, e2);
        } else e2 = d.get(b), void 0 === e2 && (e2 = /* @__PURE__ */ new Set(), d.set(b, e2));
        e2.has(c) || (e2.add(c), a = Ti2.bind(null, a, b, c), b.then(a, a));
      }
      function Ui2(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi2(a, b, c, d, e2) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e2;
        return a;
      }
      var Wi2 = ua2.ReactCurrentOwner;
      var dh = false;
      function Xi2(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi2(a, b, c, d, e2) {
        c = c.render;
        var f2 = b.ref;
        ch(b, e2);
        d = Nh(a, b, c, d, f2, e2);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && c && vg(b);
        b.flags |= 1;
        Xi2(a, b, d, e2);
        return b.child;
      }
      function $i2(a, b, c, d, e2) {
        if (null === a) {
          var f2 = c.type;
          if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e2);
          a = Rg(c.type, null, d, b, b.mode, e2);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f2 = a.child;
        if (0 === (a.lanes & e2)) {
          var g = f2.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie3;
          if (c(g, d) && a.ref === b.ref) return Zi2(a, b, e2);
        }
        b.flags |= 1;
        a = Pg(f2, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e2) {
        if (null !== a) {
          var f2 = a.memoizedProps;
          if (Ie3(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e2)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi2(a, b, e2);
        }
        return cj(a, b, c, d, e2);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e2 = d.children, f2 = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G2(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G2(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f2 ? f2.baseLanes : c;
          G2(ej, fj);
          fj |= d;
        }
        else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G2(ej, fj), fj |= d;
        Xi2(a, b, e2, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e2) {
        var f2 = Zf(c) ? Xf : H2.current;
        f2 = Yf(b, f2);
        ch(b, e2);
        c = Nh(a, b, c, d, f2, e2);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && d && vg(b);
        b.flags |= 1;
        Xi2(a, b, c, e2);
        return b.child;
      }
      function hj(a, b, c, d, e2) {
        if (Zf(c)) {
          var f2 = true;
          cg(b);
        } else f2 = false;
        ch(b, e2);
        if (null === b.stateNode) ij(a, b), Gi2(b, c, d), Ii2(b, c, d, e2), d = true;
        else if (null === a) {
          var g = b.stateNode, h2 = b.memoizedProps;
          g.props = h2;
          var k3 = g.context, l2 = c.contextType;
          "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H2.current, l2 = Yf(b, l2));
          var m = c.getDerivedStateFromProps, q2 = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== d || k3 !== l2) && Hi2(b, g, d, l2);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          k3 = b.memoizedState;
          h2 !== d || r !== k3 || Wf.current || jh ? ("function" === typeof m && (Di2(b, c, m, d), k3 = b.memoizedState), (h2 = jh || Fi2(b, c, h2, d, r, k3, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k3), g.props = d, g.state = k3, g.context = l2, d = h2) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h2 = b.memoizedProps;
          l2 = b.type === b.elementType ? h2 : Ci2(b.type, h2);
          g.props = l2;
          q2 = b.pendingProps;
          r = g.context;
          k3 = c.contextType;
          "object" === typeof k3 && null !== k3 ? k3 = eh(k3) : (k3 = Zf(c) ? Xf : H2.current, k3 = Yf(b, k3));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== q2 || r !== k3) && Hi2(b, g, d, k3);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          var n = b.memoizedState;
          h2 !== q2 || r !== n || Wf.current || jh ? ("function" === typeof y && (Di2(b, c, y, d), n = b.memoizedState), (l2 = jh || Fi2(b, c, l2, d, r, n, k3) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k3), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k3)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k3, d = l2) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f2, e2);
      }
      function jj(a, b, c, d, e2, f2) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e2 && dg(b, c, false), Zi2(a, b, f2);
        d = b.stateNode;
        Wi2.current = b;
        var h2 = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h2, f2)) : Xi2(a, b, h2, f2);
        b.memoizedState = d.state;
        e2 && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e2) {
        Ig();
        Jg(e2);
        b.flags |= 256;
        Xi2(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e2 = L2.current, f2 = false, g = 0 !== (b.flags & 128), h2;
        (h2 = g) || (h2 = null !== a && null === a.memoizedState ? false : 0 !== (e2 & 2));
        if (h2) f2 = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e2 |= 1;
        G2(L2, e2 & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e2 = a.memoizedState;
        if (null !== e2 && (h2 = e2.dehydrated, null !== h2)) return rj(a, b, g, d, h2, e2, c);
        if (f2) {
          f2 = d.fallback;
          g = b.mode;
          e2 = a.child;
          h2 = e2.sibling;
          var k3 = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e2 ? (d = b.child, d.childLanes = 0, d.pendingProps = k3, b.deletions = null) : (d = Pg(e2, k3), d.subtreeFlags = e2.subtreeFlags & 14680064);
          null !== h2 ? f2 = Pg(h2, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
          f2.return = b;
          d.return = b;
          d.sibling = f2;
          b.child = d;
          d = f2;
          f2 = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f2.memoizedState = g;
          f2.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f2 = a.child;
        a = f2.sibling;
        d = Pg(f2, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e2, f2, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki2(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f2 = d.fallback;
          e2 = b.mode;
          d = pj({ mode: "visible", children: d.children }, e2, 0, null);
          f2 = Tg(f2, e2, g, null);
          f2.flags |= 2;
          d.return = b;
          f2.return = b;
          d.sibling = f2;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f2;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e2.data) {
          d = e2.nextSibling && e2.nextSibling.dataset;
          if (d) var h2 = d.dgst;
          d = h2;
          f2 = Error(p(419));
          d = Ki2(f2, d, void 0);
          return sj(a, b, g, d);
        }
        h2 = 0 !== (g & a.childLanes);
        if (dh || h2) {
          d = Q2;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e2 = 2;
                break;
              case 16:
                e2 = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e2 = 32;
                break;
              case 536870912:
                e2 = 268435456;
                break;
              default:
                e2 = 0;
            }
            e2 = 0 !== (e2 & (d.suspendedLanes | g)) ? 0 : e2;
            0 !== e2 && e2 !== f2.retryLane && (f2.retryLane = e2, ih(a, e2), gi2(d, a, e2, -1));
          }
          tj();
          d = Ki2(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e2.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e2._reactRetry = b, null;
        a = f2.treeContext;
        yg = Lf(e2.nextSibling);
        xg = b;
        I3 = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e2) {
        var f2 = a.memoizedState;
        null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e2 } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e2);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e2 = d.revealOrder, f2 = d.tail;
        Xi2(a, b, d.children, c);
        d = L2.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G2(L2, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e2) {
          case "forwards":
            c = b.child;
            for (e2 = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e2 = c), c = c.sibling;
            c = e2;
            null === c ? (e2 = b.child, b.child = null) : (e2 = c.sibling, c.sibling = null);
            wj(b, false, e2, c, f2);
            break;
          case "backwards":
            c = null;
            e2 = b.child;
            for (b.child = null; null !== e2; ) {
              a = e2.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e2;
                break;
              }
              a = e2.sibling;
              e2.sibling = c;
              c = e2;
              e2 = a;
            }
            wj(b, true, c, null, f2);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi2(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e2 = b.memoizedProps.value;
            G2(Wg, d._currentValue);
            d._currentValue = e2;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G2(L2, L2.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G2(L2, L2.current & 1);
              a = Zi2(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G2(L2, L2.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e2 = b.memoizedState;
            null !== e2 && (e2.rendering = null, e2.tail = null, e2.lastEffect = null);
            G2(L2, L2.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi2(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e2 = a.memoizedProps;
        if (e2 !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f2 = null;
          switch (c) {
            case "input":
              e2 = Ya2(a, e2);
              d = Ya2(a, d);
              f2 = [];
              break;
            case "select":
              e2 = A2({}, e2, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f2 = [];
              break;
            case "textarea":
              e2 = gb(a, e2);
              d = gb(a, d);
              f2 = [];
              break;
            default:
              "function" !== typeof e2.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l2 in e2) if (!d.hasOwnProperty(l2) && e2.hasOwnProperty(l2) && null != e2[l2]) if ("style" === l2) {
            var h2 = e2[l2];
            for (g in h2) h2.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea2.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
          for (l2 in d) {
            var k3 = d[l2];
            h2 = null != e2 ? e2[l2] : void 0;
            if (d.hasOwnProperty(l2) && k3 !== h2 && (null != k3 || null != h2)) if ("style" === l2) if (h2) {
              for (g in h2) !h2.hasOwnProperty(g) || k3 && k3.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k3) k3.hasOwnProperty(g) && h2[g] !== k3[g] && (c || (c = {}), c[g] = k3[g]);
            } else c || (f2 || (f2 = []), f2.push(
              l2,
              c
            )), c = k3;
            else "dangerouslySetInnerHTML" === l2 ? (k3 = k3 ? k3.__html : void 0, h2 = h2 ? h2.__html : void 0, null != k3 && h2 !== k3 && (f2 = f2 || []).push(l2, k3)) : "children" === l2 ? "string" !== typeof k3 && "number" !== typeof k3 || (f2 = f2 || []).push(l2, "" + k3) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea2.hasOwnProperty(l2) ? (null != k3 && "onScroll" === l2 && D2("scroll", a), f2 || h2 === k3 || (f2 = [])) : (f2 = f2 || []).push(l2, k3));
          }
          c && (f2 = f2 || []).push("style", c);
          var l2 = f2;
          if (b.updateQueue = l2) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I3) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags & 14680064, d |= e2.flags & 14680064, e2.return = a, e2 = e2.sibling;
        else for (e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags, d |= e2.flags, e2.return = a, e2 = e2.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E3(Wf);
            E3(H2);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e2 = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e2), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f2 = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f2;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f2);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f2.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f2), D2("invalid", d);
                }
                ub(c, f2);
                e2 = null;
                for (var g in f2) if (f2.hasOwnProperty(g)) {
                  var h2 = f2[g];
                  "children" === g ? "string" === typeof h2 ? d.textContent !== h2 && (true !== f2.suppressHydrationWarning && Af(d.textContent, h2, a), e2 = ["children", h2]) : "number" === typeof h2 && d.textContent !== "" + h2 && (true !== f2.suppressHydrationWarning && Af(
                    d.textContent,
                    h2,
                    a
                  ), e2 = ["children", "" + h2]) : ea2.hasOwnProperty(g) && null != h2 && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va2(d);
                    db(d, f2, true);
                    break;
                  case "textarea":
                    Va2(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f2.onClick && (d.onclick = Bf);
                }
                d = e2;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e2.nodeType ? e2 : e2.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e2 = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e2 = d;
                      break;
                    case "video":
                    case "audio":
                      for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], a);
                      e2 = d;
                      break;
                    case "source":
                      D2("error", a);
                      e2 = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e2 = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e2 = d;
                      break;
                    case "input":
                      Za(a, d);
                      e2 = Ya2(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e2 = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e2 = A2({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e2 = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e2 = d;
                  }
                  ub(c, e2);
                  h2 = e2;
                  for (f2 in h2) if (h2.hasOwnProperty(f2)) {
                    var k3 = h2[f2];
                    "style" === f2 ? sb(a, k3) : "dangerouslySetInnerHTML" === f2 ? (k3 = k3 ? k3.__html : void 0, null != k3 && nb(a, k3)) : "children" === f2 ? "string" === typeof k3 ? ("textarea" !== c || "" !== k3) && ob(a, k3) : "number" === typeof k3 && ob(a, "" + k3) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea2.hasOwnProperty(f2) ? null != k3 && "onScroll" === f2 && D2("scroll", a) : null != k3 && ta2(a, f2, k3, g));
                  }
                  switch (c) {
                    case "input":
                      Va2(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va2(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa2(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f2 = d.value;
                      null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e2.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f2 = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f2 && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E3(L2);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I3 && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
              else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f2) throw Error(p(318));
                  f2 = b.memoizedState;
                  f2 = null !== f2 ? f2.dehydrated : null;
                  if (!f2) throw Error(p(317));
                  f2[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f2 = false;
              } else null !== zg && (Fj(zg), zg = null), f2 = true;
              if (!f2) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L2.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E3(L2);
            f2 = b.memoizedState;
            if (null === f2) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f2.rendering;
            if (null === g) if (d) Dj(f2, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f2, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G2(L2, L2.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f2.tail && B2() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I3) return S(b), null;
              } else 2 * B2() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
              f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
            }
            if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B2(), b.sibling = null, c = L2.current, G2(L2, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E3(Wf), E3(H2), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E3(L2);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E3(L2), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U3 = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V2 = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W3(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W3(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me3();
        if (Ne3(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e2 = d.anchorOffset, f2 = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f2.nodeType;
              } catch (F2) {
                c = null;
                break a;
              }
              var g = 0, h2 = -1, k3 = -1, l2 = 0, m = 0, q2 = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q2 !== c || 0 !== e2 && 3 !== q2.nodeType || (h2 = g + e2);
                  q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k3 = g + d);
                  3 === q2.nodeType && (g += q2.nodeValue.length);
                  if (null === (y = q2.firstChild)) break;
                  r = q2;
                  q2 = y;
                }
                for (; ; ) {
                  if (q2 === a) break b;
                  r === c && ++l2 === e2 && (h2 = g);
                  r === f2 && ++m === d && (k3 = g);
                  if (null !== (y = q2.nextSibling)) break;
                  q2 = r;
                  r = q2.parentNode;
                }
                q2 = y;
              }
              c = -1 === h2 || -1 === k3 ? null : { start: h2, end: k3 };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V2 = b; null !== V2; ) if (b = V2, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V2 = a;
        else for (; null !== V2; ) {
          b = V2;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J2 = n.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci2(b.type, t), J2);
                  x2.__reactInternalSnapshotBeforeUpdate = w2;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F2) {
            W3(b, b.return, F2);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V2 = a;
            break;
          }
          V2 = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e2 = d = d.next;
          do {
            if ((e2.tag & a) === a) {
              var f2 = e2.destroy;
              e2.destroy = void 0;
              void 0 !== f2 && Mj(b, c, f2);
            }
            e2 = e2.next;
          } while (e2 !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X3 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc2 && "function" === typeof lc2.onCommitFiberUnmount) try {
          lc2.onCommitFiberUnmount(kc2, c);
        } catch (h2) {
        }
        switch (c.tag) {
          case 5:
            U3 || Lj(c, b);
          case 6:
            var d = X3, e2 = Xj;
            X3 = null;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X3.removeChild(c.stateNode));
            break;
          case 18:
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd2(a)) : Kf(X3, c.stateNode));
            break;
          case 4:
            d = X3;
            e2 = Xj;
            X3 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U3 && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e2 = d = d.next;
              do {
                var f2 = e2, g = f2.destroy;
                f2 = f2.tag;
                void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
                e2 = e2.next;
              } while (e2 !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U3 && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h2) {
              W3(c, b, h2);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U3 = (d = U3) || null !== c.memoizedState, Yj(a, b, c), U3 = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e2 = c[d];
          try {
            var f2 = a, g = b, h2 = g;
            a: for (; null !== h2; ) {
              switch (h2.tag) {
                case 5:
                  X3 = h2.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h2 = h2.return;
            }
            if (null === X3) throw Error(p(160));
            Zj(f2, g, e2);
            X3 = null;
            Xj = false;
            var k3 = e2.alternate;
            null !== k3 && (k3.return = null);
            e2.return = null;
          } catch (l2) {
            W3(e2, b, l2);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W3(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e2 = a.stateNode;
              try {
                ob(e2, "");
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            if (d & 4 && (e2 = a.stateNode, null != e2)) {
              var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h2 = a.type, k3 = a.updateQueue;
              a.updateQueue = null;
              if (null !== k3) try {
                "input" === h2 && "radio" === f2.type && null != f2.name && ab(e2, f2);
                vb(h2, g);
                var l2 = vb(h2, f2);
                for (g = 0; g < k3.length; g += 2) {
                  var m = k3[g], q2 = k3[g + 1];
                  "style" === m ? sb(e2, q2) : "dangerouslySetInnerHTML" === m ? nb(e2, q2) : "children" === m ? ob(e2, q2) : ta2(e2, m, q2, l2);
                }
                switch (h2) {
                  case "input":
                    bb(e2, f2);
                    break;
                  case "textarea":
                    ib(e2, f2);
                    break;
                  case "select":
                    var r = e2._wrapperState.wasMultiple;
                    e2._wrapperState.wasMultiple = !!f2.multiple;
                    var y = f2.value;
                    null != y ? fb(e2, !!f2.multiple, y, false) : r !== !!f2.multiple && (null != f2.defaultValue ? fb(
                      e2,
                      !!f2.multiple,
                      f2.defaultValue,
                      true
                    ) : fb(e2, !!f2.multiple, f2.multiple ? [] : "", false));
                }
                e2[Pf] = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e2 = a.stateNode;
              f2 = a.memoizedProps;
              try {
                e2.nodeValue = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd2(b.containerInfo);
            } catch (t) {
              W3(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e2 = a.child;
            e2.flags & 8192 && (f2 = null !== e2.memoizedState, e2.stateNode.isHidden = f2, !f2 || null !== e2.alternate && null !== e2.alternate.memoizedState || (fk = B2()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U3 = (l2 = U3) || m, ck(b, a), U3 = l2) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l2 = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l2) && !m && 0 !== (a.mode & 1)) for (V2 = a, m = a.child; null !== m; ) {
                for (q2 = V2 = m; null !== V2; ) {
                  r = V2;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W3(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q2);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V2 = y) : gk(q2);
                }
                m = m.sibling;
              }
              a: for (m = null, q2 = a; ; ) {
                if (5 === q2.tag) {
                  if (null === m) {
                    m = q2;
                    try {
                      e2 = q2.stateNode, l2 ? (f2 = e2.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h2 = q2.stateNode, k3 = q2.memoizedProps.style, g = void 0 !== k3 && null !== k3 && k3.hasOwnProperty("display") ? k3.display : null, h2.style.display = rb("display", g));
                    } catch (t) {
                      W3(a, a.return, t);
                    }
                  }
                } else if (6 === q2.tag) {
                  if (null === m) try {
                    q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
                  } catch (t) {
                    W3(a, a.return, t);
                  }
                } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
                  q2.child.return = q2;
                  q2 = q2.child;
                  continue;
                }
                if (q2 === a) break a;
                for (; null === q2.sibling; ) {
                  if (null === q2.return || q2.return === a) break a;
                  m === q2 && (m = null);
                  q2 = q2.return;
                }
                m === q2 && (m = null);
                q2.sibling.return = q2.return;
                q2 = q2.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e2 = d.stateNode;
                d.flags & 32 && (ob(e2, ""), d.flags &= -33);
                var f2 = Uj(a);
                Wj(a, f2, e2);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h2 = Uj(a);
                Vj(a, h2, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k3) {
            W3(a, a.return, k3);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V2 = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V2; ) {
          var e2 = V2, f2 = e2.child;
          if (22 === e2.tag && d) {
            var g = null !== e2.memoizedState || Jj;
            if (!g) {
              var h2 = e2.alternate, k3 = null !== h2 && null !== h2.memoizedState || U3;
              h2 = Jj;
              var l2 = U3;
              Jj = g;
              if ((U3 = k3) && !l2) for (V2 = e2; null !== V2; ) g = V2, k3 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e2) : null !== k3 ? (k3.return = g, V2 = k3) : jk(e2);
              for (; null !== f2; ) V2 = f2, ik(f2, b, c), f2 = f2.sibling;
              V2 = e2;
              Jj = h2;
              U3 = l2;
            }
            kk(a, b, c);
          } else 0 !== (e2.subtreeFlags & 8772) && null !== f2 ? (f2.return = e2, V2 = f2) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U3 || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U3) if (null === c) d.componentDidMount();
                  else {
                    var e2 = b.elementType === b.type ? c.memoizedProps : Ci2(b.type, c.memoizedProps);
                    d.componentDidUpdate(e2, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f2 = b.updateQueue;
                  null !== f2 && sh(b, f2, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h2 = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h2;
                    var k3 = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k3.autoFocus && c.focus();
                        break;
                      case "img":
                        k3.src && (c.src = k3.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l2 = b.alternate;
                    if (null !== l2) {
                      var m = l2.memoizedState;
                      if (null !== m) {
                        var q2 = m.dehydrated;
                        null !== q2 && bd2(q2);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U3 || b.flags & 512 && Rj(b);
            } catch (r) {
              W3(b, b.return, r);
            }
          }
          if (b === a) {
            V2 = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function gk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (b === a) {
            V2 = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function jk(a) {
        for (; null !== V2; ) {
          var b = V2;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k3) {
                  W3(b, c, k3);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e2 = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k3) {
                    W3(b, e2, k3);
                  }
                }
                var f2 = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, f2, k3);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, g, k3);
                }
            }
          } catch (k3) {
            W3(b, b.return, k3);
          }
          if (b === a) {
            V2 = null;
            break;
          }
          var h2 = b.sibling;
          if (null !== h2) {
            h2.return = b.return;
            V2 = h2;
            break;
          }
          V2 = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua2.ReactCurrentDispatcher;
      var nk = ua2.ReactCurrentOwner;
      var ok = ua2.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q2 = null;
      var Y = null;
      var Z2 = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi2 = false;
      var Pi2 = null;
      var Ri2 = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R3() {
        return 0 !== (K2 & 6) ? B2() : -1 !== Ak ? Ak : Ak = B2();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z2) return Z2 & -Z2;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc2()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi2(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac2(a, c, d);
        if (0 === (K2 & 2) || a !== Q2) a === Q2 && (0 === (K2 & 2) && (qk |= c), 4 === T && Ck(a, Z2)), Dk(a, d), 1 === c && 0 === K2 && 0 === (b.mode & 1) && (Gj = B2() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc2(a, b);
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) null !== c && bc2(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc2(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c = null;
          else {
            switch (Dc2(d)) {
              case 1:
                c = fc2;
                break;
              case 4:
                c = gc2;
                break;
              case 16:
                c = hc2;
                break;
              case 536870912:
                c = jc2;
                break;
              default:
                c = hc2;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e2 = K2;
          K2 |= 2;
          var f2 = Jk();
          if (Q2 !== a || Z2 !== b) uk = null, Gj = B2() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h2) {
              Mk(a, h2);
            }
          while (1);
          $g();
          mk.current = f2;
          K2 = e2;
          null !== Y ? b = 0 : (Q2 = null, Z2 = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e2 = xc2(a), 0 !== e2 && (d = e2, b = Nk(a, e2)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
          if (6 === b) Ck(a, d);
          else {
            e2 = a.current.alternate;
            if (0 === (d & 30) && !Ok(e2) && (b = Ik(a, d), 2 === b && (f2 = xc2(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
            a.finishedWork = e2;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B2(), 10 < b)) {
                  if (0 !== uc2(a, 0)) break;
                  e2 = a.suspendedLanes;
                  if ((e2 & d) !== d) {
                    R3();
                    a.pingedLanes |= a.suspendedLanes & e2;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e2 = -1; 0 < d; ) {
                  var g = 31 - oc2(d);
                  f2 = 1 << g;
                  g = b[g];
                  g > e2 && (e2 = g);
                  d &= ~f2;
                }
                d = e2;
                d = B2() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B2());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e2 = c[d], f2 = e2.getSnapshot;
              e2 = e2.value;
              try {
                if (!He3(f2(), e2)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc2(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc2(a, 0);
        if (0 === (b & 1)) return Dk(a, B2()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc2(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B2()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B2());
        return null;
      }
      function Qk(a, b) {
        var c = K2;
        K2 |= 1;
        try {
          return a(b);
        } finally {
          K2 = c, 0 === K2 && (Gj = B2() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E3(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E3(Wf);
              E3(H2);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E3(L2);
              break;
            case 19:
              E3(L2);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q2 = a;
        Y = a = Pg(a.current, null);
        Z2 = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e2 = d.next, f2 = c.pending;
            if (null !== f2) {
              var g = f2.next;
              f2.next = e2;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M2.memoizedState; null !== d; ) {
                var e2 = d.queue;
                null !== e2 && (e2.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O2 = N3 = M2 = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f2 = a, g = c.return, h2 = c, k3 = b;
              b = Z2;
              h2.flags |= 32768;
              if (null !== k3 && "object" === typeof k3 && "function" === typeof k3.then) {
                var l2 = k3, m = h2, q2 = m.tag;
                if (0 === (m.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui2(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi2(y, g, h2, f2, b);
                  y.mode & 1 && Si2(f2, l2, b);
                  b = y;
                  k3 = l2;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k3);
                    b.updateQueue = t;
                  } else n.add(k3);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si2(f2, l2, b);
                    tj();
                    break a;
                  }
                  k3 = Error(p(426));
                }
              } else if (I3 && h2.mode & 1) {
                var J2 = Ui2(g);
                if (null !== J2) {
                  0 === (J2.flags & 65536) && (J2.flags |= 256);
                  Vi2(J2, g, h2, f2, b);
                  Jg(Ji2(k3, h2));
                  break a;
                }
              }
              f2 = k3 = Ji2(k3, h2);
              4 !== T && (T = 2);
              null === sk ? sk = [f2] : sk.push(f2);
              f2 = g;
              do {
                switch (f2.tag) {
                  case 3:
                    f2.flags |= 65536;
                    b &= -b;
                    f2.lanes |= b;
                    var x2 = Ni2(f2, k3, b);
                    ph(f2, x2);
                    break a;
                  case 1:
                    h2 = k3;
                    var w2 = f2.type, u = f2.stateNode;
                    if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri2 || !Ri2.has(u)))) {
                      f2.flags |= 65536;
                      b &= -b;
                      f2.lanes |= b;
                      var F2 = Qi2(f2, h2, b);
                      ph(f2, F2);
                      break a;
                    }
                }
                f2 = f2.return;
              } while (null !== f2);
            }
            Sk(c);
          } catch (na2) {
            b = na2;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q2 || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q2, Z2);
      }
      function Ik(a, b) {
        var c = K2;
        K2 |= 2;
        var d = Jk();
        if (Q2 !== a || Z2 !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e2) {
            Mk(a, e2);
          }
        while (1);
        $g();
        K2 = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q2 = null;
        Z2 = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc2(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e2 = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e2, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e2 = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f2 = c.lanes | c.childLanes;
        Bc(a, f2);
        a === Q2 && (Y = Q2 = null, Z2 = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc2, function() {
          Hk();
          return null;
        }));
        f2 = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f2) {
          f2 = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h2 = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe3(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e2);
          dc2();
          K2 = h2;
          C = g;
          ok.transition = f2;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e2);
        f2 = a.pendingLanes;
        0 === f2 && (Ri2 = null);
        mc2(c.stateNode, d);
        Dk(a, B2());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e2 = b[c], d(e2.value, { componentStack: e2.stack, digest: e2.digest });
        if (Oi2) throw Oi2 = false, a = Pi2, Pi2 = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f2 = a.pendingLanes;
        0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc2(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e2 = K2;
              K2 |= 4;
              for (V2 = a.current; null !== V2; ) {
                var f2 = V2, g = f2.child;
                if (0 !== (V2.flags & 16)) {
                  var h2 = f2.deletions;
                  if (null !== h2) {
                    for (var k3 = 0; k3 < h2.length; k3++) {
                      var l2 = h2[k3];
                      for (V2 = l2; null !== V2; ) {
                        var m = V2;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f2);
                        }
                        var q2 = m.child;
                        if (null !== q2) q2.return = m, V2 = q2;
                        else for (; null !== V2; ) {
                          m = V2;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l2) {
                            V2 = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V2 = r;
                            break;
                          }
                          V2 = y;
                        }
                      }
                    }
                    var n = f2.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J2 = t.sibling;
                          t.sibling = null;
                          t = J2;
                        } while (null !== t);
                      }
                    }
                    V2 = f2;
                  }
                }
                if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V2 = g;
                else b: for (; null !== V2; ) {
                  f2 = V2;
                  if (0 !== (f2.flags & 2048)) switch (f2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f2, f2.return);
                  }
                  var x2 = f2.sibling;
                  if (null !== x2) {
                    x2.return = f2.return;
                    V2 = x2;
                    break b;
                  }
                  V2 = f2.return;
                }
              }
              var w2 = a.current;
              for (V2 = w2; null !== V2; ) {
                g = V2;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V2 = u;
                else b: for (g = w2; null !== V2; ) {
                  h2 = V2;
                  if (0 !== (h2.flags & 2048)) try {
                    switch (h2.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h2);
                    }
                  } catch (na2) {
                    W3(h2, h2.return, na2);
                  }
                  if (h2 === g) {
                    V2 = null;
                    break b;
                  }
                  var F2 = h2.sibling;
                  if (null !== F2) {
                    F2.return = h2.return;
                    V2 = F2;
                    break b;
                  }
                  V2 = h2.return;
                }
              }
              K2 = e2;
              jg();
              if (lc2 && "function" === typeof lc2.onPostCommitFiberRoot) try {
                lc2.onPostCommitFiberRoot(kc2, a);
              } catch (na2) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji2(c, b);
        b = Ni2(a, b, 1);
        a = nh(a, b, 1);
        b = R3();
        null !== a && (Ac2(a, 1, b), Dk(a, b));
      }
      function W3(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri2 || !Ri2.has(d))) {
              a = Ji2(c, a);
              a = Qi2(b, a, 1);
              b = nh(b, a, 1);
              a = R3();
              null !== b && (Ac2(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti2(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R3();
        a.pingedLanes |= a.suspendedLanes & c;
        Q2 === a && (Z2 & c) === c && (4 === T || 3 === T && (Z2 & 130023424) === Z2 && 500 > B2() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc2, sc2 <<= 1, 0 === (sc2 & 130023424) && (sc2 = 4194304)));
        var c = R3();
        a = ih(a, b);
        null !== a && (Ac2(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e2 = a.memoizedState;
            null !== e2 && (c = e2.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I3 && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e2 = Yf(b, H2.current);
            ch(b, c);
            e2 = Nh(null, b, d, a, e2, c);
            var f2 = Sh();
            b.flags |= 1;
            "object" === typeof e2 && null !== e2 && "function" === typeof e2.render && void 0 === e2.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e2.state && void 0 !== e2.state ? e2.state : null, kh(b), e2.updater = Ei2, b.stateNode = e2, e2._reactInternals = b, Ii2(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I3 && f2 && vg(b), Xi2(null, b, e2, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e2 = d._init;
              d = e2(d._payload);
              b.type = d;
              e2 = b.tag = Zk(d);
              a = Ci2(d, a);
              switch (e2) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi2(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i2(null, b, d, Ci2(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), cj(a, b, d, e2, c);
          case 1:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), hj(a, b, d, e2, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f2 = b.memoizedState;
              e2 = f2.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
                e2 = Ji2(Error(p(423)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else if (d !== e2) {
                e2 = Ji2(Error(p(424)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I3 = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e2) {
                  b = Zi2(a, b, c);
                  break a;
                }
                Xi2(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e2 = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e2.children, Ef(d, e2) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi2(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi2(a, b, d, c), b.child;
          case 11:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), Yi2(a, b, d, e2, c);
          case 7:
            return Xi2(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e2 = b.pendingProps;
              f2 = b.memoizedProps;
              g = e2.value;
              G2(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f2) if (He3(f2.value, g)) {
                if (f2.children === e2.children && !Wf.current) {
                  b = Zi2(a, b, c);
                  break a;
                }
              } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
                var h2 = f2.dependencies;
                if (null !== h2) {
                  g = f2.child;
                  for (var k3 = h2.firstContext; null !== k3; ) {
                    if (k3.context === d) {
                      if (1 === f2.tag) {
                        k3 = mh(-1, c & -c);
                        k3.tag = 2;
                        var l2 = f2.updateQueue;
                        if (null !== l2) {
                          l2 = l2.shared;
                          var m = l2.pending;
                          null === m ? k3.next = k3 : (k3.next = m.next, m.next = k3);
                          l2.pending = k3;
                        }
                      }
                      f2.lanes |= c;
                      k3 = f2.alternate;
                      null !== k3 && (k3.lanes |= c);
                      bh(
                        f2.return,
                        c,
                        b
                      );
                      h2.lanes |= c;
                      break;
                    }
                    k3 = k3.next;
                  }
                } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
                else if (18 === f2.tag) {
                  g = f2.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h2 = g.alternate;
                  null !== h2 && (h2.lanes |= c);
                  bh(g, c, b);
                  g = f2.sibling;
                } else g = f2.child;
                if (null !== g) g.return = f2;
                else for (g = f2; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f2 = g.sibling;
                  if (null !== f2) {
                    f2.return = g.return;
                    g = f2;
                    break;
                  }
                  g = g.return;
                }
                f2 = g;
              }
              Xi2(a, b, e2.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e2 = b.type, d = b.pendingProps.children, ch(b, c), e2 = eh(e2), d = d(e2), b.flags |= 1, Xi2(a, b, d, c), b.child;
          case 14:
            return d = b.type, e2 = Ci2(d, b.pendingProps), e2 = Ci2(d.type, e2), $i2(a, b, d, e2, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi2(b, d, e2), Ii2(b, d, e2, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da2) return 11;
          if (a === Ga2) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e2, f2) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya2:
            return Tg(c.children, e2, f2, b);
          case za2:
            g = 8;
            e2 |= 8;
            break;
          case Aa2:
            return a = Bg(12, c, b, e2 | 2), a.elementType = Aa2, a.lanes = f2, a;
          case Ea2:
            return a = Bg(13, c, b, e2), a.elementType = Ea2, a.lanes = f2, a;
          case Fa2:
            return a = Bg(19, c, b, e2), a.elementType = Fa2, a.lanes = f2, a;
          case Ia2:
            return pj(c, e2, f2, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba2:
                g = 10;
                break a;
              case Ca2:
                g = 9;
                break a;
              case Da2:
                g = 11;
                break a;
              case Ga2:
                g = 14;
                break a;
              case Ha2:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e2);
        b.elementType = a;
        b.type = d;
        b.lanes = f2;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia2;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al2(a, b, c, d, e2) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e2;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl2(a, b, c, d, e2, f2, g, h2, k3) {
        a = new al2(a, b, c, h2, k3);
        1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
        f2 = Bg(3, null, null, b);
        a.current = f2;
        f2.stateNode = a;
        f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f2);
        return a;
      }
      function cl2(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa2, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl2(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el2(a, b, c, d, e2, f2, g, h2, k3) {
        a = bl2(c, d, true, a, e2, f2, g, h2, k3);
        a.context = dl2(null);
        c = a.current;
        d = R3();
        e2 = yi(c);
        f2 = mh(d, e2);
        f2.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f2, e2);
        a.current.lanes = e2;
        Ac2(a, e2, d);
        Dk(a, d);
        return a;
      }
      function fl2(a, b, c, d) {
        var e2 = b.current, f2 = R3(), g = yi(e2);
        c = dl2(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f2, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e2, b, g);
        null !== a && (gi2(a, e2, g, f2), oh(a, e2, g));
        return g;
      }
      function gl2(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl2(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il2(a, b) {
        hl2(a, b);
        (a = a.alternate) && hl2(a, b);
      }
      function jl2() {
        return null;
      }
      var kl2 = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.render = ll2.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl2(a, b, null, null);
      };
      ml2.prototype.unmount = ll2.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl2(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc2();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc2.length && 0 !== b && b < Qc2[c].priority; c++) ;
          Qc2.splice(c, 0, a);
          0 === c && Vc2(a);
        }
      };
      function nl2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl2() {
      }
      function ql2(a, b, c, d, e2) {
        if (e2) {
          if ("function" === typeof d) {
            var f2 = d;
            d = function() {
              var a2 = gl2(g);
              f2.call(a2);
            };
          }
          var g = el2(b, d, a, 0, null, false, false, "", pl2);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e2 = a.lastChild; ) a.removeChild(e2);
        if ("function" === typeof d) {
          var h2 = d;
          d = function() {
            var a2 = gl2(k3);
            h2.call(a2);
          };
        }
        var k3 = bl2(a, 0, false, null, null, false, false, "", pl2);
        a._reactRootContainer = k3;
        a[uf] = k3.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl2(b, k3, c, d);
        });
        return k3;
      }
      function rl2(a, b, c, d, e2) {
        var f2 = c._reactRootContainer;
        if (f2) {
          var g = f2;
          if ("function" === typeof e2) {
            var h2 = e2;
            e2 = function() {
              var a2 = gl2(g);
              h2.call(a2);
            };
          }
          fl2(b, g, a, e2);
        } else g = ql2(c, b, a, e2, d);
        return gl2(g);
      }
      Ec2 = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc2(b.pendingLanes);
              0 !== c && (Cc2(b, c | 1), Dk(b, B2()), 0 === (K2 & 6) && (Gj = B2() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R3();
                gi2(b2, a, 1, c2);
              }
            }), il2(a, 1);
        }
      };
      Fc2 = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R3();
            gi2(b, a, 134217728, c);
          }
          il2(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R3();
            gi2(c, a, b, d);
          }
          il2(a, b);
        }
      };
      Hc2 = function() {
        return C;
      };
      Ic2 = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e2 = Db(d);
                  if (!e2) throw Error(p(90));
                  Wa2(d);
                  bb(d, e2);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl2 = { usingClientEntryPoint: false, Events: [Cb, ue3, Db, Eb, Fb, Qk] };
      var tl2 = { findFiberByHostInstance: Wc2, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul2 = { bundleType: tl2.bundleType, version: tl2.version, rendererPackageName: tl2.rendererPackageName, rendererConfig: tl2.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua2.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl2.findFiberByHostInstance || jl2, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl2 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl2.isDisabled && vl2.supportsFiber) try {
          kc2 = vl2.inject(ul2), lc2 = vl2;
        } catch (a) {
        }
      }
      var vl2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl2;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl2(b)) throw Error(p(200));
        return cl2(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl2(a)) throw Error(p(299));
        var c = false, d = "", e2 = kl2;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e2 = b.onRecoverableError));
        b = bl2(a, 1, false, null, null, c, false, d, e2);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll2(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl2(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e2 = false, f2 = "", g = kl2;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e2 = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el2(b, null, a, 1, null != c ? c : null, e2, false, f2, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e2 = c._getVersion, e2 = e2(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e2] : b.mutableSourceEagerHydrationData.push(
          c,
          e2
        );
        return new ml2(b);
      };
      exports.render = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol2(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl2(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol2(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl2(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h2, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h2, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f2 = require_react();
      var k3 = /* @__PURE__ */ Symbol.for("react.element");
      var l2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q2(c, a, g) {
        var b, d = {}, e2 = null, h2 = null;
        void 0 !== g && (e2 = "" + g);
        void 0 !== a.key && (e2 = "" + a.key);
        void 0 !== a.ref && (h2 = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k3, type: c, key: e2, ref: h2, props: d, _owner: n.current };
      }
      exports.Fragment = l2;
      exports.jsx = q2;
      exports.jsxs = q2;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // ../../opt/files/kit/index.tsx
  var import_react29 = __toESM(require_react());

  // ../../opt/files/kit/components.mjs
  var x = __toESM(require_react(), 1);
  var nt = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var import_react2 = __toESM(require_react(), 1);
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  function te(e2) {
    var t, r, o = "";
    if (typeof e2 == "string" || typeof e2 == "number") o += e2;
    else if (typeof e2 == "object") if (Array.isArray(e2)) {
      var s = e2.length;
      for (t = 0; t < s; t++) e2[t] && (r = te(e2[t])) && (o && (o += " "), o += r);
    } else for (r in e2) e2[r] && (o && (o += " "), o += r);
    return o;
  }
  function O() {
    for (var e2, t, r = 0, o = "", s = arguments.length; r < s; r++) (e2 = arguments[r]) && (t = te(e2)) && (o && (o += " "), o += t);
    return o;
  }
  var Re = (e2) => {
    let t = Ae(e2), { conflictingClassGroups: r, conflictingClassGroupModifiers: o } = e2;
    return { getClassGroupId: (a) => {
      let i = a.split("-");
      return i[0] === "" && i.length !== 1 && i.shift(), ie(i, t) || ze(a);
    }, getConflictingClassGroupIds: (a, i) => {
      let d = r[a] || [];
      return i && o[a] ? [...d, ...o[a]] : d;
    } };
  };
  var ie = (e2, t) => {
    if (e2.length === 0) return t.classGroupId;
    let r = e2[0], o = t.nextPart.get(r), s = o ? ie(e2.slice(1), o) : void 0;
    if (s) return s;
    if (t.validators.length === 0) return;
    let n = e2.join("-");
    return t.validators.find(({ validator: a }) => a(n))?.classGroupId;
  };
  var re = /^\[(.+)\]$/;
  var ze = (e2) => {
    if (re.test(e2)) {
      let t = re.exec(e2)[1], r = t?.substring(0, t.indexOf(":"));
      if (r) return "arbitrary.." + r;
    }
  };
  var Ae = (e2) => {
    let { theme: t, prefix: r } = e2, o = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
    return Me(Object.entries(e2.classGroups), r).forEach(([n, a]) => {
      X(a, o, n, t);
    }), o;
  };
  var X = (e2, t, r, o) => {
    e2.forEach((s) => {
      if (typeof s == "string") {
        let n = s === "" ? t : oe(t, s);
        n.classGroupId = r;
        return;
      }
      if (typeof s == "function") {
        if (Pe(s)) {
          X(s(o), t, r, o);
          return;
        }
        t.validators.push({ validator: s, classGroupId: r });
        return;
      }
      Object.entries(s).forEach(([n, a]) => {
        X(a, oe(t, n), r, o);
      });
    });
  };
  var oe = (e2, t) => {
    let r = e2;
    return t.split("-").forEach((o) => {
      r.nextPart.has(o) || r.nextPart.set(o, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r = r.nextPart.get(o);
    }), r;
  };
  var Pe = (e2) => e2.isThemeGetter;
  var Me = (e2, t) => t ? e2.map(([r, o]) => {
    let s = o.map((n) => typeof n == "string" ? t + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([a, i]) => [t + a, i])) : n);
    return [r, s];
  }) : e2;
  var Te = (e2) => {
    if (e2 < 1) return { get: () => {
    }, set: () => {
    } };
    let t = 0, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (n, a) => {
      r.set(n, a), t++, t > e2 && (t = 0, o = r, r = /* @__PURE__ */ new Map());
    };
    return { get(n) {
      let a = r.get(n);
      if (a !== void 0) return a;
      if ((a = o.get(n)) !== void 0) return s(n, a), a;
    }, set(n, a) {
      r.has(n) ? r.set(n, a) : s(n, a);
    } };
  };
  var _e = (e2) => {
    let { separator: t, experimentalParseClassName: r } = e2, o = t.length === 1, s = t[0], n = t.length, a = (i) => {
      let d = [], c = 0, u = 0, m;
      for (let p = 0; p < i.length; p++) {
        let y = i[p];
        if (c === 0) {
          if (y === s && (o || i.slice(p, p + n) === t)) {
            d.push(i.slice(u, p)), u = p + n;
            continue;
          }
          if (y === "/") {
            m = p;
            continue;
          }
        }
        y === "[" ? c++ : y === "]" && c--;
      }
      let h2 = d.length === 0 ? i : i.substring(u), S = h2.startsWith("!"), v = S ? h2.substring(1) : h2, g = m && m > u ? m - u : void 0;
      return { modifiers: d, hasImportantModifier: S, baseClassName: v, maybePostfixModifierPosition: g };
    };
    return r ? (i) => r({ className: i, parseClassName: a }) : a;
  };
  var Ne = (e2) => {
    if (e2.length <= 1) return e2;
    let t = [], r = [];
    return e2.forEach((o) => {
      o[0] === "[" ? (t.push(...r.sort(), o), r = []) : r.push(o);
    }), t.push(...r.sort()), t;
  };
  var Be = (e2) => ({ cache: Te(e2.cacheSize), parseClassName: _e(e2), ...Re(e2) });
  var Ie = /\s+/;
  var Ee = (e2, t) => {
    let { parseClassName: r, getClassGroupId: o, getConflictingClassGroupIds: s } = t, n = [], a = e2.trim().split(Ie), i = "";
    for (let d = a.length - 1; d >= 0; d -= 1) {
      let c = a[d], { modifiers: u, hasImportantModifier: m, baseClassName: h2, maybePostfixModifierPosition: S } = r(c), v = !!S, g = o(v ? h2.substring(0, S) : h2);
      if (!g) {
        if (!v) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        if (g = o(h2), !g) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        v = false;
      }
      let p = Ne(u).join(":"), y = m ? p + "!" : p, w2 = y + g;
      if (n.includes(w2)) continue;
      n.push(w2);
      let T = s(g, v);
      for (let A2 = 0; A2 < T.length; ++A2) {
        let V2 = T[A2];
        n.push(y + V2);
      }
      i = c + (i.length > 0 ? " " + i : i);
    }
    return i;
  };
  function Le() {
    let e2 = 0, t, r, o = "";
    for (; e2 < arguments.length; ) (t = arguments[e2++]) && (r = ae(t)) && (o && (o += " "), o += r);
    return o;
  }
  var ae = (e2) => {
    if (typeof e2 == "string") return e2;
    let t, r = "";
    for (let o = 0; o < e2.length; o++) e2[o] && (t = ae(e2[o])) && (r && (r += " "), r += t);
    return r;
  };
  function ne(e2, ...t) {
    let r, o, s, n = a;
    function a(d) {
      let c = t.reduce((u, m) => m(u), e2());
      return r = Be(c), o = r.cache.get, s = r.cache.set, n = i, i(d);
    }
    function i(d) {
      let c = o(d);
      if (c) return c;
      let u = Ee(d, r);
      return s(d, u), u;
    }
    return function() {
      return n(Le.apply(null, arguments));
    };
  }
  var f = (e2) => {
    let t = (r) => r[e2] || [];
    return t.isThemeGetter = true, t;
  };
  var le = /^\[(?:([a-z-]+):)?(.+)\]$/i;
  var Ve = /^\d+\/\d+$/;
  var Ge = /* @__PURE__ */ new Set(["px", "full", "screen"]);
  var je = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  var Oe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  var We = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
  var He = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  var $e = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  var k = (e2) => P(e2) || Ge.has(e2) || Ve.test(e2);
  var R = (e2) => M(e2, "length", Ye);
  var P = (e2) => !!e2 && !Number.isNaN(Number(e2));
  var U = (e2) => M(e2, "number", P);
  var N = (e2) => !!e2 && Number.isInteger(Number(e2));
  var De = (e2) => e2.endsWith("%") && P(e2.slice(0, -1));
  var l = (e2) => le.test(e2);
  var z = (e2) => je.test(e2);
  var Fe = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
  var Ue = (e2) => M(e2, Fe, ce);
  var Xe = (e2) => M(e2, "position", ce);
  var Ke = /* @__PURE__ */ new Set(["image", "url"]);
  var Ze = (e2) => M(e2, Ke, Qe);
  var qe = (e2) => M(e2, "", Je);
  var B = () => true;
  var M = (e2, t, r) => {
    let o = le.exec(e2);
    return o ? o[1] ? typeof t == "string" ? o[1] === t : t.has(o[1]) : r(o[2]) : false;
  };
  var Ye = (e2) => Oe.test(e2) && !We.test(e2);
  var ce = () => false;
  var Je = (e2) => He.test(e2);
  var Qe = (e2) => $e.test(e2);
  var se = () => {
    let e2 = f("colors"), t = f("spacing"), r = f("blur"), o = f("brightness"), s = f("borderColor"), n = f("borderRadius"), a = f("borderSpacing"), i = f("borderWidth"), d = f("contrast"), c = f("grayscale"), u = f("hueRotate"), m = f("invert"), h2 = f("gap"), S = f("gradientColorStops"), v = f("gradientColorStopPositions"), g = f("inset"), p = f("margin"), y = f("opacity"), w2 = f("padding"), T = f("saturate"), A2 = f("scale"), V2 = f("sepia"), K2 = f("skew"), Z2 = f("space"), q2 = f("translate"), H2 = () => ["auto", "contain", "none"], $ = () => ["auto", "hidden", "clip", "visible", "scroll"], D2 = () => ["auto", l, t], b = () => [l, t], Y = () => ["", k, R], G2 = () => ["auto", P, l], J2 = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], j = () => ["solid", "dashed", "dotted", "double", "none"], Q2 = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], F2 = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], _2 = () => ["", "0", l], ee2 = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], C = () => [P, l];
    return { cacheSize: 500, separator: ":", theme: { colors: [B], spacing: [k, R], blur: ["none", "", z, l], brightness: C(), borderColor: [e2], borderRadius: ["none", "", "full", z, l], borderSpacing: b(), borderWidth: Y(), contrast: C(), grayscale: _2(), hueRotate: C(), invert: _2(), gap: b(), gradientColorStops: [e2], gradientColorStopPositions: [De, R], inset: D2(), margin: D2(), opacity: C(), padding: b(), saturate: C(), scale: C(), sepia: _2(), skew: C(), space: b(), translate: b() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", l] }], container: ["container"], columns: [{ columns: [z] }], "break-after": [{ "break-after": ee2() }], "break-before": [{ "break-before": ee2() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...J2(), l] }], overflow: [{ overflow: $() }], "overflow-x": [{ "overflow-x": $() }], "overflow-y": [{ "overflow-y": $() }], overscroll: [{ overscroll: H2() }], "overscroll-x": [{ "overscroll-x": H2() }], "overscroll-y": [{ "overscroll-y": H2() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [g] }], "inset-x": [{ "inset-x": [g] }], "inset-y": [{ "inset-y": [g] }], start: [{ start: [g] }], end: [{ end: [g] }], top: [{ top: [g] }], right: [{ right: [g] }], bottom: [{ bottom: [g] }], left: [{ left: [g] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", N, l] }], basis: [{ basis: D2() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", l] }], grow: [{ grow: _2() }], shrink: [{ shrink: _2() }], order: [{ order: ["first", "last", "none", N, l] }], "grid-cols": [{ "grid-cols": [B] }], "col-start-end": [{ col: ["auto", { span: ["full", N, l] }, l] }], "col-start": [{ "col-start": G2() }], "col-end": [{ "col-end": G2() }], "grid-rows": [{ "grid-rows": [B] }], "row-start-end": [{ row: ["auto", { span: [N, l] }, l] }], "row-start": [{ "row-start": G2() }], "row-end": [{ "row-end": G2() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", l] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", l] }], gap: [{ gap: [h2] }], "gap-x": [{ "gap-x": [h2] }], "gap-y": [{ "gap-y": [h2] }], "justify-content": [{ justify: ["normal", ...F2()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ...F2(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [...F2(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [w2] }], px: [{ px: [w2] }], py: [{ py: [w2] }], ps: [{ ps: [w2] }], pe: [{ pe: [w2] }], pt: [{ pt: [w2] }], pr: [{ pr: [w2] }], pb: [{ pb: [w2] }], pl: [{ pl: [w2] }], m: [{ m: [p] }], mx: [{ mx: [p] }], my: [{ my: [p] }], ms: [{ ms: [p] }], me: [{ me: [p] }], mt: [{ mt: [p] }], mr: [{ mr: [p] }], mb: [{ mb: [p] }], ml: [{ ml: [p] }], "space-x": [{ "space-x": [Z2] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [Z2] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", l, t] }], "min-w": [{ "min-w": [l, t, "min", "max", "fit"] }], "max-w": [{ "max-w": [l, t, "none", "full", "min", "max", "fit", "prose", { screen: [z] }, z] }], h: [{ h: [l, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [l, t, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", z, R] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", U] }], "font-family": [{ font: [B] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", l] }], "line-clamp": [{ "line-clamp": ["none", P, U] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", k, l] }], "list-image": [{ "list-image": ["none", l] }], "list-style-type": [{ list: ["none", "disc", "decimal", l] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e2] }], "placeholder-opacity": [{ "placeholder-opacity": [y] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e2] }], "text-opacity": [{ "text-opacity": [y] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...j(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", k, R] }], "underline-offset": [{ "underline-offset": ["auto", k, l] }], "text-decoration-color": [{ decoration: [e2] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: b() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", l] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", l] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [y] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...J2(), Xe] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", Ue] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, Ze] }], "bg-color": [{ bg: [e2] }], "gradient-from-pos": [{ from: [v] }], "gradient-via-pos": [{ via: [v] }], "gradient-to-pos": [{ to: [v] }], "gradient-from": [{ from: [S] }], "gradient-via": [{ via: [S] }], "gradient-to": [{ to: [S] }], rounded: [{ rounded: [n] }], "rounded-s": [{ "rounded-s": [n] }], "rounded-e": [{ "rounded-e": [n] }], "rounded-t": [{ "rounded-t": [n] }], "rounded-r": [{ "rounded-r": [n] }], "rounded-b": [{ "rounded-b": [n] }], "rounded-l": [{ "rounded-l": [n] }], "rounded-ss": [{ "rounded-ss": [n] }], "rounded-se": [{ "rounded-se": [n] }], "rounded-ee": [{ "rounded-ee": [n] }], "rounded-es": [{ "rounded-es": [n] }], "rounded-tl": [{ "rounded-tl": [n] }], "rounded-tr": [{ "rounded-tr": [n] }], "rounded-br": [{ "rounded-br": [n] }], "rounded-bl": [{ "rounded-bl": [n] }], "border-w": [{ border: [i] }], "border-w-x": [{ "border-x": [i] }], "border-w-y": [{ "border-y": [i] }], "border-w-s": [{ "border-s": [i] }], "border-w-e": [{ "border-e": [i] }], "border-w-t": [{ "border-t": [i] }], "border-w-r": [{ "border-r": [i] }], "border-w-b": [{ "border-b": [i] }], "border-w-l": [{ "border-l": [i] }], "border-opacity": [{ "border-opacity": [y] }], "border-style": [{ border: [...j(), "hidden"] }], "divide-x": [{ "divide-x": [i] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [i] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [y] }], "divide-style": [{ divide: j() }], "border-color": [{ border: [s] }], "border-color-x": [{ "border-x": [s] }], "border-color-y": [{ "border-y": [s] }], "border-color-s": [{ "border-s": [s] }], "border-color-e": [{ "border-e": [s] }], "border-color-t": [{ "border-t": [s] }], "border-color-r": [{ "border-r": [s] }], "border-color-b": [{ "border-b": [s] }], "border-color-l": [{ "border-l": [s] }], "divide-color": [{ divide: [s] }], "outline-style": [{ outline: ["", ...j()] }], "outline-offset": [{ "outline-offset": [k, l] }], "outline-w": [{ outline: [k, R] }], "outline-color": [{ outline: [e2] }], "ring-w": [{ ring: Y() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e2] }], "ring-opacity": [{ "ring-opacity": [y] }], "ring-offset-w": [{ "ring-offset": [k, R] }], "ring-offset-color": [{ "ring-offset": [e2] }], shadow: [{ shadow: ["", "inner", "none", z, qe] }], "shadow-color": [{ shadow: [B] }], opacity: [{ opacity: [y] }], "mix-blend": [{ "mix-blend": [...Q2(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": Q2() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r] }], brightness: [{ brightness: [o] }], contrast: [{ contrast: [d] }], "drop-shadow": [{ "drop-shadow": ["", "none", z, l] }], grayscale: [{ grayscale: [c] }], "hue-rotate": [{ "hue-rotate": [u] }], invert: [{ invert: [m] }], saturate: [{ saturate: [T] }], sepia: [{ sepia: [V2] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r] }], "backdrop-brightness": [{ "backdrop-brightness": [o] }], "backdrop-contrast": [{ "backdrop-contrast": [d] }], "backdrop-grayscale": [{ "backdrop-grayscale": [c] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [u] }], "backdrop-invert": [{ "backdrop-invert": [m] }], "backdrop-opacity": [{ "backdrop-opacity": [y] }], "backdrop-saturate": [{ "backdrop-saturate": [T] }], "backdrop-sepia": [{ "backdrop-sepia": [V2] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [a] }], "border-spacing-x": [{ "border-spacing-x": [a] }], "border-spacing-y": [{ "border-spacing-y": [a] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", l] }], duration: [{ duration: C() }], ease: [{ ease: ["linear", "in", "out", "in-out", l] }], delay: [{ delay: C() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", l] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [A2] }], "scale-x": [{ "scale-x": [A2] }], "scale-y": [{ "scale-y": [A2] }], rotate: [{ rotate: [N, l] }], "translate-x": [{ "translate-x": [q2] }], "translate-y": [{ "translate-y": [q2] }], "skew-x": [{ "skew-x": [K2] }], "skew-y": [{ "skew-y": [K2] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", l] }], accent: [{ accent: ["auto", e2] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", l] }], "caret-color": [{ caret: [e2] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": b() }], "scroll-mx": [{ "scroll-mx": b() }], "scroll-my": [{ "scroll-my": b() }], "scroll-ms": [{ "scroll-ms": b() }], "scroll-me": [{ "scroll-me": b() }], "scroll-mt": [{ "scroll-mt": b() }], "scroll-mr": [{ "scroll-mr": b() }], "scroll-mb": [{ "scroll-mb": b() }], "scroll-ml": [{ "scroll-ml": b() }], "scroll-p": [{ "scroll-p": b() }], "scroll-px": [{ "scroll-px": b() }], "scroll-py": [{ "scroll-py": b() }], "scroll-ps": [{ "scroll-ps": b() }], "scroll-pe": [{ "scroll-pe": b() }], "scroll-pt": [{ "scroll-pt": b() }], "scroll-pr": [{ "scroll-pr": b() }], "scroll-pb": [{ "scroll-pb": b() }], "scroll-pl": [{ "scroll-pl": b() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", l] }], fill: [{ fill: [e2, "none"] }], "stroke-w": [{ stroke: [k, R, U] }], stroke: [{ stroke: [e2, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
  };
  var et = (e2, { cacheSize: t, prefix: r, separator: o, experimentalParseClassName: s, extend: n = {}, override: a = {} }) => {
    I(e2, "cacheSize", t), I(e2, "prefix", r), I(e2, "separator", o), I(e2, "experimentalParseClassName", s);
    for (let i in a) tt(e2[i], a[i]);
    for (let i in n) rt(e2[i], n[i]);
    return e2;
  };
  var I = (e2, t, r) => {
    r !== void 0 && (e2[t] = r);
  };
  var tt = (e2, t) => {
    if (t) for (let r in t) I(e2, r, t[r]);
  };
  var rt = (e2, t) => {
    if (t) for (let r in t) {
      let o = t[r];
      o !== void 0 && (e2[r] = (e2[r] || []).concat(o));
    }
  };
  var de = (e2, ...t) => typeof e2 == "function" ? ne(se, e2, ...t) : ne(() => et(se(), e2), ...t);
  var ue = { size4xl: "2.1125rem", size3xl: "1.75625rem", size2xl: "1.40625rem", sizeXl: "1.175rem", sizeLg: "1.0625rem", sizeBody: "0.875rem", sizeSm: "0.75rem", sizeXs: "0.6875rem", sizeMono: "0.875rem" };
  var pe = { leading4xl: "2.625rem", leading3xl: "2.5rem", leading2xl: "2.25rem", leadingXl: "2rem", leadingLg: "1.75rem", leadingBody: "1.5rem", leadingSm: "1.125rem", leadingXs: "1rem", leadingMono: "1.5rem" };
  var ot = de({ extend: { classGroups: { "font-size": [{ text: Object.keys(ue) }], leading: [{ leading: Object.keys(pe) }] } } });
  function E(...e2) {
    return ot(O(e2));
  }
  function fe(e2, t) {
    if (typeof e2 == "function") return e2(t);
    e2 != null && (e2.current = t);
  }
  function be(...e2) {
    return (t) => {
      let r = false, o = e2.map((s) => {
        let n = fe(s, t);
        return !r && typeof n == "function" && (r = true), n;
      });
      if (r) return () => {
        for (let s = 0; s < o.length; s++) {
          let n = o[s];
          typeof n == "function" ? n() : fe(e2[s], null);
        }
      };
    };
  }
  var st = /* @__PURE__ */ Symbol.for("react.lazy");
  var W = x[" use ".trim().toString()];
  function it(e2) {
    return typeof e2 == "object" && e2 !== null && "then" in e2;
  }
  function ge(e2) {
    return e2 != null && typeof e2 == "object" && "$$typeof" in e2 && e2.$$typeof === st && "_payload" in e2 && it(e2._payload);
  }
  function at(e2) {
    let t = lt(e2), r = x.forwardRef((o, s) => {
      let { children: n, ...a } = o;
      ge(n) && typeof W == "function" && (n = W(n._payload));
      let i = x.Children.toArray(n), d = i.find(dt);
      if (d) {
        let c = d.props.children, u = i.map((m) => m === d ? x.Children.count(c) > 1 ? x.Children.only(null) : x.isValidElement(c) ? c.props.children : null : m);
        return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: x.isValidElement(c) ? x.cloneElement(c, void 0, u) : null });
      }
      return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: n });
    });
    return r.displayName = `${e2}.Slot`, r;
  }
  var L = at("Slot");
  function lt(e2) {
    let t = x.forwardRef((r, o) => {
      let { children: s, ...n } = r;
      if (ge(s) && typeof W == "function" && (s = W(s._payload)), x.isValidElement(s)) {
        let a = pt(s), i = ut(n, s.props);
        return s.type !== x.Fragment && (i.ref = o ? be(o, a) : a), x.cloneElement(s, i);
      }
      return x.Children.count(s) > 1 ? x.Children.only(null) : null;
    });
    return t.displayName = `${e2}.SlotClone`, t;
  }
  var ct = /* @__PURE__ */ Symbol("radix.slottable");
  function dt(e2) {
    return x.isValidElement(e2) && typeof e2.type == "function" && "__radixId" in e2.type && e2.type.__radixId === ct;
  }
  function ut(e2, t) {
    let r = { ...t };
    for (let o in t) {
      let s = e2[o], n = t[o];
      /^on[A-Z]/.test(o) ? s && n ? r[o] = (...i) => {
        let d = n(...i);
        return s(...i), d;
      } : s && (r[o] = s) : o === "style" ? r[o] = { ...s, ...n } : o === "className" && (r[o] = [s, n].filter(Boolean).join(" "));
    }
    return { ...e2, ...r };
  }
  function pt(e2) {
    let t = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning;
    return r ? e2.ref : (t = Object.getOwnPropertyDescriptor(e2, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e2.props.ref : e2.props.ref || e2.ref);
  }
  var xe = (e2) => typeof e2 == "boolean" ? `${e2}` : e2 === 0 ? "0" : e2;
  var he = O;
  var ye = (e2, t) => (r) => {
    var o;
    if (t?.variants == null) return he(e2, r?.class, r?.className);
    let { variants: s, defaultVariants: n } = t, a = Object.keys(s).map((c) => {
      let u = r?.[c], m = n?.[c];
      if (u === null) return null;
      let h2 = xe(u) || xe(m);
      return s[c][h2];
    }), i = r && Object.entries(r).reduce((c, u) => {
      let [m, h2] = u;
      return h2 === void 0 || (c[m] = h2), c;
    }, {}), d = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, u) => {
      let { class: m, className: h2, ...S } = u;
      return Object.entries(S).every((v) => {
        let [g, p] = v;
        return Array.isArray(p) ? p.includes({ ...n, ...i }[g]) : { ...n, ...i }[g] === p;
      }) ? [...c, m, h2] : c;
    }, []);
    return he(e2, a, d, r?.class, r?.className);
  };
  var bt = ye("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
  var ve = (0, import_react.forwardRef)(({ className: e2, variant: t, size: r, asChild: o = false, ...s }, n) => (0, import_jsx_runtime2.jsx)(o ? L : "button", { className: E(bt({ variant: t, size: r, className: e2 })), ref: n, ...s }));
  ve.displayName = "Button";
  var gt = { primary: "border-ds-foreground1 bg-ds-foreground1 text-ds-onPrimary", secondary: "border-transparent bg-ds-background1 text-ds-foreground1 shadow-[0_0_0_1px_var(--ds-hairline)] disabled:bg-ds-background2 disabled:shadow-[0_0_0_1px_var(--ds-hairline)]", ghost: "border-transparent bg-transparent font-semibold text-ds-foreground1 underline [text-underline-position:from-font] disabled:bg-transparent disabled:font-medium", destructive: "border-transparent bg-ds-dangerWash text-ds-danger", success: "border-transparent bg-ds-successWash text-ds-success" };
  function xt({ variant: e2 = "primary", fullWidth: t = false, large: r = false, className: o }) {
    return E("m-px box-border inline-flex h-[var(--ds-control-compact)] cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-text text-sizeBody font-medium leading-none transition-[background-color,border-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.98]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-foreground4", "disabled:cursor-default disabled:border-transparent disabled:bg-ds-muted disabled:text-ds-foreground4 disabled:shadow-none", r ? "h-[var(--ds-control)] rounded-[var(--ds-radius)] px-3.5" : "rounded-[var(--ds-radius-compact)] px-2.5", t && "flex w-[calc(100%-2px)]", gt[e2], o);
  }
  var Se = (0, import_react2.forwardRef)(({ variant: e2, fullWidth: t, large: r, className: o, asChild: s = false, iconBefore: n, iconAfter: a, type: i = "button", children: d, ...c }, u) => {
    let m = xt({ variant: e2, fullWidth: t, large: r, className: o });
    return s ? (0, import_jsx_runtime3.jsx)(L, { ref: u, className: m, ...c, children: d }) : (0, import_jsx_runtime3.jsxs)("button", { ref: u, type: i, className: m, ...c, children: [n, d, a] });
  });
  Se.displayName = "DsButton";
  var Ce = (0, import_react2.forwardRef)(({ label: e2, className: t, asChild: r = false, type: o = "button", ...s }, n) => (0, import_jsx_runtime3.jsx)(r ? L : "button", { ref: n, type: r ? void 0 : o, "aria-label": e2, title: e2, className: E("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[var(--ds-radius-compact)] border-0 bg-transparent p-2 leading-none text-ds-ink transition-[background-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.94] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", t), ...s }));
  Ce.displayName = "DsIconButton";

  // ../../opt/files/kit/library.mjs
  var import_react3 = __toESM(require_react(), 1);
  var import_react4 = __toESM(require_react(), 1);
  var import_react5 = __toESM(require_react(), 1);
  var import_react6 = __toESM(require_react(), 1);
  var import_react7 = __toESM(require_react(), 1);
  var import_react8 = __toESM(require_react(), 1);
  var import_react9 = __toESM(require_react(), 1);
  var import_react10 = __toESM(require_react(), 1);
  var import_react11 = __toESM(require_react(), 1);
  var import_react12 = __toESM(require_react(), 1);
  var import_react13 = __toESM(require_react(), 1);
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var import_react14 = __toESM(require_react(), 1);
  var import_react15 = __toESM(require_react(), 1);
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var import_react16 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var import_react17 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var import_react18 = __toESM(require_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  var import_react19 = __toESM(require_react(), 1);
  var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
  var import_react20 = __toESM(require_react(), 1);
  var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
  var import_react21 = __toESM(require_react(), 1);
  var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
  var import_react22 = __toESM(require_react(), 1);
  var import_react23 = __toESM(require_react(), 1);
  var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
  var import_react24 = __toESM(require_react(), 1);
  var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
  var import_react25 = __toESM(require_react(), 1);
  var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
  var import_react26 = __toESM(require_react(), 1);
  var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
  var import_react27 = __toESM(require_react(), 1);
  var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
  var import_react28 = __toESM(require_react(), 1);
  var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
  var Qs = Object.create;
  var Li = Object.defineProperty;
  var el = Object.getOwnPropertyDescriptor;
  var tl = Object.getOwnPropertyNames;
  var nl = Object.getPrototypeOf;
  var rl = Object.prototype.hasOwnProperty;
  var ol = (e2, t) => () => (t || e2((t = { exports: {} }).exports, t), t.exports);
  var il = (e2, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let o of tl(t)) !rl.call(e2, o) && o !== n && Li(e2, o, { get: () => t[o], enumerable: !(r = el(t, o)) || r.enumerable });
    return e2;
  };
  var Mi = (e2, t, n) => (n = e2 != null ? Qs(nl(e2)) : {}, il(t || !e2 || !e2.__esModule ? Li(n, "default", { value: e2, enumerable: true }) : n, e2));
  var yo = ol((L1, Zn) => {
    (function() {
      "use strict";
      var e2 = {}.hasOwnProperty;
      function t() {
        for (var o = "", i = 0; i < arguments.length; i++) {
          var a = arguments[i];
          a && (o = r(o, n(a)));
        }
        return o;
      }
      function n(o) {
        if (typeof o == "string" || typeof o == "number") return o;
        if (typeof o != "object") return "";
        if (Array.isArray(o)) return t.apply(null, o);
        if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) return o.toString();
        var i = "";
        for (var a in o) e2.call(o, a) && o[a] && (i = r(i, a));
        return i;
      }
      function r(o, i) {
        return i ? o ? o + " " + i : o + i : o;
      }
      typeof Zn < "u" && Zn.exports ? (t.default = t, Zn.exports = t) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
        return t;
      }) : window.classNames = t;
    })();
  });
  var ae2 = (e2) => e2;
  var Q = (e2) => e2.toLocaleLowerCase();
  var gn = { myPick: "My pick", recommended: "Recommended", rangeLegend: "low \xB7 now \xB7 high", noPhoto: "No photo supplied", noData: "No data to display.", noMatches: "No matching items.", chartData: "View chart data", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Value", noObservation: "No observation", attribute: "Attribute", price: "Price", was: ", was ", close: "Close", previousPhoto: "Previous photo", nextPhoto: "Next photo", photoCount: (e2, t) => `${e2} of ${t}`, photosOf: (e2) => `Photos of ${e2}`, fullScreen: (e2) => `${e2}, full screen`, view: (e2) => `View ${e2}`, viewAt: (e2) => `View at ${e2}`, buy: "Let\u2019s buy this", buyShort: "Buy this", sending: "Sending\u2026", sentToInstinct: "Sent to Instinct", sent: "Sent", soldOut: "Sold out", retry: "Retry", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked", choose: (e2) => `Choose ${/^[aeiou]/i.test(e2) ? "an" : "a"} ${Q(e2)}`, chooseToCheckStock: (e2) => `${gn.choose(e2)} to check stock`, soldOutIn: (e2) => `Sold out in ${e2}`, onlyLeftIn: (e2, t) => `Only ${e2} left in ${t}`, inStockIn: (e2) => `In stock in ${e2}`, inStock: (e2) => `${e2} in stock`, valuesSoldOut: (e2) => `${e2.join(", ")} sold out`, valueSoldOut: (e2, t) => `${e2}, sold out${t ? ` in ${t}` : ""}`, plural: (e2) => /(s|sh|ch|x|z)$/i.test(e2) ? `${e2}es` : /[^aeiou]y$/i.test(e2) ? `${e2.slice(0, -1)}ies` : `${e2}s`, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` and ${e2} more`, loadingState: "Loading saved state\u2026", savingState: "Saving\u2026", savedState: "Saved on this device", unsavedState: "Not saved. Changes last only while this File is open.", wakeAccepted: "Sent to your agent", wakeWait: (e2) => `Please wait ${e2} seconds, then retry.`, wakeRetryNow: "You can retry now.", wakeUnconfirmed: "Delivery not confirmed. Retry to check without sending twice.", wakeForbidden: "Sign in as the File owner to send this to your agent.", wakeCanceled: "This request was canceled. You can send a new request.", wakeFailed: "This request could not be sent.", wakeUnavailable: "Agent actions are unavailable here.", listAdd: "Add an item", listItem: "Item", listDetail: "Add a detail", listNote: "Add a note", listMore: "More actions", listDelete: "Delete", listOpenLink: "Open link", listEdit: (e2) => `Edit ${e2}`, locale: "en" };
  var sl = { myPick: "Mi elecci\xF3n", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE1x.", noPhoto: "Sin foto", noData: "No hay datos que mostrar.", noMatches: "No hay resultados.", chartData: "Ver los datos del gr\xE1fico", observation: "Observaci\xF3n", observationNumber: (e2) => `Observaci\xF3n ${e2}`, value: "Valor", noObservation: "Sin observaci\xF3n", attribute: "Atributo", price: "Precio", was: ", antes ", close: "Cerrar", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver en ${e2}`, buy: "Vamos a comprarlo", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado a Instinct", sent: "Enviado", soldOut: "Agotado", retry: "Reintentar", copy: "Copiar", copied: "Copiado", copyFailed: "No se pudo copiar", choose: (e2) => `Elige ${Q(e2)}`, chooseToCheckStock: (e2) => `Elige ${Q(e2)} para ver la disponibilidad`, soldOutIn: (e2) => `Agotado en ${e2}`, onlyLeftIn: (e2, t) => `Solo quedan ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "agotados" : "agotado"}`, valueSoldOut: (e2, t) => `${e2}, agotado${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` y ${e2} m\xE1s`, loadingState: "Cargando lo guardado\u2026", savingState: "Guardando\u2026", savedState: "Guardado en este dispositivo", unsavedState: "Sin guardar. Los cambios duran solo mientras este File est\xE9 abierto.", wakeAccepted: "Enviado a tu agente", wakeWait: (e2) => `Espera ${e2} segundos y vuelve a intentarlo.`, wakeRetryNow: "Ya puedes reintentarlo.", wakeUnconfirmed: "Entrega sin confirmar. Reintenta para comprobarlo sin enviarlo dos veces.", wakeForbidden: "Inicia sesi\xF3n como due\xF1o del File para envi\xE1rselo a tu agente.", wakeCanceled: "Se cancel\xF3 esta solicitud. Puedes enviar una nueva.", wakeFailed: "No se pudo enviar esta solicitud.", wakeUnavailable: "Las acciones del agente no est\xE1n disponibles aqu\xED.", listAdd: "A\xF1adir un elemento", listItem: "Elemento", listDetail: "A\xF1adir un detalle", listNote: "A\xF1adir una nota", listMore: "M\xE1s acciones", listDelete: "Eliminar", listOpenLink: "Abrir enlace", listEdit: (e2) => `Editar ${e2}`, locale: "es" };
  var ll = { myPick: "Mon choix", recommended: "Recommand\xE9", rangeLegend: "min \xB7 actuel \xB7 max", noPhoto: "Pas de photo", noData: "Aucune donn\xE9e \xE0 afficher.", noMatches: "Aucun r\xE9sultat.", chartData: "Voir les donn\xE9es du graphique", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Valeur", noObservation: "Aucune observation", attribute: "Attribut", price: "Prix", was: ", au lieu de ", close: "Fermer", previousPhoto: "Photo pr\xE9c\xE9dente", nextPhoto: "Photo suivante", photoCount: (e2, t) => `${e2} sur ${t}`, photosOf: (e2) => `Photos de ${e2}`, fullScreen: (e2) => `${e2}, plein \xE9cran`, view: (e2) => `Voir ${e2}`, viewAt: (e2) => `Voir chez ${e2}`, buy: "On l\u2019ach\xE8te", buyShort: "Acheter", sending: "Envoi\u2026", sentToInstinct: "Envoy\xE9 \xE0 Instinct", sent: "Envoy\xE9", soldOut: "\xC9puis\xE9", retry: "R\xE9essayer", copy: "Copier", copied: "Copi\xE9", copyFailed: "Copie impossible", choose: (e2) => `${e2} \xE0 choisir`, chooseToCheckStock: (e2) => `Choisissez ${Q(e2)} pour voir le stock`, soldOutIn: (e2) => `\xC9puis\xE9 en ${e2}`, onlyLeftIn: (e2, t) => `Plus que ${e2} en ${t}`, inStockIn: (e2) => `En stock en ${e2}`, inStock: (e2) => `${e2} en stock`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\xE9puis\xE9s" : "\xE9puis\xE9"}`, valueSoldOut: (e2, t) => `${e2}, \xE9puis\xE9${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` et ${e2} de plus`, loadingState: "Chargement de l\u2019\xE9tat enregistr\xE9\u2026", savingState: "Enregistrement\u2026", savedState: "Enregistr\xE9 sur cet appareil", unsavedState: "Non enregistr\xE9. Les modifications durent tant que ce File reste ouvert.", wakeAccepted: "Envoy\xE9 \xE0 votre agent", wakeWait: (e2) => `Attendez ${e2} secondes, puis r\xE9essayez.`, wakeRetryNow: "Vous pouvez r\xE9essayer.", wakeUnconfirmed: "Envoi non confirm\xE9. R\xE9essayez pour v\xE9rifier sans envoyer deux fois.", wakeForbidden: "Connectez-vous en tant que propri\xE9taire du File pour l\u2019envoyer \xE0 votre agent.", wakeCanceled: "Cette demande a \xE9t\xE9 annul\xE9e. Vous pouvez en envoyer une nouvelle.", wakeFailed: "Cette demande n\u2019a pas pu \xEAtre envoy\xE9e.", wakeUnavailable: "Les actions de l\u2019agent ne sont pas disponibles ici.", listAdd: "Ajouter un \xE9l\xE9ment", listItem: "\xC9l\xE9ment", listDetail: "Ajouter un d\xE9tail", listNote: "Ajouter une note", listMore: "Plus d\u2019actions", listDelete: "Supprimer", listOpenLink: "Ouvrir le lien", listEdit: (e2) => `Modifier ${e2}`, locale: "fr" };
  var cl = { myPick: "Meine Wahl", recommended: "Empfohlen", rangeLegend: "min. \xB7 aktuell \xB7 max.", noPhoto: "Kein Foto", noData: "Keine Daten vorhanden.", noMatches: "Keine Treffer.", chartData: "Diagrammdaten anzeigen", observation: "Messpunkt", observationNumber: (e2) => `Messpunkt ${e2}`, value: "Wert", noObservation: "Kein Messwert", attribute: "Merkmal", price: "Preis", was: ", vorher ", close: "Schlie\xDFen", previousPhoto: "Vorheriges Foto", nextPhoto: "N\xE4chstes Foto", photoCount: (e2, t) => `${e2} von ${t}`, photosOf: (e2) => `Fotos von ${e2}`, fullScreen: (e2) => `${e2}, Vollbild`, view: (e2) => `${e2} ansehen`, viewAt: (e2) => `Bei ${e2} ansehen`, buy: "Lass es uns kaufen", buyShort: "Kaufen", sending: "Wird gesendet\u2026", sentToInstinct: "An Instinct gesendet", sent: "Gesendet", soldOut: "Ausverkauft", retry: "Erneut versuchen", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert", choose: (e2) => `${e2} w\xE4hlen`, chooseToCheckStock: (e2) => `${e2} w\xE4hlen, um den Bestand zu sehen`, soldOutIn: (e2) => `Ausverkauft in ${e2}`, onlyLeftIn: (e2, t) => `Nur noch ${e2} in ${t}`, inStockIn: (e2) => `Verf\xFCgbar in ${e2}`, inStock: (e2) => `${e2} verf\xFCgbar`, valuesSoldOut: (e2) => `${e2.join(", ")} ausverkauft`, valueSoldOut: (e2, t) => `${e2}, ausverkauft${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` und ${e2} weitere`, loadingState: "Gespeicherter Stand wird geladen\u2026", savingState: "Wird gespeichert\u2026", savedState: "Auf diesem Ger\xE4t gespeichert", unsavedState: "Nicht gespeichert. \xC4nderungen bleiben nur, solange dieses File offen ist.", wakeAccepted: "An deinen Agenten gesendet", wakeWait: (e2) => `Bitte warte ${e2} Sekunden und versuche es dann erneut.`, wakeRetryNow: "Du kannst es jetzt erneut versuchen.", wakeUnconfirmed: "Zustellung nicht best\xE4tigt. Versuche es erneut, um ohne doppeltes Senden nachzusehen.", wakeForbidden: "Melde dich als Besitzer dieses Files an, um es an deinen Agenten zu senden.", wakeCanceled: "Diese Anfrage wurde abgebrochen. Du kannst eine neue senden.", wakeFailed: "Diese Anfrage konnte nicht gesendet werden.", wakeUnavailable: "Agentenaktionen sind hier nicht verf\xFCgbar.", listAdd: "Eintrag hinzuf\xFCgen", listItem: "Eintrag", listDetail: "Detail hinzuf\xFCgen", listNote: "Notiz hinzuf\xFCgen", listMore: "Weitere Aktionen", listDelete: "L\xF6schen", listOpenLink: "Link \xF6ffnen", listEdit: (e2) => `${e2} bearbeiten`, locale: "de" };
  var ul = { myPick: "La mia scelta", recommended: "Consigliato", rangeLegend: "min \xB7 attuale \xB7 max", noPhoto: "Nessuna foto", noData: "Nessun dato da mostrare.", noMatches: "Nessun risultato.", chartData: "Vedi i dati del grafico", observation: "Osservazione", observationNumber: (e2) => `Osservazione ${e2}`, value: "Valore", noObservation: "Nessuna osservazione", attribute: "Attributo", price: "Prezzo", was: ", prima ", close: "Chiudi", previousPhoto: "Foto precedente", nextPhoto: "Foto successiva", photoCount: (e2, t) => `${e2} di ${t}`, photosOf: (e2) => `Foto di ${e2}`, fullScreen: (e2) => `${e2}, schermo intero`, view: (e2) => `Vedi ${e2}`, viewAt: (e2) => `Vedi su ${e2}`, buy: "Compriamolo", buyShort: "Compra", sending: "Invio\u2026", sentToInstinct: "Inviato a Instinct", sent: "Inviato", soldOut: "Esaurito", retry: "Riprova", copy: "Copia", copied: "Copiato", copyFailed: "Copia bloccata", choose: (e2) => `Scegli ${Q(e2)}`, chooseToCheckStock: (e2) => `Scegli ${Q(e2)} per vedere la disponibilit\xE0`, soldOutIn: (e2) => `Esaurito in ${e2}`, onlyLeftIn: (e2, t) => `Solo ${e2} rimasti in ${t}`, inStockIn: (e2) => `Disponibile in ${e2}`, inStock: (e2) => `${e2} disponibile`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esauriti" : "esaurito"}`, valueSoldOut: (e2, t) => `${e2}, esaurito${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` e altri ${e2}`, loadingState: "Caricamento dello stato salvato\u2026", savingState: "Salvataggio\u2026", savedState: "Salvato su questo dispositivo", unsavedState: "Non salvato. Le modifiche durano solo finch\xE9 questo File resta aperto.", wakeAccepted: "Inviato al tuo agente", wakeWait: (e2) => `Aspetta ${e2} secondi, poi riprova.`, wakeRetryNow: "Ora puoi riprovare.", wakeUnconfirmed: "Consegna non confermata. Riprova per controllare senza inviare due volte.", wakeForbidden: "Accedi come proprietario del File per inviarlo al tuo agente.", wakeCanceled: "Questa richiesta \xE8 stata annullata. Puoi inviarne una nuova.", wakeFailed: "Non \xE8 stato possibile inviare questa richiesta.", wakeUnavailable: "Le azioni dell\u2019agente non sono disponibili qui.", listAdd: "Aggiungi un elemento", listItem: "Elemento", listDetail: "Aggiungi un dettaglio", listNote: "Aggiungi una nota", listMore: "Altre azioni", listDelete: "Elimina", listOpenLink: "Apri link", listEdit: (e2) => `Modifica ${e2}`, locale: "it" };
  var dl = { myPick: "Minha escolha", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 atual \xB7 m\xE1x.", noPhoto: "Sem foto", noData: "N\xE3o h\xE1 dados para mostrar.", noMatches: "Nenhum resultado.", chartData: "Ver os dados do gr\xE1fico", observation: "Observa\xE7\xE3o", observationNumber: (e2) => `Observa\xE7\xE3o ${e2}`, value: "Valor", noObservation: "Sem observa\xE7\xE3o", attribute: "Atributo", price: "Pre\xE7o", was: ", antes ", close: "Fechar", previousPhoto: "Foto anterior", nextPhoto: "Pr\xF3xima foto", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, tela cheia`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver em ${e2}`, buy: "Vamos comprar", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado ao Instinct", sent: "Enviado", soldOut: "Esgotado", retry: "Tentar de novo", copy: "Copiar", copied: "Copiado", copyFailed: "C\xF3pia bloqueada", choose: (e2) => `Selecione ${Q(e2)}`, chooseToCheckStock: (e2) => `Selecione ${Q(e2)} para ver o estoque`, soldOutIn: (e2) => `Esgotado em ${e2}`, onlyLeftIn: (e2, t) => `S\xF3 restam ${e2} em ${t}`, inStockIn: (e2) => `Dispon\xEDvel em ${e2}`, inStock: (e2) => `${e2} dispon\xEDvel`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotados" : "esgotado"}`, valueSoldOut: (e2, t) => `${e2}, esgotado${t ? ` em ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} em ${t}`, andMore: (e2) => ` e mais ${e2}`, loadingState: "Carregando o que foi salvo\u2026", savingState: "Salvando\u2026", savedState: "Salvo neste dispositivo", unsavedState: "N\xE3o salvo. As altera\xE7\xF5es duram s\xF3 enquanto este File estiver aberto.", wakeAccepted: "Enviado ao seu agente", wakeWait: (e2) => `Aguarde ${e2} segundos e tente de novo.`, wakeRetryNow: "Voc\xEA j\xE1 pode tentar de novo.", wakeUnconfirmed: "Entrega n\xE3o confirmada. Tente de novo para verificar sem enviar duas vezes.", wakeForbidden: "Entre como dono do File para enviar isto ao seu agente.", wakeCanceled: "Esta solicita\xE7\xE3o foi cancelada. Voc\xEA pode enviar uma nova.", wakeFailed: "N\xE3o foi poss\xEDvel enviar esta solicita\xE7\xE3o.", wakeUnavailable: "As a\xE7\xF5es do agente n\xE3o est\xE3o dispon\xEDveis aqui.", listAdd: "Adicionar um item", listItem: "Item", listDetail: "Adicionar um detalhe", listNote: "Adicionar uma nota", listMore: "Mais a\xE7\xF5es", listDelete: "Excluir", listOpenLink: "Abrir link", listEdit: (e2) => `Editar ${e2}`, locale: "pt" };
  var pl = { myPick: "La meva tria", recommended: "Recomanat", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE0x.", noPhoto: "Sense foto", noData: "No hi ha dades per mostrar.", noMatches: "Cap resultat.", chartData: "Mostra les dades del gr\xE0fic", observation: "Observaci\xF3", observationNumber: (e2) => `Observaci\xF3 ${e2}`, value: "Valor", noObservation: "Sense observaci\xF3", attribute: "Atribut", price: "Preu", was: ", abans ", close: "Tanca", previousPhoto: "Foto anterior", nextPhoto: "Foto seg\xFCent", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Mostra ${e2}`, viewAt: (e2) => `Mostra a ${e2}`, buy: "Comprem-ho", buyShort: "Compra", sending: "S\u2019est\xE0 enviant\u2026", sentToInstinct: "Enviat a Instinct", sent: "Enviat", soldOut: "Esgotat", retry: "Torna-ho a provar", copy: "Copia", copied: "Copiat", copyFailed: "No s\u2019ha pogut copiar", choose: (e2) => `Tria ${Q(e2)}`, chooseToCheckStock: (e2) => `Tria ${Q(e2)} per veure la disponibilitat`, soldOutIn: (e2) => `Esgotat en ${e2}`, onlyLeftIn: (e2, t) => `Nom\xE9s en queden ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotats" : "esgotat"}`, valueSoldOut: (e2, t) => `${e2}, esgotat${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` i ${e2} m\xE9s`, loadingState: "S\u2019est\xE0 carregant l\u2019estat desat\u2026", savingState: "S\u2019est\xE0 desant\u2026", savedState: "Desat en aquest dispositiu", unsavedState: "No desat. Els canvis nom\xE9s duren mentre aquest File estigui obert.", wakeAccepted: "Enviat al teu agent", wakeWait: (e2) => `Espera ${e2} segons i torna-ho a provar.`, wakeRetryNow: "Ja ho pots tornar a provar.", wakeUnconfirmed: "Lliurament no confirmat. Torna-ho a provar per comprovar-ho sense enviar-ho dues vegades.", wakeForbidden: "Inicia la sessi\xF3 com a propietari del File per enviar-ho al teu agent.", wakeCanceled: "S\u2019ha cancel\xB7lat aquesta sol\xB7licitud. Pots enviar-ne una de nova.", wakeFailed: "No s\u2019ha pogut enviar aquesta sol\xB7licitud.", wakeUnavailable: "Les accions de l\u2019agent no estan disponibles aqu\xED.", listAdd: "Afegeix un element", listItem: "Element", listDetail: "Afegeix un detall", listNote: "Afegeix una nota", listMore: "M\xE9s accions", listDelete: "Suprimeix", listOpenLink: "Obre l\u2019enlla\xE7", listEdit: (e2) => `Edita ${e2}`, locale: "ca" };
  var fl = { myPick: "Mijn keuze", recommended: "Aanbevolen", rangeLegend: "laag \xB7 nu \xB7 hoog", noPhoto: "Geen foto", noData: "Geen gegevens om te tonen.", noMatches: "Geen resultaten.", chartData: "Grafiekgegevens bekijken", observation: "Meting", observationNumber: (e2) => `Meting ${e2}`, value: "Waarde", noObservation: "Geen meting", attribute: "Kenmerk", price: "Prijs", was: ", was ", close: "Sluiten", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", photoCount: (e2, t) => `${e2} van ${t}`, photosOf: (e2) => `Foto\u2019s van ${e2}`, fullScreen: (e2) => `${e2}, volledig scherm`, view: (e2) => `${e2} bekijken`, viewAt: (e2) => `Bekijken bij ${e2}`, buy: "Laten we dit kopen", buyShort: "Kopen", sending: "Versturen\u2026", sentToInstinct: "Naar Instinct gestuurd", sent: "Verstuurd", soldOut: "Uitverkocht", retry: "Opnieuw", copy: "Kopi\xEBren", copied: "Gekopieerd", copyFailed: "Kopi\xEBren geblokkeerd", choose: (e2) => `Kies ${Q(e2)}`, chooseToCheckStock: (e2) => `Kies ${Q(e2)} om de voorraad te zien`, soldOutIn: (e2) => `Uitverkocht in ${e2}`, onlyLeftIn: (e2, t) => `Nog maar ${e2} in ${t}`, inStockIn: (e2) => `Op voorraad in ${e2}`, inStock: (e2) => `${e2} op voorraad`, valuesSoldOut: (e2) => `${e2.join(", ")} uitverkocht`, valueSoldOut: (e2, t) => `${e2}, uitverkocht${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` en nog ${e2}`, loadingState: "Opgeslagen stand laden\u2026", savingState: "Opslaan\u2026", savedState: "Opgeslagen op dit apparaat", unsavedState: "Niet opgeslagen. Wijzigingen blijven alleen zolang dit File open is.", wakeAccepted: "Naar je agent gestuurd", wakeWait: (e2) => `Wacht ${e2} seconden en probeer het dan opnieuw.`, wakeRetryNow: "Je kunt het nu opnieuw proberen.", wakeUnconfirmed: "Bezorging niet bevestigd. Probeer opnieuw om te controleren zonder dubbel te versturen.", wakeForbidden: "Log in als eigenaar van dit File om dit naar je agent te sturen.", wakeCanceled: "Dit verzoek is geannuleerd. Je kunt een nieuw verzoek sturen.", wakeFailed: "Dit verzoek kon niet worden verstuurd.", wakeUnavailable: "Agentacties zijn hier niet beschikbaar.", listAdd: "Item toevoegen", listItem: "Item", listDetail: "Detail toevoegen", listNote: "Notitie toevoegen", listMore: "Meer acties", listDelete: "Verwijderen", listOpenLink: "Link openen", listEdit: (e2) => `${e2} bewerken`, locale: "nl" };
  var ml = { myPick: "Alegerea mea", recommended: "Recomandat", rangeLegend: "min. \xB7 acum \xB7 max.", noPhoto: "F\u0103r\u0103 fotografie", noData: "Nu exist\u0103 date de afi\u0219at.", noMatches: "Niciun rezultat.", chartData: "Vezi datele graficului", observation: "Observa\u021Bie", observationNumber: (e2) => `Observa\u021Bia ${e2}`, value: "Valoare", noObservation: "F\u0103r\u0103 observa\u021Bie", attribute: "Atribut", price: "Pre\u021B", was: ", \xEEnainte ", close: "\xCEnchide", previousPhoto: "Fotografia anterioar\u0103", nextPhoto: "Fotografia urm\u0103toare", photoCount: (e2, t) => `${e2} din ${t}`, photosOf: (e2) => `Fotografii cu ${e2}`, fullScreen: (e2) => `${e2}, ecran complet`, view: (e2) => `Vezi ${e2}`, viewAt: (e2) => `Vezi la ${e2}`, buy: "Hai s\u0103-l cump\u0103r\u0103m", buyShort: "Cump\u0103r\u0103", sending: "Se trimite\u2026", sentToInstinct: "Trimis la Instinct", sent: "Trimis", soldOut: "Epuizat", retry: "Re\xEEncearc\u0103", copy: "Copiaz\u0103", copied: "Copiat", copyFailed: "Copiere blocat\u0103", choose: (e2) => `Alege ${Q(e2)}`, chooseToCheckStock: (e2) => `Alege ${Q(e2)} ca s\u0103 vezi stocul`, soldOutIn: (e2) => `Epuizat \xEEn ${e2}`, onlyLeftIn: (e2, t) => `Doar ${e2} r\u0103mase \xEEn ${t}`, inStockIn: (e2) => `\xCEn stoc \xEEn ${e2}`, inStock: (e2) => `${e2} \xEEn stoc`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "epuizate" : "epuizat"}`, valueSoldOut: (e2, t) => `${e2}, epuizat${t ? ` \xEEn ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \xEEn ${t}`, andMore: (e2) => ` \u0219i \xEEnc\u0103 ${e2}`, loadingState: "Se \xEEncarc\u0103 starea salvat\u0103\u2026", savingState: "Se salveaz\u0103\u2026", savedState: "Salvat pe acest dispozitiv", unsavedState: "Nesalvat. Modific\u0103rile r\u0103m\xE2n doar c\xE2t timp acest File e deschis.", wakeAccepted: "Trimis agentului t\u0103u", wakeWait: (e2) => `A\u0219teapt\u0103 ${e2} secunde, apoi re\xEEncearc\u0103.`, wakeRetryNow: "Po\u021Bi re\xEEncerca acum.", wakeUnconfirmed: "Livrare neconfirmat\u0103. Re\xEEncearc\u0103 pentru a verifica f\u0103r\u0103 a trimite de dou\u0103 ori.", wakeForbidden: "Conecteaz\u0103-te ca proprietar al File-ului ca s\u0103-l trimi\u021Bi agentului t\u0103u.", wakeCanceled: "Cererea a fost anulat\u0103. Po\u021Bi trimite una nou\u0103.", wakeFailed: "Cererea nu a putut fi trimis\u0103.", wakeUnavailable: "Ac\u021Biunile agentului nu sunt disponibile aici.", listAdd: "Adaug\u0103 un element", listItem: "Element", listDetail: "Adaug\u0103 un detaliu", listNote: "Adaug\u0103 o not\u0103", listMore: "Mai multe ac\u021Biuni", listDelete: "\u0218terge", listOpenLink: "Deschide linkul", listEdit: (e2) => `Editeaz\u0103 ${e2}`, locale: "ro" };
  var hl = { myPick: "\u041C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440", recommended: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E", rangeLegend: "\u043C\u0438\u043D. \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 \xB7 \u043C\u0430\u043A\u0441.", noPhoto: "\u041D\u0435\u0442 \u0444\u043E\u0442\u043E", noData: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445.", noMatches: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", chartData: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", observation: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435", observationNumber: (e2) => `\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 ${e2}`, value: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", noObservation: "\u041D\u0435\u0442 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F", attribute: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440", price: "\u0426\u0435\u043D\u0430", was: ", \u0431\u044B\u043B\u043E ", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", previousPhoto: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", nextPhoto: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", photoCount: (e2, t) => `${e2} \u0438\u0437 ${t}`, photosOf: (e2) => `\u0424\u043E\u0442\u043E: ${e2}`, fullScreen: (e2) => `${e2}, \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D`, view: (e2) => `\u041E\u0442\u043A\u0440\u044B\u0442\u044C ${e2}`, viewAt: (e2) => `\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 ${e2}`, buy: "\u0414\u0430\u0432\u0430\u0439 \u043A\u0443\u043F\u0438\u043C", buyShort: "\u041A\u0443\u043F\u0438\u0442\u044C", sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026", sentToInstinct: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432 Instinct", sent: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E", soldOut: "\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438", retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", copyFailed: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E", choose: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}`, chooseToCheckStock: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435`, soldOutIn: (e2) => `\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, onlyLeftIn: (e2, t) => `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${e2}: ${t}`, inStockIn: (e2) => `\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, inStock: (e2) => `${e2} \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valuesSoldOut: (e2) => `${e2.join(", ")} \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valueSoldOut: (e2, t) => `${e2}, \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438${t ? ` (${t})` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2}: ${t}`, andMore: (e2) => ` \u0438 \u0435\u0449\u0451 ${e2}`, loadingState: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E\u2026", savingState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026", savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", unsavedState: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u043F\u043E\u043A\u0430 \u044D\u0442\u043E\u0442 File \u043E\u0442\u043A\u0440\u044B\u0442.", wakeAccepted: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0430\u0433\u0435\u043D\u0442\u0443", wakeWait: (e2) => `\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 ${e2} \u0441 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.`, wakeRetryNow: "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.", wakeUnconfirmed: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438.", wakeForbidden: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043A\u0430\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 File, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u043E \u0430\u0433\u0435\u043D\u0442\u0443.", wakeCanceled: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439.", wakeFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.", wakeUnavailable: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0433\u0435\u043D\u0442\u0430 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", listAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u043D\u043A\u0442", listItem: "\u041F\u0443\u043D\u043A\u0442", listDetail: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044C", listNote: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", listMore: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", listDelete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", listOpenLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", listEdit: (e2) => `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB${e2}\xBB`, locale: "ru" };
  var Si = { myPick: "\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D9", recommended: "\u05DE\u05D5\u05DE\u05DC\u05E5", rangeLegend: "\u05DE\u05D9\u05E0\u05D9\u05DE\u05D5\u05DD \xB7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05DE\u05E7\u05E1\u05D9\u05DE\u05D5\u05DD", noPhoto: "\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4", noData: "\u05D0\u05D9\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4.", noMatches: "\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA.", chartData: "\u05D4\u05E6\u05D2\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05E8\u05E9\u05D9\u05DD", observation: "\u05DE\u05D3\u05D9\u05D3\u05D4", observationNumber: (e2) => `\u05DE\u05D3\u05D9\u05D3\u05D4 ${e2}`, value: "\u05E2\u05E8\u05DA", noObservation: "\u05D0\u05D9\u05DF \u05DE\u05D3\u05D9\u05D3\u05D4", attribute: "\u05DE\u05D0\u05E4\u05D9\u05D9\u05DF", price: "\u05DE\u05D7\u05D9\u05E8", was: ", \u05D1\u05DE\u05E7\u05D5\u05DD ", close: "\u05E1\u05D2\u05D9\u05E8\u05D4", previousPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05E7\u05D5\u05D3\u05DE\u05EA", nextPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4", photoCount: (e2, t) => `${e2} \u05DE\u05EA\u05D5\u05DA ${t}`, photosOf: (e2) => `\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC ${e2}`, fullScreen: (e2) => `${e2}, \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0`, view: (e2) => `\u05D4\u05E6\u05D2\u05EA ${e2}`, viewAt: (e2) => `\u05DC\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1-${e2}`, buy: "\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E7\u05E0\u05D4 \u05D0\u05EA \u05D6\u05D4", buyShort: "\u05DC\u05E7\u05E0\u05D5\u05EA", sending: "\u05E9\u05D5\u05DC\u05D7\u2026", sentToInstinct: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct", sent: "\u05E0\u05E9\u05DC\u05D7", soldOut: "\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9", retry: "\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1", copy: "\u05D4\u05E2\u05EA\u05E7\u05D4", copied: "\u05D4\u05D5\u05E2\u05EA\u05E7", copyFailed: "\u05D4\u05D4\u05E2\u05EA\u05E7\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4", choose: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2}`, chooseToCheckStock: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2} \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05DC\u05D0\u05D9`, soldOutIn: (e2) => `\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, onlyLeftIn: (e2, t) => `\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E8\u05E7 ${e2} \u05D1-${t}`, inStockIn: (e2) => `\u05D1\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, inStock: (e2) => `${e2} \u05D1\u05DE\u05DC\u05D0\u05D9`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u05D0\u05D6\u05DC\u05D5" : "\u05D0\u05D6\u05DC"}`, valueSoldOut: (e2, t) => `${e2}, \u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9${t ? ` \u05D1-${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u05D1-${t}`, andMore: (e2) => ` \u05D5\u05E2\u05D5\u05D3 ${e2}`, loadingState: "\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E8\u2026", savingState: "\u05E9\u05D5\u05DE\u05E8\u2026", savedState: "\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4", unsavedState: "\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4-File \u05E4\u05EA\u05D5\u05D7.", wakeAccepted: "\u05E0\u05E9\u05DC\u05D7 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA", wakeWait: (e2) => `\u05D9\u05E9 \u05DC\u05D4\u05DE\u05EA\u05D9\u05DF ${e2} \u05E9\u05E0\u05D9\u05D5\u05EA \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.`, wakeRetryNow: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05E2\u05DB\u05E9\u05D9\u05D5.", wakeUnconfirmed: "\u05D4\u05DE\u05E1\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", wakeForbidden: "\u05D9\u05E9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05D1\u05E2\u05DC\u05D9\u05DD \u05E9\u05DC \u05D4-File \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA.", wakeCanceled: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D1\u05E7\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4.", wakeFailed: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4.", wakeUnavailable: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D4\u05E1\u05D5\u05DB\u05DF \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF.", listAdd: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D9\u05D8", listItem: "\u05E4\u05E8\u05D9\u05D8", listDetail: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D8", listNote: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05E2\u05E8\u05D4", listMore: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA", listDelete: "\u05DE\u05D7\u05D9\u05E7\u05D4", listOpenLink: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8", listEdit: (e2) => `\u05E2\u05E8\u05D9\u05DB\u05EA ${e2}`, locale: "he" };
  var gl = { myPick: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A", recommended: "\u0645\u0648\u0635\u0649 \u0628\u0647", rangeLegend: "\u0627\u0644\u0623\u062F\u0646\u0649 \xB7 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 \u0627\u0644\u0623\u0639\u0644\u0649", noPhoto: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629", noData: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0639\u0631\u0636\u0647\u0627.", noMatches: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C.", chartData: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645", observation: "\u0642\u064A\u0627\u0633", observationNumber: (e2) => `\u0627\u0644\u0642\u064A\u0627\u0633 ${e2}`, value: "\u0627\u0644\u0642\u064A\u0645\u0629", noObservation: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0642\u064A\u0627\u0633", attribute: "\u0627\u0644\u062E\u0627\u0635\u064A\u0629", price: "\u0627\u0644\u0633\u0639\u0631", was: "\u060C \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 ", close: "\u0625\u063A\u0644\u0627\u0642", previousPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629", nextPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629", photoCount: (e2, t) => `${e2} \u0645\u0646 ${t}`, photosOf: (e2) => `\u0635\u0648\u0631 ${e2}`, fullScreen: (e2) => `${e2}\u060C \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629`, view: (e2) => `\u0639\u0631\u0636 ${e2}`, viewAt: (e2) => `\u0639\u0631\u0636 \u0644\u062F\u0649 ${e2}`, buy: "\u0644\u0646\u0634\u062A\u0631\u0650 \u0647\u0630\u0627", buyShort: "\u0634\u0631\u0627\u0621", sending: "\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026", sentToInstinct: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct", sent: "\u0623\u064F\u0631\u0633\u0644", soldOut: "\u0646\u0641\u062F", retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629", copy: "\u0646\u0633\u062E", copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E", copyFailed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E", choose: (e2) => `\u0627\u062E\u062A\u0631 ${e2}`, chooseToCheckStock: (e2) => `\u0627\u062E\u062A\u0631 ${e2} \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0641\u0631`, soldOutIn: (e2) => `\u0646\u0641\u062F \u0641\u064A ${e2}`, onlyLeftIn: (e2, t) => `\u0628\u0642\u064A ${e2} \u0641\u0642\u0637 \u0641\u064A ${t}`, inStockIn: (e2) => `\u0645\u062A\u0648\u0641\u0631 \u0641\u064A ${e2}`, inStock: (e2) => `${e2} \u0645\u062A\u0648\u0641\u0631`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u0646\u0641\u062F\u062A" : "\u0646\u0641\u062F"}`, valueSoldOut: (e2, t) => `${e2}\u060C \u0646\u0641\u062F${t ? ` \u0641\u064A ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u0641\u064A ${t}`, andMore: (e2) => ` \u0648${e2} \u0623\u062E\u0631\u0649`, loadingState: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u2026", savingState: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026", savedState: "\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", unsavedState: "\u063A\u064A\u0631 \u0645\u062D\u0641\u0648\u0638. \u062A\u0628\u0642\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0627 \u062F\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0640 File \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0641\u0642\u0637.", wakeAccepted: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643", wakeWait: (e2) => `\u0627\u0646\u062A\u0638\u0631 ${e2} \u062B\u0627\u0646\u064A\u0629\u060C \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.`, wakeRetryNow: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", wakeUnconfirmed: "\u0644\u0645 \u064A\u062A\u0623\u0643\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u062F\u0648\u0646 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0631\u062A\u064A\u0646.", wakeForbidden: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0635\u0641\u062A\u0643 \u0645\u0627\u0644\u0643 \u0627\u0644\u0640 File \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643.", wakeCanceled: "\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F.", wakeFailed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.", wakeUnavailable: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0643\u064A\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627.", listAdd: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631", listItem: "\u0639\u0646\u0635\u0631", listDetail: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0635\u064A\u0644", listNote: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0627\u062D\u0638\u0629", listMore: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0623\u062E\u0631\u0649", listDelete: "\u062D\u0630\u0641", listOpenLink: "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637", listEdit: (e2) => `\u062A\u0639\u062F\u064A\u0644 ${e2}`, locale: "ar" };
  var vl = new Map(Object.entries({ en: gn, es: sl, fr: ll, de: cl, it: ul, pt: dl, ca: pl, nl: fl, ro: ml, ru: hl, he: Si, iw: Si, ar: gl }));
  function fr(e2) {
    return vl.get((e2 ?? "").toLowerCase().split("-")[0]) ?? gn;
  }
  var bl = /* @__PURE__ */ new Set(["he", "iw", "ar", "fa", "ur"]);
  function vn(e2) {
    return bl.has((e2 ?? "").toLowerCase().split("-")[0]) ? "rtl" : "auto";
  }
  var rt2 = (0, import_react4.createContext)(gn);
  function R2() {
    return (0, import_react4.useContext)(rt2);
  }
  function ot2(e2) {
    let t = (0, import_react4.useContext)(rt2);
    return e2 ? fr(e2) : t;
  }
  var xn = () => window.instinctFile;
  function Dt() {
    let [e2, t] = (0, import_react3.useState)({ ready: false, isOwnerUser: false });
    return (0, import_react3.useEffect)(() => {
      let n = false, r = xn();
      if (!r?.request) {
        t({ ready: true, isOwnerUser: false });
        return;
      }
      return r.request("context", null).then((o) => {
        n || t({ ready: true, isOwnerUser: o.isOwnerUser === true });
      }), () => {
        n = true;
      };
    }, []), e2;
  }
  function mr() {
    let e2 = R2(), [t, n] = (0, import_react3.useState)("idle"), [r, o] = (0, import_react3.useState)(0), i = (0, import_react3.useRef)(null), a = (0, import_react3.useRef)(null), s = (0, import_react3.useRef)(0), l2 = (0, import_react3.useRef)(true);
    (0, import_react3.useEffect)(() => (l2.current = true, () => {
      l2.current = false;
    }), []), (0, import_react3.useEffect)(() => {
      if (r <= 0) return;
      let f2 = setTimeout(() => o(Math.max(0, s.current - Date.now())), Math.min(1e3, r));
      return () => clearTimeout(f2);
    }, [r]);
    let c = (0, import_react3.useCallback)((f2) => {
      if (a.current) return a.current;
      if (Date.now() < s.current) return Promise.resolve({ status: "rate_limited", retryAfterMs: s.current - Date.now() });
      let g = xn();
      if (!g?.request) return i.current = null, n("unavailable"), Promise.resolve({ status: "unavailable" });
      n("sending");
      let b = g.request("wake", f2).then((m) => {
        if (!l2.current) return m;
        let v = m.status ?? "unknown";
        n(v);
        let L2 = m.retryAfterMs ?? 0;
        return s.current = Date.now() + L2, o(L2), (v === "accepted" || v === "forbidden" || v === "invalid" || v === "conflict" || v === "canceled" || v === "unavailable") && (i.current = null), m;
      }).finally(() => {
        a.current = null;
      });
      return a.current = b, b;
    }, []), u = (0, import_react3.useCallback)((f2) => {
      if (a.current) return a.current;
      if (i.current) return Promise.resolve({ status: "retry_required" });
      let g;
      try {
        if (g = JSON.stringify(f2.content), g === void 0 || new TextEncoder().encode(g).length > 16 * 1024) throw new Error("Invalid wake content");
      } catch {
        return n("invalid"), Promise.resolve({ status: "invalid" });
      }
      let b = { operationId: crypto.randomUUID(), content: g };
      return i.current = b, c(b);
    }, [c]), d = (0, import_react3.useCallback)(() => i.current ? c(i.current) : Promise.resolve({ status: "idle" }), [c]), p = t === "idle" ? "" : t === "sending" ? e2.sending : t === "accepted" ? e2.wakeAccepted : t === "rate_limited" ? r > 0 ? e2.wakeWait(Math.ceil(r / 1e3)) : e2.wakeRetryNow : t === "unknown" ? e2.wakeUnconfirmed : t === "forbidden" ? e2.wakeForbidden : t === "canceled" ? e2.wakeCanceled : t === "invalid" || t === "conflict" ? e2.wakeFailed : e2.wakeUnavailable;
    return { wakeAgent: u, retry: d, busy: t === "sending", status: t, message: p, retryAfterMs: r, canRetry: t === "unknown" || t === "rate_limited" };
  }
  var xl = "root";
  var wl = "Region";
  var It = "Collection";
  var Ft = "Item";
  var Ni = /^\/_live\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/;
  function Pi() {
    return { values: {}, nodes: { [xl]: { type: wl, props: {}, children: [] } } };
  }
  function kl(e2, t) {
    return Object.keys(e2.nodes).find((n) => e2.nodes[n].children.includes(t));
  }
  function Ri(e2, t) {
    let n = e2[t];
    delete e2[t];
    for (let r of n.children) Ri(e2, r);
  }
  function Vt(e2, t) {
    if (t.op === "set") return { ...e2, values: { ...e2.values, [t.key]: t.value } };
    if (t.op === "add") {
      if (e2.nodes[t.id]) return e2;
      let o = { ...e2.nodes, [t.id]: { type: t.type, props: t.props ?? {}, children: [] } };
      if (!t.parent) return { ...e2, nodes: o };
      let i = e2.nodes[t.parent], a = t.after ? i.children.indexOf(t.after) + 1 : i.children.length;
      return o[t.parent] = { ...i, children: [...i.children.slice(0, a), t.id, ...i.children.slice(a)] }, { ...e2, nodes: o };
    }
    if (t.op === "update") {
      let o = { ...e2.nodes[t.id].props };
      for (let [i, a] of Object.entries(t.props)) a === null ? delete o[i] : o[i] = a;
      return { ...e2, nodes: { ...e2.nodes, [t.id]: { ...e2.nodes[t.id], props: o } } };
    }
    if (!e2.nodes[t.id]) return e2;
    let n = { ...e2.nodes }, r = kl(e2, t.id);
    return r && (n[r] = { ...n[r], children: n[r].children.filter((o) => o !== t.id) }), Ri(n, t.id), { ...e2, nodes: n };
  }
  function He2(e2, t) {
    return e2 == null || t == null ? NaN : e2 < t ? -1 : e2 > t ? 1 : e2 >= t ? 0 : NaN;
  }
  function hr(e2, t) {
    return e2 == null || t == null ? NaN : t < e2 ? -1 : t > e2 ? 1 : t >= e2 ? 0 : NaN;
  }
  function wn(e2) {
    let t, n, r;
    e2.length !== 2 ? (t = He2, n = (s, l2) => He2(e2(s), l2), r = (s, l2) => e2(s) - l2) : (t = e2 === He2 || e2 === hr ? e2 : Ll, n = e2, r = e2);
    function o(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) < 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function i(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) <= 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function a(s, l2, c = 0, u = s.length) {
      let d = o(s, l2, c, u - 1);
      return d > c && r(s[d - 1], l2) > -r(s[d], l2) ? d - 1 : d;
    }
    return { left: o, center: a, right: i };
  }
  function Ll() {
    return 0;
  }
  function gr(e2) {
    return e2 === null ? NaN : +e2;
  }
  var Ti = wn(He2);
  var $i = Ti.right;
  var Ml = Ti.left;
  var Sl = wn(gr).center;
  var vr = $i;
  var it2 = class extends Map {
    constructor(t, n = Pl) {
      if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null) for (let [r, o] of t) this.set(r, o);
    }
    get(t) {
      return super.get(Oi(this, t));
    }
    has(t) {
      return super.has(Oi(this, t));
    }
    set(t, n) {
      return super.set(Cl(this, t), n);
    }
    delete(t) {
      return super.delete(Nl(this, t));
    }
  };
  function Oi({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : n;
  }
  function Cl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : (e2.set(r, n), n);
  }
  function Nl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) && (n = e2.get(r), e2.delete(r)), n;
  }
  function Pl(e2) {
    return e2 !== null && typeof e2 == "object" ? e2.valueOf() : e2;
  }
  var br = Math.sqrt(50);
  var yr = Math.sqrt(10);
  var xr = Math.sqrt(2);
  function kn(e2, t, n) {
    var r, o = -1, i, a, s;
    if (t = +t, e2 = +e2, n = +n, e2 === t && n > 0) return [e2];
    if ((r = t < e2) && (i = e2, e2 = t, t = i), (s = Ln(e2, t, n)) === 0 || !isFinite(s)) return [];
    if (s > 0) {
      let l2 = Math.round(e2 / s), c = Math.round(t / s);
      for (l2 * s < e2 && ++l2, c * s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) * s;
    } else {
      s = -s;
      let l2 = Math.round(e2 * s), c = Math.round(t * s);
      for (l2 / s < e2 && ++l2, c / s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) / s;
    }
    return r && a.reverse(), a;
  }
  function Ln(e2, t, n) {
    var r = (t - e2) / Math.max(0, n), o = Math.floor(Math.log(r) / Math.LN10), i = r / Math.pow(10, o);
    return o >= 0 ? (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1) * Math.pow(10, o) : -Math.pow(10, -o) / (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1);
  }
  function wr(e2, t, n) {
    var r = Math.abs(t - e2) / Math.max(0, n), o = Math.pow(10, Math.floor(Math.log(r) / Math.LN10)), i = r / o;
    return i >= br ? o *= 10 : i >= yr ? o *= 5 : i >= xr && (o *= 2), t < e2 ? -o : o;
  }
  function Mn(e2, t, n) {
    e2 = +e2, t = +t, n = (o = arguments.length) < 2 ? (t = e2, e2 = 0, 1) : o < 3 ? 1 : +n;
    for (var r = -1, o = Math.max(0, Math.ceil((t - e2) / n)) | 0, i = new Array(o); ++r < o; ) i[r] = e2 + r * n;
    return i;
  }
  function at2(e2, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(e2);
        break;
      default:
        this.range(t).domain(e2);
        break;
    }
    return this;
  }
  var Ei = /* @__PURE__ */ Symbol("implicit");
  function Sn() {
    var e2 = new it2(), t = [], n = [], r = Ei;
    function o(i) {
      let a = e2.get(i);
      if (a === void 0) {
        if (r !== Ei) return r;
        e2.set(i, a = t.push(i) - 1);
      }
      return n[a % n.length];
    }
    return o.domain = function(i) {
      if (!arguments.length) return t.slice();
      t = [], e2 = new it2();
      for (let a of i) e2.has(a) || e2.set(a, t.push(a) - 1);
      return o;
    }, o.range = function(i) {
      return arguments.length ? (n = Array.from(i), o) : n.slice();
    }, o.unknown = function(i) {
      return arguments.length ? (r = i, o) : r;
    }, o.copy = function() {
      return Sn(t, n).unknown(r);
    }, at2.apply(o, arguments), o;
  }
  function Ht() {
    var e2 = Sn().unknown(void 0), t = e2.domain, n = e2.range, r = 0, o = 1, i, a, s = false, l2 = 0, c = 0, u = 0.5;
    delete e2.unknown;
    function d() {
      var p = t().length, f2 = o < r, g = f2 ? o : r, b = f2 ? r : o;
      i = (b - g) / Math.max(1, p - l2 + c * 2), s && (i = Math.floor(i)), g += (b - g - i * (p - l2)) * u, a = i * (1 - l2), s && (g = Math.round(g), a = Math.round(a));
      var m = Mn(p).map(function(v) {
        return g + i * v;
      });
      return n(f2 ? m.reverse() : m);
    }
    return e2.domain = function(p) {
      return arguments.length ? (t(p), d()) : t();
    }, e2.range = function(p) {
      return arguments.length ? ([r, o] = p, r = +r, o = +o, d()) : [r, o];
    }, e2.rangeRound = function(p) {
      return [r, o] = p, r = +r, o = +o, s = true, d();
    }, e2.bandwidth = function() {
      return a;
    }, e2.step = function() {
      return i;
    }, e2.round = function(p) {
      return arguments.length ? (s = !!p, d()) : s;
    }, e2.padding = function(p) {
      return arguments.length ? (l2 = Math.min(1, c = +p), d()) : l2;
    }, e2.paddingInner = function(p) {
      return arguments.length ? (l2 = Math.min(1, p), d()) : l2;
    }, e2.paddingOuter = function(p) {
      return arguments.length ? (c = +p, d()) : c;
    }, e2.align = function(p) {
      return arguments.length ? (u = Math.max(0, Math.min(1, p)), d()) : u;
    }, e2.copy = function() {
      return Ht(t(), [r, o]).round(s).paddingInner(l2).paddingOuter(c).align(u);
    }, at2.apply(d(), arguments);
  }
  function ve2(e2, t, n) {
    e2.prototype = t.prototype = n, n.constructor = e2;
  }
  function Me2(e2, t) {
    var n = Object.create(e2.prototype);
    for (var r in t) n[r] = t[r];
    return n;
  }
  function de2() {
  }
  var Se2 = 0.7;
  var ze2 = 1 / Se2;
  var st2 = "\\s*([+-]?\\d+)\\s*";
  var Bt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var ue2 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var Rl = /^#([0-9a-f]{3,8})$/;
  var Tl = new RegExp(`^rgb\\(${st2},${st2},${st2}\\)$`);
  var $l = new RegExp(`^rgb\\(${ue2},${ue2},${ue2}\\)$`);
  var Ol = new RegExp(`^rgba\\(${st2},${st2},${st2},${Bt}\\)$`);
  var El = new RegExp(`^rgba\\(${ue2},${ue2},${ue2},${Bt}\\)$`);
  var Al = new RegExp(`^hsl\\(${Bt},${ue2},${ue2}\\)$`);
  var Dl = new RegExp(`^hsla\\(${Bt},${ue2},${ue2},${Bt}\\)$`);
  var Ai = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  ve2(de2, Ce2, { copy(e2) {
    return Object.assign(new this.constructor(), this, e2);
  }, displayable() {
    return this.rgb().displayable();
  }, hex: Di, formatHex: Di, formatHex8: Il, formatHsl: Fl, formatRgb: Ii, toString: Ii });
  function Di() {
    return this.rgb().formatHex();
  }
  function Il() {
    return this.rgb().formatHex8();
  }
  function Fl() {
    return zi(this).formatHsl();
  }
  function Ii() {
    return this.rgb().formatRgb();
  }
  function Ce2(e2) {
    var t, n;
    return e2 = (e2 + "").trim().toLowerCase(), (t = Rl.exec(e2)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Fi(t) : n === 3 ? new Z(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Cn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Cn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Tl.exec(e2)) ? new Z(t[1], t[2], t[3], 1) : (t = $l.exec(e2)) ? new Z(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Ol.exec(e2)) ? Cn(t[1], t[2], t[3], t[4]) : (t = El.exec(e2)) ? Cn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Al.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, 1) : (t = Dl.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, t[4]) : Ai.hasOwnProperty(e2) ? Fi(Ai[e2]) : e2 === "transparent" ? new Z(NaN, NaN, NaN, 0) : null;
  }
  function Fi(e2) {
    return new Z(e2 >> 16 & 255, e2 >> 8 & 255, e2 & 255, 1);
  }
  function Cn(e2, t, n, r) {
    return r <= 0 && (e2 = t = n = NaN), new Z(e2, t, n, r);
  }
  function _t(e2) {
    return e2 instanceof de2 || (e2 = Ce2(e2)), e2 ? (e2 = e2.rgb(), new Z(e2.r, e2.g, e2.b, e2.opacity)) : new Z();
  }
  function lt2(e2, t, n, r) {
    return arguments.length === 1 ? _t(e2) : new Z(e2, t, n, r ?? 1);
  }
  function Z(e2, t, n, r) {
    this.r = +e2, this.g = +t, this.b = +n, this.opacity = +r;
  }
  ve2(Z, lt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, rgb() {
    return this;
  }, clamp() {
    return new Z(_e2(this.r), _e2(this.g), _e2(this.b), Pn(this.opacity));
  }, displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  }, hex: Vi, formatHex: Vi, formatHex8: Vl, formatRgb: Hi, toString: Hi }));
  function Vi() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}`;
  }
  function Vl() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}${Be2((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function Hi() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "rgb(" : "rgba("}${_e2(this.r)}, ${_e2(this.g)}, ${_e2(this.b)}${e2 === 1 ? ")" : `, ${e2})`}`;
  }
  function Pn(e2) {
    return isNaN(e2) ? 1 : Math.max(0, Math.min(1, e2));
  }
  function _e2(e2) {
    return Math.max(0, Math.min(255, Math.round(e2) || 0));
  }
  function Be2(e2) {
    return e2 = _e2(e2), (e2 < 16 ? "0" : "") + e2.toString(16);
  }
  function Bi(e2, t, n, r) {
    return r <= 0 ? e2 = t = n = NaN : n <= 0 || n >= 1 ? e2 = t = NaN : t <= 0 && (e2 = NaN), new se2(e2, t, n, r);
  }
  function zi(e2) {
    if (e2 instanceof se2) return new se2(e2.h, e2.s, e2.l, e2.opacity);
    if (e2 instanceof de2 || (e2 = Ce2(e2)), !e2) return new se2();
    if (e2 instanceof se2) return e2;
    e2 = e2.rgb();
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), a = NaN, s = i - o, l2 = (i + o) / 2;
    return s ? (t === i ? a = (n - r) / s + (n < r) * 6 : n === i ? a = (r - t) / s + 2 : a = (t - n) / s + 4, s /= l2 < 0.5 ? i + o : 2 - i - o, a *= 60) : s = l2 > 0 && l2 < 1 ? 0 : a, new se2(a, s, l2, e2.opacity);
  }
  function zt(e2, t, n, r) {
    return arguments.length === 1 ? zi(e2) : new se2(e2, t, n, r ?? 1);
  }
  function se2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(se2, zt, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = this.h % 360 + (this.h < 0) * 360, t = isNaN(e2) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new Z(kr(e2 >= 240 ? e2 - 240 : e2 + 120, o, r), kr(e2, o, r), kr(e2 < 120 ? e2 + 240 : e2 - 120, o, r), this.opacity);
  }, clamp() {
    return new se2(_i(this.h), Nn(this.s), Nn(this.l), Pn(this.opacity));
  }, displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  }, formatHsl() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "hsl(" : "hsla("}${_i(this.h)}, ${Nn(this.s) * 100}%, ${Nn(this.l) * 100}%${e2 === 1 ? ")" : `, ${e2})`}`;
  } }));
  function _i(e2) {
    return e2 = (e2 || 0) % 360, e2 < 0 ? e2 + 360 : e2;
  }
  function Nn(e2) {
    return Math.max(0, Math.min(1, e2 || 0));
  }
  function kr(e2, t, n) {
    return (e2 < 60 ? t + (n - t) * e2 / 60 : e2 < 180 ? n : e2 < 240 ? t + (n - t) * (240 - e2) / 60 : t) * 255;
  }
  var Rn = Math.PI / 180;
  var Tn = 180 / Math.PI;
  var $n = 18;
  var qi = 0.96422;
  var Wi = 1;
  var Ui = 0.82521;
  var ji = 4 / 29;
  var ct2 = 6 / 29;
  var Zi = 3 * ct2 * ct2;
  var Hl = ct2 * ct2 * ct2;
  function Ki(e2) {
    if (e2 instanceof pe2) return new pe2(e2.l, e2.a, e2.b, e2.opacity);
    if (e2 instanceof be2) return Gi(e2);
    e2 instanceof Z || (e2 = _t(e2));
    var t = Cr(e2.r), n = Cr(e2.g), r = Cr(e2.b), o = Lr((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / Wi), i, a;
    return t === n && n === r ? i = a = o : (i = Lr((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / qi), a = Lr((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / Ui)), new pe2(116 * o - 16, 500 * (i - o), 200 * (o - a), e2.opacity);
  }
  function ut2(e2, t, n, r) {
    return arguments.length === 1 ? Ki(e2) : new pe2(e2, t, n, r ?? 1);
  }
  function pe2(e2, t, n, r) {
    this.l = +e2, this.a = +t, this.b = +n, this.opacity = +r;
  }
  ve2(pe2, ut2, Me2(de2, { brighter(e2) {
    return new pe2(this.l + $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, darker(e2) {
    return new pe2(this.l - $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, rgb() {
    var e2 = (this.l + 16) / 116, t = isNaN(this.a) ? e2 : e2 + this.a / 500, n = isNaN(this.b) ? e2 : e2 - this.b / 200;
    return t = qi * Mr(t), e2 = Wi * Mr(e2), n = Ui * Mr(n), new Z(Sr(3.1338561 * t - 1.6168667 * e2 - 0.4906146 * n), Sr(-0.9787684 * t + 1.9161415 * e2 + 0.033454 * n), Sr(0.0719453 * t - 0.2289914 * e2 + 1.4052427 * n), this.opacity);
  } }));
  function Lr(e2) {
    return e2 > Hl ? Math.pow(e2, 1 / 3) : e2 / Zi + ji;
  }
  function Mr(e2) {
    return e2 > ct2 ? e2 * e2 * e2 : Zi * (e2 - ji);
  }
  function Sr(e2) {
    return 255 * (e2 <= 31308e-7 ? 12.92 * e2 : 1.055 * Math.pow(e2, 1 / 2.4) - 0.055);
  }
  function Cr(e2) {
    return (e2 /= 255) <= 0.04045 ? e2 / 12.92 : Math.pow((e2 + 0.055) / 1.055, 2.4);
  }
  function Bl(e2) {
    if (e2 instanceof be2) return new be2(e2.h, e2.c, e2.l, e2.opacity);
    if (e2 instanceof pe2 || (e2 = Ki(e2)), e2.a === 0 && e2.b === 0) return new be2(NaN, 0 < e2.l && e2.l < 100 ? 0 : NaN, e2.l, e2.opacity);
    var t = Math.atan2(e2.b, e2.a) * Tn;
    return new be2(t < 0 ? t + 360 : t, Math.sqrt(e2.a * e2.a + e2.b * e2.b), e2.l, e2.opacity);
  }
  function qt(e2, t, n, r) {
    return arguments.length === 1 ? Bl(e2) : new be2(e2, t, n, r ?? 1);
  }
  function be2(e2, t, n, r) {
    this.h = +e2, this.c = +t, this.l = +n, this.opacity = +r;
  }
  function Gi(e2) {
    if (isNaN(e2.h)) return new pe2(e2.l, 0, 0, e2.opacity);
    var t = e2.h * Rn;
    return new pe2(e2.l, Math.cos(t) * e2.c, Math.sin(t) * e2.c, e2.opacity);
  }
  ve2(be2, qt, Me2(de2, { brighter(e2) {
    return new be2(this.h, this.c, this.l + $n * (e2 ?? 1), this.opacity);
  }, darker(e2) {
    return new be2(this.h, this.c, this.l - $n * (e2 ?? 1), this.opacity);
  }, rgb() {
    return Gi(this).rgb();
  } }));
  var Qi = -0.14861;
  var Nr = 1.78277;
  var Pr = -0.29227;
  var On = -0.90649;
  var Wt = 1.97294;
  var Yi = Wt * On;
  var Xi = Wt * Nr;
  var Ji = Nr * Pr - On * Qi;
  function _l(e2) {
    if (e2 instanceof qe2) return new qe2(e2.h, e2.s, e2.l, e2.opacity);
    e2 instanceof Z || (e2 = _t(e2));
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = (Ji * r + Yi * t - Xi * n) / (Ji + Yi - Xi), i = r - o, a = (Wt * (n - o) - Pr * i) / On, s = Math.sqrt(a * a + i * i) / (Wt * o * (1 - o)), l2 = s ? Math.atan2(a, i) * Tn - 120 : NaN;
    return new qe2(l2 < 0 ? l2 + 360 : l2, s, o, e2.opacity);
  }
  function dt2(e2, t, n, r) {
    return arguments.length === 1 ? _l(e2) : new qe2(e2, t, n, r ?? 1);
  }
  function qe2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(qe2, dt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = isNaN(this.h) ? 0 : (this.h + 120) * Rn, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e2), o = Math.sin(e2);
    return new Z(255 * (t + n * (Qi * r + Nr * o)), 255 * (t + n * (Pr * r + On * o)), 255 * (t + n * (Wt * r)), this.opacity);
  } }));
  function Rr(e2, t, n, r, o) {
    var i = e2 * e2, a = i * e2;
    return ((1 - 3 * e2 + 3 * i - a) * t + (4 - 6 * i + 3 * a) * n + (1 + 3 * e2 + 3 * i - 3 * a) * r + a * o) / 6;
  }
  function ea(e2) {
    var t = e2.length - 1;
    return function(n) {
      var r = n <= 0 ? n = 0 : n >= 1 ? (n = 1, t - 1) : Math.floor(n * t), o = e2[r], i = e2[r + 1], a = r > 0 ? e2[r - 1] : 2 * o - i, s = r < t - 1 ? e2[r + 2] : 2 * i - o;
      return Rr((n - r / t) * t, a, o, i, s);
    };
  }
  function ta(e2) {
    var t = e2.length;
    return function(n) {
      var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t), o = e2[(r + t - 1) % t], i = e2[r % t], a = e2[(r + 1) % t], s = e2[(r + 2) % t];
      return Rr((n - r / t) * t, o, i, a, s);
    };
  }
  var pt2 = (e2) => () => e2;
  function na(e2, t) {
    return function(n) {
      return e2 + n * t;
    };
  }
  function zl(e2, t, n) {
    return e2 = Math.pow(e2, n), t = Math.pow(t, n) - e2, n = 1 / n, function(r) {
      return Math.pow(e2 + r * t, n);
    };
  }
  function ft2(e2, t) {
    var n = t - e2;
    return n ? na(e2, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : pt2(isNaN(e2) ? t : e2);
  }
  function ra(e2) {
    return (e2 = +e2) == 1 ? _ : function(t, n) {
      return n - t ? zl(t, n, e2) : pt2(isNaN(t) ? n : t);
    };
  }
  function _(e2, t) {
    var n = t - e2;
    return n ? na(e2, n) : pt2(isNaN(e2) ? t : e2);
  }
  var mt2 = (function e(t) {
    var n = ra(t);
    function r(o, i) {
      var a = n((o = lt2(o)).r, (i = lt2(i)).r), s = n(o.g, i.g), l2 = n(o.b, i.b), c = _(o.opacity, i.opacity);
      return function(u) {
        return o.r = a(u), o.g = s(u), o.b = l2(u), o.opacity = c(u), o + "";
      };
    }
    return r.gamma = e, r;
  })(1);
  function oa(e2) {
    return function(t) {
      var n = t.length, r = new Array(n), o = new Array(n), i = new Array(n), a, s;
      for (a = 0; a < n; ++a) s = lt2(t[a]), r[a] = s.r || 0, o[a] = s.g || 0, i[a] = s.b || 0;
      return r = e2(r), o = e2(o), i = e2(i), s.opacity = 1, function(l2) {
        return s.r = r(l2), s.g = o(l2), s.b = i(l2), s + "";
      };
    };
  }
  var ql = oa(ea);
  var Wl = oa(ta);
  function ia(e2, t) {
    t || (t = []);
    var n = e2 ? Math.min(t.length, e2.length) : 0, r = t.slice(), o;
    return function(i) {
      for (o = 0; o < n; ++o) r[o] = e2[o] * (1 - i) + t[o] * i;
      return r;
    };
  }
  function aa(e2) {
    return ArrayBuffer.isView(e2) && !(e2 instanceof DataView);
  }
  function sa(e2, t) {
    var n = t ? t.length : 0, r = e2 ? Math.min(n, e2.length) : 0, o = new Array(r), i = new Array(n), a;
    for (a = 0; a < r; ++a) o[a] = We2(e2[a], t[a]);
    for (; a < n; ++a) i[a] = t[a];
    return function(s) {
      for (a = 0; a < r; ++a) i[a] = o[a](s);
      return i;
    };
  }
  function la(e2, t) {
    var n = /* @__PURE__ */ new Date();
    return e2 = +e2, t = +t, function(r) {
      return n.setTime(e2 * (1 - r) + t * r), n;
    };
  }
  function Ne2(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return e2 * (1 - n) + t * n;
    };
  }
  function ca(e2, t) {
    var n = {}, r = {}, o;
    (e2 === null || typeof e2 != "object") && (e2 = {}), (t === null || typeof t != "object") && (t = {});
    for (o in t) o in e2 ? n[o] = We2(e2[o], t[o]) : r[o] = t[o];
    return function(i) {
      for (o in n) r[o] = n[o](i);
      return r;
    };
  }
  var $r = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var Tr = new RegExp($r.source, "g");
  function Ul(e2) {
    return function() {
      return e2;
    };
  }
  function jl(e2) {
    return function(t) {
      return e2(t) + "";
    };
  }
  function ua(e2, t) {
    var n = $r.lastIndex = Tr.lastIndex = 0, r, o, i, a = -1, s = [], l2 = [];
    for (e2 = e2 + "", t = t + ""; (r = $r.exec(e2)) && (o = Tr.exec(t)); ) (i = o.index) > n && (i = t.slice(n, i), s[a] ? s[a] += i : s[++a] = i), (r = r[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l2.push({ i: a, x: Ne2(r, o) })), n = Tr.lastIndex;
    return n < t.length && (i = t.slice(n), s[a] ? s[a] += i : s[++a] = i), s.length < 2 ? l2[0] ? jl(l2[0].x) : Ul(t) : (t = l2.length, function(c) {
      for (var u = 0, d; u < t; ++u) s[(d = l2[u]).i] = d.x(c);
      return s.join("");
    });
  }
  function We2(e2, t) {
    var n = typeof t, r;
    return t == null || n === "boolean" ? pt2(t) : (n === "number" ? Ne2 : n === "string" ? (r = Ce2(t)) ? (t = r, mt2) : ua : t instanceof Ce2 ? mt2 : t instanceof Date ? la : aa(t) ? ia : Array.isArray(t) ? sa : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? ca : Ne2)(e2, t);
  }
  function Ut(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return Math.round(e2 * (1 - n) + t * n);
    };
  }
  function da(e2) {
    return function(t, n) {
      var r = e2((t = zt(t)).h, (n = zt(n)).h), o = _(t.s, n.s), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.s = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Or = da(ft2);
  var Er = da(_);
  function En(e2, t) {
    var n = _((e2 = ut2(e2)).l, (t = ut2(t)).l), r = _(e2.a, t.a), o = _(e2.b, t.b), i = _(e2.opacity, t.opacity);
    return function(a) {
      return e2.l = n(a), e2.a = r(a), e2.b = o(a), e2.opacity = i(a), e2 + "";
    };
  }
  function pa(e2) {
    return function(t, n) {
      var r = e2((t = qt(t)).h, (n = qt(n)).h), o = _(t.c, n.c), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.c = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Ar = pa(ft2);
  var Dr = pa(_);
  function fa(e2) {
    return (function t(n) {
      n = +n;
      function r(o, i) {
        var a = e2((o = dt2(o)).h, (i = dt2(i)).h), s = _(o.s, i.s), l2 = _(o.l, i.l), c = _(o.opacity, i.opacity);
        return function(u) {
          return o.h = a(u), o.s = s(u), o.l = l2(Math.pow(u, n)), o.opacity = c(u), o + "";
        };
      }
      return r.gamma = t, r;
    })(1);
  }
  var Ir = fa(ft2);
  var Fr = fa(_);
  function Vr(e2) {
    return function() {
      return e2;
    };
  }
  function Hr(e2) {
    return +e2;
  }
  var ma = [0, 1];
  function ht2(e2) {
    return e2;
  }
  function Br(e2, t) {
    return (t -= e2 = +e2) ? function(n) {
      return (n - e2) / t;
    } : Vr(isNaN(t) ? NaN : 0.5);
  }
  function Zl(e2, t) {
    var n;
    return e2 > t && (n = e2, e2 = t, t = n), function(r) {
      return Math.max(e2, Math.min(t, r));
    };
  }
  function Kl(e2, t, n) {
    var r = e2[0], o = e2[1], i = t[0], a = t[1];
    return o < r ? (r = Br(o, r), i = n(a, i)) : (r = Br(r, o), i = n(i, a)), function(s) {
      return i(r(s));
    };
  }
  function Gl(e2, t, n) {
    var r = Math.min(e2.length, t.length) - 1, o = new Array(r), i = new Array(r), a = -1;
    for (e2[r] < e2[0] && (e2 = e2.slice().reverse(), t = t.slice().reverse()); ++a < r; ) o[a] = Br(e2[a], e2[a + 1]), i[a] = n(t[a], t[a + 1]);
    return function(s) {
      var l2 = vr(e2, s, 1, r) - 1;
      return i[l2](o[l2](s));
    };
  }
  function ha(e2, t) {
    return t.domain(e2.domain()).range(e2.range()).interpolate(e2.interpolate()).clamp(e2.clamp()).unknown(e2.unknown());
  }
  function Yl() {
    var e2 = ma, t = ma, n = We2, r, o, i, a = ht2, s, l2, c;
    function u() {
      var p = Math.min(e2.length, t.length);
      return a !== ht2 && (a = Zl(e2[0], e2[p - 1])), s = p > 2 ? Gl : Kl, l2 = c = null, d;
    }
    function d(p) {
      return p == null || isNaN(p = +p) ? i : (l2 || (l2 = s(e2.map(r), t, n)))(r(a(p)));
    }
    return d.invert = function(p) {
      return a(o((c || (c = s(t, e2.map(r), Ne2)))(p)));
    }, d.domain = function(p) {
      return arguments.length ? (e2 = Array.from(p, Hr), u()) : e2.slice();
    }, d.range = function(p) {
      return arguments.length ? (t = Array.from(p), u()) : t.slice();
    }, d.rangeRound = function(p) {
      return t = Array.from(p), n = Ut, u();
    }, d.clamp = function(p) {
      return arguments.length ? (a = p ? true : ht2, u()) : a !== ht2;
    }, d.interpolate = function(p) {
      return arguments.length ? (n = p, u()) : n;
    }, d.unknown = function(p) {
      return arguments.length ? (i = p, d) : i;
    }, function(p, f2) {
      return r = p, o = f2, u();
    };
  }
  function _r() {
    return Yl()(ht2, ht2);
  }
  function ga(e2) {
    return Math.abs(e2 = Math.round(e2)) >= 1e21 ? e2.toLocaleString("en").replace(/,/g, "") : e2.toString(10);
  }
  function Ue2(e2, t) {
    if ((n = (e2 = t ? e2.toExponential(t - 1) : e2.toExponential()).indexOf("e")) < 0) return null;
    var n, r = e2.slice(0, n);
    return [r.length > 1 ? r[0] + r.slice(2) : r, +e2.slice(n + 1)];
  }
  function fe2(e2) {
    return e2 = Ue2(Math.abs(e2)), e2 ? e2[1] : NaN;
  }
  function va(e2, t) {
    return function(n, r) {
      for (var o = n.length, i = [], a = 0, s = e2[0], l2 = 0; o > 0 && s > 0 && (l2 + s + 1 > r && (s = Math.max(1, r - l2)), i.push(n.substring(o -= s, o + s)), !((l2 += s + 1) > r)); ) s = e2[a = (a + 1) % e2.length];
      return i.reverse().join(t);
    };
  }
  function ba(e2) {
    return function(t) {
      return t.replace(/[0-9]/g, function(n) {
        return e2[+n];
      });
    };
  }
  var Xl = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function Pe2(e2) {
    if (!(t = Xl.exec(e2))) throw new Error("invalid format: " + e2);
    var t;
    return new An({ fill: t[1], align: t[2], sign: t[3], symbol: t[4], zero: t[5], width: t[6], comma: t[7], precision: t[8] && t[8].slice(1), trim: t[9], type: t[10] });
  }
  Pe2.prototype = An.prototype;
  function An(e2) {
    this.fill = e2.fill === void 0 ? " " : e2.fill + "", this.align = e2.align === void 0 ? ">" : e2.align + "", this.sign = e2.sign === void 0 ? "-" : e2.sign + "", this.symbol = e2.symbol === void 0 ? "" : e2.symbol + "", this.zero = !!e2.zero, this.width = e2.width === void 0 ? void 0 : +e2.width, this.comma = !!e2.comma, this.precision = e2.precision === void 0 ? void 0 : +e2.precision, this.trim = !!e2.trim, this.type = e2.type === void 0 ? "" : e2.type + "";
  }
  An.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function ya(e2) {
    e: for (var t = e2.length, n = 1, r = -1, o; n < t; ++n) switch (e2[n]) {
      case ".":
        r = o = n;
        break;
      case "0":
        r === 0 && (r = n), o = n;
        break;
      default:
        if (!+e2[n]) break e;
        r > 0 && (r = 0);
        break;
    }
    return r > 0 ? e2.slice(0, r) + e2.slice(o + 1) : e2;
  }
  var zr;
  function xa(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1], i = o - (zr = Math.max(-8, Math.min(8, Math.floor(o / 3))) * 3) + 1, a = r.length;
    return i === a ? r : i > a ? r + new Array(i - a + 1).join("0") : i > 0 ? r.slice(0, i) + "." + r.slice(i) : "0." + new Array(1 - i).join("0") + Ue2(e2, Math.max(0, t + i - 1))[0];
  }
  function qr(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1];
    return o < 0 ? "0." + new Array(-o).join("0") + r : r.length > o + 1 ? r.slice(0, o + 1) + "." + r.slice(o + 1) : r + new Array(o - r.length + 2).join("0");
  }
  var Wr = { "%": (e2, t) => (e2 * 100).toFixed(t), b: (e2) => Math.round(e2).toString(2), c: (e2) => e2 + "", d: ga, e: (e2, t) => e2.toExponential(t), f: (e2, t) => e2.toFixed(t), g: (e2, t) => e2.toPrecision(t), o: (e2) => Math.round(e2).toString(8), p: (e2, t) => qr(e2 * 100, t), r: qr, s: xa, X: (e2) => Math.round(e2).toString(16).toUpperCase(), x: (e2) => Math.round(e2).toString(16) };
  function Ur(e2) {
    return e2;
  }
  var wa = Array.prototype.map;
  var ka = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function La(e2) {
    var t = e2.grouping === void 0 || e2.thousands === void 0 ? Ur : va(wa.call(e2.grouping, Number), e2.thousands + ""), n = e2.currency === void 0 ? "" : e2.currency[0] + "", r = e2.currency === void 0 ? "" : e2.currency[1] + "", o = e2.decimal === void 0 ? "." : e2.decimal + "", i = e2.numerals === void 0 ? Ur : ba(wa.call(e2.numerals, String)), a = e2.percent === void 0 ? "%" : e2.percent + "", s = e2.minus === void 0 ? "\u2212" : e2.minus + "", l2 = e2.nan === void 0 ? "NaN" : e2.nan + "";
    function c(d) {
      d = Pe2(d);
      var p = d.fill, f2 = d.align, g = d.sign, b = d.symbol, m = d.zero, v = d.width, L2 = d.comma, $ = d.precision, M2 = d.trim, T = d.type;
      T === "n" ? (L2 = true, T = "g") : Wr[T] || ($ === void 0 && ($ = 12), M2 = true, T = "g"), (m || p === "0" && f2 === "=") && (m = true, p = "0", f2 = "=");
      var j = b === "$" ? n : b === "#" && /[boxX]/.test(T) ? "0" + T.toLowerCase() : "", O2 = b === "$" ? r : /[%p]/.test(T) ? a : "", P2 = Wr[T], x2 = /[defgprs%]/.test(T);
      $ = $ === void 0 ? 6 : /[gprs]/.test(T) ? Math.max(1, Math.min(21, $)) : Math.max(0, Math.min(20, $));
      function S(C) {
        var B2 = j, y = O2, Y, Ot, Fe2;
        if (T === "c") y = P2(C) + y, C = "";
        else {
          C = +C;
          var Ve2 = C < 0 || 1 / C < 0;
          if (C = isNaN(C) ? l2 : P2(Math.abs(C), $), M2 && (C = ya(C)), Ve2 && +C == 0 && g !== "+" && (Ve2 = false), B2 = (Ve2 ? g === "(" ? g : s : g === "-" || g === "(" ? "" : g) + B2, y = (T === "s" ? ka[8 + zr / 3] : "") + y + (Ve2 && g === "(" ? ")" : ""), x2) {
            for (Y = -1, Ot = C.length; ++Y < Ot; ) if (Fe2 = C.charCodeAt(Y), 48 > Fe2 || Fe2 > 57) {
              y = (Fe2 === 46 ? o + C.slice(Y + 1) : C.slice(Y)) + y, C = C.slice(0, Y);
              break;
            }
          }
        }
        L2 && !m && (C = t(C, 1 / 0));
        var hn = B2.length + C.length + y.length, ge2 = hn < v ? new Array(v - hn + 1).join(p) : "";
        switch (L2 && m && (C = t(ge2 + C, ge2.length ? v - y.length : 1 / 0), ge2 = ""), f2) {
          case "<":
            C = B2 + C + y + ge2;
            break;
          case "=":
            C = B2 + ge2 + C + y;
            break;
          case "^":
            C = ge2.slice(0, hn = ge2.length >> 1) + B2 + C + y + ge2.slice(hn);
            break;
          default:
            C = ge2 + B2 + C + y;
            break;
        }
        return i(C);
      }
      return S.toString = function() {
        return d + "";
      }, S;
    }
    function u(d, p) {
      var f2 = c((d = Pe2(d), d.type = "f", d)), g = Math.max(-8, Math.min(8, Math.floor(fe2(p) / 3))) * 3, b = Math.pow(10, -g), m = ka[8 + g / 3];
      return function(v) {
        return f2(b * v) + m;
      };
    }
    return { format: c, formatPrefix: u };
  }
  var Dn;
  var In;
  var Fn;
  jr({ thousands: ",", grouping: [3], currency: ["$", ""] });
  function jr(e2) {
    return Dn = La(e2), In = Dn.format, Fn = Dn.formatPrefix, Dn;
  }
  function Zr(e2) {
    return Math.max(0, -fe2(Math.abs(e2)));
  }
  function Kr(e2, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(fe2(t) / 3))) * 3 - fe2(Math.abs(e2)));
  }
  function Gr(e2, t) {
    return e2 = Math.abs(e2), t = Math.abs(t) - e2, Math.max(0, fe2(t) - fe2(e2)) + 1;
  }
  function Yr(e2, t, n, r) {
    var o = wr(e2, t, n), i;
    switch (r = Pe2(r ?? ",f"), r.type) {
      case "s": {
        var a = Math.max(Math.abs(e2), Math.abs(t));
        return r.precision == null && !isNaN(i = Kr(o, a)) && (r.precision = i), Fn(r, a);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        r.precision == null && !isNaN(i = Gr(o, Math.max(Math.abs(e2), Math.abs(t)))) && (r.precision = i - (r.type === "e"));
        break;
      }
      case "f":
      case "%": {
        r.precision == null && !isNaN(i = Zr(o)) && (r.precision = i - (r.type === "%") * 2);
        break;
      }
    }
    return In(r);
  }
  function Jl(e2) {
    var t = e2.domain;
    return e2.ticks = function(n) {
      var r = t();
      return kn(r[0], r[r.length - 1], n ?? 10);
    }, e2.tickFormat = function(n, r) {
      var o = t();
      return Yr(o[0], o[o.length - 1], n ?? 10, r);
    }, e2.nice = function(n) {
      n == null && (n = 10);
      var r = t(), o = 0, i = r.length - 1, a = r[o], s = r[i], l2, c, u = 10;
      for (s < a && (c = a, a = s, s = c, c = o, o = i, i = c); u-- > 0; ) {
        if (c = Ln(a, s, n), c === l2) return r[o] = a, r[i] = s, t(r);
        if (c > 0) a = Math.floor(a / c) * c, s = Math.ceil(s / c) * c;
        else if (c < 0) a = Math.ceil(a * c) / c, s = Math.floor(s * c) / c;
        else break;
        l2 = c;
      }
      return e2;
    }, e2;
  }
  function jt() {
    var e2 = _r();
    return e2.copy = function() {
      return ha(e2, jt());
    }, at2.apply(e2, arguments), Jl(e2);
  }
  var Xr = /* @__PURE__ */ new Date();
  var Jr = /* @__PURE__ */ new Date();
  function z2(e2, t, n, r) {
    function o(i) {
      return e2(i = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+i)), i;
    }
    return o.floor = (i) => (e2(i = /* @__PURE__ */ new Date(+i)), i), o.ceil = (i) => (e2(i = new Date(i - 1)), t(i, 1), e2(i), i), o.round = (i) => {
      let a = o(i), s = o.ceil(i);
      return i - a < s - i ? a : s;
    }, o.offset = (i, a) => (t(i = /* @__PURE__ */ new Date(+i), a == null ? 1 : Math.floor(a)), i), o.range = (i, a, s) => {
      let l2 = [];
      if (i = o.ceil(i), s = s == null ? 1 : Math.floor(s), !(i < a) || !(s > 0)) return l2;
      let c;
      do
        l2.push(c = /* @__PURE__ */ new Date(+i)), t(i, s), e2(i);
      while (c < i && i < a);
      return l2;
    }, o.filter = (i) => z2((a) => {
      if (a >= a) for (; e2(a), !i(a); ) a.setTime(a - 1);
    }, (a, s) => {
      if (a >= a) if (s < 0) for (; ++s <= 0; ) for (; t(a, -1), !i(a); ) ;
      else for (; --s >= 0; ) for (; t(a, 1), !i(a); ) ;
    }), n && (o.count = (i, a) => (Xr.setTime(+i), Jr.setTime(+a), e2(Xr), e2(Jr), Math.floor(n(Xr, Jr))), o.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? o.filter(r ? (a) => r(a) % i === 0 : (a) => o.count(0, a) % i === 0) : o)), o;
  }
  var je2 = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds());
  }, (e2, t) => {
    e2.setTime(+e2 + t * 1e3);
  }, (e2, t) => (t - e2) / 1e3, (e2) => e2.getUTCSeconds());
  var Ma = je2.range;
  var Vn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getMinutes());
  var Ql = Vn.range;
  var Hn = z2((e2) => {
    e2.setUTCSeconds(0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getUTCMinutes());
  var ec = Hn.range;
  var Bn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3 - e2.getMinutes() * 6e4);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getHours());
  var tc = Bn.range;
  var _n = z2((e2) => {
    e2.setUTCMinutes(0, 0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getUTCHours());
  var nc = _n.range;
  var zn = z2((e2) => e2.setHours(0, 0, 0, 0), (e2, t) => e2.setDate(e2.getDate() + t), (e2, t) => (t - e2 - (t.getTimezoneOffset() - e2.getTimezoneOffset()) * 6e4) / 864e5, (e2) => e2.getDate() - 1);
  var rc = zn.range;
  var qn = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => e2.getUTCDate() - 1);
  var oc = qn.range;
  var Sa = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => Math.floor(e2 / 864e5));
  var ic = Sa.range;
  function Ze2(e2) {
    return z2((t) => {
      t.setDate(t.getDate() - (t.getDay() + 7 - e2) % 7), t.setHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setDate(t.getDate() + n * 7);
    }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * 6e4) / 6048e5);
  }
  var Zt = Ze2(0);
  var Ca = Ze2(1);
  var Na = Ze2(2);
  var Pa = Ze2(3);
  var Ra = Ze2(4);
  var Ta = Ze2(5);
  var $a = Ze2(6);
  var Oa = Zt.range;
  var sc = Ca.range;
  var lc = Na.range;
  var cc = Pa.range;
  var uc = Ra.range;
  var dc = Ta.range;
  var pc = $a.range;
  function Ke2(e2) {
    return z2((t) => {
      t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e2) % 7), t.setUTCHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setUTCDate(t.getUTCDate() + n * 7);
    }, (t, n) => (n - t) / 6048e5);
  }
  var Kt = Ke2(0);
  var Ea = Ke2(1);
  var Aa = Ke2(2);
  var Da = Ke2(3);
  var Ia = Ke2(4);
  var Fa = Ke2(5);
  var Va = Ke2(6);
  var Ha = Kt.range;
  var fc = Ea.range;
  var mc = Aa.range;
  var hc = Da.range;
  var gc = Ia.range;
  var vc = Fa.range;
  var bc = Va.range;
  var Wn = z2((e2) => {
    e2.setDate(1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setMonth(e2.getMonth() + t);
  }, (e2, t) => t.getMonth() - e2.getMonth() + (t.getFullYear() - e2.getFullYear()) * 12, (e2) => e2.getMonth());
  var yc = Wn.range;
  var Un = z2((e2) => {
    e2.setUTCDate(1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCMonth(e2.getUTCMonth() + t);
  }, (e2, t) => t.getUTCMonth() - e2.getUTCMonth() + (t.getUTCFullYear() - e2.getUTCFullYear()) * 12, (e2) => e2.getUTCMonth());
  var xc = Un.range;
  var Gt = z2((e2) => {
    e2.setMonth(0, 1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setFullYear(e2.getFullYear() + t);
  }, (e2, t) => t.getFullYear() - e2.getFullYear(), (e2) => e2.getFullYear());
  Gt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setFullYear(Math.floor(t.getFullYear() / e2) * e2), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setFullYear(t.getFullYear() + n * e2);
  });
  var wc = Gt.range;
  var Yt = z2((e2) => {
    e2.setUTCMonth(0, 1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCFullYear(e2.getUTCFullYear() + t);
  }, (e2, t) => t.getUTCFullYear() - e2.getUTCFullYear(), (e2) => e2.getUTCFullYear());
  Yt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e2) * e2), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCFullYear(t.getUTCFullYear() + n * e2);
  });
  var kc = Yt.range;
  function no(e2, t) {
    t.domain && ("nice" in e2 || "quantiles" in e2 || "padding" in e2, e2.domain(t.domain));
  }
  function ro(e2, t) {
    t.range && ("padding" in e2, e2.range(t.range));
  }
  function oo(e2, t) {
    "align" in e2 && "align" in t && typeof t.align < "u" && e2.align(t.align);
  }
  function io(e2, t) {
    "base" in e2 && "base" in t && typeof t.base < "u" && e2.base(t.base);
  }
  function ao(e2, t) {
    "clamp" in e2 && "clamp" in t && typeof t.clamp < "u" && e2.clamp(t.clamp);
  }
  function so(e2, t) {
    "constant" in e2 && "constant" in t && typeof t.constant < "u" && e2.constant(t.constant);
  }
  function lo(e2, t) {
    "exponent" in e2 && "exponent" in t && typeof t.exponent < "u" && e2.exponent(t.exponent);
  }
  var Ba = { lab: En, hcl: Ar, "hcl-long": Dr, hsl: Or, "hsl-long": Er, cubehelix: Ir, "cubehelix-long": Fr, rgb: mt2 };
  function co(e2) {
    switch (e2) {
      case "lab":
      case "hcl":
      case "hcl-long":
      case "hsl":
      case "hsl-long":
      case "cubehelix":
      case "cubehelix-long":
      case "rgb":
        return Ba[e2];
      default:
    }
    var t = e2.type, n = e2.gamma, r = Ba[t];
    return typeof n > "u" ? r : r.gamma(n);
  }
  function uo(e2, t) {
    if ("interpolate" in t && "interpolate" in e2 && typeof t.interpolate < "u") {
      var n = co(t.interpolate);
      e2.interpolate(n);
    }
  }
  var Lc = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
  var Mc = "%Y-%m-%d %H:%M";
  function po(e2) {
    var t = e2.tickFormat(1, Mc)(Lc);
    return t === "2020-02-02 03:04";
  }
  var _a = { day: zn, hour: Bn, minute: Vn, month: Wn, second: je2, week: Zt, year: Gt };
  var za = { day: qn, hour: _n, minute: Hn, month: Un, second: je2, week: Kt, year: Yt };
  function fo(e2, t) {
    if ("nice" in t && typeof t.nice < "u" && "nice" in e2) {
      var n = t.nice;
      if (typeof n == "boolean") n && e2.nice();
      else if (typeof n == "number") e2.nice(n);
      else {
        var r = e2, o = po(r);
        if (typeof n == "string") r.nice(o ? za[n] : _a[n]);
        else {
          var i = n.interval, a = n.step, s = (o ? za[i] : _a[i]).every(a);
          s != null && r.nice(s);
        }
      }
    }
  }
  function mo(e2, t) {
    "padding" in e2 && "padding" in t && typeof t.padding < "u" && e2.padding(t.padding), "paddingInner" in e2 && "paddingInner" in t && typeof t.paddingInner < "u" && e2.paddingInner(t.paddingInner), "paddingOuter" in e2 && "paddingOuter" in t && typeof t.paddingOuter < "u" && e2.paddingOuter(t.paddingOuter);
  }
  function ho(e2, t) {
    if (t.reverse) {
      var n = e2.range().slice().reverse();
      "padding" in e2, e2.range(n);
    }
  }
  function go(e2, t) {
    "round" in t && typeof t.round < "u" && (t.round && "interpolate" in t && typeof t.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", t) : "round" in e2 ? e2.round(t.round) : "interpolate" in e2 && t.round && e2.interpolate(Ut));
  }
  function vo(e2, t) {
    "unknown" in e2 && "unknown" in t && typeof t.unknown < "u" && e2.unknown(t.unknown);
  }
  function bo(e2, t) {
    if ("zero" in t && t.zero === true) {
      var n = e2.domain(), r = n[0], o = n[1], i = o < r, a = i ? [o, r] : [r, o], s = a[0], l2 = a[1], c = [Math.min(0, s), Math.max(0, l2)];
      e2.domain(i ? c.reverse() : c);
    }
  }
  var Sc = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
  var Cc = { domain: no, nice: fo, zero: bo, interpolate: uo, round: go, align: oo, base: io, clamp: ao, constant: so, exponent: lo, padding: mo, range: ro, reverse: ho, unknown: vo };
  function Xt() {
    for (var e2 = arguments.length, t = new Array(e2), n = 0; n < e2; n++) t[n] = arguments[n];
    var r = new Set(t), o = Sc.filter(function(i) {
      return r.has(i);
    });
    return function(a, s) {
      return typeof s < "u" && o.forEach(function(l2) {
        Cc[l2](a, s);
      }), a;
    };
  }
  var Nc = Xt("domain", "range", "reverse", "align", "padding", "round");
  function jn(e2) {
    return Nc(Ht(), e2);
  }
  var Pc = Xt("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
  function Ge2(e2) {
    return Pc(jt(), e2);
  }
  var xo = Math.PI;
  var wo = 2 * xo;
  var Ye2 = 1e-6;
  var Rc = wo - Ye2;
  function ko() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
  }
  function qa() {
    return new ko();
  }
  ko.prototype = qa.prototype = { constructor: ko, moveTo: function(e2, t) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t);
  }, closePath: function() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
  }, lineTo: function(e2, t) {
    this._ += "L" + (this._x1 = +e2) + "," + (this._y1 = +t);
  }, quadraticCurveTo: function(e2, t, n, r) {
    this._ += "Q" + +e2 + "," + +t + "," + (this._x1 = +n) + "," + (this._y1 = +r);
  }, bezierCurveTo: function(e2, t, n, r, o, i) {
    this._ += "C" + +e2 + "," + +t + "," + +n + "," + +r + "," + (this._x1 = +o) + "," + (this._y1 = +i);
  }, arcTo: function(e2, t, n, r, o) {
    e2 = +e2, t = +t, n = +n, r = +r, o = +o;
    var i = this._x1, a = this._y1, s = n - e2, l2 = r - t, c = i - e2, u = a - t, d = c * c + u * u;
    if (o < 0) throw new Error("negative radius: " + o);
    if (this._x1 === null) this._ += "M" + (this._x1 = e2) + "," + (this._y1 = t);
    else if (d > Ye2) if (!(Math.abs(u * s - l2 * c) > Ye2) || !o) this._ += "L" + (this._x1 = e2) + "," + (this._y1 = t);
    else {
      var p = n - i, f2 = r - a, g = s * s + l2 * l2, b = p * p + f2 * f2, m = Math.sqrt(g), v = Math.sqrt(d), L2 = o * Math.tan((xo - Math.acos((g + d - b) / (2 * m * v))) / 2), $ = L2 / v, M2 = L2 / m;
      Math.abs($ - 1) > Ye2 && (this._ += "L" + (e2 + $ * c) + "," + (t + $ * u)), this._ += "A" + o + "," + o + ",0,0," + +(u * p > c * f2) + "," + (this._x1 = e2 + M2 * s) + "," + (this._y1 = t + M2 * l2);
    }
  }, arc: function(e2, t, n, r, o, i) {
    e2 = +e2, t = +t, n = +n, i = !!i;
    var a = n * Math.cos(r), s = n * Math.sin(r), l2 = e2 + a, c = t + s, u = 1 ^ i, d = i ? r - o : o - r;
    if (n < 0) throw new Error("negative radius: " + n);
    this._x1 === null ? this._ += "M" + l2 + "," + c : (Math.abs(this._x1 - l2) > Ye2 || Math.abs(this._y1 - c) > Ye2) && (this._ += "L" + l2 + "," + c), n && (d < 0 && (d = d % wo + wo), d > Rc ? this._ += "A" + n + "," + n + ",0,1," + u + "," + (e2 - a) + "," + (t - s) + "A" + n + "," + n + ",0,1," + u + "," + (this._x1 = l2) + "," + (this._y1 = c) : d > Ye2 && (this._ += "A" + n + "," + n + ",0," + +(d >= xo) + "," + u + "," + (this._x1 = e2 + n * Math.cos(o)) + "," + (this._y1 = t + n * Math.sin(o))));
  }, rect: function(e2, t, n, r) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t) + "h" + +n + "v" + +r + "h" + -n + "Z";
  }, toString: function() {
    return this._;
  } };
  function Wa(e2) {
    this._context = e2;
  }
  Wa.prototype = { areaStart: function() {
    this._line = 0;
  }, areaEnd: function() {
    this._line = NaN;
  }, lineStart: function() {
    this._point = 0;
  }, lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }, point: function(e2, t) {
    switch (e2 = +e2, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e2, t) : this._context.moveTo(e2, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e2, t);
        break;
    }
  } };
  var Ga = Mi(yo());
  var Ya = Mi(yo());
  var Oc = ["className", "innerRef"];
  function No() {
    return No = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e2[r] = n[r]);
      }
      return e2;
    }, No.apply(this, arguments);
  }
  function Ec(e2, t) {
    if (e2 == null) return {};
    var n = {}, r = Object.keys(e2), o, i;
    for (i = 0; i < r.length; i++) o = r[i], !(t.indexOf(o) >= 0) && (n[o] = e2[o]);
    return n;
  }
  function Qt(e2) {
    var t = e2.className, n = e2.innerRef, r = Ec(e2, Oc);
    return import_react9.default.createElement("rect", No({ ref: n, className: (0, Ya.default)("visx-bar", t) }, r));
  }
  var vt = (0, import_react10.createContext)(null);
  function V(e2) {
    let t = (0, import_react10.useContext)(vt);
    return t === null ? {} : en(t, { mark: e2 });
  }
  function Po() {
    return (0, import_react10.useContext)(vt) === null ? {} : { "data-live-mark-text": "" };
  }
  function en(e2, t = {}) {
    return t.mark ? { "data-live-id": e2, "data-live-mark": t.mark } : { "data-live-id": e2 };
  }
  var ye2 = (e2, t = {}) => (0, import_jsx_runtime4.jsx)("path", { d: e2, vectorEffect: "non-scaling-stroke", ...t });
  var Ro = (e2) => (0, import_jsx_runtime4.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: e2 });
  var Ja = Ro(ye2("M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75", { strokeLinecap: "round" }));
  var bt2 = Ro(ye2("M15.0002 20L8.4144 13.4142C7.63335 12.6332 7.63335 11.3669 8.4144 10.5858L15.0002 4", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var yt = Ro(ye2("M9 4L15.5858 10.5858C16.3668 11.3668 16.3668 12.6331 15.5858 13.4142L9 20", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Qa = { photo: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "9", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] }), food: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 2v20" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" })] }), poultry: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }), (0, import_jsx_runtime4.jsx)("path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" })] }), meat: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12.5", cy: "8.5", r: "2.5" })] }), fish: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 12v.5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }), (0, import_jsx_runtime4.jsx)("path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" })] }), salad: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13 12 4-4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" })] }), bowl: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M19.5 12 22 6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" })] }), bread: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" })] }), pizza: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m12 14-1 1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13.75 18.25-1.25 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" })] }), sandwich: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }), (0, import_jsx_runtime4.jsx)("path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }), (0, import_jsx_runtime4.jsx)("rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" })] }), dessert: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 13H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "7", r: "2" })] }), fruit: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" })] }), vegetable: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }), (0, import_jsx_runtime4.jsx)("path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" })] }), drink: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 8h14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "m12 8 1-6h2" })] }), coffee: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 2v2" })] }), wine: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15v7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" })] }), cocktail: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 11v11" }), (0, import_jsx_runtime4.jsx)("path", { d: "m19 3-7 8-7-8Z" })] }), place: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "10", r: "3" })] }), hotel: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 18h20" })] }), home: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] }), building: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 12h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10 8h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" })] }), flight: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }) }), car: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "7", cy: "17", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 17h6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "17", cy: "17", r: "2" })] }), nature: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 16v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 19v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" })] }), product: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 10a4 4 0 0 1-8 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.103 6.034h17.794" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" })] }), clothing: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }) }), device: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 18h.01" })] }), furniture: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v9" })] }), gift: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }), (0, import_jsx_runtime4.jsx)("rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" })] }), book: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] }), person: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "8", r: "5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 21a8 8 0 0 0-16 0" })] }), pet: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "11", cy: "4", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "8", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "20", cy: "16", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" })] }), music: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M9 18V5l12-2v13" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "6", cy: "18", r: "3" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "16", r: "3" })] }), event: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 5v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 17v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 11v2" })] }) };
  var Vc = Object.keys(Qa);
  function es(e2 = "photo") {
    let t = import_react13.Children.toArray(Qa[Vc.includes(e2) ? e2 : "photo"].props.children);
    return (0, import_jsx_runtime4.jsx)("svg", { className: "file-placeholder-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { "--file-strokes": t.length }, children: t.map((n, r) => (0, import_react13.cloneElement)(n, { pathLength: 1, style: { "--file-stroke": r } })) });
  }
  var Xe2 = (e2) => function({ size: n = 16, className: r }) {
    return (0, import_jsx_runtime4.jsx)("svg", { width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: r, "aria-hidden": "true", children: e2 });
  };
  var xt2 = Xe2(ye2("M18.25 15.25V5.75M18.25 5.75H8.75M18.25 5.75L6 18", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Yn = Xe2(ye2("M4.75 12.7768L10 19.25L19.25 4.75", { strokeLinecap: "round" }));
  var ts = Xe2(ye2("M15.25 8.75V4C15.25 3.30964 14.6904 2.75 14 2.75H4C3.30964 2.75 2.75 3.30964 2.75 4V14C2.75 14.6904 3.30964 15.25 4 15.25H8.75M10 8.75H20C20.6904 8.75 21.25 9.30964 21.25 10V20C21.25 20.6904 20.6904 21.25 20 21.25H10C9.30964 21.25 8.75 20.6904 8.75 20V10C8.75 9.30964 9.30964 8.75 10 8.75Z", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var ns = Xe2((0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [ye2("M12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12", { strokeOpacity: 0.3 }), ye2("M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25", { strokeLinecap: "round" })] }));
  var To = Xe2(ye2("M12 5.25V12M12 12V18.75M12 12H5.25M12 12H18.75", { strokeLinecap: "round" }));
  var rs = Xe2((0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: [3.75, 12, 20.25].map((e2) => (0, import_jsx_runtime4.jsx)("circle", { cx: e2, cy: "12", r: "1", fill: "currentColor", vectorEffect: "non-scaling-stroke" }, e2)) }));
  var os = Xe2((0, import_jsx_runtime4.jsx)("path", { d: "M13.3602 1.8549C12.8126 0.715033 11.1861 0.715035 10.6384 1.8549L8.26986 6.78487C8.26986 6.78487 8.26707 6.78867 8.26265 6.78925L2.81303 7.50272C1.55724 7.66713 1.04518 9.21568 1.97288 10.0903L5.95701 13.8466C5.9588 13.8483 5.95864 13.8502 5.95864 13.8502L4.95808 19.2169C4.72462 20.4691 6.04988 21.4152 7.15912 20.8172L11.9937 18.2111C11.9971 18.2093 12.0015 18.2093 12.0049 18.2111L16.8395 20.8172C17.9488 21.4152 19.274 20.4691 19.0406 19.2169L18.04 13.8502C18.04 13.8502 18.0398 13.8483 18.0416 13.8466L22.0258 10.0903C22.9535 9.21568 22.4414 7.66713 21.1856 7.50272L15.736 6.78925C15.7316 6.78867 15.7288 6.78487 15.7288 6.78487L13.3602 1.8549Z", fill: "currentColor", stroke: "none" }));
  function ne2({ variant: e2 = "secondary", compact: t = false, pill: n = false, selected: r, unavailable: o = false, states: i, state: a, className: s, children: l2, ...c }) {
    let u = ["file-button", t && "is-compact", n && "is-pill", o && "is-unavailable", s].filter(Boolean).join(" "), d = i && a !== void 0 ? { states: i, state: a } : null, p = d?.states[d.state];
    return (0, import_jsx_runtime5.jsx)("button", { type: "button", ...c, className: u, "data-variant": e2, "data-state": d?.state, "aria-pressed": r, disabled: o || c.disabled || p?.variant === "disabled", children: d ? (0, import_jsx_runtime5.jsx)(jc, { ...d }) : l2 });
  }
  function Je2({ label: e2, className: t, ...n }) {
    let r = R2();
    return (0, import_jsx_runtime5.jsx)(ne2, { variant: "ghost", ...n, className: ["file-close", t].filter(Boolean).join(" "), "aria-label": e2 ?? r.close, children: Ja });
  }
  var Wc = 320;
  var Uc = typeof window > "u" ? import_react15.useEffect : import_react15.useLayoutEffect;
  function is({ state: e2, className: t, hidden: n = false, faceRef: r }) {
    return (0, import_jsx_runtime5.jsxs)("span", { ref: r, className: t, "aria-hidden": n || void 0, children: [e2.icon, (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label", children: e2.label }), e2.shortLabel && (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label is-short", children: e2.shortLabel })] });
  }
  function jc({ states: e2, state: t }) {
    let n = (0, import_react15.useRef)(null), r = (0, import_react15.useRef)(null), o = (0, import_react15.useRef)(null), [i, a] = (0, import_react15.useState)(null);
    return Uc(() => {
      let s = r.current.offsetWidth, l2 = o.current;
      if (o.current = { state: t, width: s }, !l2 || l2.state === t) return;
      let c = n.current;
      c.style.width = `${l2.width}px`, c.offsetWidth, c.style.width = `${s}px`, a(l2.state);
      let u = setTimeout(() => {
        c.style.width = "", a(null);
      }, Wc);
      return () => clearTimeout(u);
    }, [t]), (0, import_jsx_runtime5.jsxs)("span", { ref: n, className: "file-button-slot", children: [i !== null && (0, import_jsx_runtime5.jsx)(is, { state: e2[i], className: "file-button-face is-leaving", hidden: true }, `leaving-${i}`), (0, import_jsx_runtime5.jsx)(is, { state: e2[t], className: i !== null ? "file-button-face is-entering" : "file-button-face", faceRef: r }, t)] });
  }
  function Eo({ href: e2, variant: t = "secondary", compact: n = false, pill: r = false, children: o }) {
    let i = tn(e2), a = V(), s = ["file-button", n && "is-compact", r && "is-pill"].filter(Boolean).join(" ");
    if (!i) return (0, import_jsx_runtime5.jsx)("span", { ...a, className: s, "data-variant": t, children: o });
    let l2 = /^(?:https?:|mailto:|tel:|\/\/)/i.test(i);
    return (0, import_jsx_runtime5.jsxs)("a", { ...a, className: s, "data-variant": t, href: i, target: l2 ? "_blank" : void 0, rel: "noopener noreferrer", children: [(0, import_jsx_runtime5.jsx)("span", { children: o }), l2 && (0, import_jsx_runtime5.jsx)(xt2, { size: 16 })] });
  }
  function wt(e2, t) {
    return (0, import_react16.useEffect)(() => {
      if (!t) return;
      let n = e2.current, r = n.ownerDocument.activeElement, o = !r.matches(":focus-visible"), i = [];
      for (let a = n.parentElement; a; a = a.parentElement) {
        let s = n.ownerDocument.defaultView.getComputedStyle(a);
        if (a !== n.ownerDocument.scrollingElement && !["auto", "scroll"].includes(s.overflowY)) continue;
        i.push({ element: a, overflow: a.style.getPropertyValue("overflow-y"), priority: a.style.getPropertyPriority("overflow-y"), gutter: a.style.getPropertyValue("scrollbar-gutter"), gutterPriority: a.style.getPropertyPriority("scrollbar-gutter") }), (a === n.ownerDocument.documentElement ? n.ownerDocument.defaultView.innerWidth - a.clientWidth : a.offsetWidth - a.clientWidth - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth)) > 0 && !s.scrollbarGutter.includes("stable") && a.style.setProperty("scrollbar-gutter", "stable", "important"), a.style.setProperty("overflow-y", "hidden", "important");
      }
      return n.showModal(), n.focus({ preventScroll: true }), () => {
        n.close();
        for (let { element: a, overflow: s, priority: l2, gutter: c, gutterPriority: u } of i) a.style.setProperty("overflow-y", s, l2), a.style.setProperty("scrollbar-gutter", c, u);
        r.isConnected && (o && (r.setAttribute("data-quiet-focus", ""), r.addEventListener("blur", () => r.removeAttribute("data-quiet-focus"), { once: true })), r.focus({ preventScroll: true }));
      };
    }, [e2, t]), (0, import_react16.useCallback)((n) => {
      let r = e2.current;
      r.hasAttribute("data-leaving") || (r.setAttribute("data-leaving", ""), Promise.allSettled(r.getAnimations().map((o) => o.finished)).then(n));
    }, [e2]);
  }
  var nn = { scale: 1, x: 0, y: 0 };
  var ps = (e2) => Math.min(4, Math.max(1, e2));
  var cs = (e2, t) => Math.min(t, Math.max(-t, e2));
  var us = (e2, t) => Math.hypot(e2.x - t.x, e2.y - t.y);
  var ds = (e2, t) => ({ x: (e2.x + t.x) / 2, y: (e2.y + t.y) / 2 });
  function eu(e2, t, n) {
    let r = ps(t.scale), o = r === 1 ? nn : { scale: r, x: cs(t.x, e2.offsetWidth * (r - 1) / 2), y: cs(t.y, e2.offsetHeight * (r - 1) / 2) };
    return e2.style.transition = n ? "transform 200ms ease-out" : "none", e2.style.transform = `translate(${o.x}px, ${o.y}px) scale(${o.scale})`, o;
  }
  function Do(e2, t, n, r) {
    let o = e2.parentElement.getBoundingClientRect(), i = { x: o.left + e2.offsetLeft + e2.offsetWidth / 2, y: o.top + e2.offsetTop + e2.offsetHeight / 2 }, a = ps(t), s = a / r.scale;
    return { scale: a, x: r.x + (n.x - i.x - r.x) * (1 - s), y: r.y + (n.y - i.y - r.y) * (1 - s) };
  }
  function xe2({ photos: e2, start: t, title: n, detail: r, onClose: o }) {
    let i = R2(), a = (0, import_react14.useRef)(null), s = (0, import_react14.useRef)(null), l2 = (0, import_react14.useRef)(nn), c = (0, import_react14.useRef)(/* @__PURE__ */ new Map()), u = (0, import_react14.useRef)(null), d = (0, import_react14.useRef)(null), [p, f2] = (0, import_react14.useState)(t), [g, b] = (0, import_react14.useState)(false), m = wt(a, true), v = () => m(o), L2 = (0, import_react14.useCallback)((x2, S) => {
      l2.current = eu(s.current, x2, S), b(l2.current.scale > 1);
    }, []);
    (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = (C) => {
        C.preventDefault(), C.ctrlKey ? L2(Do(s.current, l2.current.scale * Math.exp(-C.deltaY * 0.01), { x: C.clientX, y: C.clientY }, l2.current), false) : l2.current.scale > 1 && L2({ ...l2.current, x: l2.current.x - C.deltaX, y: l2.current.y - C.deltaY }, false);
      };
      return x2.addEventListener("wheel", S, { passive: false }), () => x2.removeEventListener("wheel", S);
    }, [L2]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      g && S !== x2 && x2.contains(S) && x2.focus({ preventScroll: true });
    }, [g]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      (!S || !x2.contains(S) || S.matches(":disabled")) && x2.focus({ preventScroll: true });
    }, [p]);
    let $ = (x2) => {
      let S = Math.min(e2.length - 1, Math.max(0, p + x2));
      S !== p && (l2.current = nn, b(false), f2(S));
    }, M2 = (x2) => {
      let S = x2.target;
      if (S.closest("button")) return;
      let C = S.closest(".file-viewer-stage") ? d.current : "outside";
      d.current = null, !(C === null || C === "handled") && (l2.current.scale > 1 ? L2(nn, true) : C === "outside" && v());
    }, T = (x2) => {
      if (x2.target.closest("button")) return;
      x2.preventDefault(), d.current = null;
      try {
        x2.currentTarget.setPointerCapture(x2.pointerId);
      } catch {
      }
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [S, C] = [...c.current.values()];
      c.current.size === 1 ? u.current = { type: l2.current.scale > 1 ? "pan" : "swipe", start: S, origin: l2.current, time: Date.now(), onPhoto: x2.target === s.current } : c.current.size === 2 && (u.current = { type: "pinch", distance: us(S, C), middle: ds(S, C), origin: l2.current });
    }, j = (x2) => {
      let S = u.current;
      if (!S || !c.current.has(x2.pointerId)) return;
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [C, B2] = [...c.current.values()];
      if (S.type === "pinch" && B2) {
        let y = ds(C, B2);
        L2(Do(s.current, S.origin.scale * us(C, B2) / S.distance, y, { scale: S.origin.scale, x: S.origin.x + y.x - S.middle.x, y: S.origin.y + y.y - S.middle.y }), false);
      } else S.type === "pan" && L2({ scale: l2.current.scale, x: S.origin.x + x2.clientX - S.start.x, y: S.origin.y + x2.clientY - S.start.y }, false);
    }, O2 = (x2) => {
      if (!c.current.delete(x2.pointerId)) return;
      let S = u.current, [C] = [...c.current.values()];
      if (C) {
        S?.type === "pinch" && (u.current = { type: "pan", start: C, origin: l2.current, time: Date.now(), onPhoto: true, afterPinch: true });
        return;
      }
      if (u.current = null, !S) return;
      if (S.type === "pinch" || S.afterPinch) {
        l2.current.scale < 1.05 && L2(nn, true);
        return;
      }
      let B2 = { x: x2.clientX - S.start.x, y: x2.clientY - S.start.y }, y = Date.now();
      if (Math.hypot(B2.x, B2.y) < 10 && y - S.time < 300) {
        S.onPhoto && l2.current.scale === 1 ? (d.current = "handled", L2(Do(s.current, 4, { x: x2.clientX, y: x2.clientY }, l2.current), true)) : d.current = S.onPhoto ? "photo" : "outside";
        return;
      }
      S.type === "swipe" && Math.abs(B2.x) > 40 && Math.abs(B2.x) > Math.abs(B2.y) && $(B2.x < 0 ? 1 : -1);
    }, P2 = e2[p];
    return (0, import_jsx_runtime6.jsxs)("dialog", { ref: a, className: "file-viewer", "data-zoomed": g || void 0, "aria-label": i.photosOf(n), tabIndex: -1, onClick: M2, onCancel: (x2) => {
      x2.preventDefault(), x2.stopPropagation(), v();
    }, onKeyDown: (x2) => {
      x2.key === "Escape" ? (x2.preventDefault(), x2.stopPropagation(), v()) : (x2.key === "ArrowRight" || x2.key === "ArrowLeft") && (x2.preventDefault(), $(x2.key === "ArrowRight" ? 1 : -1));
    }, children: [(0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-bar", children: (0, import_jsx_runtime6.jsx)(Je2, { className: "file-viewer-button", onClick: v }) }), (0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-stage", onPointerDown: T, onPointerMove: j, onPointerUp: O2, onPointerCancel: O2, onDragStart: (x2) => x2.preventDefault(), children: (0, import_jsx_runtime6.jsx)("img", { ref: s, src: P2.src, alt: P2.alt, draggable: false }, P2.src) }), (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-footer", children: [e2.length > 1 && (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-steps", children: [(0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.previousPhoto, disabled: p === 0, onClick: () => $(-1), children: bt2 }), (0, import_jsx_runtime6.jsx)("span", { className: "file-viewer-count", "aria-live": "polite", children: i.photoCount(p + 1, e2.length) }), (0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.nextPhoto, disabled: p === e2.length - 1, onClick: () => $(1), children: yt })] }), (0, import_jsx_runtime6.jsxs)("span", { className: "file-viewer-title", children: [n, r && ` \xB7 ${r}`] })] })] });
  }
  var Lt = ["pointerdown", "wheel", "touchstart"];
  function ms({ atStart: e2, atEnd: t, onPrevious: n, onNext: r }) {
    let o = R2();
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip-arrows", children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.previousPhoto, disabled: e2, onClick: n, children: bt2 }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.nextPhoto, disabled: t, onClick: r, children: yt })] });
  }
  function ru(e2) {
    let [t, n] = (0, import_react17.useState)(null), r = (0, import_react17.useRef)(null);
    (0, import_react17.useEffect)(() => {
      let i = e2.current, a = i.ownerDocument.defaultView, s = () => {
        r.current = null;
      }, l2 = () => {
        r.current !== null && Math.abs(i.scrollLeft - r.current) < 2 && s();
        let c = i.scrollWidth - i.clientWidth;
        n(c < 2 ? null : { atStart: i.scrollLeft < 2, atEnd: i.scrollLeft > c - 2 });
      };
      l2(), i.addEventListener("scroll", l2, { passive: true });
      for (let c of Lt) i.addEventListener(c, s, { passive: true });
      return i.addEventListener("load", l2, true), a.addEventListener("resize", l2), () => {
        i.removeEventListener("scroll", l2);
        for (let c of Lt) i.removeEventListener(c, s);
        i.removeEventListener("load", l2, true), a.removeEventListener("resize", l2);
      };
    }, [e2]);
    let o = (i) => {
      let a = e2.current, s = [...a.children], l2 = s.map((p) => p.offsetLeft - s[0].offsetLeft), c = r.current ?? a.scrollLeft, u = i > 0 ? l2.find((p) => p > c + 2) : [...l2].reverse().find((p) => p < c - 2), d = Math.min(a.scrollWidth - a.clientWidth, Math.max(0, u ?? (i > 0 ? a.scrollWidth : 0)));
      r.current = d, a.scrollTo({ left: d, behavior: "smooth" });
    };
    return t && { ...t, onPrevious: () => o(-1), onNext: () => o(1) };
  }
  function Qn({ bleed: e2, className: t, children: n, ...r }) {
    let o = (0, import_react17.useRef)(null), i = ru(o);
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip", "data-bleed": e2 || void 0, children: [(0, import_jsx_runtime7.jsx)("div", { ref: o, ...r, className: [t, e2 && "file-bleed"].filter(Boolean).join(" "), children: n }), i && (0, import_jsx_runtime7.jsx)(ms, { ...i })] });
  }
  function Te2() {
    let e2 = (0, import_react18.useRef)(null), t = (0, import_react18.useRef)(false), n = (r) => {
      e2.current?.pointerId === r.pointerId && (e2.current = null, delete r.currentTarget.dataset.dragging, r.currentTarget.hasPointerCapture(r.pointerId) && r.currentTarget.releasePointerCapture(r.pointerId));
    };
    return { "data-drag-scroll": "", onPointerEnter: (r) => {
      r.currentTarget.toggleAttribute("data-can-drag", r.pointerType === "mouse" && r.currentTarget.scrollWidth > r.currentTarget.clientWidth);
    }, onPointerDown: (r) => {
      t.current = false, !(r.pointerType !== "mouse" || r.button !== 0 || r.currentTarget.scrollWidth <= r.currentTarget.clientWidth) && r.target.closest("[data-drag-scroll], dialog") === r.currentTarget && (e2.current = { pointerId: r.pointerId, startX: r.clientX, scrollLeft: r.currentTarget.scrollLeft, active: false });
    }, onPointerMove: (r) => {
      let o = e2.current;
      if (!o || o.pointerId !== r.pointerId) return;
      let i = r.clientX - o.startX;
      !o.active && Math.abs(i) < 5 || (o.active || (o.active = true, t.current = true, r.currentTarget.dataset.dragging = "", r.currentTarget.setPointerCapture(r.pointerId)), r.preventDefault(), r.currentTarget.scrollLeft = o.scrollLeft - i);
    }, onPointerUp: n, onPointerCancel: n, onLostPointerCapture: n, onPointerLeave: () => {
      e2.current?.active || (e2.current = null);
    }, onDragStart: (r) => r.preventDefault(), onClickCapture: (r) => {
      !t.current || r.detail === 0 || (t.current = false, r.preventDefault(), r.stopPropagation());
    } };
  }
  function K(e2) {
    return { objectFit: e2.fit, objectPosition: e2.position, backgroundColor: e2.background };
  }
  function Io({ icon: e2 }) {
    return (0, import_jsx_runtime8.jsx)("span", { className: "file-placeholder", "aria-hidden": "true", children: es(e2) });
  }
  function cu({ children: e2, width: t = "fluid", className: n, ...r }) {
    return (0, import_jsx_runtime8.jsx)(rt2.Provider, { value: ot2(r.lang), children: (0, import_jsx_runtime8.jsx)("main", { dir: vn(r.lang), ...r, className: n ? `file-card ${n}` : "file-card", "data-width": t, children: e2 }) });
  }
  var uu = ["https:", "http:", "mailto:", "tel:"];
  function tn(e2) {
    if (/^[#./]/.test(e2)) return e2;
    try {
      return uu.includes(new URL(e2).protocol) ? e2 : void 0;
    } catch {
      return;
    }
  }
  function Fo({ title: e2, fact: t, factKnown: n = false, intro: r }) {
    return (0, import_jsx_runtime8.jsxs)("header", { ...V(), className: "file-header", children: [(0, import_jsx_runtime8.jsx)("h1", { className: "file-title", children: e2 }), t && (0, import_jsx_runtime8.jsx)("p", { className: n ? "file-fact is-known" : "file-fact", children: t }), r && (0, import_jsx_runtime8.jsx)("p", { className: "file-intro", children: r })] });
  }
  function Vo({ label: e2, heading: t = false, children: n }) {
    let r = import_react12.default.useId();
    return (0, import_jsx_runtime8.jsxs)("section", { ...V("loop"), className: "file-group", "aria-labelledby": r, children: [typeof t == "string" ? (0, import_jsx_runtime8.jsxs)("hgroup", { className: "file-group-head", children: [(0, import_jsx_runtime8.jsx)("p", { className: "file-group-label", children: e2 }), (0, import_jsx_runtime8.jsx)("h2", { id: r, className: "file-group-heading", children: t })] }) : (0, import_jsx_runtime8.jsx)("h2", { id: r, className: t ? "file-group-heading" : "file-group-label", children: e2 }), n] });
  }
  var vs = (0, import_react12.createContext)(false);
  function Ho({ numbered: e2 = false, children: t }) {
    let n = V();
    return e2 ? (0, import_jsx_runtime8.jsx)(vs.Provider, { value: true, children: (0, import_jsx_runtime8.jsx)("ol", { ...n, className: "file-rows is-numbered", children: t }) }) : (0, import_jsx_runtime8.jsx)("div", { ...n, className: "file-rows", children: t });
  }
  function Bo({ number: e2, thumbnail: t, name: n, detail: r, value: o, valueKnown: i = false, checked: a }) {
    let s = (0, import_react12.useContext)(vs);
    return (0, import_jsx_runtime8.jsxs)(s ? "li" : "div", { ...V("stroke"), className: "file-row", style: s && e2 !== void 0 ? { counterSet: `file-row ${e2}` } : void 0, children: [e2 !== void 0 ? (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number", children: e2 }) : s && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number is-counted" }), a !== void 0 && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-check", role: "checkbox", "aria-checked": a, "aria-readonly": "true", "aria-label": n }), t && (0, import_jsx_runtime8.jsxs)("span", { className: "file-row-slot", children: [(0, import_jsx_runtime8.jsx)(Io, { icon: t.icon }), t.src && (0, import_jsx_runtime8.jsx)("img", { src: t.src, alt: t.alt, style: K(t), loading: "lazy" })] }), (0, import_jsx_runtime8.jsxs)("div", { className: "file-row-body", children: [(0, import_jsx_runtime8.jsxs)("div", { className: "file-row-main", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: n }), r && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-detail", children: r })] }), o && (0, import_jsx_runtime8.jsx)("bdi", { className: i ? "file-row-value file-known" : "file-row-value", children: o })] })] });
  }
  function et2({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("dl", { ...V(), className: "file-facts", children: e2.map((t) => (0, import_jsx_runtime8.jsxs)("div", { children: [(0, import_jsx_runtime8.jsx)("dt", { children: t.label }), (0, import_jsx_runtime8.jsx)("dd", { children: (0, import_jsx_runtime8.jsx)("bdi", { children: t.value }) })] }, t.label)) });
  }
  function _o({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("div", { ...V(), className: "file-text", children: e2 });
  }
  function zo({ children: e2, sub: t }) {
    return (0, import_jsx_runtime8.jsxs)("div", { ...V("stroke"), className: "file-heading", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: e2 }), t && (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: t })] });
  }
  function qo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-p", children: e2 });
  }
  function Wo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ul", { ...V(), className: "file-bullets", children: e2.map((t, n) => (0, import_jsx_runtime8.jsx)("li", { children: t }, n)) });
  }
  function Uo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-key file-bar", children: e2 });
  }
  function jo({ src: e2, alt: t, caption: n, fit: r = "contain", width: o, height: i }) {
    let a = r === "contain" && o && i ? { width: `min(${o}px, 100%, var(--file-photo-max-height) * ${o / i})` } : void 0;
    return (0, import_jsx_runtime8.jsxs)("figure", { ...V("loop"), className: "file-figure", "data-fit": r, children: [(0, import_jsx_runtime8.jsx)("img", { src: e2, alt: t, width: o, height: i, style: a, loading: "lazy" }), (0, import_jsx_runtime8.jsx)("figcaption", { children: n })] });
  }
  function Zo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-caption", children: e2 });
  }
  function Ko() {
    return (0, import_jsx_runtime8.jsx)("hr", { ...V(), className: "file-rule" });
  }
  function Go({ title: e2, children: t, tone: n = "note" }) {
    return (0, import_jsx_runtime8.jsxs)("aside", { ...V(), className: "file-callout file-bar", "data-tone": n, children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: e2 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] });
  }
  function Yo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ol", { ...V(), className: "file-steps", children: e2.map((t, n) => (0, import_jsx_runtime8.jsxs)("li", { children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-step-n", children: n + 1 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] }, n)) });
  }
  function Xo({ caption: e2, options: t, rows: n }) {
    let r = R2(), o = V("loop"), i = (a, s) => ({ order: a * (n.length + 1) + s });
    return (0, import_jsx_runtime8.jsx)("div", { ...o, className: "file-table-scroll", role: "region", "aria-label": e2, tabIndex: 0, children: (0, import_jsx_runtime8.jsxs)("table", { className: "file-table is-options is-stacking", style: { "--file-table-columns": t.length + 1 }, children: [(0, import_jsx_runtime8.jsx)("caption", { className: "file-visually-hidden", children: e2 }), (0, import_jsx_runtime8.jsx)("thead", { children: (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "col", className: "file-table-corner", children: (0, import_jsx_runtime8.jsx)("span", { className: "file-visually-hidden", children: r.attribute }) }), t.map((a, s) => (0, import_jsx_runtime8.jsxs)("th", { scope: "col", style: i(s, 0), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: a.name }), (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: a.number })] }, a.number))] }) }), (0, import_jsx_runtime8.jsx)("tbody", { children: n.map((a, s) => (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "row", children: a.label }), a.values.map((l2, c) => (0, import_jsx_runtime8.jsxs)("td", { className: a.best === c ? "is-best" : void 0, style: i(c, s + 1), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-cell-label", children: a.label }), (0, import_jsx_runtime8.jsx)("bdi", { children: l2 })] }, c))] }, a.label)) })] }) });
  }
  function on({ items: e2, label: t, title: n = t, layout: r = "grid", bleed: o = r === "strip" && e2.length > 1 }) {
    let i = R2(), a = Te2(), s = V(), [l2, c] = (0, import_react12.useState)(null), u = e2.map((p, f2) => (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "file-photo-zoom", "aria-label": i.fullScreen(p.alt), onClick: () => c(f2), children: (0, import_jsx_runtime8.jsx)("img", { src: p.src, alt: p.alt, style: K(p), loading: "lazy" }) }, p.src)), d = e2.length === 1 ? " is-single" : "";
    return (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [r === "strip" && e2.length > 1 ? (0, import_jsx_runtime8.jsx)(Qn, { ...a, ...s, bleed: o, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: u }) : (0, import_jsx_runtime8.jsx)("div", { ...r === "strip" ? a : {}, ...s, className: `file-photos${d}${r === "strip" && o ? " file-bleed" : ""}`, "data-layout": r, role: "region", "aria-label": t, children: u }), l2 !== null && (0, import_jsx_runtime8.jsx)(xe2, { photos: e2, start: l2, title: n, onClose: () => c(null) })] });
  }
  function Jo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("footer", { ...V(), className: "file-closing", children: e2 });
  }
  var mu = (0, import_jsx_runtime9.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, import_jsx_runtime9.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
  var ys = (e2) => String(e2);
  var tt2 = "var(--ds-teal)";
  var tr = ["var(--ds-ink-2)", "var(--ds-ink-3)", "var(--ds-ink-4)"];
  var an = (e2) => tr[e2 % tr.length];
  var wu = 350;
  function ti() {
    let [e2, t] = (0, import_react7.useState)(null), [n, r] = (0, import_react7.useState)(wu);
    return (0, import_react7.useLayoutEffect)(() => {
      if (!e2) return;
      let o = () => {
        let a = Math.round(e2.getBoundingClientRect().width);
        a > 0 && r(a);
      };
      o();
      let i = new ResizeObserver(o);
      return i.observe(e2), () => i.disconnect();
    }, [e2]), [t, n];
  }
  function $e2({ label: e2, summary: t }) {
    return (0, import_jsx_runtime10.jsxs)("div", { className: "file-chart-head", children: [(0, import_jsx_runtime10.jsx)("span", { children: e2 }), t && (0, import_jsx_runtime10.jsx)("span", { children: t })] });
  }
  function ni(e2, t) {
    if (e2.some((i) => !Number.isFinite(i))) throw new RangeError("Chart values must be finite; use null for missing line observations.");
    let n = Math.min(...e2), r = Math.max(...e2);
    if (t) {
      if (!t.every(Number.isFinite) || t[0] >= t[1] || t[0] > n || t[1] < r) throw new RangeError("Chart bounds must be finite, ascending and contain every value.");
      return t;
    }
    let o = n === r ? Math.max(Math.abs(n) * 0.15, 1) : (r - n) * 0.15;
    return [n - o, r + o];
  }
  var bs = (e2) => [...e2].reduce((t, n) => t + (n >= "\u2E80" ? 2 : 1), 0);
  function ku(e2) {
    let t = Math.floor(30 / e2.length);
    return e2.length <= 5 && e2.every((n) => bs(n.label) <= t * 2 && n.label.split(/\s+/).every((r) => bs(r) <= t));
  }
  function ri({ label: e2, data: t, format: n = ys, max: r, orientation: o = ku(t) ? "columns" : "bars" }) {
    let i = R2(), a = V(), [s, l2] = ti();
    if (t.length === 0) return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), (0, import_jsx_runtime10.jsx)("p", { children: i.noData })] });
    let c = [0, ...t.map((v) => v.value)], u = Math.min(...c), d = Math.max(...c), p = u === d ? 1 : (d - u) * 0.15, f2 = [u < 0 ? u - p : 0, d > 0 ? d + p : u < 0 ? 0 : 1], g = ni(c, r === void 0 ? f2 : [u, r]), b = Ge2({ domain: g, range: o === "bars" ? [0, 250] : [120, 0] }), m = jn({ domain: t.map((v, L2) => L2), range: [0, l2], paddingInner: 0.35, paddingOuter: 0.35 / 2 });
    return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart file-drawn-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), o === "bars" ? u < 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "file-signed-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { children: [(0, import_jsx_runtime10.jsx)("span", { children: v.label }), (0, import_jsx_runtime10.jsxs)("svg", { viewBox: "0 -2 250 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, import_jsx_runtime10.jsx)("line", { x1: b(0), x2: b(0), y1: -2, y2: 22, stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" }), (0, import_jsx_runtime10.jsx)(Qt, { x: Math.min(b(0), b(v.value)), y: 2, width: Math.abs(b(v.value) - b(0)), height: 16, fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" })] }), (0, import_jsx_runtime10.jsx)("strong", { children: (0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }) })] }, L2)) }) : (0, import_jsx_runtime10.jsx)("div", { className: "file-filled-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { className: "file-filled-bar", children: [(0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-fill", style: { width: v.value > 0 ? `max(8px, ${v.value / (r ?? d) * 100}%)` : 0, background: tt2 } }), v.icon && (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-icon", "aria-hidden": "true", children: v.icon }), (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-label", children: v.label }), (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-value", children: [(0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }), v.note && (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-note", children: [" ", (0, import_jsx_runtime10.jsx)("bdi", { children: v.note })] })] })] }, L2)) }) : (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [(0, import_jsx_runtime10.jsxs)("svg", { ref: s, viewBox: `0 -20 ${l2} 160`, role: "img", "aria-label": `${e2}: ${t.map((v) => `${v.label} ${v.valueLabel ?? n(v.value)}`).join(", ")}`, children: [b.ticks(3).map((v) => (0, import_jsx_runtime10.jsx)("line", { x1: 0, x2: l2, y1: b(v), y2: b(v), stroke: v === 0 ? "var(--ds-ink-2)" : "var(--ds-hairline)" }, v)), t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("g", { children: [(0, import_jsx_runtime10.jsx)(Qt, { x: m(L2), y: Math.min(b(0), b(v.value)), width: m.bandwidth(), height: Math.abs(b(v.value) - b(0)), fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)" }), (0, import_jsx_runtime10.jsx)("text", { x: m(L2) + m.bandwidth() / 2, y: b(v.value) + (v.value < 0 ? 16 : -6), textAnchor: "middle", fill: "var(--ds-ink-2)", fontSize: 13, children: v.valueLabel ?? n(v.value) })] }, L2))] }), (0, import_jsx_runtime10.jsx)("div", { className: "file-bar-labels", children: t.map((v, L2) => (0, import_jsx_runtime10.jsx)("span", { children: v.label }, L2)) })] })] });
  }
  function oi({ children: e2 }) {
    return (0, import_jsx_runtime11.jsx)("div", { ...V(), className: "file-photo-cards", children: e2 });
  }
  function ii({ name: e2, detail: t, icon: n, photo: r, checked: o = false, open: i, onOpenChange: a, children: s }) {
    let [l2, c] = (0, import_react19.useState)(false), u = import_react19.Children.count(s) > 0, d = (f2) => {
      c(f2), a?.(f2);
    }, p = (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-photo", children: [(0, import_jsx_runtime11.jsx)(Io, { icon: n }), r?.src && (0, import_jsx_runtime11.jsx)("img", { src: r.src, alt: r.alt, style: K(r), loading: "lazy" }), o && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-check file-photo-card-check", role: "checkbox", "aria-checked": true, "aria-readonly": "true", "aria-label": e2 })] }), (0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-text", children: [(0, import_jsx_runtime11.jsx)("span", { className: "file-strong", children: e2 }), t && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-detail", children: t })] })] });
    return (0, import_jsx_runtime11.jsxs)("div", { ...V("loop"), className: "file-photo-card", children: [u ? (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "file-photo-card-open", "aria-haspopup": "dialog", onClick: () => d(true), children: p }) : p, u && (i ?? l2) && (0, import_jsx_runtime11.jsx)(ws, { name: e2, detail: t, photo: r, onClose: () => d(false), children: s })] });
  }
  function ws({ name: e2, detail: t, photo: n, onClose: r, children: o }) {
    let i = (0, import_react19.useRef)(null), a = wt(i, true), s = () => a(r);
    return (0, import_jsx_runtime11.jsxs)("dialog", { ref: i, className: "file-drawer", "aria-label": e2, tabIndex: -1, onCancel: (l2) => {
      l2.preventDefault(), s();
    }, onClick: (l2) => {
      if (l2.target !== l2.currentTarget) return;
      let c = l2.currentTarget.getBoundingClientRect();
      (l2.clientX < c.left || l2.clientX > c.right || l2.clientY < c.top || l2.clientY > c.bottom) && s();
    }, children: [(0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-header", children: (0, import_jsx_runtime11.jsx)(Je2, { onClick: s }) }), n?.src && (0, import_jsx_runtime11.jsx)("img", { className: "file-drawer-photo", src: n.src, alt: n.alt, style: K(n) }), (0, import_jsx_runtime11.jsxs)("hgroup", { className: "file-drawer-title", children: [(0, import_jsx_runtime11.jsx)("h2", { className: "file-group-heading", children: e2 }), t && (0, import_jsx_runtime11.jsx)("p", { className: "file-secondary", children: t })] }), (0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-body", children: o })] });
  }
  var Eu = "M0.42 3.09L1.61 2.89L0.48 2.69L1.62 2.43L0.99 2.17L1.97 2.13L1.43 1.9L2.46 1.86L2.15 1.73L2.75 1.64L2.37 1.39L3.35 0.96L2.98 0.79L8.51 0.11L26.87 0.15L26.4 0.56L27.63 0.18L31.8 0.62L38.9 0.13L45.68 0.81L47.76 0.4L55.48 0.77L56.29 1.18L55.58 1.23L58.14 1.65L59.81 1.57L60.9 0.86L60.75 1.02L60.99 1.16L60.77 1.29L60.96 1.36L60.12 1.53L61 1.98L60.66 2.11L60.78 2.4L60.62 2.54L60.91 2.62L60.59 2.74L60.77 2.86L60.64 3.13L60.21 3.27L60.83 4.03L60.31 4.49L60.77 4.95L60.3 5.23L60.56 5.37L60.37 5.65L60.88 5.7L60.33 5.9L60.73 6.04L60.24 6.22L60.41 6.56L53.72 6.69L51.56 7.12L53.3 7.17L53.68 7.37L52.95 7.49L43.88 7.49L43.34 7.17L44.31 7.17L44.04 6.91L36.19 6.62L21.85 7.21L21.55 6.53L20.27 6.65L21.36 6.91L19.71 7.23L16.12 7.16L16.75 7.45L16.16 7.64L16.78 7.65L15.91 7.79L6.54 7.78L2.19 7.22L2.59 6.92L1.52 6.51L1.67 6.34L1.46 6.11L1.89 6.11L1.25 5.8L1.75 5.46L1.07 5.17L1.42 5.03L1.18 4.66L1.6 4.6L0.78 4.06L1.65 3.81L0.57 3.8L1.45 3.75L1.26 3.62L1.67 3.27L1.31 3.25L1.96 3.02L0.68 3.51ZM4.51 7.91L5.27 7.67ZM11.88 7.73L12.5 7.71ZM18.52 7.52L19.25 7.58ZM48.59 7.44L49.2 7.51ZM56.71 7.35L57.69 7.39ZM46.44 7.35L47.22 7.29ZM42.12 7.21L42.92 7.23ZM40.43 7.11L41.23 7.11ZM44.47 7.25L44.94 7.28ZM19.76 7.21L20.66 7.19ZM54.52 7.24L55.14 7.2ZM46.78 7.12L49.14 7.11ZM25.38 7L25.99 7.05ZM40.06 7.06L40.64 6.92ZM17.92 6.98L18.45 6.98ZM31.56 6.87L32.37 6.87ZM51.56 6.74L53.26 6.67ZM59.1 6.78L59.62 6.72ZM21.76 6.42L22.95 6.75ZM16.15 6.52L16.67 6.42ZM17.54 6.49L18.05 6.51ZM0.81 3.97L1.43 3.86ZM58.65 2.16L59.99 2.16ZM0 2.15L0.9 2.03ZM57.21 1.79L57.78 2.15L58.45 1.72ZM0.39 1.96L0.96 1.94ZM59.2 1.89L60.35 1.77ZM55.93 1.38L57.07 1.33ZM59.1 1.38L59.57 1.39ZM57.17 1.29L58.35 1.28ZM59.18 1.23L59.86 1.17ZM55.19 1.1L55.75 1.02ZM53.92 1.05L54.38 1.08ZM2.03 0.84L2.99 0.9ZM59.36 1.02L59.87 1.09ZM56.26 0.83L56.73 0.76ZM46.89 0.54L47.4 0.59ZM48.54 0.56L51.82 0.61ZM28.76 0.57L29.23 0.53ZM30.84 0.35L32.27 0.45ZM32.23 0.33L33.89 0.31ZM39.33 0.17L40.33 0.19Z";
  var Au = "0 0 61 8";
  var ks = "http://www.w3.org/2000/svg";
  var Ls = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Du(e2) {
    let t = [];
    for (let n of e2.filter((r) => r.width > 0 && r.height > 0).sort((r, o) => r.top - o.top || r.left - o.left)) {
      let r = n.top + n.height / 2, o = t.find((s) => r > s.top && r < s.top + s.height);
      if (!o) {
        t.push({ ...n });
        continue;
      }
      let i = Math.max(o.left + o.width, n.left + n.width), a = Math.max(o.top + o.height, n.top + n.height);
      o.left = Math.min(o.left, n.left), o.top = Math.min(o.top, n.top), o.width = i - o.left, o.height = a - o.top, o.size = Math.max(o.size, n.size);
    }
    return t;
  }
  function Iu(e2, t, n) {
    if (n.length === 0) return "loop";
    if (e2 === "stroke" || e2 === "loop") return e2;
    let r = n[n.length - 1];
    return n.length <= 3 && t.height <= r.top + r.height - n[0].top + 48 ? "stroke" : "loop";
  }
  function Fu(e2) {
    let t = Math.round(Math.max(160, Math.min(550, 1400 / e2)));
    return Array.from({ length: e2 }, (n, r) => ({ ms: t, wait: Math.round(r * t * 0.9) }));
  }
  function Vu(e2, t, n, r, o, i) {
    let a = n - e2 - 2 * o, s = r - t - 2 * o, l2 = Math.PI / 2 * o, c = (d, p, f2, g) => {
      let b = f2 + g / l2 * (Math.PI / 2);
      return [d + o * Math.cos(b), p + o * Math.sin(b), Math.cos(b), Math.sin(b)];
    }, u = i;
    return u < a ? [e2 + o + u, t, 0, -1] : (u -= a, u < l2 ? c(n - o, t + o, -Math.PI / 2, u) : (u -= l2, u < s ? [n, t + o + u, 1, 0] : (u -= s, u < l2 ? c(n - o, r - o, 0, u) : (u -= l2, u < a ? [n - o - u, r, 0, 1] : (u -= a, u < l2 ? c(e2 + o, r - o, Math.PI / 2, u) : (u -= l2, u < s ? [e2, r - o - u, -1, 0] : c(e2 + o, t + o, Math.PI, u - s)))))));
  }
  var te2 = (e2) => Math.round(e2 * 10) / 10;
  function Hu(e2, t) {
    let r = 7 + e2 + 3, o = 7 + t + 3, i = Math.min(18, (r - 4) / 4, (o - 4) / 4), a = r - 4 - 2 * i, s = 2 * (a + o - 4 - 2 * i) + 2 * Math.PI * i, l2 = a * 0.22, c = a * 0.42, u = Math.round(Math.max(24, Math.min(160, (s + c) / 8))), d = [];
    for (let f2 = 0; f2 <= u; f2++) {
      let g = (s + c) * f2 / u, [b, m, v, L2] = Vu(4, 4, r, o, i, (l2 + g) % s), M2 = (g < s ? -1 + 4.7 * (g / s) : 3.7 + 3.2 * ((g - s) / c)) + 0.7 * Math.sin(g / 23 + e2) + 0.4 * Math.sin(g / 9 + t);
      d.push([b + v * M2, m + L2 * M2]);
    }
    let p = `M${te2(d[0][0])} ${te2(d[0][1])}`;
    for (let f2 = 0; f2 < d.length - 1; f2++) {
      let g = d[Math.max(0, f2 - 1)], b = d[f2], m = d[f2 + 1], v = d[Math.min(d.length - 1, f2 + 2)];
      p += `C${te2(b[0] + (m[0] - g[0]) / 6)} ${te2(b[1] + (m[1] - g[1]) / 6)} ${te2(m[0] - (v[0] - b[0]) / 6)} ${te2(m[1] - (v[1] - b[1]) / 6)} ${te2(m[0])} ${te2(m[1])}`;
    }
    return p;
  }
  function Bu(e2, t) {
    return Math.round(Math.max(600, Math.min(1100, 400 + (e2 + t) * 0.96)));
  }
  function _u(e2) {
    for (let t of e2.querySelectorAll("[data-live-mark-text]")) if (t.closest("[data-live-id]") === e2) return t;
    return e2;
  }
  function zu(e2) {
    let t = [], n = e2.closest("dialog"), r = document.createTreeWalker(e2, NodeFilter.SHOW_TEXT), o = document.createRange();
    for (let i = r.nextNode(); i; i = r.nextNode()) {
      let a = i.parentElement;
      if (a.closest(".file-visually-hidden") || a.closest("dialog") !== n) continue;
      let s = parseFloat(getComputedStyle(a).fontSize);
      o.selectNodeContents(i);
      for (let l2 of o.getClientRects()) t.push({ left: l2.left, top: l2.top, width: l2.width, height: l2.height, size: s });
    }
    return t;
  }
  function Ms(e2) {
    for (let n of e2.children) if (n.hasAttribute("data-live-marks")) return n;
    let t = document.createElement("div");
    return t.setAttribute("data-live-marks", ""), t.setAttribute("aria-hidden", "true"), e2.appendChild(t);
  }
  function Ss(e2, t, n, r, o, i, a) {
    let s = document.createElementNS(ks, "svg");
    s.setAttribute("data-live-drawn", e2), s.setAttribute("data-live-for", t), s.setAttribute("viewBox", r), s.setAttribute("preserveAspectRatio", "none"), s.style.cssText = `left:${te2(n.left)}px;top:${te2(n.top)}px;width:${te2(n.width)}px;height:${te2(n.height)}px;--file-live-mark-ms:${i}ms;--file-live-mark-wait:${a}ms`;
    let l2 = document.createElementNS(ks, "path");
    return l2.setAttribute("d", o), e2 === "loop" && l2.setAttribute("pathLength", "1"), s.appendChild(l2), s;
  }
  function qu(e2, t) {
    let n = () => {
      o.disconnect(), clearTimeout(i);
    }, r = () => {
      n(), t();
    }, o = new IntersectionObserver((a) => a.some((s) => s.intersectionRatio >= 0.5) && r(), { threshold: 0.5 }), i = setTimeout(r, 700);
    return o.observe(e2), n;
  }
  var nr = class {
    drawn = /* @__PURE__ */ new Map();
    point(t, n, r) {
      let o = this.drawn.get(t);
      if (o?.id === n && o.element === r) {
        o.nodes.length > 0 && this.stay(t, o);
        return;
      }
      o && this.release(o, 200);
      let i = { id: n, element: r, nodes: [], drawMs: 0, stop: () => {
      } };
      this.drawn.set(t, i), i.stop = qu(r, () => this.draw(t, i));
    }
    check() {
      for (let [t, n] of this.drawn) {
        if (!n.place) continue;
        let r = n.element.isConnected ? this.place(n.element) : void 0;
        r && Math.abs(r.left - n.place.left) < 1 && Math.abs(r.top - n.place.top) < 1 && Math.abs(r.width - n.place.width) < 1 && Math.abs(r.height - n.place.height) < 1 || (this.drawn.delete(t), this.release(n, 200));
      }
    }
    area(t) {
      return t.closest("dialog") ?? document.body;
    }
    within(t, n) {
      let r = Ms(this.area(t)).getBoundingClientRect();
      return { left: n.left - r.left, top: n.top - r.top, width: n.width, height: n.height };
    }
    place(t) {
      return this.within(t, t.getBoundingClientRect());
    }
    draw(t, n) {
      if (!n.element.isConnected) {
        this.drawn.delete(t);
        return;
      }
      let r = Ms(this.area(n.element)), o = this.place(n.element), i = Du(zu(_u(n.element)));
      if (Iu(n.element.getAttribute("data-live-mark"), o, i) === "stroke") {
        let a = Fu(i.length);
        if (i.forEach((s, l2) => {
          let c = this.within(n.element, s), u = { left: c.left - 0.18 * s.size, top: c.top + c.height - (0.13 + 0.42) * s.size, width: c.width + 2 * 0.18 * s.size, height: 0.42 * s.size };
          n.nodes.push(Ss("stroke", n.id, u, Au, Eu, a[l2].ms, a[l2].wait));
        }), n.drawMs = a[a.length - 1].wait + a[a.length - 1].ms, getComputedStyle(n.element).direction === "rtl") for (let s of n.nodes) s.setAttribute("data-rtl", "");
      } else {
        let s = Math.max(o.left, 10), l2 = Math.min(o.left + o.width, this.area(n.element).clientWidth - 10) - s, c = { left: s - 7, top: o.top - 7, width: l2 + 14, height: o.height + 14 };
        n.drawMs = Bu(l2, o.height), n.nodes.push(Ss("loop", n.id, c, `0 0 ${te2(c.width)} ${te2(c.height)}`, Hu(l2, o.height), n.drawMs, 0));
      }
      Ls() && (n.drawMs = 0), n.place = o;
      for (let a of n.nodes) r.appendChild(a);
      r.getBoundingClientRect();
      for (let a of n.nodes) a.setAttribute("data-phase", "shown");
      this.stay(t, n);
    }
    stay(t, n) {
      clearTimeout(n.hold), n.hold = setTimeout(() => {
        this.drawn.get(t) === n && this.drawn.delete(t), this.release(n, 400);
      }, n.drawMs + 1100);
    }
    release(t, n) {
      t.stop(), clearTimeout(t.hold);
      for (let r of t.nodes) {
        if (Ls()) {
          r.remove();
          continue;
        }
        r.style.setProperty("--file-live-mark-fade", `${n}ms`), r.setAttribute("data-phase", "leaving"), setTimeout(() => r.remove(), n);
      }
    }
  };
  var Uu = 30;
  var ju = 500;
  var Zu = 250;
  var Ku = 5;
  var Gu = 360;
  var Yu = 200;
  var Xu = 2e3;
  var Ju = 280;
  var Qu = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  var rr = () => [...document.querySelectorAll("[data-live-id]")];
  var ai = () => [...document.querySelectorAll("[data-live-reveal]")];
  var Ns = [];
  var ed = /* @__PURE__ */ new Set(["PhotoCard"]);
  var Cs = 16;
  function td(e2, t) {
    let n = e2.getBoundingClientRect(), r = e2.querySelector(".file-drawer-header")?.getBoundingClientRect().bottom ?? n.top, o = n.bottom - (parseFloat(getComputedStyle(e2).scrollPaddingBottom) || 0), i = t.getBoundingClientRect(), a = o - r - i.height, s = a > 2 * Cs ? a / 2 : Cs, l2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e2.scrollTo({ top: e2.scrollTop + i.top - r - s, behavior: l2 ? "auto" : "smooth" });
  }
  function sn(e2, t) {
    let n = e2.nodes;
    return t.op === "update" ? n[t.id] !== void 0 : t.op === "add" ? !t.parent || n[t.parent] !== void 0 : true;
  }
  var si = class {
    constructor(t) {
      this.runtime = t;
    }
    base = Pi();
    data = this.base;
    seq = null;
    own = [];
    sending = Promise.resolve();
    reading = false;
    pending = [];
    started = false;
    listeners = /* @__PURE__ */ new Set();
    marks = new nr();
    open = null;
    details = /* @__PURE__ */ new Set();
    entering = /* @__PURE__ */ new Map();
    gliding = /* @__PURE__ */ new WeakMap();
    enterSlot = 0;
    itemOf = /* @__PURE__ */ new WeakMap();
    lists = /* @__PURE__ */ new Map();
    subscribe = (t) => (this.listeners.add(t), () => {
      this.listeners.delete(t);
    });
    getData = () => this.data;
    getOpen = () => this.open;
    setOpen(t) {
      this.open !== t && (this.open = t, this.emit());
    }
    holdDetail(t) {
      return this.details.add(t), () => {
        this.details.delete(t);
      };
    }
    drawerOf(t) {
      let n = this.data.nodes;
      for (let r = t; r !== void 0; r = Object.keys(n).find((o) => n[o].children.includes(r))) {
        let o = n[r];
        if (o && o.children.length > 0 && (ed.has(o.type) || this.details.has(r))) return r;
      }
      return null;
    }
    start() {
      if (this.started || typeof window > "u") return;
      this.started = true;
      let t = this.runtime()?.live;
      t?.subscribe((r) => this.receive(r));
      let n = this.read();
      n && t?.hold?.(n);
    }
    item(t) {
      let n = this.data.nodes[t];
      if (n?.type !== Ft) return;
      let r = this.itemOf.get(n);
      return r || (r = { ...n.props, id: t }, this.itemOf.set(n, r)), r;
    }
    items(t) {
      let n = this.data.nodes[t];
      if (n?.type !== It) return Ns;
      let r = n.children.map((a) => this.data.nodes[a]), o = this.lists.get(t);
      if (o?.collection === n && r.every((a, s) => a === o.nodes[s])) return o.items;
      let i = n.children.map((a) => this.item(a));
      return this.lists.set(t, { collection: n, nodes: r, items: i }), i;
    }
    emit() {
      for (let t of [...this.listeners]) t();
    }
    read() {
      let t = this.runtime();
      if (!(this.reading || !t?.request)) return this.reading = true, t.request("live.read", null).then((n) => {
        this.reading = false, n.status === "ok" && typeof n.seq == "number" && typeof n.data == "string" && (this.seq === null || n.seq > this.seq) ? this.load(n.seq, JSON.parse(n.data)) : this.drain(), n.status === "ok" && this.readBehind();
      }, () => {
        this.reading = false, this.drain();
      });
    }
    readBehind() {
      let t = this.seq, n = this.own.filter((o) => o.at !== void 0 && (t === null || o.at > t));
      if (n.length === 0) return;
      let r = n[n.length - 1];
      r.behind = (r.behind ?? 0) + 1, r.behind === 1 ? this.read() : r.behind <= Ku && setTimeout(() => {
        this.own.includes(r) && this.read();
      }, Zu * 2 ** (r.behind - 2));
    }
    load(t, n) {
      this.base = n, this.seq = t, this.show(), this.drain();
    }
    show() {
      let t = this.seq;
      t !== null && (this.own = this.own.filter((n) => n.at === void 0 || n.at > t)), this.data = this.own.reduce((n, r) => sn(n, r.op) ? Vt(n, r.op) : n, this.base);
    }
    drain() {
      let t = this.pending;
      this.pending = [];
      for (let n of t) this.apply(n);
      this.emit();
    }
    inStep(t) {
      return this.seq !== null && t.seq === this.seq + 1;
    }
    apply(t) {
      this.inStep(t) && (sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.seq = t.seq, this.show());
    }
    change(t) {
      let n = new Map(rr().map((o) => [o, o.getBoundingClientRect()])), r = new Set(ai());
      t(), this.emit(), requestAnimationFrame(() => this.settle(n, r));
    }
    write(t) {
      sn(this.data, t) && this.change(() => {
        this.base = Vt(this.base, t), this.show();
      });
    }
    edit(t) {
      let n = this.runtime();
      if (!n?.request) return this.write(t);
      if (!sn(this.data, t)) return;
      let r = { op: t };
      this.change(() => {
        this.own.push(r), this.show();
      });
      let o = async () => {
        for (; ; ) {
          let i = await n.request("live.write", { op: t }).catch(() => ({ status: "unknown" }));
          if (i.status !== "rate_limited") return i;
          await new Promise((a) => setTimeout(a, Math.max(i.retryAfterMs ?? 0, ju)));
        }
      };
      this.sending = this.sending.then(o).then((i) => this.answer(r, i)).catch((i) => {
        console.error(i), this.own = this.own.filter((a) => a !== r), this.show(), this.read();
      });
    }
    answer(t, n) {
      if (this.own.includes(t)) {
        if (n.status === "local") return this.own = this.own.filter((r) => r !== t), this.change(() => {
          sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.show();
        });
        if (n.status === "ok" && typeof n.seq == "number") return n.applied ? t.at = n.seq : this.own = this.own.filter((r) => r !== t), n.applied && !this.reading && this.inStep({ seq: n.seq }) ? this.change(() => this.apply({ seq: n.seq, op: t.op })) : ((this.seq === null || n.seq > this.seq) && this.read(), this.change(() => this.show()));
        this.own = this.own.filter((r) => r !== t), this.change(() => this.show()), n.status === "unknown" && this.read();
      }
    }
    receive(t) {
      if (t.kind === "resync") this.read();
      else if (t.kind === "op") {
        if (this.seq !== null && t.seq <= this.seq) return;
        if (this.reading || !this.inStep(t)) {
          this.pending.push(t), this.read();
          return;
        }
        let n = this.data.nodes, r = new Map(rr().map((i) => [i, i.getBoundingClientRect()])), o = new Set(ai());
        this.apply(t), t.op.op === "add" && !(t.op.id in n) && this.entering.set(t.op.id, this.nextEnter()), this.emit(), requestAnimationFrame(() => this.settle(r, o));
      } else this.setOpen(this.drawerOf(t.id)), this.focus(t, Uu);
    }
    nextEnter() {
      let t = performance.now();
      return this.enterSlot = Math.min(Math.max(t, this.enterSlot + Yu), t + Xu), this.enterSlot - t;
    }
    settle(t, n) {
      let r = rr();
      for (let s of r) this.gliding.get(s)?.cancel();
      let o = ai().filter((s) => !n.has(s));
      for (let s of o) {
        let l2 = r.find((c) => s.contains(c) && this.entering.has(c.getAttribute("data-live-id")));
        this.enter(s, l2 ? this.entering.get(l2.getAttribute("data-live-id")) : this.nextEnter());
      }
      let i = new Map(r.map((s) => [s, s.getBoundingClientRect()])), a = /* @__PURE__ */ new Map();
      for (let s of r) {
        let l2 = t.get(s), c = this.entering.get(s.getAttribute("data-live-id"));
        if (!l2) {
          c !== void 0 && !o.some((b) => b.contains(s)) && this.enter(s, c);
          continue;
        }
        let u = i.get(s), d = { x: l2.left - u.left, y: l2.top - u.top };
        a.set(s, d);
        let p = s.parentElement?.closest("[data-live-id]"), f2 = (p && a.get(p)) ?? { x: 0, y: 0 }, g = { x: d.x - f2.x, y: d.y - f2.y };
        Math.abs(g.x) < 1 && Math.abs(g.y) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches || this.gliding.set(s, s.animate([{ transform: `translate(${g.x}px, ${g.y}px)` }, { transform: "none" }], { duration: Ju, easing: Qu }));
      }
      this.entering.clear(), this.marks.check();
    }
    enter(t, n) {
      t.style.setProperty("--file-live-enter-delay", `${Math.round(n)}ms`), t.setAttribute("data-live-enter", ""), setTimeout(() => this.endEnter(t), n + Gu);
    }
    endEnter(t) {
      t.removeAttribute("data-live-enter"), t.style.removeProperty("--file-live-enter-delay");
    }
    focus(t, n) {
      let r = rr().find((i) => i.getAttribute("data-live-id") === t.id);
      if (!r) {
        n > 0 && requestAnimationFrame(() => this.focus(t, n - 1));
        return;
      }
      if (this.open === t.id) return;
      let o = r.closest("dialog");
      o ? td(o, r) : this.runtime()?.live?.reveal(t.request, r);
      for (let i = r; i; i = i.parentElement?.closest("[data-live-id]")) this.endEnter(i), this.gliding.get(i)?.cancel();
      this.marks.point(t.actor, t.id, r);
    }
  };
  var X2 = new si(() => window.instinctFile);
  function ln(e2, t) {
    return X2.start(), (0, import_react20.useSyncExternalStore)(X2.subscribe, e2, () => t);
  }
  function ir() {
    return ln(X2.getOpen, null);
  }
  function St(e2) {
    return ln(() => X2.getData().nodes[e2], void 0);
  }
  function li(e2) {
    return ln(() => X2.items(e2), Ns);
  }
  var or = "owner";
  var od = () => `item-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  function ci(e2) {
    return { add(t, n) {
      X2.getData().nodes[e2] || X2.write({ actor: or, op: "add", id: e2, type: It });
      let r = od();
      return X2.edit({ actor: or, op: "add", id: r, parent: e2, after: n, type: Ft, props: t }), r;
    }, update(t, n) {
      X2.edit({ actor: or, op: "update", id: t, props: n });
    }, remove(t) {
      X2.edit({ actor: or, op: "remove", id: t });
    } };
  }
  function Oe2(e2) {
    return typeof e2 == "string" ? e2 : "";
  }
  function ad({ props: e2, children: t }) {
    let n = (0, import_react6.useContext)(vt), r = ir() === n;
    return (0, import_jsx_runtime12.jsx)(ii, { ...e2, open: r, onOpenChange: (o) => X2.setOpen(o ? n : null), children: t });
  }
  var Ps = { Region: (e2, t) => (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: t }), Group: (e2, t) => (0, import_jsx_runtime12.jsx)(Vo, { ...e2, children: t }), Rows: (e2, t) => (0, import_jsx_runtime12.jsx)(Ho, { ...e2, children: t }), PhotoCards: (e2, t) => (0, import_jsx_runtime12.jsx)(oi, { children: t }), Text: (e2, t) => (0, import_jsx_runtime12.jsx)(_o, { children: t }), Header: (e2) => (0, import_jsx_runtime12.jsx)(Fo, { ...e2 }), Row: (e2) => (0, import_jsx_runtime12.jsx)(Bo, { ...e2 }), PhotoCard: (e2, t) => (0, import_jsx_runtime12.jsx)(ad, { props: e2, children: t }), Facts: (e2) => (0, import_jsx_runtime12.jsx)(et2, { ...e2 }), Heading: (e2) => (0, import_jsx_runtime12.jsx)(zo, { sub: typeof e2.sub == "string" ? e2.sub : void 0, children: Oe2(e2.text) }), Paragraph: (e2) => (0, import_jsx_runtime12.jsx)(qo, { children: Oe2(e2.text) }), Bullets: (e2) => (0, import_jsx_runtime12.jsx)(Wo, { ...e2 }), KeySentence: (e2) => (0, import_jsx_runtime12.jsx)(Uo, { children: Oe2(e2.text) }), Callout: (e2) => (0, import_jsx_runtime12.jsx)(Go, { title: Oe2(e2.title), tone: e2.tone, children: Oe2(e2.text) }), NumberedList: (e2) => (0, import_jsx_runtime12.jsx)(Yo, { ...e2 }), Table: (e2) => (0, import_jsx_runtime12.jsx)(Xo, { ...e2 }), Caption: (e2) => (0, import_jsx_runtime12.jsx)(Zo, { children: Oe2(e2.text) }), Rule: () => (0, import_jsx_runtime12.jsx)(Ko, {}), Closing: (e2) => (0, import_jsx_runtime12.jsx)(Jo, { children: Oe2(e2.text) }), Figure: (e2) => (0, import_jsx_runtime12.jsx)(jo, { ...e2 }), Photos: (e2) => (0, import_jsx_runtime12.jsx)(on, { ...e2 }), BarChart: (e2) => (0, import_jsx_runtime12.jsx)(ri, { ...e2 }), ButtonLink: (e2) => (0, import_jsx_runtime12.jsx)(Eo, { ...e2, children: Oe2(e2.label) }) };
  var Rs = /* @__PURE__ */ new Set();
  function Ts(e2, t) {
    let n = `${e2}:${t}`;
    Rs.has(n) || (Rs.add(n), console.warn(`Live node "${e2}" ${t}`));
  }
  var ui = class extends import_react5.Component {
    state = { failed: false };
    static getDerivedStateFromError() {
      return { failed: true };
    }
    componentDidCatch(t) {
      Ts(this.props.id, `could not render as ${this.props.node.type}: ${t.message}`);
    }
    componentDidUpdate(t) {
      this.state.failed && t.node !== this.props.node && this.setState({ failed: false });
    }
    render() {
      return this.state.failed ? null : this.props.children;
    }
  };
  var $s = (0, import_react5.memo)(function({ id: t }) {
    let n = St(t);
    if (!n || n.type === It || n.type === Ft) return null;
    let r = Ps[n.type];
    if (!r) return Ts(t, `has unknown type "${n.type}"; this File's kit cannot render it`), null;
    let o = n.children.map((i) => (0, import_jsx_runtime13.jsx)($s, { id: i }, i));
    return (0, import_jsx_runtime13.jsx)(ui, { id: t, node: n, children: (0, import_jsx_runtime13.jsx)(vt.Provider, { value: t, children: r(n.props, o) }) });
  });
  var vd = { label: "Let\u2019s buy this", request: "I want this product. Check the current offer and prepare checkout for the selected variant. Resolve only essential missing choices in our conversation.", kind: "checkout" };
  function nt2(e2, t) {
    let n = R2(), r = Dt(), o = mr(), i = (0, import_react23.useRef)(false), [a, s] = (0, import_react23.useState)(null), [l2, c] = (0, import_react23.useState)([]), u = t.photos[0], d = { type: "shopping.action", action: vd, product: { number: e2.number, title: e2.title, brand: e2.brand ?? null, meta: e2.meta ?? null, price: t.price ?? null, merchant: t.merchant ?? null, selection: t.selection ?? null, variant: t.variant ? { title: t.options.map((L2) => t.chosen[L2.name]).join(" / "), price: t.variant.price ?? null, listPrice: t.variant.listPrice ?? null, available: t.variant.available ?? null } : null, photo: u ? { src: u.src.startsWith("data:") ? null : u.src, alt: u.alt } : null } }, p = JSON.stringify(d), f2 = a === p, g = l2.includes(p), b = f2 && ["forbidden", "invalid", "conflict", "unavailable"].includes(o.status), m = async () => {
      if (!(i.current || o.canRetry || g || b)) {
        i.current = true, s(p);
        try {
          (await o.wakeAgent({ content: d })).status === "accepted" && c(($) => [...$, p]);
        } finally {
          i.current = false;
        }
      }
    }, v = async () => {
      (await o.retry()).status === "accepted" && a && c(($) => [...$, a]);
    };
    return { available: r.isOwnerUser && e2.merchant !== void 0, soldOut: t.variant?.available === false, sent: g, sending: f2 && o.busy, disabled: o.busy || o.canRetry || o.retryAfterMs > 0 || g || b, send: m, canRetry: o.canRetry, retryDisabled: o.busy || o.retryAfterMs > 0, retry: v, message: a && !["sending", "accepted"].includes(o.status) ? `${n.buy}: ${o.message}` : "" };
  }
  function bd() {
    return (0, import_jsx_runtime16.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: (0, import_jsx_runtime16.jsx)("path", { d: "M20.5 12C20.5 9.76676 19.686 8.06004 18.2871 6.89355C16.8661 5.70886 14.7409 5 12 5C9.25912 5 7.13392 5.70886 5.71288 6.89355C4.31396 8.06004 3.49999 9.76677 3.49999 12C3.49999 12.4778 3.67754 13.2204 3.91698 13.9678C4.14619 14.6832 4.39417 15.2886 4.45995 15.4463C4.47153 15.474 4.45918 15.4447 4.47753 15.4883L4.51269 15.5781L4.55273 15.6973C4.71413 16.2258 4.88032 17.3955 4.10253 18.9609C4.45806 18.9447 4.80995 18.8667 5.14062 18.752C5.48117 18.6338 5.77064 18.4882 5.9746 18.3721C6.07544 18.3146 6.15337 18.2661 6.20312 18.2334C6.22792 18.2171 6.2459 18.2042 6.25585 18.1973C6.25889 18.1952 6.26114 18.1935 6.26269 18.1924C6.57078 17.9671 6.98047 17.9376 7.31835 18.1152C8.64944 18.8149 10.295 19 12 19C14.7409 19 16.8661 18.2911 18.2871 17.1064C19.686 15.94 20.5 14.2332 20.5 12ZM22.5 12C22.5 14.7665 21.4668 17.06 19.5674 18.6436C17.6898 20.2087 15.0646 21 12 21C10.3808 21 8.55858 20.8483 6.91699 20.1357C6.63773 20.2919 6.25326 20.4829 5.79589 20.6416C4.84476 20.9715 3.45924 21.2047 2.07226 20.5479C1.80018 20.419 1.59992 20.1742 1.52831 19.8818C1.45679 19.5894 1.52128 19.28 1.70312 19.04C2.39144 18.1322 2.60883 17.4279 2.66894 16.9775C2.72939 16.5244 2.63731 16.2736 2.63476 16.2666L2.63378 16.2646C2.63187 16.2601 2.63059 16.2546 2.62695 16.2461C2.62373 16.2386 2.61901 16.2282 2.61425 16.2168L2.61327 16.2158C2.53665 16.0321 2.2661 15.369 2.01269 14.5781C1.76944 13.8189 1.49999 12.8165 1.49999 12C1.49999 9.23347 2.5332 6.93995 4.43261 5.35645C6.31017 3.79128 8.93544 3 12 3C15.0646 3 17.6898 3.79129 19.5674 5.35645C21.4668 6.93996 22.5 9.23348 22.5 12Z" }) });
  }
  function yd(e2) {
    return { idle: { icon: (0, import_jsx_runtime16.jsx)(bd, {}), label: e2.buy, shortLabel: e2.buyShort, variant: "active" }, sending: { icon: (0, import_jsx_runtime16.jsx)(ns, { className: "file-spin", size: 16 }), label: e2.sending, variant: "disabled" }, sent: { icon: (0, import_jsx_runtime16.jsx)(Yn, { size: 16 }), label: e2.sentToInstinct, shortLabel: e2.sent, variant: "disabled" } };
  }
  function Ee2({ state: e2 }) {
    let t = R2(), n = (0, import_react23.useMemo)(() => yd(t), [t]);
    return e2.available ? (0, import_jsx_runtime16.jsxs)("div", { className: "file-product-actions", children: [e2.soldOut ? (0, import_jsx_runtime16.jsx)(ne2, { className: "file-product-action", pill: true, "data-kind": "checkout", disabled: true, children: t.soldOut }) : (0, import_jsx_runtime16.jsx)(ne2, { className: "file-product-action", variant: "primary", pill: true, "data-kind": "checkout", "data-sent": e2.sent, disabled: e2.disabled, onClick: () => {
      e2.send();
    }, states: n, state: e2.sending ? "sending" : e2.sent ? "sent" : "idle" }), e2.message && (0, import_jsx_runtime16.jsxs)("p", { className: "file-caption", role: "status", children: [e2.message, e2.canRetry && (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [" ", (0, import_jsx_runtime16.jsx)("button", { type: "button", disabled: e2.retryDisabled, onClick: () => {
      e2.retry();
    }, children: t.retry })] })] }), (0, import_jsx_runtime16.jsx)("p", { className: "file-visually-hidden", role: "status", children: e2.sent ? t.sentToInstinct : "" })] }) : null;
  }
  var Es = (e2, t) => Object.entries(t).every(([n, r]) => e2.options[n] === r);
  function Is(e2, t = String) {
    let n = e2.filter((r) => r !== void 0);
    return n.length > 0 && n.every((r) => t(r) === t(n[0])) ? n[0] : void 0;
  }
  var kd = (e2) => e2.map((t) => t.src).join(" ");
  var As = (e2) => Is(e2.map((t) => t.photos?.length ? t.photos : void 0), kd);
  function Ld({ options: e2, swatches: t, chosen: n, unresolved: r, variants: o, variant: i }, a) {
    if (!o.some((u) => u.available !== void 0 || u.low !== void 0)) return;
    if (r.length > 0) return { text: a.chooseToCheckStock(r[0]) };
    if (!i) return;
    let s = e2.map((u) => n[u.name]), l2 = e2.filter((u) => u !== t).map((u) => n[u.name]), c = (l2.length > 0 ? l2 : s).join(", ");
    if (i.available === false) return { tone: "is-out", text: a.soldOutIn(s.join(", ")) };
    if (i.low !== void 0) return { tone: "is-low", text: a.onlyLeftIn(i.low, c) };
    if (i.available) return { tone: "is-in", text: a.inStockIn(c) };
  }
  function mi(e2, t, n) {
    let r = e2.options ?? [], o = r.length > 0 ? e2.variants ?? [] : [], i = e2.selection, a = r.find((M2) => M2.values.length > 0 && M2.values.every((T) => T.swatch)), s = r.length === 0 ? i?.options ?? {} : Object.fromEntries(r.flatMap((M2) => {
      let T = t[M2.name] ?? i?.options[M2.name] ?? (M2.values.length === 1 ? M2.values[0].value : void 0);
      return T !== void 0 && M2.values.some((j) => j.value === T) ? [[M2.name, T]] : [];
    })), l2 = r.length === 0 ? i?.unresolvedOptions ?? [] : r.filter((M2) => s[M2.name] === void 0).map((M2) => M2.name), c = o.filter((M2) => Es(M2, s)), u = r.length > 0 && l2.length === 0 ? c[0] : void 0, d = a ? s[a.name] : void 0, p = As(c) ?? (a && d !== void 0 ? As(o.filter((M2) => M2.options[a.name] === d)) : void 0) ?? e2.photos, f2 = c.filter((M2) => M2.price !== void 0), g = f2.length > 0 && f2.every((M2) => M2.price === f2[0].price) ? f2[0].price : void 0, b = g !== void 0 && f2.every((M2) => M2.listPrice === f2[0].listPrice) ? f2[0].listPrice : void 0, m = (M2, T) => o.filter((j) => Es(j, { ...s, [M2]: T })), v = Object.entries(t).every(([M2, T]) => i?.options[M2] === T), L2 = u?.id ?? (v ? i?.variantId : void 0), $ = Object.fromEntries(Object.entries(i?.options ?? {}).filter(([M2]) => !r.some((T) => T.name === M2)));
    return { options: r, swatches: a, swatch: d, chosen: s, unresolved: l2, variant: u, photos: p, price: g ?? e2.price, listPrice: b, merchant: e2.merchant && { name: e2.merchant.name, url: Is(c.map((M2) => M2.url)) ?? e2.merchant.url }, stock: Ld({ options: r, swatches: a, chosen: s, unresolved: l2, variants: o, variant: u }, n), soldOut: (M2, T) => {
      let j = m(M2, T);
      return j.length > 0 && j.every((O2) => O2.available === false);
    }, offered: (M2, T) => o.length === 0 || m(M2, T).length > 0, selection: r.length === 0 ? i : { ...i?.productId !== void 0 && { productId: i.productId }, ...L2 !== void 0 && { variantId: L2 }, options: { ...$, ...s }, unresolvedOptions: l2, ...i?.quantity !== void 0 && { quantity: i.quantity } } };
  }
  function hi(e2) {
    let t = R2(), [n, r] = (0, import_react25.useState)({});
    return e2.map((o) => ({ ...mi(o, n[o.number] ?? {}, t), choose: (i, a) => r((s) => ({ ...s, [o.number]: { ...s[o.number], [i]: a } })) }));
  }
  function Ae2(e2) {
    return hi([e2])[0];
  }
  function dn({ photos: e2, label: t, onOpen: n }) {
    let r = R2(), o = Te2(), i = e2.map((a, s) => (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "file-product-zoom", "aria-label": r.fullScreen(a.alt), onClick: () => n(s), children: (0, import_jsx_runtime18.jsx)("img", { src: a.src, alt: a.alt, style: K(a), loading: "lazy" }) }, a.src));
    return e2.length > 1 ? (0, import_jsx_runtime18.jsx)(Qn, { ...o, bleed: true, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: i }) : (0, import_jsx_runtime18.jsx)("div", { ...o, className: "file-photos is-single", "data-layout": "strip", role: "region", "aria-label": t, children: i });
  }
  var vi = 320;
  var js = (e2) => e2.detail || !e2.note ? "detail" : "note";
  var Rt = (e2) => e2[js(e2)] ?? "";
  var De2 = (e2) => !!(e2.photo || e2.photos.length > 0 || e2.price || e2.was || e2.store || e2.rating !== void 0 || e2.badge || e2.url);
  var Zs = (e2) => e2 && /^https?:/i.test(e2) ? tn(e2) : void 0;
  var Bs = (e2) => e2 && Ni.test(e2) ? e2 : Zs(e2);
  var oe2 = (e2) => typeof e2 == "string" && e2.trim() ? e2 : void 0;
  var _s = (e2) => typeof e2 == "number" && Number.isFinite(e2) ? e2 : void 0;
  function zs(e2, t) {
    if (typeof e2 == "string") {
      let o = Bs(e2);
      return o ? { src: o, alt: t } : void 0;
    }
    if (!e2 || typeof e2 != "object") return;
    let n = e2, r = Bs(oe2(n.src));
    if (r) return { src: r, alt: oe2(n.alt) ?? t, fit: n.fit === "contain" || n.fit === "cover" ? n.fit : void 0, position: oe2(n.position), background: oe2(n.background) };
  }
  var qs = /* @__PURE__ */ new WeakMap();
  function Rd(e2) {
    let t = qs.get(e2);
    if (t) return t;
    let n = e2, r = oe2(n.title) ?? "", o = Array.isArray(n.photos) ? n.photos.flatMap((s) => zs(s, r) ?? []) : [], i = zs(n.photo, r), a = { id: e2.id, title: r, detail: oe2(n.detail), note: oe2(n.note), done: n.done === true, photo: i, photos: o.length > 0 ? o : i ? [i] : [], price: oe2(n.price), was: oe2(n.was), store: oe2(n.store), rating: _s(n.rating), reviews: _s(n.reviews), badge: oe2(n.badge), url: oe2(n.url) };
    return qs.set(e2, a), a;
  }
  var Ks = 22;
  function fn(e2) {
    if (!e2) return;
    let t = e2.style.height || `${Ks}px`, n = e2.style.transition;
    e2.style.transition = "none", e2.style.height = "auto";
    let r = `${e2.scrollHeight}px`;
    e2.style.height = t, e2.getBoundingClientRect(), e2.style.transition = n, e2.style.height = r;
  }
  function ur(e2) {
    e2 && (e2.style.height = `${Ks}px`);
  }
  function bi(e2, t, n) {
    (0, import_react22.useEffect)(() => {
      if (!t) return;
      let r = (o) => {
        e2.current?.contains(o.target) || n();
      };
      return document.addEventListener("pointerdown", r), () => document.removeEventListener("pointerdown", r);
    });
  }
  function Td(e2) {
    let t = typeof window < "u" && !!window.instinctFile, { ready: n, isOwnerUser: r } = Dt(), o = !!St(e2), i = !t || n && r;
    return { editable: i, addable: i && (!t || o) };
  }
  function $d({ collection: e2, checks: t = false }) {
    let { editable: n, addable: r } = Td(e2), o = li(e2), i = (0, import_react22.useMemo)(() => o.map(Rd), [o]), a = (0, import_react22.useMemo)(() => ci(e2), [e2]), s = R2(), [l2, c] = (0, import_react22.useState)(null), [u, d] = (0, import_react22.useState)(false), [p, f2] = (0, import_react22.useState)(false), [g, b] = (0, import_react22.useState)(false), m = (0, import_react22.useRef)(false), v = (0, import_react22.useRef)(null), L2 = l2 ? i.findIndex((P2) => P2.id === l2.id) : -1;
    (0, import_react22.useEffect)(() => {
      l2 && !l2.lifted && !m.current && (v.current?.getBoundingClientRect(), c({ ...l2, lifted: true }));
    }, [l2]), (0, import_react22.useEffect)(() => {
      u && (v.current?.getBoundingClientRect(), f2(true));
    }, [u]), (0, import_react22.useEffect)(() => {
      l2 && L2 === -1 && (m.current = false, c(null));
    }, [l2, L2]);
    let $ = (P2) => {
      !l2 && !u && c({ id: P2, lifted: false });
    }, M2 = (P2) => {
      !l2 || m.current || (m.current = true, Od(v.current?.querySelector(`[data-live-id="${CSS.escape(l2.id)}"]`)), c({ ...l2, lifted: false }), setTimeout(() => {
        P2?.(), m.current = false, c(null);
      }, vi));
    }, T = !!l2?.lifted, j = u && p, O2 = (P2) => t ? (0, import_jsx_runtime19.jsx)(Hd, { done: !!P2.done, label: P2.title, onToggle: n ? () => a.update(P2.id, { done: P2.done ? null : true }) : void 0 }) : void 0;
    return (0, import_jsx_runtime19.jsxs)("ul", { ref: v, ...en(e2), className: "file-list", "data-checks": t ? "" : void 0, children: [i.map((P2, x2) => {
      let S = l2?.id === P2.id;
      return (0, import_jsx_runtime19.jsx)("li", { ...en(P2.id, { mark: "stroke" }), className: "file-list-row", "data-above": T && x2 < L2 || j ? "" : void 0, "data-lifted": S && T ? "" : void 0, "data-quiet-line": T && (x2 === L2 || x2 === L2 + 1) ? "" : void 0, children: S && !De2(P2) ? (0, import_jsx_runtime19.jsx)(Ws, { item: P2, check: O2(P2), lifted: T, menu: [{ label: s.listDelete, destructive: true, onSelect: () => M2(() => a.remove(P2.id)) }], onDone: (C) => M2(() => Ed(a, P2, C)) }) : (0, import_jsx_runtime19.jsx)(Ad, { item: P2, check: O2(P2), open: S, lifted: S && T, edits: n ? a : void 0, onOpen: n || De2(P2) ? () => $(P2.id) : void 0, onClose: M2 }) }, P2.id);
    }), r && (0, import_jsx_runtime19.jsx)("li", { className: "file-list-row file-list-add-row", "data-above": j ? "" : void 0, "data-quiet-line": j || T && L2 === i.length - 1 ? "" : void 0, "data-hidden": l2 ? "" : void 0, children: u ? (0, import_jsx_runtime19.jsx)(Ws, { lifted: p, onAdd: (P2) => a.add(P2), onDone: (P2) => {
      f2(false), setTimeout(() => {
        P2 && a.add(P2), d(false), b(!!P2);
      }, vi);
    } }) : (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "file-list-add", "data-returning": g ? "" : void 0, disabled: !!l2, onClick: () => d(true), children: [(0, import_jsx_runtime19.jsx)(To, { size: 16 }), (0, import_jsx_runtime19.jsx)("span", { children: s.listAdd })] }) })] });
  }
  function Od(e2) {
    if (!e2 || e2.getBoundingClientRect().top >= 0) return;
    let t = e2.nextElementSibling ?? e2, n = () => t === e2 ? e2.getBoundingClientRect().bottom : t.getBoundingClientRect().top, r = n(), o = performance.now() + vi * 2, i = () => {
      let a = n() - r;
      Math.abs(a) >= 0.5 && window.scrollBy(0, a), performance.now() < o && requestAnimationFrame(i);
    };
    requestAnimationFrame(i);
  }
  function Ed(e2, t, n) {
    if (!n) {
      e2.remove(t.id);
      return;
    }
    n.title === t.title && (n.detail ?? "") === Rt(t) || e2.update(t.id, { title: n.title, [js(t)]: n.detail ?? null });
  }
  function Gs() {
    return (0, import_jsx_runtime19.jsx)("span", { "aria-hidden": "true", className: "file-list-pillow" });
  }
  function Ws({ item: e2, check: t, lifted: n, menu: r, onAdd: o, onDone: i }) {
    let a = R2(), s = o !== void 0, [l2, c] = (0, import_react22.useState)(e2?.title ?? ""), [u, d] = (0, import_react22.useState)(e2 ? Rt(e2) : ""), p = (0, import_react22.useRef)(null), f2 = (0, import_react22.useRef)(null), g = (0, import_react22.useRef)(null), b = (0, import_react22.useRef)(false), m = (0, import_react22.useRef)(null), v = () => {
      let [O2, P2] = [l2.trim(), u.trim()];
      return O2 ? { title: O2, ...P2 ? { detail: P2 } : {} } : P2 ? { title: P2 } : null;
    }, L2 = (O2 = v()) => {
      b.current || (b.current = true, !e2 && O2 === null ? m.current = null : e2 && O2 === null ? m.current = { title: e2.title, detail: Rt(e2) } : O2 && (m.current = { title: O2.title, detail: O2.detail ?? "" }), ur(f2.current), ur(g.current), i(O2));
    };
    bi(p, true, () => L2()), (0, import_react22.useEffect)(() => {
      let O2 = f2.current;
      O2.focus(), O2.setSelectionRange(O2.value.length, O2.value.length);
    }, []), (0, import_react22.useEffect)(() => {
      n && (fn(f2.current), fn(g.current));
    }, [n]);
    let $ = (O2) => {
      if (O2.key === "Escape") O2.preventDefault(), e2 ? (c(e2.title), d(Rt(e2)), L2({ title: e2.title, detail: Rt(e2) || void 0 })) : L2(null);
      else if (O2.key === "Enter" && !O2.nativeEvent.isComposing) {
        O2.preventDefault();
        let P2 = v();
        o && P2 ? (o(P2), c(""), d(""), ur(f2.current), ur(g.current), f2.current?.focus()) : L2(P2);
      }
    }, M2 = m.current ?? { title: l2, detail: u }, T = n || !!M2.detail.trim(), j = (O2, P2, x2, S, C) => (0, import_jsx_runtime19.jsx)("textarea", { ref: O2, rows: 1, className: P2, "data-hidden": !s && !n ? "" : void 0, "aria-label": x2, placeholder: x2 === a.listItem ? a.listAdd : a.listDetail, enterKeyHint: s ? "next" : "done", value: S, onKeyDown: $, onChange: (B2) => {
      C(B2.target.value), fn(B2.target);
    } });
    return (0, import_jsx_runtime19.jsxs)("div", { ref: p, className: "file-list-editor", "data-lifted": n ? "" : void 0, "data-done": e2?.done ? "" : void 0, children: [(0, import_jsx_runtime19.jsx)(Gs, {}), t, s && (0, import_jsx_runtime19.jsxs)("span", { "aria-hidden": "true", className: "file-list-lead", "data-gone": n || m.current ? "" : void 0, children: [(0, import_jsx_runtime19.jsx)(To, { size: 16 }), (0, import_jsx_runtime19.jsx)("span", { className: "file-list-lead-check" })] }), (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-fields", children: [!s && (0, import_jsx_runtime19.jsxs)("span", { "aria-hidden": "true", className: "file-list-ghost", children: [(0, import_jsx_runtime19.jsx)("span", { className: "file-list-title", children: M2.title }), M2.detail.trim() && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-sub", children: M2.detail })] }), j(f2, "file-list-field file-list-title", a.listItem, l2, c), (0, import_jsx_runtime19.jsx)("div", { className: "file-list-detail", "data-open": T ? "" : void 0, children: (0, import_jsx_runtime19.jsx)("div", { className: "file-list-detail-inner", children: j(g, "file-list-field file-list-sub", a.listDetail, u, d) }) })] }), r && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-fades-in", children: (0, import_jsx_runtime19.jsx)(Xs, { entries: r }) })] });
  }
  function Ad({ item: e2, check: t, open: n, lifted: r, edits: o, onOpen: i, onClose: a }) {
    let s = R2(), l2 = (0, import_react22.useRef)(null), c = e2.photos, u = e2.photo ?? c[0], d = e2.note?.trim(), p = De2(e2) && !!(e2.price || e2.was || e2.rating !== void 0), f2 = De2(e2) ? d || e2.detail : Rt(e2) || void 0;
    bi(l2, r, () => a()), (0, import_react22.useEffect)(() => {
      if (!r) return;
      let m = (v) => {
        v.key === "Escape" && a();
      };
      return document.addEventListener("keydown", m), () => document.removeEventListener("keydown", m);
    }, [r, a]);
    let g = Zs(e2.url), b = [...g ? [{ label: s.listOpenLink, href: g }] : [], ...o ? [{ label: s.listDelete, destructive: true, onSelect: () => a(() => o.remove(e2.id)) }] : []];
    return (0, import_jsx_runtime19.jsxs)("div", { ref: l2, className: "file-list-card", "data-lifted": r ? "" : void 0, "data-done": e2.done ? "" : void 0, "data-product": De2(e2) ? "" : void 0, children: [(0, import_jsx_runtime19.jsx)(Gs, {}), t, (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-stack", children: [(0, import_jsx_runtime19.jsxs)("div", { className: "file-list-summary", "data-card": De2(e2) ? "" : void 0, children: [i && (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "file-list-hit", "aria-label": o ? s.listEdit(e2.title) : e2.title, "aria-expanded": r, onClick: i }), (0, import_jsx_runtime19.jsxs)("span", { className: "file-list-text", children: [(0, import_jsx_runtime19.jsx)("span", { className: "file-list-title file-list-held", children: e2.title }), p ? (0, import_jsx_runtime19.jsxs)("span", { className: "file-list-sub file-list-fades file-list-price-line", children: [e2.price && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-price", children: e2.price }), e2.was && (0, import_jsx_runtime19.jsx)("s", { className: "file-list-was", children: e2.was }), e2.rating !== void 0 && (0, import_jsx_runtime19.jsx)(Ys, { rating: e2.rating, reviews: e2.reviews })] }) : f2 && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-sub file-list-fades", "data-note": d && De2(e2) ? "" : void 0, children: f2 })] }), u && (0, import_jsx_runtime19.jsx)("img", { className: "file-list-thumb file-list-fades", src: u.src, alt: "", style: K(u) })] }), De2(e2) && (0, import_jsx_runtime19.jsx)("div", { className: "file-list-reveal", children: (0, import_jsx_runtime19.jsx)("div", { className: "file-list-reveal-inner", children: n && (0, import_jsx_runtime19.jsx)(Dd, { item: e2, photo: u, photos: c, link: g, twoLines: p || !!f2, menu: b, onNote: o ? (m) => o.update(e2.id, { note: m || null }) : void 0 }) }) })] })] });
  }
  function Dd({ item: e2, photo: t, photos: n, link: r, twoLines: o, menu: i, onNote: a }) {
    let s = R2(), [l2, c] = (0, import_react22.useState)(e2.note ?? ""), [u, d] = (0, import_react22.useState)(null), p = n, f2 = (0, import_react22.useRef)(null);
    (0, import_react22.useEffect)(() => fn(f2.current), []);
    let g = e2.store ?? (r ? new URL(r).hostname : void 0), b = r && g ? (0, import_jsx_runtime19.jsxs)("a", { className: "file-list-source", href: r, target: "_blank", rel: "noopener noreferrer", children: [s.viewAt(g), (0, import_jsx_runtime19.jsx)(xt2, { size: 14 })] }) : g && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-source", children: g });
    return (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-details", "data-two-lines": o ? "" : void 0, children: [(0, import_jsx_runtime19.jsx)("div", { className: "file-list-copy", children: (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-body", children: [(0, import_jsx_runtime19.jsxs)("div", { className: "file-list-head", children: [(0, import_jsx_runtime19.jsx)("span", { className: "file-list-title file-list-swap", children: e2.title }), i.length > 0 && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-shows", children: (0, import_jsx_runtime19.jsx)(Xs, { entries: i }) })] }), (e2.price || e2.was || e2.rating !== void 0) && (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-group", children: [(e2.price || e2.was) && (0, import_jsx_runtime19.jsxs)("span", { className: "file-list-price-line", children: [e2.price && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-price", children: e2.price }), e2.was && (0, import_jsx_runtime19.jsx)("s", { className: "file-list-was", children: e2.was })] }), e2.rating !== void 0 && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-price-line", children: (0, import_jsx_runtime19.jsx)(Ys, { rating: e2.rating, reviews: e2.reviews }) })] }), (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-group file-list-words", children: [e2.detail && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-sub", children: e2.detail }), !a && e2.note && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-sub file-list-note", children: e2.note }), a && (0, import_jsx_runtime19.jsx)("textarea", { ref: f2, rows: 1, className: "file-list-field file-list-note", "aria-label": s.listNote, placeholder: s.listNote, enterKeyHint: "done", value: l2, onChange: (m) => {
      c(m.target.value), fn(m.target);
    }, onKeyDown: (m) => {
      m.key === "Enter" && !m.nativeEvent.isComposing && (m.preventDefault(), m.currentTarget.blur());
    }, onBlur: () => {
      l2.trim() !== (e2.note ?? "") && a(l2.trim());
    } })] }), r && (0, import_jsx_runtime19.jsx)(Vd, { item: e2, photo: t, link: r }), b && (0, import_jsx_runtime19.jsx)("div", { className: "file-list-foot", children: b })] }) }), n.length > 0 && (0, import_jsx_runtime19.jsxs)("div", { className: "file-list-photos", children: [(0, import_jsx_runtime19.jsxs)("div", { className: "file-list-strip file-product-gallery", children: [(0, import_jsx_runtime19.jsx)(dn, { photos: p, label: s.photosOf(e2.title), onOpen: d }), e2.badge && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-badge", children: e2.badge })] }), (0, import_jsx_runtime19.jsx)("div", { className: "file-list-photo-stack", children: p.map((m, v) => (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "file-list-photo", "aria-label": s.fullScreen(m.alt), onClick: () => d(v), children: [(0, import_jsx_runtime19.jsx)("img", { src: m.src, alt: m.alt, style: K(m), loading: "lazy" }), v === 0 && e2.badge && (0, import_jsx_runtime19.jsx)("span", { className: "file-list-badge", children: e2.badge })] }, m.src)) })] }), n.length > 1 && (0, import_jsx_runtime19.jsx)(Fd, {}), u !== null && (0, import_jsx_runtime19.jsx)(xe2, { photos: p, start: u, title: e2.title, onClose: () => d(null) })] });
  }
  var Us = [0, 1, 2, 3, 4].map((e2) => (0, import_jsx_runtime19.jsx)(os, { size: 12 }, e2));
  function Id(e2, t, n) {
    return { number: 1, title: e2.title, brand: e2.store, meta: e2.detail, price: e2.price, note: e2.note, badge: e2.badge, photos: t ? [t] : [], merchant: n ? { name: e2.store ?? new URL(n).hostname, url: n } : void 0 };
  }
  function Fd() {
    let e2 = R2(), t = (0, import_react22.useRef)(null), n = (0, import_react22.useRef)(null), [r, o] = (0, import_react22.useState)(null), i = () => t.current.closest(".file-list-reveal-inner"), a = (l2) => {
      let c = l2.getBoundingClientRect().top - l2.scrollTop;
      return [...l2.querySelectorAll(".file-list-photo-stack > .file-list-photo")].map((u) => u.getBoundingClientRect().top - c - 12);
    };
    (0, import_react22.useEffect)(() => {
      let l2 = i(), c = l2.parentElement, u = () => {
        n.current = null;
      }, d = () => {
        n.current !== null && Math.abs(l2.scrollTop - n.current) < 2 && u();
        let p = l2.scrollHeight - l2.clientHeight, f2 = a(l2), g = f2[f2.length - 1] ?? 0;
        o(p < 2 ? null : { atStart: l2.scrollTop < 2, atEnd: l2.scrollTop > Math.min(p, g) - 2 });
      };
      d(), l2.addEventListener("scroll", d, { passive: true });
      for (let p of Lt) l2.addEventListener(p, u, { passive: true });
      return l2.addEventListener("load", d, true), c.addEventListener("transitionend", d), window.addEventListener("resize", d), () => {
        l2.removeEventListener("scroll", d);
        for (let p of Lt) l2.removeEventListener(p, u);
        l2.removeEventListener("load", d, true), c.removeEventListener("transitionend", d), window.removeEventListener("resize", d);
      };
    }, []);
    let s = (l2) => {
      let c = i(), u = a(c), d = n.current ?? c.scrollTop, p = l2 > 0 ? u.find((g) => g > d + 2) : [...u].reverse().find((g) => g < d - 2), f2 = Math.min(c.scrollHeight - c.clientHeight, Math.max(0, p ?? (l2 > 0 ? c.scrollHeight : 0)));
      n.current = f2, c.scrollTo({ top: f2, behavior: "smooth" });
    };
    return (0, import_jsx_runtime19.jsx)("div", { ref: t, className: "file-list-photo-arrows", children: r && (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [(0, import_jsx_runtime19.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e2.previousPhoto, disabled: r.atStart, onClick: () => s(-1), children: bt2 }), (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e2.nextPhoto, disabled: r.atEnd, onClick: () => s(1), children: yt })] }) });
  }
  function Vd({ item: e2, photo: t, link: n }) {
    let r = (0, import_react22.useMemo)(() => Id(e2, t, n), [e2, t, n]), o = nt2(r, Ae2(r));
    return (0, import_jsx_runtime19.jsx)("div", { className: "file-list-action", children: (0, import_jsx_runtime19.jsx)(Ee2, { state: o }) });
  }
  function Ys({ rating: e2, reviews: t }) {
    let { locale: n } = R2(), r = `${Math.min(Math.max(e2, 0), 5) / 5 * 100}%`;
    return (0, import_jsx_runtime19.jsxs)("span", { className: "file-list-rating", children: [(0, import_jsx_runtime19.jsx)("span", { children: new Intl.NumberFormat(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(e2) }), (0, import_jsx_runtime19.jsxs)("span", { "aria-hidden": "true", className: "file-list-stars", children: [(0, import_jsx_runtime19.jsx)("span", { className: "file-list-stars-on", style: { width: r }, children: Us }), Us] }), t !== void 0 && (0, import_jsx_runtime19.jsxs)("span", { children: ["(", new Intl.NumberFormat(n, { notation: "compact", maximumFractionDigits: 1 }).format(t).replace(/K$/, "k"), ")"] })] });
  }
  function Hd({ done: e2, label: t, onToggle: n }) {
    return (0, import_jsx_runtime19.jsxs)("button", { type: "button", role: "checkbox", "aria-checked": e2, "aria-label": t, className: "file-list-check", "data-done": e2 ? "" : void 0, disabled: !n, onClick: n, children: [(0, import_jsx_runtime19.jsx)("span", { className: "file-list-check-fill" }), (0, import_jsx_runtime19.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: (0, import_jsx_runtime19.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5", pathLength: 1 }) })] });
  }
  function Xs({ entries: e2 }) {
    let t = R2(), [n, r] = (0, import_react22.useState)(false), o = (0, import_react22.useRef)(null);
    return bi(o, n, () => r(false)), (0, import_jsx_runtime19.jsxs)("span", { ref: o, className: "file-list-menu-anchor", children: [(0, import_jsx_runtime19.jsx)("button", { type: "button", className: "file-list-more", "aria-label": t.listMore, "aria-haspopup": "menu", "aria-expanded": n, onClick: () => r(!n), children: (0, import_jsx_runtime19.jsx)(rs, { size: 16 }) }), n && (0, import_jsx_runtime19.jsx)("span", { role: "menu", className: "file-list-menu", onKeyDown: (i) => {
      i.key === "Escape" && r(false);
    }, children: e2.map((i) => i.href ? (0, import_jsx_runtime19.jsx)("a", { role: "menuitem", className: "file-list-menu-item", href: i.href, target: "_blank", rel: "noopener noreferrer", onClick: () => r(false), children: i.label }, i.label) : (0, import_jsx_runtime19.jsx)("button", { type: "button", role: "menuitem", className: "file-list-menu-item", "data-destructive": i.destructive ? "" : void 0, onClick: () => {
      r(false), i.onSelect?.();
    }, children: i.label }, i.label)) })] });
  }

  // ../../opt/files/node_modules/react-router/dist/development/chunk-BV7QT456.mjs
  var React = __toESM(require_react(), 1);
  var React2 = __toESM(require_react(), 1);
  var React3 = __toESM(require_react(), 1);
  var React4 = __toESM(require_react(), 1);
  var React9 = __toESM(require_react(), 1);
  var React8 = __toESM(require_react(), 1);
  var React7 = __toESM(require_react(), 1);
  var React6 = __toESM(require_react(), 1);
  var React5 = __toESM(require_react(), 1);
  var React10 = __toESM(require_react(), 1);
  var React11 = __toESM(require_react(), 1);
  var import_meta = {};
  var ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i;
  var PROTOCOL_RELATIVE_URL_REGEX = /^[\\/]{2}/;
  function normalizeProtocolRelativeUrl(url, protocol) {
    return protocol + url.replace(/\\/g, "/");
  }
  function isLocation(obj) {
    return typeof obj === "object" && obj != null && "pathname" in obj && "search" in obj && "hash" in obj && "state" in obj && "key" in obj;
  }
  function createMemoryHistory(options = {}) {
    let { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
    let entries;
    entries = initialEntries.map(
      (entry, index2) => createMemoryLocation(
        entry,
        typeof entry === "string" ? null : entry.state,
        index2 === 0 ? "default" : void 0,
        typeof entry === "string" ? void 0 : entry.mask
      )
    );
    let index = clampIndex(
      initialIndex == null ? entries.length - 1 : initialIndex
    );
    let action = "POP";
    let listener = null;
    function clampIndex(n) {
      return Math.min(Math.max(n, 0), entries.length - 1);
    }
    function getCurrentLocation() {
      return entries[index];
    }
    function createMemoryLocation(to, state = null, key, mask) {
      let location = createLocation(
        entries ? getCurrentLocation().pathname : "/",
        to,
        state,
        key,
        mask
      );
      warning(
        location.pathname.charAt(0) === "/",
        `relative pathnames are not supported in memory history: ${JSON.stringify(
          to
        )}`
      );
      return location;
    }
    function createHref2(to) {
      return typeof to === "string" ? to : createPath(to);
    }
    let history = {
      get index() {
        return index;
      },
      get action() {
        return action;
      },
      get location() {
        return getCurrentLocation();
      },
      createHref: createHref2,
      createURL(to) {
        return new URL(createHref2(to), "http://localhost");
      },
      encodeLocation(to) {
        let path = typeof to === "string" ? parsePath(to) : to;
        return {
          pathname: path.pathname || "",
          search: path.search || "",
          hash: path.hash || ""
        };
      },
      push(to, state) {
        action = "PUSH";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        index += 1;
        entries.splice(index, entries.length, nextLocation);
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 1 });
        }
      },
      replace(to, state) {
        action = "REPLACE";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        entries[index] = nextLocation;
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 0 });
        }
      },
      go(delta) {
        action = "POP";
        let nextIndex = clampIndex(index + delta);
        let nextLocation = entries[nextIndex];
        index = nextIndex;
        if (listener) {
          listener({ action, location: nextLocation, delta });
        }
      },
      listen(fn2) {
        listener = fn2;
        return () => {
          listener = null;
        };
      }
    };
    return history;
  }
  function invariant(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function warning(cond, message) {
    if (!cond) {
      if (typeof console !== "undefined") console.warn(message);
      try {
        throw new Error(message);
      } catch (e2) {
      }
    }
  }
  function createKey() {
    return Math.random().toString(36).substring(2, 10);
  }
  function createLocation(current, to, state = null, key, mask) {
    let location = {
      pathname: typeof current === "string" ? current : current.pathname,
      search: "",
      hash: "",
      ...typeof to === "string" ? parsePath(to) : to,
      state,
      // TODO: This could be cleaned up.  push/replace should probably just take
      // full Locations now and avoid the need to run through this flow at all
      // But that's a pretty big refactor to the current test suite so going to
      // keep as is for the time being and just let any incoming keys take precedence
      key: to && to.key || key || createKey(),
      mask
    };
    return location;
  }
  function createPath({
    pathname = "/",
    search = "",
    hash = ""
  }) {
    if (search && search !== "?")
      pathname += search.charAt(0) === "?" ? search : "?" + search;
    if (hash && hash !== "#")
      pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
    return pathname;
  }
  function parsePath(path) {
    let parsedPath = {};
    if (path) {
      let hashIndex = path.indexOf("#");
      if (hashIndex >= 0) {
        parsedPath.hash = path.substring(hashIndex);
        path = path.substring(0, hashIndex);
      }
      let searchIndex = path.indexOf("?");
      if (searchIndex >= 0) {
        parsedPath.search = path.substring(searchIndex);
        path = path.substring(0, searchIndex);
      }
      if (path) {
        parsedPath.pathname = path;
      }
    }
    return parsedPath;
  }
  var _map;
  _map = /* @__PURE__ */ new WeakMap();
  function matchRoutes(routes, locationArg, basename = "/") {
    return matchRoutesImpl(routes, locationArg, basename, false);
  }
  function matchRoutesImpl(routes, locationArg, basename, allowPartial, precomputedBranches) {
    let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    let pathname = stripBasename(location.pathname || "/", basename);
    if (pathname == null) {
      return null;
    }
    let branches = precomputedBranches ?? flattenAndRankRoutes(routes);
    let matches = null;
    let decoded = decodePath(pathname);
    for (let i = 0; matches == null && i < branches.length; ++i) {
      matches = matchRouteBranch(
        branches[i],
        decoded,
        allowPartial
      );
    }
    return matches;
  }
  function convertRouteMatchToUiMatch(match, loaderData) {
    let { route, pathname, params } = match;
    return {
      id: route.id,
      pathname,
      params,
      data: loaderData[route.id],
      loaderData: loaderData[route.id],
      handle: route.handle
    };
  }
  function flattenAndRankRoutes(routes) {
    let branches = flattenRoutes(routes);
    rankRouteBranches(branches);
    return branches;
  }
  function flattenRoutes(routes, branches = [], parentsMeta = [], parentPath = "", _hasParentOptionalSegments = false) {
    let flattenRoute = (route, index, hasParentOptionalSegments = _hasParentOptionalSegments, relativePath) => {
      let meta = {
        relativePath: relativePath === void 0 ? route.path || "" : relativePath,
        caseSensitive: route.caseSensitive === true,
        childrenIndex: index,
        route
      };
      if (meta.relativePath.startsWith("/")) {
        if (!meta.relativePath.startsWith(parentPath) && hasParentOptionalSegments) {
          return;
        }
        invariant(
          meta.relativePath.startsWith(parentPath),
          `Absolute route path "${meta.relativePath}" nested under path "${parentPath}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
        );
        meta.relativePath = meta.relativePath.slice(parentPath.length);
      }
      let path = joinPaths([parentPath, meta.relativePath]);
      let routesMeta = parentsMeta.concat(meta);
      if (route.children && route.children.length > 0) {
        invariant(
          // Our types know better, but runtime JS may not!
          // @ts-expect-error
          route.index !== true,
          `Index routes must not have child routes. Please remove all child routes from route path "${path}".`
        );
        flattenRoutes(
          route.children,
          branches,
          routesMeta,
          path,
          hasParentOptionalSegments
        );
      }
      if (route.path == null && !route.index) {
        return;
      }
      branches.push({
        path,
        score: computeScore(path, route.index),
        routesMeta: routesMeta.map((meta2, i) => {
          let [matcher, params] = compilePath(
            meta2.relativePath,
            meta2.caseSensitive,
            i === routesMeta.length - 1
          );
          return {
            ...meta2,
            matcher,
            compiledParams: params
          };
        })
      });
    };
    routes.forEach((route, index) => {
      if (route.path === "" || !route.path?.includes("?")) {
        flattenRoute(route, index);
      } else {
        for (let exploded of explodeOptionalSegments(route.path)) {
          flattenRoute(route, index, true, exploded);
        }
      }
    });
    return branches;
  }
  function explodeOptionalSegments(path) {
    let segments = path.split("/");
    if (segments.length === 0) return [];
    let [first, ...rest] = segments;
    let isOptional = first.endsWith("?");
    let required = first.replace(/\?$/, "");
    if (rest.length === 0) {
      return isOptional ? [required, ""] : [required];
    }
    let restExploded = explodeOptionalSegments(rest.join("/"));
    let result = [];
    result.push(
      ...restExploded.map(
        (subpath) => subpath === "" ? required : [required, subpath].join("/")
      )
    );
    if (isOptional) {
      result.push(...restExploded);
    }
    return result.map(
      (exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded
    );
  }
  function rankRouteBranches(branches) {
    branches.sort(
      (a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(
        a.routesMeta.map((meta) => meta.childrenIndex),
        b.routesMeta.map((meta) => meta.childrenIndex)
      )
    );
  }
  var paramRe = /^:[\w-]+$/;
  var dynamicSegmentValue = 3;
  var indexRouteValue = 2;
  var emptySegmentValue = 1;
  var staticSegmentValue = 10;
  var splatPenalty = -2;
  var isSplat = (s) => s === "*";
  function computeScore(path, index) {
    let segments = path.split("/");
    let initialScore = segments.length;
    if (segments.some(isSplat)) {
      initialScore += splatPenalty;
    }
    if (index) {
      initialScore += indexRouteValue;
    }
    return segments.filter((s) => !isSplat(s)).reduce(
      (score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue),
      initialScore
    );
  }
  function compareIndexes(a, b) {
    let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
    return siblings ? (
      // If two routes are siblings, we should try to match the earlier sibling
      // first. This allows people to have fine-grained control over the matching
      // behavior by simply putting routes with identical paths in the order they
      // want them tried.
      a[a.length - 1] - b[b.length - 1]
    ) : (
      // Otherwise, it doesn't really make sense to rank non-siblings by index,
      // so they sort equally.
      0
    );
  }
  function matchRouteBranch(branch, pathname, allowPartial = false) {
    let { routesMeta } = branch;
    let matchedParams = {};
    let matchedPathname = "/";
    let matches = [];
    for (let i = 0; i < routesMeta.length; ++i) {
      let meta = routesMeta[i];
      let end = i === routesMeta.length - 1;
      let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
      let pattern = {
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end
      };
      let match = (
        // Use precomputed matcher if it exists
        meta.matcher && meta.compiledParams ? matchPathImpl(
          pattern,
          remainingPathname,
          meta.matcher,
          meta.compiledParams
        ) : matchPath(pattern, remainingPathname)
      );
      let route = meta.route;
      if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
        match = matchPath(
          {
            path: meta.relativePath,
            caseSensitive: meta.caseSensitive,
            end: false
          },
          remainingPathname
        );
      }
      if (!match) {
        return null;
      }
      Object.assign(matchedParams, match.params);
      matches.push({
        // TODO: Can this as be avoided?
        params: matchedParams,
        pathname: joinPaths([matchedPathname, match.pathname]),
        pathnameBase: normalizePathname(
          joinPaths([matchedPathname, match.pathnameBase])
        ),
        route
      });
      if (match.pathnameBase !== "/") {
        matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
      }
    }
    return matches;
  }
  function matchPath(pattern, pathname) {
    if (typeof pattern === "string") {
      pattern = { path: pattern, caseSensitive: false, end: true };
    }
    let [matcher, compiledParams] = compilePath(
      pattern.path,
      pattern.caseSensitive,
      pattern.end
    );
    return matchPathImpl(pattern, pathname, matcher, compiledParams);
  }
  function matchPathImpl(pattern, pathname, matcher, compiledParams) {
    let match = pathname.match(matcher);
    if (!match) return null;
    let matchedPathname = match[0];
    let pathnameBase = removeTrailingSlash(matchedPathname, 1);
    let captureGroups = match.slice(1);
    let params = compiledParams.reduce(
      (memo2, { paramName, isOptional }, index) => {
        if (paramName === "*") {
          let splatValue = captureGroups[index] || "";
          pathnameBase = removeTrailingSlash(
            matchedPathname.slice(0, matchedPathname.length - splatValue.length),
            1
          );
        }
        const value = captureGroups[index];
        if (isOptional && !value) {
          memo2[paramName] = void 0;
        } else {
          memo2[paramName] = (value || "").replace(/%2F/g, "/");
        }
        return memo2;
      },
      {}
    );
    return {
      params,
      pathname: matchedPathname,
      pathnameBase,
      pattern
    };
  }
  function compilePath(path, caseSensitive = false, end = true) {
    warning(
      path === "*" || !path.endsWith("*") || path.endsWith("/*"),
      `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`
    );
    let params = [];
    let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
      /\/:([\w-]+)(\?)?/g,
      (match, paramName, isOptional, index, str) => {
        params.push({ paramName, isOptional: isOptional != null });
        if (isOptional) {
          let nextChar = str.charAt(index + match.length);
          if (nextChar && nextChar !== "/") {
            return "/([^\\/]*)";
          }
          return "(?:/([^\\/]*))?";
        }
        return "/([^\\/]+)";
      }
    ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    if (path.endsWith("*")) {
      params.push({ paramName: "*" });
      regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
    } else if (end) {
      regexpSource += "\\/*$";
    } else if (path !== "" && path !== "/") {
      regexpSource += "(?:(?=\\/|$))";
    } else {
    }
    let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
    return [matcher, params];
  }
  function decodePath(value) {
    try {
      return value.split("/").map((v) => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
    } catch (error) {
      warning(
        false,
        `The URL path "${value}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${error}).`
      );
      return value;
    }
  }
  function stripBasename(pathname, basename) {
    if (basename === "/") return pathname;
    if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
      return null;
    }
    let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
    let nextChar = pathname.charAt(startIndex);
    if (nextChar && nextChar !== "/") {
      return null;
    }
    return pathname.slice(startIndex) || "/";
  }
  function resolvePath(to, fromPathname = "/") {
    let {
      pathname: toPathname,
      search = "",
      hash = ""
    } = typeof to === "string" ? parsePath(to) : to;
    let pathname;
    if (toPathname) {
      toPathname = removeDoubleSlashes(toPathname);
      if (toPathname.startsWith("/") || toPathname.startsWith("\\")) {
        pathname = resolvePathname(toPathname.substring(1), "/");
      } else {
        pathname = resolvePathname(toPathname, fromPathname);
      }
    } else {
      pathname = fromPathname;
    }
    return {
      pathname,
      search: normalizeSearch(search),
      hash: normalizeHash(hash)
    };
  }
  function resolvePathname(relativePath, fromPathname) {
    let segments = removeTrailingSlash(fromPathname).split("/");
    let relativeSegments = relativePath.split("/");
    relativeSegments.forEach((segment) => {
      if (segment === "..") {
        if (segments.length > 1) segments.pop();
      } else if (segment !== ".") {
        segments.push(segment);
      }
    });
    return segments.length > 1 ? segments.join("/") : "/";
  }
  function getInvalidPathError(char, field, dest, path) {
    return `Cannot include a '${char}' character in a manually specified \`to.${field}\` field [${JSON.stringify(
      path
    )}].  Please separate it out to the \`to.${dest}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function getPathContributingMatches(matches) {
    return matches.filter(
      (match, index) => index === 0 || match.route.path && match.route.path.length > 0
    );
  }
  function getResolveToMatches(matches) {
    let pathMatches = getPathContributingMatches(matches);
    return pathMatches.map(
      (match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase
    );
  }
  function resolveTo(toArg, routePathnames, locationPathname, isPathRelative = false) {
    let to;
    if (typeof toArg === "string") {
      to = parsePath(toArg);
    } else {
      to = { ...toArg };
      invariant(
        !to.pathname || !to.pathname.includes("?"),
        getInvalidPathError("?", "pathname", "search", to)
      );
      invariant(
        !to.pathname || !to.pathname.includes("#"),
        getInvalidPathError("#", "pathname", "hash", to)
      );
      invariant(
        !to.search || !to.search.includes("#"),
        getInvalidPathError("#", "search", "hash", to)
      );
    }
    let isEmptyPath = toArg === "" || to.pathname === "";
    let toPathname = isEmptyPath ? "/" : to.pathname;
    let from;
    if (toPathname == null) {
      from = locationPathname;
    } else {
      let routePathnameIndex = routePathnames.length - 1;
      if (!isPathRelative && toPathname.startsWith("..")) {
        let toSegments = toPathname.split("/");
        while (toSegments[0] === "..") {
          toSegments.shift();
          routePathnameIndex -= 1;
        }
        to.pathname = toSegments.join("/");
      }
      from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
    }
    let path = resolvePath(to, from);
    let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
    let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
    if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
      path.pathname += "/";
    }
    return path;
  }
  var removeDoubleSlashes = (path) => path.replace(/[\\/]{2,}/g, "/");
  var joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
  function removeTrailingSlash(path, minLength = 0) {
    let end = path.length;
    while (end > minLength && path.charCodeAt(end - 1) === 47) {
      end--;
    }
    return end === path.length ? path : path.slice(0, end);
  }
  var normalizePathname = (pathname) => removeTrailingSlash(pathname).replace(/^\/*/, "/");
  var normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
  var normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
  var ErrorResponseImpl = class {
    constructor(status, statusText, data22, internal = false) {
      this.status = status;
      this.statusText = statusText || "";
      this.internal = internal;
      if (data22 instanceof Error) {
        this.data = data22.toString();
        this.error = data22;
      } else {
        this.data = data22;
      }
    }
  };
  function isRouteErrorResponse(error) {
    return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
  }
  function getRoutePattern(matches) {
    let parts = matches.map((m) => m.route.path).filter(Boolean);
    return joinPaths(parts) || "/";
  }
  var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  function parseToInfo(_to, basename) {
    let to = _to;
    if (typeof to !== "string" || !ABSOLUTE_URL_REGEX.test(to)) {
      return {
        absoluteURL: void 0,
        isExternal: false,
        to
      };
    }
    let absoluteURL = to;
    let isExternal = false;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = PROTOCOL_RELATIVE_URL_REGEX.test(to) ? new URL(normalizeProtocolRelativeUrl(to, currentUrl.protocol)) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e2) {
        warning(
          false,
          `<Link to="${to}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    }
    return {
      absoluteURL,
      isExternal,
      to
    };
  }
  var objectProtoNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var DEFAULT_NAVIGATION_URL = new URL("http://localhost");
  function getNavigatorCurrentUrl(navigator2) {
    if (navigator2.createURL) {
      return navigator2.createURL("/");
    }
    try {
      return new URL(navigator2.createHref("/"), DEFAULT_NAVIGATION_URL);
    } catch {
      return DEFAULT_NAVIGATION_URL;
    }
  }
  function isSameOrigin(a, b) {
    return a.origin === b.origin && (a.origin !== "null" || a.protocol === b.protocol && a.host === b.host);
  }
  function isExplicitUrl(destination, target) {
    if (destination.startsWith("//")) {
      return true;
    }
    let protocol = target.protocol.toLowerCase();
    if (!destination.toLowerCase().startsWith(protocol)) {
      return false;
    }
    return target.host === "" || destination.slice(protocol.length).startsWith("//");
  }
  function validateNavigationTarget(original, resolved, currentUrl, externalPolicy) {
    let originalUrl = null;
    try {
      originalUrl = original == null ? null : new URL(original, currentUrl);
    } catch {
    }
    let resolvedUrl = new URL(resolved, currentUrl);
    let originalIsExternal = originalUrl != null && !isSameOrigin(originalUrl, currentUrl);
    let resolvedIsExternal = !isSameOrigin(resolvedUrl, currentUrl);
    if (externalPolicy === "reject") {
      if (originalIsExternal || resolvedIsExternal) {
        throw new Error("External navigation is not allowed");
      }
    } else if (resolvedIsExternal) {
      if (originalUrl == null || !isExplicitUrl(original, originalUrl) || !isSameOrigin(originalUrl, resolvedUrl)) {
        throw new Error("External navigation is not allowed");
      }
    }
  }
  var validMutationMethodsArr = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
  ];
  var validMutationMethods = new Set(
    validMutationMethodsArr
  );
  var validRequestMethodsArr = [
    "GET",
    ...validMutationMethodsArr
  ];
  var validRequestMethods = new Set(validRequestMethodsArr);
  var _routes;
  var _branches;
  var _hmrRoutes;
  var _hmrBranches;
  _routes = /* @__PURE__ */ new WeakMap();
  _branches = /* @__PURE__ */ new WeakMap();
  _hmrRoutes = /* @__PURE__ */ new WeakMap();
  _hmrBranches = /* @__PURE__ */ new WeakMap();
  var invalidProtocols = [
    "about:",
    "blob:",
    "chrome:",
    "chrome-untrusted:",
    "content:",
    "data:",
    "devtools:",
    "file:",
    "filesystem:",
    // eslint-disable-next-line no-script-url
    "javascript:"
  ];
  function hasInvalidProtocol(location) {
    try {
      return invalidProtocols.includes(new URL(location).protocol);
    } catch {
      return false;
    }
  }
  var DataRouterContext = React.createContext(null);
  DataRouterContext.displayName = "DataRouter";
  var DataRouterStateContext = React.createContext(null);
  DataRouterStateContext.displayName = "DataRouterState";
  var RSCRouterContext = React.createContext(false);
  function useIsRSCRouterContext() {
    return React.useContext(RSCRouterContext);
  }
  var ViewTransitionContext = React.createContext({
    isTransitioning: false
  });
  ViewTransitionContext.displayName = "ViewTransition";
  var FetchersContext = React.createContext(
    /* @__PURE__ */ new Map()
  );
  FetchersContext.displayName = "Fetchers";
  var AwaitContext = React.createContext(null);
  AwaitContext.displayName = "Await";
  var NavigationContext = React.createContext(
    null
  );
  NavigationContext.displayName = "Navigation";
  var LocationContext = React.createContext(
    null
  );
  LocationContext.displayName = "Location";
  var RouteContext = React.createContext({
    outlet: null,
    matches: [],
    isDataRoute: false
  });
  RouteContext.displayName = "Route";
  var RouteErrorContext = React.createContext(null);
  RouteErrorContext.displayName = "RouteError";
  var ENABLE_DEV_WARNINGS = true;
  var ERROR_DIGEST_BASE = "REACT_ROUTER_ERROR";
  var ERROR_DIGEST_REDIRECT = "REDIRECT";
  var ERROR_DIGEST_ROUTE_ERROR_RESPONSE = "ROUTE_ERROR_RESPONSE";
  function decodeRedirectErrorDigest(digest) {
    if (digest.startsWith(`${ERROR_DIGEST_BASE}:${ERROR_DIGEST_REDIRECT}:{`)) {
      try {
        let parsed = JSON.parse(digest.slice(28));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string" && typeof parsed.location === "string" && typeof parsed.reloadDocument === "boolean" && typeof parsed.replace === "boolean") {
          return parsed;
        }
      } catch {
      }
    }
  }
  function decodeRouteErrorResponseDigest(digest) {
    if (digest.startsWith(
      `${ERROR_DIGEST_BASE}:${ERROR_DIGEST_ROUTE_ERROR_RESPONSE}:{`
    )) {
      try {
        let parsed = JSON.parse(digest.slice(40));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string") {
          return new ErrorResponseImpl(
            parsed.status,
            parsed.statusText,
            parsed.data
          );
        }
      } catch {
      }
    }
  }
  function useHref(to, { relative } = {}) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useHref() may be used only in the context of a <Router> component.`
    );
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { hash, pathname, search } = useResolvedPath(to, { relative });
    let joinedPathname = pathname;
    if (basename !== "/") {
      joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
    }
    return navigator2.createHref({ pathname: joinedPathname, search, hash });
  }
  function useInRouterContext() {
    return React2.useContext(LocationContext) != null;
  }
  function useLocation() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useLocation() may be used only in the context of a <Router> component.`
    );
    return React2.useContext(LocationContext).location;
  }
  var navigateEffectWarning = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
  function useIsomorphicLayoutEffect(cb) {
    let isStatic = React2.useContext(NavigationContext).static;
    if (!isStatic) {
      React2.useLayoutEffect(cb);
    }
  }
  function useNavigate() {
    let { isDataRoute } = React2.useContext(RouteContext);
    return isDataRoute ? useNavigateStable() : useNavigateUnstable();
  }
  function useNavigateUnstable() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useNavigate() may be used only in the context of a <Router> component.`
    );
    let dataRouterContext = React2.useContext(DataRouterContext);
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          navigator2.go(to);
          return;
        }
        let path = resolveTo(
          to,
          JSON.parse(routePathnamesJson),
          locationPathname,
          options.relative === "path"
        );
        if (dataRouterContext == null && basename !== "/") {
          path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
        }
        validateNavigationTarget(
          typeof to === "string" ? to : createPath(to),
          navigator2.createHref(path),
          getNavigatorCurrentUrl(navigator2),
          "reject"
        );
        (!!options.replace ? navigator2.replace : navigator2.push)(
          path,
          options.state,
          options
        );
      },
      [
        basename,
        navigator2,
        routePathnamesJson,
        locationPathname,
        dataRouterContext
      ]
    );
    return navigate;
  }
  var OutletContext = React2.createContext(null);
  function useResolvedPath(to, { relative } = {}) {
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    return React2.useMemo(
      () => resolveTo(
        to,
        JSON.parse(routePathnamesJson),
        locationPathname,
        relative === "path"
      ),
      [to, routePathnamesJson, locationPathname, relative]
    );
  }
  function useRoutesImpl(routes, locationArg, dataRouterOpts) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useRoutes() may be used only in the context of a <Router> component.`
    );
    let { navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches: parentMatches } = React2.useContext(RouteContext);
    let routeMatch = parentMatches[parentMatches.length - 1];
    let parentParams = routeMatch ? routeMatch.params : {};
    let parentPathname = routeMatch ? routeMatch.pathname : "/";
    let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
    let parentRoute = routeMatch && routeMatch.route;
    if (ENABLE_DEV_WARNINGS) {
      let parentPath = parentRoute && parentRoute.path || "";
      warningOnce(
        parentPathname,
        !parentRoute || parentPath.endsWith("*") || parentPath.endsWith("*?"),
        `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${parentPathname}" (under <Route path="${parentPath}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${parentPath}"> to <Route path="${parentPath === "/" ? "*" : `${parentPath}/*`}">.`
      );
    }
    let locationFromContext = useLocation();
    let location;
    if (locationArg) {
      let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
      invariant(
        parentPathnameBase === "/" || parsedLocationArg.pathname?.startsWith(parentPathnameBase),
        `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${parentPathnameBase}" but pathname "${parsedLocationArg.pathname}" was given in the \`location\` prop.`
      );
      location = parsedLocationArg;
    } else {
      location = locationFromContext;
    }
    let pathname = location.pathname || "/";
    let remainingPathname = pathname;
    if (parentPathnameBase !== "/") {
      let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
      let segments = pathname.replace(/^\//, "").split("/");
      remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
    }
    let matches = dataRouterOpts && dataRouterOpts.state.matches.length ? (
      // If we're in a data router, use the matches we've already identified but ensure
      // we have the latest route instances from the manifest in case elements have changed
      dataRouterOpts.state.matches.map(
        (m) => Object.assign(m, {
          route: dataRouterOpts.manifest[m.route.id] || m.route
        })
      )
    ) : matchRoutes(routes, { pathname: remainingPathname });
    if (ENABLE_DEV_WARNINGS) {
      warning(
        parentRoute || matches != null,
        `No routes matched location "${location.pathname}${location.search}${location.hash}" `
      );
      warning(
        matches == null || matches[matches.length - 1].route.element !== void 0 || matches[matches.length - 1].route.Component !== void 0 || matches[matches.length - 1].route.lazy !== void 0,
        `Matched leaf route at location "${location.pathname}${location.search}${location.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
      );
    }
    let renderedMatches = _renderMatches(
      matches && matches.map(
        (match) => Object.assign({}, match, {
          params: Object.assign({}, parentParams, match.params),
          pathname: joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes.
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathname
          ]),
          pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathnameBase
          ])
        })
      ),
      parentMatches,
      dataRouterOpts
    );
    if (locationArg && renderedMatches) {
      return /* @__PURE__ */ React2.createElement(
        LocationContext.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              mask: void 0,
              ...location
            },
            navigationType: "POP"
            /* Pop */
          }
        },
        renderedMatches
      );
    }
    return renderedMatches;
  }
  function DefaultErrorComponent() {
    let error = useRouteError();
    let message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : JSON.stringify(error);
    let stack = error instanceof Error ? error.stack : null;
    let lightgrey = "rgba(200,200,200, 0.5)";
    let preStyles = { padding: "0.5rem", backgroundColor: lightgrey };
    let codeStyles = { padding: "2px 4px", backgroundColor: lightgrey };
    let devInfo = null;
    if (ENABLE_DEV_WARNINGS) {
      console.error(
        "Error handled by React Router default ErrorBoundary:",
        error
      );
      devInfo = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), /* @__PURE__ */ React2.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "errorElement"), " prop on your route."));
    }
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React2.createElement("h3", { style: { fontStyle: "italic" } }, message), stack ? /* @__PURE__ */ React2.createElement("pre", { style: preStyles }, stack) : null, devInfo);
  }
  var defaultErrorElement = /* @__PURE__ */ React2.createElement(DefaultErrorComponent, null);
  var RenderErrorBoundary = class extends React2.Component {
    constructor(props) {
      super(props);
      this.state = {
        location: props.location,
        revalidation: props.revalidation,
        error: props.error
      };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    static getDerivedStateFromProps(props, state) {
      if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
        return {
          error: props.error,
          location: props.location,
          revalidation: props.revalidation
        };
      }
      return {
        error: props.error !== void 0 ? props.error : state.error,
        location: state.location,
        revalidation: props.revalidation || state.revalidation
      };
    }
    componentDidCatch(error, errorInfo) {
      if (this.props.onError) {
        this.props.onError(error, errorInfo);
      } else {
        console.error(
          "React Router caught the following error during render",
          error
        );
      }
    }
    render() {
      let error = this.state.error;
      if (this.context && typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
        const decoded = decodeRouteErrorResponseDigest(error.digest);
        if (decoded) error = decoded;
      }
      let result = error !== void 0 ? /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: this.props.routeContext }, /* @__PURE__ */ React2.createElement(
        RouteErrorContext.Provider,
        {
          value: error,
          children: this.props.component
        }
      )) : this.props.children;
      if (this.context) {
        return /* @__PURE__ */ React2.createElement(RSCErrorHandler, { error }, result);
      }
      return result;
    }
  };
  RenderErrorBoundary.contextType = RSCRouterContext;
  var errorRedirectHandledMap = /* @__PURE__ */ new WeakMap();
  function RSCErrorHandler({
    children,
    error
  }) {
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    if (typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
      let redirect2 = decodeRedirectErrorDigest(error.digest);
      if (redirect2) {
        let existingRedirect = errorRedirectHandledMap.get(error);
        if (existingRedirect) throw existingRedirect;
        let parsed = parseToInfo(redirect2.location, basename);
        let target = parsed.absoluteURL || parsed.to;
        validateNavigationTarget(
          redirect2.location,
          target,
          getNavigatorCurrentUrl(navigator2),
          "allow-explicit"
        );
        if (hasInvalidProtocol(target)) {
          throw new Error("Invalid redirect location");
        }
        if (isBrowser && !errorRedirectHandledMap.get(error)) {
          if (parsed.isExternal || redirect2.reloadDocument) {
            window.location.href = target;
          } else {
            const redirectPromise = Promise.resolve().then(
              () => window.__reactRouterDataRouter.navigate(parsed.to, {
                replace: redirect2.replace
              })
            );
            errorRedirectHandledMap.set(error, redirectPromise);
            throw redirectPromise;
          }
        }
        return /* @__PURE__ */ React2.createElement("meta", { httpEquiv: "refresh", content: `0;url=${target}` });
      }
    }
    return children;
  }
  function RenderedRoute({ routeContext, match, children }) {
    let dataRouterContext = React2.useContext(DataRouterContext);
    if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
      dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
    }
    return /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: routeContext }, children);
  }
  function _renderMatches(matches, parentMatches = [], dataRouterOpts) {
    let dataRouterState = dataRouterOpts?.state;
    if (matches == null) {
      if (!dataRouterState) {
        return null;
      }
      if (dataRouterState.errors) {
        matches = dataRouterState.matches;
      } else if (parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
        matches = dataRouterState.matches;
      } else {
        return null;
      }
    }
    let renderedMatches = matches;
    let errors = dataRouterState?.errors;
    if (errors != null) {
      let errorIndex = renderedMatches.findIndex(
        (m) => m.route.id && errors?.[m.route.id] !== void 0
      );
      invariant(
        errorIndex >= 0,
        `Could not find a matching route for errors on route IDs: ${Object.keys(
          errors
        ).join(",")}`
      );
      renderedMatches = renderedMatches.slice(
        0,
        Math.min(renderedMatches.length, errorIndex + 1)
      );
    }
    let renderFallback = false;
    let fallbackIndex = -1;
    if (dataRouterOpts && dataRouterState) {
      renderFallback = dataRouterState.renderFallback;
      for (let i = 0; i < renderedMatches.length; i++) {
        let match = renderedMatches[i];
        if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
          fallbackIndex = i;
        }
        if (match.route.id) {
          let { loaderData, errors: errors2 } = dataRouterState;
          let needsToRunLoader = match.route.loader && !loaderData.hasOwnProperty(match.route.id) && (!errors2 || errors2[match.route.id] === void 0);
          if (match.route.lazy || needsToRunLoader) {
            if (dataRouterOpts.isStatic) {
              renderFallback = true;
            }
            if (fallbackIndex >= 0) {
              renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
            } else {
              renderedMatches = [renderedMatches[0]];
            }
            break;
          }
        }
      }
    }
    let onErrorHandler = dataRouterOpts?.onError;
    let onError = dataRouterState && onErrorHandler ? (error, errorInfo) => {
      onErrorHandler(error, {
        location: dataRouterState.location,
        params: dataRouterState.matches?.[0]?.params ?? {},
        pattern: getRoutePattern(dataRouterState.matches),
        errorInfo
      });
    } : void 0;
    return renderedMatches.reduceRight(
      (outlet, match, index) => {
        let error;
        let shouldRenderHydrateFallback = false;
        let errorElement = null;
        let hydrateFallbackElement = null;
        if (dataRouterState) {
          error = errors && match.route.id ? errors[match.route.id] : void 0;
          errorElement = match.route.errorElement || defaultErrorElement;
          if (renderFallback) {
            if (fallbackIndex < 0 && index === 0) {
              warningOnce(
                "route-fallback",
                false,
                "No `HydrateFallback` element provided to render during initial hydration"
              );
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = null;
            } else if (fallbackIndex === index) {
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = match.route.hydrateFallbackElement || null;
            }
          }
        }
        let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
        let getChildren = () => {
          let children;
          if (error) {
            children = errorElement;
          } else if (shouldRenderHydrateFallback) {
            children = hydrateFallbackElement;
          } else if (match.route.Component) {
            children = /* @__PURE__ */ React2.createElement(match.route.Component, null);
          } else if (match.route.element) {
            children = match.route.element;
          } else {
            children = outlet;
          }
          return /* @__PURE__ */ React2.createElement(
            RenderedRoute,
            {
              match,
              routeContext: {
                outlet,
                matches: matches2,
                isDataRoute: dataRouterState != null
              },
              children
            }
          );
        };
        return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React2.createElement(
          RenderErrorBoundary,
          {
            location: dataRouterState.location,
            revalidation: dataRouterState.revalidation,
            component: errorElement,
            error,
            children: getChildren(),
            routeContext: { outlet: null, matches: matches2, isDataRoute: true },
            onError
          }
        ) : getChildren();
      },
      null
    );
  }
  function getDataRouterConsoleError(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext(hookName) {
    let ctx = React2.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError(hookName));
    return ctx;
  }
  function useDataRouterState(hookName) {
    let state = React2.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError(hookName));
    return state;
  }
  function useRouteContext(hookName) {
    let route = React2.useContext(RouteContext);
    invariant(route, getDataRouterConsoleError(hookName));
    return route;
  }
  function useCurrentRouteId(hookName) {
    let route = useRouteContext(hookName);
    let thisRoute = route.matches[route.matches.length - 1];
    invariant(
      thisRoute.route.id,
      `${hookName} can only be used on routes that contain a unique "id"`
    );
    return thisRoute.route.id;
  }
  function useRouteId() {
    return useCurrentRouteId(
      "useRouteId"
      /* UseRouteId */
    );
  }
  function useNavigation() {
    let state = useDataRouterState(
      "useNavigation"
      /* UseNavigation */
    );
    return React2.useMemo(() => {
      let { matches, historyAction, ...rest } = state.navigation;
      return rest;
    }, [state.navigation]);
  }
  function useMatches() {
    let { matches, loaderData } = useDataRouterState(
      "useMatches"
      /* UseMatches */
    );
    return React2.useMemo(
      () => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)),
      [matches, loaderData]
    );
  }
  function useRouteError() {
    let error = React2.useContext(RouteErrorContext);
    let state = useDataRouterState(
      "useRouteError"
      /* UseRouteError */
    );
    let routeId = useCurrentRouteId(
      "useRouteError"
      /* UseRouteError */
    );
    if (error !== void 0) {
      return error;
    }
    return state.errors?.[routeId];
  }
  function useNavigateStable() {
    let { router } = useDataRouterContext(
      "useNavigate"
      /* UseNavigateStable */
    );
    let id2 = useCurrentRouteId(
      "useNavigate"
      /* UseNavigateStable */
    );
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      async (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          await router.navigate(to);
        } else {
          await router.navigate(to, { fromRouteId: id2, ...options });
        }
      },
      [router, id2]
    );
    return navigate;
  }
  var alreadyWarned = {};
  function warningOnce(key, cond, message) {
    if (!cond && !alreadyWarned[key]) {
      alreadyWarned[key] = true;
      warning(false, message);
    }
  }
  var USE_OPTIMISTIC = "useOptimistic";
  var useOptimisticImpl = React3[USE_OPTIMISTIC];
  var MemoizedDataRoutes = React3.memo(DataRoutes2);
  function DataRoutes2({
    routes,
    manifest,
    future,
    state,
    isStatic,
    onError
  }) {
    return useRoutesImpl(routes, void 0, {
      manifest,
      state,
      isStatic,
      onError,
      future
    });
  }
  function MemoryRouter({
    basename,
    children,
    initialEntries,
    initialIndex,
    useTransitions
  }) {
    let historyRef = React3.useRef();
    if (historyRef.current == null) {
      historyRef.current = createMemoryHistory({
        initialEntries,
        initialIndex,
        v5Compat: true
      });
    }
    let history = historyRef.current;
    let [state, setStateImpl] = React3.useState({
      action: history.action,
      location: history.location
    });
    let setState = React3.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React3.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React3.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React3.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  function Router({
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = "POP",
    navigator: navigator2,
    static: staticProp = false,
    useTransitions
  }) {
    invariant(
      !useInRouterContext(),
      `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`
    );
    let basename = basenameProp.replace(/^\/*/, "/");
    let navigationContext = React3.useMemo(
      () => ({
        basename,
        navigator: navigator2,
        static: staticProp,
        useTransitions,
        future: {}
      }),
      [basename, navigator2, staticProp, useTransitions]
    );
    if (typeof locationProp === "string") {
      locationProp = parsePath(locationProp);
    }
    let {
      pathname = "/",
      search = "",
      hash = "",
      state = null,
      key = "default",
      mask
    } = locationProp;
    let locationContext = React3.useMemo(() => {
      let trailingPathname = stripBasename(pathname, basename);
      if (trailingPathname == null) {
        return null;
      }
      return {
        location: {
          pathname: trailingPathname,
          search,
          hash,
          state,
          key,
          mask
        },
        navigationType
      };
    }, [basename, pathname, search, hash, state, key, navigationType, mask]);
    warning(
      locationContext != null,
      `<Router basename="${basename}"> is not able to match the URL "${pathname}${search}${hash}" because it does not start with the basename, so the <Router> won't render anything.`
    );
    if (locationContext == null) {
      return null;
    }
    return /* @__PURE__ */ React3.createElement(NavigationContext.Provider, { value: navigationContext }, /* @__PURE__ */ React3.createElement(LocationContext.Provider, { children, value: locationContext }));
  }
  var defaultMethod = "get";
  var defaultEncType = "application/x-www-form-urlencoded";
  function isHtmlElement(object) {
    return typeof HTMLElement !== "undefined" && object instanceof HTMLElement;
  }
  function isButtonElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
  }
  function isFormElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
  }
  function isInputElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
  }
  function isModifiedEvent(event) {
    return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
  }
  function shouldProcessLinkClick(event, target) {
    return event.button === 0 && // Ignore everything but left clicks
    (!target || target === "_self") && // Let browser handle "target=_blank" etc.
    !isModifiedEvent(event);
  }
  var _formDataSupportsSubmitter = null;
  function isFormDataSubmitterSupported() {
    if (_formDataSupportsSubmitter === null) {
      try {
        new FormData(
          document.createElement("form"),
          // @ts-expect-error if FormData supports the submitter parameter, this will throw
          0
        );
        _formDataSupportsSubmitter = false;
      } catch (e2) {
        _formDataSupportsSubmitter = true;
      }
    }
    return _formDataSupportsSubmitter;
  }
  var supportedFormEncTypes = /* @__PURE__ */ new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain"
  ]);
  function getFormEncType(encType) {
    if (encType != null && !supportedFormEncTypes.has(encType)) {
      warning(
        false,
        `"${encType}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${defaultEncType}"`
      );
      return null;
    }
    return encType;
  }
  function getFormSubmissionInfo(target, basename) {
    let method;
    let action;
    let encType;
    let formData;
    let body;
    if (isFormElement(target)) {
      let attr = target.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(target);
    } else if (isButtonElement(target) || isInputElement(target) && (target.type === "submit" || target.type === "image")) {
      let form = target.form;
      if (form == null) {
        throw new Error(
          `Cannot submit a <button> or <input type="submit"> without a <form>`
        );
      }
      let attr = target.getAttribute("formaction") || form.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("formenctype")) || getFormEncType(form.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(form, target);
      if (!isFormDataSubmitterSupported()) {
        let { name, type, value } = target;
        if (type === "image") {
          let prefix = name ? `${name}.` : "";
          formData.append(`${prefix}x`, "0");
          formData.append(`${prefix}y`, "0");
        } else if (name) {
          formData.append(name, value);
        }
      }
    } else if (isHtmlElement(target)) {
      throw new Error(
        `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`
      );
    } else {
      method = defaultMethod;
      action = null;
      encType = defaultEncType;
      body = target;
    }
    if (formData && encType === "text/plain") {
      body = formData;
      formData = void 0;
    }
    return { action, method: method.toLowerCase(), encType, formData, body };
  }
  var objectProtoNames2 = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var ESCAPE_LOOKUP = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  };
  var ESCAPE_REGEX = /[&><\u2028\u2029]/g;
  function escapeHtml(html) {
    return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match]);
  }
  function invariant2(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function singleFetchUrl(reqUrl, basename, trailingSlashAware, extension) {
    let url = typeof reqUrl === "string" ? new URL(
      reqUrl,
      // This can be called during the SSR flow via PrefetchPageLinksImpl so
      // don't assume window is available
      typeof window === "undefined" ? "server://singlefetch/" : window.location.origin
    ) : reqUrl;
    if (trailingSlashAware) {
      if (url.pathname.endsWith("/")) {
        url.pathname = `${url.pathname}_.${extension}`;
      } else {
        url.pathname = `${url.pathname}.${extension}`;
      }
    } else {
      if (url.pathname === "/") {
        url.pathname = `_root.${extension}`;
      } else if (basename && stripBasename(url.pathname, basename) === "/") {
        url.pathname = `${removeTrailingSlash(basename)}/_root.${extension}`;
      } else {
        url.pathname = `${removeTrailingSlash(url.pathname)}.${extension}`;
      }
    }
    return url;
  }
  async function loadRouteModule(route, routeModulesCache) {
    if (route.id in routeModulesCache) {
      return routeModulesCache[route.id];
    }
    try {
      let routeModule = await import(
        /* @vite-ignore */
        /* webpackIgnore: true */
        route.module
      );
      routeModulesCache[route.id] = routeModule;
      return routeModule;
    } catch (error) {
      console.error(
        `Error loading route module \`${route.module}\`, reloading page...`
      );
      console.error(error);
      if (window.__reactRouterContext && window.__reactRouterContext.isSpaMode && // @ts-expect-error
      import_meta.hot) {
        throw error;
      }
      window.location.reload();
      return new Promise(() => {
      });
    }
  }
  function isPageLinkDescriptor(object) {
    return object != null && typeof object.page === "string";
  }
  function isHtmlLinkDescriptor(object) {
    if (object == null) {
      return false;
    }
    if (object.href == null) {
      return object.rel === "preload" && typeof object.imageSrcSet === "string" && typeof object.imageSizes === "string";
    }
    return typeof object.rel === "string" && typeof object.href === "string";
  }
  async function getKeyedPrefetchLinks(matches, manifest, routeModules) {
    let links = await Promise.all(
      matches.map(async (match) => {
        let route = manifest.routes[match.route.id];
        if (route) {
          let mod = await loadRouteModule(route, routeModules);
          return mod.links ? mod.links() : [];
        }
        return [];
      })
    );
    return dedupeLinkDescriptors(
      links.flat(1).filter(isHtmlLinkDescriptor).filter((link) => link.rel === "stylesheet" || link.rel === "preload").map(
        (link) => link.rel === "stylesheet" ? { ...link, rel: "prefetch", as: "style" } : { ...link, rel: "prefetch" }
      )
    );
  }
  function getNewMatchesForLinks(page, nextMatches, currentMatches, manifest, location, mode) {
    let isNew = (match, index) => {
      if (!currentMatches[index]) return true;
      return match.route.id !== currentMatches[index].route.id;
    };
    let matchPathChanged = (match, index) => {
      return (
        // param change, /users/123 -> /users/456
        currentMatches[index].pathname !== match.pathname || // splat param changed, which is not present in match.path
        // e.g. /files/images/avatar.jpg -> files/finances.xls
        currentMatches[index].route.path?.endsWith("*") && currentMatches[index].params["*"] !== match.params["*"]
      );
    };
    if (mode === "assets") {
      return nextMatches.filter(
        (match, index) => isNew(match, index) || matchPathChanged(match, index)
      );
    }
    if (mode === "data") {
      return nextMatches.filter((match, index) => {
        let manifestRoute = manifest.routes[match.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return false;
        }
        if (isNew(match, index) || matchPathChanged(match, index)) {
          return true;
        }
        if (match.route.shouldRevalidate) {
          let routeChoice = match.route.shouldRevalidate({
            currentUrl: new URL(
              location.pathname + location.search + location.hash,
              window.origin
            ),
            currentParams: currentMatches[0]?.params || {},
            nextUrl: new URL(page, window.origin),
            nextParams: match.params,
            defaultShouldRevalidate: true
          });
          if (typeof routeChoice === "boolean") {
            return routeChoice;
          }
        }
        return true;
      });
    }
    return [];
  }
  function getModuleLinkHrefs(matches, manifest, { includeHydrateFallback } = {}) {
    return dedupeHrefs(
      matches.map((match) => {
        let route = manifest.routes[match.route.id];
        if (!route) return [];
        let hrefs = [route.module];
        if (route.clientActionModule) {
          hrefs = hrefs.concat(route.clientActionModule);
        }
        if (route.clientLoaderModule) {
          hrefs = hrefs.concat(route.clientLoaderModule);
        }
        if (includeHydrateFallback && route.hydrateFallbackModule) {
          hrefs = hrefs.concat(route.hydrateFallbackModule);
        }
        if (route.imports) {
          hrefs = hrefs.concat(route.imports);
        }
        return hrefs;
      }).flat(1)
    );
  }
  function dedupeHrefs(hrefs) {
    return [...new Set(hrefs)];
  }
  function sortKeys(obj) {
    let sorted = {};
    let keys = Object.keys(obj).sort();
    for (let key of keys) {
      sorted[key] = obj[key];
    }
    return sorted;
  }
  function dedupeLinkDescriptors(descriptors, preloads) {
    let set = /* @__PURE__ */ new Set();
    let preloadsSet = new Set(preloads);
    return descriptors.reduce((deduped, descriptor) => {
      let alreadyModulePreload = preloads && !isPageLinkDescriptor(descriptor) && descriptor.as === "script" && descriptor.href && preloadsSet.has(descriptor.href);
      if (alreadyModulePreload) {
        return deduped;
      }
      let key = JSON.stringify(sortKeys(descriptor));
      if (!set.has(key)) {
        set.add(key);
        deduped.push({ key, link: descriptor });
      }
      return deduped;
    }, []);
  }
  function useDataRouterContext2() {
    let context = React8.useContext(DataRouterContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterContext.Provider> element"
    );
    return context;
  }
  function useDataRouterStateContext() {
    let context = React8.useContext(DataRouterStateContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    );
    return context;
  }
  var FrameworkContext = React8.createContext(void 0);
  FrameworkContext.displayName = "FrameworkContext";
  function useFrameworkContext() {
    let context = React8.useContext(FrameworkContext);
    invariant2(
      context,
      "You must render this element inside a <HydratedRouter> element"
    );
    return context;
  }
  function usePrefetchBehavior(prefetch, theirElementProps) {
    let frameworkContext = React8.useContext(FrameworkContext);
    let [maybePrefetch, setMaybePrefetch] = React8.useState(false);
    let [shouldPrefetch, setShouldPrefetch] = React8.useState(false);
    let { onFocus, onBlur, onMouseEnter, onMouseLeave, onTouchStart } = theirElementProps;
    let ref = React8.useRef(null);
    React8.useEffect(() => {
      if (prefetch === "render") {
        setShouldPrefetch(true);
      }
      if (prefetch === "viewport") {
        let callback = (entries) => {
          entries.forEach((entry) => {
            setShouldPrefetch(entry.isIntersecting);
          });
        };
        let observer = new IntersectionObserver(callback, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => {
          observer.disconnect();
        };
      }
    }, [prefetch]);
    React8.useEffect(() => {
      if (maybePrefetch) {
        let id2 = setTimeout(() => {
          setShouldPrefetch(true);
        }, 100);
        return () => {
          clearTimeout(id2);
        };
      }
    }, [maybePrefetch]);
    let setIntent = () => {
      setMaybePrefetch(true);
    };
    let cancelIntent = () => {
      setMaybePrefetch(false);
      setShouldPrefetch(false);
    };
    if (!frameworkContext) {
      return [false, ref, {}];
    }
    if (prefetch !== "intent") {
      return [shouldPrefetch, ref, {}];
    }
    return [
      shouldPrefetch,
      ref,
      {
        onFocus: composeEventHandlers(onFocus, setIntent),
        onBlur: composeEventHandlers(onBlur, cancelIntent),
        onMouseEnter: composeEventHandlers(onMouseEnter, setIntent),
        onMouseLeave: composeEventHandlers(onMouseLeave, cancelIntent),
        onTouchStart: composeEventHandlers(onTouchStart, setIntent)
      }
    ];
  }
  function composeEventHandlers(theirHandler, ourHandler) {
    return (event) => {
      theirHandler && theirHandler(event);
      if (!event.defaultPrevented) {
        ourHandler(event);
      }
    };
  }
  function PrefetchPageLinks({ page, ...linkProps }) {
    let rsc = useIsRSCRouterContext();
    let { nonce: contextNonce } = useFrameworkContext();
    let { router } = useDataRouterContext2();
    let matches = React8.useMemo(
      () => matchRoutes(router.routes, page, router.basename),
      [router.routes, page, router.basename]
    );
    if (!matches) {
      return null;
    }
    if (linkProps.nonce == null && contextNonce) {
      linkProps = { ...linkProps, nonce: contextNonce };
    }
    if (rsc) {
      return /* @__PURE__ */ React8.createElement(RSCPrefetchPageLinksImpl, { page, matches, ...linkProps });
    }
    return /* @__PURE__ */ React8.createElement(PrefetchPageLinksImpl, { page, matches, ...linkProps });
  }
  function useKeyedPrefetchLinks(matches) {
    let { manifest, routeModules } = useFrameworkContext();
    let [keyedPrefetchLinks, setKeyedPrefetchLinks] = React8.useState([]);
    React8.useEffect(() => {
      let interrupted = false;
      void getKeyedPrefetchLinks(matches, manifest, routeModules).then(
        (links) => {
          if (!interrupted) {
            setKeyedPrefetchLinks(links);
          }
        }
      );
      return () => {
        interrupted = true;
      };
    }, [matches, manifest, routeModules]);
    return keyedPrefetchLinks;
  }
  function RSCPrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "rsc"
      );
      let hasSomeRoutesWithShouldRevalidate = false;
      let targetRoutes = [];
      for (let match of nextMatches) {
        if (typeof match.route.shouldRevalidate === "function") {
          hasSomeRoutesWithShouldRevalidate = true;
        } else {
          targetRoutes.push(match.route.id);
        }
      }
      if (hasSomeRoutesWithShouldRevalidate && targetRoutes.length > 0) {
        url.searchParams.set("_routes", targetRoutes.join(","));
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      page,
      location,
      nextMatches
    ]);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })));
  }
  function PrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future, manifest, routeModules } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let { loaderData, matches } = useDataRouterStateContext();
    let newMatchesForData = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "data"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let newMatchesForAssets = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "assets"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let routesParams = /* @__PURE__ */ new Set();
      let foundOptOutRoute = false;
      nextMatches.forEach((m) => {
        let manifestRoute = manifest.routes[m.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return;
        }
        if (!newMatchesForData.some((m2) => m2.route.id === m.route.id) && m.route.id in loaderData && routeModules[m.route.id]?.shouldRevalidate) {
          foundOptOutRoute = true;
        } else if (manifestRoute.hasClientLoader) {
          foundOptOutRoute = true;
        } else {
          routesParams.add(m.route.id);
        }
      });
      if (routesParams.size === 0) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "data"
      );
      if (foundOptOutRoute && routesParams.size > 0) {
        url.searchParams.set(
          "_routes",
          nextMatches.filter((m) => routesParams.has(m.route.id)).map((m) => m.route.id).join(",")
        );
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      loaderData,
      location,
      manifest,
      newMatchesForData,
      nextMatches,
      page,
      routeModules
    ]);
    let moduleHrefs = React8.useMemo(
      () => getModuleLinkHrefs(newMatchesForAssets, manifest),
      [newMatchesForAssets, manifest]
    );
    let keyedPrefetchLinks = useKeyedPrefetchLinks(newMatchesForAssets);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })), moduleHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "modulepreload", href, ...linkProps })), keyedPrefetchLinks.map(({ key, link }) => (
      // these don't spread `linkProps` because they are full link descriptors
      // already with their own props
      /* @__PURE__ */ React8.createElement(
        "link",
        {
          key,
          nonce: linkProps.nonce,
          ...link,
          crossOrigin: link.crossOrigin ?? linkProps.crossOrigin
        }
      )
    )));
  }
  function mergeRefs(...refs) {
    return (value) => {
      refs.forEach((ref) => {
        if (typeof ref === "function") {
          ref(value);
        } else if (ref != null) {
          ref.current = value;
        }
      });
    };
  }
  var isBrowser2 = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  try {
    if (isBrowser2) {
      window.__reactRouterVersion = // @ts-expect-error
      "7.18.3";
    }
  } catch (e2) {
  }
  function HistoryRouter({
    basename,
    children,
    history,
    useTransitions
  }) {
    let [state, setStateImpl] = React10.useState({
      action: history.action,
      location: history.location
    });
    let setState = React10.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React10.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React10.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React10.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  HistoryRouter.displayName = "unstable_HistoryRouter";
  var Link = React10.forwardRef(
    function LinkWithRef({
      onClick,
      discover = "render",
      prefetch = "none",
      relative,
      reloadDocument,
      replace: replace2,
      mask,
      state,
      target,
      to,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...rest
    }, forwardedRef) {
      let { basename, navigator: navigator2, useTransitions } = React10.useContext(NavigationContext);
      let isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX.test(to);
      let parsed = parseToInfo(to, basename);
      to = parsed.to;
      let href = useHref(to, { relative });
      let location = useLocation();
      let maskedHref = null;
      if (mask) {
        let resolved = resolveTo(
          mask,
          [],
          location.mask ? location.mask.pathname : "/",
          true
        );
        if (basename !== "/") {
          resolved.pathname = resolved.pathname === "/" ? basename : joinPaths([basename, resolved.pathname]);
        }
        maskedHref = navigator2.createHref(resolved);
      }
      let [shouldPrefetch, prefetchRef, prefetchHandlers] = usePrefetchBehavior(
        prefetch,
        rest
      );
      let internalOnClick = useLinkClickHandler(to, {
        replace: replace2,
        mask,
        state,
        target,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      });
      function handleClick(event) {
        if (onClick) onClick(event);
        if (!event.defaultPrevented) {
          internalOnClick(event);
        }
      }
      let isSpaLink = !(parsed.isExternal || reloadDocument);
      let link = (
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        /* @__PURE__ */ React10.createElement(
          "a",
          {
            ...rest,
            ...prefetchHandlers,
            href: (isSpaLink ? maskedHref : void 0) || parsed.absoluteURL || href,
            onClick: isSpaLink ? handleClick : onClick,
            ref: mergeRefs(forwardedRef, prefetchRef),
            target,
            "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
          }
        )
      );
      return shouldPrefetch && !isAbsolute ? /* @__PURE__ */ React10.createElement(React10.Fragment, null, link, /* @__PURE__ */ React10.createElement(PrefetchPageLinks, { page: href })) : link;
    }
  );
  Link.displayName = "Link";
  var NavLink = React10.forwardRef(
    function NavLinkWithRef({
      "aria-current": ariaCurrentProp = "page",
      caseSensitive = false,
      className: classNameProp = "",
      end = false,
      style: styleProp,
      to,
      viewTransition,
      children,
      ...rest
    }, ref) {
      let path = useResolvedPath(to, { relative: rest.relative });
      let location = useLocation();
      let routerState = React10.useContext(DataRouterStateContext);
      let { navigator: navigator2, basename } = React10.useContext(NavigationContext);
      let isTransitioning = routerState != null && // Conditional usage is OK here because the usage of a data router is static
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useViewTransitionState(path) && viewTransition === true;
      let toPathname = navigator2.encodeLocation ? navigator2.encodeLocation(path).pathname : path.pathname;
      let locationPathname = location.pathname;
      let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
      if (!caseSensitive) {
        locationPathname = locationPathname.toLowerCase();
        nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
        toPathname = toPathname.toLowerCase();
      }
      if (nextLocationPathname && basename) {
        nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
      }
      const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
      let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
      let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
      let renderProps = {
        isActive,
        isPending,
        isTransitioning
      };
      let ariaCurrent = isActive ? ariaCurrentProp : void 0;
      let className;
      if (typeof classNameProp === "function") {
        className = classNameProp(renderProps);
      } else {
        className = [
          classNameProp,
          isActive ? "active" : null,
          isPending ? "pending" : null,
          isTransitioning ? "transitioning" : null
        ].filter(Boolean).join(" ");
      }
      let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
      return /* @__PURE__ */ React10.createElement(
        Link,
        {
          ...rest,
          "aria-current": ariaCurrent,
          className,
          ref,
          style,
          to,
          viewTransition
        },
        typeof children === "function" ? children(renderProps) : children
      );
    }
  );
  NavLink.displayName = "NavLink";
  var Form = React10.forwardRef(
    ({
      discover = "render",
      fetcherKey,
      navigate,
      reloadDocument,
      replace: replace2,
      state,
      method = defaultMethod,
      action,
      onSubmit,
      relative,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...props
    }, forwardedRef) => {
      let { useTransitions } = React10.useContext(NavigationContext);
      let submit = useSubmit();
      let formAction = useFormAction(action, { relative });
      let formMethod = method.toLowerCase() === "get" ? "get" : "post";
      let isAbsolute = typeof action === "string" && ABSOLUTE_URL_REGEX.test(action);
      let submitHandler = (event) => {
        onSubmit && onSubmit(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        let submitter = event.nativeEvent.submitter;
        let submitMethod = submitter?.getAttribute("formmethod") || method;
        let doSubmit = () => submit(submitter || event.currentTarget, {
          fetcherKey,
          method: submitMethod,
          navigate,
          replace: replace2,
          state,
          relative,
          preventScrollReset,
          viewTransition,
          defaultShouldRevalidate
        });
        if (useTransitions && navigate !== false) {
          React10.startTransition(() => doSubmit());
        } else {
          doSubmit();
        }
      };
      return /* @__PURE__ */ React10.createElement(
        "form",
        {
          ref: forwardedRef,
          method: formMethod,
          action: formAction,
          onSubmit: reloadDocument ? onSubmit : submitHandler,
          ...props,
          "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
        }
      );
    }
  );
  Form.displayName = "Form";
  function ScrollRestoration({
    getKey,
    storageKey,
    ...props
  }) {
    let remixContext = React10.useContext(FrameworkContext);
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    useScrollRestoration({ getKey, storageKey });
    let ssrKey = React10.useMemo(
      () => {
        if (!remixContext || !getKey) return null;
        let userKey = getScrollRestorationKey(
          location,
          matches,
          basename,
          getKey
        );
        return userKey !== location.key ? userKey : null;
      },
      // Nah, we only need this the first time for the SSR render
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    if (!remixContext || remixContext.isSpaMode) {
      return null;
    }
    let restoreScroll = ((storageKey2, restoreKey) => {
      if (!window.history.state || !window.history.state.key) {
        let key = Math.random().toString(32).slice(2);
        window.history.replaceState({ key }, "");
      }
      try {
        let positions = JSON.parse(sessionStorage.getItem(storageKey2) || "{}");
        let storedY = positions[restoreKey || window.history.state.key];
        if (typeof storedY === "number") {
          window.scrollTo(0, storedY);
        }
      } catch (error) {
        console.error(error);
        sessionStorage.removeItem(storageKey2);
      }
    }).toString();
    if (props.nonce == null && remixContext?.nonce) {
      props.nonce = remixContext.nonce;
    }
    return /* @__PURE__ */ React10.createElement(
      "script",
      {
        ...props,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: {
          __html: `(${restoreScroll})(${escapeHtml(
            JSON.stringify(storageKey || SCROLL_RESTORATION_STORAGE_KEY)
          )}, ${escapeHtml(JSON.stringify(ssrKey))})`
        }
      }
    );
  }
  ScrollRestoration.displayName = "ScrollRestoration";
  function getDataRouterConsoleError2(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext3(hookName) {
    let ctx = React10.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError2(hookName));
    return ctx;
  }
  function useDataRouterState2(hookName) {
    let state = React10.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError2(hookName));
    return state;
  }
  function useLinkClickHandler(to, {
    target,
    replace: replaceProp,
    mask,
    state,
    preventScrollReset,
    relative,
    viewTransition,
    defaultShouldRevalidate,
    useTransitions
  } = {}) {
    let navigate = useNavigate();
    let location = useLocation();
    let path = useResolvedPath(to, { relative });
    return React10.useCallback(
      (event) => {
        if (shouldProcessLinkClick(event, target)) {
          event.preventDefault();
          let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
          let doNavigate = () => navigate(to, {
            replace: replace2,
            mask,
            state,
            preventScrollReset,
            relative,
            viewTransition,
            defaultShouldRevalidate
          });
          if (useTransitions) {
            React10.startTransition(() => doNavigate());
          } else {
            doNavigate();
          }
        }
      },
      [
        location,
        navigate,
        path,
        replaceProp,
        mask,
        state,
        target,
        to,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      ]
    );
  }
  var fetcherId = 0;
  var getUniqueFetcherId = () => `__${String(++fetcherId)}__`;
  function useSubmit() {
    let { router } = useDataRouterContext3(
      "useSubmit"
      /* UseSubmit */
    );
    let { basename } = React10.useContext(NavigationContext);
    let currentRouteId = useRouteId();
    let routerFetch = router.fetch;
    let routerNavigate = router.navigate;
    return React10.useCallback(
      async (target, options = {}) => {
        let { action, method, encType, formData, body } = getFormSubmissionInfo(
          target,
          basename
        );
        if (options.navigate === false) {
          let key = options.fetcherKey || getUniqueFetcherId();
          await routerFetch(key, currentRouteId, options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            flushSync: options.flushSync
          });
        } else {
          await routerNavigate(options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            replace: options.replace,
            state: options.state,
            fromRouteId: currentRouteId,
            flushSync: options.flushSync,
            viewTransition: options.viewTransition
          });
        }
      },
      [routerFetch, routerNavigate, basename, currentRouteId]
    );
  }
  function useFormAction(action, { relative } = {}) {
    let { basename } = React10.useContext(NavigationContext);
    let routeContext = React10.useContext(RouteContext);
    invariant(routeContext, "useFormAction must be used inside a RouteContext");
    let [match] = routeContext.matches.slice(-1);
    let path = { ...useResolvedPath(action ? action : ".", { relative }) };
    let location = useLocation();
    if (action == null) {
      path.search = location.search;
      let params = new URLSearchParams(path.search);
      let indexValues = params.getAll("index");
      let hasNakedIndexParam = indexValues.some((v) => v === "");
      if (hasNakedIndexParam) {
        params.delete("index");
        indexValues.filter((v) => v).forEach((v) => params.append("index", v));
        let qs2 = params.toString();
        path.search = qs2 ? `?${qs2}` : "";
      }
    }
    if ((!action || action === ".") && match.route.index) {
      path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
    }
    if (basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    return createPath(path);
  }
  var SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
  var savedScrollPositions = {};
  function getScrollRestorationKey(location, matches, basename, getKey) {
    let key = null;
    if (getKey) {
      if (basename !== "/") {
        key = getKey(
          {
            ...location,
            pathname: stripBasename(location.pathname, basename) || location.pathname
          },
          matches
        );
      } else {
        key = getKey(location, matches);
      }
    }
    if (key == null) {
      key = location.key;
    }
    return key;
  }
  function useScrollRestoration({
    getKey,
    storageKey
  } = {}) {
    let { router } = useDataRouterContext3(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { restoreScrollPosition, preventScrollReset } = useDataRouterState2(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    let navigation = useNavigation();
    React10.useEffect(() => {
      window.history.scrollRestoration = "manual";
      return () => {
        window.history.scrollRestoration = "auto";
      };
    }, []);
    usePageHide(
      React10.useCallback(() => {
        if (navigation.state === "idle") {
          let key = getScrollRestorationKey(location, matches, basename, getKey);
          savedScrollPositions[key] = window.scrollY;
        }
        try {
          sessionStorage.setItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY,
            JSON.stringify(savedScrollPositions)
          );
        } catch (error) {
          warning(
            false,
            `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${error}).`
          );
        }
        window.history.scrollRestoration = "auto";
      }, [navigation.state, getKey, basename, location, matches, storageKey])
    );
    if (typeof document !== "undefined") {
      React10.useLayoutEffect(() => {
        try {
          let sessionPositions = sessionStorage.getItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY
          );
          if (sessionPositions) {
            savedScrollPositions = JSON.parse(sessionPositions);
          }
        } catch (e2) {
        }
      }, [storageKey]);
      React10.useLayoutEffect(() => {
        let disableScrollRestoration = router?.enableScrollRestoration(
          savedScrollPositions,
          () => window.scrollY,
          getKey ? (location2, matches2) => getScrollRestorationKey(location2, matches2, basename, getKey) : void 0
        );
        return () => disableScrollRestoration && disableScrollRestoration();
      }, [router, basename, getKey]);
      React10.useLayoutEffect(() => {
        if (restoreScrollPosition === false) {
          return;
        }
        if (typeof restoreScrollPosition === "number") {
          window.scrollTo(0, restoreScrollPosition);
          return;
        }
        try {
          if (location.hash) {
            let el2 = document.getElementById(
              decodeURIComponent(location.hash.slice(1))
            );
            if (el2) {
              el2.scrollIntoView();
              return;
            }
          }
        } catch {
          warning(
            false,
            `"${location.hash.slice(
              1
            )}" is not a decodable element ID. The view will not scroll to it.`
          );
        }
        if (preventScrollReset === true) {
          return;
        }
        window.scrollTo(0, 0);
      }, [location, restoreScrollPosition, preventScrollReset]);
    }
  }
  function usePageHide(callback, options) {
    let { capture } = options || {};
    React10.useEffect(() => {
      let opts = capture != null ? { capture } : void 0;
      window.addEventListener("pagehide", callback, opts);
      return () => {
        window.removeEventListener("pagehide", callback, opts);
      };
    }, [callback, capture]);
  }
  function useViewTransitionState(to, { relative } = {}) {
    let vtContext = React10.useContext(ViewTransitionContext);
    invariant(
      vtContext != null,
      "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
    );
    let { basename } = useDataRouterContext3(
      "useViewTransitionState"
      /* useViewTransitionState */
    );
    let path = useResolvedPath(to, { relative });
    if (!vtContext.isTransitioning) {
      return false;
    }
    let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
    let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
    return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
  }

  // ../../opt/files/kit/index.tsx
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  function RouteBridge() {
    const location = useLocation();
    const navigate = useNavigate();
    (0, import_react29.useEffect)(() => {
      window.instinctFile.route(location.pathname + location.search + location.hash);
    }, [location]);
    (0, import_react29.useEffect)(() => {
      const restore = (event) => navigate(event.detail, { replace: true });
      window.addEventListener("instinct-route", restore);
      return () => window.removeEventListener("instinct-route", restore);
    }, [navigate]);
    return null;
  }
  function FileRouter({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(MemoryRouter, { initialEntries: [window.instinctFile.initialRoute], children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(RouteBridge, {}),
      children
    ] });
  }

  // src/App.tsx
  var import_react30 = __toESM(require_react());

  // src/data.ts
  var data2 = {
    "grades": [
      {
        "id": "grade1",
        "name": "\u0623\u0648\u0644\u0649 \u0625\u0639\u062F\u0627\u062F\u064A",
        "groups": [
          {
            "days": "\u0627\u0644\u0633\u0628\u062A \u0648\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 5 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%A3%D9%88%D9%84%D9%89+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%B3%D8%A8%D8%AA+%D9%88%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+5."
          },
          {
            "days": "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 4 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%A3%D9%88%D9%84%D9%89+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%A3%D8%AD%D8%AF+%D9%88%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+4."
          }
        ]
      },
      {
        "id": "grade2",
        "name": "\u062A\u0627\u0646\u064A\u0629 \u0625\u0639\u062F\u0627\u062F\u064A",
        "groups": [
          {
            "days": "\u0627\u0644\u0633\u0628\u062A \u0648\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 4 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%86%D9%8A%D8%A9+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%B3%D8%A8%D8%AA+%D9%88%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+4."
          },
          {
            "days": "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 10 \u0635",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%86%D9%8A%D8%A9+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%A3%D8%AD%D8%AF+%D9%88%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+10."
          },
          {
            "days": "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 5 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%86%D9%8A%D8%A9+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%A3%D8%AD%D8%AF+%D9%88%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+5."
          }
        ]
      },
      {
        "id": "grade3",
        "name": "\u062A\u0627\u0644\u062A\u0629 \u0625\u0639\u062F\u0627\u062F\u064A",
        "groups": [
          {
            "days": "\u0627\u0644\u0623\u062D\u062F \u0648\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 12 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%84%D8%AA%D8%A9+%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D9%8A%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%A3%D8%AD%D8%AF+%D9%88%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+12."
          }
        ]
      },
      {
        "id": "bac1",
        "name": "\u0623\u0648\u0644\u0649 \u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627",
        "groups": [
          {
            "days": "\u0627\u0644\u0633\u0628\u062A \u0648\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 3 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%A3%D9%88%D9%84%D9%89+%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D8%A7%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%B3%D8%A8%D8%AA+%D9%88%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D8%A7%D8%A1+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+3."
          }
        ]
      },
      {
        "id": "bac2",
        "name": "\u062A\u0627\u0646\u064A\u0629 \u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627",
        "groups": [
          {
            "days": "\u0627\u0644\u0627\u062B\u0646\u064A\u0646 \u0648\u0627\u0644\u062E\u0645\u064A\u0633",
            "time": "\u0627\u0644\u0633\u0627\u0639\u0629 11 \u0635",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%86%D9%8A%D8%A9+%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D8%A7%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%A7%D8%AB%D9%86%D9%8A%D9%86+%D9%88%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+11."
          },
          {
            "days": "\u0627\u0644\u062C\u0645\u0639\u0629",
            "time": "\u0645\u0646 \u0627\u0644\u0633\u0627\u0639\u0629 2 \u0644\u0640 4 \u0645",
            "href": "https://wa.me/201272160086?text=%D8%A3%D9%87%D9%84%D9%8B%D8%A7+%D9%85%D8%B3%D8%AA%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%AD%D8%AC%D8%B2+%D9%81%D9%8A+%D8%AA%D8%A7%D9%86%D9%8A%D8%A9+%D8%A8%D9%83%D8%A7%D9%84%D9%88%D8%B1%D9%8A%D8%A7%D8%8C+%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9+%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9+%D9%85%D9%86+%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9+2+%D9%84%D9%80+4."
          }
        ]
      }
    ],
    "general": "https://wa.me/201272160086?text=%F0%9F%91%8B%20%D8%A3%D9%87%D9%84%D9%8B%D8%A7%20%D9%85%D8%B3%D8%AA%D8%B1%20%D9%85%D8%B5%D8%B7%D9%81%D9%89%D8%8C%20%D8%B9%D8%A7%D9%8A%D8%B2%20%D8%A3%D8%AD%D8%AC%D8%B2%20%D8%B9%D9%86%D8%AF%D9%83.%20%D9%85%D9%85%D9%83%D9%86%20%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D8%A7%D9%84%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A7%D8%AA%D8%9F%20%F0%9F%93%9A"
  };

  // src/voiceData.ts
  var voiceData_default = "data:audio/mpeg;base64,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";

  // src/images.ts
  var portrait = "data:image/jpeg;base64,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";
  var logo = "data:image/png;base64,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";

  // src/funData.ts
  var funData_default = "data:audio/mpeg;base64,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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxN2BwLwFGqeAACgEgGMAsAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNuDwDQFFgUAACADgGOAYAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNsDwBwDGgMAACADAGPAIAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNqDwBgDHAEAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAAB/gAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sUxNoDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";

  // src/typeData.ts
  var typeData_default = [
    "data:audio/mpeg;base64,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",
    "data:audio/mpeg;base64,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",
    "data:audio/mpeg;base64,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",
    "data:audio/mpeg;base64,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IiP9yOBRf8sC6IIA+y/LW9Z5wI4VwxCekyLEX3//v3+1er4m1MrTC///jo/em8lbk++NQf//+tsRoODAyREOFyXKhxtc////+lIj+/Z38d9G7EzPgke/8qCoJIBJITUtqsSgBAAAAA2wi5sDuUpXrSairVvrEtdQ//syxEcADfT3U7ingBG+Hmb3GvAAWB1EL4hKRa37MhzArCUMhKS/HzJ//ZRs8cvZMIuDeLsHVnOfiVw19v4YM0uSeP5lisOdf/O75vEreEw2g5TrL/vf//ZKaeU1e/evWHEJP+70KgAAG2ZAAQQXwWTkMb9zKKX8wwIMiYZpaptNpz6nLRiaF11VXIpDEBtCg2q0qTCARNnQzd8XMf/7MsQbAgc0jSk8oYAA4AxkmPCM6O5sn2haAAAnhRQ4udzc1IrPW2BJGErFxRh6jgaKcb4JC73FnmnsTDPEgZQpIHeFXMO8nRpLRSXrJYKvRQB9ygANxgg1tB53c1P9DDGRN48GITUWIV2DglrWh+tE4aYq78KP+V3JHDwBnMw2xHzsUr3X+2d/+hgJSStpIAA2e28tWLlSgAQSOCD/+zDEJgIHQGsox4BkSN2VZnSQDJl7WB4ozCyF7nt92p/EuCSef/zuiBKZfi0iVEjg8ZKiDP/hH16BCgkwI7tLIwAANMaAP5mzyM80LwINOvd9aasGbUG4Q5bMQIfyut/LtKNmQcxZQUWRd+ELByiKvGCZDV40NuTXbyykgAWhFkQybtGAu1nQ1M+D0VrAD+bVdVztielcj9HNyW3/+zLEMIAHWLc7oKRwYO4X5/QzDVwmv5mhw6RaVLQhGdTSqGJIxA8XAkWqAAFduIAAAbiwyluecsjEJEvwXAUEq8I+XI+DNZJVBBGKovDyn/2Z5L9Yujml2I5V2MTTELzSKbUKoSoC+s3MFMitCglDwCFWiwBjfunm9Tl4CIEzhVDjuKNumhb3BFTSgBF5lZ4R0qWpFPSj1tI1wABy//syxDkCxzi/L0eEYADSjSVg8IwAHlWmO217dpai3ZxUpZsm1aclPl4a/IcpH/Sq9/RH7FKyGZWua/1Sxh0KHh0UelVVCGLBIBCgIBNHKGqa0psdCqNkQrDRYOxUFXSJ7ordo/LTqA7c2ol0ZZcDPQgJDxa+tqECBCJJMAFiiEtUSKqHEgK4NEZ0s/O1lniV0NdR5Z0RQ35FZ3g0Df/7MsRFgwao0yIljE2AvgRjzICNAB4FTuHJ6VBp/Bp7foFVkARFRDKgOCCxAOLMPi8qTji4D1ukJC4jMmRYVZFWY8VFiX4t1C7PxUUbiot/FkxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zDEVwIGUA8I5hhAAL4FVQjDGEBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",
    "data:audio/mpeg;base64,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",
    "data:audio/mpeg;base64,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"
  ];

  // src/App.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var PHONE = "201272160086";
  var MAX = 6;
  var ordinal = ["\u0627\u0644\u0623\u0648\u0644", "\u0627\u0644\u062B\u0627\u0646\u064A", "\u0627\u0644\u062B\u0627\u0644\u062B", "\u0627\u0644\u0631\u0627\u0628\u0639", "\u0627\u0644\u062E\u0627\u0645\u0633", "\u0627\u0644\u0633\u0627\u062F\u0633"];
  function chime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [[659.25, 0], [880, 0.18], [1318.5, 0.36]].forEach(([f2, t]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = f2;
        const st3 = ctx.currentTime + t;
        g.gain.setValueAtTime(1e-4, st3);
        g.gain.exponentialRampToValueAtTime(0.25, st3 + 0.03);
        g.gain.exponentialRampToValueAtTime(1e-4, st3 + 0.5);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(st3);
        o.stop(st3 + 0.55);
      });
    } catch (e2) {
    }
  }
  var clipUrls = { fun: funData_default, t1: typeData_default[0], t2: typeData_default[1], t3: typeData_default[2], t4: typeData_default[3], t5: typeData_default[4], t6: typeData_default[5] };
  var funCtx = null;
  var funBufs = {};
  var funSrc = null;
  var flog = (m) => {
    try {
      const d = document.documentElement;
      d.setAttribute("data-flog", (d.getAttribute("data-flog") || "") + m + ";");
    } catch (e2) {
    }
  };
  function funStop() {
    try {
      if (funSrc) {
        funSrc.onended = null;
        funSrc.stop();
      }
    } catch (e2) {
    }
    funSrc = null;
  }
  function playClip(key) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!funCtx) funCtx = new AC();
      try {
        funCtx.resume();
      } catch (e2) {
      }
      const go2 = () => {
        funStop();
        const src = funCtx.createBufferSource();
        src.buffer = funBufs[key];
        src.connect(funCtx.destination);
        src.onended = () => {
          flog(key + "-ended");
          if (funSrc === src) funSrc = null;
        };
        funSrc = src;
        src.start(0);
        flog(key + "-start:" + funCtx.state);
      };
      if (funBufs[key]) {
        go2();
        return;
      }
      const bin = atob(clipUrls[key].split(",")[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const ok = (b) => {
        funBufs[key] = b;
        flog(key + "-decoded:" + b.duration.toFixed(2));
        go2();
      };
      const p = funCtx.decodeAudioData(bytes.buffer.slice(0), ok, (() => flog(key + "-FAIL")));
      if (p && typeof p.catch === "function") p.catch(() => flog(key + "-FAIL"));
    } catch (e2) {
    }
  }
  var funPlay = () => playClip("fun");
  var words = (v) => v.split(/\s+/).filter(Boolean);
  var wordCount = (v) => words(v).length;
  var delClip = (prevV, newV) => {
    const a = words(prevV), b = words(newV);
    if (b.length === 0) return "t5";
    let k3 = 0;
    while (k3 < b.length && a[k3] === b[k3]) k3++;
    return k3 === 0 ? "t5" : k3 === 1 ? "t6" : "t4";
  };
  var validName = (n) => n.trim().split(/\s+/).filter(Boolean).length >= 3;
  function BookingForm({ grade, days, time, onClose }) {
    const [count, setCount] = (0, import_react30.useState)(1);
    const [sent, setSent] = (0, import_react30.useState)(false);
    const [phase, setPhase] = (0, import_react30.useState)("form");
    (0, import_react30.useEffect)(() => {
      if (phase !== "opened" && phase !== "blocked") return;
      const t = window.setTimeout(() => setSent(true), 3e3);
      return () => window.clearTimeout(t);
    }, [phase]);
    const href0 = (0, import_react30.useRef)("");
    const openWa = () => {
      const w2 = window.open(href0.current, "_blank");
      if (w2) {
        try {
          w2.opener = null;
        } catch (e2) {
        }
      }
      setPhase(w2 ? "opened" : "blocked");
    };
    const startSend = () => {
      funStop();
      const t0 = Date.now();
      const lg = (m) => {
        const d = document.documentElement;
        d.setAttribute("data-vlog", (d.getAttribute("data-vlog") || "") + m + "@" + (Date.now() - t0) + ";");
      };
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        lg("open");
        openWa();
      };
      const fail = () => {
        lg("FAIL");
        chime();
        finish();
      };
      setPhase("playing");
      window.setTimeout(finish, 15e3);
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        const ctx = new AC();
        try {
          ctx.resume();
        } catch (e2) {
        }
        const bin = atob(voiceData_default.split(",")[1]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const play = (buf) => {
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.onended = () => {
            lg("ended");
            finish();
          };
          src.start(0);
          lg("start:" + ctx.state + ":" + buf.duration.toFixed(2));
          window.setTimeout(finish, Math.ceil(buf.duration * 1e3) + 1500);
        };
        const p = ctx.decodeAudioData(bytes.buffer.slice(0), play, fail);
        if (p && typeof p.catch === "function") p.catch(fail);
      } catch (e2) {
        fail();
      }
    };
    const [names, setNames] = (0, import_react30.useState)(Array(MAX).fill(""));
    const used = names.slice(0, count);
    const ready = used.every(validName);
    const lines = used.map((n, i) => `${i + 1}. ${n.trim()}`).join("\n");
    const msg = `\u{1F44B} \u0623\u0647\u0644\u064B\u0627 \u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649\u060C \u0639\u0627\u064A\u0632 \u0623\u062D\u062C\u0632 \u0641\u064A \u{1F393} ${grade}\u060C \u0645\u062C\u0645\u0648\u0639\u0629 \u{1F5D3}\uFE0F ${days} ${time}.
\u{1F465} \u0639\u062F\u062F \u0627\u0644\u0637\u0644\u0627\u0628: ${count}
\u{1F4DD} \u0627\u0644\u0623\u0633\u0645\u0627\u0621:
${lines}`;
    const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    href0.current = href;
    if (sent) return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-form mk-welcome", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-welcome-icon", children: "\u2713" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h4", { className: "mk-welcome-title", children: "\u0623\u0647\u0644\u064B\u0627 \u0628\u064A\u0643 \u0641\u064A \u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mk-welcome-text", children: `\u0627\u062A\u0641\u062A\u062D\u062A \u0644\u0643 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062D\u062C\u0632 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 (${grade} \xB7 ${days} ${time}). \u062F\u0648\u0633 \u0625\u0631\u0633\u0627\u0644 \u0647\u0646\u0627\u0643 \u0639\u0634\u0627\u0646 \u062A\u0648\u0635\u0644\u060C \u0648\u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649 \u0647\u064A\u0631\u062F \u0639\u0644\u064A\u0643.` }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "mk-note", children: [
        "\u0644\u0648 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0627 \u0627\u062A\u0641\u062A\u062D\u0634 \u062F\u0648\u0633 ",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { href, target: "_blank", rel: "noopener noreferrer", children: "\u0647\u0646\u0627" }),
        "."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "mk-link-btn", onClick: () => {
        setSent(false);
        setPhase("form");
      }, children: "\u0631\u062C\u0648\u0639 \u0644\u0644\u0641\u0648\u0631\u0645" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "mk-link-btn", onClick: onClose, children: "\u0625\u063A\u0644\u0627\u0642" })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-form", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-form-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("strong", { children: `\u062D\u062C\u0632: ${grade} \xB7 ${days} ${time}` }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "mk-x", onClick: onClose, "aria-label": "\u0625\u063A\u0644\u0627\u0642", children: "\xD7" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-label", children: "\u0643\u0627\u0645 \u0637\u0627\u0644\u0628 \u0647\u064A\u062D\u062C\u0632\u0648\u0627\u061F" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-counts", children: Array.from({ length: MAX }, (_2, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "mk-count-btn" + (n === count ? " is-on" : ""), onClick: () => setCount(n), children: n }, n)) }),
      used.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("label", { className: "mk-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-label", children: count === 1 ? "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u062B\u0644\u0627\u062B\u064A" : `\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 ${ordinal[i]} \u062B\u0644\u0627\u062B\u064A` }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "input",
          {
            className: "mk-input",
            type: "text",
            value: n,
            placeholder: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644 \u0648\u0627\u0644\u0623\u0628 \u0648\u0627\u0644\u062C\u062F",
            onChange: (e2) => {
              const v = e2.target.value;
              const prev = wordCount(n);
              const now = wordCount(v);
              if (now > prev && now <= 3) playClip("t" + now);
              else if (now < prev) playClip(delClip(n, v));
              setNames((p) => p.map((x2, j) => j === i ? v : x2));
            }
          }
        ),
        n.trim() !== "" && !validName(n) && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-err", children: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u062B\u0644\u0627\u062B\u064A" })
      ] }, i)),
      phase === "playing" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mk-note mk-playing", role: "status", children: "\u{1F50A} \u0627\u0633\u0645\u0639 \u062A\u0631\u062D\u064A\u0628 \u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649\u2026 \u0648\u0628\u0639\u062F\u0647\u0627 \u0647\u064A\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628." }) : phase === "blocked" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mk-note", children: "\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627. \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u062A\u0643\u0645\u0644:" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "mk-send", href, target: "_blank", rel: "noopener noreferrer", onClick: () => setPhase("opened"), children: "\u0643\u0645\u0651\u0644 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u2197" })
      ] }) : phase === "opened" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "mk-note", role: "status", children: [
        "\u0627\u062A\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628. \u0644\u0648 \u0645\u0627 \u0627\u062A\u0641\u062A\u062D\u0634 \u062F\u0648\u0633 ",
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { href, target: "_blank", rel: "noopener noreferrer", children: "\u0647\u0646\u0627" }),
        "."
      ] }) : ready ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "mk-send", onClick: startSend, children: "\u0627\u0628\u0639\u062A \u0627\u0644\u062D\u062C\u0632 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u2197" }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mk-note", children: "\u0627\u0645\u0644\u0627 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u062B\u0644\u0627\u062B\u064A\u0629 \u0639\u0634\u0627\u0646 \u0632\u0631\u0627\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u064A\u0638\u0647\u0631." })
    ] });
  }
  function App() {
    const [sel, setSel] = (0, import_react30.useState)(null);
    const total = data2.grades.reduce((s, g) => s + g.groups.length, 0);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(cu, { lang: "ar", dir: "rtl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "mk-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-hero-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("img", { className: "mk-portrait", src: portrait, alt: "\u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649 \u062E\u0644\u064A\u0644", width: "400", height: "430" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("img", { className: "mk-logo", src: logo, alt: "MK English", width: "90", height: "90" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-badge", children: "\u{1F3F7}\uFE0F MK \xB7 \u0645\u0646\u0638\u0645\u0629" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h1", { className: "mk-name", children: "\u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649 \u062E\u0644\u064A\u0644" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "mk-role", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-ic", "aria-hidden": "true", children: "\u{1F4DA}" }),
          " \u0645\u062F\u0631\u0633 \u0644\u063A\u0629 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \xB7 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A \u0648\u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "mk-place", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-ic", "aria-hidden": "true", children: "\u{1F4CD}" }),
          " \u0627\u0644\u0645\u062D\u0645\u0648\u062F\u064A\u0629\u060C \u0627\u0644\u0645\u0646\u0634\u064A\u0629"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-cta", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Eo, { href: data2.general, variant: "primary", pill: true, children: "\u{1F4AC} \u0627\u062D\u062C\u0632 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Vo, { label: "\u{1F5D3}\uFE0F \u0627\u062D\u062C\u0632 \u0645\u062C\u0645\u0648\u0639\u062A\u0643", heading: true, children: data2.grades.map((g) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "mk-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-card-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("h3", { className: "mk-grade-title", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-ic", "aria-hidden": "true", children: g.id.startsWith("bac") ? "\u{1F393}" : "\u{1F4DA}" }),
            " ",
            g.name
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-count", children: g.groups.length === 1 ? "\u0645\u062C\u0645\u0648\u0639\u0629 \u0648\u0627\u062D\u062F\u0629" : g.groups.length === 2 ? "\u0645\u062C\u0645\u0648\u0639\u062A\u064A\u0646" : `${g.groups.length} \u0645\u062C\u0645\u0648\u0639\u0627\u062A` })
        ] }),
        g.groups.map((x2) => {
          const key = g.id + x2.days + x2.time;
          return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_react30.default.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "mk-slot" + (sel === key ? " is-open" : ""), onClick: () => {
              if (sel !== key) funPlay();
              setSel(sel === key ? null : key);
            }, "aria-expanded": sel === key, children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "mk-slot-text", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "mk-days", children: [
                  "\u{1F5D3}\uFE0F ",
                  x2.days
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "mk-time", children: [
                  "\u{1F552} ",
                  x2.time
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "mk-book", children: "\u{1F4AC} \u0627\u062D\u062C\u0632 \u2190" })
            ] }),
            sel === key && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(BookingForm, { grade: g.name, days: x2.days, time: x2.time, onClose: () => setSel(null) })
          ] }, key);
        })
      ] }, g.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mk-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-box mk-box-contact", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Vo, { label: "\u{1F4DE} \u0627\u0644\u062A\u0648\u0627\u0635\u0644", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)($d, { collection: "contact" }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-box mk-box-place", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Vo, { label: "\u{1F4CD} \u0627\u0644\u0645\u0643\u0627\u0646", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)($d, { collection: "place" }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mk-box mk-box-about", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Vo, { label: "\u{1F393} \u0639\u0646 \u0627\u0644\u0645\u062F\u0631\u0633", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)($d, { collection: "about" }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Jo, { children: "\u0627\u0644\u062D\u062C\u0632 \u0628\u064A\u062A\u0645 \u0628\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0645\u0639 \u0645\u0633\u062A\u0631 \u0645\u0635\u0637\u0641\u0649." })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime28.jsx)(FileRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(App, {}) }));
})();
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
