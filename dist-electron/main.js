var gu = Object.defineProperty;
var vu = (e, r, t) => r in e ? gu(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var de = (e, r, t) => vu(e, typeof r != "symbol" ? r + "" : r, t);
import { app as na, BrowserWindow as _r, ipcMain as Ze, dialog as gt, shell as U0, Tray as wu, nativeImage as _u, Menu as yu } from "electron";
import De from "node:fs/promises";
import { existsSync as ze, watch as Su, createReadStream as Eu, createWriteStream as W0 } from "node:fs";
import Ae from "node:path";
import { fileURLToPath as ku } from "node:url";
import Tu from "node:http";
import Au from "node:os";
import { Readable as $0 } from "node:stream";
import { pipeline as H0 } from "node:stream/promises";
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var Ti = {};
Ti.version = "0.18.5";
var wo = 1252, Fu = [874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 1e4], Ms = {
  /*::[*/
  0: 1252,
  /* ANSI */
  /*::[*/
  1: 65001,
  /* DEFAULT */
  /*::[*/
  2: 65001,
  /* SYMBOL */
  /*::[*/
  77: 1e4,
  /* MAC */
  /*::[*/
  128: 932,
  /* SHIFTJIS */
  /*::[*/
  129: 949,
  /* HANGUL */
  /*::[*/
  130: 1361,
  /* JOHAB */
  /*::[*/
  134: 936,
  /* GB2312 */
  /*::[*/
  136: 950,
  /* CHINESEBIG5 */
  /*::[*/
  161: 1253,
  /* GREEK */
  /*::[*/
  162: 1254,
  /* TURKISH */
  /*::[*/
  163: 1258,
  /* VIETNAMESE */
  /*::[*/
  177: 1255,
  /* HEBREW */
  /*::[*/
  178: 1256,
  /* ARABIC */
  /*::[*/
  186: 1257,
  /* BALTIC */
  /*::[*/
  204: 1251,
  /* RUSSIAN */
  /*::[*/
  222: 874,
  /* THAI */
  /*::[*/
  238: 1250,
  /* EASTEUROPE */
  /*::[*/
  255: 1252,
  /* OEM */
  /*::[*/
  69: 6969
  /* MISC */
}, Us = function(e) {
  Fu.indexOf(e) != -1 && (wo = Ms[0] = e);
};
function bu() {
  Us(1252);
}
var Sr = function(e) {
  Us(e);
};
function Ws() {
  Sr(1200), bu();
}
function V0(e) {
  for (var r = [], t = 0, a = e.length; t < a; ++t) r[t] = e.charCodeAt(t);
  return r;
}
function Cu(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t) + (e.charCodeAt(2 * t + 1) << 8));
  return r.join("");
}
function _o(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t + 1) + (e.charCodeAt(2 * t) << 8));
  return r.join("");
}
var kn = function(e) {
  var r = e.charCodeAt(0), t = e.charCodeAt(1);
  return r == 255 && t == 254 ? Cu(e.slice(2)) : r == 254 && t == 255 ? _o(e.slice(2)) : r == 65279 ? e.slice(1) : e;
}, ui = function(r) {
  return String.fromCharCode(r);
}, z0 = function(r) {
  return String.fromCharCode(r);
}, Ln, ta = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function Mn(e) {
  for (var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, f = 0, o = 0, c = 0; c < e.length; )
    t = e.charCodeAt(c++), i = t >> 2, a = e.charCodeAt(c++), s = (t & 3) << 4 | a >> 4, n = e.charCodeAt(c++), f = (a & 15) << 2 | n >> 6, o = n & 63, isNaN(a) ? f = o = 64 : isNaN(n) && (o = 64), r += ta.charAt(i) + ta.charAt(s) + ta.charAt(f) + ta.charAt(o);
  return r;
}
function rr(e) {
  var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, f = 0, o = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var c = 0; c < e.length; )
    i = ta.indexOf(e.charAt(c++)), s = ta.indexOf(e.charAt(c++)), t = i << 2 | s >> 4, r += String.fromCharCode(t), f = ta.indexOf(e.charAt(c++)), a = (s & 15) << 4 | f >> 2, f !== 64 && (r += String.fromCharCode(a)), o = ta.indexOf(e.charAt(c++)), n = (f & 3) << 6 | o, o !== 64 && (r += String.fromCharCode(n));
  return r;
}
var Oe = /* @__PURE__ */ function() {
  return typeof Buffer < "u" && typeof process < "u" && typeof process.versions < "u" && !!process.versions.node;
}(), Yr = /* @__PURE__ */ function() {
  if (typeof Buffer < "u") {
    var e = !Buffer.from;
    if (!e) try {
      Buffer.from("foo", "utf8");
    } catch {
      e = !0;
    }
    return e ? function(r, t) {
      return t ? new Buffer(r, t) : new Buffer(r);
    } : Buffer.from.bind(Buffer);
  }
  return function() {
  };
}();
function ia(e) {
  return Oe ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
function j0(e) {
  return Oe ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
var er = function(r) {
  return Oe ? Yr(r, "binary") : r.split("").map(function(t) {
    return t.charCodeAt(0) & 255;
  });
};
function $i(e) {
  if (typeof ArrayBuffer > "u") return er(e);
  for (var r = new ArrayBuffer(e.length), t = new Uint8Array(r), a = 0; a != e.length; ++a) t[a] = e.charCodeAt(a) & 255;
  return r;
}
function ua(e) {
  if (Array.isArray(e)) return e.map(function(a) {
    return String.fromCharCode(a);
  }).join("");
  for (var r = [], t = 0; t < e.length; ++t) r[t] = String.fromCharCode(e[t]);
  return r.join("");
}
function Iu(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
function $s(e) {
  if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
  if (e instanceof ArrayBuffer) return $s(new Uint8Array(e));
  for (var r = new Array(e.length), t = 0; t < e.length; ++t) r[t] = e[t];
  return r;
}
var At = Oe ? function(e) {
  return Buffer.concat(e.map(function(r) {
    return Buffer.isBuffer(r) ? r : Yr(r);
  }));
} : function(e) {
  if (typeof Uint8Array < "u") {
    var r = 0, t = 0;
    for (r = 0; r < e.length; ++r) t += e[r].length;
    var a = new Uint8Array(t), n = 0;
    for (r = 0, t = 0; r < e.length; t += n, ++r)
      if (n = e[r].length, e[r] instanceof Uint8Array) a.set(e[r], t);
      else {
        if (typeof e[r] == "string")
          throw "wtf";
        a.set(new Uint8Array(e[r]), t);
      }
    return a;
  }
  return [].concat.apply([], e.map(function(i) {
    return Array.isArray(i) ? i : [].slice.call(i);
  }));
};
function Ou(e) {
  for (var r = [], t = 0, a = e.length + 250, n = ia(e.length + 255), i = 0; i < e.length; ++i) {
    var s = e.charCodeAt(i);
    if (s < 128) n[t++] = s;
    else if (s < 2048)
      n[t++] = 192 | s >> 6 & 31, n[t++] = 128 | s & 63;
    else if (s >= 55296 && s < 57344) {
      s = (s & 1023) + 64;
      var f = e.charCodeAt(++i) & 1023;
      n[t++] = 240 | s >> 8 & 7, n[t++] = 128 | s >> 2 & 63, n[t++] = 128 | f >> 6 & 15 | (s & 3) << 4, n[t++] = 128 | f & 63;
    } else
      n[t++] = 224 | s >> 12 & 15, n[t++] = 128 | s >> 6 & 63, n[t++] = 128 | s & 63;
    t > a && (r.push(n.slice(0, t)), t = 0, n = ia(65535), a = 65530);
  }
  return r.push(n.slice(0, t)), At(r);
}
var Gt = /\u0000/g, Tn = /[\u0001-\u0006]/g;
function Za(e) {
  for (var r = "", t = e.length - 1; t >= 0; ) r += e.charAt(t--);
  return r;
}
function Er(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ot("0", r - t.length) + t;
}
function Hs(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ot(" ", r - t.length) + t;
}
function Ai(e, r) {
  var t = "" + e;
  return t.length >= r ? t : t + ot(" ", r - t.length);
}
function Nu(e, r) {
  var t = "" + Math.round(e);
  return t.length >= r ? t : ot("0", r - t.length) + t;
}
function Bu(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ot("0", r - t.length) + t;
}
var G0 = /* @__PURE__ */ Math.pow(2, 32);
function Wa(e, r) {
  if (e > G0 || e < -G0) return Nu(e, r);
  var t = Math.round(e);
  return Bu(t, r);
}
function Fi(e, r) {
  return r = r || 0, e.length >= 7 + r && (e.charCodeAt(r) | 32) === 103 && (e.charCodeAt(r + 1) | 32) === 101 && (e.charCodeAt(r + 2) | 32) === 110 && (e.charCodeAt(r + 3) | 32) === 101 && (e.charCodeAt(r + 4) | 32) === 114 && (e.charCodeAt(r + 5) | 32) === 97 && (e.charCodeAt(r + 6) | 32) === 108;
}
var X0 = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"]
], as = [
  ["J", "Jan", "January"],
  ["F", "Feb", "February"],
  ["M", "Mar", "March"],
  ["A", "Apr", "April"],
  ["M", "May", "May"],
  ["J", "Jun", "June"],
  ["J", "Jul", "July"],
  ["A", "Aug", "August"],
  ["S", "Sep", "September"],
  ["O", "Oct", "October"],
  ["N", "Nov", "November"],
  ["D", "Dec", "December"]
];
function Du(e) {
  return e || (e = {}), e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "', e;
}
var Se = {
  0: "General",
  1: "0",
  2: "0.00",
  3: "#,##0",
  4: "#,##0.00",
  9: "0%",
  10: "0.00%",
  11: "0.00E+00",
  12: "# ?/?",
  13: "# ??/??",
  14: "m/d/yy",
  15: "d-mmm-yy",
  16: "d-mmm",
  17: "mmm-yy",
  18: "h:mm AM/PM",
  19: "h:mm:ss AM/PM",
  20: "h:mm",
  21: "h:mm:ss",
  22: "m/d/yy h:mm",
  37: "#,##0 ;(#,##0)",
  38: "#,##0 ;[Red](#,##0)",
  39: "#,##0.00;(#,##0.00)",
  40: "#,##0.00;[Red](#,##0.00)",
  45: "mm:ss",
  46: "[h]:mm:ss",
  47: "mmss.0",
  48: "##0.0E+0",
  49: "@",
  56: '"上午/下午 "hh"時"mm"分"ss"秒 "'
}, Y0 = {
  5: 37,
  6: 38,
  7: 39,
  8: 40,
  //  5 -> 37 ...  8 -> 40
  23: 0,
  24: 0,
  25: 0,
  26: 0,
  // 23 ->  0 ... 26 ->  0
  27: 14,
  28: 14,
  29: 14,
  30: 14,
  31: 14,
  // 27 -> 14 ... 31 -> 14
  50: 14,
  51: 14,
  52: 14,
  53: 14,
  54: 14,
  // 50 -> 14 ... 58 -> 14
  55: 14,
  56: 14,
  57: 14,
  58: 14,
  59: 1,
  60: 2,
  61: 3,
  62: 4,
  // 59 ->  1 ... 62 ->  4
  67: 9,
  68: 10,
  // 67 ->  9 ... 68 -> 10
  69: 12,
  70: 13,
  71: 14,
  // 69 -> 12 ... 71 -> 14
  72: 14,
  73: 15,
  74: 16,
  75: 17,
  // 72 -> 14 ... 75 -> 17
  76: 20,
  77: 21,
  78: 22,
  // 76 -> 20 ... 78 -> 22
  79: 45,
  80: 46,
  81: 47,
  // 79 -> 45 ... 81 -> 47
  82: 0
  // 82 ->  0 ... 65536 -> 0 (omitted)
}, Pu = {
  //  5 -- Currency,   0 decimal, black negative
  5: '"$"#,##0_);\\("$"#,##0\\)',
  63: '"$"#,##0_);\\("$"#,##0\\)',
  //  6 -- Currency,   0 decimal, red   negative
  6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  //  7 -- Currency,   2 decimal, black negative
  7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  //  8 -- Currency,   2 decimal, red   negative
  8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  // 41 -- Accounting, 0 decimal, No Symbol
  41: '_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',
  // 42 -- Accounting, 0 decimal, $  Symbol
  42: '_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',
  // 43 -- Accounting, 2 decimal, No Symbol
  43: '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',
  // 44 -- Accounting, 2 decimal, $  Symbol
  44: '_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)'
};
function bi(e, r, t) {
  for (var a = e < 0 ? -1 : 1, n = e * a, i = 0, s = 1, f = 0, o = 1, c = 0, l = 0, u = Math.floor(n); c < r && (u = Math.floor(n), f = u * s + i, l = u * c + o, !(n - u < 5e-8)); )
    n = 1 / (n - u), i = s, s = f, o = c, c = l;
  if (l > r && (c > r ? (l = o, f = i) : (l = c, f = s)), !t) return [0, a * f, l];
  var h = Math.floor(a * f / l);
  return [h, a * f - h * l, l];
}
function ya(e, r, t) {
  if (e > 2958465 || e < 0) return null;
  var a = e | 0, n = Math.floor(86400 * (e - a)), i = 0, s = [], f = { D: a, T: n, u: 86400 * (e - a) - n, y: 0, m: 0, d: 0, H: 0, M: 0, S: 0, q: 0 };
  if (Math.abs(f.u) < 1e-6 && (f.u = 0), r && r.date1904 && (a += 1462), f.u > 0.9999 && (f.u = 0, ++n == 86400 && (f.T = n = 0, ++a, ++f.D)), a === 60)
    s = t ? [1317, 10, 29] : [1900, 2, 29], i = 3;
  else if (a === 0)
    s = t ? [1317, 8, 29] : [1900, 1, 0], i = 6;
  else {
    a > 60 && --a;
    var o = new Date(1900, 0, 1);
    o.setDate(o.getDate() + a - 1), s = [o.getFullYear(), o.getMonth() + 1, o.getDate()], i = o.getDay(), a < 60 && (i = (i + 6) % 7), t && (i = $u(o, s));
  }
  return f.y = s[0], f.m = s[1], f.d = s[2], f.S = n % 60, n = Math.floor(n / 60), f.M = n % 60, n = Math.floor(n / 60), f.H = n, f.q = i, f;
}
var yo = /* @__PURE__ */ new Date(1899, 11, 31, 0, 0, 0), Ru = /* @__PURE__ */ yo.getTime(), Lu = /* @__PURE__ */ new Date(1900, 2, 1, 0, 0, 0);
function So(e, r) {
  var t = /* @__PURE__ */ e.getTime();
  return r ? t -= 1461 * 24 * 60 * 60 * 1e3 : e >= Lu && (t += 24 * 60 * 60 * 1e3), (t - (Ru + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ yo.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3);
}
function Vs(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function Mu(e) {
  return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function Uu(e) {
  var r = e < 0 ? 12 : 11, t = Vs(e.toFixed(12));
  return t.length <= r || (t = e.toPrecision(10), t.length <= r) ? t : e.toExponential(5);
}
function Wu(e) {
  var r = Vs(e.toFixed(11));
  return r.length > (e < 0 ? 12 : 11) || r === "0" || r === "-0" ? e.toPrecision(6) : r;
}
function Un(e) {
  var r = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E), t;
  return r >= -4 && r <= -1 ? t = e.toPrecision(10 + r) : Math.abs(r) <= 9 ? t = Uu(e) : r === 10 ? t = e.toFixed(10).substr(0, 12) : t = Wu(e), Vs(Mu(t.toUpperCase()));
}
function Fa(e, r) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      return e ? "TRUE" : "FALSE";
    case "number":
      return (e | 0) === e ? e.toString(10) : Un(e);
    case "undefined":
      return "";
    case "object":
      if (e == null) return "";
      if (e instanceof Date) return mr(14, So(e, r && r.date1904), r);
  }
  throw new Error("unsupported value in General format: " + e);
}
function $u(e, r) {
  r[0] -= 581;
  var t = e.getDay();
  return e < 60 && (t = (t + 6) % 7), t;
}
function Hu(e, r, t, a) {
  var n = "", i = 0, s = 0, f = t.y, o, c = 0;
  switch (e) {
    case 98:
      f = t.y + 543;
    case 121:
      switch (r.length) {
        case 1:
        case 2:
          o = f % 100, c = 2;
          break;
        default:
          o = f % 1e4, c = 4;
          break;
      }
      break;
    case 109:
      switch (r.length) {
        case 1:
        case 2:
          o = t.m, c = r.length;
          break;
        case 3:
          return as[t.m - 1][1];
        case 5:
          return as[t.m - 1][0];
        default:
          return as[t.m - 1][2];
      }
      break;
    case 100:
      switch (r.length) {
        case 1:
        case 2:
          o = t.d, c = r.length;
          break;
        case 3:
          return X0[t.q][0];
        default:
          return X0[t.q][1];
      }
      break;
    case 104:
      switch (r.length) {
        case 1:
        case 2:
          o = 1 + (t.H + 11) % 12, c = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 72:
      switch (r.length) {
        case 1:
        case 2:
          o = t.H, c = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 77:
      switch (r.length) {
        case 1:
        case 2:
          o = t.M, c = r.length;
          break;
        default:
          throw "bad minute format: " + r;
      }
      break;
    case 115:
      if (r != "s" && r != "ss" && r != ".0" && r != ".00" && r != ".000") throw "bad second format: " + r;
      return t.u === 0 && (r == "s" || r == "ss") ? Er(t.S, r.length) : (a >= 2 ? s = a === 3 ? 1e3 : 100 : s = a === 1 ? 10 : 1, i = Math.round(s * (t.S + t.u)), i >= 60 * s && (i = 0), r === "s" ? i === 0 ? "0" : "" + i / s : (n = Er(i, 2 + a), r === "ss" ? n.substr(0, 2) : "." + n.substr(2, r.length - 1)));
    case 90:
      switch (r) {
        case "[h]":
        case "[hh]":
          o = t.D * 24 + t.H;
          break;
        case "[m]":
        case "[mm]":
          o = (t.D * 24 + t.H) * 60 + t.M;
          break;
        case "[s]":
        case "[ss]":
          o = ((t.D * 24 + t.H) * 60 + t.M) * 60 + Math.round(t.S + t.u);
          break;
        default:
          throw "bad abstime format: " + r;
      }
      c = r.length === 3 ? 1 : 2;
      break;
    case 101:
      o = f, c = 1;
      break;
  }
  var l = c > 0 ? Er(o, c) : "";
  return l;
}
function ra(e) {
  var r = 3;
  if (e.length <= r) return e;
  for (var t = e.length % r, a = e.substr(0, t); t != e.length; t += r) a += (a.length > 0 ? "," : "") + e.substr(t, r);
  return a;
}
var Eo = /%/g;
function Vu(e, r, t) {
  var a = r.replace(Eo, ""), n = r.length - a.length;
  return Hr(e, a, t * Math.pow(10, 2 * n)) + ot("%", n);
}
function zu(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return Hr(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function ko(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + ko(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), t.indexOf("e") === -1) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      for (t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i); t.substr(0, 2) === "0."; )
        t = t.charAt(0) + t.substr(2, n) + "." + t.substr(2 + n), t = t.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
      t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(f, o, c, l) {
      return o + c + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
var To = /# (\?+)( ?)\/( ?)(\d+)/;
function ju(e, r, t) {
  var a = parseInt(e[4], 10), n = Math.round(r * a), i = Math.floor(n / a), s = n - i * a, f = a;
  return t + (i === 0 ? "" : "" + i) + " " + (s === 0 ? ot(" ", e[1].length + 1 + e[4].length) : Hs(s, e[1].length) + e[2] + "/" + e[3] + Er(f, e[4].length));
}
function Gu(e, r, t) {
  return t + (r === 0 ? "" : "" + r) + ot(" ", e[1].length + 2 + e[4].length);
}
var Ao = /^#*0*\.([0#]+)/, Fo = /\).*[0#]/, bo = /\(###\) ###\\?-####/;
function zt(e) {
  for (var r = "", t, a = 0; a != e.length; ++a) switch (t = e.charCodeAt(a)) {
    case 35:
      break;
    case 63:
      r += " ";
      break;
    case 48:
      r += "0";
      break;
    default:
      r += String.fromCharCode(t);
  }
  return r;
}
function K0(e, r) {
  var t = Math.pow(10, r);
  return "" + Math.round(e * t) / t;
}
function J0(e, r) {
  var t = e - Math.floor(e), a = Math.pow(10, r);
  return r < ("" + Math.round(t * a)).length ? 0 : Math.round(t * a);
}
function Xu(e, r) {
  return r < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, r))).length ? 1 : 0;
}
function Yu(e) {
  return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function or(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Fo)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? or("n", a, t) : "(" + or("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return zu(e, r, t);
  if (r.indexOf("%") !== -1) return Vu(e, r, t);
  if (r.indexOf("E") !== -1) return ko(r, t);
  if (r.charCodeAt(0) === 36) return "$" + or(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, f, o = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + Wa(o, r.length);
  if (r.match(/^[#?]+$/))
    return n = Wa(t, 0), n === "0" && (n = ""), n.length > r.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(To)) return ju(i, o, c);
  if (r.match(/^#+0+$/)) return c + Wa(o, r.length - r.indexOf("0"));
  if (i = r.match(Ao))
    return n = K0(t, i[1].length).replace(/^([^\.]+)$/, "$1." + zt(i[1])).replace(/\.$/, "." + zt(i[1])).replace(/\.(\d*)$/, function(p, d) {
      return "." + d + ot("0", zt(
        /*::(*/
        i[1]
      ).length - d.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + K0(o, i[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + ra(Wa(o, 0));
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + or(e, r, -t) : ra("" + (Math.floor(t) + Xu(t, i[1].length))) + "." + Er(J0(t, i[1].length), i[1].length);
  if (i = r.match(/^#,#*,#0/)) return or(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Za(or(e, r.replace(/[\\-]/g, ""), t)), s = 0, Za(Za(r.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (r.match(bo))
    return n = or(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = bi(o, Math.pow(10, s) - 1, !1), n = "" + c, l = Hr(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Ai(f[2], s), l.length < i[4].length && (l = zt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = bi(o, Math.pow(10, s) - 1, !0), c + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Hs(f[1], s) + i[2] + "/" + i[3] + Ai(f[2], s) : ot(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = Wa(t, 0), r.length <= n.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0?]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, h = r.length - n.length - u;
    return zt(r.substr(0, u) + n + r.substr(r.length - h));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return s = J0(t, i[1].length), t < 0 ? "-" + or(e, r, -t) : ra(Yu(t)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? Er(0, 3 - p.length) : "") + p;
    }) + "." + Er(s, i[1].length);
  switch (r) {
    case "###,##0.00":
      return or(e, "#,##0.00", t);
    case "###,###":
    case "##,###":
    case "#,###":
      var x = ra(Wa(o, 0));
      return x !== "0" ? c + x : "";
    case "###,###.00":
      return or(e, "###,##0.00", t).replace(/^0\./, ".");
    case "#,###.00":
      return or(e, "#,##0.00", t).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + r + "|");
}
function Ku(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return Hr(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function Ju(e, r, t) {
  var a = r.replace(Eo, ""), n = r.length - a.length;
  return Hr(e, a, t * Math.pow(10, 2 * n)) + ot("%", n);
}
function Co(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + Co(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), !t.match(/[Ee]/)) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i), t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(f, o, c, l) {
      return o + c + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
function Ir(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Fo)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? Ir("n", a, t) : "(" + Ir("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return Ku(e, r, t);
  if (r.indexOf("%") !== -1) return Ju(e, r, t);
  if (r.indexOf("E") !== -1) return Co(r, t);
  if (r.charCodeAt(0) === 36) return "$" + Ir(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, f, o = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + Er(o, r.length);
  if (r.match(/^[#?]+$/))
    return n = "" + t, t === 0 && (n = ""), n.length > r.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(To)) return Gu(i, o, c);
  if (r.match(/^#+0+$/)) return c + Er(o, r.length - r.indexOf("0"));
  if (i = r.match(Ao))
    return n = ("" + t).replace(/^([^\.]+)$/, "$1." + zt(i[1])).replace(/\.$/, "." + zt(i[1])), n = n.replace(/\.(\d*)$/, function(p, d) {
      return "." + d + ot("0", zt(i[1]).length - d.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + ("" + o).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + ra("" + o);
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + Ir(e, r, -t) : ra("" + t) + "." + ot("0", i[1].length);
  if (i = r.match(/^#,#*,#0/)) return Ir(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Za(Ir(e, r.replace(/[\\-]/g, ""), t)), s = 0, Za(Za(r.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (r.match(bo))
    return n = Ir(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = bi(o, Math.pow(10, s) - 1, !1), n = "" + c, l = Hr(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Ai(f[2], s), l.length < i[4].length && (l = zt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = bi(o, Math.pow(10, s) - 1, !0), c + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Hs(f[1], s) + i[2] + "/" + i[3] + Ai(f[2], s) : ot(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = "" + t, r.length <= n.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, h = r.length - n.length - u;
    return zt(r.substr(0, u) + n + r.substr(r.length - h));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return t < 0 ? "-" + Ir(e, r, -t) : ra("" + t).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? Er(0, 3 - p.length) : "") + p;
    }) + "." + Er(0, i[1].length);
  switch (r) {
    case "###,###":
    case "##,###":
    case "#,###":
      var x = ra("" + o);
      return x !== "0" ? c + x : "";
    default:
      if (r.match(/\.[0#?]*$/)) return Ir(e, r.slice(0, r.lastIndexOf(".")), t) + zt(r.slice(r.lastIndexOf(".")));
  }
  throw new Error("unsupported format |" + r + "|");
}
function Hr(e, r, t) {
  return (t | 0) === t ? Ir(e, r, t) : or(e, r, t);
}
function Zu(e) {
  for (var r = [], t = !1, a = 0, n = 0; a < e.length; ++a) switch (
    /*cc=*/
    e.charCodeAt(a)
  ) {
    case 34:
      t = !t;
      break;
    case 95:
    case 42:
    case 92:
      ++a;
      break;
    case 59:
      r[r.length] = e.substr(n, a - n), n = a + 1;
  }
  if (r[r.length] = e.substr(n), t === !0) throw new Error("Format |" + e + "| unterminated string ");
  return r;
}
var Io = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function fn(e) {
  for (var r = 0, t = "", a = ""; r < e.length; )
    switch (t = e.charAt(r)) {
      case "G":
        Fi(e, r) && (r += 6), r++;
        break;
      case '"':
        for (
          ;
          /*cc=*/
          e.charCodeAt(++r) !== 34 && r < e.length;
        )
          ;
        ++r;
        break;
      case "\\":
        r += 2;
        break;
      case "_":
        r += 2;
        break;
      case "@":
        ++r;
        break;
      case "B":
      case "b":
        if (e.charAt(r + 1) === "1" || e.charAt(r + 1) === "2") return !0;
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        return !0;
      case "A":
      case "a":
      case "上":
        if (e.substr(r, 3).toUpperCase() === "A/P" || e.substr(r, 5).toUpperCase() === "AM/PM" || e.substr(r, 5).toUpperCase() === "上午/下午") return !0;
        ++r;
        break;
      case "[":
        for (a = t; e.charAt(r++) !== "]" && r < e.length; ) a += e.charAt(r);
        if (a.match(Io)) return !0;
        break;
      case ".":
      case "0":
      case "#":
        for (; r < e.length && ("0#?.,E+-%".indexOf(t = e.charAt(++r)) > -1 || t == "\\" && e.charAt(r + 1) == "-" && "0#".indexOf(e.charAt(r + 2)) > -1); )
          ;
        break;
      case "?":
        for (; e.charAt(++r) === t; )
          ;
        break;
      case "*":
        ++r, (e.charAt(r) == " " || e.charAt(r) == "*") && ++r;
        break;
      case "(":
      case ")":
        ++r;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (; r < e.length && "0123456789".indexOf(e.charAt(++r)) > -1; )
          ;
        break;
      case " ":
        ++r;
        break;
      default:
        ++r;
        break;
    }
  return !1;
}
function qu(e, r, t, a) {
  for (var n = [], i = "", s = 0, f = "", o = "t", c, l, u, h = "H"; s < e.length; )
    switch (f = e.charAt(s)) {
      case "G":
        if (!Fi(e, s)) throw new Error("unrecognized character " + f + " in " + e);
        n[n.length] = { t: "G", v: "General" }, s += 7;
        break;
      case '"':
        for (i = ""; (u = e.charCodeAt(++s)) !== 34 && s < e.length; ) i += String.fromCharCode(u);
        n[n.length] = { t: "t", v: i }, ++s;
        break;
      case "\\":
        var x = e.charAt(++s), p = x === "(" || x === ")" ? x : "t";
        n[n.length] = { t: p, v: x }, ++s;
        break;
      case "_":
        n[n.length] = { t: "t", v: " " }, s += 2;
        break;
      case "@":
        n[n.length] = { t: "T", v: r }, ++s;
        break;
      case "B":
      case "b":
        if (e.charAt(s + 1) === "1" || e.charAt(s + 1) === "2") {
          if (c == null && (c = ya(r, t, e.charAt(s + 1) === "2"), c == null))
            return "";
          n[n.length] = { t: "X", v: e.substr(s, 2) }, o = f, s += 2;
          break;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
        f = f.toLowerCase();
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        if (r < 0 || c == null && (c = ya(r, t), c == null))
          return "";
        for (i = f; ++s < e.length && e.charAt(s).toLowerCase() === f; ) i += f;
        f === "m" && o.toLowerCase() === "h" && (f = "M"), f === "h" && (f = h), n[n.length] = { t: f, v: i }, o = f;
        break;
      case "A":
      case "a":
      case "上":
        var d = { t: f, v: f };
        if (c == null && (c = ya(r, t)), e.substr(s, 3).toUpperCase() === "A/P" ? (c != null && (d.v = c.H >= 12 ? "P" : "A"), d.t = "T", h = "h", s += 3) : e.substr(s, 5).toUpperCase() === "AM/PM" ? (c != null && (d.v = c.H >= 12 ? "PM" : "AM"), d.t = "T", s += 5, h = "h") : e.substr(s, 5).toUpperCase() === "上午/下午" ? (c != null && (d.v = c.H >= 12 ? "下午" : "上午"), d.t = "T", s += 5, h = "h") : (d.t = "t", ++s), c == null && d.t === "T") return "";
        n[n.length] = d, o = f;
        break;
      case "[":
        for (i = f; e.charAt(s++) !== "]" && s < e.length; ) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(Io)) {
          if (c == null && (c = ya(r, t), c == null))
            return "";
          n[n.length] = { t: "Z", v: i.toLowerCase() }, o = i.charAt(1);
        } else i.indexOf("$") > -1 && (i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$", fn(e) || (n[n.length] = { t: "t", v: i }));
        break;
      case ".":
        if (c != null) {
          for (i = f; ++s < e.length && (f = e.charAt(s)) === "0"; ) i += f;
          n[n.length] = { t: "s", v: i };
          break;
        }
      case "0":
      case "#":
        for (i = f; ++s < e.length && "0#?.,E+-%".indexOf(f = e.charAt(s)) > -1; ) i += f;
        n[n.length] = { t: "n", v: i };
        break;
      case "?":
        for (i = f; e.charAt(++s) === f; ) i += f;
        n[n.length] = { t: f, v: i }, o = f;
        break;
      case "*":
        ++s, (e.charAt(s) == " " || e.charAt(s) == "*") && ++s;
        break;
      case "(":
      case ")":
        n[n.length] = { t: a === 1 ? "t" : f, v: f }, ++s;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        for (i = f; s < e.length && "0123456789".indexOf(e.charAt(++s)) > -1; ) i += e.charAt(s);
        n[n.length] = { t: "D", v: i };
        break;
      case " ":
        n[n.length] = { t: f, v: f }, ++s;
        break;
      case "$":
        n[n.length] = { t: "t", v: "$" }, ++s;
        break;
      default:
        if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(f) === -1) throw new Error("unrecognized character " + f + " in " + e);
        n[n.length] = { t: "t", v: f }, ++s;
        break;
    }
  var m = 0, w = 0, S;
  for (s = n.length - 1, o = "t"; s >= 0; --s)
    switch (n[s].t) {
      case "h":
      case "H":
        n[s].t = h, o = "h", m < 1 && (m = 1);
        break;
      case "s":
        (S = n[s].v.match(/\.0+$/)) && (w = Math.max(w, S[0].length - 1)), m < 3 && (m = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        o = n[s].t;
        break;
      case "m":
        o === "s" && (n[s].t = "M", m < 2 && (m = 2));
        break;
      case "X":
        break;
      case "Z":
        m < 1 && n[s].v.match(/[Hh]/) && (m = 1), m < 2 && n[s].v.match(/[Mm]/) && (m = 2), m < 3 && n[s].v.match(/[Ss]/) && (m = 3);
    }
  switch (m) {
    case 0:
      break;
    case 1:
      c.u >= 0.5 && (c.u = 0, ++c.S), c.S >= 60 && (c.S = 0, ++c.M), c.M >= 60 && (c.M = 0, ++c.H);
      break;
    case 2:
      c.u >= 0.5 && (c.u = 0, ++c.S), c.S >= 60 && (c.S = 0, ++c.M);
      break;
  }
  var v = "", N;
  for (s = 0; s < n.length; ++s)
    switch (n[s].t) {
      case "t":
      case "T":
      case " ":
      case "D":
        break;
      case "X":
        n[s].v = "", n[s].t = ";";
        break;
      case "d":
      case "m":
      case "y":
      case "h":
      case "H":
      case "M":
      case "s":
      case "e":
      case "b":
      case "Z":
        n[s].v = Hu(n[s].t.charCodeAt(0), n[s].v, c, w), n[s].t = "t";
        break;
      case "n":
      case "?":
        for (N = s + 1; n[N] != null && ((f = n[N].t) === "?" || f === "D" || (f === " " || f === "t") && n[N + 1] != null && (n[N + 1].t === "?" || n[N + 1].t === "t" && n[N + 1].v === "/") || n[s].t === "(" && (f === " " || f === "n" || f === ")") || f === "t" && (n[N].v === "/" || n[N].v === " " && n[N + 1] != null && n[N + 1].t == "?")); )
          n[s].v += n[N].v, n[N] = { v: "", t: ";" }, ++N;
        v += n[s].v, s = N - 1;
        break;
      case "G":
        n[s].t = "t", n[s].v = Fa(r, t);
        break;
    }
  var E = "", O, T;
  if (v.length > 0) {
    v.charCodeAt(0) == 40 ? (O = r < 0 && v.charCodeAt(0) === 45 ? -r : r, T = Hr("n", v, O)) : (O = r < 0 && a > 1 ? -r : r, T = Hr("n", v, O), O < 0 && n[0] && n[0].t == "t" && (T = T.substr(1), n[0].v = "-" + n[0].v)), N = T.length - 1;
    var U = n.length;
    for (s = 0; s < n.length; ++s) if (n[s] != null && n[s].t != "t" && n[s].v.indexOf(".") > -1) {
      U = s;
      break;
    }
    var C = n.length;
    if (U === n.length && T.indexOf("E") === -1) {
      for (s = n.length - 1; s >= 0; --s)
        n[s] == null || "n?".indexOf(n[s].t) === -1 || (N >= n[s].v.length - 1 ? (N -= n[s].v.length, n[s].v = T.substr(N + 1, n[s].v.length)) : N < 0 ? n[s].v = "" : (n[s].v = T.substr(0, N + 1), N = -1), n[s].t = "t", C = s);
      N >= 0 && C < n.length && (n[C].v = T.substr(0, N + 1) + n[C].v);
    } else if (U !== n.length && T.indexOf("E") === -1) {
      for (N = T.indexOf(".") - 1, s = U; s >= 0; --s)
        if (!(n[s] == null || "n?".indexOf(n[s].t) === -1)) {
          for (l = n[s].v.indexOf(".") > -1 && s === U ? n[s].v.indexOf(".") - 1 : n[s].v.length - 1, E = n[s].v.substr(l + 1); l >= 0; --l)
            N >= 0 && (n[s].v.charAt(l) === "0" || n[s].v.charAt(l) === "#") && (E = T.charAt(N--) + E);
          n[s].v = E, n[s].t = "t", C = s;
        }
      for (N >= 0 && C < n.length && (n[C].v = T.substr(0, N + 1) + n[C].v), N = T.indexOf(".") + 1, s = U; s < n.length; ++s)
        if (!(n[s] == null || "n?(".indexOf(n[s].t) === -1 && s !== U)) {
          for (l = n[s].v.indexOf(".") > -1 && s === U ? n[s].v.indexOf(".") + 1 : 0, E = n[s].v.substr(0, l); l < n[s].v.length; ++l)
            N < T.length && (E += T.charAt(N++));
          n[s].v = E, n[s].t = "t", C = s;
        }
    }
  }
  for (s = 0; s < n.length; ++s) n[s] != null && "n?".indexOf(n[s].t) > -1 && (O = a > 1 && r < 0 && s > 0 && n[s - 1].v === "-" ? -r : r, n[s].v = Hr(n[s].t, n[s].v, O), n[s].t = "t");
  var D = "";
  for (s = 0; s !== n.length; ++s) n[s] != null && (D += n[s].v);
  return D;
}
var Z0 = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function q0(e, r) {
  if (r == null) return !1;
  var t = parseFloat(r[2]);
  switch (r[1]) {
    case "=":
      if (e == t) return !0;
      break;
    case ">":
      if (e > t) return !0;
      break;
    case "<":
      if (e < t) return !0;
      break;
    case "<>":
      if (e != t) return !0;
      break;
    case ">=":
      if (e >= t) return !0;
      break;
    case "<=":
      if (e <= t) return !0;
      break;
  }
  return !1;
}
function Qu(e, r) {
  var t = Zu(e), a = t.length, n = t[a - 1].indexOf("@");
  if (a < 4 && n > -1 && --a, t.length > 4) throw new Error("cannot find right format for |" + t.join("|") + "|");
  if (typeof r != "number") return [4, t.length === 4 || n > -1 ? t[t.length - 1] : "@"];
  switch (t.length) {
    case 1:
      t = n > -1 ? ["General", "General", "General", t[0]] : [t[0], t[0], t[0], "@"];
      break;
    case 2:
      t = n > -1 ? [t[0], t[0], t[0], t[1]] : [t[0], t[1], t[0], "@"];
      break;
    case 3:
      t = n > -1 ? [t[0], t[1], t[0], t[2]] : [t[0], t[1], t[2], "@"];
      break;
  }
  var i = r > 0 ? t[0] : r < 0 ? t[1] : t[2];
  if (t[0].indexOf("[") === -1 && t[1].indexOf("[") === -1) return [a, i];
  if (t[0].match(/\[[=<>]/) != null || t[1].match(/\[[=<>]/) != null) {
    var s = t[0].match(Z0), f = t[1].match(Z0);
    return q0(r, s) ? [a, t[0]] : q0(r, f) ? [a, t[1]] : [a, t[s != null && f != null ? 2 : 1]];
  }
  return [a, i];
}
function mr(e, r, t) {
  t == null && (t = {});
  var a = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && t.dateNF ? a = t.dateNF : a = e;
      break;
    case "number":
      e == 14 && t.dateNF ? a = t.dateNF : a = (t.table != null ? t.table : Se)[e], a == null && (a = t.table && t.table[Y0[e]] || Se[Y0[e]]), a == null && (a = Pu[e] || "General");
      break;
  }
  if (Fi(a, 0)) return Fa(r, t);
  r instanceof Date && (r = So(r, t.date1904));
  var n = Qu(a, r);
  if (Fi(n[1])) return Fa(r, t);
  if (r === !0) r = "TRUE";
  else if (r === !1) r = "FALSE";
  else if (r === "" || r == null) return "";
  return qu(n[1], r, t, n[0]);
}
function Vr(e, r) {
  if (typeof r != "number") {
    r = +r || -1;
    for (var t = 0; t < 392; ++t) {
      if (Se[t] == null) {
        r < 0 && (r = t);
        continue;
      }
      if (Se[t] == e) {
        r = t;
        break;
      }
    }
    r < 0 && (r = 391);
  }
  return Se[r] = e, r;
}
function Hi(e) {
  for (var r = 0; r != 392; ++r)
    e[r] !== void 0 && Vr(e[r], r);
}
function on() {
  Se = Du();
}
var eh = {
  5: '"$"#,##0_);\\("$"#,##0\\)',
  6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  23: "General",
  24: "General",
  25: "General",
  26: "General",
  27: "m/d/yy",
  28: "m/d/yy",
  29: "m/d/yy",
  30: "m/d/yy",
  31: "m/d/yy",
  32: "h:mm:ss",
  33: "h:mm:ss",
  34: "h:mm:ss",
  35: "h:mm:ss",
  36: "m/d/yy",
  41: '_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)',
  42: '_("$"* #,##0_);_("$"* (#,##0);_("$"* "-"_);_(@_)',
  43: '_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)',
  44: '_("$"* #,##0.00_);_("$"* (#,##0.00);_("$"* "-"??_);_(@_)',
  50: "m/d/yy",
  51: "m/d/yy",
  52: "m/d/yy",
  53: "m/d/yy",
  54: "m/d/yy",
  55: "m/d/yy",
  56: "m/d/yy",
  57: "m/d/yy",
  58: "m/d/yy",
  59: "0",
  60: "0.00",
  61: "#,##0",
  62: "#,##0.00",
  63: '"$"#,##0_);\\("$"#,##0\\)',
  64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  67: "0%",
  68: "0.00%",
  69: "# ?/?",
  70: "# ??/??",
  71: "m/d/yy",
  72: "m/d/yy",
  73: "d-mmm-yy",
  74: "d-mmm",
  75: "mmm-yy",
  76: "h:mm",
  77: "h:mm:ss",
  78: "m/d/yy h:mm",
  79: "mm:ss",
  80: "[h]:mm:ss",
  81: "mmss.0"
}, Oo = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function th(e) {
  var r = typeof e == "number" ? Se[e] : e;
  return r = r.replace(Oo, "(\\d+)"), new RegExp("^" + r + "$");
}
function rh(e, r, t) {
  var a = -1, n = -1, i = -1, s = -1, f = -1, o = -1;
  (r.match(Oo) || []).forEach(function(u, h) {
    var x = parseInt(t[h + 1], 10);
    switch (u.toLowerCase().charAt(0)) {
      case "y":
        a = x;
        break;
      case "d":
        i = x;
        break;
      case "h":
        s = x;
        break;
      case "s":
        o = x;
        break;
      case "m":
        s >= 0 ? f = x : n = x;
        break;
    }
  }), o >= 0 && f == -1 && n >= 0 && (f = n, n = -1);
  var c = ("" + (a >= 0 ? a : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (n >= 1 ? n : 1)).slice(-2) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2);
  c.length == 7 && (c = "0" + c), c.length == 8 && (c = "20" + c);
  var l = ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (f >= 0 ? f : 0)).slice(-2) + ":" + ("00" + (o >= 0 ? o : 0)).slice(-2);
  return s == -1 && f == -1 && o == -1 ? c : a == -1 && n == -1 && i == -1 ? l : c + "T" + l;
}
var ah = /* @__PURE__ */ function() {
  var e = {};
  e.version = "1.2.0";
  function r() {
    for (var T = 0, U = new Array(256), C = 0; C != 256; ++C)
      T = C, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, T = T & 1 ? -306674912 ^ T >>> 1 : T >>> 1, U[C] = T;
    return typeof Int32Array < "u" ? new Int32Array(U) : U;
  }
  var t = r();
  function a(T) {
    var U = 0, C = 0, D = 0, M = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
    for (D = 0; D != 256; ++D) M[D] = T[D];
    for (D = 0; D != 256; ++D)
      for (C = T[D], U = 256 + D; U < 4096; U += 256) C = M[U] = C >>> 8 ^ T[C & 255];
    var B = [];
    for (D = 1; D != 16; ++D) B[D - 1] = typeof Int32Array < "u" ? M.subarray(D * 256, D * 256 + 256) : M.slice(D * 256, D * 256 + 256);
    return B;
  }
  var n = a(t), i = n[0], s = n[1], f = n[2], o = n[3], c = n[4], l = n[5], u = n[6], h = n[7], x = n[8], p = n[9], d = n[10], m = n[11], w = n[12], S = n[13], v = n[14];
  function N(T, U) {
    for (var C = U ^ -1, D = 0, M = T.length; D < M; ) C = C >>> 8 ^ t[(C ^ T.charCodeAt(D++)) & 255];
    return ~C;
  }
  function E(T, U) {
    for (var C = U ^ -1, D = T.length - 15, M = 0; M < D; ) C = v[T[M++] ^ C & 255] ^ S[T[M++] ^ C >> 8 & 255] ^ w[T[M++] ^ C >> 16 & 255] ^ m[T[M++] ^ C >>> 24] ^ d[T[M++]] ^ p[T[M++]] ^ x[T[M++]] ^ h[T[M++]] ^ u[T[M++]] ^ l[T[M++]] ^ c[T[M++]] ^ o[T[M++]] ^ f[T[M++]] ^ s[T[M++]] ^ i[T[M++]] ^ t[T[M++]];
    for (D += 15; M < D; ) C = C >>> 8 ^ t[(C ^ T[M++]) & 255];
    return ~C;
  }
  function O(T, U) {
    for (var C = U ^ -1, D = 0, M = T.length, B = 0, Y = 0; D < M; )
      B = T.charCodeAt(D++), B < 128 ? C = C >>> 8 ^ t[(C ^ B) & 255] : B < 2048 ? (C = C >>> 8 ^ t[(C ^ (192 | B >> 6 & 31)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B & 63)) & 255]) : B >= 55296 && B < 57344 ? (B = (B & 1023) + 64, Y = T.charCodeAt(D++) & 1023, C = C >>> 8 ^ t[(C ^ (240 | B >> 8 & 7)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B >> 2 & 63)) & 255], C = C >>> 8 ^ t[(C ^ (128 | Y >> 6 & 15 | (B & 3) << 4)) & 255], C = C >>> 8 ^ t[(C ^ (128 | Y & 63)) & 255]) : (C = C >>> 8 ^ t[(C ^ (224 | B >> 12 & 15)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B >> 6 & 63)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B & 63)) & 255]);
    return ~C;
  }
  return e.table = t, e.bstr = N, e.buf = E, e.str = O, e;
}(), we = /* @__PURE__ */ function() {
  var r = {};
  r.version = "1.2.1";
  function t(g, k) {
    for (var _ = g.split("/"), y = k.split("/"), A = 0, F = 0, z = Math.min(_.length, y.length); A < z; ++A) {
      if (F = _[A].length - y[A].length) return F;
      if (_[A] != y[A]) return _[A] < y[A] ? -1 : 1;
    }
    return _.length - y.length;
  }
  function a(g) {
    if (g.charAt(g.length - 1) == "/") return g.slice(0, -1).indexOf("/") === -1 ? g : a(g.slice(0, -1));
    var k = g.lastIndexOf("/");
    return k === -1 ? g : g.slice(0, k + 1);
  }
  function n(g) {
    if (g.charAt(g.length - 1) == "/") return n(g.slice(0, -1));
    var k = g.lastIndexOf("/");
    return k === -1 ? g : g.slice(k + 1);
  }
  function i(g, k) {
    typeof k == "string" && (k = new Date(k));
    var _ = k.getHours();
    _ = _ << 6 | k.getMinutes(), _ = _ << 5 | k.getSeconds() >>> 1, g.write_shift(2, _);
    var y = k.getFullYear() - 1980;
    y = y << 4 | k.getMonth() + 1, y = y << 5 | k.getDate(), g.write_shift(2, y);
  }
  function s(g) {
    var k = g.read_shift(2) & 65535, _ = g.read_shift(2) & 65535, y = /* @__PURE__ */ new Date(), A = _ & 31;
    _ >>>= 5;
    var F = _ & 15;
    _ >>>= 4, y.setMilliseconds(0), y.setFullYear(_ + 1980), y.setMonth(F - 1), y.setDate(A);
    var z = k & 31;
    k >>>= 5;
    var q = k & 63;
    return k >>>= 6, y.setHours(k), y.setMinutes(q), y.setSeconds(z << 1), y;
  }
  function f(g) {
    Ct(g, 0);
    for (var k = (
      /*::(*/
      {}
    ), _ = 0; g.l <= g.length - 4; ) {
      var y = g.read_shift(2), A = g.read_shift(2), F = g.l + A, z = {};
      switch (y) {
        case 21589:
          _ = g.read_shift(1), _ & 1 && (z.mtime = g.read_shift(4)), A > 5 && (_ & 2 && (z.atime = g.read_shift(4)), _ & 4 && (z.ctime = g.read_shift(4))), z.mtime && (z.mt = new Date(z.mtime * 1e3));
          break;
      }
      g.l = F, k[y] = z;
    }
    return k;
  }
  var o;
  function c() {
    return o || (o = {});
  }
  function l(g, k) {
    if (g[0] == 80 && g[1] == 75) return M0(g, k);
    if ((g[0] | 32) == 109 && (g[1] | 32) == 105) return uu(g, k);
    if (g.length < 512) throw new Error("CFB file size " + g.length + " < 512");
    var _ = 3, y = 512, A = 0, F = 0, z = 0, q = 0, V = 0, j = [], G = (
      /*::(*/
      g.slice(0, 512)
    );
    Ct(G, 0);
    var ne = u(G);
    switch (_ = ne[0], _) {
      case 3:
        y = 512;
        break;
      case 4:
        y = 4096;
        break;
      case 0:
        if (ne[1] == 0) return M0(g, k);
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + _);
    }
    y !== 512 && (G = /*::(*/
    g.slice(0, y), Ct(
      G,
      28
      /* blob.l */
    ));
    var he = g.slice(0, y);
    h(G, _);
    var ge = G.read_shift(4, "i");
    if (_ === 3 && ge !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + ge);
    G.l += 4, z = G.read_shift(4, "i"), G.l += 4, G.chk("00100000", "Mini Stream Cutoff Size: "), q = G.read_shift(4, "i"), A = G.read_shift(4, "i"), V = G.read_shift(4, "i"), F = G.read_shift(4, "i");
    for (var se = -1, pe = 0; pe < 109 && (se = G.read_shift(4, "i"), !(se < 0)); ++pe)
      j[pe] = se;
    var Fe = x(g, y);
    m(V, F, Fe, y, j);
    var at = S(Fe, z, j, y);
    at[z].name = "!Directory", A > 0 && q !== Y && (at[q].name = "!MiniFAT"), at[j[0]].name = "!FAT", at.fat_addrs = j, at.ssz = y;
    var nt = {}, Ot = [], vn = [], wn = [];
    v(z, at, Fe, Ot, A, nt, vn, q), p(vn, wn, Ot), Ot.shift();
    var _n = {
      FileIndex: vn,
      FullPaths: wn
    };
    return k && k.raw && (_n.raw = { header: he, sectors: Fe }), _n;
  }
  function u(g) {
    if (g[g.l] == 80 && g[g.l + 1] == 75) return [0, 0];
    g.chk(ue, "Header Signature: "), g.l += 16;
    var k = g.read_shift(2, "u");
    return [g.read_shift(2, "u"), k];
  }
  function h(g, k) {
    var _ = 9;
    switch (g.l += 2, _ = g.read_shift(2)) {
      case 9:
        if (k != 3) throw new Error("Sector Shift: Expected 9 saw " + _);
        break;
      case 12:
        if (k != 4) throw new Error("Sector Shift: Expected 12 saw " + _);
        break;
      default:
        throw new Error("Sector Shift: Expected 9 or 12 saw " + _);
    }
    g.chk("0600", "Mini Sector Shift: "), g.chk("000000000000", "Reserved: ");
  }
  function x(g, k) {
    for (var _ = Math.ceil(g.length / k) - 1, y = [], A = 1; A < _; ++A) y[A - 1] = g.slice(A * k, (A + 1) * k);
    return y[_ - 1] = g.slice(_ * k), y;
  }
  function p(g, k, _) {
    for (var y = 0, A = 0, F = 0, z = 0, q = 0, V = _.length, j = [], G = []; y < V; ++y)
      j[y] = G[y] = y, k[y] = _[y];
    for (; q < G.length; ++q)
      y = G[q], A = g[y].L, F = g[y].R, z = g[y].C, j[y] === y && (A !== -1 && j[A] !== A && (j[y] = j[A]), F !== -1 && j[F] !== F && (j[y] = j[F])), z !== -1 && (j[z] = y), A !== -1 && y != j[y] && (j[A] = j[y], G.lastIndexOf(A) < q && G.push(A)), F !== -1 && y != j[y] && (j[F] = j[y], G.lastIndexOf(F) < q && G.push(F));
    for (y = 1; y < V; ++y) j[y] === y && (F !== -1 && j[F] !== F ? j[y] = j[F] : A !== -1 && j[A] !== A && (j[y] = j[A]));
    for (y = 1; y < V; ++y)
      if (g[y].type !== 0) {
        if (q = y, q != j[q]) do
          q = j[q], k[y] = k[q] + "/" + k[y];
        while (q !== 0 && j[q] !== -1 && q != j[q]);
        j[y] = -1;
      }
    for (k[0] += "/", y = 1; y < V; ++y)
      g[y].type !== 2 && (k[y] += "/");
  }
  function d(g, k, _) {
    for (var y = g.start, A = g.size, F = [], z = y; _ && A > 0 && z >= 0; )
      F.push(k.slice(z * B, z * B + B)), A -= B, z = ga(_, z * 4);
    return F.length === 0 ? Z(0) : At(F).slice(0, g.size);
  }
  function m(g, k, _, y, A) {
    var F = Y;
    if (g === Y) {
      if (k !== 0) throw new Error("DIFAT chain shorter than expected");
    } else if (g !== -1) {
      var z = _[g], q = (y >>> 2) - 1;
      if (!z) return;
      for (var V = 0; V < q && (F = ga(z, V * 4)) !== Y; ++V)
        A.push(F);
      m(ga(z, y - 4), k - 1, _, y, A);
    }
  }
  function w(g, k, _, y, A) {
    var F = [], z = [];
    A || (A = []);
    var q = y - 1, V = 0, j = 0;
    for (V = k; V >= 0; ) {
      A[V] = !0, F[F.length] = V, z.push(g[V]);
      var G = _[Math.floor(V * 4 / y)];
      if (j = V * 4 & q, y < 4 + j) throw new Error("FAT boundary crossed: " + V + " 4 " + y);
      if (!g[G]) break;
      V = ga(g[G], j);
    }
    return { nodes: F, data: uf([z]) };
  }
  function S(g, k, _, y) {
    var A = g.length, F = [], z = [], q = [], V = [], j = y - 1, G = 0, ne = 0, he = 0, ge = 0;
    for (G = 0; G < A; ++G)
      if (q = [], he = G + k, he >= A && (he -= A), !z[he]) {
        V = [];
        var se = [];
        for (ne = he; ne >= 0; ) {
          se[ne] = !0, z[ne] = !0, q[q.length] = ne, V.push(g[ne]);
          var pe = _[Math.floor(ne * 4 / y)];
          if (ge = ne * 4 & j, y < 4 + ge) throw new Error("FAT boundary crossed: " + ne + " 4 " + y);
          if (!g[pe] || (ne = ga(g[pe], ge), se[ne])) break;
        }
        F[he] = { nodes: q, data: uf([V]) };
      }
    return F;
  }
  function v(g, k, _, y, A, F, z, q) {
    for (var V = 0, j = y.length ? 2 : 0, G = k[g].data, ne = 0, he = 0, ge; ne < G.length; ne += 128) {
      var se = (
        /*::(*/
        G.slice(ne, ne + 128)
      );
      Ct(se, 64), he = se.read_shift(2), ge = Js(se, 0, he - j), y.push(ge);
      var pe = {
        name: ge,
        type: se.read_shift(1),
        color: se.read_shift(1),
        L: se.read_shift(4, "i"),
        R: se.read_shift(4, "i"),
        C: se.read_shift(4, "i"),
        clsid: se.read_shift(16),
        state: se.read_shift(4, "i"),
        start: 0,
        size: 0
      }, Fe = se.read_shift(2) + se.read_shift(2) + se.read_shift(2) + se.read_shift(2);
      Fe !== 0 && (pe.ct = N(se, se.l - 8));
      var at = se.read_shift(2) + se.read_shift(2) + se.read_shift(2) + se.read_shift(2);
      at !== 0 && (pe.mt = N(se, se.l - 8)), pe.start = se.read_shift(4, "i"), pe.size = se.read_shift(4, "i"), pe.size < 0 && pe.start < 0 && (pe.size = pe.type = 0, pe.start = Y, pe.name = ""), pe.type === 5 ? (V = pe.start, A > 0 && V !== Y && (k[V].name = "!StreamData")) : pe.size >= 4096 ? (pe.storage = "fat", k[pe.start] === void 0 && (k[pe.start] = w(_, pe.start, k.fat_addrs, k.ssz)), k[pe.start].name = pe.name, pe.content = k[pe.start].data.slice(0, pe.size)) : (pe.storage = "minifat", pe.size < 0 ? pe.size = 0 : V !== Y && pe.start !== Y && k[V] && (pe.content = d(pe, k[V].data, (k[q] || {}).data))), pe.content && Ct(pe.content, 0), F[ge] = pe, z.push(pe);
    }
  }
  function N(g, k) {
    return new Date((Qt(g, k + 4) / 1e7 * Math.pow(2, 32) + Qt(g, k) / 1e7 - 11644473600) * 1e3);
  }
  function E(g, k) {
    return c(), l(o.readFileSync(g), k);
  }
  function O(g, k) {
    var _ = k && k.type;
    switch (_ || Oe && Buffer.isBuffer(g) && (_ = "buffer"), _ || "base64") {
      case "file":
        return E(g, k);
      case "base64":
        return l(er(rr(g)), k);
      case "binary":
        return l(er(g), k);
    }
    return l(
      /*::typeof blob == 'string' ? new Buffer(blob, 'utf-8') : */
      g,
      k
    );
  }
  function T(g, k) {
    var _ = k || {}, y = _.root || "Root Entry";
    if (g.FullPaths || (g.FullPaths = []), g.FileIndex || (g.FileIndex = []), g.FullPaths.length !== g.FileIndex.length) throw new Error("inconsistent CFB structure");
    g.FullPaths.length === 0 && (g.FullPaths[0] = y + "/", g.FileIndex[0] = { name: y, type: 5 }), _.CLSID && (g.FileIndex[0].clsid = _.CLSID), U(g);
  }
  function U(g) {
    var k = "Sh33tJ5";
    if (!we.find(g, "/" + k)) {
      var _ = Z(4);
      _[0] = 55, _[1] = _[3] = 50, _[2] = 54, g.FileIndex.push({ name: k, type: 2, content: _, size: 4, L: 69, R: 69, C: 69 }), g.FullPaths.push(g.FullPaths[0] + k), C(g);
    }
  }
  function C(g, k) {
    T(g);
    for (var _ = !1, y = !1, A = g.FullPaths.length - 1; A >= 0; --A) {
      var F = g.FileIndex[A];
      switch (F.type) {
        case 0:
          y ? _ = !0 : (g.FileIndex.pop(), g.FullPaths.pop());
          break;
        case 1:
        case 2:
        case 5:
          y = !0, isNaN(F.R * F.L * F.C) && (_ = !0), F.R > -1 && F.L > -1 && F.R == F.L && (_ = !0);
          break;
        default:
          _ = !0;
          break;
      }
    }
    if (!(!_ && !k)) {
      var z = new Date(1987, 1, 19), q = 0, V = Object.create ? /* @__PURE__ */ Object.create(null) : {}, j = [];
      for (A = 0; A < g.FullPaths.length; ++A)
        V[g.FullPaths[A]] = !0, g.FileIndex[A].type !== 0 && j.push([g.FullPaths[A], g.FileIndex[A]]);
      for (A = 0; A < j.length; ++A) {
        var G = a(j[A][0]);
        y = V[G], y || (j.push([G, {
          name: n(G).replace("/", ""),
          type: 1,
          clsid: ee,
          ct: z,
          mt: z,
          content: null
        }]), V[G] = !0);
      }
      for (j.sort(function(ge, se) {
        return t(ge[0], se[0]);
      }), g.FullPaths = [], g.FileIndex = [], A = 0; A < j.length; ++A)
        g.FullPaths[A] = j[A][0], g.FileIndex[A] = j[A][1];
      for (A = 0; A < j.length; ++A) {
        var ne = g.FileIndex[A], he = g.FullPaths[A];
        if (ne.name = n(he).replace("/", ""), ne.L = ne.R = ne.C = -(ne.color = 1), ne.size = ne.content ? ne.content.length : 0, ne.start = 0, ne.clsid = ne.clsid || ee, A === 0)
          ne.C = j.length > 1 ? 1 : -1, ne.size = 0, ne.type = 5;
        else if (he.slice(-1) == "/") {
          for (q = A + 1; q < j.length && a(g.FullPaths[q]) != he; ++q) ;
          for (ne.C = q >= j.length ? -1 : q, q = A + 1; q < j.length && a(g.FullPaths[q]) != a(he); ++q) ;
          ne.R = q >= j.length ? -1 : q, ne.type = 1;
        } else
          a(g.FullPaths[A + 1] || "") == a(he) && (ne.R = A + 1), ne.type = 2;
      }
    }
  }
  function D(g, k) {
    var _ = k || {};
    if (_.fileType == "mad") return hu(g, _);
    switch (C(g), _.fileType) {
      case "zip":
        return iu(g, _);
    }
    var y = function(ge) {
      for (var se = 0, pe = 0, Fe = 0; Fe < ge.FileIndex.length; ++Fe) {
        var at = ge.FileIndex[Fe];
        if (at.content) {
          var nt = at.content.length;
          nt > 0 && (nt < 4096 ? se += nt + 63 >> 6 : pe += nt + 511 >> 9);
        }
      }
      for (var Ot = ge.FullPaths.length + 3 >> 2, vn = se + 7 >> 3, wn = se + 127 >> 7, _n = vn + pe + Ot + wn, pa = _n + 127 >> 7, rs = pa <= 109 ? 0 : Math.ceil((pa - 109) / 127); _n + pa + rs + 127 >> 7 > pa; ) rs = ++pa <= 109 ? 0 : Math.ceil((pa - 109) / 127);
      var Lr = [1, rs, pa, wn, Ot, pe, se, 0];
      return ge.FileIndex[0].size = se << 6, Lr[7] = (ge.FileIndex[0].start = Lr[0] + Lr[1] + Lr[2] + Lr[3] + Lr[4] + Lr[5]) + (Lr[6] + 7 >> 3), Lr;
    }(g), A = Z(y[7] << 9), F = 0, z = 0;
    {
      for (F = 0; F < 8; ++F) A.write_shift(1, W[F]);
      for (F = 0; F < 8; ++F) A.write_shift(2, 0);
      for (A.write_shift(2, 62), A.write_shift(2, 3), A.write_shift(2, 65534), A.write_shift(2, 9), A.write_shift(2, 6), F = 0; F < 3; ++F) A.write_shift(2, 0);
      for (A.write_shift(4, 0), A.write_shift(4, y[2]), A.write_shift(4, y[0] + y[1] + y[2] + y[3] - 1), A.write_shift(4, 0), A.write_shift(4, 4096), A.write_shift(4, y[3] ? y[0] + y[1] + y[2] - 1 : Y), A.write_shift(4, y[3]), A.write_shift(-4, y[1] ? y[0] - 1 : Y), A.write_shift(4, y[1]), F = 0; F < 109; ++F) A.write_shift(-4, F < y[2] ? y[1] + F : -1);
    }
    if (y[1])
      for (z = 0; z < y[1]; ++z) {
        for (; F < 236 + z * 127; ++F) A.write_shift(-4, F < y[2] ? y[1] + F : -1);
        A.write_shift(-4, z === y[1] - 1 ? Y : z + 1);
      }
    var q = function(ge) {
      for (z += ge; F < z - 1; ++F) A.write_shift(-4, F + 1);
      ge && (++F, A.write_shift(-4, Y));
    };
    for (z = F = 0, z += y[1]; F < z; ++F) A.write_shift(-4, ae.DIFSECT);
    for (z += y[2]; F < z; ++F) A.write_shift(-4, ae.FATSECT);
    q(y[3]), q(y[4]);
    for (var V = 0, j = 0, G = g.FileIndex[0]; V < g.FileIndex.length; ++V)
      G = g.FileIndex[V], G.content && (j = G.content.length, !(j < 4096) && (G.start = z, q(j + 511 >> 9)));
    for (q(y[6] + 7 >> 3); A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (z = F = 0, V = 0; V < g.FileIndex.length; ++V)
      G = g.FileIndex[V], G.content && (j = G.content.length, !(!j || j >= 4096) && (G.start = z, q(j + 63 >> 6)));
    for (; A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (F = 0; F < y[4] << 2; ++F) {
      var ne = g.FullPaths[F];
      if (!ne || ne.length === 0) {
        for (V = 0; V < 17; ++V) A.write_shift(4, 0);
        for (V = 0; V < 3; ++V) A.write_shift(4, -1);
        for (V = 0; V < 12; ++V) A.write_shift(4, 0);
        continue;
      }
      G = g.FileIndex[F], F === 0 && (G.start = G.size ? G.start - 1 : Y);
      var he = F === 0 && _.root || G.name;
      if (j = 2 * (he.length + 1), A.write_shift(64, he, "utf16le"), A.write_shift(2, j), A.write_shift(1, G.type), A.write_shift(1, G.color), A.write_shift(-4, G.L), A.write_shift(-4, G.R), A.write_shift(-4, G.C), G.clsid) A.write_shift(16, G.clsid, "hex");
      else for (V = 0; V < 4; ++V) A.write_shift(4, 0);
      A.write_shift(4, G.state || 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, G.start), A.write_shift(4, G.size), A.write_shift(4, 0);
    }
    for (F = 1; F < g.FileIndex.length; ++F)
      if (G = g.FileIndex[F], G.size >= 4096)
        if (A.l = G.start + 1 << 9, Oe && Buffer.isBuffer(G.content))
          G.content.copy(A, A.l, 0, G.size), A.l += G.size + 511 & -512;
        else {
          for (V = 0; V < G.size; ++V) A.write_shift(1, G.content[V]);
          for (; V & 511; ++V) A.write_shift(1, 0);
        }
    for (F = 1; F < g.FileIndex.length; ++F)
      if (G = g.FileIndex[F], G.size > 0 && G.size < 4096)
        if (Oe && Buffer.isBuffer(G.content))
          G.content.copy(A, A.l, 0, G.size), A.l += G.size + 63 & -64;
        else {
          for (V = 0; V < G.size; ++V) A.write_shift(1, G.content[V]);
          for (; V & 63; ++V) A.write_shift(1, 0);
        }
    if (Oe)
      A.l = A.length;
    else
      for (; A.l < A.length; ) A.write_shift(1, 0);
    return A;
  }
  function M(g, k) {
    var _ = g.FullPaths.map(function(V) {
      return V.toUpperCase();
    }), y = _.map(function(V) {
      var j = V.split("/");
      return j[j.length - (V.slice(-1) == "/" ? 2 : 1)];
    }), A = !1;
    k.charCodeAt(0) === 47 ? (A = !0, k = _[0].slice(0, -1) + k) : A = k.indexOf("/") !== -1;
    var F = k.toUpperCase(), z = A === !0 ? _.indexOf(F) : y.indexOf(F);
    if (z !== -1) return g.FileIndex[z];
    var q = !F.match(Tn);
    for (F = F.replace(Gt, ""), q && (F = F.replace(Tn, "!")), z = 0; z < _.length; ++z)
      if ((q ? _[z].replace(Tn, "!") : _[z]).replace(Gt, "") == F || (q ? y[z].replace(Tn, "!") : y[z]).replace(Gt, "") == F) return g.FileIndex[z];
    return null;
  }
  var B = 64, Y = -2, ue = "d0cf11e0a1b11ae1", W = [208, 207, 17, 224, 161, 177, 26, 225], ee = "00000000000000000000000000000000", ae = {
    /* 2.1 Compund File Sector Numbers and Types */
    MAXREGSECT: -6,
    DIFSECT: -4,
    FATSECT: -3,
    ENDOFCHAIN: Y,
    FREESECT: -1,
    /* 2.2 Compound File Header */
    HEADER_SIGNATURE: ue,
    HEADER_MINOR_VERSION: "3e00",
    MAXREGSID: -6,
    NOSTREAM: -1,
    HEADER_CLSID: ee,
    /* 2.6.1 Compound File Directory Entry */
    EntryTypes: ["unknown", "storage", "stream", "lockbytes", "property", "root"]
  };
  function Le(g, k, _) {
    c();
    var y = D(g, _);
    o.writeFileSync(k, y);
  }
  function H(g) {
    for (var k = new Array(g.length), _ = 0; _ < g.length; ++_) k[_] = String.fromCharCode(g[_]);
    return k.join("");
  }
  function ye(g, k) {
    var _ = D(g, k);
    switch (k && k.type || "buffer") {
      case "file":
        return c(), o.writeFileSync(k.filename, _), _;
      case "binary":
        return typeof _ == "string" ? _ : H(_);
      case "base64":
        return Mn(typeof _ == "string" ? _ : H(_));
      case "buffer":
        if (Oe) return Buffer.isBuffer(_) ? _ : Yr(_);
      case "array":
        return typeof _ == "string" ? er(_) : _;
    }
    return _;
  }
  var Te;
  function I(g) {
    try {
      var k = g.InflateRaw, _ = new k();
      if (_._processChunk(new Uint8Array([3, 0]), _._finishFlushFlag), _.bytesRead) Te = g;
      else throw new Error("zlib does not expose bytesRead");
    } catch (y) {
      console.error("cannot use native zlib: " + (y.message || y));
    }
  }
  function L(g, k) {
    if (!Te) return R0(g, k);
    var _ = Te.InflateRaw, y = new _(), A = y._processChunk(g.slice(g.l), y._finishFlushFlag);
    return g.l += y.bytesRead, A;
  }
  function P(g) {
    return Te ? Te.deflateRawSync(g) : Ne(g);
  }
  var R = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Q = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], fe = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  function oe(g) {
    var k = (g << 1 | g << 11) & 139536 | (g << 5 | g << 15) & 558144;
    return (k >> 16 | k >> 8 | k) & 255;
  }
  for (var ie = typeof Uint8Array < "u", re = ie ? new Uint8Array(256) : [], Ie = 0; Ie < 256; ++Ie) re[Ie] = oe(Ie);
  function b(g, k) {
    var _ = re[g & 255];
    return k <= 8 ? _ >>> 8 - k : (_ = _ << 8 | re[g >> 8 & 255], k <= 16 ? _ >>> 16 - k : (_ = _ << 8 | re[g >> 16 & 255], _ >>> 24 - k));
  }
  function Qe(g, k) {
    var _ = k & 7, y = k >>> 3;
    return (g[y] | (_ <= 6 ? 0 : g[y + 1] << 8)) >>> _ & 3;
  }
  function Me(g, k) {
    var _ = k & 7, y = k >>> 3;
    return (g[y] | (_ <= 5 ? 0 : g[y + 1] << 8)) >>> _ & 7;
  }
  function Je(g, k) {
    var _ = k & 7, y = k >>> 3;
    return (g[y] | (_ <= 4 ? 0 : g[y + 1] << 8)) >>> _ & 15;
  }
  function Re(g, k) {
    var _ = k & 7, y = k >>> 3;
    return (g[y] | (_ <= 3 ? 0 : g[y + 1] << 8)) >>> _ & 31;
  }
  function xe(g, k) {
    var _ = k & 7, y = k >>> 3;
    return (g[y] | (_ <= 1 ? 0 : g[y + 1] << 8)) >>> _ & 127;
  }
  function ut(g, k, _) {
    var y = k & 7, A = k >>> 3, F = (1 << _) - 1, z = g[A] >>> y;
    return _ < 8 - y || (z |= g[A + 1] << 8 - y, _ < 16 - y) || (z |= g[A + 2] << 16 - y, _ < 24 - y) || (z |= g[A + 3] << 24 - y), z & F;
  }
  function ir(g, k, _) {
    var y = k & 7, A = k >>> 3;
    return y <= 5 ? g[A] |= (_ & 7) << y : (g[A] |= _ << y & 255, g[A + 1] = (_ & 7) >> 8 - y), k + 3;
  }
  function Fr(g, k, _) {
    var y = k & 7, A = k >>> 3;
    return _ = (_ & 1) << y, g[A] |= _, k + 1;
  }
  function Pr(g, k, _) {
    var y = k & 7, A = k >>> 3;
    return _ <<= y, g[A] |= _ & 255, _ >>>= 8, g[A + 1] = _, k + 8;
  }
  function mn(g, k, _) {
    var y = k & 7, A = k >>> 3;
    return _ <<= y, g[A] |= _ & 255, _ >>>= 8, g[A + 1] = _ & 255, g[A + 2] = _ >>> 8, k + 16;
  }
  function Zr(g, k) {
    var _ = g.length, y = 2 * _ > k ? 2 * _ : k + 5, A = 0;
    if (_ >= k) return g;
    if (Oe) {
      var F = j0(y);
      if (g.copy) g.copy(F);
      else for (; A < g.length; ++A) F[A] = g[A];
      return F;
    } else if (ie) {
      var z = new Uint8Array(y);
      if (z.set) z.set(g);
      else for (; A < _; ++A) z[A] = g[A];
      return z;
    }
    return g.length = y, g;
  }
  function Jt(g) {
    for (var k = new Array(g), _ = 0; _ < g; ++_) k[_] = 0;
    return k;
  }
  function Rr(g, k, _) {
    var y = 1, A = 0, F = 0, z = 0, q = 0, V = g.length, j = ie ? new Uint16Array(32) : Jt(32);
    for (F = 0; F < 32; ++F) j[F] = 0;
    for (F = V; F < _; ++F) g[F] = 0;
    V = g.length;
    var G = ie ? new Uint16Array(V) : Jt(V);
    for (F = 0; F < V; ++F)
      j[A = g[F]]++, y < A && (y = A), G[F] = 0;
    for (j[0] = 0, F = 1; F <= y; ++F) j[F + 16] = q = q + j[F - 1] << 1;
    for (F = 0; F < V; ++F)
      q = g[F], q != 0 && (G[F] = j[q + 16]++);
    var ne = 0;
    for (F = 0; F < V; ++F)
      if (ne = g[F], ne != 0)
        for (q = b(G[F], y) >> y - ne, z = (1 << y + 4 - ne) - 1; z >= 0; --z)
          k[q | z << ne] = ne & 15 | F << 4;
    return y;
  }
  var qr = ie ? new Uint16Array(512) : Jt(512), gn = ie ? new Uint16Array(32) : Jt(32);
  if (!ie) {
    for (var Ht = 0; Ht < 512; ++Ht) qr[Ht] = 0;
    for (Ht = 0; Ht < 32; ++Ht) gn[Ht] = 0;
  }
  (function() {
    for (var g = [], k = 0; k < 32; k++) g.push(5);
    Rr(g, gn, 32);
    var _ = [];
    for (k = 0; k <= 143; k++) _.push(8);
    for (; k <= 255; k++) _.push(9);
    for (; k <= 279; k++) _.push(7);
    for (; k <= 287; k++) _.push(8);
    Rr(_, qr, 288);
  })();
  var br = /* @__PURE__ */ function() {
    for (var k = ie ? new Uint8Array(32768) : [], _ = 0, y = 0; _ < fe.length - 1; ++_)
      for (; y < fe[_ + 1]; ++y) k[y] = _;
    for (; y < 32768; ++y) k[y] = 29;
    var A = ie ? new Uint8Array(259) : [];
    for (_ = 0, y = 0; _ < Q.length - 1; ++_)
      for (; y < Q[_ + 1]; ++y) A[y] = _;
    function F(q, V) {
      for (var j = 0; j < q.length; ) {
        var G = Math.min(65535, q.length - j), ne = j + G == q.length;
        for (V.write_shift(1, +ne), V.write_shift(2, G), V.write_shift(2, ~G & 65535); G-- > 0; ) V[V.l++] = q[j++];
      }
      return V.l;
    }
    function z(q, V) {
      for (var j = 0, G = 0, ne = ie ? new Uint16Array(32768) : []; G < q.length; ) {
        var he = (
          /* data.length - boff; */
          Math.min(65535, q.length - G)
        );
        if (he < 10) {
          for (j = ir(V, j, +(G + he == q.length)), j & 7 && (j += 8 - (j & 7)), V.l = j / 8 | 0, V.write_shift(2, he), V.write_shift(2, ~he & 65535); he-- > 0; ) V[V.l++] = q[G++];
          j = V.l * 8;
          continue;
        }
        j = ir(V, j, +(G + he == q.length) + 2);
        for (var ge = 0; he-- > 0; ) {
          var se = q[G];
          ge = (ge << 5 ^ se) & 32767;
          var pe = -1, Fe = 0;
          if ((pe = ne[ge]) && (pe |= G & -32768, pe > G && (pe -= 32768), pe < G))
            for (; q[pe + Fe] == q[G + Fe] && Fe < 250; ) ++Fe;
          if (Fe > 2) {
            se = A[Fe], se <= 22 ? j = Pr(V, j, re[se + 1] >> 1) - 1 : (Pr(V, j, 3), j += 5, Pr(V, j, re[se - 23] >> 5), j += 3);
            var at = se < 8 ? 0 : se - 4 >> 2;
            at > 0 && (mn(V, j, Fe - Q[se]), j += at), se = k[G - pe], j = Pr(V, j, re[se] >> 3), j -= 3;
            var nt = se < 4 ? 0 : se - 2 >> 1;
            nt > 0 && (mn(V, j, G - pe - fe[se]), j += nt);
            for (var Ot = 0; Ot < Fe; ++Ot)
              ne[ge] = G & 32767, ge = (ge << 5 ^ q[G]) & 32767, ++G;
            he -= Fe - 1;
          } else
            se <= 143 ? se = se + 48 : j = Fr(V, j, 1), j = Pr(V, j, re[se]), ne[ge] = G & 32767, ++G;
        }
        j = Pr(V, j, 0) - 1;
      }
      return V.l = (j + 7) / 8 | 0, V.l;
    }
    return function(V, j) {
      return V.length < 8 ? F(V, j) : z(V, j);
    };
  }();
  function Ne(g) {
    var k = Z(50 + Math.floor(g.length * 1.1)), _ = br(g, k);
    return k.slice(0, _);
  }
  var ht = ie ? new Uint16Array(32768) : Jt(32768), sr = ie ? new Uint16Array(32768) : Jt(32768), St = ie ? new Uint16Array(128) : Jt(128), xa = 1, P0 = 1;
  function ru(g, k) {
    var _ = Re(g, k) + 257;
    k += 5;
    var y = Re(g, k) + 1;
    k += 5;
    var A = Je(g, k) + 4;
    k += 4;
    for (var F = 0, z = ie ? new Uint8Array(19) : Jt(19), q = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], V = 1, j = ie ? new Uint8Array(8) : Jt(8), G = ie ? new Uint8Array(8) : Jt(8), ne = z.length, he = 0; he < A; ++he)
      z[R[he]] = F = Me(g, k), V < F && (V = F), j[F]++, k += 3;
    var ge = 0;
    for (j[0] = 0, he = 1; he <= V; ++he) G[he] = ge = ge + j[he - 1] << 1;
    for (he = 0; he < ne; ++he) (ge = z[he]) != 0 && (q[he] = G[ge]++);
    var se = 0;
    for (he = 0; he < ne; ++he)
      if (se = z[he], se != 0) {
        ge = re[q[he]] >> 8 - se;
        for (var pe = (1 << 7 - se) - 1; pe >= 0; --pe) St[ge | pe << se] = se & 7 | he << 3;
      }
    var Fe = [];
    for (V = 1; Fe.length < _ + y; )
      switch (ge = St[xe(g, k)], k += ge & 7, ge >>>= 3) {
        case 16:
          for (F = 3 + Qe(g, k), k += 2, ge = Fe[Fe.length - 1]; F-- > 0; ) Fe.push(ge);
          break;
        case 17:
          for (F = 3 + Me(g, k), k += 3; F-- > 0; ) Fe.push(0);
          break;
        case 18:
          for (F = 11 + xe(g, k), k += 7; F-- > 0; ) Fe.push(0);
          break;
        default:
          Fe.push(ge), V < ge && (V = ge);
          break;
      }
    var at = Fe.slice(0, _), nt = Fe.slice(_);
    for (he = _; he < 286; ++he) at[he] = 0;
    for (he = y; he < 30; ++he) nt[he] = 0;
    return xa = Rr(at, ht, 286), P0 = Rr(nt, sr, 30), k;
  }
  function au(g, k) {
    if (g[0] == 3 && !(g[1] & 3))
      return [ia(k), 2];
    for (var _ = 0, y = 0, A = j0(k || 1 << 18), F = 0, z = A.length >>> 0, q = 0, V = 0; !(y & 1); ) {
      if (y = Me(g, _), _ += 3, y >>> 1)
        y >> 1 == 1 ? (q = 9, V = 5) : (_ = ru(g, _), q = xa, V = P0);
      else {
        _ & 7 && (_ += 8 - (_ & 7));
        var j = g[_ >>> 3] | g[(_ >>> 3) + 1] << 8;
        if (_ += 32, j > 0)
          for (!k && z < F + j && (A = Zr(A, F + j), z = A.length); j-- > 0; )
            A[F++] = g[_ >>> 3], _ += 8;
        continue;
      }
      for (; ; ) {
        !k && z < F + 32767 && (A = Zr(A, F + 32767), z = A.length);
        var G = ut(g, _, q), ne = y >>> 1 == 1 ? qr[G] : ht[G];
        if (_ += ne & 15, ne >>>= 4, !(ne >>> 8 & 255)) A[F++] = ne;
        else {
          if (ne == 256) break;
          ne -= 257;
          var he = ne < 8 ? 0 : ne - 4 >> 2;
          he > 5 && (he = 0);
          var ge = F + Q[ne];
          he > 0 && (ge += ut(g, _, he), _ += he), G = ut(g, _, V), ne = y >>> 1 == 1 ? gn[G] : sr[G], _ += ne & 15, ne >>>= 4;
          var se = ne < 4 ? 0 : ne - 2 >> 1, pe = fe[ne];
          for (se > 0 && (pe += ut(g, _, se), _ += se), !k && z < ge && (A = Zr(A, ge + 100), z = A.length); F < ge; )
            A[F] = A[F - pe], ++F;
        }
      }
    }
    return k ? [A, _ + 7 >>> 3] : [A.slice(0, F), _ + 7 >>> 3];
  }
  function R0(g, k) {
    var _ = g.slice(g.l || 0), y = au(_, k);
    return g.l += y[1], y[0];
  }
  function L0(g, k) {
    if (g)
      typeof console < "u" && console.error(k);
    else throw new Error(k);
  }
  function M0(g, k) {
    var _ = (
      /*::(*/
      g
    );
    Ct(_, 0);
    var y = [], A = [], F = {
      FileIndex: y,
      FullPaths: A
    };
    T(F, { root: k.root });
    for (var z = _.length - 4; (_[z] != 80 || _[z + 1] != 75 || _[z + 2] != 5 || _[z + 3] != 6) && z >= 0; ) --z;
    _.l = z + 4, _.l += 4;
    var q = _.read_shift(2);
    _.l += 6;
    var V = _.read_shift(4);
    for (_.l = V, z = 0; z < q; ++z) {
      _.l += 20;
      var j = _.read_shift(4), G = _.read_shift(4), ne = _.read_shift(2), he = _.read_shift(2), ge = _.read_shift(2);
      _.l += 8;
      var se = _.read_shift(4), pe = f(
        /*::(*/
        _.slice(_.l + ne, _.l + ne + he)
        /*:: :any)*/
      );
      _.l += ne + he + ge;
      var Fe = _.l;
      _.l = se + 4, nu(_, j, G, F, pe), _.l = Fe;
    }
    return F;
  }
  function nu(g, k, _, y, A) {
    g.l += 2;
    var F = g.read_shift(2), z = g.read_shift(2), q = s(g);
    if (F & 8257) throw new Error("Unsupported ZIP encryption");
    for (var V = g.read_shift(4), j = g.read_shift(4), G = g.read_shift(4), ne = g.read_shift(2), he = g.read_shift(2), ge = "", se = 0; se < ne; ++se) ge += String.fromCharCode(g[g.l++]);
    if (he) {
      var pe = f(
        /*::(*/
        g.slice(g.l, g.l + he)
        /*:: :any)*/
      );
      (pe[21589] || {}).mt && (q = pe[21589].mt), ((A || {})[21589] || {}).mt && (q = A[21589].mt);
    }
    g.l += he;
    var Fe = g.slice(g.l, g.l + j);
    switch (z) {
      case 8:
        Fe = L(g, G);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + z);
    }
    var at = !1;
    F & 8 && (V = g.read_shift(4), V == 134695760 && (V = g.read_shift(4), at = !0), j = g.read_shift(4), G = g.read_shift(4)), j != k && L0(at, "Bad compressed size: " + k + " != " + j), G != _ && L0(at, "Bad uncompressed size: " + _ + " != " + G), ts(y, ge, Fe, { unsafe: !0, mt: q });
  }
  function iu(g, k) {
    var _ = k || {}, y = [], A = [], F = Z(1), z = _.compression ? 8 : 0, q = 0, V = 0, j = 0, G = 0, ne = 0, he = g.FullPaths[0], ge = he, se = g.FileIndex[0], pe = [], Fe = 0;
    for (V = 1; V < g.FullPaths.length; ++V)
      if (ge = g.FullPaths[V].slice(he.length), se = g.FileIndex[V], !(!se.size || !se.content || ge == "Sh33tJ5")) {
        var at = G, nt = Z(ge.length);
        for (j = 0; j < ge.length; ++j) nt.write_shift(1, ge.charCodeAt(j) & 127);
        nt = nt.slice(0, nt.l), pe[ne] = ah.buf(
          /*::((*/
          se.content,
          0
        );
        var Ot = se.content;
        z == 8 && (Ot = P(Ot)), F = Z(30), F.write_shift(4, 67324752), F.write_shift(2, 20), F.write_shift(2, q), F.write_shift(2, z), se.mt ? i(F, se.mt) : F.write_shift(4, 0), F.write_shift(-4, pe[ne]), F.write_shift(4, Ot.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, nt.length), F.write_shift(2, 0), G += F.length, y.push(F), G += nt.length, y.push(nt), G += Ot.length, y.push(Ot), F = Z(46), F.write_shift(4, 33639248), F.write_shift(2, 0), F.write_shift(2, 20), F.write_shift(2, q), F.write_shift(2, z), F.write_shift(4, 0), F.write_shift(-4, pe[ne]), F.write_shift(4, Ot.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, nt.length), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(4, 0), F.write_shift(4, at), Fe += F.l, A.push(F), Fe += nt.length, A.push(nt), ++ne;
      }
    return F = Z(22), F.write_shift(4, 101010256), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, ne), F.write_shift(2, ne), F.write_shift(4, Fe), F.write_shift(4, G), F.write_shift(2, 0), At([At(y), At(A), F]);
  }
  var li = {
    htm: "text/html",
    xml: "text/xml",
    gif: "image/gif",
    jpg: "image/jpeg",
    png: "image/png",
    mso: "application/x-mso",
    thmx: "application/vnd.ms-officetheme",
    sh33tj5: "application/octet-stream"
  };
  function su(g, k) {
    if (g.ctype) return g.ctype;
    var _ = g.name || "", y = _.match(/\.([^\.]+)$/);
    return y && li[y[1]] || k && (y = (_ = k).match(/[\.\\]([^\.\\])+$/), y && li[y[1]]) ? li[y[1]] : "application/octet-stream";
  }
  function fu(g) {
    for (var k = Mn(g), _ = [], y = 0; y < k.length; y += 76) _.push(k.slice(y, y + 76));
    return _.join(`\r
`) + `\r
`;
  }
  function ou(g) {
    var k = g.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(j) {
      var G = j.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (G.length == 1 ? "0" + G : G);
    });
    k = k.replace(/ $/mg, "=20").replace(/\t$/mg, "=09"), k.charAt(0) == `
` && (k = "=0D" + k.slice(1)), k = k.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, `
=0A`).replace(/([^\r\n])\n/mg, "$1=0A");
    for (var _ = [], y = k.split(`\r
`), A = 0; A < y.length; ++A) {
      var F = y[A];
      if (F.length == 0) {
        _.push("");
        continue;
      }
      for (var z = 0; z < F.length; ) {
        var q = 76, V = F.slice(z, z + q);
        V.charAt(q - 1) == "=" ? q-- : V.charAt(q - 2) == "=" ? q -= 2 : V.charAt(q - 3) == "=" && (q -= 3), V = F.slice(z, z + q), z += q, z < F.length && (V += "="), _.push(V);
      }
    }
    return _.join(`\r
`);
  }
  function cu(g) {
    for (var k = [], _ = 0; _ < g.length; ++_) {
      for (var y = g[_]; _ <= g.length && y.charAt(y.length - 1) == "="; ) y = y.slice(0, y.length - 1) + g[++_];
      k.push(y);
    }
    for (var A = 0; A < k.length; ++A) k[A] = k[A].replace(/[=][0-9A-Fa-f]{2}/g, function(F) {
      return String.fromCharCode(parseInt(F.slice(1), 16));
    });
    return er(k.join(`\r
`));
  }
  function lu(g, k, _) {
    for (var y = "", A = "", F = "", z, q = 0; q < 10; ++q) {
      var V = k[q];
      if (!V || V.match(/^\s*$/)) break;
      var j = V.match(/^(.*?):\s*([^\s].*)$/);
      if (j) switch (j[1].toLowerCase()) {
        case "content-location":
          y = j[2].trim();
          break;
        case "content-type":
          F = j[2].trim();
          break;
        case "content-transfer-encoding":
          A = j[2].trim();
          break;
      }
    }
    switch (++q, A.toLowerCase()) {
      case "base64":
        z = er(rr(k.slice(q).join("")));
        break;
      case "quoted-printable":
        z = cu(k.slice(q));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + A);
    }
    var G = ts(g, y.slice(_.length), z, { unsafe: !0 });
    F && (G.ctype = F);
  }
  function uu(g, k) {
    if (H(g.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
    var _ = k && k.root || "", y = (Oe && Buffer.isBuffer(g) ? g.toString("binary") : H(g)).split(`\r
`), A = 0, F = "";
    for (A = 0; A < y.length; ++A)
      if (F = y[A], !!/^Content-Location:/i.test(F) && (F = F.slice(F.indexOf("file")), _ || (_ = F.slice(0, F.lastIndexOf("/") + 1)), F.slice(0, _.length) != _))
        for (; _.length > 0 && (_ = _.slice(0, _.length - 1), _ = _.slice(0, _.lastIndexOf("/") + 1), F.slice(0, _.length) != _); )
          ;
    var z = (y[1] || "").match(/boundary="(.*?)"/);
    if (!z) throw new Error("MAD cannot find boundary");
    var q = "--" + (z[1] || ""), V = [], j = [], G = {
      FileIndex: V,
      FullPaths: j
    };
    T(G);
    var ne, he = 0;
    for (A = 0; A < y.length; ++A) {
      var ge = y[A];
      ge !== q && ge !== q + "--" || (he++ && lu(G, y.slice(ne, A), _), ne = A);
    }
    return G;
  }
  function hu(g, k) {
    var _ = k || {}, y = _.boundary || "SheetJS";
    y = "------=" + y;
    for (var A = [
      "MIME-Version: 1.0",
      'Content-Type: multipart/related; boundary="' + y.slice(2) + '"',
      "",
      "",
      ""
    ], F = g.FullPaths[0], z = F, q = g.FileIndex[0], V = 1; V < g.FullPaths.length; ++V)
      if (z = g.FullPaths[V].slice(F.length), q = g.FileIndex[V], !(!q.size || !q.content || z == "Sh33tJ5")) {
        z = z.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(Fe) {
          return "_x" + Fe.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(Fe) {
          return "_u" + Fe.charCodeAt(0).toString(16) + "_";
        });
        for (var j = q.content, G = Oe && Buffer.isBuffer(j) ? j.toString("binary") : H(j), ne = 0, he = Math.min(1024, G.length), ge = 0, se = 0; se <= he; ++se) (ge = G.charCodeAt(se)) >= 32 && ge < 128 && ++ne;
        var pe = ne >= he * 4 / 5;
        A.push(y), A.push("Content-Location: " + (_.root || "file:///C:/SheetJS/") + z), A.push("Content-Transfer-Encoding: " + (pe ? "quoted-printable" : "base64")), A.push("Content-Type: " + su(q, z)), A.push(""), A.push(pe ? ou(G) : fu(G));
      }
    return A.push(y + `--\r
`), A.join(`\r
`);
  }
  function du(g) {
    var k = {};
    return T(k, g), k;
  }
  function ts(g, k, _, y) {
    var A = y && y.unsafe;
    A || T(g);
    var F = !A && we.find(g, k);
    if (!F) {
      var z = g.FullPaths[0];
      k.slice(0, z.length) == z ? z = k : (z.slice(-1) != "/" && (z += "/"), z = (z + k).replace("//", "/")), F = { name: n(k), type: 2 }, g.FileIndex.push(F), g.FullPaths.push(z), A || we.utils.cfb_gc(g);
    }
    return F.content = _, F.size = _ ? _.length : 0, y && (y.CLSID && (F.clsid = y.CLSID), y.mt && (F.mt = y.mt), y.ct && (F.ct = y.ct)), F;
  }
  function xu(g, k) {
    T(g);
    var _ = we.find(g, k);
    if (_) {
      for (var y = 0; y < g.FileIndex.length; ++y) if (g.FileIndex[y] == _)
        return g.FileIndex.splice(y, 1), g.FullPaths.splice(y, 1), !0;
    }
    return !1;
  }
  function pu(g, k, _) {
    T(g);
    var y = we.find(g, k);
    if (y) {
      for (var A = 0; A < g.FileIndex.length; ++A) if (g.FileIndex[A] == y)
        return g.FileIndex[A].name = n(_), g.FullPaths[A] = _, !0;
    }
    return !1;
  }
  function mu(g) {
    C(g, !0);
  }
  return r.find = M, r.read = O, r.parse = l, r.write = ye, r.writeFile = Le, r.utils = {
    cfb_new: du,
    cfb_add: ts,
    cfb_del: xu,
    cfb_mov: pu,
    cfb_gc: mu,
    ReadShift: bn,
    CheckField: Qo,
    prep_blob: Ct,
    bconcat: At,
    use_zlib: I,
    _deflateRaw: Ne,
    _inflateRaw: R0,
    consts: ae
  }, r;
}();
function nh(e) {
  return typeof e == "string" ? $i(e) : Array.isArray(e) ? Iu(e) : e;
}
function qn(e, r, t) {
  if (typeof Deno < "u") {
    if (t && typeof r == "string") switch (t) {
      case "utf8":
        r = new TextEncoder(t).encode(r);
        break;
      case "binary":
        r = $i(r);
        break;
      default:
        throw new Error("Unsupported encoding " + t);
    }
    return Deno.writeFileSync(e, r);
  }
  var a = t == "utf8" ? Nr(r) : r;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(a, e);
  if (typeof Blob < "u") {
    var n = new Blob([nh(a)], { type: "application/octet-stream" });
    if (typeof navigator < "u" && navigator.msSaveBlob) return navigator.msSaveBlob(n, e);
    if (typeof saveAs < "u") return saveAs(n, e);
    if (typeof URL < "u" && typeof document < "u" && document.createElement && URL.createObjectURL) {
      var i = URL.createObjectURL(n);
      if (typeof chrome == "object" && typeof (chrome.downloads || {}).download == "function")
        return URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
          URL.revokeObjectURL(i);
        }, 6e4), chrome.downloads.download({ url: i, filename: e, saveAs: !0 });
      var s = document.createElement("a");
      if (s.download != null)
        return s.download = e, s.href = i, document.body.appendChild(s), s.click(), document.body.removeChild(s), URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
          URL.revokeObjectURL(i);
        }, 6e4), i;
    }
  }
  if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
    var f = File(e);
    return f.open("w"), f.encoding = "binary", Array.isArray(r) && (r = ua(r)), f.write(r), f.close(), r;
  } catch (o) {
    if (!o.message || !o.message.match(/onstruct/)) throw o;
  }
  throw new Error("cannot save file " + e);
}
function ih(e) {
  if (typeof Deno < "u") return Deno.readFileSync(e);
  if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
    var r = File(e);
    r.open("r"), r.encoding = "binary";
    var t = r.read();
    return r.close(), t;
  } catch (a) {
    if (!a.message || !a.message.match(/onstruct/)) throw a;
  }
  throw new Error("Cannot access file " + e);
}
function lt(e) {
  for (var r = Object.keys(e), t = [], a = 0; a < r.length; ++a) Object.prototype.hasOwnProperty.call(e, r[a]) && t.push(r[a]);
  return t;
}
function Q0(e, r) {
  for (var t = [], a = lt(e), n = 0; n !== a.length; ++n) t[e[a[n]][r]] == null && (t[e[a[n]][r]] = a[n]);
  return t;
}
function Vi(e) {
  for (var r = [], t = lt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = t[a];
  return r;
}
function zi(e) {
  for (var r = [], t = lt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = parseInt(t[a], 10);
  return r;
}
function sh(e) {
  for (var r = [], t = lt(e), a = 0; a !== t.length; ++a)
    r[e[t[a]]] == null && (r[e[t[a]]] = []), r[e[t[a]]].push(t[a]);
  return r;
}
var Ci = /* @__PURE__ */ new Date(1899, 11, 30, 0, 0, 0);
function kt(e, r) {
  var t = /* @__PURE__ */ e.getTime(), a = /* @__PURE__ */ Ci.getTime() + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ Ci.getTimezoneOffset()) * 6e4;
  return (t - a) / (24 * 60 * 60 * 1e3);
}
var No = /* @__PURE__ */ new Date(), fh = /* @__PURE__ */ Ci.getTime() + (/* @__PURE__ */ No.getTimezoneOffset() - /* @__PURE__ */ Ci.getTimezoneOffset()) * 6e4, ef = /* @__PURE__ */ No.getTimezoneOffset();
function ji(e) {
  var r = /* @__PURE__ */ new Date();
  return r.setTime(e * 24 * 60 * 60 * 1e3 + fh), r.getTimezoneOffset() !== ef && r.setTime(r.getTime() + (r.getTimezoneOffset() - ef) * 6e4), r;
}
function oh(e) {
  var r = 0, t = 0, a = !1, n = e.match(/P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/);
  if (!n) throw new Error("|" + e + "| is not an ISO8601 Duration");
  for (var i = 1; i != n.length; ++i)
    if (n[i]) {
      switch (t = 1, i > 3 && (a = !0), n[i].slice(n[i].length - 1)) {
        case "Y":
          throw new Error("Unsupported ISO Duration Field: " + n[i].slice(n[i].length - 1));
        case "D":
          t *= 24;
        case "H":
          t *= 60;
        case "M":
          if (a) t *= 60;
          else throw new Error("Unsupported ISO Duration Field: M");
      }
      r += t * parseInt(n[i], 10);
    }
  return r;
}
var tf = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), Bo = /* @__PURE__ */ isNaN(/* @__PURE__ */ tf.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : tf, ch = /* @__PURE__ */ Bo.getFullYear() == 2017;
function tt(e, r) {
  var t = new Date(e);
  if (ch)
    return r > 0 ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3) : r < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3), t;
  if (e instanceof Date) return e;
  if (Bo.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
    var a = t.getFullYear();
    return e.indexOf("" + a) > -1 || t.setFullYear(t.getFullYear() + 100), t;
  }
  var n = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"], i = new Date(+n[0], +n[1] - 1, +n[2], +n[3] || 0, +n[4] || 0, +n[5] || 0);
  return e.indexOf("Z") > -1 && (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)), i;
}
function ba(e, r) {
  if (Oe && Buffer.isBuffer(e)) {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return Nr(e.slice(2).toString("utf16le"));
      if (e[1] == 254 && e[2] == 255) return Nr(_o(e.slice(2).toString("binary")));
    }
    return e.toString("binary");
  }
  if (typeof TextDecoder < "u") try {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return Nr(new TextDecoder("utf-16le").decode(e.slice(2)));
      if (e[0] == 254 && e[1] == 255) return Nr(new TextDecoder("utf-16be").decode(e.slice(2)));
    }
    var t = {
      "€": "",
      "‚": "",
      ƒ: "",
      "„": "",
      "…": "",
      "†": "",
      "‡": "",
      "ˆ": "",
      "‰": "",
      Š: "",
      "‹": "",
      Œ: "",
      Ž: "",
      "‘": "",
      "’": "",
      "“": "",
      "”": "",
      "•": "",
      "–": "",
      "—": "",
      "˜": "",
      "™": "",
      š: "",
      "›": "",
      œ: "",
      ž: "",
      Ÿ: ""
    };
    return Array.isArray(e) && (e = new Uint8Array(e)), new TextDecoder("latin1").decode(e).replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function(i) {
      return t[i] || i;
    });
  } catch {
  }
  for (var a = [], n = 0; n != e.length; ++n) a.push(String.fromCharCode(e[n]));
  return a.join("");
}
function rt(e) {
  if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var r = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = rt(e[t]));
  return r;
}
function ot(e, r) {
  for (var t = ""; t.length < r; ) t += e;
  return t;
}
function Tr(e) {
  var r = Number(e);
  if (!isNaN(r)) return isFinite(r) ? r : NaN;
  if (!/\d/.test(e)) return r;
  var t = 1, a = e.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function() {
    return t *= 100, "";
  });
  return !isNaN(r = Number(a)) || (a = a.replace(/[(](.*)[)]/, function(n, i) {
    return t = -t, i;
  }), !isNaN(r = Number(a))) ? r / t : r;
}
var lh = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function tn(e) {
  var r = new Date(e), t = /* @__PURE__ */ new Date(NaN), a = r.getYear(), n = r.getMonth(), i = r.getDate();
  if (isNaN(i)) return t;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), s.length > 3 && lh.indexOf(s) == -1) return t;
  } else if (s.match(/[a-z]/)) return t;
  return a < 0 || a > 8099 ? t : (n > 0 || i > 1) && a != 101 ? r : e.match(/[^-0-9:,\/\\]/) ? t : r;
}
var uh = /* @__PURE__ */ function() {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function(t, a, n) {
    if (e || typeof a == "string") return t.split(a);
    for (var i = t.split(a), s = [i[0]], f = 1; f < i.length; ++f)
      s.push(n), s.push(i[f]);
    return s;
  };
}();
function Do(e) {
  return e ? e.content && e.type ? ba(e.content, !0) : e.data ? kn(e.data) : e.asNodeBuffer && Oe ? kn(e.asNodeBuffer().toString("binary")) : e.asBinary ? kn(e.asBinary()) : e._data && e._data.getContent ? kn(ba(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function Po(e) {
  if (!e) return null;
  if (e.data) return V0(e.data);
  if (e.asNodeBuffer && Oe) return e.asNodeBuffer();
  if (e._data && e._data.getContent) {
    var r = e._data.getContent();
    return typeof r == "string" ? V0(r) : Array.prototype.slice.call(r);
  }
  return e.content && e.type ? e.content : null;
}
function hh(e) {
  return e && e.name.slice(-4) === ".bin" ? Po(e) : Do(e);
}
function hr(e, r) {
  for (var t = e.FullPaths || lt(e.files), a = r.toLowerCase().replace(/[\/]/g, "\\"), n = a.replace(/\\/g, "/"), i = 0; i < t.length; ++i) {
    var s = t[i].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (a == s || n == s) return e.files ? e.files[t[i]] : e.FileIndex[i];
  }
  return null;
}
function zs(e, r) {
  var t = hr(e, r);
  if (t == null) throw new Error("Cannot find file " + r + " in zip");
  return t;
}
function wt(e, r, t) {
  if (!t) return hh(zs(e, r));
  if (!r) return null;
  try {
    return wt(e, r);
  } catch {
    return null;
  }
}
function tr(e, r, t) {
  if (!t) return Do(zs(e, r));
  if (!r) return null;
  try {
    return tr(e, r);
  } catch {
    return null;
  }
}
function dh(e, r, t) {
  return Po(zs(e, r));
}
function rf(e) {
  for (var r = e.FullPaths || lt(e.files), t = [], a = 0; a < r.length; ++a) r[a].slice(-1) != "/" && t.push(r[a].replace(/^Root Entry[\/]/, ""));
  return t.sort();
}
function Ce(e, r, t) {
  if (e.FullPaths) {
    if (typeof t == "string") {
      var a;
      return Oe ? a = Yr(t) : a = Ou(t), we.utils.cfb_add(e, r, a);
    }
    we.utils.cfb_add(e, r, t);
  } else e.file(r, t);
}
function js() {
  return we.utils.cfb_new();
}
function Ro(e, r) {
  switch (r.type) {
    case "base64":
      return we.read(e, { type: "base64" });
    case "binary":
      return we.read(e, { type: "binary" });
    case "buffer":
    case "array":
      return we.read(e, { type: "buffer" });
  }
  throw new Error("Unrecognized type " + r.type);
}
function An(e, r) {
  if (e.charAt(0) == "/") return e.slice(1);
  var t = r.split("/");
  r.slice(-1) != "/" && t.pop();
  for (var a = e.split("/"); a.length !== 0; ) {
    var n = a.shift();
    n === ".." ? t.pop() : n !== "." && t.push(n);
  }
  return t.join("/");
}
var mt = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`, xh = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, af = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, ph = /<[^>]*>/g, $t = /* @__PURE__ */ mt.match(af) ? af : ph, mh = /<\w*:/, gh = /<(\/?)\w+:/;
function ke(e, r, t) {
  for (var a = {}, n = 0, i = 0; n !== e.length && !((i = e.charCodeAt(n)) === 32 || i === 10 || i === 13); ++n) ;
  if (r || (a[0] = e.slice(0, n)), n === e.length) return a;
  var s = e.match(xh), f = 0, o = "", c = 0, l = "", u = "", h = 1;
  if (s) for (c = 0; c != s.length; ++c) {
    for (u = s[c], i = 0; i != u.length && u.charCodeAt(i) !== 61; ++i) ;
    for (l = u.slice(0, i).trim(); u.charCodeAt(i + 1) == 32; ) ++i;
    for (h = (n = u.charCodeAt(i + 1)) == 34 || n == 39 ? 1 : 0, o = u.slice(i + 1 + h, u.length - h), f = 0; f != l.length && l.charCodeAt(f) !== 58; ++f) ;
    if (f === l.length)
      l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), a[l] = o, a[l.toLowerCase()] = o;
    else {
      var x = (f === 5 && l.slice(0, 5) === "xmlns" ? "xmlns" : "") + l.slice(f + 1);
      if (a[x] && l.slice(f - 3, f) == "ext") continue;
      a[x] = o, a[x.toLowerCase()] = o;
    }
  }
  return a;
}
function Br(e) {
  return e.replace(gh, "<$1");
}
var Lo = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&"
}, Gs = /* @__PURE__ */ Vi(Lo), We = /* @__PURE__ */ function() {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, r = /_x([\da-fA-F]{4})_/ig;
  return function t(a) {
    var n = a + "", i = n.indexOf("<![CDATA[");
    if (i == -1) return n.replace(e, function(f, o) {
      return Lo[f] || String.fromCharCode(parseInt(o, f.indexOf("x") > -1 ? 16 : 10)) || f;
    }).replace(r, function(f, o) {
      return String.fromCharCode(parseInt(o, 16));
    });
    var s = n.indexOf("]]>");
    return t(n.slice(0, i)) + n.slice(i + 9, s) + t(n.slice(s + 3));
  };
}(), Xs = /[&<>'"]/g, vh = /[\u0000-\u0008\u000b-\u001f]/g;
function Xe(e) {
  var r = e + "";
  return r.replace(Xs, function(t) {
    return Gs[t];
  }).replace(vh, function(t) {
    return "_x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + "_";
  });
}
function nf(e) {
  return Xe(e).replace(/ /g, "_x0020_");
}
var Mo = /[\u0000-\u001f]/g;
function Ys(e) {
  var r = e + "";
  return r.replace(Xs, function(t) {
    return Gs[t];
  }).replace(/\n/g, "<br/>").replace(Mo, function(t) {
    return "&#x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + ";";
  });
}
function wh(e) {
  var r = e + "";
  return r.replace(Xs, function(t) {
    return Gs[t];
  }).replace(Mo, function(t) {
    return "&#x" + t.charCodeAt(0).toString(16).toUpperCase() + ";";
  });
}
var sf = /* @__PURE__ */ function() {
  var e = /&#(\d+);/g;
  function r(t, a) {
    return String.fromCharCode(parseInt(a, 10));
  }
  return function(a) {
    return a.replace(e, r);
  };
}();
function _h(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function et(e) {
  switch (e) {
    case 1:
    case !0:
    case "1":
    case "true":
    case "TRUE":
      return !0;
    default:
      return !1;
  }
}
function ns(e) {
  for (var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, f = 0; t < e.length; ) {
    if (a = e.charCodeAt(t++), a < 128) {
      r += String.fromCharCode(a);
      continue;
    }
    if (n = e.charCodeAt(t++), a > 191 && a < 224) {
      s = (a & 31) << 6, s |= n & 63, r += String.fromCharCode(s);
      continue;
    }
    if (i = e.charCodeAt(t++), a < 240) {
      r += String.fromCharCode((a & 15) << 12 | (n & 63) << 6 | i & 63);
      continue;
    }
    s = e.charCodeAt(t++), f = ((a & 7) << 18 | (n & 63) << 12 | (i & 63) << 6 | s & 63) - 65536, r += String.fromCharCode(55296 + (f >>> 10 & 1023)), r += String.fromCharCode(56320 + (f & 1023));
  }
  return r;
}
function ff(e) {
  var r = ia(2 * e.length), t, a, n = 1, i = 0, s = 0, f;
  for (a = 0; a < e.length; a += n)
    n = 1, (f = e.charCodeAt(a)) < 128 ? t = f : f < 224 ? (t = (f & 31) * 64 + (e.charCodeAt(a + 1) & 63), n = 2) : f < 240 ? (t = (f & 15) * 4096 + (e.charCodeAt(a + 1) & 63) * 64 + (e.charCodeAt(a + 2) & 63), n = 3) : (n = 4, t = (f & 7) * 262144 + (e.charCodeAt(a + 1) & 63) * 4096 + (e.charCodeAt(a + 2) & 63) * 64 + (e.charCodeAt(a + 3) & 63), t -= 65536, s = 55296 + (t >>> 10 & 1023), t = 56320 + (t & 1023)), s !== 0 && (r[i++] = s & 255, r[i++] = s >>> 8, s = 0), r[i++] = t % 256, r[i++] = t >>> 8;
  return r.slice(0, i).toString("ucs2");
}
function of(e) {
  return Yr(e, "binary").toString("utf8");
}
var hi = "foo bar bazâð£", Ke = Oe && (/* @__PURE__ */ of(hi) == /* @__PURE__ */ ns(hi) && of || /* @__PURE__ */ ff(hi) == /* @__PURE__ */ ns(hi) && ff) || ns, Nr = Oe ? function(e) {
  return Yr(e, "utf8").toString("binary");
} : function(e) {
  for (var r = [], t = 0, a = 0, n = 0; t < e.length; )
    switch (a = e.charCodeAt(t++), !0) {
      case a < 128:
        r.push(String.fromCharCode(a));
        break;
      case a < 2048:
        r.push(String.fromCharCode(192 + (a >> 6))), r.push(String.fromCharCode(128 + (a & 63)));
        break;
      case (a >= 55296 && a < 57344):
        a -= 55296, n = e.charCodeAt(t++) - 56320 + (a << 10), r.push(String.fromCharCode(240 + (n >> 18 & 7))), r.push(String.fromCharCode(144 + (n >> 12 & 63))), r.push(String.fromCharCode(128 + (n >> 6 & 63))), r.push(String.fromCharCode(128 + (n & 63)));
        break;
      default:
        r.push(String.fromCharCode(224 + (a >> 12))), r.push(String.fromCharCode(128 + (a >> 6 & 63))), r.push(String.fromCharCode(128 + (a & 63)));
    }
  return r.join("");
}, Wn = /* @__PURE__ */ function() {
  var e = {};
  return function(t, a) {
    var n = t + "|" + (a || "");
    return e[n] ? e[n] : e[n] = new RegExp("<(?:\\w+:)?" + t + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + t + ">", a || "");
  };
}(), Uo = /* @__PURE__ */ function() {
  var e = [
    ["nbsp", " "],
    ["middot", "·"],
    ["quot", '"'],
    ["apos", "'"],
    ["gt", ">"],
    ["lt", "<"],
    ["amp", "&"]
  ].map(function(r) {
    return [new RegExp("&" + r[0] + ";", "ig"), r[1]];
  });
  return function(t) {
    for (var a = t.replace(/^[\t\n\r ]+/, "").replace(/[\t\n\r ]+$/, "").replace(/>\s+/g, ">").replace(/\s+</g, "<").replace(/[\t\n\r ]+/g, " ").replace(/<\s*[bB][rR]\s*\/?>/g, `
`).replace(/<[^>]*>/g, ""), n = 0; n < e.length; ++n) a = a.replace(e[n][0], e[n][1]);
    return a;
  };
}(), yh = /* @__PURE__ */ function() {
  var e = {};
  return function(t) {
    return e[t] !== void 0 ? e[t] : e[t] = new RegExp("<(?:vt:)?" + t + ">([\\s\\S]*?)</(?:vt:)?" + t + ">", "g");
  };
}(), Sh = /<\/?(?:vt:)?variant>/g, Eh = /<(?:vt:)([^>]*)>([\s\S]*)</;
function cf(e, r) {
  var t = ke(e), a = e.match(yh(t.baseType)) || [], n = [];
  if (a.length != t.size) {
    if (r.WTF) throw new Error("unexpected vector length " + a.length + " != " + t.size);
    return n;
  }
  return a.forEach(function(i) {
    var s = i.replace(Sh, "").match(Eh);
    s && n.push({ v: Ke(s[2]), t: s[1] });
  }), n;
}
var Wo = /(^\s|\s$|\n)/;
function It(e, r) {
  return "<" + e + (r.match(Wo) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e + ">";
}
function $n(e) {
  return lt(e).map(function(r) {
    return " " + r + '="' + e[r] + '"';
  }).join("");
}
function ce(e, r, t) {
  return "<" + e + (t != null ? $n(t) : "") + (r != null ? (r.match(Wo) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e : "/") + ">";
}
function ks(e, r) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (t) {
    if (r) throw t;
  }
  return "";
}
function kh(e, r) {
  switch (typeof e) {
    case "string":
      var t = ce("vt:lpwstr", Xe(e));
      return t = t.replace(/&quot;/g, "_x0022_"), t;
    case "number":
      return ce((e | 0) == e ? "vt:i4" : "vt:r8", Xe(String(e)));
    case "boolean":
      return ce("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return ce("vt:filetime", ks(e));
  throw new Error("Unable to serialize " + e);
}
function Ks(e) {
  if (Oe && /*::typeof Buffer !== "undefined" && d != null && d instanceof Buffer &&*/
  Buffer.isBuffer(e)) return e.toString("utf8");
  if (typeof e == "string") return e;
  if (typeof Uint8Array < "u" && e instanceof Uint8Array) return Ke(ua($s(e)));
  throw new Error("Bad input format: expected Buffer or string");
}
var Hn = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, Et = {
  CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
  EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
  CT: "http://schemas.openxmlformats.org/package/2006/content-types",
  RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
  TCMNT: "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  xsd: "http://www.w3.org/2001/XMLSchema"
}, Da = [
  "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
  "http://purl.oclc.org/ooxml/spreadsheetml/main",
  "http://schemas.microsoft.com/office/excel/2006/main",
  "http://schemas.microsoft.com/office/excel/2006/2"
], qt = {
  o: "urn:schemas-microsoft-com:office:office",
  x: "urn:schemas-microsoft-com:office:excel",
  ss: "urn:schemas-microsoft-com:office:spreadsheet",
  dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
  mv: "http://macVmlSchemaUri",
  v: "urn:schemas-microsoft-com:vml",
  html: "http://www.w3.org/TR/REC-html40"
};
function Th(e, r) {
  for (var t = 1 - 2 * (e[r + 7] >>> 7), a = ((e[r + 7] & 127) << 4) + (e[r + 6] >>> 4 & 15), n = e[r + 6] & 15, i = 5; i >= 0; --i) n = n * 256 + e[r + i];
  return a == 2047 ? n == 0 ? t * (1 / 0) : NaN : (a == 0 ? a = -1022 : (a -= 1023, n += Math.pow(2, 52)), t * Math.pow(2, a - 52) * n);
}
function Ah(e, r, t) {
  var a = (r < 0 || 1 / r == -1 / 0 ? 1 : 0) << 7, n = 0, i = 0, s = a ? -r : r;
  isFinite(s) ? s == 0 ? n = i = 0 : (n = Math.floor(Math.log(s) / Math.LN2), i = s * Math.pow(2, 52 - n), n <= -1023 && (!isFinite(i) || i < Math.pow(2, 52)) ? n = -1022 : (i -= Math.pow(2, 52), n += 1023)) : (n = 2047, i = isNaN(r) ? 26985 : 0);
  for (var f = 0; f <= 5; ++f, i /= 256) e[t + f] = i & 255;
  e[t + 6] = (n & 15) << 4 | i & 15, e[t + 7] = n >> 4 | a;
}
var lf = function(e) {
  for (var r = [], t = 10240, a = 0; a < e[0].length; ++a) if (e[0][a]) for (var n = 0, i = e[0][a].length; n < i; n += t) r.push.apply(r, e[0][a].slice(n, n + t));
  return r;
}, uf = Oe ? function(e) {
  return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(r) {
    return Buffer.isBuffer(r) ? r : Yr(r);
  })) : lf(e);
} : lf, hf = function(e, r, t) {
  for (var a = [], n = r; n < t; n += 2) a.push(String.fromCharCode($r(e, n)));
  return a.join("").replace(Gt, "");
}, Js = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("utf16le", r, t).replace(Gt, "") : hf(e, r, t);
} : hf, df = function(e, r, t) {
  for (var a = [], n = r; n < r + t; ++n) a.push(("0" + e[n].toString(16)).slice(-2));
  return a.join("");
}, $o = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("hex", r, r + t) : df(e, r, t);
} : df, xf = function(e, r, t) {
  for (var a = [], n = r; n < t; n++) a.push(String.fromCharCode(Xa(e, n)));
  return a.join("");
}, Qn = Oe ? function(r, t, a) {
  return Buffer.isBuffer(r) ? r.toString("utf8", t, a) : xf(r, t, a);
} : xf, Ho = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Qn(e, r + 4, r + 4 + t - 1) : "";
}, Vo = Ho, zo = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Qn(e, r + 4, r + 4 + t - 1) : "";
}, jo = zo, Go = function(e, r) {
  var t = 2 * Qt(e, r);
  return t > 0 ? Qn(e, r + 4, r + 4 + t - 1) : "";
}, Xo = Go, Yo = function(r, t) {
  var a = Qt(r, t);
  return a > 0 ? Js(r, t + 4, t + 4 + a) : "";
}, Ko = Yo, Jo = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Qn(e, r + 4, r + 4 + t) : "";
}, Zo = Jo, qo = function(e, r) {
  return Th(e, r);
}, Ii = qo, Zs = function(r) {
  return Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
};
Oe && (Vo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Ho(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, jo = function(r, t) {
  if (!Buffer.isBuffer(r)) return zo(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, Xo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Go(r, t);
  var a = 2 * r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a - 1);
}, Ko = function(r, t) {
  if (!Buffer.isBuffer(r)) return Yo(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a);
}, Zo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Jo(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf8", t + 4, t + 4 + a);
}, Ii = function(r, t) {
  return Buffer.isBuffer(r) ? r.readDoubleLE(t) : qo(r, t);
}, Zs = function(r) {
  return Buffer.isBuffer(r) || Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
});
var Xa = function(e, r) {
  return e[r];
}, $r = function(e, r) {
  return e[r + 1] * 256 + e[r];
}, Fh = function(e, r) {
  var t = e[r + 1] * 256 + e[r];
  return t < 32768 ? t : (65535 - t + 1) * -1;
}, Qt = function(e, r) {
  return e[r + 3] * (1 << 24) + (e[r + 2] << 16) + (e[r + 1] << 8) + e[r];
}, ga = function(e, r) {
  return e[r + 3] << 24 | e[r + 2] << 16 | e[r + 1] << 8 | e[r];
}, bh = function(e, r) {
  return e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3];
};
function bn(e, r) {
  var t = "", a, n, i = [], s, f, o, c;
  switch (r) {
    case "dbcs":
      if (c = this.l, Oe && Buffer.isBuffer(this)) t = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else for (o = 0; o < e; ++o)
        t += String.fromCharCode($r(this, c)), c += 2;
      e *= 2;
      break;
    case "utf8":
      t = Qn(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2, t = Js(this, this.l, this.l + e);
      break;
    case "wstr":
      return bn.call(this, e, "dbcs");
    case "lpstr-ansi":
      t = Vo(this, this.l), e = 4 + Qt(this, this.l);
      break;
    case "lpstr-cp":
      t = jo(this, this.l), e = 4 + Qt(this, this.l);
      break;
    case "lpwstr":
      t = Xo(this, this.l), e = 4 + 2 * Qt(this, this.l);
      break;
    case "lpp4":
      e = 4 + Qt(this, this.l), t = Ko(this, this.l), e & 2 && (e += 2);
      break;
    case "8lpp4":
      e = 4 + Qt(this, this.l), t = Zo(this, this.l), e & 3 && (e += 4 - (e & 3));
      break;
    case "cstr":
      for (e = 0, t = ""; (s = Xa(this, this.l + e++)) !== 0; ) i.push(ui(s));
      t = i.join("");
      break;
    case "_wstr":
      for (e = 0, t = ""; (s = $r(this, this.l + e)) !== 0; )
        i.push(ui(s)), e += 2;
      e += 2, t = i.join("");
      break;
    case "dbcs-cont":
      for (t = "", c = this.l, o = 0; o < e; ++o) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = Xa(this, c), this.l = c + 1, f = bn.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ui($r(this, c))), c += 2;
      }
      t = i.join(""), e *= 2;
      break;
    case "cpstr":
    case "sbcs-cont":
      for (t = "", c = this.l, o = 0; o != e; ++o) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = Xa(this, c), this.l = c + 1, f = bn.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ui(Xa(this, c))), c += 1;
      }
      t = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return a = Xa(this, this.l), this.l++, a;
        case 2:
          return a = (r === "i" ? Fh : $r)(this, this.l), this.l += 2, a;
        case 4:
        case -4:
          return r === "i" || !(this[this.l + 3] & 128) ? (a = (e > 0 ? ga : bh)(this, this.l), this.l += 4, a) : (n = Qt(this, this.l), this.l += 4, n);
        case 8:
        case -8:
          if (r === "f")
            return e == 8 ? n = Ii(this, this.l) : n = Ii([this[this.l + 7], this[this.l + 6], this[this.l + 5], this[this.l + 4], this[this.l + 3], this[this.l + 2], this[this.l + 1], this[this.l + 0]], 0), this.l += 8, n;
          e = 8;
        case 16:
          t = $o(this, this.l, e);
          break;
      }
  }
  return this.l += e, t;
}
var Ch = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255, e[t + 2] = r >>> 16 & 255, e[t + 3] = r >>> 24 & 255;
}, Ih = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >> 8 & 255, e[t + 2] = r >> 16 & 255, e[t + 3] = r >> 24 & 255;
}, Oh = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255;
};
function Nh(e, r, t) {
  var a = 0, n = 0;
  if (t === "dbcs") {
    for (n = 0; n != r.length; ++n) Oh(this, r.charCodeAt(n), this.l + 2 * n);
    a = 2 * r.length;
  } else if (t === "sbcs") {
    for (r = r.replace(/[^\x00-\x7F]/g, "_"), n = 0; n != r.length; ++n) this[this.l + n] = r.charCodeAt(n) & 255;
    a = r.length;
  } else if (t === "hex") {
    for (; n < e; ++n)
      this[this.l++] = parseInt(r.slice(2 * n, 2 * n + 2), 16) || 0;
    return this;
  } else if (t === "utf16le") {
    var i = Math.min(this.l + e, this.length);
    for (n = 0; n < Math.min(r.length, e); ++n) {
      var s = r.charCodeAt(n);
      this[this.l++] = s & 255, this[this.l++] = s >> 8;
    }
    for (; this.l < i; ) this[this.l++] = 0;
    return this;
  } else switch (e) {
    case 1:
      a = 1, this[this.l] = r & 255;
      break;
    case 2:
      a = 2, this[this.l] = r & 255, r >>>= 8, this[this.l + 1] = r & 255;
      break;
    case 3:
      a = 3, this[this.l] = r & 255, r >>>= 8, this[this.l + 1] = r & 255, r >>>= 8, this[this.l + 2] = r & 255;
      break;
    case 4:
      a = 4, Ch(this, r, this.l);
      break;
    case 8:
      if (a = 8, t === "f") {
        Ah(this, r, this.l);
        break;
      }
    case 16:
      break;
    case -4:
      a = 4, Ih(this, r, this.l);
      break;
  }
  return this.l += a, this;
}
function Qo(e, r) {
  var t = $o(this, this.l, e.length >> 1);
  if (t !== e) throw new Error(r + "Expected " + e + " saw " + t);
  this.l += e.length >> 1;
}
function Ct(e, r) {
  e.l = r, e.read_shift = /*::(*/
  bn, e.chk = Qo, e.write_shift = Nh;
}
function Wt(e, r) {
  e.l += r;
}
function Z(e) {
  var r = ia(e);
  return Ct(r, 0), r;
}
function Kr(e, r, t) {
  if (e) {
    var a, n, i;
    Ct(e, e.l || 0);
    for (var s = e.length, f = 0, o = 0; e.l < s; ) {
      f = e.read_shift(1), f & 128 && (f = (f & 127) + ((e.read_shift(1) & 127) << 7));
      var c = Yn[f] || Yn[65535];
      for (a = e.read_shift(1), i = a & 127, n = 1; n < 4 && a & 128; ++n) i += ((a = e.read_shift(1)) & 127) << 7 * n;
      o = e.l + i;
      var l = c.f && c.f(e, i, t);
      if (e.l = o, r(l, c, f)) return;
    }
  }
}
function Yt() {
  var e = [], r = Oe ? 256 : 2048, t = function(c) {
    var l = Z(c);
    return Ct(l, 0), l;
  }, a = t(r), n = function() {
    a && (a.length > a.l && (a = a.slice(0, a.l), a.l = a.length), a.length > 0 && e.push(a), a = null);
  }, i = function(c) {
    return a && c < a.length - a.l ? a : (n(), a = t(Math.max(c + 1, r)));
  }, s = function() {
    return n(), At(e);
  }, f = function(c) {
    n(), a = c, a.l == null && (a.l = a.length), i(r);
  };
  return { next: i, push: f, end: s, _bufs: e };
}
function te(e, r, t, a) {
  var n = +r, i;
  if (!isNaN(n)) {
    a || (a = Yn[n].p || (t || []).length || 0), i = 1 + (n >= 128 ? 1 : 0) + 1, a >= 128 && ++i, a >= 16384 && ++i, a >= 2097152 && ++i;
    var s = e.next(i);
    n <= 127 ? s.write_shift(1, n) : (s.write_shift(1, (n & 127) + 128), s.write_shift(1, n >> 7));
    for (var f = 0; f != 4; ++f)
      if (a >= 128)
        s.write_shift(1, (a & 127) + 128), a >>= 7;
      else {
        s.write_shift(1, a);
        break;
      }
    /*:: length != null &&*/
    a > 0 && Zs(t) && e.push(t);
  }
}
function Cn(e, r, t) {
  var a = rt(e);
  if (r.s ? (a.cRel && (a.c += r.s.c), a.rRel && (a.r += r.s.r)) : (a.cRel && (a.c += r.c), a.rRel && (a.r += r.r)), !t || t.biff < 12) {
    for (; a.c >= 256; ) a.c -= 256;
    for (; a.r >= 65536; ) a.r -= 65536;
  }
  return a;
}
function pf(e, r, t) {
  var a = rt(e);
  return a.s = Cn(a.s, r.s, t), a.e = Cn(a.e, r.s, t), a;
}
function In(e, r) {
  if (e.cRel && e.c < 0)
    for (e = rt(e); e.c < 0; ) e.c += r > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = rt(e); e.r < 0; ) e.r += r > 8 ? 1048576 : r > 5 ? 65536 : 16384;
  var t = Ee(e);
  return !e.cRel && e.cRel != null && (t = Ph(t)), !e.rRel && e.rRel != null && (t = Bh(t)), t;
}
function is(e, r) {
  return e.s.r == 0 && !e.s.rRel && e.e.r == (r.biff >= 12 ? 1048575 : r.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + st(e.s.c) + ":" + (e.e.cRel ? "" : "$") + st(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (r.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + pt(e.s.r) + ":" + (e.e.rRel ? "" : "$") + pt(e.e.r) : In(e.s, r.biff) + ":" + In(e.e, r.biff);
}
function qs(e) {
  return parseInt(Dh(e), 10) - 1;
}
function pt(e) {
  return "" + (e + 1);
}
function Bh(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Dh(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function Qs(e) {
  for (var r = Rh(e), t = 0, a = 0; a !== r.length; ++a) t = 26 * t + r.charCodeAt(a) - 64;
  return t - 1;
}
function st(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var r = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) r = String.fromCharCode((e - 1) % 26 + 65) + r;
  return r;
}
function Ph(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function Rh(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Lh(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function ft(e) {
  for (var r = 0, t = 0, a = 0; a < e.length; ++a) {
    var n = e.charCodeAt(a);
    n >= 48 && n <= 57 ? r = 10 * r + (n - 48) : n >= 65 && n <= 90 && (t = 26 * t + (n - 64));
  }
  return { c: t - 1, r: r - 1 };
}
function Ee(e) {
  for (var r = e.c + 1, t = ""; r; r = (r - 1) / 26 | 0) t = String.fromCharCode((r - 1) % 26 + 65) + t;
  return t + (e.r + 1);
}
function Kt(e) {
  var r = e.indexOf(":");
  return r == -1 ? { s: ft(e), e: ft(e) } : { s: ft(e.slice(0, r)), e: ft(e.slice(r + 1)) };
}
function be(e, r) {
  return typeof r > "u" || typeof r == "number" ? be(e.s, e.e) : (typeof e != "string" && (e = Ee(e)), typeof r != "string" && (r = Ee(r)), e == r ? e : e + ":" + r);
}
function $e(e) {
  var r = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } }, t = 0, a = 0, n = 0, i = e.length;
  for (t = 0; a < i && !((n = e.charCodeAt(a) - 64) < 1 || n > 26); ++a)
    t = 26 * t + n;
  for (r.s.c = --t, t = 0; a < i && !((n = e.charCodeAt(a) - 48) < 0 || n > 9); ++a)
    t = 10 * t + n;
  if (r.s.r = --t, a === i || n != 10)
    return r.e.c = r.s.c, r.e.r = r.s.r, r;
  for (++a, t = 0; a != i && !((n = e.charCodeAt(a) - 64) < 1 || n > 26); ++a)
    t = 26 * t + n;
  for (r.e.c = --t, t = 0; a != i && !((n = e.charCodeAt(a) - 48) < 0 || n > 9); ++a)
    t = 10 * t + n;
  return r.e.r = --t, r;
}
function mf(e, r) {
  var t = e.t == "d" && r instanceof Date;
  if (e.z != null) try {
    return e.w = mr(e.z, t ? kt(r) : r);
  } catch {
  }
  try {
    return e.w = mr((e.XF || {}).numFmtId || (t ? 14 : 0), t ? kt(r) : r);
  } catch {
    return "" + r;
  }
}
function Gr(e, r, t) {
  return e == null || e.t == null || e.t == "z" ? "" : e.w !== void 0 ? e.w : (e.t == "d" && !e.z && t && t.dateNF && (e.z = t.dateNF), e.t == "e" ? Jr[e.v] || e.v : r == null ? mf(e, e.v) : mf(e, r));
}
function ha(e, r) {
  var t = r && r.sheet ? r.sheet : "Sheet1", a = {};
  return a[t] = e, { SheetNames: [t], Sheets: a };
}
function ec(e, r, t) {
  var a = t || {}, n = e ? Array.isArray(e) : a.dense, i = e || (n ? [] : {}), s = 0, f = 0;
  if (i && a.origin != null) {
    if (typeof a.origin == "number") s = a.origin;
    else {
      var o = typeof a.origin == "string" ? ft(a.origin) : a.origin;
      s = o.r, f = o.c;
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var c = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var l = $e(i["!ref"]);
    c.s.c = l.s.c, c.s.r = l.s.r, c.e.c = Math.max(c.e.c, l.e.c), c.e.r = Math.max(c.e.r, l.e.r), s == -1 && (c.e.r = s = l.e.r + 1);
  }
  for (var u = 0; u != r.length; ++u)
    if (r[u]) {
      if (!Array.isArray(r[u])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var h = 0; h != r[u].length; ++h)
        if (!(typeof r[u][h] > "u")) {
          var x = { v: r[u][h] }, p = s + u, d = f + h;
          if (c.s.r > p && (c.s.r = p), c.s.c > d && (c.s.c = d), c.e.r < p && (c.e.r = p), c.e.c < d && (c.e.c = d), r[u][h] && typeof r[u][h] == "object" && !Array.isArray(r[u][h]) && !(r[u][h] instanceof Date)) x = r[u][h];
          else if (Array.isArray(x.v) && (x.f = r[u][h][1], x.v = x.v[0]), x.v === null)
            if (x.f) x.t = "n";
            else if (a.nullError)
              x.t = "e", x.v = 0;
            else if (a.sheetStubs) x.t = "z";
            else continue;
          else typeof x.v == "number" ? x.t = "n" : typeof x.v == "boolean" ? x.t = "b" : x.v instanceof Date ? (x.z = a.dateNF || Se[14], a.cellDates ? (x.t = "d", x.w = mr(x.z, kt(x.v))) : (x.t = "n", x.v = kt(x.v), x.w = mr(x.z, x.v))) : x.t = "s";
          if (n)
            i[p] || (i[p] = []), i[p][d] && i[p][d].z && (x.z = i[p][d].z), i[p][d] = x;
          else {
            var m = Ee({ c: d, r: p });
            i[m] && i[m].z && (x.z = i[m].z), i[m] = x;
          }
        }
    }
  return c.s.c < 1e7 && (i["!ref"] = be(c)), i;
}
function cn(e, r) {
  return ec(null, e, r);
}
function Mh(e) {
  return e.read_shift(4, "i");
}
function Ar(e, r) {
  return r || (r = Z(4)), r.write_shift(4, e), r;
}
function Ut(e) {
  var r = e.read_shift(4);
  return r === 0 ? "" : e.read_shift(r, "dbcs");
}
function Ft(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(4 + 2 * e.length)), r.write_shift(4, e.length), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
function Uh(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function Wh(e, r) {
  return r || (r = Z(4)), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function e0(e, r) {
  var t = e.l, a = e.read_shift(1), n = Ut(e), i = [], s = { t: n, h: n };
  if (a & 1) {
    for (var f = e.read_shift(4), o = 0; o != f; ++o) i.push(Uh(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return e.l = t + r, s;
}
function $h(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(15 + 4 * e.t.length)), r.write_shift(1, 0), Ft(e.t, r), t ? r.slice(0, r.l) : r;
}
var Hh = e0;
function Vh(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(23 + 4 * e.t.length)), r.write_shift(1, 1), Ft(e.t, r), r.write_shift(4, 1), Wh({}, r), t ? r.slice(0, r.l) : r;
}
function gr(e) {
  var r = e.read_shift(4), t = e.read_shift(2);
  return t += e.read_shift(1) << 16, e.l++, { c: r, iStyleRef: t };
}
function Pa(e, r) {
  return r == null && (r = Z(8)), r.write_shift(-4, e.c), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
function Ra(e) {
  var r = e.read_shift(2);
  return r += e.read_shift(1) << 16, e.l++, { c: -1, iStyleRef: r };
}
function La(e, r) {
  return r == null && (r = Z(4)), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
var zh = Ut, tc = Ft;
function t0(e) {
  var r = e.read_shift(4);
  return r === 0 || r === 4294967295 ? "" : e.read_shift(r, "dbcs");
}
function Oi(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(127)), r.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
var jh = Ut, Ts = t0, r0 = Oi;
function a0(e) {
  var r = e.slice(e.l, e.l + 4), t = r[0] & 1, a = r[0] & 2;
  e.l += 4;
  var n = a === 0 ? Ii([0, 0, 0, 0, r[0] & 252, r[1], r[2], r[3]], 0) : ga(r, 0) >> 2;
  return t ? n / 100 : n;
}
function rc(e, r) {
  r == null && (r = Z(4));
  var t = 0, a = 0, n = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? a = 1 : n == (n | 0) && n >= -536870912 && n < 1 << 29 && (a = 1, t = 1), a) r.write_shift(-4, ((t ? n : e) << 2) + (t + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function ac(e) {
  var r = { s: {}, e: {} };
  return r.s.r = e.read_shift(4), r.e.r = e.read_shift(4), r.s.c = e.read_shift(4), r.e.c = e.read_shift(4), r;
}
function Gh(e, r) {
  return r || (r = Z(16)), r.write_shift(4, e.s.r), r.write_shift(4, e.e.r), r.write_shift(4, e.s.c), r.write_shift(4, e.e.c), r;
}
var Ma = ac, ln = Gh;
function Mt(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function Ca(e, r) {
  return (r || Z(8)).write_shift(8, e, "f");
}
function Xh(e) {
  var r = {}, t = e.read_shift(1), a = t >>> 1, n = e.read_shift(1), i = e.read_shift(2, "i"), s = e.read_shift(1), f = e.read_shift(1), o = e.read_shift(1);
  switch (e.l++, a) {
    case 0:
      r.auto = 1;
      break;
    case 1:
      r.index = n;
      var c = Ea[n];
      c && (r.rgb = zn(c));
      break;
    case 2:
      r.rgb = zn([s, f, o]);
      break;
    case 3:
      r.theme = n;
      break;
  }
  return i != 0 && (r.tint = i > 0 ? i / 32767 : i / 32768), r;
}
function Ni(e, r) {
  if (r || (r = Z(8)), !e || e.auto)
    return r.write_shift(4, 0), r.write_shift(4, 0), r;
  e.index != null ? (r.write_shift(1, 2), r.write_shift(1, e.index)) : e.theme != null ? (r.write_shift(1, 6), r.write_shift(1, e.theme)) : (r.write_shift(1, 5), r.write_shift(1, 0));
  var t = e.tint || 0;
  if (t > 0 ? t *= 32767 : t < 0 && (t *= 32768), r.write_shift(2, t), !e.rgb || e.theme != null)
    r.write_shift(2, 0), r.write_shift(1, 0), r.write_shift(1, 0);
  else {
    var a = e.rgb || "FFFFFF";
    typeof a == "number" && (a = ("000000" + a.toString(16)).slice(-6)), r.write_shift(1, parseInt(a.slice(0, 2), 16)), r.write_shift(1, parseInt(a.slice(2, 4), 16)), r.write_shift(1, parseInt(a.slice(4, 6), 16)), r.write_shift(1, 255);
  }
  return r;
}
function Yh(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = {
    fBold: r & 1,
    fItalic: r & 2,
    fUnderline: r & 4,
    fStrikeout: r & 8,
    fOutline: r & 16,
    fShadow: r & 32,
    fCondense: r & 64,
    fExtend: r & 128
  };
  return t;
}
function Kh(e, r) {
  r || (r = Z(2));
  var t = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
  return r.write_shift(1, t), r.write_shift(1, 0), r;
}
function nc(e, r) {
  var t = { 2: "BITMAP", 3: "METAFILEPICT", 8: "DIB", 14: "ENHMETAFILE" }, a = e.read_shift(4);
  switch (a) {
    case 0:
      return "";
    case 4294967295:
    case 4294967294:
      return t[e.read_shift(4)] || "";
  }
  if (a > 400) throw new Error("Unsupported Clipboard: " + a.toString(16));
  return e.l -= 4, e.read_shift(0, r == 1 ? "lpstr" : "lpwstr");
}
function Jh(e) {
  return nc(e, 1);
}
function Zh(e) {
  return nc(e, 2);
}
var n0 = 2, Xt = 3, di = 11, gf = 12, Bi = 19, xi = 64, qh = 65, Qh = 71, e1 = 4108, t1 = 4126, Tt = 80, ic = 81, r1 = [Tt, ic], As = {
  /*::[*/
  1: { n: "CodePage", t: n0 },
  /*::[*/
  2: { n: "Category", t: Tt },
  /*::[*/
  3: { n: "PresentationFormat", t: Tt },
  /*::[*/
  4: { n: "ByteCount", t: Xt },
  /*::[*/
  5: { n: "LineCount", t: Xt },
  /*::[*/
  6: { n: "ParagraphCount", t: Xt },
  /*::[*/
  7: { n: "SlideCount", t: Xt },
  /*::[*/
  8: { n: "NoteCount", t: Xt },
  /*::[*/
  9: { n: "HiddenCount", t: Xt },
  /*::[*/
  10: { n: "MultimediaClipCount", t: Xt },
  /*::[*/
  11: { n: "ScaleCrop", t: di },
  /*::[*/
  12: {
    n: "HeadingPairs",
    t: e1
    /* VT_VECTOR | VT_VARIANT */
  },
  /*::[*/
  13: {
    n: "TitlesOfParts",
    t: t1
    /* VT_VECTOR | VT_LPSTR */
  },
  /*::[*/
  14: { n: "Manager", t: Tt },
  /*::[*/
  15: { n: "Company", t: Tt },
  /*::[*/
  16: { n: "LinksUpToDate", t: di },
  /*::[*/
  17: { n: "CharacterCount", t: Xt },
  /*::[*/
  19: { n: "SharedDoc", t: di },
  /*::[*/
  22: { n: "HyperlinksChanged", t: di },
  /*::[*/
  23: { n: "AppVersion", t: Xt, p: "version" },
  /*::[*/
  24: { n: "DigSig", t: qh },
  /*::[*/
  26: { n: "ContentType", t: Tt },
  /*::[*/
  27: { n: "ContentStatus", t: Tt },
  /*::[*/
  28: { n: "Language", t: Tt },
  /*::[*/
  29: { n: "Version", t: Tt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Bi },
  /*::[*/
  2147483651: { n: "Behavior", t: Bi },
  /*::[*/
  1919054434: {}
}, Fs = {
  /*::[*/
  1: { n: "CodePage", t: n0 },
  /*::[*/
  2: { n: "Title", t: Tt },
  /*::[*/
  3: { n: "Subject", t: Tt },
  /*::[*/
  4: { n: "Author", t: Tt },
  /*::[*/
  5: { n: "Keywords", t: Tt },
  /*::[*/
  6: { n: "Comments", t: Tt },
  /*::[*/
  7: { n: "Template", t: Tt },
  /*::[*/
  8: { n: "LastAuthor", t: Tt },
  /*::[*/
  9: { n: "RevNumber", t: Tt },
  /*::[*/
  10: { n: "EditTime", t: xi },
  /*::[*/
  11: { n: "LastPrinted", t: xi },
  /*::[*/
  12: { n: "CreatedDate", t: xi },
  /*::[*/
  13: { n: "ModifiedDate", t: xi },
  /*::[*/
  14: { n: "PageCount", t: Xt },
  /*::[*/
  15: { n: "WordCount", t: Xt },
  /*::[*/
  16: { n: "CharCount", t: Xt },
  /*::[*/
  17: { n: "Thumbnail", t: Qh },
  /*::[*/
  18: { n: "Application", t: Tt },
  /*::[*/
  19: { n: "DocSecurity", t: Xt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Bi },
  /*::[*/
  2147483651: { n: "Behavior", t: Bi },
  /*::[*/
  1919054434: {}
}, vf = {
  /*::[*/
  1: "US",
  // United States
  /*::[*/
  2: "CA",
  // Canada
  /*::[*/
  3: "",
  // Latin America (except Brazil)
  /*::[*/
  7: "RU",
  // Russia
  /*::[*/
  20: "EG",
  // Egypt
  /*::[*/
  30: "GR",
  // Greece
  /*::[*/
  31: "NL",
  // Netherlands
  /*::[*/
  32: "BE",
  // Belgium
  /*::[*/
  33: "FR",
  // France
  /*::[*/
  34: "ES",
  // Spain
  /*::[*/
  36: "HU",
  // Hungary
  /*::[*/
  39: "IT",
  // Italy
  /*::[*/
  41: "CH",
  // Switzerland
  /*::[*/
  43: "AT",
  // Austria
  /*::[*/
  44: "GB",
  // United Kingdom
  /*::[*/
  45: "DK",
  // Denmark
  /*::[*/
  46: "SE",
  // Sweden
  /*::[*/
  47: "NO",
  // Norway
  /*::[*/
  48: "PL",
  // Poland
  /*::[*/
  49: "DE",
  // Germany
  /*::[*/
  52: "MX",
  // Mexico
  /*::[*/
  55: "BR",
  // Brazil
  /*::[*/
  61: "AU",
  // Australia
  /*::[*/
  64: "NZ",
  // New Zealand
  /*::[*/
  66: "TH",
  // Thailand
  /*::[*/
  81: "JP",
  // Japan
  /*::[*/
  82: "KR",
  // Korea
  /*::[*/
  84: "VN",
  // Viet Nam
  /*::[*/
  86: "CN",
  // China
  /*::[*/
  90: "TR",
  // Turkey
  /*::[*/
  105: "JS",
  // Ramastan
  /*::[*/
  213: "DZ",
  // Algeria
  /*::[*/
  216: "MA",
  // Morocco
  /*::[*/
  218: "LY",
  // Libya
  /*::[*/
  351: "PT",
  // Portugal
  /*::[*/
  354: "IS",
  // Iceland
  /*::[*/
  358: "FI",
  // Finland
  /*::[*/
  420: "CZ",
  // Czech Republic
  /*::[*/
  886: "TW",
  // Taiwan
  /*::[*/
  961: "LB",
  // Lebanon
  /*::[*/
  962: "JO",
  // Jordan
  /*::[*/
  963: "SY",
  // Syria
  /*::[*/
  964: "IQ",
  // Iraq
  /*::[*/
  965: "KW",
  // Kuwait
  /*::[*/
  966: "SA",
  // Saudi Arabia
  /*::[*/
  971: "AE",
  // United Arab Emirates
  /*::[*/
  972: "IL",
  // Israel
  /*::[*/
  974: "QA",
  // Qatar
  /*::[*/
  981: "IR",
  // Iran
  /*::[*/
  65535: "US"
  // United States
}, a1 = [
  null,
  "solid",
  "mediumGray",
  "darkGray",
  "lightGray",
  "darkHorizontal",
  "darkVertical",
  "darkDown",
  "darkUp",
  "darkGrid",
  "darkTrellis",
  "lightHorizontal",
  "lightVertical",
  "lightDown",
  "lightUp",
  "lightGrid",
  "lightTrellis",
  "gray125",
  "gray0625"
];
function n1(e) {
  return e.map(function(r) {
    return [r >> 16 & 255, r >> 8 & 255, r & 255];
  });
}
var i1 = /* @__PURE__ */ n1([
  /* Color Constants */
  0,
  16777215,
  16711680,
  65280,
  255,
  16776960,
  16711935,
  65535,
  /* Overridable Defaults */
  0,
  16777215,
  16711680,
  65280,
  255,
  16776960,
  16711935,
  65535,
  8388608,
  32768,
  128,
  8421376,
  8388736,
  32896,
  12632256,
  8421504,
  10066431,
  10040166,
  16777164,
  13434879,
  6684774,
  16744576,
  26316,
  13421823,
  128,
  16711935,
  16776960,
  65535,
  8388736,
  8388608,
  32896,
  255,
  52479,
  13434879,
  13434828,
  16777113,
  10079487,
  16751052,
  13408767,
  16764057,
  3368703,
  3394764,
  10079232,
  16763904,
  16750848,
  16737792,
  6710937,
  9868950,
  13158,
  3381606,
  13056,
  3355392,
  10040064,
  10040166,
  3355545,
  3355443,
  /* Other entries to appease BIFF8/12 */
  16777215,
  /* 0x40 icvForeground ?? */
  0,
  /* 0x41 icvBackground ?? */
  0,
  /* 0x42 icvFrame ?? */
  0,
  /* 0x43 icv3D ?? */
  0,
  /* 0x44 icv3DText ?? */
  0,
  /* 0x45 icv3DHilite ?? */
  0,
  /* 0x46 icv3DShadow ?? */
  0,
  /* 0x47 icvHilite ?? */
  0,
  /* 0x48 icvCtlText ?? */
  0,
  /* 0x49 icvCtlScrl ?? */
  0,
  /* 0x4A icvCtlInv ?? */
  0,
  /* 0x4B icvCtlBody ?? */
  0,
  /* 0x4C icvCtlFrame ?? */
  0,
  /* 0x4D icvCtlFore ?? */
  0,
  /* 0x4E icvCtlBack ?? */
  0,
  /* 0x4F icvCtlNeutral */
  0,
  /* 0x50 icvInfoBk ?? */
  0
  /* 0x51 icvInfoText ?? */
]), Ea = /* @__PURE__ */ rt(i1), Jr = {
  /*::[*/
  0: "#NULL!",
  /*::[*/
  7: "#DIV/0!",
  /*::[*/
  15: "#VALUE!",
  /*::[*/
  23: "#REF!",
  /*::[*/
  29: "#NAME?",
  /*::[*/
  36: "#NUM!",
  /*::[*/
  42: "#N/A",
  /*::[*/
  43: "#GETTING_DATA",
  /*::[*/
  255: "#WTF?"
}, sc = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255
}, bs = {
  /* Workbook */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": "workbooks",
  "application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
  "application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
  "application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": "workbooks",
  /* Worksheet */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": "sheets",
  "application/vnd.ms-excel.worksheet": "sheets",
  "application/vnd.ms-excel.binIndexWs": "TODO",
  /* Binary Index */
  /* Chartsheet */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": "charts",
  "application/vnd.ms-excel.chartsheet": "charts",
  /* Macrosheet */
  "application/vnd.ms-excel.macrosheet+xml": "macros",
  "application/vnd.ms-excel.macrosheet": "macros",
  "application/vnd.ms-excel.intlmacrosheet": "TODO",
  "application/vnd.ms-excel.binIndexMs": "TODO",
  /* Binary Index */
  /* Dialogsheet */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": "dialogs",
  "application/vnd.ms-excel.dialogsheet": "dialogs",
  /* Shared Strings */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml": "strs",
  "application/vnd.ms-excel.sharedStrings": "strs",
  /* Styles */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": "styles",
  "application/vnd.ms-excel.styles": "styles",
  /* File Properties */
  "application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
  "application/vnd.openxmlformats-officedocument.custom-properties+xml": "custprops",
  "application/vnd.openxmlformats-officedocument.extended-properties+xml": "extprops",
  /* Custom Data Properties */
  "application/vnd.openxmlformats-officedocument.customXmlProperties+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty": "TODO",
  /* Comments */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": "comments",
  "application/vnd.ms-excel.comments": "comments",
  "application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
  "application/vnd.ms-excel.person+xml": "people",
  /* Metadata (Stock/Geography and Dynamic Array) */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml": "metadata",
  "application/vnd.ms-excel.sheetMetadata": "metadata",
  /* PivotTable */
  "application/vnd.ms-excel.pivotTable": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml": "TODO",
  /* Chart Objects */
  "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
  /* Chart Colors */
  "application/vnd.ms-office.chartcolorstyle+xml": "TODO",
  /* Chart Style */
  "application/vnd.ms-office.chartstyle+xml": "TODO",
  /* Chart Advanced */
  "application/vnd.ms-office.chartex+xml": "TODO",
  /* Calculation Chain */
  "application/vnd.ms-excel.calcChain": "calcchains",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml": "calcchains",
  /* Printer Settings */
  "application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings": "TODO",
  /* ActiveX */
  "application/vnd.ms-office.activeX": "TODO",
  "application/vnd.ms-office.activeX+xml": "TODO",
  /* Custom Toolbars */
  "application/vnd.ms-excel.attachedToolbars": "TODO",
  /* External Data Connections */
  "application/vnd.ms-excel.connections": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": "TODO",
  /* External Links */
  "application/vnd.ms-excel.externalLink": "links",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml": "links",
  /* PivotCache */
  "application/vnd.ms-excel.pivotCacheDefinition": "TODO",
  "application/vnd.ms-excel.pivotCacheRecords": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml": "TODO",
  /* Query Table */
  "application/vnd.ms-excel.queryTable": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml": "TODO",
  /* Shared Workbook */
  "application/vnd.ms-excel.userNames": "TODO",
  "application/vnd.ms-excel.revisionHeaders": "TODO",
  "application/vnd.ms-excel.revisionLog": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml": "TODO",
  /* Single Cell Table */
  "application/vnd.ms-excel.tableSingleCells": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml": "TODO",
  /* Slicer */
  "application/vnd.ms-excel.slicer": "TODO",
  "application/vnd.ms-excel.slicerCache": "TODO",
  "application/vnd.ms-excel.slicer+xml": "TODO",
  "application/vnd.ms-excel.slicerCache+xml": "TODO",
  /* Sort Map */
  "application/vnd.ms-excel.wsSortMap": "TODO",
  /* Table */
  "application/vnd.ms-excel.table": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": "TODO",
  /* Themes */
  "application/vnd.openxmlformats-officedocument.theme+xml": "themes",
  /* Theme Override */
  "application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
  /* Timeline */
  "application/vnd.ms-excel.Timeline+xml": "TODO",
  /* verify */
  "application/vnd.ms-excel.TimelineCache+xml": "TODO",
  /* verify */
  /* VBA */
  "application/vnd.ms-office.vbaProject": "vba",
  "application/vnd.ms-office.vbaProjectSignature": "TODO",
  /* Volatile Dependencies */
  "application/vnd.ms-office.volatileDependencies": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml": "TODO",
  /* Control Properties */
  "application/vnd.ms-excel.controlproperties+xml": "TODO",
  /* Data Model */
  "application/vnd.openxmlformats-officedocument.model+data": "TODO",
  /* Survey */
  "application/vnd.ms-excel.Survey+xml": "TODO",
  /* Drawing */
  "application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
  "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml": "TODO",
  /* VML */
  "application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
  "application/vnd.openxmlformats-package.relationships+xml": "rels",
  "application/vnd.openxmlformats-officedocument.oleObject": "TODO",
  /* Image */
  "image/png": "TODO",
  sheet: "js"
}, pi = {
  workbooks: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",
    xlsm: "application/vnd.ms-excel.sheet.macroEnabled.main+xml",
    xlsb: "application/vnd.ms-excel.sheet.binary.macroEnabled.main",
    xlam: "application/vnd.ms-excel.addin.macroEnabled.main+xml",
    xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml"
  },
  strs: {
    /* Shared Strings */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",
    xlsb: "application/vnd.ms-excel.sharedStrings"
  },
  comments: {
    /* Comments */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
    xlsb: "application/vnd.ms-excel.comments"
  },
  sheets: {
    /* Worksheet */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
    xlsb: "application/vnd.ms-excel.worksheet"
  },
  charts: {
    /* Chartsheet */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",
    xlsb: "application/vnd.ms-excel.chartsheet"
  },
  dialogs: {
    /* Dialogsheet */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",
    xlsb: "application/vnd.ms-excel.dialogsheet"
  },
  macros: {
    /* Macrosheet (Excel 4.0 Macros) */
    xlsx: "application/vnd.ms-excel.macrosheet+xml",
    xlsb: "application/vnd.ms-excel.macrosheet"
  },
  metadata: {
    /* Metadata (Stock/Geography and Dynamic Array) */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",
    xlsb: "application/vnd.ms-excel.sheetMetadata"
  },
  styles: {
    /* Styles */
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",
    xlsb: "application/vnd.ms-excel.styles"
  }
};
function i0() {
  return {
    workbooks: [],
    sheets: [],
    charts: [],
    dialogs: [],
    macros: [],
    rels: [],
    strs: [],
    comments: [],
    threadedcomments: [],
    links: [],
    coreprops: [],
    extprops: [],
    custprops: [],
    themes: [],
    styles: [],
    calcchains: [],
    vba: [],
    drawings: [],
    metadata: [],
    people: [],
    TODO: [],
    xmlns: ""
  };
}
function s1(e) {
  var r = i0();
  if (!e || !e.match) return r;
  var t = {};
  if ((e.match($t) || []).forEach(function(a) {
    var n = ke(a);
    switch (n[0].replace(mh, "<")) {
      case "<?xml":
        break;
      case "<Types":
        r.xmlns = n["xmlns" + (n[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        t[n.Extension] = n.ContentType;
        break;
      case "<Override":
        r[bs[n.ContentType]] !== void 0 && r[bs[n.ContentType]].push(n.PartName);
        break;
    }
  }), r.xmlns !== Et.CT) throw new Error("Unknown Namespace: " + r.xmlns);
  return r.calcchain = r.calcchains.length > 0 ? r.calcchains[0] : "", r.sst = r.strs.length > 0 ? r.strs[0] : "", r.style = r.styles.length > 0 ? r.styles[0] : "", r.defaults = t, delete r.calcchains, r;
}
function fc(e, r) {
  var t = sh(bs), a = [], n;
  a[a.length] = mt, a[a.length] = ce("Types", null, {
    xmlns: Et.CT,
    "xmlns:xsd": Et.xsd,
    "xmlns:xsi": Et.xsi
  }), a = a.concat([
    ["xml", "application/xml"],
    ["bin", "application/vnd.ms-excel.sheet.binary.macroEnabled.main"],
    ["vml", "application/vnd.openxmlformats-officedocument.vmlDrawing"],
    ["data", "application/vnd.openxmlformats-officedocument.model+data"],
    /* from test files */
    ["bmp", "image/bmp"],
    ["png", "image/png"],
    ["gif", "image/gif"],
    ["emf", "image/x-emf"],
    ["wmf", "image/x-wmf"],
    ["jpg", "image/jpeg"],
    ["jpeg", "image/jpeg"],
    ["tif", "image/tiff"],
    ["tiff", "image/tiff"],
    ["pdf", "application/pdf"],
    ["rels", "application/vnd.openxmlformats-package.relationships+xml"]
  ].map(function(o) {
    return ce("Default", null, { Extension: o[0], ContentType: o[1] });
  }));
  var i = function(o) {
    e[o] && e[o].length > 0 && (n = e[o][0], a[a.length] = ce("Override", null, {
      PartName: (n[0] == "/" ? "" : "/") + n,
      ContentType: pi[o][r.bookType] || pi[o].xlsx
    }));
  }, s = function(o) {
    (e[o] || []).forEach(function(c) {
      a[a.length] = ce("Override", null, {
        PartName: (c[0] == "/" ? "" : "/") + c,
        ContentType: pi[o][r.bookType] || pi[o].xlsx
      });
    });
  }, f = function(o) {
    (e[o] || []).forEach(function(c) {
      a[a.length] = ce("Override", null, {
        PartName: (c[0] == "/" ? "" : "/") + c,
        ContentType: t[o][0]
      });
    });
  };
  return i("workbooks"), s("sheets"), s("charts"), f("themes"), ["strs", "styles"].forEach(i), ["coreprops", "extprops", "custprops"].forEach(f), f("vba"), f("comments"), f("threadedcomments"), f("drawings"), s("metadata"), f("people"), a.length > 2 && (a[a.length] = "</Types>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var Pe = {
  WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  SHEET: "http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  HLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
  VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
  XPATH: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
  XMISS: "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
  XLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",
  CXML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",
  CXMLP: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",
  CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
  EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
  CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
  SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
  STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
  THEME: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
  CHART: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",
  CHARTEX: "http://schemas.microsoft.com/office/2014/relationships/chartEx",
  CS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",
  WS: [
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
    "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet"
  ],
  DS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",
  MS: "http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",
  IMG: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
  DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
  XLMETA: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
  TCMNT: "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
  PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
  VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject"
};
function Vn(e) {
  var r = e.lastIndexOf("/");
  return e.slice(0, r + 1) + "_rels/" + e.slice(r + 1) + ".rels";
}
function On(e, r) {
  var t = { "!id": {} };
  if (!e) return t;
  r.charAt(0) !== "/" && (r = "/" + r);
  var a = {};
  return (e.match($t) || []).forEach(function(n) {
    var i = ke(n);
    if (i[0] === "<Relationship") {
      var s = {};
      s.Type = i.Type, s.Target = i.Target, s.Id = i.Id, i.TargetMode && (s.TargetMode = i.TargetMode);
      var f = i.TargetMode === "External" ? i.Target : An(i.Target, r);
      t[f] = s, a[i.Id] = s;
    }
  }), t["!id"] = a, t;
}
function qa(e) {
  var r = [mt, ce("Relationships", null, {
    //'xmlns:ns0': XMLNS.RELS,
    xmlns: Et.RELS
  })];
  return lt(e["!id"]).forEach(function(t) {
    r[r.length] = ce("Relationship", null, e["!id"][t]);
  }), r.length > 2 && (r[r.length] = "</Relationships>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function Ge(e, r, t, a, n, i) {
  if (n || (n = {}), e["!id"] || (e["!id"] = {}), e["!idx"] || (e["!idx"] = 1), r < 0) for (r = e["!idx"]; e["!id"]["rId" + r]; ++r)
    ;
  if (e["!idx"] = r + 1, n.Id = "rId" + r, n.Type = a, n.Target = t, [Pe.HLINK, Pe.XPATH, Pe.XMISS].indexOf(n.Type) > -1 && (n.TargetMode = "External"), e["!id"][n.Id]) throw new Error("Cannot rewrite rId " + r);
  return e["!id"][n.Id] = n, e[("/" + n.Target).replace("//", "/")] = n, r;
}
var f1 = "application/vnd.oasis.opendocument.spreadsheet";
function o1(e, r) {
  for (var t = Ks(e), a, n; a = Hn.exec(t); ) switch (a[3]) {
    case "manifest":
      break;
    case "file-entry":
      if (n = ke(a[0], !1), n.path == "/" && n.type !== f1) throw new Error("This OpenDocument is not a spreadsheet");
      break;
    case "encryption-data":
    case "algorithm":
    case "start-key-generation":
    case "key-derivation":
      throw new Error("Unsupported ODS Encryption");
    default:
      if (r && r.WTF) throw a;
  }
}
function c1(e) {
  var r = [mt];
  r.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), r.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
  for (var t = 0; t < e.length; ++t) r.push('  <manifest:file-entry manifest:full-path="' + e[t][0] + '" manifest:media-type="' + e[t][1] + `"/>
`);
  return r.push("</manifest:manifest>"), r.join("");
}
function wf(e, r, t) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (t || "odf") + "#" + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function l1(e, r) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function u1(e) {
  var r = [mt];
  r.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var t = 0; t != e.length; ++t)
    r.push(wf(e[t][0], e[t][1])), r.push(l1("", e[t][0]));
  return r.push(wf("", "Document", "pkg")), r.push("</rdf:RDF>"), r.join("");
}
function oc() {
  return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + Ti.version + "</meta:generator></office:meta></office:document-meta>";
}
var pr = [
  ["cp:category", "Category"],
  ["cp:contentStatus", "ContentStatus"],
  ["cp:keywords", "Keywords"],
  ["cp:lastModifiedBy", "LastAuthor"],
  ["cp:lastPrinted", "LastPrinted"],
  ["cp:revision", "RevNumber"],
  ["cp:version", "Version"],
  ["dc:creator", "Author"],
  ["dc:description", "Comments"],
  ["dc:identifier", "Identifier"],
  ["dc:language", "Language"],
  ["dc:subject", "Subject"],
  ["dc:title", "Title"],
  ["dcterms:created", "CreatedDate", "date"],
  ["dcterms:modified", "ModifiedDate", "date"]
], h1 = /* @__PURE__ */ function() {
  for (var e = new Array(pr.length), r = 0; r < pr.length; ++r) {
    var t = pr[r], a = "(?:" + t[0].slice(0, t[0].indexOf(":")) + ":)" + t[0].slice(t[0].indexOf(":") + 1);
    e[r] = new RegExp("<" + a + "[^>]*>([\\s\\S]*?)</" + a + ">");
  }
  return e;
}();
function cc(e) {
  var r = {};
  e = Ke(e);
  for (var t = 0; t < pr.length; ++t) {
    var a = pr[t], n = e.match(h1[t]);
    n != null && n.length > 0 && (r[a[1]] = We(n[1])), a[2] === "date" && r[a[1]] && (r[a[1]] = tt(r[a[1]]));
  }
  return r;
}
function ss(e, r, t, a, n) {
  n[e] != null || r == null || r === "" || (n[e] = r, r = Xe(r), a[a.length] = t ? ce(e, r, t) : It(e, r));
}
function lc(e, r) {
  var t = r || {}, a = [mt, ce("cp:coreProperties", null, {
    //'xmlns': XMLNS.CORE_PROPS,
    "xmlns:cp": Et.CORE_PROPS,
    "xmlns:dc": Et.dc,
    "xmlns:dcterms": Et.dcterms,
    "xmlns:dcmitype": Et.dcmitype,
    "xmlns:xsi": Et.xsi
  })], n = {};
  if (!e && !t.Props) return a.join("");
  e && (e.CreatedDate != null && ss("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : ks(e.CreatedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n), e.ModifiedDate != null && ss("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : ks(e.ModifiedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n));
  for (var i = 0; i != pr.length; ++i) {
    var s = pr[i], f = t.Props && t.Props[s[1]] != null ? t.Props[s[1]] : e ? e[s[1]] : null;
    f === !0 ? f = "1" : f === !1 ? f = "0" : typeof f == "number" && (f = String(f)), f != null && ss(s[0], f, null, a, n);
  }
  return a.length > 2 && (a[a.length] = "</cp:coreProperties>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var ka = [
  ["Application", "Application", "string"],
  ["AppVersion", "AppVersion", "string"],
  ["Company", "Company", "string"],
  ["DocSecurity", "DocSecurity", "string"],
  ["Manager", "Manager", "string"],
  ["HyperlinksChanged", "HyperlinksChanged", "bool"],
  ["SharedDoc", "SharedDoc", "bool"],
  ["LinksUpToDate", "LinksUpToDate", "bool"],
  ["ScaleCrop", "ScaleCrop", "bool"],
  ["HeadingPairs", "HeadingPairs", "raw"],
  ["TitlesOfParts", "TitlesOfParts", "raw"]
], uc = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames"
];
function hc(e, r, t, a) {
  var n = [];
  if (typeof e == "string") n = cf(e, a);
  else for (var i = 0; i < e.length; ++i) n = n.concat(e[i].map(function(l) {
    return { v: l };
  }));
  var s = typeof r == "string" ? cf(r, a).map(function(l) {
    return l.v;
  }) : r, f = 0, o = 0;
  if (s.length > 0) for (var c = 0; c !== n.length; c += 2) {
    switch (o = +n[c + 1].v, n[c].v) {
      case "Worksheets":
      case "工作表":
      case "Листы":
      case "أوراق العمل":
      case "ワークシート":
      case "גליונות עבודה":
      case "Arbeitsblätter":
      case "Çalışma Sayfaları":
      case "Feuilles de calcul":
      case "Fogli di lavoro":
      case "Folhas de cálculo":
      case "Planilhas":
      case "Regneark":
      case "Hojas de cálculo":
      case "Werkbladen":
        t.Worksheets = o, t.SheetNames = s.slice(f, f + o);
        break;
      case "Named Ranges":
      case "Rangos con nombre":
      case "名前付き一覧":
      case "Benannte Bereiche":
      case "Navngivne områder":
        t.NamedRanges = o, t.DefinedNames = s.slice(f, f + o);
        break;
      case "Charts":
      case "Diagramme":
        t.Chartsheets = o, t.ChartNames = s.slice(f, f + o);
        break;
    }
    f += o;
  }
}
function d1(e, r, t) {
  var a = {};
  return r || (r = {}), e = Ke(e), ka.forEach(function(n) {
    var i = (e.match(Wn(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        i && (r[n[1]] = We(i));
        break;
      case "bool":
        r[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"));
        s && s.length > 0 && (a[n[1]] = s[1]);
        break;
    }
  }), a.HeadingPairs && a.TitlesOfParts && hc(a.HeadingPairs, a.TitlesOfParts, r, t), r;
}
function dc(e) {
  var r = [], t = ce;
  return e || (e = {}), e.Application = "SheetJS", r[r.length] = mt, r[r.length] = ce("Properties", null, {
    xmlns: Et.EXT_PROPS,
    "xmlns:vt": Et.vt
  }), ka.forEach(function(a) {
    if (e[a[1]] !== void 0) {
      var n;
      switch (a[2]) {
        case "string":
          n = Xe(String(e[a[1]]));
          break;
        case "bool":
          n = e[a[1]] ? "true" : "false";
          break;
      }
      n !== void 0 && (r[r.length] = t(a[0], n));
    }
  }), r[r.length] = t("HeadingPairs", t("vt:vector", t("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + t("vt:variant", t("vt:i4", String(e.Worksheets))), { size: 2, baseType: "variant" })), r[r.length] = t("TitlesOfParts", t("vt:vector", e.SheetNames.map(function(a) {
    return "<vt:lpstr>" + Xe(a) + "</vt:lpstr>";
  }).join(""), { size: e.Worksheets, baseType: "lpstr" })), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var x1 = /<[^>]+>[^<]*/g;
function p1(e, r) {
  var t = {}, a = "", n = e.match(x1);
  if (n) for (var i = 0; i != n.length; ++i) {
    var s = n[i], f = ke(s);
    switch (f[0]) {
      case "<?xml":
        break;
      case "<Properties":
        break;
      case "<property":
        a = We(f.name);
        break;
      case "</property>":
        a = null;
        break;
      default:
        if (s.indexOf("<vt:") === 0) {
          var o = s.split(">"), c = o[0].slice(4), l = o[1];
          switch (c) {
            case "lpstr":
            case "bstr":
            case "lpwstr":
              t[a] = We(l);
              break;
            case "bool":
              t[a] = et(l);
              break;
            case "i1":
            case "i2":
            case "i4":
            case "i8":
            case "int":
            case "uint":
              t[a] = parseInt(l, 10);
              break;
            case "r4":
            case "r8":
            case "decimal":
              t[a] = parseFloat(l);
              break;
            case "filetime":
            case "date":
              t[a] = tt(l);
              break;
            case "cy":
            case "error":
              t[a] = We(l);
              break;
            default:
              if (c.slice(-1) == "/") break;
              r.WTF && typeof console < "u" && console.warn("Unexpected", s, c, o);
          }
        } else if (s.slice(0, 2) !== "</") {
          if (r.WTF) throw new Error(s);
        }
    }
  }
  return t;
}
function xc(e) {
  var r = [mt, ce("Properties", null, {
    xmlns: Et.CUST_PROPS,
    "xmlns:vt": Et.vt
  })];
  if (!e) return r.join("");
  var t = 1;
  return lt(e).forEach(function(n) {
    ++t, r[r.length] = ce("property", kh(e[n]), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: t,
      name: Xe(n)
    });
  }), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var Cs = {
  Title: "Title",
  Subject: "Subject",
  Author: "Author",
  Keywords: "Keywords",
  Comments: "Description",
  LastAuthor: "LastAuthor",
  RevNumber: "Revision",
  Application: "AppName",
  /* TotalTime: 'TotalTime', */
  LastPrinted: "LastPrinted",
  CreatedDate: "Created",
  ModifiedDate: "LastSaved",
  /* Pages */
  /* Words */
  /* Characters */
  Category: "Category",
  /* PresentationFormat */
  Manager: "Manager",
  Company: "Company",
  /* Guid */
  /* HyperlinkBase */
  /* Bytes */
  /* Lines */
  /* Paragraphs */
  /* CharactersWithSpaces */
  AppVersion: "Version",
  ContentStatus: "ContentStatus",
  /* NOTE: missing from schema */
  Identifier: "Identifier",
  /* NOTE: missing from schema */
  Language: "Language"
  /* NOTE: missing from schema */
}, fs;
function m1(e, r, t) {
  fs || (fs = Vi(Cs)), r = fs[r] || r, e[r] = t;
}
function g1(e, r) {
  var t = [];
  return lt(Cs).map(function(a) {
    for (var n = 0; n < pr.length; ++n) if (pr[n][1] == a) return pr[n];
    for (n = 0; n < ka.length; ++n) if (ka[n][1] == a) return ka[n];
    throw a;
  }).forEach(function(a) {
    if (e[a[1]] != null) {
      var n = r && r.Props && r.Props[a[1]] != null ? r.Props[a[1]] : e[a[1]];
      switch (a[2]) {
        case "date":
          n = new Date(n).toISOString().replace(/\.\d*Z/, "Z");
          break;
      }
      typeof n == "number" ? n = String(n) : n === !0 || n === !1 ? n = n ? "1" : "0" : n instanceof Date && (n = new Date(n).toISOString().replace(/\.\d*Z/, "")), t.push(It(Cs[a[1]] || a[1], n));
    }
  }), ce("DocumentProperties", t.join(""), { xmlns: qt.o });
}
function v1(e, r) {
  var t = ["Worksheets", "SheetNames"], a = "CustomDocumentProperties", n = [];
  return e && lt(e).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      for (var s = 0; s < pr.length; ++s) if (i == pr[s][1]) return;
      for (s = 0; s < ka.length; ++s) if (i == ka[s][1]) return;
      for (s = 0; s < t.length; ++s) if (i == t[s]) return;
      var f = e[i], o = "string";
      typeof f == "number" ? (o = "float", f = String(f)) : f === !0 || f === !1 ? (o = "boolean", f = f ? "1" : "0") : f = String(f), n.push(ce(nf(i), f, { "dt:dt": o }));
    }
  }), r && lt(r).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(r, i) && !(e && Object.prototype.hasOwnProperty.call(e, i))) {
      var s = r[i], f = "string";
      typeof s == "number" ? (f = "float", s = String(s)) : s === !0 || s === !1 ? (f = "boolean", s = s ? "1" : "0") : s instanceof Date ? (f = "dateTime.tz", s = s.toISOString()) : s = String(s), n.push(ce(nf(i), s, { "dt:dt": f }));
    }
  }), "<" + a + ' xmlns="' + qt.o + '">' + n.join("") + "</" + a + ">";
}
function s0(e) {
  var r = e.read_shift(4), t = e.read_shift(4);
  return new Date((t / 1e7 * Math.pow(2, 32) + r / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
}
function w1(e) {
  var r = typeof e == "string" ? new Date(Date.parse(e)) : e, t = r.getTime() / 1e3 + 11644473600, a = t % Math.pow(2, 32), n = (t - a) / Math.pow(2, 32);
  a *= 1e7, n *= 1e7;
  var i = a / Math.pow(2, 32) | 0;
  i > 0 && (a = a % Math.pow(2, 32), n += i);
  var s = Z(8);
  return s.write_shift(4, a), s.write_shift(4, n), s;
}
function pc(e, r, t) {
  var a = e.l, n = e.read_shift(0, "lpstr-cp");
  if (t) for (; e.l - a & 3; ) ++e.l;
  return n;
}
function mc(e, r, t) {
  var a = e.read_shift(0, "lpwstr");
  return a;
}
function gc(e, r, t) {
  return r === 31 ? mc(e) : pc(e, r, t);
}
function Is(e, r, t) {
  return gc(e, r, t === !1 ? 0 : 4);
}
function _1(e, r) {
  if (!r) throw new Error("VtUnalignedString must have positive length");
  return gc(e, r, 0);
}
function y1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) {
    var n = e.l;
    t[a] = e.read_shift(0, "lpwstr").replace(Gt, ""), e.l - n & 2 && (e.l += 2);
  }
  return t;
}
function S1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) t[a] = e.read_shift(0, "lpstr-cp").replace(Gt, "");
  return t;
}
function E1(e) {
  var r = e.l, t = Di(e, ic);
  e[e.l] == 0 && e[e.l + 1] == 0 && e.l - r & 2 && (e.l += 2);
  var a = Di(e, Xt);
  return [t, a];
}
function k1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a < r / 2; ++a) t.push(E1(e));
  return t;
}
function _f(e, r) {
  for (var t = e.read_shift(4), a = {}, n = 0; n != t; ++n) {
    var i = e.read_shift(4), s = e.read_shift(4);
    a[i] = e.read_shift(s, r === 1200 ? "utf16le" : "utf8").replace(Gt, "").replace(Tn, "!"), r === 1200 && s % 2 && (e.l += 2);
  }
  return e.l & 3 && (e.l = e.l >> 3 << 2), a;
}
function vc(e) {
  var r = e.read_shift(4), t = e.slice(e.l, e.l + r);
  return e.l += r, (r & 3) > 0 && (e.l += 4 - (r & 3) & 3), t;
}
function T1(e) {
  var r = {};
  return r.Size = e.read_shift(4), e.l += r.Size + 3 - (r.Size - 1) % 4, r;
}
function Di(e, r, t) {
  var a = e.read_shift(2), n, i = t || {};
  if (e.l += 2, r !== gf && a !== r && r1.indexOf(r) === -1 && !((r & 65534) == 4126 && (a & 65534) == 4126))
    throw new Error("Expected type " + r + " saw " + a);
  switch (r === gf ? a : r) {
    case 2:
      return n = e.read_shift(2, "i"), i.raw || (e.l += 2), n;
    case 3:
      return n = e.read_shift(4, "i"), n;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      return n = e.read_shift(4), n;
    case 30:
      return pc(e, a, 4).replace(Gt, "");
    case 31:
      return mc(e);
    case 64:
      return s0(e);
    case 65:
      return vc(e);
    case 71:
      return T1(e);
    case 80:
      return Is(e, a, !i.raw).replace(Gt, "");
    case 81:
      return _1(
        e,
        a
        /*, 4*/
      ).replace(Gt, "");
    case 4108:
      return k1(e);
    case 4126:
    case 4127:
      return a == 4127 ? y1(e) : S1(e);
    default:
      throw new Error("TypedPropertyValue unrecognized type " + r + " " + a);
  }
}
function yf(e, r) {
  var t = Z(4), a = Z(4);
  switch (t.write_shift(4, e == 80 ? 31 : e), e) {
    case 3:
      a.write_shift(-4, r);
      break;
    case 5:
      a = Z(8), a.write_shift(8, r, "f");
      break;
    case 11:
      a.write_shift(4, r ? 1 : 0);
      break;
    case 64:
      a = w1(r);
      break;
    case 31:
    case 80:
      for (a = Z(4 + 2 * (r.length + 1) + (r.length % 2 ? 0 : 2)), a.write_shift(4, r.length + 1), a.write_shift(0, r, "dbcs"); a.l != a.length; ) a.write_shift(1, 0);
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + r);
  }
  return At([t, a]);
}
function Sf(e, r) {
  var t = e.l, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0, f = 0, o = -1, c = {};
  for (s = 0; s != n; ++s) {
    var l = e.read_shift(4), u = e.read_shift(4);
    i[s] = [l, u + t];
  }
  i.sort(function(S, v) {
    return S[1] - v[1];
  });
  var h = {};
  for (s = 0; s != n; ++s) {
    if (e.l !== i[s][1]) {
      var x = !0;
      if (s > 0 && r) switch (r[i[s - 1][0]].t) {
        case 2:
          e.l + 2 === i[s][1] && (e.l += 2, x = !1);
          break;
        case 80:
          e.l <= i[s][1] && (e.l = i[s][1], x = !1);
          break;
        case 4108:
          e.l <= i[s][1] && (e.l = i[s][1], x = !1);
          break;
      }
      if ((!r || s == 0) && e.l <= i[s][1] && (x = !1, e.l = i[s][1]), x) throw new Error("Read Error: Expected address " + i[s][1] + " at " + e.l + " :" + s);
    }
    if (r) {
      var p = r[i[s][0]];
      if (h[p.n] = Di(e, p.t, { raw: !0 }), p.p === "version" && (h[p.n] = String(h[p.n] >> 16) + "." + ("0000" + String(h[p.n] & 65535)).slice(-4)), p.n == "CodePage") switch (h[p.n]) {
        case 0:
          h[p.n] = 1252;
        case 874:
        case 932:
        case 936:
        case 949:
        case 950:
        case 1250:
        case 1251:
        case 1253:
        case 1254:
        case 1255:
        case 1256:
        case 1257:
        case 1258:
        case 1e4:
        case 1200:
        case 1201:
        case 1252:
        case 65e3:
        case -536:
        case 65001:
        case -535:
          Sr(f = h[p.n] >>> 0 & 65535);
          break;
        default:
          throw new Error("Unsupported CodePage: " + h[p.n]);
      }
    } else if (i[s][0] === 1) {
      if (f = h.CodePage = Di(e, n0), Sr(f), o !== -1) {
        var d = e.l;
        e.l = i[o][1], c = _f(e, f), e.l = d;
      }
    } else if (i[s][0] === 0) {
      if (f === 0) {
        o = s, e.l = i[s + 1][1];
        continue;
      }
      c = _f(e, f);
    } else {
      var m = c[i[s][0]], w;
      switch (e[e.l]) {
        case 65:
          e.l += 4, w = vc(e);
          break;
        case 30:
          e.l += 4, w = Is(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4, w = Is(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 3:
          e.l += 4, w = e.read_shift(4, "i");
          break;
        case 19:
          e.l += 4, w = e.read_shift(4);
          break;
        case 5:
          e.l += 4, w = e.read_shift(8, "f");
          break;
        case 11:
          e.l += 4, w = dt(e, 4);
          break;
        case 64:
          e.l += 4, w = tt(s0(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      h[m] = w;
    }
  }
  return e.l = t + a, h;
}
var wc = ["CodePage", "Thumbnail", "_PID_LINKBASE", "_PID_HLINKS", "SystemIdentifier", "FMTID"];
function A1(e) {
  switch (typeof e) {
    case "boolean":
      return 11;
    case "number":
      return (e | 0) == e ? 3 : 5;
    case "string":
      return 31;
    case "object":
      if (e instanceof Date) return 64;
      break;
  }
  return -1;
}
function Ef(e, r, t) {
  var a = Z(8), n = [], i = [], s = 8, f = 0, o = Z(8), c = Z(8);
  if (o.write_shift(4, 2), o.write_shift(4, 1200), c.write_shift(4, 1), i.push(o), n.push(c), s += 8 + o.length, !r) {
    c = Z(8), c.write_shift(4, 0), n.unshift(c);
    var l = [Z(4)];
    for (l[0].write_shift(4, e.length), f = 0; f < e.length; ++f) {
      var u = e[f][0];
      for (o = Z(8 + 2 * (u.length + 1) + (u.length % 2 ? 0 : 2)), o.write_shift(4, f + 2), o.write_shift(4, u.length + 1), o.write_shift(0, u, "dbcs"); o.l != o.length; ) o.write_shift(1, 0);
      l.push(o);
    }
    o = At(l), i.unshift(o), s += 8 + o.length;
  }
  for (f = 0; f < e.length; ++f)
    if (!(r && !r[e[f][0]]) && !(wc.indexOf(e[f][0]) > -1 || uc.indexOf(e[f][0]) > -1) && e[f][1] != null) {
      var h = e[f][1], x = 0;
      if (r) {
        x = +r[e[f][0]];
        var p = t[x];
        if (p.p == "version" && typeof h == "string") {
          var d = h.split(".");
          h = (+d[0] << 16) + (+d[1] || 0);
        }
        o = yf(p.t, h);
      } else {
        var m = A1(h);
        m == -1 && (m = 31, h = String(h)), o = yf(m, h);
      }
      i.push(o), c = Z(8), c.write_shift(4, r ? x : 2 + f), n.push(c), s += 8 + o.length;
    }
  var w = 8 * (i.length + 1);
  for (f = 0; f < i.length; ++f)
    n[f].write_shift(4, w), w += i[f].length;
  return a.write_shift(4, s), a.write_shift(4, i.length), At([a].concat(n).concat(i));
}
function kf(e, r, t) {
  var a = e.content;
  if (!a) return {};
  Ct(a, 0);
  var n, i, s, f, o = 0;
  a.chk("feff", "Byte Order: "), a.read_shift(2);
  var c = a.read_shift(4), l = a.read_shift(16);
  if (l !== we.utils.consts.HEADER_CLSID && l !== t) throw new Error("Bad PropertySet CLSID " + l);
  if (n = a.read_shift(4), n !== 1 && n !== 2) throw new Error("Unrecognized #Sets: " + n);
  if (i = a.read_shift(16), f = a.read_shift(4), n === 1 && f !== a.l) throw new Error("Length mismatch: " + f + " !== " + a.l);
  n === 2 && (s = a.read_shift(16), o = a.read_shift(4));
  var u = Sf(a, r), h = { SystemIdentifier: c };
  for (var x in u) h[x] = u[x];
  if (h.FMTID = i, n === 1) return h;
  if (o - a.l == 2 && (a.l += 2), a.l !== o) throw new Error("Length mismatch 2: " + a.l + " !== " + o);
  var p;
  try {
    p = Sf(a, null);
  } catch {
  }
  for (x in p) h[x] = p[x];
  return h.FMTID = [i, s], h;
}
function Tf(e, r, t, a, n, i) {
  var s = Z(n ? 68 : 48), f = [s];
  s.write_shift(2, 65534), s.write_shift(2, 0), s.write_shift(4, 842412599), s.write_shift(16, we.utils.consts.HEADER_CLSID, "hex"), s.write_shift(4, n ? 2 : 1), s.write_shift(16, r, "hex"), s.write_shift(4, n ? 68 : 48);
  var o = Ef(e, t, a);
  if (f.push(o), n) {
    var c = Ef(n, null, null);
    s.write_shift(16, i, "hex"), s.write_shift(4, 68 + o.length), f.push(c);
  }
  return At(f);
}
function Qr(e, r) {
  return e.read_shift(r), null;
}
function F1(e, r) {
  r || (r = Z(e));
  for (var t = 0; t < e; ++t) r.write_shift(1, 0);
  return r;
}
function b1(e, r, t) {
  for (var a = [], n = e.l + r; e.l < n; ) a.push(t(e, n - e.l));
  if (n !== e.l) throw new Error("Slurp error");
  return a;
}
function dt(e, r) {
  return e.read_shift(r) === 1;
}
function jt(e, r) {
  return r || (r = Z(2)), r.write_shift(2, +!!e), r;
}
function _t(e) {
  return e.read_shift(2, "u");
}
function xr(e, r) {
  return r || (r = Z(2)), r.write_shift(2, e), r;
}
function _c(e, r) {
  return b1(e, r, _t);
}
function C1(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return t === 1 ? r : r === 1;
}
function yc(e, r, t) {
  return t || (t = Z(2)), t.write_shift(1, r == "e" ? +e : +!!e), t.write_shift(1, r == "e" ? 1 : 0), t;
}
function ei(e, r, t) {
  var a = e.read_shift(t && t.biff >= 12 ? 2 : 1), n = "sbcs-cont";
  if (t && t.biff >= 8, !t || t.biff == 8) {
    var i = e.read_shift(1);
    i && (n = "dbcs-cont");
  } else t.biff == 12 && (n = "wstr");
  t.biff >= 2 && t.biff <= 5 && (n = "cpstr");
  var s = a ? e.read_shift(a, n) : "";
  return s;
}
function I1(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = t & 4, n = t & 8, i = 1 + (t & 1), s = 0, f, o = {};
  n && (s = e.read_shift(2)), a && (f = e.read_shift(4));
  var c = i == 2 ? "dbcs-cont" : "sbcs-cont", l = r === 0 ? "" : e.read_shift(r, c);
  return n && (e.l += 4 * s), a && (e.l += f), o.t = l, n || (o.raw = "<t>" + o.t + "</t>", o.r = o.t), o;
}
function O1(e) {
  var r = e.t || "", t = Z(3);
  t.write_shift(2, r.length), t.write_shift(1, 1);
  var a = Z(2 * r.length);
  a.write_shift(2 * r.length, r, "utf16le");
  var n = [t, a];
  return At(n);
}
function Ia(e, r, t) {
  var a;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return e.read_shift(r, "cpstr");
    if (t.biff >= 12) return e.read_shift(r, "dbcs-cont");
  }
  var n = e.read_shift(1);
  return n === 0 ? a = e.read_shift(r, "sbcs-cont") : a = e.read_shift(r, "dbcs-cont"), a;
}
function ti(e, r, t) {
  var a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return a === 0 ? (e.l++, "") : Ia(e, a, t);
}
function Ua(e, r, t) {
  if (t.biff > 5) return ti(e, r, t);
  var a = e.read_shift(1);
  return a === 0 ? (e.l++, "") : e.read_shift(a, t.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function Sc(e, r, t) {
  return t || (t = Z(3 + 2 * e.length)), t.write_shift(2, e.length), t.write_shift(1, 1), t.write_shift(31, e, "utf16le"), t;
}
function N1(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = e.read_shift(2);
  return e.l += 2, [r, t];
}
function B1(e) {
  var r = e.read_shift(4), t = e.l, a = !1;
  r > 24 && (e.l += r - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (a = !0), e.l = t);
  var n = e.read_shift((a ? r - 24 : r) >> 1, "utf16le").replace(Gt, "");
  return a && (e.l += 24), n;
}
function D1(e) {
  for (var r = e.read_shift(2), t = ""; r-- > 0; ) t += "../";
  var a = e.read_shift(0, "lpstr-ansi");
  if (e.l += 2, e.read_shift(2) != 57005) throw new Error("Bad FileMoniker");
  var n = e.read_shift(4);
  if (n === 0) return t + a.replace(/\\/g, "/");
  var i = e.read_shift(4);
  if (e.read_shift(2) != 3) throw new Error("Bad FileMoniker");
  var s = e.read_shift(i >> 1, "utf16le").replace(Gt, "");
  return t + s;
}
function P1(e, r) {
  var t = e.read_shift(16);
  switch (t) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return B1(e);
    case "0303000000000000c000000000000046":
      return D1(e);
    default:
      throw new Error("Unsupported Moniker " + t);
  }
}
function mi(e) {
  var r = e.read_shift(4), t = r > 0 ? e.read_shift(r, "utf16le").replace(Gt, "") : "";
  return t;
}
function Af(e, r) {
  r || (r = Z(6 + e.length * 2)), r.write_shift(4, 1 + e.length);
  for (var t = 0; t < e.length; ++t) r.write_shift(2, e.charCodeAt(t));
  return r.write_shift(2, 0), r;
}
function R1(e, r) {
  var t = e.l + r, a = e.read_shift(4);
  if (a !== 2) throw new Error("Unrecognized streamVersion: " + a);
  var n = e.read_shift(2);
  e.l += 2;
  var i, s, f, o, c = "", l, u;
  n & 16 && (i = mi(e, t - e.l)), n & 128 && (s = mi(e, t - e.l)), (n & 257) === 257 && (f = mi(e, t - e.l)), (n & 257) === 1 && (o = P1(e, t - e.l)), n & 8 && (c = mi(e, t - e.l)), n & 32 && (l = e.read_shift(16)), n & 64 && (u = s0(
    e
    /*, 8*/
  )), e.l = t;
  var h = s || f || o || "";
  h && c && (h += "#" + c), h || (h = "#" + c), n & 2 && h.charAt(0) == "/" && h.charAt(1) != "/" && (h = "file://" + h);
  var x = { Target: h };
  return l && (x.guid = l), u && (x.time = u), i && (x.Tooltip = i), x;
}
function L1(e) {
  var r = Z(512), t = 0, a = e.Target;
  a.slice(0, 7) == "file://" && (a = a.slice(7));
  var n = a.indexOf("#"), i = n > -1 ? 31 : 23;
  switch (a.charAt(0)) {
    case "#":
      i = 28;
      break;
    case ".":
      i &= -3;
      break;
  }
  r.write_shift(4, 2), r.write_shift(4, i);
  var s = [8, 6815827, 6619237, 4849780, 83];
  for (t = 0; t < s.length; ++t) r.write_shift(4, s[t]);
  if (i == 28)
    a = a.slice(1), Af(a, r);
  else if (i & 2) {
    for (s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    var f = n > -1 ? a.slice(0, n) : a;
    for (r.write_shift(4, 2 * (f.length + 1)), t = 0; t < f.length; ++t) r.write_shift(2, f.charCodeAt(t));
    r.write_shift(2, 0), i & 8 && Af(n > -1 ? a.slice(n + 1) : "", r);
  } else {
    for (s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    for (var o = 0; a.slice(o * 3, o * 3 + 3) == "../" || a.slice(o * 3, o * 3 + 3) == "..\\"; ) ++o;
    for (r.write_shift(2, o), r.write_shift(4, a.length - 3 * o + 1), t = 0; t < a.length - 3 * o; ++t) r.write_shift(1, a.charCodeAt(t + 3 * o) & 255);
    for (r.write_shift(1, 0), r.write_shift(2, 65535), r.write_shift(2, 57005), t = 0; t < 6; ++t) r.write_shift(4, 0);
  }
  return r.slice(0, r.l);
}
function Ec(e) {
  var r = e.read_shift(1), t = e.read_shift(1), a = e.read_shift(1), n = e.read_shift(1);
  return [r, t, a, n];
}
function kc(e, r) {
  var t = Ec(e);
  return t[3] = 0, t;
}
function Dr(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return { r, c: t, ixfe: a };
}
function Oa(e, r, t, a) {
  return a || (a = Z(6)), a.write_shift(2, e), a.write_shift(2, r), a.write_shift(2, t || 0), a;
}
function M1(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return e.l += 8, { type: r, flags: t };
}
function U1(e, r, t) {
  return r === 0 ? "" : Ua(e, r, t);
}
function W1(e, r, t) {
  var a = t.biff > 8 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a, "i"), s = e.read_shift(a, "i");
  return [n, i, s];
}
function Tc(e) {
  var r = e.read_shift(2), t = a0(e);
  return [r, t];
}
function $1(e, r, t) {
  e.l += 4, r -= 4;
  var a = e.l + r, n = ei(e, r, t), i = e.read_shift(2);
  if (a -= e.l, i !== a) throw new Error("Malformed AddinUdf: padding = " + a + " != " + i);
  return e.l += i, n;
}
function Gi(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
function Ac(e, r) {
  return r || (r = Z(8)), r.write_shift(2, e.s.r), r.write_shift(2, e.e.r), r.write_shift(2, e.s.c), r.write_shift(2, e.e.c), r;
}
function Fc(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
var H1 = Fc;
function bc(e) {
  e.l += 4;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return e.l += 12, [t, r, a];
}
function V1(e) {
  var r = {};
  return e.l += 4, e.l += 16, r.fSharedNote = e.read_shift(2), e.l += 4, r;
}
function z1(e) {
  var r = {};
  return e.l += 4, e.cf = e.read_shift(2), r;
}
function Nt(e) {
  e.l += 2, e.l += e.read_shift(2);
}
var j1 = {
  /*::[*/
  0: Nt,
  /* FtEnd */
  /*::[*/
  4: Nt,
  /* FtMacro */
  /*::[*/
  5: Nt,
  /* FtButton */
  /*::[*/
  6: Nt,
  /* FtGmo */
  /*::[*/
  7: z1,
  /* FtCf */
  /*::[*/
  8: Nt,
  /* FtPioGrbit */
  /*::[*/
  9: Nt,
  /* FtPictFmla */
  /*::[*/
  10: Nt,
  /* FtCbls */
  /*::[*/
  11: Nt,
  /* FtRbo */
  /*::[*/
  12: Nt,
  /* FtSbs */
  /*::[*/
  13: V1,
  /* FtNts */
  /*::[*/
  14: Nt,
  /* FtSbsFmla */
  /*::[*/
  15: Nt,
  /* FtGboData */
  /*::[*/
  16: Nt,
  /* FtEdoData */
  /*::[*/
  17: Nt,
  /* FtRboData */
  /*::[*/
  18: Nt,
  /* FtCblsData */
  /*::[*/
  19: Nt,
  /* FtLbsData */
  /*::[*/
  20: Nt,
  /* FtCblsFmla */
  /*::[*/
  21: bc
};
function G1(e, r) {
  for (var t = e.l + r, a = []; e.l < t; ) {
    var n = e.read_shift(2);
    e.l -= 2;
    try {
      a.push(j1[n](e, t - e.l));
    } catch {
      return e.l = t, a;
    }
  }
  return e.l != t && (e.l = t), a;
}
function gi(e, r) {
  var t = { BIFFVer: 0, dt: 0 };
  switch (t.BIFFVer = e.read_shift(2), r -= 2, r >= 2 && (t.dt = e.read_shift(2), e.l -= 2), t.BIFFVer) {
    case 1536:
    case 1280:
    case 1024:
    case 768:
    case 512:
    case 2:
    case 7:
      break;
    default:
      if (r > 6) throw new Error("Unexpected BIFF Ver " + t.BIFFVer);
  }
  return e.read_shift(r), t;
}
function f0(e, r, t) {
  var a = 1536, n = 16;
  switch (t.bookType) {
    case "biff8":
      break;
    case "biff5":
      a = 1280, n = 8;
      break;
    case "biff4":
      a = 4, n = 6;
      break;
    case "biff3":
      a = 3, n = 6;
      break;
    case "biff2":
      a = 2, n = 4;
      break;
    case "xla":
      break;
    default:
      throw new Error("unsupported BIFF version");
  }
  var i = Z(n);
  return i.write_shift(2, a), i.write_shift(2, r), n > 4 && i.write_shift(2, 29282), n > 6 && i.write_shift(2, 1997), n > 8 && (i.write_shift(2, 49161), i.write_shift(2, 1), i.write_shift(2, 1798), i.write_shift(2, 0)), i;
}
function X1(e, r) {
  return r === 0 || e.read_shift(2), 1200;
}
function Y1(e, r, t) {
  if (t.enc)
    return e.l += r, "";
  var a = e.l, n = Ua(e, 0, t);
  return e.read_shift(r + a - e.l), n;
}
function K1(e, r) {
  var t = !r || r.biff == 8, a = Z(t ? 112 : 54);
  for (a.write_shift(r.biff == 8 ? 2 : 1, 7), t && a.write_shift(1, 0), a.write_shift(4, 859007059), a.write_shift(4, 5458548 | (t ? 0 : 536870912)); a.l < a.length; ) a.write_shift(1, t ? 0 : 32);
  return a;
}
function J1(e, r, t) {
  var a = t && t.biff == 8 || r == 2 ? e.read_shift(2) : (e.l += r, 0);
  return { fDialog: a & 16, fBelow: a & 64, fRight: a & 128 };
}
function Z1(e, r, t) {
  var a = e.read_shift(4), n = e.read_shift(1) & 3, i = e.read_shift(1);
  switch (i) {
    case 0:
      i = "Worksheet";
      break;
    case 1:
      i = "Macrosheet";
      break;
    case 2:
      i = "Chartsheet";
      break;
    case 6:
      i = "VBAModule";
      break;
  }
  var s = ei(e, 0, t);
  return s.length === 0 && (s = "Sheet1"), { pos: a, hs: n, dt: i, name: s };
}
function q1(e, r) {
  var t = !r || r.biff >= 8 ? 2 : 1, a = Z(8 + t * e.name.length);
  a.write_shift(4, e.pos), a.write_shift(1, e.hs || 0), a.write_shift(1, e.dt), a.write_shift(1, e.name.length), r.biff >= 8 && a.write_shift(1, 1), a.write_shift(t * e.name.length, e.name, r.biff < 8 ? "sbcs" : "utf16le");
  var n = a.slice(0, a.l);
  return n.l = a.l, n;
}
function Q1(e, r) {
  for (var t = e.l + r, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0; s != n && e.l < t; ++s)
    i.push(I1(e));
  return i.Count = a, i.Unique = n, i;
}
function ed(e, r) {
  var t = Z(8);
  t.write_shift(4, e.Count), t.write_shift(4, e.Unique);
  for (var a = [], n = 0; n < e.length; ++n) a[n] = O1(e[n]);
  var i = At([t].concat(a));
  return i.parts = [t.length].concat(a.map(function(s) {
    return s.length;
  })), i;
}
function td(e, r) {
  var t = {};
  return t.dsst = e.read_shift(2), e.l += r - 2, t;
}
function rd(e) {
  var r = {};
  r.r = e.read_shift(2), r.c = e.read_shift(2), r.cnt = e.read_shift(2) - r.c;
  var t = e.read_shift(2);
  e.l += 4;
  var a = e.read_shift(1);
  return e.l += 3, a & 7 && (r.level = a & 7), a & 32 && (r.hidden = !0), a & 64 && (r.hpt = t / 20), r;
}
function ad(e) {
  var r = M1(e);
  if (r.type != 2211) throw new Error("Invalid Future Record " + r.type);
  var t = e.read_shift(4);
  return t !== 0;
}
function nd(e) {
  return e.read_shift(2), e.read_shift(4);
}
function Ff(e, r, t) {
  var a = 0;
  t && t.biff == 2 || (a = e.read_shift(2));
  var n = e.read_shift(2);
  t && t.biff == 2 && (a = 1 - (n >> 15), n &= 32767);
  var i = { Unsynced: a & 1, DyZero: (a & 2) >> 1, ExAsc: (a & 4) >> 2, ExDsc: (a & 8) >> 3 };
  return [i, n];
}
function id(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), f = e.read_shift(2), o = e.read_shift(2), c = e.read_shift(2);
  return {
    Pos: [r, t],
    Dim: [a, n],
    Flags: i,
    CurTab: s,
    FirstTab: f,
    Selected: o,
    TabRatio: c
  };
}
function sd() {
  var e = Z(18);
  return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function fd(e, r, t) {
  if (t && t.biff >= 2 && t.biff < 5) return {};
  var a = e.read_shift(2);
  return { RTL: a & 64 };
}
function od(e) {
  var r = Z(18), t = 1718;
  return e && e.RTL && (t |= 64), r.write_shift(2, t), r.write_shift(4, 0), r.write_shift(4, 64), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
function cd() {
}
function ld(e, r, t) {
  var a = {
    dyHeight: e.read_shift(2),
    fl: e.read_shift(2)
  };
  switch (t && t.biff || 8) {
    case 2:
      break;
    case 3:
    case 4:
      e.l += 2;
      break;
    default:
      e.l += 10;
      break;
  }
  return a.name = ei(e, 0, t), a;
}
function ud(e, r) {
  var t = e.name || "Arial", a = r && r.biff == 5, n = a ? 15 + t.length : 16 + 2 * t.length, i = Z(n);
  return i.write_shift(2, e.sz * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, t.length), a || i.write_shift(1, 1), i.write_shift((a ? 1 : 2) * t.length, t, a ? "sbcs" : "utf16le"), i;
}
function hd(e) {
  var r = Dr(e);
  return r.isst = e.read_shift(4), r;
}
function dd(e, r, t, a) {
  var n = Z(10);
  return Oa(e, r, a, n), n.write_shift(4, t), n;
}
function xd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = e.l + r, n = Dr(e);
  t.biff == 2 && e.l++;
  var i = ti(e, a - e.l, t);
  return n.val = i, n;
}
function pd(e, r, t, a, n) {
  var i = !n || n.biff == 8, s = Z(8 + +i + (1 + i) * t.length);
  return Oa(e, r, a, s), s.write_shift(2, t.length), i && s.write_shift(1, 1), s.write_shift((1 + i) * t.length, t, i ? "utf16le" : "sbcs"), s;
}
function md(e, r, t) {
  var a = e.read_shift(2), n = Ua(e, 0, t);
  return [a, n];
}
function gd(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 3 + r.length : 5 + 2 * r.length)), a.write_shift(2, e), a.write_shift(n ? 1 : 2, r.length), n || a.write_shift(1, 1), a.write_shift((n ? 1 : 2) * r.length, r, n ? "sbcs" : "utf16le");
  var i = a.length > a.l ? a.slice(0, a.l) : a;
  return i.l == null && (i.l = i.length), i;
}
var vd = Ua;
function bf(e, r, t) {
  var a = e.l + r, n = t.biff == 8 || !t.biff ? 4 : 2, i = e.read_shift(n), s = e.read_shift(n), f = e.read_shift(2), o = e.read_shift(2);
  return e.l = a, { s: { r: i, c: f }, e: { r: s, c: o } };
}
function wd(e, r) {
  var t = r.biff == 8 || !r.biff ? 4 : 2, a = Z(2 * t + 6);
  return a.write_shift(t, e.s.r), a.write_shift(t, e.e.r + 1), a.write_shift(2, e.s.c), a.write_shift(2, e.e.c + 1), a.write_shift(2, 0), a;
}
function _d(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = Tc(e);
  return { r, c: t, ixfe: a[0], rknum: a[1] };
}
function yd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(Tc(e));
  if (e.l !== t) throw new Error("MulRK read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulRK length mismatch");
  return { r: a, c: n, C: s, rkrec: i };
}
function Sd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(e.read_shift(2));
  if (e.l !== t) throw new Error("MulBlank read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulBlank length mismatch");
  return { r: a, c: n, C: s, ixfe: i };
}
function Ed(e, r, t, a) {
  var n = {}, i = e.read_shift(4), s = e.read_shift(4), f = e.read_shift(4), o = e.read_shift(2);
  return n.patternType = a1[f >> 26], a.cellStyles && (n.alc = i & 7, n.fWrap = i >> 3 & 1, n.alcV = i >> 4 & 7, n.fJustLast = i >> 7 & 1, n.trot = i >> 8 & 255, n.cIndent = i >> 16 & 15, n.fShrinkToFit = i >> 20 & 1, n.iReadOrder = i >> 22 & 2, n.fAtrNum = i >> 26 & 1, n.fAtrFnt = i >> 27 & 1, n.fAtrAlc = i >> 28 & 1, n.fAtrBdr = i >> 29 & 1, n.fAtrPat = i >> 30 & 1, n.fAtrProt = i >> 31 & 1, n.dgLeft = s & 15, n.dgRight = s >> 4 & 15, n.dgTop = s >> 8 & 15, n.dgBottom = s >> 12 & 15, n.icvLeft = s >> 16 & 127, n.icvRight = s >> 23 & 127, n.grbitDiag = s >> 30 & 3, n.icvTop = f & 127, n.icvBottom = f >> 7 & 127, n.icvDiag = f >> 14 & 127, n.dgDiag = f >> 21 & 15, n.icvFore = o & 127, n.icvBack = o >> 7 & 127, n.fsxButton = o >> 14 & 1), n;
}
function kd(e, r, t) {
  var a = {};
  return a.ifnt = e.read_shift(2), a.numFmtId = e.read_shift(2), a.flags = e.read_shift(2), a.fStyle = a.flags >> 2 & 1, r -= 6, a.data = Ed(e, r, a.fStyle, t), a;
}
function Cf(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 16 : 20)), a.write_shift(2, 0), e.style ? (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, 65524)) : (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, r << 4));
  var i = 0;
  return e.numFmtId > 0 && n && (i |= 1024), a.write_shift(4, i), a.write_shift(4, 0), n || a.write_shift(4, 0), a.write_shift(2, 0), a;
}
function Td(e) {
  e.l += 4;
  var r = [e.read_shift(2), e.read_shift(2)];
  if (r[0] !== 0 && r[0]--, r[1] !== 0 && r[1]--, r[0] > 7 || r[1] > 7) throw new Error("Bad Gutters: " + r.join("|"));
  return r;
}
function Ad(e) {
  var r = Z(8);
  return r.write_shift(4, 0), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function If(e, r, t) {
  var a = Dr(e);
  (t.biff == 2 || r == 9) && ++e.l;
  var n = C1(e);
  return a.val = n, a.t = n === !0 || n === !1 ? "b" : "e", a;
}
function Fd(e, r, t, a, n, i) {
  var s = Z(8);
  return Oa(e, r, a, s), yc(t, i, s), s;
}
function bd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = Dr(e), n = Mt(e);
  return a.val = n, a;
}
function Cd(e, r, t, a) {
  var n = Z(14);
  return Oa(e, r, a, n), Ca(t, n), n;
}
var Of = U1;
function Id(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(2);
  if (t.sbcch = i, i == 1025 || i == 14849) return [i, n];
  if (i < 1 || i > 255) throw new Error("Unexpected SupBook type: " + i);
  for (var s = Ia(e, i), f = []; a > e.l; ) f.push(ti(e));
  return [i, n, s, f];
}
function Nf(e, r, t) {
  var a = e.read_shift(2), n, i = {
    fBuiltIn: a & 1,
    fWantAdvise: a >>> 1 & 1,
    fWantPict: a >>> 2 & 1,
    fOle: a >>> 3 & 1,
    fOleLink: a >>> 4 & 1,
    cf: a >>> 5 & 1023,
    fIcon: a >>> 15 & 1
  };
  return t.sbcch === 14849 && (n = $1(e, r - 2, t)), i.body = n || e.read_shift(r - 2), typeof n == "string" && (i.Name = n), i;
}
var Od = [
  "_xlnm.Consolidate_Area",
  "_xlnm.Auto_Open",
  "_xlnm.Auto_Close",
  "_xlnm.Extract",
  "_xlnm.Database",
  "_xlnm.Criteria",
  "_xlnm.Print_Area",
  "_xlnm.Print_Titles",
  "_xlnm.Recorder",
  "_xlnm.Data_Form",
  "_xlnm.Auto_Activate",
  "_xlnm.Auto_Deactivate",
  "_xlnm.Sheet_Title",
  "_xlnm._FilterDatabase"
];
function Bf(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(1), s = e.read_shift(1), f = e.read_shift(t && t.biff == 2 ? 1 : 2), o = 0;
  (!t || t.biff >= 5) && (t.biff != 5 && (e.l += 2), o = e.read_shift(2), t.biff == 5 && (e.l += 2), e.l += 4);
  var c = Ia(e, s, t);
  n & 32 && (c = Od[c.charCodeAt(0)]);
  var l = a - e.l;
  t && t.biff == 2 && --l;
  var u = a == e.l || f === 0 || !(l > 0) ? [] : Gg(e, l, t, f);
  return {
    chKey: i,
    Name: c,
    itab: o,
    rgce: u
  };
}
function Cc(e, r, t) {
  if (t.biff < 8) return Nd(e, r, t);
  for (var a = [], n = e.l + r, i = e.read_shift(t.biff > 8 ? 4 : 2); i-- !== 0; ) a.push(W1(e, t.biff > 8 ? 12 : 6, t));
  if (e.l != n) throw new Error("Bad ExternSheet: " + e.l + " != " + n);
  return a;
}
function Nd(e, r, t) {
  e[e.l + 1] == 3 && e[e.l]++;
  var a = ei(e, r, t);
  return a.charCodeAt(0) == 3 ? a.slice(1) : a;
}
function Bd(e, r, t) {
  if (t.biff < 8) {
    e.l += r;
    return;
  }
  var a = e.read_shift(2), n = e.read_shift(2), i = Ia(e, a, t), s = Ia(e, n, t);
  return [i, s];
}
function Dd(e, r, t) {
  var a = Fc(e);
  e.l++;
  var n = e.read_shift(1);
  return r -= 8, [Xg(e, r, t), n, a];
}
function Df(e, r, t) {
  var a = H1(e);
  switch (t.biff) {
    case 2:
      e.l++, r -= 7;
      break;
    case 3:
    case 4:
      e.l += 2, r -= 8;
      break;
    default:
      e.l += 6, r -= 12;
  }
  return [a, zg(e, r, t)];
}
function Pd(e) {
  var r = e.read_shift(4) !== 0, t = e.read_shift(4) !== 0, a = e.read_shift(4);
  return [r, t, a];
}
function Rd(e, r, t) {
  if (!(t.biff < 8)) {
    var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), f = Ua(e, 0, t);
    return t.biff < 8 && e.read_shift(1), [{ r: a, c: n }, f, s, i];
  }
}
function Ld(e, r, t) {
  return Rd(e, r, t);
}
function Md(e, r) {
  for (var t = [], a = e.read_shift(2); a--; ) t.push(Gi(e));
  return t;
}
function Ud(e) {
  var r = Z(2 + e.length * 8);
  r.write_shift(2, e.length);
  for (var t = 0; t < e.length; ++t) Ac(e[t], r);
  return r;
}
function Wd(e, r, t) {
  if (t && t.biff < 8) return Hd(e, r, t);
  var a = bc(e), n = G1(e, r - 22, a[1]);
  return { cmo: a, ft: n };
}
var $d = {
  8: function(e, r) {
    var t = e.l + r;
    e.l += 10;
    var a = e.read_shift(2);
    e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
    var n = e.read_shift(1);
    return e.l += n, e.l = t, { fmt: a };
  }
};
function Hd(e, r, t) {
  e.l += 4;
  var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2);
  e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, r -= 36;
  var s = [];
  return s.push(($d[a] || Wt)(e, r, t)), { cmo: [n, a, i], ft: s };
}
function Vd(e, r, t) {
  var a = e.l, n = "";
  try {
    e.l += 4;
    var i = (t.lastobj || { cmo: [0, 0] }).cmo[1], s;
    [0, 5, 7, 11, 12, 14].indexOf(i) == -1 ? e.l += 6 : s = N1(e, 6, t);
    var f = e.read_shift(2);
    e.read_shift(2), _t(e, 2);
    var o = e.read_shift(2);
    e.l += o;
    for (var c = 1; c < e.lens.length - 1; ++c) {
      if (e.l - a != e.lens[c]) throw new Error("TxO: bad continue record");
      var l = e[e.l], u = Ia(e, e.lens[c + 1] - e.lens[c] - 1);
      if (n += u, n.length >= (l ? f : 2 * f)) break;
    }
    if (n.length !== f && n.length !== f * 2)
      throw new Error("cchText: " + f + " != " + n.length);
    return e.l = a + r, { t: n };
  } catch {
    return e.l = a + r, { t: n };
  }
}
function zd(e, r) {
  var t = Gi(e);
  e.l += 16;
  var a = R1(e, r - 24);
  return [t, a];
}
function jd(e) {
  var r = Z(24), t = ft(e[0]);
  r.write_shift(2, t.r), r.write_shift(2, t.r), r.write_shift(2, t.c), r.write_shift(2, t.c);
  for (var a = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < 16; ++n) r.write_shift(1, parseInt(a[n], 16));
  return At([r, L1(e[1])]);
}
function Gd(e, r) {
  e.read_shift(2);
  var t = Gi(e), a = e.read_shift((r - 10) / 2, "dbcs-cont");
  return a = a.replace(Gt, ""), [t, a];
}
function Xd(e) {
  var r = e[1].Tooltip, t = Z(10 + 2 * (r.length + 1));
  t.write_shift(2, 2048);
  var a = ft(e[0]);
  t.write_shift(2, a.r), t.write_shift(2, a.r), t.write_shift(2, a.c), t.write_shift(2, a.c);
  for (var n = 0; n < r.length; ++n) t.write_shift(2, r.charCodeAt(n));
  return t.write_shift(2, 0), t;
}
function Yd(e) {
  var r = [0, 0], t;
  return t = e.read_shift(2), r[0] = vf[t] || t, t = e.read_shift(2), r[1] = vf[t] || t, r;
}
function Kd(e) {
  return e || (e = Z(4)), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function Jd(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(kc(e));
  return t;
}
function Zd(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(kc(e));
  return t;
}
function qd(e) {
  e.l += 2;
  var r = { cxfs: 0, crc: 0 };
  return r.cxfs = e.read_shift(2), r.crc = e.read_shift(4), r;
}
function Ic(e, r, t) {
  if (!t.cellStyles) return Wt(e, r);
  var a = t && t.biff >= 12 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a), s = e.read_shift(a), f = e.read_shift(a), o = e.read_shift(2);
  a == 2 && (e.l += 2);
  var c = { s: n, e: i, w: s, ixfe: f, flags: o };
  return (t.biff >= 5 || !t.biff) && (c.level = o >> 8 & 7), c;
}
function Qd(e, r) {
  var t = Z(12);
  t.write_shift(2, r), t.write_shift(2, r), t.write_shift(2, e.width * 256), t.write_shift(2, 0);
  var a = 0;
  return e.hidden && (a |= 1), t.write_shift(1, a), a = e.level || 0, t.write_shift(1, a), t.write_shift(2, 0), t;
}
function ex(e, r) {
  var t = {};
  return r < 32 || (e.l += 16, t.header = Mt(e), t.footer = Mt(e), e.l += 2), t;
}
function tx(e, r, t) {
  var a = { area: !1 };
  if (t.biff != 5)
    return e.l += r, a;
  var n = e.read_shift(1);
  return e.l += 3, n & 16 && (a.area = !0), a;
}
function rx(e) {
  for (var r = Z(2 * e), t = 0; t < e; ++t) r.write_shift(2, t + 1);
  return r;
}
var ax = Dr, nx = _c, ix = ti;
function sx(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = { fmt: r, env: t, len: a, data: e.slice(e.l, e.l + a) };
  return e.l += a, n;
}
function fx(e, r, t) {
  t.biffguess && t.biff == 5 && (t.biff = 2);
  var a = Dr(e);
  ++e.l;
  var n = Ua(e, r - 7, t);
  return a.t = "str", a.val = n, a;
}
function ox(e) {
  var r = Dr(e);
  ++e.l;
  var t = Mt(e);
  return r.t = "n", r.val = t, r;
}
function cx(e, r, t) {
  var a = Z(15);
  return ii(a, e, r), a.write_shift(8, t, "f"), a;
}
function lx(e) {
  var r = Dr(e);
  ++e.l;
  var t = e.read_shift(2);
  return r.t = "n", r.val = t, r;
}
function ux(e, r, t) {
  var a = Z(9);
  return ii(a, e, r), a.write_shift(2, t), a;
}
function hx(e) {
  var r = e.read_shift(1);
  return r === 0 ? (e.l++, "") : e.read_shift(r, "sbcs-cont");
}
function dx(e, r) {
  e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += r - 13;
}
function xx(e, r, t) {
  var a = e.l + r, n = Dr(e), i = e.read_shift(2), s = Ia(e, i, t);
  return e.l = a, n.t = "str", n.val = s, n;
}
var px = [2, 3, 48, 49, 131, 139, 140, 245], Os = /* @__PURE__ */ function() {
  var e = {
    /* Code Pages Supported by Visual FoxPro */
    /*::[*/
    1: 437,
    /*::[*/
    2: 850,
    /*::[*/
    3: 1252,
    /*::[*/
    4: 1e4,
    /*::[*/
    100: 852,
    /*::[*/
    101: 866,
    /*::[*/
    102: 865,
    /*::[*/
    103: 861,
    /*::[*/
    104: 895,
    /*::[*/
    105: 620,
    /*::[*/
    106: 737,
    /*::[*/
    107: 857,
    /*::[*/
    120: 950,
    /*::[*/
    121: 949,
    /*::[*/
    122: 936,
    /*::[*/
    123: 932,
    /*::[*/
    124: 874,
    /*::[*/
    125: 1255,
    /*::[*/
    126: 1256,
    /*::[*/
    150: 10007,
    /*::[*/
    151: 10029,
    /*::[*/
    152: 10006,
    /*::[*/
    200: 1250,
    /*::[*/
    201: 1251,
    /*::[*/
    202: 1254,
    /*::[*/
    203: 1253,
    /* shapefile DBF extension */
    /*::[*/
    0: 20127,
    /*::[*/
    8: 865,
    /*::[*/
    9: 437,
    /*::[*/
    10: 850,
    /*::[*/
    11: 437,
    /*::[*/
    13: 437,
    /*::[*/
    14: 850,
    /*::[*/
    15: 437,
    /*::[*/
    16: 850,
    /*::[*/
    17: 437,
    /*::[*/
    18: 850,
    /*::[*/
    19: 932,
    /*::[*/
    20: 850,
    /*::[*/
    21: 437,
    /*::[*/
    22: 850,
    /*::[*/
    23: 865,
    /*::[*/
    24: 437,
    /*::[*/
    25: 437,
    /*::[*/
    26: 850,
    /*::[*/
    27: 437,
    /*::[*/
    28: 863,
    /*::[*/
    29: 850,
    /*::[*/
    31: 852,
    /*::[*/
    34: 852,
    /*::[*/
    35: 852,
    /*::[*/
    36: 860,
    /*::[*/
    37: 850,
    /*::[*/
    38: 866,
    /*::[*/
    55: 850,
    /*::[*/
    64: 852,
    /*::[*/
    77: 936,
    /*::[*/
    78: 949,
    /*::[*/
    79: 950,
    /*::[*/
    80: 874,
    /*::[*/
    87: 1252,
    /*::[*/
    88: 1252,
    /*::[*/
    89: 1252,
    /*::[*/
    108: 863,
    /*::[*/
    134: 737,
    /*::[*/
    135: 852,
    /*::[*/
    136: 857,
    /*::[*/
    204: 1257,
    /*::[*/
    255: 16969
  }, r = Vi({
    /*::[*/
    1: 437,
    /*::[*/
    2: 850,
    /*::[*/
    3: 1252,
    /*::[*/
    4: 1e4,
    /*::[*/
    100: 852,
    /*::[*/
    101: 866,
    /*::[*/
    102: 865,
    /*::[*/
    103: 861,
    /*::[*/
    104: 895,
    /*::[*/
    105: 620,
    /*::[*/
    106: 737,
    /*::[*/
    107: 857,
    /*::[*/
    120: 950,
    /*::[*/
    121: 949,
    /*::[*/
    122: 936,
    /*::[*/
    123: 932,
    /*::[*/
    124: 874,
    /*::[*/
    125: 1255,
    /*::[*/
    126: 1256,
    /*::[*/
    150: 10007,
    /*::[*/
    151: 10029,
    /*::[*/
    152: 10006,
    /*::[*/
    200: 1250,
    /*::[*/
    201: 1251,
    /*::[*/
    202: 1254,
    /*::[*/
    203: 1253,
    /*::[*/
    0: 20127
  });
  function t(f, o) {
    var c = [], l = ia(1);
    switch (o.type) {
      case "base64":
        l = er(rr(f));
        break;
      case "binary":
        l = er(f);
        break;
      case "buffer":
      case "array":
        l = f;
        break;
    }
    Ct(l, 0);
    var u = l.read_shift(1), h = !!(u & 136), x = !1, p = !1;
    switch (u) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        x = !0, h = !0;
        break;
      case 49:
        x = !0, h = !0;
        break;
      case 131:
        break;
      case 139:
        break;
      case 140:
        p = !0;
        break;
      case 245:
        break;
      default:
        throw new Error("DBF Unsupported Version: " + u.toString(16));
    }
    var d = 0, m = 521;
    u == 2 && (d = l.read_shift(2)), l.l += 3, u != 2 && (d = l.read_shift(4)), d > 1048576 && (d = 1e6), u != 2 && (m = l.read_shift(2));
    var w = l.read_shift(2), S = o.codepage || 1252;
    u != 2 && (l.l += 16, l.read_shift(1), l[l.l] !== 0 && (S = e[l[l.l]]), l.l += 1, l.l += 2), p && (l.l += 36);
    for (var v = [], N = {}, E = Math.min(l.length, u == 2 ? 521 : m - 10 - (x ? 264 : 0)), O = p ? 32 : 11; l.l < E && l[l.l] != 13; )
      switch (N = {}, N.name = Ln.utils.decode(S, l.slice(l.l, l.l + O)).replace(/[\u0000\r\n].*$/g, ""), l.l += O, N.type = String.fromCharCode(l.read_shift(1)), u != 2 && !p && (N.offset = l.read_shift(4)), N.len = l.read_shift(1), u == 2 && (N.offset = l.read_shift(2)), N.dec = l.read_shift(1), N.name.length && v.push(N), u != 2 && (l.l += p ? 13 : 14), N.type) {
        case "B":
          (!x || N.len != 8) && o.WTF && console.log("Skipping " + N.name + ":" + N.type);
          break;
        case "G":
        case "P":
          o.WTF && console.log("Skipping " + N.name + ":" + N.type);
          break;
        case "+":
        case "0":
        case "@":
        case "C":
        case "D":
        case "F":
        case "I":
        case "L":
        case "M":
        case "N":
        case "O":
        case "T":
        case "Y":
          break;
        default:
          throw new Error("Unknown Field Type: " + N.type);
      }
    if (l[l.l] !== 13 && (l.l = m - 1), l.read_shift(1) !== 13) throw new Error("DBF Terminator not found " + l.l + " " + l[l.l]);
    l.l = m;
    var T = 0, U = 0;
    for (c[0] = [], U = 0; U != v.length; ++U) c[0][U] = v[U].name;
    for (; d-- > 0; ) {
      if (l[l.l] === 42) {
        l.l += w;
        continue;
      }
      for (++l.l, c[++T] = [], U = 0, U = 0; U != v.length; ++U) {
        var C = l.slice(l.l, l.l + v[U].len);
        l.l += v[U].len, Ct(C, 0);
        var D = Ln.utils.decode(S, C);
        switch (v[U].type) {
          case "C":
            D.trim().length && (c[T][U] = D.replace(/\s+$/, ""));
            break;
          case "D":
            D.length === 8 ? c[T][U] = new Date(+D.slice(0, 4), +D.slice(4, 6) - 1, +D.slice(6, 8)) : c[T][U] = D;
            break;
          case "F":
            c[T][U] = parseFloat(D.trim());
            break;
          case "+":
          case "I":
            c[T][U] = p ? C.read_shift(-4, "i") ^ 2147483648 : C.read_shift(4, "i");
            break;
          case "L":
            switch (D.trim().toUpperCase()) {
              case "Y":
              case "T":
                c[T][U] = !0;
                break;
              case "N":
              case "F":
                c[T][U] = !1;
                break;
              case "":
              case "?":
                break;
              default:
                throw new Error("DBF Unrecognized L:|" + D + "|");
            }
            break;
          case "M":
            if (!h) throw new Error("DBF Unexpected MEMO for type " + u.toString(16));
            c[T][U] = "##MEMO##" + (p ? parseInt(D.trim(), 10) : C.read_shift(4));
            break;
          case "N":
            D = D.replace(/\u0000/g, "").trim(), D && D != "." && (c[T][U] = +D || 0);
            break;
          case "@":
            c[T][U] = new Date(C.read_shift(-8, "f") - 621356832e5);
            break;
          case "T":
            c[T][U] = new Date((C.read_shift(4) - 2440588) * 864e5 + C.read_shift(4));
            break;
          case "Y":
            c[T][U] = C.read_shift(4, "i") / 1e4 + C.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
            break;
          case "O":
            c[T][U] = -C.read_shift(-8, "f");
            break;
          case "B":
            if (x && v[U].len == 8) {
              c[T][U] = C.read_shift(8, "f");
              break;
            }
          case "G":
          case "P":
            C.l += v[U].len;
            break;
          case "0":
            if (v[U].name === "_NullFlags") break;
          default:
            throw new Error("DBF Unsupported data type " + v[U].type);
        }
      }
    }
    if (u != 2 && l.l < l.length && l[l.l++] != 26) throw new Error("DBF EOF Marker missing " + (l.l - 1) + " of " + l.length + " " + l[l.l - 1].toString(16));
    return o && o.sheetRows && (c = c.slice(0, o.sheetRows)), o.DBF = v, c;
  }
  function a(f, o) {
    var c = o || {};
    c.dateNF || (c.dateNF = "yyyymmdd");
    var l = cn(t(f, c), c);
    return l["!cols"] = c.DBF.map(function(u) {
      return {
        wch: u.len,
        DBF: u
      };
    }), delete c.DBF, l;
  }
  function n(f, o) {
    try {
      return ha(a(f, o), o);
    } catch (c) {
      if (o && o.WTF) throw c;
    }
    return { SheetNames: [], Sheets: {} };
  }
  var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
  function s(f, o) {
    var c = o || {};
    if (+c.codepage >= 0 && Sr(+c.codepage), c.type == "string") throw new Error("Cannot write DBF to JS string");
    var l = Yt(), u = Li(f, { header: 1, raw: !0, cellDates: !0 }), h = u[0], x = u.slice(1), p = f["!cols"] || [], d = 0, m = 0, w = 0, S = 1;
    for (d = 0; d < h.length; ++d) {
      if (((p[d] || {}).DBF || {}).name) {
        h[d] = p[d].DBF.name, ++w;
        continue;
      }
      if (h[d] != null) {
        if (++w, typeof h[d] == "number" && (h[d] = h[d].toString(10)), typeof h[d] != "string") throw new Error("DBF Invalid column name " + h[d] + " |" + typeof h[d] + "|");
        if (h.indexOf(h[d]) !== d) {
          for (m = 0; m < 1024; ++m)
            if (h.indexOf(h[d] + "_" + m) == -1) {
              h[d] += "_" + m;
              break;
            }
        }
      }
    }
    var v = $e(f["!ref"]), N = [], E = [], O = [];
    for (d = 0; d <= v.e.c - v.s.c; ++d) {
      var T = "", U = "", C = 0, D = [];
      for (m = 0; m < x.length; ++m)
        x[m][d] != null && D.push(x[m][d]);
      if (D.length == 0 || h[d] == null) {
        N[d] = "?";
        continue;
      }
      for (m = 0; m < D.length; ++m) {
        switch (typeof D[m]) {
          case "number":
            U = "B";
            break;
          case "string":
            U = "C";
            break;
          case "boolean":
            U = "L";
            break;
          case "object":
            U = D[m] instanceof Date ? "D" : "C";
            break;
          default:
            U = "C";
        }
        C = Math.max(C, String(D[m]).length), T = T && T != U ? "C" : U;
      }
      C > 250 && (C = 250), U = ((p[d] || {}).DBF || {}).type, U == "C" && p[d].DBF.len > C && (C = p[d].DBF.len), T == "B" && U == "N" && (T = "N", O[d] = p[d].DBF.dec, C = p[d].DBF.len), E[d] = T == "C" || U == "N" ? C : i[T] || 0, S += E[d], N[d] = T;
    }
    var M = l.next(32);
    for (M.write_shift(4, 318902576), M.write_shift(4, x.length), M.write_shift(2, 296 + 32 * w), M.write_shift(2, S), d = 0; d < 4; ++d) M.write_shift(4, 0);
    for (M.write_shift(4, 0 | (+r[
      /*::String(*/
      wo
      /*::)*/
    ] || 3) << 8), d = 0, m = 0; d < h.length; ++d)
      if (h[d] != null) {
        var B = l.next(32), Y = (h[d].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        B.write_shift(1, Y, "sbcs"), B.write_shift(1, N[d] == "?" ? "C" : N[d], "sbcs"), B.write_shift(4, m), B.write_shift(1, E[d] || i[N[d]] || 0), B.write_shift(1, O[d] || 0), B.write_shift(1, 2), B.write_shift(4, 0), B.write_shift(1, 0), B.write_shift(4, 0), B.write_shift(4, 0), m += E[d] || i[N[d]] || 0;
      }
    var ue = l.next(264);
    for (ue.write_shift(4, 13), d = 0; d < 65; ++d) ue.write_shift(4, 0);
    for (d = 0; d < x.length; ++d) {
      var W = l.next(S);
      for (W.write_shift(1, 0), m = 0; m < h.length; ++m)
        if (h[m] != null)
          switch (N[m]) {
            case "L":
              W.write_shift(1, x[d][m] == null ? 63 : x[d][m] ? 84 : 70);
              break;
            case "B":
              W.write_shift(8, x[d][m] || 0, "f");
              break;
            case "N":
              var ee = "0";
              for (typeof x[d][m] == "number" && (ee = x[d][m].toFixed(O[m] || 0)), w = 0; w < E[m] - ee.length; ++w) W.write_shift(1, 32);
              W.write_shift(1, ee, "sbcs");
              break;
            case "D":
              x[d][m] ? (W.write_shift(4, ("0000" + x[d][m].getFullYear()).slice(-4), "sbcs"), W.write_shift(2, ("00" + (x[d][m].getMonth() + 1)).slice(-2), "sbcs"), W.write_shift(2, ("00" + x[d][m].getDate()).slice(-2), "sbcs")) : W.write_shift(8, "00000000", "sbcs");
              break;
            case "C":
              var ae = String(x[d][m] != null ? x[d][m] : "").slice(0, E[m]);
              for (W.write_shift(1, ae, "sbcs"), w = 0; w < E[m] - ae.length; ++w) W.write_shift(1, 32);
              break;
          }
    }
    return l.next(1).write_shift(1, 26), l.end();
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: s
  };
}(), Oc = /* @__PURE__ */ function() {
  var e = {
    AA: "À",
    BA: "Á",
    CA: "Â",
    DA: 195,
    HA: "Ä",
    JA: 197,
    AE: "È",
    BE: "É",
    CE: "Ê",
    HE: "Ë",
    AI: "Ì",
    BI: "Í",
    CI: "Î",
    HI: "Ï",
    AO: "Ò",
    BO: "Ó",
    CO: "Ô",
    DO: 213,
    HO: "Ö",
    AU: "Ù",
    BU: "Ú",
    CU: "Û",
    HU: "Ü",
    Aa: "à",
    Ba: "á",
    Ca: "â",
    Da: 227,
    Ha: "ä",
    Ja: 229,
    Ae: "è",
    Be: "é",
    Ce: "ê",
    He: "ë",
    Ai: "ì",
    Bi: "í",
    Ci: "î",
    Hi: "ï",
    Ao: "ò",
    Bo: "ó",
    Co: "ô",
    Do: 245,
    Ho: "ö",
    Au: "ù",
    Bu: "ú",
    Cu: "û",
    Hu: "ü",
    KC: "Ç",
    Kc: "ç",
    q: "æ",
    z: "œ",
    a: "Æ",
    j: "Œ",
    DN: 209,
    Dn: 241,
    Hy: 255,
    S: 169,
    c: 170,
    R: 174,
    "B ": 180,
    /*::[*/
    0: 176,
    /*::[*/
    1: 177,
    /*::[*/
    2: 178,
    /*::[*/
    3: 179,
    /*::[*/
    5: 181,
    /*::[*/
    6: 182,
    /*::[*/
    7: 183,
    Q: 185,
    k: 186,
    b: 208,
    i: 216,
    l: 222,
    s: 240,
    y: 248,
    "!": 161,
    '"': 162,
    "#": 163,
    "(": 164,
    "%": 165,
    "'": 167,
    "H ": 168,
    "+": 171,
    ";": 187,
    "<": 188,
    "=": 189,
    ">": 190,
    "?": 191,
    "{": 223
  }, r = new RegExp("\x1BN(" + lt(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), t = function(h, x) {
    var p = e[x];
    return typeof p == "number" ? z0(p) : p;
  }, a = function(h, x, p) {
    var d = x.charCodeAt(0) - 32 << 4 | p.charCodeAt(0) - 48;
    return d == 59 ? h : z0(d);
  };
  e["|"] = 254;
  function n(h, x) {
    switch (x.type) {
      case "base64":
        return i(rr(h), x);
      case "binary":
        return i(h, x);
      case "buffer":
        return i(Oe && Buffer.isBuffer(h) ? h.toString("binary") : ua(h), x);
      case "array":
        return i(ba(h), x);
    }
    throw new Error("Unrecognized type " + x.type);
  }
  function i(h, x) {
    var p = h.split(/[\n\r]+/), d = -1, m = -1, w = 0, S = 0, v = [], N = [], E = null, O = {}, T = [], U = [], C = [], D = 0, M;
    for (+x.codepage >= 0 && Sr(+x.codepage); w !== p.length; ++w) {
      D = 0;
      var B = p[w].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, a).replace(r, t), Y = B.replace(/;;/g, "\0").split(";").map(function(R) {
        return R.replace(/\u0000/g, ";");
      }), ue = Y[0], W;
      if (B.length > 0) switch (ue) {
        case "ID":
          break;
        case "E":
          break;
        case "B":
          break;
        case "O":
          break;
        case "W":
          break;
        case "P":
          Y[1].charAt(0) == "P" && N.push(B.slice(3).replace(/;;/g, ";"));
          break;
        case "C":
          var ee = !1, ae = !1, Le = !1, H = !1, ye = -1, Te = -1;
          for (S = 1; S < Y.length; ++S) switch (Y[S].charAt(0)) {
            case "A":
              break;
            case "X":
              m = parseInt(Y[S].slice(1)) - 1, ae = !0;
              break;
            case "Y":
              for (d = parseInt(Y[S].slice(1)) - 1, ae || (m = 0), M = v.length; M <= d; ++M) v[M] = [];
              break;
            case "K":
              W = Y[S].slice(1), W.charAt(0) === '"' ? W = W.slice(1, W.length - 1) : W === "TRUE" ? W = !0 : W === "FALSE" ? W = !1 : isNaN(Tr(W)) ? isNaN(tn(W).getDate()) || (W = tt(W)) : (W = Tr(W), E !== null && fn(E) && (W = ji(W))), ee = !0;
              break;
            case "E":
              H = !0;
              var I = Qa(Y[S].slice(1), { r: d, c: m });
              v[d][m] = [v[d][m], I];
              break;
            case "S":
              Le = !0, v[d][m] = [v[d][m], "S5S"];
              break;
            case "G":
              break;
            case "R":
              ye = parseInt(Y[S].slice(1)) - 1;
              break;
            case "C":
              Te = parseInt(Y[S].slice(1)) - 1;
              break;
            default:
              if (x && x.WTF) throw new Error("SYLK bad record " + B);
          }
          if (ee && (v[d][m] && v[d][m].length == 2 ? v[d][m][0] = W : v[d][m] = W, E = null), Le) {
            if (H) throw new Error("SYLK shared formula cannot have own formula");
            var L = ye > -1 && v[ye][Te];
            if (!L || !L[1]) throw new Error("SYLK shared formula cannot find base");
            v[d][m][1] = Kc(L[1], { r: d - ye, c: m - Te });
          }
          break;
        case "F":
          var P = 0;
          for (S = 1; S < Y.length; ++S) switch (Y[S].charAt(0)) {
            case "X":
              m = parseInt(Y[S].slice(1)) - 1, ++P;
              break;
            case "Y":
              for (d = parseInt(Y[S].slice(1)) - 1, M = v.length; M <= d; ++M) v[M] = [];
              break;
            case "M":
              D = parseInt(Y[S].slice(1)) / 20;
              break;
            case "F":
              break;
            case "G":
              break;
            case "P":
              E = N[parseInt(Y[S].slice(1))];
              break;
            case "S":
              break;
            case "D":
              break;
            case "N":
              break;
            case "W":
              for (C = Y[S].slice(1).split(" "), M = parseInt(C[0], 10); M <= parseInt(C[1], 10); ++M)
                D = parseInt(C[2], 10), U[M - 1] = D === 0 ? { hidden: !0 } : { wch: D }, sa(U[M - 1]);
              break;
            case "C":
              m = parseInt(Y[S].slice(1)) - 1, U[m] || (U[m] = {});
              break;
            case "R":
              d = parseInt(Y[S].slice(1)) - 1, T[d] || (T[d] = {}), D > 0 ? (T[d].hpt = D, T[d].hpx = an(D)) : D === 0 && (T[d].hidden = !0);
              break;
            default:
              if (x && x.WTF) throw new Error("SYLK bad record " + B);
          }
          P < 1 && (E = null);
          break;
        default:
          if (x && x.WTF) throw new Error("SYLK bad record " + B);
      }
    }
    return T.length > 0 && (O["!rows"] = T), U.length > 0 && (O["!cols"] = U), x && x.sheetRows && (v = v.slice(0, x.sheetRows)), [v, O];
  }
  function s(h, x) {
    var p = n(h, x), d = p[0], m = p[1], w = cn(d, x);
    return lt(m).forEach(function(S) {
      w[S] = m[S];
    }), w;
  }
  function f(h, x) {
    return ha(s(h, x), x);
  }
  function o(h, x, p, d) {
    var m = "C;Y" + (p + 1) + ";X" + (d + 1) + ";K";
    switch (h.t) {
      case "n":
        m += h.v || 0, h.f && !h.F && (m += ";E" + d0(h.f, { r: p, c: d }));
        break;
      case "b":
        m += h.v ? "TRUE" : "FALSE";
        break;
      case "e":
        m += h.w || h.v;
        break;
      case "d":
        m += '"' + (h.w || h.v) + '"';
        break;
      case "s":
        m += '"' + h.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
        break;
    }
    return m;
  }
  function c(h, x) {
    x.forEach(function(p, d) {
      var m = "F;W" + (d + 1) + " " + (d + 1) + " ";
      p.hidden ? m += "0" : (typeof p.width == "number" && !p.wpx && (p.wpx = jn(p.width)), typeof p.wpx == "number" && !p.wch && (p.wch = Gn(p.wpx)), typeof p.wch == "number" && (m += Math.round(p.wch))), m.charAt(m.length - 1) != " " && h.push(m);
    });
  }
  function l(h, x) {
    x.forEach(function(p, d) {
      var m = "F;";
      p.hidden ? m += "M0;" : p.hpt ? m += "M" + 20 * p.hpt + ";" : p.hpx && (m += "M" + 20 * Xn(p.hpx) + ";"), m.length > 2 && h.push(m + "R" + (d + 1));
    });
  }
  function u(h, x) {
    var p = ["ID;PWXL;N;E"], d = [], m = $e(h["!ref"]), w, S = Array.isArray(h), v = `\r
`;
    p.push("P;PGeneral"), p.push("F;P0;DG0G8;M255"), h["!cols"] && c(p, h["!cols"]), h["!rows"] && l(p, h["!rows"]), p.push("B;Y" + (m.e.r - m.s.r + 1) + ";X" + (m.e.c - m.s.c + 1) + ";D" + [m.s.c, m.s.r, m.e.c, m.e.r].join(" "));
    for (var N = m.s.r; N <= m.e.r; ++N)
      for (var E = m.s.c; E <= m.e.c; ++E) {
        var O = Ee({ r: N, c: E });
        w = S ? (h[N] || [])[E] : h[O], !(!w || w.v == null && (!w.f || w.F)) && d.push(o(w, h, N, E));
      }
    return p.join(v) + v + d.join(v) + v + "E" + v;
  }
  return {
    to_workbook: f,
    to_sheet: s,
    from_sheet: u
  };
}(), Nc = /* @__PURE__ */ function() {
  function e(i, s) {
    switch (s.type) {
      case "base64":
        return r(rr(i), s);
      case "binary":
        return r(i, s);
      case "buffer":
        return r(Oe && Buffer.isBuffer(i) ? i.toString("binary") : ua(i), s);
      case "array":
        return r(ba(i), s);
    }
    throw new Error("Unrecognized type " + s.type);
  }
  function r(i, s) {
    for (var f = i.split(`
`), o = -1, c = -1, l = 0, u = []; l !== f.length; ++l) {
      if (f[l].trim() === "BOT") {
        u[++o] = [], c = 0;
        continue;
      }
      if (!(o < 0)) {
        var h = f[l].trim().split(","), x = h[0], p = h[1];
        ++l;
        for (var d = f[l] || ""; (d.match(/["]/g) || []).length & 1 && l < f.length - 1; ) d += `
` + f[++l];
        switch (d = d.trim(), +x) {
          case -1:
            if (d === "BOT") {
              u[++o] = [], c = 0;
              continue;
            } else if (d !== "EOD") throw new Error("Unrecognized DIF special command " + d);
            break;
          case 0:
            d === "TRUE" ? u[o][c] = !0 : d === "FALSE" ? u[o][c] = !1 : isNaN(Tr(p)) ? isNaN(tn(p).getDate()) ? u[o][c] = p : u[o][c] = tt(p) : u[o][c] = Tr(p), ++c;
            break;
          case 1:
            d = d.slice(1, d.length - 1), d = d.replace(/""/g, '"'), d && d.match(/^=".*"$/) && (d = d.slice(2, -1)), u[o][c++] = d !== "" ? d : null;
            break;
        }
        if (d === "EOD") break;
      }
    }
    return s && s.sheetRows && (u = u.slice(0, s.sheetRows)), u;
  }
  function t(i, s) {
    return cn(e(i, s), s);
  }
  function a(i, s) {
    return ha(t(i, s), s);
  }
  var n = /* @__PURE__ */ function() {
    var i = function(o, c, l, u, h) {
      o.push(c), o.push(l + "," + u), o.push('"' + h.replace(/"/g, '""') + '"');
    }, s = function(o, c, l, u) {
      o.push(c + "," + l), o.push(c == 1 ? '"' + u.replace(/"/g, '""') + '"' : u);
    };
    return function(o) {
      var c = [], l = $e(o["!ref"]), u, h = Array.isArray(o);
      i(c, "TABLE", 0, 1, "sheetjs"), i(c, "VECTORS", 0, l.e.r - l.s.r + 1, ""), i(c, "TUPLES", 0, l.e.c - l.s.c + 1, ""), i(c, "DATA", 0, 0, "");
      for (var x = l.s.r; x <= l.e.r; ++x) {
        s(c, -1, 0, "BOT");
        for (var p = l.s.c; p <= l.e.c; ++p) {
          var d = Ee({ r: x, c: p });
          if (u = h ? (o[x] || [])[p] : o[d], !u) {
            s(c, 1, 0, "");
            continue;
          }
          switch (u.t) {
            case "n":
              var m = u.w;
              !m && u.v != null && (m = u.v), m == null ? u.f && !u.F ? s(c, 1, 0, "=" + u.f) : s(c, 1, 0, "") : s(c, 0, m, "V");
              break;
            case "b":
              s(c, 0, u.v ? 1 : 0, u.v ? "TRUE" : "FALSE");
              break;
            case "s":
              s(c, 1, 0, isNaN(u.v) ? u.v : '="' + u.v + '"');
              break;
            case "d":
              u.w || (u.w = mr(u.z || Se[14], kt(tt(u.v)))), s(c, 0, u.w, "V");
              break;
            default:
              s(c, 1, 0, "");
          }
        }
      }
      s(c, -1, 0, "EOD");
      var w = `\r
`, S = c.join(w);
      return S;
    };
  }();
  return {
    to_workbook: a,
    to_sheet: t,
    from_sheet: n
  };
}(), Bc = /* @__PURE__ */ function() {
  function e(u) {
    return u.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
  }
  function r(u) {
    return u.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function t(u, h) {
    for (var x = u.split(`
`), p = -1, d = -1, m = 0, w = []; m !== x.length; ++m) {
      var S = x[m].trim().split(":");
      if (S[0] === "cell") {
        var v = ft(S[1]);
        if (w.length <= v.r) for (p = w.length; p <= v.r; ++p) w[p] || (w[p] = []);
        switch (p = v.r, d = v.c, S[2]) {
          case "t":
            w[p][d] = e(S[3]);
            break;
          case "v":
            w[p][d] = +S[3];
            break;
          case "vtf":
            var N = S[S.length - 1];
          case "vtc":
            switch (S[3]) {
              case "nl":
                w[p][d] = !!+S[4];
                break;
              default:
                w[p][d] = +S[4];
                break;
            }
            S[2] == "vtf" && (w[p][d] = [w[p][d], N]);
        }
      }
    }
    return h && h.sheetRows && (w = w.slice(0, h.sheetRows)), w;
  }
  function a(u, h) {
    return cn(t(u, h), h);
  }
  function n(u, h) {
    return ha(a(u, h), h);
  }
  var i = [
    "socialcalc:version:1.5",
    "MIME-Version: 1.0",
    "Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave"
  ].join(`
`), s = [
    "--SocialCalcSpreadsheetControlSave",
    "Content-type: text/plain; charset=UTF-8"
  ].join(`
`) + `
`, f = [
    "# SocialCalc Spreadsheet Control Save",
    "part:sheet"
  ].join(`
`), o = "--SocialCalcSpreadsheetControlSave--";
  function c(u) {
    if (!u || !u["!ref"]) return "";
    for (var h = [], x = [], p, d = "", m = Kt(u["!ref"]), w = Array.isArray(u), S = m.s.r; S <= m.e.r; ++S)
      for (var v = m.s.c; v <= m.e.c; ++v)
        if (d = Ee({ r: S, c: v }), p = w ? (u[S] || [])[v] : u[d], !(!p || p.v == null || p.t === "z")) {
          switch (x = ["cell", d, "t"], p.t) {
            case "s":
            case "str":
              x.push(r(p.v));
              break;
            case "n":
              p.f ? (x[2] = "vtf", x[3] = "n", x[4] = p.v, x[5] = r(p.f)) : (x[2] = "v", x[3] = p.v);
              break;
            case "b":
              x[2] = "vt" + (p.f ? "f" : "c"), x[3] = "nl", x[4] = p.v ? "1" : "0", x[5] = r(p.f || (p.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var N = kt(tt(p.v));
              x[2] = "vtc", x[3] = "nd", x[4] = "" + N, x[5] = p.w || mr(p.z || Se[14], N);
              break;
            case "e":
              continue;
          }
          h.push(x.join(":"));
        }
    return h.push("sheet:c:" + (m.e.c - m.s.c + 1) + ":r:" + (m.e.r - m.s.r + 1) + ":tvf:1"), h.push("valueformat:1:text-wiki"), h.join(`
`);
  }
  function l(u) {
    return [i, s, f, s, c(u), o].join(`
`);
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: l
  };
}(), rn = /* @__PURE__ */ function() {
  function e(l, u, h, x, p) {
    p.raw ? u[h][x] = l : l === "" || (l === "TRUE" ? u[h][x] = !0 : l === "FALSE" ? u[h][x] = !1 : isNaN(Tr(l)) ? isNaN(tn(l).getDate()) ? u[h][x] = l : u[h][x] = tt(l) : u[h][x] = Tr(l));
  }
  function r(l, u) {
    var h = u || {}, x = [];
    if (!l || l.length === 0) return x;
    for (var p = l.split(/[\r\n]/), d = p.length - 1; d >= 0 && p[d].length === 0; ) --d;
    for (var m = 10, w = 0, S = 0; S <= d; ++S)
      w = p[S].indexOf(" "), w == -1 ? w = p[S].length : w++, m = Math.max(m, w);
    for (S = 0; S <= d; ++S) {
      x[S] = [];
      var v = 0;
      for (e(p[S].slice(0, m).trim(), x, S, v, h), v = 1; v <= (p[S].length - m) / 10 + 1; ++v)
        e(p[S].slice(m + (v - 1) * 10, m + v * 10).trim(), x, S, v, h);
    }
    return h.sheetRows && (x = x.slice(0, h.sheetRows)), x;
  }
  var t = {
    /*::[*/
    44: ",",
    /*::[*/
    9: "	",
    /*::[*/
    59: ";",
    /*::[*/
    124: "|"
  }, a = {
    /*::[*/
    44: 3,
    /*::[*/
    9: 2,
    /*::[*/
    59: 1,
    /*::[*/
    124: 0
  };
  function n(l) {
    for (var u = {}, h = !1, x = 0, p = 0; x < l.length; ++x)
      (p = l.charCodeAt(x)) == 34 ? h = !h : !h && p in t && (u[p] = (u[p] || 0) + 1);
    p = [];
    for (x in u) Object.prototype.hasOwnProperty.call(u, x) && p.push([u[x], x]);
    if (!p.length) {
      u = a;
      for (x in u) Object.prototype.hasOwnProperty.call(u, x) && p.push([u[x], x]);
    }
    return p.sort(function(d, m) {
      return d[0] - m[0] || a[d[1]] - a[m[1]];
    }), t[p.pop()[1]] || 44;
  }
  function i(l, u) {
    var h = u || {}, x = "", p = h.dense ? [] : {}, d = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    l.slice(0, 4) == "sep=" ? l.charCodeAt(5) == 13 && l.charCodeAt(6) == 10 ? (x = l.charAt(4), l = l.slice(7)) : l.charCodeAt(5) == 13 || l.charCodeAt(5) == 10 ? (x = l.charAt(4), l = l.slice(6)) : x = n(l.slice(0, 1024)) : h && h.FS ? x = h.FS : x = n(l.slice(0, 1024));
    var m = 0, w = 0, S = 0, v = 0, N = 0, E = x.charCodeAt(0), O = !1, T = 0, U = l.charCodeAt(0);
    l = l.replace(/\r\n/mg, `
`);
    var C = h.dateNF != null ? th(h.dateNF) : null;
    function D() {
      var M = l.slice(v, N), B = {};
      if (M.charAt(0) == '"' && M.charAt(M.length - 1) == '"' && (M = M.slice(1, -1).replace(/""/g, '"')), M.length === 0) B.t = "z";
      else if (h.raw)
        B.t = "s", B.v = M;
      else if (M.trim().length === 0)
        B.t = "s", B.v = M;
      else if (M.charCodeAt(0) == 61)
        M.charCodeAt(1) == 34 && M.charCodeAt(M.length - 1) == 34 ? (B.t = "s", B.v = M.slice(2, -1).replace(/""/g, '"')) : Im(M) ? (B.t = "n", B.f = M.slice(1)) : (B.t = "s", B.v = M);
      else if (M == "TRUE")
        B.t = "b", B.v = !0;
      else if (M == "FALSE")
        B.t = "b", B.v = !1;
      else if (!isNaN(S = Tr(M)))
        B.t = "n", h.cellText !== !1 && (B.w = M), B.v = S;
      else if (!isNaN(tn(M).getDate()) || C && M.match(C)) {
        B.z = h.dateNF || Se[14];
        var Y = 0;
        C && M.match(C) && (M = rh(M, h.dateNF, M.match(C) || []), Y = 1), h.cellDates ? (B.t = "d", B.v = tt(M, Y)) : (B.t = "n", B.v = kt(tt(M, Y))), h.cellText !== !1 && (B.w = mr(B.z, B.v instanceof Date ? kt(B.v) : B.v)), h.cellNF || delete B.z;
      } else
        B.t = "s", B.v = M;
      if (B.t == "z" || (h.dense ? (p[m] || (p[m] = []), p[m][w] = B) : p[Ee({ c: w, r: m })] = B), v = N + 1, U = l.charCodeAt(v), d.e.c < w && (d.e.c = w), d.e.r < m && (d.e.r = m), T == E) ++w;
      else if (w = 0, ++m, h.sheetRows && h.sheetRows <= m) return !0;
    }
    e: for (; N < l.length; ++N) switch (T = l.charCodeAt(N)) {
      case 34:
        U === 34 && (O = !O);
        break;
      case E:
      case 10:
      case 13:
        if (!O && D()) break e;
        break;
    }
    return N - v > 0 && D(), p["!ref"] = be(d), p;
  }
  function s(l, u) {
    return !(u && u.PRN) || u.FS || l.slice(0, 4) == "sep=" || l.indexOf("	") >= 0 || l.indexOf(",") >= 0 || l.indexOf(";") >= 0 ? i(l, u) : cn(r(l, u), u);
  }
  function f(l, u) {
    var h = "", x = u.type == "string" ? [0, 0, 0, 0] : y0(l, u);
    switch (u.type) {
      case "base64":
        h = rr(l);
        break;
      case "binary":
        h = l;
        break;
      case "buffer":
        u.codepage == 65001 ? h = l.toString("utf8") : u.codepage && typeof Ln < "u" || (h = Oe && Buffer.isBuffer(l) ? l.toString("binary") : ua(l));
        break;
      case "array":
        h = ba(l);
        break;
      case "string":
        h = l;
        break;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    return x[0] == 239 && x[1] == 187 && x[2] == 191 ? h = Ke(h.slice(3)) : u.type != "string" && u.type != "buffer" && u.codepage == 65001 ? h = Ke(h) : u.type == "binary" && typeof Ln < "u", h.slice(0, 19) == "socialcalc:version:" ? Bc.to_sheet(u.type == "string" ? h : Ke(h), u) : s(h, u);
  }
  function o(l, u) {
    return ha(f(l, u), u);
  }
  function c(l) {
    for (var u = [], h = $e(l["!ref"]), x, p = Array.isArray(l), d = h.s.r; d <= h.e.r; ++d) {
      for (var m = [], w = h.s.c; w <= h.e.c; ++w) {
        var S = Ee({ r: d, c: w });
        if (x = p ? (l[d] || [])[w] : l[S], !x || x.v == null) {
          m.push("          ");
          continue;
        }
        for (var v = (x.w || (Gr(x), x.w) || "").slice(0, 10); v.length < 10; ) v += " ";
        m.push(v + (w === 0 ? " " : ""));
      }
      u.push(m.join(""));
    }
    return u.join(`
`);
  }
  return {
    to_workbook: o,
    to_sheet: f,
    from_sheet: c
  };
}();
function mx(e, r) {
  var t = r || {}, a = !!t.WTF;
  t.WTF = !0;
  try {
    var n = Oc.to_workbook(e, t);
    return t.WTF = a, n;
  } catch (i) {
    if (t.WTF = a, !i.message.match(/SYLK bad record ID/) && a) throw i;
    return rn.to_workbook(e, r);
  }
}
var Ta = /* @__PURE__ */ function() {
  function e(I, L, P) {
    if (I) {
      Ct(I, I.l || 0);
      for (var R = P.Enum || ye; I.l < I.length; ) {
        var Q = I.read_shift(2), fe = R[Q] || R[65535], oe = I.read_shift(2), ie = I.l + oe, re = fe.f && fe.f(I, oe, P);
        if (I.l = ie, L(re, fe, Q)) return;
      }
    }
  }
  function r(I, L) {
    switch (L.type) {
      case "base64":
        return t(er(rr(I)), L);
      case "binary":
        return t(er(I), L);
      case "buffer":
      case "array":
        return t(I, L);
    }
    throw "Unsupported type " + L.type;
  }
  function t(I, L) {
    if (!I) return I;
    var P = L || {}, R = P.dense ? [] : {}, Q = "Sheet1", fe = "", oe = 0, ie = {}, re = [], Ie = [], b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, Qe = P.sheetRows || 0;
    if (I[2] == 0 && (I[3] == 8 || I[3] == 9) && I.length >= 16 && I[14] == 5 && I[15] === 108)
      throw new Error("Unsupported Works 3 for Mac file");
    if (I[2] == 2)
      P.Enum = ye, e(I, function(xe, ut, ir) {
        switch (ir) {
          case 0:
            P.vers = xe, xe >= 4096 && (P.qpro = !0);
            break;
          case 6:
            b = xe;
            break;
          case 204:
            xe && (fe = xe);
            break;
          case 222:
            fe = xe;
            break;
          case 15:
          case 51:
            P.qpro || (xe[1].v = xe[1].v.slice(1));
          case 13:
          case 14:
          case 16:
            ir == 14 && (xe[2] & 112) == 112 && (xe[2] & 15) > 1 && (xe[2] & 15) < 15 && (xe[1].z = P.dateNF || Se[14], P.cellDates && (xe[1].t = "d", xe[1].v = ji(xe[1].v))), P.qpro && xe[3] > oe && (R["!ref"] = be(b), ie[Q] = R, re.push(Q), R = P.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, oe = xe[3], Q = fe || "Sheet" + (oe + 1), fe = "");
            var Fr = P.dense ? (R[xe[0].r] || [])[xe[0].c] : R[Ee(xe[0])];
            if (Fr) {
              Fr.t = xe[1].t, Fr.v = xe[1].v, xe[1].z != null && (Fr.z = xe[1].z), xe[1].f != null && (Fr.f = xe[1].f);
              break;
            }
            P.dense ? (R[xe[0].r] || (R[xe[0].r] = []), R[xe[0].r][xe[0].c] = xe[1]) : R[Ee(xe[0])] = xe[1];
            break;
        }
      }, P);
    else if (I[2] == 26 || I[2] == 14)
      P.Enum = Te, I[2] == 14 && (P.qpro = !0, I.l = 0), e(I, function(xe, ut, ir) {
        switch (ir) {
          case 204:
            Q = xe;
            break;
          case 22:
            xe[1].v = xe[1].v.slice(1);
          case 23:
          case 24:
          case 25:
          case 37:
          case 39:
          case 40:
            if (xe[3] > oe && (R["!ref"] = be(b), ie[Q] = R, re.push(Q), R = P.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, oe = xe[3], Q = "Sheet" + (oe + 1)), Qe > 0 && xe[0].r >= Qe) break;
            P.dense ? (R[xe[0].r] || (R[xe[0].r] = []), R[xe[0].r][xe[0].c] = xe[1]) : R[Ee(xe[0])] = xe[1], b.e.c < xe[0].c && (b.e.c = xe[0].c), b.e.r < xe[0].r && (b.e.r = xe[0].r);
            break;
          case 27:
            xe[14e3] && (Ie[xe[14e3][0]] = xe[14e3][1]);
            break;
          case 1537:
            Ie[xe[0]] = xe[1], xe[0] == oe && (Q = xe[1]);
            break;
        }
      }, P);
    else throw new Error("Unrecognized LOTUS BOF " + I[2]);
    if (R["!ref"] = be(b), ie[fe || Q] = R, re.push(fe || Q), !Ie.length) return { SheetNames: re, Sheets: ie };
    for (var Me = {}, Je = [], Re = 0; Re < Ie.length; ++Re) ie[re[Re]] ? (Je.push(Ie[Re] || re[Re]), Me[Ie[Re]] = ie[Ie[Re]] || ie[re[Re]]) : (Je.push(Ie[Re]), Me[Ie[Re]] = { "!ref": "A1" });
    return { SheetNames: Je, Sheets: Me };
  }
  function a(I, L) {
    var P = L || {};
    if (+P.codepage >= 0 && Sr(+P.codepage), P.type == "string") throw new Error("Cannot write WK1 to JS string");
    var R = Yt(), Q = $e(I["!ref"]), fe = Array.isArray(I), oe = [];
    le(R, 0, i(1030)), le(R, 6, o(Q));
    for (var ie = Math.min(Q.e.r, 8191), re = Q.s.r; re <= ie; ++re)
      for (var Ie = pt(re), b = Q.s.c; b <= Q.e.c; ++b) {
        re === Q.s.r && (oe[b] = st(b));
        var Qe = oe[b] + Ie, Me = fe ? (I[re] || [])[b] : I[Qe];
        if (!(!Me || Me.t == "z"))
          if (Me.t == "n")
            (Me.v | 0) == Me.v && Me.v >= -32768 && Me.v <= 32767 ? le(R, 13, x(re, b, Me.v)) : le(R, 14, d(re, b, Me.v));
          else {
            var Je = Gr(Me);
            le(R, 15, u(re, b, Je.slice(0, 239)));
          }
      }
    return le(R, 1), R.end();
  }
  function n(I, L) {
    var P = L || {};
    if (+P.codepage >= 0 && Sr(+P.codepage), P.type == "string") throw new Error("Cannot write WK3 to JS string");
    var R = Yt();
    le(R, 0, s(I));
    for (var Q = 0, fe = 0; Q < I.SheetNames.length; ++Q) (I.Sheets[I.SheetNames[Q]] || {})["!ref"] && le(R, 27, H(I.SheetNames[Q], fe++));
    var oe = 0;
    for (Q = 0; Q < I.SheetNames.length; ++Q) {
      var ie = I.Sheets[I.SheetNames[Q]];
      if (!(!ie || !ie["!ref"])) {
        for (var re = $e(ie["!ref"]), Ie = Array.isArray(ie), b = [], Qe = Math.min(re.e.r, 8191), Me = re.s.r; Me <= Qe; ++Me)
          for (var Je = pt(Me), Re = re.s.c; Re <= re.e.c; ++Re) {
            Me === re.s.r && (b[Re] = st(Re));
            var xe = b[Re] + Je, ut = Ie ? (ie[Me] || [])[Re] : ie[xe];
            if (!(!ut || ut.t == "z"))
              if (ut.t == "n")
                le(R, 23, D(Me, Re, oe, ut.v));
              else {
                var ir = Gr(ut);
                le(R, 22, T(Me, Re, oe, ir.slice(0, 239)));
              }
          }
        ++oe;
      }
    }
    return le(R, 1), R.end();
  }
  function i(I) {
    var L = Z(2);
    return L.write_shift(2, I), L;
  }
  function s(I) {
    var L = Z(26);
    L.write_shift(2, 4096), L.write_shift(2, 4), L.write_shift(4, 0);
    for (var P = 0, R = 0, Q = 0, fe = 0; fe < I.SheetNames.length; ++fe) {
      var oe = I.SheetNames[fe], ie = I.Sheets[oe];
      if (!(!ie || !ie["!ref"])) {
        ++Q;
        var re = Kt(ie["!ref"]);
        P < re.e.r && (P = re.e.r), R < re.e.c && (R = re.e.c);
      }
    }
    return P > 8191 && (P = 8191), L.write_shift(2, P), L.write_shift(1, Q), L.write_shift(1, R), L.write_shift(2, 0), L.write_shift(2, 0), L.write_shift(1, 1), L.write_shift(1, 2), L.write_shift(4, 0), L.write_shift(4, 0), L;
  }
  function f(I, L, P) {
    var R = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    return L == 8 && P.qpro ? (R.s.c = I.read_shift(1), I.l++, R.s.r = I.read_shift(2), R.e.c = I.read_shift(1), I.l++, R.e.r = I.read_shift(2), R) : (R.s.c = I.read_shift(2), R.s.r = I.read_shift(2), L == 12 && P.qpro && (I.l += 2), R.e.c = I.read_shift(2), R.e.r = I.read_shift(2), L == 12 && P.qpro && (I.l += 2), R.s.c == 65535 && (R.s.c = R.e.c = R.s.r = R.e.r = 0), R);
  }
  function o(I) {
    var L = Z(8);
    return L.write_shift(2, I.s.c), L.write_shift(2, I.s.r), L.write_shift(2, I.e.c), L.write_shift(2, I.e.r), L;
  }
  function c(I, L, P) {
    var R = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
    return P.qpro && P.vers != 20768 ? (R[0].c = I.read_shift(1), R[3] = I.read_shift(1), R[0].r = I.read_shift(2), I.l += 2) : (R[2] = I.read_shift(1), R[0].c = I.read_shift(2), R[0].r = I.read_shift(2)), R;
  }
  function l(I, L, P) {
    var R = I.l + L, Q = c(I, L, P);
    if (Q[1].t = "s", P.vers == 20768) {
      I.l++;
      var fe = I.read_shift(1);
      return Q[1].v = I.read_shift(fe, "utf8"), Q;
    }
    return P.qpro && I.l++, Q[1].v = I.read_shift(R - I.l, "cstr"), Q;
  }
  function u(I, L, P) {
    var R = Z(7 + P.length);
    R.write_shift(1, 255), R.write_shift(2, L), R.write_shift(2, I), R.write_shift(1, 39);
    for (var Q = 0; Q < R.length; ++Q) {
      var fe = P.charCodeAt(Q);
      R.write_shift(1, fe >= 128 ? 95 : fe);
    }
    return R.write_shift(1, 0), R;
  }
  function h(I, L, P) {
    var R = c(I, L, P);
    return R[1].v = I.read_shift(2, "i"), R;
  }
  function x(I, L, P) {
    var R = Z(7);
    return R.write_shift(1, 255), R.write_shift(2, L), R.write_shift(2, I), R.write_shift(2, P, "i"), R;
  }
  function p(I, L, P) {
    var R = c(I, L, P);
    return R[1].v = I.read_shift(8, "f"), R;
  }
  function d(I, L, P) {
    var R = Z(13);
    return R.write_shift(1, 255), R.write_shift(2, L), R.write_shift(2, I), R.write_shift(8, P, "f"), R;
  }
  function m(I, L, P) {
    var R = I.l + L, Q = c(I, L, P);
    if (Q[1].v = I.read_shift(8, "f"), P.qpro) I.l = R;
    else {
      var fe = I.read_shift(2);
      N(I.slice(I.l, I.l + fe), Q), I.l += fe;
    }
    return Q;
  }
  function w(I, L, P) {
    var R = L & 32768;
    return L &= -32769, L = (R ? I : 0) + (L >= 8192 ? L - 16384 : L), (R ? "" : "$") + (P ? st(L) : pt(L));
  }
  var S = {
    51: ["FALSE", 0],
    52: ["TRUE", 0],
    70: ["LEN", 1],
    80: ["SUM", 69],
    81: ["AVERAGEA", 69],
    82: ["COUNTA", 69],
    83: ["MINA", 69],
    84: ["MAXA", 69],
    111: ["T", 1]
  }, v = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    // eslint-disable-line no-mixed-spaces-and-tabs
    "",
    "+",
    "-",
    "*",
    "/",
    "^",
    "=",
    "<>",
    // eslint-disable-line no-mixed-spaces-and-tabs
    "<=",
    ">=",
    "<",
    ">",
    "",
    "",
    "",
    "",
    // eslint-disable-line no-mixed-spaces-and-tabs
    "&",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
    // eslint-disable-line no-mixed-spaces-and-tabs
  ];
  function N(I, L) {
    Ct(I, 0);
    for (var P = [], R = 0, Q = "", fe = "", oe = "", ie = ""; I.l < I.length; ) {
      var re = I[I.l++];
      switch (re) {
        case 0:
          P.push(I.read_shift(8, "f"));
          break;
        case 1:
          fe = w(L[0].c, I.read_shift(2), !0), Q = w(L[0].r, I.read_shift(2), !1), P.push(fe + Q);
          break;
        case 2:
          {
            var Ie = w(L[0].c, I.read_shift(2), !0), b = w(L[0].r, I.read_shift(2), !1);
            fe = w(L[0].c, I.read_shift(2), !0), Q = w(L[0].r, I.read_shift(2), !1), P.push(Ie + b + ":" + fe + Q);
          }
          break;
        case 3:
          if (I.l < I.length) {
            console.error("WK1 premature formula end");
            return;
          }
          break;
        case 4:
          P.push("(" + P.pop() + ")");
          break;
        case 5:
          P.push(I.read_shift(2));
          break;
        case 6:
          {
            for (var Qe = ""; re = I[I.l++]; ) Qe += String.fromCharCode(re);
            P.push('"' + Qe.replace(/"/g, '""') + '"');
          }
          break;
        case 8:
          P.push("-" + P.pop());
          break;
        case 23:
          P.push("+" + P.pop());
          break;
        case 22:
          P.push("NOT(" + P.pop() + ")");
          break;
        case 20:
        case 21:
          ie = P.pop(), oe = P.pop(), P.push(["AND", "OR"][re - 20] + "(" + oe + "," + ie + ")");
          break;
        default:
          if (re < 32 && v[re])
            ie = P.pop(), oe = P.pop(), P.push(oe + v[re] + ie);
          else if (S[re]) {
            if (R = S[re][1], R == 69 && (R = I[I.l++]), R > P.length) {
              console.error("WK1 bad formula parse 0x" + re.toString(16) + ":|" + P.join("|") + "|");
              return;
            }
            var Me = P.slice(-R);
            P.length -= R, P.push(S[re][0] + "(" + Me.join(",") + ")");
          } else return re <= 7 ? console.error("WK1 invalid opcode " + re.toString(16)) : re <= 24 ? console.error("WK1 unsupported op " + re.toString(16)) : re <= 30 ? console.error("WK1 invalid opcode " + re.toString(16)) : re <= 115 ? console.error("WK1 unsupported function opcode " + re.toString(16)) : console.error("WK1 unrecognized opcode " + re.toString(16));
      }
    }
    P.length == 1 ? L[1].f = "" + P[0] : console.error("WK1 bad formula parse |" + P.join("|") + "|");
  }
  function E(I) {
    var L = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
    return L[0].r = I.read_shift(2), L[3] = I[I.l++], L[0].c = I[I.l++], L;
  }
  function O(I, L) {
    var P = E(I);
    return P[1].t = "s", P[1].v = I.read_shift(L - 4, "cstr"), P;
  }
  function T(I, L, P, R) {
    var Q = Z(6 + R.length);
    Q.write_shift(2, I), Q.write_shift(1, P), Q.write_shift(1, L), Q.write_shift(1, 39);
    for (var fe = 0; fe < R.length; ++fe) {
      var oe = R.charCodeAt(fe);
      Q.write_shift(1, oe >= 128 ? 95 : oe);
    }
    return Q.write_shift(1, 0), Q;
  }
  function U(I, L) {
    var P = E(I);
    P[1].v = I.read_shift(2);
    var R = P[1].v >> 1;
    if (P[1].v & 1)
      switch (R & 7) {
        case 0:
          R = (R >> 3) * 5e3;
          break;
        case 1:
          R = (R >> 3) * 500;
          break;
        case 2:
          R = (R >> 3) / 20;
          break;
        case 3:
          R = (R >> 3) / 200;
          break;
        case 4:
          R = (R >> 3) / 2e3;
          break;
        case 5:
          R = (R >> 3) / 2e4;
          break;
        case 6:
          R = (R >> 3) / 16;
          break;
        case 7:
          R = (R >> 3) / 64;
          break;
      }
    return P[1].v = R, P;
  }
  function C(I, L) {
    var P = E(I), R = I.read_shift(4), Q = I.read_shift(4), fe = I.read_shift(2);
    if (fe == 65535)
      return R === 0 && Q === 3221225472 ? (P[1].t = "e", P[1].v = 15) : R === 0 && Q === 3489660928 ? (P[1].t = "e", P[1].v = 42) : P[1].v = 0, P;
    var oe = fe & 32768;
    return fe = (fe & 32767) - 16446, P[1].v = (1 - oe * 2) * (Q * Math.pow(2, fe + 32) + R * Math.pow(2, fe)), P;
  }
  function D(I, L, P, R) {
    var Q = Z(14);
    if (Q.write_shift(2, I), Q.write_shift(1, P), Q.write_shift(1, L), R == 0)
      return Q.write_shift(4, 0), Q.write_shift(4, 0), Q.write_shift(2, 65535), Q;
    var fe = 0, oe = 0, ie = 0, re = 0;
    return R < 0 && (fe = 1, R = -R), oe = Math.log2(R) | 0, R /= Math.pow(2, oe - 31), re = R >>> 0, re & 2147483648 || (R /= 2, ++oe, re = R >>> 0), R -= re, re |= 2147483648, re >>>= 0, R *= Math.pow(2, 32), ie = R >>> 0, Q.write_shift(4, ie), Q.write_shift(4, re), oe += 16383 + (fe ? 32768 : 0), Q.write_shift(2, oe), Q;
  }
  function M(I, L) {
    var P = C(I);
    return I.l += L - 14, P;
  }
  function B(I, L) {
    var P = E(I), R = I.read_shift(4);
    return P[1].v = R >> 6, P;
  }
  function Y(I, L) {
    var P = E(I), R = I.read_shift(8, "f");
    return P[1].v = R, P;
  }
  function ue(I, L) {
    var P = Y(I);
    return I.l += L - 10, P;
  }
  function W(I, L) {
    return I[I.l + L - 1] == 0 ? I.read_shift(L, "cstr") : "";
  }
  function ee(I, L) {
    var P = I[I.l++];
    P > L - 1 && (P = L - 1);
    for (var R = ""; R.length < P; ) R += String.fromCharCode(I[I.l++]);
    return R;
  }
  function ae(I, L, P) {
    if (!(!P.qpro || L < 21)) {
      var R = I.read_shift(1);
      I.l += 17, I.l += 1, I.l += 2;
      var Q = I.read_shift(L - 21, "cstr");
      return [R, Q];
    }
  }
  function Le(I, L) {
    for (var P = {}, R = I.l + L; I.l < R; ) {
      var Q = I.read_shift(2);
      if (Q == 14e3) {
        for (P[Q] = [0, ""], P[Q][0] = I.read_shift(2); I[I.l]; )
          P[Q][1] += String.fromCharCode(I[I.l]), I.l++;
        I.l++;
      }
    }
    return P;
  }
  function H(I, L) {
    var P = Z(5 + I.length);
    P.write_shift(2, 14e3), P.write_shift(2, L);
    for (var R = 0; R < I.length; ++R) {
      var Q = I.charCodeAt(R);
      P[P.l++] = Q > 127 ? 95 : Q;
    }
    return P[P.l++] = 0, P;
  }
  var ye = {
    /*::[*/
    0: { n: "BOF", f: _t },
    /*::[*/
    1: { n: "EOF" },
    /*::[*/
    2: { n: "CALCMODE" },
    /*::[*/
    3: { n: "CALCORDER" },
    /*::[*/
    4: { n: "SPLIT" },
    /*::[*/
    5: { n: "SYNC" },
    /*::[*/
    6: { n: "RANGE", f },
    /*::[*/
    7: { n: "WINDOW1" },
    /*::[*/
    8: { n: "COLW1" },
    /*::[*/
    9: { n: "WINTWO" },
    /*::[*/
    10: { n: "COLW2" },
    /*::[*/
    11: { n: "NAME" },
    /*::[*/
    12: { n: "BLANK" },
    /*::[*/
    13: { n: "INTEGER", f: h },
    /*::[*/
    14: { n: "NUMBER", f: p },
    /*::[*/
    15: { n: "LABEL", f: l },
    /*::[*/
    16: { n: "FORMULA", f: m },
    /*::[*/
    24: { n: "TABLE" },
    /*::[*/
    25: { n: "ORANGE" },
    /*::[*/
    26: { n: "PRANGE" },
    /*::[*/
    27: { n: "SRANGE" },
    /*::[*/
    28: { n: "FRANGE" },
    /*::[*/
    29: { n: "KRANGE1" },
    /*::[*/
    32: { n: "HRANGE" },
    /*::[*/
    35: { n: "KRANGE2" },
    /*::[*/
    36: { n: "PROTEC" },
    /*::[*/
    37: { n: "FOOTER" },
    /*::[*/
    38: { n: "HEADER" },
    /*::[*/
    39: { n: "SETUP" },
    /*::[*/
    40: { n: "MARGINS" },
    /*::[*/
    41: { n: "LABELFMT" },
    /*::[*/
    42: { n: "TITLES" },
    /*::[*/
    43: { n: "SHEETJS" },
    /*::[*/
    45: { n: "GRAPH" },
    /*::[*/
    46: { n: "NGRAPH" },
    /*::[*/
    47: { n: "CALCCOUNT" },
    /*::[*/
    48: { n: "UNFORMATTED" },
    /*::[*/
    49: { n: "CURSORW12" },
    /*::[*/
    50: { n: "WINDOW" },
    /*::[*/
    51: { n: "STRING", f: l },
    /*::[*/
    55: { n: "PASSWORD" },
    /*::[*/
    56: { n: "LOCKED" },
    /*::[*/
    60: { n: "QUERY" },
    /*::[*/
    61: { n: "QUERYNAME" },
    /*::[*/
    62: { n: "PRINT" },
    /*::[*/
    63: { n: "PRINTNAME" },
    /*::[*/
    64: { n: "GRAPH2" },
    /*::[*/
    65: { n: "GRAPHNAME" },
    /*::[*/
    66: { n: "ZOOM" },
    /*::[*/
    67: { n: "SYMSPLIT" },
    /*::[*/
    68: { n: "NSROWS" },
    /*::[*/
    69: { n: "NSCOLS" },
    /*::[*/
    70: { n: "RULER" },
    /*::[*/
    71: { n: "NNAME" },
    /*::[*/
    72: { n: "ACOMM" },
    /*::[*/
    73: { n: "AMACRO" },
    /*::[*/
    74: { n: "PARSE" },
    /*::[*/
    102: { n: "PRANGES??" },
    /*::[*/
    103: { n: "RRANGES??" },
    /*::[*/
    104: { n: "FNAME??" },
    /*::[*/
    105: { n: "MRANGES??" },
    /*::[*/
    204: { n: "SHEETNAMECS", f: W },
    /*::[*/
    222: { n: "SHEETNAMELP", f: ee },
    /*::[*/
    65535: { n: "" }
  }, Te = {
    /*::[*/
    0: { n: "BOF" },
    /*::[*/
    1: { n: "EOF" },
    /*::[*/
    2: { n: "PASSWORD" },
    /*::[*/
    3: { n: "CALCSET" },
    /*::[*/
    4: { n: "WINDOWSET" },
    /*::[*/
    5: { n: "SHEETCELLPTR" },
    /*::[*/
    6: { n: "SHEETLAYOUT" },
    /*::[*/
    7: { n: "COLUMNWIDTH" },
    /*::[*/
    8: { n: "HIDDENCOLUMN" },
    /*::[*/
    9: { n: "USERRANGE" },
    /*::[*/
    10: { n: "SYSTEMRANGE" },
    /*::[*/
    11: { n: "ZEROFORCE" },
    /*::[*/
    12: { n: "SORTKEYDIR" },
    /*::[*/
    13: { n: "FILESEAL" },
    /*::[*/
    14: { n: "DATAFILLNUMS" },
    /*::[*/
    15: { n: "PRINTMAIN" },
    /*::[*/
    16: { n: "PRINTSTRING" },
    /*::[*/
    17: { n: "GRAPHMAIN" },
    /*::[*/
    18: { n: "GRAPHSTRING" },
    /*::[*/
    19: { n: "??" },
    /*::[*/
    20: { n: "ERRCELL" },
    /*::[*/
    21: { n: "NACELL" },
    /*::[*/
    22: { n: "LABEL16", f: O },
    /*::[*/
    23: { n: "NUMBER17", f: C },
    /*::[*/
    24: { n: "NUMBER18", f: U },
    /*::[*/
    25: { n: "FORMULA19", f: M },
    /*::[*/
    26: { n: "FORMULA1A" },
    /*::[*/
    27: { n: "XFORMAT", f: Le },
    /*::[*/
    28: { n: "DTLABELMISC" },
    /*::[*/
    29: { n: "DTLABELCELL" },
    /*::[*/
    30: { n: "GRAPHWINDOW" },
    /*::[*/
    31: { n: "CPA" },
    /*::[*/
    32: { n: "LPLAUTO" },
    /*::[*/
    33: { n: "QUERY" },
    /*::[*/
    34: { n: "HIDDENSHEET" },
    /*::[*/
    35: { n: "??" },
    /*::[*/
    37: { n: "NUMBER25", f: B },
    /*::[*/
    38: { n: "??" },
    /*::[*/
    39: { n: "NUMBER27", f: Y },
    /*::[*/
    40: { n: "FORMULA28", f: ue },
    /*::[*/
    142: { n: "??" },
    /*::[*/
    147: { n: "??" },
    /*::[*/
    150: { n: "??" },
    /*::[*/
    151: { n: "??" },
    /*::[*/
    152: { n: "??" },
    /*::[*/
    153: { n: "??" },
    /*::[*/
    154: { n: "??" },
    /*::[*/
    155: { n: "??" },
    /*::[*/
    156: { n: "??" },
    /*::[*/
    163: { n: "??" },
    /*::[*/
    174: { n: "??" },
    /*::[*/
    175: { n: "??" },
    /*::[*/
    176: { n: "??" },
    /*::[*/
    177: { n: "??" },
    /*::[*/
    184: { n: "??" },
    /*::[*/
    185: { n: "??" },
    /*::[*/
    186: { n: "??" },
    /*::[*/
    187: { n: "??" },
    /*::[*/
    188: { n: "??" },
    /*::[*/
    195: { n: "??" },
    /*::[*/
    201: { n: "??" },
    /*::[*/
    204: { n: "SHEETNAMECS", f: W },
    /*::[*/
    205: { n: "??" },
    /*::[*/
    206: { n: "??" },
    /*::[*/
    207: { n: "??" },
    /*::[*/
    208: { n: "??" },
    /*::[*/
    256: { n: "??" },
    /*::[*/
    259: { n: "??" },
    /*::[*/
    260: { n: "??" },
    /*::[*/
    261: { n: "??" },
    /*::[*/
    262: { n: "??" },
    /*::[*/
    263: { n: "??" },
    /*::[*/
    265: { n: "??" },
    /*::[*/
    266: { n: "??" },
    /*::[*/
    267: { n: "??" },
    /*::[*/
    268: { n: "??" },
    /*::[*/
    270: { n: "??" },
    /*::[*/
    271: { n: "??" },
    /*::[*/
    384: { n: "??" },
    /*::[*/
    389: { n: "??" },
    /*::[*/
    390: { n: "??" },
    /*::[*/
    393: { n: "??" },
    /*::[*/
    396: { n: "??" },
    /*::[*/
    512: { n: "??" },
    /*::[*/
    514: { n: "??" },
    /*::[*/
    513: { n: "??" },
    /*::[*/
    516: { n: "??" },
    /*::[*/
    517: { n: "??" },
    /*::[*/
    640: { n: "??" },
    /*::[*/
    641: { n: "??" },
    /*::[*/
    642: { n: "??" },
    /*::[*/
    643: { n: "??" },
    /*::[*/
    644: { n: "??" },
    /*::[*/
    645: { n: "??" },
    /*::[*/
    646: { n: "??" },
    /*::[*/
    647: { n: "??" },
    /*::[*/
    648: { n: "??" },
    /*::[*/
    658: { n: "??" },
    /*::[*/
    659: { n: "??" },
    /*::[*/
    660: { n: "??" },
    /*::[*/
    661: { n: "??" },
    /*::[*/
    662: { n: "??" },
    /*::[*/
    665: { n: "??" },
    /*::[*/
    666: { n: "??" },
    /*::[*/
    768: { n: "??" },
    /*::[*/
    772: { n: "??" },
    /*::[*/
    1537: { n: "SHEETINFOQP", f: ae },
    /*::[*/
    1600: { n: "??" },
    /*::[*/
    1602: { n: "??" },
    /*::[*/
    1793: { n: "??" },
    /*::[*/
    1794: { n: "??" },
    /*::[*/
    1795: { n: "??" },
    /*::[*/
    1796: { n: "??" },
    /*::[*/
    1920: { n: "??" },
    /*::[*/
    2048: { n: "??" },
    /*::[*/
    2049: { n: "??" },
    /*::[*/
    2052: { n: "??" },
    /*::[*/
    2688: { n: "??" },
    /*::[*/
    10998: { n: "??" },
    /*::[*/
    12849: { n: "??" },
    /*::[*/
    28233: { n: "??" },
    /*::[*/
    28484: { n: "??" },
    /*::[*/
    65535: { n: "" }
  };
  return {
    sheet_to_wk1: a,
    book_to_wk3: n,
    to_workbook: r
  };
}();
function gx(e) {
  var r = {}, t = e.match($t), a = 0, n = !1;
  if (t) for (; a != t.length; ++a) {
    var i = ke(t[a]);
    switch (i[0].replace(/\w*:/g, "")) {
      case "<condense":
        break;
      case "<extend":
        break;
      case "<shadow":
        if (!i.val) break;
      case "<shadow>":
      case "<shadow/>":
        r.shadow = 1;
        break;
      case "</shadow>":
        break;
      case "<charset":
        if (i.val == "1") break;
        r.cp = Ms[parseInt(i.val, 10)];
        break;
      case "<outline":
        if (!i.val) break;
      case "<outline>":
      case "<outline/>":
        r.outline = 1;
        break;
      case "</outline>":
        break;
      case "<rFont":
        r.name = i.val;
        break;
      case "<sz":
        r.sz = i.val;
        break;
      case "<strike":
        if (!i.val) break;
      case "<strike>":
      case "<strike/>":
        r.strike = 1;
        break;
      case "</strike>":
        break;
      case "<u":
        if (!i.val) break;
        switch (i.val) {
          case "double":
            r.uval = "double";
            break;
          case "singleAccounting":
            r.uval = "single-accounting";
            break;
          case "doubleAccounting":
            r.uval = "double-accounting";
            break;
        }
      case "<u>":
      case "<u/>":
        r.u = 1;
        break;
      case "</u>":
        break;
      case "<b":
        if (i.val == "0") break;
      case "<b>":
      case "<b/>":
        r.b = 1;
        break;
      case "</b>":
        break;
      case "<i":
        if (i.val == "0") break;
      case "<i>":
      case "<i/>":
        r.i = 1;
        break;
      case "</i>":
        break;
      case "<color":
        i.rgb && (r.color = i.rgb.slice(2, 8));
        break;
      case "<color>":
      case "<color/>":
      case "</color>":
        break;
      case "<family":
        r.family = i.val;
        break;
      case "<family>":
      case "<family/>":
      case "</family>":
        break;
      case "<vertAlign":
        r.valign = i.val;
        break;
      case "<vertAlign>":
      case "<vertAlign/>":
      case "</vertAlign>":
        break;
      case "<scheme":
        break;
      case "<scheme>":
      case "<scheme/>":
      case "</scheme>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        n = !0;
        break;
      case "</ext>":
        n = !1;
        break;
      default:
        if (i[0].charCodeAt(1) !== 47 && !n) throw new Error("Unrecognized rich format " + i[0]);
    }
  }
  return r;
}
var vx = /* @__PURE__ */ function() {
  var e = Wn("t"), r = Wn("rPr");
  function t(i) {
    var s = i.match(e);
    if (!s) return { t: "s", v: "" };
    var f = { t: "s", v: We(s[1]) }, o = i.match(r);
    return o && (f.s = gx(o[1])), f;
  }
  var a = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
  return function(s) {
    return s.replace(a, "").split(n).map(t).filter(function(f) {
      return f.v;
    });
  };
}(), wx = /* @__PURE__ */ function() {
  var r = /(\r\n|\n)/g;
  function t(n, i, s) {
    var f = [];
    n.u && f.push("text-decoration: underline;"), n.uval && f.push("text-underline-style:" + n.uval + ";"), n.sz && f.push("font-size:" + n.sz + "pt;"), n.outline && f.push("text-effect: outline;"), n.shadow && f.push("text-shadow: auto;"), i.push('<span style="' + f.join("") + '">'), n.b && (i.push("<b>"), s.push("</b>")), n.i && (i.push("<i>"), s.push("</i>")), n.strike && (i.push("<s>"), s.push("</s>"));
    var o = n.valign || "";
    return o == "superscript" || o == "super" ? o = "sup" : o == "subscript" && (o = "sub"), o != "" && (i.push("<" + o + ">"), s.push("</" + o + ">")), s.push("</span>"), n;
  }
  function a(n) {
    var i = [[], n.v, []];
    return n.v ? (n.s && t(n.s, i[0], i[2]), i[0].join("") + i[1].replace(r, "<br/>") + i[2].join("")) : "";
  }
  return function(i) {
    return i.map(a).join("");
  };
}(), _x = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, yx = /<(?:\w+:)?r>/, Sx = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function o0(e, r) {
  var t = r ? r.cellHTML : !0, a = {};
  return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (a.t = We(Ke(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), a.r = Ke(e), t && (a.h = Ys(a.t))) : (
    /*y = */
    e.match(yx) && (a.r = Ke(e), a.t = We(Ke((e.replace(Sx, "").match(_x) || []).join("").replace($t, ""))), t && (a.h = wx(vx(a.r))))
  ), a) : { t: "" };
}
var Ex = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, kx = /<(?:\w+:)?(?:si|sstItem)>/g, Tx = /<\/(?:\w+:)?(?:si|sstItem)>/;
function Ax(e, r) {
  var t = [], a = "";
  if (!e) return t;
  var n = e.match(Ex);
  if (n) {
    a = n[2].replace(kx, "").split(Tx);
    for (var i = 0; i != a.length; ++i) {
      var s = o0(a[i].trim(), r);
      s != null && (t[t.length] = s);
    }
    n = ke(n[1]), t.Count = n.count, t.Unique = n.uniqueCount;
  }
  return t;
}
var Fx = /^\s|\s$|[\t\n\r]/;
function Dc(e, r) {
  if (!r.bookSST) return "";
  var t = [mt];
  t[t.length] = ce("sst", null, {
    xmlns: Da[0],
    count: e.Count,
    uniqueCount: e.Unique
  });
  for (var a = 0; a != e.length; ++a)
    if (e[a] != null) {
      var n = e[a], i = "<si>";
      n.r ? i += n.r : (i += "<t", n.t || (n.t = ""), n.t.match(Fx) && (i += ' xml:space="preserve"'), i += ">" + Xe(n.t) + "</t>"), i += "</si>", t[t.length] = i;
    }
  return t.length > 2 && (t[t.length] = "</sst>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function bx(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function Cx(e, r) {
  var t = [], a = !1;
  return Kr(e, function(i, s, f) {
    switch (f) {
      case 159:
        t.Count = i[0], t.Unique = i[1];
        break;
      case 19:
        t.push(i);
        break;
      case 160:
        return !0;
      case 35:
        a = !0;
        break;
      case 36:
        a = !1;
        break;
      default:
        if (s.T, !a || r.WTF) throw new Error("Unexpected record 0x" + f.toString(16));
    }
  }), t;
}
function Ix(e, r) {
  return r || (r = Z(8)), r.write_shift(4, e.Count), r.write_shift(4, e.Unique), r;
}
var Ox = $h;
function Nx(e) {
  var r = Yt();
  te(r, 159, Ix(e));
  for (var t = 0; t < e.length; ++t) te(r, 19, Ox(e[t]));
  return te(
    r,
    160
    /* BrtEndSst */
  ), r.end();
}
function Pc(e) {
  for (var r = [], t = e.split(""), a = 0; a < t.length; ++a) r[a] = t[a].charCodeAt(0);
  return r;
}
function zr(e, r) {
  var t = {};
  return t.Major = e.read_shift(2), t.Minor = e.read_shift(2), r >= 4 && (e.l += r - 4), t;
}
function Bx(e) {
  var r = {};
  return r.id = e.read_shift(0, "lpp4"), r.R = zr(e, 4), r.U = zr(e, 4), r.W = zr(e, 4), r;
}
function Dx(e) {
  for (var r = e.read_shift(4), t = e.l + r - 4, a = {}, n = e.read_shift(4), i = []; n-- > 0; ) i.push({ t: e.read_shift(4), v: e.read_shift(0, "lpp4") });
  if (a.name = e.read_shift(0, "lpp4"), a.comps = i, e.l != t) throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + t);
  return a;
}
function Px(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(Dx(e));
  return r;
}
function Rx(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(e.read_shift(0, "lpp4"));
  return r;
}
function Lx(e) {
  var r = {};
  return e.read_shift(4), e.l += 4, r.id = e.read_shift(0, "lpp4"), r.name = e.read_shift(0, "lpp4"), r.R = zr(e, 4), r.U = zr(e, 4), r.W = zr(e, 4), r;
}
function Mx(e) {
  var r = Lx(e);
  if (r.ename = e.read_shift(0, "8lpp4"), r.blksz = e.read_shift(4), r.cmode = e.read_shift(4), e.read_shift(4) != 4) throw new Error("Bad !Primary record");
  return r;
}
function Rc(e, r) {
  var t = e.l + r, a = {};
  a.Flags = e.read_shift(4) & 63, e.l += 4, a.AlgID = e.read_shift(4);
  var n = !1;
  switch (a.AlgID) {
    case 26126:
    case 26127:
    case 26128:
      n = a.Flags == 36;
      break;
    case 26625:
      n = a.Flags == 4;
      break;
    case 0:
      n = a.Flags == 16 || a.Flags == 4 || a.Flags == 36;
      break;
    default:
      throw "Unrecognized encryption algorithm: " + a.AlgID;
  }
  if (!n) throw new Error("Encryption Flags/AlgID mismatch");
  return a.AlgIDHash = e.read_shift(4), a.KeySize = e.read_shift(4), a.ProviderType = e.read_shift(4), e.l += 8, a.CSPName = e.read_shift(t - e.l >> 1, "utf16le"), e.l = t, a;
}
function Lc(e, r) {
  var t = {}, a = e.l + r;
  return e.l += 4, t.Salt = e.slice(e.l, e.l + 16), e.l += 16, t.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), t.VerifierHash = e.slice(e.l, a), e.l = a, t;
}
function Ux(e) {
  var r = zr(e);
  switch (r.Minor) {
    case 2:
      return [r.Minor, Wx(e)];
    case 3:
      return [r.Minor, $x()];
    case 4:
      return [r.Minor, Hx(e)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + r.Minor);
}
function Wx(e) {
  var r = e.read_shift(4);
  if ((r & 63) != 36) throw new Error("EncryptionInfo mismatch");
  var t = e.read_shift(4), a = Rc(e, t), n = Lc(e, e.length - e.l);
  return { t: "Std", h: a, v: n };
}
function $x() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function Hx(e) {
  var r = ["saltSize", "blockSize", "keyBits", "hashSize", "cipherAlgorithm", "cipherChaining", "hashAlgorithm", "saltValue"];
  e.l += 4;
  var t = e.read_shift(e.length - e.l, "utf8"), a = {};
  return t.replace($t, function(i) {
    var s = ke(i);
    switch (Br(s[0])) {
      case "<?xml":
        break;
      case "<encryption":
      case "</encryption>":
        break;
      case "<keyData":
        r.forEach(function(f) {
          a[f] = s[f];
        });
        break;
      case "<dataIntegrity":
        a.encryptedHmacKey = s.encryptedHmacKey, a.encryptedHmacValue = s.encryptedHmacValue;
        break;
      case "<keyEncryptors>":
      case "<keyEncryptors":
        a.encs = [];
        break;
      case "</keyEncryptors>":
        break;
      case "<keyEncryptor":
        a.uri = s.uri;
        break;
      case "</keyEncryptor>":
        break;
      case "<encryptedKey":
        a.encs.push(s);
        break;
      default:
        throw s[0];
    }
  }), a;
}
function Vx(e, r) {
  var t = {}, a = t.EncryptionVersionInfo = zr(e, 4);
  if (r -= 4, a.Minor != 2) throw new Error("unrecognized minor version code: " + a.Minor);
  if (a.Major > 4 || a.Major < 2) throw new Error("unrecognized major version code: " + a.Major);
  t.Flags = e.read_shift(4), r -= 4;
  var n = e.read_shift(4);
  return r -= 4, t.EncryptionHeader = Rc(e, n), r -= n, t.EncryptionVerifier = Lc(e, r), t;
}
function zx(e) {
  var r = {}, t = r.EncryptionVersionInfo = zr(e, 4);
  if (t.Major != 1 || t.Minor != 1) throw "unrecognized version code " + t.Major + " : " + t.Minor;
  return r.Salt = e.read_shift(16), r.EncryptedVerifier = e.read_shift(16), r.EncryptedVerifierHash = e.read_shift(16), r;
}
function c0(e) {
  var r = 0, t, a = Pc(e), n = a.length + 1, i, s, f, o, c;
  for (t = ia(n), t[0] = a.length, i = 1; i != n; ++i) t[i] = a[i - 1];
  for (i = n - 1; i >= 0; --i)
    s = t[i], f = r & 16384 ? 1 : 0, o = r << 1 & 32767, c = f | o, r = c ^ s;
  return r ^ 52811;
}
var Mc = /* @__PURE__ */ function() {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0], r = [57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287, 34041, 10252, 43370, 20163], t = [44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267, 50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885, 1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821, 43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791, 40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592, 63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697, 3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388, 60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251, 34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516, 33032, 4657, 9314, 18628], a = function(s) {
    return (s / 2 | s * 128) & 255;
  }, n = function(s, f) {
    return a(s ^ f);
  }, i = function(s) {
    for (var f = r[s.length - 1], o = 104, c = s.length - 1; c >= 0; --c)
      for (var l = s[c], u = 0; u != 7; ++u)
        l & 64 && (f ^= t[o]), l *= 2, --o;
    return f;
  };
  return function(s) {
    for (var f = Pc(s), o = i(f), c = f.length, l = ia(16), u = 0; u != 16; ++u) l[u] = 0;
    var h, x, p;
    for ((c & 1) === 1 && (h = o >> 8, l[c] = n(e[0], h), --c, h = o & 255, x = f[f.length - 1], l[c] = n(x, h)); c > 0; )
      --c, h = o >> 8, l[c] = n(f[c], h), --c, h = o & 255, l[c] = n(f[c], h);
    for (c = 15, p = 15 - f.length; p > 0; )
      h = o >> 8, l[c] = n(e[p], h), --c, --p, h = o & 255, l[c] = n(f[c], h), --c, --p;
    return l;
  };
}(), jx = function(e, r, t, a, n) {
  n || (n = r), a || (a = Mc(e));
  var i, s;
  for (i = 0; i != r.length; ++i)
    s = r[i], s ^= a[t], s = (s >> 5 | s << 3) & 255, n[i] = s, ++t;
  return [n, t, a];
}, Gx = function(e) {
  var r = 0, t = Mc(e);
  return function(a) {
    var n = jx("", a, r, t);
    return r = n[1], n[0];
  };
};
function Xx(e, r, t, a) {
  var n = { key: _t(e), verificationBytes: _t(e) };
  return t.password && (n.verifier = c0(t.password)), a.valid = n.verificationBytes === n.verifier, a.valid && (a.insitu = Gx(t.password)), n;
}
function Yx(e, r, t) {
  var a = t || {};
  return a.Info = e.read_shift(2), e.l -= 2, a.Info === 1 ? a.Data = zx(e) : a.Data = Vx(e, r), a;
}
function Kx(e, r, t) {
  var a = { Type: t.biff >= 8 ? e.read_shift(2) : 0 };
  return a.Type ? Yx(e, r - 2, a) : Xx(e, t.biff >= 8 ? r : r - 2, t, a), a;
}
var Uc = /* @__PURE__ */ function() {
  function e(n, i) {
    switch (i.type) {
      case "base64":
        return r(rr(n), i);
      case "binary":
        return r(n, i);
      case "buffer":
        return r(Oe && Buffer.isBuffer(n) ? n.toString("binary") : ua(n), i);
      case "array":
        return r(ba(n), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function r(n, i) {
    var s = i || {}, f = s.dense ? [] : {}, o = n.match(/\\trowd.*?\\row\b/g);
    if (!o.length) throw new Error("RTF missing table");
    var c = { s: { c: 0, r: 0 }, e: { c: 0, r: o.length - 1 } };
    return o.forEach(function(l, u) {
      Array.isArray(f) && (f[u] = []);
      for (var h = /\\\w+\b/g, x = 0, p, d = -1; p = h.exec(l); ) {
        switch (p[0]) {
          case "\\cell":
            var m = l.slice(x, h.lastIndex - p[0].length);
            if (m[0] == " " && (m = m.slice(1)), ++d, m.length) {
              var w = { v: m, t: "s" };
              Array.isArray(f) ? f[u][d] = w : f[Ee({ r: u, c: d })] = w;
            }
            break;
        }
        x = h.lastIndex;
      }
      d > c.e.c && (c.e.c = d);
    }), f["!ref"] = be(c), f;
  }
  function t(n, i) {
    return ha(e(n, i), i);
  }
  function a(n) {
    for (var i = ["{\\rtf1\\ansi"], s = $e(n["!ref"]), f, o = Array.isArray(n), c = s.s.r; c <= s.e.r; ++c) {
      i.push("\\trowd\\trautofit1");
      for (var l = s.s.c; l <= s.e.c; ++l) i.push("\\cellx" + (l + 1));
      for (i.push("\\pard\\intbl"), l = s.s.c; l <= s.e.c; ++l) {
        var u = Ee({ r: c, c: l });
        f = o ? (n[c] || [])[l] : n[u], !(!f || f.v == null && (!f.f || f.F)) && (i.push(" " + (f.w || (Gr(f), f.w))), i.push("\\cell"));
      }
      i.push("\\pard\\intbl\\row");
    }
    return i.join("") + "}";
  }
  return {
    to_workbook: t,
    to_sheet: e,
    from_sheet: a
  };
}();
function Jx(e) {
  var r = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [parseInt(r.slice(0, 2), 16), parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16)];
}
function zn(e) {
  for (var r = 0, t = 1; r != 3; ++r) t = t * 256 + (e[r] > 255 ? 255 : e[r] < 0 ? 0 : e[r]);
  return t.toString(16).toUpperCase().slice(1);
}
function Zx(e) {
  var r = e[0] / 255, t = e[1] / 255, a = e[2] / 255, n = Math.max(r, t, a), i = Math.min(r, t, a), s = n - i;
  if (s === 0) return [0, 0, r];
  var f = 0, o = 0, c = n + i;
  switch (o = s / (c > 1 ? 2 - c : c), n) {
    case r:
      f = ((t - a) / s + 6) % 6;
      break;
    case t:
      f = (a - r) / s + 2;
      break;
    case a:
      f = (r - t) / s + 4;
      break;
  }
  return [f / 6, o, c / 2];
}
function qx(e) {
  var r = e[0], t = e[1], a = e[2], n = t * 2 * (a < 0.5 ? a : 1 - a), i = a - n / 2, s = [i, i, i], f = 6 * r, o;
  if (t !== 0) switch (f | 0) {
    case 0:
    case 6:
      o = n * f, s[0] += n, s[1] += o;
      break;
    case 1:
      o = n * (2 - f), s[0] += o, s[1] += n;
      break;
    case 2:
      o = n * (f - 2), s[1] += n, s[2] += o;
      break;
    case 3:
      o = n * (4 - f), s[1] += o, s[2] += n;
      break;
    case 4:
      o = n * (f - 4), s[2] += n, s[0] += o;
      break;
    case 5:
      o = n * (6 - f), s[2] += o, s[0] += n;
      break;
  }
  for (var c = 0; c != 3; ++c) s[c] = Math.round(s[c] * 255);
  return s;
}
function Pi(e, r) {
  if (r === 0) return e;
  var t = Zx(Jx(e));
  return r < 0 ? t[2] = t[2] * (1 + r) : t[2] = 1 - (1 - t[2]) * (1 - r), zn(qx(t));
}
var Wc = 6, Qx = 15, ep = 1, Rt = Wc;
function jn(e) {
  return Math.floor((e + Math.round(128 / Rt) / 256) * Rt);
}
function Gn(e) {
  return Math.floor((e - 5) / Rt * 100 + 0.5) / 100;
}
function Ri(e) {
  return Math.round((e * Rt + 5) / Rt * 256) / 256;
}
function os(e) {
  return Ri(Gn(jn(e)));
}
function l0(e) {
  var r = Math.abs(e - os(e)), t = Rt;
  if (r > 5e-3) for (Rt = ep; Rt < Qx; ++Rt) Math.abs(e - os(e)) <= r && (r = Math.abs(e - os(e)), t = Rt);
  Rt = t;
}
function sa(e) {
  e.width ? (e.wpx = jn(e.width), e.wch = Gn(e.wpx), e.MDW = Rt) : e.wpx ? (e.wch = Gn(e.wpx), e.width = Ri(e.wch), e.MDW = Rt) : typeof e.wch == "number" && (e.width = Ri(e.wch), e.wpx = jn(e.width), e.MDW = Rt), e.customWidth && delete e.customWidth;
}
var tp = 96, $c = tp;
function Xn(e) {
  return e * 96 / $c;
}
function an(e) {
  return e * $c / 96;
}
var rp = {
  None: "none",
  Solid: "solid",
  Gray50: "mediumGray",
  Gray75: "darkGray",
  Gray25: "lightGray",
  HorzStripe: "darkHorizontal",
  VertStripe: "darkVertical",
  ReverseDiagStripe: "darkDown",
  DiagStripe: "darkUp",
  DiagCross: "darkGrid",
  ThickDiagCross: "darkTrellis",
  ThinHorzStripe: "lightHorizontal",
  ThinVertStripe: "lightVertical",
  ThinReverseDiagStripe: "lightDown",
  ThinHorzCross: "lightGrid"
};
function ap(e, r, t, a) {
  r.Borders = [];
  var n = {}, i = !1;
  (e[0].match($t) || []).forEach(function(s) {
    var f = ke(s);
    switch (Br(f[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        n = /*::(*/
        {}, f.diagonalUp && (n.diagonalUp = et(f.diagonalUp)), f.diagonalDown && (n.diagonalDown = et(f.diagonalDown)), r.Borders.push(n);
        break;
      case "</border>":
        break;
      case "<left/>":
        break;
      case "<left":
      case "<left>":
        break;
      case "</left>":
        break;
      case "<right/>":
        break;
      case "<right":
      case "<right>":
        break;
      case "</right>":
        break;
      case "<top/>":
        break;
      case "<top":
      case "<top>":
        break;
      case "</top>":
        break;
      case "<bottom/>":
        break;
      case "<bottom":
      case "<bottom>":
        break;
      case "</bottom>":
        break;
      case "<diagonal":
      case "<diagonal>":
      case "<diagonal/>":
        break;
      case "</diagonal>":
        break;
      case "<horizontal":
      case "<horizontal>":
      case "<horizontal/>":
        break;
      case "</horizontal>":
        break;
      case "<vertical":
      case "<vertical>":
      case "<vertical/>":
        break;
      case "</vertical>":
        break;
      case "<start":
      case "<start>":
      case "<start/>":
        break;
      case "</start>":
        break;
      case "<end":
      case "<end>":
      case "<end/>":
        break;
      case "</end>":
        break;
      case "<color":
      case "<color>":
        break;
      case "<color/>":
      case "</color>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        i = !0;
        break;
      case "</ext>":
        i = !1;
        break;
      default:
        if (a && a.WTF && !i)
          throw new Error("unrecognized " + f[0] + " in borders");
    }
  });
}
function np(e, r, t, a) {
  r.Fills = [];
  var n = {}, i = !1;
  (e[0].match($t) || []).forEach(function(s) {
    var f = ke(s);
    switch (Br(f[0])) {
      case "<fills":
      case "<fills>":
      case "</fills>":
        break;
      case "<fill>":
      case "<fill":
      case "<fill/>":
        n = {}, r.Fills.push(n);
        break;
      case "</fill>":
        break;
      case "<gradientFill>":
        break;
      case "<gradientFill":
      case "</gradientFill>":
        r.Fills.push(n), n = {};
        break;
      case "<patternFill":
      case "<patternFill>":
        f.patternType && (n.patternType = f.patternType);
        break;
      case "<patternFill/>":
      case "</patternFill>":
        break;
      case "<bgColor":
        n.bgColor || (n.bgColor = {}), f.indexed && (n.bgColor.indexed = parseInt(f.indexed, 10)), f.theme && (n.bgColor.theme = parseInt(f.theme, 10)), f.tint && (n.bgColor.tint = parseFloat(f.tint)), f.rgb && (n.bgColor.rgb = f.rgb.slice(-6));
        break;
      case "<bgColor/>":
      case "</bgColor>":
        break;
      case "<fgColor":
        n.fgColor || (n.fgColor = {}), f.theme && (n.fgColor.theme = parseInt(f.theme, 10)), f.tint && (n.fgColor.tint = parseFloat(f.tint)), f.rgb != null && (n.fgColor.rgb = f.rgb.slice(-6));
        break;
      case "<fgColor/>":
      case "</fgColor>":
        break;
      case "<stop":
      case "<stop/>":
        break;
      case "</stop>":
        break;
      case "<color":
      case "<color/>":
        break;
      case "</color>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        i = !0;
        break;
      case "</ext>":
        i = !1;
        break;
      default:
        if (a && a.WTF && !i)
          throw new Error("unrecognized " + f[0] + " in fills");
    }
  });
}
function ip(e, r, t, a) {
  r.Fonts = [];
  var n = {}, i = !1;
  (e[0].match($t) || []).forEach(function(s) {
    var f = ke(s);
    switch (Br(f[0])) {
      case "<fonts":
      case "<fonts>":
      case "</fonts>":
        break;
      case "<font":
      case "<font>":
        break;
      case "</font>":
      case "<font/>":
        r.Fonts.push(n), n = {};
        break;
      case "<name":
        f.val && (n.name = Ke(f.val));
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        n.bold = f.val ? et(f.val) : 1;
        break;
      case "<b/>":
        n.bold = 1;
        break;
      case "<i":
        n.italic = f.val ? et(f.val) : 1;
        break;
      case "<i/>":
        n.italic = 1;
        break;
      case "<u":
        switch (f.val) {
          case "none":
            n.underline = 0;
            break;
          case "single":
            n.underline = 1;
            break;
          case "double":
            n.underline = 2;
            break;
          case "singleAccounting":
            n.underline = 33;
            break;
          case "doubleAccounting":
            n.underline = 34;
            break;
        }
        break;
      case "<u/>":
        n.underline = 1;
        break;
      case "<strike":
        n.strike = f.val ? et(f.val) : 1;
        break;
      case "<strike/>":
        n.strike = 1;
        break;
      case "<outline":
        n.outline = f.val ? et(f.val) : 1;
        break;
      case "<outline/>":
        n.outline = 1;
        break;
      case "<shadow":
        n.shadow = f.val ? et(f.val) : 1;
        break;
      case "<shadow/>":
        n.shadow = 1;
        break;
      case "<condense":
        n.condense = f.val ? et(f.val) : 1;
        break;
      case "<condense/>":
        n.condense = 1;
        break;
      case "<extend":
        n.extend = f.val ? et(f.val) : 1;
        break;
      case "<extend/>":
        n.extend = 1;
        break;
      case "<sz":
        f.val && (n.sz = +f.val);
        break;
      case "<sz/>":
      case "</sz>":
        break;
      case "<vertAlign":
        f.val && (n.vertAlign = f.val);
        break;
      case "<vertAlign/>":
      case "</vertAlign>":
        break;
      case "<family":
        f.val && (n.family = parseInt(f.val, 10));
        break;
      case "<family/>":
      case "</family>":
        break;
      case "<scheme":
        f.val && (n.scheme = f.val);
        break;
      case "<scheme/>":
      case "</scheme>":
        break;
      case "<charset":
        if (f.val == "1") break;
        f.codepage = Ms[parseInt(f.val, 10)];
        break;
      case "<color":
        if (n.color || (n.color = {}), f.auto && (n.color.auto = et(f.auto)), f.rgb) n.color.rgb = f.rgb.slice(-6);
        else if (f.indexed) {
          n.color.index = parseInt(f.indexed, 10);
          var o = Ea[n.color.index];
          n.color.index == 81 && (o = Ea[1]), o || (o = Ea[1]), n.color.rgb = o[0].toString(16) + o[1].toString(16) + o[2].toString(16);
        } else f.theme && (n.color.theme = parseInt(f.theme, 10), f.tint && (n.color.tint = parseFloat(f.tint)), f.theme && t.themeElements && t.themeElements.clrScheme && (n.color.rgb = Pi(t.themeElements.clrScheme[n.color.theme].rgb, n.color.tint || 0)));
        break;
      case "<color/>":
      case "</color>":
        break;
      case "<AlternateContent":
        i = !0;
        break;
      case "</AlternateContent>":
        i = !1;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        i = !0;
        break;
      case "</ext>":
        i = !1;
        break;
      default:
        if (a && a.WTF && !i)
          throw new Error("unrecognized " + f[0] + " in fonts");
    }
  });
}
function sp(e, r, t) {
  r.NumberFmt = [];
  for (var a = lt(Se), n = 0; n < a.length; ++n) r.NumberFmt[a[n]] = Se[a[n]];
  var i = e[0].match($t);
  if (i)
    for (n = 0; n < i.length; ++n) {
      var s = ke(i[n]);
      switch (Br(s[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var f = We(Ke(s.formatCode)), o = parseInt(s.numFmtId, 10);
            if (r.NumberFmt[o] = f, o > 0) {
              if (o > 392) {
                for (o = 392; o > 60 && r.NumberFmt[o] != null; --o) ;
                r.NumberFmt[o] = f;
              }
              Vr(f, o);
            }
          }
          break;
        case "</numFmt>":
          break;
        default:
          if (t.WTF) throw new Error("unrecognized " + s[0] + " in numFmts");
      }
    }
}
function fp(e) {
  var r = ["<numFmts>"];
  return [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(t) {
    for (var a = t[0]; a <= t[1]; ++a) e[a] != null && (r[r.length] = ce("numFmt", null, { numFmtId: a, formatCode: Xe(e[a]) }));
  }), r.length === 1 ? "" : (r[r.length] = "</numFmts>", r[0] = ce("numFmts", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var vi = ["numFmtId", "fillId", "fontId", "borderId", "xfId"], wi = ["applyAlignment", "applyBorder", "applyFill", "applyFont", "applyNumberFormat", "applyProtection", "pivotButton", "quotePrefix"];
function op(e, r, t) {
  r.CellXf = [];
  var a, n = !1;
  (e[0].match($t) || []).forEach(function(i) {
    var s = ke(i), f = 0;
    switch (Br(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        for (a = s, delete a[0], f = 0; f < vi.length; ++f) a[vi[f]] && (a[vi[f]] = parseInt(a[vi[f]], 10));
        for (f = 0; f < wi.length; ++f) a[wi[f]] && (a[wi[f]] = et(a[wi[f]]));
        if (r.NumberFmt && a.numFmtId > 392) {
          for (f = 392; f > 60; --f) if (r.NumberFmt[a.numFmtId] == r.NumberFmt[f]) {
            a.numFmtId = f;
            break;
          }
        }
        r.CellXf.push(a);
        break;
      case "</xf>":
        break;
      case "<alignment":
      case "<alignment/>":
        var o = {};
        s.vertical && (o.vertical = s.vertical), s.horizontal && (o.horizontal = s.horizontal), s.textRotation != null && (o.textRotation = s.textRotation), s.indent && (o.indent = s.indent), s.wrapText && (o.wrapText = et(s.wrapText)), a.alignment = o;
        break;
      case "</alignment>":
        break;
      case "<protection":
        break;
      case "</protection>":
      case "<protection/>":
        break;
      case "<AlternateContent":
        n = !0;
        break;
      case "</AlternateContent>":
        n = !1;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        n = !0;
        break;
      case "</ext>":
        n = !1;
        break;
      default:
        if (t && t.WTF && !n)
          throw new Error("unrecognized " + s[0] + " in cellXfs");
    }
  });
}
function cp(e) {
  var r = [];
  return r[r.length] = ce("cellXfs", null), e.forEach(function(t) {
    r[r.length] = ce("xf", null, t);
  }), r[r.length] = "</cellXfs>", r.length === 2 ? "" : (r[0] = ce("cellXfs", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var lp = /* @__PURE__ */ function() {
  var r = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, t = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, a = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, n = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function(f, o, c) {
    var l = {};
    if (!f) return l;
    f = f.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
    var u;
    return (u = f.match(r)) && sp(u, l, c), (u = f.match(n)) && ip(u, l, o, c), (u = f.match(a)) && np(u, l, o, c), (u = f.match(i)) && ap(u, l, o, c), (u = f.match(t)) && op(u, l, c), l;
  };
}();
function Hc(e, r) {
  var t = [mt, ce("styleSheet", null, {
    xmlns: Da[0],
    "xmlns:vt": Et.vt
  })], a;
  return e.SSF && (a = fp(e.SSF)) != null && (t[t.length] = a), t[t.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', t[t.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', t[t.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', t[t.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (a = cp(r.cellXfs)) && (t[t.length] = a), t[t.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', t[t.length] = '<dxfs count="0"/>', t[t.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', t.length > 2 && (t[t.length] = "</styleSheet>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function up(e, r) {
  var t = e.read_shift(2), a = Ut(e);
  return [t, a];
}
function hp(e, r, t) {
  t || (t = Z(6 + 4 * r.length)), t.write_shift(2, e), Ft(r, t);
  var a = t.length > t.l ? t.slice(0, t.l) : t;
  return t.l == null && (t.l = t.length), a;
}
function dp(e, r, t) {
  var a = {};
  a.sz = e.read_shift(2) / 20;
  var n = Yh(e);
  n.fItalic && (a.italic = 1), n.fCondense && (a.condense = 1), n.fExtend && (a.extend = 1), n.fShadow && (a.shadow = 1), n.fOutline && (a.outline = 1), n.fStrikeout && (a.strike = 1);
  var i = e.read_shift(2);
  switch (i === 700 && (a.bold = 1), e.read_shift(2)) {
    case 1:
      a.vertAlign = "superscript";
      break;
    case 2:
      a.vertAlign = "subscript";
      break;
  }
  var s = e.read_shift(1);
  s != 0 && (a.underline = s);
  var f = e.read_shift(1);
  f > 0 && (a.family = f);
  var o = e.read_shift(1);
  switch (o > 0 && (a.charset = o), e.l++, a.color = Xh(e), e.read_shift(1)) {
    case 1:
      a.scheme = "major";
      break;
    case 2:
      a.scheme = "minor";
      break;
  }
  return a.name = Ut(e), a;
}
function xp(e, r) {
  r || (r = Z(25 + 4 * 32)), r.write_shift(2, e.sz * 20), Kh(e, r), r.write_shift(2, e.bold ? 700 : 400);
  var t = 0;
  e.vertAlign == "superscript" ? t = 1 : e.vertAlign == "subscript" && (t = 2), r.write_shift(2, t), r.write_shift(1, e.underline || 0), r.write_shift(1, e.family || 0), r.write_shift(1, e.charset || 0), r.write_shift(1, 0), Ni(e.color, r);
  var a = 0;
  return a = 2, r.write_shift(1, a), Ft(e.name, r), r.length > r.l ? r.slice(0, r.l) : r;
}
var pp = [
  "none",
  "solid",
  "mediumGray",
  "darkGray",
  "lightGray",
  "darkHorizontal",
  "darkVertical",
  "darkDown",
  "darkUp",
  "darkGrid",
  "darkTrellis",
  "lightHorizontal",
  "lightVertical",
  "lightDown",
  "lightUp",
  "lightGrid",
  "lightTrellis",
  "gray125",
  "gray0625"
], cs, mp = Wt;
function Pf(e, r) {
  r || (r = Z(4 * 3 + 8 * 7 + 16 * 1)), cs || (cs = Vi(pp));
  var t = cs[e.patternType];
  t == null && (t = 40), r.write_shift(4, t);
  var a = 0;
  if (t != 40)
    for (Ni({ auto: 1 }, r), Ni({ auto: 1 }, r); a < 12; ++a) r.write_shift(4, 0);
  else {
    for (; a < 4; ++a) r.write_shift(4, 0);
    for (; a < 12; ++a) r.write_shift(4, 0);
  }
  return r.length > r.l ? r.slice(0, r.l) : r;
}
function gp(e, r) {
  var t = e.l + r, a = e.read_shift(2), n = e.read_shift(2);
  return e.l = t, { ixfe: a, numFmtId: n };
}
function Vc(e, r, t) {
  t || (t = Z(16)), t.write_shift(2, r || 0), t.write_shift(2, e.numFmtId || 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
  var a = 0;
  return t.write_shift(1, a), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(1, 0), t;
}
function yn(e, r) {
  return r || (r = Z(10)), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var vp = Wt;
function wp(e, r) {
  return r || (r = Z(51)), r.write_shift(1, 0), yn(null, r), yn(null, r), yn(null, r), yn(null, r), yn(null, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function _p(e, r) {
  return r || (r = Z(12 + 4 * 10)), r.write_shift(4, e.xfId), r.write_shift(2, 1), r.write_shift(1, 0), r.write_shift(1, 0), Oi(e.name || "", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function yp(e, r, t) {
  var a = Z(2052);
  return a.write_shift(4, e), Oi(r, a), Oi(t, a), a.length > a.l ? a.slice(0, a.l) : a;
}
function Sp(e, r, t) {
  var a = {};
  a.NumberFmt = [];
  for (var n in Se) a.NumberFmt[n] = Se[n];
  a.CellXf = [], a.Fonts = [];
  var i = [], s = !1;
  return Kr(e, function(o, c, l) {
    switch (l) {
      case 44:
        a.NumberFmt[o[0]] = o[1], Vr(o[1], o[0]);
        break;
      case 43:
        a.Fonts.push(o), o.color.theme != null && r && r.themeElements && r.themeElements.clrScheme && (o.color.rgb = Pi(r.themeElements.clrScheme[o.color.theme].rgb, o.color.tint || 0));
        break;
      case 1025:
        break;
      case 45:
        break;
      case 46:
        break;
      case 47:
        i[i.length - 1] == 617 && a.CellXf.push(o);
        break;
      case 48:
      case 507:
      case 572:
      case 475:
        break;
      case 1171:
      case 2102:
      case 1130:
      case 512:
      case 2095:
      case 3072:
        break;
      case 35:
        s = !0;
        break;
      case 36:
        s = !1;
        break;
      case 37:
        i.push(l), s = !0;
        break;
      case 38:
        i.pop(), s = !1;
        break;
      default:
        if (c.T > 0) i.push(l);
        else if (c.T < 0) i.pop();
        else if (!s || t.WTF && i[i.length - 1] != 37) throw new Error("Unexpected record 0x" + l.toString(16));
    }
  }), a;
}
function Ep(e, r) {
  if (r) {
    var t = 0;
    [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && ++t;
    }), t != 0 && (te(e, 615, Ar(t)), [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && te(e, 44, hp(n, r[n]));
    }), te(
      e,
      616
      /* BrtEndFmts */
    ));
  }
}
function kp(e) {
  var r = 1;
  te(e, 611, Ar(r)), te(e, 43, xp({
    sz: 12,
    color: { theme: 1 },
    name: "Calibri",
    family: 2
  })), te(
    e,
    612
    /* BrtEndFonts */
  );
}
function Tp(e) {
  var r = 2;
  te(e, 603, Ar(r)), te(e, 45, Pf({ patternType: "none" })), te(e, 45, Pf({ patternType: "gray125" })), te(
    e,
    604
    /* BrtEndFills */
  );
}
function Ap(e) {
  var r = 1;
  te(e, 613, Ar(r)), te(e, 46, wp()), te(
    e,
    614
    /* BrtEndBorders */
  );
}
function Fp(e) {
  var r = 1;
  te(e, 626, Ar(r)), te(e, 47, Vc({
    numFmtId: 0
  }, 65535)), te(
    e,
    627
    /* BrtEndCellStyleXFs */
  );
}
function bp(e, r) {
  te(e, 617, Ar(r.length)), r.forEach(function(t) {
    te(e, 47, Vc(t, 0));
  }), te(
    e,
    618
    /* BrtEndCellXFs */
  );
}
function Cp(e) {
  var r = 1;
  te(e, 619, Ar(r)), te(e, 48, _p({
    xfId: 0,
    name: "Normal"
  })), te(
    e,
    620
    /* BrtEndStyles */
  );
}
function Ip(e) {
  var r = 0;
  te(e, 505, Ar(r)), te(
    e,
    506
    /* BrtEndDXFs */
  );
}
function Op(e) {
  var r = 0;
  te(e, 508, yp(r, "TableStyleMedium9", "PivotStyleMedium4")), te(
    e,
    509
    /* BrtEndTableStyles */
  );
}
function Np(e, r) {
  var t = Yt();
  return te(
    t,
    278
    /* BrtBeginStyleSheet */
  ), Ep(t, e.SSF), kp(t), Tp(t), Ap(t), Fp(t), bp(t, r.cellXfs), Cp(t), Ip(t), Op(t), te(
    t,
    279
    /* BrtEndStyleSheet */
  ), t.end();
}
var Bp = [
  "</a:lt1>",
  "</a:dk1>",
  "</a:lt2>",
  "</a:dk2>",
  "</a:accent1>",
  "</a:accent2>",
  "</a:accent3>",
  "</a:accent4>",
  "</a:accent5>",
  "</a:accent6>",
  "</a:hlink>",
  "</a:folHlink>"
];
function Dp(e, r, t) {
  r.themeElements.clrScheme = [];
  var a = {};
  (e[0].match($t) || []).forEach(function(n) {
    var i = ke(n);
    switch (i[0]) {
      case "<a:clrScheme":
      case "</a:clrScheme>":
        break;
      case "<a:srgbClr":
        a.rgb = i.val;
        break;
      case "<a:sysClr":
        a.rgb = i.lastClr;
        break;
      case "<a:dk1>":
      case "</a:dk1>":
      case "<a:lt1>":
      case "</a:lt1>":
      case "<a:dk2>":
      case "</a:dk2>":
      case "<a:lt2>":
      case "</a:lt2>":
      case "<a:accent1>":
      case "</a:accent1>":
      case "<a:accent2>":
      case "</a:accent2>":
      case "<a:accent3>":
      case "</a:accent3>":
      case "<a:accent4>":
      case "</a:accent4>":
      case "<a:accent5>":
      case "</a:accent5>":
      case "<a:accent6>":
      case "</a:accent6>":
      case "<a:hlink>":
      case "</a:hlink>":
      case "<a:folHlink>":
      case "</a:folHlink>":
        i[0].charAt(1) === "/" ? (r.themeElements.clrScheme[Bp.indexOf(i[0])] = a, a = {}) : a.name = i[0].slice(3, i[0].length - 1);
        break;
      default:
        if (t && t.WTF) throw new Error("Unrecognized " + i[0] + " in clrScheme");
    }
  });
}
function Pp() {
}
function Rp() {
}
var Lp = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, Mp = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, Up = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function Wp(e, r, t) {
  r.themeElements = {};
  var a;
  [
    /* clrScheme CT_ColorScheme */
    ["clrScheme", Lp, Dp],
    /* fontScheme CT_FontScheme */
    ["fontScheme", Mp, Pp],
    /* fmtScheme CT_StyleMatrix */
    ["fmtScheme", Up, Rp]
  ].forEach(function(n) {
    if (!(a = e.match(n[1]))) throw new Error(n[0] + " not found in themeElements");
    n[2](a, r, t);
  });
}
var $p = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function zc(e, r) {
  (!e || e.length === 0) && (e = u0());
  var t, a = {};
  if (!(t = e.match($p))) throw new Error("themeElements not found in theme");
  return Wp(t[0], a, r), a.raw = e, a;
}
function u0(e, r) {
  if (r && r.themeXLSX) return r.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var t = [mt];
  return t[t.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', t[t.length] = "<a:themeElements>", t[t.length] = '<a:clrScheme name="Office">', t[t.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', t[t.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', t[t.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', t[t.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', t[t.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', t[t.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', t[t.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', t[t.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', t[t.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', t[t.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', t[t.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', t[t.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', t[t.length] = "</a:clrScheme>", t[t.length] = '<a:fontScheme name="Office">', t[t.length] = "<a:majorFont>", t[t.length] = '<a:latin typeface="Cambria"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:majorFont>", t[t.length] = "<a:minorFont>", t[t.length] = '<a:latin typeface="Calibri"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Arial"/>', t[t.length] = '<a:font script="Hebr" typeface="Arial"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Arial"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:minorFont>", t[t.length] = "</a:fontScheme>", t[t.length] = '<a:fmtScheme name="Office">', t[t.length] = "<a:fillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="1"/>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="0"/>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:fillStyleLst>", t[t.length] = "<a:lnStyleLst>", t[t.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = "</a:lnStyleLst>", t[t.length] = "<a:effectStyleLst>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', t[t.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', t[t.length] = "</a:effectStyle>", t[t.length] = "</a:effectStyleLst>", t[t.length] = "<a:bgFillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:bgFillStyleLst>", t[t.length] = "</a:fmtScheme>", t[t.length] = "</a:themeElements>", t[t.length] = "<a:objectDefaults>", t[t.length] = "<a:spDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', t[t.length] = "</a:spDef>", t[t.length] = "<a:lnDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', t[t.length] = "</a:lnDef>", t[t.length] = "</a:objectDefaults>", t[t.length] = "<a:extraClrSchemeLst/>", t[t.length] = "</a:theme>", t.join("");
}
function Hp(e, r, t) {
  var a = e.l + r, n = e.read_shift(4);
  if (n !== 124226) {
    if (!t.cellStyles) {
      e.l = a;
      return;
    }
    var i = e.slice(e.l);
    e.l = a;
    var s;
    try {
      s = Ro(i, { type: "array" });
    } catch {
      return;
    }
    var f = tr(s, "theme/theme/theme1.xml", !0);
    if (f)
      return zc(f, t);
  }
}
function Vp(e) {
  return e.read_shift(4);
}
function zp(e) {
  var r = {};
  switch (r.xclrType = e.read_shift(2), r.nTintShade = e.read_shift(2), r.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      r.xclrValue = jp(e, 4);
      break;
    case 2:
      r.xclrValue = Ec(e);
      break;
    case 3:
      r.xclrValue = Vp(e);
      break;
    case 4:
      e.l += 4;
      break;
  }
  return e.l += 8, r;
}
function jp(e, r) {
  return Wt(e, r);
}
function Gp(e, r) {
  return Wt(e, r);
}
function Xp(e) {
  var r = e.read_shift(2), t = e.read_shift(2) - 4, a = [r];
  switch (r) {
    case 4:
    case 5:
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 13:
      a[1] = zp(e);
      break;
    case 6:
      a[1] = Gp(e, t);
      break;
    case 14:
    case 15:
      a[1] = e.read_shift(t === 1 ? 1 : 2);
      break;
    default:
      throw new Error("Unrecognized ExtProp type: " + r + " " + t);
  }
  return a;
}
function Yp(e, r) {
  var t = e.l + r;
  e.l += 2;
  var a = e.read_shift(2);
  e.l += 2;
  for (var n = e.read_shift(2), i = []; n-- > 0; ) i.push(Xp(e, t - e.l));
  return { ixfe: a, ext: i };
}
function Kp(e, r) {
  r.forEach(function(t) {
    switch (t[0]) {
    }
  });
}
function Jp(e, r) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: Ut(e)
  };
}
function Zp(e) {
  var r = Z(12 + 2 * e.name.length);
  return r.write_shift(4, e.flags), r.write_shift(4, e.version), Ft(e.name, r), r.slice(0, r.l);
}
function qp(e) {
  for (var r = [], t = e.read_shift(4); t-- > 0; )
    r.push([e.read_shift(4), e.read_shift(4)]);
  return r;
}
function Qp(e) {
  var r = Z(4 + 8 * e.length);
  r.write_shift(4, e.length);
  for (var t = 0; t < e.length; ++t)
    r.write_shift(4, e[t][0]), r.write_shift(4, e[t][1]);
  return r;
}
function em(e, r) {
  var t = Z(8 + 2 * r.length);
  return t.write_shift(4, e), Ft(r, t), t.slice(0, t.l);
}
function tm(e) {
  return e.l += 4, e.read_shift(4) != 0;
}
function rm(e, r) {
  var t = Z(8);
  return t.write_shift(4, e), t.write_shift(4, 1), t;
}
function am(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] }, n = t || {}, i = [], s = !1, f = 2;
  return Kr(e, function(o, c, l) {
    switch (l) {
      case 335:
        a.Types.push({ name: o.name });
        break;
      case 51:
        o.forEach(function(u) {
          f == 1 ? a.Cell.push({ type: a.Types[u[0] - 1].name, index: u[1] }) : f == 0 && a.Value.push({ type: a.Types[u[0] - 1].name, index: u[1] });
        });
        break;
      case 337:
        f = o ? 1 : 0;
        break;
      case 338:
        f = 2;
        break;
      case 35:
        i.push(l), s = !0;
        break;
      case 36:
        i.pop(), s = !1;
        break;
      default:
        if (!c.T) {
          if (!s || n.WTF && i[i.length - 1] != 35)
            throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }), a;
}
function nm() {
  var e = Yt();
  return te(e, 332), te(e, 334, Ar(1)), te(e, 335, Zp({
    name: "XLDAPR",
    version: 12e4,
    flags: 3496657072
  })), te(e, 336), te(e, 339, em(1, "XLDAPR")), te(e, 52), te(e, 35, Ar(514)), te(e, 4096, Ar(0)), te(e, 4097, xr(1)), te(e, 36), te(e, 53), te(e, 340), te(e, 337, rm(1)), te(e, 51, Qp([[1, 0]])), te(e, 338), te(e, 333), e.end();
}
function im(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] };
  if (!e)
    return a;
  var n = !1, i = 2, s;
  return e.replace($t, function(f) {
    var o = ke(f);
    switch (Br(o[0])) {
      case "<?xml":
        break;
      case "<metadata":
      case "</metadata>":
        break;
      case "<metadataTypes":
      case "</metadataTypes>":
        break;
      case "<metadataType":
        a.Types.push({ name: o.name });
        break;
      case "</metadataType>":
        break;
      case "<futureMetadata":
        for (var c = 0; c < a.Types.length; ++c)
          a.Types[c].name == o.name && (s = a.Types[c]);
        break;
      case "</futureMetadata>":
        break;
      case "<bk>":
        break;
      case "</bk>":
        break;
      case "<rc":
        i == 1 ? a.Cell.push({ type: a.Types[o.t - 1].name, index: +o.v }) : i == 0 && a.Value.push({ type: a.Types[o.t - 1].name, index: +o.v });
        break;
      case "</rc>":
        break;
      case "<cellMetadata":
        i = 1;
        break;
      case "</cellMetadata>":
        i = 2;
        break;
      case "<valueMetadata":
        i = 0;
        break;
      case "</valueMetadata>":
        i = 2;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        n = !0;
        break;
      case "</ext>":
        n = !1;
        break;
      case "<rvb":
        if (!s)
          break;
        s.offsets || (s.offsets = []), s.offsets.push(+o.i);
        break;
      default:
        if (!n && t.WTF)
          throw new Error("unrecognized " + o[0] + " in metadata");
    }
    return f;
  }), a;
}
function jc() {
  var e = [mt];
  return e.push(`<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xlrd="http://schemas.microsoft.com/office/spreadsheetml/2017/richdata" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray">
  <metadataTypes count="1">
    <metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/>
  </metadataTypes>
  <futureMetadata name="XLDAPR" count="1">
    <bk>
      <extLst>
        <ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}">
          <xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/>
        </ext>
      </extLst>
    </bk>
  </futureMetadata>
  <cellMetadata count="1">
    <bk>
      <rc t="1" v="0"/>
    </bk>
  </cellMetadata>
</metadata>`), e.join("");
}
function sm(e) {
  var r = [];
  if (!e) return r;
  var t = 1;
  return (e.match($t) || []).forEach(function(a) {
    var n = ke(a);
    switch (n[0]) {
      case "<?xml":
        break;
      case "<calcChain":
      case "<calcChain>":
      case "</calcChain>":
        break;
      case "<c":
        delete n[0], n.i ? t = n.i : n.i = t, r.push(n);
        break;
    }
  }), r;
}
function fm(e) {
  var r = {};
  r.i = e.read_shift(4);
  var t = {};
  t.r = e.read_shift(4), t.c = e.read_shift(4), r.r = Ee(t);
  var a = e.read_shift(1);
  return a & 2 && (r.l = "1"), a & 8 && (r.a = "1"), r;
}
function om(e, r, t) {
  var a = [];
  return Kr(e, function(i, s, f) {
    switch (f) {
      case 63:
        a.push(i);
        break;
      default:
        if (!s.T) throw new Error("Unexpected record 0x" + f.toString(16));
    }
  }), a;
}
function cm(e, r, t, a) {
  if (!e) return e;
  var n = a || {}, i = !1;
  Kr(e, function(f, o, c) {
    switch (c) {
      case 359:
      case 363:
      case 364:
      case 366:
      case 367:
      case 368:
      case 369:
      case 370:
      case 371:
      case 472:
      case 577:
      case 578:
      case 579:
      case 580:
      case 581:
      case 582:
      case 583:
      case 584:
      case 585:
      case 586:
      case 587:
        break;
      case 35:
        i = !0;
        break;
      case 36:
        i = !1;
        break;
      default:
        if (!o.T) {
          if (!i || n.WTF) throw new Error("Unexpected record 0x" + c.toString(16));
        }
    }
  }, n);
}
function lm(e, r) {
  if (!e) return "??";
  var t = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return r["!id"][t].Target;
}
var Ya = 1024;
function Gc(e, r) {
  for (var t = [21600, 21600], a = ["m0,0l0", t[1], t[0], t[1], t[0], "0xe"].join(","), n = [
    ce("xml", null, { "xmlns:v": qt.v, "xmlns:o": qt.o, "xmlns:x": qt.x, "xmlns:mv": qt.mv }).replace(/\/>/, ">"),
    ce("o:shapelayout", ce("o:idmap", null, { "v:ext": "edit", data: e }), { "v:ext": "edit" }),
    ce("v:shapetype", [
      ce("v:stroke", null, { joinstyle: "miter" }),
      ce("v:path", null, { gradientshapeok: "t", "o:connecttype": "rect" })
    ].join(""), { id: "_x0000_t202", "o:spt": 202, coordsize: t.join(","), path: a })
  ]; Ya < e * 1e3; ) Ya += 1e3;
  return r.forEach(function(i) {
    var s = ft(i[0]), f = (
      /*::(*/
      { color2: "#BEFF82", type: "gradient" }
    );
    f.type == "gradient" && (f.angle = "-180");
    var o = f.type == "gradient" ? ce("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" }) : null, c = ce("v:fill", o, f), l = { on: "t", obscured: "t" };
    ++Ya, n = n.concat([
      "<v:shape" + $n({
        id: "_x0000_s" + Ya,
        type: "#_x0000_t202",
        style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (i[1].hidden ? ";visibility:hidden" : ""),
        fillcolor: "#ECFAD4",
        strokecolor: "#edeaa1"
      }) + ">",
      c,
      ce("v:shadow", null, l),
      ce("v:path", null, { "o:connecttype": "none" }),
      '<v:textbox><div style="text-align:left"></div></v:textbox>',
      '<x:ClientData ObjectType="Note">',
      "<x:MoveWithCells/>",
      "<x:SizeWithCells/>",
      /* Part 4 19.4.2.3 Anchor (Anchor) */
      It("x:Anchor", [s.c + 1, 0, s.r + 1, 0, s.c + 3, 20, s.r + 5, 20].join(",")),
      It("x:AutoFill", "False"),
      It("x:Row", String(s.r)),
      It("x:Column", String(s.c)),
      i[1].hidden ? "" : "<x:Visible/>",
      "</x:ClientData>",
      "</v:shape>"
    ]);
  }), n.push("</xml>"), n.join("");
}
function Rf(e, r, t, a) {
  var n = Array.isArray(e), i;
  r.forEach(function(s) {
    var f = ft(s.ref);
    if (n ? (e[f.r] || (e[f.r] = []), i = e[f.r][f.c]) : i = e[s.ref], !i) {
      i = { t: "z" }, n ? e[f.r][f.c] = i : e[s.ref] = i;
      var o = $e(e["!ref"] || "BDWGO1000001:A1");
      o.s.r > f.r && (o.s.r = f.r), o.e.r < f.r && (o.e.r = f.r), o.s.c > f.c && (o.s.c = f.c), o.e.c < f.c && (o.e.c = f.c);
      var c = be(o);
      c !== e["!ref"] && (e["!ref"] = c);
    }
    i.c || (i.c = []);
    var l = { a: s.author, t: s.t, r: s.r, T: t };
    s.h && (l.h = s.h);
    for (var u = i.c.length - 1; u >= 0; --u) {
      if (!t && i.c[u].T) return;
      t && !i.c[u].T && i.c.splice(u, 1);
    }
    if (t && a) {
      for (u = 0; u < a.length; ++u)
        if (l.a == a[u].id) {
          l.a = a[u].name || l.a;
          break;
        }
    }
    i.c.push(l);
  });
}
function um(e, r) {
  if (e.match(/<(?:\w+:)?comments *\/>/)) return [];
  var t = [], a = [], n = e.match(/<(?:\w+:)?authors>([\s\S]*)<\/(?:\w+:)?authors>/);
  n && n[1] && n[1].split(/<\/\w*:?author>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var f = s.match(/<(?:\w+:)?author[^>]*>(.*)/);
      f && t.push(f[1]);
    }
  });
  var i = e.match(/<(?:\w+:)?commentList>([\s\S]*)<\/(?:\w+:)?commentList>/);
  return i && i[1] && i[1].split(/<\/\w*:?comment>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var f = s.match(/<(?:\w+:)?comment[^>]*>/);
      if (f) {
        var o = ke(f[0]), c = { author: o.authorId && t[o.authorId] || "sheetjsghost", ref: o.ref, guid: o.guid }, l = ft(o.ref);
        if (!(r.sheetRows && r.sheetRows <= l.r)) {
          var u = s.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), h = !!u && !!u[1] && o0(u[1]) || { r: "", t: "", h: "" };
          c.r = h.r, h.r == "<t></t>" && (h.t = h.h = ""), c.t = (h.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), r.cellHTML && (c.h = h.h), a.push(c);
        }
      }
    }
  }), a;
}
function Xc(e) {
  var r = [mt, ce("comments", null, { xmlns: Da[0] })], t = [];
  return r.push("<authors>"), e.forEach(function(a) {
    a[1].forEach(function(n) {
      var i = Xe(n.a);
      t.indexOf(i) == -1 && (t.push(i), r.push("<author>" + i + "</author>")), n.T && n.ID && t.indexOf("tc=" + n.ID) == -1 && (t.push("tc=" + n.ID), r.push("<author>tc=" + n.ID + "</author>"));
    });
  }), t.length == 0 && (t.push("SheetJ5"), r.push("<author>SheetJ5</author>")), r.push("</authors>"), r.push("<commentList>"), e.forEach(function(a) {
    var n = 0, i = [];
    if (a[1][0] && a[1][0].T && a[1][0].ID ? n = t.indexOf("tc=" + a[1][0].ID) : a[1].forEach(function(o) {
      o.a && (n = t.indexOf(Xe(o.a))), i.push(o.t || "");
    }), r.push('<comment ref="' + a[0] + '" authorId="' + n + '"><text>'), i.length <= 1) r.push(It("t", Xe(i[0] || "")));
    else {
      for (var s = `Comment:
    ` + i[0] + `
`, f = 1; f < i.length; ++f) s += `Reply:
    ` + i[f] + `
`;
      r.push(It("t", Xe(s)));
    }
    r.push("</text></comment>");
  }), r.push("</commentList>"), r.length > 2 && (r[r.length] = "</comments>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function hm(e, r) {
  var t = [], a = !1, n = {}, i = 0;
  return e.replace($t, function(f, o) {
    var c = ke(f);
    switch (Br(c[0])) {
      case "<?xml":
        break;
      case "<ThreadedComments":
        break;
      case "</ThreadedComments>":
        break;
      case "<threadedComment":
        n = { author: c.personId, guid: c.id, ref: c.ref, T: 1 };
        break;
      case "</threadedComment>":
        n.t != null && t.push(n);
        break;
      case "<text>":
      case "<text":
        i = o + f.length;
        break;
      case "</text>":
        n.t = e.slice(i, o).replace(/\r\n/g, `
`).replace(/\r/g, `
`);
        break;
      case "<mentions":
      case "<mentions>":
        a = !0;
        break;
      case "</mentions>":
        a = !1;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        a = !0;
        break;
      case "</ext>":
        a = !1;
        break;
      default:
        if (!a && r.WTF) throw new Error("unrecognized " + c[0] + " in threaded comments");
    }
    return f;
  }), t;
}
function dm(e, r, t) {
  var a = [mt, ce("ThreadedComments", null, { xmlns: Et.TCMNT }).replace(/[\/]>/, ">")];
  return e.forEach(function(n) {
    var i = "";
    (n[1] || []).forEach(function(s, f) {
      if (!s.T) {
        delete s.ID;
        return;
      }
      s.a && r.indexOf(s.a) == -1 && r.push(s.a);
      var o = {
        ref: n[0],
        id: "{54EE7951-7262-4200-6969-" + ("000000000000" + t.tcid++).slice(-12) + "}"
      };
      f == 0 ? i = o.id : o.parentId = i, s.ID = o.id, s.a && (o.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + r.indexOf(s.a)).slice(-12) + "}"), a.push(ce("threadedComment", It("text", s.t || ""), o));
    });
  }), a.push("</ThreadedComments>"), a.join("");
}
function xm(e, r) {
  var t = [], a = !1;
  return e.replace($t, function(i) {
    var s = ke(i);
    switch (Br(s[0])) {
      case "<?xml":
        break;
      case "<personList":
        break;
      case "</personList>":
        break;
      case "<person":
        t.push({ name: s.displayname, id: s.id });
        break;
      case "</person>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        a = !0;
        break;
      case "</ext>":
        a = !1;
        break;
      default:
        if (!a && r.WTF) throw new Error("unrecognized " + s[0] + " in threaded comments");
    }
    return i;
  }), t;
}
function pm(e) {
  var r = [mt, ce("personList", null, {
    xmlns: Et.TCMNT,
    "xmlns:x": Da[0]
  }).replace(/[\/]>/, ">")];
  return e.forEach(function(t, a) {
    r.push(ce("person", null, {
      displayName: t,
      id: "{54EE7950-7262-4200-6969-" + ("000000000000" + a).slice(-12) + "}",
      userId: t,
      providerId: "None"
    }));
  }), r.push("</personList>"), r.join("");
}
function mm(e) {
  var r = {};
  r.iauthor = e.read_shift(4);
  var t = Ma(e);
  return r.rfx = t.s, r.ref = Ee(t.s), e.l += 16, r;
}
function gm(e, r) {
  return r == null && (r = Z(36)), r.write_shift(4, e[1].iauthor), ln(e[0], r), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var vm = Ut;
function wm(e) {
  return Ft(e.slice(0, 54));
}
function _m(e, r) {
  var t = [], a = [], n = {}, i = !1;
  return Kr(e, function(f, o, c) {
    switch (c) {
      case 632:
        a.push(f);
        break;
      case 635:
        n = f;
        break;
      case 637:
        n.t = f.t, n.h = f.h, n.r = f.r;
        break;
      case 636:
        if (n.author = a[n.iauthor], delete n.iauthor, r.sheetRows && n.rfx && r.sheetRows <= n.rfx.r) break;
        n.t || (n.t = ""), delete n.rfx, t.push(n);
        break;
      case 3072:
        break;
      case 35:
        i = !0;
        break;
      case 36:
        i = !1;
        break;
      case 37:
        break;
      case 38:
        break;
      default:
        if (!o.T) {
          if (!i || r.WTF) throw new Error("Unexpected record 0x" + c.toString(16));
        }
    }
  }), t;
}
function ym(e) {
  var r = Yt(), t = [];
  return te(
    r,
    628
    /* BrtBeginComments */
  ), te(
    r,
    630
    /* BrtBeginCommentAuthors */
  ), e.forEach(function(a) {
    a[1].forEach(function(n) {
      t.indexOf(n.a) > -1 || (t.push(n.a.slice(0, 54)), te(r, 632, wm(n.a)));
    });
  }), te(
    r,
    631
    /* BrtEndCommentAuthors */
  ), te(
    r,
    633
    /* BrtBeginCommentList */
  ), e.forEach(function(a) {
    a[1].forEach(function(n) {
      n.iauthor = t.indexOf(n.a);
      var i = { s: ft(a[0]), e: ft(a[0]) };
      te(r, 635, gm([i, n])), n.t && n.t.length > 0 && te(r, 637, Vh(n)), te(
        r,
        636
        /* BrtEndComment */
      ), delete n.iauthor;
    });
  }), te(
    r,
    634
    /* BrtEndCommentList */
  ), te(
    r,
    629
    /* BrtEndComments */
  ), r.end();
}
var Sm = "application/vnd.ms-office.vbaProject";
function Em(e) {
  var r = we.utils.cfb_new({ root: "R" });
  return e.FullPaths.forEach(function(t, a) {
    if (!(t.slice(-1) === "/" || !t.match(/_VBA_PROJECT_CUR/))) {
      var n = t.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      we.utils.cfb_add(r, n, e.FileIndex[a].content);
    }
  }), we.write(r);
}
function km(e, r) {
  r.FullPaths.forEach(function(t, a) {
    if (a != 0) {
      var n = t.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      n.slice(-1) !== "/" && we.utils.cfb_add(e, n, r.FileIndex[a].content);
    }
  });
}
var Yc = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function Tm() {
  return { "!type": "dialog" };
}
function Am() {
  return { "!type": "dialog" };
}
function Fm() {
  return { "!type": "macro" };
}
function bm() {
  return { "!type": "macro" };
}
var Qa = /* @__PURE__ */ function() {
  var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, r = { r: 0, c: 0 };
  function t(a, n, i, s) {
    var f = !1, o = !1;
    i.length == 0 ? o = !0 : i.charAt(0) == "[" && (o = !0, i = i.slice(1, -1)), s.length == 0 ? f = !0 : s.charAt(0) == "[" && (f = !0, s = s.slice(1, -1));
    var c = i.length > 0 ? parseInt(i, 10) | 0 : 0, l = s.length > 0 ? parseInt(s, 10) | 0 : 0;
    return f ? l += r.c : --l, o ? c += r.r : --c, n + (f ? "" : "$") + st(l) + (o ? "" : "$") + pt(c);
  }
  return function(n, i) {
    return r = i, n.replace(e, t);
  };
}(), h0 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, d0 = /* @__PURE__ */ function() {
  return function(r, t) {
    return r.replace(h0, function(a, n, i, s, f, o) {
      var c = Qs(s) - (i ? 0 : t.c), l = qs(o) - (f ? 0 : t.r), u = l == 0 ? "" : f ? l + 1 : "[" + l + "]", h = c == 0 ? "" : i ? c + 1 : "[" + c + "]";
      return n + "R" + u + "C" + h;
    });
  };
}();
function Kc(e, r) {
  return e.replace(h0, function(t, a, n, i, s, f) {
    return a + (n == "$" ? n + i : st(Qs(i) + r.c)) + (s == "$" ? s + f : pt(qs(f) + r.r));
  });
}
function Cm(e, r, t) {
  var a = Kt(r), n = a.s, i = ft(t), s = { r: i.r - n.r, c: i.c - n.c };
  return Kc(e, s);
}
function Im(e) {
  return e.length != 1;
}
function Lf(e) {
  return e.replace(/_xlfn\./g, "");
}
function vt(e) {
  e.l += 1;
}
function fa(e, r) {
  var t = e.read_shift(2);
  return [t & 16383, t >> 14 & 1, t >> 15 & 1];
}
function Jc(e, r, t) {
  var a = 2;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return Zc(e);
    t.biff == 12 && (a = 4);
  }
  var n = e.read_shift(a), i = e.read_shift(a), s = fa(e), f = fa(e);
  return { s: { r: n, c: s[0], cRel: s[1], rRel: s[2] }, e: { r: i, c: f[0], cRel: f[1], rRel: f[2] } };
}
function Zc(e) {
  var r = fa(e), t = fa(e), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { r: r[0], c: a, cRel: r[1], rRel: r[2] }, e: { r: t[0], c: n, cRel: t[1], rRel: t[2] } };
}
function Om(e, r, t) {
  if (t.biff < 8) return Zc(e);
  var a = e.read_shift(t.biff == 12 ? 4 : 2), n = e.read_shift(t.biff == 12 ? 4 : 2), i = fa(e), s = fa(e);
  return { s: { r: a, c: i[0], cRel: i[1], rRel: i[2] }, e: { r: n, c: s[0], cRel: s[1], rRel: s[2] } };
}
function qc(e, r, t) {
  if (t && t.biff >= 2 && t.biff <= 5) return Nm(e);
  var a = e.read_shift(t && t.biff == 12 ? 4 : 2), n = fa(e);
  return { r: a, c: n[0], cRel: n[1], rRel: n[2] };
}
function Nm(e) {
  var r = fa(e), t = e.read_shift(1);
  return { r: r[0], c: t, cRel: r[1], rRel: r[2] };
}
function Bm(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return { r, c: t & 255, fQuoted: !!(t & 16384), cRel: t >> 15, rRel: t >> 15 };
}
function Dm(e, r, t) {
  var a = t && t.biff ? t.biff : 8;
  if (a >= 2 && a <= 5) return Pm(e);
  var n = e.read_shift(a >= 12 ? 4 : 2), i = e.read_shift(2), s = (i & 16384) >> 14, f = (i & 32768) >> 15;
  if (i &= 16383, f == 1) for (; n > 524287; ) n -= 1048576;
  if (s == 1) for (; i > 8191; ) i = i - 16384;
  return { r: n, c: i, cRel: s, rRel: f };
}
function Pm(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = (r & 32768) >> 15, n = (r & 16384) >> 14;
  return r &= 16383, a == 1 && r >= 8192 && (r = r - 16384), n == 1 && t >= 128 && (t = t - 256), { r, c: t, cRel: n, rRel: a };
}
function Rm(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = Jc(e, t.biff >= 2 && t.biff <= 5 ? 6 : 8, t);
  return [a, n];
}
function Lm(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2, "i"), i = 8;
  if (t) switch (t.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  var s = Jc(e, i, t);
  return [a, n, s];
}
function Mm(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t && t.biff > 8 ? 12 : t.biff < 8 ? 6 : 8, [a];
}
function Um(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2), i = 8;
  if (t) switch (t.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  return e.l += i, [a, n];
}
function Wm(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = Om(e, r - 1, t);
  return [a, n];
}
function $m(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t.biff == 2 ? 6 : t.biff == 12 ? 14 : 7, [a];
}
function Mf(e) {
  var r = e[e.l + 1] & 1, t = 1;
  return e.l += 4, [r, t];
}
function Hm(e, r, t) {
  e.l += 2;
  for (var a = e.read_shift(t && t.biff == 2 ? 1 : 2), n = [], i = 0; i <= a; ++i) n.push(e.read_shift(t && t.biff == 2 ? 1 : 2));
  return n;
}
function Vm(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function zm(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function jm(e) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [r, e.read_shift(2)];
}
function Gm(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += t && t.biff == 2 ? 3 : 4, [a];
}
function Qc(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return [r, t];
}
function Xm(e) {
  return e.read_shift(2), Qc(e);
}
function Ym(e) {
  return e.read_shift(2), Qc(e);
}
function Km(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = qc(e, 0, t);
  return [a, n];
}
function Jm(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Dm(e, 0, t);
  return [a, n];
}
function Zm(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(2);
  t && t.biff == 5 && (e.l += 12);
  var i = qc(e, 0, t);
  return [a, n, i];
}
function qm(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(t && t.biff <= 3 ? 1 : 2);
  return [t2[n], rl[n], a];
}
function Qm(e, r, t) {
  var a = e[e.l++], n = e.read_shift(1), i = t && t.biff <= 3 ? [a == 88 ? -1 : 0, e.read_shift(1)] : eg(e);
  return [n, (i[0] === 0 ? rl : e2)[i[1]]];
}
function eg(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function tg(e, r, t) {
  e.l += t && t.biff == 2 ? 3 : 4;
}
function rg(e, r, t) {
  if (e.l++, t && t.biff == 12) return [e.read_shift(4, "i"), 0];
  var a = e.read_shift(2), n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function ag(e) {
  return e.l++, Jr[e.read_shift(1)];
}
function ng(e) {
  return e.l++, e.read_shift(2);
}
function ig(e) {
  return e.l++, e.read_shift(1) !== 0;
}
function sg(e) {
  return e.l++, Mt(e);
}
function fg(e, r, t) {
  return e.l++, ei(e, r - 1, t);
}
function og(e, r) {
  var t = [e.read_shift(1)];
  if (r == 12) switch (t[0]) {
    case 2:
      t[0] = 4;
      break;
    case 4:
      t[0] = 16;
      break;
    case 0:
      t[0] = 1;
      break;
    case 1:
      t[0] = 2;
      break;
  }
  switch (t[0]) {
    case 4:
      t[1] = dt(e, 1) ? "TRUE" : "FALSE", r != 12 && (e.l += 7);
      break;
    case 37:
    case 16:
      t[1] = Jr[e[e.l]], e.l += r == 12 ? 4 : 8;
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      t[1] = Mt(e);
      break;
    case 2:
      t[1] = Ua(e, 0, { biff: r > 0 && r < 8 ? 2 : r });
      break;
    default:
      throw new Error("Bad SerAr: " + t[0]);
  }
  return t;
}
function cg(e, r, t) {
  for (var a = e.read_shift(t.biff == 12 ? 4 : 2), n = [], i = 0; i != a; ++i) n.push((t.biff == 12 ? Ma : Gi)(e));
  return n;
}
function lg(e, r, t) {
  var a = 0, n = 0;
  t.biff == 12 ? (a = e.read_shift(4), n = e.read_shift(4)) : (n = 1 + e.read_shift(1), a = 1 + e.read_shift(2)), t.biff >= 2 && t.biff < 8 && (--a, --n == 0 && (n = 256));
  for (var i = 0, s = []; i != a && (s[i] = []); ++i)
    for (var f = 0; f != n; ++f) s[i][f] = og(e, t.biff);
  return s;
}
function ug(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3, n = !t || t.biff >= 8 ? 4 : 2, i = e.read_shift(n);
  switch (t.biff) {
    case 2:
      e.l += 5;
      break;
    case 3:
    case 4:
      e.l += 8;
      break;
    case 5:
      e.l += 12;
      break;
  }
  return [a, 0, i];
}
function hg(e, r, t) {
  if (t.biff == 5) return dg(e);
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2), i = e.read_shift(4);
  return [a, n, i];
}
function dg(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2, "i");
  e.l += 8;
  var a = e.read_shift(2);
  return e.l += 12, [r, t, a];
}
function xg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  e.l += t && t.biff == 2 ? 3 : 4;
  var n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function pg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function mg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  return e.l += 4, t.biff < 8 && e.l--, t.biff == 12 && (e.l += 2), [a];
}
function gg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2), i = 4;
  if (t) switch (t.biff) {
    case 5:
      i = 15;
      break;
    case 12:
      i = 6;
      break;
  }
  return e.l += i, [a, n];
}
var vg = Wt, wg = Wt, _g = Wt;
function ri(e, r, t) {
  return e.l += 2, [Bm(e)];
}
function x0(e) {
  return e.l += 6, [];
}
var yg = ri, Sg = x0, Eg = x0, kg = ri;
function el(e) {
  return e.l += 2, [_t(e), e.read_shift(2) & 1];
}
var Tg = ri, Ag = el, Fg = x0, bg = ri, Cg = ri, Ig = [
  "Data",
  "All",
  "Headers",
  "??",
  "?Data2",
  "??",
  "?DataHeaders",
  "??",
  "Totals",
  "??",
  "??",
  "??",
  "?DataTotals",
  "??",
  "??",
  "??",
  "?Current"
];
function Og(e) {
  e.l += 2;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = e.read_shift(2), i = e.read_shift(2), s = Ig[t >> 2 & 31];
  return { ixti: r, coltype: t & 3, rt: s, idx: a, c: n, C: i };
}
function Ng(e) {
  return e.l += 2, [e.read_shift(4)];
}
function Bg(e, r, t) {
  return e.l += 5, e.l += 2, e.l += t.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function Dg(e, r, t) {
  return e.l += t.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function Pg(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function Rg(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function Lg(e) {
  return e.l += 4, [0, 0];
}
var Uf = {
  /*::[*/
  1: { n: "PtgExp", f: rg },
  /*::[*/
  2: { n: "PtgTbl", f: _g },
  /*::[*/
  3: { n: "PtgAdd", f: vt },
  /*::[*/
  4: { n: "PtgSub", f: vt },
  /*::[*/
  5: { n: "PtgMul", f: vt },
  /*::[*/
  6: { n: "PtgDiv", f: vt },
  /*::[*/
  7: { n: "PtgPower", f: vt },
  /*::[*/
  8: { n: "PtgConcat", f: vt },
  /*::[*/
  9: { n: "PtgLt", f: vt },
  /*::[*/
  10: { n: "PtgLe", f: vt },
  /*::[*/
  11: { n: "PtgEq", f: vt },
  /*::[*/
  12: { n: "PtgGe", f: vt },
  /*::[*/
  13: { n: "PtgGt", f: vt },
  /*::[*/
  14: { n: "PtgNe", f: vt },
  /*::[*/
  15: { n: "PtgIsect", f: vt },
  /*::[*/
  16: { n: "PtgUnion", f: vt },
  /*::[*/
  17: { n: "PtgRange", f: vt },
  /*::[*/
  18: { n: "PtgUplus", f: vt },
  /*::[*/
  19: { n: "PtgUminus", f: vt },
  /*::[*/
  20: { n: "PtgPercent", f: vt },
  /*::[*/
  21: { n: "PtgParen", f: vt },
  /*::[*/
  22: { n: "PtgMissArg", f: vt },
  /*::[*/
  23: { n: "PtgStr", f: fg },
  /*::[*/
  26: { n: "PtgSheet", f: Bg },
  /*::[*/
  27: { n: "PtgEndSheet", f: Dg },
  /*::[*/
  28: { n: "PtgErr", f: ag },
  /*::[*/
  29: { n: "PtgBool", f: ig },
  /*::[*/
  30: { n: "PtgInt", f: ng },
  /*::[*/
  31: { n: "PtgNum", f: sg },
  /*::[*/
  32: { n: "PtgArray", f: $m },
  /*::[*/
  33: { n: "PtgFunc", f: qm },
  /*::[*/
  34: { n: "PtgFuncVar", f: Qm },
  /*::[*/
  35: { n: "PtgName", f: ug },
  /*::[*/
  36: { n: "PtgRef", f: Km },
  /*::[*/
  37: { n: "PtgArea", f: Rm },
  /*::[*/
  38: { n: "PtgMemArea", f: xg },
  /*::[*/
  39: { n: "PtgMemErr", f: vg },
  /*::[*/
  40: { n: "PtgMemNoMem", f: wg },
  /*::[*/
  41: { n: "PtgMemFunc", f: pg },
  /*::[*/
  42: { n: "PtgRefErr", f: mg },
  /*::[*/
  43: { n: "PtgAreaErr", f: Mm },
  /*::[*/
  44: { n: "PtgRefN", f: Jm },
  /*::[*/
  45: { n: "PtgAreaN", f: Wm },
  /*::[*/
  46: { n: "PtgMemAreaN", f: Pg },
  /*::[*/
  47: { n: "PtgMemNoMemN", f: Rg },
  /*::[*/
  57: { n: "PtgNameX", f: hg },
  /*::[*/
  58: { n: "PtgRef3d", f: Zm },
  /*::[*/
  59: { n: "PtgArea3d", f: Lm },
  /*::[*/
  60: { n: "PtgRefErr3d", f: gg },
  /*::[*/
  61: { n: "PtgAreaErr3d", f: Um },
  /*::[*/
  255: {}
}, Mg = {
  /*::[*/
  64: 32,
  /*::[*/
  96: 32,
  /*::[*/
  65: 33,
  /*::[*/
  97: 33,
  /*::[*/
  66: 34,
  /*::[*/
  98: 34,
  /*::[*/
  67: 35,
  /*::[*/
  99: 35,
  /*::[*/
  68: 36,
  /*::[*/
  100: 36,
  /*::[*/
  69: 37,
  /*::[*/
  101: 37,
  /*::[*/
  70: 38,
  /*::[*/
  102: 38,
  /*::[*/
  71: 39,
  /*::[*/
  103: 39,
  /*::[*/
  72: 40,
  /*::[*/
  104: 40,
  /*::[*/
  73: 41,
  /*::[*/
  105: 41,
  /*::[*/
  74: 42,
  /*::[*/
  106: 42,
  /*::[*/
  75: 43,
  /*::[*/
  107: 43,
  /*::[*/
  76: 44,
  /*::[*/
  108: 44,
  /*::[*/
  77: 45,
  /*::[*/
  109: 45,
  /*::[*/
  78: 46,
  /*::[*/
  110: 46,
  /*::[*/
  79: 47,
  /*::[*/
  111: 47,
  /*::[*/
  88: 34,
  /*::[*/
  120: 34,
  /*::[*/
  89: 57,
  /*::[*/
  121: 57,
  /*::[*/
  90: 58,
  /*::[*/
  122: 58,
  /*::[*/
  91: 59,
  /*::[*/
  123: 59,
  /*::[*/
  92: 60,
  /*::[*/
  124: 60,
  /*::[*/
  93: 61,
  /*::[*/
  125: 61
}, Ug = {
  /*::[*/
  1: { n: "PtgElfLel", f: el },
  /*::[*/
  2: { n: "PtgElfRw", f: bg },
  /*::[*/
  3: { n: "PtgElfCol", f: yg },
  /*::[*/
  6: { n: "PtgElfRwV", f: Cg },
  /*::[*/
  7: { n: "PtgElfColV", f: kg },
  /*::[*/
  10: { n: "PtgElfRadical", f: Tg },
  /*::[*/
  11: { n: "PtgElfRadicalS", f: Fg },
  /*::[*/
  13: { n: "PtgElfColS", f: Sg },
  /*::[*/
  15: { n: "PtgElfColSV", f: Eg },
  /*::[*/
  16: { n: "PtgElfRadicalLel", f: Ag },
  /*::[*/
  25: { n: "PtgList", f: Og },
  /*::[*/
  29: { n: "PtgSxName", f: Ng },
  /*::[*/
  255: {}
}, Wg = {
  /*::[*/
  0: { n: "PtgAttrNoop", f: Lg },
  /*::[*/
  1: { n: "PtgAttrSemi", f: Gm },
  /*::[*/
  2: { n: "PtgAttrIf", f: zm },
  /*::[*/
  4: { n: "PtgAttrChoose", f: Hm },
  /*::[*/
  8: { n: "PtgAttrGoto", f: Vm },
  /*::[*/
  16: { n: "PtgAttrSum", f: tg },
  /*::[*/
  32: { n: "PtgAttrBaxcel", f: Mf },
  /*::[*/
  33: { n: "PtgAttrBaxcel", f: Mf },
  /*::[*/
  64: { n: "PtgAttrSpace", f: Xm },
  /*::[*/
  65: { n: "PtgAttrSpaceSemi", f: Ym },
  /*::[*/
  128: { n: "PtgAttrIfError", f: jm },
  /*::[*/
  255: {}
};
function ai(e, r, t, a) {
  if (a.biff < 8) return Wt(e, r);
  for (var n = e.l + r, i = [], s = 0; s !== t.length; ++s)
    switch (t[s][0]) {
      case "PtgArray":
        t[s][1] = lg(e, 0, a), i.push(t[s][1]);
        break;
      case "PtgMemArea":
        t[s][2] = cg(e, t[s][1], a), i.push(t[s][2]);
        break;
      case "PtgExp":
        a && a.biff == 12 && (t[s][1][1] = e.read_shift(4), i.push(t[s][1]));
        break;
      case "PtgList":
      case "PtgElfRadicalS":
      case "PtgElfColS":
      case "PtgElfColSV":
        throw "Unsupported " + t[s][0];
    }
  return r = n - e.l, r !== 0 && i.push(Wt(e, r)), i;
}
function ni(e, r, t) {
  for (var a = e.l + r, n, i, s = []; a != e.l; )
    r = a - e.l, i = e[e.l], n = Uf[i] || Uf[Mg[i]], (i === 24 || i === 25) && (n = (i === 24 ? Ug : Wg)[e[e.l + 1]]), !n || !n.f ? Wt(e, r) : s.push([n.n, n.f(e, r, t)]);
  return s;
}
function $g(e) {
  for (var r = [], t = 0; t < e.length; ++t) {
    for (var a = e[t], n = [], i = 0; i < a.length; ++i) {
      var s = a[i];
      if (s) switch (s[0]) {
        case 2:
          n.push('"' + s[1].replace(/"/g, '""') + '"');
          break;
        default:
          n.push(s[1]);
      }
      else n.push("");
    }
    r.push(n.join(","));
  }
  return r.join(";");
}
var Hg = {
  PtgAdd: "+",
  PtgConcat: "&",
  PtgDiv: "/",
  PtgEq: "=",
  PtgGe: ">=",
  PtgGt: ">",
  PtgLe: "<=",
  PtgLt: "<",
  PtgMul: "*",
  PtgNe: "<>",
  PtgPower: "^",
  PtgSub: "-"
};
function Vg(e, r) {
  if (!e && !(r && r.biff <= 5 && r.biff >= 2)) throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function tl(e, r, t) {
  if (!e) return "SH33TJSERR0";
  if (t.biff > 8 && (!e.XTI || !e.XTI[r])) return e.SheetNames[r];
  if (!e.XTI) return "SH33TJSERR6";
  var a = e.XTI[r];
  if (t.biff < 8)
    return r > 1e4 && (r -= 65536), r < 0 && (r = -r), r == 0 ? "" : e.XTI[r - 1];
  if (!a) return "SH33TJSERR1";
  var n = "";
  if (t.biff > 8) switch (e[a[0]][0]) {
    case 357:
      return n = a[1] == -1 ? "#REF" : e.SheetNames[a[1]], a[1] == a[2] ? n : n + ":" + e.SheetNames[a[2]];
    case 358:
      return t.SID != null ? e.SheetNames[t.SID] : "SH33TJSSAME" + e[a[0]][0];
    case 355:
    default:
      return "SH33TJSSRC" + e[a[0]][0];
  }
  switch (e[a[0]][0][0]) {
    case 1025:
      return n = a[1] == -1 ? "#REF" : e.SheetNames[a[1]] || "SH33TJSERR3", a[1] == a[2] ? n : n + ":" + e.SheetNames[a[2]];
    case 14849:
      return e[a[0]].slice(1).map(function(i) {
        return i.Name;
      }).join(";;");
    default:
      return e[a[0]][0][3] ? (n = a[1] == -1 ? "#REF" : e[a[0]][0][3][a[1]] || "SH33TJSERR4", a[1] == a[2] ? n : n + ":" + e[a[0]][0][3][a[2]]) : "SH33TJSERR2";
  }
}
function Wf(e, r, t) {
  var a = tl(e, r, t);
  return a == "#REF" ? a : Vg(a, t);
}
function Pt(e, r, t, a, n) {
  var i = n && n.biff || 8, s = (
    /*range != null ? range :*/
    { s: { c: 0, r: 0 } }
  ), f = [], o, c, l, u = 0, h = 0, x, p = "";
  if (!e[0] || !e[0][0]) return "";
  for (var d = -1, m = "", w = 0, S = e[0].length; w < S; ++w) {
    var v = e[0][w];
    switch (v[0]) {
      case "PtgUminus":
        f.push("-" + f.pop());
        break;
      case "PtgUplus":
        f.push("+" + f.pop());
        break;
      case "PtgPercent":
        f.push(f.pop() + "%");
        break;
      case "PtgAdd":
      case "PtgConcat":
      case "PtgDiv":
      case "PtgEq":
      case "PtgGe":
      case "PtgGt":
      case "PtgLe":
      case "PtgLt":
      case "PtgMul":
      case "PtgNe":
      case "PtgPower":
      case "PtgSub":
        if (o = f.pop(), c = f.pop(), d >= 0) {
          switch (e[0][d][1][0]) {
            case 0:
              m = ot(" ", e[0][d][1][1]);
              break;
            case 1:
              m = ot("\r", e[0][d][1][1]);
              break;
            default:
              if (m = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][d][1][0]);
          }
          c = c + m, d = -1;
        }
        f.push(c + Hg[v[0]] + o);
        break;
      case "PtgIsect":
        o = f.pop(), c = f.pop(), f.push(c + " " + o);
        break;
      case "PtgUnion":
        o = f.pop(), c = f.pop(), f.push(c + "," + o);
        break;
      case "PtgRange":
        o = f.pop(), c = f.pop(), f.push(c + ":" + o);
        break;
      case "PtgAttrChoose":
        break;
      case "PtgAttrGoto":
        break;
      case "PtgAttrIf":
        break;
      case "PtgAttrIfError":
        break;
      case "PtgRef":
        l = Cn(v[1][1], s, n), f.push(In(l, i));
        break;
      case "PtgRefN":
        l = t ? Cn(v[1][1], t, n) : v[1][1], f.push(In(l, i));
        break;
      case "PtgRef3d":
        u = /*::Number(*/
        v[1][1], l = Cn(v[1][2], s, n), p = Wf(a, u, n), f.push(p + "!" + In(l, i));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var N = v[1][0], E = v[1][1];
        N || (N = 0), N &= 127;
        var O = N == 0 ? [] : f.slice(-N);
        f.length -= N, E === "User" && (E = O.shift()), f.push(E + "(" + O.join(",") + ")");
        break;
      case "PtgBool":
        f.push(v[1] ? "TRUE" : "FALSE");
        break;
      case "PtgInt":
        f.push(
          /*::String(*/
          v[1]
          /*::)*/
        );
        break;
      case "PtgNum":
        f.push(String(v[1]));
        break;
      case "PtgStr":
        f.push('"' + v[1].replace(/"/g, '""') + '"');
        break;
      case "PtgErr":
        f.push(
          /*::String(*/
          v[1]
          /*::)*/
        );
        break;
      case "PtgAreaN":
        x = pf(v[1][1], t ? { s: t } : s, n), f.push(is(x, n));
        break;
      case "PtgArea":
        x = pf(v[1][1], s, n), f.push(is(x, n));
        break;
      case "PtgArea3d":
        u = /*::Number(*/
        v[1][1], x = v[1][2], p = Wf(a, u, n), f.push(p + "!" + is(x, n));
        break;
      case "PtgAttrSum":
        f.push("SUM(" + f.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        h = v[1][2];
        var T = (a.names || [])[h - 1] || (a[0] || [])[h], U = T ? T.Name : "SH33TJSNAME" + String(h);
        U && U.slice(0, 6) == "_xlfn." && !n.xlfn && (U = U.slice(6)), f.push(U);
        break;
      case "PtgNameX":
        var C = v[1][1];
        h = v[1][2];
        var D;
        if (n.biff <= 5)
          C < 0 && (C = -C), a[C] && (D = a[C][h]);
        else {
          var M = "";
          if (((a[C] || [])[0] || [])[0] == 14849 || (((a[C] || [])[0] || [])[0] == 1025 ? a[C][h] && a[C][h].itab > 0 && (M = a.SheetNames[a[C][h].itab - 1] + "!") : M = a.SheetNames[h - 1] + "!"), a[C] && a[C][h]) M += a[C][h].Name;
          else if (a[0] && a[0][h]) M += a[0][h].Name;
          else {
            var B = (tl(a, C, n) || "").split(";;");
            B[h - 1] ? M = B[h - 1] : M += "SH33TJSERRX";
          }
          f.push(M);
          break;
        }
        D || (D = { Name: "SH33TJSERRY" }), f.push(D.Name);
        break;
      case "PtgParen":
        var Y = "(", ue = ")";
        if (d >= 0) {
          switch (m = "", e[0][d][1][0]) {
            case 2:
              Y = ot(" ", e[0][d][1][1]) + Y;
              break;
            case 3:
              Y = ot("\r", e[0][d][1][1]) + Y;
              break;
            case 4:
              ue = ot(" ", e[0][d][1][1]) + ue;
              break;
            case 5:
              ue = ot("\r", e[0][d][1][1]) + ue;
              break;
            default:
              if (n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][d][1][0]);
          }
          d = -1;
        }
        f.push(Y + f.pop() + ue);
        break;
      case "PtgRefErr":
        f.push("#REF!");
        break;
      case "PtgRefErr3d":
        f.push("#REF!");
        break;
      case "PtgExp":
        l = { c: v[1][1], r: v[1][0] };
        var W = { c: t.c, r: t.r };
        if (a.sharedf[Ee(l)]) {
          var ee = a.sharedf[Ee(l)];
          f.push(Pt(ee, s, W, a, n));
        } else {
          var ae = !1;
          for (o = 0; o != a.arrayf.length; ++o)
            if (c = a.arrayf[o], !(l.c < c[0].s.c || l.c > c[0].e.c) && !(l.r < c[0].s.r || l.r > c[0].e.r)) {
              f.push(Pt(c[1], s, W, a, n)), ae = !0;
              break;
            }
          ae || f.push(
            /*::String(*/
            v[1]
            /*::)*/
          );
        }
        break;
      case "PtgArray":
        f.push("{" + $g(
          /*::(*/
          v[1]
          /*:: :any)*/
        ) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        d = w;
        break;
      case "PtgTbl":
        break;
      case "PtgMemErr":
        break;
      case "PtgMissArg":
        f.push("");
        break;
      case "PtgAreaErr":
        f.push("#REF!");
        break;
      case "PtgAreaErr3d":
        f.push("#REF!");
        break;
      case "PtgList":
        f.push("Table" + v[1].idx + "[#" + v[1].rt + "]");
        break;
      case "PtgMemAreaN":
      case "PtgMemNoMemN":
      case "PtgAttrNoop":
      case "PtgSheet":
      case "PtgEndSheet":
        break;
      case "PtgMemFunc":
        break;
      case "PtgMemNoMem":
        break;
      case "PtgElfCol":
      case "PtgElfColS":
      case "PtgElfColSV":
      case "PtgElfColV":
      case "PtgElfLel":
      case "PtgElfRadical":
      case "PtgElfRadicalLel":
      case "PtgElfRadicalS":
      case "PtgElfRw":
      case "PtgElfRwV":
        throw new Error("Unsupported ELFs");
      case "PtgSxName":
        throw new Error("Unrecognized Formula Token: " + String(v));
      default:
        throw new Error("Unrecognized Formula Token: " + String(v));
    }
    var Le = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (n.biff != 3 && d >= 0 && Le.indexOf(e[0][w][0]) == -1) {
      v = e[0][d];
      var H = !0;
      switch (v[1][0]) {
        case 4:
          H = !1;
        case 0:
          m = ot(" ", v[1][1]);
          break;
        case 5:
          H = !1;
        case 1:
          m = ot("\r", v[1][1]);
          break;
        default:
          if (m = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + v[1][0]);
      }
      f.push((H ? m : "") + f.pop() + (H ? "" : m)), d = -1;
    }
  }
  if (f.length > 1 && n.WTF) throw new Error("bad formula stack");
  return f[0];
}
function zg(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var f = ni(e, s, t);
  return r !== s + n && (i = ai(e, r - s - n, f, t)), e.l = a, [f, i];
}
function jg(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var f = ni(e, s, t);
  return r !== s + n && (i = ai(e, r - s - n, f, t)), e.l = a, [f, i];
}
function Gg(e, r, t, a) {
  var n = e.l + r, i = ni(e, a, t), s;
  return n !== e.l && (s = ai(e, n - e.l, i, t)), [i, s];
}
function Xg(e, r, t) {
  var a = e.l + r, n, i = e.read_shift(2), s = ni(e, i, t);
  return i == 65535 ? [[], Wt(e, r - 2)] : (r !== i + 2 && (n = ai(e, a - i - 2, s, t)), [s, n]);
}
function Yg(e) {
  var r;
  if ($r(e, e.l + 6) !== 65535) return [Mt(e), "n"];
  switch (e[e.l]) {
    case 0:
      return e.l += 8, ["String", "s"];
    case 1:
      return r = e[e.l + 2] === 1, e.l += 8, [r, "b"];
    case 2:
      return r = e[e.l + 2], e.l += 8, [r, "e"];
    case 3:
      return e.l += 8, ["", "s"];
  }
  return [];
}
function Kg(e) {
  if (e == null) {
    var r = Z(8);
    return r.write_shift(1, 3), r.write_shift(1, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 65535), r;
  } else if (typeof e == "number") return Ca(e);
  return Ca(0);
}
function ls(e, r, t) {
  var a = e.l + r, n = Dr(e);
  t.biff == 2 && ++e.l;
  var i = Yg(e), s = e.read_shift(1);
  t.biff != 2 && (e.read_shift(1), t.biff >= 5 && e.read_shift(4));
  var f = jg(e, a - e.l, t);
  return { cell: n, val: i[0], formula: f, shared: s >> 3 & 1, tt: i[1] };
}
function Jg(e, r, t, a, n) {
  var i = Oa(r, t, n), s = Kg(e.v), f = Z(6), o = 33;
  f.write_shift(2, o), f.write_shift(4, 0);
  for (var c = Z(e.bf.length), l = 0; l < e.bf.length; ++l) c[l] = e.bf[l];
  var u = At([i, s, f, c]);
  return u;
}
function Xi(e, r, t) {
  var a = e.read_shift(4), n = ni(e, a, t), i = e.read_shift(4), s = i > 0 ? ai(e, i, n, t) : null;
  return [n, s];
}
var Zg = Xi, Yi = Xi, qg = Xi, Qg = Xi, e2 = {
  0: "BEEP",
  1: "OPEN",
  2: "OPEN.LINKS",
  3: "CLOSE.ALL",
  4: "SAVE",
  5: "SAVE.AS",
  6: "FILE.DELETE",
  7: "PAGE.SETUP",
  8: "PRINT",
  9: "PRINTER.SETUP",
  10: "QUIT",
  11: "NEW.WINDOW",
  12: "ARRANGE.ALL",
  13: "WINDOW.SIZE",
  14: "WINDOW.MOVE",
  15: "FULL",
  16: "CLOSE",
  17: "RUN",
  22: "SET.PRINT.AREA",
  23: "SET.PRINT.TITLES",
  24: "SET.PAGE.BREAK",
  25: "REMOVE.PAGE.BREAK",
  26: "FONT",
  27: "DISPLAY",
  28: "PROTECT.DOCUMENT",
  29: "PRECISION",
  30: "A1.R1C1",
  31: "CALCULATE.NOW",
  32: "CALCULATION",
  34: "DATA.FIND",
  35: "EXTRACT",
  36: "DATA.DELETE",
  37: "SET.DATABASE",
  38: "SET.CRITERIA",
  39: "SORT",
  40: "DATA.SERIES",
  41: "TABLE",
  42: "FORMAT.NUMBER",
  43: "ALIGNMENT",
  44: "STYLE",
  45: "BORDER",
  46: "CELL.PROTECTION",
  47: "COLUMN.WIDTH",
  48: "UNDO",
  49: "CUT",
  50: "COPY",
  51: "PASTE",
  52: "CLEAR",
  53: "PASTE.SPECIAL",
  54: "EDIT.DELETE",
  55: "INSERT",
  56: "FILL.RIGHT",
  57: "FILL.DOWN",
  61: "DEFINE.NAME",
  62: "CREATE.NAMES",
  63: "FORMULA.GOTO",
  64: "FORMULA.FIND",
  65: "SELECT.LAST.CELL",
  66: "SHOW.ACTIVE.CELL",
  67: "GALLERY.AREA",
  68: "GALLERY.BAR",
  69: "GALLERY.COLUMN",
  70: "GALLERY.LINE",
  71: "GALLERY.PIE",
  72: "GALLERY.SCATTER",
  73: "COMBINATION",
  74: "PREFERRED",
  75: "ADD.OVERLAY",
  76: "GRIDLINES",
  77: "SET.PREFERRED",
  78: "AXES",
  79: "LEGEND",
  80: "ATTACH.TEXT",
  81: "ADD.ARROW",
  82: "SELECT.CHART",
  83: "SELECT.PLOT.AREA",
  84: "PATTERNS",
  85: "MAIN.CHART",
  86: "OVERLAY",
  87: "SCALE",
  88: "FORMAT.LEGEND",
  89: "FORMAT.TEXT",
  90: "EDIT.REPEAT",
  91: "PARSE",
  92: "JUSTIFY",
  93: "HIDE",
  94: "UNHIDE",
  95: "WORKSPACE",
  96: "FORMULA",
  97: "FORMULA.FILL",
  98: "FORMULA.ARRAY",
  99: "DATA.FIND.NEXT",
  100: "DATA.FIND.PREV",
  101: "FORMULA.FIND.NEXT",
  102: "FORMULA.FIND.PREV",
  103: "ACTIVATE",
  104: "ACTIVATE.NEXT",
  105: "ACTIVATE.PREV",
  106: "UNLOCKED.NEXT",
  107: "UNLOCKED.PREV",
  108: "COPY.PICTURE",
  109: "SELECT",
  110: "DELETE.NAME",
  111: "DELETE.FORMAT",
  112: "VLINE",
  113: "HLINE",
  114: "VPAGE",
  115: "HPAGE",
  116: "VSCROLL",
  117: "HSCROLL",
  118: "ALERT",
  119: "NEW",
  120: "CANCEL.COPY",
  121: "SHOW.CLIPBOARD",
  122: "MESSAGE",
  124: "PASTE.LINK",
  125: "APP.ACTIVATE",
  126: "DELETE.ARROW",
  127: "ROW.HEIGHT",
  128: "FORMAT.MOVE",
  129: "FORMAT.SIZE",
  130: "FORMULA.REPLACE",
  131: "SEND.KEYS",
  132: "SELECT.SPECIAL",
  133: "APPLY.NAMES",
  134: "REPLACE.FONT",
  135: "FREEZE.PANES",
  136: "SHOW.INFO",
  137: "SPLIT",
  138: "ON.WINDOW",
  139: "ON.DATA",
  140: "DISABLE.INPUT",
  142: "OUTLINE",
  143: "LIST.NAMES",
  144: "FILE.CLOSE",
  145: "SAVE.WORKBOOK",
  146: "DATA.FORM",
  147: "COPY.CHART",
  148: "ON.TIME",
  149: "WAIT",
  150: "FORMAT.FONT",
  151: "FILL.UP",
  152: "FILL.LEFT",
  153: "DELETE.OVERLAY",
  155: "SHORT.MENUS",
  159: "SET.UPDATE.STATUS",
  161: "COLOR.PALETTE",
  162: "DELETE.STYLE",
  163: "WINDOW.RESTORE",
  164: "WINDOW.MAXIMIZE",
  166: "CHANGE.LINK",
  167: "CALCULATE.DOCUMENT",
  168: "ON.KEY",
  169: "APP.RESTORE",
  170: "APP.MOVE",
  171: "APP.SIZE",
  172: "APP.MINIMIZE",
  173: "APP.MAXIMIZE",
  174: "BRING.TO.FRONT",
  175: "SEND.TO.BACK",
  185: "MAIN.CHART.TYPE",
  186: "OVERLAY.CHART.TYPE",
  187: "SELECT.END",
  188: "OPEN.MAIL",
  189: "SEND.MAIL",
  190: "STANDARD.FONT",
  191: "CONSOLIDATE",
  192: "SORT.SPECIAL",
  193: "GALLERY.3D.AREA",
  194: "GALLERY.3D.COLUMN",
  195: "GALLERY.3D.LINE",
  196: "GALLERY.3D.PIE",
  197: "VIEW.3D",
  198: "GOAL.SEEK",
  199: "WORKGROUP",
  200: "FILL.GROUP",
  201: "UPDATE.LINK",
  202: "PROMOTE",
  203: "DEMOTE",
  204: "SHOW.DETAIL",
  206: "UNGROUP",
  207: "OBJECT.PROPERTIES",
  208: "SAVE.NEW.OBJECT",
  209: "SHARE",
  210: "SHARE.NAME",
  211: "DUPLICATE",
  212: "APPLY.STYLE",
  213: "ASSIGN.TO.OBJECT",
  214: "OBJECT.PROTECTION",
  215: "HIDE.OBJECT",
  216: "SET.EXTRACT",
  217: "CREATE.PUBLISHER",
  218: "SUBSCRIBE.TO",
  219: "ATTRIBUTES",
  220: "SHOW.TOOLBAR",
  222: "PRINT.PREVIEW",
  223: "EDIT.COLOR",
  224: "SHOW.LEVELS",
  225: "FORMAT.MAIN",
  226: "FORMAT.OVERLAY",
  227: "ON.RECALC",
  228: "EDIT.SERIES",
  229: "DEFINE.STYLE",
  240: "LINE.PRINT",
  243: "ENTER.DATA",
  249: "GALLERY.RADAR",
  250: "MERGE.STYLES",
  251: "EDITION.OPTIONS",
  252: "PASTE.PICTURE",
  253: "PASTE.PICTURE.LINK",
  254: "SPELLING",
  256: "ZOOM",
  259: "INSERT.OBJECT",
  260: "WINDOW.MINIMIZE",
  265: "SOUND.NOTE",
  266: "SOUND.PLAY",
  267: "FORMAT.SHAPE",
  268: "EXTEND.POLYGON",
  269: "FORMAT.AUTO",
  272: "GALLERY.3D.BAR",
  273: "GALLERY.3D.SURFACE",
  274: "FILL.AUTO",
  276: "CUSTOMIZE.TOOLBAR",
  277: "ADD.TOOL",
  278: "EDIT.OBJECT",
  279: "ON.DOUBLECLICK",
  280: "ON.ENTRY",
  281: "WORKBOOK.ADD",
  282: "WORKBOOK.MOVE",
  283: "WORKBOOK.COPY",
  284: "WORKBOOK.OPTIONS",
  285: "SAVE.WORKSPACE",
  288: "CHART.WIZARD",
  289: "DELETE.TOOL",
  290: "MOVE.TOOL",
  291: "WORKBOOK.SELECT",
  292: "WORKBOOK.ACTIVATE",
  293: "ASSIGN.TO.TOOL",
  295: "COPY.TOOL",
  296: "RESET.TOOL",
  297: "CONSTRAIN.NUMERIC",
  298: "PASTE.TOOL",
  302: "WORKBOOK.NEW",
  305: "SCENARIO.CELLS",
  306: "SCENARIO.DELETE",
  307: "SCENARIO.ADD",
  308: "SCENARIO.EDIT",
  309: "SCENARIO.SHOW",
  310: "SCENARIO.SHOW.NEXT",
  311: "SCENARIO.SUMMARY",
  312: "PIVOT.TABLE.WIZARD",
  313: "PIVOT.FIELD.PROPERTIES",
  314: "PIVOT.FIELD",
  315: "PIVOT.ITEM",
  316: "PIVOT.ADD.FIELDS",
  318: "OPTIONS.CALCULATION",
  319: "OPTIONS.EDIT",
  320: "OPTIONS.VIEW",
  321: "ADDIN.MANAGER",
  322: "MENU.EDITOR",
  323: "ATTACH.TOOLBARS",
  324: "VBAActivate",
  325: "OPTIONS.CHART",
  328: "VBA.INSERT.FILE",
  330: "VBA.PROCEDURE.DEFINITION",
  336: "ROUTING.SLIP",
  338: "ROUTE.DOCUMENT",
  339: "MAIL.LOGON",
  342: "INSERT.PICTURE",
  343: "EDIT.TOOL",
  344: "GALLERY.DOUGHNUT",
  350: "CHART.TREND",
  352: "PIVOT.ITEM.PROPERTIES",
  354: "WORKBOOK.INSERT",
  355: "OPTIONS.TRANSITION",
  356: "OPTIONS.GENERAL",
  370: "FILTER.ADVANCED",
  373: "MAIL.ADD.MAILER",
  374: "MAIL.DELETE.MAILER",
  375: "MAIL.REPLY",
  376: "MAIL.REPLY.ALL",
  377: "MAIL.FORWARD",
  378: "MAIL.NEXT.LETTER",
  379: "DATA.LABEL",
  380: "INSERT.TITLE",
  381: "FONT.PROPERTIES",
  382: "MACRO.OPTIONS",
  383: "WORKBOOK.HIDE",
  384: "WORKBOOK.UNHIDE",
  385: "WORKBOOK.DELETE",
  386: "WORKBOOK.NAME",
  388: "GALLERY.CUSTOM",
  390: "ADD.CHART.AUTOFORMAT",
  391: "DELETE.CHART.AUTOFORMAT",
  392: "CHART.ADD.DATA",
  393: "AUTO.OUTLINE",
  394: "TAB.ORDER",
  395: "SHOW.DIALOG",
  396: "SELECT.ALL",
  397: "UNGROUP.SHEETS",
  398: "SUBTOTAL.CREATE",
  399: "SUBTOTAL.REMOVE",
  400: "RENAME.OBJECT",
  412: "WORKBOOK.SCROLL",
  413: "WORKBOOK.NEXT",
  414: "WORKBOOK.PREV",
  415: "WORKBOOK.TAB.SPLIT",
  416: "FULL.SCREEN",
  417: "WORKBOOK.PROTECT",
  420: "SCROLLBAR.PROPERTIES",
  421: "PIVOT.SHOW.PAGES",
  422: "TEXT.TO.COLUMNS",
  423: "FORMAT.CHARTTYPE",
  424: "LINK.FORMAT",
  425: "TRACER.DISPLAY",
  430: "TRACER.NAVIGATE",
  431: "TRACER.CLEAR",
  432: "TRACER.ERROR",
  433: "PIVOT.FIELD.GROUP",
  434: "PIVOT.FIELD.UNGROUP",
  435: "CHECKBOX.PROPERTIES",
  436: "LABEL.PROPERTIES",
  437: "LISTBOX.PROPERTIES",
  438: "EDITBOX.PROPERTIES",
  439: "PIVOT.REFRESH",
  440: "LINK.COMBO",
  441: "OPEN.TEXT",
  442: "HIDE.DIALOG",
  443: "SET.DIALOG.FOCUS",
  444: "ENABLE.OBJECT",
  445: "PUSHBUTTON.PROPERTIES",
  446: "SET.DIALOG.DEFAULT",
  447: "FILTER",
  448: "FILTER.SHOW.ALL",
  449: "CLEAR.OUTLINE",
  450: "FUNCTION.WIZARD",
  451: "ADD.LIST.ITEM",
  452: "SET.LIST.ITEM",
  453: "REMOVE.LIST.ITEM",
  454: "SELECT.LIST.ITEM",
  455: "SET.CONTROL.VALUE",
  456: "SAVE.COPY.AS",
  458: "OPTIONS.LISTS.ADD",
  459: "OPTIONS.LISTS.DELETE",
  460: "SERIES.AXES",
  461: "SERIES.X",
  462: "SERIES.Y",
  463: "ERRORBAR.X",
  464: "ERRORBAR.Y",
  465: "FORMAT.CHART",
  466: "SERIES.ORDER",
  467: "MAIL.LOGOFF",
  468: "CLEAR.ROUTING.SLIP",
  469: "APP.ACTIVATE.MICROSOFT",
  470: "MAIL.EDIT.MAILER",
  471: "ON.SHEET",
  472: "STANDARD.WIDTH",
  473: "SCENARIO.MERGE",
  474: "SUMMARY.INFO",
  475: "FIND.FILE",
  476: "ACTIVE.CELL.FONT",
  477: "ENABLE.TIPWIZARD",
  478: "VBA.MAKE.ADDIN",
  480: "INSERTDATATABLE",
  481: "WORKGROUP.OPTIONS",
  482: "MAIL.SEND.MAILER",
  485: "AUTOCORRECT",
  489: "POST.DOCUMENT",
  491: "PICKLIST",
  493: "VIEW.SHOW",
  494: "VIEW.DEFINE",
  495: "VIEW.DELETE",
  509: "SHEET.BACKGROUND",
  510: "INSERT.MAP.OBJECT",
  511: "OPTIONS.MENONO",
  517: "MSOCHECKS",
  518: "NORMAL",
  519: "LAYOUT",
  520: "RM.PRINT.AREA",
  521: "CLEAR.PRINT.AREA",
  522: "ADD.PRINT.AREA",
  523: "MOVE.BRK",
  545: "HIDECURR.NOTE",
  546: "HIDEALL.NOTES",
  547: "DELETE.NOTE",
  548: "TRAVERSE.NOTES",
  549: "ACTIVATE.NOTES",
  620: "PROTECT.REVISIONS",
  621: "UNPROTECT.REVISIONS",
  647: "OPTIONS.ME",
  653: "WEB.PUBLISH",
  667: "NEWWEBQUERY",
  673: "PIVOT.TABLE.CHART",
  753: "OPTIONS.SAVE",
  755: "OPTIONS.SPELL",
  808: "HIDEALL.INKANNOTS"
}, rl = {
  0: "COUNT",
  1: "IF",
  2: "ISNA",
  3: "ISERROR",
  4: "SUM",
  5: "AVERAGE",
  6: "MIN",
  7: "MAX",
  8: "ROW",
  9: "COLUMN",
  10: "NA",
  11: "NPV",
  12: "STDEV",
  13: "DOLLAR",
  14: "FIXED",
  15: "SIN",
  16: "COS",
  17: "TAN",
  18: "ATAN",
  19: "PI",
  20: "SQRT",
  21: "EXP",
  22: "LN",
  23: "LOG10",
  24: "ABS",
  25: "INT",
  26: "SIGN",
  27: "ROUND",
  28: "LOOKUP",
  29: "INDEX",
  30: "REPT",
  31: "MID",
  32: "LEN",
  33: "VALUE",
  34: "TRUE",
  35: "FALSE",
  36: "AND",
  37: "OR",
  38: "NOT",
  39: "MOD",
  40: "DCOUNT",
  41: "DSUM",
  42: "DAVERAGE",
  43: "DMIN",
  44: "DMAX",
  45: "DSTDEV",
  46: "VAR",
  47: "DVAR",
  48: "TEXT",
  49: "LINEST",
  50: "TREND",
  51: "LOGEST",
  52: "GROWTH",
  53: "GOTO",
  54: "HALT",
  55: "RETURN",
  56: "PV",
  57: "FV",
  58: "NPER",
  59: "PMT",
  60: "RATE",
  61: "MIRR",
  62: "IRR",
  63: "RAND",
  64: "MATCH",
  65: "DATE",
  66: "TIME",
  67: "DAY",
  68: "MONTH",
  69: "YEAR",
  70: "WEEKDAY",
  71: "HOUR",
  72: "MINUTE",
  73: "SECOND",
  74: "NOW",
  75: "AREAS",
  76: "ROWS",
  77: "COLUMNS",
  78: "OFFSET",
  79: "ABSREF",
  80: "RELREF",
  81: "ARGUMENT",
  82: "SEARCH",
  83: "TRANSPOSE",
  84: "ERROR",
  85: "STEP",
  86: "TYPE",
  87: "ECHO",
  88: "SET.NAME",
  89: "CALLER",
  90: "DEREF",
  91: "WINDOWS",
  92: "SERIES",
  93: "DOCUMENTS",
  94: "ACTIVE.CELL",
  95: "SELECTION",
  96: "RESULT",
  97: "ATAN2",
  98: "ASIN",
  99: "ACOS",
  100: "CHOOSE",
  101: "HLOOKUP",
  102: "VLOOKUP",
  103: "LINKS",
  104: "INPUT",
  105: "ISREF",
  106: "GET.FORMULA",
  107: "GET.NAME",
  108: "SET.VALUE",
  109: "LOG",
  110: "EXEC",
  111: "CHAR",
  112: "LOWER",
  113: "UPPER",
  114: "PROPER",
  115: "LEFT",
  116: "RIGHT",
  117: "EXACT",
  118: "TRIM",
  119: "REPLACE",
  120: "SUBSTITUTE",
  121: "CODE",
  122: "NAMES",
  123: "DIRECTORY",
  124: "FIND",
  125: "CELL",
  126: "ISERR",
  127: "ISTEXT",
  128: "ISNUMBER",
  129: "ISBLANK",
  130: "T",
  131: "N",
  132: "FOPEN",
  133: "FCLOSE",
  134: "FSIZE",
  135: "FREADLN",
  136: "FREAD",
  137: "FWRITELN",
  138: "FWRITE",
  139: "FPOS",
  140: "DATEVALUE",
  141: "TIMEVALUE",
  142: "SLN",
  143: "SYD",
  144: "DDB",
  145: "GET.DEF",
  146: "REFTEXT",
  147: "TEXTREF",
  148: "INDIRECT",
  149: "REGISTER",
  150: "CALL",
  151: "ADD.BAR",
  152: "ADD.MENU",
  153: "ADD.COMMAND",
  154: "ENABLE.COMMAND",
  155: "CHECK.COMMAND",
  156: "RENAME.COMMAND",
  157: "SHOW.BAR",
  158: "DELETE.MENU",
  159: "DELETE.COMMAND",
  160: "GET.CHART.ITEM",
  161: "DIALOG.BOX",
  162: "CLEAN",
  163: "MDETERM",
  164: "MINVERSE",
  165: "MMULT",
  166: "FILES",
  167: "IPMT",
  168: "PPMT",
  169: "COUNTA",
  170: "CANCEL.KEY",
  171: "FOR",
  172: "WHILE",
  173: "BREAK",
  174: "NEXT",
  175: "INITIATE",
  176: "REQUEST",
  177: "POKE",
  178: "EXECUTE",
  179: "TERMINATE",
  180: "RESTART",
  181: "HELP",
  182: "GET.BAR",
  183: "PRODUCT",
  184: "FACT",
  185: "GET.CELL",
  186: "GET.WORKSPACE",
  187: "GET.WINDOW",
  188: "GET.DOCUMENT",
  189: "DPRODUCT",
  190: "ISNONTEXT",
  191: "GET.NOTE",
  192: "NOTE",
  193: "STDEVP",
  194: "VARP",
  195: "DSTDEVP",
  196: "DVARP",
  197: "TRUNC",
  198: "ISLOGICAL",
  199: "DCOUNTA",
  200: "DELETE.BAR",
  201: "UNREGISTER",
  204: "USDOLLAR",
  205: "FINDB",
  206: "SEARCHB",
  207: "REPLACEB",
  208: "LEFTB",
  209: "RIGHTB",
  210: "MIDB",
  211: "LENB",
  212: "ROUNDUP",
  213: "ROUNDDOWN",
  214: "ASC",
  215: "DBCS",
  216: "RANK",
  219: "ADDRESS",
  220: "DAYS360",
  221: "TODAY",
  222: "VDB",
  223: "ELSE",
  224: "ELSE.IF",
  225: "END.IF",
  226: "FOR.CELL",
  227: "MEDIAN",
  228: "SUMPRODUCT",
  229: "SINH",
  230: "COSH",
  231: "TANH",
  232: "ASINH",
  233: "ACOSH",
  234: "ATANH",
  235: "DGET",
  236: "CREATE.OBJECT",
  237: "VOLATILE",
  238: "LAST.ERROR",
  239: "CUSTOM.UNDO",
  240: "CUSTOM.REPEAT",
  241: "FORMULA.CONVERT",
  242: "GET.LINK.INFO",
  243: "TEXT.BOX",
  244: "INFO",
  245: "GROUP",
  246: "GET.OBJECT",
  247: "DB",
  248: "PAUSE",
  251: "RESUME",
  252: "FREQUENCY",
  253: "ADD.TOOLBAR",
  254: "DELETE.TOOLBAR",
  255: "User",
  256: "RESET.TOOLBAR",
  257: "EVALUATE",
  258: "GET.TOOLBAR",
  259: "GET.TOOL",
  260: "SPELLING.CHECK",
  261: "ERROR.TYPE",
  262: "APP.TITLE",
  263: "WINDOW.TITLE",
  264: "SAVE.TOOLBAR",
  265: "ENABLE.TOOL",
  266: "PRESS.TOOL",
  267: "REGISTER.ID",
  268: "GET.WORKBOOK",
  269: "AVEDEV",
  270: "BETADIST",
  271: "GAMMALN",
  272: "BETAINV",
  273: "BINOMDIST",
  274: "CHIDIST",
  275: "CHIINV",
  276: "COMBIN",
  277: "CONFIDENCE",
  278: "CRITBINOM",
  279: "EVEN",
  280: "EXPONDIST",
  281: "FDIST",
  282: "FINV",
  283: "FISHER",
  284: "FISHERINV",
  285: "FLOOR",
  286: "GAMMADIST",
  287: "GAMMAINV",
  288: "CEILING",
  289: "HYPGEOMDIST",
  290: "LOGNORMDIST",
  291: "LOGINV",
  292: "NEGBINOMDIST",
  293: "NORMDIST",
  294: "NORMSDIST",
  295: "NORMINV",
  296: "NORMSINV",
  297: "STANDARDIZE",
  298: "ODD",
  299: "PERMUT",
  300: "POISSON",
  301: "TDIST",
  302: "WEIBULL",
  303: "SUMXMY2",
  304: "SUMX2MY2",
  305: "SUMX2PY2",
  306: "CHITEST",
  307: "CORREL",
  308: "COVAR",
  309: "FORECAST",
  310: "FTEST",
  311: "INTERCEPT",
  312: "PEARSON",
  313: "RSQ",
  314: "STEYX",
  315: "SLOPE",
  316: "TTEST",
  317: "PROB",
  318: "DEVSQ",
  319: "GEOMEAN",
  320: "HARMEAN",
  321: "SUMSQ",
  322: "KURT",
  323: "SKEW",
  324: "ZTEST",
  325: "LARGE",
  326: "SMALL",
  327: "QUARTILE",
  328: "PERCENTILE",
  329: "PERCENTRANK",
  330: "MODE",
  331: "TRIMMEAN",
  332: "TINV",
  334: "MOVIE.COMMAND",
  335: "GET.MOVIE",
  336: "CONCATENATE",
  337: "POWER",
  338: "PIVOT.ADD.DATA",
  339: "GET.PIVOT.TABLE",
  340: "GET.PIVOT.FIELD",
  341: "GET.PIVOT.ITEM",
  342: "RADIANS",
  343: "DEGREES",
  344: "SUBTOTAL",
  345: "SUMIF",
  346: "COUNTIF",
  347: "COUNTBLANK",
  348: "SCENARIO.GET",
  349: "OPTIONS.LISTS.GET",
  350: "ISPMT",
  351: "DATEDIF",
  352: "DATESTRING",
  353: "NUMBERSTRING",
  354: "ROMAN",
  355: "OPEN.DIALOG",
  356: "SAVE.DIALOG",
  357: "VIEW.GET",
  358: "GETPIVOTDATA",
  359: "HYPERLINK",
  360: "PHONETIC",
  361: "AVERAGEA",
  362: "MAXA",
  363: "MINA",
  364: "STDEVPA",
  365: "VARPA",
  366: "STDEVA",
  367: "VARA",
  368: "BAHTTEXT",
  369: "THAIDAYOFWEEK",
  370: "THAIDIGIT",
  371: "THAIMONTHOFYEAR",
  372: "THAINUMSOUND",
  373: "THAINUMSTRING",
  374: "THAISTRINGLENGTH",
  375: "ISTHAIDIGIT",
  376: "ROUNDBAHTDOWN",
  377: "ROUNDBAHTUP",
  378: "THAIYEAR",
  379: "RTD",
  380: "CUBEVALUE",
  381: "CUBEMEMBER",
  382: "CUBEMEMBERPROPERTY",
  383: "CUBERANKEDMEMBER",
  384: "HEX2BIN",
  385: "HEX2DEC",
  386: "HEX2OCT",
  387: "DEC2BIN",
  388: "DEC2HEX",
  389: "DEC2OCT",
  390: "OCT2BIN",
  391: "OCT2HEX",
  392: "OCT2DEC",
  393: "BIN2DEC",
  394: "BIN2OCT",
  395: "BIN2HEX",
  396: "IMSUB",
  397: "IMDIV",
  398: "IMPOWER",
  399: "IMABS",
  400: "IMSQRT",
  401: "IMLN",
  402: "IMLOG2",
  403: "IMLOG10",
  404: "IMSIN",
  405: "IMCOS",
  406: "IMEXP",
  407: "IMARGUMENT",
  408: "IMCONJUGATE",
  409: "IMAGINARY",
  410: "IMREAL",
  411: "COMPLEX",
  412: "IMSUM",
  413: "IMPRODUCT",
  414: "SERIESSUM",
  415: "FACTDOUBLE",
  416: "SQRTPI",
  417: "QUOTIENT",
  418: "DELTA",
  419: "GESTEP",
  420: "ISEVEN",
  421: "ISODD",
  422: "MROUND",
  423: "ERF",
  424: "ERFC",
  425: "BESSELJ",
  426: "BESSELK",
  427: "BESSELY",
  428: "BESSELI",
  429: "XIRR",
  430: "XNPV",
  431: "PRICEMAT",
  432: "YIELDMAT",
  433: "INTRATE",
  434: "RECEIVED",
  435: "DISC",
  436: "PRICEDISC",
  437: "YIELDDISC",
  438: "TBILLEQ",
  439: "TBILLPRICE",
  440: "TBILLYIELD",
  441: "PRICE",
  442: "YIELD",
  443: "DOLLARDE",
  444: "DOLLARFR",
  445: "NOMINAL",
  446: "EFFECT",
  447: "CUMPRINC",
  448: "CUMIPMT",
  449: "EDATE",
  450: "EOMONTH",
  451: "YEARFRAC",
  452: "COUPDAYBS",
  453: "COUPDAYS",
  454: "COUPDAYSNC",
  455: "COUPNCD",
  456: "COUPNUM",
  457: "COUPPCD",
  458: "DURATION",
  459: "MDURATION",
  460: "ODDLPRICE",
  461: "ODDLYIELD",
  462: "ODDFPRICE",
  463: "ODDFYIELD",
  464: "RANDBETWEEN",
  465: "WEEKNUM",
  466: "AMORDEGRC",
  467: "AMORLINC",
  468: "CONVERT",
  724: "SHEETJS",
  469: "ACCRINT",
  470: "ACCRINTM",
  471: "WORKDAY",
  472: "NETWORKDAYS",
  473: "GCD",
  474: "MULTINOMIAL",
  475: "LCM",
  476: "FVSCHEDULE",
  477: "CUBEKPIMEMBER",
  478: "CUBESET",
  479: "CUBESETCOUNT",
  480: "IFERROR",
  481: "COUNTIFS",
  482: "SUMIFS",
  483: "AVERAGEIF",
  484: "AVERAGEIFS"
}, t2 = {
  2: 1,
  3: 1,
  10: 0,
  15: 1,
  16: 1,
  17: 1,
  18: 1,
  19: 0,
  20: 1,
  21: 1,
  22: 1,
  23: 1,
  24: 1,
  25: 1,
  26: 1,
  27: 2,
  30: 2,
  31: 3,
  32: 1,
  33: 1,
  34: 0,
  35: 0,
  38: 1,
  39: 2,
  40: 3,
  41: 3,
  42: 3,
  43: 3,
  44: 3,
  45: 3,
  47: 3,
  48: 2,
  53: 1,
  61: 3,
  63: 0,
  65: 3,
  66: 3,
  67: 1,
  68: 1,
  69: 1,
  70: 1,
  71: 1,
  72: 1,
  73: 1,
  74: 0,
  75: 1,
  76: 1,
  77: 1,
  79: 2,
  80: 2,
  83: 1,
  85: 0,
  86: 1,
  89: 0,
  90: 1,
  94: 0,
  95: 0,
  97: 2,
  98: 1,
  99: 1,
  101: 3,
  102: 3,
  105: 1,
  106: 1,
  108: 2,
  111: 1,
  112: 1,
  113: 1,
  114: 1,
  117: 2,
  118: 1,
  119: 4,
  121: 1,
  126: 1,
  127: 1,
  128: 1,
  129: 1,
  130: 1,
  131: 1,
  133: 1,
  134: 1,
  135: 1,
  136: 2,
  137: 2,
  138: 2,
  140: 1,
  141: 1,
  142: 3,
  143: 4,
  144: 4,
  161: 1,
  162: 1,
  163: 1,
  164: 1,
  165: 2,
  172: 1,
  175: 2,
  176: 2,
  177: 3,
  178: 2,
  179: 1,
  184: 1,
  186: 1,
  189: 3,
  190: 1,
  195: 3,
  196: 3,
  197: 1,
  198: 1,
  199: 3,
  201: 1,
  207: 4,
  210: 3,
  211: 1,
  212: 2,
  213: 2,
  214: 1,
  215: 1,
  225: 0,
  229: 1,
  230: 1,
  231: 1,
  232: 1,
  233: 1,
  234: 1,
  235: 3,
  244: 1,
  247: 4,
  252: 2,
  257: 1,
  261: 1,
  271: 1,
  273: 4,
  274: 2,
  275: 2,
  276: 2,
  277: 3,
  278: 3,
  279: 1,
  280: 3,
  281: 3,
  282: 3,
  283: 1,
  284: 1,
  285: 2,
  286: 4,
  287: 3,
  288: 2,
  289: 4,
  290: 3,
  291: 3,
  292: 3,
  293: 4,
  294: 1,
  295: 3,
  296: 1,
  297: 3,
  298: 1,
  299: 2,
  300: 3,
  301: 3,
  302: 4,
  303: 2,
  304: 2,
  305: 2,
  306: 2,
  307: 2,
  308: 2,
  309: 3,
  310: 2,
  311: 2,
  312: 2,
  313: 2,
  314: 2,
  315: 2,
  316: 4,
  325: 2,
  326: 2,
  327: 2,
  328: 2,
  331: 2,
  332: 2,
  337: 2,
  342: 1,
  343: 1,
  346: 2,
  347: 1,
  350: 4,
  351: 3,
  352: 1,
  353: 2,
  360: 1,
  368: 1,
  369: 1,
  370: 1,
  371: 1,
  372: 1,
  373: 1,
  374: 1,
  375: 1,
  376: 1,
  377: 1,
  378: 1,
  382: 3,
  385: 1,
  392: 1,
  393: 1,
  396: 2,
  397: 2,
  398: 2,
  399: 1,
  400: 1,
  401: 1,
  402: 1,
  403: 1,
  404: 1,
  405: 1,
  406: 1,
  407: 1,
  408: 1,
  409: 1,
  410: 1,
  414: 4,
  415: 1,
  416: 1,
  417: 2,
  420: 1,
  421: 1,
  422: 2,
  424: 1,
  425: 2,
  426: 2,
  427: 2,
  428: 2,
  430: 3,
  438: 3,
  439: 3,
  440: 3,
  443: 2,
  444: 2,
  445: 2,
  446: 2,
  447: 6,
  448: 6,
  449: 2,
  450: 2,
  464: 2,
  468: 3,
  476: 2,
  479: 1,
  480: 2,
  65535: 0
};
function $f(e) {
  return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(r, t) {
    return t.replace(/\./g, "");
  }), e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function r2(e) {
  var r = "of:=" + e.replace(h0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return r.replace(/;/g, "|").replace(/,/g, ";");
}
function us(e) {
  var r = e.split(":"), t = r[0].split(".")[0];
  return [t, r[0].split(".")[1] + (r.length > 1 ? ":" + (r[1].split(".")[1] || r[1].split(".")[0]) : "")];
}
function a2(e) {
  return e.replace(/\./, "!");
}
var Nn = {}, en = {}, Bn = typeof Map < "u";
function p0(e, r, t) {
  var a = 0, n = e.length;
  if (t) {
    if (Bn ? t.has(r) : Object.prototype.hasOwnProperty.call(t, r)) {
      for (var i = Bn ? t.get(r) : t[r]; a < i.length; ++a)
        if (e[i[a]].t === r)
          return e.Count++, i[a];
    }
  } else for (; a < n; ++a)
    if (e[a].t === r)
      return e.Count++, a;
  return e[n] = { t: r }, e.Count++, e.Unique++, t && (Bn ? (t.has(r) || t.set(r, []), t.get(r).push(n)) : (Object.prototype.hasOwnProperty.call(t, r) || (t[r] = []), t[r].push(n))), n;
}
function Ki(e, r) {
  var t = { min: e + 1, max: e + 1 }, a = -1;
  return r.MDW && (Rt = r.MDW), r.width != null ? t.customWidth = 1 : r.wpx != null ? a = Gn(r.wpx) : r.wch != null && (a = r.wch), a > -1 ? (t.width = Ri(a), t.customWidth = 1) : r.width != null && (t.width = r.width), r.hidden && (t.hidden = !0), r.level != null && (t.outlineLevel = t.level = r.level), t;
}
function Aa(e, r) {
  if (e) {
    var t = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    r == "xlml" && (t = [1, 1, 1, 1, 0.5, 0.5]), e.left == null && (e.left = t[0]), e.right == null && (e.right = t[1]), e.top == null && (e.top = t[2]), e.bottom == null && (e.bottom = t[3]), e.header == null && (e.header = t[4]), e.footer == null && (e.footer = t[5]);
  }
}
function da(e, r, t) {
  var a = t.revssf[r.z != null ? r.z : "General"], n = 60, i = e.length;
  if (a == null && t.ssf) {
    for (; n < 392; ++n) if (t.ssf[n] == null) {
      Vr(r.z, n), t.ssf[n] = r.z, t.revssf[r.z] = a = n;
      break;
    }
  }
  for (n = 0; n != i; ++n) if (e[n].numFmtId === a) return n;
  return e[i] = {
    numFmtId: a,
    fontId: 0,
    fillId: 0,
    borderId: 0,
    xfId: 0,
    applyNumberFormat: 1
  }, i;
}
function al(e, r, t, a, n, i) {
  try {
    a.cellNF && (e.z = Se[r]);
  } catch (f) {
    if (a.WTF) throw f;
  }
  if (!(e.t === "z" && !a.cellStyles)) {
    if (e.t === "d" && typeof e.v == "string" && (e.v = tt(e.v)), (!a || a.cellText !== !1) && e.t !== "z") try {
      if (Se[r] == null && Vr(eh[r] || "General", r), e.t === "e") e.w = e.w || Jr[e.v];
      else if (r === 0)
        if (e.t === "n")
          (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Un(e.v);
        else if (e.t === "d") {
          var s = kt(e.v);
          (s | 0) === s ? e.w = s.toString(10) : e.w = Un(s);
        } else {
          if (e.v === void 0) return "";
          e.w = Fa(e.v, en);
        }
      else e.t === "d" ? e.w = mr(r, kt(e.v), en) : e.w = mr(r, e.v, en);
    } catch (f) {
      if (a.WTF) throw f;
    }
    if (a.cellStyles && t != null)
      try {
        e.s = i.Fills[t], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = Pi(n.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), a.WTF && (e.s.fgColor.raw_rgb = n.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = Pi(n.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), a.WTF && (e.s.bgColor.raw_rgb = n.themeElements.clrScheme[e.s.bgColor.theme].rgb));
      } catch (f) {
        if (a.WTF && i.Fills) throw f;
      }
  }
}
function n2(e, r, t) {
  if (e && e["!ref"]) {
    var a = $e(e["!ref"]);
    if (a.e.c < a.s.c || a.e.r < a.s.r) throw new Error("Bad range (" + t + "): " + e["!ref"]);
  }
}
function i2(e, r) {
  var t = $e(r);
  t.s.r <= t.e.r && t.s.c <= t.e.c && t.s.r >= 0 && t.s.c >= 0 && (e["!ref"] = be(t));
}
var s2 = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, f2 = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, o2 = /<(?:\w:)?hyperlink [^>]*>/mg, c2 = /"(\w*:\w*)"/, l2 = /<(?:\w:)?col\b[^>]*[\/]?>/g, u2 = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, h2 = /<(?:\w:)?pageMargins[^>]*\/>/g, nl = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, d2 = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, x2 = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function p2(e, r, t, a, n, i, s) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var f = r.dense ? [] : {}, o = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, c = "", l = "", u = e.match(f2);
  u ? (c = e.slice(0, u.index), l = e.slice(u.index + u[0].length)) : c = l = e;
  var h = c.match(nl);
  h ? m0(h[0], f, n, t) : (h = c.match(d2)) && g2(h[0], h[1] || "", f, n, t);
  var x = (c.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
  if (x > 0) {
    var p = c.slice(x, x + 50).match(c2);
    p && i2(f, p[1]);
  }
  var d = c.match(x2);
  d && d[1] && I2(d[1], n);
  var m = [];
  if (r.cellStyles) {
    var w = c.match(l2);
    w && T2(m, w);
  }
  u && B2(u[1], f, r, o, i, s);
  var S = l.match(u2);
  S && (f["!autofilter"] = F2(S[0]));
  var v = [], N = l.match(s2);
  if (N) for (x = 0; x != N.length; ++x)
    v[x] = $e(N[x].slice(N[x].indexOf('"') + 1));
  var E = l.match(o2);
  E && S2(f, E, a);
  var O = l.match(h2);
  if (O && (f["!margins"] = E2(ke(O[0]))), !f["!ref"] && o.e.c >= o.s.c && o.e.r >= o.s.r && (f["!ref"] = be(o)), r.sheetRows > 0 && f["!ref"]) {
    var T = $e(f["!ref"]);
    r.sheetRows <= +T.e.r && (T.e.r = r.sheetRows - 1, T.e.r > o.e.r && (T.e.r = o.e.r), T.e.r < T.s.r && (T.s.r = T.e.r), T.e.c > o.e.c && (T.e.c = o.e.c), T.e.c < T.s.c && (T.s.c = T.e.c), f["!fullref"] = f["!ref"], f["!ref"] = be(T));
  }
  return m.length > 0 && (f["!cols"] = m), v.length > 0 && (f["!merges"] = v), f;
}
function m2(e) {
  if (e.length === 0) return "";
  for (var r = '<mergeCells count="' + e.length + '">', t = 0; t != e.length; ++t) r += '<mergeCell ref="' + be(e[t]) + '"/>';
  return r + "</mergeCells>";
}
function m0(e, r, t, a) {
  var n = ke(e);
  t.Sheets[a] || (t.Sheets[a] = {}), n.codeName && (t.Sheets[a].CodeName = We(Ke(n.codeName)));
}
function g2(e, r, t, a, n) {
  m0(e.slice(0, e.indexOf(">")), t, a, n);
}
function v2(e, r, t, a, n) {
  var i = !1, s = {}, f = null;
  if (a.bookType !== "xlsx" && r.vbaraw) {
    var o = r.SheetNames[t];
    try {
      r.Workbook && (o = r.Workbook.Sheets[t].CodeName || o);
    } catch {
    }
    i = !0, s.codeName = Nr(Xe(o));
  }
  if (e && e["!outline"]) {
    var c = { summaryBelow: 1, summaryRight: 1 };
    e["!outline"].above && (c.summaryBelow = 0), e["!outline"].left && (c.summaryRight = 0), f = (f || "") + ce("outlinePr", null, c);
  }
  !i && !f || (n[n.length] = ce("sheetPr", f, s));
}
var w2 = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"], _2 = [
  "formatColumns",
  "formatRows",
  "formatCells",
  "insertColumns",
  "insertRows",
  "insertHyperlinks",
  "deleteColumns",
  "deleteRows",
  "sort",
  "autoFilter",
  "pivotTables"
];
function y2(e) {
  var r = { sheet: 1 };
  return w2.forEach(function(t) {
    e[t] != null && e[t] && (r[t] = "1");
  }), _2.forEach(function(t) {
    e[t] != null && !e[t] && (r[t] = "0");
  }), e.password && (r.password = c0(e.password).toString(16).toUpperCase()), ce("sheetProtection", null, r);
}
function S2(e, r, t) {
  for (var a = Array.isArray(e), n = 0; n != r.length; ++n) {
    var i = ke(Ke(r[n]), !0);
    if (!i.ref) return;
    var s = ((t || {})["!id"] || [])[i.id];
    s ? (i.Target = s.Target, i.location && (i.Target += "#" + We(i.location))) : (i.Target = "#" + We(i.location), s = { Target: i.Target, TargetMode: "Internal" }), i.Rel = s, i.tooltip && (i.Tooltip = i.tooltip, delete i.tooltip);
    for (var f = $e(i.ref), o = f.s.r; o <= f.e.r; ++o) for (var c = f.s.c; c <= f.e.c; ++c) {
      var l = Ee({ c, r: o });
      a ? (e[o] || (e[o] = []), e[o][c] || (e[o][c] = { t: "z", v: void 0 }), e[o][c].l = i) : (e[l] || (e[l] = { t: "z", v: void 0 }), e[l].l = i);
    }
  }
}
function E2(e) {
  var r = {};
  return ["left", "right", "top", "bottom", "header", "footer"].forEach(function(t) {
    e[t] && (r[t] = parseFloat(e[t]));
  }), r;
}
function k2(e) {
  return Aa(e), ce("pageMargins", null, e);
}
function T2(e, r) {
  for (var t = !1, a = 0; a != r.length; ++a) {
    var n = ke(r[a], !0);
    n.hidden && (n.hidden = et(n.hidden));
    var i = parseInt(n.min, 10) - 1, s = parseInt(n.max, 10) - 1;
    for (n.outlineLevel && (n.level = +n.outlineLevel || 0), delete n.min, delete n.max, n.width = +n.width, !t && n.width && (t = !0, l0(n.width)), sa(n); i <= s; ) e[i++] = rt(n);
  }
}
function A2(e, r) {
  for (var t = ["<cols>"], a, n = 0; n != r.length; ++n)
    (a = r[n]) && (t[t.length] = ce("col", null, Ki(n, a)));
  return t[t.length] = "</cols>", t.join("");
}
function F2(e) {
  var r = { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
  return r;
}
function b2(e, r, t, a) {
  var n = typeof e.ref == "string" ? e.ref : be(e.ref);
  t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
  var i = t.Workbook.Names, s = Kt(n);
  s.s.r == s.e.r && (s.e.r = Kt(r["!ref"]).e.r, n = be(s));
  for (var f = 0; f < i.length; ++f) {
    var o = i[f];
    if (o.Name == "_xlnm._FilterDatabase" && o.Sheet == a) {
      o.Ref = "'" + t.SheetNames[a] + "'!" + n;
      break;
    }
  }
  return f == i.length && i.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + n }), ce("autoFilter", null, { ref: n });
}
var C2 = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function I2(e, r) {
  r.Views || (r.Views = [{}]), (e.match(C2) || []).forEach(function(t, a) {
    var n = ke(t);
    r.Views[a] || (r.Views[a] = {}), +n.zoomScale && (r.Views[a].zoom = +n.zoomScale), et(n.rightToLeft) && (r.Views[a].RTL = !0);
  });
}
function O2(e, r, t, a) {
  var n = { workbookViewId: "0" };
  return (((a || {}).Workbook || {}).Views || [])[0] && (n.rightToLeft = a.Workbook.Views[0].RTL ? "1" : "0"), ce("sheetViews", ce("sheetView", null, n), {});
}
function N2(e, r, t, a) {
  if (e.c && t["!comments"].push([r, e.c]), e.v === void 0 && typeof e.f != "string" || e.t === "z" && !e.f) return "";
  var n = "", i = e.t, s = e.v;
  if (e.t !== "z") switch (e.t) {
    case "b":
      n = e.v ? "1" : "0";
      break;
    case "n":
      n = "" + e.v;
      break;
    case "e":
      n = Jr[e.v];
      break;
    case "d":
      a && a.cellDates ? n = tt(e.v, -1).toISOString() : (e = rt(e), e.t = "n", n = "" + (e.v = kt(tt(e.v)))), typeof e.z > "u" && (e.z = Se[14]);
      break;
    default:
      n = e.v;
      break;
  }
  var f = It("v", Xe(n)), o = { r }, c = da(a.cellXfs, e, a);
  switch (c !== 0 && (o.s = c), e.t) {
    case "n":
      break;
    case "d":
      o.t = "d";
      break;
    case "b":
      o.t = "b";
      break;
    case "e":
      o.t = "e";
      break;
    case "z":
      break;
    default:
      if (e.v == null) {
        delete e.t;
        break;
      }
      if (e.v.length > 32767) throw new Error("Text length must not exceed 32767 characters");
      if (a && a.bookSST) {
        f = It("v", "" + p0(a.Strings, e.v, a.revStrings)), o.t = "s";
        break;
      }
      o.t = "str";
      break;
  }
  if (e.t != i && (e.t = i, e.v = s), typeof e.f == "string" && e.f) {
    var l = e.F && e.F.slice(0, r.length) == r ? { t: "array", ref: e.F } : null;
    f = ce("f", Xe(e.f), l) + (e.v != null ? f : "");
  }
  return e.l && t["!links"].push([r, e.l]), e.D && (o.cm = 1), ce("c", f, o);
}
var B2 = /* @__PURE__ */ function() {
  var e = /<(?:\w+:)?c[ \/>]/, r = /<\/(?:\w+:)?row>/, t = /r=["']([^"']*)["']/, a = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, n = /ref=["']([^"']*)["']/, i = Wn("v"), s = Wn("f");
  return function(o, c, l, u, h, x) {
    for (var p = 0, d = "", m = [], w = [], S = 0, v = 0, N = 0, E = "", O, T, U = 0, C = 0, D, M, B = 0, Y = 0, ue = Array.isArray(x.CellXf), W, ee = [], ae = [], Le = Array.isArray(c), H = [], ye = {}, Te = !1, I = !!l.sheetStubs, L = o.split(r), P = 0, R = L.length; P != R; ++P) {
      d = L[P].trim();
      var Q = d.length;
      if (Q !== 0) {
        var fe = 0;
        e: for (p = 0; p < Q; ++p) switch (
          /*x.charCodeAt(ri)*/
          d[p]
        ) {
          case ">":
            if (
              /*x.charCodeAt(ri-1) != 47*/
              d[p - 1] != "/"
            ) {
              ++p;
              break e;
            }
            if (l && l.cellStyles) {
              if (T = ke(d.slice(fe, p), !0), U = T.r != null ? parseInt(T.r, 10) : U + 1, C = -1, l.sheetRows && l.sheetRows < U) continue;
              ye = {}, Te = !1, T.ht && (Te = !0, ye.hpt = parseFloat(T.ht), ye.hpx = an(ye.hpt)), T.hidden == "1" && (Te = !0, ye.hidden = !0), T.outlineLevel != null && (Te = !0, ye.level = +T.outlineLevel), Te && (H[U - 1] = ye);
            }
            break;
          case "<":
            fe = p;
            break;
        }
        if (fe >= p) break;
        if (T = ke(d.slice(fe, p), !0), U = T.r != null ? parseInt(T.r, 10) : U + 1, C = -1, !(l.sheetRows && l.sheetRows < U)) {
          u.s.r > U - 1 && (u.s.r = U - 1), u.e.r < U - 1 && (u.e.r = U - 1), l && l.cellStyles && (ye = {}, Te = !1, T.ht && (Te = !0, ye.hpt = parseFloat(T.ht), ye.hpx = an(ye.hpt)), T.hidden == "1" && (Te = !0, ye.hidden = !0), T.outlineLevel != null && (Te = !0, ye.level = +T.outlineLevel), Te && (H[U - 1] = ye)), m = d.slice(p).split(e);
          for (var oe = 0; oe != m.length && m[oe].trim().charAt(0) == "<"; ++oe) ;
          for (m = m.slice(oe), p = 0; p != m.length; ++p)
            if (d = m[p].trim(), d.length !== 0) {
              if (w = d.match(t), S = p, v = 0, N = 0, d = "<c " + (d.slice(0, 1) == "<" ? ">" : "") + d, w != null && w.length === 2) {
                for (S = 0, E = w[1], v = 0; v != E.length && !((N = E.charCodeAt(v) - 64) < 1 || N > 26); ++v)
                  S = 26 * S + N;
                --S, C = S;
              } else ++C;
              for (v = 0; v != d.length && d.charCodeAt(v) !== 62; ++v) ;
              if (++v, T = ke(d.slice(0, v), !0), T.r || (T.r = Ee({ r: U - 1, c: C })), E = d.slice(v), O = { t: "" }, (w = E.match(i)) != null && /*::cref != null && */
              w[1] !== "" && (O.v = We(w[1])), l.cellFormula) {
                if ((w = E.match(s)) != null && /*::cref != null && */
                w[1] !== "") {
                  if (O.f = We(Ke(w[1])).replace(/\r\n/g, `
`), l.xlfn || (O.f = Lf(O.f)), /*::cref != null && cref[0] != null && */
                  w[0].indexOf('t="array"') > -1)
                    O.F = (E.match(n) || [])[1], O.F.indexOf(":") > -1 && ee.push([$e(O.F), O.F]);
                  else if (
                    /*::cref != null && cref[0] != null && */
                    w[0].indexOf('t="shared"') > -1
                  ) {
                    M = ke(w[0]);
                    var ie = We(Ke(w[1]));
                    l.xlfn || (ie = Lf(ie)), ae[parseInt(M.si, 10)] = [M, ie, T.r];
                  }
                } else (w = E.match(/<f[^>]*\/>/)) && (M = ke(w[0]), ae[M.si] && (O.f = Cm(ae[M.si][1], ae[M.si][2], T.r)));
                var re = ft(T.r);
                for (v = 0; v < ee.length; ++v)
                  re.r >= ee[v][0].s.r && re.r <= ee[v][0].e.r && re.c >= ee[v][0].s.c && re.c <= ee[v][0].e.c && (O.F = ee[v][1]);
              }
              if (T.t == null && O.v === void 0)
                if (O.f || O.F)
                  O.v = 0, O.t = "n";
                else if (I) O.t = "z";
                else continue;
              else O.t = T.t || "n";
              switch (u.s.c > C && (u.s.c = C), u.e.c < C && (u.e.c = C), O.t) {
                case "n":
                  if (O.v == "" || O.v == null) {
                    if (!I) continue;
                    O.t = "z";
                  } else O.v = parseFloat(O.v);
                  break;
                case "s":
                  if (typeof O.v > "u") {
                    if (!I) continue;
                    O.t = "z";
                  } else
                    D = Nn[parseInt(O.v, 10)], O.v = D.t, O.r = D.r, l.cellHTML && (O.h = D.h);
                  break;
                case "str":
                  O.t = "s", O.v = O.v != null ? Ke(O.v) : "", l.cellHTML && (O.h = Ys(O.v));
                  break;
                case "inlineStr":
                  w = E.match(a), O.t = "s", w != null && (D = o0(w[1])) ? (O.v = D.t, l.cellHTML && (O.h = D.h)) : O.v = "";
                  break;
                case "b":
                  O.v = et(O.v);
                  break;
                case "d":
                  l.cellDates ? O.v = tt(O.v, 1) : (O.v = kt(tt(O.v, 1)), O.t = "n");
                  break;
                case "e":
                  (!l || l.cellText !== !1) && (O.w = O.v), O.v = sc[O.v];
                  break;
              }
              if (B = Y = 0, W = null, ue && T.s !== void 0 && (W = x.CellXf[T.s], W != null && (W.numFmtId != null && (B = W.numFmtId), l.cellStyles && W.fillId != null && (Y = W.fillId))), al(O, B, Y, l, h, x), l.cellDates && ue && O.t == "n" && fn(Se[B]) && (O.t = "d", O.v = ji(O.v)), T.cm && l.xlmeta) {
                var Ie = (l.xlmeta.Cell || [])[+T.cm - 1];
                Ie && Ie.type == "XLDAPR" && (O.D = !0);
              }
              if (Le) {
                var b = ft(T.r);
                c[b.r] || (c[b.r] = []), c[b.r][b.c] = O;
              } else c[T.r] = O;
            }
        }
      }
    }
    H.length > 0 && (c["!rows"] = H);
  };
}();
function D2(e, r, t, a) {
  var n = [], i = [], s = $e(e["!ref"]), f = "", o, c = "", l = [], u = 0, h = 0, x = e["!rows"], p = Array.isArray(e), d = { r: c }, m, w = -1;
  for (h = s.s.c; h <= s.e.c; ++h) l[h] = st(h);
  for (u = s.s.r; u <= s.e.r; ++u) {
    for (i = [], c = pt(u), h = s.s.c; h <= s.e.c; ++h) {
      o = l[h] + c;
      var S = p ? (e[u] || [])[h] : e[o];
      S !== void 0 && (f = N2(S, o, e, r)) != null && i.push(f);
    }
    (i.length > 0 || x && x[u]) && (d = { r: c }, x && x[u] && (m = x[u], m.hidden && (d.hidden = 1), w = -1, m.hpx ? w = Xn(m.hpx) : m.hpt && (w = m.hpt), w > -1 && (d.ht = w, d.customHeight = 1), m.level && (d.outlineLevel = m.level)), n[n.length] = ce("row", i.join(""), d));
  }
  if (x) for (; u < x.length; ++u)
    x && x[u] && (d = { r: u + 1 }, m = x[u], m.hidden && (d.hidden = 1), w = -1, m.hpx ? w = Xn(m.hpx) : m.hpt && (w = m.hpt), w > -1 && (d.ht = w, d.customHeight = 1), m.level && (d.outlineLevel = m.level), n[n.length] = ce("row", "", d));
  return n.join("");
}
function il(e, r, t, a) {
  var n = [mt, ce("worksheet", null, {
    xmlns: Da[0],
    "xmlns:r": Et.r
  })], i = t.SheetNames[e], s = 0, f = "", o = t.Sheets[i];
  o == null && (o = {});
  var c = o["!ref"] || "A1", l = $e(c);
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + c + " exceeds format limit A1:XFD1048576");
    l.e.c = Math.min(l.e.c, 16383), l.e.r = Math.min(l.e.c, 1048575), c = be(l);
  }
  a || (a = {}), o["!comments"] = [];
  var u = [];
  v2(o, t, e, r, n), n[n.length] = ce("dimension", null, { ref: c }), n[n.length] = O2(o, r, e, t), r.sheetFormat && (n[n.length] = ce("sheetFormatPr", null, {
    defaultRowHeight: r.sheetFormat.defaultRowHeight || "16",
    baseColWidth: r.sheetFormat.baseColWidth || "10",
    outlineLevelRow: r.sheetFormat.outlineLevelRow || "7"
  })), o["!cols"] != null && o["!cols"].length > 0 && (n[n.length] = A2(o, o["!cols"])), n[s = n.length] = "<sheetData/>", o["!links"] = [], o["!ref"] != null && (f = D2(o, r), f.length > 0 && (n[n.length] = f)), n.length > s + 1 && (n[n.length] = "</sheetData>", n[s] = n[s].replace("/>", ">")), o["!protect"] && (n[n.length] = y2(o["!protect"])), o["!autofilter"] != null && (n[n.length] = b2(o["!autofilter"], o, t, e)), o["!merges"] != null && o["!merges"].length > 0 && (n[n.length] = m2(o["!merges"]));
  var h = -1, x, p = -1;
  return (
    /*::(*/
    o["!links"].length > 0 && (n[n.length] = "<hyperlinks>", o["!links"].forEach(function(d) {
      d[1].Target && (x = { ref: d[0] }, d[1].Target.charAt(0) != "#" && (p = Ge(a, -1, Xe(d[1].Target).replace(/#.*$/, ""), Pe.HLINK), x["r:id"] = "rId" + p), (h = d[1].Target.indexOf("#")) > -1 && (x.location = Xe(d[1].Target.slice(h + 1))), d[1].Tooltip && (x.tooltip = Xe(d[1].Tooltip)), n[n.length] = ce("hyperlink", null, x));
    }), n[n.length] = "</hyperlinks>"), delete o["!links"], o["!margins"] != null && (n[n.length] = k2(o["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && (n[n.length] = It("ignoredErrors", ce("ignoredError", null, { numberStoredAsText: 1, sqref: c }))), u.length > 0 && (p = Ge(a, -1, "../drawings/drawing" + (e + 1) + ".xml", Pe.DRAW), n[n.length] = ce("drawing", null, { "r:id": "rId" + p }), o["!drawing"] = u), o["!comments"].length > 0 && (p = Ge(a, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Pe.VML), n[n.length] = ce("legacyDrawing", null, { "r:id": "rId" + p }), o["!legacy"] = p), n.length > 1 && (n[n.length] = "</worksheet>", n[1] = n[1].replace("/>", ">")), n.join("")
  );
}
function P2(e, r) {
  var t = {}, a = e.l + r;
  t.r = e.read_shift(4), e.l += 4;
  var n = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return e.l = a, i & 7 && (t.level = i & 7), i & 16 && (t.hidden = !0), i & 32 && (t.hpt = n / 20), t;
}
function R2(e, r, t) {
  var a = Z(145), n = (t["!rows"] || [])[e] || {};
  a.write_shift(4, e), a.write_shift(4, 0);
  var i = 320;
  n.hpx ? i = Xn(n.hpx) * 20 : n.hpt && (i = n.hpt * 20), a.write_shift(2, i), a.write_shift(1, 0);
  var s = 0;
  n.level && (s |= n.level), n.hidden && (s |= 16), (n.hpx || n.hpt) && (s |= 32), a.write_shift(1, s), a.write_shift(1, 0);
  var f = 0, o = a.l;
  a.l += 4;
  for (var c = { r: e, c: 0 }, l = 0; l < 16; ++l)
    if (!(r.s.c > l + 1 << 10 || r.e.c < l << 10)) {
      for (var u = -1, h = -1, x = l << 10; x < l + 1 << 10; ++x) {
        c.c = x;
        var p = Array.isArray(t) ? (t[c.r] || [])[c.c] : t[Ee(c)];
        p && (u < 0 && (u = x), h = x);
      }
      u < 0 || (++f, a.write_shift(4, u), a.write_shift(4, h));
    }
  var d = a.l;
  return a.l = o, a.write_shift(4, f), a.l = d, a.length > a.l ? a.slice(0, a.l) : a;
}
function L2(e, r, t, a) {
  var n = R2(a, t, r);
  (n.length > 17 || (r["!rows"] || [])[a]) && te(e, 0, n);
}
var M2 = Ma, U2 = ln;
function W2() {
}
function $2(e, r) {
  var t = {}, a = e[e.l];
  return ++e.l, t.above = !(a & 64), t.left = !(a & 128), e.l += 18, t.name = zh(e), t;
}
function H2(e, r, t) {
  t == null && (t = Z(84 + 4 * e.length));
  var a = 192;
  r && (r.above && (a &= -65), r.left && (a &= -129)), t.write_shift(1, a);
  for (var n = 1; n < 3; ++n) t.write_shift(1, 0);
  return Ni({ auto: 1 }, t), t.write_shift(-4, -1), t.write_shift(-4, -1), tc(e, t), t.slice(0, t.l);
}
function V2(e) {
  var r = gr(e);
  return [r];
}
function z2(e, r, t) {
  return t == null && (t = Z(8)), Pa(r, t);
}
function j2(e) {
  var r = Ra(e);
  return [r];
}
function G2(e, r, t) {
  return t == null && (t = Z(4)), La(r, t);
}
function X2(e) {
  var r = gr(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function Y2(e, r, t) {
  return t == null && (t = Z(9)), Pa(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function K2(e) {
  var r = Ra(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function J2(e, r, t) {
  return t == null && (t = Z(5)), La(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function Z2(e) {
  var r = gr(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function q2(e, r, t) {
  return t == null && (t = Z(9)), Pa(r, t), t.write_shift(1, e.v), t;
}
function Q2(e) {
  var r = Ra(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function ev(e, r, t) {
  return t == null && (t = Z(8)), La(r, t), t.write_shift(1, e.v), t.write_shift(2, 0), t.write_shift(1, 0), t;
}
function tv(e) {
  var r = gr(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function rv(e, r, t) {
  return t == null && (t = Z(12)), Pa(r, t), t.write_shift(4, r.v), t;
}
function av(e) {
  var r = Ra(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function nv(e, r, t) {
  return t == null && (t = Z(8)), La(r, t), t.write_shift(4, r.v), t;
}
function iv(e) {
  var r = gr(e), t = Mt(e);
  return [r, t, "n"];
}
function sv(e, r, t) {
  return t == null && (t = Z(16)), Pa(r, t), Ca(e.v, t), t;
}
function sl(e) {
  var r = Ra(e), t = Mt(e);
  return [r, t, "n"];
}
function fv(e, r, t) {
  return t == null && (t = Z(12)), La(r, t), Ca(e.v, t), t;
}
function ov(e) {
  var r = gr(e), t = a0(e);
  return [r, t, "n"];
}
function cv(e, r, t) {
  return t == null && (t = Z(12)), Pa(r, t), rc(e.v, t), t;
}
function lv(e) {
  var r = Ra(e), t = a0(e);
  return [r, t, "n"];
}
function uv(e, r, t) {
  return t == null && (t = Z(8)), La(r, t), rc(e.v, t), t;
}
function hv(e) {
  var r = gr(e), t = e0(e);
  return [r, t, "is"];
}
function dv(e) {
  var r = gr(e), t = Ut(e);
  return [r, t, "str"];
}
function xv(e, r, t) {
  return t == null && (t = Z(12 + 4 * e.v.length)), Pa(r, t), Ft(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function pv(e) {
  var r = Ra(e), t = Ut(e);
  return [r, t, "str"];
}
function mv(e, r, t) {
  return t == null && (t = Z(8 + 4 * e.v.length)), La(r, t), Ft(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function gv(e, r, t) {
  var a = e.l + r, n = gr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "b"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Yi(e, a - e.l, t);
    s[3] = Pt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function vv(e, r, t) {
  var a = e.l + r, n = gr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "e"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Yi(e, a - e.l, t);
    s[3] = Pt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function wv(e, r, t) {
  var a = e.l + r, n = gr(e);
  n.r = t["!row"];
  var i = Mt(e), s = [n, i, "n"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Yi(e, a - e.l, t);
    s[3] = Pt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function _v(e, r, t) {
  var a = e.l + r, n = gr(e);
  n.r = t["!row"];
  var i = Ut(e), s = [n, i, "str"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Yi(e, a - e.l, t);
    s[3] = Pt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
var yv = Ma, Sv = ln;
function Ev(e, r) {
  return r == null && (r = Z(4)), r.write_shift(4, e), r;
}
function kv(e, r) {
  var t = e.l + r, a = Ma(e), n = t0(e), i = Ut(e), s = Ut(e), f = Ut(e);
  e.l = t;
  var o = { rfx: a, relId: n, loc: i, display: f };
  return s && (o.Tooltip = s), o;
}
function Tv(e, r) {
  var t = Z(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  ln({ s: ft(e[0]), e: ft(e[0]) }, t), r0("rId" + r, t);
  var a = e[1].Target.indexOf("#"), n = a == -1 ? "" : e[1].Target.slice(a + 1);
  return Ft(n || "", t), Ft(e[1].Tooltip || "", t), Ft("", t), t.slice(0, t.l);
}
function Av() {
}
function Fv(e, r, t) {
  var a = e.l + r, n = ac(e), i = e.read_shift(1), s = [n];
  if (s[2] = i, t.cellFormula) {
    var f = Zg(e, a - e.l, t);
    s[1] = f;
  } else e.l = a;
  return s;
}
function bv(e, r, t) {
  var a = e.l + r, n = Ma(e), i = [n];
  if (t.cellFormula) {
    var s = Qg(e, a - e.l, t);
    i[1] = s, e.l = a;
  } else e.l = a;
  return i;
}
function Cv(e, r, t) {
  t == null && (t = Z(18));
  var a = Ki(e, r);
  t.write_shift(-4, e), t.write_shift(-4, e), t.write_shift(4, (a.width || 10) * 256), t.write_shift(
    4,
    0
    /*ixfe*/
  );
  var n = 0;
  return r.hidden && (n |= 1), typeof a.width == "number" && (n |= 2), r.level && (n |= r.level << 8), t.write_shift(2, n), t;
}
var fl = ["left", "right", "top", "bottom", "header", "footer"];
function Iv(e) {
  var r = {};
  return fl.forEach(function(t) {
    r[t] = Mt(e);
  }), r;
}
function Ov(e, r) {
  return r == null && (r = Z(6 * 8)), Aa(e), fl.forEach(function(t) {
    Ca(e[t], r);
  }), r;
}
function Nv(e) {
  var r = e.read_shift(2);
  return e.l += 28, { RTL: r & 32 };
}
function Bv(e, r, t) {
  t == null && (t = Z(30));
  var a = 924;
  return (((r || {}).Views || [])[0] || {}).RTL && (a |= 32), t.write_shift(2, a), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 100), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(4, 0), t;
}
function Dv(e) {
  var r = Z(24);
  return r.write_shift(4, 4), r.write_shift(4, 1), ln(e, r), r;
}
function Pv(e, r) {
  return r == null && (r = Z(16 * 4 + 2)), r.write_shift(2, e.password ? c0(e.password) : 0), r.write_shift(4, 1), [
    ["objects", !1],
    // fObjects
    ["scenarios", !1],
    // fScenarios
    ["formatCells", !0],
    // fFormatCells
    ["formatColumns", !0],
    // fFormatColumns
    ["formatRows", !0],
    // fFormatRows
    ["insertColumns", !0],
    // fInsertColumns
    ["insertRows", !0],
    // fInsertRows
    ["insertHyperlinks", !0],
    // fInsertHyperlinks
    ["deleteColumns", !0],
    // fDeleteColumns
    ["deleteRows", !0],
    // fDeleteRows
    ["selectLockedCells", !1],
    // fSelLockedCells
    ["sort", !0],
    // fSort
    ["autoFilter", !0],
    // fAutoFilter
    ["pivotTables", !0],
    // fPivotTables
    ["selectUnlockedCells", !1]
    // fSelUnlockedCells
  ].forEach(function(t) {
    t[1] ? r.write_shift(4, e[t[0]] != null && !e[t[0]] ? 1 : 0) : r.write_shift(4, e[t[0]] != null && e[t[0]] ? 0 : 1);
  }), r;
}
function Rv() {
}
function Lv() {
}
function Mv(e, r, t, a, n, i, s) {
  if (!e) return e;
  var f = r || {};
  a || (a = { "!id": {} });
  var o = f.dense ? [] : {}, c, l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, u = !1, h = !1, x, p, d, m, w, S, v, N, E, O = [];
  f.biff = 12, f["!row"] = 0;
  var T = 0, U = !1, C = [], D = {}, M = f.supbooks || /*::(*/
  n.supbooks || [[]];
  if (M.sharedf = D, M.arrayf = C, M.SheetNames = n.SheetNames || n.Sheets.map(function(Le) {
    return Le.name;
  }), !f.supbooks && (f.supbooks = M, n.Names))
    for (var B = 0; B < n.Names.length; ++B) M[0][B + 1] = n.Names[B];
  var Y = [], ue = [], W = !1;
  Yn[16] = { n: "BrtShortReal", f: sl };
  var ee;
  if (Kr(e, function(H, ye, Te) {
    if (!h)
      switch (Te) {
        case 148:
          c = H;
          break;
        case 0:
          x = H, f.sheetRows && f.sheetRows <= x.r && (h = !0), N = pt(m = x.r), f["!row"] = x.r, (H.hidden || H.hpt || H.level != null) && (H.hpt && (H.hpx = an(H.hpt)), ue[H.r] = H);
          break;
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
        case 10:
        case 11:
        case 13:
        case 14:
        case 15:
        case 16:
        case 17:
        case 18:
        case 62:
          switch (p = { t: H[2] }, H[2]) {
            case "n":
              p.v = H[1];
              break;
            case "s":
              v = Nn[H[1]], p.v = v.t, p.r = v.r;
              break;
            case "b":
              p.v = !!H[1];
              break;
            case "e":
              p.v = H[1], f.cellText !== !1 && (p.w = Jr[p.v]);
              break;
            case "str":
              p.t = "s", p.v = H[1];
              break;
            case "is":
              p.t = "s", p.v = H[1].t;
              break;
          }
          if ((d = s.CellXf[H[0].iStyleRef]) && al(p, d.numFmtId, null, f, i, s), w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (o[m] || (o[m] = []), o[m][w] = p) : o[st(w) + N] = p, f.cellFormula) {
            for (U = !1, T = 0; T < C.length; ++T) {
              var I = C[T];
              x.r >= I[0].s.r && x.r <= I[0].e.r && w >= I[0].s.c && w <= I[0].e.c && (p.F = be(I[0]), U = !0);
            }
            !U && H.length > 3 && (p.f = H[3]);
          }
          if (l.s.r > x.r && (l.s.r = x.r), l.s.c > w && (l.s.c = w), l.e.r < x.r && (l.e.r = x.r), l.e.c < w && (l.e.c = w), f.cellDates && d && p.t == "n" && fn(Se[d.numFmtId])) {
            var L = ya(p.v);
            L && (p.t = "d", p.v = new Date(L.y, L.m - 1, L.d, L.H, L.M, L.S, L.u));
          }
          ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
          break;
        case 1:
        case 12:
          if (!f.sheetStubs || u) break;
          p = { t: "z", v: void 0 }, w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (o[m] || (o[m] = []), o[m][w] = p) : o[st(w) + N] = p, l.s.r > x.r && (l.s.r = x.r), l.s.c > w && (l.s.c = w), l.e.r < x.r && (l.e.r = x.r), l.e.c < w && (l.e.c = w), ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
          break;
        case 176:
          O.push(H);
          break;
        case 49:
          ee = ((f.xlmeta || {}).Cell || [])[H - 1];
          break;
        case 494:
          var P = a["!id"][H.relId];
          for (P ? (H.Target = P.Target, H.loc && (H.Target += "#" + H.loc), H.Rel = P) : H.relId == "" && (H.Target = "#" + H.loc), m = H.rfx.s.r; m <= H.rfx.e.r; ++m) for (w = H.rfx.s.c; w <= H.rfx.e.c; ++w)
            f.dense ? (o[m] || (o[m] = []), o[m][w] || (o[m][w] = { t: "z", v: void 0 }), o[m][w].l = H) : (S = Ee({ c: w, r: m }), o[S] || (o[S] = { t: "z", v: void 0 }), o[S].l = H);
          break;
        case 426:
          if (!f.cellFormula) break;
          C.push(H), E = f.dense ? o[m][w] : o[st(w) + N], E.f = Pt(H[1], l, { r: x.r, c: w }, M, f), E.F = be(H[0]);
          break;
        case 427:
          if (!f.cellFormula) break;
          D[Ee(H[0].s)] = H[1], E = f.dense ? o[m][w] : o[st(w) + N], E.f = Pt(H[1], l, { r: x.r, c: w }, M, f);
          break;
        case 60:
          if (!f.cellStyles) break;
          for (; H.e >= H.s; )
            Y[H.e--] = { width: H.w / 256, hidden: !!(H.flags & 1), level: H.level }, W || (W = !0, l0(H.w / 256)), sa(Y[H.e + 1]);
          break;
        case 161:
          o["!autofilter"] = { ref: be(H) };
          break;
        case 476:
          o["!margins"] = H;
          break;
        case 147:
          n.Sheets[t] || (n.Sheets[t] = {}), H.name && (n.Sheets[t].CodeName = H.name), (H.above || H.left) && (o["!outline"] = { above: H.above, left: H.left });
          break;
        case 137:
          n.Views || (n.Views = [{}]), n.Views[0] || (n.Views[0] = {}), H.RTL && (n.Views[0].RTL = !0);
          break;
        case 485:
          break;
        case 64:
        case 1053:
          break;
        case 151:
          break;
        case 152:
        case 175:
        case 644:
        case 625:
        case 562:
        case 396:
        case 1112:
        case 1146:
        case 471:
        case 1050:
        case 649:
        case 1105:
        case 589:
        case 607:
        case 564:
        case 1055:
        case 168:
        case 174:
        case 1180:
        case 499:
        case 507:
        case 550:
        case 171:
        case 167:
        case 1177:
        case 169:
        case 1181:
        case 551:
        case 552:
        case 661:
        case 639:
        case 478:
        case 537:
        case 477:
        case 536:
        case 1103:
        case 680:
        case 1104:
        case 1024:
        case 663:
        case 535:
        case 678:
        case 504:
        case 1043:
        case 428:
        case 170:
        case 3072:
        case 50:
        case 2070:
        case 1045:
          break;
        case 35:
          u = !0;
          break;
        case 36:
          u = !1;
          break;
        case 37:
          u = !0;
          break;
        case 38:
          u = !1;
          break;
        default:
          if (!ye.T) {
            if (!u || f.WTF) throw new Error("Unexpected record 0x" + Te.toString(16));
          }
      }
  }, f), delete f.supbooks, delete f["!row"], !o["!ref"] && (l.s.r < 2e6 || c && (c.e.r > 0 || c.e.c > 0 || c.s.r > 0 || c.s.c > 0)) && (o["!ref"] = be(c || l)), f.sheetRows && o["!ref"]) {
    var ae = $e(o["!ref"]);
    f.sheetRows <= +ae.e.r && (ae.e.r = f.sheetRows - 1, ae.e.r > l.e.r && (ae.e.r = l.e.r), ae.e.r < ae.s.r && (ae.s.r = ae.e.r), ae.e.c > l.e.c && (ae.e.c = l.e.c), ae.e.c < ae.s.c && (ae.s.c = ae.e.c), o["!fullref"] = o["!ref"], o["!ref"] = be(ae));
  }
  return O.length > 0 && (o["!merges"] = O), Y.length > 0 && (o["!cols"] = Y), ue.length > 0 && (o["!rows"] = ue), o;
}
function Uv(e, r, t, a, n, i, s) {
  if (r.v === void 0) return !1;
  var f = "";
  switch (r.t) {
    case "b":
      f = r.v ? "1" : "0";
      break;
    case "d":
      r = rt(r), r.z = r.z || Se[14], r.v = kt(tt(r.v)), r.t = "n";
      break;
    case "n":
    case "e":
      f = "" + r.v;
      break;
    default:
      f = r.v;
      break;
  }
  var o = { r: t, c: a };
  switch (o.s = da(n.cellXfs, r, n), r.l && i["!links"].push([Ee(o), r.l]), r.c && i["!comments"].push([Ee(o), r.c]), r.t) {
    case "s":
    case "str":
      return n.bookSST ? (f = p0(n.Strings, r.v, n.revStrings), o.t = "s", o.v = f, s ? te(e, 18, nv(r, o)) : te(e, 7, rv(r, o))) : (o.t = "str", s ? te(e, 17, mv(r, o)) : te(e, 6, xv(r, o))), !0;
    case "n":
      return r.v == (r.v | 0) && r.v > -1e3 && r.v < 1e3 ? s ? te(e, 13, uv(r, o)) : te(e, 2, cv(r, o)) : s ? te(e, 16, fv(r, o)) : te(e, 5, sv(r, o)), !0;
    case "b":
      return o.t = "b", s ? te(e, 15, J2(r, o)) : te(e, 4, Y2(r, o)), !0;
    case "e":
      return o.t = "e", s ? te(e, 14, ev(r, o)) : te(e, 3, q2(r, o)), !0;
  }
  return s ? te(e, 12, G2(r, o)) : te(e, 1, z2(r, o)), !0;
}
function Wv(e, r, t, a) {
  var n = $e(r["!ref"] || "A1"), i, s = "", f = [];
  te(
    e,
    145
    /* BrtBeginSheetData */
  );
  var o = Array.isArray(r), c = n.e.r;
  r["!rows"] && (c = Math.max(n.e.r, r["!rows"].length - 1));
  for (var l = n.s.r; l <= c; ++l) {
    s = pt(l), L2(e, r, n, l);
    var u = !1;
    if (l <= n.e.r) for (var h = n.s.c; h <= n.e.c; ++h) {
      l === n.s.r && (f[h] = st(h)), i = f[h] + s;
      var x = o ? (r[l] || [])[h] : r[i];
      if (!x) {
        u = !1;
        continue;
      }
      u = Uv(e, x, l, h, a, r, u);
    }
  }
  te(
    e,
    146
    /* BrtEndSheetData */
  );
}
function $v(e, r) {
  !r || !r["!merges"] || (te(e, 177, Ev(r["!merges"].length)), r["!merges"].forEach(function(t) {
    te(e, 176, Sv(t));
  }), te(
    e,
    178
    /* BrtEndMergeCells */
  ));
}
function Hv(e, r) {
  !r || !r["!cols"] || (te(
    e,
    390
    /* BrtBeginColInfos */
  ), r["!cols"].forEach(function(t, a) {
    t && te(e, 60, Cv(a, t));
  }), te(
    e,
    391
    /* BrtEndColInfos */
  ));
}
function Vv(e, r) {
  !r || !r["!ref"] || (te(
    e,
    648
    /* BrtBeginCellIgnoreECs */
  ), te(e, 649, Dv($e(r["!ref"]))), te(
    e,
    650
    /* BrtEndCellIgnoreECs */
  ));
}
function zv(e, r, t) {
  r["!links"].forEach(function(a) {
    if (a[1].Target) {
      var n = Ge(t, -1, a[1].Target.replace(/#.*$/, ""), Pe.HLINK);
      te(e, 494, Tv(a, n));
    }
  }), delete r["!links"];
}
function jv(e, r, t, a) {
  if (r["!comments"].length > 0) {
    var n = Ge(a, -1, "../drawings/vmlDrawing" + (t + 1) + ".vml", Pe.VML);
    te(e, 551, r0("rId" + n)), r["!legacy"] = n;
  }
}
function Gv(e, r, t, a) {
  if (r["!autofilter"]) {
    var n = r["!autofilter"], i = typeof n.ref == "string" ? n.ref : be(n.ref);
    t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
    var s = t.Workbook.Names, f = Kt(i);
    f.s.r == f.e.r && (f.e.r = Kt(r["!ref"]).e.r, i = be(f));
    for (var o = 0; o < s.length; ++o) {
      var c = s[o];
      if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == a) {
        c.Ref = "'" + t.SheetNames[a] + "'!" + i;
        break;
      }
    }
    o == s.length && s.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + i }), te(e, 161, ln($e(i))), te(
      e,
      162
      /* BrtEndAFilter */
    );
  }
}
function Xv(e, r, t) {
  te(
    e,
    133
    /* BrtBeginWsViews */
  ), te(e, 137, Bv(r, t)), te(
    e,
    138
    /* BrtEndWsView */
  ), te(
    e,
    134
    /* BrtEndWsViews */
  );
}
function Yv(e, r) {
  r["!protect"] && te(e, 535, Pv(r["!protect"]));
}
function Kv(e, r, t, a) {
  var n = Yt(), i = t.SheetNames[e], s = t.Sheets[i] || {}, f = i;
  try {
    t && t.Workbook && (f = t.Workbook.Sheets[e].CodeName || f);
  } catch {
  }
  var o = $e(s["!ref"] || "A1");
  if (o.e.c > 16383 || o.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
    o.e.c = Math.min(o.e.c, 16383), o.e.r = Math.min(o.e.c, 1048575);
  }
  return s["!links"] = [], s["!comments"] = [], te(
    n,
    129
    /* BrtBeginSheet */
  ), (t.vbaraw || s["!outline"]) && te(n, 147, H2(f, s["!outline"])), te(n, 148, U2(o)), Xv(n, s, t.Workbook), Hv(n, s), Wv(n, s, e, r), Yv(n, s), Gv(n, s, t, e), $v(n, s), zv(n, s, a), s["!margins"] && te(n, 476, Ov(s["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && Vv(n, s), jv(n, s, e, a), te(
    n,
    130
    /* BrtEndSheet */
  ), n.end();
}
function Jv(e) {
  var r = [], t = e.match(/^<c:numCache>/), a;
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(i) {
    var s = i.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    s && (r[+s[1]] = t ? +s[2] : s[2]);
  });
  var n = We((e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1]);
  return (e.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(i) {
    a = i.replace(/<.*?>/g, "");
  }), [r, n, a];
}
function Zv(e, r, t, a, n, i) {
  var s = i || { "!type": "chart" };
  if (!e) return i;
  var f = 0, o = 0, c = "A", l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } };
  return (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(u) {
    var h = Jv(u);
    l.s.r = l.s.c = 0, l.e.c = f, c = st(f), h[0].forEach(function(x, p) {
      s[c + pt(p)] = { t: "n", v: x, z: h[1] }, o = p;
    }), l.e.r < o && (l.e.r = o), ++f;
  }), f > 0 && (s["!ref"] = be(l)), s;
}
function qv(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s, f = e.match(nl);
  return f && m0(f[0], i, n, t), (s = e.match(/drawing r:id="(.*?)"/)) && (i["!rel"] = s[1]), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
function Qv(e, r) {
  e.l += 10;
  var t = Ut(e);
  return { name: t };
}
function ew(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s = !1;
  return Kr(e, function(o, c, l) {
    switch (l) {
      case 550:
        i["!rel"] = o;
        break;
      case 651:
        n.Sheets[t] || (n.Sheets[t] = {}), o.name && (n.Sheets[t].CodeName = o.name);
        break;
      case 562:
      case 652:
      case 669:
      case 679:
      case 551:
      case 552:
      case 476:
      case 3072:
        break;
      case 35:
        s = !0;
        break;
      case 36:
        s = !1;
        break;
      case 37:
        break;
      case 38:
        break;
      default:
        if (!(c.T > 0)) {
          if (!(c.T < 0)) {
            if (!s || r.WTF) throw new Error("Unexpected record 0x" + l.toString(16));
          }
        }
    }
  }, r), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
var g0 = [
  ["allowRefreshQuery", !1, "bool"],
  ["autoCompressPictures", !0, "bool"],
  ["backupFile", !1, "bool"],
  ["checkCompatibility", !1, "bool"],
  ["CodeName", ""],
  ["date1904", !1, "bool"],
  ["defaultThemeVersion", 0, "int"],
  ["filterPrivacy", !1, "bool"],
  ["hidePivotFieldList", !1, "bool"],
  ["promptedSolutions", !1, "bool"],
  ["publishItems", !1, "bool"],
  ["refreshAllConnections", !1, "bool"],
  ["saveExternalLinkValues", !0, "bool"],
  ["showBorderUnselectedTables", !0, "bool"],
  ["showInkAnnotation", !0, "bool"],
  ["showObjects", "all"],
  ["showPivotChartFilter", !1, "bool"],
  ["updateLinks", "userSet"]
], tw = [
  ["activeTab", 0, "int"],
  ["autoFilterDateGrouping", !0, "bool"],
  ["firstSheet", 0, "int"],
  ["minimized", !1, "bool"],
  ["showHorizontalScroll", !0, "bool"],
  ["showSheetTabs", !0, "bool"],
  ["showVerticalScroll", !0, "bool"],
  ["tabRatio", 600, "int"],
  ["visibility", "visible"]
  //window{Height,Width}, {x,y}Window
], rw = [
  //['state', 'visible']
], aw = [
  ["calcCompleted", "true"],
  ["calcMode", "auto"],
  ["calcOnSave", "true"],
  ["concurrentCalc", "true"],
  ["fullCalcOnLoad", "false"],
  ["fullPrecision", "true"],
  ["iterate", "false"],
  ["iterateCount", "100"],
  ["iterateDelta", "0.001"],
  ["refMode", "A1"]
];
function Hf(e, r) {
  for (var t = 0; t != e.length; ++t)
    for (var a = e[t], n = 0; n != r.length; ++n) {
      var i = r[n];
      if (a[i[0]] == null) a[i[0]] = i[1];
      else switch (i[2]) {
        case "bool":
          typeof a[i[0]] == "string" && (a[i[0]] = et(a[i[0]]));
          break;
        case "int":
          typeof a[i[0]] == "string" && (a[i[0]] = parseInt(a[i[0]], 10));
          break;
      }
    }
}
function Vf(e, r) {
  for (var t = 0; t != r.length; ++t) {
    var a = r[t];
    if (e[a[0]] == null) e[a[0]] = a[1];
    else switch (a[2]) {
      case "bool":
        typeof e[a[0]] == "string" && (e[a[0]] = et(e[a[0]]));
        break;
      case "int":
        typeof e[a[0]] == "string" && (e[a[0]] = parseInt(e[a[0]], 10));
        break;
    }
  }
}
function ol(e) {
  Vf(e.WBProps, g0), Vf(e.CalcPr, aw), Hf(e.WBView, tw), Hf(e.Sheets, rw), en.date1904 = et(e.WBProps.date1904);
}
function nw(e) {
  return !e.Workbook || !e.Workbook.WBProps ? "false" : et(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var iw = /* @__PURE__ */ "][*?/\\".split("");
function cl(e, r) {
  if (e.length > 31)
    throw new Error("Sheet names cannot exceed 31 chars");
  var t = !0;
  return iw.forEach(function(a) {
    if (e.indexOf(a) != -1)
      throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
  }), t;
}
function sw(e, r, t) {
  e.forEach(function(a, n) {
    cl(a);
    for (var i = 0; i < n; ++i) if (a == e[i]) throw new Error("Duplicate Sheet Name: " + a);
    if (t) {
      var s = r && r[n] && r[n].CodeName || a;
      if (s.charCodeAt(0) == 95 && s.length > 22) throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function fw(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var r = e.Workbook && e.Workbook.Sheets || [];
  sw(e.SheetNames, r, !!e.vbaraw);
  for (var t = 0; t < e.SheetNames.length; ++t) n2(e.Sheets[e.SheetNames[t]], e.SheetNames[t], t);
}
var ow = /<\w+:workbook/;
function cw(e, r) {
  if (!e) throw new Error("Could not find file");
  var t = (
    /*::(*/
    { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, Names: [], xmlns: "" }
  ), a = !1, n = "xmlns", i = {}, s = 0;
  if (e.replace($t, function(o, c) {
    var l = ke(o);
    switch (Br(l[0])) {
      case "<?xml":
        break;
      case "<workbook":
        o.match(ow) && (n = "xmlns" + o.match(/<(\w+):/)[1]), t.xmlns = l[n];
        break;
      case "</workbook>":
        break;
      case "<fileVersion":
        delete l[0], t.AppVersion = l;
        break;
      case "<fileVersion/>":
      case "</fileVersion>":
        break;
      case "<fileSharing":
        break;
      case "<fileSharing/>":
        break;
      case "<workbookPr":
      case "<workbookPr/>":
        g0.forEach(function(u) {
          if (l[u[0]] != null)
            switch (u[2]) {
              case "bool":
                t.WBProps[u[0]] = et(l[u[0]]);
                break;
              case "int":
                t.WBProps[u[0]] = parseInt(l[u[0]], 10);
                break;
              default:
                t.WBProps[u[0]] = l[u[0]];
            }
        }), l.codeName && (t.WBProps.CodeName = Ke(l.codeName));
        break;
      case "</workbookPr>":
        break;
      case "<workbookProtection":
        break;
      case "<workbookProtection/>":
        break;
      case "<bookViews":
      case "<bookViews>":
      case "</bookViews>":
        break;
      case "<workbookView":
      case "<workbookView/>":
        delete l[0], t.WBView.push(l);
        break;
      case "</workbookView>":
        break;
      case "<sheets":
      case "<sheets>":
      case "</sheets>":
        break;
      case "<sheet":
        switch (l.state) {
          case "hidden":
            l.Hidden = 1;
            break;
          case "veryHidden":
            l.Hidden = 2;
            break;
          default:
            l.Hidden = 0;
        }
        delete l.state, l.name = We(Ke(l.name)), delete l[0], t.Sheets.push(l);
        break;
      case "</sheet>":
        break;
      case "<functionGroups":
      case "<functionGroups/>":
        break;
      case "<functionGroup":
        break;
      case "<externalReferences":
      case "</externalReferences>":
      case "<externalReferences>":
        break;
      case "<externalReference":
        break;
      case "<definedNames/>":
        break;
      case "<definedNames>":
      case "<definedNames":
        a = !0;
        break;
      case "</definedNames>":
        a = !1;
        break;
      case "<definedName":
        i = {}, i.Name = Ke(l.name), l.comment && (i.Comment = l.comment), l.localSheetId && (i.Sheet = +l.localSheetId), et(l.hidden || "0") && (i.Hidden = !0), s = c + o.length;
        break;
      case "</definedName>":
        i.Ref = We(Ke(e.slice(s, c))), t.Names.push(i);
        break;
      case "<definedName/>":
        break;
      case "<calcPr":
        delete l[0], t.CalcPr = l;
        break;
      case "<calcPr/>":
        delete l[0], t.CalcPr = l;
        break;
      case "</calcPr>":
        break;
      case "<oleSize":
        break;
      case "<customWorkbookViews>":
      case "</customWorkbookViews>":
      case "<customWorkbookViews":
        break;
      case "<customWorkbookView":
      case "</customWorkbookView>":
        break;
      case "<pivotCaches>":
      case "</pivotCaches>":
      case "<pivotCaches":
        break;
      case "<pivotCache":
        break;
      case "<smartTagPr":
      case "<smartTagPr/>":
        break;
      case "<smartTagTypes":
      case "<smartTagTypes>":
      case "</smartTagTypes>":
        break;
      case "<smartTagType":
        break;
      case "<webPublishing":
      case "<webPublishing/>":
        break;
      case "<fileRecoveryPr":
      case "<fileRecoveryPr/>":
        break;
      case "<webPublishObjects>":
      case "<webPublishObjects":
      case "</webPublishObjects>":
        break;
      case "<webPublishObject":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        a = !0;
        break;
      case "</ext>":
        a = !1;
        break;
      case "<ArchID":
        break;
      case "<AlternateContent":
      case "<AlternateContent>":
        a = !0;
        break;
      case "</AlternateContent>":
        a = !1;
        break;
      case "<revisionPtr":
        break;
      default:
        if (!a && r.WTF) throw new Error("unrecognized " + l[0] + " in workbook");
    }
    return o;
  }), Da.indexOf(t.xmlns) === -1) throw new Error("Unknown Namespace: " + t.xmlns);
  return ol(t), t;
}
function ll(e) {
  var r = [mt];
  r[r.length] = ce("workbook", null, {
    xmlns: Da[0],
    //'xmlns:mx': XMLNS.mx,
    //'xmlns:s': XMLNS_main[0],
    "xmlns:r": Et.r
  });
  var t = e.Workbook && (e.Workbook.Names || []).length > 0, a = { codeName: "ThisWorkbook" };
  e.Workbook && e.Workbook.WBProps && (g0.forEach(function(f) {
    e.Workbook.WBProps[f[0]] != null && e.Workbook.WBProps[f[0]] != f[1] && (a[f[0]] = e.Workbook.WBProps[f[0]]);
  }), e.Workbook.WBProps.CodeName && (a.codeName = e.Workbook.WBProps.CodeName, delete a.CodeName)), r[r.length] = ce("workbookPr", null, a);
  var n = e.Workbook && e.Workbook.Sheets || [], i = 0;
  if (n && n[0] && n[0].Hidden) {
    for (r[r.length] = "<bookViews>", i = 0; i != e.SheetNames.length && !(!n[i] || !n[i].Hidden); ++i)
      ;
    i == e.SheetNames.length && (i = 0), r[r.length] = '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>', r[r.length] = "</bookViews>";
  }
  for (r[r.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: Xe(e.SheetNames[i].slice(0, 31)) };
    if (s.sheetId = "" + (i + 1), s["r:id"] = "rId" + (i + 1), n[i]) switch (n[i].Hidden) {
      case 1:
        s.state = "hidden";
        break;
      case 2:
        s.state = "veryHidden";
        break;
    }
    r[r.length] = ce("sheet", null, s);
  }
  return r[r.length] = "</sheets>", t && (r[r.length] = "<definedNames>", e.Workbook && e.Workbook.Names && e.Workbook.Names.forEach(function(f) {
    var o = { name: f.Name };
    f.Comment && (o.comment = f.Comment), f.Sheet != null && (o.localSheetId = "" + f.Sheet), f.Hidden && (o.hidden = "1"), f.Ref && (r[r.length] = ce("definedName", Xe(f.Ref), o));
  }), r[r.length] = "</definedNames>"), r.length > 2 && (r[r.length] = "</workbook>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function lw(e, r) {
  var t = {};
  return t.Hidden = e.read_shift(4), t.iTabID = e.read_shift(4), t.strRelID = Ts(e), t.name = Ut(e), t;
}
function uw(e, r) {
  return r || (r = Z(127)), r.write_shift(4, e.Hidden), r.write_shift(4, e.iTabID), r0(e.strRelID, r), Ft(e.name.slice(0, 31), r), r.length > r.l ? r.slice(0, r.l) : r;
}
function hw(e, r) {
  var t = {}, a = e.read_shift(4);
  t.defaultThemeVersion = e.read_shift(4);
  var n = r > 8 ? Ut(e) : "";
  return n.length > 0 && (t.CodeName = n), t.autoCompressPictures = !!(a & 65536), t.backupFile = !!(a & 64), t.checkCompatibility = !!(a & 4096), t.date1904 = !!(a & 1), t.filterPrivacy = !!(a & 8), t.hidePivotFieldList = !!(a & 1024), t.promptedSolutions = !!(a & 16), t.publishItems = !!(a & 2048), t.refreshAllConnections = !!(a & 262144), t.saveExternalLinkValues = !!(a & 128), t.showBorderUnselectedTables = !!(a & 4), t.showInkAnnotation = !!(a & 32), t.showObjects = ["all", "placeholders", "none"][a >> 13 & 3], t.showPivotChartFilter = !!(a & 32768), t.updateLinks = ["userSet", "never", "always"][a >> 8 & 3], t;
}
function dw(e, r) {
  r || (r = Z(72));
  var t = 0;
  return e && e.filterPrivacy && (t |= 8), r.write_shift(4, t), r.write_shift(4, 0), tc(e && e.CodeName || "ThisWorkbook", r), r.slice(0, r.l);
}
function xw(e, r) {
  var t = {};
  return e.read_shift(4), t.ArchID = e.read_shift(4), e.l += r - 8, t;
}
function pw(e, r, t) {
  var a = e.l + r;
  e.l += 4, e.l += 1;
  var n = e.read_shift(4), i = jh(e), s = qg(e, 0, t), f = t0(e);
  e.l = a;
  var o = { Name: i, Ptg: s };
  return n < 268435455 && (o.Sheet = n), f && (o.Comment = f), o;
}
function mw(e, r) {
  var t = { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, xmlns: "" }, a = [], n = !1;
  r || (r = {}), r.biff = 12;
  var i = [], s = [[]];
  return s.SheetNames = [], s.XTI = [], Yn[16] = { n: "BrtFRTArchID$", f: xw }, Kr(e, function(o, c, l) {
    switch (l) {
      case 156:
        s.SheetNames.push(o.name), t.Sheets.push(o);
        break;
      case 153:
        t.WBProps = o;
        break;
      case 39:
        o.Sheet != null && (r.SID = o.Sheet), o.Ref = Pt(o.Ptg, null, null, s, r), delete r.SID, delete o.Ptg, i.push(o);
        break;
      case 1036:
        break;
      case 357:
      case 358:
      case 355:
      case 667:
        s[0].length ? s.push([l, o]) : s[0] = [l, o], s[s.length - 1].XTI = [];
        break;
      case 362:
        s.length === 0 && (s[0] = [], s[0].XTI = []), s[s.length - 1].XTI = s[s.length - 1].XTI.concat(o), s.XTI = s.XTI.concat(o);
        break;
      case 361:
        break;
      case 2071:
      case 158:
      case 143:
      case 664:
      case 353:
        break;
      case 3072:
      case 3073:
      case 534:
      case 677:
      case 157:
      case 610:
      case 2050:
      case 155:
      case 548:
      case 676:
      case 128:
      case 665:
      case 2128:
      case 2125:
      case 549:
      case 2053:
      case 596:
      case 2076:
      case 2075:
      case 2082:
      case 397:
      case 154:
      case 1117:
      case 553:
      case 2091:
        break;
      case 35:
        a.push(l), n = !0;
        break;
      case 36:
        a.pop(), n = !1;
        break;
      case 37:
        a.push(l), n = !0;
        break;
      case 38:
        a.pop(), n = !1;
        break;
      case 16:
        break;
      default:
        if (!c.T) {
          if (!n || r.WTF && a[a.length - 1] != 37 && a[a.length - 1] != 35) throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }, r), ol(t), t.Names = i, t.supbooks = s, t;
}
function gw(e, r) {
  te(
    e,
    143
    /* BrtBeginBundleShs */
  );
  for (var t = 0; t != r.SheetNames.length; ++t) {
    var a = r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[t] && r.Workbook.Sheets[t].Hidden || 0, n = { Hidden: a, iTabID: t + 1, strRelID: "rId" + (t + 1), name: r.SheetNames[t] };
    te(e, 156, uw(n));
  }
  te(
    e,
    144
    /* BrtEndBundleShs */
  );
}
function vw(e, r) {
  r || (r = Z(127));
  for (var t = 0; t != 4; ++t) r.write_shift(4, 0);
  return Ft("SheetJS", r), Ft(Ti.version, r), Ft(Ti.version, r), Ft("7262", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function ww(e, r) {
  r || (r = Z(29)), r.write_shift(-4, 0), r.write_shift(-4, 460), r.write_shift(4, 28800), r.write_shift(4, 17600), r.write_shift(4, 500), r.write_shift(4, e), r.write_shift(4, e);
  var t = 120;
  return r.write_shift(1, t), r.length > r.l ? r.slice(0, r.l) : r;
}
function _w(e, r) {
  if (!(!r.Workbook || !r.Workbook.Sheets)) {
    for (var t = r.Workbook.Sheets, a = 0, n = -1, i = -1; a < t.length; ++a)
      !t[a] || !t[a].Hidden && n == -1 ? n = a : t[a].Hidden == 1 && i == -1 && (i = a);
    i > n || (te(
      e,
      135
      /* BrtBeginBookViews */
    ), te(e, 158, ww(n)), te(
      e,
      136
      /* BrtEndBookViews */
    ));
  }
}
function yw(e, r) {
  var t = Yt();
  return te(
    t,
    131
    /* BrtBeginBook */
  ), te(t, 128, vw()), te(t, 153, dw(e.Workbook && e.Workbook.WBProps || null)), _w(t, e), gw(t, e), te(
    t,
    132
    /* BrtEndBook */
  ), t.end();
}
function Sw(e, r, t) {
  return r.slice(-4) === ".bin" ? mw(e, t) : cw(e, t);
}
function Ew(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? Mv(e, a, t, n, i, s, f) : p2(e, a, t, n, i, s, f);
}
function kw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? ew(e, a, t, n, i) : qv(e, a, t, n, i);
}
function Tw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? Fm() : bm();
}
function Aw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? Tm() : Am();
}
function Fw(e, r, t, a) {
  return r.slice(-4) === ".bin" ? Sp(e, t, a) : lp(e, t, a);
}
function bw(e, r, t) {
  return zc(e, t);
}
function Cw(e, r, t) {
  return r.slice(-4) === ".bin" ? Cx(e, t) : Ax(e, t);
}
function Iw(e, r, t) {
  return r.slice(-4) === ".bin" ? _m(e, t) : um(e, t);
}
function Ow(e, r, t) {
  return r.slice(-4) === ".bin" ? om(e) : sm(e);
}
function Nw(e, r, t, a) {
  return t.slice(-4) === ".bin" ? cm(e, r, t, a) : void 0;
}
function Bw(e, r, t) {
  return r.slice(-4) === ".bin" ? am(e, r, t) : im(e, r, t);
}
function Dw(e, r, t) {
  return (r.slice(-4) === ".bin" ? yw : ll)(e);
}
function Pw(e, r, t, a, n) {
  return (r.slice(-4) === ".bin" ? Kv : il)(e, t, a, n);
}
function Rw(e, r, t) {
  return (r.slice(-4) === ".bin" ? Np : Hc)(e, t);
}
function Lw(e, r, t) {
  return (r.slice(-4) === ".bin" ? Nx : Dc)(e, t);
}
function Mw(e, r, t) {
  return (r.slice(-4) === ".bin" ? ym : Xc)(e);
}
function Uw(e) {
  return (e.slice(-4) === ".bin" ? nm : jc)();
}
var ul = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, hl = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function vr(e, r) {
  var t = e.split(/\s+/), a = [];
  if (a[0] = t[0], t.length === 1) return a;
  var n = e.match(ul), i, s, f, o;
  if (n) for (o = 0; o != n.length; ++o)
    i = n[o].match(hl), (s = i[1].indexOf(":")) === -1 ? a[i[1]] = i[2].slice(1, i[2].length - 1) : (i[1].slice(0, 6) === "xmlns:" ? f = "xmlns" + i[1].slice(6) : f = i[1].slice(s + 1), a[f] = i[2].slice(1, i[2].length - 1));
  return a;
}
function Ww(e) {
  var r = e.split(/\s+/), t = {};
  if (r.length === 1) return t;
  var a = e.match(ul), n, i, s, f;
  if (a) for (f = 0; f != a.length; ++f)
    n = a[f].match(hl), (i = n[1].indexOf(":")) === -1 ? t[n[1]] = n[2].slice(1, n[2].length - 1) : (n[1].slice(0, 6) === "xmlns:" ? s = "xmlns" + n[1].slice(6) : s = n[1].slice(i + 1), t[s] = n[2].slice(1, n[2].length - 1));
  return t;
}
var Dn;
function $w(e, r) {
  var t = Dn[e] || We(e);
  return t === "General" ? Fa(r) : mr(t, r);
}
function Hw(e, r, t, a) {
  var n = a;
  switch ((t[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      n = et(a);
      break;
    case "i2":
    case "int":
      n = parseInt(a, 10);
      break;
    case "r4":
    case "float":
      n = parseFloat(a);
      break;
    case "date":
    case "dateTime.tz":
      n = tt(a);
      break;
    case "i8":
    case "string":
    case "fixed":
    case "uuid":
    case "bin.base64":
      break;
    default:
      throw new Error("bad custprop:" + t[0]);
  }
  e[We(r)] = n;
}
function Vw(e, r, t) {
  if (e.t !== "z") {
    if (!t || t.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jr[e.v] : r === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Un(e.v) : e.w = Fa(e.v) : e.w = $w(r || "General", e.v);
    } catch (i) {
      if (t.WTF) throw i;
    }
    try {
      var a = Dn[r] || r || "General";
      if (t.cellNF && (e.z = a), t.cellDates && e.t == "n" && fn(a)) {
        var n = ya(e.v);
        n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
      }
    } catch (i) {
      if (t.WTF) throw i;
    }
  }
}
function zw(e, r, t) {
  if (t.cellStyles && r.Interior) {
    var a = r.Interior;
    a.Pattern && (a.patternType = rp[a.Pattern] || a.Pattern);
  }
  e[r.ID] = r;
}
function jw(e, r, t, a, n, i, s, f, o, c) {
  var l = "General", u = a.StyleID, h = {};
  c = c || {};
  var x = [], p = 0;
  for (u === void 0 && f && (u = f.StyleID), u === void 0 && s && (u = s.StyleID); i[u] !== void 0 && (i[u].nf && (l = i[u].nf), i[u].Interior && x.push(i[u].Interior), !!i[u].Parent); )
    u = i[u].Parent;
  switch (t.Type) {
    case "Boolean":
      a.t = "b", a.v = et(e);
      break;
    case "String":
      a.t = "s", a.r = sf(We(e)), a.v = e.indexOf("<") > -1 ? We(r || e).replace(/<.*?>/g, "") : a.r;
      break;
    case "DateTime":
      e.slice(-1) != "Z" && (e += "Z"), a.v = (tt(e) - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1e3), a.v !== a.v ? a.v = We(e) : a.v < 60 && (a.v = a.v - 1), (!l || l == "General") && (l = "yyyy-mm-dd");
    case "Number":
      a.v === void 0 && (a.v = +e), a.t || (a.t = "n");
      break;
    case "Error":
      a.t = "e", a.v = sc[e], c.cellText !== !1 && (a.w = e);
      break;
    default:
      e == "" && r == "" ? a.t = "z" : (a.t = "s", a.v = sf(r || e));
      break;
  }
  if (Vw(a, l, c), c.cellFormula !== !1)
    if (a.Formula) {
      var d = We(a.Formula);
      d.charCodeAt(0) == 61 && (d = d.slice(1)), a.f = Qa(d, n), delete a.Formula, a.ArrayRange == "RC" ? a.F = Qa("RC:RC", n) : a.ArrayRange && (a.F = Qa(a.ArrayRange, n), o.push([$e(a.F), a.F]));
    } else
      for (p = 0; p < o.length; ++p)
        n.r >= o[p][0].s.r && n.r <= o[p][0].e.r && n.c >= o[p][0].s.c && n.c <= o[p][0].e.c && (a.F = o[p][1]);
  c.cellStyles && (x.forEach(function(m) {
    !h.patternType && m.patternType && (h.patternType = m.patternType);
  }), a.s = h), a.StyleID !== void 0 && (a.ixfe = a.StyleID);
}
function Gw(e) {
  e.t = e.v || "", e.t = e.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), e.v = e.w = e.ixfe = void 0;
}
function hs(e, r) {
  var t = r || {};
  on();
  var a = kn(Ks(e));
  (t.type == "binary" || t.type == "array" || t.type == "base64") && (a = Ke(a));
  var n = a.slice(0, 1024).toLowerCase(), i = !1;
  if (n = n.replace(/".*?"/g, ""), (n.indexOf(">") & 1023) > Math.min(n.indexOf(",") & 1023, n.indexOf(";") & 1023)) {
    var s = rt(t);
    return s.type = "string", rn.to_workbook(a, s);
  }
  if (n.indexOf("<?xml") == -1 && ["html", "table", "head", "meta", "script", "style", "div"].forEach(function(ut) {
    n.indexOf("<" + ut) >= 0 && (i = !0);
  }), i) return O_(a, t);
  Dn = {
    "General Number": "General",
    "General Date": Se[22],
    "Long Date": "dddd, mmmm dd, yyyy",
    "Medium Date": Se[15],
    "Short Date": Se[14],
    "Long Time": Se[19],
    "Medium Time": Se[18],
    "Short Time": Se[20],
    Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    Fixed: Se[2],
    Standard: Se[4],
    Percent: Se[10],
    Scientific: Se[11],
    "Yes/No": '"Yes";"Yes";"No";@',
    "True/False": '"True";"True";"False";@',
    "On/Off": '"Yes";"Yes";"No";@'
  };
  var f, o = [], c, l = {}, u = [], h = t.dense ? [] : {}, x = "", p = {}, d = {}, m = vr('<Data ss:Type="String">'), w = 0, S = 0, v = 0, N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, E = {}, O = {}, T = "", U = 0, C = [], D = {}, M = {}, B = 0, Y = [], ue = [], W = {}, ee = [], ae, Le = !1, H = [], ye = [], Te = {}, I = 0, L = 0, P = { Sheets: [], WBProps: { date1904: !1 } }, R = {};
  Hn.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "");
  for (var Q = ""; f = Hn.exec(a); ) switch (f[3] = (Q = f[3]).toLowerCase()) {
    case "data":
      if (Q == "data") {
        if (f[1] === "/") {
          if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
        } else f[0].charAt(f[0].length - 2) !== "/" && o.push([f[3], !0]);
        break;
      }
      if (o[o.length - 1][1]) break;
      f[1] === "/" ? jw(a.slice(w, f.index), T, m, o[o.length - 1][0] == /*"Comment"*/
      "comment" ? W : p, { c: S, r: v }, E, ee[S], d, H, t) : (T = "", m = vr(f[0]), w = f.index + f[0].length);
      break;
    case "cell":
      if (f[1] === "/")
        if (ue.length > 0 && (p.c = ue), (!t.sheetRows || t.sheetRows > v) && p.v !== void 0 && (t.dense ? (h[v] || (h[v] = []), h[v][S] = p) : h[st(S) + pt(v)] = p), p.HRef && (p.l = { Target: We(p.HRef) }, p.HRefScreenTip && (p.l.Tooltip = p.HRefScreenTip), delete p.HRef, delete p.HRefScreenTip), (p.MergeAcross || p.MergeDown) && (I = S + (parseInt(p.MergeAcross, 10) | 0), L = v + (parseInt(p.MergeDown, 10) | 0), C.push({ s: { c: S, r: v }, e: { c: I, r: L } })), !t.sheetStubs)
          p.MergeAcross ? S = I + 1 : ++S;
        else if (p.MergeAcross || p.MergeDown) {
          for (var fe = S; fe <= I; ++fe)
            for (var oe = v; oe <= L; ++oe)
              (fe > S || oe > v) && (t.dense ? (h[oe] || (h[oe] = []), h[oe][fe] = { t: "z" }) : h[st(fe) + pt(oe)] = { t: "z" });
          S = I + 1;
        } else ++S;
      else
        p = Ww(f[0]), p.Index && (S = +p.Index - 1), S < N.s.c && (N.s.c = S), S > N.e.c && (N.e.c = S), f[0].slice(-2) === "/>" && ++S, ue = [];
      break;
    case "row":
      f[1] === "/" || f[0].slice(-2) === "/>" ? (v < N.s.r && (N.s.r = v), v > N.e.r && (N.e.r = v), f[0].slice(-2) === "/>" && (d = vr(f[0]), d.Index && (v = +d.Index - 1)), S = 0, ++v) : (d = vr(f[0]), d.Index && (v = +d.Index - 1), Te = {}, (d.AutoFitHeight == "0" || d.Height) && (Te.hpx = parseInt(d.Height, 10), Te.hpt = Xn(Te.hpx), ye[v] = Te), d.Hidden == "1" && (Te.hidden = !0, ye[v] = Te));
      break;
    case "worksheet":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
        u.push(x), N.s.r <= N.e.r && N.s.c <= N.e.c && (h["!ref"] = be(N), t.sheetRows && t.sheetRows <= N.e.r && (h["!fullref"] = h["!ref"], N.e.r = t.sheetRows - 1, h["!ref"] = be(N))), C.length && (h["!merges"] = C), ee.length > 0 && (h["!cols"] = ee), ye.length > 0 && (h["!rows"] = ye), l[x] = h;
      } else
        N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, v = S = 0, o.push([f[3], !1]), c = vr(f[0]), x = We(c.Name), h = t.dense ? [] : {}, C = [], H = [], ye = [], R = { name: x, Hidden: 0 }, P.Sheets.push(R);
      break;
    case "table":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else {
        if (f[0].slice(-2) == "/>") break;
        o.push([f[3], !1]), ee = [], Le = !1;
      }
      break;
    case "style":
      f[1] === "/" ? zw(E, O, t) : O = vr(f[0]);
      break;
    case "numberformat":
      O.nf = We(vr(f[0]).Format || "General"), Dn[O.nf] && (O.nf = Dn[O.nf]);
      for (var ie = 0; ie != 392 && Se[ie] != O.nf; ++ie) ;
      if (ie == 392) {
        for (ie = 57; ie != 392; ++ie) if (Se[ie] == null) {
          Vr(O.nf, ie);
          break;
        }
      }
      break;
    case "column":
      if (o[o.length - 1][0] !== /*'Table'*/
      "table") break;
      if (ae = vr(f[0]), ae.Hidden && (ae.hidden = !0, delete ae.Hidden), ae.Width && (ae.wpx = parseInt(ae.Width, 10)), !Le && ae.wpx > 10) {
        Le = !0, Rt = Wc;
        for (var re = 0; re < ee.length; ++re) ee[re] && sa(ee[re]);
      }
      Le && sa(ae), ee[ae.Index - 1 || ee.length] = ae;
      for (var Ie = 0; Ie < +ae.Span; ++Ie) ee[ee.length] = rt(ae);
      break;
    case "namedrange":
      if (f[1] === "/") break;
      P.Names || (P.Names = []);
      var b = ke(f[0]), Qe = {
        Name: b.Name,
        Ref: Qa(b.RefersTo.slice(1), { r: 0, c: 0 })
      };
      P.Sheets.length > 0 && (Qe.Sheet = P.Sheets.length - 1), P.Names.push(Qe);
      break;
    case "namedcell":
      break;
    case "b":
      break;
    case "i":
      break;
    case "u":
      break;
    case "s":
      break;
    case "em":
      break;
    case "h2":
      break;
    case "h3":
      break;
    case "sub":
      break;
    case "sup":
      break;
    case "span":
      break;
    case "alignment":
      break;
    case "borders":
      break;
    case "border":
      break;
    case "font":
      if (f[0].slice(-2) === "/>") break;
      f[1] === "/" ? T += a.slice(U, f.index) : U = f.index + f[0].length;
      break;
    case "interior":
      if (!t.cellStyles) break;
      O.Interior = vr(f[0]);
      break;
    case "protection":
      break;
    case "author":
    case "title":
    case "description":
    case "created":
    case "keywords":
    case "subject":
    case "category":
    case "company":
    case "lastauthor":
    case "lastsaved":
    case "lastprinted":
    case "version":
    case "revision":
    case "totaltime":
    case "hyperlinkbase":
    case "manager":
    case "contentstatus":
    case "identifier":
    case "language":
    case "appname":
      if (f[0].slice(-2) === "/>") break;
      f[1] === "/" ? m1(D, Q, a.slice(B, f.index)) : B = f.index + f[0].length;
      break;
    case "paragraphs":
      break;
    case "styles":
    case "workbook":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else o.push([f[3], !1]);
      break;
    case "comment":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
        Gw(W), ue.push(W);
      } else
        o.push([f[3], !1]), c = vr(f[0]), W = { a: c.Author };
      break;
    case "autofilter":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else if (f[0].charAt(f[0].length - 2) !== "/") {
        var Me = vr(f[0]);
        h["!autofilter"] = { ref: Qa(Me.Range).replace(/\$/g, "") }, o.push([f[3], !0]);
      }
      break;
    case "name":
      break;
    case "datavalidation":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else
        f[0].charAt(f[0].length - 2) !== "/" && o.push([f[3], !0]);
      break;
    case "pixelsperinch":
      break;
    case "componentoptions":
    case "documentproperties":
    case "customdocumentproperties":
    case "officedocumentsettings":
    case "pivottable":
    case "pivotcache":
    case "names":
    case "mapinfo":
    case "pagebreaks":
    case "querytable":
    case "sorting":
    case "schema":
    case "conditionalformatting":
    case "smarttagtype":
    case "smarttags":
    case "excelworkbook":
    case "workbookoptions":
    case "worksheetoptions":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else f[0].charAt(f[0].length - 2) !== "/" && o.push([f[3], !0]);
      break;
    case "null":
      break;
    default:
      if (o.length == 0 && f[3] == "document" || o.length == 0 && f[3] == "uof") return Yf(a, t);
      var Je = !0;
      switch (o[o.length - 1][0]) {
        case "officedocumentsettings":
          switch (f[3]) {
            case "allowpng":
              break;
            case "removepersonalinformation":
              break;
            case "downloadcomponents":
              break;
            case "locationofcomponents":
              break;
            case "colors":
              break;
            case "color":
              break;
            case "index":
              break;
            case "rgb":
              break;
            case "targetscreensize":
              break;
            case "readonlyrecommended":
              break;
            default:
              Je = !1;
          }
          break;
        case "componentoptions":
          switch (f[3]) {
            case "toolbar":
              break;
            case "hideofficelogo":
              break;
            case "spreadsheetautofit":
              break;
            case "label":
              break;
            case "caption":
              break;
            case "maxheight":
              break;
            case "maxwidth":
              break;
            case "nextsheetnumber":
              break;
            default:
              Je = !1;
          }
          break;
        case "excelworkbook":
          switch (f[3]) {
            case "date1904":
              P.WBProps.date1904 = !0;
              break;
            case "windowheight":
              break;
            case "windowwidth":
              break;
            case "windowtopx":
              break;
            case "windowtopy":
              break;
            case "tabratio":
              break;
            case "protectstructure":
              break;
            case "protectwindow":
              break;
            case "protectwindows":
              break;
            case "activesheet":
              break;
            case "displayinknotes":
              break;
            case "firstvisiblesheet":
              break;
            case "supbook":
              break;
            case "sheetname":
              break;
            case "sheetindex":
              break;
            case "sheetindexfirst":
              break;
            case "sheetindexlast":
              break;
            case "dll":
              break;
            case "acceptlabelsinformulas":
              break;
            case "donotsavelinkvalues":
              break;
            case "iteration":
              break;
            case "maxiterations":
              break;
            case "maxchange":
              break;
            case "path":
              break;
            case "xct":
              break;
            case "count":
              break;
            case "selectedsheets":
              break;
            case "calculation":
              break;
            case "uncalced":
              break;
            case "startupprompt":
              break;
            case "crn":
              break;
            case "externname":
              break;
            case "formula":
              break;
            case "colfirst":
              break;
            case "collast":
              break;
            case "wantadvise":
              break;
            case "boolean":
              break;
            case "error":
              break;
            case "text":
              break;
            case "ole":
              break;
            case "noautorecover":
              break;
            case "publishobjects":
              break;
            case "donotcalculatebeforesave":
              break;
            case "number":
              break;
            case "refmoder1c1":
              break;
            case "embedsavesmarttags":
              break;
            default:
              Je = !1;
          }
          break;
        case "workbookoptions":
          switch (f[3]) {
            case "owcversion":
              break;
            case "height":
              break;
            case "width":
              break;
            default:
              Je = !1;
          }
          break;
        case "worksheetoptions":
          switch (f[3]) {
            case "visible":
              if (f[0].slice(-2) !== "/>") if (f[1] === "/") switch (a.slice(B, f.index)) {
                case "SheetHidden":
                  R.Hidden = 1;
                  break;
                case "SheetVeryHidden":
                  R.Hidden = 2;
                  break;
              }
              else B = f.index + f[0].length;
              break;
            case "header":
              h["!margins"] || Aa(h["!margins"] = {}, "xlml"), isNaN(+ke(f[0]).Margin) || (h["!margins"].header = +ke(f[0]).Margin);
              break;
            case "footer":
              h["!margins"] || Aa(h["!margins"] = {}, "xlml"), isNaN(+ke(f[0]).Margin) || (h["!margins"].footer = +ke(f[0]).Margin);
              break;
            case "pagemargins":
              var Re = ke(f[0]);
              h["!margins"] || Aa(h["!margins"] = {}, "xlml"), isNaN(+Re.Top) || (h["!margins"].top = +Re.Top), isNaN(+Re.Left) || (h["!margins"].left = +Re.Left), isNaN(+Re.Right) || (h["!margins"].right = +Re.Right), isNaN(+Re.Bottom) || (h["!margins"].bottom = +Re.Bottom);
              break;
            case "displayrighttoleft":
              P.Views || (P.Views = []), P.Views[0] || (P.Views[0] = {}), P.Views[0].RTL = !0;
              break;
            case "freezepanes":
              break;
            case "frozennosplit":
              break;
            case "splithorizontal":
            case "splitvertical":
              break;
            case "donotdisplaygridlines":
              break;
            case "activerow":
              break;
            case "activecol":
              break;
            case "toprowbottompane":
              break;
            case "leftcolumnrightpane":
              break;
            case "unsynced":
              break;
            case "print":
              break;
            case "printerrors":
              break;
            case "panes":
              break;
            case "scale":
              break;
            case "pane":
              break;
            case "number":
              break;
            case "layout":
              break;
            case "pagesetup":
              break;
            case "selected":
              break;
            case "protectobjects":
              break;
            case "enableselection":
              break;
            case "protectscenarios":
              break;
            case "validprinterinfo":
              break;
            case "horizontalresolution":
              break;
            case "verticalresolution":
              break;
            case "numberofcopies":
              break;
            case "activepane":
              break;
            case "toprowvisible":
              break;
            case "leftcolumnvisible":
              break;
            case "fittopage":
              break;
            case "rangeselection":
              break;
            case "papersizeindex":
              break;
            case "pagelayoutzoom":
              break;
            case "pagebreakzoom":
              break;
            case "filteron":
              break;
            case "fitwidth":
              break;
            case "fitheight":
              break;
            case "commentslayout":
              break;
            case "zoom":
              break;
            case "lefttoright":
              break;
            case "gridlines":
              break;
            case "allowsort":
              break;
            case "allowfilter":
              break;
            case "allowinsertrows":
              break;
            case "allowdeleterows":
              break;
            case "allowinsertcols":
              break;
            case "allowdeletecols":
              break;
            case "allowinserthyperlinks":
              break;
            case "allowformatcells":
              break;
            case "allowsizecols":
              break;
            case "allowsizerows":
              break;
            case "nosummaryrowsbelowdetail":
              h["!outline"] || (h["!outline"] = {}), h["!outline"].above = !0;
              break;
            case "tabcolorindex":
              break;
            case "donotdisplayheadings":
              break;
            case "showpagelayoutzoom":
              break;
            case "nosummarycolumnsrightdetail":
              h["!outline"] || (h["!outline"] = {}), h["!outline"].left = !0;
              break;
            case "blackandwhite":
              break;
            case "donotdisplayzeros":
              break;
            case "displaypagebreak":
              break;
            case "rowcolheadings":
              break;
            case "donotdisplayoutline":
              break;
            case "noorientation":
              break;
            case "allowusepivottables":
              break;
            case "zeroheight":
              break;
            case "viewablerange":
              break;
            case "selection":
              break;
            case "protectcontents":
              break;
            default:
              Je = !1;
          }
          break;
        case "pivottable":
        case "pivotcache":
          switch (f[3]) {
            case "immediateitemsondrop":
              break;
            case "showpagemultipleitemlabel":
              break;
            case "compactrowindent":
              break;
            case "location":
              break;
            case "pivotfield":
              break;
            case "orientation":
              break;
            case "layoutform":
              break;
            case "layoutsubtotallocation":
              break;
            case "layoutcompactrow":
              break;
            case "position":
              break;
            case "pivotitem":
              break;
            case "datatype":
              break;
            case "datafield":
              break;
            case "sourcename":
              break;
            case "parentfield":
              break;
            case "ptlineitems":
              break;
            case "ptlineitem":
              break;
            case "countofsameitems":
              break;
            case "item":
              break;
            case "itemtype":
              break;
            case "ptsource":
              break;
            case "cacheindex":
              break;
            case "consolidationreference":
              break;
            case "filename":
              break;
            case "reference":
              break;
            case "nocolumngrand":
              break;
            case "norowgrand":
              break;
            case "blanklineafteritems":
              break;
            case "hidden":
              break;
            case "subtotal":
              break;
            case "basefield":
              break;
            case "mapchilditems":
              break;
            case "function":
              break;
            case "refreshonfileopen":
              break;
            case "printsettitles":
              break;
            case "mergelabels":
              break;
            case "defaultversion":
              break;
            case "refreshname":
              break;
            case "refreshdate":
              break;
            case "refreshdatecopy":
              break;
            case "versionlastrefresh":
              break;
            case "versionlastupdate":
              break;
            case "versionupdateablemin":
              break;
            case "versionrefreshablemin":
              break;
            case "calculation":
              break;
            default:
              Je = !1;
          }
          break;
        case "pagebreaks":
          switch (f[3]) {
            case "colbreaks":
              break;
            case "colbreak":
              break;
            case "rowbreaks":
              break;
            case "rowbreak":
              break;
            case "colstart":
              break;
            case "colend":
              break;
            case "rowend":
              break;
            default:
              Je = !1;
          }
          break;
        case "autofilter":
          switch (f[3]) {
            case "autofiltercolumn":
              break;
            case "autofiltercondition":
              break;
            case "autofilterand":
              break;
            case "autofilteror":
              break;
            default:
              Je = !1;
          }
          break;
        case "querytable":
          switch (f[3]) {
            case "id":
              break;
            case "autoformatfont":
              break;
            case "autoformatpattern":
              break;
            case "querysource":
              break;
            case "querytype":
              break;
            case "enableredirections":
              break;
            case "refreshedinxl9":
              break;
            case "urlstring":
              break;
            case "htmltables":
              break;
            case "connection":
              break;
            case "commandtext":
              break;
            case "refreshinfo":
              break;
            case "notitles":
              break;
            case "nextid":
              break;
            case "columninfo":
              break;
            case "overwritecells":
              break;
            case "donotpromptforfile":
              break;
            case "textwizardsettings":
              break;
            case "source":
              break;
            case "number":
              break;
            case "decimal":
              break;
            case "thousandseparator":
              break;
            case "trailingminusnumbers":
              break;
            case "formatsettings":
              break;
            case "fieldtype":
              break;
            case "delimiters":
              break;
            case "tab":
              break;
            case "comma":
              break;
            case "autoformatname":
              break;
            case "versionlastedit":
              break;
            case "versionlastrefresh":
              break;
            default:
              Je = !1;
          }
          break;
        case "datavalidation":
          switch (f[3]) {
            case "range":
              break;
            case "type":
              break;
            case "min":
              break;
            case "max":
              break;
            case "sort":
              break;
            case "descending":
              break;
            case "order":
              break;
            case "casesensitive":
              break;
            case "value":
              break;
            case "errorstyle":
              break;
            case "errormessage":
              break;
            case "errortitle":
              break;
            case "inputmessage":
              break;
            case "inputtitle":
              break;
            case "combohide":
              break;
            case "inputhide":
              break;
            case "condition":
              break;
            case "qualifier":
              break;
            case "useblank":
              break;
            case "value1":
              break;
            case "value2":
              break;
            case "format":
              break;
            case "cellrangelist":
              break;
            default:
              Je = !1;
          }
          break;
        case "sorting":
        case "conditionalformatting":
          switch (f[3]) {
            case "range":
              break;
            case "type":
              break;
            case "min":
              break;
            case "max":
              break;
            case "sort":
              break;
            case "descending":
              break;
            case "order":
              break;
            case "casesensitive":
              break;
            case "value":
              break;
            case "errorstyle":
              break;
            case "errormessage":
              break;
            case "errortitle":
              break;
            case "cellrangelist":
              break;
            case "inputmessage":
              break;
            case "inputtitle":
              break;
            case "combohide":
              break;
            case "inputhide":
              break;
            case "condition":
              break;
            case "qualifier":
              break;
            case "useblank":
              break;
            case "value1":
              break;
            case "value2":
              break;
            case "format":
              break;
            default:
              Je = !1;
          }
          break;
        case "mapinfo":
        case "schema":
        case "data":
          switch (f[3]) {
            case "map":
              break;
            case "entry":
              break;
            case "range":
              break;
            case "xpath":
              break;
            case "field":
              break;
            case "xsdtype":
              break;
            case "filteron":
              break;
            case "aggregate":
              break;
            case "elementtype":
              break;
            case "attributetype":
              break;
            case "schema":
            case "element":
            case "complextype":
            case "datatype":
            case "all":
            case "attribute":
            case "extends":
              break;
            case "row":
              break;
            default:
              Je = !1;
          }
          break;
        case "smarttags":
          break;
        default:
          Je = !1;
          break;
      }
      if (Je || f[3].match(/!\[CDATA/)) break;
      if (!o[o.length - 1][1]) throw "Unrecognized tag: " + f[3] + "|" + o.join("|");
      if (o[o.length - 1][0] === /*'CustomDocumentProperties'*/
      "customdocumentproperties") {
        if (f[0].slice(-2) === "/>") break;
        f[1] === "/" ? Hw(M, Q, Y, a.slice(B, f.index)) : (Y = f, B = f.index + f[0].length);
        break;
      }
      if (t.WTF) throw "Unrecognized tag: " + f[3] + "|" + o.join("|");
  }
  var xe = {};
  return !t.bookSheets && !t.bookProps && (xe.Sheets = l), xe.SheetNames = u, xe.Workbook = P, xe.SSF = rt(Se), xe.Props = D, xe.Custprops = M, xe;
}
function Ns(e, r) {
  switch (w0(r = r || {}), r.type || "base64") {
    case "base64":
      return hs(rr(e), r);
    case "binary":
    case "buffer":
    case "file":
      return hs(e, r);
    case "array":
      return hs(ua(e), r);
  }
}
function Xw(e, r) {
  var t = [];
  return e.Props && t.push(g1(e.Props, r)), e.Custprops && t.push(v1(e.Props, e.Custprops)), t.join("");
}
function Yw() {
  return "";
}
function Kw(e, r) {
  var t = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return r.cellXfs.forEach(function(a, n) {
    var i = [];
    i.push(ce("NumberFormat", null, { "ss:Format": Xe(Se[a.numFmtId]) }));
    var s = (
      /*::(*/
      { "ss:ID": "s" + (21 + n) }
    );
    t.push(ce("Style", i.join(""), s));
  }), ce("Styles", t.join(""));
}
function dl(e) {
  return ce("NamedRange", null, { "ss:Name": e.Name, "ss:RefersTo": "=" + d0(e.Ref, { r: 0, c: 0 }) });
}
function Jw(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var r = e.Workbook.Names, t = [], a = 0; a < r.length; ++a) {
    var n = r[a];
    n.Sheet == null && (n.Name.match(/^_xlfn\./) || t.push(dl(n)));
  }
  return ce("Names", t.join(""));
}
function Zw(e, r, t, a) {
  if (!e || !((a || {}).Workbook || {}).Names) return "";
  for (var n = a.Workbook.Names, i = [], s = 0; s < n.length; ++s) {
    var f = n[s];
    f.Sheet == t && (f.Name.match(/^_xlfn\./) || i.push(dl(f)));
  }
  return i.join("");
}
function qw(e, r, t, a) {
  if (!e) return "";
  var n = [];
  if (e["!margins"] && (n.push("<PageSetup>"), e["!margins"].header && n.push(ce("Header", null, { "x:Margin": e["!margins"].header })), e["!margins"].footer && n.push(ce("Footer", null, { "x:Margin": e["!margins"].footer })), n.push(ce("PageMargins", null, {
    "x:Bottom": e["!margins"].bottom || "0.75",
    "x:Left": e["!margins"].left || "0.7",
    "x:Right": e["!margins"].right || "0.7",
    "x:Top": e["!margins"].top || "0.75"
  })), n.push("</PageSetup>")), a && a.Workbook && a.Workbook.Sheets && a.Workbook.Sheets[t])
    if (a.Workbook.Sheets[t].Hidden) n.push(ce("Visible", a.Workbook.Sheets[t].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
    else {
      for (var i = 0; i < t && !(a.Workbook.Sheets[i] && !a.Workbook.Sheets[i].Hidden); ++i) ;
      i == t && n.push("<Selected/>");
    }
  return ((((a || {}).Workbook || {}).Views || [])[0] || {}).RTL && n.push("<DisplayRightToLeft/>"), e["!protect"] && (n.push(It("ProtectContents", "True")), e["!protect"].objects && n.push(It("ProtectObjects", "True")), e["!protect"].scenarios && n.push(It("ProtectScenarios", "True")), e["!protect"].selectLockedCells != null && !e["!protect"].selectLockedCells ? n.push(It("EnableSelection", "NoSelection")) : e["!protect"].selectUnlockedCells != null && !e["!protect"].selectUnlockedCells && n.push(It("EnableSelection", "UnlockedCells")), [
    ["formatCells", "AllowFormatCells"],
    ["formatColumns", "AllowSizeCols"],
    ["formatRows", "AllowSizeRows"],
    ["insertColumns", "AllowInsertCols"],
    ["insertRows", "AllowInsertRows"],
    ["insertHyperlinks", "AllowInsertHyperlinks"],
    ["deleteColumns", "AllowDeleteCols"],
    ["deleteRows", "AllowDeleteRows"],
    ["sort", "AllowSort"],
    ["autoFilter", "AllowFilter"],
    ["pivotTables", "AllowUsePivotTables"]
  ].forEach(function(s) {
    e["!protect"][s[0]] && n.push("<" + s[1] + "/>");
  })), n.length == 0 ? "" : ce("WorksheetOptions", n.join(""), { xmlns: qt.x });
}
function Qw(e) {
  return e.map(function(r) {
    var t = _h(r.t || ""), a = ce("ss:Data", t, { xmlns: "http://www.w3.org/TR/REC-html40" });
    return ce("Comment", a, { "ss:Author": r.a });
  }).join("");
}
function e_(e, r, t, a, n, i, s) {
  if (!e || e.v == null && e.f == null) return "";
  var f = {};
  if (e.f && (f["ss:Formula"] = "=" + Xe(d0(e.f, s))), e.F && e.F.slice(0, r.length) == r) {
    var o = ft(e.F.slice(r.length + 1));
    f["ss:ArrayRange"] = "RC:R" + (o.r == s.r ? "" : "[" + (o.r - s.r) + "]") + "C" + (o.c == s.c ? "" : "[" + (o.c - s.c) + "]");
  }
  if (e.l && e.l.Target && (f["ss:HRef"] = Xe(e.l.Target), e.l.Tooltip && (f["x:HRefScreenTip"] = Xe(e.l.Tooltip))), t["!merges"])
    for (var c = t["!merges"], l = 0; l != c.length; ++l)
      c[l].s.c != s.c || c[l].s.r != s.r || (c[l].e.c > c[l].s.c && (f["ss:MergeAcross"] = c[l].e.c - c[l].s.c), c[l].e.r > c[l].s.r && (f["ss:MergeDown"] = c[l].e.r - c[l].s.r));
  var u = "", h = "";
  switch (e.t) {
    case "z":
      if (!a.sheetStubs) return "";
      break;
    case "n":
      u = "Number", h = String(e.v);
      break;
    case "b":
      u = "Boolean", h = e.v ? "1" : "0";
      break;
    case "e":
      u = "Error", h = Jr[e.v];
      break;
    case "d":
      u = "DateTime", h = new Date(e.v).toISOString(), e.z == null && (e.z = e.z || Se[14]);
      break;
    case "s":
      u = "String", h = wh(e.v || "");
      break;
  }
  var x = da(a.cellXfs, e, a);
  f["ss:StyleID"] = "s" + (21 + x), f["ss:Index"] = s.c + 1;
  var p = e.v != null ? h : "", d = e.t == "z" ? "" : '<Data ss:Type="' + u + '">' + p + "</Data>";
  return (e.c || []).length > 0 && (d += Qw(e.c)), ce("Cell", d, f);
}
function t_(e, r) {
  var t = '<Row ss:Index="' + (e + 1) + '"';
  return r && (r.hpt && !r.hpx && (r.hpx = an(r.hpt)), r.hpx && (t += ' ss:AutoFitHeight="0" ss:Height="' + r.hpx + '"'), r.hidden && (t += ' ss:Hidden="1"')), t + ">";
}
function r_(e, r, t, a) {
  if (!e["!ref"]) return "";
  var n = $e(e["!ref"]), i = e["!merges"] || [], s = 0, f = [];
  e["!cols"] && e["!cols"].forEach(function(m, w) {
    sa(m);
    var S = !!m.width, v = Ki(w, m), N = { "ss:Index": w + 1 };
    S && (N["ss:Width"] = jn(v.width)), m.hidden && (N["ss:Hidden"] = "1"), f.push(ce("Column", null, N));
  });
  for (var o = Array.isArray(e), c = n.s.r; c <= n.e.r; ++c) {
    for (var l = [t_(c, (e["!rows"] || [])[c])], u = n.s.c; u <= n.e.c; ++u) {
      var h = !1;
      for (s = 0; s != i.length; ++s)
        if (!(i[s].s.c > u) && !(i[s].s.r > c) && !(i[s].e.c < u) && !(i[s].e.r < c)) {
          (i[s].s.c != u || i[s].s.r != c) && (h = !0);
          break;
        }
      if (!h) {
        var x = { r: c, c: u }, p = Ee(x), d = o ? (e[c] || [])[u] : e[p];
        l.push(e_(d, p, e, r, t, a, x));
      }
    }
    l.push("</Row>"), l.length > 2 && f.push(l.join(""));
  }
  return f.join("");
}
function a_(e, r, t) {
  var a = [], n = t.SheetNames[e], i = t.Sheets[n], s = i ? Zw(i, r, e, t) : "";
  return s.length > 0 && a.push("<Names>" + s + "</Names>"), s = i ? r_(i, r, e, t) : "", s.length > 0 && a.push("<Table>" + s + "</Table>"), a.push(qw(i, r, e, t)), a.join("");
}
function n_(e, r) {
  r || (r = {}), e.SSF || (e.SSF = rt(Se)), e.SSF && (on(), Hi(e.SSF), r.revssf = zi(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF, r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }));
  var t = [];
  t.push(Xw(e, r)), t.push(Yw()), t.push(""), t.push("");
  for (var a = 0; a < e.SheetNames.length; ++a)
    t.push(ce("Worksheet", a_(a, r, e), { "ss:Name": Xe(e.SheetNames[a]) }));
  return t[2] = Kw(e, r), t[3] = Jw(e), mt + ce("Workbook", t.join(""), {
    xmlns: qt.ss,
    "xmlns:o": qt.o,
    "xmlns:x": qt.x,
    "xmlns:ss": qt.ss,
    "xmlns:dt": qt.dt,
    "xmlns:html": qt.html
  });
}
function i_(e) {
  var r = {}, t = e.content;
  if (t.l = 28, r.AnsiUserType = t.read_shift(0, "lpstr-ansi"), r.AnsiClipboardFormat = Jh(t), t.length - t.l <= 4) return r;
  var a = t.read_shift(4);
  if (a == 0 || a > 40 || (t.l -= 4, r.Reserved1 = t.read_shift(0, "lpstr-ansi"), t.length - t.l <= 4) || (a = t.read_shift(4), a !== 1907505652) || (r.UnicodeClipboardFormat = Zh(t), a = t.read_shift(4), a == 0 || a > 40)) return r;
  t.l -= 4, r.Reserved2 = t.read_shift(0, "lpwstr");
}
var s_ = [60, 1084, 2066, 2165, 2175];
function f_(e, r, t, a, n) {
  var i = a, s = [], f = t.slice(t.l, t.l + i);
  if (n && n.enc && n.enc.insitu && f.length > 0) switch (e) {
    case 9:
    case 521:
    case 1033:
    case 2057:
    case 47:
    case 405:
    case 225:
    case 406:
    case 312:
    case 404:
    case 10:
      break;
    case 133:
      break;
    default:
      n.enc.insitu(f);
  }
  s.push(f), t.l += i;
  for (var o = $r(t, t.l), c = Bs[o], l = 0; c != null && s_.indexOf(o) > -1; )
    i = $r(t, t.l + 2), l = t.l + 4, o == 2066 ? l += 4 : (o == 2165 || o == 2175) && (l += 12), f = t.slice(l, t.l + 4 + i), s.push(f), t.l += 4 + i, c = Bs[o = $r(t, t.l)];
  var u = At(s);
  Ct(u, 0);
  var h = 0;
  u.lens = [];
  for (var x = 0; x < s.length; ++x)
    u.lens.push(h), h += s[x].length;
  if (u.length < a) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + u.length + " < " + a;
  return r.f(u, u.length, n);
}
function Cr(e, r, t) {
  if (e.t !== "z" && e.XF) {
    var a = 0;
    try {
      a = e.z || e.XF.numFmtId || 0, r.cellNF && (e.z = Se[a]);
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (!r || r.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jr[e.v] : a === 0 || a == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Un(e.v) : e.w = Fa(e.v) : e.w = mr(a, e.v, { date1904: !!t, dateNF: r && r.dateNF });
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (r.cellDates && a && e.t == "n" && fn(Se[a] || String(a))) {
      var n = ya(e.v);
      n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
    }
  }
}
function _i(e, r, t) {
  return { v: e, ixfe: r, t };
}
function o_(e, r) {
  var t = { opts: {} }, a = {}, n = r.dense ? [] : {}, i = {}, s = {}, f = null, o = [], c = "", l = {}, u, h = "", x, p, d, m, w = {}, S = [], v, N, E = [], O = [], T = { Sheets: [], WBProps: { date1904: !1 }, Views: [{}] }, U = {}, C = function(Ne) {
    return Ne < 8 ? Ea[Ne] : Ne < 64 && O[Ne - 8] || Ea[Ne];
  }, D = function(Ne, ht, sr) {
    var St = ht.XF.data;
    if (!(!St || !St.patternType || !sr || !sr.cellStyles)) {
      ht.s = {}, ht.s.patternType = St.patternType;
      var xa;
      (xa = zn(C(St.icvFore))) && (ht.s.fgColor = { rgb: xa }), (xa = zn(C(St.icvBack))) && (ht.s.bgColor = { rgb: xa });
    }
  }, M = function(Ne, ht, sr) {
    if (!(Te > 1) && !(sr.sheetRows && Ne.r >= sr.sheetRows)) {
      if (sr.cellStyles && ht.XF && ht.XF.data && D(Ne, ht, sr), delete ht.ixfe, delete ht.XF, u = Ne, h = Ee(Ne), (!s || !s.s || !s.e) && (s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }), Ne.r < s.s.r && (s.s.r = Ne.r), Ne.c < s.s.c && (s.s.c = Ne.c), Ne.r + 1 > s.e.r && (s.e.r = Ne.r + 1), Ne.c + 1 > s.e.c && (s.e.c = Ne.c + 1), sr.cellFormula && ht.f) {
        for (var St = 0; St < S.length; ++St)
          if (!(S[St][0].s.c > Ne.c || S[St][0].s.r > Ne.r) && !(S[St][0].e.c < Ne.c || S[St][0].e.r < Ne.r)) {
            ht.F = be(S[St][0]), (S[St][0].s.c != Ne.c || S[St][0].s.r != Ne.r) && delete ht.f, ht.f && (ht.f = "" + Pt(S[St][1], s, Ne, H, B));
            break;
          }
      }
      sr.dense ? (n[Ne.r] || (n[Ne.r] = []), n[Ne.r][Ne.c] = ht) : n[h] = ht;
    }
  }, B = {
    enc: !1,
    // encrypted
    sbcch: 0,
    // cch in the preceding SupBook
    snames: [],
    // sheetnames
    sharedf: w,
    // shared formulae by address
    arrayf: S,
    // array formulae array
    rrtabid: [],
    // RRTabId
    lastuser: "",
    // Last User from WriteAccess
    biff: 8,
    // BIFF version
    codepage: 0,
    // CP from CodePage record
    winlocked: 0,
    // fLockWn from WinProtect
    cellStyles: !!r && !!r.cellStyles,
    WTF: !!r && !!r.wtf
  };
  r.password && (B.password = r.password);
  var Y, ue = [], W = [], ee = [], ae = [], Le = !1, H = [];
  H.SheetNames = B.snames, H.sharedf = B.sharedf, H.arrayf = B.arrayf, H.names = [], H.XTI = [];
  var ye = 0, Te = 0, I = 0, L = [], P = [], R;
  B.codepage = 1200, Sr(1200);
  for (var Q = !1; e.l < e.length - 1; ) {
    var fe = e.l, oe = e.read_shift(2);
    if (oe === 0 && ye === 10) break;
    var ie = e.l === e.length ? 0 : e.read_shift(2), re = Bs[oe];
    if (re && re.f) {
      if (r.bookSheets && ye === 133 && oe !== 133)
        break;
      if (ye = oe, re.r === 2 || re.r == 12) {
        var Ie = e.read_shift(2);
        if (ie -= 2, !B.enc && Ie !== oe && ((Ie & 255) << 8 | Ie >> 8) !== oe) throw new Error("rt mismatch: " + Ie + "!=" + oe);
        re.r == 12 && (e.l += 10, ie -= 10);
      }
      var b = {};
      if (oe === 10 ? b = /*::(*/
      re.f(e, ie, B) : b = /*::(*/
      f_(oe, re, e, ie, B), Te == 0 && [9, 521, 1033, 2057].indexOf(ye) === -1) continue;
      switch (oe) {
        case 34:
          t.opts.Date1904 = T.WBProps.date1904 = b;
          break;
        case 134:
          t.opts.WriteProtect = !0;
          break;
        case 47:
          if (B.enc || (e.l = 0), B.enc = b, !r.password) throw new Error("File is password-protected");
          if (b.valid == null) throw new Error("Encryption scheme unsupported");
          if (!b.valid) throw new Error("Password is incorrect");
          break;
        case 92:
          B.lastuser = b;
          break;
        case 66:
          var Qe = Number(b);
          switch (Qe) {
            case 21010:
              Qe = 1200;
              break;
            case 32768:
              Qe = 1e4;
              break;
            case 32769:
              Qe = 1252;
              break;
          }
          Sr(B.codepage = Qe), Q = !0;
          break;
        case 317:
          B.rrtabid = b;
          break;
        case 25:
          B.winlocked = b;
          break;
        case 439:
          t.opts.RefreshAll = b;
          break;
        case 12:
          t.opts.CalcCount = b;
          break;
        case 16:
          t.opts.CalcDelta = b;
          break;
        case 17:
          t.opts.CalcIter = b;
          break;
        case 13:
          t.opts.CalcMode = b;
          break;
        case 14:
          t.opts.CalcPrecision = b;
          break;
        case 95:
          t.opts.CalcSaveRecalc = b;
          break;
        case 15:
          B.CalcRefMode = b;
          break;
        case 2211:
          t.opts.FullCalc = b;
          break;
        case 129:
          b.fDialog && (n["!type"] = "dialog"), b.fBelow || ((n["!outline"] || (n["!outline"] = {})).above = !0), b.fRight || ((n["!outline"] || (n["!outline"] = {})).left = !0);
          break;
        case 224:
          E.push(b);
          break;
        case 430:
          H.push([b]), H[H.length - 1].XTI = [];
          break;
        case 35:
        case 547:
          H[H.length - 1].push(b);
          break;
        case 24:
        case 536:
          R = {
            Name: b.Name,
            Ref: Pt(b.rgce, s, null, H, B)
          }, b.itab > 0 && (R.Sheet = b.itab - 1), H.names.push(R), H[0] || (H[0] = [], H[0].XTI = []), H[H.length - 1].push(b), b.Name == "_xlnm._FilterDatabase" && b.itab > 0 && b.rgce && b.rgce[0] && b.rgce[0][0] && b.rgce[0][0][0] == "PtgArea3d" && (P[b.itab - 1] = { ref: be(b.rgce[0][0][1][2]) });
          break;
        case 22:
          B.ExternCount = b;
          break;
        case 23:
          H.length == 0 && (H[0] = [], H[0].XTI = []), H[H.length - 1].XTI = H[H.length - 1].XTI.concat(b), H.XTI = H.XTI.concat(b);
          break;
        case 2196:
          if (B.biff < 8) break;
          R != null && (R.Comment = b[1]);
          break;
        case 18:
          n["!protect"] = b;
          break;
        case 19:
          b !== 0 && B.WTF && console.error("Password verifier: " + b);
          break;
        case 133:
          i[b.pos] = b, B.snames.push(b.name);
          break;
        case 10:
          {
            if (--Te) break;
            if (s.e) {
              if (s.e.r > 0 && s.e.c > 0) {
                if (s.e.r--, s.e.c--, n["!ref"] = be(s), r.sheetRows && r.sheetRows <= s.e.r) {
                  var Me = s.e.r;
                  s.e.r = r.sheetRows - 1, n["!fullref"] = n["!ref"], n["!ref"] = be(s), s.e.r = Me;
                }
                s.e.r++, s.e.c++;
              }
              ue.length > 0 && (n["!merges"] = ue), W.length > 0 && (n["!objects"] = W), ee.length > 0 && (n["!cols"] = ee), ae.length > 0 && (n["!rows"] = ae), T.Sheets.push(U);
            }
            c === "" ? l = n : a[c] = n, n = r.dense ? [] : {};
          }
          break;
        case 9:
        case 521:
        case 1033:
        case 2057:
          {
            if (B.biff === 8 && (B.biff = {
              /*::[*/
              9: 2,
              /*::[*/
              521: 3,
              /*::[*/
              1033: 4
            }[oe] || {
              /*::[*/
              512: 2,
              /*::[*/
              768: 3,
              /*::[*/
              1024: 4,
              /*::[*/
              1280: 5,
              /*::[*/
              1536: 8,
              /*::[*/
              2: 2,
              /*::[*/
              7: 2
            }[b.BIFFVer] || 8), B.biffguess = b.BIFFVer == 0, b.BIFFVer == 0 && b.dt == 4096 && (B.biff = 5, Q = !0, Sr(B.codepage = 28591)), B.biff == 8 && b.BIFFVer == 0 && b.dt == 16 && (B.biff = 2), Te++) break;
            if (n = r.dense ? [] : {}, B.biff < 8 && !Q && (Q = !0, Sr(B.codepage = r.codepage || 1252)), B.biff < 5 || b.BIFFVer == 0 && b.dt == 4096) {
              c === "" && (c = "Sheet1"), s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
              var Je = { pos: e.l - ie, name: c };
              i[Je.pos] = Je, B.snames.push(c);
            } else c = (i[fe] || { name: "" }).name;
            b.dt == 32 && (n["!type"] = "chart"), b.dt == 64 && (n["!type"] = "macro"), ue = [], W = [], B.arrayf = S = [], ee = [], ae = [], Le = !1, U = { Hidden: (i[fe] || { hs: 0 }).hs, name: c };
          }
          break;
        case 515:
        case 3:
        case 2:
          n["!type"] == "chart" && (r.dense ? (n[b.r] || [])[b.c] : n[Ee({ c: b.c, r: b.r })]) && ++b.c, v = { ixfe: b.ixfe, XF: E[b.ixfe] || {}, v: b.val, t: "n" }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 5:
        case 517:
          v = { ixfe: b.ixfe, XF: E[b.ixfe], v: b.val, t: b.t }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 638:
          v = { ixfe: b.ixfe, XF: E[b.ixfe], v: b.rknum, t: "n" }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 189:
          for (var Re = b.c; Re <= b.C; ++Re) {
            var xe = b.rkrec[Re - b.c][0];
            v = { ixfe: xe, XF: E[xe], v: b.rkrec[Re - b.c][1], t: "n" }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: Re, r: b.r }, v, r);
          }
          break;
        case 6:
        case 518:
        case 1030:
          {
            if (b.val == "String") {
              f = b;
              break;
            }
            if (v = _i(b.val, b.cell.ixfe, b.tt), v.XF = E[v.ixfe], r.cellFormula) {
              var ut = b.formula;
              if (ut && ut[0] && ut[0][0] && ut[0][0][0] == "PtgExp") {
                var ir = ut[0][0][1][0], Fr = ut[0][0][1][1], Pr = Ee({ r: ir, c: Fr });
                w[Pr] ? v.f = "" + Pt(b.formula, s, b.cell, H, B) : v.F = ((r.dense ? (n[ir] || [])[Fr] : n[Pr]) || {}).F;
              } else v.f = "" + Pt(b.formula, s, b.cell, H, B);
            }
            I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M(b.cell, v, r), f = b;
          }
          break;
        case 7:
        case 519:
          if (f)
            f.val = b, v = _i(b, f.cell.ixfe, "s"), v.XF = E[v.ixfe], r.cellFormula && (v.f = "" + Pt(f.formula, s, f.cell, H, B)), I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M(f.cell, v, r), f = null;
          else throw new Error("String record expects Formula");
          break;
        case 33:
        case 545:
          {
            S.push(b);
            var mn = Ee(b[0].s);
            if (x = r.dense ? (n[b[0].s.r] || [])[b[0].s.c] : n[mn], r.cellFormula && x) {
              if (!f || !mn || !x) break;
              x.f = "" + Pt(b[1], s, b[0], H, B), x.F = be(b[0]);
            }
          }
          break;
        case 1212:
          {
            if (!r.cellFormula) break;
            if (h) {
              if (!f) break;
              w[Ee(f.cell)] = b[0], x = r.dense ? (n[f.cell.r] || [])[f.cell.c] : n[Ee(f.cell)], (x || {}).f = "" + Pt(b[0], s, u, H, B);
            }
          }
          break;
        case 253:
          v = _i(o[b.isst].t, b.ixfe, "s"), o[b.isst].h && (v.h = o[b.isst].h), v.XF = E[v.ixfe], I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 513:
          r.sheetStubs && (v = { ixfe: b.ixfe, XF: E[b.ixfe], t: "z" }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r));
          break;
        case 190:
          if (r.sheetStubs)
            for (var Zr = b.c; Zr <= b.C; ++Zr) {
              var Jt = b.ixfe[Zr - b.c];
              v = { ixfe: Jt, XF: E[Jt], t: "z" }, I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: Zr, r: b.r }, v, r);
            }
          break;
        case 214:
        case 516:
        case 4:
          v = _i(b.val, b.ixfe, "s"), v.XF = E[v.ixfe], I > 0 && (v.z = L[v.ixfe >> 8 & 63]), Cr(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 0:
        case 512:
          Te === 1 && (s = b);
          break;
        case 252:
          o = b;
          break;
        case 1054:
          if (B.biff == 4) {
            L[I++] = b[1];
            for (var Rr = 0; Rr < I + 163 && Se[Rr] != b[1]; ++Rr) ;
            Rr >= 163 && Vr(b[1], I + 163);
          } else Vr(b[1], b[0]);
          break;
        case 30:
          {
            L[I++] = b;
            for (var qr = 0; qr < I + 163 && Se[qr] != b; ++qr) ;
            qr >= 163 && Vr(b, I + 163);
          }
          break;
        case 229:
          ue = ue.concat(b);
          break;
        case 93:
          W[b.cmo[0]] = B.lastobj = b;
          break;
        case 438:
          B.lastobj.TxO = b;
          break;
        case 127:
          B.lastobj.ImData = b;
          break;
        case 440:
          for (m = b[0].s.r; m <= b[0].e.r; ++m)
            for (d = b[0].s.c; d <= b[0].e.c; ++d)
              x = r.dense ? (n[m] || [])[d] : n[Ee({ c: d, r: m })], x && (x.l = b[1]);
          break;
        case 2048:
          for (m = b[0].s.r; m <= b[0].e.r; ++m)
            for (d = b[0].s.c; d <= b[0].e.c; ++d)
              x = r.dense ? (n[m] || [])[d] : n[Ee({ c: d, r: m })], x && x.l && (x.l.Tooltip = b[1]);
          break;
        case 28:
          {
            if (B.biff <= 5 && B.biff >= 2) break;
            x = r.dense ? (n[b[0].r] || [])[b[0].c] : n[Ee(b[0])];
            var gn = W[b[2]];
            x || (r.dense ? (n[b[0].r] || (n[b[0].r] = []), x = n[b[0].r][b[0].c] = { t: "z" }) : x = n[Ee(b[0])] = { t: "z" }, s.e.r = Math.max(s.e.r, b[0].r), s.s.r = Math.min(s.s.r, b[0].r), s.e.c = Math.max(s.e.c, b[0].c), s.s.c = Math.min(s.s.c, b[0].c)), x.c || (x.c = []), p = { a: b[1], t: gn.TxO.t }, x.c.push(p);
          }
          break;
        case 2173:
          Kp(E[b.ixfe], b.ext);
          break;
        case 125:
          {
            if (!B.cellStyles) break;
            for (; b.e >= b.s; )
              ee[b.e--] = { width: b.w / 256, level: b.level || 0, hidden: !!(b.flags & 1) }, Le || (Le = !0, l0(b.w / 256)), sa(ee[b.e + 1]);
          }
          break;
        case 520:
          {
            var Ht = {};
            b.level != null && (ae[b.r] = Ht, Ht.level = b.level), b.hidden && (ae[b.r] = Ht, Ht.hidden = !0), b.hpt && (ae[b.r] = Ht, Ht.hpt = b.hpt, Ht.hpx = an(b.hpt));
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          n["!margins"] || Aa(n["!margins"] = {}), n["!margins"][{ 38: "left", 39: "right", 40: "top", 41: "bottom" }[oe]] = b;
          break;
        case 161:
          n["!margins"] || Aa(n["!margins"] = {}), n["!margins"].header = b.header, n["!margins"].footer = b.footer;
          break;
        case 574:
          b.RTL && (T.Views[0].RTL = !0);
          break;
        case 146:
          O = b;
          break;
        case 2198:
          Y = b;
          break;
        case 140:
          N = b;
          break;
        case 442:
          c ? U.CodeName = b || U.name : T.WBProps.CodeName = b || "ThisWorkbook";
          break;
      }
    } else
      re || console.error("Missing Info for XLS Record 0x" + oe.toString(16)), e.l += ie;
  }
  return t.SheetNames = lt(i).sort(function(br, Ne) {
    return Number(br) - Number(Ne);
  }).map(function(br) {
    return i[br].name;
  }), r.bookSheets || (t.Sheets = a), !t.SheetNames.length && l["!ref"] ? (t.SheetNames.push("Sheet1"), t.Sheets && (t.Sheets.Sheet1 = l)) : t.Preamble = l, t.Sheets && P.forEach(function(br, Ne) {
    t.Sheets[t.SheetNames[Ne]]["!autofilter"] = br;
  }), t.Strings = o, t.SSF = rt(Se), B.enc && (t.Encryption = B.enc), Y && (t.Themes = Y), t.Metadata = {}, N !== void 0 && (t.Metadata.Country = N), H.names.length > 0 && (T.Names = H.names), t.Workbook = T, t;
}
var Pn = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function c_(e, r, t) {
  var a = we.find(e, "/!DocumentSummaryInformation");
  if (a && a.size > 0) try {
    var n = kf(a, As, Pn.DSI);
    for (var i in n) r[i] = n[i];
  } catch (c) {
    if (t.WTF) throw c;
  }
  var s = we.find(e, "/!SummaryInformation");
  if (s && s.size > 0) try {
    var f = kf(s, Fs, Pn.SI);
    for (var o in f) r[o] == null && (r[o] = f[o]);
  } catch (c) {
    if (t.WTF) throw c;
  }
  r.HeadingPairs && r.TitlesOfParts && (hc(r.HeadingPairs, r.TitlesOfParts, r, t), delete r.HeadingPairs, delete r.TitlesOfParts);
}
function l_(e, r) {
  var t = [], a = [], n = [], i = 0, s, f = Q0(As, "n"), o = Q0(Fs, "n");
  if (e.Props)
    for (s = lt(e.Props), i = 0; i < s.length; ++i) (Object.prototype.hasOwnProperty.call(f, s[i]) ? t : Object.prototype.hasOwnProperty.call(o, s[i]) ? a : n).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = lt(e.Custprops), i = 0; i < s.length; ++i) Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) || (Object.prototype.hasOwnProperty.call(f, s[i]) ? t : Object.prototype.hasOwnProperty.call(o, s[i]) ? a : n).push([s[i], e.Custprops[s[i]]]);
  var c = [];
  for (i = 0; i < n.length; ++i)
    wc.indexOf(n[i][0]) > -1 || uc.indexOf(n[i][0]) > -1 || n[i][1] != null && c.push(n[i]);
  a.length && we.utils.cfb_add(r, "/SummaryInformation", Tf(a, Pn.SI, o, Fs)), (t.length || c.length) && we.utils.cfb_add(r, "/DocumentSummaryInformation", Tf(t, Pn.DSI, f, As, c.length ? c : null, Pn.UDI));
}
function xl(e, r) {
  r || (r = {}), w0(r), Ws(), r.codepage && Us(r.codepage);
  var t, a;
  if (e.FullPaths) {
    if (we.find(e, "/encryption")) throw new Error("File is password-protected");
    t = we.find(e, "!CompObj"), a = we.find(e, "/Workbook") || we.find(e, "/Book");
  } else {
    switch (r.type) {
      case "base64":
        e = er(rr(e));
        break;
      case "binary":
        e = er(e);
        break;
      case "buffer":
        break;
      case "array":
        Array.isArray(e) || (e = Array.prototype.slice.call(e));
        break;
    }
    Ct(e, 0), a = { content: e };
  }
  var n, i;
  if (t && i_(t), r.bookProps && !r.bookSheets) n = {};
  else {
    var s = Oe ? "buffer" : "array";
    if (a && a.content) n = o_(a.content, r);
    else if ((i = we.find(e, "PerfectOffice_MAIN")) && i.content) n = Ta.to_workbook(i.content, (r.type = s, r));
    else if ((i = we.find(e, "NativeContent_MAIN")) && i.content) n = Ta.to_workbook(i.content, (r.type = s, r));
    else throw (i = we.find(e, "MN0")) && i.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
    r.bookVBA && e.FullPaths && we.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (n.vbaraw = Em(e));
  }
  var f = {};
  return e.FullPaths && c_(
    /*::((*/
    e,
    f,
    r
  ), n.Props = n.Custprops = f, r.bookFiles && (n.cfb = e), n;
}
function u_(e, r) {
  var t = r || {}, a = we.utils.cfb_new({ root: "R" }), n = "/Workbook";
  switch (t.bookType || "xls") {
    case "xls":
      t.bookType = "biff8";
    case "xla":
      t.bookType || (t.bookType = "xla");
    case "biff8":
      n = "/Workbook", t.biff = 8;
      break;
    case "biff5":
      n = "/Book", t.biff = 5;
      break;
    default:
      throw new Error("invalid type " + t.bookType + " for XLS CFB");
  }
  return we.utils.cfb_add(a, n, pl(e, t)), t.biff == 8 && (e.Props || e.Custprops) && l_(e, a), t.biff == 8 && e.vbaraw && km(a, we.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), a;
}
var Yn = {
  /*::[*/
  0: {
    /* n:"BrtRowHdr", */
    f: P2
  },
  /*::[*/
  1: {
    /* n:"BrtCellBlank", */
    f: V2
  },
  /*::[*/
  2: {
    /* n:"BrtCellRk", */
    f: ov
  },
  /*::[*/
  3: {
    /* n:"BrtCellError", */
    f: Z2
  },
  /*::[*/
  4: {
    /* n:"BrtCellBool", */
    f: X2
  },
  /*::[*/
  5: {
    /* n:"BrtCellReal", */
    f: iv
  },
  /*::[*/
  6: {
    /* n:"BrtCellSt", */
    f: dv
  },
  /*::[*/
  7: {
    /* n:"BrtCellIsst", */
    f: tv
  },
  /*::[*/
  8: {
    /* n:"BrtFmlaString", */
    f: _v
  },
  /*::[*/
  9: {
    /* n:"BrtFmlaNum", */
    f: wv
  },
  /*::[*/
  10: {
    /* n:"BrtFmlaBool", */
    f: gv
  },
  /*::[*/
  11: {
    /* n:"BrtFmlaError", */
    f: vv
  },
  /*::[*/
  12: {
    /* n:"BrtShortBlank", */
    f: j2
  },
  /*::[*/
  13: {
    /* n:"BrtShortRk", */
    f: lv
  },
  /*::[*/
  14: {
    /* n:"BrtShortError", */
    f: Q2
  },
  /*::[*/
  15: {
    /* n:"BrtShortBool", */
    f: K2
  },
  /*::[*/
  16: {
    /* n:"BrtShortReal", */
    f: sl
  },
  /*::[*/
  17: {
    /* n:"BrtShortSt", */
    f: pv
  },
  /*::[*/
  18: {
    /* n:"BrtShortIsst", */
    f: av
  },
  /*::[*/
  19: {
    /* n:"BrtSSTItem", */
    f: e0
  },
  /*::[*/
  20: {
    /* n:"BrtPCDIMissing" */
  },
  /*::[*/
  21: {
    /* n:"BrtPCDINumber" */
  },
  /*::[*/
  22: {
    /* n:"BrtPCDIBoolean" */
  },
  /*::[*/
  23: {
    /* n:"BrtPCDIError" */
  },
  /*::[*/
  24: {
    /* n:"BrtPCDIString" */
  },
  /*::[*/
  25: {
    /* n:"BrtPCDIDatetime" */
  },
  /*::[*/
  26: {
    /* n:"BrtPCDIIndex" */
  },
  /*::[*/
  27: {
    /* n:"BrtPCDIAMissing" */
  },
  /*::[*/
  28: {
    /* n:"BrtPCDIANumber" */
  },
  /*::[*/
  29: {
    /* n:"BrtPCDIABoolean" */
  },
  /*::[*/
  30: {
    /* n:"BrtPCDIAError" */
  },
  /*::[*/
  31: {
    /* n:"BrtPCDIAString" */
  },
  /*::[*/
  32: {
    /* n:"BrtPCDIADatetime" */
  },
  /*::[*/
  33: {
    /* n:"BrtPCRRecord" */
  },
  /*::[*/
  34: {
    /* n:"BrtPCRRecordDt" */
  },
  /*::[*/
  35: {
    /* n:"BrtFRTBegin", */
    T: 1
  },
  /*::[*/
  36: {
    /* n:"BrtFRTEnd", */
    T: -1
  },
  /*::[*/
  37: {
    /* n:"BrtACBegin", */
    T: 1
  },
  /*::[*/
  38: {
    /* n:"BrtACEnd", */
    T: -1
  },
  /*::[*/
  39: {
    /* n:"BrtName", */
    f: pw
  },
  /*::[*/
  40: {
    /* n:"BrtIndexRowBlock" */
  },
  /*::[*/
  42: {
    /* n:"BrtIndexBlock" */
  },
  /*::[*/
  43: {
    /* n:"BrtFont", */
    f: dp
  },
  /*::[*/
  44: {
    /* n:"BrtFmt", */
    f: up
  },
  /*::[*/
  45: {
    /* n:"BrtFill", */
    f: mp
  },
  /*::[*/
  46: {
    /* n:"BrtBorder", */
    f: vp
  },
  /*::[*/
  47: {
    /* n:"BrtXF", */
    f: gp
  },
  /*::[*/
  48: {
    /* n:"BrtStyle" */
  },
  /*::[*/
  49: {
    /* n:"BrtCellMeta", */
    f: Mh
  },
  /*::[*/
  50: {
    /* n:"BrtValueMeta" */
  },
  /*::[*/
  51: {
    /* n:"BrtMdb" */
    f: qp
  },
  /*::[*/
  52: {
    /* n:"BrtBeginFmd", */
    T: 1
  },
  /*::[*/
  53: {
    /* n:"BrtEndFmd", */
    T: -1
  },
  /*::[*/
  54: {
    /* n:"BrtBeginMdx", */
    T: 1
  },
  /*::[*/
  55: {
    /* n:"BrtEndMdx", */
    T: -1
  },
  /*::[*/
  56: {
    /* n:"BrtBeginMdxTuple", */
    T: 1
  },
  /*::[*/
  57: {
    /* n:"BrtEndMdxTuple", */
    T: -1
  },
  /*::[*/
  58: {
    /* n:"BrtMdxMbrIstr" */
  },
  /*::[*/
  59: {
    /* n:"BrtStr" */
  },
  /*::[*/
  60: {
    /* n:"BrtColInfo", */
    f: Ic
  },
  /*::[*/
  62: {
    /* n:"BrtCellRString", */
    f: hv
  },
  /*::[*/
  63: {
    /* n:"BrtCalcChainItem$", */
    f: fm
  },
  /*::[*/
  64: {
    /* n:"BrtDVal", */
    f: Rv
  },
  /*::[*/
  65: {
    /* n:"BrtSxvcellNum" */
  },
  /*::[*/
  66: {
    /* n:"BrtSxvcellStr" */
  },
  /*::[*/
  67: {
    /* n:"BrtSxvcellBool" */
  },
  /*::[*/
  68: {
    /* n:"BrtSxvcellErr" */
  },
  /*::[*/
  69: {
    /* n:"BrtSxvcellDate" */
  },
  /*::[*/
  70: {
    /* n:"BrtSxvcellNil" */
  },
  /*::[*/
  128: {
    /* n:"BrtFileVersion" */
  },
  /*::[*/
  129: {
    /* n:"BrtBeginSheet", */
    T: 1
  },
  /*::[*/
  130: {
    /* n:"BrtEndSheet", */
    T: -1
  },
  /*::[*/
  131: {
    /* n:"BrtBeginBook", */
    T: 1,
    f: Wt,
    p: 0
  },
  /*::[*/
  132: {
    /* n:"BrtEndBook", */
    T: -1
  },
  /*::[*/
  133: {
    /* n:"BrtBeginWsViews", */
    T: 1
  },
  /*::[*/
  134: {
    /* n:"BrtEndWsViews", */
    T: -1
  },
  /*::[*/
  135: {
    /* n:"BrtBeginBookViews", */
    T: 1
  },
  /*::[*/
  136: {
    /* n:"BrtEndBookViews", */
    T: -1
  },
  /*::[*/
  137: {
    /* n:"BrtBeginWsView", */
    T: 1,
    f: Nv
  },
  /*::[*/
  138: {
    /* n:"BrtEndWsView", */
    T: -1
  },
  /*::[*/
  139: {
    /* n:"BrtBeginCsViews", */
    T: 1
  },
  /*::[*/
  140: {
    /* n:"BrtEndCsViews", */
    T: -1
  },
  /*::[*/
  141: {
    /* n:"BrtBeginCsView", */
    T: 1
  },
  /*::[*/
  142: {
    /* n:"BrtEndCsView", */
    T: -1
  },
  /*::[*/
  143: {
    /* n:"BrtBeginBundleShs", */
    T: 1
  },
  /*::[*/
  144: {
    /* n:"BrtEndBundleShs", */
    T: -1
  },
  /*::[*/
  145: {
    /* n:"BrtBeginSheetData", */
    T: 1
  },
  /*::[*/
  146: {
    /* n:"BrtEndSheetData", */
    T: -1
  },
  /*::[*/
  147: {
    /* n:"BrtWsProp", */
    f: $2
  },
  /*::[*/
  148: {
    /* n:"BrtWsDim", */
    f: M2,
    p: 16
  },
  /*::[*/
  151: {
    /* n:"BrtPane", */
    f: Av
  },
  /*::[*/
  152: {
    /* n:"BrtSel" */
  },
  /*::[*/
  153: {
    /* n:"BrtWbProp", */
    f: hw
  },
  /*::[*/
  154: {
    /* n:"BrtWbFactoid" */
  },
  /*::[*/
  155: {
    /* n:"BrtFileRecover" */
  },
  /*::[*/
  156: {
    /* n:"BrtBundleSh", */
    f: lw
  },
  /*::[*/
  157: {
    /* n:"BrtCalcProp" */
  },
  /*::[*/
  158: {
    /* n:"BrtBookView" */
  },
  /*::[*/
  159: {
    /* n:"BrtBeginSst", */
    T: 1,
    f: bx
  },
  /*::[*/
  160: {
    /* n:"BrtEndSst", */
    T: -1
  },
  /*::[*/
  161: {
    /* n:"BrtBeginAFilter", */
    T: 1,
    f: Ma
  },
  /*::[*/
  162: {
    /* n:"BrtEndAFilter", */
    T: -1
  },
  /*::[*/
  163: {
    /* n:"BrtBeginFilterColumn", */
    T: 1
  },
  /*::[*/
  164: {
    /* n:"BrtEndFilterColumn", */
    T: -1
  },
  /*::[*/
  165: {
    /* n:"BrtBeginFilters", */
    T: 1
  },
  /*::[*/
  166: {
    /* n:"BrtEndFilters", */
    T: -1
  },
  /*::[*/
  167: {
    /* n:"BrtFilter" */
  },
  /*::[*/
  168: {
    /* n:"BrtColorFilter" */
  },
  /*::[*/
  169: {
    /* n:"BrtIconFilter" */
  },
  /*::[*/
  170: {
    /* n:"BrtTop10Filter" */
  },
  /*::[*/
  171: {
    /* n:"BrtDynamicFilter" */
  },
  /*::[*/
  172: {
    /* n:"BrtBeginCustomFilters", */
    T: 1
  },
  /*::[*/
  173: {
    /* n:"BrtEndCustomFilters", */
    T: -1
  },
  /*::[*/
  174: {
    /* n:"BrtCustomFilter" */
  },
  /*::[*/
  175: {
    /* n:"BrtAFilterDateGroupItem" */
  },
  /*::[*/
  176: {
    /* n:"BrtMergeCell", */
    f: yv
  },
  /*::[*/
  177: {
    /* n:"BrtBeginMergeCells", */
    T: 1
  },
  /*::[*/
  178: {
    /* n:"BrtEndMergeCells", */
    T: -1
  },
  /*::[*/
  179: {
    /* n:"BrtBeginPivotCacheDef", */
    T: 1
  },
  /*::[*/
  180: {
    /* n:"BrtEndPivotCacheDef", */
    T: -1
  },
  /*::[*/
  181: {
    /* n:"BrtBeginPCDFields", */
    T: 1
  },
  /*::[*/
  182: {
    /* n:"BrtEndPCDFields", */
    T: -1
  },
  /*::[*/
  183: {
    /* n:"BrtBeginPCDField", */
    T: 1
  },
  /*::[*/
  184: {
    /* n:"BrtEndPCDField", */
    T: -1
  },
  /*::[*/
  185: {
    /* n:"BrtBeginPCDSource", */
    T: 1
  },
  /*::[*/
  186: {
    /* n:"BrtEndPCDSource", */
    T: -1
  },
  /*::[*/
  187: {
    /* n:"BrtBeginPCDSRange", */
    T: 1
  },
  /*::[*/
  188: {
    /* n:"BrtEndPCDSRange", */
    T: -1
  },
  /*::[*/
  189: {
    /* n:"BrtBeginPCDFAtbl", */
    T: 1
  },
  /*::[*/
  190: {
    /* n:"BrtEndPCDFAtbl", */
    T: -1
  },
  /*::[*/
  191: {
    /* n:"BrtBeginPCDIRun", */
    T: 1
  },
  /*::[*/
  192: {
    /* n:"BrtEndPCDIRun", */
    T: -1
  },
  /*::[*/
  193: {
    /* n:"BrtBeginPivotCacheRecords", */
    T: 1
  },
  /*::[*/
  194: {
    /* n:"BrtEndPivotCacheRecords", */
    T: -1
  },
  /*::[*/
  195: {
    /* n:"BrtBeginPCDHierarchies", */
    T: 1
  },
  /*::[*/
  196: {
    /* n:"BrtEndPCDHierarchies", */
    T: -1
  },
  /*::[*/
  197: {
    /* n:"BrtBeginPCDHierarchy", */
    T: 1
  },
  /*::[*/
  198: {
    /* n:"BrtEndPCDHierarchy", */
    T: -1
  },
  /*::[*/
  199: {
    /* n:"BrtBeginPCDHFieldsUsage", */
    T: 1
  },
  /*::[*/
  200: {
    /* n:"BrtEndPCDHFieldsUsage", */
    T: -1
  },
  /*::[*/
  201: {
    /* n:"BrtBeginExtConnection", */
    T: 1
  },
  /*::[*/
  202: {
    /* n:"BrtEndExtConnection", */
    T: -1
  },
  /*::[*/
  203: {
    /* n:"BrtBeginECDbProps", */
    T: 1
  },
  /*::[*/
  204: {
    /* n:"BrtEndECDbProps", */
    T: -1
  },
  /*::[*/
  205: {
    /* n:"BrtBeginECOlapProps", */
    T: 1
  },
  /*::[*/
  206: {
    /* n:"BrtEndECOlapProps", */
    T: -1
  },
  /*::[*/
  207: {
    /* n:"BrtBeginPCDSConsol", */
    T: 1
  },
  /*::[*/
  208: {
    /* n:"BrtEndPCDSConsol", */
    T: -1
  },
  /*::[*/
  209: {
    /* n:"BrtBeginPCDSCPages", */
    T: 1
  },
  /*::[*/
  210: {
    /* n:"BrtEndPCDSCPages", */
    T: -1
  },
  /*::[*/
  211: {
    /* n:"BrtBeginPCDSCPage", */
    T: 1
  },
  /*::[*/
  212: {
    /* n:"BrtEndPCDSCPage", */
    T: -1
  },
  /*::[*/
  213: {
    /* n:"BrtBeginPCDSCPItem", */
    T: 1
  },
  /*::[*/
  214: {
    /* n:"BrtEndPCDSCPItem", */
    T: -1
  },
  /*::[*/
  215: {
    /* n:"BrtBeginPCDSCSets", */
    T: 1
  },
  /*::[*/
  216: {
    /* n:"BrtEndPCDSCSets", */
    T: -1
  },
  /*::[*/
  217: {
    /* n:"BrtBeginPCDSCSet", */
    T: 1
  },
  /*::[*/
  218: {
    /* n:"BrtEndPCDSCSet", */
    T: -1
  },
  /*::[*/
  219: {
    /* n:"BrtBeginPCDFGroup", */
    T: 1
  },
  /*::[*/
  220: {
    /* n:"BrtEndPCDFGroup", */
    T: -1
  },
  /*::[*/
  221: {
    /* n:"BrtBeginPCDFGItems", */
    T: 1
  },
  /*::[*/
  222: {
    /* n:"BrtEndPCDFGItems", */
    T: -1
  },
  /*::[*/
  223: {
    /* n:"BrtBeginPCDFGRange", */
    T: 1
  },
  /*::[*/
  224: {
    /* n:"BrtEndPCDFGRange", */
    T: -1
  },
  /*::[*/
  225: {
    /* n:"BrtBeginPCDFGDiscrete", */
    T: 1
  },
  /*::[*/
  226: {
    /* n:"BrtEndPCDFGDiscrete", */
    T: -1
  },
  /*::[*/
  227: {
    /* n:"BrtBeginPCDSDTupleCache", */
    T: 1
  },
  /*::[*/
  228: {
    /* n:"BrtEndPCDSDTupleCache", */
    T: -1
  },
  /*::[*/
  229: {
    /* n:"BrtBeginPCDSDTCEntries", */
    T: 1
  },
  /*::[*/
  230: {
    /* n:"BrtEndPCDSDTCEntries", */
    T: -1
  },
  /*::[*/
  231: {
    /* n:"BrtBeginPCDSDTCEMembers", */
    T: 1
  },
  /*::[*/
  232: {
    /* n:"BrtEndPCDSDTCEMembers", */
    T: -1
  },
  /*::[*/
  233: {
    /* n:"BrtBeginPCDSDTCEMember", */
    T: 1
  },
  /*::[*/
  234: {
    /* n:"BrtEndPCDSDTCEMember", */
    T: -1
  },
  /*::[*/
  235: {
    /* n:"BrtBeginPCDSDTCQueries", */
    T: 1
  },
  /*::[*/
  236: {
    /* n:"BrtEndPCDSDTCQueries", */
    T: -1
  },
  /*::[*/
  237: {
    /* n:"BrtBeginPCDSDTCQuery", */
    T: 1
  },
  /*::[*/
  238: {
    /* n:"BrtEndPCDSDTCQuery", */
    T: -1
  },
  /*::[*/
  239: {
    /* n:"BrtBeginPCDSDTCSets", */
    T: 1
  },
  /*::[*/
  240: {
    /* n:"BrtEndPCDSDTCSets", */
    T: -1
  },
  /*::[*/
  241: {
    /* n:"BrtBeginPCDSDTCSet", */
    T: 1
  },
  /*::[*/
  242: {
    /* n:"BrtEndPCDSDTCSet", */
    T: -1
  },
  /*::[*/
  243: {
    /* n:"BrtBeginPCDCalcItems", */
    T: 1
  },
  /*::[*/
  244: {
    /* n:"BrtEndPCDCalcItems", */
    T: -1
  },
  /*::[*/
  245: {
    /* n:"BrtBeginPCDCalcItem", */
    T: 1
  },
  /*::[*/
  246: {
    /* n:"BrtEndPCDCalcItem", */
    T: -1
  },
  /*::[*/
  247: {
    /* n:"BrtBeginPRule", */
    T: 1
  },
  /*::[*/
  248: {
    /* n:"BrtEndPRule", */
    T: -1
  },
  /*::[*/
  249: {
    /* n:"BrtBeginPRFilters", */
    T: 1
  },
  /*::[*/
  250: {
    /* n:"BrtEndPRFilters", */
    T: -1
  },
  /*::[*/
  251: {
    /* n:"BrtBeginPRFilter", */
    T: 1
  },
  /*::[*/
  252: {
    /* n:"BrtEndPRFilter", */
    T: -1
  },
  /*::[*/
  253: {
    /* n:"BrtBeginPNames", */
    T: 1
  },
  /*::[*/
  254: {
    /* n:"BrtEndPNames", */
    T: -1
  },
  /*::[*/
  255: {
    /* n:"BrtBeginPName", */
    T: 1
  },
  /*::[*/
  256: {
    /* n:"BrtEndPName", */
    T: -1
  },
  /*::[*/
  257: {
    /* n:"BrtBeginPNPairs", */
    T: 1
  },
  /*::[*/
  258: {
    /* n:"BrtEndPNPairs", */
    T: -1
  },
  /*::[*/
  259: {
    /* n:"BrtBeginPNPair", */
    T: 1
  },
  /*::[*/
  260: {
    /* n:"BrtEndPNPair", */
    T: -1
  },
  /*::[*/
  261: {
    /* n:"BrtBeginECWebProps", */
    T: 1
  },
  /*::[*/
  262: {
    /* n:"BrtEndECWebProps", */
    T: -1
  },
  /*::[*/
  263: {
    /* n:"BrtBeginEcWpTables", */
    T: 1
  },
  /*::[*/
  264: {
    /* n:"BrtEndECWPTables", */
    T: -1
  },
  /*::[*/
  265: {
    /* n:"BrtBeginECParams", */
    T: 1
  },
  /*::[*/
  266: {
    /* n:"BrtEndECParams", */
    T: -1
  },
  /*::[*/
  267: {
    /* n:"BrtBeginECParam", */
    T: 1
  },
  /*::[*/
  268: {
    /* n:"BrtEndECParam", */
    T: -1
  },
  /*::[*/
  269: {
    /* n:"BrtBeginPCDKPIs", */
    T: 1
  },
  /*::[*/
  270: {
    /* n:"BrtEndPCDKPIs", */
    T: -1
  },
  /*::[*/
  271: {
    /* n:"BrtBeginPCDKPI", */
    T: 1
  },
  /*::[*/
  272: {
    /* n:"BrtEndPCDKPI", */
    T: -1
  },
  /*::[*/
  273: {
    /* n:"BrtBeginDims", */
    T: 1
  },
  /*::[*/
  274: {
    /* n:"BrtEndDims", */
    T: -1
  },
  /*::[*/
  275: {
    /* n:"BrtBeginDim", */
    T: 1
  },
  /*::[*/
  276: {
    /* n:"BrtEndDim", */
    T: -1
  },
  /*::[*/
  277: {
    /* n:"BrtIndexPartEnd" */
  },
  /*::[*/
  278: {
    /* n:"BrtBeginStyleSheet", */
    T: 1
  },
  /*::[*/
  279: {
    /* n:"BrtEndStyleSheet", */
    T: -1
  },
  /*::[*/
  280: {
    /* n:"BrtBeginSXView", */
    T: 1
  },
  /*::[*/
  281: {
    /* n:"BrtEndSXVI", */
    T: -1
  },
  /*::[*/
  282: {
    /* n:"BrtBeginSXVI", */
    T: 1
  },
  /*::[*/
  283: {
    /* n:"BrtBeginSXVIs", */
    T: 1
  },
  /*::[*/
  284: {
    /* n:"BrtEndSXVIs", */
    T: -1
  },
  /*::[*/
  285: {
    /* n:"BrtBeginSXVD", */
    T: 1
  },
  /*::[*/
  286: {
    /* n:"BrtEndSXVD", */
    T: -1
  },
  /*::[*/
  287: {
    /* n:"BrtBeginSXVDs", */
    T: 1
  },
  /*::[*/
  288: {
    /* n:"BrtEndSXVDs", */
    T: -1
  },
  /*::[*/
  289: {
    /* n:"BrtBeginSXPI", */
    T: 1
  },
  /*::[*/
  290: {
    /* n:"BrtEndSXPI", */
    T: -1
  },
  /*::[*/
  291: {
    /* n:"BrtBeginSXPIs", */
    T: 1
  },
  /*::[*/
  292: {
    /* n:"BrtEndSXPIs", */
    T: -1
  },
  /*::[*/
  293: {
    /* n:"BrtBeginSXDI", */
    T: 1
  },
  /*::[*/
  294: {
    /* n:"BrtEndSXDI", */
    T: -1
  },
  /*::[*/
  295: {
    /* n:"BrtBeginSXDIs", */
    T: 1
  },
  /*::[*/
  296: {
    /* n:"BrtEndSXDIs", */
    T: -1
  },
  /*::[*/
  297: {
    /* n:"BrtBeginSXLI", */
    T: 1
  },
  /*::[*/
  298: {
    /* n:"BrtEndSXLI", */
    T: -1
  },
  /*::[*/
  299: {
    /* n:"BrtBeginSXLIRws", */
    T: 1
  },
  /*::[*/
  300: {
    /* n:"BrtEndSXLIRws", */
    T: -1
  },
  /*::[*/
  301: {
    /* n:"BrtBeginSXLICols", */
    T: 1
  },
  /*::[*/
  302: {
    /* n:"BrtEndSXLICols", */
    T: -1
  },
  /*::[*/
  303: {
    /* n:"BrtBeginSXFormat", */
    T: 1
  },
  /*::[*/
  304: {
    /* n:"BrtEndSXFormat", */
    T: -1
  },
  /*::[*/
  305: {
    /* n:"BrtBeginSXFormats", */
    T: 1
  },
  /*::[*/
  306: {
    /* n:"BrtEndSxFormats", */
    T: -1
  },
  /*::[*/
  307: {
    /* n:"BrtBeginSxSelect", */
    T: 1
  },
  /*::[*/
  308: {
    /* n:"BrtEndSxSelect", */
    T: -1
  },
  /*::[*/
  309: {
    /* n:"BrtBeginISXVDRws", */
    T: 1
  },
  /*::[*/
  310: {
    /* n:"BrtEndISXVDRws", */
    T: -1
  },
  /*::[*/
  311: {
    /* n:"BrtBeginISXVDCols", */
    T: 1
  },
  /*::[*/
  312: {
    /* n:"BrtEndISXVDCols", */
    T: -1
  },
  /*::[*/
  313: {
    /* n:"BrtEndSXLocation", */
    T: -1
  },
  /*::[*/
  314: {
    /* n:"BrtBeginSXLocation", */
    T: 1
  },
  /*::[*/
  315: {
    /* n:"BrtEndSXView", */
    T: -1
  },
  /*::[*/
  316: {
    /* n:"BrtBeginSXTHs", */
    T: 1
  },
  /*::[*/
  317: {
    /* n:"BrtEndSXTHs", */
    T: -1
  },
  /*::[*/
  318: {
    /* n:"BrtBeginSXTH", */
    T: 1
  },
  /*::[*/
  319: {
    /* n:"BrtEndSXTH", */
    T: -1
  },
  /*::[*/
  320: {
    /* n:"BrtBeginISXTHRws", */
    T: 1
  },
  /*::[*/
  321: {
    /* n:"BrtEndISXTHRws", */
    T: -1
  },
  /*::[*/
  322: {
    /* n:"BrtBeginISXTHCols", */
    T: 1
  },
  /*::[*/
  323: {
    /* n:"BrtEndISXTHCols", */
    T: -1
  },
  /*::[*/
  324: {
    /* n:"BrtBeginSXTDMPS", */
    T: 1
  },
  /*::[*/
  325: {
    /* n:"BrtEndSXTDMPs", */
    T: -1
  },
  /*::[*/
  326: {
    /* n:"BrtBeginSXTDMP", */
    T: 1
  },
  /*::[*/
  327: {
    /* n:"BrtEndSXTDMP", */
    T: -1
  },
  /*::[*/
  328: {
    /* n:"BrtBeginSXTHItems", */
    T: 1
  },
  /*::[*/
  329: {
    /* n:"BrtEndSXTHItems", */
    T: -1
  },
  /*::[*/
  330: {
    /* n:"BrtBeginSXTHItem", */
    T: 1
  },
  /*::[*/
  331: {
    /* n:"BrtEndSXTHItem", */
    T: -1
  },
  /*::[*/
  332: {
    /* n:"BrtBeginMetadata", */
    T: 1
  },
  /*::[*/
  333: {
    /* n:"BrtEndMetadata", */
    T: -1
  },
  /*::[*/
  334: {
    /* n:"BrtBeginEsmdtinfo", */
    T: 1
  },
  /*::[*/
  335: {
    /* n:"BrtMdtinfo", */
    f: Jp
  },
  /*::[*/
  336: {
    /* n:"BrtEndEsmdtinfo", */
    T: -1
  },
  /*::[*/
  337: {
    /* n:"BrtBeginEsmdb", */
    f: tm,
    T: 1
  },
  /*::[*/
  338: {
    /* n:"BrtEndEsmdb", */
    T: -1
  },
  /*::[*/
  339: {
    /* n:"BrtBeginEsfmd", */
    T: 1
  },
  /*::[*/
  340: {
    /* n:"BrtEndEsfmd", */
    T: -1
  },
  /*::[*/
  341: {
    /* n:"BrtBeginSingleCells", */
    T: 1
  },
  /*::[*/
  342: {
    /* n:"BrtEndSingleCells", */
    T: -1
  },
  /*::[*/
  343: {
    /* n:"BrtBeginList", */
    T: 1
  },
  /*::[*/
  344: {
    /* n:"BrtEndList", */
    T: -1
  },
  /*::[*/
  345: {
    /* n:"BrtBeginListCols", */
    T: 1
  },
  /*::[*/
  346: {
    /* n:"BrtEndListCols", */
    T: -1
  },
  /*::[*/
  347: {
    /* n:"BrtBeginListCol", */
    T: 1
  },
  /*::[*/
  348: {
    /* n:"BrtEndListCol", */
    T: -1
  },
  /*::[*/
  349: {
    /* n:"BrtBeginListXmlCPr", */
    T: 1
  },
  /*::[*/
  350: {
    /* n:"BrtEndListXmlCPr", */
    T: -1
  },
  /*::[*/
  351: {
    /* n:"BrtListCCFmla" */
  },
  /*::[*/
  352: {
    /* n:"BrtListTrFmla" */
  },
  /*::[*/
  353: {
    /* n:"BrtBeginExternals", */
    T: 1
  },
  /*::[*/
  354: {
    /* n:"BrtEndExternals", */
    T: -1
  },
  /*::[*/
  355: {
    /* n:"BrtSupBookSrc", */
    f: Ts
  },
  /*::[*/
  357: {
    /* n:"BrtSupSelf" */
  },
  /*::[*/
  358: {
    /* n:"BrtSupSame" */
  },
  /*::[*/
  359: {
    /* n:"BrtSupTabs" */
  },
  /*::[*/
  360: {
    /* n:"BrtBeginSupBook", */
    T: 1
  },
  /*::[*/
  361: {
    /* n:"BrtPlaceholderName" */
  },
  /*::[*/
  362: {
    /* n:"BrtExternSheet", */
    f: Cc
  },
  /*::[*/
  363: {
    /* n:"BrtExternTableStart" */
  },
  /*::[*/
  364: {
    /* n:"BrtExternTableEnd" */
  },
  /*::[*/
  366: {
    /* n:"BrtExternRowHdr" */
  },
  /*::[*/
  367: {
    /* n:"BrtExternCellBlank" */
  },
  /*::[*/
  368: {
    /* n:"BrtExternCellReal" */
  },
  /*::[*/
  369: {
    /* n:"BrtExternCellBool" */
  },
  /*::[*/
  370: {
    /* n:"BrtExternCellError" */
  },
  /*::[*/
  371: {
    /* n:"BrtExternCellString" */
  },
  /*::[*/
  372: {
    /* n:"BrtBeginEsmdx", */
    T: 1
  },
  /*::[*/
  373: {
    /* n:"BrtEndEsmdx", */
    T: -1
  },
  /*::[*/
  374: {
    /* n:"BrtBeginMdxSet", */
    T: 1
  },
  /*::[*/
  375: {
    /* n:"BrtEndMdxSet", */
    T: -1
  },
  /*::[*/
  376: {
    /* n:"BrtBeginMdxMbrProp", */
    T: 1
  },
  /*::[*/
  377: {
    /* n:"BrtEndMdxMbrProp", */
    T: -1
  },
  /*::[*/
  378: {
    /* n:"BrtBeginMdxKPI", */
    T: 1
  },
  /*::[*/
  379: {
    /* n:"BrtEndMdxKPI", */
    T: -1
  },
  /*::[*/
  380: {
    /* n:"BrtBeginEsstr", */
    T: 1
  },
  /*::[*/
  381: {
    /* n:"BrtEndEsstr", */
    T: -1
  },
  /*::[*/
  382: {
    /* n:"BrtBeginPRFItem", */
    T: 1
  },
  /*::[*/
  383: {
    /* n:"BrtEndPRFItem", */
    T: -1
  },
  /*::[*/
  384: {
    /* n:"BrtBeginPivotCacheIDs", */
    T: 1
  },
  /*::[*/
  385: {
    /* n:"BrtEndPivotCacheIDs", */
    T: -1
  },
  /*::[*/
  386: {
    /* n:"BrtBeginPivotCacheID", */
    T: 1
  },
  /*::[*/
  387: {
    /* n:"BrtEndPivotCacheID", */
    T: -1
  },
  /*::[*/
  388: {
    /* n:"BrtBeginISXVIs", */
    T: 1
  },
  /*::[*/
  389: {
    /* n:"BrtEndISXVIs", */
    T: -1
  },
  /*::[*/
  390: {
    /* n:"BrtBeginColInfos", */
    T: 1
  },
  /*::[*/
  391: {
    /* n:"BrtEndColInfos", */
    T: -1
  },
  /*::[*/
  392: {
    /* n:"BrtBeginRwBrk", */
    T: 1
  },
  /*::[*/
  393: {
    /* n:"BrtEndRwBrk", */
    T: -1
  },
  /*::[*/
  394: {
    /* n:"BrtBeginColBrk", */
    T: 1
  },
  /*::[*/
  395: {
    /* n:"BrtEndColBrk", */
    T: -1
  },
  /*::[*/
  396: {
    /* n:"BrtBrk" */
  },
  /*::[*/
  397: {
    /* n:"BrtUserBookView" */
  },
  /*::[*/
  398: {
    /* n:"BrtInfo" */
  },
  /*::[*/
  399: {
    /* n:"BrtCUsr" */
  },
  /*::[*/
  400: {
    /* n:"BrtUsr" */
  },
  /*::[*/
  401: {
    /* n:"BrtBeginUsers", */
    T: 1
  },
  /*::[*/
  403: {
    /* n:"BrtEOF" */
  },
  /*::[*/
  404: {
    /* n:"BrtUCR" */
  },
  /*::[*/
  405: {
    /* n:"BrtRRInsDel" */
  },
  /*::[*/
  406: {
    /* n:"BrtRREndInsDel" */
  },
  /*::[*/
  407: {
    /* n:"BrtRRMove" */
  },
  /*::[*/
  408: {
    /* n:"BrtRREndMove" */
  },
  /*::[*/
  409: {
    /* n:"BrtRRChgCell" */
  },
  /*::[*/
  410: {
    /* n:"BrtRREndChgCell" */
  },
  /*::[*/
  411: {
    /* n:"BrtRRHeader" */
  },
  /*::[*/
  412: {
    /* n:"BrtRRUserView" */
  },
  /*::[*/
  413: {
    /* n:"BrtRRRenSheet" */
  },
  /*::[*/
  414: {
    /* n:"BrtRRInsertSh" */
  },
  /*::[*/
  415: {
    /* n:"BrtRRDefName" */
  },
  /*::[*/
  416: {
    /* n:"BrtRRNote" */
  },
  /*::[*/
  417: {
    /* n:"BrtRRConflict" */
  },
  /*::[*/
  418: {
    /* n:"BrtRRTQSIF" */
  },
  /*::[*/
  419: {
    /* n:"BrtRRFormat" */
  },
  /*::[*/
  420: {
    /* n:"BrtRREndFormat" */
  },
  /*::[*/
  421: {
    /* n:"BrtRRAutoFmt" */
  },
  /*::[*/
  422: {
    /* n:"BrtBeginUserShViews", */
    T: 1
  },
  /*::[*/
  423: {
    /* n:"BrtBeginUserShView", */
    T: 1
  },
  /*::[*/
  424: {
    /* n:"BrtEndUserShView", */
    T: -1
  },
  /*::[*/
  425: {
    /* n:"BrtEndUserShViews", */
    T: -1
  },
  /*::[*/
  426: {
    /* n:"BrtArrFmla", */
    f: Fv
  },
  /*::[*/
  427: {
    /* n:"BrtShrFmla", */
    f: bv
  },
  /*::[*/
  428: {
    /* n:"BrtTable" */
  },
  /*::[*/
  429: {
    /* n:"BrtBeginExtConnections", */
    T: 1
  },
  /*::[*/
  430: {
    /* n:"BrtEndExtConnections", */
    T: -1
  },
  /*::[*/
  431: {
    /* n:"BrtBeginPCDCalcMems", */
    T: 1
  },
  /*::[*/
  432: {
    /* n:"BrtEndPCDCalcMems", */
    T: -1
  },
  /*::[*/
  433: {
    /* n:"BrtBeginPCDCalcMem", */
    T: 1
  },
  /*::[*/
  434: {
    /* n:"BrtEndPCDCalcMem", */
    T: -1
  },
  /*::[*/
  435: {
    /* n:"BrtBeginPCDHGLevels", */
    T: 1
  },
  /*::[*/
  436: {
    /* n:"BrtEndPCDHGLevels", */
    T: -1
  },
  /*::[*/
  437: {
    /* n:"BrtBeginPCDHGLevel", */
    T: 1
  },
  /*::[*/
  438: {
    /* n:"BrtEndPCDHGLevel", */
    T: -1
  },
  /*::[*/
  439: {
    /* n:"BrtBeginPCDHGLGroups", */
    T: 1
  },
  /*::[*/
  440: {
    /* n:"BrtEndPCDHGLGroups", */
    T: -1
  },
  /*::[*/
  441: {
    /* n:"BrtBeginPCDHGLGroup", */
    T: 1
  },
  /*::[*/
  442: {
    /* n:"BrtEndPCDHGLGroup", */
    T: -1
  },
  /*::[*/
  443: {
    /* n:"BrtBeginPCDHGLGMembers", */
    T: 1
  },
  /*::[*/
  444: {
    /* n:"BrtEndPCDHGLGMembers", */
    T: -1
  },
  /*::[*/
  445: {
    /* n:"BrtBeginPCDHGLGMember", */
    T: 1
  },
  /*::[*/
  446: {
    /* n:"BrtEndPCDHGLGMember", */
    T: -1
  },
  /*::[*/
  447: {
    /* n:"BrtBeginQSI", */
    T: 1
  },
  /*::[*/
  448: {
    /* n:"BrtEndQSI", */
    T: -1
  },
  /*::[*/
  449: {
    /* n:"BrtBeginQSIR", */
    T: 1
  },
  /*::[*/
  450: {
    /* n:"BrtEndQSIR", */
    T: -1
  },
  /*::[*/
  451: {
    /* n:"BrtBeginDeletedNames", */
    T: 1
  },
  /*::[*/
  452: {
    /* n:"BrtEndDeletedNames", */
    T: -1
  },
  /*::[*/
  453: {
    /* n:"BrtBeginDeletedName", */
    T: 1
  },
  /*::[*/
  454: {
    /* n:"BrtEndDeletedName", */
    T: -1
  },
  /*::[*/
  455: {
    /* n:"BrtBeginQSIFs", */
    T: 1
  },
  /*::[*/
  456: {
    /* n:"BrtEndQSIFs", */
    T: -1
  },
  /*::[*/
  457: {
    /* n:"BrtBeginQSIF", */
    T: 1
  },
  /*::[*/
  458: {
    /* n:"BrtEndQSIF", */
    T: -1
  },
  /*::[*/
  459: {
    /* n:"BrtBeginAutoSortScope", */
    T: 1
  },
  /*::[*/
  460: {
    /* n:"BrtEndAutoSortScope", */
    T: -1
  },
  /*::[*/
  461: {
    /* n:"BrtBeginConditionalFormatting", */
    T: 1
  },
  /*::[*/
  462: {
    /* n:"BrtEndConditionalFormatting", */
    T: -1
  },
  /*::[*/
  463: {
    /* n:"BrtBeginCFRule", */
    T: 1
  },
  /*::[*/
  464: {
    /* n:"BrtEndCFRule", */
    T: -1
  },
  /*::[*/
  465: {
    /* n:"BrtBeginIconSet", */
    T: 1
  },
  /*::[*/
  466: {
    /* n:"BrtEndIconSet", */
    T: -1
  },
  /*::[*/
  467: {
    /* n:"BrtBeginDatabar", */
    T: 1
  },
  /*::[*/
  468: {
    /* n:"BrtEndDatabar", */
    T: -1
  },
  /*::[*/
  469: {
    /* n:"BrtBeginColorScale", */
    T: 1
  },
  /*::[*/
  470: {
    /* n:"BrtEndColorScale", */
    T: -1
  },
  /*::[*/
  471: {
    /* n:"BrtCFVO" */
  },
  /*::[*/
  472: {
    /* n:"BrtExternValueMeta" */
  },
  /*::[*/
  473: {
    /* n:"BrtBeginColorPalette", */
    T: 1
  },
  /*::[*/
  474: {
    /* n:"BrtEndColorPalette", */
    T: -1
  },
  /*::[*/
  475: {
    /* n:"BrtIndexedColor" */
  },
  /*::[*/
  476: {
    /* n:"BrtMargins", */
    f: Iv
  },
  /*::[*/
  477: {
    /* n:"BrtPrintOptions" */
  },
  /*::[*/
  478: {
    /* n:"BrtPageSetup" */
  },
  /*::[*/
  479: {
    /* n:"BrtBeginHeaderFooter", */
    T: 1
  },
  /*::[*/
  480: {
    /* n:"BrtEndHeaderFooter", */
    T: -1
  },
  /*::[*/
  481: {
    /* n:"BrtBeginSXCrtFormat", */
    T: 1
  },
  /*::[*/
  482: {
    /* n:"BrtEndSXCrtFormat", */
    T: -1
  },
  /*::[*/
  483: {
    /* n:"BrtBeginSXCrtFormats", */
    T: 1
  },
  /*::[*/
  484: {
    /* n:"BrtEndSXCrtFormats", */
    T: -1
  },
  /*::[*/
  485: {
    /* n:"BrtWsFmtInfo", */
    f: W2
  },
  /*::[*/
  486: {
    /* n:"BrtBeginMgs", */
    T: 1
  },
  /*::[*/
  487: {
    /* n:"BrtEndMGs", */
    T: -1
  },
  /*::[*/
  488: {
    /* n:"BrtBeginMGMaps", */
    T: 1
  },
  /*::[*/
  489: {
    /* n:"BrtEndMGMaps", */
    T: -1
  },
  /*::[*/
  490: {
    /* n:"BrtBeginMG", */
    T: 1
  },
  /*::[*/
  491: {
    /* n:"BrtEndMG", */
    T: -1
  },
  /*::[*/
  492: {
    /* n:"BrtBeginMap", */
    T: 1
  },
  /*::[*/
  493: {
    /* n:"BrtEndMap", */
    T: -1
  },
  /*::[*/
  494: {
    /* n:"BrtHLink", */
    f: kv
  },
  /*::[*/
  495: {
    /* n:"BrtBeginDCon", */
    T: 1
  },
  /*::[*/
  496: {
    /* n:"BrtEndDCon", */
    T: -1
  },
  /*::[*/
  497: {
    /* n:"BrtBeginDRefs", */
    T: 1
  },
  /*::[*/
  498: {
    /* n:"BrtEndDRefs", */
    T: -1
  },
  /*::[*/
  499: {
    /* n:"BrtDRef" */
  },
  /*::[*/
  500: {
    /* n:"BrtBeginScenMan", */
    T: 1
  },
  /*::[*/
  501: {
    /* n:"BrtEndScenMan", */
    T: -1
  },
  /*::[*/
  502: {
    /* n:"BrtBeginSct", */
    T: 1
  },
  /*::[*/
  503: {
    /* n:"BrtEndSct", */
    T: -1
  },
  /*::[*/
  504: {
    /* n:"BrtSlc" */
  },
  /*::[*/
  505: {
    /* n:"BrtBeginDXFs", */
    T: 1
  },
  /*::[*/
  506: {
    /* n:"BrtEndDXFs", */
    T: -1
  },
  /*::[*/
  507: {
    /* n:"BrtDXF" */
  },
  /*::[*/
  508: {
    /* n:"BrtBeginTableStyles", */
    T: 1
  },
  /*::[*/
  509: {
    /* n:"BrtEndTableStyles", */
    T: -1
  },
  /*::[*/
  510: {
    /* n:"BrtBeginTableStyle", */
    T: 1
  },
  /*::[*/
  511: {
    /* n:"BrtEndTableStyle", */
    T: -1
  },
  /*::[*/
  512: {
    /* n:"BrtTableStyleElement" */
  },
  /*::[*/
  513: {
    /* n:"BrtTableStyleClient" */
  },
  /*::[*/
  514: {
    /* n:"BrtBeginVolDeps", */
    T: 1
  },
  /*::[*/
  515: {
    /* n:"BrtEndVolDeps", */
    T: -1
  },
  /*::[*/
  516: {
    /* n:"BrtBeginVolType", */
    T: 1
  },
  /*::[*/
  517: {
    /* n:"BrtEndVolType", */
    T: -1
  },
  /*::[*/
  518: {
    /* n:"BrtBeginVolMain", */
    T: 1
  },
  /*::[*/
  519: {
    /* n:"BrtEndVolMain", */
    T: -1
  },
  /*::[*/
  520: {
    /* n:"BrtBeginVolTopic", */
    T: 1
  },
  /*::[*/
  521: {
    /* n:"BrtEndVolTopic", */
    T: -1
  },
  /*::[*/
  522: {
    /* n:"BrtVolSubtopic" */
  },
  /*::[*/
  523: {
    /* n:"BrtVolRef" */
  },
  /*::[*/
  524: {
    /* n:"BrtVolNum" */
  },
  /*::[*/
  525: {
    /* n:"BrtVolErr" */
  },
  /*::[*/
  526: {
    /* n:"BrtVolStr" */
  },
  /*::[*/
  527: {
    /* n:"BrtVolBool" */
  },
  /*::[*/
  528: {
    /* n:"BrtBeginCalcChain$", */
    T: 1
  },
  /*::[*/
  529: {
    /* n:"BrtEndCalcChain$", */
    T: -1
  },
  /*::[*/
  530: {
    /* n:"BrtBeginSortState", */
    T: 1
  },
  /*::[*/
  531: {
    /* n:"BrtEndSortState", */
    T: -1
  },
  /*::[*/
  532: {
    /* n:"BrtBeginSortCond", */
    T: 1
  },
  /*::[*/
  533: {
    /* n:"BrtEndSortCond", */
    T: -1
  },
  /*::[*/
  534: {
    /* n:"BrtBookProtection" */
  },
  /*::[*/
  535: {
    /* n:"BrtSheetProtection" */
  },
  /*::[*/
  536: {
    /* n:"BrtRangeProtection" */
  },
  /*::[*/
  537: {
    /* n:"BrtPhoneticInfo" */
  },
  /*::[*/
  538: {
    /* n:"BrtBeginECTxtWiz", */
    T: 1
  },
  /*::[*/
  539: {
    /* n:"BrtEndECTxtWiz", */
    T: -1
  },
  /*::[*/
  540: {
    /* n:"BrtBeginECTWFldInfoLst", */
    T: 1
  },
  /*::[*/
  541: {
    /* n:"BrtEndECTWFldInfoLst", */
    T: -1
  },
  /*::[*/
  542: {
    /* n:"BrtBeginECTwFldInfo", */
    T: 1
  },
  /*::[*/
  548: {
    /* n:"BrtFileSharing" */
  },
  /*::[*/
  549: {
    /* n:"BrtOleSize" */
  },
  /*::[*/
  550: {
    /* n:"BrtDrawing", */
    f: Ts
  },
  /*::[*/
  551: {
    /* n:"BrtLegacyDrawing" */
  },
  /*::[*/
  552: {
    /* n:"BrtLegacyDrawingHF" */
  },
  /*::[*/
  553: {
    /* n:"BrtWebOpt" */
  },
  /*::[*/
  554: {
    /* n:"BrtBeginWebPubItems", */
    T: 1
  },
  /*::[*/
  555: {
    /* n:"BrtEndWebPubItems", */
    T: -1
  },
  /*::[*/
  556: {
    /* n:"BrtBeginWebPubItem", */
    T: 1
  },
  /*::[*/
  557: {
    /* n:"BrtEndWebPubItem", */
    T: -1
  },
  /*::[*/
  558: {
    /* n:"BrtBeginSXCondFmt", */
    T: 1
  },
  /*::[*/
  559: {
    /* n:"BrtEndSXCondFmt", */
    T: -1
  },
  /*::[*/
  560: {
    /* n:"BrtBeginSXCondFmts", */
    T: 1
  },
  /*::[*/
  561: {
    /* n:"BrtEndSXCondFmts", */
    T: -1
  },
  /*::[*/
  562: {
    /* n:"BrtBkHim" */
  },
  /*::[*/
  564: {
    /* n:"BrtColor" */
  },
  /*::[*/
  565: {
    /* n:"BrtBeginIndexedColors", */
    T: 1
  },
  /*::[*/
  566: {
    /* n:"BrtEndIndexedColors", */
    T: -1
  },
  /*::[*/
  569: {
    /* n:"BrtBeginMRUColors", */
    T: 1
  },
  /*::[*/
  570: {
    /* n:"BrtEndMRUColors", */
    T: -1
  },
  /*::[*/
  572: {
    /* n:"BrtMRUColor" */
  },
  /*::[*/
  573: {
    /* n:"BrtBeginDVals", */
    T: 1
  },
  /*::[*/
  574: {
    /* n:"BrtEndDVals", */
    T: -1
  },
  /*::[*/
  577: {
    /* n:"BrtSupNameStart" */
  },
  /*::[*/
  578: {
    /* n:"BrtSupNameValueStart" */
  },
  /*::[*/
  579: {
    /* n:"BrtSupNameValueEnd" */
  },
  /*::[*/
  580: {
    /* n:"BrtSupNameNum" */
  },
  /*::[*/
  581: {
    /* n:"BrtSupNameErr" */
  },
  /*::[*/
  582: {
    /* n:"BrtSupNameSt" */
  },
  /*::[*/
  583: {
    /* n:"BrtSupNameNil" */
  },
  /*::[*/
  584: {
    /* n:"BrtSupNameBool" */
  },
  /*::[*/
  585: {
    /* n:"BrtSupNameFmla" */
  },
  /*::[*/
  586: {
    /* n:"BrtSupNameBits" */
  },
  /*::[*/
  587: {
    /* n:"BrtSupNameEnd" */
  },
  /*::[*/
  588: {
    /* n:"BrtEndSupBook", */
    T: -1
  },
  /*::[*/
  589: {
    /* n:"BrtCellSmartTagProperty" */
  },
  /*::[*/
  590: {
    /* n:"BrtBeginCellSmartTag", */
    T: 1
  },
  /*::[*/
  591: {
    /* n:"BrtEndCellSmartTag", */
    T: -1
  },
  /*::[*/
  592: {
    /* n:"BrtBeginCellSmartTags", */
    T: 1
  },
  /*::[*/
  593: {
    /* n:"BrtEndCellSmartTags", */
    T: -1
  },
  /*::[*/
  594: {
    /* n:"BrtBeginSmartTags", */
    T: 1
  },
  /*::[*/
  595: {
    /* n:"BrtEndSmartTags", */
    T: -1
  },
  /*::[*/
  596: {
    /* n:"BrtSmartTagType" */
  },
  /*::[*/
  597: {
    /* n:"BrtBeginSmartTagTypes", */
    T: 1
  },
  /*::[*/
  598: {
    /* n:"BrtEndSmartTagTypes", */
    T: -1
  },
  /*::[*/
  599: {
    /* n:"BrtBeginSXFilters", */
    T: 1
  },
  /*::[*/
  600: {
    /* n:"BrtEndSXFilters", */
    T: -1
  },
  /*::[*/
  601: {
    /* n:"BrtBeginSXFILTER", */
    T: 1
  },
  /*::[*/
  602: {
    /* n:"BrtEndSXFilter", */
    T: -1
  },
  /*::[*/
  603: {
    /* n:"BrtBeginFills", */
    T: 1
  },
  /*::[*/
  604: {
    /* n:"BrtEndFills", */
    T: -1
  },
  /*::[*/
  605: {
    /* n:"BrtBeginCellWatches", */
    T: 1
  },
  /*::[*/
  606: {
    /* n:"BrtEndCellWatches", */
    T: -1
  },
  /*::[*/
  607: {
    /* n:"BrtCellWatch" */
  },
  /*::[*/
  608: {
    /* n:"BrtBeginCRErrs", */
    T: 1
  },
  /*::[*/
  609: {
    /* n:"BrtEndCRErrs", */
    T: -1
  },
  /*::[*/
  610: {
    /* n:"BrtCrashRecErr" */
  },
  /*::[*/
  611: {
    /* n:"BrtBeginFonts", */
    T: 1
  },
  /*::[*/
  612: {
    /* n:"BrtEndFonts", */
    T: -1
  },
  /*::[*/
  613: {
    /* n:"BrtBeginBorders", */
    T: 1
  },
  /*::[*/
  614: {
    /* n:"BrtEndBorders", */
    T: -1
  },
  /*::[*/
  615: {
    /* n:"BrtBeginFmts", */
    T: 1
  },
  /*::[*/
  616: {
    /* n:"BrtEndFmts", */
    T: -1
  },
  /*::[*/
  617: {
    /* n:"BrtBeginCellXFs", */
    T: 1
  },
  /*::[*/
  618: {
    /* n:"BrtEndCellXFs", */
    T: -1
  },
  /*::[*/
  619: {
    /* n:"BrtBeginStyles", */
    T: 1
  },
  /*::[*/
  620: {
    /* n:"BrtEndStyles", */
    T: -1
  },
  /*::[*/
  625: {
    /* n:"BrtBigName" */
  },
  /*::[*/
  626: {
    /* n:"BrtBeginCellStyleXFs", */
    T: 1
  },
  /*::[*/
  627: {
    /* n:"BrtEndCellStyleXFs", */
    T: -1
  },
  /*::[*/
  628: {
    /* n:"BrtBeginComments", */
    T: 1
  },
  /*::[*/
  629: {
    /* n:"BrtEndComments", */
    T: -1
  },
  /*::[*/
  630: {
    /* n:"BrtBeginCommentAuthors", */
    T: 1
  },
  /*::[*/
  631: {
    /* n:"BrtEndCommentAuthors", */
    T: -1
  },
  /*::[*/
  632: {
    /* n:"BrtCommentAuthor", */
    f: vm
  },
  /*::[*/
  633: {
    /* n:"BrtBeginCommentList", */
    T: 1
  },
  /*::[*/
  634: {
    /* n:"BrtEndCommentList", */
    T: -1
  },
  /*::[*/
  635: {
    /* n:"BrtBeginComment", */
    T: 1,
    f: mm
  },
  /*::[*/
  636: {
    /* n:"BrtEndComment", */
    T: -1
  },
  /*::[*/
  637: {
    /* n:"BrtCommentText", */
    f: Hh
  },
  /*::[*/
  638: {
    /* n:"BrtBeginOleObjects", */
    T: 1
  },
  /*::[*/
  639: {
    /* n:"BrtOleObject" */
  },
  /*::[*/
  640: {
    /* n:"BrtEndOleObjects", */
    T: -1
  },
  /*::[*/
  641: {
    /* n:"BrtBeginSxrules", */
    T: 1
  },
  /*::[*/
  642: {
    /* n:"BrtEndSxRules", */
    T: -1
  },
  /*::[*/
  643: {
    /* n:"BrtBeginActiveXControls", */
    T: 1
  },
  /*::[*/
  644: {
    /* n:"BrtActiveX" */
  },
  /*::[*/
  645: {
    /* n:"BrtEndActiveXControls", */
    T: -1
  },
  /*::[*/
  646: {
    /* n:"BrtBeginPCDSDTCEMembersSortBy", */
    T: 1
  },
  /*::[*/
  648: {
    /* n:"BrtBeginCellIgnoreECs", */
    T: 1
  },
  /*::[*/
  649: {
    /* n:"BrtCellIgnoreEC" */
  },
  /*::[*/
  650: {
    /* n:"BrtEndCellIgnoreECs", */
    T: -1
  },
  /*::[*/
  651: {
    /* n:"BrtCsProp", */
    f: Qv
  },
  /*::[*/
  652: {
    /* n:"BrtCsPageSetup" */
  },
  /*::[*/
  653: {
    /* n:"BrtBeginUserCsViews", */
    T: 1
  },
  /*::[*/
  654: {
    /* n:"BrtEndUserCsViews", */
    T: -1
  },
  /*::[*/
  655: {
    /* n:"BrtBeginUserCsView", */
    T: 1
  },
  /*::[*/
  656: {
    /* n:"BrtEndUserCsView", */
    T: -1
  },
  /*::[*/
  657: {
    /* n:"BrtBeginPcdSFCIEntries", */
    T: 1
  },
  /*::[*/
  658: {
    /* n:"BrtEndPCDSFCIEntries", */
    T: -1
  },
  /*::[*/
  659: {
    /* n:"BrtPCDSFCIEntry" */
  },
  /*::[*/
  660: {
    /* n:"BrtBeginListParts", */
    T: 1
  },
  /*::[*/
  661: {
    /* n:"BrtListPart" */
  },
  /*::[*/
  662: {
    /* n:"BrtEndListParts", */
    T: -1
  },
  /*::[*/
  663: {
    /* n:"BrtSheetCalcProp" */
  },
  /*::[*/
  664: {
    /* n:"BrtBeginFnGroup", */
    T: 1
  },
  /*::[*/
  665: {
    /* n:"BrtFnGroup" */
  },
  /*::[*/
  666: {
    /* n:"BrtEndFnGroup", */
    T: -1
  },
  /*::[*/
  667: {
    /* n:"BrtSupAddin" */
  },
  /*::[*/
  668: {
    /* n:"BrtSXTDMPOrder" */
  },
  /*::[*/
  669: {
    /* n:"BrtCsProtection" */
  },
  /*::[*/
  671: {
    /* n:"BrtBeginWsSortMap", */
    T: 1
  },
  /*::[*/
  672: {
    /* n:"BrtEndWsSortMap", */
    T: -1
  },
  /*::[*/
  673: {
    /* n:"BrtBeginRRSort", */
    T: 1
  },
  /*::[*/
  674: {
    /* n:"BrtEndRRSort", */
    T: -1
  },
  /*::[*/
  675: {
    /* n:"BrtRRSortItem" */
  },
  /*::[*/
  676: {
    /* n:"BrtFileSharingIso" */
  },
  /*::[*/
  677: {
    /* n:"BrtBookProtectionIso" */
  },
  /*::[*/
  678: {
    /* n:"BrtSheetProtectionIso" */
  },
  /*::[*/
  679: {
    /* n:"BrtCsProtectionIso" */
  },
  /*::[*/
  680: {
    /* n:"BrtRangeProtectionIso" */
  },
  /*::[*/
  681: {
    /* n:"BrtDValList" */
  },
  /*::[*/
  1024: {
    /* n:"BrtRwDescent" */
  },
  /*::[*/
  1025: {
    /* n:"BrtKnownFonts" */
  },
  /*::[*/
  1026: {
    /* n:"BrtBeginSXTupleSet", */
    T: 1
  },
  /*::[*/
  1027: {
    /* n:"BrtEndSXTupleSet", */
    T: -1
  },
  /*::[*/
  1028: {
    /* n:"BrtBeginSXTupleSetHeader", */
    T: 1
  },
  /*::[*/
  1029: {
    /* n:"BrtEndSXTupleSetHeader", */
    T: -1
  },
  /*::[*/
  1030: {
    /* n:"BrtSXTupleSetHeaderItem" */
  },
  /*::[*/
  1031: {
    /* n:"BrtBeginSXTupleSetData", */
    T: 1
  },
  /*::[*/
  1032: {
    /* n:"BrtEndSXTupleSetData", */
    T: -1
  },
  /*::[*/
  1033: {
    /* n:"BrtBeginSXTupleSetRow", */
    T: 1
  },
  /*::[*/
  1034: {
    /* n:"BrtEndSXTupleSetRow", */
    T: -1
  },
  /*::[*/
  1035: {
    /* n:"BrtSXTupleSetRowItem" */
  },
  /*::[*/
  1036: {
    /* n:"BrtNameExt" */
  },
  /*::[*/
  1037: {
    /* n:"BrtPCDH14" */
  },
  /*::[*/
  1038: {
    /* n:"BrtBeginPCDCalcMem14", */
    T: 1
  },
  /*::[*/
  1039: {
    /* n:"BrtEndPCDCalcMem14", */
    T: -1
  },
  /*::[*/
  1040: {
    /* n:"BrtSXTH14" */
  },
  /*::[*/
  1041: {
    /* n:"BrtBeginSparklineGroup", */
    T: 1
  },
  /*::[*/
  1042: {
    /* n:"BrtEndSparklineGroup", */
    T: -1
  },
  /*::[*/
  1043: {
    /* n:"BrtSparkline" */
  },
  /*::[*/
  1044: {
    /* n:"BrtSXDI14" */
  },
  /*::[*/
  1045: {
    /* n:"BrtWsFmtInfoEx14" */
  },
  /*::[*/
  1046: {
    /* n:"BrtBeginConditionalFormatting14", */
    T: 1
  },
  /*::[*/
  1047: {
    /* n:"BrtEndConditionalFormatting14", */
    T: -1
  },
  /*::[*/
  1048: {
    /* n:"BrtBeginCFRule14", */
    T: 1
  },
  /*::[*/
  1049: {
    /* n:"BrtEndCFRule14", */
    T: -1
  },
  /*::[*/
  1050: {
    /* n:"BrtCFVO14" */
  },
  /*::[*/
  1051: {
    /* n:"BrtBeginDatabar14", */
    T: 1
  },
  /*::[*/
  1052: {
    /* n:"BrtBeginIconSet14", */
    T: 1
  },
  /*::[*/
  1053: {
    /* n:"BrtDVal14", */
    f: Lv
  },
  /*::[*/
  1054: {
    /* n:"BrtBeginDVals14", */
    T: 1
  },
  /*::[*/
  1055: {
    /* n:"BrtColor14" */
  },
  /*::[*/
  1056: {
    /* n:"BrtBeginSparklines", */
    T: 1
  },
  /*::[*/
  1057: {
    /* n:"BrtEndSparklines", */
    T: -1
  },
  /*::[*/
  1058: {
    /* n:"BrtBeginSparklineGroups", */
    T: 1
  },
  /*::[*/
  1059: {
    /* n:"BrtEndSparklineGroups", */
    T: -1
  },
  /*::[*/
  1061: {
    /* n:"BrtSXVD14" */
  },
  /*::[*/
  1062: {
    /* n:"BrtBeginSXView14", */
    T: 1
  },
  /*::[*/
  1063: {
    /* n:"BrtEndSXView14", */
    T: -1
  },
  /*::[*/
  1064: {
    /* n:"BrtBeginSXView16", */
    T: 1
  },
  /*::[*/
  1065: {
    /* n:"BrtEndSXView16", */
    T: -1
  },
  /*::[*/
  1066: {
    /* n:"BrtBeginPCD14", */
    T: 1
  },
  /*::[*/
  1067: {
    /* n:"BrtEndPCD14", */
    T: -1
  },
  /*::[*/
  1068: {
    /* n:"BrtBeginExtConn14", */
    T: 1
  },
  /*::[*/
  1069: {
    /* n:"BrtEndExtConn14", */
    T: -1
  },
  /*::[*/
  1070: {
    /* n:"BrtBeginSlicerCacheIDs", */
    T: 1
  },
  /*::[*/
  1071: {
    /* n:"BrtEndSlicerCacheIDs", */
    T: -1
  },
  /*::[*/
  1072: {
    /* n:"BrtBeginSlicerCacheID", */
    T: 1
  },
  /*::[*/
  1073: {
    /* n:"BrtEndSlicerCacheID", */
    T: -1
  },
  /*::[*/
  1075: {
    /* n:"BrtBeginSlicerCache", */
    T: 1
  },
  /*::[*/
  1076: {
    /* n:"BrtEndSlicerCache", */
    T: -1
  },
  /*::[*/
  1077: {
    /* n:"BrtBeginSlicerCacheDef", */
    T: 1
  },
  /*::[*/
  1078: {
    /* n:"BrtEndSlicerCacheDef", */
    T: -1
  },
  /*::[*/
  1079: {
    /* n:"BrtBeginSlicersEx", */
    T: 1
  },
  /*::[*/
  1080: {
    /* n:"BrtEndSlicersEx", */
    T: -1
  },
  /*::[*/
  1081: {
    /* n:"BrtBeginSlicerEx", */
    T: 1
  },
  /*::[*/
  1082: {
    /* n:"BrtEndSlicerEx", */
    T: -1
  },
  /*::[*/
  1083: {
    /* n:"BrtBeginSlicer", */
    T: 1
  },
  /*::[*/
  1084: {
    /* n:"BrtEndSlicer", */
    T: -1
  },
  /*::[*/
  1085: {
    /* n:"BrtSlicerCachePivotTables" */
  },
  /*::[*/
  1086: {
    /* n:"BrtBeginSlicerCacheOlapImpl", */
    T: 1
  },
  /*::[*/
  1087: {
    /* n:"BrtEndSlicerCacheOlapImpl", */
    T: -1
  },
  /*::[*/
  1088: {
    /* n:"BrtBeginSlicerCacheLevelsData", */
    T: 1
  },
  /*::[*/
  1089: {
    /* n:"BrtEndSlicerCacheLevelsData", */
    T: -1
  },
  /*::[*/
  1090: {
    /* n:"BrtBeginSlicerCacheLevelData", */
    T: 1
  },
  /*::[*/
  1091: {
    /* n:"BrtEndSlicerCacheLevelData", */
    T: -1
  },
  /*::[*/
  1092: {
    /* n:"BrtBeginSlicerCacheSiRanges", */
    T: 1
  },
  /*::[*/
  1093: {
    /* n:"BrtEndSlicerCacheSiRanges", */
    T: -1
  },
  /*::[*/
  1094: {
    /* n:"BrtBeginSlicerCacheSiRange", */
    T: 1
  },
  /*::[*/
  1095: {
    /* n:"BrtEndSlicerCacheSiRange", */
    T: -1
  },
  /*::[*/
  1096: {
    /* n:"BrtSlicerCacheOlapItem" */
  },
  /*::[*/
  1097: {
    /* n:"BrtBeginSlicerCacheSelections", */
    T: 1
  },
  /*::[*/
  1098: {
    /* n:"BrtSlicerCacheSelection" */
  },
  /*::[*/
  1099: {
    /* n:"BrtEndSlicerCacheSelections", */
    T: -1
  },
  /*::[*/
  1100: {
    /* n:"BrtBeginSlicerCacheNative", */
    T: 1
  },
  /*::[*/
  1101: {
    /* n:"BrtEndSlicerCacheNative", */
    T: -1
  },
  /*::[*/
  1102: {
    /* n:"BrtSlicerCacheNativeItem" */
  },
  /*::[*/
  1103: {
    /* n:"BrtRangeProtection14" */
  },
  /*::[*/
  1104: {
    /* n:"BrtRangeProtectionIso14" */
  },
  /*::[*/
  1105: {
    /* n:"BrtCellIgnoreEC14" */
  },
  /*::[*/
  1111: {
    /* n:"BrtList14" */
  },
  /*::[*/
  1112: {
    /* n:"BrtCFIcon" */
  },
  /*::[*/
  1113: {
    /* n:"BrtBeginSlicerCachesPivotCacheIDs", */
    T: 1
  },
  /*::[*/
  1114: {
    /* n:"BrtEndSlicerCachesPivotCacheIDs", */
    T: -1
  },
  /*::[*/
  1115: {
    /* n:"BrtBeginSlicers", */
    T: 1
  },
  /*::[*/
  1116: {
    /* n:"BrtEndSlicers", */
    T: -1
  },
  /*::[*/
  1117: {
    /* n:"BrtWbProp14" */
  },
  /*::[*/
  1118: {
    /* n:"BrtBeginSXEdit", */
    T: 1
  },
  /*::[*/
  1119: {
    /* n:"BrtEndSXEdit", */
    T: -1
  },
  /*::[*/
  1120: {
    /* n:"BrtBeginSXEdits", */
    T: 1
  },
  /*::[*/
  1121: {
    /* n:"BrtEndSXEdits", */
    T: -1
  },
  /*::[*/
  1122: {
    /* n:"BrtBeginSXChange", */
    T: 1
  },
  /*::[*/
  1123: {
    /* n:"BrtEndSXChange", */
    T: -1
  },
  /*::[*/
  1124: {
    /* n:"BrtBeginSXChanges", */
    T: 1
  },
  /*::[*/
  1125: {
    /* n:"BrtEndSXChanges", */
    T: -1
  },
  /*::[*/
  1126: {
    /* n:"BrtSXTupleItems" */
  },
  /*::[*/
  1128: {
    /* n:"BrtBeginSlicerStyle", */
    T: 1
  },
  /*::[*/
  1129: {
    /* n:"BrtEndSlicerStyle", */
    T: -1
  },
  /*::[*/
  1130: {
    /* n:"BrtSlicerStyleElement" */
  },
  /*::[*/
  1131: {
    /* n:"BrtBeginStyleSheetExt14", */
    T: 1
  },
  /*::[*/
  1132: {
    /* n:"BrtEndStyleSheetExt14", */
    T: -1
  },
  /*::[*/
  1133: {
    /* n:"BrtBeginSlicerCachesPivotCacheID", */
    T: 1
  },
  /*::[*/
  1134: {
    /* n:"BrtEndSlicerCachesPivotCacheID", */
    T: -1
  },
  /*::[*/
  1135: {
    /* n:"BrtBeginConditionalFormattings", */
    T: 1
  },
  /*::[*/
  1136: {
    /* n:"BrtEndConditionalFormattings", */
    T: -1
  },
  /*::[*/
  1137: {
    /* n:"BrtBeginPCDCalcMemExt", */
    T: 1
  },
  /*::[*/
  1138: {
    /* n:"BrtEndPCDCalcMemExt", */
    T: -1
  },
  /*::[*/
  1139: {
    /* n:"BrtBeginPCDCalcMemsExt", */
    T: 1
  },
  /*::[*/
  1140: {
    /* n:"BrtEndPCDCalcMemsExt", */
    T: -1
  },
  /*::[*/
  1141: {
    /* n:"BrtPCDField14" */
  },
  /*::[*/
  1142: {
    /* n:"BrtBeginSlicerStyles", */
    T: 1
  },
  /*::[*/
  1143: {
    /* n:"BrtEndSlicerStyles", */
    T: -1
  },
  /*::[*/
  1144: {
    /* n:"BrtBeginSlicerStyleElements", */
    T: 1
  },
  /*::[*/
  1145: {
    /* n:"BrtEndSlicerStyleElements", */
    T: -1
  },
  /*::[*/
  1146: {
    /* n:"BrtCFRuleExt" */
  },
  /*::[*/
  1147: {
    /* n:"BrtBeginSXCondFmt14", */
    T: 1
  },
  /*::[*/
  1148: {
    /* n:"BrtEndSXCondFmt14", */
    T: -1
  },
  /*::[*/
  1149: {
    /* n:"BrtBeginSXCondFmts14", */
    T: 1
  },
  /*::[*/
  1150: {
    /* n:"BrtEndSXCondFmts14", */
    T: -1
  },
  /*::[*/
  1152: {
    /* n:"BrtBeginSortCond14", */
    T: 1
  },
  /*::[*/
  1153: {
    /* n:"BrtEndSortCond14", */
    T: -1
  },
  /*::[*/
  1154: {
    /* n:"BrtEndDVals14", */
    T: -1
  },
  /*::[*/
  1155: {
    /* n:"BrtEndIconSet14", */
    T: -1
  },
  /*::[*/
  1156: {
    /* n:"BrtEndDatabar14", */
    T: -1
  },
  /*::[*/
  1157: {
    /* n:"BrtBeginColorScale14", */
    T: 1
  },
  /*::[*/
  1158: {
    /* n:"BrtEndColorScale14", */
    T: -1
  },
  /*::[*/
  1159: {
    /* n:"BrtBeginSxrules14", */
    T: 1
  },
  /*::[*/
  1160: {
    /* n:"BrtEndSxrules14", */
    T: -1
  },
  /*::[*/
  1161: {
    /* n:"BrtBeginPRule14", */
    T: 1
  },
  /*::[*/
  1162: {
    /* n:"BrtEndPRule14", */
    T: -1
  },
  /*::[*/
  1163: {
    /* n:"BrtBeginPRFilters14", */
    T: 1
  },
  /*::[*/
  1164: {
    /* n:"BrtEndPRFilters14", */
    T: -1
  },
  /*::[*/
  1165: {
    /* n:"BrtBeginPRFilter14", */
    T: 1
  },
  /*::[*/
  1166: {
    /* n:"BrtEndPRFilter14", */
    T: -1
  },
  /*::[*/
  1167: {
    /* n:"BrtBeginPRFItem14", */
    T: 1
  },
  /*::[*/
  1168: {
    /* n:"BrtEndPRFItem14", */
    T: -1
  },
  /*::[*/
  1169: {
    /* n:"BrtBeginCellIgnoreECs14", */
    T: 1
  },
  /*::[*/
  1170: {
    /* n:"BrtEndCellIgnoreECs14", */
    T: -1
  },
  /*::[*/
  1171: {
    /* n:"BrtDxf14" */
  },
  /*::[*/
  1172: {
    /* n:"BrtBeginDxF14s", */
    T: 1
  },
  /*::[*/
  1173: {
    /* n:"BrtEndDxf14s", */
    T: -1
  },
  /*::[*/
  1177: {
    /* n:"BrtFilter14" */
  },
  /*::[*/
  1178: {
    /* n:"BrtBeginCustomFilters14", */
    T: 1
  },
  /*::[*/
  1180: {
    /* n:"BrtCustomFilter14" */
  },
  /*::[*/
  1181: {
    /* n:"BrtIconFilter14" */
  },
  /*::[*/
  1182: {
    /* n:"BrtPivotCacheConnectionName" */
  },
  /*::[*/
  2048: {
    /* n:"BrtBeginDecoupledPivotCacheIDs", */
    T: 1
  },
  /*::[*/
  2049: {
    /* n:"BrtEndDecoupledPivotCacheIDs", */
    T: -1
  },
  /*::[*/
  2050: {
    /* n:"BrtDecoupledPivotCacheID" */
  },
  /*::[*/
  2051: {
    /* n:"BrtBeginPivotTableRefs", */
    T: 1
  },
  /*::[*/
  2052: {
    /* n:"BrtEndPivotTableRefs", */
    T: -1
  },
  /*::[*/
  2053: {
    /* n:"BrtPivotTableRef" */
  },
  /*::[*/
  2054: {
    /* n:"BrtSlicerCacheBookPivotTables" */
  },
  /*::[*/
  2055: {
    /* n:"BrtBeginSxvcells", */
    T: 1
  },
  /*::[*/
  2056: {
    /* n:"BrtEndSxvcells", */
    T: -1
  },
  /*::[*/
  2057: {
    /* n:"BrtBeginSxRow", */
    T: 1
  },
  /*::[*/
  2058: {
    /* n:"BrtEndSxRow", */
    T: -1
  },
  /*::[*/
  2060: {
    /* n:"BrtPcdCalcMem15" */
  },
  /*::[*/
  2067: {
    /* n:"BrtQsi15" */
  },
  /*::[*/
  2068: {
    /* n:"BrtBeginWebExtensions", */
    T: 1
  },
  /*::[*/
  2069: {
    /* n:"BrtEndWebExtensions", */
    T: -1
  },
  /*::[*/
  2070: {
    /* n:"BrtWebExtension" */
  },
  /*::[*/
  2071: {
    /* n:"BrtAbsPath15" */
  },
  /*::[*/
  2072: {
    /* n:"BrtBeginPivotTableUISettings", */
    T: 1
  },
  /*::[*/
  2073: {
    /* n:"BrtEndPivotTableUISettings", */
    T: -1
  },
  /*::[*/
  2075: {
    /* n:"BrtTableSlicerCacheIDs" */
  },
  /*::[*/
  2076: {
    /* n:"BrtTableSlicerCacheID" */
  },
  /*::[*/
  2077: {
    /* n:"BrtBeginTableSlicerCache", */
    T: 1
  },
  /*::[*/
  2078: {
    /* n:"BrtEndTableSlicerCache", */
    T: -1
  },
  /*::[*/
  2079: {
    /* n:"BrtSxFilter15" */
  },
  /*::[*/
  2080: {
    /* n:"BrtBeginTimelineCachePivotCacheIDs", */
    T: 1
  },
  /*::[*/
  2081: {
    /* n:"BrtEndTimelineCachePivotCacheIDs", */
    T: -1
  },
  /*::[*/
  2082: {
    /* n:"BrtTimelineCachePivotCacheID" */
  },
  /*::[*/
  2083: {
    /* n:"BrtBeginTimelineCacheIDs", */
    T: 1
  },
  /*::[*/
  2084: {
    /* n:"BrtEndTimelineCacheIDs", */
    T: -1
  },
  /*::[*/
  2085: {
    /* n:"BrtBeginTimelineCacheID", */
    T: 1
  },
  /*::[*/
  2086: {
    /* n:"BrtEndTimelineCacheID", */
    T: -1
  },
  /*::[*/
  2087: {
    /* n:"BrtBeginTimelinesEx", */
    T: 1
  },
  /*::[*/
  2088: {
    /* n:"BrtEndTimelinesEx", */
    T: -1
  },
  /*::[*/
  2089: {
    /* n:"BrtBeginTimelineEx", */
    T: 1
  },
  /*::[*/
  2090: {
    /* n:"BrtEndTimelineEx", */
    T: -1
  },
  /*::[*/
  2091: {
    /* n:"BrtWorkBookPr15" */
  },
  /*::[*/
  2092: {
    /* n:"BrtPCDH15" */
  },
  /*::[*/
  2093: {
    /* n:"BrtBeginTimelineStyle", */
    T: 1
  },
  /*::[*/
  2094: {
    /* n:"BrtEndTimelineStyle", */
    T: -1
  },
  /*::[*/
  2095: {
    /* n:"BrtTimelineStyleElement" */
  },
  /*::[*/
  2096: {
    /* n:"BrtBeginTimelineStylesheetExt15", */
    T: 1
  },
  /*::[*/
  2097: {
    /* n:"BrtEndTimelineStylesheetExt15", */
    T: -1
  },
  /*::[*/
  2098: {
    /* n:"BrtBeginTimelineStyles", */
    T: 1
  },
  /*::[*/
  2099: {
    /* n:"BrtEndTimelineStyles", */
    T: -1
  },
  /*::[*/
  2100: {
    /* n:"BrtBeginTimelineStyleElements", */
    T: 1
  },
  /*::[*/
  2101: {
    /* n:"BrtEndTimelineStyleElements", */
    T: -1
  },
  /*::[*/
  2102: {
    /* n:"BrtDxf15" */
  },
  /*::[*/
  2103: {
    /* n:"BrtBeginDxfs15", */
    T: 1
  },
  /*::[*/
  2104: {
    /* n:"BrtEndDxfs15", */
    T: -1
  },
  /*::[*/
  2105: {
    /* n:"BrtSlicerCacheHideItemsWithNoData" */
  },
  /*::[*/
  2106: {
    /* n:"BrtBeginItemUniqueNames", */
    T: 1
  },
  /*::[*/
  2107: {
    /* n:"BrtEndItemUniqueNames", */
    T: -1
  },
  /*::[*/
  2108: {
    /* n:"BrtItemUniqueName" */
  },
  /*::[*/
  2109: {
    /* n:"BrtBeginExtConn15", */
    T: 1
  },
  /*::[*/
  2110: {
    /* n:"BrtEndExtConn15", */
    T: -1
  },
  /*::[*/
  2111: {
    /* n:"BrtBeginOledbPr15", */
    T: 1
  },
  /*::[*/
  2112: {
    /* n:"BrtEndOledbPr15", */
    T: -1
  },
  /*::[*/
  2113: {
    /* n:"BrtBeginDataFeedPr15", */
    T: 1
  },
  /*::[*/
  2114: {
    /* n:"BrtEndDataFeedPr15", */
    T: -1
  },
  /*::[*/
  2115: {
    /* n:"BrtTextPr15" */
  },
  /*::[*/
  2116: {
    /* n:"BrtRangePr15" */
  },
  /*::[*/
  2117: {
    /* n:"BrtDbCommand15" */
  },
  /*::[*/
  2118: {
    /* n:"BrtBeginDbTables15", */
    T: 1
  },
  /*::[*/
  2119: {
    /* n:"BrtEndDbTables15", */
    T: -1
  },
  /*::[*/
  2120: {
    /* n:"BrtDbTable15" */
  },
  /*::[*/
  2121: {
    /* n:"BrtBeginDataModel", */
    T: 1
  },
  /*::[*/
  2122: {
    /* n:"BrtEndDataModel", */
    T: -1
  },
  /*::[*/
  2123: {
    /* n:"BrtBeginModelTables", */
    T: 1
  },
  /*::[*/
  2124: {
    /* n:"BrtEndModelTables", */
    T: -1
  },
  /*::[*/
  2125: {
    /* n:"BrtModelTable" */
  },
  /*::[*/
  2126: {
    /* n:"BrtBeginModelRelationships", */
    T: 1
  },
  /*::[*/
  2127: {
    /* n:"BrtEndModelRelationships", */
    T: -1
  },
  /*::[*/
  2128: {
    /* n:"BrtModelRelationship" */
  },
  /*::[*/
  2129: {
    /* n:"BrtBeginECTxtWiz15", */
    T: 1
  },
  /*::[*/
  2130: {
    /* n:"BrtEndECTxtWiz15", */
    T: -1
  },
  /*::[*/
  2131: {
    /* n:"BrtBeginECTWFldInfoLst15", */
    T: 1
  },
  /*::[*/
  2132: {
    /* n:"BrtEndECTWFldInfoLst15", */
    T: -1
  },
  /*::[*/
  2133: {
    /* n:"BrtBeginECTWFldInfo15", */
    T: 1
  },
  /*::[*/
  2134: {
    /* n:"BrtFieldListActiveItem" */
  },
  /*::[*/
  2135: {
    /* n:"BrtPivotCacheIdVersion" */
  },
  /*::[*/
  2136: {
    /* n:"BrtSXDI15" */
  },
  /*::[*/
  2137: {
    /* n:"BrtBeginModelTimeGroupings", */
    T: 1
  },
  /*::[*/
  2138: {
    /* n:"BrtEndModelTimeGroupings", */
    T: -1
  },
  /*::[*/
  2139: {
    /* n:"BrtBeginModelTimeGrouping", */
    T: 1
  },
  /*::[*/
  2140: {
    /* n:"BrtEndModelTimeGrouping", */
    T: -1
  },
  /*::[*/
  2141: {
    /* n:"BrtModelTimeGroupingCalcCol" */
  },
  /*::[*/
  3072: {
    /* n:"BrtUid" */
  },
  /*::[*/
  3073: {
    /* n:"BrtRevisionPtr" */
  },
  /*::[*/
  4096: {
    /* n:"BrtBeginDynamicArrayPr", */
    T: 1
  },
  /*::[*/
  4097: {
    /* n:"BrtEndDynamicArrayPr", */
    T: -1
  },
  /*::[*/
  5002: {
    /* n:"BrtBeginRichValueBlock", */
    T: 1
  },
  /*::[*/
  5003: {
    /* n:"BrtEndRichValueBlock", */
    T: -1
  },
  /*::[*/
  5081: {
    /* n:"BrtBeginRichFilters", */
    T: 1
  },
  /*::[*/
  5082: {
    /* n:"BrtEndRichFilters", */
    T: -1
  },
  /*::[*/
  5083: {
    /* n:"BrtRichFilter" */
  },
  /*::[*/
  5084: {
    /* n:"BrtBeginRichFilterColumn", */
    T: 1
  },
  /*::[*/
  5085: {
    /* n:"BrtEndRichFilterColumn", */
    T: -1
  },
  /*::[*/
  5086: {
    /* n:"BrtBeginCustomRichFilters", */
    T: 1
  },
  /*::[*/
  5087: {
    /* n:"BrtEndCustomRichFilters", */
    T: -1
  },
  /*::[*/
  5088: {
    /* n:"BrtCustomRichFilter" */
  },
  /*::[*/
  5089: {
    /* n:"BrtTop10RichFilter" */
  },
  /*::[*/
  5090: {
    /* n:"BrtDynamicRichFilter" */
  },
  /*::[*/
  5092: {
    /* n:"BrtBeginRichSortCondition", */
    T: 1
  },
  /*::[*/
  5093: {
    /* n:"BrtEndRichSortCondition", */
    T: -1
  },
  /*::[*/
  5094: {
    /* n:"BrtRichFilterDateGroupItem" */
  },
  /*::[*/
  5095: {
    /* n:"BrtBeginCalcFeatures", */
    T: 1
  },
  /*::[*/
  5096: {
    /* n:"BrtEndCalcFeatures", */
    T: -1
  },
  /*::[*/
  5097: {
    /* n:"BrtCalcFeature" */
  },
  /*::[*/
  5099: {
    /* n:"BrtExternalLinksPr" */
  },
  /*::[*/
  65535: { n: "" }
}, Bs = {
  /* [MS-XLS] 2.3 Record Enumeration 2021-08-17 */
  /*::[*/
  6: {
    /* n:"Formula", */
    f: ls
  },
  /*::[*/
  10: {
    /* n:"EOF", */
    f: Qr
  },
  /*::[*/
  12: {
    /* n:"CalcCount", */
    f: _t
  },
  //
  /*::[*/
  13: {
    /* n:"CalcMode", */
    f: _t
  },
  //
  /*::[*/
  14: {
    /* n:"CalcPrecision", */
    f: dt
  },
  //
  /*::[*/
  15: {
    /* n:"CalcRefMode", */
    f: dt
  },
  //
  /*::[*/
  16: {
    /* n:"CalcDelta", */
    f: Mt
  },
  //
  /*::[*/
  17: {
    /* n:"CalcIter", */
    f: dt
  },
  //
  /*::[*/
  18: {
    /* n:"Protect", */
    f: dt
  },
  /*::[*/
  19: {
    /* n:"Password", */
    f: _t
  },
  /*::[*/
  20: {
    /* n:"Header", */
    f: Of
  },
  /*::[*/
  21: {
    /* n:"Footer", */
    f: Of
  },
  /*::[*/
  23: {
    /* n:"ExternSheet", */
    f: Cc
  },
  /*::[*/
  24: {
    /* n:"Lbl", */
    f: Bf
  },
  /*::[*/
  25: {
    /* n:"WinProtect", */
    f: dt
  },
  /*::[*/
  26: {
    /* n:"VerticalPageBreaks", */
  },
  /*::[*/
  27: {
    /* n:"HorizontalPageBreaks", */
  },
  /*::[*/
  28: {
    /* n:"Note", */
    f: Ld
  },
  /*::[*/
  29: {
    /* n:"Selection", */
  },
  /*::[*/
  34: {
    /* n:"Date1904", */
    f: dt
  },
  /*::[*/
  35: {
    /* n:"ExternName", */
    f: Nf
  },
  /*::[*/
  38: {
    /* n:"LeftMargin", */
    f: Mt
  },
  // *
  /*::[*/
  39: {
    /* n:"RightMargin", */
    f: Mt
  },
  // *
  /*::[*/
  40: {
    /* n:"TopMargin", */
    f: Mt
  },
  // *
  /*::[*/
  41: {
    /* n:"BottomMargin", */
    f: Mt
  },
  // *
  /*::[*/
  42: {
    /* n:"PrintRowCol", */
    f: dt
  },
  /*::[*/
  43: {
    /* n:"PrintGrid", */
    f: dt
  },
  /*::[*/
  47: {
    /* n:"FilePass", */
    f: Kx
  },
  /*::[*/
  49: {
    /* n:"Font", */
    f: ld
  },
  /*::[*/
  51: {
    /* n:"PrintSize", */
    f: _t
  },
  /*::[*/
  60: {
    /* n:"Continue", */
  },
  /*::[*/
  61: {
    /* n:"Window1", */
    f: id
  },
  /*::[*/
  64: {
    /* n:"Backup", */
    f: dt
  },
  /*::[*/
  65: {
    /* n:"Pane", */
    f: cd
  },
  /*::[*/
  66: {
    /* n:"CodePage", */
    f: _t
  },
  /*::[*/
  77: {
    /* n:"Pls", */
  },
  /*::[*/
  80: {
    /* n:"DCon", */
  },
  /*::[*/
  81: {
    /* n:"DConRef", */
  },
  /*::[*/
  82: {
    /* n:"DConName", */
  },
  /*::[*/
  85: {
    /* n:"DefColWidth", */
    f: _t
  },
  /*::[*/
  89: {
    /* n:"XCT", */
  },
  /*::[*/
  90: {
    /* n:"CRN", */
  },
  /*::[*/
  91: {
    /* n:"FileSharing", */
  },
  /*::[*/
  92: {
    /* n:"WriteAccess", */
    f: Y1
  },
  /*::[*/
  93: {
    /* n:"Obj", */
    f: Wd
  },
  /*::[*/
  94: {
    /* n:"Uncalced", */
  },
  /*::[*/
  95: {
    /* n:"CalcSaveRecalc", */
    f: dt
  },
  //
  /*::[*/
  96: {
    /* n:"Template", */
  },
  /*::[*/
  97: {
    /* n:"Intl", */
  },
  /*::[*/
  99: {
    /* n:"ObjProtect", */
    f: dt
  },
  /*::[*/
  125: {
    /* n:"ColInfo", */
    f: Ic
  },
  /*::[*/
  128: {
    /* n:"Guts", */
    f: Td
  },
  /*::[*/
  129: {
    /* n:"WsBool", */
    f: J1
  },
  /*::[*/
  130: {
    /* n:"GridSet", */
    f: _t
  },
  /*::[*/
  131: {
    /* n:"HCenter", */
    f: dt
  },
  /*::[*/
  132: {
    /* n:"VCenter", */
    f: dt
  },
  /*::[*/
  133: {
    /* n:"BoundSheet8", */
    f: Z1
  },
  /*::[*/
  134: {
    /* n:"WriteProtect", */
  },
  /*::[*/
  140: {
    /* n:"Country", */
    f: Yd
  },
  /*::[*/
  141: {
    /* n:"HideObj", */
    f: _t
  },
  /*::[*/
  144: {
    /* n:"Sort", */
  },
  /*::[*/
  146: {
    /* n:"Palette", */
    f: Zd
  },
  /*::[*/
  151: {
    /* n:"Sync", */
  },
  /*::[*/
  152: {
    /* n:"LPr", */
  },
  /*::[*/
  153: {
    /* n:"DxGCol", */
  },
  /*::[*/
  154: {
    /* n:"FnGroupName", */
  },
  /*::[*/
  155: {
    /* n:"FilterMode", */
  },
  /*::[*/
  156: {
    /* n:"BuiltInFnGroupCount", */
    f: _t
  },
  /*::[*/
  157: {
    /* n:"AutoFilterInfo", */
  },
  /*::[*/
  158: {
    /* n:"AutoFilter", */
  },
  /*::[*/
  160: {
    /* n:"Scl", */
    f: nx
  },
  /*::[*/
  161: {
    /* n:"Setup", */
    f: ex
  },
  /*::[*/
  174: {
    /* n:"ScenMan", */
  },
  /*::[*/
  175: {
    /* n:"SCENARIO", */
  },
  /*::[*/
  176: {
    /* n:"SxView", */
  },
  /*::[*/
  177: {
    /* n:"Sxvd", */
  },
  /*::[*/
  178: {
    /* n:"SXVI", */
  },
  /*::[*/
  180: {
    /* n:"SxIvd", */
  },
  /*::[*/
  181: {
    /* n:"SXLI", */
  },
  /*::[*/
  182: {
    /* n:"SXPI", */
  },
  /*::[*/
  184: {
    /* n:"DocRoute", */
  },
  /*::[*/
  185: {
    /* n:"RecipName", */
  },
  /*::[*/
  189: {
    /* n:"MulRk", */
    f: yd
  },
  /*::[*/
  190: {
    /* n:"MulBlank", */
    f: Sd
  },
  /*::[*/
  193: {
    /* n:"Mms", */
    f: Qr
  },
  /*::[*/
  197: {
    /* n:"SXDI", */
  },
  /*::[*/
  198: {
    /* n:"SXDB", */
  },
  /*::[*/
  199: {
    /* n:"SXFDB", */
  },
  /*::[*/
  200: {
    /* n:"SXDBB", */
  },
  /*::[*/
  201: {
    /* n:"SXNum", */
  },
  /*::[*/
  202: {
    /* n:"SxBool", */
    f: dt
  },
  /*::[*/
  203: {
    /* n:"SxErr", */
  },
  /*::[*/
  204: {
    /* n:"SXInt", */
  },
  /*::[*/
  205: {
    /* n:"SXString", */
  },
  /*::[*/
  206: {
    /* n:"SXDtr", */
  },
  /*::[*/
  207: {
    /* n:"SxNil", */
  },
  /*::[*/
  208: {
    /* n:"SXTbl", */
  },
  /*::[*/
  209: {
    /* n:"SXTBRGIITM", */
  },
  /*::[*/
  210: {
    /* n:"SxTbpg", */
  },
  /*::[*/
  211: {
    /* n:"ObProj", */
  },
  /*::[*/
  213: {
    /* n:"SXStreamID", */
  },
  /*::[*/
  215: {
    /* n:"DBCell", */
  },
  /*::[*/
  216: {
    /* n:"SXRng", */
  },
  /*::[*/
  217: {
    /* n:"SxIsxoper", */
  },
  /*::[*/
  218: {
    /* n:"BookBool", */
    f: _t
  },
  /*::[*/
  220: {
    /* n:"DbOrParamQry", */
  },
  /*::[*/
  221: {
    /* n:"ScenarioProtect", */
    f: dt
  },
  /*::[*/
  222: {
    /* n:"OleObjectSize", */
  },
  /*::[*/
  224: {
    /* n:"XF", */
    f: kd
  },
  /*::[*/
  225: {
    /* n:"InterfaceHdr", */
    f: X1
  },
  /*::[*/
  226: {
    /* n:"InterfaceEnd", */
    f: Qr
  },
  /*::[*/
  227: {
    /* n:"SXVS", */
  },
  /*::[*/
  229: {
    /* n:"MergeCells", */
    f: Md
  },
  /*::[*/
  233: {
    /* n:"BkHim", */
  },
  /*::[*/
  235: {
    /* n:"MsoDrawingGroup", */
  },
  /*::[*/
  236: {
    /* n:"MsoDrawing", */
  },
  /*::[*/
  237: {
    /* n:"MsoDrawingSelection", */
  },
  /*::[*/
  239: {
    /* n:"PhoneticInfo", */
  },
  /*::[*/
  240: {
    /* n:"SxRule", */
  },
  /*::[*/
  241: {
    /* n:"SXEx", */
  },
  /*::[*/
  242: {
    /* n:"SxFilt", */
  },
  /*::[*/
  244: {
    /* n:"SxDXF", */
  },
  /*::[*/
  245: {
    /* n:"SxItm", */
  },
  /*::[*/
  246: {
    /* n:"SxName", */
  },
  /*::[*/
  247: {
    /* n:"SxSelect", */
  },
  /*::[*/
  248: {
    /* n:"SXPair", */
  },
  /*::[*/
  249: {
    /* n:"SxFmla", */
  },
  /*::[*/
  251: {
    /* n:"SxFormat", */
  },
  /*::[*/
  252: {
    /* n:"SST", */
    f: Q1
  },
  /*::[*/
  253: {
    /* n:"LabelSst", */
    f: hd
  },
  /*::[*/
  255: {
    /* n:"ExtSST", */
    f: td
  },
  /*::[*/
  256: {
    /* n:"SXVDEx", */
  },
  /*::[*/
  259: {
    /* n:"SXFormula", */
  },
  /*::[*/
  290: {
    /* n:"SXDBEx", */
  },
  /*::[*/
  311: {
    /* n:"RRDInsDel", */
  },
  /*::[*/
  312: {
    /* n:"RRDHead", */
  },
  /*::[*/
  315: {
    /* n:"RRDChgCell", */
  },
  /*::[*/
  317: {
    /* n:"RRTabId", */
    f: _c
  },
  /*::[*/
  318: {
    /* n:"RRDRenSheet", */
  },
  /*::[*/
  319: {
    /* n:"RRSort", */
  },
  /*::[*/
  320: {
    /* n:"RRDMove", */
  },
  /*::[*/
  330: {
    /* n:"RRFormat", */
  },
  /*::[*/
  331: {
    /* n:"RRAutoFmt", */
  },
  /*::[*/
  333: {
    /* n:"RRInsertSh", */
  },
  /*::[*/
  334: {
    /* n:"RRDMoveBegin", */
  },
  /*::[*/
  335: {
    /* n:"RRDMoveEnd", */
  },
  /*::[*/
  336: {
    /* n:"RRDInsDelBegin", */
  },
  /*::[*/
  337: {
    /* n:"RRDInsDelEnd", */
  },
  /*::[*/
  338: {
    /* n:"RRDConflict", */
  },
  /*::[*/
  339: {
    /* n:"RRDDefName", */
  },
  /*::[*/
  340: {
    /* n:"RRDRstEtxp", */
  },
  /*::[*/
  351: {
    /* n:"LRng", */
  },
  /*::[*/
  352: {
    /* n:"UsesELFs", */
    f: dt
  },
  /*::[*/
  353: {
    /* n:"DSF", */
    f: Qr
  },
  /*::[*/
  401: {
    /* n:"CUsr", */
  },
  /*::[*/
  402: {
    /* n:"CbUsr", */
  },
  /*::[*/
  403: {
    /* n:"UsrInfo", */
  },
  /*::[*/
  404: {
    /* n:"UsrExcl", */
  },
  /*::[*/
  405: {
    /* n:"FileLock", */
  },
  /*::[*/
  406: {
    /* n:"RRDInfo", */
  },
  /*::[*/
  407: {
    /* n:"BCUsrs", */
  },
  /*::[*/
  408: {
    /* n:"UsrChk", */
  },
  /*::[*/
  425: {
    /* n:"UserBView", */
  },
  /*::[*/
  426: {
    /* n:"UserSViewBegin", */
  },
  /*::[*/
  427: {
    /* n:"UserSViewEnd", */
  },
  /*::[*/
  428: {
    /* n:"RRDUserView", */
  },
  /*::[*/
  429: {
    /* n:"Qsi", */
  },
  /*::[*/
  430: {
    /* n:"SupBook", */
    f: Id
  },
  /*::[*/
  431: {
    /* n:"Prot4Rev", */
    f: dt
  },
  /*::[*/
  432: {
    /* n:"CondFmt", */
  },
  /*::[*/
  433: {
    /* n:"CF", */
  },
  /*::[*/
  434: {
    /* n:"DVal", */
  },
  /*::[*/
  437: {
    /* n:"DConBin", */
  },
  /*::[*/
  438: {
    /* n:"TxO", */
    f: Vd
  },
  /*::[*/
  439: {
    /* n:"RefreshAll", */
    f: dt
  },
  //
  /*::[*/
  440: {
    /* n:"HLink", */
    f: zd
  },
  /*::[*/
  441: {
    /* n:"Lel", */
  },
  /*::[*/
  442: {
    /* n:"CodeName", */
    f: ti
  },
  /*::[*/
  443: {
    /* n:"SXFDBType", */
  },
  /*::[*/
  444: {
    /* n:"Prot4RevPass", */
    f: _t
  },
  /*::[*/
  445: {
    /* n:"ObNoMacros", */
  },
  /*::[*/
  446: {
    /* n:"Dv", */
  },
  /*::[*/
  448: {
    /* n:"Excel9File", */
    f: Qr
  },
  /*::[*/
  449: {
    /* n:"RecalcId", */
    f: nd,
    r: 2
  },
  /*::[*/
  450: {
    /* n:"EntExU2", */
    f: Qr
  },
  /*::[*/
  512: {
    /* n:"Dimensions", */
    f: bf
  },
  /*::[*/
  513: {
    /* n:"Blank", */
    f: ax
  },
  /*::[*/
  515: {
    /* n:"Number", */
    f: bd
  },
  /*::[*/
  516: {
    /* n:"Label", */
    f: xd
  },
  /*::[*/
  517: {
    /* n:"BoolErr", */
    f: If
  },
  /*::[*/
  519: {
    /* n:"String", */
    f: ix
  },
  /*::[*/
  520: {
    /* n:"Row", */
    f: rd
  },
  /*::[*/
  523: {
    /* n:"Index", */
  },
  /*::[*/
  545: {
    /* n:"Array", */
    f: Df
  },
  /*::[*/
  549: {
    /* n:"DefaultRowHeight", */
    f: Ff
  },
  /*::[*/
  566: {
    /* n:"Table", */
  },
  /*::[*/
  574: {
    /* n:"Window2", */
    f: fd
  },
  /*::[*/
  638: {
    /* n:"RK", */
    f: _d
  },
  /*::[*/
  659: {
    /* n:"Style", */
  },
  /*::[*/
  1048: {
    /* n:"BigName", */
  },
  /*::[*/
  1054: {
    /* n:"Format", */
    f: md
  },
  /*::[*/
  1084: {
    /* n:"ContinueBigName", */
  },
  /*::[*/
  1212: {
    /* n:"ShrFmla", */
    f: Dd
  },
  /*::[*/
  2048: {
    /* n:"HLinkTooltip", */
    f: Gd
  },
  /*::[*/
  2049: {
    /* n:"WebPub", */
  },
  /*::[*/
  2050: {
    /* n:"QsiSXTag", */
  },
  /*::[*/
  2051: {
    /* n:"DBQueryExt", */
  },
  /*::[*/
  2052: {
    /* n:"ExtString", */
  },
  /*::[*/
  2053: {
    /* n:"TxtQry", */
  },
  /*::[*/
  2054: {
    /* n:"Qsir", */
  },
  /*::[*/
  2055: {
    /* n:"Qsif", */
  },
  /*::[*/
  2056: {
    /* n:"RRDTQSIF", */
  },
  /*::[*/
  2057: {
    /* n:"BOF", */
    f: gi
  },
  /*::[*/
  2058: {
    /* n:"OleDbConn", */
  },
  /*::[*/
  2059: {
    /* n:"WOpt", */
  },
  /*::[*/
  2060: {
    /* n:"SXViewEx", */
  },
  /*::[*/
  2061: {
    /* n:"SXTH", */
  },
  /*::[*/
  2062: {
    /* n:"SXPIEx", */
  },
  /*::[*/
  2063: {
    /* n:"SXVDTEx", */
  },
  /*::[*/
  2064: {
    /* n:"SXViewEx9", */
  },
  /*::[*/
  2066: {
    /* n:"ContinueFrt", */
  },
  /*::[*/
  2067: {
    /* n:"RealTimeData", */
  },
  /*::[*/
  2128: {
    /* n:"ChartFrtInfo", */
  },
  /*::[*/
  2129: {
    /* n:"FrtWrapper", */
  },
  /*::[*/
  2130: {
    /* n:"StartBlock", */
  },
  /*::[*/
  2131: {
    /* n:"EndBlock", */
  },
  /*::[*/
  2132: {
    /* n:"StartObject", */
  },
  /*::[*/
  2133: {
    /* n:"EndObject", */
  },
  /*::[*/
  2134: {
    /* n:"CatLab", */
  },
  /*::[*/
  2135: {
    /* n:"YMult", */
  },
  /*::[*/
  2136: {
    /* n:"SXViewLink", */
  },
  /*::[*/
  2137: {
    /* n:"PivotChartBits", */
  },
  /*::[*/
  2138: {
    /* n:"FrtFontList", */
  },
  /*::[*/
  2146: {
    /* n:"SheetExt", */
  },
  /*::[*/
  2147: {
    /* n:"BookExt", */
    r: 12
  },
  /*::[*/
  2148: {
    /* n:"SXAddl", */
  },
  /*::[*/
  2149: {
    /* n:"CrErr", */
  },
  /*::[*/
  2150: {
    /* n:"HFPicture", */
  },
  /*::[*/
  2151: {
    /* n:"FeatHdr", */
    f: Qr
  },
  /*::[*/
  2152: {
    /* n:"Feat", */
  },
  /*::[*/
  2154: {
    /* n:"DataLabExt", */
  },
  /*::[*/
  2155: {
    /* n:"DataLabExtContents", */
  },
  /*::[*/
  2156: {
    /* n:"CellWatch", */
  },
  /*::[*/
  2161: {
    /* n:"FeatHdr11", */
  },
  /*::[*/
  2162: {
    /* n:"Feature11", */
  },
  /*::[*/
  2164: {
    /* n:"DropDownObjIds", */
  },
  /*::[*/
  2165: {
    /* n:"ContinueFrt11", */
  },
  /*::[*/
  2166: {
    /* n:"DConn", */
  },
  /*::[*/
  2167: {
    /* n:"List12", */
  },
  /*::[*/
  2168: {
    /* n:"Feature12", */
  },
  /*::[*/
  2169: {
    /* n:"CondFmt12", */
  },
  /*::[*/
  2170: {
    /* n:"CF12", */
  },
  /*::[*/
  2171: {
    /* n:"CFEx", */
  },
  /*::[*/
  2172: {
    /* n:"XFCRC", */
    f: qd,
    r: 12
  },
  /*::[*/
  2173: {
    /* n:"XFExt", */
    f: Yp,
    r: 12
  },
  /*::[*/
  2174: {
    /* n:"AutoFilter12", */
  },
  /*::[*/
  2175: {
    /* n:"ContinueFrt12", */
  },
  /*::[*/
  2180: {
    /* n:"MDTInfo", */
  },
  /*::[*/
  2181: {
    /* n:"MDXStr", */
  },
  /*::[*/
  2182: {
    /* n:"MDXTuple", */
  },
  /*::[*/
  2183: {
    /* n:"MDXSet", */
  },
  /*::[*/
  2184: {
    /* n:"MDXProp", */
  },
  /*::[*/
  2185: {
    /* n:"MDXKPI", */
  },
  /*::[*/
  2186: {
    /* n:"MDB", */
  },
  /*::[*/
  2187: {
    /* n:"PLV", */
  },
  /*::[*/
  2188: {
    /* n:"Compat12", */
    f: dt,
    r: 12
  },
  /*::[*/
  2189: {
    /* n:"DXF", */
  },
  /*::[*/
  2190: {
    /* n:"TableStyles", */
    r: 12
  },
  /*::[*/
  2191: {
    /* n:"TableStyle", */
  },
  /*::[*/
  2192: {
    /* n:"TableStyleElement", */
  },
  /*::[*/
  2194: {
    /* n:"StyleExt", */
  },
  /*::[*/
  2195: {
    /* n:"NamePublish", */
  },
  /*::[*/
  2196: {
    /* n:"NameCmt", */
    f: Bd,
    r: 12
  },
  /*::[*/
  2197: {
    /* n:"SortData", */
  },
  /*::[*/
  2198: {
    /* n:"Theme", */
    f: Hp,
    r: 12
  },
  /*::[*/
  2199: {
    /* n:"GUIDTypeLib", */
  },
  /*::[*/
  2200: {
    /* n:"FnGrp12", */
  },
  /*::[*/
  2201: {
    /* n:"NameFnGrp12", */
  },
  /*::[*/
  2202: {
    /* n:"MTRSettings", */
    f: Pd,
    r: 12
  },
  /*::[*/
  2203: {
    /* n:"CompressPictures", */
    f: Qr
  },
  /*::[*/
  2204: {
    /* n:"HeaderFooter", */
  },
  /*::[*/
  2205: {
    /* n:"CrtLayout12", */
  },
  /*::[*/
  2206: {
    /* n:"CrtMlFrt", */
  },
  /*::[*/
  2207: {
    /* n:"CrtMlFrtContinue", */
  },
  /*::[*/
  2211: {
    /* n:"ForceFullCalculation", */
    f: ad
  },
  /*::[*/
  2212: {
    /* n:"ShapePropsStream", */
  },
  /*::[*/
  2213: {
    /* n:"TextPropsStream", */
  },
  /*::[*/
  2214: {
    /* n:"RichTextStream", */
  },
  /*::[*/
  2215: {
    /* n:"CrtLayout12A", */
  },
  /*::[*/
  4097: {
    /* n:"Units", */
  },
  /*::[*/
  4098: {
    /* n:"Chart", */
  },
  /*::[*/
  4099: {
    /* n:"Series", */
  },
  /*::[*/
  4102: {
    /* n:"DataFormat", */
  },
  /*::[*/
  4103: {
    /* n:"LineFormat", */
  },
  /*::[*/
  4105: {
    /* n:"MarkerFormat", */
  },
  /*::[*/
  4106: {
    /* n:"AreaFormat", */
  },
  /*::[*/
  4107: {
    /* n:"PieFormat", */
  },
  /*::[*/
  4108: {
    /* n:"AttachedLabel", */
  },
  /*::[*/
  4109: {
    /* n:"SeriesText", */
  },
  /*::[*/
  4116: {
    /* n:"ChartFormat", */
  },
  /*::[*/
  4117: {
    /* n:"Legend", */
  },
  /*::[*/
  4118: {
    /* n:"SeriesList", */
  },
  /*::[*/
  4119: {
    /* n:"Bar", */
  },
  /*::[*/
  4120: {
    /* n:"Line", */
  },
  /*::[*/
  4121: {
    /* n:"Pie", */
  },
  /*::[*/
  4122: {
    /* n:"Area", */
  },
  /*::[*/
  4123: {
    /* n:"Scatter", */
  },
  /*::[*/
  4124: {
    /* n:"CrtLine", */
  },
  /*::[*/
  4125: {
    /* n:"Axis", */
  },
  /*::[*/
  4126: {
    /* n:"Tick", */
  },
  /*::[*/
  4127: {
    /* n:"ValueRange", */
  },
  /*::[*/
  4128: {
    /* n:"CatSerRange", */
  },
  /*::[*/
  4129: {
    /* n:"AxisLine", */
  },
  /*::[*/
  4130: {
    /* n:"CrtLink", */
  },
  /*::[*/
  4132: {
    /* n:"DefaultText", */
  },
  /*::[*/
  4133: {
    /* n:"Text", */
  },
  /*::[*/
  4134: {
    /* n:"FontX", */
    f: _t
  },
  /*::[*/
  4135: {
    /* n:"ObjectLink", */
  },
  /*::[*/
  4146: {
    /* n:"Frame", */
  },
  /*::[*/
  4147: {
    /* n:"Begin", */
  },
  /*::[*/
  4148: {
    /* n:"End", */
  },
  /*::[*/
  4149: {
    /* n:"PlotArea", */
  },
  /*::[*/
  4154: {
    /* n:"Chart3d", */
  },
  /*::[*/
  4156: {
    /* n:"PicF", */
  },
  /*::[*/
  4157: {
    /* n:"DropBar", */
  },
  /*::[*/
  4158: {
    /* n:"Radar", */
  },
  /*::[*/
  4159: {
    /* n:"Surf", */
  },
  /*::[*/
  4160: {
    /* n:"RadarArea", */
  },
  /*::[*/
  4161: {
    /* n:"AxisParent", */
  },
  /*::[*/
  4163: {
    /* n:"LegendException", */
  },
  /*::[*/
  4164: {
    /* n:"ShtProps", */
    f: tx
  },
  /*::[*/
  4165: {
    /* n:"SerToCrt", */
  },
  /*::[*/
  4166: {
    /* n:"AxesUsed", */
  },
  /*::[*/
  4168: {
    /* n:"SBaseRef", */
  },
  /*::[*/
  4170: {
    /* n:"SerParent", */
  },
  /*::[*/
  4171: {
    /* n:"SerAuxTrend", */
  },
  /*::[*/
  4174: {
    /* n:"IFmtRecord", */
  },
  /*::[*/
  4175: {
    /* n:"Pos", */
  },
  /*::[*/
  4176: {
    /* n:"AlRuns", */
  },
  /*::[*/
  4177: {
    /* n:"BRAI", */
  },
  /*::[*/
  4187: {
    /* n:"SerAuxErrBar", */
  },
  /*::[*/
  4188: {
    /* n:"ClrtClient", */
    f: Jd
  },
  /*::[*/
  4189: {
    /* n:"SerFmt", */
  },
  /*::[*/
  4191: {
    /* n:"Chart3DBarShape", */
  },
  /*::[*/
  4192: {
    /* n:"Fbi", */
  },
  /*::[*/
  4193: {
    /* n:"BopPop", */
  },
  /*::[*/
  4194: {
    /* n:"AxcExt", */
  },
  /*::[*/
  4195: {
    /* n:"Dat", */
  },
  /*::[*/
  4196: {
    /* n:"PlotGrowth", */
  },
  /*::[*/
  4197: {
    /* n:"SIIndex", */
  },
  /*::[*/
  4198: {
    /* n:"GelFrame", */
  },
  /*::[*/
  4199: {
    /* n:"BopPopCustom", */
  },
  /*::[*/
  4200: {
    /* n:"Fbi2", */
  },
  /*::[*/
  0: {
    /* n:"Dimensions", */
    f: bf
  },
  /*::[*/
  1: {
    /* n:"BIFF2BLANK", */
  },
  /*::[*/
  2: {
    /* n:"BIFF2INT", */
    f: lx
  },
  /*::[*/
  3: {
    /* n:"BIFF2NUM", */
    f: ox
  },
  /*::[*/
  4: {
    /* n:"BIFF2STR", */
    f: fx
  },
  /*::[*/
  5: {
    /* n:"BoolErr", */
    f: If
  },
  /*::[*/
  7: {
    /* n:"String", */
    f: hx
  },
  /*::[*/
  8: {
    /* n:"BIFF2ROW", */
  },
  /*::[*/
  9: {
    /* n:"BOF", */
    f: gi
  },
  /*::[*/
  11: {
    /* n:"Index", */
  },
  /*::[*/
  22: {
    /* n:"ExternCount", */
    f: _t
  },
  /*::[*/
  30: {
    /* n:"BIFF2FORMAT", */
    f: vd
  },
  /*::[*/
  31: {
    /* n:"BIFF2FMTCNT", */
  },
  /* 16-bit cnt of BIFF2FORMAT records */
  /*::[*/
  32: {
    /* n:"BIFF2COLINFO", */
  },
  /*::[*/
  33: {
    /* n:"Array", */
    f: Df
  },
  /*::[*/
  36: {
    /* n:"COLWIDTH", */
  },
  /*::[*/
  37: {
    /* n:"DefaultRowHeight", */
    f: Ff
  },
  // 0x2c ??
  // 0x2d ??
  // 0x2e ??
  // 0x30 FONTCOUNT: number of fonts
  /*::[*/
  50: {
    /* n:"BIFF2FONTXTRA", */
    f: dx
  },
  // 0x35: INFOOPTS
  // 0x36: TABLE (BIFF2 only)
  // 0x37: TABLE2 (BIFF2 only)
  // 0x38: WNDESK
  // 0x39 ??
  // 0x3a: BEGINPREF
  // 0x3b: ENDPREF
  /*::[*/
  62: {
    /* n:"BIFF2WINDOW2", */
  },
  // 0x3f ??
  // 0x46: SHOWSCROLL
  // 0x47: SHOWFORMULA
  // 0x48: STATUSBAR
  // 0x49: SHORTMENUS
  // 0x4A:
  // 0x4B:
  // 0x4C:
  // 0x4E:
  // 0x4F:
  // 0x58: TOOLBAR (BIFF3)
  /* - - - */
  /*::[*/
  52: {
    /* n:"DDEObjName", */
  },
  /*::[*/
  67: {
    /* n:"BIFF2XF", */
  },
  /*::[*/
  68: {
    /* n:"BIFF2XFINDEX", */
    f: _t
  },
  /*::[*/
  69: {
    /* n:"BIFF2FONTCLR", */
  },
  /*::[*/
  86: {
    /* n:"BIFF4FMTCNT", */
  },
  /* 16-bit cnt, similar to BIFF2 */
  /*::[*/
  126: {
    /* n:"RK", */
  },
  /* Not necessarily same as 0x027e */
  /*::[*/
  127: {
    /* n:"ImData", */
    f: sx
  },
  /*::[*/
  135: {
    /* n:"Addin", */
  },
  /*::[*/
  136: {
    /* n:"Edg", */
  },
  /*::[*/
  137: {
    /* n:"Pub", */
  },
  // 0x8A
  // 0x8B LH: alternate menu key flag (BIFF3/4)
  // 0x8E
  // 0x8F
  /*::[*/
  145: {
    /* n:"Sub", */
  },
  // 0x93 STYLE
  /*::[*/
  148: {
    /* n:"LHRecord", */
  },
  /*::[*/
  149: {
    /* n:"LHNGraph", */
  },
  /*::[*/
  150: {
    /* n:"Sound", */
  },
  // 0xA2 FNPROTO: function prototypes (BIFF4)
  // 0xA3
  // 0xA8
  /*::[*/
  169: {
    /* n:"CoordList", */
  },
  /*::[*/
  171: {
    /* n:"GCW", */
  },
  /*::[*/
  188: {
    /* n:"ShrFmla", */
  },
  /* Not necessarily same as 0x04bc */
  /*::[*/
  191: {
    /* n:"ToolbarHdr", */
  },
  /*::[*/
  192: {
    /* n:"ToolbarEnd", */
  },
  /*::[*/
  194: {
    /* n:"AddMenu", */
  },
  /*::[*/
  195: {
    /* n:"DelMenu", */
  },
  /*::[*/
  214: {
    /* n:"RString", */
    f: xx
  },
  /*::[*/
  223: {
    /* n:"UDDesc", */
  },
  /*::[*/
  234: {
    /* n:"TabIdConf", */
  },
  /*::[*/
  354: {
    /* n:"XL5Modify", */
  },
  /*::[*/
  421: {
    /* n:"FileSharing2", */
  },
  /*::[*/
  518: {
    /* n:"Formula", */
    f: ls
  },
  /*::[*/
  521: {
    /* n:"BOF", */
    f: gi
  },
  /*::[*/
  536: {
    /* n:"Lbl", */
    f: Bf
  },
  /*::[*/
  547: {
    /* n:"ExternName", */
    f: Nf
  },
  /*::[*/
  561: {
    /* n:"Font", */
  },
  /*::[*/
  579: {
    /* n:"BIFF3XF", */
  },
  /*::[*/
  1030: {
    /* n:"Formula", */
    f: ls
  },
  /*::[*/
  1033: {
    /* n:"BOF", */
    f: gi
  },
  /*::[*/
  1091: {
    /* n:"BIFF4XF", */
  },
  /*::[*/
  2157: {
    /* n:"FeatInfo", */
  },
  /*::[*/
  2163: {
    /* n:"FeatInfo11", */
  },
  /*::[*/
  2177: {
    /* n:"SXAddl12", */
  },
  /*::[*/
  2240: {
    /* n:"AutoWebPub", */
  },
  /*::[*/
  2241: {
    /* n:"ListObj", */
  },
  /*::[*/
  2242: {
    /* n:"ListField", */
  },
  /*::[*/
  2243: {
    /* n:"ListDV", */
  },
  /*::[*/
  2244: {
    /* n:"ListCondFmt", */
  },
  /*::[*/
  2245: {
    /* n:"ListCF", */
  },
  /*::[*/
  2246: {
    /* n:"FMQry", */
  },
  /*::[*/
  2247: {
    /* n:"FMSQry", */
  },
  /*::[*/
  2248: {
    /* n:"PLV", */
  },
  /*::[*/
  2249: {
    /* n:"LnExt", */
  },
  /*::[*/
  2250: {
    /* n:"MkrExt", */
  },
  /*::[*/
  2251: {
    /* n:"CrtCoopt", */
  },
  /*::[*/
  2262: {
    /* n:"FRTArchId$", */
    r: 12
  },
  /*::[*/
  29282: {}
};
function le(e, r, t, a) {
  var n = r;
  if (!isNaN(n)) {
    var i = a || (t || []).length || 0, s = e.next(4);
    s.write_shift(2, n), s.write_shift(2, i), /*:: len != null &&*/
    i > 0 && Zs(t) && e.push(t);
  }
}
function h_(e, r, t, a) {
  var n = (t || []).length || 0;
  if (n <= 8224) return le(e, r, t, n);
  var i = r;
  if (!isNaN(i)) {
    for (var s = t.parts || [], f = 0, o = 0, c = 0; c + (s[f] || 8224) <= 8224; )
      c += s[f] || 8224, f++;
    var l = e.next(4);
    for (l.write_shift(2, i), l.write_shift(2, c), e.push(t.slice(o, o + c)), o += c; o < n; ) {
      for (l = e.next(4), l.write_shift(2, 60), c = 0; c + (s[f] || 8224) <= 8224; )
        c += s[f] || 8224, f++;
      l.write_shift(2, c), e.push(t.slice(o, o + c)), o += c;
    }
  }
}
function ii(e, r, t) {
  return e || (e = Z(7)), e.write_shift(2, r), e.write_shift(2, t), e.write_shift(2, 0), e.write_shift(1, 0), e;
}
function d_(e, r, t, a) {
  var n = Z(9);
  return ii(n, e, r), yc(t, a || "b", n), n;
}
function x_(e, r, t) {
  var a = Z(8 + 2 * t.length);
  return ii(a, e, r), a.write_shift(1, t.length), a.write_shift(t.length, t, "sbcs"), a.l < a.length ? a.slice(0, a.l) : a;
}
function p_(e, r, t, a) {
  if (r.v != null) switch (r.t) {
    case "d":
    case "n":
      var n = r.t == "d" ? kt(tt(r.v)) : r.v;
      n == (n | 0) && n >= 0 && n < 65536 ? le(e, 2, ux(t, a, n)) : le(e, 3, cx(t, a, n));
      return;
    case "b":
    case "e":
      le(e, 5, d_(t, a, r.v, r.t));
      return;
    case "s":
    case "str":
      le(e, 4, x_(t, a, (r.v || "").slice(0, 255)));
      return;
  }
  le(e, 1, ii(null, t, a));
}
function m_(e, r, t, a) {
  var n = Array.isArray(r), i = $e(r["!ref"] || "A1"), s, f = "", o = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (a.WTF) throw new Error("Range " + (r["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    i.e.c = Math.min(i.e.c, 255), i.e.r = Math.min(i.e.c, 16383), s = be(i);
  }
  for (var c = i.s.r; c <= i.e.r; ++c) {
    f = pt(c);
    for (var l = i.s.c; l <= i.e.c; ++l) {
      c === i.s.r && (o[l] = st(l)), s = o[l] + f;
      var u = n ? (r[c] || [])[l] : r[s];
      u && p_(e, u, c, l);
    }
  }
}
function g_(e, r) {
  for (var t = r || {}, a = Yt(), n = 0, i = 0; i < e.SheetNames.length; ++i) e.SheetNames[i] == t.sheet && (n = i);
  if (n == 0 && t.sheet && e.SheetNames[0] != t.sheet) throw new Error("Sheet not found: " + t.sheet);
  return le(a, t.biff == 4 ? 1033 : t.biff == 3 ? 521 : 9, f0(e, 16, t)), m_(a, e.Sheets[e.SheetNames[n]], n, t), le(a, 10), a.end();
}
function v_(e, r, t) {
  le(e, 49, ud({
    sz: 12,
    name: "Arial"
  }, t));
}
function w_(e, r, t) {
  r && [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(a) {
    for (var n = a[0]; n <= a[1]; ++n) r[n] != null && le(e, 1054, gd(n, r[n], t));
  });
}
function __(e, r) {
  var t = Z(19);
  t.write_shift(4, 2151), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 1), t.write_shift(4, 0), le(e, 2151, t), t = Z(39), t.write_shift(4, 2152), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(2, 1), t.write_shift(4, 4), t.write_shift(2, 0), Ac($e(r["!ref"] || "A1"), t), t.write_shift(4, 4), le(e, 2152, t);
}
function y_(e, r) {
  for (var t = 0; t < 16; ++t) le(e, 224, Cf({ numFmtId: 0, style: !0 }, 0, r));
  r.cellXfs.forEach(function(a) {
    le(e, 224, Cf(a, 0, r));
  });
}
function S_(e, r) {
  for (var t = 0; t < r["!links"].length; ++t) {
    var a = r["!links"][t];
    le(e, 440, jd(a)), a[1].Tooltip && le(e, 2048, Xd(a));
  }
  delete r["!links"];
}
function E_(e, r) {
  if (r) {
    var t = 0;
    r.forEach(function(a, n) {
      ++t <= 256 && a && le(e, 125, Qd(Ki(n, a), n));
    });
  }
}
function k_(e, r, t, a, n) {
  var i = 16 + da(n.cellXfs, r, n);
  if (r.v == null && !r.bf) {
    le(e, 513, Oa(t, a, i));
    return;
  }
  if (r.bf) le(e, 6, Jg(r, t, a, n, i));
  else switch (r.t) {
    case "d":
    case "n":
      var s = r.t == "d" ? kt(tt(r.v)) : r.v;
      le(e, 515, Cd(t, a, s, i));
      break;
    case "b":
    case "e":
      le(e, 517, Fd(t, a, r.v, i, n, r.t));
      break;
    case "s":
    case "str":
      if (n.bookSST) {
        var f = p0(n.Strings, r.v, n.revStrings);
        le(e, 253, dd(t, a, f, i));
      } else le(e, 516, pd(t, a, (r.v || "").slice(0, 255), i, n));
      break;
    default:
      le(e, 513, Oa(t, a, i));
  }
}
function T_(e, r, t) {
  var a = Yt(), n = t.SheetNames[e], i = t.Sheets[n] || {}, s = (t || {}).Workbook || {}, f = (s.Sheets || [])[e] || {}, o = Array.isArray(i), c = r.biff == 8, l, u = "", h = [], x = $e(i["!ref"] || "A1"), p = c ? 65536 : 16384;
  if (x.e.c > 255 || x.e.r >= p) {
    if (r.WTF) throw new Error("Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    x.e.c = Math.min(x.e.c, 255), x.e.r = Math.min(x.e.c, p - 1);
  }
  le(a, 2057, f0(t, 16, r)), le(a, 13, xr(1)), le(a, 12, xr(100)), le(a, 15, jt(!0)), le(a, 17, jt(!1)), le(a, 16, Ca(1e-3)), le(a, 95, jt(!0)), le(a, 42, jt(!1)), le(a, 43, jt(!1)), le(a, 130, xr(1)), le(a, 128, Ad()), le(a, 131, jt(!1)), le(a, 132, jt(!1)), c && E_(a, i["!cols"]), le(a, 512, wd(x, r)), c && (i["!links"] = []);
  for (var d = x.s.r; d <= x.e.r; ++d) {
    u = pt(d);
    for (var m = x.s.c; m <= x.e.c; ++m) {
      d === x.s.r && (h[m] = st(m)), l = h[m] + u;
      var w = o ? (i[d] || [])[m] : i[l];
      w && (k_(a, w, d, m, r), c && w.l && i["!links"].push([l, w.l]));
    }
  }
  var S = f.CodeName || f.name || n;
  return c && le(a, 574, od((s.Views || [])[0])), c && (i["!merges"] || []).length && le(a, 229, Ud(i["!merges"])), c && S_(a, i), le(a, 442, Sc(S)), c && __(a, i), le(
    a,
    10
    /* EOF */
  ), a.end();
}
function A_(e, r, t) {
  var a = Yt(), n = (e || {}).Workbook || {}, i = n.Sheets || [], s = (
    /*::((*/
    n.WBProps || {
      /*::CodeName:"ThisWorkbook"*/
    }
  ), f = t.biff == 8, o = t.biff == 5;
  if (le(a, 2057, f0(e, 5, t)), t.bookType == "xla" && le(
    a,
    135
    /* Addin */
  ), le(a, 225, f ? xr(1200) : null), le(a, 193, F1(2)), o && le(
    a,
    191
    /* ToolbarHdr */
  ), o && le(
    a,
    192
    /* ToolbarEnd */
  ), le(
    a,
    226
    /* InterfaceEnd */
  ), le(a, 92, K1("SheetJS", t)), le(a, 66, xr(f ? 1200 : 1252)), f && le(a, 353, xr(0)), f && le(
    a,
    448
    /* Excel9File */
  ), le(a, 317, rx(e.SheetNames.length)), f && e.vbaraw && le(
    a,
    211
    /* ObProj */
  ), f && e.vbaraw) {
    var c = s.CodeName || "ThisWorkbook";
    le(a, 442, Sc(c));
  }
  le(a, 156, xr(17)), le(a, 25, jt(!1)), le(a, 18, jt(!1)), le(a, 19, xr(0)), f && le(a, 431, jt(!1)), f && le(a, 444, xr(0)), le(a, 61, sd()), le(a, 64, jt(!1)), le(a, 141, xr(0)), le(a, 34, jt(nw(e) == "true")), le(a, 14, jt(!0)), f && le(a, 439, jt(!1)), le(a, 218, xr(0)), v_(a, e, t), w_(a, e.SSF, t), y_(a, t), f && le(a, 352, jt(!1));
  var l = a.end(), u = Yt();
  f && le(u, 140, Kd()), f && t.Strings && h_(u, 252, ed(t.Strings)), le(
    u,
    10
    /* EOF */
  );
  var h = u.end(), x = Yt(), p = 0, d = 0;
  for (d = 0; d < e.SheetNames.length; ++d) p += (f ? 12 : 11) + (f ? 2 : 1) * e.SheetNames[d].length;
  var m = l.length + p + h.length;
  for (d = 0; d < e.SheetNames.length; ++d) {
    var w = i[d] || {};
    le(x, 133, q1({ pos: m, hs: w.Hidden || 0, dt: 0, name: e.SheetNames[d] }, t)), m += r[d].length;
  }
  var S = x.end();
  if (p != S.length) throw new Error("BS8 " + p + " != " + S.length);
  var v = [];
  return l.length && v.push(l), S.length && v.push(S), h.length && v.push(h), At(v);
}
function F_(e, r) {
  var t = r || {}, a = [];
  e && !e.SSF && (e.SSF = rt(Se)), e && e.SSF && (on(), Hi(e.SSF), t.revssf = zi(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, _0(t), t.cellXfs = [], da(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {});
  for (var n = 0; n < e.SheetNames.length; ++n) a[a.length] = T_(n, t, e);
  return a.unshift(A_(e, a, t)), At(a);
}
function pl(e, r) {
  for (var t = 0; t <= e.SheetNames.length; ++t) {
    var a = e.Sheets[e.SheetNames[t]];
    if (!(!a || !a["!ref"])) {
      var n = Kt(a["!ref"]);
      n.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[t] + "' extends beyond column IV (255).  Data may be lost.");
    }
  }
  var i = r || {};
  switch (i.biff || 2) {
    case 8:
    case 5:
      return F_(e, r);
    case 4:
    case 3:
    case 2:
      return g_(e, r);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function zf(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var n = e.match(/<table/i);
  if (!n) throw new Error("Invalid HTML: could not find <table>");
  var i = e.match(/<\/table/i), s = n.index, f = i && i.index || e.length, o = uh(e.slice(s, f), /(:?<tr[^>]*>)/i, "<tr>"), c = -1, l = 0, u = 0, h = 0, x = { s: { r: 1e7, c: 1e7 }, e: { r: 0, c: 0 } }, p = [];
  for (s = 0; s < o.length; ++s) {
    var d = o[s].trim(), m = d.slice(0, 3).toLowerCase();
    if (m == "<tr") {
      if (++c, t.sheetRows && t.sheetRows <= c) {
        --c;
        break;
      }
      l = 0;
      continue;
    }
    if (!(m != "<td" && m != "<th")) {
      var w = d.split(/<\/t[dh]>/i);
      for (f = 0; f < w.length; ++f) {
        var S = w[f].trim();
        if (S.match(/<t[dh]/i)) {
          for (var v = S, N = 0; v.charAt(0) == "<" && (N = v.indexOf(">")) > -1; ) v = v.slice(N + 1);
          for (var E = 0; E < p.length; ++E) {
            var O = p[E];
            O.s.c == l && O.s.r < c && c <= O.e.r && (l = O.e.c + 1, E = -1);
          }
          var T = ke(S.slice(0, S.indexOf(">")));
          h = T.colspan ? +T.colspan : 1, ((u = +T.rowspan) > 1 || h > 1) && p.push({ s: { r: c, c: l }, e: { r: c + (u || 1) - 1, c: l + h - 1 } });
          var U = T.t || T["data-t"] || "";
          if (!v.length) {
            l += h;
            continue;
          }
          if (v = Uo(v), x.s.r > c && (x.s.r = c), x.e.r < c && (x.e.r = c), x.s.c > l && (x.s.c = l), x.e.c < l && (x.e.c = l), !v.length) {
            l += h;
            continue;
          }
          var C = { t: "s", v };
          t.raw || !v.trim().length || U == "s" || (v === "TRUE" ? C = { t: "b", v: !0 } : v === "FALSE" ? C = { t: "b", v: !1 } : isNaN(Tr(v)) ? isNaN(tn(v).getDate()) || (C = { t: "d", v: tt(v) }, t.cellDates || (C = { t: "n", v: kt(C.v) }), C.z = t.dateNF || Se[14]) : C = { t: "n", v: Tr(v) }), t.dense ? (a[c] || (a[c] = []), a[c][l] = C) : a[Ee({ r: c, c: l })] = C, l += h;
        }
      }
    }
  }
  return a["!ref"] = be(x), p.length && (a["!merges"] = p), a;
}
function b_(e, r, t, a) {
  for (var n = e["!merges"] || [], i = [], s = r.s.c; s <= r.e.c; ++s) {
    for (var f = 0, o = 0, c = 0; c < n.length; ++c)
      if (!(n[c].s.r > t || n[c].s.c > s) && !(n[c].e.r < t || n[c].e.c < s)) {
        if (n[c].s.r < t || n[c].s.c < s) {
          f = -1;
          break;
        }
        f = n[c].e.r - n[c].s.r + 1, o = n[c].e.c - n[c].s.c + 1;
        break;
      }
    if (!(f < 0)) {
      var l = Ee({ r: t, c: s }), u = a.dense ? (e[t] || [])[s] : e[l], h = u && u.v != null && (u.h || Ys(u.w || (Gr(u), u.w) || "")) || "", x = {};
      f > 1 && (x.rowspan = f), o > 1 && (x.colspan = o), a.editable ? h = '<span contenteditable="true">' + h + "</span>" : u && (x["data-t"] = u && u.t || "z", u.v != null && (x["data-v"] = u.v), u.z != null && (x["data-z"] = u.z), u.l && (u.l.Target || "#").charAt(0) != "#" && (h = '<a href="' + u.l.Target + '">' + h + "</a>")), x.id = (a.id || "sjs") + "-" + l, i.push(ce("td", h, x));
    }
  }
  var p = "<tr>";
  return p + i.join("") + "</tr>";
}
var C_ = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', I_ = "</body></html>";
function O_(e, r) {
  var t = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!t || t.length == 0) throw new Error("Invalid HTML: could not find <table>");
  if (t.length == 1) return ha(zf(t[0], r), r);
  var a = E0();
  return t.forEach(function(n, i) {
    k0(a, zf(n, r), "Sheet" + (i + 1));
  }), a;
}
function N_(e, r, t) {
  var a = [];
  return a.join("") + "<table" + (t && t.id ? ' id="' + t.id + '"' : "") + ">";
}
function ml(e, r) {
  var t = r || {}, a = t.header != null ? t.header : C_, n = t.footer != null ? t.footer : I_, i = [a], s = Kt(e["!ref"]);
  t.dense = Array.isArray(e), i.push(N_(e, s, t));
  for (var f = s.s.r; f <= s.e.r; ++f) i.push(b_(e, s, f, t));
  return i.push("</table>" + n), i.join("");
}
function gl(e, r, t) {
  var a = t || {}, n = 0, i = 0;
  if (a.origin != null)
    if (typeof a.origin == "number") n = a.origin;
    else {
      var s = typeof a.origin == "string" ? ft(a.origin) : a.origin;
      n = s.r, i = s.c;
    }
  var f = r.getElementsByTagName("tr"), o = Math.min(a.sheetRows || 1e7, f.length), c = { s: { r: 0, c: 0 }, e: { r: n, c: i } };
  if (e["!ref"]) {
    var l = Kt(e["!ref"]);
    c.s.r = Math.min(c.s.r, l.s.r), c.s.c = Math.min(c.s.c, l.s.c), c.e.r = Math.max(c.e.r, l.e.r), c.e.c = Math.max(c.e.c, l.e.c), n == -1 && (c.e.r = n = l.e.r + 1);
  }
  var u = [], h = 0, x = e["!rows"] || (e["!rows"] = []), p = 0, d = 0, m = 0, w = 0, S = 0, v = 0;
  for (e["!cols"] || (e["!cols"] = []); p < f.length && d < o; ++p) {
    var N = f[p];
    if (jf(N)) {
      if (a.display) continue;
      x[d] = { hidden: !0 };
    }
    var E = N.children;
    for (m = w = 0; m < E.length; ++m) {
      var O = E[m];
      if (!(a.display && jf(O))) {
        var T = O.hasAttribute("data-v") ? O.getAttribute("data-v") : O.hasAttribute("v") ? O.getAttribute("v") : Uo(O.innerHTML), U = O.getAttribute("data-z") || O.getAttribute("z");
        for (h = 0; h < u.length; ++h) {
          var C = u[h];
          C.s.c == w + i && C.s.r < d + n && d + n <= C.e.r && (w = C.e.c + 1 - i, h = -1);
        }
        v = +O.getAttribute("colspan") || 1, ((S = +O.getAttribute("rowspan") || 1) > 1 || v > 1) && u.push({ s: { r: d + n, c: w + i }, e: { r: d + n + (S || 1) - 1, c: w + i + (v || 1) - 1 } });
        var D = { t: "s", v: T }, M = O.getAttribute("data-t") || O.getAttribute("t") || "";
        T != null && (T.length == 0 ? D.t = M || "z" : a.raw || T.trim().length == 0 || M == "s" || (T === "TRUE" ? D = { t: "b", v: !0 } : T === "FALSE" ? D = { t: "b", v: !1 } : isNaN(Tr(T)) ? isNaN(tn(T).getDate()) || (D = { t: "d", v: tt(T) }, a.cellDates || (D = { t: "n", v: kt(D.v) }), D.z = a.dateNF || Se[14]) : D = { t: "n", v: Tr(T) })), D.z === void 0 && U != null && (D.z = U);
        var B = "", Y = O.getElementsByTagName("A");
        if (Y && Y.length) for (var ue = 0; ue < Y.length && !(Y[ue].hasAttribute("href") && (B = Y[ue].getAttribute("href"), B.charAt(0) != "#")); ++ue) ;
        B && B.charAt(0) != "#" && (D.l = { Target: B }), a.dense ? (e[d + n] || (e[d + n] = []), e[d + n][w + i] = D) : e[Ee({ c: w + i, r: d + n })] = D, c.e.c < w + i && (c.e.c = w + i), w += v;
      }
    }
    ++d;
  }
  return u.length && (e["!merges"] = (e["!merges"] || []).concat(u)), c.e.r = Math.max(c.e.r, d - 1 + n), e["!ref"] = be(c), d >= o && (e["!fullref"] = be((c.e.r = f.length - p + d - 1 + n, c))), e;
}
function vl(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  return gl(a, e, r);
}
function B_(e, r) {
  return ha(vl(e, r), r);
}
function jf(e) {
  var r = "", t = D_(e);
  return t && (r = t(e).getPropertyValue("display")), r || (r = e.style && e.style.display), r === "none";
}
function D_(e) {
  return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function P_(e) {
  var r = e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(a, n) {
    return Array(parseInt(n, 10) + 1).join(" ");
  }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), t = We(r.replace(/<[^>]*>/g, ""));
  return [t];
}
var Gf = {
  /* ods name: [short ssf fmt, long ssf fmt] */
  day: ["d", "dd"],
  month: ["m", "mm"],
  year: ["y", "yy"],
  hours: ["h", "hh"],
  minutes: ["m", "mm"],
  seconds: ["s", "ss"],
  "am-pm": ["A/P", "AM/PM"],
  "day-of-week": ["ddd", "dddd"],
  era: ["e", "ee"],
  /* there is no native representation of LO "Q" format */
  quarter: ["\\Qm", 'm\\"th quarter"']
};
function wl(e, r) {
  var t = r || {}, a = Ks(e), n = [], i, s, f = { name: "" }, o = "", c = 0, l, u, h = {}, x = [], p = t.dense ? [] : {}, d, m, w = { value: "" }, S = "", v = 0, N = [], E = -1, O = -1, T = { s: { r: 1e6, c: 1e7 }, e: { r: 0, c: 0 } }, U = 0, C = {}, D = [], M = {}, B = 0, Y = 0, ue = [], W = 1, ee = 1, ae = [], Le = { Names: [] }, H = {}, ye = ["", ""], Te = [], I = {}, L = "", P = 0, R = !1, Q = !1, fe = 0;
  for (Hn.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); d = Hn.exec(a); ) switch (d[3] = d[3].replace(/_.*$/, "")) {
    case "table":
    case "工作表":
      d[1] === "/" ? (T.e.c >= T.s.c && T.e.r >= T.s.r ? p["!ref"] = be(T) : p["!ref"] = "A1:A1", t.sheetRows > 0 && t.sheetRows <= T.e.r && (p["!fullref"] = p["!ref"], T.e.r = t.sheetRows - 1, p["!ref"] = be(T)), D.length && (p["!merges"] = D), ue.length && (p["!rows"] = ue), l.name = l.名称 || l.name, typeof JSON < "u" && JSON.stringify(l), x.push(l.name), h[l.name] = p, Q = !1) : d[0].charAt(d[0].length - 2) !== "/" && (l = ke(d[0], !1), E = O = -1, T.s.r = T.s.c = 1e7, T.e.r = T.e.c = 0, p = t.dense ? [] : {}, D = [], ue = [], Q = !0);
      break;
    case "table-row-group":
      d[1] === "/" ? --U : ++U;
      break;
    case "table-row":
    case "行":
      if (d[1] === "/") {
        E += W, W = 1;
        break;
      }
      if (u = ke(d[0], !1), u.行号 ? E = u.行号 - 1 : E == -1 && (E = 0), W = +u["number-rows-repeated"] || 1, W < 10) for (fe = 0; fe < W; ++fe) U > 0 && (ue[E + fe] = { level: U });
      O = -1;
      break;
    case "covered-table-cell":
      d[1] !== "/" && ++O, t.sheetStubs && (t.dense ? (p[E] || (p[E] = []), p[E][O] = { t: "z" }) : p[Ee({ r: E, c: O })] = { t: "z" }), S = "", N = [];
      break;
    case "table-cell":
    case "数据":
      if (d[0].charAt(d[0].length - 2) === "/")
        ++O, w = ke(d[0], !1), ee = parseInt(w["number-columns-repeated"] || "1", 10), m = {
          t: "z",
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, w.formula && t.cellFormula != !1 && (m.f = $f(We(w.formula))), (w.数据类型 || w["value-type"]) == "string" && (m.t = "s", m.v = We(w["string-value"] || ""), t.dense ? (p[E] || (p[E] = []), p[E][O] = m) : p[Ee({ r: E, c: O })] = m), O += ee - 1;
      else if (d[1] !== "/") {
        ++O, S = "", v = 0, N = [], ee = 1;
        var oe = W ? E + W - 1 : E;
        if (O > T.e.c && (T.e.c = O), O < T.s.c && (T.s.c = O), E < T.s.r && (T.s.r = E), oe > T.e.r && (T.e.r = oe), w = ke(d[0], !1), Te = [], I = {}, m = {
          t: w.数据类型 || w["value-type"],
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, t.cellFormula)
          if (w.formula && (w.formula = We(w.formula)), w["number-matrix-columns-spanned"] && w["number-matrix-rows-spanned"] && (B = parseInt(w["number-matrix-rows-spanned"], 10) || 0, Y = parseInt(w["number-matrix-columns-spanned"], 10) || 0, M = { s: { r: E, c: O }, e: { r: E + B - 1, c: O + Y - 1 } }, m.F = be(M), ae.push([M, m.F])), w.formula) m.f = $f(w.formula);
          else for (fe = 0; fe < ae.length; ++fe)
            E >= ae[fe][0].s.r && E <= ae[fe][0].e.r && O >= ae[fe][0].s.c && O <= ae[fe][0].e.c && (m.F = ae[fe][1]);
        switch ((w["number-columns-spanned"] || w["number-rows-spanned"]) && (B = parseInt(w["number-rows-spanned"], 10) || 0, Y = parseInt(w["number-columns-spanned"], 10) || 0, M = { s: { r: E, c: O }, e: { r: E + B - 1, c: O + Y - 1 } }, D.push(M)), w["number-columns-repeated"] && (ee = parseInt(w["number-columns-repeated"], 10)), m.t) {
          case "boolean":
            m.t = "b", m.v = et(w["boolean-value"]);
            break;
          case "float":
            m.t = "n", m.v = parseFloat(w.value);
            break;
          case "percentage":
            m.t = "n", m.v = parseFloat(w.value);
            break;
          case "currency":
            m.t = "n", m.v = parseFloat(w.value);
            break;
          case "date":
            m.t = "d", m.v = tt(w["date-value"]), t.cellDates || (m.t = "n", m.v = kt(m.v)), m.z = "m/d/yy";
            break;
          case "time":
            m.t = "n", m.v = oh(w["time-value"]) / 86400, t.cellDates && (m.t = "d", m.v = ji(m.v)), m.z = "HH:MM:SS";
            break;
          case "number":
            m.t = "n", m.v = parseFloat(w.数据数值);
            break;
          default:
            if (m.t === "string" || m.t === "text" || !m.t)
              m.t = "s", w["string-value"] != null && (S = We(w["string-value"]), N = []);
            else throw new Error("Unsupported value type " + m.t);
        }
      } else {
        if (R = !1, m.t === "s" && (m.v = S || "", N.length && (m.R = N), R = v == 0), H.Target && (m.l = H), Te.length > 0 && (m.c = Te, Te = []), S && t.cellText !== !1 && (m.w = S), R && (m.t = "z", delete m.v), (!R || t.sheetStubs) && !(t.sheetRows && t.sheetRows <= E))
          for (var ie = 0; ie < W; ++ie) {
            if (ee = parseInt(w["number-columns-repeated"] || "1", 10), t.dense)
              for (p[E + ie] || (p[E + ie] = []), p[E + ie][O] = ie == 0 ? m : rt(m); --ee > 0; ) p[E + ie][O + ee] = rt(m);
            else
              for (p[Ee({ r: E + ie, c: O })] = m; --ee > 0; ) p[Ee({ r: E + ie, c: O + ee })] = rt(m);
            T.e.c <= O && (T.e.c = O);
          }
        ee = parseInt(w["number-columns-repeated"] || "1", 10), O += ee - 1, ee = 0, m = {
          /*:: t:"", v:null, z:null, w:"",c:[]*/
        }, S = "", N = [];
      }
      H = {};
      break;
    case "document":
    case "document-content":
    case "电子表格文档":
    case "spreadsheet":
    case "主体":
    case "scripts":
    case "styles":
    case "font-face-decls":
    case "master-styles":
      if (d[1] === "/") {
        if ((i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
      } else d[0].charAt(d[0].length - 2) !== "/" && n.push([d[3], !0]);
      break;
    case "annotation":
      if (d[1] === "/") {
        if ((i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
        I.t = S, N.length && (I.R = N), I.a = L, Te.push(I);
      } else d[0].charAt(d[0].length - 2) !== "/" && n.push([d[3], !1]);
      L = "", P = 0, S = "", v = 0, N = [];
      break;
    case "creator":
      d[1] === "/" ? L = a.slice(P, d.index) : P = d.index + d[0].length;
      break;
    case "meta":
    case "元数据":
    case "settings":
    case "config-item-set":
    case "config-item-map-indexed":
    case "config-item-map-entry":
    case "config-item-map-named":
    case "shapes":
    case "frame":
    case "text-box":
    case "image":
    case "data-pilot-tables":
    case "list-style":
    case "form":
    case "dde-links":
    case "event-listeners":
    case "chart":
      if (d[1] === "/") {
        if ((i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
      } else d[0].charAt(d[0].length - 2) !== "/" && n.push([d[3], !1]);
      S = "", v = 0, N = [];
      break;
    case "scientific-number":
      break;
    case "currency-symbol":
      break;
    case "currency-style":
      break;
    case "number-style":
    case "percentage-style":
    case "date-style":
    case "time-style":
      if (d[1] === "/") {
        if (C[f.name] = o, (i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
      } else d[0].charAt(d[0].length - 2) !== "/" && (o = "", f = ke(d[0], !1), n.push([d[3], !0]));
      break;
    case "script":
      break;
    case "libraries":
      break;
    case "automatic-styles":
      break;
    case "default-style":
    case "page-layout":
      break;
    case "style":
      break;
    case "map":
      break;
    case "font-face":
      break;
    case "paragraph-properties":
      break;
    case "table-properties":
      break;
    case "table-column-properties":
      break;
    case "table-row-properties":
      break;
    case "table-cell-properties":
      break;
    case "number":
      switch (n[n.length - 1][0]) {
        case "time-style":
        case "date-style":
          s = ke(d[0], !1), o += Gf[d[3]][s.style === "long" ? 1 : 0];
          break;
      }
      break;
    case "fraction":
      break;
    case "day":
    case "month":
    case "year":
    case "era":
    case "day-of-week":
    case "week-of-year":
    case "quarter":
    case "hours":
    case "minutes":
    case "seconds":
    case "am-pm":
      switch (n[n.length - 1][0]) {
        case "time-style":
        case "date-style":
          s = ke(d[0], !1), o += Gf[d[3]][s.style === "long" ? 1 : 0];
          break;
      }
      break;
    case "boolean-style":
      break;
    case "boolean":
      break;
    case "text-style":
      break;
    case "text":
      if (d[0].slice(-2) === "/>") break;
      if (d[1] === "/") switch (n[n.length - 1][0]) {
        case "number-style":
        case "date-style":
        case "time-style":
          o += a.slice(c, d.index);
          break;
      }
      else c = d.index + d[0].length;
      break;
    case "named-range":
      s = ke(d[0], !1), ye = us(s["cell-range-address"]);
      var re = { Name: s.name, Ref: ye[0] + "!" + ye[1] };
      Q && (re.Sheet = x.length), Le.Names.push(re);
      break;
    case "text-content":
      break;
    case "text-properties":
      break;
    case "embedded-text":
      break;
    case "body":
    case "电子表格":
      break;
    case "forms":
      break;
    case "table-column":
      break;
    case "table-header-rows":
      break;
    case "table-rows":
      break;
    case "table-column-group":
      break;
    case "table-header-columns":
      break;
    case "table-columns":
      break;
    case "null-date":
      break;
    case "graphic-properties":
      break;
    case "calculation-settings":
      break;
    case "named-expressions":
      break;
    case "label-range":
      break;
    case "label-ranges":
      break;
    case "named-expression":
      break;
    case "sort":
      break;
    case "sort-by":
      break;
    case "sort-groups":
      break;
    case "tab":
      break;
    case "line-break":
      break;
    case "span":
      break;
    case "p":
    case "文本串":
      if (["master-styles"].indexOf(n[n.length - 1][0]) > -1) break;
      if (d[1] === "/" && (!w || !w["string-value"])) {
        var Ie = P_(a.slice(v, d.index));
        S = (S.length > 0 ? S + `
` : "") + Ie[0];
      } else
        ke(d[0], !1), v = d.index + d[0].length;
      break;
    case "s":
      break;
    case "database-range":
      if (d[1] === "/") break;
      try {
        ye = us(ke(d[0])["target-range-address"]), h[ye[0]]["!autofilter"] = { ref: ye[1] };
      } catch {
      }
      break;
    case "date":
      break;
    case "object":
      break;
    case "title":
    case "标题":
      break;
    case "desc":
      break;
    case "binary-data":
      break;
    case "table-source":
      break;
    case "scenario":
      break;
    case "iteration":
      break;
    case "content-validations":
      break;
    case "content-validation":
      break;
    case "help-message":
      break;
    case "error-message":
      break;
    case "database-ranges":
      break;
    case "filter":
      break;
    case "filter-and":
      break;
    case "filter-or":
      break;
    case "filter-condition":
      break;
    case "list-level-style-bullet":
      break;
    case "list-level-style-number":
      break;
    case "list-level-properties":
      break;
    case "sender-firstname":
    case "sender-lastname":
    case "sender-initials":
    case "sender-title":
    case "sender-position":
    case "sender-email":
    case "sender-phone-private":
    case "sender-fax":
    case "sender-company":
    case "sender-phone-work":
    case "sender-street":
    case "sender-city":
    case "sender-postal-code":
    case "sender-country":
    case "sender-state-or-province":
    case "author-name":
    case "author-initials":
    case "chapter":
    case "file-name":
    case "template-name":
    case "sheet-name":
      break;
    case "event-listener":
      break;
    case "initial-creator":
    case "creation-date":
    case "print-date":
    case "generator":
    case "document-statistic":
    case "user-defined":
    case "editing-duration":
    case "editing-cycles":
      break;
    case "config-item":
      break;
    case "page-number":
      break;
    case "page-count":
      break;
    case "time":
      break;
    case "cell-range-source":
      break;
    case "detective":
      break;
    case "operation":
      break;
    case "highlighted-range":
      break;
    case "data-pilot-table":
    case "source-cell-range":
    case "source-service":
    case "data-pilot-field":
    case "data-pilot-level":
    case "data-pilot-subtotals":
    case "data-pilot-subtotal":
    case "data-pilot-members":
    case "data-pilot-member":
    case "data-pilot-display-info":
    case "data-pilot-sort-info":
    case "data-pilot-layout-info":
    case "data-pilot-field-reference":
    case "data-pilot-groups":
    case "data-pilot-group":
    case "data-pilot-group-member":
      break;
    case "rect":
      break;
    case "dde-connection-decls":
    case "dde-connection-decl":
    case "dde-link":
    case "dde-source":
      break;
    case "properties":
      break;
    case "property":
      break;
    case "a":
      if (d[1] !== "/") {
        if (H = ke(d[0], !1), !H.href) break;
        H.Target = We(H.href), delete H.href, H.Target.charAt(0) == "#" && H.Target.indexOf(".") > -1 ? (ye = us(H.Target.slice(1)), H.Target = "#" + ye[0] + "!" + ye[1]) : H.Target.match(/^\.\.[\\\/]/) && (H.Target = H.Target.slice(3));
      }
      break;
    case "table-protection":
      break;
    case "data-pilot-grand-total":
      break;
    case "office-document-common-attrs":
      break;
    default:
      switch (d[2]) {
        case "dc:":
        case "calcext:":
        case "loext:":
        case "ooo:":
        case "chartooo:":
        case "draw:":
        case "style:":
        case "chart:":
        case "form:":
        case "uof:":
        case "表:":
        case "字:":
          break;
        default:
          if (t.WTF) throw new Error(d);
      }
  }
  var b = {
    Sheets: h,
    SheetNames: x,
    Workbook: Le
  };
  return t.bookSheets && delete /*::(*/
  b.Sheets, b;
}
function Xf(e, r) {
  r = r || {}, hr(e, "META-INF/manifest.xml") && o1(wt(e, "META-INF/manifest.xml"), r);
  var t = tr(e, "content.xml");
  if (!t) throw new Error("Missing content.xml in ODS / UOF file");
  var a = wl(Ke(t), r);
  return hr(e, "meta.xml") && (a.Props = cc(wt(e, "meta.xml"))), a;
}
function Yf(e, r) {
  return wl(e, r);
}
var R_ = /* @__PURE__ */ function() {
  var e = [
    "<office:master-styles>",
    '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
    "<style:header/>",
    '<style:header-left style:display="false"/>',
    "<style:footer/>",
    '<style:footer-left style:display="false"/>',
    "</style:master-page>",
    "</office:master-styles>"
  ].join(""), r = "<office:document-styles " + $n({
    "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
    "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
    "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
    "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
    "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
    "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
    "xmlns:xlink": "http://www.w3.org/1999/xlink",
    "xmlns:dc": "http://purl.org/dc/elements/1.1/",
    "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
    "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
    "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
    "office:version": "1.2"
  }) + ">" + e + "</office:document-styles>";
  return function() {
    return mt + r;
  };
}(), Kf = /* @__PURE__ */ function() {
  var e = function(i) {
    return Xe(i).replace(/  +/g, function(s) {
      return '<text:s text:c="' + s.length + '"/>';
    }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
  }, r = `          <table:table-cell />
`, t = `          <table:covered-table-cell/>
`, a = function(i, s, f) {
    var o = [];
    o.push('      <table:table table:name="' + Xe(s.SheetNames[f]) + `" table:style-name="ta1">
`);
    var c = 0, l = 0, u = Kt(i["!ref"] || "A1"), h = i["!merges"] || [], x = 0, p = Array.isArray(i);
    if (i["!cols"])
      for (l = 0; l <= u.e.c; ++l) o.push("        <table:table-column" + (i["!cols"][l] ? ' table:style-name="co' + i["!cols"][l].ods + '"' : "") + `></table:table-column>
`);
    var d = "", m = i["!rows"] || [];
    for (c = 0; c < u.s.r; ++c)
      d = m[c] ? ' table:style-name="ro' + m[c].ods + '"' : "", o.push("        <table:table-row" + d + `></table:table-row>
`);
    for (; c <= u.e.r; ++c) {
      for (d = m[c] ? ' table:style-name="ro' + m[c].ods + '"' : "", o.push("        <table:table-row" + d + `>
`), l = 0; l < u.s.c; ++l) o.push(r);
      for (; l <= u.e.c; ++l) {
        var w = !1, S = {}, v = "";
        for (x = 0; x != h.length; ++x)
          if (!(h[x].s.c > l) && !(h[x].s.r > c) && !(h[x].e.c < l) && !(h[x].e.r < c)) {
            (h[x].s.c != l || h[x].s.r != c) && (w = !0), S["table:number-columns-spanned"] = h[x].e.c - h[x].s.c + 1, S["table:number-rows-spanned"] = h[x].e.r - h[x].s.r + 1;
            break;
          }
        if (w) {
          o.push(t);
          continue;
        }
        var N = Ee({ r: c, c: l }), E = p ? (i[c] || [])[l] : i[N];
        if (E && E.f && (S["table:formula"] = Xe(r2(E.f)), E.F && E.F.slice(0, N.length) == N)) {
          var O = Kt(E.F);
          S["table:number-matrix-columns-spanned"] = O.e.c - O.s.c + 1, S["table:number-matrix-rows-spanned"] = O.e.r - O.s.r + 1;
        }
        if (!E) {
          o.push(r);
          continue;
        }
        switch (E.t) {
          case "b":
            v = E.v ? "TRUE" : "FALSE", S["office:value-type"] = "boolean", S["office:boolean-value"] = E.v ? "true" : "false";
            break;
          case "n":
            v = E.w || String(E.v || 0), S["office:value-type"] = "float", S["office:value"] = E.v || 0;
            break;
          case "s":
          case "str":
            v = E.v == null ? "" : E.v, S["office:value-type"] = "string";
            break;
          case "d":
            v = E.w || tt(E.v).toISOString(), S["office:value-type"] = "date", S["office:date-value"] = tt(E.v).toISOString(), S["table:style-name"] = "ce1";
            break;
          default:
            o.push(r);
            continue;
        }
        var T = e(v);
        if (E.l && E.l.Target) {
          var U = E.l.Target;
          U = U.charAt(0) == "#" ? "#" + a2(U.slice(1)) : U, U.charAt(0) != "#" && !U.match(/^\w+:/) && (U = "../" + U), T = ce("text:a", T, { "xlink:href": U.replace(/&/g, "&amp;") });
        }
        o.push("          " + ce("table:table-cell", ce("text:p", T, {}), S) + `
`);
      }
      o.push(`        </table:table-row>
`);
    }
    return o.push(`      </table:table>
`), o.join("");
  }, n = function(i, s) {
    i.push(` <office:automatic-styles>
`), i.push(`  <number:date-style style:name="N37" number:automatic-order="true">
`), i.push(`   <number:month number:style="long"/>
`), i.push(`   <number:text>/</number:text>
`), i.push(`   <number:day number:style="long"/>
`), i.push(`   <number:text>/</number:text>
`), i.push(`   <number:year/>
`), i.push(`  </number:date-style>
`);
    var f = 0;
    s.SheetNames.map(function(c) {
      return s.Sheets[c];
    }).forEach(function(c) {
      if (c && c["!cols"]) {
        for (var l = 0; l < c["!cols"].length; ++l) if (c["!cols"][l]) {
          var u = c["!cols"][l];
          if (u.width == null && u.wpx == null && u.wch == null) continue;
          sa(u), u.ods = f;
          var h = c["!cols"][l].wpx + "px";
          i.push('  <style:style style:name="co' + f + `" style:family="table-column">
`), i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + h + `"/>
`), i.push(`  </style:style>
`), ++f;
        }
      }
    });
    var o = 0;
    s.SheetNames.map(function(c) {
      return s.Sheets[c];
    }).forEach(function(c) {
      if (c && c["!rows"]) {
        for (var l = 0; l < c["!rows"].length; ++l) if (c["!rows"][l]) {
          c["!rows"][l].ods = o;
          var u = c["!rows"][l].hpx + "px";
          i.push('  <style:style style:name="ro' + o + `" style:family="table-row">
`), i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + u + `"/>
`), i.push(`  </style:style>
`), ++o;
        }
      }
    }), i.push(`  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">
`), i.push(`   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>
`), i.push(`  </style:style>
`), i.push(`  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>
`), i.push(` </office:automatic-styles>
`);
  };
  return function(s, f) {
    var o = [mt], c = $n({
      "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
      "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
      "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
      "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
      "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
      "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
      "xmlns:xlink": "http://www.w3.org/1999/xlink",
      "xmlns:dc": "http://purl.org/dc/elements/1.1/",
      "xmlns:meta": "urn:oasis:names:tc:opendocument:xmlns:meta:1.0",
      "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
      "xmlns:presentation": "urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
      "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
      "xmlns:chart": "urn:oasis:names:tc:opendocument:xmlns:chart:1.0",
      "xmlns:dr3d": "urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0",
      "xmlns:math": "http://www.w3.org/1998/Math/MathML",
      "xmlns:form": "urn:oasis:names:tc:opendocument:xmlns:form:1.0",
      "xmlns:script": "urn:oasis:names:tc:opendocument:xmlns:script:1.0",
      "xmlns:ooo": "http://openoffice.org/2004/office",
      "xmlns:ooow": "http://openoffice.org/2004/writer",
      "xmlns:oooc": "http://openoffice.org/2004/calc",
      "xmlns:dom": "http://www.w3.org/2001/xml-events",
      "xmlns:xforms": "http://www.w3.org/2002/xforms",
      "xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
      "xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
      "xmlns:sheet": "urn:oasis:names:tc:opendocument:sh33tjs:1.0",
      "xmlns:rpt": "http://openoffice.org/2005/report",
      "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
      "xmlns:xhtml": "http://www.w3.org/1999/xhtml",
      "xmlns:grddl": "http://www.w3.org/2003/g/data-view#",
      "xmlns:tableooo": "http://openoffice.org/2009/table",
      "xmlns:drawooo": "http://openoffice.org/2010/draw",
      "xmlns:calcext": "urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0",
      "xmlns:loext": "urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0",
      "xmlns:field": "urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0",
      "xmlns:formx": "urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0",
      "xmlns:css3t": "http://www.w3.org/TR/css3-text/",
      "office:version": "1.2"
    }), l = $n({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
    });
    f.bookType == "fods" ? (o.push("<office:document" + c + l + `>
`), o.push(oc().replace(/office:document-meta/g, "office:meta"))) : o.push("<office:document-content" + c + `>
`), n(o, s), o.push(`  <office:body>
`), o.push(`    <office:spreadsheet>
`);
    for (var u = 0; u != s.SheetNames.length; ++u) o.push(a(s.Sheets[s.SheetNames[u]], s, u));
    return o.push(`    </office:spreadsheet>
`), o.push(`  </office:body>
`), f.bookType == "fods" ? o.push("</office:document>") : o.push("</office:document-content>"), o.join("");
  };
}();
function _l(e, r) {
  if (r.bookType == "fods") return Kf(e, r);
  var t = js(), a = "", n = [], i = [];
  return a = "mimetype", Ce(t, a, "application/vnd.oasis.opendocument.spreadsheet"), a = "content.xml", Ce(t, a, Kf(e, r)), n.push([a, "text/xml"]), i.push([a, "ContentFile"]), a = "styles.xml", Ce(t, a, R_()), n.push([a, "text/xml"]), i.push([a, "StylesFile"]), a = "meta.xml", Ce(t, a, mt + oc(
    /*::wb, opts*/
  )), n.push([a, "text/xml"]), i.push([a, "MetadataFile"]), a = "manifest.rdf", Ce(t, a, u1(
    i
    /*, opts*/
  )), n.push([a, "application/rdf+xml"]), a = "META-INF/manifest.xml", Ce(t, a, c1(
    n
    /*, opts*/
  )), t;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function Na(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Ds(e) {
  return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : Ke(ua(e));
}
function L_(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : er(Nr(e));
}
function M_(e, r) {
  e:
    for (var t = 0; t <= e.length - r.length; ++t) {
      for (var a = 0; a < r.length; ++a)
        if (e[t + a] != r[a])
          continue e;
      return !0;
    }
  return !1;
}
function oa(e) {
  var r = e.reduce(function(n, i) {
    return n + i.length;
  }, 0), t = new Uint8Array(r), a = 0;
  return e.forEach(function(n) {
    t.set(n, a), a += n.length;
  }), t;
}
function Jf(e) {
  return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function U_(e, r) {
  for (var t = (e[r + 15] & 127) << 7 | e[r + 14] >> 1, a = e[r + 14] & 1, n = r + 13; n >= r; --n)
    a = a * 256 + e[n];
  return (e[r + 15] & 128 ? -a : a) * Math.pow(10, t - 6176);
}
function W_(e, r, t) {
  var a = Math.floor(t == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(t))) + 6176 - 20, n = t / Math.pow(10, a - 6176);
  e[r + 15] |= a >> 7, e[r + 14] |= (a & 127) << 1;
  for (var i = 0; n >= 1; ++i, n /= 256)
    e[r + i] = n & 255;
  e[r + 15] |= t >= 0 ? 0 : 128;
}
function Kn(e, r) {
  var t = r ? r[0] : 0, a = e[t] & 127;
  e:
    if (e[t++] >= 128 && (a |= (e[t] & 127) << 7, e[t++] < 128 || (a |= (e[t] & 127) << 14, e[t++] < 128) || (a |= (e[t] & 127) << 21, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 28), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 35), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 42), ++t, e[t++] < 128)))
      break e;
  return r && (r[0] = t), a;
}
function je(e) {
  var r = new Uint8Array(7);
  r[0] = e & 127;
  var t = 1;
  e:
    if (e > 127) {
      if (r[t - 1] |= 128, r[t] = e >> 7 & 127, ++t, e <= 16383 || (r[t - 1] |= 128, r[t] = e >> 14 & 127, ++t, e <= 2097151) || (r[t - 1] |= 128, r[t] = e >> 21 & 127, ++t, e <= 268435455) || (r[t - 1] |= 128, r[t] = e / 256 >>> 21 & 127, ++t, e <= 34359738367) || (r[t - 1] |= 128, r[t] = e / 65536 >>> 21 & 127, ++t, e <= 4398046511103))
        break e;
      r[t - 1] |= 128, r[t] = e / 16777216 >>> 21 & 127, ++t;
    }
  return r.slice(0, t);
}
function ct(e) {
  var r = 0, t = e[r] & 127;
  e:
    if (e[r++] >= 128) {
      if (t |= (e[r] & 127) << 7, e[r++] < 128 || (t |= (e[r] & 127) << 14, e[r++] < 128) || (t |= (e[r] & 127) << 21, e[r++] < 128))
        break e;
      t |= (e[r] & 127) << 28;
    }
  return t;
}
function Ve(e) {
  for (var r = [], t = [0]; t[0] < e.length; ) {
    var a = t[0], n = Kn(e, t), i = n & 7;
    n = Math.floor(n / 8);
    var s = 0, f;
    if (n == 0)
      break;
    switch (i) {
      case 0:
        {
          for (var o = t[0]; e[t[0]++] >= 128; )
            ;
          f = e.slice(o, t[0]);
        }
        break;
      case 5:
        s = 4, f = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 1:
        s = 8, f = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 2:
        s = Kn(e, t), f = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 3:
      case 4:
      default:
        throw new Error("PB Type ".concat(i, " for Field ").concat(n, " at offset ").concat(a));
    }
    var c = { data: f, type: i };
    r[n] == null ? r[n] = [c] : r[n].push(c);
  }
  return r;
}
function bt(e) {
  var r = [];
  return e.forEach(function(t, a) {
    t.forEach(function(n) {
      n.data && (r.push(je(a * 8 + n.type)), n.type == 2 && r.push(je(n.data.length)), r.push(n.data));
    });
  }), oa(r);
}
function v0(e, r) {
  return (e == null ? void 0 : e.map(function(t) {
    return r(t.data);
  })) || [];
}
function cr(e) {
  for (var r, t = [], a = [0]; a[0] < e.length; ) {
    var n = Kn(e, a), i = Ve(e.slice(a[0], a[0] + n));
    a[0] += n;
    var s = {
      id: ct(i[1][0].data),
      messages: []
    };
    i[2].forEach(function(f) {
      var o = Ve(f.data), c = ct(o[3][0].data);
      s.messages.push({
        meta: o,
        data: e.slice(a[0], a[0] + c)
      }), a[0] += c;
    }), (r = i[3]) != null && r[0] && (s.merge = ct(i[3][0].data) >>> 0 > 0), t.push(s);
  }
  return t;
}
function $a(e) {
  var r = [];
  return e.forEach(function(t) {
    var a = [];
    a[1] = [{ data: je(t.id), type: 0 }], a[2] = [], t.merge != null && (a[3] = [{ data: je(+!!t.merge), type: 0 }]);
    var n = [];
    t.messages.forEach(function(s) {
      n.push(s.data), s.meta[3] = [{ type: 0, data: je(s.data.length) }], a[2].push({ data: bt(s.meta), type: 2 });
    });
    var i = bt(a);
    r.push(je(i.length)), r.push(i), n.forEach(function(s) {
      return r.push(s);
    });
  }), oa(r);
}
function $_(e, r) {
  if (e != 0)
    throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var t = [0], a = Kn(r, t), n = []; t[0] < r.length; ) {
    var i = r[t[0]] & 3;
    if (i == 0) {
      var s = r[t[0]++] >> 2;
      if (s < 60)
        ++s;
      else {
        var f = s - 59;
        s = r[t[0]], f > 1 && (s |= r[t[0] + 1] << 8), f > 2 && (s |= r[t[0] + 2] << 16), f > 3 && (s |= r[t[0] + 3] << 24), s >>>= 0, s++, t[0] += f;
      }
      n.push(r.slice(t[0], t[0] + s)), t[0] += s;
      continue;
    } else {
      var o = 0, c = 0;
      if (i == 1 ? (c = (r[t[0]] >> 2 & 7) + 4, o = (r[t[0]++] & 224) << 3, o |= r[t[0]++]) : (c = (r[t[0]++] >> 2) + 1, i == 2 ? (o = r[t[0]] | r[t[0] + 1] << 8, t[0] += 2) : (o = (r[t[0]] | r[t[0] + 1] << 8 | r[t[0] + 2] << 16 | r[t[0] + 3] << 24) >>> 0, t[0] += 4)), n = [oa(n)], o == 0)
        throw new Error("Invalid offset 0");
      if (o > n[0].length)
        throw new Error("Invalid offset beyond length");
      if (c >= o)
        for (n.push(n[0].slice(-o)), c -= o; c >= n[n.length - 1].length; )
          n.push(n[n.length - 1]), c -= n[n.length - 1].length;
      n.push(n[0].slice(-o, -o + c));
    }
  }
  var l = oa(n);
  if (l.length != a)
    throw new Error("Unexpected length: ".concat(l.length, " != ").concat(a));
  return l;
}
function lr(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = e[t++], n = e[t] | e[t + 1] << 8 | e[t + 2] << 16;
    t += 3, r.push($_(a, e.slice(t, t + n))), t += n;
  }
  if (t !== e.length)
    throw new Error("data is not a valid framed stream!");
  return oa(r);
}
function Ha(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = Math.min(e.length - t, 268435455), n = new Uint8Array(4);
    r.push(n);
    var i = je(a), s = i.length;
    r.push(i), a <= 60 ? (s++, r.push(new Uint8Array([a - 1 << 2]))) : a <= 256 ? (s += 2, r.push(new Uint8Array([240, a - 1 & 255]))) : a <= 65536 ? (s += 3, r.push(new Uint8Array([244, a - 1 & 255, a - 1 >> 8 & 255]))) : a <= 16777216 ? (s += 4, r.push(new Uint8Array([248, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255]))) : a <= 4294967296 && (s += 5, r.push(new Uint8Array([252, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255, a - 1 >>> 24 & 255]))), r.push(e.slice(t, t + a)), s += a, n[0] = 0, n[1] = s & 255, n[2] = s >> 8 & 255, n[3] = s >> 16 & 255, t += a;
  }
  return oa(r);
}
function H_(e, r, t, a) {
  var n = Na(e), i = n.getUint32(4, !0), s = (a > 1 ? 12 : 8) + Jf(i & (a > 1 ? 3470 : 398)) * 4, f = -1, o = -1, c = NaN, l = new Date(2001, 0, 1);
  i & 512 && (f = n.getUint32(s, !0), s += 4), s += Jf(i & (a > 1 ? 12288 : 4096)) * 4, i & 16 && (o = n.getUint32(s, !0), s += 4), i & 32 && (c = n.getFloat64(s, !0), s += 8), i & 64 && (l.setTime(l.getTime() + n.getFloat64(s, !0) * 1e3), s += 8);
  var u;
  switch (e[2]) {
    case 0:
      break;
    case 2:
      u = { t: "n", v: c };
      break;
    case 3:
      u = { t: "s", v: r[o] };
      break;
    case 5:
      u = { t: "d", v: l };
      break;
    case 6:
      u = { t: "b", v: c > 0 };
      break;
    case 7:
      u = { t: "n", v: c / 86400 };
      break;
    case 8:
      u = { t: "e", v: 0 };
      break;
    case 9:
      if (f > -1)
        u = { t: "s", v: t[f] };
      else if (o > -1)
        u = { t: "s", v: r[o] };
      else if (!isNaN(c))
        u = { t: "n", v: c };
      else
        throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
  }
  return u;
}
function V_(e, r, t) {
  var a = Na(e), n = a.getUint32(8, !0), i = 12, s = -1, f = -1, o = NaN, c = NaN, l = new Date(2001, 0, 1);
  n & 1 && (o = U_(e, i), i += 16), n & 2 && (c = a.getFloat64(i, !0), i += 8), n & 4 && (l.setTime(l.getTime() + a.getFloat64(i, !0) * 1e3), i += 8), n & 8 && (f = a.getUint32(i, !0), i += 4), n & 16 && (s = a.getUint32(i, !0), i += 4);
  var u;
  switch (e[1]) {
    case 0:
      break;
    case 2:
      u = { t: "n", v: o };
      break;
    case 3:
      u = { t: "s", v: r[f] };
      break;
    case 5:
      u = { t: "d", v: l };
      break;
    case 6:
      u = { t: "b", v: c > 0 };
      break;
    case 7:
      u = { t: "n", v: c / 86400 };
      break;
    case 8:
      u = { t: "e", v: 0 };
      break;
    case 9:
      if (s > -1)
        u = { t: "s", v: t[s] };
      else
        throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
      break;
    case 10:
      u = { t: "n", v: o };
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
  }
  return u;
}
function ds(e, r) {
  var t = new Uint8Array(32), a = Na(t), n = 12, i = 0;
  switch (t[0] = 5, e.t) {
    case "n":
      t[1] = 2, W_(t, n, e.v), i |= 1, n += 16;
      break;
    case "b":
      t[1] = 6, a.setFloat64(n, e.v ? 1 : 0, !0), i |= 2, n += 8;
      break;
    case "s":
      if (r.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      t[1] = 3, a.setUint32(n, r.indexOf(e.v), !0), i |= 8, n += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return a.setUint32(8, i, !0), t.slice(0, n);
}
function xs(e, r) {
  var t = new Uint8Array(32), a = Na(t), n = 12, i = 0;
  switch (t[0] = 3, e.t) {
    case "n":
      t[2] = 2, a.setFloat64(n, e.v, !0), i |= 32, n += 8;
      break;
    case "b":
      t[2] = 6, a.setFloat64(n, e.v ? 1 : 0, !0), i |= 32, n += 8;
      break;
    case "s":
      if (r.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      t[2] = 3, a.setUint32(n, r.indexOf(e.v), !0), i |= 16, n += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return a.setUint32(4, i, !0), t.slice(0, n);
}
function z_(e, r, t) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return H_(e, r, t, e[0]);
    case 5:
      return V_(e, r, t);
    default:
      throw new Error("Unsupported payload version ".concat(e[0]));
  }
}
function Dt(e) {
  var r = Ve(e);
  return Kn(r[1][0].data);
}
function Zf(e, r) {
  var t = Ve(r.data), a = ct(t[1][0].data), n = t[3], i = [];
  return (n || []).forEach(function(s) {
    var f = Ve(s.data), o = ct(f[1][0].data) >>> 0;
    switch (a) {
      case 1:
        i[o] = Ds(f[3][0].data);
        break;
      case 8:
        {
          var c = e[Dt(f[9][0].data)][0], l = Ve(c.data), u = e[Dt(l[1][0].data)][0], h = ct(u.meta[1][0].data);
          if (h != 2001)
            throw new Error("2000 unexpected reference to ".concat(h));
          var x = Ve(u.data);
          i[o] = x[3].map(function(p) {
            return Ds(p.data);
          }).join("");
        }
        break;
    }
  }), i;
}
function j_(e, r) {
  var t, a, n, i, s, f, o, c, l, u, h, x, p, d, m = Ve(e), w = ct(m[1][0].data) >>> 0, S = ct(m[2][0].data) >>> 0, v = ((a = (t = m[8]) == null ? void 0 : t[0]) == null ? void 0 : a.data) && ct(m[8][0].data) > 0 || !1, N, E;
  if ((i = (n = m[7]) == null ? void 0 : n[0]) != null && i.data && r != 0)
    N = (f = (s = m[7]) == null ? void 0 : s[0]) == null ? void 0 : f.data, E = (c = (o = m[6]) == null ? void 0 : o[0]) == null ? void 0 : c.data;
  else if ((u = (l = m[4]) == null ? void 0 : l[0]) != null && u.data && r != 1)
    N = (x = (h = m[4]) == null ? void 0 : h[0]) == null ? void 0 : x.data, E = (d = (p = m[3]) == null ? void 0 : p[0]) == null ? void 0 : d.data;
  else
    throw "NUMBERS Tile missing ".concat(r, " cell storage");
  for (var O = v ? 4 : 1, T = Na(N), U = [], C = 0; C < N.length / 2; ++C) {
    var D = T.getUint16(C * 2, !0);
    D < 65535 && U.push([C, D]);
  }
  if (U.length != S)
    throw "Expected ".concat(S, " cells, found ").concat(U.length);
  var M = [];
  for (C = 0; C < U.length - 1; ++C)
    M[U[C][0]] = E.subarray(U[C][1] * O, U[C + 1][1] * O);
  return U.length >= 1 && (M[U[U.length - 1][0]] = E.subarray(U[U.length - 1][1] * O)), { R: w, cells: M };
}
function G_(e, r) {
  var t, a = Ve(r.data), n = (t = a == null ? void 0 : a[7]) != null && t[0] ? ct(a[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, i = v0(a[5], function(s) {
    return j_(s, n);
  });
  return {
    nrows: ct(a[4][0].data) >>> 0,
    data: i.reduce(function(s, f) {
      return s[f.R] || (s[f.R] = []), f.cells.forEach(function(o, c) {
        if (s[f.R][c])
          throw new Error("Duplicate cell r=".concat(f.R, " c=").concat(c));
        s[f.R][c] = o;
      }), s;
    }, [])
  };
}
function X_(e, r, t) {
  var a, n = Ve(r.data), i = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
  if (i.e.r = (ct(n[6][0].data) >>> 0) - 1, i.e.r < 0)
    throw new Error("Invalid row varint ".concat(n[6][0].data));
  if (i.e.c = (ct(n[7][0].data) >>> 0) - 1, i.e.c < 0)
    throw new Error("Invalid col varint ".concat(n[7][0].data));
  t["!ref"] = be(i);
  var s = Ve(n[4][0].data), f = Zf(e, e[Dt(s[4][0].data)][0]), o = (a = s[17]) != null && a[0] ? Zf(e, e[Dt(s[17][0].data)][0]) : [], c = Ve(s[3][0].data), l = 0;
  c[1].forEach(function(u) {
    var h = Ve(u.data), x = e[Dt(h[2][0].data)][0], p = ct(x.meta[1][0].data);
    if (p != 6002)
      throw new Error("6001 unexpected reference to ".concat(p));
    var d = G_(e, x);
    d.data.forEach(function(m, w) {
      m.forEach(function(S, v) {
        var N = Ee({ r: l + w, c: v }), E = z_(S, f, o);
        E && (t[N] = E);
      });
    }), l += d.nrows;
  });
}
function Y_(e, r) {
  var t = Ve(r.data), a = { "!ref": "A1" }, n = e[Dt(t[2][0].data)], i = ct(n[0].meta[1][0].data);
  if (i != 6001)
    throw new Error("6000 unexpected reference to ".concat(i));
  return X_(e, n[0], a), a;
}
function K_(e, r) {
  var t, a = Ve(r.data), n = {
    name: (t = a[1]) != null && t[0] ? Ds(a[1][0].data) : "",
    sheets: []
  }, i = v0(a[2], Dt);
  return i.forEach(function(s) {
    e[s].forEach(function(f) {
      var o = ct(f.meta[1][0].data);
      o == 6e3 && n.sheets.push(Y_(e, f));
    });
  }), n;
}
function J_(e, r) {
  var t = E0(), a = Ve(r.data), n = v0(a[1], Dt);
  if (n.forEach(function(i) {
    e[i].forEach(function(s) {
      var f = ct(s.meta[1][0].data);
      if (f == 2) {
        var o = K_(e, s);
        o.sheets.forEach(function(c, l) {
          k0(t, c, l == 0 ? o.name : o.name + "_" + l, !0);
        });
      }
    });
  }), t.SheetNames.length == 0)
    throw new Error("Empty NUMBERS file");
  return t;
}
function ps(e) {
  var r, t, a, n, i = {}, s = [];
  if (e.FullPaths.forEach(function(o) {
    if (o.match(/\.iwpv2/))
      throw new Error("Unsupported password protection");
  }), e.FileIndex.forEach(function(o) {
    if (o.name.match(/\.iwa$/)) {
      var c;
      try {
        c = lr(o.content);
      } catch (u) {
        return console.log("?? " + o.content.length + " " + (u.message || u));
      }
      var l;
      try {
        l = cr(c);
      } catch (u) {
        return console.log("## " + (u.message || u));
      }
      l.forEach(function(u) {
        i[u.id] = u.messages, s.push(u.id);
      });
    }
  }), !s.length)
    throw new Error("File has no messages");
  var f = ((n = (a = (t = (r = i == null ? void 0 : i[1]) == null ? void 0 : r[0]) == null ? void 0 : t.meta) == null ? void 0 : a[1]) == null ? void 0 : n[0].data) && ct(i[1][0].meta[1][0].data) == 1 && i[1][0];
  if (f || s.forEach(function(o) {
    i[o].forEach(function(c) {
      var l = ct(c.meta[1][0].data) >>> 0;
      if (l == 1)
        if (!f)
          f = c;
        else
          throw new Error("Document has multiple roots");
    });
  }), !f)
    throw new Error("Cannot find Document root");
  return J_(i, f);
}
function Z_(e, r, t) {
  var a, n, i, s;
  if (!((a = e[6]) != null && a[0]) || !((n = e[7]) != null && n[0]))
    throw "Mutation only works on post-BNC storages!";
  var f = ((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) && ct(e[8][0].data) > 0 || !1;
  if (f)
    throw "Math only works with normal offsets";
  for (var o = 0, c = Na(e[7][0].data), l = 0, u = [], h = Na(e[4][0].data), x = 0, p = [], d = 0; d < r.length; ++d) {
    if (r[d] == null) {
      c.setUint16(d * 2, 65535, !0), h.setUint16(d * 2, 65535);
      continue;
    }
    c.setUint16(d * 2, l, !0), h.setUint16(d * 2, x, !0);
    var m, w;
    switch (typeof r[d]) {
      case "string":
        m = ds({ t: "s", v: r[d] }, t), w = xs({ t: "s", v: r[d] }, t);
        break;
      case "number":
        m = ds({ t: "n", v: r[d] }, t), w = xs({ t: "n", v: r[d] }, t);
        break;
      case "boolean":
        m = ds({ t: "b", v: r[d] }, t), w = xs({ t: "b", v: r[d] }, t);
        break;
      default:
        throw new Error("Unsupported value " + r[d]);
    }
    u.push(m), l += m.length, p.push(w), x += w.length, ++o;
  }
  for (e[2][0].data = je(o); d < e[7][0].data.length / 2; ++d)
    c.setUint16(d * 2, 65535, !0), h.setUint16(d * 2, 65535, !0);
  return e[6][0].data = oa(u), e[3][0].data = oa(p), o;
}
function q_(e, r) {
  if (!r || !r.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var t = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
  var a = Kt(t["!ref"]);
  a.s.r = a.s.c = 0;
  var n = !1;
  a.e.c > 9 && (n = !0, a.e.c = 9), a.e.r > 49 && (n = !0, a.e.r = 49), n && console.error("The Numbers writer is currently limited to ".concat(be(a)));
  var i = Li(t, { range: a, header: 1 }), s = ["~Sh33tJ5~"];
  i.forEach(function(L) {
    return L.forEach(function(P) {
      typeof P == "string" && s.push(P);
    });
  });
  var f = {}, o = [], c = we.read(r.numbers, { type: "base64" });
  c.FileIndex.map(function(L, P) {
    return [L, c.FullPaths[P]];
  }).forEach(function(L) {
    var P = L[0], R = L[1];
    if (P.type == 2 && P.name.match(/\.iwa/)) {
      var Q = P.content, fe = lr(Q), oe = cr(fe);
      oe.forEach(function(ie) {
        o.push(ie.id), f[ie.id] = { deps: [], location: R, type: ct(ie.messages[0].meta[1][0].data) };
      });
    }
  }), o.sort(function(L, P) {
    return L - P;
  });
  var l = o.filter(function(L) {
    return L > 1;
  }).map(function(L) {
    return [L, je(L)];
  });
  c.FileIndex.map(function(L, P) {
    return [L, c.FullPaths[P]];
  }).forEach(function(L) {
    var P = L[0];
    if (L[1], !!P.name.match(/\.iwa/)) {
      var R = cr(lr(P.content));
      R.forEach(function(Q) {
        Q.messages.forEach(function(fe) {
          l.forEach(function(oe) {
            Q.messages.some(function(ie) {
              return ct(ie.meta[1][0].data) != 11006 && M_(ie.data, oe[1]);
            }) && f[oe[0]].deps.push(Q.id);
          });
        });
      });
    }
  });
  for (var u = we.find(c, f[1].location), h = cr(lr(u.content)), x, p = 0; p < h.length; ++p) {
    var d = h[p];
    d.id == 1 && (x = d);
  }
  var m = Dt(Ve(x.messages[0].data)[1][0].data);
  for (u = we.find(c, f[m].location), h = cr(lr(u.content)), p = 0; p < h.length; ++p)
    d = h[p], d.id == m && (x = d);
  for (m = Dt(Ve(x.messages[0].data)[2][0].data), u = we.find(c, f[m].location), h = cr(lr(u.content)), p = 0; p < h.length; ++p)
    d = h[p], d.id == m && (x = d);
  for (m = Dt(Ve(x.messages[0].data)[2][0].data), u = we.find(c, f[m].location), h = cr(lr(u.content)), p = 0; p < h.length; ++p)
    d = h[p], d.id == m && (x = d);
  var w = Ve(x.messages[0].data);
  {
    w[6][0].data = je(a.e.r + 1), w[7][0].data = je(a.e.c + 1);
    var S = Dt(w[46][0].data), v = we.find(c, f[S].location), N = cr(lr(v.content));
    {
      for (var E = 0; E < N.length && N[E].id != S; ++E)
        ;
      if (N[E].id != S)
        throw "Bad ColumnRowUIDMapArchive";
      var O = Ve(N[E].messages[0].data);
      O[1] = [], O[2] = [], O[3] = [];
      for (var T = 0; T <= a.e.c; ++T) {
        var U = [];
        U[1] = U[2] = [{ type: 0, data: je(T + 420690) }], O[1].push({ type: 2, data: bt(U) }), O[2].push({ type: 0, data: je(T) }), O[3].push({ type: 0, data: je(T) });
      }
      O[4] = [], O[5] = [], O[6] = [];
      for (var C = 0; C <= a.e.r; ++C)
        U = [], U[1] = U[2] = [{ type: 0, data: je(C + 726270) }], O[4].push({ type: 2, data: bt(U) }), O[5].push({ type: 0, data: je(C) }), O[6].push({ type: 0, data: je(C) });
      N[E].messages[0].data = bt(O);
    }
    v.content = Ha($a(N)), v.size = v.content.length, delete w[46];
    var D = Ve(w[4][0].data);
    {
      D[7][0].data = je(a.e.r + 1);
      var M = Ve(D[1][0].data), B = Dt(M[2][0].data);
      v = we.find(c, f[B].location), N = cr(lr(v.content));
      {
        if (N[0].id != B)
          throw "Bad HeaderStorageBucket";
        var Y = Ve(N[0].messages[0].data);
        for (C = 0; C < i.length; ++C) {
          var ue = Ve(Y[2][0].data);
          ue[1][0].data = je(C), ue[4][0].data = je(i[C].length), Y[2][C] = { type: Y[2][0].type, data: bt(ue) };
        }
        N[0].messages[0].data = bt(Y);
      }
      v.content = Ha($a(N)), v.size = v.content.length;
      var W = Dt(D[2][0].data);
      v = we.find(c, f[W].location), N = cr(lr(v.content));
      {
        if (N[0].id != W)
          throw "Bad HeaderStorageBucket";
        for (Y = Ve(N[0].messages[0].data), T = 0; T <= a.e.c; ++T)
          ue = Ve(Y[2][0].data), ue[1][0].data = je(T), ue[4][0].data = je(a.e.r + 1), Y[2][T] = { type: Y[2][0].type, data: bt(ue) };
        N[0].messages[0].data = bt(Y);
      }
      v.content = Ha($a(N)), v.size = v.content.length;
      var ee = Dt(D[4][0].data);
      (function() {
        for (var L = we.find(c, f[ee].location), P = cr(lr(L.content)), R, Q = 0; Q < P.length; ++Q) {
          var fe = P[Q];
          fe.id == ee && (R = fe);
        }
        var oe = Ve(R.messages[0].data);
        {
          oe[3] = [];
          var ie = [];
          s.forEach(function(b, Qe) {
            ie[1] = [{ type: 0, data: je(Qe) }], ie[2] = [{ type: 0, data: je(1) }], ie[3] = [{ type: 2, data: L_(b) }], oe[3].push({ type: 2, data: bt(ie) });
          });
        }
        R.messages[0].data = bt(oe);
        var re = $a(P), Ie = Ha(re);
        L.content = Ie, L.size = L.content.length;
      })();
      var ae = Ve(D[3][0].data);
      {
        var Le = ae[1][0];
        delete ae[2];
        var H = Ve(Le.data);
        {
          var ye = Dt(H[2][0].data);
          (function() {
            for (var L = we.find(c, f[ye].location), P = cr(lr(L.content)), R, Q = 0; Q < P.length; ++Q) {
              var fe = P[Q];
              fe.id == ye && (R = fe);
            }
            var oe = Ve(R.messages[0].data);
            {
              delete oe[6], delete ae[7];
              var ie = new Uint8Array(oe[5][0].data);
              oe[5] = [];
              for (var re = 0, Ie = 0; Ie <= a.e.r; ++Ie) {
                var b = Ve(ie);
                re += Z_(b, i[Ie], s), b[1][0].data = je(Ie), oe[5].push({ data: bt(b), type: 2 });
              }
              oe[1] = [{ type: 0, data: je(a.e.c + 1) }], oe[2] = [{ type: 0, data: je(a.e.r + 1) }], oe[3] = [{ type: 0, data: je(re) }], oe[4] = [{ type: 0, data: je(a.e.r + 1) }];
            }
            R.messages[0].data = bt(oe);
            var Qe = $a(P), Me = Ha(Qe);
            L.content = Me, L.size = L.content.length;
          })();
        }
        Le.data = bt(H);
      }
      D[3][0].data = bt(ae);
    }
    w[4][0].data = bt(D);
  }
  x.messages[0].data = bt(w);
  var Te = $a(h), I = Ha(Te);
  return u.content = I, u.size = u.content.length, c;
}
function yl(e) {
  return function(t) {
    for (var a = 0; a != e.length; ++a) {
      var n = e[a];
      t[n[0]] === void 0 && (t[n[0]] = n[1]), n[2] === "n" && (t[n[0]] = Number(t[n[0]]));
    }
  };
}
function w0(e) {
  yl([
    ["cellNF", !1],
    /* emit cell number format string as .z */
    ["cellHTML", !0],
    /* emit html string as .h */
    ["cellFormula", !0],
    /* emit formulae as .f */
    ["cellStyles", !1],
    /* emits style/theme as .s */
    ["cellText", !0],
    /* emit formatted text as .w */
    ["cellDates", !1],
    /* emit date cells with type `d` */
    ["sheetStubs", !1],
    /* emit empty cells */
    ["sheetRows", 0, "n"],
    /* read n rows (0 = read all rows) */
    ["bookDeps", !1],
    /* parse calculation chains */
    ["bookSheets", !1],
    /* only try to get sheet names (no Sheets) */
    ["bookProps", !1],
    /* only try to get properties (no Sheets) */
    ["bookFiles", !1],
    /* include raw file structure (keys, files, cfb) */
    ["bookVBA", !1],
    /* include vba raw data (vbaraw) */
    ["password", ""],
    /* password */
    ["WTF", !1]
    /* WTF mode (throws errors) */
  ])(e);
}
function _0(e) {
  yl([
    ["cellDates", !1],
    /* write date cells with type `d` */
    ["bookSST", !1],
    /* Generate Shared String Table */
    ["bookType", "xlsx"],
    /* Type of workbook (xlsx/m/b) */
    ["compression", !1],
    /* Use file compression */
    ["WTF", !1]
    /* WTF mode (throws errors) */
  ])(e);
}
function Q_(e) {
  return Pe.WS.indexOf(e) > -1 ? "sheet" : e == Pe.CS ? "chart" : e == Pe.DS ? "dialog" : e == Pe.MS ? "macro" : e && e.length ? e : "sheet";
}
function ey(e, r) {
  if (!e) return 0;
  try {
    e = r.map(function(a) {
      return a.id || (a.id = a.strRelID), [a.name, e["!id"][a.id].Target, Q_(e["!id"][a.id].Type)];
    });
  } catch {
    return null;
  }
  return !e || e.length === 0 ? null : e;
}
function ty(e, r, t, a, n, i, s, f, o, c, l, u) {
  try {
    i[a] = On(tr(e, t, !0), r);
    var h = wt(e, r), x;
    switch (f) {
      case "sheet":
        x = Ew(h, r, n, o, i[a], c, l, u);
        break;
      case "chart":
        if (x = kw(h, r, n, o, i[a], c, l, u), !x || !x["!drawel"]) break;
        var p = An(x["!drawel"].Target, r), d = Vn(p), m = lm(tr(e, p, !0), On(tr(e, d, !0), p)), w = An(m, p), S = Vn(w);
        x = Zv(tr(e, w, !0), w, o, On(tr(e, S, !0), w), c, x);
        break;
      case "macro":
        x = Tw(h, r, n, o, i[a], c, l, u);
        break;
      case "dialog":
        x = Aw(h, r, n, o, i[a], c, l, u);
        break;
      default:
        throw new Error("Unrecognized sheet type " + f);
    }
    s[a] = x;
    var v = [];
    i && i[a] && lt(i[a]).forEach(function(N) {
      var E = "";
      if (i[a][N].Type == Pe.CMNT) {
        E = An(i[a][N].Target, r);
        var O = Iw(wt(e, E, !0), E, o);
        if (!O || !O.length) return;
        Rf(x, O, !1);
      }
      i[a][N].Type == Pe.TCMNT && (E = An(i[a][N].Target, r), v = v.concat(hm(wt(e, E, !0), o)));
    }), v && v.length && Rf(x, v, !0, o.people || []);
  } catch (N) {
    if (o.WTF) throw N;
  }
}
function fr(e) {
  return e.charAt(0) == "/" ? e.slice(1) : e;
}
function ry(e, r) {
  if (on(), r = r || {}, w0(r), hr(e, "META-INF/manifest.xml") || hr(e, "objectdata.xml")) return Xf(e, r);
  if (hr(e, "Index/Document.iwa")) {
    if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
    if (typeof ps < "u") {
      if (e.FileIndex) return ps(e);
      var t = we.utils.cfb_new();
      return rf(e).forEach(function(ue) {
        Ce(t, ue, dh(e, ue));
      }), ps(t);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!hr(e, "[Content_Types].xml"))
    throw hr(e, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : hr(e, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
  var a = rf(e), n = s1(tr(e, "[Content_Types].xml")), i = !1, s, f;
  if (n.workbooks.length === 0 && (f = "xl/workbook.xml", wt(e, f, !0) && n.workbooks.push(f)), n.workbooks.length === 0) {
    if (f = "xl/workbook.bin", !wt(e, f, !0)) throw new Error("Could not find workbook");
    n.workbooks.push(f), i = !0;
  }
  n.workbooks[0].slice(-3) == "bin" && (i = !0);
  var o = {}, c = {};
  if (!r.bookSheets && !r.bookProps) {
    if (Nn = [], n.sst) try {
      Nn = Cw(wt(e, fr(n.sst)), n.sst, r);
    } catch (ue) {
      if (r.WTF) throw ue;
    }
    r.cellStyles && n.themes.length && (o = bw(tr(e, n.themes[0].replace(/^\//, ""), !0) || "", n.themes[0], r)), n.style && (c = Fw(wt(e, fr(n.style)), n.style, o, r));
  }
  n.links.map(function(ue) {
    try {
      var W = On(tr(e, Vn(fr(ue))), ue);
      return Nw(wt(e, fr(ue)), W, ue, r);
    } catch {
    }
  });
  var l = Sw(wt(e, fr(n.workbooks[0])), n.workbooks[0], r), u = {}, h = "";
  n.coreprops.length && (h = wt(e, fr(n.coreprops[0]), !0), h && (u = cc(h)), n.extprops.length !== 0 && (h = wt(e, fr(n.extprops[0]), !0), h && d1(h, u, r)));
  var x = {};
  (!r.bookSheets || r.bookProps) && n.custprops.length !== 0 && (h = tr(e, fr(n.custprops[0]), !0), h && (x = p1(h, r)));
  var p = {};
  if ((r.bookSheets || r.bookProps) && (l.Sheets ? s = l.Sheets.map(function(W) {
    return W.name;
  }) : u.Worksheets && u.SheetNames.length > 0 && (s = u.SheetNames), r.bookProps && (p.Props = u, p.Custprops = x), r.bookSheets && typeof s < "u" && (p.SheetNames = s), r.bookSheets ? p.SheetNames : r.bookProps))
    return p;
  s = {};
  var d = {};
  r.bookDeps && n.calcchain && (d = Ow(wt(e, fr(n.calcchain)), n.calcchain));
  var m = 0, w = {}, S, v;
  {
    var N = l.Sheets;
    u.Worksheets = N.length, u.SheetNames = [];
    for (var E = 0; E != N.length; ++E)
      u.SheetNames[E] = N[E].name;
  }
  var O = i ? "bin" : "xml", T = n.workbooks[0].lastIndexOf("/"), U = (n.workbooks[0].slice(0, T + 1) + "_rels/" + n.workbooks[0].slice(T + 1) + ".rels").replace(/^\//, "");
  hr(e, U) || (U = "xl/_rels/workbook." + O + ".rels");
  var C = On(tr(e, U, !0), U.replace(/_rels.*/, "s5s"));
  (n.metadata || []).length >= 1 && (r.xlmeta = Bw(wt(e, fr(n.metadata[0])), n.metadata[0], r)), (n.people || []).length >= 1 && (r.people = xm(wt(e, fr(n.people[0])), r)), C && (C = ey(C, l.Sheets));
  var D = wt(e, "xl/worksheets/sheet.xml", !0) ? 1 : 0;
  e: for (m = 0; m != u.Worksheets; ++m) {
    var M = "sheet";
    if (C && C[m] ? (S = "xl/" + C[m][1].replace(/[\/]?xl\//, ""), hr(e, S) || (S = C[m][1]), hr(e, S) || (S = U.replace(/_rels\/.*$/, "") + C[m][1]), M = C[m][2]) : (S = "xl/worksheets/sheet" + (m + 1 - D) + "." + O, S = S.replace(/sheet0\./, "sheet.")), v = S.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), r && r.sheets != null) switch (typeof r.sheets) {
      case "number":
        if (m != r.sheets) continue e;
        break;
      case "string":
        if (u.SheetNames[m].toLowerCase() != r.sheets.toLowerCase()) continue e;
        break;
      default:
        if (Array.isArray && Array.isArray(r.sheets)) {
          for (var B = !1, Y = 0; Y != r.sheets.length; ++Y)
            typeof r.sheets[Y] == "number" && r.sheets[Y] == m && (B = 1), typeof r.sheets[Y] == "string" && r.sheets[Y].toLowerCase() == u.SheetNames[m].toLowerCase() && (B = 1);
          if (!B) continue e;
        }
    }
    ty(e, S, v, u.SheetNames[m], m, w, s, M, r, l, o, c);
  }
  return p = {
    Directory: n,
    Workbook: l,
    Props: u,
    Custprops: x,
    Deps: d,
    Sheets: s,
    SheetNames: u.SheetNames,
    Strings: Nn,
    Styles: c,
    Themes: o,
    SSF: rt(Se)
  }, r && r.bookFiles && (e.files ? (p.keys = a, p.files = e.files) : (p.keys = [], p.files = {}, e.FullPaths.forEach(function(ue, W) {
    ue = ue.replace(/^Root Entry[\/]/, ""), p.keys.push(ue), p.files[ue] = e.FileIndex[W];
  }))), r && r.bookVBA && (n.vba.length > 0 ? p.vbaraw = wt(e, fr(n.vba[0]), !0) : n.defaults && n.defaults.bin === Sm && (p.vbaraw = wt(e, "xl/vbaProject.bin", !0))), p;
}
function ay(e, r) {
  var t = r || {}, a = "Workbook", n = we.find(e, a);
  try {
    if (a = "/!DataSpaces/Version", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    if (Bx(n.content), a = "/!DataSpaces/DataSpaceMap", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var i = Px(n.content);
    if (i.length !== 1 || i[0].comps.length !== 1 || i[0].comps[0].t !== 0 || i[0].name !== "StrongEncryptionDataSpace" || i[0].comps[0].v !== "EncryptedPackage")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var s = Rx(n.content);
    if (s.length != 1 || s[0] != "StrongEncryptionTransform")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    Mx(n.content);
  } catch {
  }
  if (a = "/EncryptionInfo", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  var f = Ux(n.content);
  if (a = "/EncryptedPackage", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  if (f[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(f[1], n.content, t.password || "", t);
  if (f[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(f[1], n.content, t.password || "", t);
  throw new Error("File is password-protected");
}
function ny(e, r) {
  return r.bookType == "ods" ? _l(e, r) : r.bookType == "numbers" ? q_(e, r) : r.bookType == "xlsb" ? iy(e, r) : sy(e, r);
}
function iy(e, r) {
  Ya = 1024, e && !e.SSF && (e.SSF = rt(Se)), e && e.SSF && (on(), Hi(e.SSF), r.revssf = zi(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, Bn ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = r.bookType == "xlsb" ? "bin" : "xml", a = Yc.indexOf(r.bookType) > -1, n = i0();
  _0(r = r || {});
  var i = js(), s = "", f = 0;
  if (r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Ce(i, s, lc(e.Props, r)), n.coreprops.push(s), Ge(r.rels, 2, s, Pe.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var o = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && o.push(e.SheetNames[c]);
    e.Props.SheetNames = o;
  }
  for (e.Props.Worksheets = e.Props.SheetNames.length, Ce(i, s, dc(e.Props)), n.extprops.push(s), Ge(r.rels, 3, s, Pe.EXT_PROPS), e.Custprops !== e.Props && lt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Ce(i, s, xc(e.Custprops)), n.custprops.push(s), Ge(r.rels, 4, s, Pe.CUST_PROPS)), f = 1; f <= e.SheetNames.length; ++f) {
    var l = { "!id": {} }, u = e.Sheets[e.SheetNames[f - 1]], h = (u || {})["!type"] || "sheet";
    switch (h) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + t, Ce(i, s, Pw(f - 1, s, r, e, l)), n.sheets.push(s), Ge(r.wbrels, -1, "worksheets/sheet" + f + "." + t, Pe.WS[0]);
    }
    if (u) {
      var x = u["!comments"], p = !1, d = "";
      x && x.length > 0 && (d = "xl/comments" + f + "." + t, Ce(i, d, Mw(x, d)), n.comments.push(d), Ge(l, -1, "../comments" + f + "." + t, Pe.CMNT), p = !0), u["!legacy"] && p && Ce(i, "xl/drawings/vmlDrawing" + f + ".vml", Gc(f, u["!comments"])), delete u["!comments"], delete u["!legacy"];
    }
    l["!id"].rId1 && Ce(i, Vn(s), qa(l));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Ce(i, s, Lw(r.Strings, s, r)), n.strs.push(s), Ge(r.wbrels, -1, "sharedStrings." + t, Pe.SST)), s = "xl/workbook." + t, Ce(i, s, Dw(e, s)), n.workbooks.push(s), Ge(r.rels, 1, s, Pe.WB), s = "xl/theme/theme1.xml", Ce(i, s, u0(e.Themes, r)), n.themes.push(s), Ge(r.wbrels, -1, "theme/theme1.xml", Pe.THEME), s = "xl/styles." + t, Ce(i, s, Rw(e, s, r)), n.styles.push(s), Ge(r.wbrels, -1, "styles." + t, Pe.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Ce(i, s, e.vbaraw), n.vba.push(s), Ge(r.wbrels, -1, "vbaProject.bin", Pe.VBA)), s = "xl/metadata." + t, Ce(i, s, Uw(s)), n.metadata.push(s), Ge(r.wbrels, -1, "metadata." + t, Pe.XLMETA), Ce(i, "[Content_Types].xml", fc(n, r)), Ce(i, "_rels/.rels", qa(r.rels)), Ce(i, "xl/_rels/workbook." + t + ".rels", qa(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function sy(e, r) {
  Ya = 1024, e && !e.SSF && (e.SSF = rt(Se)), e && e.SSF && (on(), Hi(e.SSF), r.revssf = zi(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, Bn ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = "xml", a = Yc.indexOf(r.bookType) > -1, n = i0();
  _0(r = r || {});
  var i = js(), s = "", f = 0;
  if (r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Ce(i, s, lc(e.Props, r)), n.coreprops.push(s), Ge(r.rels, 2, s, Pe.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var o = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && o.push(e.SheetNames[c]);
    e.Props.SheetNames = o;
  }
  e.Props.Worksheets = e.Props.SheetNames.length, Ce(i, s, dc(e.Props)), n.extprops.push(s), Ge(r.rels, 3, s, Pe.EXT_PROPS), e.Custprops !== e.Props && lt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Ce(i, s, xc(e.Custprops)), n.custprops.push(s), Ge(r.rels, 4, s, Pe.CUST_PROPS));
  var l = ["SheetJ5"];
  for (r.tcid = 0, f = 1; f <= e.SheetNames.length; ++f) {
    var u = { "!id": {} }, h = e.Sheets[e.SheetNames[f - 1]], x = (h || {})["!type"] || "sheet";
    switch (x) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + t, Ce(i, s, il(f - 1, r, e, u)), n.sheets.push(s), Ge(r.wbrels, -1, "worksheets/sheet" + f + "." + t, Pe.WS[0]);
    }
    if (h) {
      var p = h["!comments"], d = !1, m = "";
      if (p && p.length > 0) {
        var w = !1;
        p.forEach(function(S) {
          S[1].forEach(function(v) {
            v.T == !0 && (w = !0);
          });
        }), w && (m = "xl/threadedComments/threadedComment" + f + "." + t, Ce(i, m, dm(p, l, r)), n.threadedcomments.push(m), Ge(u, -1, "../threadedComments/threadedComment" + f + "." + t, Pe.TCMNT)), m = "xl/comments" + f + "." + t, Ce(i, m, Xc(p)), n.comments.push(m), Ge(u, -1, "../comments" + f + "." + t, Pe.CMNT), d = !0;
      }
      h["!legacy"] && d && Ce(i, "xl/drawings/vmlDrawing" + f + ".vml", Gc(f, h["!comments"])), delete h["!comments"], delete h["!legacy"];
    }
    u["!id"].rId1 && Ce(i, Vn(s), qa(u));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Ce(i, s, Dc(r.Strings, r)), n.strs.push(s), Ge(r.wbrels, -1, "sharedStrings." + t, Pe.SST)), s = "xl/workbook." + t, Ce(i, s, ll(e)), n.workbooks.push(s), Ge(r.rels, 1, s, Pe.WB), s = "xl/theme/theme1.xml", Ce(i, s, u0(e.Themes, r)), n.themes.push(s), Ge(r.wbrels, -1, "theme/theme1.xml", Pe.THEME), s = "xl/styles." + t, Ce(i, s, Hc(e, r)), n.styles.push(s), Ge(r.wbrels, -1, "styles." + t, Pe.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Ce(i, s, e.vbaraw), n.vba.push(s), Ge(r.wbrels, -1, "vbaProject.bin", Pe.VBA)), s = "xl/metadata." + t, Ce(i, s, jc()), n.metadata.push(s), Ge(r.wbrels, -1, "metadata." + t, Pe.XLMETA), l.length > 1 && (s = "xl/persons/person.xml", Ce(i, s, pm(l)), n.people.push(s), Ge(r.wbrels, -1, "persons/person.xml", Pe.PEOPLE)), Ce(i, "[Content_Types].xml", fc(n, r)), Ce(i, "_rels/.rels", qa(r.rels)), Ce(i, "xl/_rels/workbook." + t + ".rels", qa(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function y0(e, r) {
  var t = "";
  switch ((r || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      t = rr(e.slice(0, 12));
      break;
    case "binary":
      t = e;
      break;
    case "array":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    default:
      throw new Error("Unrecognized type " + (r && r.type || "undefined"));
  }
  return [t.charCodeAt(0), t.charCodeAt(1), t.charCodeAt(2), t.charCodeAt(3), t.charCodeAt(4), t.charCodeAt(5), t.charCodeAt(6), t.charCodeAt(7)];
}
function fy(e, r) {
  return we.find(e, "EncryptedPackage") ? ay(e, r) : xl(e, r);
}
function oy(e, r) {
  var t, a = e, n = r || {};
  return n.type || (n.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t = Ro(a, n), ry(t, n);
}
function Sl(e, r) {
  var t = 0;
  e: for (; t < e.length; ) switch (e.charCodeAt(t)) {
    case 10:
    case 13:
    case 32:
      ++t;
      break;
    case 60:
      return Ns(e.slice(t), r);
    default:
      break e;
  }
  return rn.to_workbook(e, r);
}
function cy(e, r) {
  var t = "", a = y0(e, r);
  switch (r.type) {
    case "base64":
      t = rr(e);
      break;
    case "binary":
      t = e;
      break;
    case "buffer":
      t = e.toString("binary");
      break;
    case "array":
      t = ba(e);
      break;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return a[0] == 239 && a[1] == 187 && a[2] == 191 && (t = Ke(t)), r.type = "binary", Sl(t, r);
}
function ly(e, r) {
  var t = e;
  return r.type == "base64" && (t = rr(t)), t = Ln.utils.decode(1200, t.slice(2), "str"), r.type = "binary", Sl(t, r);
}
function uy(e) {
  return e.match(/[^\x00-\x7F]/) ? Nr(e) : e;
}
function ms(e, r, t, a) {
  return a ? (t.type = "string", rn.to_workbook(e, t)) : rn.to_workbook(r, t);
}
function Ps(e, r) {
  Ws();
  var t = r || {};
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return Ps(new Uint8Array(e), (t = rt(t), t.type = "array", t));
  typeof Uint8Array < "u" && e instanceof Uint8Array && !t.type && (t.type = typeof Deno < "u" ? "buffer" : "array");
  var a = e, n = [0, 0, 0, 0], i = !1;
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), en = {}, t.dateNF && (en.dateNF = t.dateNF), t.type || (t.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t.type == "file" && (t.type = Oe ? "buffer" : "binary", a = ih(e), typeof Uint8Array < "u" && !Oe && (t.type = "array")), t.type == "string" && (i = !0, t.type = "binary", t.codepage = 65001, a = uy(e)), t.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
    var s = new ArrayBuffer(3), f = new Uint8Array(s);
    if (f.foo = "bar", !f.foo)
      return t = rt(t), t.type = "array", Ps($s(a), t);
  }
  switch ((n = y0(a, t))[0]) {
    case 208:
      if (n[1] === 207 && n[2] === 17 && n[3] === 224 && n[4] === 161 && n[5] === 177 && n[6] === 26 && n[7] === 225) return fy(we.read(a, t), t);
      break;
    case 9:
      if (n[1] <= 8) return xl(a, t);
      break;
    case 60:
      return Ns(a, t);
    case 73:
      if (n[1] === 73 && n[2] === 42 && n[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
      if (n[1] === 68) return mx(a, t);
      break;
    case 84:
      if (n[1] === 65 && n[2] === 66 && n[3] === 76) return Nc.to_workbook(a, t);
      break;
    case 80:
      return n[1] === 75 && n[2] < 9 && n[3] < 9 ? oy(a, t) : ms(e, a, t, i);
    case 239:
      return n[3] === 60 ? Ns(a, t) : ms(e, a, t, i);
    case 255:
      if (n[1] === 254)
        return ly(a, t);
      if (n[1] === 0 && n[2] === 2 && n[3] === 0) return Ta.to_workbook(a, t);
      break;
    case 0:
      if (n[1] === 0 && (n[2] >= 2 && n[3] === 0 || n[2] === 0 && (n[3] === 8 || n[3] === 9)))
        return Ta.to_workbook(a, t);
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return Os.to_workbook(a, t);
    case 123:
      if (n[1] === 92 && n[2] === 114 && n[3] === 116) return Uc.to_workbook(a, t);
      break;
    case 10:
    case 13:
    case 32:
      return cy(a, t);
    case 137:
      if (n[1] === 80 && n[2] === 78 && n[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
      break;
  }
  return px.indexOf(n[0]) > -1 && n[2] <= 12 && n[3] <= 31 ? Os.to_workbook(a, t) : ms(e, a, t, i);
}
function El(e, r) {
  switch (r.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      r.type = "";
      break;
    case "file":
      return qn(r.file, we.write(e, { type: Oe ? "buffer" : "" }));
    case "string":
      throw new Error("'string' output type invalid for '" + r.bookType + "' files");
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return we.write(e, r);
}
function hy(e, r) {
  var t = rt(r || {}), a = ny(e, t);
  return dy(a, t);
}
function dy(e, r) {
  var t = {}, a = Oe ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
  if (r.compression && (t.compression = "DEFLATE"), r.password) t.type = a;
  else switch (r.type) {
    case "base64":
      t.type = "base64";
      break;
    case "binary":
      t.type = "string";
      break;
    case "string":
      throw new Error("'string' output type invalid for '" + r.bookType + "' files");
    case "buffer":
    case "file":
      t.type = a;
      break;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  var n = e.FullPaths ? we.write(e, { fileType: "zip", type: (
    /*::(*/
    { nodebuffer: "buffer", string: "binary" }[t.type] || t.type
  ), compression: !!r.compression }) : e.generate(t);
  if (typeof Deno < "u" && typeof n == "string") {
    if (r.type == "binary" || r.type == "base64") return n;
    n = new Uint8Array($i(n));
  }
  return r.password && typeof encrypt_agile < "u" ? El(encrypt_agile(n, r.password), r) : r.type === "file" ? qn(r.file, n) : r.type == "string" ? Ke(
    /*::(*/
    n
    /*:: :any)*/
  ) : n;
}
function xy(e, r) {
  var t = r || {}, a = u_(e, t);
  return El(a, t);
}
function Or(e, r, t) {
  t || (t = "");
  var a = t + e;
  switch (r.type) {
    case "base64":
      return Mn(Nr(a));
    case "binary":
      return Nr(a);
    case "string":
      return e;
    case "file":
      return qn(r.file, a, "utf8");
    case "buffer":
      return Oe ? Yr(a, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(a) : Or(a, { type: "binary" }).split("").map(function(n) {
        return n.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function py(e, r) {
  switch (r.type) {
    case "base64":
      return Mn(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return qn(r.file, e, "binary");
    case "buffer":
      return Oe ? Yr(e, "binary") : e.split("").map(function(t) {
        return t.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function yi(e, r) {
  switch (r.type) {
    case "string":
    case "base64":
    case "binary":
      for (var t = "", a = 0; a < e.length; ++a) t += String.fromCharCode(e[a]);
      return r.type == "base64" ? Mn(t) : r.type == "string" ? Ke(t) : t;
    case "file":
      return qn(r.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
}
function kl(e, r) {
  Ws(), fw(e);
  var t = rt(r || {});
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), t.type == "array") {
    t.type = "binary";
    var a = kl(e, t);
    return t.type = "array", $i(a);
  }
  var n = 0;
  if (t.sheet && (typeof t.sheet == "number" ? n = t.sheet : n = e.SheetNames.indexOf(t.sheet), !e.SheetNames[n]))
    throw new Error("Sheet not found: " + t.sheet + " : " + typeof t.sheet);
  switch (t.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Or(n_(e, t), t);
    case "slk":
    case "sylk":
      return Or(Oc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "htm":
    case "html":
      return Or(ml(e.Sheets[e.SheetNames[n]], t), t);
    case "txt":
      return py(Tl(e.Sheets[e.SheetNames[n]], t), t);
    case "csv":
      return Or(S0(e.Sheets[e.SheetNames[n]], t), t, "\uFEFF");
    case "dif":
      return Or(Nc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "dbf":
      return yi(Os.from_sheet(e.Sheets[e.SheetNames[n]], t), t);
    case "prn":
      return Or(rn.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "rtf":
      return Or(Uc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "eth":
      return Or(Bc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "fods":
      return Or(_l(e, t), t);
    case "wk1":
      return yi(Ta.sheet_to_wk1(e.Sheets[e.SheetNames[n]], t), t);
    case "wk3":
      return yi(Ta.book_to_wk3(e, t), t);
    case "biff2":
      t.biff || (t.biff = 2);
    case "biff3":
      t.biff || (t.biff = 3);
    case "biff4":
      return t.biff || (t.biff = 4), yi(pl(e, t), t);
    case "biff5":
      t.biff || (t.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return t.biff || (t.biff = 8), xy(e, t);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return hy(e, t);
    default:
      throw new Error("Unrecognized bookType |" + t.bookType + "|");
  }
}
function my(e, r, t, a, n, i, s, f) {
  var o = pt(t), c = f.defval, l = f.raw || !Object.prototype.hasOwnProperty.call(f, "raw"), u = !0, h = n === 1 ? [] : {};
  if (n !== 1)
    if (Object.defineProperty) try {
      Object.defineProperty(h, "__rowNum__", { value: t, enumerable: !1 });
    } catch {
      h.__rowNum__ = t;
    }
    else h.__rowNum__ = t;
  if (!s || e[t]) for (var x = r.s.c; x <= r.e.c; ++x) {
    var p = s ? e[t][x] : e[a[x] + o];
    if (p === void 0 || p.t === void 0) {
      if (c === void 0) continue;
      i[x] != null && (h[i[x]] = c);
      continue;
    }
    var d = p.v;
    switch (p.t) {
      case "z":
        if (d == null) break;
        continue;
      case "e":
        d = d == 0 ? null : void 0;
        break;
      case "s":
      case "d":
      case "b":
      case "n":
        break;
      default:
        throw new Error("unrecognized type " + p.t);
    }
    if (i[x] != null) {
      if (d == null)
        if (p.t == "e" && d === null) h[i[x]] = null;
        else if (c !== void 0) h[i[x]] = c;
        else if (l && d === null) h[i[x]] = null;
        else continue;
      else
        h[i[x]] = l && (p.t !== "n" || p.t === "n" && f.rawNumbers !== !1) ? d : Gr(p, d, f);
      d != null && (u = !1);
    }
  }
  return { row: h, isempty: u };
}
function Li(e, r) {
  if (e == null || e["!ref"] == null) return [];
  var t = { t: "n", v: 0 }, a = 0, n = 1, i = [], s = 0, f = "", o = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, c = r || {}, l = c.range != null ? c.range : e["!ref"];
  switch (c.header === 1 ? a = 1 : c.header === "A" ? a = 2 : Array.isArray(c.header) ? a = 3 : c.header == null && (a = 0), typeof l) {
    case "string":
      o = $e(l);
      break;
    case "number":
      o = $e(e["!ref"]), o.s.r = l;
      break;
    default:
      o = l;
  }
  a > 0 && (n = 0);
  var u = pt(o.s.r), h = [], x = [], p = 0, d = 0, m = Array.isArray(e), w = o.s.r, S = 0, v = {};
  m && !e[w] && (e[w] = []);
  var N = c.skipHidden && e["!cols"] || [], E = c.skipHidden && e["!rows"] || [];
  for (S = o.s.c; S <= o.e.c; ++S)
    if (!(N[S] || {}).hidden)
      switch (h[S] = st(S), t = m ? e[w][S] : e[h[S] + u], a) {
        case 1:
          i[S] = S - o.s.c;
          break;
        case 2:
          i[S] = h[S];
          break;
        case 3:
          i[S] = c.header[S - o.s.c];
          break;
        default:
          if (t == null && (t = { w: "__EMPTY", t: "s" }), f = s = Gr(t, null, c), d = v[s] || 0, !d) v[s] = 1;
          else {
            do
              f = s + "_" + d++;
            while (v[f]);
            v[s] = d, v[f] = 1;
          }
          i[S] = f;
      }
  for (w = o.s.r + n; w <= o.e.r; ++w)
    if (!(E[w] || {}).hidden) {
      var O = my(e, o, w, h, a, i, m, c);
      (O.isempty === !1 || (a === 1 ? c.blankrows !== !1 : c.blankrows)) && (x[p++] = O.row);
    }
  return x.length = p, x;
}
var qf = /"/g;
function gy(e, r, t, a, n, i, s, f) {
  for (var o = !0, c = [], l = "", u = pt(t), h = r.s.c; h <= r.e.c; ++h)
    if (a[h]) {
      var x = f.dense ? (e[t] || [])[h] : e[a[h] + u];
      if (x == null) l = "";
      else if (x.v != null) {
        o = !1, l = "" + (f.rawNumbers && x.t == "n" ? x.v : Gr(x, null, f));
        for (var p = 0, d = 0; p !== l.length; ++p) if ((d = l.charCodeAt(p)) === n || d === i || d === 34 || f.forceQuotes) {
          l = '"' + l.replace(qf, '""') + '"';
          break;
        }
        l == "ID" && (l = '"ID"');
      } else x.f != null && !x.F ? (o = !1, l = "=" + x.f, l.indexOf(",") >= 0 && (l = '"' + l.replace(qf, '""') + '"')) : l = "";
      c.push(l);
    }
  return f.blankrows === !1 && o ? null : c.join(s);
}
function S0(e, r) {
  var t = [], a = r ?? {};
  if (e == null || e["!ref"] == null) return "";
  var n = $e(e["!ref"]), i = a.FS !== void 0 ? a.FS : ",", s = i.charCodeAt(0), f = a.RS !== void 0 ? a.RS : `
`, o = f.charCodeAt(0), c = new RegExp((i == "|" ? "\\|" : i) + "+$"), l = "", u = [];
  a.dense = Array.isArray(e);
  for (var h = a.skipHidden && e["!cols"] || [], x = a.skipHidden && e["!rows"] || [], p = n.s.c; p <= n.e.c; ++p) (h[p] || {}).hidden || (u[p] = st(p));
  for (var d = 0, m = n.s.r; m <= n.e.r; ++m)
    (x[m] || {}).hidden || (l = gy(e, n, m, u, s, o, i, a), l != null && (a.strip && (l = l.replace(c, "")), (l || a.blankrows !== !1) && t.push((d++ ? f : "") + l)));
  return delete a.dense, t.join("");
}
function Tl(e, r) {
  r || (r = {}), r.FS = "	", r.RS = `
`;
  var t = S0(e, r);
  return t;
}
function vy(e) {
  var r = "", t, a = "";
  if (e == null || e["!ref"] == null) return [];
  var n = $e(e["!ref"]), i = "", s = [], f, o = [], c = Array.isArray(e);
  for (f = n.s.c; f <= n.e.c; ++f) s[f] = st(f);
  for (var l = n.s.r; l <= n.e.r; ++l)
    for (i = pt(l), f = n.s.c; f <= n.e.c; ++f)
      if (r = s[f] + i, t = c ? (e[l] || [])[f] : e[r], a = "", t !== void 0) {
        if (t.F != null) {
          if (r = t.F, !t.f) continue;
          a = t.f, r.indexOf(":") == -1 && (r = r + ":" + r);
        }
        if (t.f != null) a = t.f;
        else {
          if (t.t == "z") continue;
          if (t.t == "n" && t.v != null) a = "" + t.v;
          else if (t.t == "b") a = t.v ? "TRUE" : "FALSE";
          else if (t.w !== void 0) a = "'" + t.w;
          else {
            if (t.v === void 0) continue;
            t.t == "s" ? a = "'" + t.v : a = "" + t.v;
          }
        }
        o[o.length] = r + "=" + a;
      }
  return o;
}
function Al(e, r, t) {
  var a = t || {}, n = +!a.skipHeader, i = e || {}, s = 0, f = 0;
  if (i && a.origin != null)
    if (typeof a.origin == "number") s = a.origin;
    else {
      var o = typeof a.origin == "string" ? ft(a.origin) : a.origin;
      s = o.r, f = o.c;
    }
  var c, l = { s: { c: 0, r: 0 }, e: { c: f, r: s + r.length - 1 + n } };
  if (i["!ref"]) {
    var u = $e(i["!ref"]);
    l.e.c = Math.max(l.e.c, u.e.c), l.e.r = Math.max(l.e.r, u.e.r), s == -1 && (s = u.e.r + 1, l.e.r = s + r.length - 1 + n);
  } else
    s == -1 && (s = 0, l.e.r = r.length - 1 + n);
  var h = a.header || [], x = 0;
  r.forEach(function(d, m) {
    lt(d).forEach(function(w) {
      (x = h.indexOf(w)) == -1 && (h[x = h.length] = w);
      var S = d[w], v = "z", N = "", E = Ee({ c: f + x, r: s + m + n });
      c = Jn(i, E), S && typeof S == "object" && !(S instanceof Date) ? i[E] = S : (typeof S == "number" ? v = "n" : typeof S == "boolean" ? v = "b" : typeof S == "string" ? v = "s" : S instanceof Date ? (v = "d", a.cellDates || (v = "n", S = kt(S)), N = a.dateNF || Se[14]) : S === null && a.nullError && (v = "e", S = 0), c ? (c.t = v, c.v = S, delete c.w, delete c.R, N && (c.z = N)) : i[E] = c = { t: v, v: S }, N && (c.z = N));
    });
  }), l.e.c = Math.max(l.e.c, f + h.length - 1);
  var p = pt(s);
  if (n) for (x = 0; x < h.length; ++x) i[st(x + f) + p] = { t: "s", v: h[x] };
  return i["!ref"] = be(l), i;
}
function wy(e, r) {
  return Al(null, e, r);
}
function Jn(e, r, t) {
  if (typeof r == "string") {
    if (Array.isArray(e)) {
      var a = ft(r);
      return e[a.r] || (e[a.r] = []), e[a.r][a.c] || (e[a.r][a.c] = { t: "z" });
    }
    return e[r] || (e[r] = { t: "z" });
  }
  return typeof r != "number" ? Jn(e, Ee(r)) : Jn(e, Ee({ r, c: t || 0 }));
}
function _y(e, r) {
  if (typeof r == "number") {
    if (r >= 0 && e.SheetNames.length > r) return r;
    throw new Error("Cannot find sheet # " + r);
  } else if (typeof r == "string") {
    var t = e.SheetNames.indexOf(r);
    if (t > -1) return t;
    throw new Error("Cannot find sheet name |" + r + "|");
  } else throw new Error("Cannot find sheet |" + r + "|");
}
function E0() {
  return { SheetNames: [], Sheets: {} };
}
function k0(e, r, t, a) {
  var n = 1;
  if (!t) for (; n <= 65535 && e.SheetNames.indexOf(t = "Sheet" + n) != -1; ++n, t = void 0) ;
  if (!t || e.SheetNames.length >= 65535) throw new Error("Too many worksheets");
  if (a && e.SheetNames.indexOf(t) >= 0) {
    var i = t.match(/(^.*?)(\d+)$/);
    n = i && +i[2] || 0;
    var s = i && i[1] || t;
    for (++n; n <= 65535 && e.SheetNames.indexOf(t = s + n) != -1; ++n) ;
  }
  if (cl(t), e.SheetNames.indexOf(t) >= 0) throw new Error("Worksheet with name |" + t + "| already exists!");
  return e.SheetNames.push(t), e.Sheets[t] = r, t;
}
function yy(e, r, t) {
  e.Workbook || (e.Workbook = {}), e.Workbook.Sheets || (e.Workbook.Sheets = []);
  var a = _y(e, r);
  switch (e.Workbook.Sheets[a] || (e.Workbook.Sheets[a] = {}), t) {
    case 0:
    case 1:
    case 2:
      break;
    default:
      throw new Error("Bad sheet visibility setting " + t);
  }
  e.Workbook.Sheets[a].Hidden = t;
}
function Sy(e, r) {
  return e.z = r, e;
}
function Fl(e, r, t) {
  return r ? (e.l = { Target: r }, t && (e.l.Tooltip = t)) : delete e.l, e;
}
function Ey(e, r, t) {
  return Fl(e, "#" + r, t);
}
function ky(e, r, t) {
  e.c || (e.c = []), e.c.push({ t: r, a: t || "SheetJS" });
}
function Ty(e, r, t, a) {
  for (var n = typeof r != "string" ? r : $e(r), i = typeof r == "string" ? r : be(r), s = n.s.r; s <= n.e.r; ++s) for (var f = n.s.c; f <= n.e.c; ++f) {
    var o = Jn(e, s, f);
    o.t = "n", o.F = i, delete o.v, s == n.s.r && f == n.s.c && (o.f = t, a && (o.D = !0));
  }
  return e;
}
var Si = {
  encode_col: st,
  encode_row: pt,
  encode_cell: Ee,
  encode_range: be,
  decode_col: Qs,
  decode_row: qs,
  split_cell: Lh,
  decode_cell: ft,
  decode_range: Kt,
  format_cell: Gr,
  sheet_add_aoa: ec,
  sheet_add_json: Al,
  sheet_add_dom: gl,
  aoa_to_sheet: cn,
  json_to_sheet: wy,
  table_to_sheet: vl,
  table_to_book: B_,
  sheet_to_csv: S0,
  sheet_to_txt: Tl,
  sheet_to_json: Li,
  sheet_to_html: ml,
  sheet_to_formulae: vy,
  sheet_to_row_object_array: Li,
  sheet_get_cell: Jn,
  book_new: E0,
  book_append_sheet: k0,
  book_set_sheet_visibility: yy,
  cell_set_number_format: Sy,
  cell_set_hyperlink: Fl,
  cell_set_internal_link: Ey,
  cell_add_comment: ky,
  sheet_set_array_formula: Ty,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2
  }
};
const Ay = (() => {
  const e = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
  return (r) => e.call(r);
})();
function nn(e) {
  return Ay(e) === "Uint8Array";
}
function T0(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && (e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer");
}
function Mi(e) {
  return e instanceof RegExp || Object.prototype.toString.call(e) === "[object RegExp]";
}
function Ji(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && e[Symbol.toStringTag] === "Map";
}
function Ui(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function ar(e, r) {
  return JSON.stringify(e, (t, a) => typeof a == "bigint" ? { $numberLong: `${a}` } : Ji(a) ? Object.fromEntries(a) : a);
}
function Fy(e) {
  if (e != null && typeof e == "object" && "stylize" in e && typeof e.stylize == "function")
    return e.stylize;
}
const si = 7, Zi = Symbol.for("@@mdb.bson.version"), fi = 2147483647, oi = -2147483648, bl = Math.pow(2, 63) - 1, Cl = -Math.pow(2, 63), Il = Math.pow(2, 53), Ol = -Math.pow(2, 53), A0 = 1, Nl = 2, Rn = 3, Fn = 4, F0 = 5, by = 6, Bl = 7, Dl = 8, Pl = 9, b0 = 10, Wi = 11, Cy = 12, C0 = 13, Rl = 14, ki = 15, Zn = 16, Ll = 17, I0 = 18, Ml = 19, Ul = 255, Wl = 127, Iy = 0, O0 = 4, Oy = Object.freeze({
  double: 1,
  string: 2,
  object: 3,
  array: 4,
  binData: 5,
  undefined: 6,
  objectId: 7,
  bool: 8,
  date: 9,
  null: 10,
  regex: 11,
  dbPointer: 12,
  javascript: 13,
  symbol: 14,
  javascriptWithScope: 15,
  int: 16,
  timestamp: 17,
  long: 18,
  decimal: 19,
  minKey: -1,
  maxKey: 127
});
class J extends Error {
  get bsonError() {
    return !0;
  }
  get name() {
    return "BSONError";
  }
  constructor(r, t) {
    super(r, t);
  }
  static isBSONError(r) {
    return r != null && typeof r == "object" && "bsonError" in r && r.bsonError === !0 && "name" in r && "message" in r && "stack" in r;
  }
}
class qi extends J {
  get name() {
    return "BSONVersionError";
  }
  constructor() {
    super(`Unsupported BSON version, bson types must be from bson ${si}.x.x`);
  }
}
class Rs extends J {
  get name() {
    return "BSONRuntimeError";
  }
  constructor(r) {
    super(r);
  }
}
class Ur extends J {
  constructor(t, a, n) {
    super(`${t}. offset: ${a}`, n);
    de(this, "offset");
    this.offset = a;
  }
  get name() {
    return "BSONOffsetError";
  }
}
let Qf, eo;
function $l(e, r, t, a) {
  if (a) {
    Qf ?? (Qf = new TextDecoder("utf8", { fatal: !0 }));
    try {
      return Qf.decode(e.subarray(r, t));
    } catch (n) {
      throw new J("Invalid UTF-8 string in BSON document", { cause: n });
    }
  }
  return eo ?? (eo = new TextDecoder("utf8", { fatal: !1 })), eo.decode(e.subarray(r, t));
}
function Hl(e, r, t) {
  if (e.length === 0)
    return "";
  const a = t - r;
  if (a === 0)
    return "";
  if (a > 20)
    return null;
  if (a === 1 && e[r] < 128)
    return String.fromCharCode(e[r]);
  if (a === 2 && e[r] < 128 && e[r + 1] < 128)
    return String.fromCharCode(e[r]) + String.fromCharCode(e[r + 1]);
  if (a === 3 && e[r] < 128 && e[r + 1] < 128 && e[r + 2] < 128)
    return String.fromCharCode(e[r]) + String.fromCharCode(e[r + 1]) + String.fromCharCode(e[r + 2]);
  const n = [];
  for (let i = r; i < t; i++) {
    const s = e[i];
    if (s > 127)
      return null;
    n.push(s);
  }
  return String.fromCharCode(...n);
}
function Ny(e, r, t) {
  if (r.length === 0)
    return 0;
  if (r.length > 25 || e.length - t < r.length)
    return null;
  for (let a = 0, n = t; a < r.length; a++, n++) {
    const i = r.charCodeAt(a);
    if (i > 127)
      return null;
    e[n] = i;
  }
  return r.length;
}
function By(e) {
  return dr.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
function Dy(e) {
  return crypto.getRandomValues(dr.allocate(e));
}
const Py = (() => {
  const { crypto: e } = globalThis;
  return e != null && typeof e.getRandomValues == "function" ? Dy : By;
})(), dr = {
  isUint8Array: nn,
  toLocalBufferType(e) {
    if (Buffer.isBuffer(e))
      return e;
    if (ArrayBuffer.isView(e))
      return Buffer.from(e.buffer, e.byteOffset, e.byteLength);
    const r = (e == null ? void 0 : e[Symbol.toStringTag]) ?? Object.prototype.toString.call(e);
    if (r === "ArrayBuffer" || r === "SharedArrayBuffer" || r === "[object ArrayBuffer]" || r === "[object SharedArrayBuffer]")
      return Buffer.from(e);
    throw new J("Cannot create Buffer from the passed potentialBuffer.");
  },
  allocate(e) {
    return Buffer.alloc(e);
  },
  allocateUnsafe(e) {
    return Buffer.allocUnsafe(e);
  },
  compare(e, r) {
    return dr.toLocalBufferType(e).compare(r);
  },
  concat(e) {
    return Buffer.concat(e);
  },
  copy(e, r, t, a, n) {
    return dr.toLocalBufferType(e).copy(r, t ?? 0, a ?? 0, n ?? e.length);
  },
  equals(e, r) {
    return dr.toLocalBufferType(e).equals(r);
  },
  fromNumberArray(e) {
    return Buffer.from(e);
  },
  fromBase64(e) {
    return Buffer.from(e, "base64");
  },
  fromUTF8(e) {
    return Buffer.from(e, "utf8");
  },
  toBase64(e) {
    return dr.toLocalBufferType(e).toString("base64");
  },
  fromISO88591(e) {
    return Buffer.from(e, "binary");
  },
  toISO88591(e) {
    return dr.toLocalBufferType(e).toString("binary");
  },
  fromHex(e) {
    return Buffer.from(e, "hex");
  },
  toHex(e) {
    return dr.toLocalBufferType(e).toString("hex");
  },
  toUTF8(e, r, t, a) {
    const n = t - r <= 20 ? Hl(e, r, t) : null;
    if (n != null)
      return n;
    const i = dr.toLocalBufferType(e).toString("utf8", r, t);
    if (a) {
      for (let s = 0; s < i.length; s++)
        if (i.charCodeAt(s) === 65533) {
          $l(e, r, t, !0);
          break;
        }
    }
    return i;
  },
  utf8ByteLength(e) {
    return Buffer.byteLength(e, "utf8");
  },
  encodeUTF8Into(e, r, t) {
    const a = Ny(e, r, t);
    return a ?? dr.toLocalBufferType(e).write(r, t, void 0, "utf8");
  },
  randomBytes: Py,
  swap32(e) {
    return dr.toLocalBufferType(e).swap32();
  }
};
function Ry() {
  const { navigator: e } = globalThis;
  return typeof e == "object" && e.product === "ReactNative";
}
function Ly(e) {
  if (e < 0)
    throw new RangeError(`The argument 'byteLength' is invalid. Received ${e}`);
  return Sa.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
const My = (() => {
  var r;
  const { crypto: e } = globalThis;
  if (e != null && typeof e.getRandomValues == "function")
    return (t) => e.getRandomValues(Sa.allocate(t));
  if (Ry()) {
    const { console: t } = globalThis;
    (r = t == null ? void 0 : t.warn) == null || r.call(t, "BSON: For React Native please polyfill crypto.getRandomValues, e.g. using: https://www.npmjs.com/package/react-native-get-random-values.");
  }
  return Ly;
})(), to = /(\d|[a-f])/i, Sa = {
  isUint8Array: nn,
  toLocalBufferType(e) {
    const r = (e == null ? void 0 : e[Symbol.toStringTag]) ?? Object.prototype.toString.call(e);
    if (r === "Uint8Array")
      return e;
    if (ArrayBuffer.isView(e))
      return new Uint8Array(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength));
    if (r === "ArrayBuffer" || r === "SharedArrayBuffer" || r === "[object ArrayBuffer]" || r === "[object SharedArrayBuffer]")
      return new Uint8Array(e);
    throw new J("Cannot make a Uint8Array from passed potentialBuffer.");
  },
  allocate(e) {
    if (typeof e != "number")
      throw new TypeError(`The "size" argument must be of type number. Received ${String(e)}`);
    return new Uint8Array(e);
  },
  allocateUnsafe(e) {
    return Sa.allocate(e);
  },
  compare(e, r) {
    if (e === r)
      return 0;
    const t = Math.min(e.length, r.length);
    for (let a = 0; a < t; a++) {
      if (e[a] < r[a])
        return -1;
      if (e[a] > r[a])
        return 1;
    }
    return e.length < r.length ? -1 : e.length > r.length ? 1 : 0;
  },
  concat(e) {
    if (e.length === 0)
      return Sa.allocate(0);
    let r = 0;
    for (const n of e)
      r += n.length;
    const t = Sa.allocate(r);
    let a = 0;
    for (const n of e)
      t.set(n, a), a += n.length;
    return t;
  },
  copy(e, r, t, a, n) {
    if (n !== void 0 && n < 0)
      throw new RangeError(`The value of "sourceEnd" is out of range. It must be >= 0. Received ${n}`);
    if (n = n ?? e.length, a !== void 0 && (a < 0 || a > n))
      throw new RangeError(`The value of "sourceStart" is out of range. It must be >= 0 and <= ${n}. Received ${a}`);
    if (a = a ?? 0, t !== void 0 && t < 0)
      throw new RangeError(`The value of "targetStart" is out of range. It must be >= 0. Received ${t}`);
    t = t ?? 0;
    const i = e.subarray(a, n), s = Math.min(i.length, r.length - t);
    return s <= 0 ? 0 : (r.set(i.subarray(0, s), t), s);
  },
  equals(e, r) {
    if (e.byteLength !== r.byteLength)
      return !1;
    for (let t = 0; t < e.byteLength; t++)
      if (e[t] !== r[t])
        return !1;
    return !0;
  },
  fromNumberArray(e) {
    return Uint8Array.from(e);
  },
  fromBase64(e) {
    return Uint8Array.from(atob(e), (r) => r.charCodeAt(0));
  },
  fromUTF8(e) {
    return new TextEncoder().encode(e);
  },
  toBase64(e) {
    return btoa(Sa.toISO88591(e));
  },
  fromISO88591(e) {
    return Uint8Array.from(e, (r) => r.charCodeAt(0) & 255);
  },
  toISO88591(e) {
    return Array.from(Uint16Array.from(e), (r) => String.fromCharCode(r)).join("");
  },
  fromHex(e) {
    const r = e.length % 2 === 0 ? e : e.slice(0, e.length - 1), t = [];
    for (let a = 0; a < r.length; a += 2) {
      const n = r[a], i = r[a + 1];
      if (!to.test(n) || !to.test(i))
        break;
      const s = Number.parseInt(`${n}${i}`, 16);
      t.push(s);
    }
    return Uint8Array.from(t);
  },
  toHex(e) {
    return Array.from(e, (r) => r.toString(16).padStart(2, "0")).join("");
  },
  toUTF8(e, r, t, a) {
    const n = t - r <= 20 ? Hl(e, r, t) : null;
    return n ?? $l(e, r, t, a);
  },
  utf8ByteLength(e) {
    return new TextEncoder().encode(e).byteLength;
  },
  encodeUTF8Into(e, r, t) {
    const a = new TextEncoder().encode(r);
    return e.set(a, t), a.byteLength;
  },
  randomBytes: My,
  swap32(e) {
    if (e.length % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let r = 0; r < e.length; r += 4) {
      const t = e[r], a = e[r + 1], n = e[r + 2], i = e[r + 3];
      e[r] = i, e[r + 1] = n, e[r + 2] = a, e[r + 3] = t;
    }
    return e;
  }
};
var vo;
const Uy = typeof Buffer == "function" && ((vo = Buffer.prototype) == null ? void 0 : vo._isBuffer) !== !0, X = Uy ? dr : Sa, un = Symbol.for("@@mdb.bson.type");
class nr {
  get [un]() {
    return this._bsontype;
  }
  get [Zi]() {
    return si;
  }
  [Symbol.for("nodejs.util.inspect.custom")](r, t, a) {
    return this.inspect(r, t, a);
  }
}
const Ka = new Float64Array(1), Ue = new Uint8Array(Ka.buffer, 0, 8);
Ka[0] = -1;
const gs = Ue[7] === 0, _e = {
  isBigEndian: gs,
  getNonnegativeInt32LE(e, r) {
    if (e[r + 3] > 127)
      throw new RangeError(`Size cannot be negative at offset: ${r}`);
    return e[r] | e[r + 1] << 8 | e[r + 2] << 16 | e[r + 3] << 24;
  },
  getInt32LE(e, r) {
    return e[r] | e[r + 1] << 8 | e[r + 2] << 16 | e[r + 3] << 24;
  },
  getUint32LE(e, r) {
    return e[r] + e[r + 1] * 256 + e[r + 2] * 65536 + e[r + 3] * 16777216;
  },
  getUint32BE(e, r) {
    return e[r + 3] + e[r + 2] * 256 + e[r + 1] * 65536 + e[r] * 16777216;
  },
  getBigInt64LE(e, r) {
    const t = BigInt(e[r + 4] + e[r + 5] * 256 + e[r + 6] * 65536 + (e[r + 7] << 24)), a = BigInt(e[r] + e[r + 1] * 256 + e[r + 2] * 65536 + e[r + 3] * 16777216);
    return (t << 32n) + a;
  },
  getFloat64LE: gs ? (e, r) => (Ue[7] = e[r], Ue[6] = e[r + 1], Ue[5] = e[r + 2], Ue[4] = e[r + 3], Ue[3] = e[r + 4], Ue[2] = e[r + 5], Ue[1] = e[r + 6], Ue[0] = e[r + 7], Ka[0]) : (e, r) => (Ue[0] = e[r], Ue[1] = e[r + 1], Ue[2] = e[r + 2], Ue[3] = e[r + 3], Ue[4] = e[r + 4], Ue[5] = e[r + 5], Ue[6] = e[r + 6], Ue[7] = e[r + 7], Ka[0]),
  setInt32BE(e, r, t) {
    return e[r + 3] = t, t >>>= 8, e[r + 2] = t, t >>>= 8, e[r + 1] = t, t >>>= 8, e[r] = t, 4;
  },
  setInt32LE(e, r, t) {
    return e[r] = t, t >>>= 8, e[r + 1] = t, t >>>= 8, e[r + 2] = t, t >>>= 8, e[r + 3] = t, 4;
  },
  setBigInt64LE(e, r, t) {
    const a = 0xffffffffn;
    let n = Number(t & a);
    e[r] = n, n >>= 8, e[r + 1] = n, n >>= 8, e[r + 2] = n, n >>= 8, e[r + 3] = n;
    let i = Number(t >> 32n & a);
    return e[r + 4] = i, i >>= 8, e[r + 5] = i, i >>= 8, e[r + 6] = i, i >>= 8, e[r + 7] = i, 8;
  },
  setFloat64LE: gs ? (e, r, t) => (Ka[0] = t, e[r] = Ue[7], e[r + 1] = Ue[6], e[r + 2] = Ue[5], e[r + 3] = Ue[4], e[r + 4] = Ue[3], e[r + 5] = Ue[2], e[r + 6] = Ue[1], e[r + 7] = Ue[0], 8) : (e, r, t) => (Ka[0] = t, e[r] = Ue[0], e[r + 1] = Ue[1], e[r + 2] = Ue[2], e[r + 3] = Ue[3], e[r + 4] = Ue[4], e[r + 5] = Ue[5], e[r + 6] = Ue[6], e[r + 7] = Ue[7], 8)
}, Be = class Be extends nr {
  constructor(t, a) {
    super();
    de(this, "buffer");
    de(this, "sub_type");
    de(this, "position");
    if (t != null && typeof t == "string" && !ArrayBuffer.isView(t) && !T0(t) && !Array.isArray(t))
      throw new J("Binary can only be constructed from Uint8Array or number[]");
    this.sub_type = (a ?? Be.BSON_BINARY_SUBTYPE_DEFAULT) & 255, t == null ? (this.buffer = X.allocate(Be.BUFFER_SIZE), this.position = 0) : (this.buffer = Array.isArray(t) ? X.fromNumberArray(t) : X.toLocalBufferType(t), this.position = this.buffer.byteLength);
  }
  get _bsontype() {
    return "Binary";
  }
  put(t) {
    if (typeof t == "string" && t.length !== 1)
      throw new J("only accepts single character String");
    if (typeof t != "number" && t.length !== 1)
      throw new J("only accepts single character Uint8Array or Array");
    let a;
    if (typeof t == "string" ? a = t.charCodeAt(0) : typeof t == "number" ? a = t : a = t[0], a < 0 || a > 255)
      throw new J("only accepts number in a valid unsigned byte range 0-255");
    if (this.buffer.byteLength > this.position)
      this.buffer[this.position++] = a;
    else {
      const n = X.allocate(Be.BUFFER_SIZE + this.buffer.length);
      n.set(this.buffer, 0), this.buffer = n, this.buffer[this.position++] = a;
    }
  }
  write(t, a) {
    if (a = typeof a == "number" ? a : this.position, this.buffer.byteLength < a + t.length) {
      const n = X.allocate(this.buffer.byteLength + t.length);
      n.set(this.buffer, 0), this.buffer = n;
    }
    if (ArrayBuffer.isView(t))
      this.buffer.set(X.toLocalBufferType(t), a), this.position = a + t.byteLength > this.position ? a + t.length : this.position;
    else if (typeof t == "string")
      throw new J("input cannot be string");
  }
  read(t, a) {
    a = a && a > 0 ? a : this.position;
    const n = t + a;
    return this.buffer.subarray(t, n > this.position ? this.position : n);
  }
  value() {
    return this.buffer.length === this.position ? this.buffer : this.buffer.subarray(0, this.position);
  }
  length() {
    return this.position;
  }
  toJSON() {
    return X.toBase64(this.buffer.subarray(0, this.position));
  }
  toString(t) {
    return t === "hex" ? X.toHex(this.buffer.subarray(0, this.position)) : t === "base64" ? X.toBase64(this.buffer.subarray(0, this.position)) : t === "utf8" || t === "utf-8" ? X.toUTF8(this.buffer, 0, this.position, !1) : X.toUTF8(this.buffer, 0, this.position, !1);
  }
  toExtendedJSON(t) {
    t = t || {}, this.sub_type === Be.SUBTYPE_VECTOR && Mr(this);
    const a = X.toBase64(this.buffer), n = Number(this.sub_type).toString(16);
    return t.legacy ? {
      $binary: a,
      $type: n.length === 1 ? "0" + n : n
    } : {
      $binary: {
        base64: a,
        subType: n.length === 1 ? "0" + n : n
      }
    };
  }
  toUUID() {
    if (this.sub_type === Be.SUBTYPE_UUID)
      return new Bt(this.buffer.subarray(0, this.position));
    throw new J(`Binary sub_type "${this.sub_type}" (${typeof this.sub_type}) is not supported for converting to UUID. Only 0x${Be.SUBTYPE_UUID.toString(16).padStart(2, "0")} is currently supported.`);
  }
  static createFromHexString(t, a) {
    return new Be(X.fromHex(t), a);
  }
  static createFromBase64(t, a) {
    return new Be(X.fromBase64(t), a);
  }
  static fromExtendedJSON(t, a) {
    a = a || {};
    let n, i;
    if ("$binary" in t ? a.legacy && typeof t.$binary == "string" && "$type" in t ? (i = t.$type ? parseInt(t.$type, 16) : 0, n = X.fromBase64(t.$binary)) : typeof t.$binary != "string" && (i = t.$binary.subType ? parseInt(t.$binary.subType, 16) : 0, n = X.fromBase64(t.$binary.base64)) : "$uuid" in t && (i = 4, n = Bt.bytesFromString(t.$uuid)), !n)
      throw new J(`Unexpected Binary Extended JSON format ${JSON.stringify(t)}`);
    return i === O0 ? new Bt(n) : new Be(n, i);
  }
  inspect(t, a, n) {
    n ?? (n = ar);
    const i = X.toBase64(this.buffer.subarray(0, this.position)), s = n(i, a), f = n(this.sub_type, a);
    return `Binary.createFromBase64(${s}, ${f})`;
  }
  toInt8Array() {
    if (this.sub_type !== Be.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Be.VECTOR_TYPE.Int8)
      throw new J("Binary datatype field is not Int8");
    return Mr(this), new Int8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toFloat32Array() {
    if (this.sub_type !== Be.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Be.VECTOR_TYPE.Float32)
      throw new J("Binary datatype field is not Float32");
    Mr(this);
    const t = new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
    return _e.isBigEndian && X.swap32(t), new Float32Array(t.buffer);
  }
  toPackedBits() {
    if (this.sub_type !== Be.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Be.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    return Mr(this), new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toBits() {
    if (this.sub_type !== Be.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Be.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    Mr(this);
    const a = (this.length() - 2) * 8 - this.buffer[1], n = new Int8Array(a);
    for (let i = 0; i < n.length; i++) {
      const s = i / 8 | 0, f = this.buffer[s + 2], o = 7 - i % 8, c = f >> o & 1;
      n[i] = c;
    }
    return n;
  }
  static fromInt8Array(t) {
    const a = X.allocate(t.byteLength + 2);
    a[0] = Be.VECTOR_TYPE.Int8, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2);
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromFloat32Array(t) {
    const a = X.allocate(t.byteLength + 2);
    a[0] = Be.VECTOR_TYPE.Float32, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2), _e.isBigEndian && X.swap32(new Uint8Array(a.buffer, 2));
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromPackedBits(t, a = 0) {
    const n = X.allocate(t.byteLength + 2);
    n[0] = Be.VECTOR_TYPE.PackedBit, n[1] = a, n.set(t, 2);
    const i = new this(n, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromBits(t) {
    const a = t.length + 7 >>> 3, n = new Uint8Array(a + 2);
    n[0] = Be.VECTOR_TYPE.PackedBit;
    const i = t.length % 8;
    n[1] = i === 0 ? 0 : 8 - i;
    for (let s = 0; s < t.length; s++) {
      const f = s >>> 3, o = t[s];
      if (o !== 0 && o !== 1)
        throw new J(`Invalid bit value at ${s}: must be 0 or 1, found ${t[s]}`);
      if (o === 0)
        continue;
      const c = 7 - s % 8;
      n[f + 2] |= o << c;
    }
    return new this(n, Be.SUBTYPE_VECTOR);
  }
};
de(Be, "BSON_BINARY_SUBTYPE_DEFAULT", 0), de(Be, "BUFFER_SIZE", 256), de(Be, "SUBTYPE_DEFAULT", 0), de(Be, "SUBTYPE_FUNCTION", 1), de(Be, "SUBTYPE_BYTE_ARRAY", 2), de(Be, "SUBTYPE_UUID_OLD", 3), de(Be, "SUBTYPE_UUID", 4), de(Be, "SUBTYPE_MD5", 5), de(Be, "SUBTYPE_ENCRYPTED", 6), de(Be, "SUBTYPE_COLUMN", 7), de(Be, "SUBTYPE_SENSITIVE", 8), de(Be, "SUBTYPE_VECTOR", 9), de(Be, "SUBTYPE_USER_DEFINED", 128), de(Be, "VECTOR_TYPE", Object.freeze({
  Int8: 3,
  Float32: 39,
  PackedBit: 16
}));
let xt = Be;
function Mr(e) {
  if (e.sub_type !== xt.SUBTYPE_VECTOR)
    return;
  const r = e.position, t = e.buffer[0], a = e.buffer[1];
  if ((t === xt.VECTOR_TYPE.Float32 || t === xt.VECTOR_TYPE.Int8) && a !== 0)
    throw new J("Invalid Vector: padding must be zero for int8 and float32 vectors");
  if (t === xt.VECTOR_TYPE.Float32 && r !== 0 && r - 2 !== 0 && (r - 2) % 4 !== 0)
    throw new J("Invalid Vector: Float32 vector must contain a multiple of 4 bytes");
  if (t === xt.VECTOR_TYPE.PackedBit && a !== 0 && r === 2)
    throw new J("Invalid Vector: padding must be zero for packed bit vectors that are empty");
  if (t === xt.VECTOR_TYPE.PackedBit && a > 7)
    throw new J(`Invalid Vector: padding must be a value between 0 and 7. found: ${a}`);
}
const vs = 16, Wy = /^[0-9A-F]{32}$/i, $y = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
class Bt extends xt {
  constructor(r) {
    let t;
    if (r == null)
      t = Bt.generate();
    else if (r instanceof Bt)
      t = X.toLocalBufferType(new Uint8Array(r.buffer));
    else if (ArrayBuffer.isView(r) && r.byteLength === vs)
      t = X.toLocalBufferType(r);
    else if (typeof r == "string")
      t = Bt.bytesFromString(r);
    else
      throw new J("Argument passed in UUID constructor must be a UUID, a 16 byte Buffer or a 32/36 character hex string (dashes excluded/included, format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).");
    super(t, O0);
  }
  get id() {
    return this.buffer;
  }
  set id(r) {
    this.buffer = r;
  }
  toHexString(r = !0) {
    return r ? [
      X.toHex(this.buffer.subarray(0, 4)),
      X.toHex(this.buffer.subarray(4, 6)),
      X.toHex(this.buffer.subarray(6, 8)),
      X.toHex(this.buffer.subarray(8, 10)),
      X.toHex(this.buffer.subarray(10, 16))
    ].join("-") : X.toHex(this.buffer);
  }
  toString(r) {
    return r === "hex" ? X.toHex(this.id) : r === "base64" ? X.toBase64(this.id) : this.toHexString();
  }
  toJSON() {
    return this.toHexString();
  }
  equals(r) {
    if (!r)
      return !1;
    if (r instanceof Bt)
      return X.equals(r.id, this.id);
    try {
      return X.equals(new Bt(r).id, this.id);
    } catch {
      return !1;
    }
  }
  toBinary() {
    return new xt(this.id, xt.SUBTYPE_UUID);
  }
  static generate() {
    const r = X.randomBytes(vs);
    return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, r;
  }
  static isValid(r) {
    return r ? typeof r == "string" ? Bt.isValidUUIDString(r) : nn(r) ? r.byteLength === vs : r._bsontype === "Binary" && r.sub_type === this.SUBTYPE_UUID && r.buffer.byteLength === 16 : !1;
  }
  static createFromHexString(r) {
    const t = Bt.bytesFromString(r);
    return new Bt(t);
  }
  static createFromBase64(r) {
    return new Bt(X.fromBase64(r));
  }
  static bytesFromString(r) {
    if (!Bt.isValidUUIDString(r))
      throw new J("UUID string representation must be 32 hex digits or canonical hyphenated representation");
    return X.fromHex(r.replace(/-/g, ""));
  }
  static isValidUUIDString(r) {
    return Wy.test(r) || $y.test(r);
  }
  inspect(r, t, a) {
    return a ?? (a = ar), `new UUID(${a(this.toHexString(), t)})`;
  }
}
class ca extends nr {
  constructor(t, a) {
    super();
    de(this, "code");
    de(this, "scope");
    this.code = t.toString(), this.scope = a ?? null;
  }
  get _bsontype() {
    return "Code";
  }
  toJSON() {
    return this.scope != null ? { code: this.code, scope: this.scope } : { code: this.code };
  }
  toExtendedJSON() {
    return this.scope ? { $code: this.code, $scope: this.scope } : { $code: this.code };
  }
  static fromExtendedJSON(t) {
    return new ca(t.$code, t.$scope);
  }
  inspect(t, a, n) {
    n ?? (n = ar);
    let i = n(this.code, a);
    const s = i.includes(`
`);
    this.scope != null && (i += `,${s ? `
` : " "}${n(this.scope, a)}`);
    const f = s && this.scope === null;
    return `new Code(${s ? `
` : ""}${i}${f ? `
` : ""})`;
  }
}
function Vl(e) {
  return e != null && typeof e == "object" && "$id" in e && e.$id != null && "$ref" in e && typeof e.$ref == "string" && (!("$db" in e) || "$db" in e && typeof e.$db == "string");
}
class Xr extends nr {
  constructor(t, a, n, i) {
    super();
    de(this, "collection");
    de(this, "oid");
    de(this, "db");
    de(this, "fields");
    const s = t.split(".");
    s.length === 2 && (n = s.shift(), t = s.shift()), this.collection = t, this.oid = a, this.db = n, this.fields = i || {};
  }
  get _bsontype() {
    return "DBRef";
  }
  get namespace() {
    return this.collection;
  }
  set namespace(t) {
    this.collection = t;
  }
  toJSON() {
    const t = Object.assign({
      $ref: this.collection,
      $id: this.oid
    }, this.fields);
    return this.db != null && (t.$db = this.db), t;
  }
  toExtendedJSON(t) {
    t = t || {};
    let a = {
      $ref: this.collection,
      $id: this.oid
    };
    return t.legacy || (this.db && (a.$db = this.db), a = Object.assign(a, this.fields)), a;
  }
  static fromExtendedJSON(t) {
    const a = Object.assign({}, t);
    return delete a.$ref, delete a.$id, delete a.$db, new Xr(t.$ref, t.$id, t.$db, a);
  }
  inspect(t, a, n) {
    n ?? (n = ar);
    const i = [
      n(this.namespace, a),
      n(this.oid, a),
      ...this.db ? [n(this.db, a)] : [],
      ...Object.keys(this.fields).length > 0 ? [n(this.fields, a)] : []
    ];
    return i[1] = n === ar ? `new ObjectId(${i[1]})` : i[1], `new DBRef(${i.join(", ")})`;
  }
}
function zl(e) {
  if (e === "")
    return e;
  let r = 0;
  const t = e[r] === "-", a = e[r] === "+";
  (a || t) && (r += 1);
  let n = !1;
  for (; r < e.length && e[r] === "0"; ++r)
    n = !0;
  return n ? `${t ? "-" : ""}${e.length === r ? "0" : e.slice(r)}` : a ? e.slice(1) : e;
}
function Hy(e, r) {
  r = r ?? 10;
  const t = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, r);
  return new RegExp(`[^-+${t}]`, "i").test(e) ? !1 : e;
}
let ur;
try {
  ur = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
} catch {
}
const ro = 65536, Vy = 1 << 24, Ja = ro * ro, jl = Ja * Ja, ao = jl / 2, no = {}, io = {}, zy = 20, jy = /^(\+?0|(\+|-)?[1-9][0-9]*)$/, K = class K extends nr {
  constructor(t = 0, a, n) {
    super();
    de(this, "high");
    de(this, "low");
    de(this, "unsigned");
    const i = typeof a == "boolean" ? a : !!n, s = typeof a == "number" ? a : 0, f = typeof t == "string" ? K.fromString(t, i) : typeof t == "bigint" ? K.fromBigInt(t, i) : { low: t | 0, high: s | 0, unsigned: i };
    this.low = f.low, this.high = f.high, this.unsigned = f.unsigned;
  }
  get _bsontype() {
    return "Long";
  }
  get __isLong__() {
    return !0;
  }
  static fromBits(t, a, n) {
    return new K(t, a, n);
  }
  static fromInt(t, a) {
    let n, i, s;
    return a ? (t >>>= 0, (s = 0 <= t && t < 256) && (i = io[t], i) ? i : (n = K.fromBits(t, (t | 0) < 0 ? -1 : 0, !0), s && (io[t] = n), n)) : (t |= 0, (s = -128 <= t && t < 128) && (i = no[t], i) ? i : (n = K.fromBits(t, t < 0 ? -1 : 0, !1), s && (no[t] = n), n));
  }
  static fromNumber(t, a) {
    if (isNaN(t))
      return a ? K.UZERO : K.ZERO;
    if (a) {
      if (t < 0)
        return K.UZERO;
      if (t >= jl)
        return K.MAX_UNSIGNED_VALUE;
    } else {
      if (t <= -ao)
        return K.MIN_VALUE;
      if (t + 1 >= ao)
        return K.MAX_VALUE;
    }
    return t < 0 ? K.fromNumber(-t, a).neg() : K.fromBits(t % Ja | 0, t / Ja | 0, a);
  }
  static fromBigInt(t, a) {
    const n = 0xffffffffn, i = 32n;
    return new K(Number(t & n), Number(t >> i & n), a);
  }
  static _fromString(t, a, n) {
    if (t.length === 0)
      throw new J("empty string");
    if (n < 2 || 36 < n)
      throw new J("radix");
    let i;
    if ((i = t.indexOf("-")) > 0)
      throw new J("interior hyphen");
    if (i === 0)
      return K._fromString(t.substring(1), a, n).neg();
    const s = K.fromNumber(Math.pow(n, 8));
    let f = K.ZERO;
    for (let o = 0; o < t.length; o += 8) {
      const c = Math.min(8, t.length - o), l = parseInt(t.substring(o, o + c), n);
      if (c < 8) {
        const u = K.fromNumber(Math.pow(n, c));
        f = f.mul(u).add(K.fromNumber(l));
      } else
        f = f.mul(s), f = f.add(K.fromNumber(l));
    }
    return f.unsigned = a, f;
  }
  static fromStringStrict(t, a, n) {
    let i = !1;
    if (typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), t.trim() !== t)
      throw new J(`Input: '${t}' contains leading and/or trailing whitespace`);
    if (!Hy(t, n))
      throw new J(`Input: '${t}' contains invalid characters for radix: ${n}`);
    const s = zl(t), f = K._fromString(s, i, n);
    if (f.toString(n).toLowerCase() !== s.toLowerCase())
      throw new J(`Input: ${t} is not representable as ${f.unsigned ? "an unsigned" : "a signed"} 64-bit Long ${n != null ? `with radix: ${n}` : ""}`);
    return f;
  }
  static fromString(t, a, n) {
    let i = !1;
    return typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), t === "NaN" && n < 24 || (t === "Infinity" || t === "+Infinity" || t === "-Infinity") && n < 35 ? K.ZERO : K._fromString(t, i, n);
  }
  static fromBytes(t, a, n) {
    return n ? K.fromBytesLE(t, a) : K.fromBytesBE(t, a);
  }
  static fromBytesLE(t, a) {
    return new K(t[0] | t[1] << 8 | t[2] << 16 | t[3] << 24, t[4] | t[5] << 8 | t[6] << 16 | t[7] << 24, a);
  }
  static fromBytesBE(t, a) {
    return new K(t[4] << 24 | t[5] << 16 | t[6] << 8 | t[7], t[0] << 24 | t[1] << 16 | t[2] << 8 | t[3], a);
  }
  static isLong(t) {
    return t != null && typeof t == "object" && "__isLong__" in t && t.__isLong__ === !0;
  }
  static fromValue(t, a) {
    return typeof t == "number" ? K.fromNumber(t, a) : typeof t == "string" ? K.fromString(t, a) : K.fromBits(t.low, t.high, typeof a == "boolean" ? a : t.unsigned);
  }
  add(t) {
    K.isLong(t) || (t = K.fromValue(t));
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, f = t.high >>> 16, o = t.high & 65535, c = t.low >>> 16, l = t.low & 65535;
    let u = 0, h = 0, x = 0, p = 0;
    return p += s + l, x += p >>> 16, p &= 65535, x += i + c, h += x >>> 16, x &= 65535, h += n + o, u += h >>> 16, h &= 65535, u += a + f, u &= 65535, K.fromBits(x << 16 | p, u << 16 | h, this.unsigned);
  }
  and(t) {
    return K.isLong(t) || (t = K.fromValue(t)), K.fromBits(this.low & t.low, this.high & t.high, this.unsigned);
  }
  compare(t) {
    if (K.isLong(t) || (t = K.fromValue(t)), this.eq(t))
      return 0;
    const a = this.isNegative(), n = t.isNegative();
    return a && !n ? -1 : !a && n ? 1 : this.unsigned ? t.high >>> 0 > this.high >>> 0 || t.high === this.high && t.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(t).isNegative() ? -1 : 1;
  }
  comp(t) {
    return this.compare(t);
  }
  divide(t) {
    if (K.isLong(t) || (t = K.fromValue(t)), t.isZero())
      throw new J("division by zero");
    if (ur) {
      if (!this.unsigned && this.high === -2147483648 && t.low === -1 && t.high === -1)
        return this;
      const s = (this.unsigned ? ur.div_u : ur.div_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(s, ur.get_high(), this.unsigned);
    }
    if (this.isZero())
      return this.unsigned ? K.UZERO : K.ZERO;
    let a, n, i;
    if (this.unsigned) {
      if (t.unsigned || (t = t.toUnsigned()), t.gt(this))
        return K.UZERO;
      if (t.gt(this.shru(1)))
        return K.UONE;
      i = K.UZERO;
    } else {
      if (this.eq(K.MIN_VALUE))
        return t.eq(K.ONE) || t.eq(K.NEG_ONE) ? K.MIN_VALUE : t.eq(K.MIN_VALUE) ? K.ONE : (a = this.shr(1).div(t).shl(1), a.eq(K.ZERO) ? t.isNegative() ? K.ONE : K.NEG_ONE : (n = this.sub(t.mul(a)), i = a.add(n.div(t)), i));
      if (t.eq(K.MIN_VALUE))
        return this.unsigned ? K.UZERO : K.ZERO;
      if (this.isNegative())
        return t.isNegative() ? this.neg().div(t.neg()) : this.neg().div(t).neg();
      if (t.isNegative())
        return this.div(t.neg()).neg();
      i = K.ZERO;
    }
    for (n = this; n.gte(t); ) {
      a = Math.max(1, Math.floor(n.toNumber() / t.toNumber()));
      const s = Math.ceil(Math.log(a) / Math.LN2), f = s <= 48 ? 1 : Math.pow(2, s - 48);
      let o = K.fromNumber(a), c = o.mul(t);
      for (; c.isNegative() || c.gt(n); )
        a -= f, o = K.fromNumber(a, this.unsigned), c = o.mul(t);
      o.isZero() && (o = K.ONE), i = i.add(o), n = n.sub(c);
    }
    return i;
  }
  div(t) {
    return this.divide(t);
  }
  equals(t) {
    return K.isLong(t) || (t = K.fromValue(t)), this.unsigned !== t.unsigned && this.high >>> 31 === 1 && t.high >>> 31 === 1 ? !1 : this.high === t.high && this.low === t.low;
  }
  eq(t) {
    return this.equals(t);
  }
  getHighBits() {
    return this.high;
  }
  getHighBitsUnsigned() {
    return this.high >>> 0;
  }
  getLowBits() {
    return this.low;
  }
  getLowBitsUnsigned() {
    return this.low >>> 0;
  }
  getNumBitsAbs() {
    if (this.isNegative())
      return this.eq(K.MIN_VALUE) ? 64 : this.neg().getNumBitsAbs();
    const t = this.high !== 0 ? this.high : this.low;
    let a;
    for (a = 31; a > 0 && !(t & 1 << a); a--)
      ;
    return this.high !== 0 ? a + 33 : a + 1;
  }
  greaterThan(t) {
    return this.comp(t) > 0;
  }
  gt(t) {
    return this.greaterThan(t);
  }
  greaterThanOrEqual(t) {
    return this.comp(t) >= 0;
  }
  gte(t) {
    return this.greaterThanOrEqual(t);
  }
  ge(t) {
    return this.greaterThanOrEqual(t);
  }
  isEven() {
    return (this.low & 1) === 0;
  }
  isNegative() {
    return !this.unsigned && this.high < 0;
  }
  isOdd() {
    return (this.low & 1) === 1;
  }
  isPositive() {
    return this.unsigned || this.high >= 0;
  }
  isZero() {
    return this.high === 0 && this.low === 0;
  }
  lessThan(t) {
    return this.comp(t) < 0;
  }
  lt(t) {
    return this.lessThan(t);
  }
  lessThanOrEqual(t) {
    return this.comp(t) <= 0;
  }
  lte(t) {
    return this.lessThanOrEqual(t);
  }
  modulo(t) {
    if (K.isLong(t) || (t = K.fromValue(t)), ur) {
      const a = (this.unsigned ? ur.rem_u : ur.rem_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(a, ur.get_high(), this.unsigned);
    }
    return this.sub(this.div(t).mul(t));
  }
  mod(t) {
    return this.modulo(t);
  }
  rem(t) {
    return this.modulo(t);
  }
  multiply(t) {
    if (this.isZero())
      return K.ZERO;
    if (K.isLong(t) || (t = K.fromValue(t)), ur) {
      const d = ur.mul(this.low, this.high, t.low, t.high);
      return K.fromBits(d, ur.get_high(), this.unsigned);
    }
    if (t.isZero())
      return K.ZERO;
    if (this.eq(K.MIN_VALUE))
      return t.isOdd() ? K.MIN_VALUE : K.ZERO;
    if (t.eq(K.MIN_VALUE))
      return this.isOdd() ? K.MIN_VALUE : K.ZERO;
    if (this.isNegative())
      return t.isNegative() ? this.neg().mul(t.neg()) : this.neg().mul(t).neg();
    if (t.isNegative())
      return this.mul(t.neg()).neg();
    if (this.lt(K.TWO_PWR_24) && t.lt(K.TWO_PWR_24))
      return K.fromNumber(this.toNumber() * t.toNumber(), this.unsigned);
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, f = t.high >>> 16, o = t.high & 65535, c = t.low >>> 16, l = t.low & 65535;
    let u = 0, h = 0, x = 0, p = 0;
    return p += s * l, x += p >>> 16, p &= 65535, x += i * l, h += x >>> 16, x &= 65535, x += s * c, h += x >>> 16, x &= 65535, h += n * l, u += h >>> 16, h &= 65535, h += i * c, u += h >>> 16, h &= 65535, h += s * o, u += h >>> 16, h &= 65535, u += a * l + n * c + i * o + s * f, u &= 65535, K.fromBits(x << 16 | p, u << 16 | h, this.unsigned);
  }
  mul(t) {
    return this.multiply(t);
  }
  negate() {
    return !this.unsigned && this.eq(K.MIN_VALUE) ? K.MIN_VALUE : this.not().add(K.ONE);
  }
  neg() {
    return this.negate();
  }
  not() {
    return K.fromBits(~this.low, ~this.high, this.unsigned);
  }
  notEquals(t) {
    return !this.equals(t);
  }
  neq(t) {
    return this.notEquals(t);
  }
  ne(t) {
    return this.notEquals(t);
  }
  or(t) {
    return K.isLong(t) || (t = K.fromValue(t)), K.fromBits(this.low | t.low, this.high | t.high, this.unsigned);
  }
  shiftLeft(t) {
    return K.isLong(t) && (t = t.toInt()), (t &= 63) === 0 ? this : t < 32 ? K.fromBits(this.low << t, this.high << t | this.low >>> 32 - t, this.unsigned) : K.fromBits(0, this.low << t - 32, this.unsigned);
  }
  shl(t) {
    return this.shiftLeft(t);
  }
  shiftRight(t) {
    return K.isLong(t) && (t = t.toInt()), (t &= 63) === 0 ? this : t < 32 ? K.fromBits(this.low >>> t | this.high << 32 - t, this.high >> t, this.unsigned) : K.fromBits(this.high >> t - 32, this.high >= 0 ? 0 : -1, this.unsigned);
  }
  shr(t) {
    return this.shiftRight(t);
  }
  shiftRightUnsigned(t) {
    if (K.isLong(t) && (t = t.toInt()), t &= 63, t === 0)
      return this;
    {
      const a = this.high;
      if (t < 32) {
        const n = this.low;
        return K.fromBits(n >>> t | a << 32 - t, a >>> t, this.unsigned);
      } else return t === 32 ? K.fromBits(a, 0, this.unsigned) : K.fromBits(a >>> t - 32, 0, this.unsigned);
    }
  }
  shr_u(t) {
    return this.shiftRightUnsigned(t);
  }
  shru(t) {
    return this.shiftRightUnsigned(t);
  }
  subtract(t) {
    return K.isLong(t) || (t = K.fromValue(t)), this.add(t.neg());
  }
  sub(t) {
    return this.subtract(t);
  }
  toInt() {
    return this.unsigned ? this.low >>> 0 : this.low;
  }
  toNumber() {
    return this.unsigned ? (this.high >>> 0) * Ja + (this.low >>> 0) : this.high * Ja + (this.low >>> 0);
  }
  toBigInt() {
    return BigInt(this.toString());
  }
  toBytes(t) {
    return t ? this.toBytesLE() : this.toBytesBE();
  }
  toBytesLE() {
    const t = this.high, a = this.low;
    return [
      a & 255,
      a >>> 8 & 255,
      a >>> 16 & 255,
      a >>> 24,
      t & 255,
      t >>> 8 & 255,
      t >>> 16 & 255,
      t >>> 24
    ];
  }
  toBytesBE() {
    const t = this.high, a = this.low;
    return [
      t >>> 24,
      t >>> 16 & 255,
      t >>> 8 & 255,
      t & 255,
      a >>> 24,
      a >>> 16 & 255,
      a >>> 8 & 255,
      a & 255
    ];
  }
  toSigned() {
    return this.unsigned ? K.fromBits(this.low, this.high, !1) : this;
  }
  toString(t) {
    if (t = t || 10, t < 2 || 36 < t)
      throw new J("radix");
    if (this.isZero())
      return "0";
    if (this.isNegative())
      if (this.eq(K.MIN_VALUE)) {
        const s = K.fromNumber(t), f = this.div(s), o = f.mul(s).sub(this);
        return f.toString(t) + o.toInt().toString(t);
      } else
        return "-" + this.neg().toString(t);
    const a = K.fromNumber(Math.pow(t, 6), this.unsigned);
    let n = this, i = "";
    for (; ; ) {
      const s = n.div(a);
      let o = (n.sub(s.mul(a)).toInt() >>> 0).toString(t);
      if (n = s, n.isZero())
        return o + i;
      for (; o.length < 6; )
        o = "0" + o;
      i = "" + o + i;
    }
  }
  toUnsigned() {
    return this.unsigned ? this : K.fromBits(this.low, this.high, !0);
  }
  xor(t) {
    return K.isLong(t) || (t = K.fromValue(t)), K.fromBits(this.low ^ t.low, this.high ^ t.high, this.unsigned);
  }
  eqz() {
    return this.isZero();
  }
  le(t) {
    return this.lessThanOrEqual(t);
  }
  toExtendedJSON(t) {
    return t && t.relaxed ? this.toNumber() : { $numberLong: this.toString() };
  }
  static fromExtendedJSON(t, a) {
    const { useBigInt64: n = !1, relaxed: i = !0 } = { ...a };
    if (t.$numberLong.length > zy)
      throw new J("$numberLong string is too long");
    if (!jy.test(t.$numberLong))
      throw new J(`$numberLong string "${t.$numberLong}" is in an invalid format`);
    if (n) {
      const f = BigInt(t.$numberLong);
      return BigInt.asIntN(64, f);
    }
    const s = K.fromString(t.$numberLong);
    return i ? s.toNumber() : s;
  }
  inspect(t, a, n) {
    n ?? (n = ar);
    const i = n(this.toString(), a), s = this.unsigned ? `, ${n(this.unsigned, a)}` : "";
    return `new Long(${i}${s})`;
  }
};
de(K, "TWO_PWR_24", K.fromInt(Vy)), de(K, "MAX_UNSIGNED_VALUE", K.fromBits(-1, -1, !0)), de(K, "ZERO", K.fromInt(0)), de(K, "UZERO", K.fromInt(0, !0)), de(K, "ONE", K.fromInt(1)), de(K, "UONE", K.fromInt(1, !0)), de(K, "NEG_ONE", K.fromInt(-1)), de(K, "MAX_VALUE", K.fromBits(-1, 2147483647, !1)), de(K, "MIN_VALUE", K.fromBits(0, -2147483648, !1));
let ve = K;
const Gy = /^(\+|-)?(\d+|(\d*\.\d*))?(E|e)?([-+])?(\d+)?$/, Xy = /^(\+|-)?(Infinity|inf)$/i, Yy = /^(\+|-)?NaN$/i, Va = 6111, Sn = -6176, so = 6176, fo = 34, ws = X.fromNumberArray([
  124,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
].reverse()), oo = X.fromNumberArray([
  248,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
].reverse()), co = X.fromNumberArray([
  120,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0
].reverse()), Ky = /^([-+])?(\d+)?$/, Jy = 31, lo = 16383, Zy = 30, qy = 31;
function uo(e) {
  return !isNaN(parseInt(e, 10));
}
function Qy(e) {
  const r = ve.fromNumber(1e9);
  let t = ve.fromNumber(0);
  if (!e.parts[0] && !e.parts[1] && !e.parts[2] && !e.parts[3])
    return { quotient: e, rem: t };
  for (let a = 0; a <= 3; a++)
    t = t.shiftLeft(32), t = t.add(new ve(e.parts[a], 0)), e.parts[a] = t.div(r).low, t = t.modulo(r);
  return { quotient: e, rem: t };
}
function eS(e, r) {
  if (!e && !r)
    return { high: ve.fromNumber(0), low: ve.fromNumber(0) };
  const t = e.shiftRightUnsigned(32), a = new ve(e.getLowBits(), 0), n = r.shiftRightUnsigned(32), i = new ve(r.getLowBits(), 0);
  let s = t.multiply(n), f = t.multiply(i);
  const o = a.multiply(n);
  let c = a.multiply(i);
  return s = s.add(f.shiftRightUnsigned(32)), f = new ve(f.getLowBits(), 0).add(o).add(c.shiftRightUnsigned(32)), s = s.add(f.shiftRightUnsigned(32)), c = f.shiftLeft(32).add(new ve(c.getLowBits(), 0)), { high: s, low: c };
}
function tS(e, r) {
  const t = e.high >>> 0, a = r.high >>> 0;
  if (t < a)
    return !0;
  if (t === a) {
    const n = e.low >>> 0, i = r.low >>> 0;
    if (n < i)
      return !0;
  }
  return !1;
}
function wr(e, r) {
  throw new J(`"${e}" is not a valid Decimal128 string - ${r}`);
}
class Vt extends nr {
  constructor(t) {
    super();
    de(this, "bytes");
    if (typeof t == "string")
      this.bytes = Vt.fromString(t).bytes;
    else if (t instanceof Uint8Array || nn(t)) {
      if (t.byteLength !== 16)
        throw new J("Decimal128 must take a Buffer of 16 bytes");
      this.bytes = t;
    } else
      throw new J("Decimal128 must take a Buffer or string");
  }
  get _bsontype() {
    return "Decimal128";
  }
  static fromString(t) {
    return Vt._fromString(t, { allowRounding: !1 });
  }
  static fromStringWithRounding(t) {
    return Vt._fromString(t, { allowRounding: !0 });
  }
  static _fromString(t, a) {
    let n = !1, i = !1, s = !1, f = !1, o = 0, c = 0, l = 0, u = 0, h = 0;
    const x = [0];
    let p = 0, d = 0, m = 0, w = 0, S = new ve(0, 0), v = new ve(0, 0), N = 0, E = 0;
    if (t.length >= 7e3)
      throw new J("" + t + " not a valid Decimal128 string");
    const O = t.match(Gy), T = t.match(Xy), U = t.match(Yy);
    if (!O && !T && !U || t.length === 0)
      throw new J("" + t + " not a valid Decimal128 string");
    if (O) {
      const B = O[2], Y = O[4], ue = O[5], W = O[6];
      Y && W === void 0 && wr(t, "missing exponent power"), Y && B === void 0 && wr(t, "missing exponent base"), Y === void 0 && (ue || W) && wr(t, "missing e before exponent");
    }
    if ((t[E] === "+" || t[E] === "-") && (i = !0, n = t[E++] === "-"), !uo(t[E]) && t[E] !== ".") {
      if (t[E] === "i" || t[E] === "I")
        return new Vt(n ? oo : co);
      if (t[E] === "N")
        return new Vt(ws);
    }
    for (; uo(t[E]) || t[E] === "."; ) {
      if (t[E] === ".") {
        s && wr(t, "contains multiple periods"), s = !0, E = E + 1;
        continue;
      }
      p < fo && (t[E] !== "0" || f) && (f || (h = c), f = !0, x[d++] = parseInt(t[E], 10), p = p + 1), f && (l = l + 1), s && (u = u + 1), c = c + 1, E = E + 1;
    }
    if (s && !c)
      throw new J("" + t + " not a valid Decimal128 string");
    if (t[E] === "e" || t[E] === "E") {
      const B = t.substr(++E).match(Ky);
      if (!B || !B[2])
        return new Vt(ws);
      w = parseInt(B[0], 10), E = E + B[0].length;
    }
    if (t[E])
      return new Vt(ws);
    if (!p)
      x[0] = 0, l = 1, p = 1, o = 0;
    else if (m = p - 1, o = l, o !== 1)
      for (; t[h + o - 1 + Number(i) + Number(s)] === "0"; )
        o = o - 1;
    for (w <= u && u > w + 16384 ? w = Sn : w = w - u; w > Va; ) {
      if (m = m + 1, m >= fo) {
        if (o === 0) {
          w = Va;
          break;
        }
        wr(t, "overflow");
      }
      w = w - 1;
    }
    if (a.allowRounding) {
      for (; w < Sn || p < l; ) {
        if (m === 0 && o < p) {
          w = Sn, o = 0;
          break;
        }
        if (p < l ? l = l - 1 : m = m - 1, w < Va)
          w = w + 1;
        else {
          if (x.join("").match(/^0+$/)) {
            w = Va;
            break;
          }
          wr(t, "overflow");
        }
      }
      if (m + 1 < o) {
        let B = c;
        s && (h = h + 1, B = B + 1), i && (h = h + 1, B = B + 1);
        const Y = parseInt(t[h + m + 1], 10);
        let ue = 0;
        if (Y >= 5 && (ue = 1, Y === 5)) {
          ue = x[m] % 2 === 1 ? 1 : 0;
          for (let W = h + m + 2; W < B; W++)
            if (parseInt(t[W], 10)) {
              ue = 1;
              break;
            }
        }
        if (ue) {
          let W = m;
          for (; W >= 0 && ++x[W] > 9; W--)
            if (x[W] = 0, W === 0)
              if (w < Va)
                w = w + 1, x[W] = 1;
              else
                return new Vt(n ? oo : co);
        }
      }
    } else {
      for (; w < Sn || p < l; ) {
        if (m === 0) {
          if (o === 0) {
            w = Sn;
            break;
          }
          wr(t, "exponent underflow");
        }
        p < l ? (t[l - 1 + Number(i) + Number(s)] !== "0" && o !== 0 && wr(t, "inexact rounding"), l = l - 1) : (x[m] !== 0 && wr(t, "inexact rounding"), m = m - 1), w < Va ? w = w + 1 : wr(t, "overflow");
      }
      m + 1 < o && (s && (h = h + 1), i && (h = h + 1), parseInt(t[h + m + 1], 10) !== 0 && wr(t, "inexact rounding"));
    }
    if (S = ve.fromNumber(0), v = ve.fromNumber(0), o === 0)
      S = ve.fromNumber(0), v = ve.fromNumber(0);
    else if (m < 17) {
      let B = 0;
      for (v = ve.fromNumber(x[B++]), S = new ve(0, 0); B <= m; B++)
        v = v.multiply(ve.fromNumber(10)), v = v.add(ve.fromNumber(x[B]));
    } else {
      let B = 0;
      for (S = ve.fromNumber(x[B++]); B <= m - 17; B++)
        S = S.multiply(ve.fromNumber(10)), S = S.add(ve.fromNumber(x[B]));
      for (v = ve.fromNumber(x[B++]); B <= m; B++)
        v = v.multiply(ve.fromNumber(10)), v = v.add(ve.fromNumber(x[B]));
    }
    const C = eS(S, ve.fromString("100000000000000000"));
    C.low = C.low.add(v), tS(C.low, v) && (C.high = C.high.add(ve.fromNumber(1))), N = w + so;
    const D = { low: ve.fromNumber(0), high: ve.fromNumber(0) };
    C.high.shiftRightUnsigned(49).and(ve.fromNumber(1)).equals(ve.fromNumber(1)) ? (D.high = D.high.or(ve.fromNumber(3).shiftLeft(61)), D.high = D.high.or(ve.fromNumber(N).and(ve.fromNumber(16383).shiftLeft(47))), D.high = D.high.or(C.high.and(ve.fromNumber(140737488355327)))) : (D.high = D.high.or(ve.fromNumber(N & 16383).shiftLeft(49)), D.high = D.high.or(C.high.and(ve.fromNumber(562949953421311)))), D.low = C.low, n && (D.high = D.high.or(ve.fromString("9223372036854775808")));
    const M = X.allocateUnsafe(16);
    return E = 0, M[E++] = D.low.low & 255, M[E++] = D.low.low >> 8 & 255, M[E++] = D.low.low >> 16 & 255, M[E++] = D.low.low >> 24 & 255, M[E++] = D.low.high & 255, M[E++] = D.low.high >> 8 & 255, M[E++] = D.low.high >> 16 & 255, M[E++] = D.low.high >> 24 & 255, M[E++] = D.high.low & 255, M[E++] = D.high.low >> 8 & 255, M[E++] = D.high.low >> 16 & 255, M[E++] = D.high.low >> 24 & 255, M[E++] = D.high.high & 255, M[E++] = D.high.high >> 8 & 255, M[E++] = D.high.high >> 16 & 255, M[E++] = D.high.high >> 24 & 255, new Vt(M);
  }
  toString() {
    let t, a = 0;
    const n = new Array(36);
    for (let E = 0; E < n.length; E++)
      n[E] = 0;
    let i = 0, s = !1, f, o = { parts: [0, 0, 0, 0] }, c, l;
    const u = [];
    i = 0;
    const h = this.bytes, x = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, p = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, d = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, m = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24;
    i = 0, {
      low: new ve(x, p),
      high: new ve(d, m)
    }.high.lessThan(ve.ZERO) && u.push("-");
    const S = m >> 26 & Jy;
    if (S >> 3 === 3) {
      if (S === Zy)
        return u.join("") + "Infinity";
      if (S === qy)
        return "NaN";
      t = m >> 15 & lo, f = 8 + (m >> 14 & 1);
    } else
      f = m >> 14 & 7, t = m >> 17 & lo;
    const v = t - so;
    if (o.parts[0] = (m & 16383) + ((f & 15) << 14), o.parts[1] = d, o.parts[2] = p, o.parts[3] = x, o.parts[0] === 0 && o.parts[1] === 0 && o.parts[2] === 0 && o.parts[3] === 0)
      s = !0;
    else
      for (l = 3; l >= 0; l--) {
        let E = 0;
        const O = Qy(o);
        if (o = O.quotient, E = O.rem.low, !!E)
          for (c = 8; c >= 0; c--)
            n[l * 9 + c] = E % 10, E = Math.floor(E / 10);
      }
    if (s)
      a = 1, n[i] = 0;
    else
      for (a = 36; !n[i]; )
        a = a - 1, i = i + 1;
    const N = a - 1 + v;
    if (N >= 34 || N <= -7 || v > 0) {
      if (a > 34)
        return u.push("0"), v > 0 ? u.push(`E+${v}`) : v < 0 && u.push(`E${v}`), u.join("");
      u.push(`${n[i++]}`), a = a - 1, a && u.push(".");
      for (let E = 0; E < a; E++)
        u.push(`${n[i++]}`);
      u.push("E"), N > 0 ? u.push(`+${N}`) : u.push(`${N}`);
    } else if (v >= 0)
      for (let E = 0; E < a; E++)
        u.push(`${n[i++]}`);
    else {
      let E = a + v;
      if (E > 0)
        for (let O = 0; O < E; O++)
          u.push(`${n[i++]}`);
      else
        u.push("0");
      for (u.push("."); E++ < 0; )
        u.push("0");
      for (let O = 0; O < a - Math.max(E - 1, 0); O++)
        u.push(`${n[i++]}`);
    }
    return u.join("");
  }
  toJSON() {
    return { $numberDecimal: this.toString() };
  }
  toExtendedJSON() {
    return { $numberDecimal: this.toString() };
  }
  static fromExtendedJSON(t) {
    return Vt.fromString(t.$numberDecimal);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new Decimal128(${n(this.toString(), a)})`;
  }
}
class yr extends nr {
  constructor(t) {
    super();
    de(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t;
  }
  get _bsontype() {
    return "Double";
  }
  static fromString(t) {
    const a = Number(t);
    if (t === "NaN")
      return new yr(NaN);
    if (t === "Infinity")
      return new yr(1 / 0);
    if (t === "-Infinity")
      return new yr(-1 / 0);
    if (!Number.isFinite(a))
      throw new J(`Input: ${t} is not representable as a Double`);
    if (t.trim() !== t)
      throw new J(`Input: '${t}' contains whitespace`);
    if (t === "")
      throw new J("Input is an empty string");
    if (/[^-0-9.+eE]/.test(t))
      throw new J(`Input: '${t}' is not in decimal or exponential notation`);
    return new yr(a);
  }
  valueOf() {
    return this.value;
  }
  toJSON() {
    return this.value;
  }
  toString(t) {
    return this.value.toString(t);
  }
  toExtendedJSON(t) {
    return t && (t.legacy || t.relaxed && isFinite(this.value)) ? this.value : Object.is(Math.sign(this.value), -0) ? { $numberDouble: "-0.0" } : {
      $numberDouble: Number.isInteger(this.value) ? this.value.toFixed(1) : this.value.toString()
    };
  }
  static fromExtendedJSON(t, a) {
    const n = parseFloat(t.$numberDouble);
    return a && a.relaxed ? n : new yr(n);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new Double(${n(this.value, a)})`;
  }
}
class la extends nr {
  constructor(t) {
    super();
    de(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t | 0;
  }
  get _bsontype() {
    return "Int32";
  }
  static fromString(t) {
    const a = zl(t), n = Number(t);
    if (fi < n)
      throw new J(`Input: '${t}' is larger than the maximum value for Int32`);
    if (oi > n)
      throw new J(`Input: '${t}' is smaller than the minimum value for Int32`);
    if (Number.isSafeInteger(n)) {
      if (n.toString() !== a)
        throw new J(`Input: '${t}' is not a valid Int32 string`);
    } else throw new J(`Input: '${t}' is not a safe integer`);
    return new la(n);
  }
  valueOf() {
    return this.value;
  }
  toString(t) {
    return this.value.toString(t);
  }
  toJSON() {
    return this.value;
  }
  toExtendedJSON(t) {
    return t && (t.relaxed || t.legacy) ? this.value : { $numberInt: this.value.toString() };
  }
  static fromExtendedJSON(t, a) {
    return a && a.relaxed ? parseInt(t.$numberInt, 10) : new la(t.$numberInt);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new Int32(${n(this.value, a)})`;
  }
}
class hn extends nr {
  get _bsontype() {
    return "MaxKey";
  }
  toExtendedJSON() {
    return { $maxKey: 1 };
  }
  static fromExtendedJSON() {
    return new hn();
  }
  inspect() {
    return "new MaxKey()";
  }
}
class dn extends nr {
  get _bsontype() {
    return "MinKey";
  }
  toExtendedJSON() {
    return { $minKey: 1 };
  }
  static fromExtendedJSON() {
    return new dn();
  }
  inspect() {
    return "new MinKey()";
  }
}
const En = /* @__PURE__ */ new WeakMap(), Zt = [];
for (let e = 0; e < 256; e++)
  Zt.push(e.toString(16).padStart(2, "0"));
const Qi = new Int8Array(103);
for (let e = 48; e <= 57; e++)
  Qi[e] = e - 48;
for (let e = 65; e <= 70; e++)
  Qi[e] = e - 55;
for (let e = 97; e <= 102; e++)
  Qi[e] = e - 87;
var i, s, f, o;
const He = class He extends nr {
  constructor(t, a) {
    super();
    de(this, "i0");
    de(this, "i1");
    de(this, "i2");
    de(this, "i3");
    if (typeof a == "number") {
      this.setFromBytes(t, a);
      return;
    }
    let n;
    if (typeof t == "object" && t && "id" in t) {
      if (He.is(t) && typeof t.i0 == "number" && typeof t.i1 == "number" && typeof t.i2 == "number" && typeof t.i3 == "number") {
        this.i0 = t.i0, this.i1 = t.i1, this.i2 = t.i2, this.i3 = t.i3;
        return;
      }
      if (typeof t.id != "string" && !ArrayBuffer.isView(t.id))
        throw new J("Argument passed in must have an id that is of type string or Buffer");
      "toHexString" in t && typeof t.toHexString == "function" ? n = X.fromHex(t.toHexString()) : n = t.id;
    } else
      n = t;
    if (n == null) {
      const i = Math.floor(Date.now() / 1e3), s = He.getInc(), f = He.PROCESS_UNIQUE ?? (He.PROCESS_UNIQUE = X.randomBytes(5));
      this.i0 = i >>> 8 & 16777215, this.i1 = (i & 255) << 16 | f[0] << 8 | f[1], this.i2 = f[2] << 16 | f[3] << 8 | f[4], this.i3 = s & 16777215;
    } else if (ArrayBuffer.isView(n) && n.byteLength === 12)
      this.setFromBytes(n instanceof Uint8Array ? n : X.toLocalBufferType(n));
    else if (typeof n == "string")
      if (He.validateHexString(n))
        this.setFromHex(n), He.cacheHexString && En.set(this, n);
      else
        throw new J("input must be a 24 character hex string, 12 byte Uint8Array, or an integer");
    else
      throw new J("Argument passed in does not match the accepted types");
  }
  get _bsontype() {
    return "ObjectId";
  }
  setFromBytes(t, a = 0) {
    this.i0 = t[a] << 16 | t[a + 1] << 8 | t[a + 2], this.i1 = t[a + 3] << 16 | t[a + 4] << 8 | t[a + 5], this.i2 = t[a + 6] << 16 | t[a + 7] << 8 | t[a + 8], this.i3 = t[a + 9] << 16 | t[a + 10] << 8 | t[a + 11];
  }
  setFromHex(t) {
    const a = Qi;
    this.i0 = a[t.charCodeAt(0)] << 20 | a[t.charCodeAt(1)] << 16 | a[t.charCodeAt(2)] << 12 | a[t.charCodeAt(3)] << 8 | a[t.charCodeAt(4)] << 4 | a[t.charCodeAt(5)], this.i1 = a[t.charCodeAt(6)] << 20 | a[t.charCodeAt(7)] << 16 | a[t.charCodeAt(8)] << 12 | a[t.charCodeAt(9)] << 8 | a[t.charCodeAt(10)] << 4 | a[t.charCodeAt(11)], this.i2 = a[t.charCodeAt(12)] << 20 | a[t.charCodeAt(13)] << 16 | a[t.charCodeAt(14)] << 12 | a[t.charCodeAt(15)] << 8 | a[t.charCodeAt(16)] << 4 | a[t.charCodeAt(17)], this.i3 = a[t.charCodeAt(18)] << 20 | a[t.charCodeAt(19)] << 16 | a[t.charCodeAt(20)] << 12 | a[t.charCodeAt(21)] << 8 | a[t.charCodeAt(22)] << 4 | a[t.charCodeAt(23)];
  }
  get id() {
    const t = X.allocateUnsafe(12);
    return t[0] = this.i0 >>> 16 & 255, t[1] = this.i0 >>> 8 & 255, t[2] = this.i0 & 255, t[3] = this.i1 >>> 16 & 255, t[4] = this.i1 >>> 8 & 255, t[5] = this.i1 & 255, t[6] = this.i2 >>> 16 & 255, t[7] = this.i2 >>> 8 & 255, t[8] = this.i2 & 255, t[9] = this.i3 >>> 16 & 255, t[10] = this.i3 >>> 8 & 255, t[11] = this.i3 & 255, t;
  }
  set id(t) {
    const a = t instanceof Uint8Array ? t : X.toLocalBufferType(t);
    this.setFromBytes(a), He.cacheHexString && En.set(this, X.toHex(a));
  }
  static validateHexString(t) {
    if ((t == null ? void 0 : t.length) !== 24)
      return !1;
    for (let a = 0; a < 24; a++) {
      const n = t.charCodeAt(a);
      if (!(n >= 48 && n <= 57 || n >= 97 && n <= 102 || n >= 65 && n <= 70))
        return !1;
    }
    return !0;
  }
  toHexString() {
    if (He.cacheHexString) {
      const f = En.get(this);
      if (f)
        return f;
    }
    const t = this.i0, a = this.i1, n = this.i2, i = this.i3, s = Zt[t >>> 16 & 255] + Zt[t >>> 8 & 255] + Zt[t & 255] + Zt[a >>> 16 & 255] + Zt[a >>> 8 & 255] + Zt[a & 255] + Zt[n >>> 16 & 255] + Zt[n >>> 8 & 255] + Zt[n & 255] + Zt[i >>> 16 & 255] + Zt[i >>> 8 & 255] + Zt[i & 255];
    return He.cacheHexString && En.set(this, s), s;
  }
  static getInc() {
    return He.index = (He.index + 1) % 16777216;
  }
  static generate(t) {
    typeof t != "number" && (t = Math.floor(Date.now() / 1e3));
    const a = He.getInc(), n = X.allocateUnsafe(12);
    _e.setInt32BE(n, 0, t);
    const i = this.PROCESS_UNIQUE ?? (this.PROCESS_UNIQUE = X.randomBytes(5));
    return n[4] = i[0], n[5] = i[1], n[6] = i[2], n[7] = i[3], n[8] = i[4], n[11] = a & 255, n[10] = a >>> 8 & 255, n[9] = a >>> 16 & 255, n;
  }
  toString(t) {
    return t === "base64" ? X.toBase64(this.id) : t === "hex" ? this.toHexString() : this.toHexString();
  }
  toJSON() {
    return this.toHexString();
  }
  static is(t) {
    return t != null && typeof t == "object" && "_bsontype" in t && t._bsontype === "ObjectId";
  }
  equals(t) {
    if (t == null)
      return !1;
    if (He.is(t) && typeof t.i0 == "number" && typeof t.i1 == "number" && typeof t.i2 == "number" && typeof t.i3 == "number")
      return this.i3 === t.i3 && this.i0 === t.i0 && this.i1 === t.i1 && this.i2 === t.i2;
    if (typeof t == "string")
      return t.toLowerCase() === this.toHexString();
    if (typeof t == "object" && typeof t.toHexString == "function") {
      const a = t.toHexString(), n = this.toHexString();
      return typeof a == "string" && a.toLowerCase() === n;
    }
    return !1;
  }
  getTimestamp() {
    const t = /* @__PURE__ */ new Date(), a = this.i0 * 256 + (this.i1 >>> 16);
    return t.setTime(a * 1e3), t;
  }
  static createPk() {
    return new He();
  }
  serializeInto(t, a) {
    return t[a] = this.i0 >>> 16 & 255, t[a + 1] = this.i0 >>> 8 & 255, t[a + 2] = this.i0 & 255, t[a + 3] = this.i1 >>> 16 & 255, t[a + 4] = this.i1 >>> 8 & 255, t[a + 5] = this.i1 & 255, t[a + 6] = this.i2 >>> 16 & 255, t[a + 7] = this.i2 >>> 8 & 255, t[a + 8] = this.i2 & 255, t[a + 9] = this.i3 >>> 16 & 255, t[a + 10] = this.i3 >>> 8 & 255, t[a + 11] = this.i3 & 255, 12;
  }
  static createFromTime(t) {
    const a = X.allocate(12);
    for (let n = 11; n >= 4; n--)
      a[n] = 0;
    return _e.setInt32BE(a, 0, t), new He(a);
  }
  static createFromHexString(t) {
    if ((t == null ? void 0 : t.length) !== 24)
      throw new J("hex string must be 24 characters");
    return new He(X.fromHex(t));
  }
  static createFromBase64(t) {
    if ((t == null ? void 0 : t.length) !== 16)
      throw new J("base64 string must be 16 characters");
    return new He(X.fromBase64(t));
  }
  static isValid(t) {
    if (t == null)
      return !1;
    if (typeof t == "string")
      return He.validateHexString(t);
    try {
      return new He(t), !0;
    } catch {
      return !1;
    }
  }
  toExtendedJSON() {
    return this.toHexString ? { $oid: this.toHexString() } : { $oid: this.toString("hex") };
  }
  static fromExtendedJSON(t) {
    return new He(t.$oid);
  }
  isCached() {
    return He.cacheHexString && En.has(this);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new ObjectId(${n(this.toHexString(), a)})`;
  }
};
de(He, "index", 0), de(He, "PROCESS_UNIQUE", null), de(He, "resetState", () => {
  He.index = Math.floor(Math.random() * 16777216), He.PROCESS_UNIQUE = null;
}), (() => {
  He.resetState();
  let t, a = !1;
  try {
    t = ((s = (i = globalThis == null ? void 0 : globalThis.process) == null ? void 0 : i.getBuiltinModule) == null ? void 0 : s.call(i, "v8")) ?? {};
  } catch {
  }
  const n = t == null ? void 0 : t.startupSnapshot;
  try {
    a = (f = n == null ? void 0 : n.isBuildingSnapshot) == null ? void 0 : f.call(n);
  } catch {
  }
  a && ((o = n == null ? void 0 : n.addDeserializeCallback) == null || o.call(n, He.resetState));
})(), de(He, "cacheHexString");
let Ba = He;
function rS(e, r, t) {
  const a = [
    { object: e, ignoreUndefined: t ?? !1, exit: !1 }
  ], n = /* @__PURE__ */ new Set();
  let i = 0;
  for (; a.length > 0; ) {
    const s = a.pop();
    if (s.exit) {
      n.delete(s.object);
      continue;
    }
    const { object: f, ignoreUndefined: o } = s;
    n.add(f), s.exit = !0, a.push(s), i += 5;
    const c = Array.isArray(f), l = !c && (f instanceof Map || Ji(f));
    let u = f;
    if (!c && !l && typeof (f == null ? void 0 : f.toBSON) == "function" && (u = f.toBSON()), c) {
      const h = u;
      for (let x = 0; x < h.length; x++)
        i += _s(x.toString(), h[x], r, !0, o, a, n);
    } else if (l)
      for (const [h, x] of u)
        i += _s(h, x, r, !1, o, a, n);
    else
      for (const h of Object.keys(u))
        i += _s(h, u[h], r, !1, o, a, n);
  }
  return i;
}
function _s(e, r, t = !1, a = !1, n = !1, i, s) {
  switch (typeof (r == null ? void 0 : r.toBSON) == "function" && (r = r.toBSON()), typeof r) {
    case "string":
      return 1 + X.utf8ByteLength(e) + 1 + 4 + X.utf8ByteLength(r) + 1;
    case "number":
      return Math.floor(r) === r && r >= Ol && r <= Il && !Object.is(r, -0) && r >= oi && r <= fi ? X.utf8ByteLength(e) + 1 + 5 : X.utf8ByteLength(e) + 1 + 9;
    case "undefined":
      return a || !n ? X.utf8ByteLength(e) + 1 + 1 : 0;
    case "boolean":
      return X.utf8ByteLength(e) + 1 + 2;
    case "object":
      if (r != null && typeof r._bsontype == "string" && r[Zi] !== si)
        throw new qi();
      if (r == null || r._bsontype === "MinKey" || r._bsontype === "MaxKey")
        return X.utf8ByteLength(e) + 1 + 1;
      if (r._bsontype === "ObjectId")
        return X.utf8ByteLength(e) + 1 + 13;
      if (r instanceof Date || Ui(r))
        return X.utf8ByteLength(e) + 1 + 9;
      if (ArrayBuffer.isView(r) || r instanceof ArrayBuffer || T0(r))
        return X.utf8ByteLength(e) + 1 + 6 + r.byteLength;
      if (r._bsontype === "Long" || r._bsontype === "Double" || r._bsontype === "Timestamp")
        return X.utf8ByteLength(e) + 1 + 9;
      if (r._bsontype === "Decimal128")
        return X.utf8ByteLength(e) + 1 + 17;
      if (r._bsontype === "Int32")
        return X.utf8ByteLength(e) + 1 + 5;
      if (r._bsontype === "Code")
        if (r.scope != null && typeof r.scope == "object") {
          if (s.has(r.scope))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: r.scope, ignoreUndefined: n, exit: !1 }), X.utf8ByteLength(e) + 1 + 1 + 4 + 4 + X.utf8ByteLength(r.code.toString()) + 1;
        } else
          return X.utf8ByteLength(e) + 1 + 1 + 4 + X.utf8ByteLength(r.code.toString()) + 1;
      else if (r._bsontype === "Binary") {
        const f = r;
        return f.sub_type === xt.SUBTYPE_BYTE_ARRAY ? X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1 + 4) : X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1);
      } else {
        if (r._bsontype === "BSONSymbol")
          return X.utf8ByteLength(e) + 1 + X.utf8ByteLength(r.value) + 4 + 1 + 1;
        if (r._bsontype === "DBRef") {
          const f = Object.assign({
            $ref: r.collection,
            $id: r.oid
          }, r.fields);
          return r.db != null && (f.$db = r.db), i.push({ object: f, ignoreUndefined: !0, exit: !1 }), X.utf8ByteLength(e) + 1 + 1;
        } else {
          if (r instanceof RegExp || Mi(r))
            return X.utf8ByteLength(e) + 1 + 1 + X.utf8ByteLength(r.source) + 1 + (r.global ? 1 : 0) + (r.ignoreCase ? 1 : 0) + (r.multiline ? 1 : 0) + 1;
          if (r._bsontype === "BSONRegExp")
            return X.utf8ByteLength(e) + 1 + 1 + X.utf8ByteLength(r.pattern) + 1 + X.utf8ByteLength(r.options) + 1;
          if (s.has(r))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: r, ignoreUndefined: n, exit: !1 }), X.utf8ByteLength(e) + 1 + 1;
        }
      }
    case "function":
      return t ? X.utf8ByteLength(e) + 1 + 1 + 4 + X.utf8ByteLength(r.toString()) + 1 : 0;
    case "bigint":
      return X.utf8ByteLength(e) + 1 + 9;
    case "symbol":
      return 0;
    default:
      throw new J(`Unrecognized JS type: ${typeof r}`);
  }
}
function aS(e) {
  return e.split("").sort().join("");
}
class kr extends nr {
  constructor(t, a) {
    super();
    de(this, "pattern");
    de(this, "options");
    if (this.pattern = t, this.options = aS(a ?? ""), this.pattern.indexOf("\0") !== -1)
      throw new J(`BSON Regex patterns cannot contain null bytes, found: ${JSON.stringify(this.pattern)}`);
    if (this.options.indexOf("\0") !== -1)
      throw new J(`BSON Regex options cannot contain null bytes, found: ${JSON.stringify(this.options)}`);
    for (let n = 0; n < this.options.length; n++)
      if (!(this.options[n] === "i" || this.options[n] === "m" || this.options[n] === "x" || this.options[n] === "l" || this.options[n] === "s" || this.options[n] === "u"))
        throw new J(`The regular expression option [${this.options[n]}] is not supported`);
  }
  get _bsontype() {
    return "BSONRegExp";
  }
  static parseOptions(t) {
    return t ? t.split("").sort().join("") : "";
  }
  toExtendedJSON(t) {
    return t = t || {}, t.legacy ? { $regex: this.pattern, $options: this.options } : { $regularExpression: { pattern: this.pattern, options: this.options } };
  }
  static fromExtendedJSON(t) {
    if ("$regex" in t)
      if (typeof t.$regex != "string") {
        if (t.$regex._bsontype === "BSONRegExp")
          return t;
      } else
        return new kr(t.$regex, kr.parseOptions(t.$options));
    if ("$regularExpression" in t)
      return new kr(t.$regularExpression.pattern, kr.parseOptions(t.$regularExpression.options));
    throw new J(`Unexpected BSONRegExp EJSON object form: ${JSON.stringify(t)}`);
  }
  inspect(t, a, n) {
    const i = Fy(a) ?? ((o) => o);
    n ?? (n = ar);
    const s = i(n(this.pattern), "regexp"), f = i(n(this.options), "regexp");
    return `new BSONRegExp(${s}, ${f})`;
  }
}
class xn extends nr {
  constructor(t) {
    super();
    de(this, "value");
    this.value = t;
  }
  get _bsontype() {
    return "BSONSymbol";
  }
  valueOf() {
    return this.value;
  }
  toString() {
    return this.value;
  }
  toJSON() {
    return this.value;
  }
  toExtendedJSON() {
    return { $symbol: this.value };
  }
  static fromExtendedJSON(t) {
    return new xn(t.$symbol);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new BSONSymbol(${n(this.value, a)})`;
  }
}
const nS = ve, ea = class ea extends nS {
  get _bsontype() {
    return "Timestamp";
  }
  get [un]() {
    return "Timestamp";
  }
  get i() {
    return this.low >>> 0;
  }
  get t() {
    return this.high >>> 0;
  }
  constructor(r) {
    if (r == null)
      super(0, 0, !0);
    else if (typeof r == "bigint")
      super(r, !0);
    else if (ve.isLong(r))
      super(r.low, r.high, !0);
    else if (typeof r == "object" && "t" in r && "i" in r) {
      if (typeof r.t != "number" && (typeof r.t != "object" || r.t._bsontype !== "Int32"))
        throw new J("Timestamp constructed from { t, i } must provide t as a number");
      if (typeof r.i != "number" && (typeof r.i != "object" || r.i._bsontype !== "Int32"))
        throw new J("Timestamp constructed from { t, i } must provide i as a number");
      const t = Number(r.t), a = Number(r.i);
      if (t < 0 || Number.isNaN(t))
        throw new J("Timestamp constructed from { t, i } must provide a positive t");
      if (a < 0 || Number.isNaN(a))
        throw new J("Timestamp constructed from { t, i } must provide a positive i");
      if (t > 4294967295)
        throw new J("Timestamp constructed from { t, i } must provide t equal or less than uint32 max");
      if (a > 4294967295)
        throw new J("Timestamp constructed from { t, i } must provide i equal or less than uint32 max");
      super(a, t, !0);
    } else
      throw new J("A Timestamp can only be constructed with: bigint, Long, or { t: number; i: number }");
  }
  toJSON() {
    return {
      $timestamp: this.toString()
    };
  }
  static fromInt(r) {
    return new ea(ve.fromInt(r, !0));
  }
  static fromNumber(r) {
    return new ea(ve.fromNumber(r, !0));
  }
  static fromBits(r, t) {
    return new ea({ i: r, t });
  }
  static fromString(r, t) {
    return new ea(ve.fromString(r, !0, t));
  }
  toExtendedJSON() {
    return { $timestamp: { t: this.t, i: this.i } };
  }
  static fromExtendedJSON(r) {
    const t = ve.isLong(r.$timestamp.i) ? r.$timestamp.i.getLowBitsUnsigned() : r.$timestamp.i, a = ve.isLong(r.$timestamp.t) ? r.$timestamp.t.getLowBitsUnsigned() : r.$timestamp.t;
    return new ea({ t: a, i: t });
  }
  inspect(r, t, a) {
    a ?? (a = ar);
    const n = a(this.t, t), i = a(this.i, t);
    return `new Timestamp({ t: ${n}, i: ${i} })`;
  }
};
de(ea, "MAX_VALUE", ve.MAX_UNSIGNED_VALUE);
let sn = ea;
const iS = ve.fromNumber(Il), sS = ve.fromNumber(Ol);
function Gl(e, r, t) {
  r = r ?? {};
  const a = r && r.index ? r.index : 0, n = _e.getInt32LE(e, a);
  if (n < 5)
    throw new J(`bson size must be >= 5, is ${n}`);
  if (r.allowObjectSmallerThanBufferSize && e.length < n)
    throw new J(`buffer length ${e.length} must be >= bson size ${n}`);
  if (!r.allowObjectSmallerThanBufferSize && e.length !== n)
    throw new J(`buffer length ${e.length} must === bson size ${n}`);
  if (n + a > e.byteLength)
    throw new J(`(bson size ${n} + options.index ${a} must be <= buffer length ${e.byteLength})`);
  if (e[a + n - 1] !== 0)
    throw new J("One object, sized correctly, with a spot for an EOO, but the EOO isn't 0x00");
  return fS(e, a, r, t);
}
const ho = /^\$ref$|^\$id$|^\$db$/;
function xo(e, r, t) {
  r === "__proto__" ? Object.defineProperty(e, r, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[r] = t;
}
function po(e) {
  if (Vl(e)) {
    const { $ref: r, $id: t, $db: a, ...n } = e;
    return new Xr(r, t, a, n);
  }
  return e;
}
function fS(e, r, t, a = !1) {
  t = { ...t };
  const n = t.fieldsAsRaw == null ? null : t.fieldsAsRaw, i = t.raw == null ? !1 : t.raw, s = typeof t.bsonRegExp == "boolean" ? t.bsonRegExp : !1, f = t.promoteBuffers ?? !1, o = t.promoteLongs ?? !0, c = t.promoteValues ?? !0, l = t.useBigInt64 ?? !1;
  if (l && !c)
    throw new J("Must either request bigint or Long for int64 deserialization");
  if (l && !o)
    throw new J("Must either request bigint or Long for int64 deserialization");
  const u = t.validation == null ? { utf8: !0 } : t.validation;
  let h = !0, x, p;
  const d = u.utf8;
  if (typeof d == "boolean")
    x = d;
  else {
    h = !1;
    const C = Object.keys(d).map(function(D) {
      return d[D];
    });
    if (C.length === 0)
      throw new J("UTF-8 validation setting cannot be empty");
    if (typeof C[0] != "boolean")
      throw new J("Invalid UTF-8 validation option, must specify boolean values");
    if (x = C[0], !C.every((D) => D === x))
      throw new J("Invalid UTF-8 validation option - keys must be all true or all false");
  }
  if (!h) {
    p = /* @__PURE__ */ new Set();
    for (const C of Object.keys(d))
      p.add(C);
  }
  const m = r;
  if (e.length < 5)
    throw new J("corrupt bson message < 5 bytes long");
  const w = _e.getInt32LE(e, r);
  if (r += 4, w < 5 || w > e.length)
    throw new J("corrupt bson message");
  const S = a ? [] : {};
  let v = 0, N = a ? !1 : null, E = null, O = S, T = a;
  for (; ; ) {
    const C = e[r++];
    if (C === 0)
      if (E)
        if (r === E.lastIndex) {
          const W = E;
          E = W.prev, E === null ? (O = S, T = a) : (O = E.holdingDocument, T = E.isArray);
          let ee = W.holdingDocument;
          switch (W.elementType) {
            case Rn:
              W.isPossibleDBRef && (ee = po(ee));
              break;
            case Fn:
              break;
            case ki:
              ee = new ca(W.functionString, W.holdingDocument);
              break;
            default:
              throw new J("Unexpected element type in frame stack");
          }
          xo(O, W.propertyName, ee);
          continue;
        } else
          throw E.elementType === Fn ? new J("corrupted array bson") : new J("Bad BSON Document: object not properly terminated");
      else
        break;
    let D = r;
    for (; e[D] !== 0 && D < e.length; )
      D++;
    if (D >= e.byteLength)
      throw new J("Bad BSON Document: illegal CString");
    const M = T ? E !== null ? E.arrayIndex++ : v++ : X.toUTF8(e, r, D, !1);
    let B;
    E !== null ? B = E.validationSetting : h || p != null && p.has(M) ? B = x : B = !x, E !== null ? E.isPossibleDBRef !== !1 && typeof M == "string" && M[0] === "$" && (E.isPossibleDBRef = ho.test(M)) : N !== !1 && M[0] === "$" && (N = ho.test(M));
    let Y, ue = !1;
    if (r = D + 1, C === Nl) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      Y = X.toUTF8(e, r, r + W - 1, B), r = r + W;
    } else if (C === Bl)
      Y = new Ba(e, r), r = r + 12;
    else if (C === Zn && c === !1)
      Y = new la(_e.getInt32LE(e, r)), r += 4;
    else if (C === Zn)
      Y = _e.getInt32LE(e, r), r += 4;
    else if (C === A0)
      Y = _e.getFloat64LE(e, r), r += 8, c === !1 && (Y = new yr(Y));
    else if (C === Pl) {
      const W = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
      r += 8, Y = new Date(new ve(W, ee).toNumber());
    } else if (C === Dl) {
      if (e[r] !== 0 && e[r] !== 1)
        throw new J("illegal boolean type value");
      Y = e[r++] === 1;
    } else if (C === Rn) {
      const W = _e.getInt32LE(e, r);
      if (W < 5 || W > e.length - r)
        throw new J("bad embedded document length in bson");
      if (i || ((E == null ? void 0 : E.raw) ?? !1))
        Y = e.subarray(r, r + W), r = r + W;
      else {
        ue = !0;
        const ee = {
          holdingDocument: {},
          elementType: Rn,
          propertyName: M,
          functionString: null,
          lastIndex: r + W,
          isArray: !1,
          arrayIndex: 0,
          raw: !1,
          isPossibleDBRef: null,
          validationSetting: B,
          prev: E
        };
        E = ee, O = ee.holdingDocument, T = !1, r = r + 4;
      }
    } else if (C === Fn) {
      const W = _e.getInt32LE(e, r);
      if (W < 5 || W > e.length - r)
        throw new J("bad embedded array length in bson");
      const ee = r + W, ae = !!(n && n[M]) || ((E == null ? void 0 : E.raw) ?? !1);
      ue = !0;
      const Le = {
        holdingDocument: [],
        elementType: Fn,
        propertyName: M,
        functionString: null,
        lastIndex: ee,
        isArray: !0,
        arrayIndex: 0,
        raw: ae,
        isPossibleDBRef: !1,
        validationSetting: B,
        prev: E
      };
      E = Le, O = Le.holdingDocument, T = !0, r = r + 4;
    } else if (C === by)
      Y = void 0;
    else if (C === b0)
      Y = null;
    else if (C === I0)
      if (l)
        Y = _e.getBigInt64LE(e, r), r += 8;
      else {
        const W = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
        r += 8;
        const ae = new ve(W, ee);
        o && c === !0 ? Y = ae.lessThanOrEqual(iS) && ae.greaterThanOrEqual(sS) ? ae.toNumber() : ae : Y = ae;
      }
    else if (C === Ml) {
      const W = X.allocateUnsafe(16);
      for (let ee = 0; ee < 16; ee++)
        W[ee] = e[r + ee];
      r = r + 16, Y = new Vt(W);
    } else if (C === F0) {
      let W = _e.getInt32LE(e, r);
      r += 4;
      const ee = W, ae = e[r++];
      if (W < 0)
        throw new J("Negative binary type element size found");
      if (W > e.byteLength)
        throw new J("Binary type size larger than document size");
      if (ae === xt.SUBTYPE_BYTE_ARRAY) {
        if (W = _e.getInt32LE(e, r), r += 4, W < 0)
          throw new J("Negative binary type element size found for subtype 0x02");
        if (W > ee - 4)
          throw new J("Binary type with subtype 0x02 contains too long binary size");
        if (W < ee - 4)
          throw new J("Binary type with subtype 0x02 contains too short binary size");
      }
      f && c ? Y = X.toLocalBufferType(e.subarray(r, r + W)) : (Y = new xt(e.subarray(r, r + W), ae), ae === O0 && Bt.isValid(Y) && (Y = Y.toUUID())), r = r + W;
    } else if (C === Wi && s === !1) {
      for (D = r; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const W = X.toUTF8(e, r, D, !1);
      for (r = D + 1, D = r; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = X.toUTF8(e, r, D, !1);
      r = D + 1;
      const ae = new Array(ee.length);
      for (D = 0; D < ee.length; D++)
        switch (ee[D]) {
          case "m":
            ae[D] = "m";
            break;
          case "s":
            ae[D] = "g";
            break;
          case "i":
            ae[D] = "i";
            break;
        }
      Y = new RegExp(W, ae.join(""));
    } else if (C === Wi && s === !0) {
      for (D = r; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const W = X.toUTF8(e, r, D, !1);
      for (r = D + 1, D = r; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = X.toUTF8(e, r, D, !1);
      r = D + 1, Y = new kr(W, ee);
    } else if (C === Rl) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      Y = c ? ee : new xn(ee), r = r + W;
    } else if (C === Ll)
      Y = new sn({
        i: _e.getUint32LE(e, r),
        t: _e.getUint32LE(e, r + 4)
      }), r += 8;
    else if (C === Ul)
      Y = new dn();
    else if (C === Wl)
      Y = new hn();
    else if (C === C0) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      Y = new ca(ee), r = r + W;
    } else if (C === ki) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W < 13)
        throw new J("code_w_scope total size shorter minimum expected length");
      const ee = _e.getInt32LE(e, r);
      if (r += 4, ee <= 0 || ee > e.length - r || e[r + ee - 1] !== 0)
        throw new J("bad string length in bson");
      const ae = X.toUTF8(e, r, r + ee - 1, B);
      r = r + ee;
      const Le = r, H = _e.getInt32LE(e, r);
      if (H < 5 || H > e.length - r)
        throw new J("bad scope document size in code_w_scope");
      if (W < 8 + H + ee)
        throw new J("code_w_scope total size is too short, truncating scope");
      if (W > 8 + H + ee)
        throw new J("code_w_scope total size is too long, clips outer document");
      ue = !0;
      const ye = {
        holdingDocument: {},
        elementType: ki,
        propertyName: M,
        functionString: ae,
        lastIndex: Le + H,
        isArray: !1,
        arrayIndex: 0,
        raw: !1,
        isPossibleDBRef: null,
        validationSetting: B,
        prev: E
      };
      E = ye, O = ye.holdingDocument, T = !1, r = r + 4;
    } else if (C === Cy) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      r = r + W;
      const ae = X.allocateUnsafe(12);
      for (let H = 0; H < 12; H++)
        ae[H] = e[r + H];
      const Le = new Ba(ae);
      r = r + 12, Y = new Xr(ee, Le);
    } else
      throw new J(`Detected unknown BSON type ${C.toString(16)} for fieldname "${M}"`);
    ue || xo(O, M, Y);
  }
  if (E !== null)
    throw new J("corrupted bson, more objects expected based on the current document size");
  const U = S;
  if (w !== r - m)
    throw a ? new J("corrupt array bson") : new J("corrupt object bson");
  return N ? po(U) : U;
}
const N0 = /\x00/, oS = /* @__PURE__ */ new Set(["$db", "$ref", "$id", "$clusterTime"]);
function cS(e, r, t, a) {
  e[a++] = Nl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n + 1, e[a - 1] = 0;
  const i = X.encodeUTF8Into(e, t, a + 4);
  return _e.setInt32LE(e, a, i + 1), a = a + 4 + i, e[a++] = 0, a;
}
function lS(e, r, t, a) {
  const i = !Object.is(t, -0) && Number.isSafeInteger(t) && t <= fi && t >= oi ? Zn : A0;
  e[a++] = i;
  const s = X.encodeUTF8Into(e, r, a);
  return a = a + s, e[a++] = 0, i === Zn ? a += _e.setInt32LE(e, a, t) : a += _e.setFloat64LE(e, a, t), a;
}
function uS(e, r, t, a) {
  e[a++] = I0;
  const n = X.encodeUTF8Into(e, r, a);
  return a += n, e[a++] = 0, a += _e.setBigInt64LE(e, a, t), a;
}
function mo(e, r, t, a) {
  e[a++] = b0;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function hS(e, r, t, a) {
  e[a++] = Dl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, e[a++] = t ? 1 : 0, a;
}
function dS(e, r, t, a) {
  e[a++] = Pl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = ve.fromNumber(t.getTime()), s = i.getLowBits(), f = i.getHighBits();
  return a += _e.setInt32LE(e, a, s), a += _e.setInt32LE(e, a, f), a;
}
function xS(e, r, t, a) {
  e[a++] = Wi;
  const n = X.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.source && t.source.match(N0) != null)
    throw new J("value " + t.source + " must not contain null bytes");
  return a = a + X.encodeUTF8Into(e, t.source, a), e[a++] = 0, t.ignoreCase && (e[a++] = 105), t.global && (e[a++] = 115), t.multiline && (e[a++] = 109), e[a++] = 0, a;
}
function pS(e, r, t, a) {
  e[a++] = Wi;
  const n = X.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.pattern.match(N0) != null)
    throw new J("pattern " + t.pattern + " must not contain null bytes");
  a = a + X.encodeUTF8Into(e, t.pattern, a), e[a++] = 0;
  const i = t.options.split("").sort().join("");
  return a = a + X.encodeUTF8Into(e, i, a), e[a++] = 0, a;
}
function mS(e, r, t, a) {
  t === null ? e[a++] = b0 : t[un] === "MinKey" ? e[a++] = Ul : e[a++] = Wl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function gS(e, r, t, a) {
  e[a++] = Bl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += t.serializeInto(e, a), a;
}
function vS(e, r, t, a) {
  e[a++] = F0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.length;
  if (a += _e.setInt32LE(e, a, i), e[a++] = Iy, i <= 16)
    for (let s = 0; s < i; s++)
      e[a + s] = t[s];
  else
    e.set(t, a);
  return a = a + i, a;
}
function wS(e, r, t, a) {
  e[a++] = Ml;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  for (let i = 0; i < 16; i++)
    e[a + i] = t.bytes[i];
  return a + 16;
}
function _S(e, r, t, a) {
  e[a++] = t[un] === "Long" ? I0 : Ll;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.getLowBits(), s = t.getHighBits();
  return a += _e.setInt32LE(e, a, i), a += _e.setInt32LE(e, a, s), a;
}
function yS(e, r, t, a) {
  t = t.valueOf(), e[a++] = Zn;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setInt32LE(e, a, t), a;
}
function SS(e, r, t, a) {
  e[a++] = A0;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setFloat64LE(e, a, t.value), a;
}
function ES(e, r, t, a) {
  e[a++] = C0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.toString(), s = X.encodeUTF8Into(e, i, a + 4) + 1;
  return _e.setInt32LE(e, a, s), a = a + 4 + s - 1, e[a++] = 0, a;
}
function kS(e, r, t, a) {
  e[a++] = F0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.buffer;
  let s = t.position;
  if (t.sub_type === xt.SUBTYPE_BYTE_ARRAY && (s = s + 4), a += _e.setInt32LE(e, a, s), e[a++] = t.sub_type, t.sub_type === xt.SUBTYPE_BYTE_ARRAY && (s = s - 4, a += _e.setInt32LE(e, a, s)), t.sub_type === xt.SUBTYPE_VECTOR && Mr(t), s <= 16)
    for (let f = 0; f < s; f++)
      e[a + f] = i[f];
  else
    e.set(i, a);
  return a = a + t.position, a;
}
function TS(e, r, t, a) {
  e[a++] = Rl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = X.encodeUTF8Into(e, t.value, a + 4) + 1;
  return _e.setInt32LE(e, a, i), a = a + 4 + i - 1, e[a++] = 0, a;
}
function Ei(e, r, t, a, n, i) {
  if (Array.isArray(e))
    return {
      sourceObject: e,
      isArray: !0,
      objectSizeIndex: r,
      codeSizeIndex: t,
      iterTarget: e,
      keys: null,
      keyIndex: 0,
      mapIterator: null,
      prev: a,
      checkKeys: n,
      ignoreUndefined: i
    };
  if (e instanceof Map || Ji(e))
    return {
      sourceObject: e,
      isArray: !1,
      objectSizeIndex: r,
      codeSizeIndex: t,
      iterTarget: e,
      keys: null,
      keyIndex: 0,
      mapIterator: e.entries(),
      prev: a,
      checkKeys: n,
      ignoreUndefined: i
    };
  let s = e;
  if (typeof (s == null ? void 0 : s.toBSON) == "function" && (s = s.toBSON(), s != null && typeof s != "object"))
    throw new J("toBSON function did not return an object");
  return {
    sourceObject: e,
    isArray: !1,
    objectSizeIndex: r,
    codeSizeIndex: t,
    iterTarget: s,
    keys: Object.keys(s),
    keyIndex: 0,
    mapIterator: null,
    prev: a,
    checkKeys: n,
    ignoreUndefined: i
  };
}
function Xl(e, r, t, a, n, i, s) {
  if (s == null) {
    if (r == null)
      return e[0] = 5, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, 5;
    if (Array.isArray(r))
      throw new J("serialize does not support an array as the root input");
    if (typeof r != "object")
      throw new J("serialize does not support non-object as the root input");
    if ("_bsontype" in r && typeof r._bsontype == "string")
      throw new J("BSON types cannot be serialized as a document");
    if (Ui(r) || Mi(r) || nn(r) || T0(r))
      throw new J("date, regexp, typedarray, and arraybuffer cannot be BSON documents");
    s = /* @__PURE__ */ new Set();
  }
  s.add(r);
  let f = Ei(r, a, null, null, t, i), o = a + 4;
  for (; f !== null; ) {
    const c = f;
    let l, u;
    if (c.mapIterator !== null) {
      const x = c.mapIterator.next();
      if (x.done) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      l = x.value[0], u = x.value[1];
    } else if (c.keys !== null) {
      if (c.keyIndex >= c.keys.length) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      l = c.keys[c.keyIndex++], u = c.iterTarget[l];
    } else {
      const x = c.iterTarget;
      if (c.keyIndex >= x.length) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      const p = c.keyIndex++;
      l = String(p), u = x[p];
    }
    if (typeof (u == null ? void 0 : u.toBSON) == "function" && (u = u.toBSON()), !c.isArray && typeof l == "string" && !(l[0] === "$" && oS.has(l))) {
      if (N0.test(l))
        throw new J("key " + l + " must not contain null bytes");
      if (c.checkKeys) {
        if (l[0] === "$")
          throw new J("key " + l + " must not start with '$'");
        if (l.includes("."))
          throw new J("key " + l + " must not contain '.'");
      }
    }
    const h = typeof u;
    if (u === void 0)
      (c.isArray || c.ignoreUndefined === !1) && (o = mo(e, l, u, o));
    else if (u === null)
      o = mo(e, l, u, o);
    else if (h === "string")
      o = cS(e, l, u, o);
    else if (h === "number")
      o = lS(e, l, u, o);
    else if (h === "bigint")
      o = uS(e, l, u, o);
    else if (h === "boolean")
      o = hS(e, l, u, o);
    else if (h === "object" && u._bsontype == null)
      if (u instanceof Date || Ui(u))
        o = dS(e, l, u, o);
      else if (u instanceof Uint8Array || nn(u))
        o = vS(e, l, u, o);
      else if (u instanceof RegExp || Mi(u))
        o = xS(e, l, u, o);
      else {
        if (s.has(u))
          throw new J("Cannot convert circular structure to BSON");
        const x = Array.isArray(u);
        e[o++] = x ? Fn : Rn, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
        const p = o;
        s.add(u), f = Ei(u, p, null, c, c.checkKeys, c.ignoreUndefined), o += 4;
      }
    else if (h === "object") {
      if (u[Zi] !== si)
        throw new qi();
      const x = u[un];
      if (x === "ObjectId")
        o = gS(e, l, u, o);
      else if (x === "Decimal128")
        o = wS(e, l, u, o);
      else if (x === "Long" || x === "Timestamp")
        o = _S(e, l, u, o);
      else if (x === "Double")
        o = SS(e, l, u, o);
      else if (x === "Code") {
        const p = u;
        if (p.scope && typeof p.scope == "object") {
          e[o++] = ki, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
          const d = o;
          o += 4;
          const m = p.code, w = X.encodeUTF8Into(e, m, o + 4) + 1;
          _e.setInt32LE(e, o, w), e[o + 4 + w - 1] = 0, o = o + w + 4;
          const S = p.scope;
          if (s.has(S))
            throw new J("Cannot convert circular structure to BSON");
          s.add(S), f = Ei(S, o, d, c, c.checkKeys, c.ignoreUndefined), o += 4;
        } else {
          e[o++] = C0, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
          const d = p.code.toString(), m = X.encodeUTF8Into(e, d, o + 4) + 1;
          _e.setInt32LE(e, o, m), o = o + 4 + m - 1, e[o++] = 0;
        }
      } else if (x === "Binary")
        o = kS(e, l, u, o);
      else if (x === "BSONSymbol")
        o = TS(e, l, u, o);
      else if (x === "DBRef") {
        const p = u, d = Object.assign({ $ref: p.collection, $id: p.oid }, p.db != null ? { $db: p.db } : null, p.fields);
        e[o++] = Rn, o += X.encodeUTF8Into(e, l, o), e[o++] = 0, s.add(d), f = Ei(d, o, null, c, !1, !0), o += 4;
      } else if (x === "BSONRegExp")
        o = pS(e, l, u, o);
      else if (x === "Int32")
        o = yS(e, l, u, o);
      else if (x === "MinKey" || x === "MaxKey")
        o = mS(e, l, u, o);
      else if (typeof u._bsontype < "u")
        throw new J(`Unrecognized or invalid _bsontype: ${String(u._bsontype)}`);
    } else h === "function" && n && (o = ES(e, l, u, o));
  }
  return o;
}
function AS(e) {
  return e != null && typeof e == "object" && "_bsontype" in e && typeof e._bsontype == "string";
}
const FS = {
  $oid: Ba,
  $binary: xt,
  $uuid: xt,
  $symbol: xn,
  $numberInt: la,
  $numberDecimal: Vt,
  $numberDouble: yr,
  $numberLong: ve,
  $minKey: dn,
  $maxKey: hn,
  $regex: kr,
  $regularExpression: kr,
  $timestamp: sn
};
function Yl(e, r = {}) {
  if (typeof e == "number") {
    const a = e <= fi && e >= oi, n = e <= bl && e >= Cl;
    if (r.relaxed || r.legacy)
      return e;
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (a)
        return new la(e);
      if (n)
        return r.useBigInt64 ? BigInt(e) : ve.fromNumber(e);
    }
    return new yr(e);
  }
  if (e == null || typeof e != "object")
    return e;
  if (e.$undefined)
    return null;
  const t = Object.keys(e).filter((a) => a.startsWith("$") && e[a] != null);
  for (let a = 0; a < t.length; a++) {
    const n = FS[t[a]];
    if (n)
      return n.fromExtendedJSON(e, r);
  }
  if (e.$date != null) {
    const a = e.$date, n = /* @__PURE__ */ new Date();
    if (r.legacy)
      if (typeof a == "number")
        n.setTime(a);
      else if (typeof a == "string")
        n.setTime(Date.parse(a));
      else if (typeof a == "bigint")
        n.setTime(Number(a));
      else
        throw new Rs(`Unrecognized type for EJSON date: ${typeof a}`);
    else if (typeof a == "string")
      n.setTime(Date.parse(a));
    else if (ve.isLong(a))
      n.setTime(a.toNumber());
    else if (typeof a == "number" && r.relaxed)
      n.setTime(a);
    else if (typeof a == "bigint")
      n.setTime(Number(a));
    else
      throw new Rs(`Unrecognized type for EJSON date: ${typeof a}`);
    return n;
  }
  if (e.$code != null) {
    const a = Object.assign({}, e);
    return e.$scope && (a.$scope = Yl(e.$scope)), ca.fromExtendedJSON(e);
  }
  if (Vl(e) || e.$dbPointer) {
    const a = e.$ref ? e : e.$dbPointer;
    if (a instanceof Xr)
      return a;
    const n = Object.keys(a).filter((s) => s.startsWith("$"));
    let i = !0;
    if (n.forEach((s) => {
      ["$ref", "$id", "$db"].indexOf(s) === -1 && (i = !1);
    }), i)
      return Xr.fromExtendedJSON(a);
  }
  return e;
}
function bS(e, r) {
  return e.map((t, a) => {
    r.seenObjects.push({ propertyName: `index ${a}`, obj: null });
    try {
      return Wr(t, r);
    } finally {
      r.seenObjects.pop();
    }
  });
}
function go(e) {
  const r = e.toISOString();
  return e.getUTCMilliseconds() !== 0 ? r : r.slice(0, -5) + "Z";
}
function Wr(e, r) {
  if (e instanceof Map || Ji(e)) {
    const t = /* @__PURE__ */ Object.create(null);
    for (const [a, n] of e) {
      if (typeof a != "string")
        throw new J("Can only serialize maps with string keys");
      t[a] = n;
    }
    return Wr(t, r);
  }
  if ((typeof e == "object" || typeof e == "function") && e !== null) {
    const t = r.seenObjects.findIndex((a) => a.obj === e);
    if (t !== -1) {
      const a = r.seenObjects.map((l) => l.propertyName), n = a.slice(0, t).map((l) => `${l} -> `).join(""), i = a[t], s = " -> " + a.slice(t + 1, a.length - 1).map((l) => `${l} -> `).join(""), f = a[a.length - 1], o = " ".repeat(n.length + i.length / 2), c = "-".repeat(s.length + (i.length + f.length) / 2 - 1);
      throw new J(`Converting circular structure to EJSON:
    ${n}${i}${s}${f}
    ${o}\\${c}/`);
    }
    r.seenObjects[r.seenObjects.length - 1].obj = e;
  }
  if (Array.isArray(e))
    return bS(e, r);
  if (e === void 0)
    return r.ignoreUndefined ? void 0 : null;
  if (e instanceof Date || Ui(e)) {
    const t = e.getTime(), a = t > -1 && t < 2534023008e5;
    return r.legacy ? r.relaxed && a ? { $date: e.getTime() } : { $date: go(e) } : r.relaxed && a ? { $date: go(e) } : { $date: { $numberLong: e.getTime().toString() } };
  }
  if (typeof e == "number" && (!r.relaxed || !isFinite(e))) {
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (e >= oi && e <= fi)
        return { $numberInt: e.toString() };
      if (e >= Cl && e <= bl)
        return { $numberLong: e.toString() };
    }
    return { $numberDouble: Object.is(e, -0) ? "-0.0" : e.toString() };
  }
  if (typeof e == "bigint")
    return r.relaxed ? Number(BigInt.asIntN(64, e)) : { $numberLong: BigInt.asIntN(64, e).toString() };
  if (e instanceof RegExp || Mi(e)) {
    let t = e.flags;
    if (t === void 0) {
      const n = e.toString().match(/[gimuy]*$/);
      n && (t = n[0]);
    }
    return new kr(e.source, t).toExtendedJSON(r);
  }
  return e != null && typeof e == "object" ? IS(e, r) : e;
}
const CS = {
  Binary: (e) => new xt(e.value(), e.sub_type),
  Code: (e) => new ca(e.code, e.scope),
  DBRef: (e) => new Xr(e.collection || e.namespace, e.oid, e.db, e.fields),
  Decimal128: (e) => new Vt(e.bytes),
  Double: (e) => new yr(e.value),
  Int32: (e) => new la(e.value),
  Long: (e) => ve.fromBits(e.low != null ? e.low : e.low_, e.low != null ? e.high : e.high_, e.low != null ? e.unsigned : e.unsigned_),
  MaxKey: () => new hn(),
  MinKey: () => new dn(),
  ObjectId: (e) => new Ba(e),
  BSONRegExp: (e) => new kr(e.pattern, e.options),
  BSONSymbol: (e) => new xn(e.value),
  Timestamp: (e) => sn.fromBits(e.low, e.high)
};
function IS(e, r) {
  if (e == null || typeof e != "object")
    throw new J("not an object instance");
  const t = e._bsontype;
  if (typeof t > "u") {
    const a = {};
    for (const n of Object.keys(e)) {
      r.seenObjects.push({ propertyName: n, obj: null });
      try {
        const i = Wr(e[n], r);
        n === "__proto__" ? Object.defineProperty(a, n, {
          value: i,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }) : a[n] = i;
      } finally {
        r.seenObjects.pop();
      }
    }
    return a;
  } else {
    if (e != null && typeof e == "object" && typeof e._bsontype == "string" && e[Zi] !== si)
      throw new qi();
    if (AS(e)) {
      let a = e;
      if (typeof a.toExtendedJSON != "function") {
        const n = CS[e._bsontype];
        if (!n)
          throw new J("Unrecognized or invalid _bsontype: " + e._bsontype);
        a = n(a);
      }
      return t === "Code" && a.scope ? a = new ca(a.code, Wr(a.scope, r)) : t === "DBRef" && a.oid && (a = new Xr(Wr(a.collection, r), Wr(a.oid, r), Wr(a.db, r), Wr(a.fields, r))), a.toExtendedJSON(r);
    } else
      throw new J("_bsontype must be a string, but was: " + typeof t);
  }
}
function Kl(e, r) {
  const t = {
    useBigInt64: (r == null ? void 0 : r.useBigInt64) ?? !1,
    relaxed: (r == null ? void 0 : r.relaxed) ?? !0,
    legacy: (r == null ? void 0 : r.legacy) ?? !1
  };
  return JSON.parse(e, (a, n) => {
    if (a.indexOf("\0") !== -1)
      throw new J(`BSON Document field names cannot contain null bytes, found: ${JSON.stringify(a)}`);
    return Yl(n, t);
  });
}
function Jl(e, r, t, a) {
  t != null && typeof t == "object" && (a = t, t = void 0), r != null && typeof r == "object" && !Array.isArray(r) && (a = r, r = void 0);
  const n = Object.assign({ relaxed: !0, legacy: !1 }, a, {
    seenObjects: [{ propertyName: "(root)", obj: null }]
  }), i = Wr(e, n);
  return JSON.stringify(i, r, t);
}
function OS(e, r) {
  return r = r || {}, JSON.parse(Jl(e, r));
}
function NS(e, r) {
  return r = r || {}, Kl(JSON.stringify(e), r);
}
const pn = /* @__PURE__ */ Object.create(null);
pn.parse = Kl;
pn.stringify = Jl;
pn.serialize = OS;
pn.deserialize = NS;
Object.freeze(pn);
const it = {
  double: 1,
  string: 2,
  object: 3,
  array: 4,
  binData: 5,
  undefined: 6,
  objectId: 7,
  bool: 8,
  date: 9,
  null: 10,
  regex: 11,
  dbPointer: 12,
  javascript: 13,
  symbol: 14,
  javascriptWithScope: 15,
  int: 16,
  timestamp: 17,
  long: 18,
  decimal: 19,
  minKey: 255,
  maxKey: 127
};
function ys(e, r) {
  try {
    return _e.getNonnegativeInt32LE(e, r);
  } catch (t) {
    throw new Ur("BSON size cannot be negative", r, { cause: t });
  }
}
function Ss(e, r) {
  let t = r;
  for (; e[t]; t++)
    ;
  if (t >= e.length - 1)
    throw new Ur("Null terminator not found", r);
  return t;
}
function BS(e, r = 0) {
  if (r ?? (r = 0), e.length < 5)
    throw new Ur(`Input must be at least 5 bytes, got ${e.length} bytes`, r);
  const t = ys(e, r);
  if (t > e.length - r)
    throw new Ur(`Parsed documentSize (${t} bytes) does not match input length (${e.length} bytes)`, r);
  if (e[r + t - 1] !== 0)
    throw new Ur("BSON documents must end in 0x00", r + t);
  const a = [];
  let n = r + 4;
  for (; n <= t + r; ) {
    const i = e[n];
    if (n += 1, i === 0) {
      if (n - r !== t)
        throw new Ur("Invalid 0x00 type byte", n);
      break;
    }
    const s = n, f = Ss(e, n) - s;
    n += f + 1;
    let o;
    if (i === it.double || i === it.long || i === it.date || i === it.timestamp)
      o = 8;
    else if (i === it.int)
      o = 4;
    else if (i === it.objectId)
      o = 12;
    else if (i === it.decimal)
      o = 16;
    else if (i === it.bool)
      o = 1;
    else if (i === it.null || i === it.undefined || i === it.maxKey || i === it.minKey)
      o = 0;
    else if (i === it.regex)
      o = Ss(e, Ss(e, n) + 1) + 1 - n;
    else if (i === it.object || i === it.array || i === it.javascriptWithScope)
      o = ys(e, n);
    else if (i === it.string || i === it.binData || i === it.dbPointer || i === it.javascript || i === it.symbol)
      o = ys(e, n) + 4, i === it.binData && (o += 1), i === it.dbPointer && (o += 12);
    else
      throw new Ur(`Invalid 0x${i.toString(16).padStart(2, "0")} type byte`, n);
    if (n + o > r + t - 1)
      throw new Ur("value reports length larger than document", n);
    a.push([i, s, f, n, o]), n += o;
  }
  return a;
}
const ci = /* @__PURE__ */ Object.create(null);
ci.parseToElements = BS;
ci.ByteUtils = X;
ci.NumberUtils = _e;
Object.freeze(ci);
const Zl = 1024 * 1024 * 17;
let aa = X.allocate(Zl);
function DS(e) {
  aa.length < e && (aa = X.allocate(e));
}
function PS(e, r = {}) {
  const t = typeof r.checkKeys == "boolean" ? r.checkKeys : !1, a = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, n = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0, i = typeof r.minInternalBufferSize == "number" ? r.minInternalBufferSize : Zl;
  aa.length < i && (aa = X.allocate(i));
  const s = Xl(aa, e, t, 0, a, n, null), f = X.allocateUnsafe(s);
  return f.set(aa.subarray(0, s), 0), f;
}
function RS(e, r, t = {}) {
  const a = typeof t.checkKeys == "boolean" ? t.checkKeys : !1, n = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, i = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0, s = typeof t.index == "number" ? t.index : 0, f = Xl(aa, e, a, 0, n, i, null);
  return r.set(aa.subarray(0, f), s), s + f - 1;
}
function LS(e, r = {}) {
  return Gl(X.toLocalBufferType(e), r);
}
function MS(e, r = {}) {
  r = r || {};
  const t = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, a = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0;
  return rS(e, t, a);
}
function US(e, r, t, a, n, i) {
  const s = Object.assign({ allowObjectSmallerThanBufferSize: !0, index: 0 }, i), f = X.toLocalBufferType(e);
  let o = r;
  for (let c = 0; c < t; c++) {
    const l = _e.getInt32LE(f, o);
    s.index = o, a[n + c] = Gl(f, s), o = o + l;
  }
  return o;
}
var yt = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BSONError: J,
  BSONOffsetError: Ur,
  BSONRegExp: kr,
  BSONRuntimeError: Rs,
  BSONSymbol: xn,
  BSONType: Oy,
  BSONValue: nr,
  BSONVersionError: qi,
  Binary: xt,
  ByteUtils: X,
  Code: ca,
  DBRef: Xr,
  Decimal128: Vt,
  Double: yr,
  EJSON: pn,
  Int32: la,
  Long: ve,
  MaxKey: hn,
  MinKey: dn,
  NumberUtils: _e,
  ObjectId: Ba,
  Timestamp: sn,
  UUID: Bt,
  bsonType: un,
  calculateObjectSize: MS,
  deserialize: LS,
  deserializeStream: US,
  onDemand: ci,
  serialize: PS,
  serializeWithBufferAndIndex: RS,
  setInternalBufferSize: DS
});
const za = 1;
function ja(e) {
  const r = (/* @__PURE__ */ new Date()).toISOString(), t = e.blueprint, a = t && typeof t.x == "number" && typeof t.y == "number" && typeof t.w == "number" && typeof t.h == "number" ? { x: t.x, y: t.y, w: t.w, h: t.h } : void 0, n = Array.isArray(e.openings) ? e.openings.filter((i) => !!(i && typeof i == "object")).map((i) => ({
    id: String(i.id ?? ""),
    kind: i.kind === "window" ? "window" : "door",
    wall: ["top", "bottom", "left", "right"].includes(String(i.wall)) ? i.wall : "bottom",
    position: typeof i.position == "number" ? Math.min(100, Math.max(0, i.position)) : 50,
    width: typeof i.width == "number" ? i.width : i.kind === "window" ? 54 : 38
  })).filter((i) => i.id) : void 0;
  return {
    id: String(e.id ?? ""),
    name: String(e.name ?? "Unnamed Location"),
    type: e.type ?? "cabinet",
    parentId: e.parentId ? String(e.parentId) : null,
    code: String(e.code ?? ""),
    color: String(e.color ?? "#4f46e5"),
    notes: String(e.notes ?? ""),
    blueprint: a,
    openings: n,
    createdAt: String(e.createdAt ?? r),
    updatedAt: String(e.updatedAt ?? r)
  };
}
function Ga(e) {
  const r = (/* @__PURE__ */ new Date()).toISOString();
  return {
    id: String(e.id ?? ""),
    sno: e.sno ? String(e.sno) : void 0,
    title: String(e.title ?? "Untitled File"),
    fileCode: String(e.fileCode ?? ""),
    category: String(e.category ?? "General"),
    locationId: e.locationId ? String(e.locationId) : null,
    roomId: e.roomId ? String(e.roomId) : void 0,
    roomName: e.roomName ? String(e.roomName) : void 0,
    locationName: e.locationName ? String(e.locationName) : void 0,
    locationPath: e.locationPath ? String(e.locationPath) : void 0,
    positionDetail: String(e.positionDetail ?? ""),
    status: e.status ?? "stored",
    checkedOutTo: String(e.checkedOutTo ?? ""),
    checkedOutAt: e.checkedOutAt ? String(e.checkedOutAt) : null,
    tags: Array.isArray(e.tags) ? e.tags.map(String) : [],
    notes: String(e.notes ?? ""),
    createdAt: String(e.createdAt ?? r),
    updatedAt: String(e.updatedAt ?? r)
  };
}
class WS {
  constructor(r) {
    de(this, "dataDir");
    de(this, "blueprintPath");
    de(this, "filesPath");
    de(this, "legacyPath");
    de(this, "queuePath");
    de(this, "syncConfigPath");
    de(this, "appSettingsPath");
    de(this, "backupPath");
    this.dataDir = r, this.blueprintPath = Ae.join(r, "blueprint.bson"), this.filesPath = Ae.join(r, "files.bson"), this.legacyPath = Ae.join(r, "filemap-data.bson"), this.queuePath = Ae.join(r, "sync-queue.bson"), this.syncConfigPath = Ae.join(r, "sync-config.bson"), this.appSettingsPath = Ae.join(r, "app-settings.bson"), this.backupPath = Ae.join(r, "backup.bson");
  }
  getFolderPath() {
    return this.dataDir;
  }
  getBlueprintPath() {
    return this.blueprintPath;
  }
  getFilesPath() {
    return this.filesPath;
  }
  async getSingleFileInfo(r) {
    if (!ze(r))
      return {
        filePath: r,
        sizeBytes: 0,
        exists: !1,
        lastModified: null
      };
    const t = await De.stat(r);
    return {
      filePath: r,
      sizeBytes: t.size,
      exists: !0,
      lastModified: t.mtime.toISOString()
    };
  }
  async getStorageInfo() {
    const [r, t] = await Promise.all([
      this.getSingleFileInfo(this.blueprintPath),
      this.getSingleFileInfo(this.filesPath)
    ]);
    return {
      folderPath: this.dataDir,
      blueprint: r,
      files: t
    };
  }
  async writeAtomicBson(r, t) {
    await De.mkdir(Ae.dirname(r), { recursive: !0 });
    const a = yt.serialize(t), n = `${r}.tmp`;
    await De.writeFile(n, a), await De.rename(n, r);
  }
  async migrateLegacyIfNeeded() {
    if (ze(this.legacyPath) && !ze(this.blueprintPath) && !ze(this.filesPath))
      try {
        const r = await De.readFile(this.legacyPath);
        if (r.byteLength > 0) {
          const t = yt.deserialize(r), a = Array.isArray(t.locations) ? t.locations.map(ja).filter((i) => i.id) : [], n = Array.isArray(t.files) ? t.files.map(Ga).filter((i) => i.id) : [];
          await this.saveBlueprint(a), await this.saveFiles(n);
        }
      } catch (r) {
        console.error("Legacy BSON migration skipped:", r);
      }
  }
  async load() {
    await this.migrateLegacyIfNeeded();
    let r = [];
    if (ze(this.blueprintPath)) {
      const a = await De.readFile(this.blueprintPath);
      if (a.byteLength > 0) {
        const n = yt.deserialize(a);
        Array.isArray(n.locations) && (r = n.locations.map(ja).filter((i) => i.id));
      }
    } else
      await this.saveBlueprint([]);
    let t = [];
    if (ze(this.filesPath)) {
      const a = await De.readFile(this.filesPath);
      if (a.byteLength > 0) {
        const n = yt.deserialize(a);
        Array.isArray(n.files) && (t = n.files.map(Ga).filter((i) => i.id));
      }
    } else
      await this.saveFiles([]);
    return {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: r,
      files: t
    };
  }
  async saveBlueprint(r) {
    const t = {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: r
    };
    return await this.writeAtomicBson(
      this.blueprintPath,
      t
    ), this.getStorageInfo();
  }
  async saveFiles(r) {
    const t = {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: r
    };
    return await this.writeAtomicBson(
      this.filesPath,
      t
    ), this.getStorageInfo();
  }
  async exportToFile(r, t) {
    const a = await this.load(), n = r === "blueprint" ? {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a.locations
    } : {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: a.files
    }, i = yt.serialize(n);
    await De.writeFile(t, i);
  }
  async importFromFile(r, t) {
    const a = await De.readFile(t), n = yt.deserialize(a);
    if (r === "blueprint") {
      const s = Array.isArray(n.locations) ? n.locations.map(ja).filter((f) => f.id) : [];
      return await this.saveBlueprint(s), { locations: s };
    }
    const i = Array.isArray(n.files) ? n.files.map(Ga).filter((s) => s.id) : [];
    return await this.saveFiles(i), { files: i };
  }
  async readRawBson(r) {
    await this.load();
    const t = r === "blueprint" ? this.blueprintPath : this.filesPath;
    return De.readFile(t);
  }
  async writeRawBson(r, t) {
    const a = yt.deserialize(t);
    if (r === "blueprint") {
      const i = Array.isArray(a.locations) ? a.locations.map(ja).filter((s) => s.id) : [];
      await this.saveBlueprint(i);
      return;
    }
    const n = Array.isArray(a.files) ? a.files.map(Ga).filter((i) => i.id) : [];
    await this.saveFiles(n);
  }
  async loadSyncConfig() {
    if (!ze(this.syncConfigPath))
      return { role: "standalone", adminIp: "", port: 4747 };
    try {
      const r = await De.readFile(this.syncConfigPath), t = yt.deserialize(r);
      return {
        role: t.role === "admin" || t.role === "employee" ? t.role : "standalone",
        adminIp: typeof t.adminIp == "string" ? t.adminIp : "",
        port: typeof t.port == "number" && t.port > 0 ? t.port : 4747
      };
    } catch {
      return { role: "standalone", adminIp: "", port: 4747 };
    }
  }
  async saveSyncConfig(r) {
    await this.writeAtomicBson(
      this.syncConfigPath,
      r
    );
  }
  async loadAppSettings() {
    if (!ze(this.appSettingsPath))
      return { autoStartOnBoot: !1, runInBackground: !0 };
    try {
      const r = await De.readFile(this.appSettingsPath), t = yt.deserialize(r);
      return {
        autoStartOnBoot: !!t.autoStartOnBoot,
        runInBackground: t.runInBackground !== !1
      };
    } catch {
      return { autoStartOnBoot: !1, runInBackground: !0 };
    }
  }
  async saveAppSettings(r) {
    await this.writeAtomicBson(
      this.appSettingsPath,
      r
    );
  }
  async loadBackupData() {
    if (!ze(this.backupPath))
      return { destinationPath: "", items: [] };
    try {
      const r = await De.readFile(this.backupPath);
      if (r.byteLength === 0) return { destinationPath: "", items: [] };
      const t = yt.deserialize(r);
      return {
        destinationPath: typeof t.destinationPath == "string" ? t.destinationPath : "",
        items: Array.isArray(t.items) ? t.items : []
      };
    } catch {
      return { destinationPath: "", items: [] };
    }
  }
  async saveBackupData(r) {
    await this.writeAtomicBson(
      this.backupPath,
      r
    );
  }
  async loadSyncQueue() {
    if (!ze(this.queuePath)) return [];
    try {
      const r = await De.readFile(this.queuePath);
      if (r.byteLength === 0) return [];
      const t = yt.deserialize(r);
      return Array.isArray(t.ops) ? t.ops : [];
    } catch {
      return [];
    }
  }
  async saveSyncQueue(r) {
    await this.writeAtomicBson(this.queuePath, { ops: r });
  }
  async applySyncOperations(r) {
    const t = await this.load();
    let a = [...t.locations], n = [...t.files], i = !1, s = !1;
    for (const f of r)
      if (f.type === "upsert_file") {
        const o = Ga(f.file), c = n.findIndex((l) => l.id === o.id);
        c >= 0 ? n[c] = o : n.unshift(o), s = !0;
      } else if (f.type === "delete_file")
        n = n.filter((o) => o.id !== f.fileId), s = !0;
      else if (f.type === "replace_files")
        n = f.files.map(Ga).filter((o) => o.id), s = !0;
      else if (f.type === "upsert_location") {
        const o = ja(f.location), c = a.findIndex((l) => l.id === o.id);
        c >= 0 ? a[c] = o : a.push(o), i = !0;
      } else if (f.type === "delete_location")
        a = a.filter((o) => o.id !== f.locationId), i = !0;
      else if (f.type === "replace_blueprint")
        a = f.locations.map(ja).filter((o) => o.id), i = !0;
      else if (f.type === "replace_backup" && f.backup) {
        const o = await this.loadBackupData(), c = o.destinationPath || f.backup.destinationPath || "", l = new Map(o.items.map((x) => [x.id, x])), h = (Array.isArray(f.backup.items) ? f.backup.items : []).map((x) => {
          const p = l.get(x.id);
          return p && p.backedUp && !x.backedUp ? p : x;
        });
        await this.saveBackupData({
          destinationPath: c,
          items: h
        });
      }
    return i && await this.saveBlueprint(a), s && await this.saveFiles(n), {
      version: za,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a,
      files: n
    };
  }
}
function va(e) {
  return e.split(/[/\\]+/).filter((r) => r && r !== ".").join("/");
}
function wa(e, r) {
  const t = Ae.resolve(e);
  if (!r || !r.trim())
    return t;
  const a = r.split(/[/\\]+/).filter((i) => i && i !== ".");
  if (a.some((i) => i === ".."))
    return null;
  const n = Ae.resolve(t, ...a);
  return n !== t && !n.startsWith(t + Ae.sep) ? null : n;
}
async function ql(e, r = "") {
  const t = va(r), a = wa(e, t);
  if (!a || !ze(a))
    throw new Error("Folder not found.");
  if (!(await De.stat(a)).isDirectory())
    throw new Error("Selected path is not a folder.");
  const i = await De.readdir(a, { withFileTypes: !0 }), s = [];
  for (const f of i) {
    if (!f.isDirectory() && !f.isFile()) continue;
    const o = Ae.join(a, f.name);
    let c = 0, l = null;
    try {
      const u = await De.stat(o);
      c = f.isDirectory() ? 0 : u.size, l = u.mtime.toISOString();
    } catch {
    }
    s.push({
      name: f.name,
      relativePath: t ? `${t}/${f.name}` : f.name,
      kind: f.isDirectory() ? "folder" : "file",
      sizeBytes: c,
      modifiedAt: l
    });
  }
  return s.sort((f, o) => f.kind !== o.kind ? f.kind === "folder" ? -1 : 1 : f.name.localeCompare(o.name, void 0, { sensitivity: "base", numeric: !0 })), { entries: s, subPath: t };
}
function $S() {
  const e = Au.networkInterfaces(), r = [];
  for (const t of Object.keys(e))
    for (const a of e[t] ?? [])
      a.family === "IPv4" && !a.internal && r.push(a.address);
  return r;
}
function ma(e, r) {
  const t = e.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return t ? t.includes(":") ? `http://${t}` : `http://${t}:${r}` : "";
}
class HS {
  constructor(r, t) {
    de(this, "store");
    de(this, "onDataUpdated");
    de(this, "onBackupUpdated");
    de(this, "onBackupProgress");
    de(this, "onStatusChanged");
    de(this, "config", { role: "standalone", adminIp: "", port: 4747 });
    de(this, "server", null);
    de(this, "pollTimer", null);
    de(this, "adminOnline", !1);
    de(this, "lastSyncedAt", null);
    de(this, "lastError", null);
    de(this, "syncing", !1);
    de(this, "uploading", !1);
    de(this, "connectedClients", /* @__PURE__ */ new Map());
    de(this, "watchers", /* @__PURE__ */ new Map());
    de(this, "watchTimers", /* @__PURE__ */ new Map());
    this.store = r, this.onDataUpdated = t.onDataUpdated, this.onBackupUpdated = t.onBackupUpdated, this.onBackupProgress = t.onBackupProgress, this.onStatusChanged = t.onStatusChanged;
  }
  recordClient(r, t) {
    const n = (r.socket.remoteAddress ?? "unknown").replace(/^::ffff:/, "");
    this.connectedClients.set(n, {
      ip: n,
      lastSeenAt: (/* @__PURE__ */ new Date()).toISOString(),
      lastAction: t
    });
  }
  async init() {
    this.config = await this.store.loadSyncConfig(), await this.applyMode();
  }
  async dispose() {
    this.stopPolling(), this.stopWatchers(), await this.stopServer();
  }
  stopWatchers() {
    for (const r of this.watchTimers.values())
      clearTimeout(r);
    this.watchTimers.clear();
    for (const r of this.watchers.values())
      try {
        r.close();
      } catch {
      }
    this.watchers.clear();
  }
  async refreshBackupWatchers() {
    if (this.stopWatchers(), this.config.role !== "employee") return;
    const r = await this.store.loadBackupData();
    for (const t of r.items)
      if (ze(t.sourcePath))
        try {
          const a = Su(t.sourcePath, { recursive: !0 }, () => {
            const n = this.watchTimers.get(t.id);
            n && clearTimeout(n);
            const i = setTimeout(() => {
              this.watchTimers.delete(t.id), this.forceUploadItem(t.id);
            }, 1200);
            this.watchTimers.set(t.id, i);
          });
          this.watchers.set(t.id, a);
        } catch {
        }
  }
  async getStatus() {
    var t;
    const r = await this.store.loadSyncQueue();
    return {
      role: this.config.role,
      adminIp: this.config.adminIp,
      port: this.config.port,
      serverRunning: !!((t = this.server) != null && t.listening),
      localIps: $S(),
      adminOnline: this.config.role === "admin" ? !0 : this.adminOnline,
      pendingCount: r.length,
      lastSyncedAt: this.lastSyncedAt,
      lastError: this.lastError,
      connectedClients: Array.from(this.connectedClients.values()).sort(
        (a, n) => n.lastSeenAt.localeCompare(a.lastSeenAt)
      )
    };
  }
  async setConfig(r) {
    this.config = {
      role: r.role,
      adminIp: r.adminIp.trim(),
      port: r.port > 0 ? r.port : 4747
    }, await this.store.saveSyncConfig(this.config), this.lastError = null, await this.applyMode();
    const t = await this.getStatus();
    return this.onStatusChanged(t), t;
  }
  async emitStatus() {
    this.onStatusChanged(await this.getStatus());
  }
  async applyMode() {
    this.stopPolling(), await this.stopServer(), this.adminOnline = !1, this.config.role === "admin" ? await this.startServer() : this.config.role === "employee" && (this.startPolling(), await this.refreshBackupWatchers(), this.syncNow());
  }
  startPolling() {
    this.stopPolling(), this.pollTimer = setInterval(() => {
      this.config.role === "employee" && this.syncNow();
    }, 3e3);
  }
  stopPolling() {
    this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
  }
  async stopServer() {
    if (!this.server) return;
    const r = this.server;
    this.server = null, await new Promise((t) => {
      r.close(() => t());
    });
  }
  async startServer() {
    const r = Tu.createServer(async (t, a) => {
      const n = (t.url ?? "/").split("?")[0];
      try {
        if (t.method === "GET" && n === "/api/ping") {
          this.recordClient(t, "Ping"), this.emitStatus(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              role: "admin",
              timestamp: (/* @__PURE__ */ new Date()).toISOString()
            })
          );
          return;
        }
        if (t.method === "GET" && n === "/api/bson/blueprint") {
          this.recordClient(t, "Downloaded blueprint.bson"), this.emitStatus();
          const i = await this.store.readRawBson("blueprint");
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": i.byteLength
          }), a.end(i);
          return;
        }
        if (t.method === "GET" && n === "/api/bson/files") {
          this.recordClient(t, "Downloaded files.bson"), this.emitStatus();
          const i = await this.store.readRawBson("files");
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": i.byteLength
          }), a.end(i);
          return;
        }
        if (t.method === "GET" && n === "/api/bson/backup") {
          this.recordClient(t, "Synced backup.bson"), this.emitStatus();
          const i = await this.store.loadBackupData(), s = yt.serialize(i);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": s.byteLength
          }), a.end(s);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/upload") {
          this.recordClient(t, "Uploading backup file");
          const i = t.headers["x-relative-path"], s = decodeURIComponent(
            Array.isArray(i) ? i[0] : i ?? ""
          ).replace(/^[/\\]+/, ""), f = await this.store.loadBackupData();
          if (!f.destinationPath) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(
              JSON.stringify({
                error: "Admin has not selected a backup destination folder yet."
              })
            );
            return;
          }
          if (!s || s.includes("..")) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid relative file path" }));
            return;
          }
          const o = Ae.join(f.destinationPath, s);
          await De.mkdir(Ae.dirname(o), { recursive: !0 });
          const c = [];
          for await (const l of t)
            c.push(Buffer.isBuffer(l) ? l : Buffer.from(l));
          await De.writeFile(o, Buffer.concat(c)), this.emitStatus(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(JSON.stringify({ ok: !0, targetPath: o }));
          return;
        }
        if (t.method === "GET" && n === "/api/backup/browse") {
          this.recordClient(t, "Browsing backup folder");
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", f = i.searchParams.get("subPath") ?? "", o = await this.store.loadBackupData(), c = o.items.find((h) => h.id === s);
          if (!c || !o.destinationPath) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          const l = c.backupTargetPath && ze(c.backupTargetPath) ? c.backupTargetPath : Ae.join(o.destinationPath, c.name);
          if (!ze(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up folder not found on Admin disk" }));
            return;
          }
          if (!wa(l, f)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid folder path" }));
            return;
          }
          try {
            const h = await ql(l, f);
            a.writeHead(200, { "Content-Type": "application/json" }), a.end(
              JSON.stringify({
                ok: !0,
                itemName: c.name,
                subPath: h.subPath,
                entries: h.entries,
                source: "backup"
              })
            );
          } catch (h) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(
              JSON.stringify({
                error: h instanceof Error ? h.message : "Could not open folder"
              })
            );
          }
          return;
        }
        if (t.method === "GET" && n === "/api/backup/files") {
          this.recordClient(t, "Listing backup files");
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", f = i.searchParams.get("subPath") ?? "", o = await this.store.loadBackupData(), c = o.items.find((m) => m.id === s);
          if (!c || !o.destinationPath) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          const l = c.backupTargetPath && ze(c.backupTargetPath) ? c.backupTargetPath : Ae.join(o.destinationPath, c.name);
          if (!ze(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up files not found on Admin disk" }));
            return;
          }
          const u = va(f), h = wa(l, u);
          if (!h || !ze(h)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup subfolder path" }));
            return;
          }
          const x = u ? Ae.join(c.name, ...u.split("/")) : c.name, p = await this.collectFiles(h, x), d = (await this.collectFiles(h, u)).map(
            (m) => va(m.relativePath)
          );
          a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              files: p.map((m) => m.relativePath),
              entryPaths: d
            })
          );
          return;
        }
        if (t.method === "GET" && n === "/api/backup/file") {
          this.recordClient(t, "Downloading backup file");
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", f = i.searchParams.get("subPath") ?? "", o = (i.searchParams.get("rel") ?? "").replace(/^[/\\]+/, ""), c = await this.store.loadBackupData();
          if (!c.destinationPath) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Admin backup location not configured" }));
            return;
          }
          let l = null;
          if (s && f) {
            const h = c.items.find((p) => p.id === s);
            if (!h) {
              a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
              return;
            }
            const x = h.backupTargetPath && ze(h.backupTargetPath) ? h.backupTargetPath : Ae.join(c.destinationPath, h.name);
            l = wa(x, f);
          } else o && (l = wa(c.destinationPath, o));
          if (!l) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup file request" }));
            return;
          }
          if (!ze(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "File not found on Admin" }));
            return;
          }
          const u = await De.stat(l);
          if (!u.isFile()) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Requested path is not a file" }));
            return;
          }
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": u.size
          }), Eu(l).on("error", () => {
            a.headersSent ? a.destroy() : (a.writeHead(500, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Failed to read file on Admin" })));
          }).pipe(a);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/mark-done") {
          this.recordClient(t, "Completed backup upload");
          const i = [];
          for await (const h of t)
            i.push(Buffer.isBuffer(h) ? h : Buffer.from(h));
          const s = JSON.parse(Buffer.concat(i).toString("utf8")), f = await this.store.loadBackupData(), o = (/* @__PURE__ */ new Date()).toISOString(), c = f.items.map(
            (h) => h.id === s.itemId ? {
              ...h,
              backedUp: !0,
              lastBackedUpAt: o,
              backupTargetPath: f.destinationPath ? Ae.join(f.destinationPath, h.name) : h.backupTargetPath,
              lastError: null
            } : h
          ), l = { ...f, items: c };
          await this.store.saveBackupData(l), this.onBackupUpdated(l), this.emitStatus();
          const u = yt.serialize(l);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": u.byteLength
          }), a.end(u);
          return;
        }
        if (t.method === "POST" && n === "/api/sync") {
          this.recordClient(t, "Synced changes");
          const i = [];
          for await (const h of t)
            i.push(Buffer.isBuffer(h) ? h : Buffer.from(h));
          const s = Buffer.concat(i), f = yt.deserialize(s), o = Array.isArray(f.ops) ? f.ops : [], c = await this.store.applySyncOperations(o), l = await this.store.loadBackupData();
          this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.onDataUpdated(c), o.some((h) => h.type === "replace_backup") && this.onBackupUpdated(l), this.emitStatus();
          const u = yt.serialize({
            ok: !0,
            data: c,
            backup: l
          });
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": u.byteLength
          }), a.end(u);
          return;
        }
        a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Not found" }));
      } catch (i) {
        a.writeHead(500, { "Content-Type": "application/json" }), a.end(
          JSON.stringify({
            error: i instanceof Error ? i.message : "Server error"
          })
        );
      }
    });
    await new Promise((t) => {
      r.on("error", (a) => {
        this.lastError = a.message, t();
      }), r.listen(this.config.port, "0.0.0.0", () => {
        this.server = r, this.lastError = null, t();
      });
    });
  }
  async collectFiles(r, t) {
    if (!(await De.stat(r)).isDirectory())
      return [{ fullPath: r, relativePath: t }];
    const n = [], i = await De.readdir(r, { withFileTypes: !0 });
    for (const s of i) {
      const f = Ae.join(r, s.name), o = Ae.join(t, s.name);
      if (s.isDirectory()) {
        const c = await this.collectFiles(f, o);
        n.push(...c);
      } else s.isFile() && n.push({ fullPath: f, relativePath: o });
    }
    return n;
  }
  async uploadSingleItem(r, t) {
    const a = await this.collectFiles(r.sourcePath, r.name), n = Math.max(1, a.length);
    let i = 0;
    this.onBackupProgress({
      itemId: r.id,
      itemName: r.name,
      mode: "upload",
      doneFiles: 0,
      totalFiles: n,
      percent: 0
    });
    for (const f of a) {
      const o = await De.readFile(f.fullPath), c = await fetch(`${t}/api/backup/upload`, {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "x-item-id": r.id,
          "x-relative-path": encodeURIComponent(f.relativePath)
        },
        body: new Uint8Array(o),
        signal: AbortSignal.timeout(12e4)
      });
      if (!c.ok) {
        const l = await c.text();
        throw new Error(l || `Upload failed (${c.status})`);
      }
      i += 1, this.onBackupProgress({
        itemId: r.id,
        itemName: r.name,
        mode: "upload",
        doneFiles: i,
        totalFiles: n,
        percent: Math.round(i / n * 100)
      });
    }
    const s = await fetch(`${t}/api/backup/mark-done`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: r.id }),
      signal: AbortSignal.timeout(15e3)
    });
    if (s.ok) {
      const f = Buffer.from(await s.arrayBuffer()), o = yt.deserialize(f);
      return await this.store.saveBackupData(o), this.onBackupUpdated(o), o;
    }
    return null;
  }
  async forceUploadItem(r) {
    const t = await this.store.loadBackupData(), a = t.items.find((i) => i.id === r);
    if (!a)
      return { data: t, ok: !1, error: "Backup item not found." };
    if (!ze(a.sourcePath))
      return {
        data: t,
        ok: !1,
        error: "Source file or folder not found on this PC."
      };
    const n = ma(this.config.adminIp, this.config.port);
    if (!n)
      return { data: t, ok: !1, error: "Admin IP is not set." };
    if (this.uploading)
      return { data: t, ok: !1, error: "Upload already in progress." };
    this.uploading = !0;
    try {
      const i = await this.uploadSingleItem(a, n);
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), { data: i ?? await this.store.loadBackupData(), ok: !0 };
    } catch (i) {
      const s = i instanceof Error ? i.message : "Upload failed";
      return this.lastError = s, await this.emitStatus(), { data: t, ok: !1, error: s };
    } finally {
      this.uploading = !1, this.onBackupProgress(null);
    }
  }
  async uploadPendingBackups() {
    if (this.config.role !== "employee" || this.uploading) return;
    const r = ma(this.config.adminIp, this.config.port);
    if (!r) return;
    const a = (await this.store.loadBackupData()).items.filter(
      (n) => !n.backedUp && ze(n.sourcePath)
    );
    if (a.length !== 0) {
      this.uploading = !0;
      try {
        for (const n of a)
          try {
            await this.uploadSingleItem(n, r);
          } catch (i) {
            this.lastError = i instanceof Error ? i.message : "Failed to upload backup", await this.emitStatus();
          }
      } finally {
        this.uploading = !1, this.onBackupProgress(null);
      }
    }
  }
  async downloadBackupItemFromAdmin(r, t) {
    const a = ma(this.config.adminIp, this.config.port);
    if (!a)
      return { ok: !1, error: "Admin IP is not configured." };
    try {
      const n = await fetch(
        `${a}/api/backup/files?itemId=${encodeURIComponent(r.id)}`,
        { signal: AbortSignal.timeout(1e4) }
      );
      if (!n.ok) {
        const c = await n.text();
        throw new Error(c || "Could not list backup files on Admin.");
      }
      const i = await n.json(), s = Array.isArray(i.files) ? i.files : [];
      if (s.length === 0)
        throw new Error("No files found in this backup on Admin.");
      const f = s.length;
      let o = 0;
      this.onBackupProgress({
        itemId: r.id,
        itemName: r.name,
        mode: "download",
        doneFiles: 0,
        totalFiles: f,
        percent: 0
      });
      for (const c of s) {
        const l = await fetch(
          `${a}/api/backup/file?rel=${encodeURIComponent(c)}`,
          { signal: AbortSignal.timeout(12e4) }
        );
        if (!l.ok)
          throw new Error(`Failed downloading ${c}`);
        const u = Buffer.from(await l.arrayBuffer()), h = Ae.join(t, c);
        await De.mkdir(Ae.dirname(h), { recursive: !0 }), await De.writeFile(h, u), o += 1, this.onBackupProgress({
          itemId: r.id,
          itemName: r.name,
          mode: "download",
          doneFiles: o,
          totalFiles: f,
          percent: Math.round(o / f * 100)
        });
      }
      return this.onBackupProgress(null), { ok: !0, savedPath: Ae.join(t, r.name) };
    } catch (n) {
      return this.onBackupProgress(null), {
        ok: !1,
        error: n instanceof Error ? n.message : "Download failed"
      };
    }
  }
  async browseBackupFolderFromAdmin(r, t = "") {
    const a = ma(this.config.adminIp, this.config.port);
    if (!a)
      return { ok: !1, error: "Admin IP is not configured." };
    const n = va(t);
    try {
      const i = await fetch(
        `${a}/api/backup/browse?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(n)}`,
        { signal: AbortSignal.timeout(1e4) }
      ), s = await i.json();
      return !i.ok || !s.ok ? {
        ok: !1,
        error: s.error ?? `Failed to browse folder (${i.status})`
      } : {
        ok: !0,
        itemName: s.itemName ?? r.name,
        subPath: s.subPath ?? n,
        entries: Array.isArray(s.entries) ? s.entries : [],
        source: "backup"
      };
    } catch (i) {
      return {
        ok: !1,
        error: i instanceof Error ? i.message : "Could not reach Admin server."
      };
    }
  }
  async downloadBackupEntryFromAdmin(r, t, a, n) {
    const i = ma(this.config.adminIp, this.config.port);
    if (!i)
      return { ok: !1, error: "Admin IP is not configured." };
    const s = va(t), f = s.split("/").filter(Boolean).pop() ?? r.name;
    try {
      if (a === "file") {
        this.onBackupProgress({
          itemId: r.id,
          itemName: f,
          mode: "download",
          doneFiles: 0,
          totalFiles: 1,
          percent: 0
        });
        const d = await fetch(
          `${i}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(s)}`,
          { signal: AbortSignal.timeout(12e4) }
        );
        if (!d.ok)
          throw new Error(`Failed downloading ${f}`);
        if (await De.mkdir(Ae.dirname(n), { recursive: !0 }), d.body)
          await H0(
            $0.fromWeb(d.body),
            W0(n)
          );
        else {
          const m = Buffer.from(await d.arrayBuffer());
          await De.writeFile(n, m);
        }
        return this.onBackupProgress({
          itemId: r.id,
          itemName: f,
          mode: "download",
          doneFiles: 1,
          totalFiles: 1,
          percent: 100
        }), { ok: !0, savedPath: n };
      }
      const o = await fetch(
        `${i}/api/backup/files?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(s)}`,
        { signal: AbortSignal.timeout(1e4) }
      );
      if (!o.ok) {
        const d = await o.text();
        throw new Error(d || "Could not list folder files on Admin.");
      }
      const c = await o.json(), l = Array.isArray(c.entryPaths) ? c.entryPaths : [];
      if (l.length === 0) {
        const d = Ae.join(n, f);
        return await De.mkdir(d, { recursive: !0 }), { ok: !0, savedPath: d };
      }
      const u = s.split("/").filter(Boolean), h = Math.max(0, u.length - 1), x = l.length;
      let p = 0;
      this.onBackupProgress({
        itemId: r.id,
        itemName: f,
        mode: "download",
        doneFiles: 0,
        totalFiles: x,
        percent: 0
      });
      for (const d of l) {
        const m = await fetch(
          `${i}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(d)}`,
          { signal: AbortSignal.timeout(12e4) }
        );
        if (!m.ok)
          throw new Error(`Failed downloading ${d}`);
        const w = va(d).split("/").slice(h), S = wa(n, w.join("/"));
        if (!S)
          throw new Error(`Invalid output path for ${d}`);
        if (await De.mkdir(Ae.dirname(S), { recursive: !0 }), m.body)
          await H0(
            $0.fromWeb(m.body),
            W0(S)
          );
        else {
          const v = Buffer.from(await m.arrayBuffer());
          await De.writeFile(S, v);
        }
        p += 1, this.onBackupProgress({
          itemId: r.id,
          itemName: f,
          mode: "download",
          doneFiles: p,
          totalFiles: x,
          percent: Math.round(p / x * 100)
        });
      }
      return { ok: !0, savedPath: Ae.join(n, f) };
    } catch (o) {
      return {
        ok: !1,
        error: o instanceof Error ? o.message : "Download failed"
      };
    } finally {
      setTimeout(() => {
        this.onBackupProgress(null);
      }, 400);
    }
  }
  async enqueueOperation(r) {
    if (this.config.role !== "employee") return;
    const t = await this.store.loadSyncQueue();
    t.push(r), await this.store.saveSyncQueue(t), await this.emitStatus(), r.type === "replace_backup" ? this.syncNow().then(() => this.uploadPendingBackups()) : this.syncNow();
  }
  async downloadFromAdmin() {
    const r = ma(this.config.adminIp, this.config.port);
    if (!r)
      return { ok: !1, error: "Please enter the Admin IP address first." };
    try {
      const [t, a, n] = await Promise.all([
        fetch(`${r}/api/bson/blueprint`, { signal: AbortSignal.timeout(5e3) }),
        fetch(`${r}/api/bson/files`, { signal: AbortSignal.timeout(5e3) }),
        fetch(`${r}/api/bson/backup`, { signal: AbortSignal.timeout(5e3) })
      ]);
      if (!t.ok || !a.ok)
        throw new Error("Admin server returned an error.");
      const i = Buffer.from(await t.arrayBuffer()), s = Buffer.from(await a.arrayBuffer());
      if (await this.store.writeRawBson("blueprint", i), await this.store.writeRawBson("files", s), n.ok) {
        const o = Buffer.from(await n.arrayBuffer()), c = yt.deserialize(o), l = {
          destinationPath: typeof c.destinationPath == "string" ? c.destinationPath : "",
          items: Array.isArray(c.items) ? c.items : []
        };
        await this.store.saveBackupData(l), this.onBackupUpdated(l);
      }
      const f = await this.store.load();
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, this.onDataUpdated(f), await this.emitStatus(), { ok: !0, data: f };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Could not reach Admin server";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, error: a };
    }
  }
  async syncNow() {
    if (this.config.role !== "employee")
      return { ok: !0, syncedCount: 0 };
    const r = ma(this.config.adminIp, this.config.port);
    if (!r)
      return { ok: !1, syncedCount: 0, error: "Admin IP is not set." };
    if (this.syncing)
      return { ok: !1, syncedCount: 0 };
    this.syncing = !0;
    try {
      const t = await this.store.loadSyncQueue();
      if (t.length === 0) {
        if (!(await fetch(`${r}/api/ping`, {
          signal: AbortSignal.timeout(3500)
        })).ok) throw new Error("Admin server unreachable");
        try {
          const o = await fetch(`${r}/api/bson/backup`, {
            signal: AbortSignal.timeout(4e3)
          });
          if (o.ok) {
            const c = Buffer.from(await o.arrayBuffer()), l = yt.deserialize(c), u = {
              destinationPath: typeof l.destinationPath == "string" ? l.destinationPath : "",
              items: Array.isArray(l.items) ? l.items : []
            };
            await this.store.saveBackupData(u), this.onBackupUpdated(u);
          }
        } catch {
        }
        return this.adminOnline = !0, this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: 0 };
      }
      const a = yt.serialize({ ops: t }), n = await fetch(`${r}/api/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: new Uint8Array(a),
        signal: AbortSignal.timeout(6e3)
      });
      if (!n.ok)
        throw new Error(`Sync failed (${n.status})`);
      const i = Buffer.from(await n.arrayBuffer()), s = yt.deserialize(i);
      return await this.store.saveSyncQueue([]), s.data && (await this.store.saveBlueprint(s.data.locations), await this.store.saveFiles(s.data.files), this.onDataUpdated(s.data)), s.backup && (await this.store.saveBackupData(s.backup), this.onBackupUpdated(s.backup)), this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: t.length, data: s.data };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Admin offline";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, syncedCount: 0, error: a };
    } finally {
      this.syncing = !1;
    }
  }
}
const Ql = Ae.dirname(ku(import.meta.url));
process.env.APP_ROOT = Ae.join(Ql, "..");
const Ls = process.env.VITE_DEV_SERVER_URL, rE = Ae.join(process.env.APP_ROOT, "dist-electron"), eu = Ae.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = Ls ? Ae.join(process.env.APP_ROOT, "public") : eu;
let me = null, _a = null, Es = null, jr = null, Lt = { autoStartOnBoot: !1, runInBackground: !0 }, B0 = !1;
function Ye() {
  return Es || (Es = new WS(na.getPath("userData"))), Es;
}
function qe() {
  return jr || (jr = new HS(Ye(), {
    onDataUpdated: (e) => {
      me == null || me.webContents.send("filemap:data-updated", e);
    },
    onBackupUpdated: (e) => {
      me == null || me.webContents.send("filemap:backup-updated", e);
    },
    onBackupProgress: (e) => {
      me == null || me.webContents.send("filemap:backup-progress", e);
    },
    onStatusChanged: (e) => {
      me == null || me.webContents.send("filemap:sync-status-changed", e);
    }
  })), jr;
}
function VS() {
  Ze.handle("filemap:load", async () => Ye().load()), Ze.handle("filemap:save-blueprint", async (t, a) => {
    const n = await Ye().saveBlueprint(a);
    return await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_blueprint",
      locations: a
    }), n;
  }), Ze.handle("filemap:save-files", async (t, a) => {
    const n = await Ye().saveFiles(a);
    return await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_files",
      files: a
    }), n;
  }), Ze.handle("filemap:sync-status", async () => qe().getStatus()), Ze.handle("filemap:set-sync-config", async (t, a) => qe().setConfig(a)), Ze.handle("filemap:download-from-admin", async () => qe().downloadFromAdmin()), Ze.handle("filemap:sync-now", async () => qe().syncNow()), Ze.handle("filemap:get-app-settings", async () => Lt), Ze.handle("filemap:set-app-settings", async (t, a) => (Lt = {
    autoStartOnBoot: !!a.autoStartOnBoot,
    runInBackground: !!a.runInBackground
  }, await Ye().saveAppSettings(Lt), D0(Lt.autoStartOnBoot), tu(), Lt)), Ze.handle("filemap:backup-load", async () => Ye().loadBackupData()), Ze.handle("filemap:backup-select-dest", async () => {
    const t = me ?? _r.getFocusedWindow(), a = {
      title: "Select Backup Location Folder",
      properties: ["openDirectory", "createDirectory"]
    }, n = t ? await gt.showOpenDialog(t, a) : await gt.showOpenDialog(a), i = await Ye().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const s = { ...i, destinationPath: n.filePaths[0] };
    return await Ye().saveBackupData(s), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: s
    }), s;
  }), Ze.handle("filemap:backup-add-files", async () => {
    const t = me ?? _r.getFocusedWindow(), a = {
      title: "Select Files to Backup",
      properties: ["openFile", "multiSelections"]
    }, n = t ? await gt.showOpenDialog(t, a) : await gt.showOpenDialog(a), i = await Ye().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const f = (await qe().getStatus()).role !== "employee" && !!i.destinationPath, o = new Set(i.items.map((h) => h.sourcePath)), c = n.filePaths.filter((h) => !o.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Ae.basename(h),
      sourcePath: h,
      kind: "file",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), l = f ? await Promise.all(c.map((h) => e(h, i.destinationPath))) : c, u = { ...i, items: [...i.items, ...l] };
    return await Ye().saveBackupData(u), l.length > 0 && (await qe().refreshBackupWatchers(), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: u
    })), u;
  }), Ze.handle("filemap:backup-add-folders", async () => {
    const t = me ?? _r.getFocusedWindow(), a = {
      title: "Select Folders to Backup",
      properties: ["openDirectory", "multiSelections"]
    }, n = t ? await gt.showOpenDialog(t, a) : await gt.showOpenDialog(a), i = await Ye().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const f = (await qe().getStatus()).role !== "employee" && !!i.destinationPath, o = new Set(i.items.map((h) => h.sourcePath)), c = n.filePaths.filter((h) => !o.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Ae.basename(h),
      sourcePath: h,
      kind: "folder",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), l = f ? await Promise.all(c.map((h) => e(h, i.destinationPath))) : c, u = { ...i, items: [...i.items, ...l] };
    return await Ye().saveBackupData(u), l.length > 0 && (await qe().refreshBackupWatchers(), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: u
    })), u;
  }), Ze.handle("filemap:backup-remove-item", async (t, a) => {
    const n = await Ye().loadBackupData(), i = {
      ...n,
      items: n.items.filter((s) => s.id !== a)
    };
    return await Ye().saveBackupData(i), await qe().refreshBackupWatchers(), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), i;
  });
  const e = async (t, a) => {
    if (!a)
      return { ...t, backedUp: !1, lastError: "Please select a backup location first." };
    const n = Ae.join(a, t.name);
    if (!ze(t.sourcePath))
      return ze(n) ? {
        ...t,
        backedUp: !0,
        lastBackedUpAt: t.lastBackedUpAt ?? (/* @__PURE__ */ new Date()).toISOString(),
        backupTargetPath: n,
        lastError: null
      } : {
        ...t,
        backedUp: t.backedUp,
        lastError: "Waiting for Employee PC to upload this file (keep Employee app open & connected)."
      };
    try {
      return await De.mkdir(a, { recursive: !0 }), await De.cp(t.sourcePath, n, { recursive: !0, force: !0 }), {
        ...t,
        backedUp: !0,
        lastBackedUpAt: (/* @__PURE__ */ new Date()).toISOString(),
        backupTargetPath: n,
        lastError: null
      };
    } catch (i) {
      return {
        ...t,
        backedUp: !1,
        lastError: i instanceof Error ? i.message : "Backup failed"
      };
    }
  };
  Ze.handle("filemap:backup-run-item", async (t, a) => {
    if ((await qe().getStatus()).role === "employee")
      return qe().forceUploadItem(a);
    const i = await Ye().loadBackupData();
    let s;
    const f = await Promise.all(
      i.items.map(async (c) => c.id !== a ? c : (s = await e(c, i.destinationPath), s))
    ), o = { ...i, items: f };
    return await Ye().saveBackupData(o), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: o
    }), {
      data: o,
      ok: !!(s != null && s.backedUp),
      error: (s == null ? void 0 : s.lastError) ?? void 0
    };
  }), Ze.handle("filemap:backup-run-all", async () => {
    const t = await Ye().loadBackupData();
    let a = 0, n = 0;
    const i = [];
    for (const f of t.items) {
      const o = await e(f, t.destinationPath);
      o.backedUp ? a += 1 : n += 1, i.push(o);
    }
    const s = { ...t, items: i };
    return await Ye().saveBackupData(s), await qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: s
    }), { data: s, successCount: a, failCount: n };
  }), Ze.handle("filemap:backup-download-item", async (t, a) => {
    const n = await Ye().loadBackupData(), i = n.items.find((h) => h.id === a);
    if (!i)
      return { ok: !1, error: "Backup item not found." };
    const s = me ?? _r.getFocusedWindow(), f = {
      title: `Save "${i.name}" To Folder`,
      properties: ["openDirectory", "createDirectory"]
    }, o = s ? await gt.showOpenDialog(s, f) : await gt.showOpenDialog(f);
    if (o.canceled || o.filePaths.length === 0)
      return { ok: !1, canceled: !0 };
    const c = o.filePaths[0];
    if ((await qe().getStatus()).role === "employee")
      return qe().downloadBackupItemFromAdmin(i, c);
    const u = i.backupTargetPath && ze(i.backupTargetPath) ? i.backupTargetPath : n.destinationPath && ze(Ae.join(n.destinationPath, i.name)) ? Ae.join(n.destinationPath, i.name) : i.sourcePath;
    if (!ze(u))
      return { ok: !1, error: "Backed up file or folder not found on disk." };
    try {
      me == null || me.webContents.send("filemap:backup-progress", {
        itemId: i.id,
        itemName: i.name,
        mode: "download",
        doneFiles: 0,
        totalFiles: 1,
        percent: 25
      });
      const h = Ae.join(c, i.name);
      return await De.cp(u, h, { recursive: !0, force: !0 }), me == null || me.webContents.send("filemap:backup-progress", {
        itemId: i.id,
        itemName: i.name,
        mode: "download",
        doneFiles: 1,
        totalFiles: 1,
        percent: 100
      }), { ok: !0, savedPath: h };
    } catch (h) {
      return {
        ok: !1,
        error: h instanceof Error ? h.message : "Download failed"
      };
    } finally {
      setTimeout(() => {
        me == null || me.webContents.send("filemap:backup-progress", null);
      }, 400);
    }
  });
  const r = (t, a) => {
    if (t.backupTargetPath && ze(t.backupTargetPath))
      return { path: t.backupTargetPath, source: "backup" };
    if (a) {
      const n = Ae.join(a, t.name);
      if (ze(n))
        return { path: n, source: "backup" };
    }
    return ze(t.sourcePath) ? { path: t.sourcePath, source: "source" } : null;
  };
  Ze.handle("filemap:backup-browse", async (t, a, n = "") => {
    const i = await Ye().loadBackupData(), s = i.items.find((c) => c.id === a);
    if (!s)
      return { ok: !1, error: "Backup item not found." };
    if (s.kind !== "folder")
      return { ok: !1, error: "Only folders can be opened." };
    if ((await qe().getStatus()).role === "employee")
      return qe().browseBackupFolderFromAdmin(s, n);
    const o = r(s, i.destinationPath);
    if (!o)
      return { ok: !1, error: "Backed up folder not found on disk." };
    try {
      const c = await ql(o.path, n);
      return {
        ok: !0,
        itemName: s.name,
        subPath: c.subPath,
        entries: c.entries,
        source: o.source
      };
    } catch (c) {
      return {
        ok: !1,
        error: c instanceof Error ? c.message : "Failed to open folder."
      };
    }
  }), Ze.handle(
    "filemap:backup-download-entry",
    async (t, a, n, i) => {
      const s = await Ye().loadBackupData(), f = s.items.find((d) => d.id === a);
      if (!f)
        return { ok: !1, error: "Backup item not found." };
      const o = va(n);
      if (!o || o.split("/").some((d) => d === ".."))
        return { ok: !1, error: "Invalid file or folder path." };
      const c = o.split("/").pop() ?? f.name, l = me ?? _r.getFocusedWindow();
      let u = "";
      if (i === "file") {
        const d = {
          title: `Save "${c}"`,
          defaultPath: c
        }, m = l ? await gt.showSaveDialog(l, d) : await gt.showSaveDialog(d);
        if (m.canceled || !m.filePath)
          return { ok: !1, canceled: !0 };
        u = m.filePath;
      } else {
        const d = {
          title: `Save "${c}" To Folder`,
          properties: ["openDirectory", "createDirectory"]
        }, m = l ? await gt.showOpenDialog(l, d) : await gt.showOpenDialog(d);
        if (m.canceled || m.filePaths.length === 0)
          return { ok: !1, canceled: !0 };
        u = m.filePaths[0];
      }
      if ((await qe().getStatus()).role === "employee")
        return qe().downloadBackupEntryFromAdmin(f, o, i, u);
      const x = r(f, s.destinationPath);
      if (!x)
        return { ok: !1, error: "Backed up folder not found on disk." };
      const p = wa(x.path, o);
      if (!p || !ze(p))
        return { ok: !1, error: "Selected file or folder not found on disk." };
      try {
        me == null || me.webContents.send("filemap:backup-progress", {
          itemId: f.id,
          itemName: c,
          mode: "download",
          doneFiles: 0,
          totalFiles: 1,
          percent: 25
        });
        let d = u;
        return i === "file" ? (await De.mkdir(Ae.dirname(u), { recursive: !0 }), await De.copyFile(p, u)) : (d = Ae.join(u, c), await De.cp(p, d, { recursive: !0, force: !0 })), me == null || me.webContents.send("filemap:backup-progress", {
          itemId: f.id,
          itemName: c,
          mode: "download",
          doneFiles: 1,
          totalFiles: 1,
          percent: 100
        }), { ok: !0, savedPath: d };
      } catch (d) {
        return {
          ok: !1,
          error: d instanceof Error ? d.message : "Download failed"
        };
      } finally {
        setTimeout(() => {
          me == null || me.webContents.send("filemap:backup-progress", null);
        }, 400);
      }
    }
  ), Ze.handle("filemap:backup-open-dest", async () => {
    const t = await Ye().loadBackupData();
    t.destinationPath && await U0.openPath(t.destinationPath);
  }), Ze.handle("filemap:storage-info", async () => Ye().getStorageInfo()), Ze.handle("filemap:open-data-folder", async () => {
    const t = Ye().getFilesPath();
    U0.showItemInFolder(t);
  }), Ze.handle("filemap:export-bson", async (t, a) => {
    const n = me ?? _r.getFocusedWindow(), s = {
      title: `Export ${a === "blueprint" ? "Blueprint" : "Files"} as BSON`,
      defaultPath: `${a === "blueprint" ? "blueprint" : "files"}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.bson`,
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, f = n ? await gt.showSaveDialog(n, s) : await gt.showSaveDialog(s);
    return f.canceled || !f.filePath ? { canceled: !0 } : (await Ye().exportToFile(a, f.filePath), { canceled: !1, target: a, filePath: f.filePath });
  }), Ze.handle("filemap:import-bson", async (t, a) => {
    const n = me ?? _r.getFocusedWindow(), i = {
      title: `Import ${a === "blueprint" ? "Blueprint" : "Files"} BSON`,
      properties: ["openFile"],
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, s = n ? await gt.showOpenDialog(n, i) : await gt.showOpenDialog(i);
    if (s.canceled || s.filePaths.length === 0)
      return { canceled: !0 };
    const f = await Ye().importFromFile(a, s.filePaths[0]);
    return {
      canceled: !1,
      target: a,
      filePath: s.filePaths[0],
      locations: f.locations,
      files: f.files
    };
  }), Ze.handle("filemap:download-sample-excel", async () => {
    const t = me ?? _r.getFocusedWindow(), a = {
      title: "Save Sample Excel Template",
      defaultPath: "filemap-sample.xlsx",
      filters: [{ name: "Excel Workbook", extensions: ["xlsx"] }]
    }, n = t ? await gt.showSaveDialog(t, a) : await gt.showSaveDialog(a);
    if (n.canceled || !n.filePath)
      return { canceled: !0 };
    const i = [
      { sno: 1, filename: "GST Returns FY 2025-26", "file number": "FIN-014" },
      { sno: 2, filename: "Vendor Invoices Q3", "file number": "VND-089" },
      { sno: 3, filename: "Employee Offer Letters & NDAs", "file number": "HR-021" }
    ], s = Si.json_to_sheet(i);
    s["!cols"] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }];
    const f = Si.book_new();
    Si.book_append_sheet(f, s, "Files");
    const o = kl(f, { type: "buffer", bookType: "xlsx" });
    return await De.writeFile(n.filePath, o), { canceled: !1, filePath: n.filePath };
  }), Ze.handle("filemap:import-excel", async () => {
    const t = me ?? _r.getFocusedWindow(), a = {
      title: "Upload Excel / CSV File List",
      properties: ["openFile"],
      filters: [
        { name: "Excel & CSV Files", extensions: ["xlsx", "xls", "csv"] }
      ]
    }, n = t ? await gt.showOpenDialog(t, a) : await gt.showOpenDialog(a);
    if (n.canceled || n.filePaths.length === 0)
      return { canceled: !0 };
    const i = n.filePaths[0];
    try {
      const s = await De.readFile(i), f = Ps(s, { type: "buffer" }), o = f.SheetNames[0];
      if (!o)
        return { canceled: !1, filePath: i, error: "Excel file has no sheets." };
      const c = f.Sheets[o], l = Si.sheet_to_json(c, {
        defval: ""
      }), u = (x) => x.toLowerCase().replace(/[\s._-]+/g, ""), h = [];
      for (const x of l) {
        const p = Object.entries(x);
        let d = "", m = "", w = "";
        for (const [S, v] of p) {
          const N = u(S), E = String(v ?? "").trim();
          !d && ["sno", "slno", "srno", "serial", "serialno", "serialnumber"].includes(N) ? d = E : !w && ["filenumber", "fileno", "filecode", "filenum", "fnum", "fno", "docno", "number", "code", "ref", "refno"].includes(N) ? w = E : !m && ["filename", "name", "title", "particulars", "subject", "description", "details", "document", "documentname", "file"].includes(N) && (m = E);
        }
        if (!m && p.length >= 2) {
          const S = p.map(([, v]) => String(v ?? "").trim()).filter((v) => v !== d && v !== w);
          !d && !w && p.length >= 3 ? (d = S[0] ?? "", m = S[1] ?? "", w = S[2] ?? "") : S.length > 0 && (m = S[0], !w && S.length > 1 && (w = S[1]));
        }
        (m || w) && h.push({
          sno: d,
          title: m || `File ${w}`,
          fileCode: w.toUpperCase()
        });
      }
      return {
        canceled: !1,
        filePath: i,
        fileName: Ae.basename(i),
        rows: h
      };
    } catch (s) {
      return {
        canceled: !1,
        filePath: i,
        error: s instanceof Error ? s.message : "Failed to read Excel file"
      };
    }
  });
}
function D0(e) {
  try {
    na.setLoginItemSettings({
      openAtLogin: e,
      path: process.execPath,
      args: e ? ["--hidden"] : []
    });
  } catch (r) {
    console.error("Failed to update login item settings:", r);
  }
}
function zS() {
  const r = Buffer.alloc(1024);
  for (let t = 0; t < 16; t++)
    for (let a = 0; a < 16; a++) {
      const n = (t * 16 + a) * 4, i = a === 0 || t === 0 || a === 15 || t === 15, s = a >= 5 && a <= 10 && t >= 5 && t <= 10;
      i ? (r[n] = 55, r[n + 1] = 48, r[n + 2] = 163, r[n + 3] = 255) : s ? (r[n] = 255, r[n + 1] = 255, r[n + 2] = 255, r[n + 3] = 255) : (r[n] = 79, r[n + 1] = 70, r[n + 2] = 229, r[n + 3] = 255);
    }
  return _u.createFromBitmap(r, { width: 16, height: 16 });
}
function tu() {
  if (!_a) return;
  const e = () => {
    me ? (me.isMaximized() || me.maximize(), me.show(), me.focus()) : es(!1);
  }, r = yu.buildFromTemplate([
    { label: "Open FileMap", click: e },
    {
      label: "Start on System Boot",
      type: "checkbox",
      checked: Lt.autoStartOnBoot,
      click: async (t) => {
        Lt = { ...Lt, autoStartOnBoot: t.checked }, await Ye().saveAppSettings(Lt), D0(Lt.autoStartOnBoot), me == null || me.webContents.send("filemap:app-settings-changed", Lt);
      }
    },
    { type: "separator" },
    {
      label: "Quit FileMap",
      click: () => {
        B0 = !0, jr == null || jr.dispose(), na.quit();
      }
    }
  ]);
  _a.setContextMenu(r);
}
function jS() {
  if (_a) return;
  const e = zS();
  _a = new wu(e), _a.setToolTip("FileMap — Office File Locator");
  const r = () => {
    me ? (me.isMaximized() || me.maximize(), me.show(), me.focus()) : es(!1);
  };
  tu(), _a.on("click", r), _a.on("double-click", r);
}
function es(e = !1) {
  me = new _r({
    title: "FileMap — Office File Locator",
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: !0,
    fullscreen: !1,
    show: !1,
    backgroundColor: "#f8fafc",
    icon: Ae.join(process.env.VITE_PUBLIC, "logomain.png"),
    webPreferences: {
      preload: Ae.join(Ql, "preload.mjs")
    }
  }), me.setMenuBarVisibility(!1), me.once("ready-to-show", () => {
    e || (me == null || me.maximize(), me == null || me.show());
  }), me.on("close", (r) => {
    !B0 && Lt.runInBackground && (r.preventDefault(), me == null || me.hide());
  }), Ls ? me.loadURL(Ls) : me.loadFile(Ae.join(eu, "index.html"));
}
na.on("before-quit", () => {
  B0 = !0;
});
na.on("window-all-closed", () => {
  process.platform !== "darwin" && !Lt.runInBackground && (jr == null || jr.dispose(), na.quit(), me = null);
});
na.on("activate", () => {
  _r.getAllWindows().length === 0 ? es(!1) : me == null || me.show();
});
na.whenReady().then(async () => {
  VS(), Lt = await Ye().loadAppSettings(), D0(Lt.autoStartOnBoot), await qe().init(), jS();
  const e = process.argv.includes("--hidden") && Lt.runInBackground;
  es(e);
});
export {
  rE as MAIN_DIST,
  eu as RENDERER_DIST,
  Ls as VITE_DEV_SERVER_URL
};
