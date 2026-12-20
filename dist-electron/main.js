var hh = Object.defineProperty;
var uh = (e, r, t) => r in e ? hh(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var de = (e, r, t) => uh(e, typeof r != "symbol" ? r + "" : r, t);
import { app as na, BrowserWindow as Ir, ipcMain as et, dialog as It, shell as L0, Tray as dh, nativeImage as xh, Menu as ph } from "electron";
import Ye from "node:fs/promises";
import { existsSync as _t, watch as gh } from "node:fs";
import Me from "node:path";
import { fileURLToPath as mh } from "node:url";
import vh from "node:http";
import wh from "node:os";
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var Si = {};
Si.version = "0.18.5";
var xo = 1252, _h = [874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 1e4], Ps = {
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
}, Ls = function(e) {
  _h.indexOf(e) != -1 && (xo = Ps[0] = e);
};
function yh() {
  Ls(1252);
}
var yr = function(e) {
  Ls(e);
};
function Ms() {
  yr(1200), yh();
}
function M0(e) {
  for (var r = [], t = 0, a = e.length; t < a; ++t) r[t] = e.charCodeAt(t);
  return r;
}
function Eh(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t) + (e.charCodeAt(2 * t + 1) << 8));
  return r.join("");
}
function po(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t + 1) + (e.charCodeAt(2 * t) << 8));
  return r.join("");
}
var En = function(e) {
  var r = e.charCodeAt(0), t = e.charCodeAt(1);
  return r == 255 && t == 254 ? Eh(e.slice(2)) : r == 254 && t == 255 ? po(e.slice(2)) : r == 65279 ? e.slice(1) : e;
}, ci = function(r) {
  return String.fromCharCode(r);
}, U0 = function(r) {
  return String.fromCharCode(r);
}, Rn, ta = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function Pn(e) {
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
function W0(e) {
  return Oe ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
var er = function(r) {
  return Oe ? Yr(r, "binary") : r.split("").map(function(t) {
    return t.charCodeAt(0) & 255;
  });
};
function Ui(e) {
  if (typeof ArrayBuffer > "u") return er(e);
  for (var r = new ArrayBuffer(e.length), t = new Uint8Array(r), a = 0; a != e.length; ++a) t[a] = e.charCodeAt(a) & 255;
  return r;
}
function ha(e) {
  if (Array.isArray(e)) return e.map(function(a) {
    return String.fromCharCode(a);
  }).join("");
  for (var r = [], t = 0; t < e.length; ++t) r[t] = String.fromCharCode(e[t]);
  return r.join("");
}
function Sh(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
function Us(e) {
  if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
  if (e instanceof ArrayBuffer) return Us(new Uint8Array(e));
  for (var r = new Array(e.length), t = 0; t < e.length; ++t) r[t] = e[t];
  return r;
}
var kt = Oe ? function(e) {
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
function Th(e) {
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
  return r.push(n.slice(0, t)), kt(r);
}
var Gt = /\u0000/g, Sn = /[\u0001-\u0006]/g;
function Ya(e) {
  for (var r = "", t = e.length - 1; t >= 0; ) r += e.charAt(t--);
  return r;
}
function Er(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ft("0", r - t.length) + t;
}
function Ws(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ft(" ", r - t.length) + t;
}
function Ti(e, r) {
  var t = "" + e;
  return t.length >= r ? t : t + ft(" ", r - t.length);
}
function kh(e, r) {
  var t = "" + Math.round(e);
  return t.length >= r ? t : ft("0", r - t.length) + t;
}
function Ah(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ft("0", r - t.length) + t;
}
var H0 = /* @__PURE__ */ Math.pow(2, 32);
function La(e, r) {
  if (e > H0 || e < -H0) return kh(e, r);
  var t = Math.round(e);
  return Ah(t, r);
}
function ki(e, r) {
  return r = r || 0, e.length >= 7 + r && (e.charCodeAt(r) | 32) === 103 && (e.charCodeAt(r + 1) | 32) === 101 && (e.charCodeAt(r + 2) | 32) === 110 && (e.charCodeAt(r + 3) | 32) === 101 && (e.charCodeAt(r + 4) | 32) === 114 && (e.charCodeAt(r + 5) | 32) === 97 && (e.charCodeAt(r + 6) | 32) === 108;
}
var $0 = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"]
], ts = [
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
function Fh(e) {
  return e || (e = {}), e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "', e;
}
var Ee = {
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
}, V0 = {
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
}, bh = {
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
function Ai(e, r, t) {
  for (var a = e < 0 ? -1 : 1, n = e * a, i = 0, s = 1, f = 0, o = 1, c = 0, l = 0, h = Math.floor(n); c < r && (h = Math.floor(n), f = h * s + i, l = h * c + o, !(n - h < 5e-8)); )
    n = 1 / (n - h), i = s, s = f, o = c, c = l;
  if (l > r && (c > r ? (l = o, f = i) : (l = c, f = s)), !t) return [0, a * f, l];
  var u = Math.floor(a * f / l);
  return [u, a * f - u * l, l];
}
function va(e, r, t) {
  if (e > 2958465 || e < 0) return null;
  var a = e | 0, n = Math.floor(86400 * (e - a)), i = 0, s = [], f = { D: a, T: n, u: 86400 * (e - a) - n, y: 0, m: 0, d: 0, H: 0, M: 0, S: 0, q: 0 };
  if (Math.abs(f.u) < 1e-6 && (f.u = 0), r && r.date1904 && (a += 1462), f.u > 0.9999 && (f.u = 0, ++n == 86400 && (f.T = n = 0, ++a, ++f.D)), a === 60)
    s = t ? [1317, 10, 29] : [1900, 2, 29], i = 3;
  else if (a === 0)
    s = t ? [1317, 8, 29] : [1900, 1, 0], i = 6;
  else {
    a > 60 && --a;
    var o = new Date(1900, 0, 1);
    o.setDate(o.getDate() + a - 1), s = [o.getFullYear(), o.getMonth() + 1, o.getDate()], i = o.getDay(), a < 60 && (i = (i + 6) % 7), t && (i = Dh(o, s));
  }
  return f.y = s[0], f.m = s[1], f.d = s[2], f.S = n % 60, n = Math.floor(n / 60), f.M = n % 60, n = Math.floor(n / 60), f.H = n, f.q = i, f;
}
var go = /* @__PURE__ */ new Date(1899, 11, 31, 0, 0, 0), Ch = /* @__PURE__ */ go.getTime(), Oh = /* @__PURE__ */ new Date(1900, 2, 1, 0, 0, 0);
function mo(e, r) {
  var t = /* @__PURE__ */ e.getTime();
  return r ? t -= 1461 * 24 * 60 * 60 * 1e3 : e >= Oh && (t += 24 * 60 * 60 * 1e3), (t - (Ch + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ go.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3);
}
function Hs(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function Ih(e) {
  return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function Nh(e) {
  var r = e < 0 ? 12 : 11, t = Hs(e.toFixed(12));
  return t.length <= r || (t = e.toPrecision(10), t.length <= r) ? t : e.toExponential(5);
}
function Bh(e) {
  var r = Hs(e.toFixed(11));
  return r.length > (e < 0 ? 12 : 11) || r === "0" || r === "-0" ? e.toPrecision(6) : r;
}
function Ln(e) {
  var r = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E), t;
  return r >= -4 && r <= -1 ? t = e.toPrecision(10 + r) : Math.abs(r) <= 9 ? t = Nh(e) : r === 10 ? t = e.toFixed(10).substr(0, 12) : t = Bh(e), Hs(Ih(t.toUpperCase()));
}
function Ta(e, r) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      return e ? "TRUE" : "FALSE";
    case "number":
      return (e | 0) === e ? e.toString(10) : Ln(e);
    case "undefined":
      return "";
    case "object":
      if (e == null) return "";
      if (e instanceof Date) return gr(14, mo(e, r && r.date1904), r);
  }
  throw new Error("unsupported value in General format: " + e);
}
function Dh(e, r) {
  r[0] -= 581;
  var t = e.getDay();
  return e < 60 && (t = (t + 6) % 7), t;
}
function Rh(e, r, t, a) {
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
          return ts[t.m - 1][1];
        case 5:
          return ts[t.m - 1][0];
        default:
          return ts[t.m - 1][2];
      }
      break;
    case 100:
      switch (r.length) {
        case 1:
        case 2:
          o = t.d, c = r.length;
          break;
        case 3:
          return $0[t.q][0];
        default:
          return $0[t.q][1];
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
var vo = /%/g;
function Ph(e, r, t) {
  var a = r.replace(vo, ""), n = r.length - a.length;
  return $r(e, a, t * Math.pow(10, 2 * n)) + ft("%", n);
}
function Lh(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return $r(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function wo(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + wo(e, -r);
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
var _o = /# (\?+)( ?)\/( ?)(\d+)/;
function Mh(e, r, t) {
  var a = parseInt(e[4], 10), n = Math.round(r * a), i = Math.floor(n / a), s = n - i * a, f = a;
  return t + (i === 0 ? "" : "" + i) + " " + (s === 0 ? ft(" ", e[1].length + 1 + e[4].length) : Ws(s, e[1].length) + e[2] + "/" + e[3] + Er(f, e[4].length));
}
function Uh(e, r, t) {
  return t + (r === 0 ? "" : "" + r) + ft(" ", e[1].length + 2 + e[4].length);
}
var yo = /^#*0*\.([0#]+)/, Eo = /\).*[0#]/, So = /\(###\) ###\\?-####/;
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
function z0(e, r) {
  var t = Math.pow(10, r);
  return "" + Math.round(e * t) / t;
}
function j0(e, r) {
  var t = e - Math.floor(e), a = Math.pow(10, r);
  return r < ("" + Math.round(t * a)).length ? 0 : Math.round(t * a);
}
function Wh(e, r) {
  return r < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, r))).length ? 1 : 0;
}
function Hh(e) {
  return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function or(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Eo)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? or("n", a, t) : "(" + or("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return Lh(e, r, t);
  if (r.indexOf("%") !== -1) return Ph(e, r, t);
  if (r.indexOf("E") !== -1) return wo(r, t);
  if (r.charCodeAt(0) === 36) return "$" + or(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, f, o = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + La(o, r.length);
  if (r.match(/^[#?]+$/))
    return n = La(t, 0), n === "0" && (n = ""), n.length > r.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(_o)) return Mh(i, o, c);
  if (r.match(/^#+0+$/)) return c + La(o, r.length - r.indexOf("0"));
  if (i = r.match(yo))
    return n = z0(t, i[1].length).replace(/^([^\.]+)$/, "$1." + zt(i[1])).replace(/\.$/, "." + zt(i[1])).replace(/\.(\d*)$/, function(p, x) {
      return "." + x + ft("0", zt(
        /*::(*/
        i[1]
      ).length - x.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + z0(o, i[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + ra(La(o, 0));
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + or(e, r, -t) : ra("" + (Math.floor(t) + Wh(t, i[1].length))) + "." + Er(j0(t, i[1].length), i[1].length);
  if (i = r.match(/^#,#*,#0/)) return or(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Ya(or(e, r.replace(/[\\-]/g, ""), t)), s = 0, Ya(Ya(r.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (r.match(So))
    return n = or(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = Ai(o, Math.pow(10, s) - 1, !1), n = "" + c, l = $r(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Ti(f[2], s), l.length < i[4].length && (l = zt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = Ai(o, Math.pow(10, s) - 1, !0), c + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Ws(f[1], s) + i[2] + "/" + i[3] + Ti(f[2], s) : ft(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = La(t, 0), r.length <= n.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0?]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var h = r.indexOf(".") - s, u = r.length - n.length - h;
    return zt(r.substr(0, h) + n + r.substr(r.length - u));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return s = j0(t, i[1].length), t < 0 ? "-" + or(e, r, -t) : ra(Hh(t)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? Er(0, 3 - p.length) : "") + p;
    }) + "." + Er(s, i[1].length);
  switch (r) {
    case "###,##0.00":
      return or(e, "#,##0.00", t);
    case "###,###":
    case "##,###":
    case "#,###":
      var d = ra(La(o, 0));
      return d !== "0" ? c + d : "";
    case "###,###.00":
      return or(e, "###,##0.00", t).replace(/^0\./, ".");
    case "#,###.00":
      return or(e, "#,##0.00", t).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + r + "|");
}
function $h(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return $r(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function Vh(e, r, t) {
  var a = r.replace(vo, ""), n = r.length - a.length;
  return $r(e, a, t * Math.pow(10, 2 * n)) + ft("%", n);
}
function To(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + To(e, -r);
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
function Cr(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Eo)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? Cr("n", a, t) : "(" + Cr("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return $h(e, r, t);
  if (r.indexOf("%") !== -1) return Vh(e, r, t);
  if (r.indexOf("E") !== -1) return To(r, t);
  if (r.charCodeAt(0) === 36) return "$" + Cr(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, f, o = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + Er(o, r.length);
  if (r.match(/^[#?]+$/))
    return n = "" + t, t === 0 && (n = ""), n.length > r.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(_o)) return Uh(i, o, c);
  if (r.match(/^#+0+$/)) return c + Er(o, r.length - r.indexOf("0"));
  if (i = r.match(yo))
    return n = ("" + t).replace(/^([^\.]+)$/, "$1." + zt(i[1])).replace(/\.$/, "." + zt(i[1])), n = n.replace(/\.(\d*)$/, function(p, x) {
      return "." + x + ft("0", zt(i[1]).length - x.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + ("" + o).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + ra("" + o);
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + Cr(e, r, -t) : ra("" + t) + "." + ft("0", i[1].length);
  if (i = r.match(/^#,#*,#0/)) return Cr(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Ya(Cr(e, r.replace(/[\\-]/g, ""), t)), s = 0, Ya(Ya(r.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (r.match(So))
    return n = Cr(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = Ai(o, Math.pow(10, s) - 1, !1), n = "" + c, l = $r(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Ti(f[2], s), l.length < i[4].length && (l = zt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = Ai(o, Math.pow(10, s) - 1, !0), c + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Ws(f[1], s) + i[2] + "/" + i[3] + Ti(f[2], s) : ft(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = "" + t, r.length <= n.length ? n : zt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var h = r.indexOf(".") - s, u = r.length - n.length - h;
    return zt(r.substr(0, h) + n + r.substr(r.length - u));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return t < 0 ? "-" + Cr(e, r, -t) : ra("" + t).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? Er(0, 3 - p.length) : "") + p;
    }) + "." + Er(0, i[1].length);
  switch (r) {
    case "###,###":
    case "##,###":
    case "#,###":
      var d = ra("" + o);
      return d !== "0" ? c + d : "";
    default:
      if (r.match(/\.[0#?]*$/)) return Cr(e, r.slice(0, r.lastIndexOf(".")), t) + zt(r.slice(r.lastIndexOf(".")));
  }
  throw new Error("unsupported format |" + r + "|");
}
function $r(e, r, t) {
  return (t | 0) === t ? Cr(e, r, t) : or(e, r, t);
}
function zh(e) {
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
var ko = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function an(e) {
  for (var r = 0, t = "", a = ""; r < e.length; )
    switch (t = e.charAt(r)) {
      case "G":
        ki(e, r) && (r += 6), r++;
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
        if (a.match(ko)) return !0;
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
function jh(e, r, t, a) {
  for (var n = [], i = "", s = 0, f = "", o = "t", c, l, h, u = "H"; s < e.length; )
    switch (f = e.charAt(s)) {
      case "G":
        if (!ki(e, s)) throw new Error("unrecognized character " + f + " in " + e);
        n[n.length] = { t: "G", v: "General" }, s += 7;
        break;
      case '"':
        for (i = ""; (h = e.charCodeAt(++s)) !== 34 && s < e.length; ) i += String.fromCharCode(h);
        n[n.length] = { t: "t", v: i }, ++s;
        break;
      case "\\":
        var d = e.charAt(++s), p = d === "(" || d === ")" ? d : "t";
        n[n.length] = { t: p, v: d }, ++s;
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
          if (c == null && (c = va(r, t, e.charAt(s + 1) === "2"), c == null))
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
        if (r < 0 || c == null && (c = va(r, t), c == null))
          return "";
        for (i = f; ++s < e.length && e.charAt(s).toLowerCase() === f; ) i += f;
        f === "m" && o.toLowerCase() === "h" && (f = "M"), f === "h" && (f = u), n[n.length] = { t: f, v: i }, o = f;
        break;
      case "A":
      case "a":
      case "上":
        var x = { t: f, v: f };
        if (c == null && (c = va(r, t)), e.substr(s, 3).toUpperCase() === "A/P" ? (c != null && (x.v = c.H >= 12 ? "P" : "A"), x.t = "T", u = "h", s += 3) : e.substr(s, 5).toUpperCase() === "AM/PM" ? (c != null && (x.v = c.H >= 12 ? "PM" : "AM"), x.t = "T", s += 5, u = "h") : e.substr(s, 5).toUpperCase() === "上午/下午" ? (c != null && (x.v = c.H >= 12 ? "下午" : "上午"), x.t = "T", s += 5, u = "h") : (x.t = "t", ++s), c == null && x.t === "T") return "";
        n[n.length] = x, o = f;
        break;
      case "[":
        for (i = f; e.charAt(s++) !== "]" && s < e.length; ) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(ko)) {
          if (c == null && (c = va(r, t), c == null))
            return "";
          n[n.length] = { t: "Z", v: i.toLowerCase() }, o = i.charAt(1);
        } else i.indexOf("$") > -1 && (i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$", an(e) || (n[n.length] = { t: "t", v: i }));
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
  var g = 0, w = 0, E;
  for (s = n.length - 1, o = "t"; s >= 0; --s)
    switch (n[s].t) {
      case "h":
      case "H":
        n[s].t = u, o = "h", g < 1 && (g = 1);
        break;
      case "s":
        (E = n[s].v.match(/\.0+$/)) && (w = Math.max(w, E[0].length - 1)), g < 3 && (g = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        o = n[s].t;
        break;
      case "m":
        o === "s" && (n[s].t = "M", g < 2 && (g = 2));
        break;
      case "X":
        break;
      case "Z":
        g < 1 && n[s].v.match(/[Hh]/) && (g = 1), g < 2 && n[s].v.match(/[Mm]/) && (g = 2), g < 3 && n[s].v.match(/[Ss]/) && (g = 3);
    }
  switch (g) {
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
        n[s].v = Rh(n[s].t.charCodeAt(0), n[s].v, c, w), n[s].t = "t";
        break;
      case "n":
      case "?":
        for (N = s + 1; n[N] != null && ((f = n[N].t) === "?" || f === "D" || (f === " " || f === "t") && n[N + 1] != null && (n[N + 1].t === "?" || n[N + 1].t === "t" && n[N + 1].v === "/") || n[s].t === "(" && (f === " " || f === "n" || f === ")") || f === "t" && (n[N].v === "/" || n[N].v === " " && n[N + 1] != null && n[N + 1].t == "?")); )
          n[s].v += n[N].v, n[N] = { v: "", t: ";" }, ++N;
        v += n[s].v, s = N - 1;
        break;
      case "G":
        n[s].t = "t", n[s].v = Ta(r, t);
        break;
    }
  var S = "", I, k;
  if (v.length > 0) {
    v.charCodeAt(0) == 40 ? (I = r < 0 && v.charCodeAt(0) === 45 ? -r : r, k = $r("n", v, I)) : (I = r < 0 && a > 1 ? -r : r, k = $r("n", v, I), I < 0 && n[0] && n[0].t == "t" && (k = k.substr(1), n[0].v = "-" + n[0].v)), N = k.length - 1;
    var U = n.length;
    for (s = 0; s < n.length; ++s) if (n[s] != null && n[s].t != "t" && n[s].v.indexOf(".") > -1) {
      U = s;
      break;
    }
    var C = n.length;
    if (U === n.length && k.indexOf("E") === -1) {
      for (s = n.length - 1; s >= 0; --s)
        n[s] == null || "n?".indexOf(n[s].t) === -1 || (N >= n[s].v.length - 1 ? (N -= n[s].v.length, n[s].v = k.substr(N + 1, n[s].v.length)) : N < 0 ? n[s].v = "" : (n[s].v = k.substr(0, N + 1), N = -1), n[s].t = "t", C = s);
      N >= 0 && C < n.length && (n[C].v = k.substr(0, N + 1) + n[C].v);
    } else if (U !== n.length && k.indexOf("E") === -1) {
      for (N = k.indexOf(".") - 1, s = U; s >= 0; --s)
        if (!(n[s] == null || "n?".indexOf(n[s].t) === -1)) {
          for (l = n[s].v.indexOf(".") > -1 && s === U ? n[s].v.indexOf(".") - 1 : n[s].v.length - 1, S = n[s].v.substr(l + 1); l >= 0; --l)
            N >= 0 && (n[s].v.charAt(l) === "0" || n[s].v.charAt(l) === "#") && (S = k.charAt(N--) + S);
          n[s].v = S, n[s].t = "t", C = s;
        }
      for (N >= 0 && C < n.length && (n[C].v = k.substr(0, N + 1) + n[C].v), N = k.indexOf(".") + 1, s = U; s < n.length; ++s)
        if (!(n[s] == null || "n?(".indexOf(n[s].t) === -1 && s !== U)) {
          for (l = n[s].v.indexOf(".") > -1 && s === U ? n[s].v.indexOf(".") + 1 : 0, S = n[s].v.substr(0, l); l < n[s].v.length; ++l)
            N < k.length && (S += k.charAt(N++));
          n[s].v = S, n[s].t = "t", C = s;
        }
    }
  }
  for (s = 0; s < n.length; ++s) n[s] != null && "n?".indexOf(n[s].t) > -1 && (I = a > 1 && r < 0 && s > 0 && n[s - 1].v === "-" ? -r : r, n[s].v = $r(n[s].t, n[s].v, I), n[s].t = "t");
  var D = "";
  for (s = 0; s !== n.length; ++s) n[s] != null && (D += n[s].v);
  return D;
}
var G0 = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function X0(e, r) {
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
function Gh(e, r) {
  var t = zh(e), a = t.length, n = t[a - 1].indexOf("@");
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
    var s = t[0].match(G0), f = t[1].match(G0);
    return X0(r, s) ? [a, t[0]] : X0(r, f) ? [a, t[1]] : [a, t[s != null && f != null ? 2 : 1]];
  }
  return [a, i];
}
function gr(e, r, t) {
  t == null && (t = {});
  var a = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && t.dateNF ? a = t.dateNF : a = e;
      break;
    case "number":
      e == 14 && t.dateNF ? a = t.dateNF : a = (t.table != null ? t.table : Ee)[e], a == null && (a = t.table && t.table[V0[e]] || Ee[V0[e]]), a == null && (a = bh[e] || "General");
      break;
  }
  if (ki(a, 0)) return Ta(r, t);
  r instanceof Date && (r = mo(r, t.date1904));
  var n = Gh(a, r);
  if (ki(n[1])) return Ta(r, t);
  if (r === !0) r = "TRUE";
  else if (r === !1) r = "FALSE";
  else if (r === "" || r == null) return "";
  return jh(n[1], r, t, n[0]);
}
function Vr(e, r) {
  if (typeof r != "number") {
    r = +r || -1;
    for (var t = 0; t < 392; ++t) {
      if (Ee[t] == null) {
        r < 0 && (r = t);
        continue;
      }
      if (Ee[t] == e) {
        r = t;
        break;
      }
    }
    r < 0 && (r = 391);
  }
  return Ee[r] = e, r;
}
function Wi(e) {
  for (var r = 0; r != 392; ++r)
    e[r] !== void 0 && Vr(e[r], r);
}
function nn() {
  Ee = Fh();
}
var Xh = {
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
}, Ao = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function Yh(e) {
  var r = typeof e == "number" ? Ee[e] : e;
  return r = r.replace(Ao, "(\\d+)"), new RegExp("^" + r + "$");
}
function Kh(e, r, t) {
  var a = -1, n = -1, i = -1, s = -1, f = -1, o = -1;
  (r.match(Ao) || []).forEach(function(h, u) {
    var d = parseInt(t[u + 1], 10);
    switch (h.toLowerCase().charAt(0)) {
      case "y":
        a = d;
        break;
      case "d":
        i = d;
        break;
      case "h":
        s = d;
        break;
      case "s":
        o = d;
        break;
      case "m":
        s >= 0 ? f = d : n = d;
        break;
    }
  }), o >= 0 && f == -1 && n >= 0 && (f = n, n = -1);
  var c = ("" + (a >= 0 ? a : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (n >= 1 ? n : 1)).slice(-2) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2);
  c.length == 7 && (c = "0" + c), c.length == 8 && (c = "20" + c);
  var l = ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (f >= 0 ? f : 0)).slice(-2) + ":" + ("00" + (o >= 0 ? o : 0)).slice(-2);
  return s == -1 && f == -1 && o == -1 ? c : a == -1 && n == -1 && i == -1 ? l : c + "T" + l;
}
var Jh = /* @__PURE__ */ function() {
  var e = {};
  e.version = "1.2.0";
  function r() {
    for (var k = 0, U = new Array(256), C = 0; C != 256; ++C)
      k = C, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, U[C] = k;
    return typeof Int32Array < "u" ? new Int32Array(U) : U;
  }
  var t = r();
  function a(k) {
    var U = 0, C = 0, D = 0, M = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
    for (D = 0; D != 256; ++D) M[D] = k[D];
    for (D = 0; D != 256; ++D)
      for (C = k[D], U = 256 + D; U < 4096; U += 256) C = M[U] = C >>> 8 ^ k[C & 255];
    var B = [];
    for (D = 1; D != 16; ++D) B[D - 1] = typeof Int32Array < "u" ? M.subarray(D * 256, D * 256 + 256) : M.slice(D * 256, D * 256 + 256);
    return B;
  }
  var n = a(t), i = n[0], s = n[1], f = n[2], o = n[3], c = n[4], l = n[5], h = n[6], u = n[7], d = n[8], p = n[9], x = n[10], g = n[11], w = n[12], E = n[13], v = n[14];
  function N(k, U) {
    for (var C = U ^ -1, D = 0, M = k.length; D < M; ) C = C >>> 8 ^ t[(C ^ k.charCodeAt(D++)) & 255];
    return ~C;
  }
  function S(k, U) {
    for (var C = U ^ -1, D = k.length - 15, M = 0; M < D; ) C = v[k[M++] ^ C & 255] ^ E[k[M++] ^ C >> 8 & 255] ^ w[k[M++] ^ C >> 16 & 255] ^ g[k[M++] ^ C >>> 24] ^ x[k[M++]] ^ p[k[M++]] ^ d[k[M++]] ^ u[k[M++]] ^ h[k[M++]] ^ l[k[M++]] ^ c[k[M++]] ^ o[k[M++]] ^ f[k[M++]] ^ s[k[M++]] ^ i[k[M++]] ^ t[k[M++]];
    for (D += 15; M < D; ) C = C >>> 8 ^ t[(C ^ k[M++]) & 255];
    return ~C;
  }
  function I(k, U) {
    for (var C = U ^ -1, D = 0, M = k.length, B = 0, Y = 0; D < M; )
      B = k.charCodeAt(D++), B < 128 ? C = C >>> 8 ^ t[(C ^ B) & 255] : B < 2048 ? (C = C >>> 8 ^ t[(C ^ (192 | B >> 6 & 31)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B & 63)) & 255]) : B >= 55296 && B < 57344 ? (B = (B & 1023) + 64, Y = k.charCodeAt(D++) & 1023, C = C >>> 8 ^ t[(C ^ (240 | B >> 8 & 7)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B >> 2 & 63)) & 255], C = C >>> 8 ^ t[(C ^ (128 | Y >> 6 & 15 | (B & 3) << 4)) & 255], C = C >>> 8 ^ t[(C ^ (128 | Y & 63)) & 255]) : (C = C >>> 8 ^ t[(C ^ (224 | B >> 12 & 15)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B >> 6 & 63)) & 255], C = C >>> 8 ^ t[(C ^ (128 | B & 63)) & 255]);
    return ~C;
  }
  return e.table = t, e.bstr = N, e.buf = S, e.str = I, e;
}(), we = /* @__PURE__ */ function() {
  var r = {};
  r.version = "1.2.1";
  function t(m, T) {
    for (var _ = m.split("/"), y = T.split("/"), A = 0, F = 0, z = Math.min(_.length, y.length); A < z; ++A) {
      if (F = _[A].length - y[A].length) return F;
      if (_[A] != y[A]) return _[A] < y[A] ? -1 : 1;
    }
    return _.length - y.length;
  }
  function a(m) {
    if (m.charAt(m.length - 1) == "/") return m.slice(0, -1).indexOf("/") === -1 ? m : a(m.slice(0, -1));
    var T = m.lastIndexOf("/");
    return T === -1 ? m : m.slice(0, T + 1);
  }
  function n(m) {
    if (m.charAt(m.length - 1) == "/") return n(m.slice(0, -1));
    var T = m.lastIndexOf("/");
    return T === -1 ? m : m.slice(T + 1);
  }
  function i(m, T) {
    typeof T == "string" && (T = new Date(T));
    var _ = T.getHours();
    _ = _ << 6 | T.getMinutes(), _ = _ << 5 | T.getSeconds() >>> 1, m.write_shift(2, _);
    var y = T.getFullYear() - 1980;
    y = y << 4 | T.getMonth() + 1, y = y << 5 | T.getDate(), m.write_shift(2, y);
  }
  function s(m) {
    var T = m.read_shift(2) & 65535, _ = m.read_shift(2) & 65535, y = /* @__PURE__ */ new Date(), A = _ & 31;
    _ >>>= 5;
    var F = _ & 15;
    _ >>>= 4, y.setMilliseconds(0), y.setFullYear(_ + 1980), y.setMonth(F - 1), y.setDate(A);
    var z = T & 31;
    T >>>= 5;
    var q = T & 63;
    return T >>>= 6, y.setHours(T), y.setMinutes(q), y.setSeconds(z << 1), y;
  }
  function f(m) {
    bt(m, 0);
    for (var T = (
      /*::(*/
      {}
    ), _ = 0; m.l <= m.length - 4; ) {
      var y = m.read_shift(2), A = m.read_shift(2), F = m.l + A, z = {};
      switch (y) {
        case 21589:
          _ = m.read_shift(1), _ & 1 && (z.mtime = m.read_shift(4)), A > 5 && (_ & 2 && (z.atime = m.read_shift(4)), _ & 4 && (z.ctime = m.read_shift(4))), z.mtime && (z.mt = new Date(z.mtime * 1e3));
          break;
      }
      m.l = F, T[y] = z;
    }
    return T;
  }
  var o;
  function c() {
    return o || (o = {});
  }
  function l(m, T) {
    if (m[0] == 80 && m[1] == 75) return P0(m, T);
    if ((m[0] | 32) == 109 && (m[1] | 32) == 105) return ih(m, T);
    if (m.length < 512) throw new Error("CFB file size " + m.length + " < 512");
    var _ = 3, y = 512, A = 0, F = 0, z = 0, q = 0, V = 0, j = [], G = (
      /*::(*/
      m.slice(0, 512)
    );
    bt(G, 0);
    var ne = h(G);
    switch (_ = ne[0], _) {
      case 3:
        y = 512;
        break;
      case 4:
        y = 4096;
        break;
      case 0:
        if (ne[1] == 0) return P0(m, T);
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + _);
    }
    y !== 512 && (G = /*::(*/
    m.slice(0, y), bt(
      G,
      28
      /* blob.l */
    ));
    var ue = m.slice(0, y);
    u(G, _);
    var ge = G.read_shift(4, "i");
    if (_ === 3 && ge !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + ge);
    G.l += 4, z = G.read_shift(4, "i"), G.l += 4, G.chk("00100000", "Mini Stream Cutoff Size: "), q = G.read_shift(4, "i"), A = G.read_shift(4, "i"), V = G.read_shift(4, "i"), F = G.read_shift(4, "i");
    for (var se = -1, pe = 0; pe < 109 && (se = G.read_shift(4, "i"), !(se < 0)); ++pe)
      j[pe] = se;
    var Ae = d(m, y);
    g(V, F, Ae, y, j);
    var tt = E(Ae, z, j, y);
    tt[z].name = "!Directory", A > 0 && q !== Y && (tt[q].name = "!MiniFAT"), tt[j[0]].name = "!FAT", tt.fat_addrs = j, tt.ssz = y;
    var rt = {}, Ot = [], pn = [], gn = [];
    v(z, tt, Ae, Ot, A, rt, pn, q), p(pn, gn, Ot), Ot.shift();
    var mn = {
      FileIndex: pn,
      FullPaths: gn
    };
    return T && T.raw && (mn.raw = { header: ue, sectors: Ae }), mn;
  }
  function h(m) {
    if (m[m.l] == 80 && m[m.l + 1] == 75) return [0, 0];
    m.chk(he, "Header Signature: "), m.l += 16;
    var T = m.read_shift(2, "u");
    return [m.read_shift(2, "u"), T];
  }
  function u(m, T) {
    var _ = 9;
    switch (m.l += 2, _ = m.read_shift(2)) {
      case 9:
        if (T != 3) throw new Error("Sector Shift: Expected 9 saw " + _);
        break;
      case 12:
        if (T != 4) throw new Error("Sector Shift: Expected 12 saw " + _);
        break;
      default:
        throw new Error("Sector Shift: Expected 9 or 12 saw " + _);
    }
    m.chk("0600", "Mini Sector Shift: "), m.chk("000000000000", "Reserved: ");
  }
  function d(m, T) {
    for (var _ = Math.ceil(m.length / T) - 1, y = [], A = 1; A < _; ++A) y[A - 1] = m.slice(A * T, (A + 1) * T);
    return y[_ - 1] = m.slice(_ * T), y;
  }
  function p(m, T, _) {
    for (var y = 0, A = 0, F = 0, z = 0, q = 0, V = _.length, j = [], G = []; y < V; ++y)
      j[y] = G[y] = y, T[y] = _[y];
    for (; q < G.length; ++q)
      y = G[q], A = m[y].L, F = m[y].R, z = m[y].C, j[y] === y && (A !== -1 && j[A] !== A && (j[y] = j[A]), F !== -1 && j[F] !== F && (j[y] = j[F])), z !== -1 && (j[z] = y), A !== -1 && y != j[y] && (j[A] = j[y], G.lastIndexOf(A) < q && G.push(A)), F !== -1 && y != j[y] && (j[F] = j[y], G.lastIndexOf(F) < q && G.push(F));
    for (y = 1; y < V; ++y) j[y] === y && (F !== -1 && j[F] !== F ? j[y] = j[F] : A !== -1 && j[A] !== A && (j[y] = j[A]));
    for (y = 1; y < V; ++y)
      if (m[y].type !== 0) {
        if (q = y, q != j[q]) do
          q = j[q], T[y] = T[q] + "/" + T[y];
        while (q !== 0 && j[q] !== -1 && q != j[q]);
        j[y] = -1;
      }
    for (T[0] += "/", y = 1; y < V; ++y)
      m[y].type !== 2 && (T[y] += "/");
  }
  function x(m, T, _) {
    for (var y = m.start, A = m.size, F = [], z = y; _ && A > 0 && z >= 0; )
      F.push(T.slice(z * B, z * B + B)), A -= B, z = ga(_, z * 4);
    return F.length === 0 ? Z(0) : kt(F).slice(0, m.size);
  }
  function g(m, T, _, y, A) {
    var F = Y;
    if (m === Y) {
      if (T !== 0) throw new Error("DIFAT chain shorter than expected");
    } else if (m !== -1) {
      var z = _[m], q = (y >>> 2) - 1;
      if (!z) return;
      for (var V = 0; V < q && (F = ga(z, V * 4)) !== Y; ++V)
        A.push(F);
      g(ga(z, y - 4), T - 1, _, y, A);
    }
  }
  function w(m, T, _, y, A) {
    var F = [], z = [];
    A || (A = []);
    var q = y - 1, V = 0, j = 0;
    for (V = T; V >= 0; ) {
      A[V] = !0, F[F.length] = V, z.push(m[V]);
      var G = _[Math.floor(V * 4 / y)];
      if (j = V * 4 & q, y < 4 + j) throw new Error("FAT boundary crossed: " + V + " 4 " + y);
      if (!m[G]) break;
      V = ga(m[G], j);
    }
    return { nodes: F, data: sf([z]) };
  }
  function E(m, T, _, y) {
    var A = m.length, F = [], z = [], q = [], V = [], j = y - 1, G = 0, ne = 0, ue = 0, ge = 0;
    for (G = 0; G < A; ++G)
      if (q = [], ue = G + T, ue >= A && (ue -= A), !z[ue]) {
        V = [];
        var se = [];
        for (ne = ue; ne >= 0; ) {
          se[ne] = !0, z[ne] = !0, q[q.length] = ne, V.push(m[ne]);
          var pe = _[Math.floor(ne * 4 / y)];
          if (ge = ne * 4 & j, y < 4 + ge) throw new Error("FAT boundary crossed: " + ne + " 4 " + y);
          if (!m[pe] || (ne = ga(m[pe], ge), se[ne])) break;
        }
        F[ue] = { nodes: q, data: sf([V]) };
      }
    return F;
  }
  function v(m, T, _, y, A, F, z, q) {
    for (var V = 0, j = y.length ? 2 : 0, G = T[m].data, ne = 0, ue = 0, ge; ne < G.length; ne += 128) {
      var se = (
        /*::(*/
        G.slice(ne, ne + 128)
      );
      bt(se, 64), ue = se.read_shift(2), ge = Ys(se, 0, ue - j), y.push(ge);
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
      }, Ae = se.read_shift(2) + se.read_shift(2) + se.read_shift(2) + se.read_shift(2);
      Ae !== 0 && (pe.ct = N(se, se.l - 8));
      var tt = se.read_shift(2) + se.read_shift(2) + se.read_shift(2) + se.read_shift(2);
      tt !== 0 && (pe.mt = N(se, se.l - 8)), pe.start = se.read_shift(4, "i"), pe.size = se.read_shift(4, "i"), pe.size < 0 && pe.start < 0 && (pe.size = pe.type = 0, pe.start = Y, pe.name = ""), pe.type === 5 ? (V = pe.start, A > 0 && V !== Y && (T[V].name = "!StreamData")) : pe.size >= 4096 ? (pe.storage = "fat", T[pe.start] === void 0 && (T[pe.start] = w(_, pe.start, T.fat_addrs, T.ssz)), T[pe.start].name = pe.name, pe.content = T[pe.start].data.slice(0, pe.size)) : (pe.storage = "minifat", pe.size < 0 ? pe.size = 0 : V !== Y && pe.start !== Y && T[V] && (pe.content = x(pe, T[V].data, (T[q] || {}).data))), pe.content && bt(pe.content, 0), F[ge] = pe, z.push(pe);
    }
  }
  function N(m, T) {
    return new Date((Qt(m, T + 4) / 1e7 * Math.pow(2, 32) + Qt(m, T) / 1e7 - 11644473600) * 1e3);
  }
  function S(m, T) {
    return c(), l(o.readFileSync(m), T);
  }
  function I(m, T) {
    var _ = T && T.type;
    switch (_ || Oe && Buffer.isBuffer(m) && (_ = "buffer"), _ || "base64") {
      case "file":
        return S(m, T);
      case "base64":
        return l(er(rr(m)), T);
      case "binary":
        return l(er(m), T);
    }
    return l(
      /*::typeof blob == 'string' ? new Buffer(blob, 'utf-8') : */
      m,
      T
    );
  }
  function k(m, T) {
    var _ = T || {}, y = _.root || "Root Entry";
    if (m.FullPaths || (m.FullPaths = []), m.FileIndex || (m.FileIndex = []), m.FullPaths.length !== m.FileIndex.length) throw new Error("inconsistent CFB structure");
    m.FullPaths.length === 0 && (m.FullPaths[0] = y + "/", m.FileIndex[0] = { name: y, type: 5 }), _.CLSID && (m.FileIndex[0].clsid = _.CLSID), U(m);
  }
  function U(m) {
    var T = "Sh33tJ5";
    if (!we.find(m, "/" + T)) {
      var _ = Z(4);
      _[0] = 55, _[1] = _[3] = 50, _[2] = 54, m.FileIndex.push({ name: T, type: 2, content: _, size: 4, L: 69, R: 69, C: 69 }), m.FullPaths.push(m.FullPaths[0] + T), C(m);
    }
  }
  function C(m, T) {
    k(m);
    for (var _ = !1, y = !1, A = m.FullPaths.length - 1; A >= 0; --A) {
      var F = m.FileIndex[A];
      switch (F.type) {
        case 0:
          y ? _ = !0 : (m.FileIndex.pop(), m.FullPaths.pop());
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
    if (!(!_ && !T)) {
      var z = new Date(1987, 1, 19), q = 0, V = Object.create ? /* @__PURE__ */ Object.create(null) : {}, j = [];
      for (A = 0; A < m.FullPaths.length; ++A)
        V[m.FullPaths[A]] = !0, m.FileIndex[A].type !== 0 && j.push([m.FullPaths[A], m.FileIndex[A]]);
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
      }), m.FullPaths = [], m.FileIndex = [], A = 0; A < j.length; ++A)
        m.FullPaths[A] = j[A][0], m.FileIndex[A] = j[A][1];
      for (A = 0; A < j.length; ++A) {
        var ne = m.FileIndex[A], ue = m.FullPaths[A];
        if (ne.name = n(ue).replace("/", ""), ne.L = ne.R = ne.C = -(ne.color = 1), ne.size = ne.content ? ne.content.length : 0, ne.start = 0, ne.clsid = ne.clsid || ee, A === 0)
          ne.C = j.length > 1 ? 1 : -1, ne.size = 0, ne.type = 5;
        else if (ue.slice(-1) == "/") {
          for (q = A + 1; q < j.length && a(m.FullPaths[q]) != ue; ++q) ;
          for (ne.C = q >= j.length ? -1 : q, q = A + 1; q < j.length && a(m.FullPaths[q]) != a(ue); ++q) ;
          ne.R = q >= j.length ? -1 : q, ne.type = 1;
        } else
          a(m.FullPaths[A + 1] || "") == a(ue) && (ne.R = A + 1), ne.type = 2;
      }
    }
  }
  function D(m, T) {
    var _ = T || {};
    if (_.fileType == "mad") return sh(m, _);
    switch (C(m), _.fileType) {
      case "zip":
        return Ql(m, _);
    }
    var y = function(ge) {
      for (var se = 0, pe = 0, Ae = 0; Ae < ge.FileIndex.length; ++Ae) {
        var tt = ge.FileIndex[Ae];
        if (tt.content) {
          var rt = tt.content.length;
          rt > 0 && (rt < 4096 ? se += rt + 63 >> 6 : pe += rt + 511 >> 9);
        }
      }
      for (var Ot = ge.FullPaths.length + 3 >> 2, pn = se + 7 >> 3, gn = se + 127 >> 7, mn = pn + pe + Ot + gn, pa = mn + 127 >> 7, es = pa <= 109 ? 0 : Math.ceil((pa - 109) / 127); mn + pa + es + 127 >> 7 > pa; ) es = ++pa <= 109 ? 0 : Math.ceil((pa - 109) / 127);
      var Lr = [1, es, pa, gn, Ot, pe, se, 0];
      return ge.FileIndex[0].size = se << 6, Lr[7] = (ge.FileIndex[0].start = Lr[0] + Lr[1] + Lr[2] + Lr[3] + Lr[4] + Lr[5]) + (Lr[6] + 7 >> 3), Lr;
    }(m), A = Z(y[7] << 9), F = 0, z = 0;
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
    for (var V = 0, j = 0, G = m.FileIndex[0]; V < m.FileIndex.length; ++V)
      G = m.FileIndex[V], G.content && (j = G.content.length, !(j < 4096) && (G.start = z, q(j + 511 >> 9)));
    for (q(y[6] + 7 >> 3); A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (z = F = 0, V = 0; V < m.FileIndex.length; ++V)
      G = m.FileIndex[V], G.content && (j = G.content.length, !(!j || j >= 4096) && (G.start = z, q(j + 63 >> 6)));
    for (; A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (F = 0; F < y[4] << 2; ++F) {
      var ne = m.FullPaths[F];
      if (!ne || ne.length === 0) {
        for (V = 0; V < 17; ++V) A.write_shift(4, 0);
        for (V = 0; V < 3; ++V) A.write_shift(4, -1);
        for (V = 0; V < 12; ++V) A.write_shift(4, 0);
        continue;
      }
      G = m.FileIndex[F], F === 0 && (G.start = G.size ? G.start - 1 : Y);
      var ue = F === 0 && _.root || G.name;
      if (j = 2 * (ue.length + 1), A.write_shift(64, ue, "utf16le"), A.write_shift(2, j), A.write_shift(1, G.type), A.write_shift(1, G.color), A.write_shift(-4, G.L), A.write_shift(-4, G.R), A.write_shift(-4, G.C), G.clsid) A.write_shift(16, G.clsid, "hex");
      else for (V = 0; V < 4; ++V) A.write_shift(4, 0);
      A.write_shift(4, G.state || 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, G.start), A.write_shift(4, G.size), A.write_shift(4, 0);
    }
    for (F = 1; F < m.FileIndex.length; ++F)
      if (G = m.FileIndex[F], G.size >= 4096)
        if (A.l = G.start + 1 << 9, Oe && Buffer.isBuffer(G.content))
          G.content.copy(A, A.l, 0, G.size), A.l += G.size + 511 & -512;
        else {
          for (V = 0; V < G.size; ++V) A.write_shift(1, G.content[V]);
          for (; V & 511; ++V) A.write_shift(1, 0);
        }
    for (F = 1; F < m.FileIndex.length; ++F)
      if (G = m.FileIndex[F], G.size > 0 && G.size < 4096)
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
  function M(m, T) {
    var _ = m.FullPaths.map(function(V) {
      return V.toUpperCase();
    }), y = _.map(function(V) {
      var j = V.split("/");
      return j[j.length - (V.slice(-1) == "/" ? 2 : 1)];
    }), A = !1;
    T.charCodeAt(0) === 47 ? (A = !0, T = _[0].slice(0, -1) + T) : A = T.indexOf("/") !== -1;
    var F = T.toUpperCase(), z = A === !0 ? _.indexOf(F) : y.indexOf(F);
    if (z !== -1) return m.FileIndex[z];
    var q = !F.match(Sn);
    for (F = F.replace(Gt, ""), q && (F = F.replace(Sn, "!")), z = 0; z < _.length; ++z)
      if ((q ? _[z].replace(Sn, "!") : _[z]).replace(Gt, "") == F || (q ? y[z].replace(Sn, "!") : y[z]).replace(Gt, "") == F) return m.FileIndex[z];
    return null;
  }
  var B = 64, Y = -2, he = "d0cf11e0a1b11ae1", W = [208, 207, 17, 224, 161, 177, 26, 225], ee = "00000000000000000000000000000000", ae = {
    /* 2.1 Compund File Sector Numbers and Types */
    MAXREGSECT: -6,
    DIFSECT: -4,
    FATSECT: -3,
    ENDOFCHAIN: Y,
    FREESECT: -1,
    /* 2.2 Compound File Header */
    HEADER_SIGNATURE: he,
    HEADER_MINOR_VERSION: "3e00",
    MAXREGSID: -6,
    NOSTREAM: -1,
    HEADER_CLSID: ee,
    /* 2.6.1 Compound File Directory Entry */
    EntryTypes: ["unknown", "storage", "stream", "lockbytes", "property", "root"]
  };
  function Re(m, T, _) {
    c();
    var y = D(m, _);
    o.writeFileSync(T, y);
  }
  function H(m) {
    for (var T = new Array(m.length), _ = 0; _ < m.length; ++_) T[_] = String.fromCharCode(m[_]);
    return T.join("");
  }
  function ye(m, T) {
    var _ = D(m, T);
    switch (T && T.type || "buffer") {
      case "file":
        return c(), o.writeFileSync(T.filename, _), _;
      case "binary":
        return typeof _ == "string" ? _ : H(_);
      case "base64":
        return Pn(typeof _ == "string" ? _ : H(_));
      case "buffer":
        if (Oe) return Buffer.isBuffer(_) ? _ : Yr(_);
      case "array":
        return typeof _ == "string" ? er(_) : _;
    }
    return _;
  }
  var ke;
  function O(m) {
    try {
      var T = m.InflateRaw, _ = new T();
      if (_._processChunk(new Uint8Array([3, 0]), _._finishFlushFlag), _.bytesRead) ke = m;
      else throw new Error("zlib does not expose bytesRead");
    } catch (y) {
      console.error("cannot use native zlib: " + (y.message || y));
    }
  }
  function L(m, T) {
    if (!ke) return D0(m, T);
    var _ = ke.InflateRaw, y = new _(), A = y._processChunk(m.slice(m.l), y._finishFlushFlag);
    return m.l += y.bytesRead, A;
  }
  function R(m) {
    return ke ? ke.deflateRawSync(m) : Ie(m);
  }
  var P = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Q = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], fe = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  function oe(m) {
    var T = (m << 1 | m << 11) & 139536 | (m << 5 | m << 15) & 558144;
    return (T >> 16 | T >> 8 | T) & 255;
  }
  for (var ie = typeof Uint8Array < "u", re = ie ? new Uint8Array(256) : [], Ce = 0; Ce < 256; ++Ce) re[Ce] = oe(Ce);
  function b(m, T) {
    var _ = re[m & 255];
    return T <= 8 ? _ >>> 8 - T : (_ = _ << 8 | re[m >> 8 & 255], T <= 16 ? _ >>> 16 - T : (_ = _ << 8 | re[m >> 16 & 255], _ >>> 24 - T));
  }
  function Je(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 6 ? 0 : m[y + 1] << 8)) >>> _ & 3;
  }
  function Pe(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 5 ? 0 : m[y + 1] << 8)) >>> _ & 7;
  }
  function Xe(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 4 ? 0 : m[y + 1] << 8)) >>> _ & 15;
  }
  function De(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 3 ? 0 : m[y + 1] << 8)) >>> _ & 31;
  }
  function xe(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 1 ? 0 : m[y + 1] << 8)) >>> _ & 127;
  }
  function lt(m, T, _) {
    var y = T & 7, A = T >>> 3, F = (1 << _) - 1, z = m[A] >>> y;
    return _ < 8 - y || (z |= m[A + 1] << 8 - y, _ < 16 - y) || (z |= m[A + 2] << 16 - y, _ < 24 - y) || (z |= m[A + 3] << 24 - y), z & F;
  }
  function ir(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return y <= 5 ? m[A] |= (_ & 7) << y : (m[A] |= _ << y & 255, m[A + 1] = (_ & 7) >> 8 - y), T + 3;
  }
  function Ar(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ = (_ & 1) << y, m[A] |= _, T + 1;
  }
  function Rr(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ <<= y, m[A] |= _ & 255, _ >>>= 8, m[A + 1] = _, T + 8;
  }
  function dn(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ <<= y, m[A] |= _ & 255, _ >>>= 8, m[A + 1] = _ & 255, m[A + 2] = _ >>> 8, T + 16;
  }
  function Zr(m, T) {
    var _ = m.length, y = 2 * _ > T ? 2 * _ : T + 5, A = 0;
    if (_ >= T) return m;
    if (Oe) {
      var F = W0(y);
      if (m.copy) m.copy(F);
      else for (; A < m.length; ++A) F[A] = m[A];
      return F;
    } else if (ie) {
      var z = new Uint8Array(y);
      if (z.set) z.set(m);
      else for (; A < _; ++A) z[A] = m[A];
      return z;
    }
    return m.length = y, m;
  }
  function Jt(m) {
    for (var T = new Array(m), _ = 0; _ < m; ++_) T[_] = 0;
    return T;
  }
  function Pr(m, T, _) {
    var y = 1, A = 0, F = 0, z = 0, q = 0, V = m.length, j = ie ? new Uint16Array(32) : Jt(32);
    for (F = 0; F < 32; ++F) j[F] = 0;
    for (F = V; F < _; ++F) m[F] = 0;
    V = m.length;
    var G = ie ? new Uint16Array(V) : Jt(V);
    for (F = 0; F < V; ++F)
      j[A = m[F]]++, y < A && (y = A), G[F] = 0;
    for (j[0] = 0, F = 1; F <= y; ++F) j[F + 16] = q = q + j[F - 1] << 1;
    for (F = 0; F < V; ++F)
      q = m[F], q != 0 && (G[F] = j[q + 16]++);
    var ne = 0;
    for (F = 0; F < V; ++F)
      if (ne = m[F], ne != 0)
        for (q = b(G[F], y) >> y - ne, z = (1 << y + 4 - ne) - 1; z >= 0; --z)
          T[q | z << ne] = ne & 15 | F << 4;
    return y;
  }
  var qr = ie ? new Uint16Array(512) : Jt(512), xn = ie ? new Uint16Array(32) : Jt(32);
  if (!ie) {
    for (var $t = 0; $t < 512; ++$t) qr[$t] = 0;
    for ($t = 0; $t < 32; ++$t) xn[$t] = 0;
  }
  (function() {
    for (var m = [], T = 0; T < 32; T++) m.push(5);
    Pr(m, xn, 32);
    var _ = [];
    for (T = 0; T <= 143; T++) _.push(8);
    for (; T <= 255; T++) _.push(9);
    for (; T <= 279; T++) _.push(7);
    for (; T <= 287; T++) _.push(8);
    Pr(_, qr, 288);
  })();
  var Fr = /* @__PURE__ */ function() {
    for (var T = ie ? new Uint8Array(32768) : [], _ = 0, y = 0; _ < fe.length - 1; ++_)
      for (; y < fe[_ + 1]; ++y) T[y] = _;
    for (; y < 32768; ++y) T[y] = 29;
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
        var ue = (
          /* data.length - boff; */
          Math.min(65535, q.length - G)
        );
        if (ue < 10) {
          for (j = ir(V, j, +(G + ue == q.length)), j & 7 && (j += 8 - (j & 7)), V.l = j / 8 | 0, V.write_shift(2, ue), V.write_shift(2, ~ue & 65535); ue-- > 0; ) V[V.l++] = q[G++];
          j = V.l * 8;
          continue;
        }
        j = ir(V, j, +(G + ue == q.length) + 2);
        for (var ge = 0; ue-- > 0; ) {
          var se = q[G];
          ge = (ge << 5 ^ se) & 32767;
          var pe = -1, Ae = 0;
          if ((pe = ne[ge]) && (pe |= G & -32768, pe > G && (pe -= 32768), pe < G))
            for (; q[pe + Ae] == q[G + Ae] && Ae < 250; ) ++Ae;
          if (Ae > 2) {
            se = A[Ae], se <= 22 ? j = Rr(V, j, re[se + 1] >> 1) - 1 : (Rr(V, j, 3), j += 5, Rr(V, j, re[se - 23] >> 5), j += 3);
            var tt = se < 8 ? 0 : se - 4 >> 2;
            tt > 0 && (dn(V, j, Ae - Q[se]), j += tt), se = T[G - pe], j = Rr(V, j, re[se] >> 3), j -= 3;
            var rt = se < 4 ? 0 : se - 2 >> 1;
            rt > 0 && (dn(V, j, G - pe - fe[se]), j += rt);
            for (var Ot = 0; Ot < Ae; ++Ot)
              ne[ge] = G & 32767, ge = (ge << 5 ^ q[G]) & 32767, ++G;
            ue -= Ae - 1;
          } else
            se <= 143 ? se = se + 48 : j = Ar(V, j, 1), j = Rr(V, j, re[se]), ne[ge] = G & 32767, ++G;
        }
        j = Rr(V, j, 0) - 1;
      }
      return V.l = (j + 7) / 8 | 0, V.l;
    }
    return function(V, j) {
      return V.length < 8 ? F(V, j) : z(V, j);
    };
  }();
  function Ie(m) {
    var T = Z(50 + Math.floor(m.length * 1.1)), _ = Fr(m, T);
    return T.slice(0, _);
  }
  var ht = ie ? new Uint16Array(32768) : Jt(32768), sr = ie ? new Uint16Array(32768) : Jt(32768), yt = ie ? new Uint16Array(128) : Jt(128), xa = 1, B0 = 1;
  function Jl(m, T) {
    var _ = De(m, T) + 257;
    T += 5;
    var y = De(m, T) + 1;
    T += 5;
    var A = Xe(m, T) + 4;
    T += 4;
    for (var F = 0, z = ie ? new Uint8Array(19) : Jt(19), q = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], V = 1, j = ie ? new Uint8Array(8) : Jt(8), G = ie ? new Uint8Array(8) : Jt(8), ne = z.length, ue = 0; ue < A; ++ue)
      z[P[ue]] = F = Pe(m, T), V < F && (V = F), j[F]++, T += 3;
    var ge = 0;
    for (j[0] = 0, ue = 1; ue <= V; ++ue) G[ue] = ge = ge + j[ue - 1] << 1;
    for (ue = 0; ue < ne; ++ue) (ge = z[ue]) != 0 && (q[ue] = G[ge]++);
    var se = 0;
    for (ue = 0; ue < ne; ++ue)
      if (se = z[ue], se != 0) {
        ge = re[q[ue]] >> 8 - se;
        for (var pe = (1 << 7 - se) - 1; pe >= 0; --pe) yt[ge | pe << se] = se & 7 | ue << 3;
      }
    var Ae = [];
    for (V = 1; Ae.length < _ + y; )
      switch (ge = yt[xe(m, T)], T += ge & 7, ge >>>= 3) {
        case 16:
          for (F = 3 + Je(m, T), T += 2, ge = Ae[Ae.length - 1]; F-- > 0; ) Ae.push(ge);
          break;
        case 17:
          for (F = 3 + Pe(m, T), T += 3; F-- > 0; ) Ae.push(0);
          break;
        case 18:
          for (F = 11 + xe(m, T), T += 7; F-- > 0; ) Ae.push(0);
          break;
        default:
          Ae.push(ge), V < ge && (V = ge);
          break;
      }
    var tt = Ae.slice(0, _), rt = Ae.slice(_);
    for (ue = _; ue < 286; ++ue) tt[ue] = 0;
    for (ue = y; ue < 30; ++ue) rt[ue] = 0;
    return xa = Pr(tt, ht, 286), B0 = Pr(rt, sr, 30), T;
  }
  function Zl(m, T) {
    if (m[0] == 3 && !(m[1] & 3))
      return [ia(T), 2];
    for (var _ = 0, y = 0, A = W0(T || 1 << 18), F = 0, z = A.length >>> 0, q = 0, V = 0; !(y & 1); ) {
      if (y = Pe(m, _), _ += 3, y >>> 1)
        y >> 1 == 1 ? (q = 9, V = 5) : (_ = Jl(m, _), q = xa, V = B0);
      else {
        _ & 7 && (_ += 8 - (_ & 7));
        var j = m[_ >>> 3] | m[(_ >>> 3) + 1] << 8;
        if (_ += 32, j > 0)
          for (!T && z < F + j && (A = Zr(A, F + j), z = A.length); j-- > 0; )
            A[F++] = m[_ >>> 3], _ += 8;
        continue;
      }
      for (; ; ) {
        !T && z < F + 32767 && (A = Zr(A, F + 32767), z = A.length);
        var G = lt(m, _, q), ne = y >>> 1 == 1 ? qr[G] : ht[G];
        if (_ += ne & 15, ne >>>= 4, !(ne >>> 8 & 255)) A[F++] = ne;
        else {
          if (ne == 256) break;
          ne -= 257;
          var ue = ne < 8 ? 0 : ne - 4 >> 2;
          ue > 5 && (ue = 0);
          var ge = F + Q[ne];
          ue > 0 && (ge += lt(m, _, ue), _ += ue), G = lt(m, _, V), ne = y >>> 1 == 1 ? xn[G] : sr[G], _ += ne & 15, ne >>>= 4;
          var se = ne < 4 ? 0 : ne - 2 >> 1, pe = fe[ne];
          for (se > 0 && (pe += lt(m, _, se), _ += se), !T && z < ge && (A = Zr(A, ge + 100), z = A.length); F < ge; )
            A[F] = A[F - pe], ++F;
        }
      }
    }
    return T ? [A, _ + 7 >>> 3] : [A.slice(0, F), _ + 7 >>> 3];
  }
  function D0(m, T) {
    var _ = m.slice(m.l || 0), y = Zl(_, T);
    return m.l += y[1], y[0];
  }
  function R0(m, T) {
    if (m)
      typeof console < "u" && console.error(T);
    else throw new Error(T);
  }
  function P0(m, T) {
    var _ = (
      /*::(*/
      m
    );
    bt(_, 0);
    var y = [], A = [], F = {
      FileIndex: y,
      FullPaths: A
    };
    k(F, { root: T.root });
    for (var z = _.length - 4; (_[z] != 80 || _[z + 1] != 75 || _[z + 2] != 5 || _[z + 3] != 6) && z >= 0; ) --z;
    _.l = z + 4, _.l += 4;
    var q = _.read_shift(2);
    _.l += 6;
    var V = _.read_shift(4);
    for (_.l = V, z = 0; z < q; ++z) {
      _.l += 20;
      var j = _.read_shift(4), G = _.read_shift(4), ne = _.read_shift(2), ue = _.read_shift(2), ge = _.read_shift(2);
      _.l += 8;
      var se = _.read_shift(4), pe = f(
        /*::(*/
        _.slice(_.l + ne, _.l + ne + ue)
        /*:: :any)*/
      );
      _.l += ne + ue + ge;
      var Ae = _.l;
      _.l = se + 4, ql(_, j, G, F, pe), _.l = Ae;
    }
    return F;
  }
  function ql(m, T, _, y, A) {
    m.l += 2;
    var F = m.read_shift(2), z = m.read_shift(2), q = s(m);
    if (F & 8257) throw new Error("Unsupported ZIP encryption");
    for (var V = m.read_shift(4), j = m.read_shift(4), G = m.read_shift(4), ne = m.read_shift(2), ue = m.read_shift(2), ge = "", se = 0; se < ne; ++se) ge += String.fromCharCode(m[m.l++]);
    if (ue) {
      var pe = f(
        /*::(*/
        m.slice(m.l, m.l + ue)
        /*:: :any)*/
      );
      (pe[21589] || {}).mt && (q = pe[21589].mt), ((A || {})[21589] || {}).mt && (q = A[21589].mt);
    }
    m.l += ue;
    var Ae = m.slice(m.l, m.l + j);
    switch (z) {
      case 8:
        Ae = L(m, G);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + z);
    }
    var tt = !1;
    F & 8 && (V = m.read_shift(4), V == 134695760 && (V = m.read_shift(4), tt = !0), j = m.read_shift(4), G = m.read_shift(4)), j != T && R0(tt, "Bad compressed size: " + T + " != " + j), G != _ && R0(tt, "Bad uncompressed size: " + _ + " != " + G), Qi(y, ge, Ae, { unsafe: !0, mt: q });
  }
  function Ql(m, T) {
    var _ = T || {}, y = [], A = [], F = Z(1), z = _.compression ? 8 : 0, q = 0, V = 0, j = 0, G = 0, ne = 0, ue = m.FullPaths[0], ge = ue, se = m.FileIndex[0], pe = [], Ae = 0;
    for (V = 1; V < m.FullPaths.length; ++V)
      if (ge = m.FullPaths[V].slice(ue.length), se = m.FileIndex[V], !(!se.size || !se.content || ge == "Sh33tJ5")) {
        var tt = G, rt = Z(ge.length);
        for (j = 0; j < ge.length; ++j) rt.write_shift(1, ge.charCodeAt(j) & 127);
        rt = rt.slice(0, rt.l), pe[ne] = Jh.buf(
          /*::((*/
          se.content,
          0
        );
        var Ot = se.content;
        z == 8 && (Ot = R(Ot)), F = Z(30), F.write_shift(4, 67324752), F.write_shift(2, 20), F.write_shift(2, q), F.write_shift(2, z), se.mt ? i(F, se.mt) : F.write_shift(4, 0), F.write_shift(-4, pe[ne]), F.write_shift(4, Ot.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, rt.length), F.write_shift(2, 0), G += F.length, y.push(F), G += rt.length, y.push(rt), G += Ot.length, y.push(Ot), F = Z(46), F.write_shift(4, 33639248), F.write_shift(2, 0), F.write_shift(2, 20), F.write_shift(2, q), F.write_shift(2, z), F.write_shift(4, 0), F.write_shift(-4, pe[ne]), F.write_shift(4, Ot.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, rt.length), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(4, 0), F.write_shift(4, tt), Ae += F.l, A.push(F), Ae += rt.length, A.push(rt), ++ne;
      }
    return F = Z(22), F.write_shift(4, 101010256), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, ne), F.write_shift(2, ne), F.write_shift(4, Ae), F.write_shift(4, G), F.write_shift(2, 0), kt([kt(y), kt(A), F]);
  }
  var oi = {
    htm: "text/html",
    xml: "text/xml",
    gif: "image/gif",
    jpg: "image/jpeg",
    png: "image/png",
    mso: "application/x-mso",
    thmx: "application/vnd.ms-officetheme",
    sh33tj5: "application/octet-stream"
  };
  function eh(m, T) {
    if (m.ctype) return m.ctype;
    var _ = m.name || "", y = _.match(/\.([^\.]+)$/);
    return y && oi[y[1]] || T && (y = (_ = T).match(/[\.\\]([^\.\\])+$/), y && oi[y[1]]) ? oi[y[1]] : "application/octet-stream";
  }
  function th(m) {
    for (var T = Pn(m), _ = [], y = 0; y < T.length; y += 76) _.push(T.slice(y, y + 76));
    return _.join(`\r
`) + `\r
`;
  }
  function rh(m) {
    var T = m.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(j) {
      var G = j.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (G.length == 1 ? "0" + G : G);
    });
    T = T.replace(/ $/mg, "=20").replace(/\t$/mg, "=09"), T.charAt(0) == `
` && (T = "=0D" + T.slice(1)), T = T.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, `
=0A`).replace(/([^\r\n])\n/mg, "$1=0A");
    for (var _ = [], y = T.split(`\r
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
  function ah(m) {
    for (var T = [], _ = 0; _ < m.length; ++_) {
      for (var y = m[_]; _ <= m.length && y.charAt(y.length - 1) == "="; ) y = y.slice(0, y.length - 1) + m[++_];
      T.push(y);
    }
    for (var A = 0; A < T.length; ++A) T[A] = T[A].replace(/[=][0-9A-Fa-f]{2}/g, function(F) {
      return String.fromCharCode(parseInt(F.slice(1), 16));
    });
    return er(T.join(`\r
`));
  }
  function nh(m, T, _) {
    for (var y = "", A = "", F = "", z, q = 0; q < 10; ++q) {
      var V = T[q];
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
        z = er(rr(T.slice(q).join("")));
        break;
      case "quoted-printable":
        z = ah(T.slice(q));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + A);
    }
    var G = Qi(m, y.slice(_.length), z, { unsafe: !0 });
    F && (G.ctype = F);
  }
  function ih(m, T) {
    if (H(m.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
    var _ = T && T.root || "", y = (Oe && Buffer.isBuffer(m) ? m.toString("binary") : H(m)).split(`\r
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
    k(G);
    var ne, ue = 0;
    for (A = 0; A < y.length; ++A) {
      var ge = y[A];
      ge !== q && ge !== q + "--" || (ue++ && nh(G, y.slice(ne, A), _), ne = A);
    }
    return G;
  }
  function sh(m, T) {
    var _ = T || {}, y = _.boundary || "SheetJS";
    y = "------=" + y;
    for (var A = [
      "MIME-Version: 1.0",
      'Content-Type: multipart/related; boundary="' + y.slice(2) + '"',
      "",
      "",
      ""
    ], F = m.FullPaths[0], z = F, q = m.FileIndex[0], V = 1; V < m.FullPaths.length; ++V)
      if (z = m.FullPaths[V].slice(F.length), q = m.FileIndex[V], !(!q.size || !q.content || z == "Sh33tJ5")) {
        z = z.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(Ae) {
          return "_x" + Ae.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(Ae) {
          return "_u" + Ae.charCodeAt(0).toString(16) + "_";
        });
        for (var j = q.content, G = Oe && Buffer.isBuffer(j) ? j.toString("binary") : H(j), ne = 0, ue = Math.min(1024, G.length), ge = 0, se = 0; se <= ue; ++se) (ge = G.charCodeAt(se)) >= 32 && ge < 128 && ++ne;
        var pe = ne >= ue * 4 / 5;
        A.push(y), A.push("Content-Location: " + (_.root || "file:///C:/SheetJS/") + z), A.push("Content-Transfer-Encoding: " + (pe ? "quoted-printable" : "base64")), A.push("Content-Type: " + eh(q, z)), A.push(""), A.push(pe ? rh(G) : th(G));
      }
    return A.push(y + `--\r
`), A.join(`\r
`);
  }
  function fh(m) {
    var T = {};
    return k(T, m), T;
  }
  function Qi(m, T, _, y) {
    var A = y && y.unsafe;
    A || k(m);
    var F = !A && we.find(m, T);
    if (!F) {
      var z = m.FullPaths[0];
      T.slice(0, z.length) == z ? z = T : (z.slice(-1) != "/" && (z += "/"), z = (z + T).replace("//", "/")), F = { name: n(T), type: 2 }, m.FileIndex.push(F), m.FullPaths.push(z), A || we.utils.cfb_gc(m);
    }
    return F.content = _, F.size = _ ? _.length : 0, y && (y.CLSID && (F.clsid = y.CLSID), y.mt && (F.mt = y.mt), y.ct && (F.ct = y.ct)), F;
  }
  function oh(m, T) {
    k(m);
    var _ = we.find(m, T);
    if (_) {
      for (var y = 0; y < m.FileIndex.length; ++y) if (m.FileIndex[y] == _)
        return m.FileIndex.splice(y, 1), m.FullPaths.splice(y, 1), !0;
    }
    return !1;
  }
  function ch(m, T, _) {
    k(m);
    var y = we.find(m, T);
    if (y) {
      for (var A = 0; A < m.FileIndex.length; ++A) if (m.FileIndex[A] == y)
        return m.FileIndex[A].name = n(_), m.FullPaths[A] = _, !0;
    }
    return !1;
  }
  function lh(m) {
    C(m, !0);
  }
  return r.find = M, r.read = I, r.parse = l, r.write = ye, r.writeFile = Re, r.utils = {
    cfb_new: fh,
    cfb_add: Qi,
    cfb_del: oh,
    cfb_mov: ch,
    cfb_gc: lh,
    ReadShift: An,
    CheckField: Yo,
    prep_blob: bt,
    bconcat: kt,
    use_zlib: O,
    _deflateRaw: Ie,
    _inflateRaw: D0,
    consts: ae
  }, r;
}();
function Zh(e) {
  return typeof e == "string" ? Ui(e) : Array.isArray(e) ? Sh(e) : e;
}
function Jn(e, r, t) {
  if (typeof Deno < "u") {
    if (t && typeof r == "string") switch (t) {
      case "utf8":
        r = new TextEncoder(t).encode(r);
        break;
      case "binary":
        r = Ui(r);
        break;
      default:
        throw new Error("Unsupported encoding " + t);
    }
    return Deno.writeFileSync(e, r);
  }
  var a = t == "utf8" ? Nr(r) : r;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(a, e);
  if (typeof Blob < "u") {
    var n = new Blob([Zh(a)], { type: "application/octet-stream" });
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
    return f.open("w"), f.encoding = "binary", Array.isArray(r) && (r = ha(r)), f.write(r), f.close(), r;
  } catch (o) {
    if (!o.message || !o.message.match(/onstruct/)) throw o;
  }
  throw new Error("cannot save file " + e);
}
function qh(e) {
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
function ct(e) {
  for (var r = Object.keys(e), t = [], a = 0; a < r.length; ++a) Object.prototype.hasOwnProperty.call(e, r[a]) && t.push(r[a]);
  return t;
}
function Y0(e, r) {
  for (var t = [], a = ct(e), n = 0; n !== a.length; ++n) t[e[a[n]][r]] == null && (t[e[a[n]][r]] = a[n]);
  return t;
}
function Hi(e) {
  for (var r = [], t = ct(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = t[a];
  return r;
}
function $i(e) {
  for (var r = [], t = ct(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = parseInt(t[a], 10);
  return r;
}
function Qh(e) {
  for (var r = [], t = ct(e), a = 0; a !== t.length; ++a)
    r[e[t[a]]] == null && (r[e[t[a]]] = []), r[e[t[a]]].push(t[a]);
  return r;
}
var Fi = /* @__PURE__ */ new Date(1899, 11, 30, 0, 0, 0);
function St(e, r) {
  var t = /* @__PURE__ */ e.getTime(), a = /* @__PURE__ */ Fi.getTime() + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ Fi.getTimezoneOffset()) * 6e4;
  return (t - a) / (24 * 60 * 60 * 1e3);
}
var Fo = /* @__PURE__ */ new Date(), eu = /* @__PURE__ */ Fi.getTime() + (/* @__PURE__ */ Fo.getTimezoneOffset() - /* @__PURE__ */ Fi.getTimezoneOffset()) * 6e4, K0 = /* @__PURE__ */ Fo.getTimezoneOffset();
function Vi(e) {
  var r = /* @__PURE__ */ new Date();
  return r.setTime(e * 24 * 60 * 60 * 1e3 + eu), r.getTimezoneOffset() !== K0 && r.setTime(r.getTime() + (r.getTimezoneOffset() - K0) * 6e4), r;
}
function tu(e) {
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
var J0 = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), bo = /* @__PURE__ */ isNaN(/* @__PURE__ */ J0.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : J0, ru = /* @__PURE__ */ bo.getFullYear() == 2017;
function qe(e, r) {
  var t = new Date(e);
  if (ru)
    return r > 0 ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3) : r < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3), t;
  if (e instanceof Date) return e;
  if (bo.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
    var a = t.getFullYear();
    return e.indexOf("" + a) > -1 || t.setFullYear(t.getFullYear() + 100), t;
  }
  var n = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"], i = new Date(+n[0], +n[1] - 1, +n[2], +n[3] || 0, +n[4] || 0, +n[5] || 0);
  return e.indexOf("Z") > -1 && (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)), i;
}
function ka(e, r) {
  if (Oe && Buffer.isBuffer(e)) {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return Nr(e.slice(2).toString("utf16le"));
      if (e[1] == 254 && e[2] == 255) return Nr(po(e.slice(2).toString("binary")));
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
function Qe(e) {
  if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var r = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = Qe(e[t]));
  return r;
}
function ft(e, r) {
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
var au = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function qa(e) {
  var r = new Date(e), t = /* @__PURE__ */ new Date(NaN), a = r.getYear(), n = r.getMonth(), i = r.getDate();
  if (isNaN(i)) return t;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), s.length > 3 && au.indexOf(s) == -1) return t;
  } else if (s.match(/[a-z]/)) return t;
  return a < 0 || a > 8099 ? t : (n > 0 || i > 1) && a != 101 ? r : e.match(/[^-0-9:,\/\\]/) ? t : r;
}
var nu = /* @__PURE__ */ function() {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function(t, a, n) {
    if (e || typeof a == "string") return t.split(a);
    for (var i = t.split(a), s = [i[0]], f = 1; f < i.length; ++f)
      s.push(n), s.push(i[f]);
    return s;
  };
}();
function Co(e) {
  return e ? e.content && e.type ? ka(e.content, !0) : e.data ? En(e.data) : e.asNodeBuffer && Oe ? En(e.asNodeBuffer().toString("binary")) : e.asBinary ? En(e.asBinary()) : e._data && e._data.getContent ? En(ka(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function Oo(e) {
  if (!e) return null;
  if (e.data) return M0(e.data);
  if (e.asNodeBuffer && Oe) return e.asNodeBuffer();
  if (e._data && e._data.getContent) {
    var r = e._data.getContent();
    return typeof r == "string" ? M0(r) : Array.prototype.slice.call(r);
  }
  return e.content && e.type ? e.content : null;
}
function iu(e) {
  return e && e.name.slice(-4) === ".bin" ? Oo(e) : Co(e);
}
function ur(e, r) {
  for (var t = e.FullPaths || ct(e.files), a = r.toLowerCase().replace(/[\/]/g, "\\"), n = a.replace(/\\/g, "/"), i = 0; i < t.length; ++i) {
    var s = t[i].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (a == s || n == s) return e.files ? e.files[t[i]] : e.FileIndex[i];
  }
  return null;
}
function $s(e, r) {
  var t = ur(e, r);
  if (t == null) throw new Error("Cannot find file " + r + " in zip");
  return t;
}
function mt(e, r, t) {
  if (!t) return iu($s(e, r));
  if (!r) return null;
  try {
    return mt(e, r);
  } catch {
    return null;
  }
}
function tr(e, r, t) {
  if (!t) return Co($s(e, r));
  if (!r) return null;
  try {
    return tr(e, r);
  } catch {
    return null;
  }
}
function su(e, r, t) {
  return Oo($s(e, r));
}
function Z0(e) {
  for (var r = e.FullPaths || ct(e.files), t = [], a = 0; a < r.length; ++a) r[a].slice(-1) != "/" && t.push(r[a].replace(/^Root Entry[\/]/, ""));
  return t.sort();
}
function be(e, r, t) {
  if (e.FullPaths) {
    if (typeof t == "string") {
      var a;
      return Oe ? a = Yr(t) : a = Th(t), we.utils.cfb_add(e, r, a);
    }
    we.utils.cfb_add(e, r, t);
  } else e.file(r, t);
}
function Vs() {
  return we.utils.cfb_new();
}
function Io(e, r) {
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
function Tn(e, r) {
  if (e.charAt(0) == "/") return e.slice(1);
  var t = r.split("/");
  r.slice(-1) != "/" && t.pop();
  for (var a = e.split("/"); a.length !== 0; ) {
    var n = a.shift();
    n === ".." ? t.pop() : n !== "." && t.push(n);
  }
  return t.join("/");
}
var pt = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`, fu = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, q0 = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, ou = /<[^>]*>/g, Ht = /* @__PURE__ */ pt.match(q0) ? q0 : ou, cu = /<\w*:/, lu = /<(\/?)\w+:/;
function Te(e, r, t) {
  for (var a = {}, n = 0, i = 0; n !== e.length && !((i = e.charCodeAt(n)) === 32 || i === 10 || i === 13); ++n) ;
  if (r || (a[0] = e.slice(0, n)), n === e.length) return a;
  var s = e.match(fu), f = 0, o = "", c = 0, l = "", h = "", u = 1;
  if (s) for (c = 0; c != s.length; ++c) {
    for (h = s[c], i = 0; i != h.length && h.charCodeAt(i) !== 61; ++i) ;
    for (l = h.slice(0, i).trim(); h.charCodeAt(i + 1) == 32; ) ++i;
    for (u = (n = h.charCodeAt(i + 1)) == 34 || n == 39 ? 1 : 0, o = h.slice(i + 1 + u, h.length - u), f = 0; f != l.length && l.charCodeAt(f) !== 58; ++f) ;
    if (f === l.length)
      l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), a[l] = o, a[l.toLowerCase()] = o;
    else {
      var d = (f === 5 && l.slice(0, 5) === "xmlns" ? "xmlns" : "") + l.slice(f + 1);
      if (a[d] && l.slice(f - 3, f) == "ext") continue;
      a[d] = o, a[d.toLowerCase()] = o;
    }
  }
  return a;
}
function Br(e) {
  return e.replace(lu, "<$1");
}
var No = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&"
}, zs = /* @__PURE__ */ Hi(No), Ue = /* @__PURE__ */ function() {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, r = /_x([\da-fA-F]{4})_/ig;
  return function t(a) {
    var n = a + "", i = n.indexOf("<![CDATA[");
    if (i == -1) return n.replace(e, function(f, o) {
      return No[f] || String.fromCharCode(parseInt(o, f.indexOf("x") > -1 ? 16 : 10)) || f;
    }).replace(r, function(f, o) {
      return String.fromCharCode(parseInt(o, 16));
    });
    var s = n.indexOf("]]>");
    return t(n.slice(0, i)) + n.slice(i + 9, s) + t(n.slice(s + 3));
  };
}(), js = /[&<>'"]/g, hu = /[\u0000-\u0008\u000b-\u001f]/g;
function je(e) {
  var r = e + "";
  return r.replace(js, function(t) {
    return zs[t];
  }).replace(hu, function(t) {
    return "_x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + "_";
  });
}
function Q0(e) {
  return je(e).replace(/ /g, "_x0020_");
}
var Bo = /[\u0000-\u001f]/g;
function Gs(e) {
  var r = e + "";
  return r.replace(js, function(t) {
    return zs[t];
  }).replace(/\n/g, "<br/>").replace(Bo, function(t) {
    return "&#x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + ";";
  });
}
function uu(e) {
  var r = e + "";
  return r.replace(js, function(t) {
    return zs[t];
  }).replace(Bo, function(t) {
    return "&#x" + t.charCodeAt(0).toString(16).toUpperCase() + ";";
  });
}
var ef = /* @__PURE__ */ function() {
  var e = /&#(\d+);/g;
  function r(t, a) {
    return String.fromCharCode(parseInt(a, 10));
  }
  return function(a) {
    return a.replace(e, r);
  };
}();
function du(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function Ze(e) {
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
function rs(e) {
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
function tf(e) {
  var r = ia(2 * e.length), t, a, n = 1, i = 0, s = 0, f;
  for (a = 0; a < e.length; a += n)
    n = 1, (f = e.charCodeAt(a)) < 128 ? t = f : f < 224 ? (t = (f & 31) * 64 + (e.charCodeAt(a + 1) & 63), n = 2) : f < 240 ? (t = (f & 15) * 4096 + (e.charCodeAt(a + 1) & 63) * 64 + (e.charCodeAt(a + 2) & 63), n = 3) : (n = 4, t = (f & 7) * 262144 + (e.charCodeAt(a + 1) & 63) * 4096 + (e.charCodeAt(a + 2) & 63) * 64 + (e.charCodeAt(a + 3) & 63), t -= 65536, s = 55296 + (t >>> 10 & 1023), t = 56320 + (t & 1023)), s !== 0 && (r[i++] = s & 255, r[i++] = s >>> 8, s = 0), r[i++] = t % 256, r[i++] = t >>> 8;
  return r.slice(0, i).toString("ucs2");
}
function rf(e) {
  return Yr(e, "binary").toString("utf8");
}
var li = "foo bar bazâð£", Ge = Oe && (/* @__PURE__ */ rf(li) == /* @__PURE__ */ rs(li) && rf || /* @__PURE__ */ tf(li) == /* @__PURE__ */ rs(li) && tf) || rs, Nr = Oe ? function(e) {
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
}, Mn = /* @__PURE__ */ function() {
  var e = {};
  return function(t, a) {
    var n = t + "|" + (a || "");
    return e[n] ? e[n] : e[n] = new RegExp("<(?:\\w+:)?" + t + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + t + ">", a || "");
  };
}(), Do = /* @__PURE__ */ function() {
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
}(), xu = /* @__PURE__ */ function() {
  var e = {};
  return function(t) {
    return e[t] !== void 0 ? e[t] : e[t] = new RegExp("<(?:vt:)?" + t + ">([\\s\\S]*?)</(?:vt:)?" + t + ">", "g");
  };
}(), pu = /<\/?(?:vt:)?variant>/g, gu = /<(?:vt:)([^>]*)>([\s\S]*)</;
function af(e, r) {
  var t = Te(e), a = e.match(xu(t.baseType)) || [], n = [];
  if (a.length != t.size) {
    if (r.WTF) throw new Error("unexpected vector length " + a.length + " != " + t.size);
    return n;
  }
  return a.forEach(function(i) {
    var s = i.replace(pu, "").match(gu);
    s && n.push({ v: Ge(s[2]), t: s[1] });
  }), n;
}
var Ro = /(^\s|\s$|\n)/;
function Ct(e, r) {
  return "<" + e + (r.match(Ro) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e + ">";
}
function Un(e) {
  return ct(e).map(function(r) {
    return " " + r + '="' + e[r] + '"';
  }).join("");
}
function ce(e, r, t) {
  return "<" + e + (t != null ? Un(t) : "") + (r != null ? (r.match(Ro) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e : "/") + ">";
}
function Es(e, r) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (t) {
    if (r) throw t;
  }
  return "";
}
function mu(e, r) {
  switch (typeof e) {
    case "string":
      var t = ce("vt:lpwstr", je(e));
      return t = t.replace(/&quot;/g, "_x0022_"), t;
    case "number":
      return ce((e | 0) == e ? "vt:i4" : "vt:r8", je(String(e)));
    case "boolean":
      return ce("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return ce("vt:filetime", Es(e));
  throw new Error("Unable to serialize " + e);
}
function Xs(e) {
  if (Oe && /*::typeof Buffer !== "undefined" && d != null && d instanceof Buffer &&*/
  Buffer.isBuffer(e)) return e.toString("utf8");
  if (typeof e == "string") return e;
  if (typeof Uint8Array < "u" && e instanceof Uint8Array) return Ge(ha(Us(e)));
  throw new Error("Bad input format: expected Buffer or string");
}
var Wn = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, Et = {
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
}, Ia = [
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
function vu(e, r) {
  for (var t = 1 - 2 * (e[r + 7] >>> 7), a = ((e[r + 7] & 127) << 4) + (e[r + 6] >>> 4 & 15), n = e[r + 6] & 15, i = 5; i >= 0; --i) n = n * 256 + e[r + i];
  return a == 2047 ? n == 0 ? t * (1 / 0) : NaN : (a == 0 ? a = -1022 : (a -= 1023, n += Math.pow(2, 52)), t * Math.pow(2, a - 52) * n);
}
function wu(e, r, t) {
  var a = (r < 0 || 1 / r == -1 / 0 ? 1 : 0) << 7, n = 0, i = 0, s = a ? -r : r;
  isFinite(s) ? s == 0 ? n = i = 0 : (n = Math.floor(Math.log(s) / Math.LN2), i = s * Math.pow(2, 52 - n), n <= -1023 && (!isFinite(i) || i < Math.pow(2, 52)) ? n = -1022 : (i -= Math.pow(2, 52), n += 1023)) : (n = 2047, i = isNaN(r) ? 26985 : 0);
  for (var f = 0; f <= 5; ++f, i /= 256) e[t + f] = i & 255;
  e[t + 6] = (n & 15) << 4 | i & 15, e[t + 7] = n >> 4 | a;
}
var nf = function(e) {
  for (var r = [], t = 10240, a = 0; a < e[0].length; ++a) if (e[0][a]) for (var n = 0, i = e[0][a].length; n < i; n += t) r.push.apply(r, e[0][a].slice(n, n + t));
  return r;
}, sf = Oe ? function(e) {
  return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(r) {
    return Buffer.isBuffer(r) ? r : Yr(r);
  })) : nf(e);
} : nf, ff = function(e, r, t) {
  for (var a = [], n = r; n < t; n += 2) a.push(String.fromCharCode(Hr(e, n)));
  return a.join("").replace(Gt, "");
}, Ys = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("utf16le", r, t).replace(Gt, "") : ff(e, r, t);
} : ff, of = function(e, r, t) {
  for (var a = [], n = r; n < r + t; ++n) a.push(("0" + e[n].toString(16)).slice(-2));
  return a.join("");
}, Po = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("hex", r, r + t) : of(e, r, t);
} : of, cf = function(e, r, t) {
  for (var a = [], n = r; n < t; n++) a.push(String.fromCharCode(za(e, n)));
  return a.join("");
}, Zn = Oe ? function(r, t, a) {
  return Buffer.isBuffer(r) ? r.toString("utf8", t, a) : cf(r, t, a);
} : cf, Lo = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Zn(e, r + 4, r + 4 + t - 1) : "";
}, Mo = Lo, Uo = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Zn(e, r + 4, r + 4 + t - 1) : "";
}, Wo = Uo, Ho = function(e, r) {
  var t = 2 * Qt(e, r);
  return t > 0 ? Zn(e, r + 4, r + 4 + t - 1) : "";
}, $o = Ho, Vo = function(r, t) {
  var a = Qt(r, t);
  return a > 0 ? Ys(r, t + 4, t + 4 + a) : "";
}, zo = Vo, jo = function(e, r) {
  var t = Qt(e, r);
  return t > 0 ? Zn(e, r + 4, r + 4 + t) : "";
}, Go = jo, Xo = function(e, r) {
  return vu(e, r);
}, bi = Xo, Ks = function(r) {
  return Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
};
Oe && (Mo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Lo(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, Wo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Uo(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, $o = function(r, t) {
  if (!Buffer.isBuffer(r)) return Ho(r, t);
  var a = 2 * r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a - 1);
}, zo = function(r, t) {
  if (!Buffer.isBuffer(r)) return Vo(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a);
}, Go = function(r, t) {
  if (!Buffer.isBuffer(r)) return jo(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf8", t + 4, t + 4 + a);
}, bi = function(r, t) {
  return Buffer.isBuffer(r) ? r.readDoubleLE(t) : Xo(r, t);
}, Ks = function(r) {
  return Buffer.isBuffer(r) || Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
});
var za = function(e, r) {
  return e[r];
}, Hr = function(e, r) {
  return e[r + 1] * 256 + e[r];
}, _u = function(e, r) {
  var t = e[r + 1] * 256 + e[r];
  return t < 32768 ? t : (65535 - t + 1) * -1;
}, Qt = function(e, r) {
  return e[r + 3] * (1 << 24) + (e[r + 2] << 16) + (e[r + 1] << 8) + e[r];
}, ga = function(e, r) {
  return e[r + 3] << 24 | e[r + 2] << 16 | e[r + 1] << 8 | e[r];
}, yu = function(e, r) {
  return e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3];
};
function An(e, r) {
  var t = "", a, n, i = [], s, f, o, c;
  switch (r) {
    case "dbcs":
      if (c = this.l, Oe && Buffer.isBuffer(this)) t = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else for (o = 0; o < e; ++o)
        t += String.fromCharCode(Hr(this, c)), c += 2;
      e *= 2;
      break;
    case "utf8":
      t = Zn(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2, t = Ys(this, this.l, this.l + e);
      break;
    case "wstr":
      return An.call(this, e, "dbcs");
    case "lpstr-ansi":
      t = Mo(this, this.l), e = 4 + Qt(this, this.l);
      break;
    case "lpstr-cp":
      t = Wo(this, this.l), e = 4 + Qt(this, this.l);
      break;
    case "lpwstr":
      t = $o(this, this.l), e = 4 + 2 * Qt(this, this.l);
      break;
    case "lpp4":
      e = 4 + Qt(this, this.l), t = zo(this, this.l), e & 2 && (e += 2);
      break;
    case "8lpp4":
      e = 4 + Qt(this, this.l), t = Go(this, this.l), e & 3 && (e += 4 - (e & 3));
      break;
    case "cstr":
      for (e = 0, t = ""; (s = za(this, this.l + e++)) !== 0; ) i.push(ci(s));
      t = i.join("");
      break;
    case "_wstr":
      for (e = 0, t = ""; (s = Hr(this, this.l + e)) !== 0; )
        i.push(ci(s)), e += 2;
      e += 2, t = i.join("");
      break;
    case "dbcs-cont":
      for (t = "", c = this.l, o = 0; o < e; ++o) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = za(this, c), this.l = c + 1, f = An.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ci(Hr(this, c))), c += 2;
      }
      t = i.join(""), e *= 2;
      break;
    case "cpstr":
    case "sbcs-cont":
      for (t = "", c = this.l, o = 0; o != e; ++o) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = za(this, c), this.l = c + 1, f = An.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ci(za(this, c))), c += 1;
      }
      t = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return a = za(this, this.l), this.l++, a;
        case 2:
          return a = (r === "i" ? _u : Hr)(this, this.l), this.l += 2, a;
        case 4:
        case -4:
          return r === "i" || !(this[this.l + 3] & 128) ? (a = (e > 0 ? ga : yu)(this, this.l), this.l += 4, a) : (n = Qt(this, this.l), this.l += 4, n);
        case 8:
        case -8:
          if (r === "f")
            return e == 8 ? n = bi(this, this.l) : n = bi([this[this.l + 7], this[this.l + 6], this[this.l + 5], this[this.l + 4], this[this.l + 3], this[this.l + 2], this[this.l + 1], this[this.l + 0]], 0), this.l += 8, n;
          e = 8;
        case 16:
          t = Po(this, this.l, e);
          break;
      }
  }
  return this.l += e, t;
}
var Eu = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255, e[t + 2] = r >>> 16 & 255, e[t + 3] = r >>> 24 & 255;
}, Su = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >> 8 & 255, e[t + 2] = r >> 16 & 255, e[t + 3] = r >> 24 & 255;
}, Tu = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255;
};
function ku(e, r, t) {
  var a = 0, n = 0;
  if (t === "dbcs") {
    for (n = 0; n != r.length; ++n) Tu(this, r.charCodeAt(n), this.l + 2 * n);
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
      a = 4, Eu(this, r, this.l);
      break;
    case 8:
      if (a = 8, t === "f") {
        wu(this, r, this.l);
        break;
      }
    case 16:
      break;
    case -4:
      a = 4, Su(this, r, this.l);
      break;
  }
  return this.l += a, this;
}
function Yo(e, r) {
  var t = Po(this, this.l, e.length >> 1);
  if (t !== e) throw new Error(r + "Expected " + e + " saw " + t);
  this.l += e.length >> 1;
}
function bt(e, r) {
  e.l = r, e.read_shift = /*::(*/
  An, e.chk = Yo, e.write_shift = ku;
}
function Wt(e, r) {
  e.l += r;
}
function Z(e) {
  var r = ia(e);
  return bt(r, 0), r;
}
function Kr(e, r, t) {
  if (e) {
    var a, n, i;
    bt(e, e.l || 0);
    for (var s = e.length, f = 0, o = 0; e.l < s; ) {
      f = e.read_shift(1), f & 128 && (f = (f & 127) + ((e.read_shift(1) & 127) << 7));
      var c = Gn[f] || Gn[65535];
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
    return bt(l, 0), l;
  }, a = t(r), n = function() {
    a && (a.length > a.l && (a = a.slice(0, a.l), a.l = a.length), a.length > 0 && e.push(a), a = null);
  }, i = function(c) {
    return a && c < a.length - a.l ? a : (n(), a = t(Math.max(c + 1, r)));
  }, s = function() {
    return n(), kt(e);
  }, f = function(c) {
    n(), a = c, a.l == null && (a.l = a.length), i(r);
  };
  return { next: i, push: f, end: s, _bufs: e };
}
function te(e, r, t, a) {
  var n = +r, i;
  if (!isNaN(n)) {
    a || (a = Gn[n].p || (t || []).length || 0), i = 1 + (n >= 128 ? 1 : 0) + 1, a >= 128 && ++i, a >= 16384 && ++i, a >= 2097152 && ++i;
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
    a > 0 && Ks(t) && e.push(t);
  }
}
function Fn(e, r, t) {
  var a = Qe(e);
  if (r.s ? (a.cRel && (a.c += r.s.c), a.rRel && (a.r += r.s.r)) : (a.cRel && (a.c += r.c), a.rRel && (a.r += r.r)), !t || t.biff < 12) {
    for (; a.c >= 256; ) a.c -= 256;
    for (; a.r >= 65536; ) a.r -= 65536;
  }
  return a;
}
function lf(e, r, t) {
  var a = Qe(e);
  return a.s = Fn(a.s, r.s, t), a.e = Fn(a.e, r.s, t), a;
}
function bn(e, r) {
  if (e.cRel && e.c < 0)
    for (e = Qe(e); e.c < 0; ) e.c += r > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = Qe(e); e.r < 0; ) e.r += r > 8 ? 1048576 : r > 5 ? 65536 : 16384;
  var t = Se(e);
  return !e.cRel && e.cRel != null && (t = bu(t)), !e.rRel && e.rRel != null && (t = Au(t)), t;
}
function as(e, r) {
  return e.s.r == 0 && !e.s.rRel && e.e.r == (r.biff >= 12 ? 1048575 : r.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + nt(e.s.c) + ":" + (e.e.cRel ? "" : "$") + nt(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (r.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + xt(e.s.r) + ":" + (e.e.rRel ? "" : "$") + xt(e.e.r) : bn(e.s, r.biff) + ":" + bn(e.e, r.biff);
}
function Js(e) {
  return parseInt(Fu(e), 10) - 1;
}
function xt(e) {
  return "" + (e + 1);
}
function Au(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Fu(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function Zs(e) {
  for (var r = Cu(e), t = 0, a = 0; a !== r.length; ++a) t = 26 * t + r.charCodeAt(a) - 64;
  return t - 1;
}
function nt(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var r = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) r = String.fromCharCode((e - 1) % 26 + 65) + r;
  return r;
}
function bu(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function Cu(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Ou(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function it(e) {
  for (var r = 0, t = 0, a = 0; a < e.length; ++a) {
    var n = e.charCodeAt(a);
    n >= 48 && n <= 57 ? r = 10 * r + (n - 48) : n >= 65 && n <= 90 && (t = 26 * t + (n - 64));
  }
  return { c: t - 1, r: r - 1 };
}
function Se(e) {
  for (var r = e.c + 1, t = ""; r; r = (r - 1) / 26 | 0) t = String.fromCharCode((r - 1) % 26 + 65) + t;
  return t + (e.r + 1);
}
function Kt(e) {
  var r = e.indexOf(":");
  return r == -1 ? { s: it(e), e: it(e) } : { s: it(e.slice(0, r)), e: it(e.slice(r + 1)) };
}
function Fe(e, r) {
  return typeof r > "u" || typeof r == "number" ? Fe(e.s, e.e) : (typeof e != "string" && (e = Se(e)), typeof r != "string" && (r = Se(r)), e == r ? e : e + ":" + r);
}
function We(e) {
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
function hf(e, r) {
  var t = e.t == "d" && r instanceof Date;
  if (e.z != null) try {
    return e.w = gr(e.z, t ? St(r) : r);
  } catch {
  }
  try {
    return e.w = gr((e.XF || {}).numFmtId || (t ? 14 : 0), t ? St(r) : r);
  } catch {
    return "" + r;
  }
}
function Gr(e, r, t) {
  return e == null || e.t == null || e.t == "z" ? "" : e.w !== void 0 ? e.w : (e.t == "d" && !e.z && t && t.dateNF && (e.z = t.dateNF), e.t == "e" ? Jr[e.v] || e.v : r == null ? hf(e, e.v) : hf(e, r));
}
function ua(e, r) {
  var t = r && r.sheet ? r.sheet : "Sheet1", a = {};
  return a[t] = e, { SheetNames: [t], Sheets: a };
}
function Ko(e, r, t) {
  var a = t || {}, n = e ? Array.isArray(e) : a.dense, i = e || (n ? [] : {}), s = 0, f = 0;
  if (i && a.origin != null) {
    if (typeof a.origin == "number") s = a.origin;
    else {
      var o = typeof a.origin == "string" ? it(a.origin) : a.origin;
      s = o.r, f = o.c;
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var c = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var l = We(i["!ref"]);
    c.s.c = l.s.c, c.s.r = l.s.r, c.e.c = Math.max(c.e.c, l.e.c), c.e.r = Math.max(c.e.r, l.e.r), s == -1 && (c.e.r = s = l.e.r + 1);
  }
  for (var h = 0; h != r.length; ++h)
    if (r[h]) {
      if (!Array.isArray(r[h])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var u = 0; u != r[h].length; ++u)
        if (!(typeof r[h][u] > "u")) {
          var d = { v: r[h][u] }, p = s + h, x = f + u;
          if (c.s.r > p && (c.s.r = p), c.s.c > x && (c.s.c = x), c.e.r < p && (c.e.r = p), c.e.c < x && (c.e.c = x), r[h][u] && typeof r[h][u] == "object" && !Array.isArray(r[h][u]) && !(r[h][u] instanceof Date)) d = r[h][u];
          else if (Array.isArray(d.v) && (d.f = r[h][u][1], d.v = d.v[0]), d.v === null)
            if (d.f) d.t = "n";
            else if (a.nullError)
              d.t = "e", d.v = 0;
            else if (a.sheetStubs) d.t = "z";
            else continue;
          else typeof d.v == "number" ? d.t = "n" : typeof d.v == "boolean" ? d.t = "b" : d.v instanceof Date ? (d.z = a.dateNF || Ee[14], a.cellDates ? (d.t = "d", d.w = gr(d.z, St(d.v))) : (d.t = "n", d.v = St(d.v), d.w = gr(d.z, d.v))) : d.t = "s";
          if (n)
            i[p] || (i[p] = []), i[p][x] && i[p][x].z && (d.z = i[p][x].z), i[p][x] = d;
          else {
            var g = Se({ c: x, r: p });
            i[g] && i[g].z && (d.z = i[g].z), i[g] = d;
          }
        }
    }
  return c.s.c < 1e7 && (i["!ref"] = Fe(c)), i;
}
function sn(e, r) {
  return Ko(null, e, r);
}
function Iu(e) {
  return e.read_shift(4, "i");
}
function kr(e, r) {
  return r || (r = Z(4)), r.write_shift(4, e), r;
}
function Ut(e) {
  var r = e.read_shift(4);
  return r === 0 ? "" : e.read_shift(r, "dbcs");
}
function At(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(4 + 2 * e.length)), r.write_shift(4, e.length), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
function Nu(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function Bu(e, r) {
  return r || (r = Z(4)), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function qs(e, r) {
  var t = e.l, a = e.read_shift(1), n = Ut(e), i = [], s = { t: n, h: n };
  if (a & 1) {
    for (var f = e.read_shift(4), o = 0; o != f; ++o) i.push(Nu(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return e.l = t + r, s;
}
function Du(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(15 + 4 * e.t.length)), r.write_shift(1, 0), At(e.t, r), t ? r.slice(0, r.l) : r;
}
var Ru = qs;
function Pu(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(23 + 4 * e.t.length)), r.write_shift(1, 1), At(e.t, r), r.write_shift(4, 1), Bu({}, r), t ? r.slice(0, r.l) : r;
}
function mr(e) {
  var r = e.read_shift(4), t = e.read_shift(2);
  return t += e.read_shift(1) << 16, e.l++, { c: r, iStyleRef: t };
}
function Na(e, r) {
  return r == null && (r = Z(8)), r.write_shift(-4, e.c), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
function Ba(e) {
  var r = e.read_shift(2);
  return r += e.read_shift(1) << 16, e.l++, { c: -1, iStyleRef: r };
}
function Da(e, r) {
  return r == null && (r = Z(4)), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
var Lu = Ut, Jo = At;
function Qs(e) {
  var r = e.read_shift(4);
  return r === 0 || r === 4294967295 ? "" : e.read_shift(r, "dbcs");
}
function Ci(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(127)), r.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
var Mu = Ut, Ss = Qs, e0 = Ci;
function t0(e) {
  var r = e.slice(e.l, e.l + 4), t = r[0] & 1, a = r[0] & 2;
  e.l += 4;
  var n = a === 0 ? bi([0, 0, 0, 0, r[0] & 252, r[1], r[2], r[3]], 0) : ga(r, 0) >> 2;
  return t ? n / 100 : n;
}
function Zo(e, r) {
  r == null && (r = Z(4));
  var t = 0, a = 0, n = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? a = 1 : n == (n | 0) && n >= -536870912 && n < 1 << 29 && (a = 1, t = 1), a) r.write_shift(-4, ((t ? n : e) << 2) + (t + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function qo(e) {
  var r = { s: {}, e: {} };
  return r.s.r = e.read_shift(4), r.e.r = e.read_shift(4), r.s.c = e.read_shift(4), r.e.c = e.read_shift(4), r;
}
function Uu(e, r) {
  return r || (r = Z(16)), r.write_shift(4, e.s.r), r.write_shift(4, e.e.r), r.write_shift(4, e.s.c), r.write_shift(4, e.e.c), r;
}
var Ra = qo, fn = Uu;
function Mt(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function Aa(e, r) {
  return (r || Z(8)).write_shift(8, e, "f");
}
function Wu(e) {
  var r = {}, t = e.read_shift(1), a = t >>> 1, n = e.read_shift(1), i = e.read_shift(2, "i"), s = e.read_shift(1), f = e.read_shift(1), o = e.read_shift(1);
  switch (e.l++, a) {
    case 0:
      r.auto = 1;
      break;
    case 1:
      r.index = n;
      var c = _a[n];
      c && (r.rgb = $n(c));
      break;
    case 2:
      r.rgb = $n([s, f, o]);
      break;
    case 3:
      r.theme = n;
      break;
  }
  return i != 0 && (r.tint = i > 0 ? i / 32767 : i / 32768), r;
}
function Oi(e, r) {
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
function Hu(e) {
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
function $u(e, r) {
  r || (r = Z(2));
  var t = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
  return r.write_shift(1, t), r.write_shift(1, 0), r;
}
function Qo(e, r) {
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
function Vu(e) {
  return Qo(e, 1);
}
function zu(e) {
  return Qo(e, 2);
}
var r0 = 2, Xt = 3, hi = 11, uf = 12, Ii = 19, ui = 64, ju = 65, Gu = 71, Xu = 4108, Yu = 4126, Tt = 80, ec = 81, Ku = [Tt, ec], Ts = {
  /*::[*/
  1: { n: "CodePage", t: r0 },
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
  11: { n: "ScaleCrop", t: hi },
  /*::[*/
  12: {
    n: "HeadingPairs",
    t: Xu
    /* VT_VECTOR | VT_VARIANT */
  },
  /*::[*/
  13: {
    n: "TitlesOfParts",
    t: Yu
    /* VT_VECTOR | VT_LPSTR */
  },
  /*::[*/
  14: { n: "Manager", t: Tt },
  /*::[*/
  15: { n: "Company", t: Tt },
  /*::[*/
  16: { n: "LinksUpToDate", t: hi },
  /*::[*/
  17: { n: "CharacterCount", t: Xt },
  /*::[*/
  19: { n: "SharedDoc", t: hi },
  /*::[*/
  22: { n: "HyperlinksChanged", t: hi },
  /*::[*/
  23: { n: "AppVersion", t: Xt, p: "version" },
  /*::[*/
  24: { n: "DigSig", t: ju },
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
  2147483648: { n: "Locale", t: Ii },
  /*::[*/
  2147483651: { n: "Behavior", t: Ii },
  /*::[*/
  1919054434: {}
}, ks = {
  /*::[*/
  1: { n: "CodePage", t: r0 },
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
  10: { n: "EditTime", t: ui },
  /*::[*/
  11: { n: "LastPrinted", t: ui },
  /*::[*/
  12: { n: "CreatedDate", t: ui },
  /*::[*/
  13: { n: "ModifiedDate", t: ui },
  /*::[*/
  14: { n: "PageCount", t: Xt },
  /*::[*/
  15: { n: "WordCount", t: Xt },
  /*::[*/
  16: { n: "CharCount", t: Xt },
  /*::[*/
  17: { n: "Thumbnail", t: Gu },
  /*::[*/
  18: { n: "Application", t: Tt },
  /*::[*/
  19: { n: "DocSecurity", t: Xt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Ii },
  /*::[*/
  2147483651: { n: "Behavior", t: Ii },
  /*::[*/
  1919054434: {}
}, df = {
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
}, Ju = [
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
function Zu(e) {
  return e.map(function(r) {
    return [r >> 16 & 255, r >> 8 & 255, r & 255];
  });
}
var qu = /* @__PURE__ */ Zu([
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
]), _a = /* @__PURE__ */ Qe(qu), Jr = {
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
}, tc = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255
}, As = {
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
}, di = {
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
function a0() {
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
function Qu(e) {
  var r = a0();
  if (!e || !e.match) return r;
  var t = {};
  if ((e.match(Ht) || []).forEach(function(a) {
    var n = Te(a);
    switch (n[0].replace(cu, "<")) {
      case "<?xml":
        break;
      case "<Types":
        r.xmlns = n["xmlns" + (n[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        t[n.Extension] = n.ContentType;
        break;
      case "<Override":
        r[As[n.ContentType]] !== void 0 && r[As[n.ContentType]].push(n.PartName);
        break;
    }
  }), r.xmlns !== Et.CT) throw new Error("Unknown Namespace: " + r.xmlns);
  return r.calcchain = r.calcchains.length > 0 ? r.calcchains[0] : "", r.sst = r.strs.length > 0 ? r.strs[0] : "", r.style = r.styles.length > 0 ? r.styles[0] : "", r.defaults = t, delete r.calcchains, r;
}
function rc(e, r) {
  var t = Qh(As), a = [], n;
  a[a.length] = pt, a[a.length] = ce("Types", null, {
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
      ContentType: di[o][r.bookType] || di[o].xlsx
    }));
  }, s = function(o) {
    (e[o] || []).forEach(function(c) {
      a[a.length] = ce("Override", null, {
        PartName: (c[0] == "/" ? "" : "/") + c,
        ContentType: di[o][r.bookType] || di[o].xlsx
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
var Be = {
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
function Hn(e) {
  var r = e.lastIndexOf("/");
  return e.slice(0, r + 1) + "_rels/" + e.slice(r + 1) + ".rels";
}
function Cn(e, r) {
  var t = { "!id": {} };
  if (!e) return t;
  r.charAt(0) !== "/" && (r = "/" + r);
  var a = {};
  return (e.match(Ht) || []).forEach(function(n) {
    var i = Te(n);
    if (i[0] === "<Relationship") {
      var s = {};
      s.Type = i.Type, s.Target = i.Target, s.Id = i.Id, i.TargetMode && (s.TargetMode = i.TargetMode);
      var f = i.TargetMode === "External" ? i.Target : Tn(i.Target, r);
      t[f] = s, a[i.Id] = s;
    }
  }), t["!id"] = a, t;
}
function Ka(e) {
  var r = [pt, ce("Relationships", null, {
    //'xmlns:ns0': XMLNS.RELS,
    xmlns: Et.RELS
  })];
  return ct(e["!id"]).forEach(function(t) {
    r[r.length] = ce("Relationship", null, e["!id"][t]);
  }), r.length > 2 && (r[r.length] = "</Relationships>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function ze(e, r, t, a, n, i) {
  if (n || (n = {}), e["!id"] || (e["!id"] = {}), e["!idx"] || (e["!idx"] = 1), r < 0) for (r = e["!idx"]; e["!id"]["rId" + r]; ++r)
    ;
  if (e["!idx"] = r + 1, n.Id = "rId" + r, n.Type = a, n.Target = t, [Be.HLINK, Be.XPATH, Be.XMISS].indexOf(n.Type) > -1 && (n.TargetMode = "External"), e["!id"][n.Id]) throw new Error("Cannot rewrite rId " + r);
  return e["!id"][n.Id] = n, e[("/" + n.Target).replace("//", "/")] = n, r;
}
var e1 = "application/vnd.oasis.opendocument.spreadsheet";
function t1(e, r) {
  for (var t = Xs(e), a, n; a = Wn.exec(t); ) switch (a[3]) {
    case "manifest":
      break;
    case "file-entry":
      if (n = Te(a[0], !1), n.path == "/" && n.type !== e1) throw new Error("This OpenDocument is not a spreadsheet");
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
function r1(e) {
  var r = [pt];
  r.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), r.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
  for (var t = 0; t < e.length; ++t) r.push('  <manifest:file-entry manifest:full-path="' + e[t][0] + '" manifest:media-type="' + e[t][1] + `"/>
`);
  return r.push("</manifest:manifest>"), r.join("");
}
function xf(e, r, t) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (t || "odf") + "#" + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function a1(e, r) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function n1(e) {
  var r = [pt];
  r.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var t = 0; t != e.length; ++t)
    r.push(xf(e[t][0], e[t][1])), r.push(a1("", e[t][0]));
  return r.push(xf("", "Document", "pkg")), r.push("</rdf:RDF>"), r.join("");
}
function ac() {
  return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + Si.version + "</meta:generator></office:meta></office:document-meta>";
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
], i1 = /* @__PURE__ */ function() {
  for (var e = new Array(pr.length), r = 0; r < pr.length; ++r) {
    var t = pr[r], a = "(?:" + t[0].slice(0, t[0].indexOf(":")) + ":)" + t[0].slice(t[0].indexOf(":") + 1);
    e[r] = new RegExp("<" + a + "[^>]*>([\\s\\S]*?)</" + a + ">");
  }
  return e;
}();
function nc(e) {
  var r = {};
  e = Ge(e);
  for (var t = 0; t < pr.length; ++t) {
    var a = pr[t], n = e.match(i1[t]);
    n != null && n.length > 0 && (r[a[1]] = Ue(n[1])), a[2] === "date" && r[a[1]] && (r[a[1]] = qe(r[a[1]]));
  }
  return r;
}
function ns(e, r, t, a, n) {
  n[e] != null || r == null || r === "" || (n[e] = r, r = je(r), a[a.length] = t ? ce(e, r, t) : Ct(e, r));
}
function ic(e, r) {
  var t = r || {}, a = [pt, ce("cp:coreProperties", null, {
    //'xmlns': XMLNS.CORE_PROPS,
    "xmlns:cp": Et.CORE_PROPS,
    "xmlns:dc": Et.dc,
    "xmlns:dcterms": Et.dcterms,
    "xmlns:dcmitype": Et.dcmitype,
    "xmlns:xsi": Et.xsi
  })], n = {};
  if (!e && !t.Props) return a.join("");
  e && (e.CreatedDate != null && ns("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : Es(e.CreatedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n), e.ModifiedDate != null && ns("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : Es(e.ModifiedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n));
  for (var i = 0; i != pr.length; ++i) {
    var s = pr[i], f = t.Props && t.Props[s[1]] != null ? t.Props[s[1]] : e ? e[s[1]] : null;
    f === !0 ? f = "1" : f === !1 ? f = "0" : typeof f == "number" && (f = String(f)), f != null && ns(s[0], f, null, a, n);
  }
  return a.length > 2 && (a[a.length] = "</cp:coreProperties>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var ya = [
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
], sc = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames"
];
function fc(e, r, t, a) {
  var n = [];
  if (typeof e == "string") n = af(e, a);
  else for (var i = 0; i < e.length; ++i) n = n.concat(e[i].map(function(l) {
    return { v: l };
  }));
  var s = typeof r == "string" ? af(r, a).map(function(l) {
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
function s1(e, r, t) {
  var a = {};
  return r || (r = {}), e = Ge(e), ya.forEach(function(n) {
    var i = (e.match(Mn(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        i && (r[n[1]] = Ue(i));
        break;
      case "bool":
        r[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"));
        s && s.length > 0 && (a[n[1]] = s[1]);
        break;
    }
  }), a.HeadingPairs && a.TitlesOfParts && fc(a.HeadingPairs, a.TitlesOfParts, r, t), r;
}
function oc(e) {
  var r = [], t = ce;
  return e || (e = {}), e.Application = "SheetJS", r[r.length] = pt, r[r.length] = ce("Properties", null, {
    xmlns: Et.EXT_PROPS,
    "xmlns:vt": Et.vt
  }), ya.forEach(function(a) {
    if (e[a[1]] !== void 0) {
      var n;
      switch (a[2]) {
        case "string":
          n = je(String(e[a[1]]));
          break;
        case "bool":
          n = e[a[1]] ? "true" : "false";
          break;
      }
      n !== void 0 && (r[r.length] = t(a[0], n));
    }
  }), r[r.length] = t("HeadingPairs", t("vt:vector", t("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + t("vt:variant", t("vt:i4", String(e.Worksheets))), { size: 2, baseType: "variant" })), r[r.length] = t("TitlesOfParts", t("vt:vector", e.SheetNames.map(function(a) {
    return "<vt:lpstr>" + je(a) + "</vt:lpstr>";
  }).join(""), { size: e.Worksheets, baseType: "lpstr" })), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var f1 = /<[^>]+>[^<]*/g;
function o1(e, r) {
  var t = {}, a = "", n = e.match(f1);
  if (n) for (var i = 0; i != n.length; ++i) {
    var s = n[i], f = Te(s);
    switch (f[0]) {
      case "<?xml":
        break;
      case "<Properties":
        break;
      case "<property":
        a = Ue(f.name);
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
              t[a] = Ue(l);
              break;
            case "bool":
              t[a] = Ze(l);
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
              t[a] = qe(l);
              break;
            case "cy":
            case "error":
              t[a] = Ue(l);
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
function cc(e) {
  var r = [pt, ce("Properties", null, {
    xmlns: Et.CUST_PROPS,
    "xmlns:vt": Et.vt
  })];
  if (!e) return r.join("");
  var t = 1;
  return ct(e).forEach(function(n) {
    ++t, r[r.length] = ce("property", mu(e[n]), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: t,
      name: je(n)
    });
  }), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var Fs = {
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
}, is;
function c1(e, r, t) {
  is || (is = Hi(Fs)), r = is[r] || r, e[r] = t;
}
function l1(e, r) {
  var t = [];
  return ct(Fs).map(function(a) {
    for (var n = 0; n < pr.length; ++n) if (pr[n][1] == a) return pr[n];
    for (n = 0; n < ya.length; ++n) if (ya[n][1] == a) return ya[n];
    throw a;
  }).forEach(function(a) {
    if (e[a[1]] != null) {
      var n = r && r.Props && r.Props[a[1]] != null ? r.Props[a[1]] : e[a[1]];
      switch (a[2]) {
        case "date":
          n = new Date(n).toISOString().replace(/\.\d*Z/, "Z");
          break;
      }
      typeof n == "number" ? n = String(n) : n === !0 || n === !1 ? n = n ? "1" : "0" : n instanceof Date && (n = new Date(n).toISOString().replace(/\.\d*Z/, "")), t.push(Ct(Fs[a[1]] || a[1], n));
    }
  }), ce("DocumentProperties", t.join(""), { xmlns: qt.o });
}
function h1(e, r) {
  var t = ["Worksheets", "SheetNames"], a = "CustomDocumentProperties", n = [];
  return e && ct(e).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      for (var s = 0; s < pr.length; ++s) if (i == pr[s][1]) return;
      for (s = 0; s < ya.length; ++s) if (i == ya[s][1]) return;
      for (s = 0; s < t.length; ++s) if (i == t[s]) return;
      var f = e[i], o = "string";
      typeof f == "number" ? (o = "float", f = String(f)) : f === !0 || f === !1 ? (o = "boolean", f = f ? "1" : "0") : f = String(f), n.push(ce(Q0(i), f, { "dt:dt": o }));
    }
  }), r && ct(r).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(r, i) && !(e && Object.prototype.hasOwnProperty.call(e, i))) {
      var s = r[i], f = "string";
      typeof s == "number" ? (f = "float", s = String(s)) : s === !0 || s === !1 ? (f = "boolean", s = s ? "1" : "0") : s instanceof Date ? (f = "dateTime.tz", s = s.toISOString()) : s = String(s), n.push(ce(Q0(i), s, { "dt:dt": f }));
    }
  }), "<" + a + ' xmlns="' + qt.o + '">' + n.join("") + "</" + a + ">";
}
function n0(e) {
  var r = e.read_shift(4), t = e.read_shift(4);
  return new Date((t / 1e7 * Math.pow(2, 32) + r / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
}
function u1(e) {
  var r = typeof e == "string" ? new Date(Date.parse(e)) : e, t = r.getTime() / 1e3 + 11644473600, a = t % Math.pow(2, 32), n = (t - a) / Math.pow(2, 32);
  a *= 1e7, n *= 1e7;
  var i = a / Math.pow(2, 32) | 0;
  i > 0 && (a = a % Math.pow(2, 32), n += i);
  var s = Z(8);
  return s.write_shift(4, a), s.write_shift(4, n), s;
}
function lc(e, r, t) {
  var a = e.l, n = e.read_shift(0, "lpstr-cp");
  if (t) for (; e.l - a & 3; ) ++e.l;
  return n;
}
function hc(e, r, t) {
  var a = e.read_shift(0, "lpwstr");
  return a;
}
function uc(e, r, t) {
  return r === 31 ? hc(e) : lc(e, r, t);
}
function bs(e, r, t) {
  return uc(e, r, t === !1 ? 0 : 4);
}
function d1(e, r) {
  if (!r) throw new Error("VtUnalignedString must have positive length");
  return uc(e, r, 0);
}
function x1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) {
    var n = e.l;
    t[a] = e.read_shift(0, "lpwstr").replace(Gt, ""), e.l - n & 2 && (e.l += 2);
  }
  return t;
}
function p1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) t[a] = e.read_shift(0, "lpstr-cp").replace(Gt, "");
  return t;
}
function g1(e) {
  var r = e.l, t = Ni(e, ec);
  e[e.l] == 0 && e[e.l + 1] == 0 && e.l - r & 2 && (e.l += 2);
  var a = Ni(e, Xt);
  return [t, a];
}
function m1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a < r / 2; ++a) t.push(g1(e));
  return t;
}
function pf(e, r) {
  for (var t = e.read_shift(4), a = {}, n = 0; n != t; ++n) {
    var i = e.read_shift(4), s = e.read_shift(4);
    a[i] = e.read_shift(s, r === 1200 ? "utf16le" : "utf8").replace(Gt, "").replace(Sn, "!"), r === 1200 && s % 2 && (e.l += 2);
  }
  return e.l & 3 && (e.l = e.l >> 3 << 2), a;
}
function dc(e) {
  var r = e.read_shift(4), t = e.slice(e.l, e.l + r);
  return e.l += r, (r & 3) > 0 && (e.l += 4 - (r & 3) & 3), t;
}
function v1(e) {
  var r = {};
  return r.Size = e.read_shift(4), e.l += r.Size + 3 - (r.Size - 1) % 4, r;
}
function Ni(e, r, t) {
  var a = e.read_shift(2), n, i = t || {};
  if (e.l += 2, r !== uf && a !== r && Ku.indexOf(r) === -1 && !((r & 65534) == 4126 && (a & 65534) == 4126))
    throw new Error("Expected type " + r + " saw " + a);
  switch (r === uf ? a : r) {
    case 2:
      return n = e.read_shift(2, "i"), i.raw || (e.l += 2), n;
    case 3:
      return n = e.read_shift(4, "i"), n;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      return n = e.read_shift(4), n;
    case 30:
      return lc(e, a, 4).replace(Gt, "");
    case 31:
      return hc(e);
    case 64:
      return n0(e);
    case 65:
      return dc(e);
    case 71:
      return v1(e);
    case 80:
      return bs(e, a, !i.raw).replace(Gt, "");
    case 81:
      return d1(
        e,
        a
        /*, 4*/
      ).replace(Gt, "");
    case 4108:
      return m1(e);
    case 4126:
    case 4127:
      return a == 4127 ? x1(e) : p1(e);
    default:
      throw new Error("TypedPropertyValue unrecognized type " + r + " " + a);
  }
}
function gf(e, r) {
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
      a = u1(r);
      break;
    case 31:
    case 80:
      for (a = Z(4 + 2 * (r.length + 1) + (r.length % 2 ? 0 : 2)), a.write_shift(4, r.length + 1), a.write_shift(0, r, "dbcs"); a.l != a.length; ) a.write_shift(1, 0);
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + r);
  }
  return kt([t, a]);
}
function mf(e, r) {
  var t = e.l, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0, f = 0, o = -1, c = {};
  for (s = 0; s != n; ++s) {
    var l = e.read_shift(4), h = e.read_shift(4);
    i[s] = [l, h + t];
  }
  i.sort(function(E, v) {
    return E[1] - v[1];
  });
  var u = {};
  for (s = 0; s != n; ++s) {
    if (e.l !== i[s][1]) {
      var d = !0;
      if (s > 0 && r) switch (r[i[s - 1][0]].t) {
        case 2:
          e.l + 2 === i[s][1] && (e.l += 2, d = !1);
          break;
        case 80:
          e.l <= i[s][1] && (e.l = i[s][1], d = !1);
          break;
        case 4108:
          e.l <= i[s][1] && (e.l = i[s][1], d = !1);
          break;
      }
      if ((!r || s == 0) && e.l <= i[s][1] && (d = !1, e.l = i[s][1]), d) throw new Error("Read Error: Expected address " + i[s][1] + " at " + e.l + " :" + s);
    }
    if (r) {
      var p = r[i[s][0]];
      if (u[p.n] = Ni(e, p.t, { raw: !0 }), p.p === "version" && (u[p.n] = String(u[p.n] >> 16) + "." + ("0000" + String(u[p.n] & 65535)).slice(-4)), p.n == "CodePage") switch (u[p.n]) {
        case 0:
          u[p.n] = 1252;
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
          yr(f = u[p.n] >>> 0 & 65535);
          break;
        default:
          throw new Error("Unsupported CodePage: " + u[p.n]);
      }
    } else if (i[s][0] === 1) {
      if (f = u.CodePage = Ni(e, r0), yr(f), o !== -1) {
        var x = e.l;
        e.l = i[o][1], c = pf(e, f), e.l = x;
      }
    } else if (i[s][0] === 0) {
      if (f === 0) {
        o = s, e.l = i[s + 1][1];
        continue;
      }
      c = pf(e, f);
    } else {
      var g = c[i[s][0]], w;
      switch (e[e.l]) {
        case 65:
          e.l += 4, w = dc(e);
          break;
        case 30:
          e.l += 4, w = bs(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4, w = bs(e, e[e.l - 4]).replace(/\u0000+$/, "");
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
          e.l += 4, w = ut(e, 4);
          break;
        case 64:
          e.l += 4, w = qe(n0(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      u[g] = w;
    }
  }
  return e.l = t + a, u;
}
var xc = ["CodePage", "Thumbnail", "_PID_LINKBASE", "_PID_HLINKS", "SystemIdentifier", "FMTID"];
function w1(e) {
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
function vf(e, r, t) {
  var a = Z(8), n = [], i = [], s = 8, f = 0, o = Z(8), c = Z(8);
  if (o.write_shift(4, 2), o.write_shift(4, 1200), c.write_shift(4, 1), i.push(o), n.push(c), s += 8 + o.length, !r) {
    c = Z(8), c.write_shift(4, 0), n.unshift(c);
    var l = [Z(4)];
    for (l[0].write_shift(4, e.length), f = 0; f < e.length; ++f) {
      var h = e[f][0];
      for (o = Z(8 + 2 * (h.length + 1) + (h.length % 2 ? 0 : 2)), o.write_shift(4, f + 2), o.write_shift(4, h.length + 1), o.write_shift(0, h, "dbcs"); o.l != o.length; ) o.write_shift(1, 0);
      l.push(o);
    }
    o = kt(l), i.unshift(o), s += 8 + o.length;
  }
  for (f = 0; f < e.length; ++f)
    if (!(r && !r[e[f][0]]) && !(xc.indexOf(e[f][0]) > -1 || sc.indexOf(e[f][0]) > -1) && e[f][1] != null) {
      var u = e[f][1], d = 0;
      if (r) {
        d = +r[e[f][0]];
        var p = t[d];
        if (p.p == "version" && typeof u == "string") {
          var x = u.split(".");
          u = (+x[0] << 16) + (+x[1] || 0);
        }
        o = gf(p.t, u);
      } else {
        var g = w1(u);
        g == -1 && (g = 31, u = String(u)), o = gf(g, u);
      }
      i.push(o), c = Z(8), c.write_shift(4, r ? d : 2 + f), n.push(c), s += 8 + o.length;
    }
  var w = 8 * (i.length + 1);
  for (f = 0; f < i.length; ++f)
    n[f].write_shift(4, w), w += i[f].length;
  return a.write_shift(4, s), a.write_shift(4, i.length), kt([a].concat(n).concat(i));
}
function wf(e, r, t) {
  var a = e.content;
  if (!a) return {};
  bt(a, 0);
  var n, i, s, f, o = 0;
  a.chk("feff", "Byte Order: "), a.read_shift(2);
  var c = a.read_shift(4), l = a.read_shift(16);
  if (l !== we.utils.consts.HEADER_CLSID && l !== t) throw new Error("Bad PropertySet CLSID " + l);
  if (n = a.read_shift(4), n !== 1 && n !== 2) throw new Error("Unrecognized #Sets: " + n);
  if (i = a.read_shift(16), f = a.read_shift(4), n === 1 && f !== a.l) throw new Error("Length mismatch: " + f + " !== " + a.l);
  n === 2 && (s = a.read_shift(16), o = a.read_shift(4));
  var h = mf(a, r), u = { SystemIdentifier: c };
  for (var d in h) u[d] = h[d];
  if (u.FMTID = i, n === 1) return u;
  if (o - a.l == 2 && (a.l += 2), a.l !== o) throw new Error("Length mismatch 2: " + a.l + " !== " + o);
  var p;
  try {
    p = mf(a, null);
  } catch {
  }
  for (d in p) u[d] = p[d];
  return u.FMTID = [i, s], u;
}
function _f(e, r, t, a, n, i) {
  var s = Z(n ? 68 : 48), f = [s];
  s.write_shift(2, 65534), s.write_shift(2, 0), s.write_shift(4, 842412599), s.write_shift(16, we.utils.consts.HEADER_CLSID, "hex"), s.write_shift(4, n ? 2 : 1), s.write_shift(16, r, "hex"), s.write_shift(4, n ? 68 : 48);
  var o = vf(e, t, a);
  if (f.push(o), n) {
    var c = vf(n, null, null);
    s.write_shift(16, i, "hex"), s.write_shift(4, 68 + o.length), f.push(c);
  }
  return kt(f);
}
function Qr(e, r) {
  return e.read_shift(r), null;
}
function _1(e, r) {
  r || (r = Z(e));
  for (var t = 0; t < e; ++t) r.write_shift(1, 0);
  return r;
}
function y1(e, r, t) {
  for (var a = [], n = e.l + r; e.l < n; ) a.push(t(e, n - e.l));
  if (n !== e.l) throw new Error("Slurp error");
  return a;
}
function ut(e, r) {
  return e.read_shift(r) === 1;
}
function jt(e, r) {
  return r || (r = Z(2)), r.write_shift(2, +!!e), r;
}
function vt(e) {
  return e.read_shift(2, "u");
}
function xr(e, r) {
  return r || (r = Z(2)), r.write_shift(2, e), r;
}
function pc(e, r) {
  return y1(e, r, vt);
}
function E1(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return t === 1 ? r : r === 1;
}
function gc(e, r, t) {
  return t || (t = Z(2)), t.write_shift(1, r == "e" ? +e : +!!e), t.write_shift(1, r == "e" ? 1 : 0), t;
}
function qn(e, r, t) {
  var a = e.read_shift(t && t.biff >= 12 ? 2 : 1), n = "sbcs-cont";
  if (t && t.biff >= 8, !t || t.biff == 8) {
    var i = e.read_shift(1);
    i && (n = "dbcs-cont");
  } else t.biff == 12 && (n = "wstr");
  t.biff >= 2 && t.biff <= 5 && (n = "cpstr");
  var s = a ? e.read_shift(a, n) : "";
  return s;
}
function S1(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = t & 4, n = t & 8, i = 1 + (t & 1), s = 0, f, o = {};
  n && (s = e.read_shift(2)), a && (f = e.read_shift(4));
  var c = i == 2 ? "dbcs-cont" : "sbcs-cont", l = r === 0 ? "" : e.read_shift(r, c);
  return n && (e.l += 4 * s), a && (e.l += f), o.t = l, n || (o.raw = "<t>" + o.t + "</t>", o.r = o.t), o;
}
function T1(e) {
  var r = e.t || "", t = Z(3);
  t.write_shift(2, r.length), t.write_shift(1, 1);
  var a = Z(2 * r.length);
  a.write_shift(2 * r.length, r, "utf16le");
  var n = [t, a];
  return kt(n);
}
function Fa(e, r, t) {
  var a;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return e.read_shift(r, "cpstr");
    if (t.biff >= 12) return e.read_shift(r, "dbcs-cont");
  }
  var n = e.read_shift(1);
  return n === 0 ? a = e.read_shift(r, "sbcs-cont") : a = e.read_shift(r, "dbcs-cont"), a;
}
function Qn(e, r, t) {
  var a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return a === 0 ? (e.l++, "") : Fa(e, a, t);
}
function Pa(e, r, t) {
  if (t.biff > 5) return Qn(e, r, t);
  var a = e.read_shift(1);
  return a === 0 ? (e.l++, "") : e.read_shift(a, t.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function mc(e, r, t) {
  return t || (t = Z(3 + 2 * e.length)), t.write_shift(2, e.length), t.write_shift(1, 1), t.write_shift(31, e, "utf16le"), t;
}
function k1(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = e.read_shift(2);
  return e.l += 2, [r, t];
}
function A1(e) {
  var r = e.read_shift(4), t = e.l, a = !1;
  r > 24 && (e.l += r - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (a = !0), e.l = t);
  var n = e.read_shift((a ? r - 24 : r) >> 1, "utf16le").replace(Gt, "");
  return a && (e.l += 24), n;
}
function F1(e) {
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
function b1(e, r) {
  var t = e.read_shift(16);
  switch (t) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return A1(e);
    case "0303000000000000c000000000000046":
      return F1(e);
    default:
      throw new Error("Unsupported Moniker " + t);
  }
}
function xi(e) {
  var r = e.read_shift(4), t = r > 0 ? e.read_shift(r, "utf16le").replace(Gt, "") : "";
  return t;
}
function yf(e, r) {
  r || (r = Z(6 + e.length * 2)), r.write_shift(4, 1 + e.length);
  for (var t = 0; t < e.length; ++t) r.write_shift(2, e.charCodeAt(t));
  return r.write_shift(2, 0), r;
}
function C1(e, r) {
  var t = e.l + r, a = e.read_shift(4);
  if (a !== 2) throw new Error("Unrecognized streamVersion: " + a);
  var n = e.read_shift(2);
  e.l += 2;
  var i, s, f, o, c = "", l, h;
  n & 16 && (i = xi(e, t - e.l)), n & 128 && (s = xi(e, t - e.l)), (n & 257) === 257 && (f = xi(e, t - e.l)), (n & 257) === 1 && (o = b1(e, t - e.l)), n & 8 && (c = xi(e, t - e.l)), n & 32 && (l = e.read_shift(16)), n & 64 && (h = n0(
    e
    /*, 8*/
  )), e.l = t;
  var u = s || f || o || "";
  u && c && (u += "#" + c), u || (u = "#" + c), n & 2 && u.charAt(0) == "/" && u.charAt(1) != "/" && (u = "file://" + u);
  var d = { Target: u };
  return l && (d.guid = l), h && (d.time = h), i && (d.Tooltip = i), d;
}
function O1(e) {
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
    a = a.slice(1), yf(a, r);
  else if (i & 2) {
    for (s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    var f = n > -1 ? a.slice(0, n) : a;
    for (r.write_shift(4, 2 * (f.length + 1)), t = 0; t < f.length; ++t) r.write_shift(2, f.charCodeAt(t));
    r.write_shift(2, 0), i & 8 && yf(n > -1 ? a.slice(n + 1) : "", r);
  } else {
    for (s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    for (var o = 0; a.slice(o * 3, o * 3 + 3) == "../" || a.slice(o * 3, o * 3 + 3) == "..\\"; ) ++o;
    for (r.write_shift(2, o), r.write_shift(4, a.length - 3 * o + 1), t = 0; t < a.length - 3 * o; ++t) r.write_shift(1, a.charCodeAt(t + 3 * o) & 255);
    for (r.write_shift(1, 0), r.write_shift(2, 65535), r.write_shift(2, 57005), t = 0; t < 6; ++t) r.write_shift(4, 0);
  }
  return r.slice(0, r.l);
}
function vc(e) {
  var r = e.read_shift(1), t = e.read_shift(1), a = e.read_shift(1), n = e.read_shift(1);
  return [r, t, a, n];
}
function wc(e, r) {
  var t = vc(e);
  return t[3] = 0, t;
}
function Dr(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return { r, c: t, ixfe: a };
}
function ba(e, r, t, a) {
  return a || (a = Z(6)), a.write_shift(2, e), a.write_shift(2, r), a.write_shift(2, t || 0), a;
}
function I1(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return e.l += 8, { type: r, flags: t };
}
function N1(e, r, t) {
  return r === 0 ? "" : Pa(e, r, t);
}
function B1(e, r, t) {
  var a = t.biff > 8 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a, "i"), s = e.read_shift(a, "i");
  return [n, i, s];
}
function _c(e) {
  var r = e.read_shift(2), t = t0(e);
  return [r, t];
}
function D1(e, r, t) {
  e.l += 4, r -= 4;
  var a = e.l + r, n = qn(e, r, t), i = e.read_shift(2);
  if (a -= e.l, i !== a) throw new Error("Malformed AddinUdf: padding = " + a + " != " + i);
  return e.l += i, n;
}
function zi(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
function yc(e, r) {
  return r || (r = Z(8)), r.write_shift(2, e.s.r), r.write_shift(2, e.e.r), r.write_shift(2, e.s.c), r.write_shift(2, e.e.c), r;
}
function Ec(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
var R1 = Ec;
function Sc(e) {
  e.l += 4;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return e.l += 12, [t, r, a];
}
function P1(e) {
  var r = {};
  return e.l += 4, e.l += 16, r.fSharedNote = e.read_shift(2), e.l += 4, r;
}
function L1(e) {
  var r = {};
  return e.l += 4, e.cf = e.read_shift(2), r;
}
function Nt(e) {
  e.l += 2, e.l += e.read_shift(2);
}
var M1 = {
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
  7: L1,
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
  13: P1,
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
  21: Sc
};
function U1(e, r) {
  for (var t = e.l + r, a = []; e.l < t; ) {
    var n = e.read_shift(2);
    e.l -= 2;
    try {
      a.push(M1[n](e, t - e.l));
    } catch {
      return e.l = t, a;
    }
  }
  return e.l != t && (e.l = t), a;
}
function pi(e, r) {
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
function i0(e, r, t) {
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
function W1(e, r) {
  return r === 0 || e.read_shift(2), 1200;
}
function H1(e, r, t) {
  if (t.enc)
    return e.l += r, "";
  var a = e.l, n = Pa(e, 0, t);
  return e.read_shift(r + a - e.l), n;
}
function $1(e, r) {
  var t = !r || r.biff == 8, a = Z(t ? 112 : 54);
  for (a.write_shift(r.biff == 8 ? 2 : 1, 7), t && a.write_shift(1, 0), a.write_shift(4, 859007059), a.write_shift(4, 5458548 | (t ? 0 : 536870912)); a.l < a.length; ) a.write_shift(1, t ? 0 : 32);
  return a;
}
function V1(e, r, t) {
  var a = t && t.biff == 8 || r == 2 ? e.read_shift(2) : (e.l += r, 0);
  return { fDialog: a & 16, fBelow: a & 64, fRight: a & 128 };
}
function z1(e, r, t) {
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
  var s = qn(e, 0, t);
  return s.length === 0 && (s = "Sheet1"), { pos: a, hs: n, dt: i, name: s };
}
function j1(e, r) {
  var t = !r || r.biff >= 8 ? 2 : 1, a = Z(8 + t * e.name.length);
  a.write_shift(4, e.pos), a.write_shift(1, e.hs || 0), a.write_shift(1, e.dt), a.write_shift(1, e.name.length), r.biff >= 8 && a.write_shift(1, 1), a.write_shift(t * e.name.length, e.name, r.biff < 8 ? "sbcs" : "utf16le");
  var n = a.slice(0, a.l);
  return n.l = a.l, n;
}
function G1(e, r) {
  for (var t = e.l + r, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0; s != n && e.l < t; ++s)
    i.push(S1(e));
  return i.Count = a, i.Unique = n, i;
}
function X1(e, r) {
  var t = Z(8);
  t.write_shift(4, e.Count), t.write_shift(4, e.Unique);
  for (var a = [], n = 0; n < e.length; ++n) a[n] = T1(e[n]);
  var i = kt([t].concat(a));
  return i.parts = [t.length].concat(a.map(function(s) {
    return s.length;
  })), i;
}
function Y1(e, r) {
  var t = {};
  return t.dsst = e.read_shift(2), e.l += r - 2, t;
}
function K1(e) {
  var r = {};
  r.r = e.read_shift(2), r.c = e.read_shift(2), r.cnt = e.read_shift(2) - r.c;
  var t = e.read_shift(2);
  e.l += 4;
  var a = e.read_shift(1);
  return e.l += 3, a & 7 && (r.level = a & 7), a & 32 && (r.hidden = !0), a & 64 && (r.hpt = t / 20), r;
}
function J1(e) {
  var r = I1(e);
  if (r.type != 2211) throw new Error("Invalid Future Record " + r.type);
  var t = e.read_shift(4);
  return t !== 0;
}
function Z1(e) {
  return e.read_shift(2), e.read_shift(4);
}
function Ef(e, r, t) {
  var a = 0;
  t && t.biff == 2 || (a = e.read_shift(2));
  var n = e.read_shift(2);
  t && t.biff == 2 && (a = 1 - (n >> 15), n &= 32767);
  var i = { Unsynced: a & 1, DyZero: (a & 2) >> 1, ExAsc: (a & 4) >> 2, ExDsc: (a & 8) >> 3 };
  return [i, n];
}
function q1(e) {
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
function Q1() {
  var e = Z(18);
  return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function ed(e, r, t) {
  if (t && t.biff >= 2 && t.biff < 5) return {};
  var a = e.read_shift(2);
  return { RTL: a & 64 };
}
function td(e) {
  var r = Z(18), t = 1718;
  return e && e.RTL && (t |= 64), r.write_shift(2, t), r.write_shift(4, 0), r.write_shift(4, 64), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
function rd() {
}
function ad(e, r, t) {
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
  return a.name = qn(e, 0, t), a;
}
function nd(e, r) {
  var t = e.name || "Arial", a = r && r.biff == 5, n = a ? 15 + t.length : 16 + 2 * t.length, i = Z(n);
  return i.write_shift(2, e.sz * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, t.length), a || i.write_shift(1, 1), i.write_shift((a ? 1 : 2) * t.length, t, a ? "sbcs" : "utf16le"), i;
}
function id(e) {
  var r = Dr(e);
  return r.isst = e.read_shift(4), r;
}
function sd(e, r, t, a) {
  var n = Z(10);
  return ba(e, r, a, n), n.write_shift(4, t), n;
}
function fd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = e.l + r, n = Dr(e);
  t.biff == 2 && e.l++;
  var i = Qn(e, a - e.l, t);
  return n.val = i, n;
}
function od(e, r, t, a, n) {
  var i = !n || n.biff == 8, s = Z(8 + +i + (1 + i) * t.length);
  return ba(e, r, a, s), s.write_shift(2, t.length), i && s.write_shift(1, 1), s.write_shift((1 + i) * t.length, t, i ? "utf16le" : "sbcs"), s;
}
function cd(e, r, t) {
  var a = e.read_shift(2), n = Pa(e, 0, t);
  return [a, n];
}
function ld(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 3 + r.length : 5 + 2 * r.length)), a.write_shift(2, e), a.write_shift(n ? 1 : 2, r.length), n || a.write_shift(1, 1), a.write_shift((n ? 1 : 2) * r.length, r, n ? "sbcs" : "utf16le");
  var i = a.length > a.l ? a.slice(0, a.l) : a;
  return i.l == null && (i.l = i.length), i;
}
var hd = Pa;
function Sf(e, r, t) {
  var a = e.l + r, n = t.biff == 8 || !t.biff ? 4 : 2, i = e.read_shift(n), s = e.read_shift(n), f = e.read_shift(2), o = e.read_shift(2);
  return e.l = a, { s: { r: i, c: f }, e: { r: s, c: o } };
}
function ud(e, r) {
  var t = r.biff == 8 || !r.biff ? 4 : 2, a = Z(2 * t + 6);
  return a.write_shift(t, e.s.r), a.write_shift(t, e.e.r + 1), a.write_shift(2, e.s.c), a.write_shift(2, e.e.c + 1), a.write_shift(2, 0), a;
}
function dd(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = _c(e);
  return { r, c: t, ixfe: a[0], rknum: a[1] };
}
function xd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(_c(e));
  if (e.l !== t) throw new Error("MulRK read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulRK length mismatch");
  return { r: a, c: n, C: s, rkrec: i };
}
function pd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(e.read_shift(2));
  if (e.l !== t) throw new Error("MulBlank read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulBlank length mismatch");
  return { r: a, c: n, C: s, ixfe: i };
}
function gd(e, r, t, a) {
  var n = {}, i = e.read_shift(4), s = e.read_shift(4), f = e.read_shift(4), o = e.read_shift(2);
  return n.patternType = Ju[f >> 26], a.cellStyles && (n.alc = i & 7, n.fWrap = i >> 3 & 1, n.alcV = i >> 4 & 7, n.fJustLast = i >> 7 & 1, n.trot = i >> 8 & 255, n.cIndent = i >> 16 & 15, n.fShrinkToFit = i >> 20 & 1, n.iReadOrder = i >> 22 & 2, n.fAtrNum = i >> 26 & 1, n.fAtrFnt = i >> 27 & 1, n.fAtrAlc = i >> 28 & 1, n.fAtrBdr = i >> 29 & 1, n.fAtrPat = i >> 30 & 1, n.fAtrProt = i >> 31 & 1, n.dgLeft = s & 15, n.dgRight = s >> 4 & 15, n.dgTop = s >> 8 & 15, n.dgBottom = s >> 12 & 15, n.icvLeft = s >> 16 & 127, n.icvRight = s >> 23 & 127, n.grbitDiag = s >> 30 & 3, n.icvTop = f & 127, n.icvBottom = f >> 7 & 127, n.icvDiag = f >> 14 & 127, n.dgDiag = f >> 21 & 15, n.icvFore = o & 127, n.icvBack = o >> 7 & 127, n.fsxButton = o >> 14 & 1), n;
}
function md(e, r, t) {
  var a = {};
  return a.ifnt = e.read_shift(2), a.numFmtId = e.read_shift(2), a.flags = e.read_shift(2), a.fStyle = a.flags >> 2 & 1, r -= 6, a.data = gd(e, r, a.fStyle, t), a;
}
function Tf(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 16 : 20)), a.write_shift(2, 0), e.style ? (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, 65524)) : (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, r << 4));
  var i = 0;
  return e.numFmtId > 0 && n && (i |= 1024), a.write_shift(4, i), a.write_shift(4, 0), n || a.write_shift(4, 0), a.write_shift(2, 0), a;
}
function vd(e) {
  e.l += 4;
  var r = [e.read_shift(2), e.read_shift(2)];
  if (r[0] !== 0 && r[0]--, r[1] !== 0 && r[1]--, r[0] > 7 || r[1] > 7) throw new Error("Bad Gutters: " + r.join("|"));
  return r;
}
function wd(e) {
  var r = Z(8);
  return r.write_shift(4, 0), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function kf(e, r, t) {
  var a = Dr(e);
  (t.biff == 2 || r == 9) && ++e.l;
  var n = E1(e);
  return a.val = n, a.t = n === !0 || n === !1 ? "b" : "e", a;
}
function _d(e, r, t, a, n, i) {
  var s = Z(8);
  return ba(e, r, a, s), gc(t, i, s), s;
}
function yd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = Dr(e), n = Mt(e);
  return a.val = n, a;
}
function Ed(e, r, t, a) {
  var n = Z(14);
  return ba(e, r, a, n), Aa(t, n), n;
}
var Af = N1;
function Sd(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(2);
  if (t.sbcch = i, i == 1025 || i == 14849) return [i, n];
  if (i < 1 || i > 255) throw new Error("Unexpected SupBook type: " + i);
  for (var s = Fa(e, i), f = []; a > e.l; ) f.push(Qn(e));
  return [i, n, s, f];
}
function Ff(e, r, t) {
  var a = e.read_shift(2), n, i = {
    fBuiltIn: a & 1,
    fWantAdvise: a >>> 1 & 1,
    fWantPict: a >>> 2 & 1,
    fOle: a >>> 3 & 1,
    fOleLink: a >>> 4 & 1,
    cf: a >>> 5 & 1023,
    fIcon: a >>> 15 & 1
  };
  return t.sbcch === 14849 && (n = D1(e, r - 2, t)), i.body = n || e.read_shift(r - 2), typeof n == "string" && (i.Name = n), i;
}
var Td = [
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
function bf(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(1), s = e.read_shift(1), f = e.read_shift(t && t.biff == 2 ? 1 : 2), o = 0;
  (!t || t.biff >= 5) && (t.biff != 5 && (e.l += 2), o = e.read_shift(2), t.biff == 5 && (e.l += 2), e.l += 4);
  var c = Fa(e, s, t);
  n & 32 && (c = Td[c.charCodeAt(0)]);
  var l = a - e.l;
  t && t.biff == 2 && --l;
  var h = a == e.l || f === 0 || !(l > 0) ? [] : Um(e, l, t, f);
  return {
    chKey: i,
    Name: c,
    itab: o,
    rgce: h
  };
}
function Tc(e, r, t) {
  if (t.biff < 8) return kd(e, r, t);
  for (var a = [], n = e.l + r, i = e.read_shift(t.biff > 8 ? 4 : 2); i-- !== 0; ) a.push(B1(e, t.biff > 8 ? 12 : 6, t));
  if (e.l != n) throw new Error("Bad ExternSheet: " + e.l + " != " + n);
  return a;
}
function kd(e, r, t) {
  e[e.l + 1] == 3 && e[e.l]++;
  var a = qn(e, r, t);
  return a.charCodeAt(0) == 3 ? a.slice(1) : a;
}
function Ad(e, r, t) {
  if (t.biff < 8) {
    e.l += r;
    return;
  }
  var a = e.read_shift(2), n = e.read_shift(2), i = Fa(e, a, t), s = Fa(e, n, t);
  return [i, s];
}
function Fd(e, r, t) {
  var a = Ec(e);
  e.l++;
  var n = e.read_shift(1);
  return r -= 8, [Wm(e, r, t), n, a];
}
function Cf(e, r, t) {
  var a = R1(e);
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
  return [a, Lm(e, r, t)];
}
function bd(e) {
  var r = e.read_shift(4) !== 0, t = e.read_shift(4) !== 0, a = e.read_shift(4);
  return [r, t, a];
}
function Cd(e, r, t) {
  if (!(t.biff < 8)) {
    var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), f = Pa(e, 0, t);
    return t.biff < 8 && e.read_shift(1), [{ r: a, c: n }, f, s, i];
  }
}
function Od(e, r, t) {
  return Cd(e, r, t);
}
function Id(e, r) {
  for (var t = [], a = e.read_shift(2); a--; ) t.push(zi(e));
  return t;
}
function Nd(e) {
  var r = Z(2 + e.length * 8);
  r.write_shift(2, e.length);
  for (var t = 0; t < e.length; ++t) yc(e[t], r);
  return r;
}
function Bd(e, r, t) {
  if (t && t.biff < 8) return Rd(e, r, t);
  var a = Sc(e), n = U1(e, r - 22, a[1]);
  return { cmo: a, ft: n };
}
var Dd = {
  8: function(e, r) {
    var t = e.l + r;
    e.l += 10;
    var a = e.read_shift(2);
    e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
    var n = e.read_shift(1);
    return e.l += n, e.l = t, { fmt: a };
  }
};
function Rd(e, r, t) {
  e.l += 4;
  var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2);
  e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, r -= 36;
  var s = [];
  return s.push((Dd[a] || Wt)(e, r, t)), { cmo: [n, a, i], ft: s };
}
function Pd(e, r, t) {
  var a = e.l, n = "";
  try {
    e.l += 4;
    var i = (t.lastobj || { cmo: [0, 0] }).cmo[1], s;
    [0, 5, 7, 11, 12, 14].indexOf(i) == -1 ? e.l += 6 : s = k1(e, 6, t);
    var f = e.read_shift(2);
    e.read_shift(2), vt(e, 2);
    var o = e.read_shift(2);
    e.l += o;
    for (var c = 1; c < e.lens.length - 1; ++c) {
      if (e.l - a != e.lens[c]) throw new Error("TxO: bad continue record");
      var l = e[e.l], h = Fa(e, e.lens[c + 1] - e.lens[c] - 1);
      if (n += h, n.length >= (l ? f : 2 * f)) break;
    }
    if (n.length !== f && n.length !== f * 2)
      throw new Error("cchText: " + f + " != " + n.length);
    return e.l = a + r, { t: n };
  } catch {
    return e.l = a + r, { t: n };
  }
}
function Ld(e, r) {
  var t = zi(e);
  e.l += 16;
  var a = C1(e, r - 24);
  return [t, a];
}
function Md(e) {
  var r = Z(24), t = it(e[0]);
  r.write_shift(2, t.r), r.write_shift(2, t.r), r.write_shift(2, t.c), r.write_shift(2, t.c);
  for (var a = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < 16; ++n) r.write_shift(1, parseInt(a[n], 16));
  return kt([r, O1(e[1])]);
}
function Ud(e, r) {
  e.read_shift(2);
  var t = zi(e), a = e.read_shift((r - 10) / 2, "dbcs-cont");
  return a = a.replace(Gt, ""), [t, a];
}
function Wd(e) {
  var r = e[1].Tooltip, t = Z(10 + 2 * (r.length + 1));
  t.write_shift(2, 2048);
  var a = it(e[0]);
  t.write_shift(2, a.r), t.write_shift(2, a.r), t.write_shift(2, a.c), t.write_shift(2, a.c);
  for (var n = 0; n < r.length; ++n) t.write_shift(2, r.charCodeAt(n));
  return t.write_shift(2, 0), t;
}
function Hd(e) {
  var r = [0, 0], t;
  return t = e.read_shift(2), r[0] = df[t] || t, t = e.read_shift(2), r[1] = df[t] || t, r;
}
function $d(e) {
  return e || (e = Z(4)), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function Vd(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(wc(e));
  return t;
}
function zd(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(wc(e));
  return t;
}
function jd(e) {
  e.l += 2;
  var r = { cxfs: 0, crc: 0 };
  return r.cxfs = e.read_shift(2), r.crc = e.read_shift(4), r;
}
function kc(e, r, t) {
  if (!t.cellStyles) return Wt(e, r);
  var a = t && t.biff >= 12 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a), s = e.read_shift(a), f = e.read_shift(a), o = e.read_shift(2);
  a == 2 && (e.l += 2);
  var c = { s: n, e: i, w: s, ixfe: f, flags: o };
  return (t.biff >= 5 || !t.biff) && (c.level = o >> 8 & 7), c;
}
function Gd(e, r) {
  var t = Z(12);
  t.write_shift(2, r), t.write_shift(2, r), t.write_shift(2, e.width * 256), t.write_shift(2, 0);
  var a = 0;
  return e.hidden && (a |= 1), t.write_shift(1, a), a = e.level || 0, t.write_shift(1, a), t.write_shift(2, 0), t;
}
function Xd(e, r) {
  var t = {};
  return r < 32 || (e.l += 16, t.header = Mt(e), t.footer = Mt(e), e.l += 2), t;
}
function Yd(e, r, t) {
  var a = { area: !1 };
  if (t.biff != 5)
    return e.l += r, a;
  var n = e.read_shift(1);
  return e.l += 3, n & 16 && (a.area = !0), a;
}
function Kd(e) {
  for (var r = Z(2 * e), t = 0; t < e; ++t) r.write_shift(2, t + 1);
  return r;
}
var Jd = Dr, Zd = pc, qd = Qn;
function Qd(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = { fmt: r, env: t, len: a, data: e.slice(e.l, e.l + a) };
  return e.l += a, n;
}
function ex(e, r, t) {
  t.biffguess && t.biff == 5 && (t.biff = 2);
  var a = Dr(e);
  ++e.l;
  var n = Pa(e, r - 7, t);
  return a.t = "str", a.val = n, a;
}
function tx(e) {
  var r = Dr(e);
  ++e.l;
  var t = Mt(e);
  return r.t = "n", r.val = t, r;
}
function rx(e, r, t) {
  var a = Z(15);
  return ai(a, e, r), a.write_shift(8, t, "f"), a;
}
function ax(e) {
  var r = Dr(e);
  ++e.l;
  var t = e.read_shift(2);
  return r.t = "n", r.val = t, r;
}
function nx(e, r, t) {
  var a = Z(9);
  return ai(a, e, r), a.write_shift(2, t), a;
}
function ix(e) {
  var r = e.read_shift(1);
  return r === 0 ? (e.l++, "") : e.read_shift(r, "sbcs-cont");
}
function sx(e, r) {
  e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += r - 13;
}
function fx(e, r, t) {
  var a = e.l + r, n = Dr(e), i = e.read_shift(2), s = Fa(e, i, t);
  return e.l = a, n.t = "str", n.val = s, n;
}
var ox = [2, 3, 48, 49, 131, 139, 140, 245], Cs = /* @__PURE__ */ function() {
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
  }, r = Hi({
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
    bt(l, 0);
    var h = l.read_shift(1), u = !!(h & 136), d = !1, p = !1;
    switch (h) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        d = !0, u = !0;
        break;
      case 49:
        d = !0, u = !0;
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
        throw new Error("DBF Unsupported Version: " + h.toString(16));
    }
    var x = 0, g = 521;
    h == 2 && (x = l.read_shift(2)), l.l += 3, h != 2 && (x = l.read_shift(4)), x > 1048576 && (x = 1e6), h != 2 && (g = l.read_shift(2));
    var w = l.read_shift(2), E = o.codepage || 1252;
    h != 2 && (l.l += 16, l.read_shift(1), l[l.l] !== 0 && (E = e[l[l.l]]), l.l += 1, l.l += 2), p && (l.l += 36);
    for (var v = [], N = {}, S = Math.min(l.length, h == 2 ? 521 : g - 10 - (d ? 264 : 0)), I = p ? 32 : 11; l.l < S && l[l.l] != 13; )
      switch (N = {}, N.name = Rn.utils.decode(E, l.slice(l.l, l.l + I)).replace(/[\u0000\r\n].*$/g, ""), l.l += I, N.type = String.fromCharCode(l.read_shift(1)), h != 2 && !p && (N.offset = l.read_shift(4)), N.len = l.read_shift(1), h == 2 && (N.offset = l.read_shift(2)), N.dec = l.read_shift(1), N.name.length && v.push(N), h != 2 && (l.l += p ? 13 : 14), N.type) {
        case "B":
          (!d || N.len != 8) && o.WTF && console.log("Skipping " + N.name + ":" + N.type);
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
    if (l[l.l] !== 13 && (l.l = g - 1), l.read_shift(1) !== 13) throw new Error("DBF Terminator not found " + l.l + " " + l[l.l]);
    l.l = g;
    var k = 0, U = 0;
    for (c[0] = [], U = 0; U != v.length; ++U) c[0][U] = v[U].name;
    for (; x-- > 0; ) {
      if (l[l.l] === 42) {
        l.l += w;
        continue;
      }
      for (++l.l, c[++k] = [], U = 0, U = 0; U != v.length; ++U) {
        var C = l.slice(l.l, l.l + v[U].len);
        l.l += v[U].len, bt(C, 0);
        var D = Rn.utils.decode(E, C);
        switch (v[U].type) {
          case "C":
            D.trim().length && (c[k][U] = D.replace(/\s+$/, ""));
            break;
          case "D":
            D.length === 8 ? c[k][U] = new Date(+D.slice(0, 4), +D.slice(4, 6) - 1, +D.slice(6, 8)) : c[k][U] = D;
            break;
          case "F":
            c[k][U] = parseFloat(D.trim());
            break;
          case "+":
          case "I":
            c[k][U] = p ? C.read_shift(-4, "i") ^ 2147483648 : C.read_shift(4, "i");
            break;
          case "L":
            switch (D.trim().toUpperCase()) {
              case "Y":
              case "T":
                c[k][U] = !0;
                break;
              case "N":
              case "F":
                c[k][U] = !1;
                break;
              case "":
              case "?":
                break;
              default:
                throw new Error("DBF Unrecognized L:|" + D + "|");
            }
            break;
          case "M":
            if (!u) throw new Error("DBF Unexpected MEMO for type " + h.toString(16));
            c[k][U] = "##MEMO##" + (p ? parseInt(D.trim(), 10) : C.read_shift(4));
            break;
          case "N":
            D = D.replace(/\u0000/g, "").trim(), D && D != "." && (c[k][U] = +D || 0);
            break;
          case "@":
            c[k][U] = new Date(C.read_shift(-8, "f") - 621356832e5);
            break;
          case "T":
            c[k][U] = new Date((C.read_shift(4) - 2440588) * 864e5 + C.read_shift(4));
            break;
          case "Y":
            c[k][U] = C.read_shift(4, "i") / 1e4 + C.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
            break;
          case "O":
            c[k][U] = -C.read_shift(-8, "f");
            break;
          case "B":
            if (d && v[U].len == 8) {
              c[k][U] = C.read_shift(8, "f");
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
    if (h != 2 && l.l < l.length && l[l.l++] != 26) throw new Error("DBF EOF Marker missing " + (l.l - 1) + " of " + l.length + " " + l[l.l - 1].toString(16));
    return o && o.sheetRows && (c = c.slice(0, o.sheetRows)), o.DBF = v, c;
  }
  function a(f, o) {
    var c = o || {};
    c.dateNF || (c.dateNF = "yyyymmdd");
    var l = sn(t(f, c), c);
    return l["!cols"] = c.DBF.map(function(h) {
      return {
        wch: h.len,
        DBF: h
      };
    }), delete c.DBF, l;
  }
  function n(f, o) {
    try {
      return ua(a(f, o), o);
    } catch (c) {
      if (o && o.WTF) throw c;
    }
    return { SheetNames: [], Sheets: {} };
  }
  var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
  function s(f, o) {
    var c = o || {};
    if (+c.codepage >= 0 && yr(+c.codepage), c.type == "string") throw new Error("Cannot write DBF to JS string");
    var l = Yt(), h = Ri(f, { header: 1, raw: !0, cellDates: !0 }), u = h[0], d = h.slice(1), p = f["!cols"] || [], x = 0, g = 0, w = 0, E = 1;
    for (x = 0; x < u.length; ++x) {
      if (((p[x] || {}).DBF || {}).name) {
        u[x] = p[x].DBF.name, ++w;
        continue;
      }
      if (u[x] != null) {
        if (++w, typeof u[x] == "number" && (u[x] = u[x].toString(10)), typeof u[x] != "string") throw new Error("DBF Invalid column name " + u[x] + " |" + typeof u[x] + "|");
        if (u.indexOf(u[x]) !== x) {
          for (g = 0; g < 1024; ++g)
            if (u.indexOf(u[x] + "_" + g) == -1) {
              u[x] += "_" + g;
              break;
            }
        }
      }
    }
    var v = We(f["!ref"]), N = [], S = [], I = [];
    for (x = 0; x <= v.e.c - v.s.c; ++x) {
      var k = "", U = "", C = 0, D = [];
      for (g = 0; g < d.length; ++g)
        d[g][x] != null && D.push(d[g][x]);
      if (D.length == 0 || u[x] == null) {
        N[x] = "?";
        continue;
      }
      for (g = 0; g < D.length; ++g) {
        switch (typeof D[g]) {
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
            U = D[g] instanceof Date ? "D" : "C";
            break;
          default:
            U = "C";
        }
        C = Math.max(C, String(D[g]).length), k = k && k != U ? "C" : U;
      }
      C > 250 && (C = 250), U = ((p[x] || {}).DBF || {}).type, U == "C" && p[x].DBF.len > C && (C = p[x].DBF.len), k == "B" && U == "N" && (k = "N", I[x] = p[x].DBF.dec, C = p[x].DBF.len), S[x] = k == "C" || U == "N" ? C : i[k] || 0, E += S[x], N[x] = k;
    }
    var M = l.next(32);
    for (M.write_shift(4, 318902576), M.write_shift(4, d.length), M.write_shift(2, 296 + 32 * w), M.write_shift(2, E), x = 0; x < 4; ++x) M.write_shift(4, 0);
    for (M.write_shift(4, 0 | (+r[
      /*::String(*/
      xo
      /*::)*/
    ] || 3) << 8), x = 0, g = 0; x < u.length; ++x)
      if (u[x] != null) {
        var B = l.next(32), Y = (u[x].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        B.write_shift(1, Y, "sbcs"), B.write_shift(1, N[x] == "?" ? "C" : N[x], "sbcs"), B.write_shift(4, g), B.write_shift(1, S[x] || i[N[x]] || 0), B.write_shift(1, I[x] || 0), B.write_shift(1, 2), B.write_shift(4, 0), B.write_shift(1, 0), B.write_shift(4, 0), B.write_shift(4, 0), g += S[x] || i[N[x]] || 0;
      }
    var he = l.next(264);
    for (he.write_shift(4, 13), x = 0; x < 65; ++x) he.write_shift(4, 0);
    for (x = 0; x < d.length; ++x) {
      var W = l.next(E);
      for (W.write_shift(1, 0), g = 0; g < u.length; ++g)
        if (u[g] != null)
          switch (N[g]) {
            case "L":
              W.write_shift(1, d[x][g] == null ? 63 : d[x][g] ? 84 : 70);
              break;
            case "B":
              W.write_shift(8, d[x][g] || 0, "f");
              break;
            case "N":
              var ee = "0";
              for (typeof d[x][g] == "number" && (ee = d[x][g].toFixed(I[g] || 0)), w = 0; w < S[g] - ee.length; ++w) W.write_shift(1, 32);
              W.write_shift(1, ee, "sbcs");
              break;
            case "D":
              d[x][g] ? (W.write_shift(4, ("0000" + d[x][g].getFullYear()).slice(-4), "sbcs"), W.write_shift(2, ("00" + (d[x][g].getMonth() + 1)).slice(-2), "sbcs"), W.write_shift(2, ("00" + d[x][g].getDate()).slice(-2), "sbcs")) : W.write_shift(8, "00000000", "sbcs");
              break;
            case "C":
              var ae = String(d[x][g] != null ? d[x][g] : "").slice(0, S[g]);
              for (W.write_shift(1, ae, "sbcs"), w = 0; w < S[g] - ae.length; ++w) W.write_shift(1, 32);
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
}(), Ac = /* @__PURE__ */ function() {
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
  }, r = new RegExp("\x1BN(" + ct(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), t = function(u, d) {
    var p = e[d];
    return typeof p == "number" ? U0(p) : p;
  }, a = function(u, d, p) {
    var x = d.charCodeAt(0) - 32 << 4 | p.charCodeAt(0) - 48;
    return x == 59 ? u : U0(x);
  };
  e["|"] = 254;
  function n(u, d) {
    switch (d.type) {
      case "base64":
        return i(rr(u), d);
      case "binary":
        return i(u, d);
      case "buffer":
        return i(Oe && Buffer.isBuffer(u) ? u.toString("binary") : ha(u), d);
      case "array":
        return i(ka(u), d);
    }
    throw new Error("Unrecognized type " + d.type);
  }
  function i(u, d) {
    var p = u.split(/[\n\r]+/), x = -1, g = -1, w = 0, E = 0, v = [], N = [], S = null, I = {}, k = [], U = [], C = [], D = 0, M;
    for (+d.codepage >= 0 && yr(+d.codepage); w !== p.length; ++w) {
      D = 0;
      var B = p[w].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, a).replace(r, t), Y = B.replace(/;;/g, "\0").split(";").map(function(P) {
        return P.replace(/\u0000/g, ";");
      }), he = Y[0], W;
      if (B.length > 0) switch (he) {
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
          var ee = !1, ae = !1, Re = !1, H = !1, ye = -1, ke = -1;
          for (E = 1; E < Y.length; ++E) switch (Y[E].charAt(0)) {
            case "A":
              break;
            case "X":
              g = parseInt(Y[E].slice(1)) - 1, ae = !0;
              break;
            case "Y":
              for (x = parseInt(Y[E].slice(1)) - 1, ae || (g = 0), M = v.length; M <= x; ++M) v[M] = [];
              break;
            case "K":
              W = Y[E].slice(1), W.charAt(0) === '"' ? W = W.slice(1, W.length - 1) : W === "TRUE" ? W = !0 : W === "FALSE" ? W = !1 : isNaN(Tr(W)) ? isNaN(qa(W).getDate()) || (W = qe(W)) : (W = Tr(W), S !== null && an(S) && (W = Vi(W))), ee = !0;
              break;
            case "E":
              H = !0;
              var O = Ja(Y[E].slice(1), { r: x, c: g });
              v[x][g] = [v[x][g], O];
              break;
            case "S":
              Re = !0, v[x][g] = [v[x][g], "S5S"];
              break;
            case "G":
              break;
            case "R":
              ye = parseInt(Y[E].slice(1)) - 1;
              break;
            case "C":
              ke = parseInt(Y[E].slice(1)) - 1;
              break;
            default:
              if (d && d.WTF) throw new Error("SYLK bad record " + B);
          }
          if (ee && (v[x][g] && v[x][g].length == 2 ? v[x][g][0] = W : v[x][g] = W, S = null), Re) {
            if (H) throw new Error("SYLK shared formula cannot have own formula");
            var L = ye > -1 && v[ye][ke];
            if (!L || !L[1]) throw new Error("SYLK shared formula cannot find base");
            v[x][g][1] = zc(L[1], { r: x - ye, c: g - ke });
          }
          break;
        case "F":
          var R = 0;
          for (E = 1; E < Y.length; ++E) switch (Y[E].charAt(0)) {
            case "X":
              g = parseInt(Y[E].slice(1)) - 1, ++R;
              break;
            case "Y":
              for (x = parseInt(Y[E].slice(1)) - 1, M = v.length; M <= x; ++M) v[M] = [];
              break;
            case "M":
              D = parseInt(Y[E].slice(1)) / 20;
              break;
            case "F":
              break;
            case "G":
              break;
            case "P":
              S = N[parseInt(Y[E].slice(1))];
              break;
            case "S":
              break;
            case "D":
              break;
            case "N":
              break;
            case "W":
              for (C = Y[E].slice(1).split(" "), M = parseInt(C[0], 10); M <= parseInt(C[1], 10); ++M)
                D = parseInt(C[2], 10), U[M - 1] = D === 0 ? { hidden: !0 } : { wch: D }, sa(U[M - 1]);
              break;
            case "C":
              g = parseInt(Y[E].slice(1)) - 1, U[g] || (U[g] = {});
              break;
            case "R":
              x = parseInt(Y[E].slice(1)) - 1, k[x] || (k[x] = {}), D > 0 ? (k[x].hpt = D, k[x].hpx = en(D)) : D === 0 && (k[x].hidden = !0);
              break;
            default:
              if (d && d.WTF) throw new Error("SYLK bad record " + B);
          }
          R < 1 && (S = null);
          break;
        default:
          if (d && d.WTF) throw new Error("SYLK bad record " + B);
      }
    }
    return k.length > 0 && (I["!rows"] = k), U.length > 0 && (I["!cols"] = U), d && d.sheetRows && (v = v.slice(0, d.sheetRows)), [v, I];
  }
  function s(u, d) {
    var p = n(u, d), x = p[0], g = p[1], w = sn(x, d);
    return ct(g).forEach(function(E) {
      w[E] = g[E];
    }), w;
  }
  function f(u, d) {
    return ua(s(u, d), d);
  }
  function o(u, d, p, x) {
    var g = "C;Y" + (p + 1) + ";X" + (x + 1) + ";K";
    switch (u.t) {
      case "n":
        g += u.v || 0, u.f && !u.F && (g += ";E" + h0(u.f, { r: p, c: x }));
        break;
      case "b":
        g += u.v ? "TRUE" : "FALSE";
        break;
      case "e":
        g += u.w || u.v;
        break;
      case "d":
        g += '"' + (u.w || u.v) + '"';
        break;
      case "s":
        g += '"' + u.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
        break;
    }
    return g;
  }
  function c(u, d) {
    d.forEach(function(p, x) {
      var g = "F;W" + (x + 1) + " " + (x + 1) + " ";
      p.hidden ? g += "0" : (typeof p.width == "number" && !p.wpx && (p.wpx = Vn(p.width)), typeof p.wpx == "number" && !p.wch && (p.wch = zn(p.wpx)), typeof p.wch == "number" && (g += Math.round(p.wch))), g.charAt(g.length - 1) != " " && u.push(g);
    });
  }
  function l(u, d) {
    d.forEach(function(p, x) {
      var g = "F;";
      p.hidden ? g += "M0;" : p.hpt ? g += "M" + 20 * p.hpt + ";" : p.hpx && (g += "M" + 20 * jn(p.hpx) + ";"), g.length > 2 && u.push(g + "R" + (x + 1));
    });
  }
  function h(u, d) {
    var p = ["ID;PWXL;N;E"], x = [], g = We(u["!ref"]), w, E = Array.isArray(u), v = `\r
`;
    p.push("P;PGeneral"), p.push("F;P0;DG0G8;M255"), u["!cols"] && c(p, u["!cols"]), u["!rows"] && l(p, u["!rows"]), p.push("B;Y" + (g.e.r - g.s.r + 1) + ";X" + (g.e.c - g.s.c + 1) + ";D" + [g.s.c, g.s.r, g.e.c, g.e.r].join(" "));
    for (var N = g.s.r; N <= g.e.r; ++N)
      for (var S = g.s.c; S <= g.e.c; ++S) {
        var I = Se({ r: N, c: S });
        w = E ? (u[N] || [])[S] : u[I], !(!w || w.v == null && (!w.f || w.F)) && x.push(o(w, u, N, S));
      }
    return p.join(v) + v + x.join(v) + v + "E" + v;
  }
  return {
    to_workbook: f,
    to_sheet: s,
    from_sheet: h
  };
}(), Fc = /* @__PURE__ */ function() {
  function e(i, s) {
    switch (s.type) {
      case "base64":
        return r(rr(i), s);
      case "binary":
        return r(i, s);
      case "buffer":
        return r(Oe && Buffer.isBuffer(i) ? i.toString("binary") : ha(i), s);
      case "array":
        return r(ka(i), s);
    }
    throw new Error("Unrecognized type " + s.type);
  }
  function r(i, s) {
    for (var f = i.split(`
`), o = -1, c = -1, l = 0, h = []; l !== f.length; ++l) {
      if (f[l].trim() === "BOT") {
        h[++o] = [], c = 0;
        continue;
      }
      if (!(o < 0)) {
        var u = f[l].trim().split(","), d = u[0], p = u[1];
        ++l;
        for (var x = f[l] || ""; (x.match(/["]/g) || []).length & 1 && l < f.length - 1; ) x += `
` + f[++l];
        switch (x = x.trim(), +d) {
          case -1:
            if (x === "BOT") {
              h[++o] = [], c = 0;
              continue;
            } else if (x !== "EOD") throw new Error("Unrecognized DIF special command " + x);
            break;
          case 0:
            x === "TRUE" ? h[o][c] = !0 : x === "FALSE" ? h[o][c] = !1 : isNaN(Tr(p)) ? isNaN(qa(p).getDate()) ? h[o][c] = p : h[o][c] = qe(p) : h[o][c] = Tr(p), ++c;
            break;
          case 1:
            x = x.slice(1, x.length - 1), x = x.replace(/""/g, '"'), x && x.match(/^=".*"$/) && (x = x.slice(2, -1)), h[o][c++] = x !== "" ? x : null;
            break;
        }
        if (x === "EOD") break;
      }
    }
    return s && s.sheetRows && (h = h.slice(0, s.sheetRows)), h;
  }
  function t(i, s) {
    return sn(e(i, s), s);
  }
  function a(i, s) {
    return ua(t(i, s), s);
  }
  var n = /* @__PURE__ */ function() {
    var i = function(o, c, l, h, u) {
      o.push(c), o.push(l + "," + h), o.push('"' + u.replace(/"/g, '""') + '"');
    }, s = function(o, c, l, h) {
      o.push(c + "," + l), o.push(c == 1 ? '"' + h.replace(/"/g, '""') + '"' : h);
    };
    return function(o) {
      var c = [], l = We(o["!ref"]), h, u = Array.isArray(o);
      i(c, "TABLE", 0, 1, "sheetjs"), i(c, "VECTORS", 0, l.e.r - l.s.r + 1, ""), i(c, "TUPLES", 0, l.e.c - l.s.c + 1, ""), i(c, "DATA", 0, 0, "");
      for (var d = l.s.r; d <= l.e.r; ++d) {
        s(c, -1, 0, "BOT");
        for (var p = l.s.c; p <= l.e.c; ++p) {
          var x = Se({ r: d, c: p });
          if (h = u ? (o[d] || [])[p] : o[x], !h) {
            s(c, 1, 0, "");
            continue;
          }
          switch (h.t) {
            case "n":
              var g = h.w;
              !g && h.v != null && (g = h.v), g == null ? h.f && !h.F ? s(c, 1, 0, "=" + h.f) : s(c, 1, 0, "") : s(c, 0, g, "V");
              break;
            case "b":
              s(c, 0, h.v ? 1 : 0, h.v ? "TRUE" : "FALSE");
              break;
            case "s":
              s(c, 1, 0, isNaN(h.v) ? h.v : '="' + h.v + '"');
              break;
            case "d":
              h.w || (h.w = gr(h.z || Ee[14], St(qe(h.v)))), s(c, 0, h.w, "V");
              break;
            default:
              s(c, 1, 0, "");
          }
        }
      }
      s(c, -1, 0, "EOD");
      var w = `\r
`, E = c.join(w);
      return E;
    };
  }();
  return {
    to_workbook: a,
    to_sheet: t,
    from_sheet: n
  };
}(), bc = /* @__PURE__ */ function() {
  function e(h) {
    return h.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
  }
  function r(h) {
    return h.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function t(h, u) {
    for (var d = h.split(`
`), p = -1, x = -1, g = 0, w = []; g !== d.length; ++g) {
      var E = d[g].trim().split(":");
      if (E[0] === "cell") {
        var v = it(E[1]);
        if (w.length <= v.r) for (p = w.length; p <= v.r; ++p) w[p] || (w[p] = []);
        switch (p = v.r, x = v.c, E[2]) {
          case "t":
            w[p][x] = e(E[3]);
            break;
          case "v":
            w[p][x] = +E[3];
            break;
          case "vtf":
            var N = E[E.length - 1];
          case "vtc":
            switch (E[3]) {
              case "nl":
                w[p][x] = !!+E[4];
                break;
              default:
                w[p][x] = +E[4];
                break;
            }
            E[2] == "vtf" && (w[p][x] = [w[p][x], N]);
        }
      }
    }
    return u && u.sheetRows && (w = w.slice(0, u.sheetRows)), w;
  }
  function a(h, u) {
    return sn(t(h, u), u);
  }
  function n(h, u) {
    return ua(a(h, u), u);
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
  function c(h) {
    if (!h || !h["!ref"]) return "";
    for (var u = [], d = [], p, x = "", g = Kt(h["!ref"]), w = Array.isArray(h), E = g.s.r; E <= g.e.r; ++E)
      for (var v = g.s.c; v <= g.e.c; ++v)
        if (x = Se({ r: E, c: v }), p = w ? (h[E] || [])[v] : h[x], !(!p || p.v == null || p.t === "z")) {
          switch (d = ["cell", x, "t"], p.t) {
            case "s":
            case "str":
              d.push(r(p.v));
              break;
            case "n":
              p.f ? (d[2] = "vtf", d[3] = "n", d[4] = p.v, d[5] = r(p.f)) : (d[2] = "v", d[3] = p.v);
              break;
            case "b":
              d[2] = "vt" + (p.f ? "f" : "c"), d[3] = "nl", d[4] = p.v ? "1" : "0", d[5] = r(p.f || (p.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var N = St(qe(p.v));
              d[2] = "vtc", d[3] = "nd", d[4] = "" + N, d[5] = p.w || gr(p.z || Ee[14], N);
              break;
            case "e":
              continue;
          }
          u.push(d.join(":"));
        }
    return u.push("sheet:c:" + (g.e.c - g.s.c + 1) + ":r:" + (g.e.r - g.s.r + 1) + ":tvf:1"), u.push("valueformat:1:text-wiki"), u.join(`
`);
  }
  function l(h) {
    return [i, s, f, s, c(h), o].join(`
`);
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: l
  };
}(), Qa = /* @__PURE__ */ function() {
  function e(l, h, u, d, p) {
    p.raw ? h[u][d] = l : l === "" || (l === "TRUE" ? h[u][d] = !0 : l === "FALSE" ? h[u][d] = !1 : isNaN(Tr(l)) ? isNaN(qa(l).getDate()) ? h[u][d] = l : h[u][d] = qe(l) : h[u][d] = Tr(l));
  }
  function r(l, h) {
    var u = h || {}, d = [];
    if (!l || l.length === 0) return d;
    for (var p = l.split(/[\r\n]/), x = p.length - 1; x >= 0 && p[x].length === 0; ) --x;
    for (var g = 10, w = 0, E = 0; E <= x; ++E)
      w = p[E].indexOf(" "), w == -1 ? w = p[E].length : w++, g = Math.max(g, w);
    for (E = 0; E <= x; ++E) {
      d[E] = [];
      var v = 0;
      for (e(p[E].slice(0, g).trim(), d, E, v, u), v = 1; v <= (p[E].length - g) / 10 + 1; ++v)
        e(p[E].slice(g + (v - 1) * 10, g + v * 10).trim(), d, E, v, u);
    }
    return u.sheetRows && (d = d.slice(0, u.sheetRows)), d;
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
    for (var h = {}, u = !1, d = 0, p = 0; d < l.length; ++d)
      (p = l.charCodeAt(d)) == 34 ? u = !u : !u && p in t && (h[p] = (h[p] || 0) + 1);
    p = [];
    for (d in h) Object.prototype.hasOwnProperty.call(h, d) && p.push([h[d], d]);
    if (!p.length) {
      h = a;
      for (d in h) Object.prototype.hasOwnProperty.call(h, d) && p.push([h[d], d]);
    }
    return p.sort(function(x, g) {
      return x[0] - g[0] || a[x[1]] - a[g[1]];
    }), t[p.pop()[1]] || 44;
  }
  function i(l, h) {
    var u = h || {}, d = "", p = u.dense ? [] : {}, x = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    l.slice(0, 4) == "sep=" ? l.charCodeAt(5) == 13 && l.charCodeAt(6) == 10 ? (d = l.charAt(4), l = l.slice(7)) : l.charCodeAt(5) == 13 || l.charCodeAt(5) == 10 ? (d = l.charAt(4), l = l.slice(6)) : d = n(l.slice(0, 1024)) : u && u.FS ? d = u.FS : d = n(l.slice(0, 1024));
    var g = 0, w = 0, E = 0, v = 0, N = 0, S = d.charCodeAt(0), I = !1, k = 0, U = l.charCodeAt(0);
    l = l.replace(/\r\n/mg, `
`);
    var C = u.dateNF != null ? Yh(u.dateNF) : null;
    function D() {
      var M = l.slice(v, N), B = {};
      if (M.charAt(0) == '"' && M.charAt(M.length - 1) == '"' && (M = M.slice(1, -1).replace(/""/g, '"')), M.length === 0) B.t = "z";
      else if (u.raw)
        B.t = "s", B.v = M;
      else if (M.trim().length === 0)
        B.t = "s", B.v = M;
      else if (M.charCodeAt(0) == 61)
        M.charCodeAt(1) == 34 && M.charCodeAt(M.length - 1) == 34 ? (B.t = "s", B.v = M.slice(2, -1).replace(/""/g, '"')) : Sg(M) ? (B.t = "n", B.f = M.slice(1)) : (B.t = "s", B.v = M);
      else if (M == "TRUE")
        B.t = "b", B.v = !0;
      else if (M == "FALSE")
        B.t = "b", B.v = !1;
      else if (!isNaN(E = Tr(M)))
        B.t = "n", u.cellText !== !1 && (B.w = M), B.v = E;
      else if (!isNaN(qa(M).getDate()) || C && M.match(C)) {
        B.z = u.dateNF || Ee[14];
        var Y = 0;
        C && M.match(C) && (M = Kh(M, u.dateNF, M.match(C) || []), Y = 1), u.cellDates ? (B.t = "d", B.v = qe(M, Y)) : (B.t = "n", B.v = St(qe(M, Y))), u.cellText !== !1 && (B.w = gr(B.z, B.v instanceof Date ? St(B.v) : B.v)), u.cellNF || delete B.z;
      } else
        B.t = "s", B.v = M;
      if (B.t == "z" || (u.dense ? (p[g] || (p[g] = []), p[g][w] = B) : p[Se({ c: w, r: g })] = B), v = N + 1, U = l.charCodeAt(v), x.e.c < w && (x.e.c = w), x.e.r < g && (x.e.r = g), k == S) ++w;
      else if (w = 0, ++g, u.sheetRows && u.sheetRows <= g) return !0;
    }
    e: for (; N < l.length; ++N) switch (k = l.charCodeAt(N)) {
      case 34:
        U === 34 && (I = !I);
        break;
      case S:
      case 10:
      case 13:
        if (!I && D()) break e;
        break;
    }
    return N - v > 0 && D(), p["!ref"] = Fe(x), p;
  }
  function s(l, h) {
    return !(h && h.PRN) || h.FS || l.slice(0, 4) == "sep=" || l.indexOf("	") >= 0 || l.indexOf(",") >= 0 || l.indexOf(";") >= 0 ? i(l, h) : sn(r(l, h), h);
  }
  function f(l, h) {
    var u = "", d = h.type == "string" ? [0, 0, 0, 0] : w0(l, h);
    switch (h.type) {
      case "base64":
        u = rr(l);
        break;
      case "binary":
        u = l;
        break;
      case "buffer":
        h.codepage == 65001 ? u = l.toString("utf8") : h.codepage && typeof Rn < "u" || (u = Oe && Buffer.isBuffer(l) ? l.toString("binary") : ha(l));
        break;
      case "array":
        u = ka(l);
        break;
      case "string":
        u = l;
        break;
      default:
        throw new Error("Unrecognized type " + h.type);
    }
    return d[0] == 239 && d[1] == 187 && d[2] == 191 ? u = Ge(u.slice(3)) : h.type != "string" && h.type != "buffer" && h.codepage == 65001 ? u = Ge(u) : h.type == "binary" && typeof Rn < "u", u.slice(0, 19) == "socialcalc:version:" ? bc.to_sheet(h.type == "string" ? u : Ge(u), h) : s(u, h);
  }
  function o(l, h) {
    return ua(f(l, h), h);
  }
  function c(l) {
    for (var h = [], u = We(l["!ref"]), d, p = Array.isArray(l), x = u.s.r; x <= u.e.r; ++x) {
      for (var g = [], w = u.s.c; w <= u.e.c; ++w) {
        var E = Se({ r: x, c: w });
        if (d = p ? (l[x] || [])[w] : l[E], !d || d.v == null) {
          g.push("          ");
          continue;
        }
        for (var v = (d.w || (Gr(d), d.w) || "").slice(0, 10); v.length < 10; ) v += " ";
        g.push(v + (w === 0 ? " " : ""));
      }
      h.push(g.join(""));
    }
    return h.join(`
`);
  }
  return {
    to_workbook: o,
    to_sheet: f,
    from_sheet: c
  };
}();
function cx(e, r) {
  var t = r || {}, a = !!t.WTF;
  t.WTF = !0;
  try {
    var n = Ac.to_workbook(e, t);
    return t.WTF = a, n;
  } catch (i) {
    if (t.WTF = a, !i.message.match(/SYLK bad record ID/) && a) throw i;
    return Qa.to_workbook(e, r);
  }
}
var Ea = /* @__PURE__ */ function() {
  function e(O, L, R) {
    if (O) {
      bt(O, O.l || 0);
      for (var P = R.Enum || ye; O.l < O.length; ) {
        var Q = O.read_shift(2), fe = P[Q] || P[65535], oe = O.read_shift(2), ie = O.l + oe, re = fe.f && fe.f(O, oe, R);
        if (O.l = ie, L(re, fe, Q)) return;
      }
    }
  }
  function r(O, L) {
    switch (L.type) {
      case "base64":
        return t(er(rr(O)), L);
      case "binary":
        return t(er(O), L);
      case "buffer":
      case "array":
        return t(O, L);
    }
    throw "Unsupported type " + L.type;
  }
  function t(O, L) {
    if (!O) return O;
    var R = L || {}, P = R.dense ? [] : {}, Q = "Sheet1", fe = "", oe = 0, ie = {}, re = [], Ce = [], b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, Je = R.sheetRows || 0;
    if (O[2] == 0 && (O[3] == 8 || O[3] == 9) && O.length >= 16 && O[14] == 5 && O[15] === 108)
      throw new Error("Unsupported Works 3 for Mac file");
    if (O[2] == 2)
      R.Enum = ye, e(O, function(xe, lt, ir) {
        switch (ir) {
          case 0:
            R.vers = xe, xe >= 4096 && (R.qpro = !0);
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
            R.qpro || (xe[1].v = xe[1].v.slice(1));
          case 13:
          case 14:
          case 16:
            ir == 14 && (xe[2] & 112) == 112 && (xe[2] & 15) > 1 && (xe[2] & 15) < 15 && (xe[1].z = R.dateNF || Ee[14], R.cellDates && (xe[1].t = "d", xe[1].v = Vi(xe[1].v))), R.qpro && xe[3] > oe && (P["!ref"] = Fe(b), ie[Q] = P, re.push(Q), P = R.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, oe = xe[3], Q = fe || "Sheet" + (oe + 1), fe = "");
            var Ar = R.dense ? (P[xe[0].r] || [])[xe[0].c] : P[Se(xe[0])];
            if (Ar) {
              Ar.t = xe[1].t, Ar.v = xe[1].v, xe[1].z != null && (Ar.z = xe[1].z), xe[1].f != null && (Ar.f = xe[1].f);
              break;
            }
            R.dense ? (P[xe[0].r] || (P[xe[0].r] = []), P[xe[0].r][xe[0].c] = xe[1]) : P[Se(xe[0])] = xe[1];
            break;
        }
      }, R);
    else if (O[2] == 26 || O[2] == 14)
      R.Enum = ke, O[2] == 14 && (R.qpro = !0, O.l = 0), e(O, function(xe, lt, ir) {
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
            if (xe[3] > oe && (P["!ref"] = Fe(b), ie[Q] = P, re.push(Q), P = R.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, oe = xe[3], Q = "Sheet" + (oe + 1)), Je > 0 && xe[0].r >= Je) break;
            R.dense ? (P[xe[0].r] || (P[xe[0].r] = []), P[xe[0].r][xe[0].c] = xe[1]) : P[Se(xe[0])] = xe[1], b.e.c < xe[0].c && (b.e.c = xe[0].c), b.e.r < xe[0].r && (b.e.r = xe[0].r);
            break;
          case 27:
            xe[14e3] && (Ce[xe[14e3][0]] = xe[14e3][1]);
            break;
          case 1537:
            Ce[xe[0]] = xe[1], xe[0] == oe && (Q = xe[1]);
            break;
        }
      }, R);
    else throw new Error("Unrecognized LOTUS BOF " + O[2]);
    if (P["!ref"] = Fe(b), ie[fe || Q] = P, re.push(fe || Q), !Ce.length) return { SheetNames: re, Sheets: ie };
    for (var Pe = {}, Xe = [], De = 0; De < Ce.length; ++De) ie[re[De]] ? (Xe.push(Ce[De] || re[De]), Pe[Ce[De]] = ie[Ce[De]] || ie[re[De]]) : (Xe.push(Ce[De]), Pe[Ce[De]] = { "!ref": "A1" });
    return { SheetNames: Xe, Sheets: Pe };
  }
  function a(O, L) {
    var R = L || {};
    if (+R.codepage >= 0 && yr(+R.codepage), R.type == "string") throw new Error("Cannot write WK1 to JS string");
    var P = Yt(), Q = We(O["!ref"]), fe = Array.isArray(O), oe = [];
    le(P, 0, i(1030)), le(P, 6, o(Q));
    for (var ie = Math.min(Q.e.r, 8191), re = Q.s.r; re <= ie; ++re)
      for (var Ce = xt(re), b = Q.s.c; b <= Q.e.c; ++b) {
        re === Q.s.r && (oe[b] = nt(b));
        var Je = oe[b] + Ce, Pe = fe ? (O[re] || [])[b] : O[Je];
        if (!(!Pe || Pe.t == "z"))
          if (Pe.t == "n")
            (Pe.v | 0) == Pe.v && Pe.v >= -32768 && Pe.v <= 32767 ? le(P, 13, d(re, b, Pe.v)) : le(P, 14, x(re, b, Pe.v));
          else {
            var Xe = Gr(Pe);
            le(P, 15, h(re, b, Xe.slice(0, 239)));
          }
      }
    return le(P, 1), P.end();
  }
  function n(O, L) {
    var R = L || {};
    if (+R.codepage >= 0 && yr(+R.codepage), R.type == "string") throw new Error("Cannot write WK3 to JS string");
    var P = Yt();
    le(P, 0, s(O));
    for (var Q = 0, fe = 0; Q < O.SheetNames.length; ++Q) (O.Sheets[O.SheetNames[Q]] || {})["!ref"] && le(P, 27, H(O.SheetNames[Q], fe++));
    var oe = 0;
    for (Q = 0; Q < O.SheetNames.length; ++Q) {
      var ie = O.Sheets[O.SheetNames[Q]];
      if (!(!ie || !ie["!ref"])) {
        for (var re = We(ie["!ref"]), Ce = Array.isArray(ie), b = [], Je = Math.min(re.e.r, 8191), Pe = re.s.r; Pe <= Je; ++Pe)
          for (var Xe = xt(Pe), De = re.s.c; De <= re.e.c; ++De) {
            Pe === re.s.r && (b[De] = nt(De));
            var xe = b[De] + Xe, lt = Ce ? (ie[Pe] || [])[De] : ie[xe];
            if (!(!lt || lt.t == "z"))
              if (lt.t == "n")
                le(P, 23, D(Pe, De, oe, lt.v));
              else {
                var ir = Gr(lt);
                le(P, 22, k(Pe, De, oe, ir.slice(0, 239)));
              }
          }
        ++oe;
      }
    }
    return le(P, 1), P.end();
  }
  function i(O) {
    var L = Z(2);
    return L.write_shift(2, O), L;
  }
  function s(O) {
    var L = Z(26);
    L.write_shift(2, 4096), L.write_shift(2, 4), L.write_shift(4, 0);
    for (var R = 0, P = 0, Q = 0, fe = 0; fe < O.SheetNames.length; ++fe) {
      var oe = O.SheetNames[fe], ie = O.Sheets[oe];
      if (!(!ie || !ie["!ref"])) {
        ++Q;
        var re = Kt(ie["!ref"]);
        R < re.e.r && (R = re.e.r), P < re.e.c && (P = re.e.c);
      }
    }
    return R > 8191 && (R = 8191), L.write_shift(2, R), L.write_shift(1, Q), L.write_shift(1, P), L.write_shift(2, 0), L.write_shift(2, 0), L.write_shift(1, 1), L.write_shift(1, 2), L.write_shift(4, 0), L.write_shift(4, 0), L;
  }
  function f(O, L, R) {
    var P = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    return L == 8 && R.qpro ? (P.s.c = O.read_shift(1), O.l++, P.s.r = O.read_shift(2), P.e.c = O.read_shift(1), O.l++, P.e.r = O.read_shift(2), P) : (P.s.c = O.read_shift(2), P.s.r = O.read_shift(2), L == 12 && R.qpro && (O.l += 2), P.e.c = O.read_shift(2), P.e.r = O.read_shift(2), L == 12 && R.qpro && (O.l += 2), P.s.c == 65535 && (P.s.c = P.e.c = P.s.r = P.e.r = 0), P);
  }
  function o(O) {
    var L = Z(8);
    return L.write_shift(2, O.s.c), L.write_shift(2, O.s.r), L.write_shift(2, O.e.c), L.write_shift(2, O.e.r), L;
  }
  function c(O, L, R) {
    var P = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
    return R.qpro && R.vers != 20768 ? (P[0].c = O.read_shift(1), P[3] = O.read_shift(1), P[0].r = O.read_shift(2), O.l += 2) : (P[2] = O.read_shift(1), P[0].c = O.read_shift(2), P[0].r = O.read_shift(2)), P;
  }
  function l(O, L, R) {
    var P = O.l + L, Q = c(O, L, R);
    if (Q[1].t = "s", R.vers == 20768) {
      O.l++;
      var fe = O.read_shift(1);
      return Q[1].v = O.read_shift(fe, "utf8"), Q;
    }
    return R.qpro && O.l++, Q[1].v = O.read_shift(P - O.l, "cstr"), Q;
  }
  function h(O, L, R) {
    var P = Z(7 + R.length);
    P.write_shift(1, 255), P.write_shift(2, L), P.write_shift(2, O), P.write_shift(1, 39);
    for (var Q = 0; Q < P.length; ++Q) {
      var fe = R.charCodeAt(Q);
      P.write_shift(1, fe >= 128 ? 95 : fe);
    }
    return P.write_shift(1, 0), P;
  }
  function u(O, L, R) {
    var P = c(O, L, R);
    return P[1].v = O.read_shift(2, "i"), P;
  }
  function d(O, L, R) {
    var P = Z(7);
    return P.write_shift(1, 255), P.write_shift(2, L), P.write_shift(2, O), P.write_shift(2, R, "i"), P;
  }
  function p(O, L, R) {
    var P = c(O, L, R);
    return P[1].v = O.read_shift(8, "f"), P;
  }
  function x(O, L, R) {
    var P = Z(13);
    return P.write_shift(1, 255), P.write_shift(2, L), P.write_shift(2, O), P.write_shift(8, R, "f"), P;
  }
  function g(O, L, R) {
    var P = O.l + L, Q = c(O, L, R);
    if (Q[1].v = O.read_shift(8, "f"), R.qpro) O.l = P;
    else {
      var fe = O.read_shift(2);
      N(O.slice(O.l, O.l + fe), Q), O.l += fe;
    }
    return Q;
  }
  function w(O, L, R) {
    var P = L & 32768;
    return L &= -32769, L = (P ? O : 0) + (L >= 8192 ? L - 16384 : L), (P ? "" : "$") + (R ? nt(L) : xt(L));
  }
  var E = {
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
  function N(O, L) {
    bt(O, 0);
    for (var R = [], P = 0, Q = "", fe = "", oe = "", ie = ""; O.l < O.length; ) {
      var re = O[O.l++];
      switch (re) {
        case 0:
          R.push(O.read_shift(8, "f"));
          break;
        case 1:
          fe = w(L[0].c, O.read_shift(2), !0), Q = w(L[0].r, O.read_shift(2), !1), R.push(fe + Q);
          break;
        case 2:
          {
            var Ce = w(L[0].c, O.read_shift(2), !0), b = w(L[0].r, O.read_shift(2), !1);
            fe = w(L[0].c, O.read_shift(2), !0), Q = w(L[0].r, O.read_shift(2), !1), R.push(Ce + b + ":" + fe + Q);
          }
          break;
        case 3:
          if (O.l < O.length) {
            console.error("WK1 premature formula end");
            return;
          }
          break;
        case 4:
          R.push("(" + R.pop() + ")");
          break;
        case 5:
          R.push(O.read_shift(2));
          break;
        case 6:
          {
            for (var Je = ""; re = O[O.l++]; ) Je += String.fromCharCode(re);
            R.push('"' + Je.replace(/"/g, '""') + '"');
          }
          break;
        case 8:
          R.push("-" + R.pop());
          break;
        case 23:
          R.push("+" + R.pop());
          break;
        case 22:
          R.push("NOT(" + R.pop() + ")");
          break;
        case 20:
        case 21:
          ie = R.pop(), oe = R.pop(), R.push(["AND", "OR"][re - 20] + "(" + oe + "," + ie + ")");
          break;
        default:
          if (re < 32 && v[re])
            ie = R.pop(), oe = R.pop(), R.push(oe + v[re] + ie);
          else if (E[re]) {
            if (P = E[re][1], P == 69 && (P = O[O.l++]), P > R.length) {
              console.error("WK1 bad formula parse 0x" + re.toString(16) + ":|" + R.join("|") + "|");
              return;
            }
            var Pe = R.slice(-P);
            R.length -= P, R.push(E[re][0] + "(" + Pe.join(",") + ")");
          } else return re <= 7 ? console.error("WK1 invalid opcode " + re.toString(16)) : re <= 24 ? console.error("WK1 unsupported op " + re.toString(16)) : re <= 30 ? console.error("WK1 invalid opcode " + re.toString(16)) : re <= 115 ? console.error("WK1 unsupported function opcode " + re.toString(16)) : console.error("WK1 unrecognized opcode " + re.toString(16));
      }
    }
    R.length == 1 ? L[1].f = "" + R[0] : console.error("WK1 bad formula parse |" + R.join("|") + "|");
  }
  function S(O) {
    var L = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
    return L[0].r = O.read_shift(2), L[3] = O[O.l++], L[0].c = O[O.l++], L;
  }
  function I(O, L) {
    var R = S(O);
    return R[1].t = "s", R[1].v = O.read_shift(L - 4, "cstr"), R;
  }
  function k(O, L, R, P) {
    var Q = Z(6 + P.length);
    Q.write_shift(2, O), Q.write_shift(1, R), Q.write_shift(1, L), Q.write_shift(1, 39);
    for (var fe = 0; fe < P.length; ++fe) {
      var oe = P.charCodeAt(fe);
      Q.write_shift(1, oe >= 128 ? 95 : oe);
    }
    return Q.write_shift(1, 0), Q;
  }
  function U(O, L) {
    var R = S(O);
    R[1].v = O.read_shift(2);
    var P = R[1].v >> 1;
    if (R[1].v & 1)
      switch (P & 7) {
        case 0:
          P = (P >> 3) * 5e3;
          break;
        case 1:
          P = (P >> 3) * 500;
          break;
        case 2:
          P = (P >> 3) / 20;
          break;
        case 3:
          P = (P >> 3) / 200;
          break;
        case 4:
          P = (P >> 3) / 2e3;
          break;
        case 5:
          P = (P >> 3) / 2e4;
          break;
        case 6:
          P = (P >> 3) / 16;
          break;
        case 7:
          P = (P >> 3) / 64;
          break;
      }
    return R[1].v = P, R;
  }
  function C(O, L) {
    var R = S(O), P = O.read_shift(4), Q = O.read_shift(4), fe = O.read_shift(2);
    if (fe == 65535)
      return P === 0 && Q === 3221225472 ? (R[1].t = "e", R[1].v = 15) : P === 0 && Q === 3489660928 ? (R[1].t = "e", R[1].v = 42) : R[1].v = 0, R;
    var oe = fe & 32768;
    return fe = (fe & 32767) - 16446, R[1].v = (1 - oe * 2) * (Q * Math.pow(2, fe + 32) + P * Math.pow(2, fe)), R;
  }
  function D(O, L, R, P) {
    var Q = Z(14);
    if (Q.write_shift(2, O), Q.write_shift(1, R), Q.write_shift(1, L), P == 0)
      return Q.write_shift(4, 0), Q.write_shift(4, 0), Q.write_shift(2, 65535), Q;
    var fe = 0, oe = 0, ie = 0, re = 0;
    return P < 0 && (fe = 1, P = -P), oe = Math.log2(P) | 0, P /= Math.pow(2, oe - 31), re = P >>> 0, re & 2147483648 || (P /= 2, ++oe, re = P >>> 0), P -= re, re |= 2147483648, re >>>= 0, P *= Math.pow(2, 32), ie = P >>> 0, Q.write_shift(4, ie), Q.write_shift(4, re), oe += 16383 + (fe ? 32768 : 0), Q.write_shift(2, oe), Q;
  }
  function M(O, L) {
    var R = C(O);
    return O.l += L - 14, R;
  }
  function B(O, L) {
    var R = S(O), P = O.read_shift(4);
    return R[1].v = P >> 6, R;
  }
  function Y(O, L) {
    var R = S(O), P = O.read_shift(8, "f");
    return R[1].v = P, R;
  }
  function he(O, L) {
    var R = Y(O);
    return O.l += L - 10, R;
  }
  function W(O, L) {
    return O[O.l + L - 1] == 0 ? O.read_shift(L, "cstr") : "";
  }
  function ee(O, L) {
    var R = O[O.l++];
    R > L - 1 && (R = L - 1);
    for (var P = ""; P.length < R; ) P += String.fromCharCode(O[O.l++]);
    return P;
  }
  function ae(O, L, R) {
    if (!(!R.qpro || L < 21)) {
      var P = O.read_shift(1);
      O.l += 17, O.l += 1, O.l += 2;
      var Q = O.read_shift(L - 21, "cstr");
      return [P, Q];
    }
  }
  function Re(O, L) {
    for (var R = {}, P = O.l + L; O.l < P; ) {
      var Q = O.read_shift(2);
      if (Q == 14e3) {
        for (R[Q] = [0, ""], R[Q][0] = O.read_shift(2); O[O.l]; )
          R[Q][1] += String.fromCharCode(O[O.l]), O.l++;
        O.l++;
      }
    }
    return R;
  }
  function H(O, L) {
    var R = Z(5 + O.length);
    R.write_shift(2, 14e3), R.write_shift(2, L);
    for (var P = 0; P < O.length; ++P) {
      var Q = O.charCodeAt(P);
      R[R.l++] = Q > 127 ? 95 : Q;
    }
    return R[R.l++] = 0, R;
  }
  var ye = {
    /*::[*/
    0: { n: "BOF", f: vt },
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
    13: { n: "INTEGER", f: u },
    /*::[*/
    14: { n: "NUMBER", f: p },
    /*::[*/
    15: { n: "LABEL", f: l },
    /*::[*/
    16: { n: "FORMULA", f: g },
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
  }, ke = {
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
    22: { n: "LABEL16", f: I },
    /*::[*/
    23: { n: "NUMBER17", f: C },
    /*::[*/
    24: { n: "NUMBER18", f: U },
    /*::[*/
    25: { n: "FORMULA19", f: M },
    /*::[*/
    26: { n: "FORMULA1A" },
    /*::[*/
    27: { n: "XFORMAT", f: Re },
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
    40: { n: "FORMULA28", f: he },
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
function lx(e) {
  var r = {}, t = e.match(Ht), a = 0, n = !1;
  if (t) for (; a != t.length; ++a) {
    var i = Te(t[a]);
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
        r.cp = Ps[parseInt(i.val, 10)];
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
var hx = /* @__PURE__ */ function() {
  var e = Mn("t"), r = Mn("rPr");
  function t(i) {
    var s = i.match(e);
    if (!s) return { t: "s", v: "" };
    var f = { t: "s", v: Ue(s[1]) }, o = i.match(r);
    return o && (f.s = lx(o[1])), f;
  }
  var a = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
  return function(s) {
    return s.replace(a, "").split(n).map(t).filter(function(f) {
      return f.v;
    });
  };
}(), ux = /* @__PURE__ */ function() {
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
}(), dx = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, xx = /<(?:\w+:)?r>/, px = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function s0(e, r) {
  var t = r ? r.cellHTML : !0, a = {};
  return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (a.t = Ue(Ge(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), a.r = Ge(e), t && (a.h = Gs(a.t))) : (
    /*y = */
    e.match(xx) && (a.r = Ge(e), a.t = Ue(Ge((e.replace(px, "").match(dx) || []).join("").replace(Ht, ""))), t && (a.h = ux(hx(a.r))))
  ), a) : { t: "" };
}
var gx = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, mx = /<(?:\w+:)?(?:si|sstItem)>/g, vx = /<\/(?:\w+:)?(?:si|sstItem)>/;
function wx(e, r) {
  var t = [], a = "";
  if (!e) return t;
  var n = e.match(gx);
  if (n) {
    a = n[2].replace(mx, "").split(vx);
    for (var i = 0; i != a.length; ++i) {
      var s = s0(a[i].trim(), r);
      s != null && (t[t.length] = s);
    }
    n = Te(n[1]), t.Count = n.count, t.Unique = n.uniqueCount;
  }
  return t;
}
var _x = /^\s|\s$|[\t\n\r]/;
function Cc(e, r) {
  if (!r.bookSST) return "";
  var t = [pt];
  t[t.length] = ce("sst", null, {
    xmlns: Ia[0],
    count: e.Count,
    uniqueCount: e.Unique
  });
  for (var a = 0; a != e.length; ++a)
    if (e[a] != null) {
      var n = e[a], i = "<si>";
      n.r ? i += n.r : (i += "<t", n.t || (n.t = ""), n.t.match(_x) && (i += ' xml:space="preserve"'), i += ">" + je(n.t) + "</t>"), i += "</si>", t[t.length] = i;
    }
  return t.length > 2 && (t[t.length] = "</sst>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function yx(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function Ex(e, r) {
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
function Sx(e, r) {
  return r || (r = Z(8)), r.write_shift(4, e.Count), r.write_shift(4, e.Unique), r;
}
var Tx = Du;
function kx(e) {
  var r = Yt();
  te(r, 159, Sx(e));
  for (var t = 0; t < e.length; ++t) te(r, 19, Tx(e[t]));
  return te(
    r,
    160
    /* BrtEndSst */
  ), r.end();
}
function Oc(e) {
  for (var r = [], t = e.split(""), a = 0; a < t.length; ++a) r[a] = t[a].charCodeAt(0);
  return r;
}
function zr(e, r) {
  var t = {};
  return t.Major = e.read_shift(2), t.Minor = e.read_shift(2), r >= 4 && (e.l += r - 4), t;
}
function Ax(e) {
  var r = {};
  return r.id = e.read_shift(0, "lpp4"), r.R = zr(e, 4), r.U = zr(e, 4), r.W = zr(e, 4), r;
}
function Fx(e) {
  for (var r = e.read_shift(4), t = e.l + r - 4, a = {}, n = e.read_shift(4), i = []; n-- > 0; ) i.push({ t: e.read_shift(4), v: e.read_shift(0, "lpp4") });
  if (a.name = e.read_shift(0, "lpp4"), a.comps = i, e.l != t) throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + t);
  return a;
}
function bx(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(Fx(e));
  return r;
}
function Cx(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(e.read_shift(0, "lpp4"));
  return r;
}
function Ox(e) {
  var r = {};
  return e.read_shift(4), e.l += 4, r.id = e.read_shift(0, "lpp4"), r.name = e.read_shift(0, "lpp4"), r.R = zr(e, 4), r.U = zr(e, 4), r.W = zr(e, 4), r;
}
function Ix(e) {
  var r = Ox(e);
  if (r.ename = e.read_shift(0, "8lpp4"), r.blksz = e.read_shift(4), r.cmode = e.read_shift(4), e.read_shift(4) != 4) throw new Error("Bad !Primary record");
  return r;
}
function Ic(e, r) {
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
function Nc(e, r) {
  var t = {}, a = e.l + r;
  return e.l += 4, t.Salt = e.slice(e.l, e.l + 16), e.l += 16, t.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), t.VerifierHash = e.slice(e.l, a), e.l = a, t;
}
function Nx(e) {
  var r = zr(e);
  switch (r.Minor) {
    case 2:
      return [r.Minor, Bx(e)];
    case 3:
      return [r.Minor, Dx()];
    case 4:
      return [r.Minor, Rx(e)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + r.Minor);
}
function Bx(e) {
  var r = e.read_shift(4);
  if ((r & 63) != 36) throw new Error("EncryptionInfo mismatch");
  var t = e.read_shift(4), a = Ic(e, t), n = Nc(e, e.length - e.l);
  return { t: "Std", h: a, v: n };
}
function Dx() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function Rx(e) {
  var r = ["saltSize", "blockSize", "keyBits", "hashSize", "cipherAlgorithm", "cipherChaining", "hashAlgorithm", "saltValue"];
  e.l += 4;
  var t = e.read_shift(e.length - e.l, "utf8"), a = {};
  return t.replace(Ht, function(i) {
    var s = Te(i);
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
function Px(e, r) {
  var t = {}, a = t.EncryptionVersionInfo = zr(e, 4);
  if (r -= 4, a.Minor != 2) throw new Error("unrecognized minor version code: " + a.Minor);
  if (a.Major > 4 || a.Major < 2) throw new Error("unrecognized major version code: " + a.Major);
  t.Flags = e.read_shift(4), r -= 4;
  var n = e.read_shift(4);
  return r -= 4, t.EncryptionHeader = Ic(e, n), r -= n, t.EncryptionVerifier = Nc(e, r), t;
}
function Lx(e) {
  var r = {}, t = r.EncryptionVersionInfo = zr(e, 4);
  if (t.Major != 1 || t.Minor != 1) throw "unrecognized version code " + t.Major + " : " + t.Minor;
  return r.Salt = e.read_shift(16), r.EncryptedVerifier = e.read_shift(16), r.EncryptedVerifierHash = e.read_shift(16), r;
}
function f0(e) {
  var r = 0, t, a = Oc(e), n = a.length + 1, i, s, f, o, c;
  for (t = ia(n), t[0] = a.length, i = 1; i != n; ++i) t[i] = a[i - 1];
  for (i = n - 1; i >= 0; --i)
    s = t[i], f = r & 16384 ? 1 : 0, o = r << 1 & 32767, c = f | o, r = c ^ s;
  return r ^ 52811;
}
var Bc = /* @__PURE__ */ function() {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0], r = [57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287, 34041, 10252, 43370, 20163], t = [44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267, 50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885, 1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821, 43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791, 40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592, 63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697, 3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388, 60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251, 34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516, 33032, 4657, 9314, 18628], a = function(s) {
    return (s / 2 | s * 128) & 255;
  }, n = function(s, f) {
    return a(s ^ f);
  }, i = function(s) {
    for (var f = r[s.length - 1], o = 104, c = s.length - 1; c >= 0; --c)
      for (var l = s[c], h = 0; h != 7; ++h)
        l & 64 && (f ^= t[o]), l *= 2, --o;
    return f;
  };
  return function(s) {
    for (var f = Oc(s), o = i(f), c = f.length, l = ia(16), h = 0; h != 16; ++h) l[h] = 0;
    var u, d, p;
    for ((c & 1) === 1 && (u = o >> 8, l[c] = n(e[0], u), --c, u = o & 255, d = f[f.length - 1], l[c] = n(d, u)); c > 0; )
      --c, u = o >> 8, l[c] = n(f[c], u), --c, u = o & 255, l[c] = n(f[c], u);
    for (c = 15, p = 15 - f.length; p > 0; )
      u = o >> 8, l[c] = n(e[p], u), --c, --p, u = o & 255, l[c] = n(f[c], u), --c, --p;
    return l;
  };
}(), Mx = function(e, r, t, a, n) {
  n || (n = r), a || (a = Bc(e));
  var i, s;
  for (i = 0; i != r.length; ++i)
    s = r[i], s ^= a[t], s = (s >> 5 | s << 3) & 255, n[i] = s, ++t;
  return [n, t, a];
}, Ux = function(e) {
  var r = 0, t = Bc(e);
  return function(a) {
    var n = Mx("", a, r, t);
    return r = n[1], n[0];
  };
};
function Wx(e, r, t, a) {
  var n = { key: vt(e), verificationBytes: vt(e) };
  return t.password && (n.verifier = f0(t.password)), a.valid = n.verificationBytes === n.verifier, a.valid && (a.insitu = Ux(t.password)), n;
}
function Hx(e, r, t) {
  var a = t || {};
  return a.Info = e.read_shift(2), e.l -= 2, a.Info === 1 ? a.Data = Lx(e) : a.Data = Px(e, r), a;
}
function $x(e, r, t) {
  var a = { Type: t.biff >= 8 ? e.read_shift(2) : 0 };
  return a.Type ? Hx(e, r - 2, a) : Wx(e, t.biff >= 8 ? r : r - 2, t, a), a;
}
var Dc = /* @__PURE__ */ function() {
  function e(n, i) {
    switch (i.type) {
      case "base64":
        return r(rr(n), i);
      case "binary":
        return r(n, i);
      case "buffer":
        return r(Oe && Buffer.isBuffer(n) ? n.toString("binary") : ha(n), i);
      case "array":
        return r(ka(n), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function r(n, i) {
    var s = i || {}, f = s.dense ? [] : {}, o = n.match(/\\trowd.*?\\row\b/g);
    if (!o.length) throw new Error("RTF missing table");
    var c = { s: { c: 0, r: 0 }, e: { c: 0, r: o.length - 1 } };
    return o.forEach(function(l, h) {
      Array.isArray(f) && (f[h] = []);
      for (var u = /\\\w+\b/g, d = 0, p, x = -1; p = u.exec(l); ) {
        switch (p[0]) {
          case "\\cell":
            var g = l.slice(d, u.lastIndex - p[0].length);
            if (g[0] == " " && (g = g.slice(1)), ++x, g.length) {
              var w = { v: g, t: "s" };
              Array.isArray(f) ? f[h][x] = w : f[Se({ r: h, c: x })] = w;
            }
            break;
        }
        d = u.lastIndex;
      }
      x > c.e.c && (c.e.c = x);
    }), f["!ref"] = Fe(c), f;
  }
  function t(n, i) {
    return ua(e(n, i), i);
  }
  function a(n) {
    for (var i = ["{\\rtf1\\ansi"], s = We(n["!ref"]), f, o = Array.isArray(n), c = s.s.r; c <= s.e.r; ++c) {
      i.push("\\trowd\\trautofit1");
      for (var l = s.s.c; l <= s.e.c; ++l) i.push("\\cellx" + (l + 1));
      for (i.push("\\pard\\intbl"), l = s.s.c; l <= s.e.c; ++l) {
        var h = Se({ r: c, c: l });
        f = o ? (n[c] || [])[l] : n[h], !(!f || f.v == null && (!f.f || f.F)) && (i.push(" " + (f.w || (Gr(f), f.w))), i.push("\\cell"));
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
function Vx(e) {
  var r = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [parseInt(r.slice(0, 2), 16), parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16)];
}
function $n(e) {
  for (var r = 0, t = 1; r != 3; ++r) t = t * 256 + (e[r] > 255 ? 255 : e[r] < 0 ? 0 : e[r]);
  return t.toString(16).toUpperCase().slice(1);
}
function zx(e) {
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
function jx(e) {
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
function Bi(e, r) {
  if (r === 0) return e;
  var t = zx(Vx(e));
  return r < 0 ? t[2] = t[2] * (1 + r) : t[2] = 1 - (1 - t[2]) * (1 - r), $n(jx(t));
}
var Rc = 6, Gx = 15, Xx = 1, Pt = Rc;
function Vn(e) {
  return Math.floor((e + Math.round(128 / Pt) / 256) * Pt);
}
function zn(e) {
  return Math.floor((e - 5) / Pt * 100 + 0.5) / 100;
}
function Di(e) {
  return Math.round((e * Pt + 5) / Pt * 256) / 256;
}
function ss(e) {
  return Di(zn(Vn(e)));
}
function o0(e) {
  var r = Math.abs(e - ss(e)), t = Pt;
  if (r > 5e-3) for (Pt = Xx; Pt < Gx; ++Pt) Math.abs(e - ss(e)) <= r && (r = Math.abs(e - ss(e)), t = Pt);
  Pt = t;
}
function sa(e) {
  e.width ? (e.wpx = Vn(e.width), e.wch = zn(e.wpx), e.MDW = Pt) : e.wpx ? (e.wch = zn(e.wpx), e.width = Di(e.wch), e.MDW = Pt) : typeof e.wch == "number" && (e.width = Di(e.wch), e.wpx = Vn(e.width), e.MDW = Pt), e.customWidth && delete e.customWidth;
}
var Yx = 96, Pc = Yx;
function jn(e) {
  return e * 96 / Pc;
}
function en(e) {
  return e * Pc / 96;
}
var Kx = {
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
function Jx(e, r, t, a) {
  r.Borders = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var f = Te(s);
    switch (Br(f[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        n = /*::(*/
        {}, f.diagonalUp && (n.diagonalUp = Ze(f.diagonalUp)), f.diagonalDown && (n.diagonalDown = Ze(f.diagonalDown)), r.Borders.push(n);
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
function Zx(e, r, t, a) {
  r.Fills = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var f = Te(s);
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
function qx(e, r, t, a) {
  r.Fonts = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var f = Te(s);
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
        f.val && (n.name = Ge(f.val));
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        n.bold = f.val ? Ze(f.val) : 1;
        break;
      case "<b/>":
        n.bold = 1;
        break;
      case "<i":
        n.italic = f.val ? Ze(f.val) : 1;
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
        n.strike = f.val ? Ze(f.val) : 1;
        break;
      case "<strike/>":
        n.strike = 1;
        break;
      case "<outline":
        n.outline = f.val ? Ze(f.val) : 1;
        break;
      case "<outline/>":
        n.outline = 1;
        break;
      case "<shadow":
        n.shadow = f.val ? Ze(f.val) : 1;
        break;
      case "<shadow/>":
        n.shadow = 1;
        break;
      case "<condense":
        n.condense = f.val ? Ze(f.val) : 1;
        break;
      case "<condense/>":
        n.condense = 1;
        break;
      case "<extend":
        n.extend = f.val ? Ze(f.val) : 1;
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
        f.codepage = Ps[parseInt(f.val, 10)];
        break;
      case "<color":
        if (n.color || (n.color = {}), f.auto && (n.color.auto = Ze(f.auto)), f.rgb) n.color.rgb = f.rgb.slice(-6);
        else if (f.indexed) {
          n.color.index = parseInt(f.indexed, 10);
          var o = _a[n.color.index];
          n.color.index == 81 && (o = _a[1]), o || (o = _a[1]), n.color.rgb = o[0].toString(16) + o[1].toString(16) + o[2].toString(16);
        } else f.theme && (n.color.theme = parseInt(f.theme, 10), f.tint && (n.color.tint = parseFloat(f.tint)), f.theme && t.themeElements && t.themeElements.clrScheme && (n.color.rgb = Bi(t.themeElements.clrScheme[n.color.theme].rgb, n.color.tint || 0)));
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
function Qx(e, r, t) {
  r.NumberFmt = [];
  for (var a = ct(Ee), n = 0; n < a.length; ++n) r.NumberFmt[a[n]] = Ee[a[n]];
  var i = e[0].match(Ht);
  if (i)
    for (n = 0; n < i.length; ++n) {
      var s = Te(i[n]);
      switch (Br(s[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var f = Ue(Ge(s.formatCode)), o = parseInt(s.numFmtId, 10);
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
function ep(e) {
  var r = ["<numFmts>"];
  return [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(t) {
    for (var a = t[0]; a <= t[1]; ++a) e[a] != null && (r[r.length] = ce("numFmt", null, { numFmtId: a, formatCode: je(e[a]) }));
  }), r.length === 1 ? "" : (r[r.length] = "</numFmts>", r[0] = ce("numFmts", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var gi = ["numFmtId", "fillId", "fontId", "borderId", "xfId"], mi = ["applyAlignment", "applyBorder", "applyFill", "applyFont", "applyNumberFormat", "applyProtection", "pivotButton", "quotePrefix"];
function tp(e, r, t) {
  r.CellXf = [];
  var a, n = !1;
  (e[0].match(Ht) || []).forEach(function(i) {
    var s = Te(i), f = 0;
    switch (Br(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        for (a = s, delete a[0], f = 0; f < gi.length; ++f) a[gi[f]] && (a[gi[f]] = parseInt(a[gi[f]], 10));
        for (f = 0; f < mi.length; ++f) a[mi[f]] && (a[mi[f]] = Ze(a[mi[f]]));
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
        s.vertical && (o.vertical = s.vertical), s.horizontal && (o.horizontal = s.horizontal), s.textRotation != null && (o.textRotation = s.textRotation), s.indent && (o.indent = s.indent), s.wrapText && (o.wrapText = Ze(s.wrapText)), a.alignment = o;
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
function rp(e) {
  var r = [];
  return r[r.length] = ce("cellXfs", null), e.forEach(function(t) {
    r[r.length] = ce("xf", null, t);
  }), r[r.length] = "</cellXfs>", r.length === 2 ? "" : (r[0] = ce("cellXfs", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var ap = /* @__PURE__ */ function() {
  var r = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, t = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, a = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, n = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function(f, o, c) {
    var l = {};
    if (!f) return l;
    f = f.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
    var h;
    return (h = f.match(r)) && Qx(h, l, c), (h = f.match(n)) && qx(h, l, o, c), (h = f.match(a)) && Zx(h, l, o, c), (h = f.match(i)) && Jx(h, l, o, c), (h = f.match(t)) && tp(h, l, c), l;
  };
}();
function Lc(e, r) {
  var t = [pt, ce("styleSheet", null, {
    xmlns: Ia[0],
    "xmlns:vt": Et.vt
  })], a;
  return e.SSF && (a = ep(e.SSF)) != null && (t[t.length] = a), t[t.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', t[t.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', t[t.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', t[t.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (a = rp(r.cellXfs)) && (t[t.length] = a), t[t.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', t[t.length] = '<dxfs count="0"/>', t[t.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', t.length > 2 && (t[t.length] = "</styleSheet>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function np(e, r) {
  var t = e.read_shift(2), a = Ut(e);
  return [t, a];
}
function ip(e, r, t) {
  t || (t = Z(6 + 4 * r.length)), t.write_shift(2, e), At(r, t);
  var a = t.length > t.l ? t.slice(0, t.l) : t;
  return t.l == null && (t.l = t.length), a;
}
function sp(e, r, t) {
  var a = {};
  a.sz = e.read_shift(2) / 20;
  var n = Hu(e);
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
  switch (o > 0 && (a.charset = o), e.l++, a.color = Wu(e), e.read_shift(1)) {
    case 1:
      a.scheme = "major";
      break;
    case 2:
      a.scheme = "minor";
      break;
  }
  return a.name = Ut(e), a;
}
function fp(e, r) {
  r || (r = Z(25 + 4 * 32)), r.write_shift(2, e.sz * 20), $u(e, r), r.write_shift(2, e.bold ? 700 : 400);
  var t = 0;
  e.vertAlign == "superscript" ? t = 1 : e.vertAlign == "subscript" && (t = 2), r.write_shift(2, t), r.write_shift(1, e.underline || 0), r.write_shift(1, e.family || 0), r.write_shift(1, e.charset || 0), r.write_shift(1, 0), Oi(e.color, r);
  var a = 0;
  return a = 2, r.write_shift(1, a), At(e.name, r), r.length > r.l ? r.slice(0, r.l) : r;
}
var op = [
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
], fs, cp = Wt;
function Of(e, r) {
  r || (r = Z(4 * 3 + 8 * 7 + 16 * 1)), fs || (fs = Hi(op));
  var t = fs[e.patternType];
  t == null && (t = 40), r.write_shift(4, t);
  var a = 0;
  if (t != 40)
    for (Oi({ auto: 1 }, r), Oi({ auto: 1 }, r); a < 12; ++a) r.write_shift(4, 0);
  else {
    for (; a < 4; ++a) r.write_shift(4, 0);
    for (; a < 12; ++a) r.write_shift(4, 0);
  }
  return r.length > r.l ? r.slice(0, r.l) : r;
}
function lp(e, r) {
  var t = e.l + r, a = e.read_shift(2), n = e.read_shift(2);
  return e.l = t, { ixfe: a, numFmtId: n };
}
function Mc(e, r, t) {
  t || (t = Z(16)), t.write_shift(2, r || 0), t.write_shift(2, e.numFmtId || 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
  var a = 0;
  return t.write_shift(1, a), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(1, 0), t;
}
function vn(e, r) {
  return r || (r = Z(10)), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var hp = Wt;
function up(e, r) {
  return r || (r = Z(51)), r.write_shift(1, 0), vn(null, r), vn(null, r), vn(null, r), vn(null, r), vn(null, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function dp(e, r) {
  return r || (r = Z(12 + 4 * 10)), r.write_shift(4, e.xfId), r.write_shift(2, 1), r.write_shift(1, 0), r.write_shift(1, 0), Ci(e.name || "", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function xp(e, r, t) {
  var a = Z(2052);
  return a.write_shift(4, e), Ci(r, a), Ci(t, a), a.length > a.l ? a.slice(0, a.l) : a;
}
function pp(e, r, t) {
  var a = {};
  a.NumberFmt = [];
  for (var n in Ee) a.NumberFmt[n] = Ee[n];
  a.CellXf = [], a.Fonts = [];
  var i = [], s = !1;
  return Kr(e, function(o, c, l) {
    switch (l) {
      case 44:
        a.NumberFmt[o[0]] = o[1], Vr(o[1], o[0]);
        break;
      case 43:
        a.Fonts.push(o), o.color.theme != null && r && r.themeElements && r.themeElements.clrScheme && (o.color.rgb = Bi(r.themeElements.clrScheme[o.color.theme].rgb, o.color.tint || 0));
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
function gp(e, r) {
  if (r) {
    var t = 0;
    [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && ++t;
    }), t != 0 && (te(e, 615, kr(t)), [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && te(e, 44, ip(n, r[n]));
    }), te(
      e,
      616
      /* BrtEndFmts */
    ));
  }
}
function mp(e) {
  var r = 1;
  te(e, 611, kr(r)), te(e, 43, fp({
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
function vp(e) {
  var r = 2;
  te(e, 603, kr(r)), te(e, 45, Of({ patternType: "none" })), te(e, 45, Of({ patternType: "gray125" })), te(
    e,
    604
    /* BrtEndFills */
  );
}
function wp(e) {
  var r = 1;
  te(e, 613, kr(r)), te(e, 46, up()), te(
    e,
    614
    /* BrtEndBorders */
  );
}
function _p(e) {
  var r = 1;
  te(e, 626, kr(r)), te(e, 47, Mc({
    numFmtId: 0
  }, 65535)), te(
    e,
    627
    /* BrtEndCellStyleXFs */
  );
}
function yp(e, r) {
  te(e, 617, kr(r.length)), r.forEach(function(t) {
    te(e, 47, Mc(t, 0));
  }), te(
    e,
    618
    /* BrtEndCellXFs */
  );
}
function Ep(e) {
  var r = 1;
  te(e, 619, kr(r)), te(e, 48, dp({
    xfId: 0,
    name: "Normal"
  })), te(
    e,
    620
    /* BrtEndStyles */
  );
}
function Sp(e) {
  var r = 0;
  te(e, 505, kr(r)), te(
    e,
    506
    /* BrtEndDXFs */
  );
}
function Tp(e) {
  var r = 0;
  te(e, 508, xp(r, "TableStyleMedium9", "PivotStyleMedium4")), te(
    e,
    509
    /* BrtEndTableStyles */
  );
}
function kp(e, r) {
  var t = Yt();
  return te(
    t,
    278
    /* BrtBeginStyleSheet */
  ), gp(t, e.SSF), mp(t), vp(t), wp(t), _p(t), yp(t, r.cellXfs), Ep(t), Sp(t), Tp(t), te(
    t,
    279
    /* BrtEndStyleSheet */
  ), t.end();
}
var Ap = [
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
function Fp(e, r, t) {
  r.themeElements.clrScheme = [];
  var a = {};
  (e[0].match(Ht) || []).forEach(function(n) {
    var i = Te(n);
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
        i[0].charAt(1) === "/" ? (r.themeElements.clrScheme[Ap.indexOf(i[0])] = a, a = {}) : a.name = i[0].slice(3, i[0].length - 1);
        break;
      default:
        if (t && t.WTF) throw new Error("Unrecognized " + i[0] + " in clrScheme");
    }
  });
}
function bp() {
}
function Cp() {
}
var Op = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, Ip = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, Np = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function Bp(e, r, t) {
  r.themeElements = {};
  var a;
  [
    /* clrScheme CT_ColorScheme */
    ["clrScheme", Op, Fp],
    /* fontScheme CT_FontScheme */
    ["fontScheme", Ip, bp],
    /* fmtScheme CT_StyleMatrix */
    ["fmtScheme", Np, Cp]
  ].forEach(function(n) {
    if (!(a = e.match(n[1]))) throw new Error(n[0] + " not found in themeElements");
    n[2](a, r, t);
  });
}
var Dp = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function Uc(e, r) {
  (!e || e.length === 0) && (e = c0());
  var t, a = {};
  if (!(t = e.match(Dp))) throw new Error("themeElements not found in theme");
  return Bp(t[0], a, r), a.raw = e, a;
}
function c0(e, r) {
  if (r && r.themeXLSX) return r.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var t = [pt];
  return t[t.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', t[t.length] = "<a:themeElements>", t[t.length] = '<a:clrScheme name="Office">', t[t.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', t[t.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', t[t.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', t[t.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', t[t.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', t[t.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', t[t.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', t[t.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', t[t.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', t[t.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', t[t.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', t[t.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', t[t.length] = "</a:clrScheme>", t[t.length] = '<a:fontScheme name="Office">', t[t.length] = "<a:majorFont>", t[t.length] = '<a:latin typeface="Cambria"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:majorFont>", t[t.length] = "<a:minorFont>", t[t.length] = '<a:latin typeface="Calibri"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Arial"/>', t[t.length] = '<a:font script="Hebr" typeface="Arial"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Arial"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:minorFont>", t[t.length] = "</a:fontScheme>", t[t.length] = '<a:fmtScheme name="Office">', t[t.length] = "<a:fillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="1"/>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="0"/>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:fillStyleLst>", t[t.length] = "<a:lnStyleLst>", t[t.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = "</a:lnStyleLst>", t[t.length] = "<a:effectStyleLst>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', t[t.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', t[t.length] = "</a:effectStyle>", t[t.length] = "</a:effectStyleLst>", t[t.length] = "<a:bgFillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:bgFillStyleLst>", t[t.length] = "</a:fmtScheme>", t[t.length] = "</a:themeElements>", t[t.length] = "<a:objectDefaults>", t[t.length] = "<a:spDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', t[t.length] = "</a:spDef>", t[t.length] = "<a:lnDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', t[t.length] = "</a:lnDef>", t[t.length] = "</a:objectDefaults>", t[t.length] = "<a:extraClrSchemeLst/>", t[t.length] = "</a:theme>", t.join("");
}
function Rp(e, r, t) {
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
      s = Io(i, { type: "array" });
    } catch {
      return;
    }
    var f = tr(s, "theme/theme/theme1.xml", !0);
    if (f)
      return Uc(f, t);
  }
}
function Pp(e) {
  return e.read_shift(4);
}
function Lp(e) {
  var r = {};
  switch (r.xclrType = e.read_shift(2), r.nTintShade = e.read_shift(2), r.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      r.xclrValue = Mp(e, 4);
      break;
    case 2:
      r.xclrValue = vc(e);
      break;
    case 3:
      r.xclrValue = Pp(e);
      break;
    case 4:
      e.l += 4;
      break;
  }
  return e.l += 8, r;
}
function Mp(e, r) {
  return Wt(e, r);
}
function Up(e, r) {
  return Wt(e, r);
}
function Wp(e) {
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
      a[1] = Lp(e);
      break;
    case 6:
      a[1] = Up(e, t);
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
function Hp(e, r) {
  var t = e.l + r;
  e.l += 2;
  var a = e.read_shift(2);
  e.l += 2;
  for (var n = e.read_shift(2), i = []; n-- > 0; ) i.push(Wp(e, t - e.l));
  return { ixfe: a, ext: i };
}
function $p(e, r) {
  r.forEach(function(t) {
    switch (t[0]) {
    }
  });
}
function Vp(e, r) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: Ut(e)
  };
}
function zp(e) {
  var r = Z(12 + 2 * e.name.length);
  return r.write_shift(4, e.flags), r.write_shift(4, e.version), At(e.name, r), r.slice(0, r.l);
}
function jp(e) {
  for (var r = [], t = e.read_shift(4); t-- > 0; )
    r.push([e.read_shift(4), e.read_shift(4)]);
  return r;
}
function Gp(e) {
  var r = Z(4 + 8 * e.length);
  r.write_shift(4, e.length);
  for (var t = 0; t < e.length; ++t)
    r.write_shift(4, e[t][0]), r.write_shift(4, e[t][1]);
  return r;
}
function Xp(e, r) {
  var t = Z(8 + 2 * r.length);
  return t.write_shift(4, e), At(r, t), t.slice(0, t.l);
}
function Yp(e) {
  return e.l += 4, e.read_shift(4) != 0;
}
function Kp(e, r) {
  var t = Z(8);
  return t.write_shift(4, e), t.write_shift(4, 1), t;
}
function Jp(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] }, n = t || {}, i = [], s = !1, f = 2;
  return Kr(e, function(o, c, l) {
    switch (l) {
      case 335:
        a.Types.push({ name: o.name });
        break;
      case 51:
        o.forEach(function(h) {
          f == 1 ? a.Cell.push({ type: a.Types[h[0] - 1].name, index: h[1] }) : f == 0 && a.Value.push({ type: a.Types[h[0] - 1].name, index: h[1] });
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
function Zp() {
  var e = Yt();
  return te(e, 332), te(e, 334, kr(1)), te(e, 335, zp({
    name: "XLDAPR",
    version: 12e4,
    flags: 3496657072
  })), te(e, 336), te(e, 339, Xp(1, "XLDAPR")), te(e, 52), te(e, 35, kr(514)), te(e, 4096, kr(0)), te(e, 4097, xr(1)), te(e, 36), te(e, 53), te(e, 340), te(e, 337, Kp(1)), te(e, 51, Gp([[1, 0]])), te(e, 338), te(e, 333), e.end();
}
function qp(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] };
  if (!e)
    return a;
  var n = !1, i = 2, s;
  return e.replace(Ht, function(f) {
    var o = Te(f);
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
function Wc() {
  var e = [pt];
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
function Qp(e) {
  var r = [];
  if (!e) return r;
  var t = 1;
  return (e.match(Ht) || []).forEach(function(a) {
    var n = Te(a);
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
function eg(e) {
  var r = {};
  r.i = e.read_shift(4);
  var t = {};
  t.r = e.read_shift(4), t.c = e.read_shift(4), r.r = Se(t);
  var a = e.read_shift(1);
  return a & 2 && (r.l = "1"), a & 8 && (r.a = "1"), r;
}
function tg(e, r, t) {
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
function rg(e, r, t, a) {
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
function ag(e, r) {
  if (!e) return "??";
  var t = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return r["!id"][t].Target;
}
var ja = 1024;
function Hc(e, r) {
  for (var t = [21600, 21600], a = ["m0,0l0", t[1], t[0], t[1], t[0], "0xe"].join(","), n = [
    ce("xml", null, { "xmlns:v": qt.v, "xmlns:o": qt.o, "xmlns:x": qt.x, "xmlns:mv": qt.mv }).replace(/\/>/, ">"),
    ce("o:shapelayout", ce("o:idmap", null, { "v:ext": "edit", data: e }), { "v:ext": "edit" }),
    ce("v:shapetype", [
      ce("v:stroke", null, { joinstyle: "miter" }),
      ce("v:path", null, { gradientshapeok: "t", "o:connecttype": "rect" })
    ].join(""), { id: "_x0000_t202", "o:spt": 202, coordsize: t.join(","), path: a })
  ]; ja < e * 1e3; ) ja += 1e3;
  return r.forEach(function(i) {
    var s = it(i[0]), f = (
      /*::(*/
      { color2: "#BEFF82", type: "gradient" }
    );
    f.type == "gradient" && (f.angle = "-180");
    var o = f.type == "gradient" ? ce("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" }) : null, c = ce("v:fill", o, f), l = { on: "t", obscured: "t" };
    ++ja, n = n.concat([
      "<v:shape" + Un({
        id: "_x0000_s" + ja,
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
      Ct("x:Anchor", [s.c + 1, 0, s.r + 1, 0, s.c + 3, 20, s.r + 5, 20].join(",")),
      Ct("x:AutoFill", "False"),
      Ct("x:Row", String(s.r)),
      Ct("x:Column", String(s.c)),
      i[1].hidden ? "" : "<x:Visible/>",
      "</x:ClientData>",
      "</v:shape>"
    ]);
  }), n.push("</xml>"), n.join("");
}
function If(e, r, t, a) {
  var n = Array.isArray(e), i;
  r.forEach(function(s) {
    var f = it(s.ref);
    if (n ? (e[f.r] || (e[f.r] = []), i = e[f.r][f.c]) : i = e[s.ref], !i) {
      i = { t: "z" }, n ? e[f.r][f.c] = i : e[s.ref] = i;
      var o = We(e["!ref"] || "BDWGO1000001:A1");
      o.s.r > f.r && (o.s.r = f.r), o.e.r < f.r && (o.e.r = f.r), o.s.c > f.c && (o.s.c = f.c), o.e.c < f.c && (o.e.c = f.c);
      var c = Fe(o);
      c !== e["!ref"] && (e["!ref"] = c);
    }
    i.c || (i.c = []);
    var l = { a: s.author, t: s.t, r: s.r, T: t };
    s.h && (l.h = s.h);
    for (var h = i.c.length - 1; h >= 0; --h) {
      if (!t && i.c[h].T) return;
      t && !i.c[h].T && i.c.splice(h, 1);
    }
    if (t && a) {
      for (h = 0; h < a.length; ++h)
        if (l.a == a[h].id) {
          l.a = a[h].name || l.a;
          break;
        }
    }
    i.c.push(l);
  });
}
function ng(e, r) {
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
        var o = Te(f[0]), c = { author: o.authorId && t[o.authorId] || "sheetjsghost", ref: o.ref, guid: o.guid }, l = it(o.ref);
        if (!(r.sheetRows && r.sheetRows <= l.r)) {
          var h = s.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), u = !!h && !!h[1] && s0(h[1]) || { r: "", t: "", h: "" };
          c.r = u.r, u.r == "<t></t>" && (u.t = u.h = ""), c.t = (u.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), r.cellHTML && (c.h = u.h), a.push(c);
        }
      }
    }
  }), a;
}
function $c(e) {
  var r = [pt, ce("comments", null, { xmlns: Ia[0] })], t = [];
  return r.push("<authors>"), e.forEach(function(a) {
    a[1].forEach(function(n) {
      var i = je(n.a);
      t.indexOf(i) == -1 && (t.push(i), r.push("<author>" + i + "</author>")), n.T && n.ID && t.indexOf("tc=" + n.ID) == -1 && (t.push("tc=" + n.ID), r.push("<author>tc=" + n.ID + "</author>"));
    });
  }), t.length == 0 && (t.push("SheetJ5"), r.push("<author>SheetJ5</author>")), r.push("</authors>"), r.push("<commentList>"), e.forEach(function(a) {
    var n = 0, i = [];
    if (a[1][0] && a[1][0].T && a[1][0].ID ? n = t.indexOf("tc=" + a[1][0].ID) : a[1].forEach(function(o) {
      o.a && (n = t.indexOf(je(o.a))), i.push(o.t || "");
    }), r.push('<comment ref="' + a[0] + '" authorId="' + n + '"><text>'), i.length <= 1) r.push(Ct("t", je(i[0] || "")));
    else {
      for (var s = `Comment:
    ` + i[0] + `
`, f = 1; f < i.length; ++f) s += `Reply:
    ` + i[f] + `
`;
      r.push(Ct("t", je(s)));
    }
    r.push("</text></comment>");
  }), r.push("</commentList>"), r.length > 2 && (r[r.length] = "</comments>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function ig(e, r) {
  var t = [], a = !1, n = {}, i = 0;
  return e.replace(Ht, function(f, o) {
    var c = Te(f);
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
function sg(e, r, t) {
  var a = [pt, ce("ThreadedComments", null, { xmlns: Et.TCMNT }).replace(/[\/]>/, ">")];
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
      f == 0 ? i = o.id : o.parentId = i, s.ID = o.id, s.a && (o.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + r.indexOf(s.a)).slice(-12) + "}"), a.push(ce("threadedComment", Ct("text", s.t || ""), o));
    });
  }), a.push("</ThreadedComments>"), a.join("");
}
function fg(e, r) {
  var t = [], a = !1;
  return e.replace(Ht, function(i) {
    var s = Te(i);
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
function og(e) {
  var r = [pt, ce("personList", null, {
    xmlns: Et.TCMNT,
    "xmlns:x": Ia[0]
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
function cg(e) {
  var r = {};
  r.iauthor = e.read_shift(4);
  var t = Ra(e);
  return r.rfx = t.s, r.ref = Se(t.s), e.l += 16, r;
}
function lg(e, r) {
  return r == null && (r = Z(36)), r.write_shift(4, e[1].iauthor), fn(e[0], r), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var hg = Ut;
function ug(e) {
  return At(e.slice(0, 54));
}
function dg(e, r) {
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
function xg(e) {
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
      t.indexOf(n.a) > -1 || (t.push(n.a.slice(0, 54)), te(r, 632, ug(n.a)));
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
      var i = { s: it(a[0]), e: it(a[0]) };
      te(r, 635, lg([i, n])), n.t && n.t.length > 0 && te(r, 637, Pu(n)), te(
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
var pg = "application/vnd.ms-office.vbaProject";
function gg(e) {
  var r = we.utils.cfb_new({ root: "R" });
  return e.FullPaths.forEach(function(t, a) {
    if (!(t.slice(-1) === "/" || !t.match(/_VBA_PROJECT_CUR/))) {
      var n = t.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      we.utils.cfb_add(r, n, e.FileIndex[a].content);
    }
  }), we.write(r);
}
function mg(e, r) {
  r.FullPaths.forEach(function(t, a) {
    if (a != 0) {
      var n = t.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      n.slice(-1) !== "/" && we.utils.cfb_add(e, n, r.FileIndex[a].content);
    }
  });
}
var Vc = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function vg() {
  return { "!type": "dialog" };
}
function wg() {
  return { "!type": "dialog" };
}
function _g() {
  return { "!type": "macro" };
}
function yg() {
  return { "!type": "macro" };
}
var Ja = /* @__PURE__ */ function() {
  var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, r = { r: 0, c: 0 };
  function t(a, n, i, s) {
    var f = !1, o = !1;
    i.length == 0 ? o = !0 : i.charAt(0) == "[" && (o = !0, i = i.slice(1, -1)), s.length == 0 ? f = !0 : s.charAt(0) == "[" && (f = !0, s = s.slice(1, -1));
    var c = i.length > 0 ? parseInt(i, 10) | 0 : 0, l = s.length > 0 ? parseInt(s, 10) | 0 : 0;
    return f ? l += r.c : --l, o ? c += r.r : --c, n + (f ? "" : "$") + nt(l) + (o ? "" : "$") + xt(c);
  }
  return function(n, i) {
    return r = i, n.replace(e, t);
  };
}(), l0 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, h0 = /* @__PURE__ */ function() {
  return function(r, t) {
    return r.replace(l0, function(a, n, i, s, f, o) {
      var c = Zs(s) - (i ? 0 : t.c), l = Js(o) - (f ? 0 : t.r), h = l == 0 ? "" : f ? l + 1 : "[" + l + "]", u = c == 0 ? "" : i ? c + 1 : "[" + c + "]";
      return n + "R" + h + "C" + u;
    });
  };
}();
function zc(e, r) {
  return e.replace(l0, function(t, a, n, i, s, f) {
    return a + (n == "$" ? n + i : nt(Zs(i) + r.c)) + (s == "$" ? s + f : xt(Js(f) + r.r));
  });
}
function Eg(e, r, t) {
  var a = Kt(r), n = a.s, i = it(t), s = { r: i.r - n.r, c: i.c - n.c };
  return zc(e, s);
}
function Sg(e) {
  return e.length != 1;
}
function Nf(e) {
  return e.replace(/_xlfn\./g, "");
}
function gt(e) {
  e.l += 1;
}
function fa(e, r) {
  var t = e.read_shift(2);
  return [t & 16383, t >> 14 & 1, t >> 15 & 1];
}
function jc(e, r, t) {
  var a = 2;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return Gc(e);
    t.biff == 12 && (a = 4);
  }
  var n = e.read_shift(a), i = e.read_shift(a), s = fa(e), f = fa(e);
  return { s: { r: n, c: s[0], cRel: s[1], rRel: s[2] }, e: { r: i, c: f[0], cRel: f[1], rRel: f[2] } };
}
function Gc(e) {
  var r = fa(e), t = fa(e), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { r: r[0], c: a, cRel: r[1], rRel: r[2] }, e: { r: t[0], c: n, cRel: t[1], rRel: t[2] } };
}
function Tg(e, r, t) {
  if (t.biff < 8) return Gc(e);
  var a = e.read_shift(t.biff == 12 ? 4 : 2), n = e.read_shift(t.biff == 12 ? 4 : 2), i = fa(e), s = fa(e);
  return { s: { r: a, c: i[0], cRel: i[1], rRel: i[2] }, e: { r: n, c: s[0], cRel: s[1], rRel: s[2] } };
}
function Xc(e, r, t) {
  if (t && t.biff >= 2 && t.biff <= 5) return kg(e);
  var a = e.read_shift(t && t.biff == 12 ? 4 : 2), n = fa(e);
  return { r: a, c: n[0], cRel: n[1], rRel: n[2] };
}
function kg(e) {
  var r = fa(e), t = e.read_shift(1);
  return { r: r[0], c: t, cRel: r[1], rRel: r[2] };
}
function Ag(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return { r, c: t & 255, fQuoted: !!(t & 16384), cRel: t >> 15, rRel: t >> 15 };
}
function Fg(e, r, t) {
  var a = t && t.biff ? t.biff : 8;
  if (a >= 2 && a <= 5) return bg(e);
  var n = e.read_shift(a >= 12 ? 4 : 2), i = e.read_shift(2), s = (i & 16384) >> 14, f = (i & 32768) >> 15;
  if (i &= 16383, f == 1) for (; n > 524287; ) n -= 1048576;
  if (s == 1) for (; i > 8191; ) i = i - 16384;
  return { r: n, c: i, cRel: s, rRel: f };
}
function bg(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = (r & 32768) >> 15, n = (r & 16384) >> 14;
  return r &= 16383, a == 1 && r >= 8192 && (r = r - 16384), n == 1 && t >= 128 && (t = t - 256), { r, c: t, cRel: n, rRel: a };
}
function Cg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = jc(e, t.biff >= 2 && t.biff <= 5 ? 6 : 8, t);
  return [a, n];
}
function Og(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2, "i"), i = 8;
  if (t) switch (t.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  var s = jc(e, i, t);
  return [a, n, s];
}
function Ig(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t && t.biff > 8 ? 12 : t.biff < 8 ? 6 : 8, [a];
}
function Ng(e, r, t) {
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
function Bg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = Tg(e, r - 1, t);
  return [a, n];
}
function Dg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t.biff == 2 ? 6 : t.biff == 12 ? 14 : 7, [a];
}
function Bf(e) {
  var r = e[e.l + 1] & 1, t = 1;
  return e.l += 4, [r, t];
}
function Rg(e, r, t) {
  e.l += 2;
  for (var a = e.read_shift(t && t.biff == 2 ? 1 : 2), n = [], i = 0; i <= a; ++i) n.push(e.read_shift(t && t.biff == 2 ? 1 : 2));
  return n;
}
function Pg(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function Lg(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function Mg(e) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [r, e.read_shift(2)];
}
function Ug(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += t && t.biff == 2 ? 3 : 4, [a];
}
function Yc(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return [r, t];
}
function Wg(e) {
  return e.read_shift(2), Yc(e);
}
function Hg(e) {
  return e.read_shift(2), Yc(e);
}
function $g(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Xc(e, 0, t);
  return [a, n];
}
function Vg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Fg(e, 0, t);
  return [a, n];
}
function zg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(2);
  t && t.biff == 5 && (e.l += 12);
  var i = Xc(e, 0, t);
  return [a, n, i];
}
function jg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(t && t.biff <= 3 ? 1 : 2);
  return [Ym[n], Zc[n], a];
}
function Gg(e, r, t) {
  var a = e[e.l++], n = e.read_shift(1), i = t && t.biff <= 3 ? [a == 88 ? -1 : 0, e.read_shift(1)] : Xg(e);
  return [n, (i[0] === 0 ? Zc : Xm)[i[1]]];
}
function Xg(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function Yg(e, r, t) {
  e.l += t && t.biff == 2 ? 3 : 4;
}
function Kg(e, r, t) {
  if (e.l++, t && t.biff == 12) return [e.read_shift(4, "i"), 0];
  var a = e.read_shift(2), n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function Jg(e) {
  return e.l++, Jr[e.read_shift(1)];
}
function Zg(e) {
  return e.l++, e.read_shift(2);
}
function qg(e) {
  return e.l++, e.read_shift(1) !== 0;
}
function Qg(e) {
  return e.l++, Mt(e);
}
function em(e, r, t) {
  return e.l++, qn(e, r - 1, t);
}
function tm(e, r) {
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
      t[1] = ut(e, 1) ? "TRUE" : "FALSE", r != 12 && (e.l += 7);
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
      t[1] = Pa(e, 0, { biff: r > 0 && r < 8 ? 2 : r });
      break;
    default:
      throw new Error("Bad SerAr: " + t[0]);
  }
  return t;
}
function rm(e, r, t) {
  for (var a = e.read_shift(t.biff == 12 ? 4 : 2), n = [], i = 0; i != a; ++i) n.push((t.biff == 12 ? Ra : zi)(e));
  return n;
}
function am(e, r, t) {
  var a = 0, n = 0;
  t.biff == 12 ? (a = e.read_shift(4), n = e.read_shift(4)) : (n = 1 + e.read_shift(1), a = 1 + e.read_shift(2)), t.biff >= 2 && t.biff < 8 && (--a, --n == 0 && (n = 256));
  for (var i = 0, s = []; i != a && (s[i] = []); ++i)
    for (var f = 0; f != n; ++f) s[i][f] = tm(e, t.biff);
  return s;
}
function nm(e, r, t) {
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
function im(e, r, t) {
  if (t.biff == 5) return sm(e);
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2), i = e.read_shift(4);
  return [a, n, i];
}
function sm(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2, "i");
  e.l += 8;
  var a = e.read_shift(2);
  return e.l += 12, [r, t, a];
}
function fm(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  e.l += t && t.biff == 2 ? 3 : 4;
  var n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function om(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function cm(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  return e.l += 4, t.biff < 8 && e.l--, t.biff == 12 && (e.l += 2), [a];
}
function lm(e, r, t) {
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
var hm = Wt, um = Wt, dm = Wt;
function ei(e, r, t) {
  return e.l += 2, [Ag(e)];
}
function u0(e) {
  return e.l += 6, [];
}
var xm = ei, pm = u0, gm = u0, mm = ei;
function Kc(e) {
  return e.l += 2, [vt(e), e.read_shift(2) & 1];
}
var vm = ei, wm = Kc, _m = u0, ym = ei, Em = ei, Sm = [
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
function Tm(e) {
  e.l += 2;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = e.read_shift(2), i = e.read_shift(2), s = Sm[t >> 2 & 31];
  return { ixti: r, coltype: t & 3, rt: s, idx: a, c: n, C: i };
}
function km(e) {
  return e.l += 2, [e.read_shift(4)];
}
function Am(e, r, t) {
  return e.l += 5, e.l += 2, e.l += t.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function Fm(e, r, t) {
  return e.l += t.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function bm(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function Cm(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function Om(e) {
  return e.l += 4, [0, 0];
}
var Df = {
  /*::[*/
  1: { n: "PtgExp", f: Kg },
  /*::[*/
  2: { n: "PtgTbl", f: dm },
  /*::[*/
  3: { n: "PtgAdd", f: gt },
  /*::[*/
  4: { n: "PtgSub", f: gt },
  /*::[*/
  5: { n: "PtgMul", f: gt },
  /*::[*/
  6: { n: "PtgDiv", f: gt },
  /*::[*/
  7: { n: "PtgPower", f: gt },
  /*::[*/
  8: { n: "PtgConcat", f: gt },
  /*::[*/
  9: { n: "PtgLt", f: gt },
  /*::[*/
  10: { n: "PtgLe", f: gt },
  /*::[*/
  11: { n: "PtgEq", f: gt },
  /*::[*/
  12: { n: "PtgGe", f: gt },
  /*::[*/
  13: { n: "PtgGt", f: gt },
  /*::[*/
  14: { n: "PtgNe", f: gt },
  /*::[*/
  15: { n: "PtgIsect", f: gt },
  /*::[*/
  16: { n: "PtgUnion", f: gt },
  /*::[*/
  17: { n: "PtgRange", f: gt },
  /*::[*/
  18: { n: "PtgUplus", f: gt },
  /*::[*/
  19: { n: "PtgUminus", f: gt },
  /*::[*/
  20: { n: "PtgPercent", f: gt },
  /*::[*/
  21: { n: "PtgParen", f: gt },
  /*::[*/
  22: { n: "PtgMissArg", f: gt },
  /*::[*/
  23: { n: "PtgStr", f: em },
  /*::[*/
  26: { n: "PtgSheet", f: Am },
  /*::[*/
  27: { n: "PtgEndSheet", f: Fm },
  /*::[*/
  28: { n: "PtgErr", f: Jg },
  /*::[*/
  29: { n: "PtgBool", f: qg },
  /*::[*/
  30: { n: "PtgInt", f: Zg },
  /*::[*/
  31: { n: "PtgNum", f: Qg },
  /*::[*/
  32: { n: "PtgArray", f: Dg },
  /*::[*/
  33: { n: "PtgFunc", f: jg },
  /*::[*/
  34: { n: "PtgFuncVar", f: Gg },
  /*::[*/
  35: { n: "PtgName", f: nm },
  /*::[*/
  36: { n: "PtgRef", f: $g },
  /*::[*/
  37: { n: "PtgArea", f: Cg },
  /*::[*/
  38: { n: "PtgMemArea", f: fm },
  /*::[*/
  39: { n: "PtgMemErr", f: hm },
  /*::[*/
  40: { n: "PtgMemNoMem", f: um },
  /*::[*/
  41: { n: "PtgMemFunc", f: om },
  /*::[*/
  42: { n: "PtgRefErr", f: cm },
  /*::[*/
  43: { n: "PtgAreaErr", f: Ig },
  /*::[*/
  44: { n: "PtgRefN", f: Vg },
  /*::[*/
  45: { n: "PtgAreaN", f: Bg },
  /*::[*/
  46: { n: "PtgMemAreaN", f: bm },
  /*::[*/
  47: { n: "PtgMemNoMemN", f: Cm },
  /*::[*/
  57: { n: "PtgNameX", f: im },
  /*::[*/
  58: { n: "PtgRef3d", f: zg },
  /*::[*/
  59: { n: "PtgArea3d", f: Og },
  /*::[*/
  60: { n: "PtgRefErr3d", f: lm },
  /*::[*/
  61: { n: "PtgAreaErr3d", f: Ng },
  /*::[*/
  255: {}
}, Im = {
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
}, Nm = {
  /*::[*/
  1: { n: "PtgElfLel", f: Kc },
  /*::[*/
  2: { n: "PtgElfRw", f: ym },
  /*::[*/
  3: { n: "PtgElfCol", f: xm },
  /*::[*/
  6: { n: "PtgElfRwV", f: Em },
  /*::[*/
  7: { n: "PtgElfColV", f: mm },
  /*::[*/
  10: { n: "PtgElfRadical", f: vm },
  /*::[*/
  11: { n: "PtgElfRadicalS", f: _m },
  /*::[*/
  13: { n: "PtgElfColS", f: pm },
  /*::[*/
  15: { n: "PtgElfColSV", f: gm },
  /*::[*/
  16: { n: "PtgElfRadicalLel", f: wm },
  /*::[*/
  25: { n: "PtgList", f: Tm },
  /*::[*/
  29: { n: "PtgSxName", f: km },
  /*::[*/
  255: {}
}, Bm = {
  /*::[*/
  0: { n: "PtgAttrNoop", f: Om },
  /*::[*/
  1: { n: "PtgAttrSemi", f: Ug },
  /*::[*/
  2: { n: "PtgAttrIf", f: Lg },
  /*::[*/
  4: { n: "PtgAttrChoose", f: Rg },
  /*::[*/
  8: { n: "PtgAttrGoto", f: Pg },
  /*::[*/
  16: { n: "PtgAttrSum", f: Yg },
  /*::[*/
  32: { n: "PtgAttrBaxcel", f: Bf },
  /*::[*/
  33: { n: "PtgAttrBaxcel", f: Bf },
  /*::[*/
  64: { n: "PtgAttrSpace", f: Wg },
  /*::[*/
  65: { n: "PtgAttrSpaceSemi", f: Hg },
  /*::[*/
  128: { n: "PtgAttrIfError", f: Mg },
  /*::[*/
  255: {}
};
function ti(e, r, t, a) {
  if (a.biff < 8) return Wt(e, r);
  for (var n = e.l + r, i = [], s = 0; s !== t.length; ++s)
    switch (t[s][0]) {
      case "PtgArray":
        t[s][1] = am(e, 0, a), i.push(t[s][1]);
        break;
      case "PtgMemArea":
        t[s][2] = rm(e, t[s][1], a), i.push(t[s][2]);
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
function ri(e, r, t) {
  for (var a = e.l + r, n, i, s = []; a != e.l; )
    r = a - e.l, i = e[e.l], n = Df[i] || Df[Im[i]], (i === 24 || i === 25) && (n = (i === 24 ? Nm : Bm)[e[e.l + 1]]), !n || !n.f ? Wt(e, r) : s.push([n.n, n.f(e, r, t)]);
  return s;
}
function Dm(e) {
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
var Rm = {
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
function Pm(e, r) {
  if (!e && !(r && r.biff <= 5 && r.biff >= 2)) throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function Jc(e, r, t) {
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
function Rf(e, r, t) {
  var a = Jc(e, r, t);
  return a == "#REF" ? a : Pm(a, t);
}
function Rt(e, r, t, a, n) {
  var i = n && n.biff || 8, s = (
    /*range != null ? range :*/
    { s: { c: 0, r: 0 } }
  ), f = [], o, c, l, h = 0, u = 0, d, p = "";
  if (!e[0] || !e[0][0]) return "";
  for (var x = -1, g = "", w = 0, E = e[0].length; w < E; ++w) {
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
        if (o = f.pop(), c = f.pop(), x >= 0) {
          switch (e[0][x][1][0]) {
            case 0:
              g = ft(" ", e[0][x][1][1]);
              break;
            case 1:
              g = ft("\r", e[0][x][1][1]);
              break;
            default:
              if (g = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][x][1][0]);
          }
          c = c + g, x = -1;
        }
        f.push(c + Rm[v[0]] + o);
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
        l = Fn(v[1][1], s, n), f.push(bn(l, i));
        break;
      case "PtgRefN":
        l = t ? Fn(v[1][1], t, n) : v[1][1], f.push(bn(l, i));
        break;
      case "PtgRef3d":
        h = /*::Number(*/
        v[1][1], l = Fn(v[1][2], s, n), p = Rf(a, h, n), f.push(p + "!" + bn(l, i));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var N = v[1][0], S = v[1][1];
        N || (N = 0), N &= 127;
        var I = N == 0 ? [] : f.slice(-N);
        f.length -= N, S === "User" && (S = I.shift()), f.push(S + "(" + I.join(",") + ")");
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
        d = lf(v[1][1], t ? { s: t } : s, n), f.push(as(d, n));
        break;
      case "PtgArea":
        d = lf(v[1][1], s, n), f.push(as(d, n));
        break;
      case "PtgArea3d":
        h = /*::Number(*/
        v[1][1], d = v[1][2], p = Rf(a, h, n), f.push(p + "!" + as(d, n));
        break;
      case "PtgAttrSum":
        f.push("SUM(" + f.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        u = v[1][2];
        var k = (a.names || [])[u - 1] || (a[0] || [])[u], U = k ? k.Name : "SH33TJSNAME" + String(u);
        U && U.slice(0, 6) == "_xlfn." && !n.xlfn && (U = U.slice(6)), f.push(U);
        break;
      case "PtgNameX":
        var C = v[1][1];
        u = v[1][2];
        var D;
        if (n.biff <= 5)
          C < 0 && (C = -C), a[C] && (D = a[C][u]);
        else {
          var M = "";
          if (((a[C] || [])[0] || [])[0] == 14849 || (((a[C] || [])[0] || [])[0] == 1025 ? a[C][u] && a[C][u].itab > 0 && (M = a.SheetNames[a[C][u].itab - 1] + "!") : M = a.SheetNames[u - 1] + "!"), a[C] && a[C][u]) M += a[C][u].Name;
          else if (a[0] && a[0][u]) M += a[0][u].Name;
          else {
            var B = (Jc(a, C, n) || "").split(";;");
            B[u - 1] ? M = B[u - 1] : M += "SH33TJSERRX";
          }
          f.push(M);
          break;
        }
        D || (D = { Name: "SH33TJSERRY" }), f.push(D.Name);
        break;
      case "PtgParen":
        var Y = "(", he = ")";
        if (x >= 0) {
          switch (g = "", e[0][x][1][0]) {
            case 2:
              Y = ft(" ", e[0][x][1][1]) + Y;
              break;
            case 3:
              Y = ft("\r", e[0][x][1][1]) + Y;
              break;
            case 4:
              he = ft(" ", e[0][x][1][1]) + he;
              break;
            case 5:
              he = ft("\r", e[0][x][1][1]) + he;
              break;
            default:
              if (n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][x][1][0]);
          }
          x = -1;
        }
        f.push(Y + f.pop() + he);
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
        if (a.sharedf[Se(l)]) {
          var ee = a.sharedf[Se(l)];
          f.push(Rt(ee, s, W, a, n));
        } else {
          var ae = !1;
          for (o = 0; o != a.arrayf.length; ++o)
            if (c = a.arrayf[o], !(l.c < c[0].s.c || l.c > c[0].e.c) && !(l.r < c[0].s.r || l.r > c[0].e.r)) {
              f.push(Rt(c[1], s, W, a, n)), ae = !0;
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
        f.push("{" + Dm(
          /*::(*/
          v[1]
          /*:: :any)*/
        ) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        x = w;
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
    var Re = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (n.biff != 3 && x >= 0 && Re.indexOf(e[0][w][0]) == -1) {
      v = e[0][x];
      var H = !0;
      switch (v[1][0]) {
        case 4:
          H = !1;
        case 0:
          g = ft(" ", v[1][1]);
          break;
        case 5:
          H = !1;
        case 1:
          g = ft("\r", v[1][1]);
          break;
        default:
          if (g = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + v[1][0]);
      }
      f.push((H ? g : "") + f.pop() + (H ? "" : g)), x = -1;
    }
  }
  if (f.length > 1 && n.WTF) throw new Error("bad formula stack");
  return f[0];
}
function Lm(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var f = ri(e, s, t);
  return r !== s + n && (i = ti(e, r - s - n, f, t)), e.l = a, [f, i];
}
function Mm(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var f = ri(e, s, t);
  return r !== s + n && (i = ti(e, r - s - n, f, t)), e.l = a, [f, i];
}
function Um(e, r, t, a) {
  var n = e.l + r, i = ri(e, a, t), s;
  return n !== e.l && (s = ti(e, n - e.l, i, t)), [i, s];
}
function Wm(e, r, t) {
  var a = e.l + r, n, i = e.read_shift(2), s = ri(e, i, t);
  return i == 65535 ? [[], Wt(e, r - 2)] : (r !== i + 2 && (n = ti(e, a - i - 2, s, t)), [s, n]);
}
function Hm(e) {
  var r;
  if (Hr(e, e.l + 6) !== 65535) return [Mt(e), "n"];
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
function $m(e) {
  if (e == null) {
    var r = Z(8);
    return r.write_shift(1, 3), r.write_shift(1, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 65535), r;
  } else if (typeof e == "number") return Aa(e);
  return Aa(0);
}
function os(e, r, t) {
  var a = e.l + r, n = Dr(e);
  t.biff == 2 && ++e.l;
  var i = Hm(e), s = e.read_shift(1);
  t.biff != 2 && (e.read_shift(1), t.biff >= 5 && e.read_shift(4));
  var f = Mm(e, a - e.l, t);
  return { cell: n, val: i[0], formula: f, shared: s >> 3 & 1, tt: i[1] };
}
function Vm(e, r, t, a, n) {
  var i = ba(r, t, n), s = $m(e.v), f = Z(6), o = 33;
  f.write_shift(2, o), f.write_shift(4, 0);
  for (var c = Z(e.bf.length), l = 0; l < e.bf.length; ++l) c[l] = e.bf[l];
  var h = kt([i, s, f, c]);
  return h;
}
function ji(e, r, t) {
  var a = e.read_shift(4), n = ri(e, a, t), i = e.read_shift(4), s = i > 0 ? ti(e, i, n, t) : null;
  return [n, s];
}
var zm = ji, Gi = ji, jm = ji, Gm = ji, Xm = {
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
}, Zc = {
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
}, Ym = {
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
function Pf(e) {
  return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(r, t) {
    return t.replace(/\./g, "");
  }), e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function Km(e) {
  var r = "of:=" + e.replace(l0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return r.replace(/;/g, "|").replace(/,/g, ";");
}
function cs(e) {
  var r = e.split(":"), t = r[0].split(".")[0];
  return [t, r[0].split(".")[1] + (r.length > 1 ? ":" + (r[1].split(".")[1] || r[1].split(".")[0]) : "")];
}
function Jm(e) {
  return e.replace(/\./, "!");
}
var On = {}, Za = {}, In = typeof Map < "u";
function d0(e, r, t) {
  var a = 0, n = e.length;
  if (t) {
    if (In ? t.has(r) : Object.prototype.hasOwnProperty.call(t, r)) {
      for (var i = In ? t.get(r) : t[r]; a < i.length; ++a)
        if (e[i[a]].t === r)
          return e.Count++, i[a];
    }
  } else for (; a < n; ++a)
    if (e[a].t === r)
      return e.Count++, a;
  return e[n] = { t: r }, e.Count++, e.Unique++, t && (In ? (t.has(r) || t.set(r, []), t.get(r).push(n)) : (Object.prototype.hasOwnProperty.call(t, r) || (t[r] = []), t[r].push(n))), n;
}
function Xi(e, r) {
  var t = { min: e + 1, max: e + 1 }, a = -1;
  return r.MDW && (Pt = r.MDW), r.width != null ? t.customWidth = 1 : r.wpx != null ? a = zn(r.wpx) : r.wch != null && (a = r.wch), a > -1 ? (t.width = Di(a), t.customWidth = 1) : r.width != null && (t.width = r.width), r.hidden && (t.hidden = !0), r.level != null && (t.outlineLevel = t.level = r.level), t;
}
function Sa(e, r) {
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
function qc(e, r, t, a, n, i) {
  try {
    a.cellNF && (e.z = Ee[r]);
  } catch (f) {
    if (a.WTF) throw f;
  }
  if (!(e.t === "z" && !a.cellStyles)) {
    if (e.t === "d" && typeof e.v == "string" && (e.v = qe(e.v)), (!a || a.cellText !== !1) && e.t !== "z") try {
      if (Ee[r] == null && Vr(Xh[r] || "General", r), e.t === "e") e.w = e.w || Jr[e.v];
      else if (r === 0)
        if (e.t === "n")
          (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v);
        else if (e.t === "d") {
          var s = St(e.v);
          (s | 0) === s ? e.w = s.toString(10) : e.w = Ln(s);
        } else {
          if (e.v === void 0) return "";
          e.w = Ta(e.v, Za);
        }
      else e.t === "d" ? e.w = gr(r, St(e.v), Za) : e.w = gr(r, e.v, Za);
    } catch (f) {
      if (a.WTF) throw f;
    }
    if (a.cellStyles && t != null)
      try {
        e.s = i.Fills[t], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = Bi(n.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), a.WTF && (e.s.fgColor.raw_rgb = n.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = Bi(n.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), a.WTF && (e.s.bgColor.raw_rgb = n.themeElements.clrScheme[e.s.bgColor.theme].rgb));
      } catch (f) {
        if (a.WTF && i.Fills) throw f;
      }
  }
}
function Zm(e, r, t) {
  if (e && e["!ref"]) {
    var a = We(e["!ref"]);
    if (a.e.c < a.s.c || a.e.r < a.s.r) throw new Error("Bad range (" + t + "): " + e["!ref"]);
  }
}
function qm(e, r) {
  var t = We(r);
  t.s.r <= t.e.r && t.s.c <= t.e.c && t.s.r >= 0 && t.s.c >= 0 && (e["!ref"] = Fe(t));
}
var Qm = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, e2 = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, t2 = /<(?:\w:)?hyperlink [^>]*>/mg, r2 = /"(\w*:\w*)"/, a2 = /<(?:\w:)?col\b[^>]*[\/]?>/g, n2 = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, i2 = /<(?:\w:)?pageMargins[^>]*\/>/g, Qc = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, s2 = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, f2 = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function o2(e, r, t, a, n, i, s) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var f = r.dense ? [] : {}, o = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, c = "", l = "", h = e.match(e2);
  h ? (c = e.slice(0, h.index), l = e.slice(h.index + h[0].length)) : c = l = e;
  var u = c.match(Qc);
  u ? x0(u[0], f, n, t) : (u = c.match(s2)) && l2(u[0], u[1] || "", f, n, t);
  var d = (c.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
  if (d > 0) {
    var p = c.slice(d, d + 50).match(r2);
    p && qm(f, p[1]);
  }
  var x = c.match(f2);
  x && x[1] && S2(x[1], n);
  var g = [];
  if (r.cellStyles) {
    var w = c.match(a2);
    w && v2(g, w);
  }
  h && A2(h[1], f, r, o, i, s);
  var E = l.match(n2);
  E && (f["!autofilter"] = _2(E[0]));
  var v = [], N = l.match(Qm);
  if (N) for (d = 0; d != N.length; ++d)
    v[d] = We(N[d].slice(N[d].indexOf('"') + 1));
  var S = l.match(t2);
  S && p2(f, S, a);
  var I = l.match(i2);
  if (I && (f["!margins"] = g2(Te(I[0]))), !f["!ref"] && o.e.c >= o.s.c && o.e.r >= o.s.r && (f["!ref"] = Fe(o)), r.sheetRows > 0 && f["!ref"]) {
    var k = We(f["!ref"]);
    r.sheetRows <= +k.e.r && (k.e.r = r.sheetRows - 1, k.e.r > o.e.r && (k.e.r = o.e.r), k.e.r < k.s.r && (k.s.r = k.e.r), k.e.c > o.e.c && (k.e.c = o.e.c), k.e.c < k.s.c && (k.s.c = k.e.c), f["!fullref"] = f["!ref"], f["!ref"] = Fe(k));
  }
  return g.length > 0 && (f["!cols"] = g), v.length > 0 && (f["!merges"] = v), f;
}
function c2(e) {
  if (e.length === 0) return "";
  for (var r = '<mergeCells count="' + e.length + '">', t = 0; t != e.length; ++t) r += '<mergeCell ref="' + Fe(e[t]) + '"/>';
  return r + "</mergeCells>";
}
function x0(e, r, t, a) {
  var n = Te(e);
  t.Sheets[a] || (t.Sheets[a] = {}), n.codeName && (t.Sheets[a].CodeName = Ue(Ge(n.codeName)));
}
function l2(e, r, t, a, n) {
  x0(e.slice(0, e.indexOf(">")), t, a, n);
}
function h2(e, r, t, a, n) {
  var i = !1, s = {}, f = null;
  if (a.bookType !== "xlsx" && r.vbaraw) {
    var o = r.SheetNames[t];
    try {
      r.Workbook && (o = r.Workbook.Sheets[t].CodeName || o);
    } catch {
    }
    i = !0, s.codeName = Nr(je(o));
  }
  if (e && e["!outline"]) {
    var c = { summaryBelow: 1, summaryRight: 1 };
    e["!outline"].above && (c.summaryBelow = 0), e["!outline"].left && (c.summaryRight = 0), f = (f || "") + ce("outlinePr", null, c);
  }
  !i && !f || (n[n.length] = ce("sheetPr", f, s));
}
var u2 = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"], d2 = [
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
function x2(e) {
  var r = { sheet: 1 };
  return u2.forEach(function(t) {
    e[t] != null && e[t] && (r[t] = "1");
  }), d2.forEach(function(t) {
    e[t] != null && !e[t] && (r[t] = "0");
  }), e.password && (r.password = f0(e.password).toString(16).toUpperCase()), ce("sheetProtection", null, r);
}
function p2(e, r, t) {
  for (var a = Array.isArray(e), n = 0; n != r.length; ++n) {
    var i = Te(Ge(r[n]), !0);
    if (!i.ref) return;
    var s = ((t || {})["!id"] || [])[i.id];
    s ? (i.Target = s.Target, i.location && (i.Target += "#" + Ue(i.location))) : (i.Target = "#" + Ue(i.location), s = { Target: i.Target, TargetMode: "Internal" }), i.Rel = s, i.tooltip && (i.Tooltip = i.tooltip, delete i.tooltip);
    for (var f = We(i.ref), o = f.s.r; o <= f.e.r; ++o) for (var c = f.s.c; c <= f.e.c; ++c) {
      var l = Se({ c, r: o });
      a ? (e[o] || (e[o] = []), e[o][c] || (e[o][c] = { t: "z", v: void 0 }), e[o][c].l = i) : (e[l] || (e[l] = { t: "z", v: void 0 }), e[l].l = i);
    }
  }
}
function g2(e) {
  var r = {};
  return ["left", "right", "top", "bottom", "header", "footer"].forEach(function(t) {
    e[t] && (r[t] = parseFloat(e[t]));
  }), r;
}
function m2(e) {
  return Sa(e), ce("pageMargins", null, e);
}
function v2(e, r) {
  for (var t = !1, a = 0; a != r.length; ++a) {
    var n = Te(r[a], !0);
    n.hidden && (n.hidden = Ze(n.hidden));
    var i = parseInt(n.min, 10) - 1, s = parseInt(n.max, 10) - 1;
    for (n.outlineLevel && (n.level = +n.outlineLevel || 0), delete n.min, delete n.max, n.width = +n.width, !t && n.width && (t = !0, o0(n.width)), sa(n); i <= s; ) e[i++] = Qe(n);
  }
}
function w2(e, r) {
  for (var t = ["<cols>"], a, n = 0; n != r.length; ++n)
    (a = r[n]) && (t[t.length] = ce("col", null, Xi(n, a)));
  return t[t.length] = "</cols>", t.join("");
}
function _2(e) {
  var r = { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
  return r;
}
function y2(e, r, t, a) {
  var n = typeof e.ref == "string" ? e.ref : Fe(e.ref);
  t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
  var i = t.Workbook.Names, s = Kt(n);
  s.s.r == s.e.r && (s.e.r = Kt(r["!ref"]).e.r, n = Fe(s));
  for (var f = 0; f < i.length; ++f) {
    var o = i[f];
    if (o.Name == "_xlnm._FilterDatabase" && o.Sheet == a) {
      o.Ref = "'" + t.SheetNames[a] + "'!" + n;
      break;
    }
  }
  return f == i.length && i.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + n }), ce("autoFilter", null, { ref: n });
}
var E2 = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function S2(e, r) {
  r.Views || (r.Views = [{}]), (e.match(E2) || []).forEach(function(t, a) {
    var n = Te(t);
    r.Views[a] || (r.Views[a] = {}), +n.zoomScale && (r.Views[a].zoom = +n.zoomScale), Ze(n.rightToLeft) && (r.Views[a].RTL = !0);
  });
}
function T2(e, r, t, a) {
  var n = { workbookViewId: "0" };
  return (((a || {}).Workbook || {}).Views || [])[0] && (n.rightToLeft = a.Workbook.Views[0].RTL ? "1" : "0"), ce("sheetViews", ce("sheetView", null, n), {});
}
function k2(e, r, t, a) {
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
      a && a.cellDates ? n = qe(e.v, -1).toISOString() : (e = Qe(e), e.t = "n", n = "" + (e.v = St(qe(e.v)))), typeof e.z > "u" && (e.z = Ee[14]);
      break;
    default:
      n = e.v;
      break;
  }
  var f = Ct("v", je(n)), o = { r }, c = da(a.cellXfs, e, a);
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
        f = Ct("v", "" + d0(a.Strings, e.v, a.revStrings)), o.t = "s";
        break;
      }
      o.t = "str";
      break;
  }
  if (e.t != i && (e.t = i, e.v = s), typeof e.f == "string" && e.f) {
    var l = e.F && e.F.slice(0, r.length) == r ? { t: "array", ref: e.F } : null;
    f = ce("f", je(e.f), l) + (e.v != null ? f : "");
  }
  return e.l && t["!links"].push([r, e.l]), e.D && (o.cm = 1), ce("c", f, o);
}
var A2 = /* @__PURE__ */ function() {
  var e = /<(?:\w+:)?c[ \/>]/, r = /<\/(?:\w+:)?row>/, t = /r=["']([^"']*)["']/, a = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, n = /ref=["']([^"']*)["']/, i = Mn("v"), s = Mn("f");
  return function(o, c, l, h, u, d) {
    for (var p = 0, x = "", g = [], w = [], E = 0, v = 0, N = 0, S = "", I, k, U = 0, C = 0, D, M, B = 0, Y = 0, he = Array.isArray(d.CellXf), W, ee = [], ae = [], Re = Array.isArray(c), H = [], ye = {}, ke = !1, O = !!l.sheetStubs, L = o.split(r), R = 0, P = L.length; R != P; ++R) {
      x = L[R].trim();
      var Q = x.length;
      if (Q !== 0) {
        var fe = 0;
        e: for (p = 0; p < Q; ++p) switch (
          /*x.charCodeAt(ri)*/
          x[p]
        ) {
          case ">":
            if (
              /*x.charCodeAt(ri-1) != 47*/
              x[p - 1] != "/"
            ) {
              ++p;
              break e;
            }
            if (l && l.cellStyles) {
              if (k = Te(x.slice(fe, p), !0), U = k.r != null ? parseInt(k.r, 10) : U + 1, C = -1, l.sheetRows && l.sheetRows < U) continue;
              ye = {}, ke = !1, k.ht && (ke = !0, ye.hpt = parseFloat(k.ht), ye.hpx = en(ye.hpt)), k.hidden == "1" && (ke = !0, ye.hidden = !0), k.outlineLevel != null && (ke = !0, ye.level = +k.outlineLevel), ke && (H[U - 1] = ye);
            }
            break;
          case "<":
            fe = p;
            break;
        }
        if (fe >= p) break;
        if (k = Te(x.slice(fe, p), !0), U = k.r != null ? parseInt(k.r, 10) : U + 1, C = -1, !(l.sheetRows && l.sheetRows < U)) {
          h.s.r > U - 1 && (h.s.r = U - 1), h.e.r < U - 1 && (h.e.r = U - 1), l && l.cellStyles && (ye = {}, ke = !1, k.ht && (ke = !0, ye.hpt = parseFloat(k.ht), ye.hpx = en(ye.hpt)), k.hidden == "1" && (ke = !0, ye.hidden = !0), k.outlineLevel != null && (ke = !0, ye.level = +k.outlineLevel), ke && (H[U - 1] = ye)), g = x.slice(p).split(e);
          for (var oe = 0; oe != g.length && g[oe].trim().charAt(0) == "<"; ++oe) ;
          for (g = g.slice(oe), p = 0; p != g.length; ++p)
            if (x = g[p].trim(), x.length !== 0) {
              if (w = x.match(t), E = p, v = 0, N = 0, x = "<c " + (x.slice(0, 1) == "<" ? ">" : "") + x, w != null && w.length === 2) {
                for (E = 0, S = w[1], v = 0; v != S.length && !((N = S.charCodeAt(v) - 64) < 1 || N > 26); ++v)
                  E = 26 * E + N;
                --E, C = E;
              } else ++C;
              for (v = 0; v != x.length && x.charCodeAt(v) !== 62; ++v) ;
              if (++v, k = Te(x.slice(0, v), !0), k.r || (k.r = Se({ r: U - 1, c: C })), S = x.slice(v), I = { t: "" }, (w = S.match(i)) != null && /*::cref != null && */
              w[1] !== "" && (I.v = Ue(w[1])), l.cellFormula) {
                if ((w = S.match(s)) != null && /*::cref != null && */
                w[1] !== "") {
                  if (I.f = Ue(Ge(w[1])).replace(/\r\n/g, `
`), l.xlfn || (I.f = Nf(I.f)), /*::cref != null && cref[0] != null && */
                  w[0].indexOf('t="array"') > -1)
                    I.F = (S.match(n) || [])[1], I.F.indexOf(":") > -1 && ee.push([We(I.F), I.F]);
                  else if (
                    /*::cref != null && cref[0] != null && */
                    w[0].indexOf('t="shared"') > -1
                  ) {
                    M = Te(w[0]);
                    var ie = Ue(Ge(w[1]));
                    l.xlfn || (ie = Nf(ie)), ae[parseInt(M.si, 10)] = [M, ie, k.r];
                  }
                } else (w = S.match(/<f[^>]*\/>/)) && (M = Te(w[0]), ae[M.si] && (I.f = Eg(ae[M.si][1], ae[M.si][2], k.r)));
                var re = it(k.r);
                for (v = 0; v < ee.length; ++v)
                  re.r >= ee[v][0].s.r && re.r <= ee[v][0].e.r && re.c >= ee[v][0].s.c && re.c <= ee[v][0].e.c && (I.F = ee[v][1]);
              }
              if (k.t == null && I.v === void 0)
                if (I.f || I.F)
                  I.v = 0, I.t = "n";
                else if (O) I.t = "z";
                else continue;
              else I.t = k.t || "n";
              switch (h.s.c > C && (h.s.c = C), h.e.c < C && (h.e.c = C), I.t) {
                case "n":
                  if (I.v == "" || I.v == null) {
                    if (!O) continue;
                    I.t = "z";
                  } else I.v = parseFloat(I.v);
                  break;
                case "s":
                  if (typeof I.v > "u") {
                    if (!O) continue;
                    I.t = "z";
                  } else
                    D = On[parseInt(I.v, 10)], I.v = D.t, I.r = D.r, l.cellHTML && (I.h = D.h);
                  break;
                case "str":
                  I.t = "s", I.v = I.v != null ? Ge(I.v) : "", l.cellHTML && (I.h = Gs(I.v));
                  break;
                case "inlineStr":
                  w = S.match(a), I.t = "s", w != null && (D = s0(w[1])) ? (I.v = D.t, l.cellHTML && (I.h = D.h)) : I.v = "";
                  break;
                case "b":
                  I.v = Ze(I.v);
                  break;
                case "d":
                  l.cellDates ? I.v = qe(I.v, 1) : (I.v = St(qe(I.v, 1)), I.t = "n");
                  break;
                case "e":
                  (!l || l.cellText !== !1) && (I.w = I.v), I.v = tc[I.v];
                  break;
              }
              if (B = Y = 0, W = null, he && k.s !== void 0 && (W = d.CellXf[k.s], W != null && (W.numFmtId != null && (B = W.numFmtId), l.cellStyles && W.fillId != null && (Y = W.fillId))), qc(I, B, Y, l, u, d), l.cellDates && he && I.t == "n" && an(Ee[B]) && (I.t = "d", I.v = Vi(I.v)), k.cm && l.xlmeta) {
                var Ce = (l.xlmeta.Cell || [])[+k.cm - 1];
                Ce && Ce.type == "XLDAPR" && (I.D = !0);
              }
              if (Re) {
                var b = it(k.r);
                c[b.r] || (c[b.r] = []), c[b.r][b.c] = I;
              } else c[k.r] = I;
            }
        }
      }
    }
    H.length > 0 && (c["!rows"] = H);
  };
}();
function F2(e, r, t, a) {
  var n = [], i = [], s = We(e["!ref"]), f = "", o, c = "", l = [], h = 0, u = 0, d = e["!rows"], p = Array.isArray(e), x = { r: c }, g, w = -1;
  for (u = s.s.c; u <= s.e.c; ++u) l[u] = nt(u);
  for (h = s.s.r; h <= s.e.r; ++h) {
    for (i = [], c = xt(h), u = s.s.c; u <= s.e.c; ++u) {
      o = l[u] + c;
      var E = p ? (e[h] || [])[u] : e[o];
      E !== void 0 && (f = k2(E, o, e, r)) != null && i.push(f);
    }
    (i.length > 0 || d && d[h]) && (x = { r: c }, d && d[h] && (g = d[h], g.hidden && (x.hidden = 1), w = -1, g.hpx ? w = jn(g.hpx) : g.hpt && (w = g.hpt), w > -1 && (x.ht = w, x.customHeight = 1), g.level && (x.outlineLevel = g.level)), n[n.length] = ce("row", i.join(""), x));
  }
  if (d) for (; h < d.length; ++h)
    d && d[h] && (x = { r: h + 1 }, g = d[h], g.hidden && (x.hidden = 1), w = -1, g.hpx ? w = jn(g.hpx) : g.hpt && (w = g.hpt), w > -1 && (x.ht = w, x.customHeight = 1), g.level && (x.outlineLevel = g.level), n[n.length] = ce("row", "", x));
  return n.join("");
}
function el(e, r, t, a) {
  var n = [pt, ce("worksheet", null, {
    xmlns: Ia[0],
    "xmlns:r": Et.r
  })], i = t.SheetNames[e], s = 0, f = "", o = t.Sheets[i];
  o == null && (o = {});
  var c = o["!ref"] || "A1", l = We(c);
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + c + " exceeds format limit A1:XFD1048576");
    l.e.c = Math.min(l.e.c, 16383), l.e.r = Math.min(l.e.c, 1048575), c = Fe(l);
  }
  a || (a = {}), o["!comments"] = [];
  var h = [];
  h2(o, t, e, r, n), n[n.length] = ce("dimension", null, { ref: c }), n[n.length] = T2(o, r, e, t), r.sheetFormat && (n[n.length] = ce("sheetFormatPr", null, {
    defaultRowHeight: r.sheetFormat.defaultRowHeight || "16",
    baseColWidth: r.sheetFormat.baseColWidth || "10",
    outlineLevelRow: r.sheetFormat.outlineLevelRow || "7"
  })), o["!cols"] != null && o["!cols"].length > 0 && (n[n.length] = w2(o, o["!cols"])), n[s = n.length] = "<sheetData/>", o["!links"] = [], o["!ref"] != null && (f = F2(o, r), f.length > 0 && (n[n.length] = f)), n.length > s + 1 && (n[n.length] = "</sheetData>", n[s] = n[s].replace("/>", ">")), o["!protect"] && (n[n.length] = x2(o["!protect"])), o["!autofilter"] != null && (n[n.length] = y2(o["!autofilter"], o, t, e)), o["!merges"] != null && o["!merges"].length > 0 && (n[n.length] = c2(o["!merges"]));
  var u = -1, d, p = -1;
  return (
    /*::(*/
    o["!links"].length > 0 && (n[n.length] = "<hyperlinks>", o["!links"].forEach(function(x) {
      x[1].Target && (d = { ref: x[0] }, x[1].Target.charAt(0) != "#" && (p = ze(a, -1, je(x[1].Target).replace(/#.*$/, ""), Be.HLINK), d["r:id"] = "rId" + p), (u = x[1].Target.indexOf("#")) > -1 && (d.location = je(x[1].Target.slice(u + 1))), x[1].Tooltip && (d.tooltip = je(x[1].Tooltip)), n[n.length] = ce("hyperlink", null, d));
    }), n[n.length] = "</hyperlinks>"), delete o["!links"], o["!margins"] != null && (n[n.length] = m2(o["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && (n[n.length] = Ct("ignoredErrors", ce("ignoredError", null, { numberStoredAsText: 1, sqref: c }))), h.length > 0 && (p = ze(a, -1, "../drawings/drawing" + (e + 1) + ".xml", Be.DRAW), n[n.length] = ce("drawing", null, { "r:id": "rId" + p }), o["!drawing"] = h), o["!comments"].length > 0 && (p = ze(a, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Be.VML), n[n.length] = ce("legacyDrawing", null, { "r:id": "rId" + p }), o["!legacy"] = p), n.length > 1 && (n[n.length] = "</worksheet>", n[1] = n[1].replace("/>", ">")), n.join("")
  );
}
function b2(e, r) {
  var t = {}, a = e.l + r;
  t.r = e.read_shift(4), e.l += 4;
  var n = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return e.l = a, i & 7 && (t.level = i & 7), i & 16 && (t.hidden = !0), i & 32 && (t.hpt = n / 20), t;
}
function C2(e, r, t) {
  var a = Z(145), n = (t["!rows"] || [])[e] || {};
  a.write_shift(4, e), a.write_shift(4, 0);
  var i = 320;
  n.hpx ? i = jn(n.hpx) * 20 : n.hpt && (i = n.hpt * 20), a.write_shift(2, i), a.write_shift(1, 0);
  var s = 0;
  n.level && (s |= n.level), n.hidden && (s |= 16), (n.hpx || n.hpt) && (s |= 32), a.write_shift(1, s), a.write_shift(1, 0);
  var f = 0, o = a.l;
  a.l += 4;
  for (var c = { r: e, c: 0 }, l = 0; l < 16; ++l)
    if (!(r.s.c > l + 1 << 10 || r.e.c < l << 10)) {
      for (var h = -1, u = -1, d = l << 10; d < l + 1 << 10; ++d) {
        c.c = d;
        var p = Array.isArray(t) ? (t[c.r] || [])[c.c] : t[Se(c)];
        p && (h < 0 && (h = d), u = d);
      }
      h < 0 || (++f, a.write_shift(4, h), a.write_shift(4, u));
    }
  var x = a.l;
  return a.l = o, a.write_shift(4, f), a.l = x, a.length > a.l ? a.slice(0, a.l) : a;
}
function O2(e, r, t, a) {
  var n = C2(a, t, r);
  (n.length > 17 || (r["!rows"] || [])[a]) && te(e, 0, n);
}
var I2 = Ra, N2 = fn;
function B2() {
}
function D2(e, r) {
  var t = {}, a = e[e.l];
  return ++e.l, t.above = !(a & 64), t.left = !(a & 128), e.l += 18, t.name = Lu(e), t;
}
function R2(e, r, t) {
  t == null && (t = Z(84 + 4 * e.length));
  var a = 192;
  r && (r.above && (a &= -65), r.left && (a &= -129)), t.write_shift(1, a);
  for (var n = 1; n < 3; ++n) t.write_shift(1, 0);
  return Oi({ auto: 1 }, t), t.write_shift(-4, -1), t.write_shift(-4, -1), Jo(e, t), t.slice(0, t.l);
}
function P2(e) {
  var r = mr(e);
  return [r];
}
function L2(e, r, t) {
  return t == null && (t = Z(8)), Na(r, t);
}
function M2(e) {
  var r = Ba(e);
  return [r];
}
function U2(e, r, t) {
  return t == null && (t = Z(4)), Da(r, t);
}
function W2(e) {
  var r = mr(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function H2(e, r, t) {
  return t == null && (t = Z(9)), Na(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function $2(e) {
  var r = Ba(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function V2(e, r, t) {
  return t == null && (t = Z(5)), Da(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function z2(e) {
  var r = mr(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function j2(e, r, t) {
  return t == null && (t = Z(9)), Na(r, t), t.write_shift(1, e.v), t;
}
function G2(e) {
  var r = Ba(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function X2(e, r, t) {
  return t == null && (t = Z(8)), Da(r, t), t.write_shift(1, e.v), t.write_shift(2, 0), t.write_shift(1, 0), t;
}
function Y2(e) {
  var r = mr(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function K2(e, r, t) {
  return t == null && (t = Z(12)), Na(r, t), t.write_shift(4, r.v), t;
}
function J2(e) {
  var r = Ba(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function Z2(e, r, t) {
  return t == null && (t = Z(8)), Da(r, t), t.write_shift(4, r.v), t;
}
function q2(e) {
  var r = mr(e), t = Mt(e);
  return [r, t, "n"];
}
function Q2(e, r, t) {
  return t == null && (t = Z(16)), Na(r, t), Aa(e.v, t), t;
}
function tl(e) {
  var r = Ba(e), t = Mt(e);
  return [r, t, "n"];
}
function ev(e, r, t) {
  return t == null && (t = Z(12)), Da(r, t), Aa(e.v, t), t;
}
function tv(e) {
  var r = mr(e), t = t0(e);
  return [r, t, "n"];
}
function rv(e, r, t) {
  return t == null && (t = Z(12)), Na(r, t), Zo(e.v, t), t;
}
function av(e) {
  var r = Ba(e), t = t0(e);
  return [r, t, "n"];
}
function nv(e, r, t) {
  return t == null && (t = Z(8)), Da(r, t), Zo(e.v, t), t;
}
function iv(e) {
  var r = mr(e), t = qs(e);
  return [r, t, "is"];
}
function sv(e) {
  var r = mr(e), t = Ut(e);
  return [r, t, "str"];
}
function fv(e, r, t) {
  return t == null && (t = Z(12 + 4 * e.v.length)), Na(r, t), At(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function ov(e) {
  var r = Ba(e), t = Ut(e);
  return [r, t, "str"];
}
function cv(e, r, t) {
  return t == null && (t = Z(8 + 4 * e.v.length)), Da(r, t), At(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function lv(e, r, t) {
  var a = e.l + r, n = mr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "b"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, t);
    s[3] = Rt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function hv(e, r, t) {
  var a = e.l + r, n = mr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "e"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, t);
    s[3] = Rt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function uv(e, r, t) {
  var a = e.l + r, n = mr(e);
  n.r = t["!row"];
  var i = Mt(e), s = [n, i, "n"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, t);
    s[3] = Rt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function dv(e, r, t) {
  var a = e.l + r, n = mr(e);
  n.r = t["!row"];
  var i = Ut(e), s = [n, i, "str"];
  if (t.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, t);
    s[3] = Rt(f, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
var xv = Ra, pv = fn;
function gv(e, r) {
  return r == null && (r = Z(4)), r.write_shift(4, e), r;
}
function mv(e, r) {
  var t = e.l + r, a = Ra(e), n = Qs(e), i = Ut(e), s = Ut(e), f = Ut(e);
  e.l = t;
  var o = { rfx: a, relId: n, loc: i, display: f };
  return s && (o.Tooltip = s), o;
}
function vv(e, r) {
  var t = Z(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  fn({ s: it(e[0]), e: it(e[0]) }, t), e0("rId" + r, t);
  var a = e[1].Target.indexOf("#"), n = a == -1 ? "" : e[1].Target.slice(a + 1);
  return At(n || "", t), At(e[1].Tooltip || "", t), At("", t), t.slice(0, t.l);
}
function wv() {
}
function _v(e, r, t) {
  var a = e.l + r, n = qo(e), i = e.read_shift(1), s = [n];
  if (s[2] = i, t.cellFormula) {
    var f = zm(e, a - e.l, t);
    s[1] = f;
  } else e.l = a;
  return s;
}
function yv(e, r, t) {
  var a = e.l + r, n = Ra(e), i = [n];
  if (t.cellFormula) {
    var s = Gm(e, a - e.l, t);
    i[1] = s, e.l = a;
  } else e.l = a;
  return i;
}
function Ev(e, r, t) {
  t == null && (t = Z(18));
  var a = Xi(e, r);
  t.write_shift(-4, e), t.write_shift(-4, e), t.write_shift(4, (a.width || 10) * 256), t.write_shift(
    4,
    0
    /*ixfe*/
  );
  var n = 0;
  return r.hidden && (n |= 1), typeof a.width == "number" && (n |= 2), r.level && (n |= r.level << 8), t.write_shift(2, n), t;
}
var rl = ["left", "right", "top", "bottom", "header", "footer"];
function Sv(e) {
  var r = {};
  return rl.forEach(function(t) {
    r[t] = Mt(e);
  }), r;
}
function Tv(e, r) {
  return r == null && (r = Z(6 * 8)), Sa(e), rl.forEach(function(t) {
    Aa(e[t], r);
  }), r;
}
function kv(e) {
  var r = e.read_shift(2);
  return e.l += 28, { RTL: r & 32 };
}
function Av(e, r, t) {
  t == null && (t = Z(30));
  var a = 924;
  return (((r || {}).Views || [])[0] || {}).RTL && (a |= 32), t.write_shift(2, a), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 100), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(4, 0), t;
}
function Fv(e) {
  var r = Z(24);
  return r.write_shift(4, 4), r.write_shift(4, 1), fn(e, r), r;
}
function bv(e, r) {
  return r == null && (r = Z(16 * 4 + 2)), r.write_shift(2, e.password ? f0(e.password) : 0), r.write_shift(4, 1), [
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
function Cv() {
}
function Ov() {
}
function Iv(e, r, t, a, n, i, s) {
  if (!e) return e;
  var f = r || {};
  a || (a = { "!id": {} });
  var o = f.dense ? [] : {}, c, l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, h = !1, u = !1, d, p, x, g, w, E, v, N, S, I = [];
  f.biff = 12, f["!row"] = 0;
  var k = 0, U = !1, C = [], D = {}, M = f.supbooks || /*::(*/
  n.supbooks || [[]];
  if (M.sharedf = D, M.arrayf = C, M.SheetNames = n.SheetNames || n.Sheets.map(function(Re) {
    return Re.name;
  }), !f.supbooks && (f.supbooks = M, n.Names))
    for (var B = 0; B < n.Names.length; ++B) M[0][B + 1] = n.Names[B];
  var Y = [], he = [], W = !1;
  Gn[16] = { n: "BrtShortReal", f: tl };
  var ee;
  if (Kr(e, function(H, ye, ke) {
    if (!u)
      switch (ke) {
        case 148:
          c = H;
          break;
        case 0:
          d = H, f.sheetRows && f.sheetRows <= d.r && (u = !0), N = xt(g = d.r), f["!row"] = d.r, (H.hidden || H.hpt || H.level != null) && (H.hpt && (H.hpx = en(H.hpt)), he[H.r] = H);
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
              v = On[H[1]], p.v = v.t, p.r = v.r;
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
          if ((x = s.CellXf[H[0].iStyleRef]) && qc(p, x.numFmtId, null, f, i, s), w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (o[g] || (o[g] = []), o[g][w] = p) : o[nt(w) + N] = p, f.cellFormula) {
            for (U = !1, k = 0; k < C.length; ++k) {
              var O = C[k];
              d.r >= O[0].s.r && d.r <= O[0].e.r && w >= O[0].s.c && w <= O[0].e.c && (p.F = Fe(O[0]), U = !0);
            }
            !U && H.length > 3 && (p.f = H[3]);
          }
          if (l.s.r > d.r && (l.s.r = d.r), l.s.c > w && (l.s.c = w), l.e.r < d.r && (l.e.r = d.r), l.e.c < w && (l.e.c = w), f.cellDates && x && p.t == "n" && an(Ee[x.numFmtId])) {
            var L = va(p.v);
            L && (p.t = "d", p.v = new Date(L.y, L.m - 1, L.d, L.H, L.M, L.S, L.u));
          }
          ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
          break;
        case 1:
        case 12:
          if (!f.sheetStubs || h) break;
          p = { t: "z", v: void 0 }, w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (o[g] || (o[g] = []), o[g][w] = p) : o[nt(w) + N] = p, l.s.r > d.r && (l.s.r = d.r), l.s.c > w && (l.s.c = w), l.e.r < d.r && (l.e.r = d.r), l.e.c < w && (l.e.c = w), ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
          break;
        case 176:
          I.push(H);
          break;
        case 49:
          ee = ((f.xlmeta || {}).Cell || [])[H - 1];
          break;
        case 494:
          var R = a["!id"][H.relId];
          for (R ? (H.Target = R.Target, H.loc && (H.Target += "#" + H.loc), H.Rel = R) : H.relId == "" && (H.Target = "#" + H.loc), g = H.rfx.s.r; g <= H.rfx.e.r; ++g) for (w = H.rfx.s.c; w <= H.rfx.e.c; ++w)
            f.dense ? (o[g] || (o[g] = []), o[g][w] || (o[g][w] = { t: "z", v: void 0 }), o[g][w].l = H) : (E = Se({ c: w, r: g }), o[E] || (o[E] = { t: "z", v: void 0 }), o[E].l = H);
          break;
        case 426:
          if (!f.cellFormula) break;
          C.push(H), S = f.dense ? o[g][w] : o[nt(w) + N], S.f = Rt(H[1], l, { r: d.r, c: w }, M, f), S.F = Fe(H[0]);
          break;
        case 427:
          if (!f.cellFormula) break;
          D[Se(H[0].s)] = H[1], S = f.dense ? o[g][w] : o[nt(w) + N], S.f = Rt(H[1], l, { r: d.r, c: w }, M, f);
          break;
        case 60:
          if (!f.cellStyles) break;
          for (; H.e >= H.s; )
            Y[H.e--] = { width: H.w / 256, hidden: !!(H.flags & 1), level: H.level }, W || (W = !0, o0(H.w / 256)), sa(Y[H.e + 1]);
          break;
        case 161:
          o["!autofilter"] = { ref: Fe(H) };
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
          h = !0;
          break;
        case 36:
          h = !1;
          break;
        case 37:
          h = !0;
          break;
        case 38:
          h = !1;
          break;
        default:
          if (!ye.T) {
            if (!h || f.WTF) throw new Error("Unexpected record 0x" + ke.toString(16));
          }
      }
  }, f), delete f.supbooks, delete f["!row"], !o["!ref"] && (l.s.r < 2e6 || c && (c.e.r > 0 || c.e.c > 0 || c.s.r > 0 || c.s.c > 0)) && (o["!ref"] = Fe(c || l)), f.sheetRows && o["!ref"]) {
    var ae = We(o["!ref"]);
    f.sheetRows <= +ae.e.r && (ae.e.r = f.sheetRows - 1, ae.e.r > l.e.r && (ae.e.r = l.e.r), ae.e.r < ae.s.r && (ae.s.r = ae.e.r), ae.e.c > l.e.c && (ae.e.c = l.e.c), ae.e.c < ae.s.c && (ae.s.c = ae.e.c), o["!fullref"] = o["!ref"], o["!ref"] = Fe(ae));
  }
  return I.length > 0 && (o["!merges"] = I), Y.length > 0 && (o["!cols"] = Y), he.length > 0 && (o["!rows"] = he), o;
}
function Nv(e, r, t, a, n, i, s) {
  if (r.v === void 0) return !1;
  var f = "";
  switch (r.t) {
    case "b":
      f = r.v ? "1" : "0";
      break;
    case "d":
      r = Qe(r), r.z = r.z || Ee[14], r.v = St(qe(r.v)), r.t = "n";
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
  switch (o.s = da(n.cellXfs, r, n), r.l && i["!links"].push([Se(o), r.l]), r.c && i["!comments"].push([Se(o), r.c]), r.t) {
    case "s":
    case "str":
      return n.bookSST ? (f = d0(n.Strings, r.v, n.revStrings), o.t = "s", o.v = f, s ? te(e, 18, Z2(r, o)) : te(e, 7, K2(r, o))) : (o.t = "str", s ? te(e, 17, cv(r, o)) : te(e, 6, fv(r, o))), !0;
    case "n":
      return r.v == (r.v | 0) && r.v > -1e3 && r.v < 1e3 ? s ? te(e, 13, nv(r, o)) : te(e, 2, rv(r, o)) : s ? te(e, 16, ev(r, o)) : te(e, 5, Q2(r, o)), !0;
    case "b":
      return o.t = "b", s ? te(e, 15, V2(r, o)) : te(e, 4, H2(r, o)), !0;
    case "e":
      return o.t = "e", s ? te(e, 14, X2(r, o)) : te(e, 3, j2(r, o)), !0;
  }
  return s ? te(e, 12, U2(r, o)) : te(e, 1, L2(r, o)), !0;
}
function Bv(e, r, t, a) {
  var n = We(r["!ref"] || "A1"), i, s = "", f = [];
  te(
    e,
    145
    /* BrtBeginSheetData */
  );
  var o = Array.isArray(r), c = n.e.r;
  r["!rows"] && (c = Math.max(n.e.r, r["!rows"].length - 1));
  for (var l = n.s.r; l <= c; ++l) {
    s = xt(l), O2(e, r, n, l);
    var h = !1;
    if (l <= n.e.r) for (var u = n.s.c; u <= n.e.c; ++u) {
      l === n.s.r && (f[u] = nt(u)), i = f[u] + s;
      var d = o ? (r[l] || [])[u] : r[i];
      if (!d) {
        h = !1;
        continue;
      }
      h = Nv(e, d, l, u, a, r, h);
    }
  }
  te(
    e,
    146
    /* BrtEndSheetData */
  );
}
function Dv(e, r) {
  !r || !r["!merges"] || (te(e, 177, gv(r["!merges"].length)), r["!merges"].forEach(function(t) {
    te(e, 176, pv(t));
  }), te(
    e,
    178
    /* BrtEndMergeCells */
  ));
}
function Rv(e, r) {
  !r || !r["!cols"] || (te(
    e,
    390
    /* BrtBeginColInfos */
  ), r["!cols"].forEach(function(t, a) {
    t && te(e, 60, Ev(a, t));
  }), te(
    e,
    391
    /* BrtEndColInfos */
  ));
}
function Pv(e, r) {
  !r || !r["!ref"] || (te(
    e,
    648
    /* BrtBeginCellIgnoreECs */
  ), te(e, 649, Fv(We(r["!ref"]))), te(
    e,
    650
    /* BrtEndCellIgnoreECs */
  ));
}
function Lv(e, r, t) {
  r["!links"].forEach(function(a) {
    if (a[1].Target) {
      var n = ze(t, -1, a[1].Target.replace(/#.*$/, ""), Be.HLINK);
      te(e, 494, vv(a, n));
    }
  }), delete r["!links"];
}
function Mv(e, r, t, a) {
  if (r["!comments"].length > 0) {
    var n = ze(a, -1, "../drawings/vmlDrawing" + (t + 1) + ".vml", Be.VML);
    te(e, 551, e0("rId" + n)), r["!legacy"] = n;
  }
}
function Uv(e, r, t, a) {
  if (r["!autofilter"]) {
    var n = r["!autofilter"], i = typeof n.ref == "string" ? n.ref : Fe(n.ref);
    t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
    var s = t.Workbook.Names, f = Kt(i);
    f.s.r == f.e.r && (f.e.r = Kt(r["!ref"]).e.r, i = Fe(f));
    for (var o = 0; o < s.length; ++o) {
      var c = s[o];
      if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == a) {
        c.Ref = "'" + t.SheetNames[a] + "'!" + i;
        break;
      }
    }
    o == s.length && s.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + i }), te(e, 161, fn(We(i))), te(
      e,
      162
      /* BrtEndAFilter */
    );
  }
}
function Wv(e, r, t) {
  te(
    e,
    133
    /* BrtBeginWsViews */
  ), te(e, 137, Av(r, t)), te(
    e,
    138
    /* BrtEndWsView */
  ), te(
    e,
    134
    /* BrtEndWsViews */
  );
}
function Hv(e, r) {
  r["!protect"] && te(e, 535, bv(r["!protect"]));
}
function $v(e, r, t, a) {
  var n = Yt(), i = t.SheetNames[e], s = t.Sheets[i] || {}, f = i;
  try {
    t && t.Workbook && (f = t.Workbook.Sheets[e].CodeName || f);
  } catch {
  }
  var o = We(s["!ref"] || "A1");
  if (o.e.c > 16383 || o.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
    o.e.c = Math.min(o.e.c, 16383), o.e.r = Math.min(o.e.c, 1048575);
  }
  return s["!links"] = [], s["!comments"] = [], te(
    n,
    129
    /* BrtBeginSheet */
  ), (t.vbaraw || s["!outline"]) && te(n, 147, R2(f, s["!outline"])), te(n, 148, N2(o)), Wv(n, s, t.Workbook), Rv(n, s), Bv(n, s, e, r), Hv(n, s), Uv(n, s, t, e), Dv(n, s), Lv(n, s, a), s["!margins"] && te(n, 476, Tv(s["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && Pv(n, s), Mv(n, s, e, a), te(
    n,
    130
    /* BrtEndSheet */
  ), n.end();
}
function Vv(e) {
  var r = [], t = e.match(/^<c:numCache>/), a;
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(i) {
    var s = i.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    s && (r[+s[1]] = t ? +s[2] : s[2]);
  });
  var n = Ue((e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1]);
  return (e.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(i) {
    a = i.replace(/<.*?>/g, "");
  }), [r, n, a];
}
function zv(e, r, t, a, n, i) {
  var s = i || { "!type": "chart" };
  if (!e) return i;
  var f = 0, o = 0, c = "A", l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } };
  return (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(h) {
    var u = Vv(h);
    l.s.r = l.s.c = 0, l.e.c = f, c = nt(f), u[0].forEach(function(d, p) {
      s[c + xt(p)] = { t: "n", v: d, z: u[1] }, o = p;
    }), l.e.r < o && (l.e.r = o), ++f;
  }), f > 0 && (s["!ref"] = Fe(l)), s;
}
function jv(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s, f = e.match(Qc);
  return f && x0(f[0], i, n, t), (s = e.match(/drawing r:id="(.*?)"/)) && (i["!rel"] = s[1]), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
function Gv(e, r) {
  e.l += 10;
  var t = Ut(e);
  return { name: t };
}
function Xv(e, r, t, a, n) {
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
var p0 = [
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
], Yv = [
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
], Kv = [
  //['state', 'visible']
], Jv = [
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
function Lf(e, r) {
  for (var t = 0; t != e.length; ++t)
    for (var a = e[t], n = 0; n != r.length; ++n) {
      var i = r[n];
      if (a[i[0]] == null) a[i[0]] = i[1];
      else switch (i[2]) {
        case "bool":
          typeof a[i[0]] == "string" && (a[i[0]] = Ze(a[i[0]]));
          break;
        case "int":
          typeof a[i[0]] == "string" && (a[i[0]] = parseInt(a[i[0]], 10));
          break;
      }
    }
}
function Mf(e, r) {
  for (var t = 0; t != r.length; ++t) {
    var a = r[t];
    if (e[a[0]] == null) e[a[0]] = a[1];
    else switch (a[2]) {
      case "bool":
        typeof e[a[0]] == "string" && (e[a[0]] = Ze(e[a[0]]));
        break;
      case "int":
        typeof e[a[0]] == "string" && (e[a[0]] = parseInt(e[a[0]], 10));
        break;
    }
  }
}
function al(e) {
  Mf(e.WBProps, p0), Mf(e.CalcPr, Jv), Lf(e.WBView, Yv), Lf(e.Sheets, Kv), Za.date1904 = Ze(e.WBProps.date1904);
}
function Zv(e) {
  return !e.Workbook || !e.Workbook.WBProps ? "false" : Ze(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var qv = /* @__PURE__ */ "][*?/\\".split("");
function nl(e, r) {
  if (e.length > 31)
    throw new Error("Sheet names cannot exceed 31 chars");
  var t = !0;
  return qv.forEach(function(a) {
    if (e.indexOf(a) != -1)
      throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
  }), t;
}
function Qv(e, r, t) {
  e.forEach(function(a, n) {
    nl(a);
    for (var i = 0; i < n; ++i) if (a == e[i]) throw new Error("Duplicate Sheet Name: " + a);
    if (t) {
      var s = r && r[n] && r[n].CodeName || a;
      if (s.charCodeAt(0) == 95 && s.length > 22) throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function ew(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var r = e.Workbook && e.Workbook.Sheets || [];
  Qv(e.SheetNames, r, !!e.vbaraw);
  for (var t = 0; t < e.SheetNames.length; ++t) Zm(e.Sheets[e.SheetNames[t]], e.SheetNames[t], t);
}
var tw = /<\w+:workbook/;
function rw(e, r) {
  if (!e) throw new Error("Could not find file");
  var t = (
    /*::(*/
    { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, Names: [], xmlns: "" }
  ), a = !1, n = "xmlns", i = {}, s = 0;
  if (e.replace(Ht, function(o, c) {
    var l = Te(o);
    switch (Br(l[0])) {
      case "<?xml":
        break;
      case "<workbook":
        o.match(tw) && (n = "xmlns" + o.match(/<(\w+):/)[1]), t.xmlns = l[n];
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
        p0.forEach(function(h) {
          if (l[h[0]] != null)
            switch (h[2]) {
              case "bool":
                t.WBProps[h[0]] = Ze(l[h[0]]);
                break;
              case "int":
                t.WBProps[h[0]] = parseInt(l[h[0]], 10);
                break;
              default:
                t.WBProps[h[0]] = l[h[0]];
            }
        }), l.codeName && (t.WBProps.CodeName = Ge(l.codeName));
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
        delete l.state, l.name = Ue(Ge(l.name)), delete l[0], t.Sheets.push(l);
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
        i = {}, i.Name = Ge(l.name), l.comment && (i.Comment = l.comment), l.localSheetId && (i.Sheet = +l.localSheetId), Ze(l.hidden || "0") && (i.Hidden = !0), s = c + o.length;
        break;
      case "</definedName>":
        i.Ref = Ue(Ge(e.slice(s, c))), t.Names.push(i);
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
  }), Ia.indexOf(t.xmlns) === -1) throw new Error("Unknown Namespace: " + t.xmlns);
  return al(t), t;
}
function il(e) {
  var r = [pt];
  r[r.length] = ce("workbook", null, {
    xmlns: Ia[0],
    //'xmlns:mx': XMLNS.mx,
    //'xmlns:s': XMLNS_main[0],
    "xmlns:r": Et.r
  });
  var t = e.Workbook && (e.Workbook.Names || []).length > 0, a = { codeName: "ThisWorkbook" };
  e.Workbook && e.Workbook.WBProps && (p0.forEach(function(f) {
    e.Workbook.WBProps[f[0]] != null && e.Workbook.WBProps[f[0]] != f[1] && (a[f[0]] = e.Workbook.WBProps[f[0]]);
  }), e.Workbook.WBProps.CodeName && (a.codeName = e.Workbook.WBProps.CodeName, delete a.CodeName)), r[r.length] = ce("workbookPr", null, a);
  var n = e.Workbook && e.Workbook.Sheets || [], i = 0;
  if (n && n[0] && n[0].Hidden) {
    for (r[r.length] = "<bookViews>", i = 0; i != e.SheetNames.length && !(!n[i] || !n[i].Hidden); ++i)
      ;
    i == e.SheetNames.length && (i = 0), r[r.length] = '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>', r[r.length] = "</bookViews>";
  }
  for (r[r.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: je(e.SheetNames[i].slice(0, 31)) };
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
    f.Comment && (o.comment = f.Comment), f.Sheet != null && (o.localSheetId = "" + f.Sheet), f.Hidden && (o.hidden = "1"), f.Ref && (r[r.length] = ce("definedName", je(f.Ref), o));
  }), r[r.length] = "</definedNames>"), r.length > 2 && (r[r.length] = "</workbook>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function aw(e, r) {
  var t = {};
  return t.Hidden = e.read_shift(4), t.iTabID = e.read_shift(4), t.strRelID = Ss(e), t.name = Ut(e), t;
}
function nw(e, r) {
  return r || (r = Z(127)), r.write_shift(4, e.Hidden), r.write_shift(4, e.iTabID), e0(e.strRelID, r), At(e.name.slice(0, 31), r), r.length > r.l ? r.slice(0, r.l) : r;
}
function iw(e, r) {
  var t = {}, a = e.read_shift(4);
  t.defaultThemeVersion = e.read_shift(4);
  var n = r > 8 ? Ut(e) : "";
  return n.length > 0 && (t.CodeName = n), t.autoCompressPictures = !!(a & 65536), t.backupFile = !!(a & 64), t.checkCompatibility = !!(a & 4096), t.date1904 = !!(a & 1), t.filterPrivacy = !!(a & 8), t.hidePivotFieldList = !!(a & 1024), t.promptedSolutions = !!(a & 16), t.publishItems = !!(a & 2048), t.refreshAllConnections = !!(a & 262144), t.saveExternalLinkValues = !!(a & 128), t.showBorderUnselectedTables = !!(a & 4), t.showInkAnnotation = !!(a & 32), t.showObjects = ["all", "placeholders", "none"][a >> 13 & 3], t.showPivotChartFilter = !!(a & 32768), t.updateLinks = ["userSet", "never", "always"][a >> 8 & 3], t;
}
function sw(e, r) {
  r || (r = Z(72));
  var t = 0;
  return e && e.filterPrivacy && (t |= 8), r.write_shift(4, t), r.write_shift(4, 0), Jo(e && e.CodeName || "ThisWorkbook", r), r.slice(0, r.l);
}
function fw(e, r) {
  var t = {};
  return e.read_shift(4), t.ArchID = e.read_shift(4), e.l += r - 8, t;
}
function ow(e, r, t) {
  var a = e.l + r;
  e.l += 4, e.l += 1;
  var n = e.read_shift(4), i = Mu(e), s = jm(e, 0, t), f = Qs(e);
  e.l = a;
  var o = { Name: i, Ptg: s };
  return n < 268435455 && (o.Sheet = n), f && (o.Comment = f), o;
}
function cw(e, r) {
  var t = { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, xmlns: "" }, a = [], n = !1;
  r || (r = {}), r.biff = 12;
  var i = [], s = [[]];
  return s.SheetNames = [], s.XTI = [], Gn[16] = { n: "BrtFRTArchID$", f: fw }, Kr(e, function(o, c, l) {
    switch (l) {
      case 156:
        s.SheetNames.push(o.name), t.Sheets.push(o);
        break;
      case 153:
        t.WBProps = o;
        break;
      case 39:
        o.Sheet != null && (r.SID = o.Sheet), o.Ref = Rt(o.Ptg, null, null, s, r), delete r.SID, delete o.Ptg, i.push(o);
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
  }, r), al(t), t.Names = i, t.supbooks = s, t;
}
function lw(e, r) {
  te(
    e,
    143
    /* BrtBeginBundleShs */
  );
  for (var t = 0; t != r.SheetNames.length; ++t) {
    var a = r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[t] && r.Workbook.Sheets[t].Hidden || 0, n = { Hidden: a, iTabID: t + 1, strRelID: "rId" + (t + 1), name: r.SheetNames[t] };
    te(e, 156, nw(n));
  }
  te(
    e,
    144
    /* BrtEndBundleShs */
  );
}
function hw(e, r) {
  r || (r = Z(127));
  for (var t = 0; t != 4; ++t) r.write_shift(4, 0);
  return At("SheetJS", r), At(Si.version, r), At(Si.version, r), At("7262", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function uw(e, r) {
  r || (r = Z(29)), r.write_shift(-4, 0), r.write_shift(-4, 460), r.write_shift(4, 28800), r.write_shift(4, 17600), r.write_shift(4, 500), r.write_shift(4, e), r.write_shift(4, e);
  var t = 120;
  return r.write_shift(1, t), r.length > r.l ? r.slice(0, r.l) : r;
}
function dw(e, r) {
  if (!(!r.Workbook || !r.Workbook.Sheets)) {
    for (var t = r.Workbook.Sheets, a = 0, n = -1, i = -1; a < t.length; ++a)
      !t[a] || !t[a].Hidden && n == -1 ? n = a : t[a].Hidden == 1 && i == -1 && (i = a);
    i > n || (te(
      e,
      135
      /* BrtBeginBookViews */
    ), te(e, 158, uw(n)), te(
      e,
      136
      /* BrtEndBookViews */
    ));
  }
}
function xw(e, r) {
  var t = Yt();
  return te(
    t,
    131
    /* BrtBeginBook */
  ), te(t, 128, hw()), te(t, 153, sw(e.Workbook && e.Workbook.WBProps || null)), dw(t, e), lw(t, e), te(
    t,
    132
    /* BrtEndBook */
  ), t.end();
}
function pw(e, r, t) {
  return r.slice(-4) === ".bin" ? cw(e, t) : rw(e, t);
}
function gw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? Iv(e, a, t, n, i, s, f) : o2(e, a, t, n, i, s, f);
}
function mw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? Xv(e, a, t, n, i) : jv(e, a, t, n, i);
}
function vw(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? _g() : yg();
}
function ww(e, r, t, a, n, i, s, f) {
  return r.slice(-4) === ".bin" ? vg() : wg();
}
function _w(e, r, t, a) {
  return r.slice(-4) === ".bin" ? pp(e, t, a) : ap(e, t, a);
}
function yw(e, r, t) {
  return Uc(e, t);
}
function Ew(e, r, t) {
  return r.slice(-4) === ".bin" ? Ex(e, t) : wx(e, t);
}
function Sw(e, r, t) {
  return r.slice(-4) === ".bin" ? dg(e, t) : ng(e, t);
}
function Tw(e, r, t) {
  return r.slice(-4) === ".bin" ? tg(e) : Qp(e);
}
function kw(e, r, t, a) {
  return t.slice(-4) === ".bin" ? rg(e, r, t, a) : void 0;
}
function Aw(e, r, t) {
  return r.slice(-4) === ".bin" ? Jp(e, r, t) : qp(e, r, t);
}
function Fw(e, r, t) {
  return (r.slice(-4) === ".bin" ? xw : il)(e);
}
function bw(e, r, t, a, n) {
  return (r.slice(-4) === ".bin" ? $v : el)(e, t, a, n);
}
function Cw(e, r, t) {
  return (r.slice(-4) === ".bin" ? kp : Lc)(e, t);
}
function Ow(e, r, t) {
  return (r.slice(-4) === ".bin" ? kx : Cc)(e, t);
}
function Iw(e, r, t) {
  return (r.slice(-4) === ".bin" ? xg : $c)(e);
}
function Nw(e) {
  return (e.slice(-4) === ".bin" ? Zp : Wc)();
}
var sl = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, fl = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function vr(e, r) {
  var t = e.split(/\s+/), a = [];
  if (a[0] = t[0], t.length === 1) return a;
  var n = e.match(sl), i, s, f, o;
  if (n) for (o = 0; o != n.length; ++o)
    i = n[o].match(fl), (s = i[1].indexOf(":")) === -1 ? a[i[1]] = i[2].slice(1, i[2].length - 1) : (i[1].slice(0, 6) === "xmlns:" ? f = "xmlns" + i[1].slice(6) : f = i[1].slice(s + 1), a[f] = i[2].slice(1, i[2].length - 1));
  return a;
}
function Bw(e) {
  var r = e.split(/\s+/), t = {};
  if (r.length === 1) return t;
  var a = e.match(sl), n, i, s, f;
  if (a) for (f = 0; f != a.length; ++f)
    n = a[f].match(fl), (i = n[1].indexOf(":")) === -1 ? t[n[1]] = n[2].slice(1, n[2].length - 1) : (n[1].slice(0, 6) === "xmlns:" ? s = "xmlns" + n[1].slice(6) : s = n[1].slice(i + 1), t[s] = n[2].slice(1, n[2].length - 1));
  return t;
}
var Nn;
function Dw(e, r) {
  var t = Nn[e] || Ue(e);
  return t === "General" ? Ta(r) : gr(t, r);
}
function Rw(e, r, t, a) {
  var n = a;
  switch ((t[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      n = Ze(a);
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
      n = qe(a);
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
  e[Ue(r)] = n;
}
function Pw(e, r, t) {
  if (e.t !== "z") {
    if (!t || t.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jr[e.v] : r === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v) : e.w = Ta(e.v) : e.w = Dw(r || "General", e.v);
    } catch (i) {
      if (t.WTF) throw i;
    }
    try {
      var a = Nn[r] || r || "General";
      if (t.cellNF && (e.z = a), t.cellDates && e.t == "n" && an(a)) {
        var n = va(e.v);
        n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
      }
    } catch (i) {
      if (t.WTF) throw i;
    }
  }
}
function Lw(e, r, t) {
  if (t.cellStyles && r.Interior) {
    var a = r.Interior;
    a.Pattern && (a.patternType = Kx[a.Pattern] || a.Pattern);
  }
  e[r.ID] = r;
}
function Mw(e, r, t, a, n, i, s, f, o, c) {
  var l = "General", h = a.StyleID, u = {};
  c = c || {};
  var d = [], p = 0;
  for (h === void 0 && f && (h = f.StyleID), h === void 0 && s && (h = s.StyleID); i[h] !== void 0 && (i[h].nf && (l = i[h].nf), i[h].Interior && d.push(i[h].Interior), !!i[h].Parent); )
    h = i[h].Parent;
  switch (t.Type) {
    case "Boolean":
      a.t = "b", a.v = Ze(e);
      break;
    case "String":
      a.t = "s", a.r = ef(Ue(e)), a.v = e.indexOf("<") > -1 ? Ue(r || e).replace(/<.*?>/g, "") : a.r;
      break;
    case "DateTime":
      e.slice(-1) != "Z" && (e += "Z"), a.v = (qe(e) - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1e3), a.v !== a.v ? a.v = Ue(e) : a.v < 60 && (a.v = a.v - 1), (!l || l == "General") && (l = "yyyy-mm-dd");
    case "Number":
      a.v === void 0 && (a.v = +e), a.t || (a.t = "n");
      break;
    case "Error":
      a.t = "e", a.v = tc[e], c.cellText !== !1 && (a.w = e);
      break;
    default:
      e == "" && r == "" ? a.t = "z" : (a.t = "s", a.v = ef(r || e));
      break;
  }
  if (Pw(a, l, c), c.cellFormula !== !1)
    if (a.Formula) {
      var x = Ue(a.Formula);
      x.charCodeAt(0) == 61 && (x = x.slice(1)), a.f = Ja(x, n), delete a.Formula, a.ArrayRange == "RC" ? a.F = Ja("RC:RC", n) : a.ArrayRange && (a.F = Ja(a.ArrayRange, n), o.push([We(a.F), a.F]));
    } else
      for (p = 0; p < o.length; ++p)
        n.r >= o[p][0].s.r && n.r <= o[p][0].e.r && n.c >= o[p][0].s.c && n.c <= o[p][0].e.c && (a.F = o[p][1]);
  c.cellStyles && (d.forEach(function(g) {
    !u.patternType && g.patternType && (u.patternType = g.patternType);
  }), a.s = u), a.StyleID !== void 0 && (a.ixfe = a.StyleID);
}
function Uw(e) {
  e.t = e.v || "", e.t = e.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), e.v = e.w = e.ixfe = void 0;
}
function ls(e, r) {
  var t = r || {};
  nn();
  var a = En(Xs(e));
  (t.type == "binary" || t.type == "array" || t.type == "base64") && (a = Ge(a));
  var n = a.slice(0, 1024).toLowerCase(), i = !1;
  if (n = n.replace(/".*?"/g, ""), (n.indexOf(">") & 1023) > Math.min(n.indexOf(",") & 1023, n.indexOf(";") & 1023)) {
    var s = Qe(t);
    return s.type = "string", Qa.to_workbook(a, s);
  }
  if (n.indexOf("<?xml") == -1 && ["html", "table", "head", "meta", "script", "style", "div"].forEach(function(lt) {
    n.indexOf("<" + lt) >= 0 && (i = !0);
  }), i) return T_(a, t);
  Nn = {
    "General Number": "General",
    "General Date": Ee[22],
    "Long Date": "dddd, mmmm dd, yyyy",
    "Medium Date": Ee[15],
    "Short Date": Ee[14],
    "Long Time": Ee[19],
    "Medium Time": Ee[18],
    "Short Time": Ee[20],
    Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    Fixed: Ee[2],
    Standard: Ee[4],
    Percent: Ee[10],
    Scientific: Ee[11],
    "Yes/No": '"Yes";"Yes";"No";@',
    "True/False": '"True";"True";"False";@',
    "On/Off": '"Yes";"Yes";"No";@'
  };
  var f, o = [], c, l = {}, h = [], u = t.dense ? [] : {}, d = "", p = {}, x = {}, g = vr('<Data ss:Type="String">'), w = 0, E = 0, v = 0, N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, S = {}, I = {}, k = "", U = 0, C = [], D = {}, M = {}, B = 0, Y = [], he = [], W = {}, ee = [], ae, Re = !1, H = [], ye = [], ke = {}, O = 0, L = 0, R = { Sheets: [], WBProps: { date1904: !1 } }, P = {};
  Wn.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "");
  for (var Q = ""; f = Wn.exec(a); ) switch (f[3] = (Q = f[3]).toLowerCase()) {
    case "data":
      if (Q == "data") {
        if (f[1] === "/") {
          if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
        } else f[0].charAt(f[0].length - 2) !== "/" && o.push([f[3], !0]);
        break;
      }
      if (o[o.length - 1][1]) break;
      f[1] === "/" ? Mw(a.slice(w, f.index), k, g, o[o.length - 1][0] == /*"Comment"*/
      "comment" ? W : p, { c: E, r: v }, S, ee[E], x, H, t) : (k = "", g = vr(f[0]), w = f.index + f[0].length);
      break;
    case "cell":
      if (f[1] === "/")
        if (he.length > 0 && (p.c = he), (!t.sheetRows || t.sheetRows > v) && p.v !== void 0 && (t.dense ? (u[v] || (u[v] = []), u[v][E] = p) : u[nt(E) + xt(v)] = p), p.HRef && (p.l = { Target: Ue(p.HRef) }, p.HRefScreenTip && (p.l.Tooltip = p.HRefScreenTip), delete p.HRef, delete p.HRefScreenTip), (p.MergeAcross || p.MergeDown) && (O = E + (parseInt(p.MergeAcross, 10) | 0), L = v + (parseInt(p.MergeDown, 10) | 0), C.push({ s: { c: E, r: v }, e: { c: O, r: L } })), !t.sheetStubs)
          p.MergeAcross ? E = O + 1 : ++E;
        else if (p.MergeAcross || p.MergeDown) {
          for (var fe = E; fe <= O; ++fe)
            for (var oe = v; oe <= L; ++oe)
              (fe > E || oe > v) && (t.dense ? (u[oe] || (u[oe] = []), u[oe][fe] = { t: "z" }) : u[nt(fe) + xt(oe)] = { t: "z" });
          E = O + 1;
        } else ++E;
      else
        p = Bw(f[0]), p.Index && (E = +p.Index - 1), E < N.s.c && (N.s.c = E), E > N.e.c && (N.e.c = E), f[0].slice(-2) === "/>" && ++E, he = [];
      break;
    case "row":
      f[1] === "/" || f[0].slice(-2) === "/>" ? (v < N.s.r && (N.s.r = v), v > N.e.r && (N.e.r = v), f[0].slice(-2) === "/>" && (x = vr(f[0]), x.Index && (v = +x.Index - 1)), E = 0, ++v) : (x = vr(f[0]), x.Index && (v = +x.Index - 1), ke = {}, (x.AutoFitHeight == "0" || x.Height) && (ke.hpx = parseInt(x.Height, 10), ke.hpt = jn(ke.hpx), ye[v] = ke), x.Hidden == "1" && (ke.hidden = !0, ye[v] = ke));
      break;
    case "worksheet":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
        h.push(d), N.s.r <= N.e.r && N.s.c <= N.e.c && (u["!ref"] = Fe(N), t.sheetRows && t.sheetRows <= N.e.r && (u["!fullref"] = u["!ref"], N.e.r = t.sheetRows - 1, u["!ref"] = Fe(N))), C.length && (u["!merges"] = C), ee.length > 0 && (u["!cols"] = ee), ye.length > 0 && (u["!rows"] = ye), l[d] = u;
      } else
        N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, v = E = 0, o.push([f[3], !1]), c = vr(f[0]), d = Ue(c.Name), u = t.dense ? [] : {}, C = [], H = [], ye = [], P = { name: d, Hidden: 0 }, R.Sheets.push(P);
      break;
    case "table":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else {
        if (f[0].slice(-2) == "/>") break;
        o.push([f[3], !1]), ee = [], Re = !1;
      }
      break;
    case "style":
      f[1] === "/" ? Lw(S, I, t) : I = vr(f[0]);
      break;
    case "numberformat":
      I.nf = Ue(vr(f[0]).Format || "General"), Nn[I.nf] && (I.nf = Nn[I.nf]);
      for (var ie = 0; ie != 392 && Ee[ie] != I.nf; ++ie) ;
      if (ie == 392) {
        for (ie = 57; ie != 392; ++ie) if (Ee[ie] == null) {
          Vr(I.nf, ie);
          break;
        }
      }
      break;
    case "column":
      if (o[o.length - 1][0] !== /*'Table'*/
      "table") break;
      if (ae = vr(f[0]), ae.Hidden && (ae.hidden = !0, delete ae.Hidden), ae.Width && (ae.wpx = parseInt(ae.Width, 10)), !Re && ae.wpx > 10) {
        Re = !0, Pt = Rc;
        for (var re = 0; re < ee.length; ++re) ee[re] && sa(ee[re]);
      }
      Re && sa(ae), ee[ae.Index - 1 || ee.length] = ae;
      for (var Ce = 0; Ce < +ae.Span; ++Ce) ee[ee.length] = Qe(ae);
      break;
    case "namedrange":
      if (f[1] === "/") break;
      R.Names || (R.Names = []);
      var b = Te(f[0]), Je = {
        Name: b.Name,
        Ref: Ja(b.RefersTo.slice(1), { r: 0, c: 0 })
      };
      R.Sheets.length > 0 && (Je.Sheet = R.Sheets.length - 1), R.Names.push(Je);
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
      f[1] === "/" ? k += a.slice(U, f.index) : U = f.index + f[0].length;
      break;
    case "interior":
      if (!t.cellStyles) break;
      I.Interior = vr(f[0]);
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
      f[1] === "/" ? c1(D, Q, a.slice(B, f.index)) : B = f.index + f[0].length;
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
        Uw(W), he.push(W);
      } else
        o.push([f[3], !1]), c = vr(f[0]), W = { a: c.Author };
      break;
    case "autofilter":
      if (f[1] === "/") {
        if ((c = o.pop())[0] !== f[3]) throw new Error("Bad state: " + c.join("|"));
      } else if (f[0].charAt(f[0].length - 2) !== "/") {
        var Pe = vr(f[0]);
        u["!autofilter"] = { ref: Ja(Pe.Range).replace(/\$/g, "") }, o.push([f[3], !0]);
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
      if (o.length == 0 && f[3] == "document" || o.length == 0 && f[3] == "uof") return Vf(a, t);
      var Xe = !0;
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
              Xe = !1;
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
              Xe = !1;
          }
          break;
        case "excelworkbook":
          switch (f[3]) {
            case "date1904":
              R.WBProps.date1904 = !0;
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
              Xe = !1;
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
              Xe = !1;
          }
          break;
        case "worksheetoptions":
          switch (f[3]) {
            case "visible":
              if (f[0].slice(-2) !== "/>") if (f[1] === "/") switch (a.slice(B, f.index)) {
                case "SheetHidden":
                  P.Hidden = 1;
                  break;
                case "SheetVeryHidden":
                  P.Hidden = 2;
                  break;
              }
              else B = f.index + f[0].length;
              break;
            case "header":
              u["!margins"] || Sa(u["!margins"] = {}, "xlml"), isNaN(+Te(f[0]).Margin) || (u["!margins"].header = +Te(f[0]).Margin);
              break;
            case "footer":
              u["!margins"] || Sa(u["!margins"] = {}, "xlml"), isNaN(+Te(f[0]).Margin) || (u["!margins"].footer = +Te(f[0]).Margin);
              break;
            case "pagemargins":
              var De = Te(f[0]);
              u["!margins"] || Sa(u["!margins"] = {}, "xlml"), isNaN(+De.Top) || (u["!margins"].top = +De.Top), isNaN(+De.Left) || (u["!margins"].left = +De.Left), isNaN(+De.Right) || (u["!margins"].right = +De.Right), isNaN(+De.Bottom) || (u["!margins"].bottom = +De.Bottom);
              break;
            case "displayrighttoleft":
              R.Views || (R.Views = []), R.Views[0] || (R.Views[0] = {}), R.Views[0].RTL = !0;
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
              u["!outline"] || (u["!outline"] = {}), u["!outline"].above = !0;
              break;
            case "tabcolorindex":
              break;
            case "donotdisplayheadings":
              break;
            case "showpagelayoutzoom":
              break;
            case "nosummarycolumnsrightdetail":
              u["!outline"] || (u["!outline"] = {}), u["!outline"].left = !0;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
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
              Xe = !1;
          }
          break;
        case "smarttags":
          break;
        default:
          Xe = !1;
          break;
      }
      if (Xe || f[3].match(/!\[CDATA/)) break;
      if (!o[o.length - 1][1]) throw "Unrecognized tag: " + f[3] + "|" + o.join("|");
      if (o[o.length - 1][0] === /*'CustomDocumentProperties'*/
      "customdocumentproperties") {
        if (f[0].slice(-2) === "/>") break;
        f[1] === "/" ? Rw(M, Q, Y, a.slice(B, f.index)) : (Y = f, B = f.index + f[0].length);
        break;
      }
      if (t.WTF) throw "Unrecognized tag: " + f[3] + "|" + o.join("|");
  }
  var xe = {};
  return !t.bookSheets && !t.bookProps && (xe.Sheets = l), xe.SheetNames = h, xe.Workbook = R, xe.SSF = Qe(Ee), xe.Props = D, xe.Custprops = M, xe;
}
function Os(e, r) {
  switch (m0(r = r || {}), r.type || "base64") {
    case "base64":
      return ls(rr(e), r);
    case "binary":
    case "buffer":
    case "file":
      return ls(e, r);
    case "array":
      return ls(ha(e), r);
  }
}
function Ww(e, r) {
  var t = [];
  return e.Props && t.push(l1(e.Props, r)), e.Custprops && t.push(h1(e.Props, e.Custprops)), t.join("");
}
function Hw() {
  return "";
}
function $w(e, r) {
  var t = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return r.cellXfs.forEach(function(a, n) {
    var i = [];
    i.push(ce("NumberFormat", null, { "ss:Format": je(Ee[a.numFmtId]) }));
    var s = (
      /*::(*/
      { "ss:ID": "s" + (21 + n) }
    );
    t.push(ce("Style", i.join(""), s));
  }), ce("Styles", t.join(""));
}
function ol(e) {
  return ce("NamedRange", null, { "ss:Name": e.Name, "ss:RefersTo": "=" + h0(e.Ref, { r: 0, c: 0 }) });
}
function Vw(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var r = e.Workbook.Names, t = [], a = 0; a < r.length; ++a) {
    var n = r[a];
    n.Sheet == null && (n.Name.match(/^_xlfn\./) || t.push(ol(n)));
  }
  return ce("Names", t.join(""));
}
function zw(e, r, t, a) {
  if (!e || !((a || {}).Workbook || {}).Names) return "";
  for (var n = a.Workbook.Names, i = [], s = 0; s < n.length; ++s) {
    var f = n[s];
    f.Sheet == t && (f.Name.match(/^_xlfn\./) || i.push(ol(f)));
  }
  return i.join("");
}
function jw(e, r, t, a) {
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
  return ((((a || {}).Workbook || {}).Views || [])[0] || {}).RTL && n.push("<DisplayRightToLeft/>"), e["!protect"] && (n.push(Ct("ProtectContents", "True")), e["!protect"].objects && n.push(Ct("ProtectObjects", "True")), e["!protect"].scenarios && n.push(Ct("ProtectScenarios", "True")), e["!protect"].selectLockedCells != null && !e["!protect"].selectLockedCells ? n.push(Ct("EnableSelection", "NoSelection")) : e["!protect"].selectUnlockedCells != null && !e["!protect"].selectUnlockedCells && n.push(Ct("EnableSelection", "UnlockedCells")), [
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
function Gw(e) {
  return e.map(function(r) {
    var t = du(r.t || ""), a = ce("ss:Data", t, { xmlns: "http://www.w3.org/TR/REC-html40" });
    return ce("Comment", a, { "ss:Author": r.a });
  }).join("");
}
function Xw(e, r, t, a, n, i, s) {
  if (!e || e.v == null && e.f == null) return "";
  var f = {};
  if (e.f && (f["ss:Formula"] = "=" + je(h0(e.f, s))), e.F && e.F.slice(0, r.length) == r) {
    var o = it(e.F.slice(r.length + 1));
    f["ss:ArrayRange"] = "RC:R" + (o.r == s.r ? "" : "[" + (o.r - s.r) + "]") + "C" + (o.c == s.c ? "" : "[" + (o.c - s.c) + "]");
  }
  if (e.l && e.l.Target && (f["ss:HRef"] = je(e.l.Target), e.l.Tooltip && (f["x:HRefScreenTip"] = je(e.l.Tooltip))), t["!merges"])
    for (var c = t["!merges"], l = 0; l != c.length; ++l)
      c[l].s.c != s.c || c[l].s.r != s.r || (c[l].e.c > c[l].s.c && (f["ss:MergeAcross"] = c[l].e.c - c[l].s.c), c[l].e.r > c[l].s.r && (f["ss:MergeDown"] = c[l].e.r - c[l].s.r));
  var h = "", u = "";
  switch (e.t) {
    case "z":
      if (!a.sheetStubs) return "";
      break;
    case "n":
      h = "Number", u = String(e.v);
      break;
    case "b":
      h = "Boolean", u = e.v ? "1" : "0";
      break;
    case "e":
      h = "Error", u = Jr[e.v];
      break;
    case "d":
      h = "DateTime", u = new Date(e.v).toISOString(), e.z == null && (e.z = e.z || Ee[14]);
      break;
    case "s":
      h = "String", u = uu(e.v || "");
      break;
  }
  var d = da(a.cellXfs, e, a);
  f["ss:StyleID"] = "s" + (21 + d), f["ss:Index"] = s.c + 1;
  var p = e.v != null ? u : "", x = e.t == "z" ? "" : '<Data ss:Type="' + h + '">' + p + "</Data>";
  return (e.c || []).length > 0 && (x += Gw(e.c)), ce("Cell", x, f);
}
function Yw(e, r) {
  var t = '<Row ss:Index="' + (e + 1) + '"';
  return r && (r.hpt && !r.hpx && (r.hpx = en(r.hpt)), r.hpx && (t += ' ss:AutoFitHeight="0" ss:Height="' + r.hpx + '"'), r.hidden && (t += ' ss:Hidden="1"')), t + ">";
}
function Kw(e, r, t, a) {
  if (!e["!ref"]) return "";
  var n = We(e["!ref"]), i = e["!merges"] || [], s = 0, f = [];
  e["!cols"] && e["!cols"].forEach(function(g, w) {
    sa(g);
    var E = !!g.width, v = Xi(w, g), N = { "ss:Index": w + 1 };
    E && (N["ss:Width"] = Vn(v.width)), g.hidden && (N["ss:Hidden"] = "1"), f.push(ce("Column", null, N));
  });
  for (var o = Array.isArray(e), c = n.s.r; c <= n.e.r; ++c) {
    for (var l = [Yw(c, (e["!rows"] || [])[c])], h = n.s.c; h <= n.e.c; ++h) {
      var u = !1;
      for (s = 0; s != i.length; ++s)
        if (!(i[s].s.c > h) && !(i[s].s.r > c) && !(i[s].e.c < h) && !(i[s].e.r < c)) {
          (i[s].s.c != h || i[s].s.r != c) && (u = !0);
          break;
        }
      if (!u) {
        var d = { r: c, c: h }, p = Se(d), x = o ? (e[c] || [])[h] : e[p];
        l.push(Xw(x, p, e, r, t, a, d));
      }
    }
    l.push("</Row>"), l.length > 2 && f.push(l.join(""));
  }
  return f.join("");
}
function Jw(e, r, t) {
  var a = [], n = t.SheetNames[e], i = t.Sheets[n], s = i ? zw(i, r, e, t) : "";
  return s.length > 0 && a.push("<Names>" + s + "</Names>"), s = i ? Kw(i, r, e, t) : "", s.length > 0 && a.push("<Table>" + s + "</Table>"), a.push(jw(i, r, e, t)), a.join("");
}
function Zw(e, r) {
  r || (r = {}), e.SSF || (e.SSF = Qe(Ee)), e.SSF && (nn(), Wi(e.SSF), r.revssf = $i(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF, r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }));
  var t = [];
  t.push(Ww(e, r)), t.push(Hw()), t.push(""), t.push("");
  for (var a = 0; a < e.SheetNames.length; ++a)
    t.push(ce("Worksheet", Jw(a, r, e), { "ss:Name": je(e.SheetNames[a]) }));
  return t[2] = $w(e, r), t[3] = Vw(e), pt + ce("Workbook", t.join(""), {
    xmlns: qt.ss,
    "xmlns:o": qt.o,
    "xmlns:x": qt.x,
    "xmlns:ss": qt.ss,
    "xmlns:dt": qt.dt,
    "xmlns:html": qt.html
  });
}
function qw(e) {
  var r = {}, t = e.content;
  if (t.l = 28, r.AnsiUserType = t.read_shift(0, "lpstr-ansi"), r.AnsiClipboardFormat = Vu(t), t.length - t.l <= 4) return r;
  var a = t.read_shift(4);
  if (a == 0 || a > 40 || (t.l -= 4, r.Reserved1 = t.read_shift(0, "lpstr-ansi"), t.length - t.l <= 4) || (a = t.read_shift(4), a !== 1907505652) || (r.UnicodeClipboardFormat = zu(t), a = t.read_shift(4), a == 0 || a > 40)) return r;
  t.l -= 4, r.Reserved2 = t.read_shift(0, "lpwstr");
}
var Qw = [60, 1084, 2066, 2165, 2175];
function e_(e, r, t, a, n) {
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
  for (var o = Hr(t, t.l), c = Is[o], l = 0; c != null && Qw.indexOf(o) > -1; )
    i = Hr(t, t.l + 2), l = t.l + 4, o == 2066 ? l += 4 : (o == 2165 || o == 2175) && (l += 12), f = t.slice(l, t.l + 4 + i), s.push(f), t.l += 4 + i, c = Is[o = Hr(t, t.l)];
  var h = kt(s);
  bt(h, 0);
  var u = 0;
  h.lens = [];
  for (var d = 0; d < s.length; ++d)
    h.lens.push(u), u += s[d].length;
  if (h.length < a) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + h.length + " < " + a;
  return r.f(h, h.length, n);
}
function br(e, r, t) {
  if (e.t !== "z" && e.XF) {
    var a = 0;
    try {
      a = e.z || e.XF.numFmtId || 0, r.cellNF && (e.z = Ee[a]);
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (!r || r.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jr[e.v] : a === 0 || a == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v) : e.w = Ta(e.v) : e.w = gr(a, e.v, { date1904: !!t, dateNF: r && r.dateNF });
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (r.cellDates && a && e.t == "n" && an(Ee[a] || String(a))) {
      var n = va(e.v);
      n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
    }
  }
}
function vi(e, r, t) {
  return { v: e, ixfe: r, t };
}
function t_(e, r) {
  var t = { opts: {} }, a = {}, n = r.dense ? [] : {}, i = {}, s = {}, f = null, o = [], c = "", l = {}, h, u = "", d, p, x, g, w = {}, E = [], v, N, S = [], I = [], k = { Sheets: [], WBProps: { date1904: !1 }, Views: [{}] }, U = {}, C = function(Ie) {
    return Ie < 8 ? _a[Ie] : Ie < 64 && I[Ie - 8] || _a[Ie];
  }, D = function(Ie, ht, sr) {
    var yt = ht.XF.data;
    if (!(!yt || !yt.patternType || !sr || !sr.cellStyles)) {
      ht.s = {}, ht.s.patternType = yt.patternType;
      var xa;
      (xa = $n(C(yt.icvFore))) && (ht.s.fgColor = { rgb: xa }), (xa = $n(C(yt.icvBack))) && (ht.s.bgColor = { rgb: xa });
    }
  }, M = function(Ie, ht, sr) {
    if (!(ke > 1) && !(sr.sheetRows && Ie.r >= sr.sheetRows)) {
      if (sr.cellStyles && ht.XF && ht.XF.data && D(Ie, ht, sr), delete ht.ixfe, delete ht.XF, h = Ie, u = Se(Ie), (!s || !s.s || !s.e) && (s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }), Ie.r < s.s.r && (s.s.r = Ie.r), Ie.c < s.s.c && (s.s.c = Ie.c), Ie.r + 1 > s.e.r && (s.e.r = Ie.r + 1), Ie.c + 1 > s.e.c && (s.e.c = Ie.c + 1), sr.cellFormula && ht.f) {
        for (var yt = 0; yt < E.length; ++yt)
          if (!(E[yt][0].s.c > Ie.c || E[yt][0].s.r > Ie.r) && !(E[yt][0].e.c < Ie.c || E[yt][0].e.r < Ie.r)) {
            ht.F = Fe(E[yt][0]), (E[yt][0].s.c != Ie.c || E[yt][0].s.r != Ie.r) && delete ht.f, ht.f && (ht.f = "" + Rt(E[yt][1], s, Ie, H, B));
            break;
          }
      }
      sr.dense ? (n[Ie.r] || (n[Ie.r] = []), n[Ie.r][Ie.c] = ht) : n[u] = ht;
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
    arrayf: E,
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
  var Y, he = [], W = [], ee = [], ae = [], Re = !1, H = [];
  H.SheetNames = B.snames, H.sharedf = B.sharedf, H.arrayf = B.arrayf, H.names = [], H.XTI = [];
  var ye = 0, ke = 0, O = 0, L = [], R = [], P;
  B.codepage = 1200, yr(1200);
  for (var Q = !1; e.l < e.length - 1; ) {
    var fe = e.l, oe = e.read_shift(2);
    if (oe === 0 && ye === 10) break;
    var ie = e.l === e.length ? 0 : e.read_shift(2), re = Is[oe];
    if (re && re.f) {
      if (r.bookSheets && ye === 133 && oe !== 133)
        break;
      if (ye = oe, re.r === 2 || re.r == 12) {
        var Ce = e.read_shift(2);
        if (ie -= 2, !B.enc && Ce !== oe && ((Ce & 255) << 8 | Ce >> 8) !== oe) throw new Error("rt mismatch: " + Ce + "!=" + oe);
        re.r == 12 && (e.l += 10, ie -= 10);
      }
      var b = {};
      if (oe === 10 ? b = /*::(*/
      re.f(e, ie, B) : b = /*::(*/
      e_(oe, re, e, ie, B), ke == 0 && [9, 521, 1033, 2057].indexOf(ye) === -1) continue;
      switch (oe) {
        case 34:
          t.opts.Date1904 = k.WBProps.date1904 = b;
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
          var Je = Number(b);
          switch (Je) {
            case 21010:
              Je = 1200;
              break;
            case 32768:
              Je = 1e4;
              break;
            case 32769:
              Je = 1252;
              break;
          }
          yr(B.codepage = Je), Q = !0;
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
          S.push(b);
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
          P = {
            Name: b.Name,
            Ref: Rt(b.rgce, s, null, H, B)
          }, b.itab > 0 && (P.Sheet = b.itab - 1), H.names.push(P), H[0] || (H[0] = [], H[0].XTI = []), H[H.length - 1].push(b), b.Name == "_xlnm._FilterDatabase" && b.itab > 0 && b.rgce && b.rgce[0] && b.rgce[0][0] && b.rgce[0][0][0] == "PtgArea3d" && (R[b.itab - 1] = { ref: Fe(b.rgce[0][0][1][2]) });
          break;
        case 22:
          B.ExternCount = b;
          break;
        case 23:
          H.length == 0 && (H[0] = [], H[0].XTI = []), H[H.length - 1].XTI = H[H.length - 1].XTI.concat(b), H.XTI = H.XTI.concat(b);
          break;
        case 2196:
          if (B.biff < 8) break;
          P != null && (P.Comment = b[1]);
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
            if (--ke) break;
            if (s.e) {
              if (s.e.r > 0 && s.e.c > 0) {
                if (s.e.r--, s.e.c--, n["!ref"] = Fe(s), r.sheetRows && r.sheetRows <= s.e.r) {
                  var Pe = s.e.r;
                  s.e.r = r.sheetRows - 1, n["!fullref"] = n["!ref"], n["!ref"] = Fe(s), s.e.r = Pe;
                }
                s.e.r++, s.e.c++;
              }
              he.length > 0 && (n["!merges"] = he), W.length > 0 && (n["!objects"] = W), ee.length > 0 && (n["!cols"] = ee), ae.length > 0 && (n["!rows"] = ae), k.Sheets.push(U);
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
            }[b.BIFFVer] || 8), B.biffguess = b.BIFFVer == 0, b.BIFFVer == 0 && b.dt == 4096 && (B.biff = 5, Q = !0, yr(B.codepage = 28591)), B.biff == 8 && b.BIFFVer == 0 && b.dt == 16 && (B.biff = 2), ke++) break;
            if (n = r.dense ? [] : {}, B.biff < 8 && !Q && (Q = !0, yr(B.codepage = r.codepage || 1252)), B.biff < 5 || b.BIFFVer == 0 && b.dt == 4096) {
              c === "" && (c = "Sheet1"), s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
              var Xe = { pos: e.l - ie, name: c };
              i[Xe.pos] = Xe, B.snames.push(c);
            } else c = (i[fe] || { name: "" }).name;
            b.dt == 32 && (n["!type"] = "chart"), b.dt == 64 && (n["!type"] = "macro"), he = [], W = [], B.arrayf = E = [], ee = [], ae = [], Re = !1, U = { Hidden: (i[fe] || { hs: 0 }).hs, name: c };
          }
          break;
        case 515:
        case 3:
        case 2:
          n["!type"] == "chart" && (r.dense ? (n[b.r] || [])[b.c] : n[Se({ c: b.c, r: b.r })]) && ++b.c, v = { ixfe: b.ixfe, XF: S[b.ixfe] || {}, v: b.val, t: "n" }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 5:
        case 517:
          v = { ixfe: b.ixfe, XF: S[b.ixfe], v: b.val, t: b.t }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 638:
          v = { ixfe: b.ixfe, XF: S[b.ixfe], v: b.rknum, t: "n" }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 189:
          for (var De = b.c; De <= b.C; ++De) {
            var xe = b.rkrec[De - b.c][0];
            v = { ixfe: xe, XF: S[xe], v: b.rkrec[De - b.c][1], t: "n" }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: De, r: b.r }, v, r);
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
            if (v = vi(b.val, b.cell.ixfe, b.tt), v.XF = S[v.ixfe], r.cellFormula) {
              var lt = b.formula;
              if (lt && lt[0] && lt[0][0] && lt[0][0][0] == "PtgExp") {
                var ir = lt[0][0][1][0], Ar = lt[0][0][1][1], Rr = Se({ r: ir, c: Ar });
                w[Rr] ? v.f = "" + Rt(b.formula, s, b.cell, H, B) : v.F = ((r.dense ? (n[ir] || [])[Ar] : n[Rr]) || {}).F;
              } else v.f = "" + Rt(b.formula, s, b.cell, H, B);
            }
            O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M(b.cell, v, r), f = b;
          }
          break;
        case 7:
        case 519:
          if (f)
            f.val = b, v = vi(b, f.cell.ixfe, "s"), v.XF = S[v.ixfe], r.cellFormula && (v.f = "" + Rt(f.formula, s, f.cell, H, B)), O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M(f.cell, v, r), f = null;
          else throw new Error("String record expects Formula");
          break;
        case 33:
        case 545:
          {
            E.push(b);
            var dn = Se(b[0].s);
            if (d = r.dense ? (n[b[0].s.r] || [])[b[0].s.c] : n[dn], r.cellFormula && d) {
              if (!f || !dn || !d) break;
              d.f = "" + Rt(b[1], s, b[0], H, B), d.F = Fe(b[0]);
            }
          }
          break;
        case 1212:
          {
            if (!r.cellFormula) break;
            if (u) {
              if (!f) break;
              w[Se(f.cell)] = b[0], d = r.dense ? (n[f.cell.r] || [])[f.cell.c] : n[Se(f.cell)], (d || {}).f = "" + Rt(b[0], s, h, H, B);
            }
          }
          break;
        case 253:
          v = vi(o[b.isst].t, b.ixfe, "s"), o[b.isst].h && (v.h = o[b.isst].h), v.XF = S[v.ixfe], O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 513:
          r.sheetStubs && (v = { ixfe: b.ixfe, XF: S[b.ixfe], t: "z" }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r));
          break;
        case 190:
          if (r.sheetStubs)
            for (var Zr = b.c; Zr <= b.C; ++Zr) {
              var Jt = b.ixfe[Zr - b.c];
              v = { ixfe: Jt, XF: S[Jt], t: "z" }, O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: Zr, r: b.r }, v, r);
            }
          break;
        case 214:
        case 516:
        case 4:
          v = vi(b.val, b.ixfe, "s"), v.XF = S[v.ixfe], O > 0 && (v.z = L[v.ixfe >> 8 & 63]), br(v, r, t.opts.Date1904), M({ c: b.c, r: b.r }, v, r);
          break;
        case 0:
        case 512:
          ke === 1 && (s = b);
          break;
        case 252:
          o = b;
          break;
        case 1054:
          if (B.biff == 4) {
            L[O++] = b[1];
            for (var Pr = 0; Pr < O + 163 && Ee[Pr] != b[1]; ++Pr) ;
            Pr >= 163 && Vr(b[1], O + 163);
          } else Vr(b[1], b[0]);
          break;
        case 30:
          {
            L[O++] = b;
            for (var qr = 0; qr < O + 163 && Ee[qr] != b; ++qr) ;
            qr >= 163 && Vr(b, O + 163);
          }
          break;
        case 229:
          he = he.concat(b);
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
          for (g = b[0].s.r; g <= b[0].e.r; ++g)
            for (x = b[0].s.c; x <= b[0].e.c; ++x)
              d = r.dense ? (n[g] || [])[x] : n[Se({ c: x, r: g })], d && (d.l = b[1]);
          break;
        case 2048:
          for (g = b[0].s.r; g <= b[0].e.r; ++g)
            for (x = b[0].s.c; x <= b[0].e.c; ++x)
              d = r.dense ? (n[g] || [])[x] : n[Se({ c: x, r: g })], d && d.l && (d.l.Tooltip = b[1]);
          break;
        case 28:
          {
            if (B.biff <= 5 && B.biff >= 2) break;
            d = r.dense ? (n[b[0].r] || [])[b[0].c] : n[Se(b[0])];
            var xn = W[b[2]];
            d || (r.dense ? (n[b[0].r] || (n[b[0].r] = []), d = n[b[0].r][b[0].c] = { t: "z" }) : d = n[Se(b[0])] = { t: "z" }, s.e.r = Math.max(s.e.r, b[0].r), s.s.r = Math.min(s.s.r, b[0].r), s.e.c = Math.max(s.e.c, b[0].c), s.s.c = Math.min(s.s.c, b[0].c)), d.c || (d.c = []), p = { a: b[1], t: xn.TxO.t }, d.c.push(p);
          }
          break;
        case 2173:
          $p(S[b.ixfe], b.ext);
          break;
        case 125:
          {
            if (!B.cellStyles) break;
            for (; b.e >= b.s; )
              ee[b.e--] = { width: b.w / 256, level: b.level || 0, hidden: !!(b.flags & 1) }, Re || (Re = !0, o0(b.w / 256)), sa(ee[b.e + 1]);
          }
          break;
        case 520:
          {
            var $t = {};
            b.level != null && (ae[b.r] = $t, $t.level = b.level), b.hidden && (ae[b.r] = $t, $t.hidden = !0), b.hpt && (ae[b.r] = $t, $t.hpt = b.hpt, $t.hpx = en(b.hpt));
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          n["!margins"] || Sa(n["!margins"] = {}), n["!margins"][{ 38: "left", 39: "right", 40: "top", 41: "bottom" }[oe]] = b;
          break;
        case 161:
          n["!margins"] || Sa(n["!margins"] = {}), n["!margins"].header = b.header, n["!margins"].footer = b.footer;
          break;
        case 574:
          b.RTL && (k.Views[0].RTL = !0);
          break;
        case 146:
          I = b;
          break;
        case 2198:
          Y = b;
          break;
        case 140:
          N = b;
          break;
        case 442:
          c ? U.CodeName = b || U.name : k.WBProps.CodeName = b || "ThisWorkbook";
          break;
      }
    } else
      re || console.error("Missing Info for XLS Record 0x" + oe.toString(16)), e.l += ie;
  }
  return t.SheetNames = ct(i).sort(function(Fr, Ie) {
    return Number(Fr) - Number(Ie);
  }).map(function(Fr) {
    return i[Fr].name;
  }), r.bookSheets || (t.Sheets = a), !t.SheetNames.length && l["!ref"] ? (t.SheetNames.push("Sheet1"), t.Sheets && (t.Sheets.Sheet1 = l)) : t.Preamble = l, t.Sheets && R.forEach(function(Fr, Ie) {
    t.Sheets[t.SheetNames[Ie]]["!autofilter"] = Fr;
  }), t.Strings = o, t.SSF = Qe(Ee), B.enc && (t.Encryption = B.enc), Y && (t.Themes = Y), t.Metadata = {}, N !== void 0 && (t.Metadata.Country = N), H.names.length > 0 && (k.Names = H.names), t.Workbook = k, t;
}
var Bn = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function r_(e, r, t) {
  var a = we.find(e, "/!DocumentSummaryInformation");
  if (a && a.size > 0) try {
    var n = wf(a, Ts, Bn.DSI);
    for (var i in n) r[i] = n[i];
  } catch (c) {
    if (t.WTF) throw c;
  }
  var s = we.find(e, "/!SummaryInformation");
  if (s && s.size > 0) try {
    var f = wf(s, ks, Bn.SI);
    for (var o in f) r[o] == null && (r[o] = f[o]);
  } catch (c) {
    if (t.WTF) throw c;
  }
  r.HeadingPairs && r.TitlesOfParts && (fc(r.HeadingPairs, r.TitlesOfParts, r, t), delete r.HeadingPairs, delete r.TitlesOfParts);
}
function a_(e, r) {
  var t = [], a = [], n = [], i = 0, s, f = Y0(Ts, "n"), o = Y0(ks, "n");
  if (e.Props)
    for (s = ct(e.Props), i = 0; i < s.length; ++i) (Object.prototype.hasOwnProperty.call(f, s[i]) ? t : Object.prototype.hasOwnProperty.call(o, s[i]) ? a : n).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = ct(e.Custprops), i = 0; i < s.length; ++i) Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) || (Object.prototype.hasOwnProperty.call(f, s[i]) ? t : Object.prototype.hasOwnProperty.call(o, s[i]) ? a : n).push([s[i], e.Custprops[s[i]]]);
  var c = [];
  for (i = 0; i < n.length; ++i)
    xc.indexOf(n[i][0]) > -1 || sc.indexOf(n[i][0]) > -1 || n[i][1] != null && c.push(n[i]);
  a.length && we.utils.cfb_add(r, "/SummaryInformation", _f(a, Bn.SI, o, ks)), (t.length || c.length) && we.utils.cfb_add(r, "/DocumentSummaryInformation", _f(t, Bn.DSI, f, Ts, c.length ? c : null, Bn.UDI));
}
function cl(e, r) {
  r || (r = {}), m0(r), Ms(), r.codepage && Ls(r.codepage);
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
    bt(e, 0), a = { content: e };
  }
  var n, i;
  if (t && qw(t), r.bookProps && !r.bookSheets) n = {};
  else {
    var s = Oe ? "buffer" : "array";
    if (a && a.content) n = t_(a.content, r);
    else if ((i = we.find(e, "PerfectOffice_MAIN")) && i.content) n = Ea.to_workbook(i.content, (r.type = s, r));
    else if ((i = we.find(e, "NativeContent_MAIN")) && i.content) n = Ea.to_workbook(i.content, (r.type = s, r));
    else throw (i = we.find(e, "MN0")) && i.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
    r.bookVBA && e.FullPaths && we.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (n.vbaraw = gg(e));
  }
  var f = {};
  return e.FullPaths && r_(
    /*::((*/
    e,
    f,
    r
  ), n.Props = n.Custprops = f, r.bookFiles && (n.cfb = e), n;
}
function n_(e, r) {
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
  return we.utils.cfb_add(a, n, ll(e, t)), t.biff == 8 && (e.Props || e.Custprops) && a_(e, a), t.biff == 8 && e.vbaraw && mg(a, we.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), a;
}
var Gn = {
  /*::[*/
  0: {
    /* n:"BrtRowHdr", */
    f: b2
  },
  /*::[*/
  1: {
    /* n:"BrtCellBlank", */
    f: P2
  },
  /*::[*/
  2: {
    /* n:"BrtCellRk", */
    f: tv
  },
  /*::[*/
  3: {
    /* n:"BrtCellError", */
    f: z2
  },
  /*::[*/
  4: {
    /* n:"BrtCellBool", */
    f: W2
  },
  /*::[*/
  5: {
    /* n:"BrtCellReal", */
    f: q2
  },
  /*::[*/
  6: {
    /* n:"BrtCellSt", */
    f: sv
  },
  /*::[*/
  7: {
    /* n:"BrtCellIsst", */
    f: Y2
  },
  /*::[*/
  8: {
    /* n:"BrtFmlaString", */
    f: dv
  },
  /*::[*/
  9: {
    /* n:"BrtFmlaNum", */
    f: uv
  },
  /*::[*/
  10: {
    /* n:"BrtFmlaBool", */
    f: lv
  },
  /*::[*/
  11: {
    /* n:"BrtFmlaError", */
    f: hv
  },
  /*::[*/
  12: {
    /* n:"BrtShortBlank", */
    f: M2
  },
  /*::[*/
  13: {
    /* n:"BrtShortRk", */
    f: av
  },
  /*::[*/
  14: {
    /* n:"BrtShortError", */
    f: G2
  },
  /*::[*/
  15: {
    /* n:"BrtShortBool", */
    f: $2
  },
  /*::[*/
  16: {
    /* n:"BrtShortReal", */
    f: tl
  },
  /*::[*/
  17: {
    /* n:"BrtShortSt", */
    f: ov
  },
  /*::[*/
  18: {
    /* n:"BrtShortIsst", */
    f: J2
  },
  /*::[*/
  19: {
    /* n:"BrtSSTItem", */
    f: qs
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
    f: ow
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
    f: sp
  },
  /*::[*/
  44: {
    /* n:"BrtFmt", */
    f: np
  },
  /*::[*/
  45: {
    /* n:"BrtFill", */
    f: cp
  },
  /*::[*/
  46: {
    /* n:"BrtBorder", */
    f: hp
  },
  /*::[*/
  47: {
    /* n:"BrtXF", */
    f: lp
  },
  /*::[*/
  48: {
    /* n:"BrtStyle" */
  },
  /*::[*/
  49: {
    /* n:"BrtCellMeta", */
    f: Iu
  },
  /*::[*/
  50: {
    /* n:"BrtValueMeta" */
  },
  /*::[*/
  51: {
    /* n:"BrtMdb" */
    f: jp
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
    f: kc
  },
  /*::[*/
  62: {
    /* n:"BrtCellRString", */
    f: iv
  },
  /*::[*/
  63: {
    /* n:"BrtCalcChainItem$", */
    f: eg
  },
  /*::[*/
  64: {
    /* n:"BrtDVal", */
    f: Cv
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
    f: kv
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
    f: D2
  },
  /*::[*/
  148: {
    /* n:"BrtWsDim", */
    f: I2,
    p: 16
  },
  /*::[*/
  151: {
    /* n:"BrtPane", */
    f: wv
  },
  /*::[*/
  152: {
    /* n:"BrtSel" */
  },
  /*::[*/
  153: {
    /* n:"BrtWbProp", */
    f: iw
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
    f: aw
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
    f: yx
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
    f: Ra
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
    f: xv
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
    f: Vp
  },
  /*::[*/
  336: {
    /* n:"BrtEndEsmdtinfo", */
    T: -1
  },
  /*::[*/
  337: {
    /* n:"BrtBeginEsmdb", */
    f: Yp,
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
    f: Ss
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
    f: Tc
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
    f: _v
  },
  /*::[*/
  427: {
    /* n:"BrtShrFmla", */
    f: yv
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
    f: Sv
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
    f: B2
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
    f: mv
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
    f: Ss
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
    f: hg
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
    f: cg
  },
  /*::[*/
  636: {
    /* n:"BrtEndComment", */
    T: -1
  },
  /*::[*/
  637: {
    /* n:"BrtCommentText", */
    f: Ru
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
    f: Gv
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
    f: Ov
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
}, Is = {
  /* [MS-XLS] 2.3 Record Enumeration 2021-08-17 */
  /*::[*/
  6: {
    /* n:"Formula", */
    f: os
  },
  /*::[*/
  10: {
    /* n:"EOF", */
    f: Qr
  },
  /*::[*/
  12: {
    /* n:"CalcCount", */
    f: vt
  },
  //
  /*::[*/
  13: {
    /* n:"CalcMode", */
    f: vt
  },
  //
  /*::[*/
  14: {
    /* n:"CalcPrecision", */
    f: ut
  },
  //
  /*::[*/
  15: {
    /* n:"CalcRefMode", */
    f: ut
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
    f: ut
  },
  //
  /*::[*/
  18: {
    /* n:"Protect", */
    f: ut
  },
  /*::[*/
  19: {
    /* n:"Password", */
    f: vt
  },
  /*::[*/
  20: {
    /* n:"Header", */
    f: Af
  },
  /*::[*/
  21: {
    /* n:"Footer", */
    f: Af
  },
  /*::[*/
  23: {
    /* n:"ExternSheet", */
    f: Tc
  },
  /*::[*/
  24: {
    /* n:"Lbl", */
    f: bf
  },
  /*::[*/
  25: {
    /* n:"WinProtect", */
    f: ut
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
    f: Od
  },
  /*::[*/
  29: {
    /* n:"Selection", */
  },
  /*::[*/
  34: {
    /* n:"Date1904", */
    f: ut
  },
  /*::[*/
  35: {
    /* n:"ExternName", */
    f: Ff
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
    f: ut
  },
  /*::[*/
  43: {
    /* n:"PrintGrid", */
    f: ut
  },
  /*::[*/
  47: {
    /* n:"FilePass", */
    f: $x
  },
  /*::[*/
  49: {
    /* n:"Font", */
    f: ad
  },
  /*::[*/
  51: {
    /* n:"PrintSize", */
    f: vt
  },
  /*::[*/
  60: {
    /* n:"Continue", */
  },
  /*::[*/
  61: {
    /* n:"Window1", */
    f: q1
  },
  /*::[*/
  64: {
    /* n:"Backup", */
    f: ut
  },
  /*::[*/
  65: {
    /* n:"Pane", */
    f: rd
  },
  /*::[*/
  66: {
    /* n:"CodePage", */
    f: vt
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
    f: vt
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
    f: H1
  },
  /*::[*/
  93: {
    /* n:"Obj", */
    f: Bd
  },
  /*::[*/
  94: {
    /* n:"Uncalced", */
  },
  /*::[*/
  95: {
    /* n:"CalcSaveRecalc", */
    f: ut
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
    f: ut
  },
  /*::[*/
  125: {
    /* n:"ColInfo", */
    f: kc
  },
  /*::[*/
  128: {
    /* n:"Guts", */
    f: vd
  },
  /*::[*/
  129: {
    /* n:"WsBool", */
    f: V1
  },
  /*::[*/
  130: {
    /* n:"GridSet", */
    f: vt
  },
  /*::[*/
  131: {
    /* n:"HCenter", */
    f: ut
  },
  /*::[*/
  132: {
    /* n:"VCenter", */
    f: ut
  },
  /*::[*/
  133: {
    /* n:"BoundSheet8", */
    f: z1
  },
  /*::[*/
  134: {
    /* n:"WriteProtect", */
  },
  /*::[*/
  140: {
    /* n:"Country", */
    f: Hd
  },
  /*::[*/
  141: {
    /* n:"HideObj", */
    f: vt
  },
  /*::[*/
  144: {
    /* n:"Sort", */
  },
  /*::[*/
  146: {
    /* n:"Palette", */
    f: zd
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
    f: vt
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
    f: Zd
  },
  /*::[*/
  161: {
    /* n:"Setup", */
    f: Xd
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
    f: xd
  },
  /*::[*/
  190: {
    /* n:"MulBlank", */
    f: pd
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
    f: ut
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
    f: vt
  },
  /*::[*/
  220: {
    /* n:"DbOrParamQry", */
  },
  /*::[*/
  221: {
    /* n:"ScenarioProtect", */
    f: ut
  },
  /*::[*/
  222: {
    /* n:"OleObjectSize", */
  },
  /*::[*/
  224: {
    /* n:"XF", */
    f: md
  },
  /*::[*/
  225: {
    /* n:"InterfaceHdr", */
    f: W1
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
    f: Id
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
    f: G1
  },
  /*::[*/
  253: {
    /* n:"LabelSst", */
    f: id
  },
  /*::[*/
  255: {
    /* n:"ExtSST", */
    f: Y1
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
    f: pc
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
    f: ut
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
    f: Sd
  },
  /*::[*/
  431: {
    /* n:"Prot4Rev", */
    f: ut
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
    f: Pd
  },
  /*::[*/
  439: {
    /* n:"RefreshAll", */
    f: ut
  },
  //
  /*::[*/
  440: {
    /* n:"HLink", */
    f: Ld
  },
  /*::[*/
  441: {
    /* n:"Lel", */
  },
  /*::[*/
  442: {
    /* n:"CodeName", */
    f: Qn
  },
  /*::[*/
  443: {
    /* n:"SXFDBType", */
  },
  /*::[*/
  444: {
    /* n:"Prot4RevPass", */
    f: vt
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
    f: Z1,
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
    f: Sf
  },
  /*::[*/
  513: {
    /* n:"Blank", */
    f: Jd
  },
  /*::[*/
  515: {
    /* n:"Number", */
    f: yd
  },
  /*::[*/
  516: {
    /* n:"Label", */
    f: fd
  },
  /*::[*/
  517: {
    /* n:"BoolErr", */
    f: kf
  },
  /*::[*/
  519: {
    /* n:"String", */
    f: qd
  },
  /*::[*/
  520: {
    /* n:"Row", */
    f: K1
  },
  /*::[*/
  523: {
    /* n:"Index", */
  },
  /*::[*/
  545: {
    /* n:"Array", */
    f: Cf
  },
  /*::[*/
  549: {
    /* n:"DefaultRowHeight", */
    f: Ef
  },
  /*::[*/
  566: {
    /* n:"Table", */
  },
  /*::[*/
  574: {
    /* n:"Window2", */
    f: ed
  },
  /*::[*/
  638: {
    /* n:"RK", */
    f: dd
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
    f: cd
  },
  /*::[*/
  1084: {
    /* n:"ContinueBigName", */
  },
  /*::[*/
  1212: {
    /* n:"ShrFmla", */
    f: Fd
  },
  /*::[*/
  2048: {
    /* n:"HLinkTooltip", */
    f: Ud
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
    f: pi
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
    f: jd,
    r: 12
  },
  /*::[*/
  2173: {
    /* n:"XFExt", */
    f: Hp,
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
    f: ut,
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
    f: Ad,
    r: 12
  },
  /*::[*/
  2197: {
    /* n:"SortData", */
  },
  /*::[*/
  2198: {
    /* n:"Theme", */
    f: Rp,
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
    f: bd,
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
    f: J1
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
    f: vt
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
    f: Yd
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
    f: Vd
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
    f: Sf
  },
  /*::[*/
  1: {
    /* n:"BIFF2BLANK", */
  },
  /*::[*/
  2: {
    /* n:"BIFF2INT", */
    f: ax
  },
  /*::[*/
  3: {
    /* n:"BIFF2NUM", */
    f: tx
  },
  /*::[*/
  4: {
    /* n:"BIFF2STR", */
    f: ex
  },
  /*::[*/
  5: {
    /* n:"BoolErr", */
    f: kf
  },
  /*::[*/
  7: {
    /* n:"String", */
    f: ix
  },
  /*::[*/
  8: {
    /* n:"BIFF2ROW", */
  },
  /*::[*/
  9: {
    /* n:"BOF", */
    f: pi
  },
  /*::[*/
  11: {
    /* n:"Index", */
  },
  /*::[*/
  22: {
    /* n:"ExternCount", */
    f: vt
  },
  /*::[*/
  30: {
    /* n:"BIFF2FORMAT", */
    f: hd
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
    f: Cf
  },
  /*::[*/
  36: {
    /* n:"COLWIDTH", */
  },
  /*::[*/
  37: {
    /* n:"DefaultRowHeight", */
    f: Ef
  },
  // 0x2c ??
  // 0x2d ??
  // 0x2e ??
  // 0x30 FONTCOUNT: number of fonts
  /*::[*/
  50: {
    /* n:"BIFF2FONTXTRA", */
    f: sx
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
    f: vt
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
    f: Qd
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
    f: fx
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
    f: os
  },
  /*::[*/
  521: {
    /* n:"BOF", */
    f: pi
  },
  /*::[*/
  536: {
    /* n:"Lbl", */
    f: bf
  },
  /*::[*/
  547: {
    /* n:"ExternName", */
    f: Ff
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
    f: os
  },
  /*::[*/
  1033: {
    /* n:"BOF", */
    f: pi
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
    i > 0 && Ks(t) && e.push(t);
  }
}
function i_(e, r, t, a) {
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
function ai(e, r, t) {
  return e || (e = Z(7)), e.write_shift(2, r), e.write_shift(2, t), e.write_shift(2, 0), e.write_shift(1, 0), e;
}
function s_(e, r, t, a) {
  var n = Z(9);
  return ai(n, e, r), gc(t, a || "b", n), n;
}
function f_(e, r, t) {
  var a = Z(8 + 2 * t.length);
  return ai(a, e, r), a.write_shift(1, t.length), a.write_shift(t.length, t, "sbcs"), a.l < a.length ? a.slice(0, a.l) : a;
}
function o_(e, r, t, a) {
  if (r.v != null) switch (r.t) {
    case "d":
    case "n":
      var n = r.t == "d" ? St(qe(r.v)) : r.v;
      n == (n | 0) && n >= 0 && n < 65536 ? le(e, 2, nx(t, a, n)) : le(e, 3, rx(t, a, n));
      return;
    case "b":
    case "e":
      le(e, 5, s_(t, a, r.v, r.t));
      return;
    case "s":
    case "str":
      le(e, 4, f_(t, a, (r.v || "").slice(0, 255)));
      return;
  }
  le(e, 1, ai(null, t, a));
}
function c_(e, r, t, a) {
  var n = Array.isArray(r), i = We(r["!ref"] || "A1"), s, f = "", o = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (a.WTF) throw new Error("Range " + (r["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    i.e.c = Math.min(i.e.c, 255), i.e.r = Math.min(i.e.c, 16383), s = Fe(i);
  }
  for (var c = i.s.r; c <= i.e.r; ++c) {
    f = xt(c);
    for (var l = i.s.c; l <= i.e.c; ++l) {
      c === i.s.r && (o[l] = nt(l)), s = o[l] + f;
      var h = n ? (r[c] || [])[l] : r[s];
      h && o_(e, h, c, l);
    }
  }
}
function l_(e, r) {
  for (var t = r || {}, a = Yt(), n = 0, i = 0; i < e.SheetNames.length; ++i) e.SheetNames[i] == t.sheet && (n = i);
  if (n == 0 && t.sheet && e.SheetNames[0] != t.sheet) throw new Error("Sheet not found: " + t.sheet);
  return le(a, t.biff == 4 ? 1033 : t.biff == 3 ? 521 : 9, i0(e, 16, t)), c_(a, e.Sheets[e.SheetNames[n]], n, t), le(a, 10), a.end();
}
function h_(e, r, t) {
  le(e, 49, nd({
    sz: 12,
    name: "Arial"
  }, t));
}
function u_(e, r, t) {
  r && [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(a) {
    for (var n = a[0]; n <= a[1]; ++n) r[n] != null && le(e, 1054, ld(n, r[n], t));
  });
}
function d_(e, r) {
  var t = Z(19);
  t.write_shift(4, 2151), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 1), t.write_shift(4, 0), le(e, 2151, t), t = Z(39), t.write_shift(4, 2152), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(2, 1), t.write_shift(4, 4), t.write_shift(2, 0), yc(We(r["!ref"] || "A1"), t), t.write_shift(4, 4), le(e, 2152, t);
}
function x_(e, r) {
  for (var t = 0; t < 16; ++t) le(e, 224, Tf({ numFmtId: 0, style: !0 }, 0, r));
  r.cellXfs.forEach(function(a) {
    le(e, 224, Tf(a, 0, r));
  });
}
function p_(e, r) {
  for (var t = 0; t < r["!links"].length; ++t) {
    var a = r["!links"][t];
    le(e, 440, Md(a)), a[1].Tooltip && le(e, 2048, Wd(a));
  }
  delete r["!links"];
}
function g_(e, r) {
  if (r) {
    var t = 0;
    r.forEach(function(a, n) {
      ++t <= 256 && a && le(e, 125, Gd(Xi(n, a), n));
    });
  }
}
function m_(e, r, t, a, n) {
  var i = 16 + da(n.cellXfs, r, n);
  if (r.v == null && !r.bf) {
    le(e, 513, ba(t, a, i));
    return;
  }
  if (r.bf) le(e, 6, Vm(r, t, a, n, i));
  else switch (r.t) {
    case "d":
    case "n":
      var s = r.t == "d" ? St(qe(r.v)) : r.v;
      le(e, 515, Ed(t, a, s, i));
      break;
    case "b":
    case "e":
      le(e, 517, _d(t, a, r.v, i, n, r.t));
      break;
    case "s":
    case "str":
      if (n.bookSST) {
        var f = d0(n.Strings, r.v, n.revStrings);
        le(e, 253, sd(t, a, f, i));
      } else le(e, 516, od(t, a, (r.v || "").slice(0, 255), i, n));
      break;
    default:
      le(e, 513, ba(t, a, i));
  }
}
function v_(e, r, t) {
  var a = Yt(), n = t.SheetNames[e], i = t.Sheets[n] || {}, s = (t || {}).Workbook || {}, f = (s.Sheets || [])[e] || {}, o = Array.isArray(i), c = r.biff == 8, l, h = "", u = [], d = We(i["!ref"] || "A1"), p = c ? 65536 : 16384;
  if (d.e.c > 255 || d.e.r >= p) {
    if (r.WTF) throw new Error("Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    d.e.c = Math.min(d.e.c, 255), d.e.r = Math.min(d.e.c, p - 1);
  }
  le(a, 2057, i0(t, 16, r)), le(a, 13, xr(1)), le(a, 12, xr(100)), le(a, 15, jt(!0)), le(a, 17, jt(!1)), le(a, 16, Aa(1e-3)), le(a, 95, jt(!0)), le(a, 42, jt(!1)), le(a, 43, jt(!1)), le(a, 130, xr(1)), le(a, 128, wd()), le(a, 131, jt(!1)), le(a, 132, jt(!1)), c && g_(a, i["!cols"]), le(a, 512, ud(d, r)), c && (i["!links"] = []);
  for (var x = d.s.r; x <= d.e.r; ++x) {
    h = xt(x);
    for (var g = d.s.c; g <= d.e.c; ++g) {
      x === d.s.r && (u[g] = nt(g)), l = u[g] + h;
      var w = o ? (i[x] || [])[g] : i[l];
      w && (m_(a, w, x, g, r), c && w.l && i["!links"].push([l, w.l]));
    }
  }
  var E = f.CodeName || f.name || n;
  return c && le(a, 574, td((s.Views || [])[0])), c && (i["!merges"] || []).length && le(a, 229, Nd(i["!merges"])), c && p_(a, i), le(a, 442, mc(E)), c && d_(a, i), le(
    a,
    10
    /* EOF */
  ), a.end();
}
function w_(e, r, t) {
  var a = Yt(), n = (e || {}).Workbook || {}, i = n.Sheets || [], s = (
    /*::((*/
    n.WBProps || {
      /*::CodeName:"ThisWorkbook"*/
    }
  ), f = t.biff == 8, o = t.biff == 5;
  if (le(a, 2057, i0(e, 5, t)), t.bookType == "xla" && le(
    a,
    135
    /* Addin */
  ), le(a, 225, f ? xr(1200) : null), le(a, 193, _1(2)), o && le(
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
  ), le(a, 92, $1("SheetJS", t)), le(a, 66, xr(f ? 1200 : 1252)), f && le(a, 353, xr(0)), f && le(
    a,
    448
    /* Excel9File */
  ), le(a, 317, Kd(e.SheetNames.length)), f && e.vbaraw && le(
    a,
    211
    /* ObProj */
  ), f && e.vbaraw) {
    var c = s.CodeName || "ThisWorkbook";
    le(a, 442, mc(c));
  }
  le(a, 156, xr(17)), le(a, 25, jt(!1)), le(a, 18, jt(!1)), le(a, 19, xr(0)), f && le(a, 431, jt(!1)), f && le(a, 444, xr(0)), le(a, 61, Q1()), le(a, 64, jt(!1)), le(a, 141, xr(0)), le(a, 34, jt(Zv(e) == "true")), le(a, 14, jt(!0)), f && le(a, 439, jt(!1)), le(a, 218, xr(0)), h_(a, e, t), u_(a, e.SSF, t), x_(a, t), f && le(a, 352, jt(!1));
  var l = a.end(), h = Yt();
  f && le(h, 140, $d()), f && t.Strings && i_(h, 252, X1(t.Strings)), le(
    h,
    10
    /* EOF */
  );
  var u = h.end(), d = Yt(), p = 0, x = 0;
  for (x = 0; x < e.SheetNames.length; ++x) p += (f ? 12 : 11) + (f ? 2 : 1) * e.SheetNames[x].length;
  var g = l.length + p + u.length;
  for (x = 0; x < e.SheetNames.length; ++x) {
    var w = i[x] || {};
    le(d, 133, j1({ pos: g, hs: w.Hidden || 0, dt: 0, name: e.SheetNames[x] }, t)), g += r[x].length;
  }
  var E = d.end();
  if (p != E.length) throw new Error("BS8 " + p + " != " + E.length);
  var v = [];
  return l.length && v.push(l), E.length && v.push(E), u.length && v.push(u), kt(v);
}
function __(e, r) {
  var t = r || {}, a = [];
  e && !e.SSF && (e.SSF = Qe(Ee)), e && e.SSF && (nn(), Wi(e.SSF), t.revssf = $i(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, v0(t), t.cellXfs = [], da(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {});
  for (var n = 0; n < e.SheetNames.length; ++n) a[a.length] = v_(n, t, e);
  return a.unshift(w_(e, a, t)), kt(a);
}
function ll(e, r) {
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
      return __(e, r);
    case 4:
    case 3:
    case 2:
      return l_(e, r);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function Uf(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var n = e.match(/<table/i);
  if (!n) throw new Error("Invalid HTML: could not find <table>");
  var i = e.match(/<\/table/i), s = n.index, f = i && i.index || e.length, o = nu(e.slice(s, f), /(:?<tr[^>]*>)/i, "<tr>"), c = -1, l = 0, h = 0, u = 0, d = { s: { r: 1e7, c: 1e7 }, e: { r: 0, c: 0 } }, p = [];
  for (s = 0; s < o.length; ++s) {
    var x = o[s].trim(), g = x.slice(0, 3).toLowerCase();
    if (g == "<tr") {
      if (++c, t.sheetRows && t.sheetRows <= c) {
        --c;
        break;
      }
      l = 0;
      continue;
    }
    if (!(g != "<td" && g != "<th")) {
      var w = x.split(/<\/t[dh]>/i);
      for (f = 0; f < w.length; ++f) {
        var E = w[f].trim();
        if (E.match(/<t[dh]/i)) {
          for (var v = E, N = 0; v.charAt(0) == "<" && (N = v.indexOf(">")) > -1; ) v = v.slice(N + 1);
          for (var S = 0; S < p.length; ++S) {
            var I = p[S];
            I.s.c == l && I.s.r < c && c <= I.e.r && (l = I.e.c + 1, S = -1);
          }
          var k = Te(E.slice(0, E.indexOf(">")));
          u = k.colspan ? +k.colspan : 1, ((h = +k.rowspan) > 1 || u > 1) && p.push({ s: { r: c, c: l }, e: { r: c + (h || 1) - 1, c: l + u - 1 } });
          var U = k.t || k["data-t"] || "";
          if (!v.length) {
            l += u;
            continue;
          }
          if (v = Do(v), d.s.r > c && (d.s.r = c), d.e.r < c && (d.e.r = c), d.s.c > l && (d.s.c = l), d.e.c < l && (d.e.c = l), !v.length) {
            l += u;
            continue;
          }
          var C = { t: "s", v };
          t.raw || !v.trim().length || U == "s" || (v === "TRUE" ? C = { t: "b", v: !0 } : v === "FALSE" ? C = { t: "b", v: !1 } : isNaN(Tr(v)) ? isNaN(qa(v).getDate()) || (C = { t: "d", v: qe(v) }, t.cellDates || (C = { t: "n", v: St(C.v) }), C.z = t.dateNF || Ee[14]) : C = { t: "n", v: Tr(v) }), t.dense ? (a[c] || (a[c] = []), a[c][l] = C) : a[Se({ r: c, c: l })] = C, l += u;
        }
      }
    }
  }
  return a["!ref"] = Fe(d), p.length && (a["!merges"] = p), a;
}
function y_(e, r, t, a) {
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
      var l = Se({ r: t, c: s }), h = a.dense ? (e[t] || [])[s] : e[l], u = h && h.v != null && (h.h || Gs(h.w || (Gr(h), h.w) || "")) || "", d = {};
      f > 1 && (d.rowspan = f), o > 1 && (d.colspan = o), a.editable ? u = '<span contenteditable="true">' + u + "</span>" : h && (d["data-t"] = h && h.t || "z", h.v != null && (d["data-v"] = h.v), h.z != null && (d["data-z"] = h.z), h.l && (h.l.Target || "#").charAt(0) != "#" && (u = '<a href="' + h.l.Target + '">' + u + "</a>")), d.id = (a.id || "sjs") + "-" + l, i.push(ce("td", u, d));
    }
  }
  var p = "<tr>";
  return p + i.join("") + "</tr>";
}
var E_ = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', S_ = "</body></html>";
function T_(e, r) {
  var t = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!t || t.length == 0) throw new Error("Invalid HTML: could not find <table>");
  if (t.length == 1) return ua(Uf(t[0], r), r);
  var a = y0();
  return t.forEach(function(n, i) {
    E0(a, Uf(n, r), "Sheet" + (i + 1));
  }), a;
}
function k_(e, r, t) {
  var a = [];
  return a.join("") + "<table" + (t && t.id ? ' id="' + t.id + '"' : "") + ">";
}
function hl(e, r) {
  var t = r || {}, a = t.header != null ? t.header : E_, n = t.footer != null ? t.footer : S_, i = [a], s = Kt(e["!ref"]);
  t.dense = Array.isArray(e), i.push(k_(e, s, t));
  for (var f = s.s.r; f <= s.e.r; ++f) i.push(y_(e, s, f, t));
  return i.push("</table>" + n), i.join("");
}
function ul(e, r, t) {
  var a = t || {}, n = 0, i = 0;
  if (a.origin != null)
    if (typeof a.origin == "number") n = a.origin;
    else {
      var s = typeof a.origin == "string" ? it(a.origin) : a.origin;
      n = s.r, i = s.c;
    }
  var f = r.getElementsByTagName("tr"), o = Math.min(a.sheetRows || 1e7, f.length), c = { s: { r: 0, c: 0 }, e: { r: n, c: i } };
  if (e["!ref"]) {
    var l = Kt(e["!ref"]);
    c.s.r = Math.min(c.s.r, l.s.r), c.s.c = Math.min(c.s.c, l.s.c), c.e.r = Math.max(c.e.r, l.e.r), c.e.c = Math.max(c.e.c, l.e.c), n == -1 && (c.e.r = n = l.e.r + 1);
  }
  var h = [], u = 0, d = e["!rows"] || (e["!rows"] = []), p = 0, x = 0, g = 0, w = 0, E = 0, v = 0;
  for (e["!cols"] || (e["!cols"] = []); p < f.length && x < o; ++p) {
    var N = f[p];
    if (Wf(N)) {
      if (a.display) continue;
      d[x] = { hidden: !0 };
    }
    var S = N.children;
    for (g = w = 0; g < S.length; ++g) {
      var I = S[g];
      if (!(a.display && Wf(I))) {
        var k = I.hasAttribute("data-v") ? I.getAttribute("data-v") : I.hasAttribute("v") ? I.getAttribute("v") : Do(I.innerHTML), U = I.getAttribute("data-z") || I.getAttribute("z");
        for (u = 0; u < h.length; ++u) {
          var C = h[u];
          C.s.c == w + i && C.s.r < x + n && x + n <= C.e.r && (w = C.e.c + 1 - i, u = -1);
        }
        v = +I.getAttribute("colspan") || 1, ((E = +I.getAttribute("rowspan") || 1) > 1 || v > 1) && h.push({ s: { r: x + n, c: w + i }, e: { r: x + n + (E || 1) - 1, c: w + i + (v || 1) - 1 } });
        var D = { t: "s", v: k }, M = I.getAttribute("data-t") || I.getAttribute("t") || "";
        k != null && (k.length == 0 ? D.t = M || "z" : a.raw || k.trim().length == 0 || M == "s" || (k === "TRUE" ? D = { t: "b", v: !0 } : k === "FALSE" ? D = { t: "b", v: !1 } : isNaN(Tr(k)) ? isNaN(qa(k).getDate()) || (D = { t: "d", v: qe(k) }, a.cellDates || (D = { t: "n", v: St(D.v) }), D.z = a.dateNF || Ee[14]) : D = { t: "n", v: Tr(k) })), D.z === void 0 && U != null && (D.z = U);
        var B = "", Y = I.getElementsByTagName("A");
        if (Y && Y.length) for (var he = 0; he < Y.length && !(Y[he].hasAttribute("href") && (B = Y[he].getAttribute("href"), B.charAt(0) != "#")); ++he) ;
        B && B.charAt(0) != "#" && (D.l = { Target: B }), a.dense ? (e[x + n] || (e[x + n] = []), e[x + n][w + i] = D) : e[Se({ c: w + i, r: x + n })] = D, c.e.c < w + i && (c.e.c = w + i), w += v;
      }
    }
    ++x;
  }
  return h.length && (e["!merges"] = (e["!merges"] || []).concat(h)), c.e.r = Math.max(c.e.r, x - 1 + n), e["!ref"] = Fe(c), x >= o && (e["!fullref"] = Fe((c.e.r = f.length - p + x - 1 + n, c))), e;
}
function dl(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  return ul(a, e, r);
}
function A_(e, r) {
  return ua(dl(e, r), r);
}
function Wf(e) {
  var r = "", t = F_(e);
  return t && (r = t(e).getPropertyValue("display")), r || (r = e.style && e.style.display), r === "none";
}
function F_(e) {
  return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function b_(e) {
  var r = e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(a, n) {
    return Array(parseInt(n, 10) + 1).join(" ");
  }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), t = Ue(r.replace(/<[^>]*>/g, ""));
  return [t];
}
var Hf = {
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
function xl(e, r) {
  var t = r || {}, a = Xs(e), n = [], i, s, f = { name: "" }, o = "", c = 0, l, h, u = {}, d = [], p = t.dense ? [] : {}, x, g, w = { value: "" }, E = "", v = 0, N = [], S = -1, I = -1, k = { s: { r: 1e6, c: 1e7 }, e: { r: 0, c: 0 } }, U = 0, C = {}, D = [], M = {}, B = 0, Y = 0, he = [], W = 1, ee = 1, ae = [], Re = { Names: [] }, H = {}, ye = ["", ""], ke = [], O = {}, L = "", R = 0, P = !1, Q = !1, fe = 0;
  for (Wn.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); x = Wn.exec(a); ) switch (x[3] = x[3].replace(/_.*$/, "")) {
    case "table":
    case "工作表":
      x[1] === "/" ? (k.e.c >= k.s.c && k.e.r >= k.s.r ? p["!ref"] = Fe(k) : p["!ref"] = "A1:A1", t.sheetRows > 0 && t.sheetRows <= k.e.r && (p["!fullref"] = p["!ref"], k.e.r = t.sheetRows - 1, p["!ref"] = Fe(k)), D.length && (p["!merges"] = D), he.length && (p["!rows"] = he), l.name = l.名称 || l.name, typeof JSON < "u" && JSON.stringify(l), d.push(l.name), u[l.name] = p, Q = !1) : x[0].charAt(x[0].length - 2) !== "/" && (l = Te(x[0], !1), S = I = -1, k.s.r = k.s.c = 1e7, k.e.r = k.e.c = 0, p = t.dense ? [] : {}, D = [], he = [], Q = !0);
      break;
    case "table-row-group":
      x[1] === "/" ? --U : ++U;
      break;
    case "table-row":
    case "行":
      if (x[1] === "/") {
        S += W, W = 1;
        break;
      }
      if (h = Te(x[0], !1), h.行号 ? S = h.行号 - 1 : S == -1 && (S = 0), W = +h["number-rows-repeated"] || 1, W < 10) for (fe = 0; fe < W; ++fe) U > 0 && (he[S + fe] = { level: U });
      I = -1;
      break;
    case "covered-table-cell":
      x[1] !== "/" && ++I, t.sheetStubs && (t.dense ? (p[S] || (p[S] = []), p[S][I] = { t: "z" }) : p[Se({ r: S, c: I })] = { t: "z" }), E = "", N = [];
      break;
    case "table-cell":
    case "数据":
      if (x[0].charAt(x[0].length - 2) === "/")
        ++I, w = Te(x[0], !1), ee = parseInt(w["number-columns-repeated"] || "1", 10), g = {
          t: "z",
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, w.formula && t.cellFormula != !1 && (g.f = Pf(Ue(w.formula))), (w.数据类型 || w["value-type"]) == "string" && (g.t = "s", g.v = Ue(w["string-value"] || ""), t.dense ? (p[S] || (p[S] = []), p[S][I] = g) : p[Se({ r: S, c: I })] = g), I += ee - 1;
      else if (x[1] !== "/") {
        ++I, E = "", v = 0, N = [], ee = 1;
        var oe = W ? S + W - 1 : S;
        if (I > k.e.c && (k.e.c = I), I < k.s.c && (k.s.c = I), S < k.s.r && (k.s.r = S), oe > k.e.r && (k.e.r = oe), w = Te(x[0], !1), ke = [], O = {}, g = {
          t: w.数据类型 || w["value-type"],
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, t.cellFormula)
          if (w.formula && (w.formula = Ue(w.formula)), w["number-matrix-columns-spanned"] && w["number-matrix-rows-spanned"] && (B = parseInt(w["number-matrix-rows-spanned"], 10) || 0, Y = parseInt(w["number-matrix-columns-spanned"], 10) || 0, M = { s: { r: S, c: I }, e: { r: S + B - 1, c: I + Y - 1 } }, g.F = Fe(M), ae.push([M, g.F])), w.formula) g.f = Pf(w.formula);
          else for (fe = 0; fe < ae.length; ++fe)
            S >= ae[fe][0].s.r && S <= ae[fe][0].e.r && I >= ae[fe][0].s.c && I <= ae[fe][0].e.c && (g.F = ae[fe][1]);
        switch ((w["number-columns-spanned"] || w["number-rows-spanned"]) && (B = parseInt(w["number-rows-spanned"], 10) || 0, Y = parseInt(w["number-columns-spanned"], 10) || 0, M = { s: { r: S, c: I }, e: { r: S + B - 1, c: I + Y - 1 } }, D.push(M)), w["number-columns-repeated"] && (ee = parseInt(w["number-columns-repeated"], 10)), g.t) {
          case "boolean":
            g.t = "b", g.v = Ze(w["boolean-value"]);
            break;
          case "float":
            g.t = "n", g.v = parseFloat(w.value);
            break;
          case "percentage":
            g.t = "n", g.v = parseFloat(w.value);
            break;
          case "currency":
            g.t = "n", g.v = parseFloat(w.value);
            break;
          case "date":
            g.t = "d", g.v = qe(w["date-value"]), t.cellDates || (g.t = "n", g.v = St(g.v)), g.z = "m/d/yy";
            break;
          case "time":
            g.t = "n", g.v = tu(w["time-value"]) / 86400, t.cellDates && (g.t = "d", g.v = Vi(g.v)), g.z = "HH:MM:SS";
            break;
          case "number":
            g.t = "n", g.v = parseFloat(w.数据数值);
            break;
          default:
            if (g.t === "string" || g.t === "text" || !g.t)
              g.t = "s", w["string-value"] != null && (E = Ue(w["string-value"]), N = []);
            else throw new Error("Unsupported value type " + g.t);
        }
      } else {
        if (P = !1, g.t === "s" && (g.v = E || "", N.length && (g.R = N), P = v == 0), H.Target && (g.l = H), ke.length > 0 && (g.c = ke, ke = []), E && t.cellText !== !1 && (g.w = E), P && (g.t = "z", delete g.v), (!P || t.sheetStubs) && !(t.sheetRows && t.sheetRows <= S))
          for (var ie = 0; ie < W; ++ie) {
            if (ee = parseInt(w["number-columns-repeated"] || "1", 10), t.dense)
              for (p[S + ie] || (p[S + ie] = []), p[S + ie][I] = ie == 0 ? g : Qe(g); --ee > 0; ) p[S + ie][I + ee] = Qe(g);
            else
              for (p[Se({ r: S + ie, c: I })] = g; --ee > 0; ) p[Se({ r: S + ie, c: I + ee })] = Qe(g);
            k.e.c <= I && (k.e.c = I);
          }
        ee = parseInt(w["number-columns-repeated"] || "1", 10), I += ee - 1, ee = 0, g = {
          /*:: t:"", v:null, z:null, w:"",c:[]*/
        }, E = "", N = [];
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
      if (x[1] === "/") {
        if ((i = n.pop())[0] !== x[3]) throw "Bad state: " + i;
      } else x[0].charAt(x[0].length - 2) !== "/" && n.push([x[3], !0]);
      break;
    case "annotation":
      if (x[1] === "/") {
        if ((i = n.pop())[0] !== x[3]) throw "Bad state: " + i;
        O.t = E, N.length && (O.R = N), O.a = L, ke.push(O);
      } else x[0].charAt(x[0].length - 2) !== "/" && n.push([x[3], !1]);
      L = "", R = 0, E = "", v = 0, N = [];
      break;
    case "creator":
      x[1] === "/" ? L = a.slice(R, x.index) : R = x.index + x[0].length;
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
      if (x[1] === "/") {
        if ((i = n.pop())[0] !== x[3]) throw "Bad state: " + i;
      } else x[0].charAt(x[0].length - 2) !== "/" && n.push([x[3], !1]);
      E = "", v = 0, N = [];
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
      if (x[1] === "/") {
        if (C[f.name] = o, (i = n.pop())[0] !== x[3]) throw "Bad state: " + i;
      } else x[0].charAt(x[0].length - 2) !== "/" && (o = "", f = Te(x[0], !1), n.push([x[3], !0]));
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
          s = Te(x[0], !1), o += Hf[x[3]][s.style === "long" ? 1 : 0];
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
          s = Te(x[0], !1), o += Hf[x[3]][s.style === "long" ? 1 : 0];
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
      if (x[0].slice(-2) === "/>") break;
      if (x[1] === "/") switch (n[n.length - 1][0]) {
        case "number-style":
        case "date-style":
        case "time-style":
          o += a.slice(c, x.index);
          break;
      }
      else c = x.index + x[0].length;
      break;
    case "named-range":
      s = Te(x[0], !1), ye = cs(s["cell-range-address"]);
      var re = { Name: s.name, Ref: ye[0] + "!" + ye[1] };
      Q && (re.Sheet = d.length), Re.Names.push(re);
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
      if (x[1] === "/" && (!w || !w["string-value"])) {
        var Ce = b_(a.slice(v, x.index));
        E = (E.length > 0 ? E + `
` : "") + Ce[0];
      } else
        Te(x[0], !1), v = x.index + x[0].length;
      break;
    case "s":
      break;
    case "database-range":
      if (x[1] === "/") break;
      try {
        ye = cs(Te(x[0])["target-range-address"]), u[ye[0]]["!autofilter"] = { ref: ye[1] };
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
      if (x[1] !== "/") {
        if (H = Te(x[0], !1), !H.href) break;
        H.Target = Ue(H.href), delete H.href, H.Target.charAt(0) == "#" && H.Target.indexOf(".") > -1 ? (ye = cs(H.Target.slice(1)), H.Target = "#" + ye[0] + "!" + ye[1]) : H.Target.match(/^\.\.[\\\/]/) && (H.Target = H.Target.slice(3));
      }
      break;
    case "table-protection":
      break;
    case "data-pilot-grand-total":
      break;
    case "office-document-common-attrs":
      break;
    default:
      switch (x[2]) {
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
          if (t.WTF) throw new Error(x);
      }
  }
  var b = {
    Sheets: u,
    SheetNames: d,
    Workbook: Re
  };
  return t.bookSheets && delete /*::(*/
  b.Sheets, b;
}
function $f(e, r) {
  r = r || {}, ur(e, "META-INF/manifest.xml") && t1(mt(e, "META-INF/manifest.xml"), r);
  var t = tr(e, "content.xml");
  if (!t) throw new Error("Missing content.xml in ODS / UOF file");
  var a = xl(Ge(t), r);
  return ur(e, "meta.xml") && (a.Props = nc(mt(e, "meta.xml"))), a;
}
function Vf(e, r) {
  return xl(e, r);
}
var C_ = /* @__PURE__ */ function() {
  var e = [
    "<office:master-styles>",
    '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
    "<style:header/>",
    '<style:header-left style:display="false"/>',
    "<style:footer/>",
    '<style:footer-left style:display="false"/>',
    "</style:master-page>",
    "</office:master-styles>"
  ].join(""), r = "<office:document-styles " + Un({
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
    return pt + r;
  };
}(), zf = /* @__PURE__ */ function() {
  var e = function(i) {
    return je(i).replace(/  +/g, function(s) {
      return '<text:s text:c="' + s.length + '"/>';
    }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
  }, r = `          <table:table-cell />
`, t = `          <table:covered-table-cell/>
`, a = function(i, s, f) {
    var o = [];
    o.push('      <table:table table:name="' + je(s.SheetNames[f]) + `" table:style-name="ta1">
`);
    var c = 0, l = 0, h = Kt(i["!ref"] || "A1"), u = i["!merges"] || [], d = 0, p = Array.isArray(i);
    if (i["!cols"])
      for (l = 0; l <= h.e.c; ++l) o.push("        <table:table-column" + (i["!cols"][l] ? ' table:style-name="co' + i["!cols"][l].ods + '"' : "") + `></table:table-column>
`);
    var x = "", g = i["!rows"] || [];
    for (c = 0; c < h.s.r; ++c)
      x = g[c] ? ' table:style-name="ro' + g[c].ods + '"' : "", o.push("        <table:table-row" + x + `></table:table-row>
`);
    for (; c <= h.e.r; ++c) {
      for (x = g[c] ? ' table:style-name="ro' + g[c].ods + '"' : "", o.push("        <table:table-row" + x + `>
`), l = 0; l < h.s.c; ++l) o.push(r);
      for (; l <= h.e.c; ++l) {
        var w = !1, E = {}, v = "";
        for (d = 0; d != u.length; ++d)
          if (!(u[d].s.c > l) && !(u[d].s.r > c) && !(u[d].e.c < l) && !(u[d].e.r < c)) {
            (u[d].s.c != l || u[d].s.r != c) && (w = !0), E["table:number-columns-spanned"] = u[d].e.c - u[d].s.c + 1, E["table:number-rows-spanned"] = u[d].e.r - u[d].s.r + 1;
            break;
          }
        if (w) {
          o.push(t);
          continue;
        }
        var N = Se({ r: c, c: l }), S = p ? (i[c] || [])[l] : i[N];
        if (S && S.f && (E["table:formula"] = je(Km(S.f)), S.F && S.F.slice(0, N.length) == N)) {
          var I = Kt(S.F);
          E["table:number-matrix-columns-spanned"] = I.e.c - I.s.c + 1, E["table:number-matrix-rows-spanned"] = I.e.r - I.s.r + 1;
        }
        if (!S) {
          o.push(r);
          continue;
        }
        switch (S.t) {
          case "b":
            v = S.v ? "TRUE" : "FALSE", E["office:value-type"] = "boolean", E["office:boolean-value"] = S.v ? "true" : "false";
            break;
          case "n":
            v = S.w || String(S.v || 0), E["office:value-type"] = "float", E["office:value"] = S.v || 0;
            break;
          case "s":
          case "str":
            v = S.v == null ? "" : S.v, E["office:value-type"] = "string";
            break;
          case "d":
            v = S.w || qe(S.v).toISOString(), E["office:value-type"] = "date", E["office:date-value"] = qe(S.v).toISOString(), E["table:style-name"] = "ce1";
            break;
          default:
            o.push(r);
            continue;
        }
        var k = e(v);
        if (S.l && S.l.Target) {
          var U = S.l.Target;
          U = U.charAt(0) == "#" ? "#" + Jm(U.slice(1)) : U, U.charAt(0) != "#" && !U.match(/^\w+:/) && (U = "../" + U), k = ce("text:a", k, { "xlink:href": U.replace(/&/g, "&amp;") });
        }
        o.push("          " + ce("table:table-cell", ce("text:p", k, {}), E) + `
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
          var h = c["!cols"][l];
          if (h.width == null && h.wpx == null && h.wch == null) continue;
          sa(h), h.ods = f;
          var u = c["!cols"][l].wpx + "px";
          i.push('  <style:style style:name="co' + f + `" style:family="table-column">
`), i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + u + `"/>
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
          var h = c["!rows"][l].hpx + "px";
          i.push('  <style:style style:name="ro' + o + `" style:family="table-row">
`), i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + h + `"/>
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
    var o = [pt], c = Un({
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
    }), l = Un({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
    });
    f.bookType == "fods" ? (o.push("<office:document" + c + l + `>
`), o.push(ac().replace(/office:document-meta/g, "office:meta"))) : o.push("<office:document-content" + c + `>
`), n(o, s), o.push(`  <office:body>
`), o.push(`    <office:spreadsheet>
`);
    for (var h = 0; h != s.SheetNames.length; ++h) o.push(a(s.Sheets[s.SheetNames[h]], s, h));
    return o.push(`    </office:spreadsheet>
`), o.push(`  </office:body>
`), f.bookType == "fods" ? o.push("</office:document>") : o.push("</office:document-content>"), o.join("");
  };
}();
function pl(e, r) {
  if (r.bookType == "fods") return zf(e, r);
  var t = Vs(), a = "", n = [], i = [];
  return a = "mimetype", be(t, a, "application/vnd.oasis.opendocument.spreadsheet"), a = "content.xml", be(t, a, zf(e, r)), n.push([a, "text/xml"]), i.push([a, "ContentFile"]), a = "styles.xml", be(t, a, C_()), n.push([a, "text/xml"]), i.push([a, "StylesFile"]), a = "meta.xml", be(t, a, pt + ac(
    /*::wb, opts*/
  )), n.push([a, "text/xml"]), i.push([a, "MetadataFile"]), a = "manifest.rdf", be(t, a, n1(
    i
    /*, opts*/
  )), n.push([a, "application/rdf+xml"]), a = "META-INF/manifest.xml", be(t, a, r1(
    n
    /*, opts*/
  )), t;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function Ca(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Ns(e) {
  return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : Ge(ha(e));
}
function O_(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : er(Nr(e));
}
function I_(e, r) {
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
function jf(e) {
  return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function N_(e, r) {
  for (var t = (e[r + 15] & 127) << 7 | e[r + 14] >> 1, a = e[r + 14] & 1, n = r + 13; n >= r; --n)
    a = a * 256 + e[n];
  return (e[r + 15] & 128 ? -a : a) * Math.pow(10, t - 6176);
}
function B_(e, r, t) {
  var a = Math.floor(t == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(t))) + 6176 - 20, n = t / Math.pow(10, a - 6176);
  e[r + 15] |= a >> 7, e[r + 14] |= (a & 127) << 1;
  for (var i = 0; n >= 1; ++i, n /= 256)
    e[r + i] = n & 255;
  e[r + 15] |= t >= 0 ? 0 : 128;
}
function Xn(e, r) {
  var t = r ? r[0] : 0, a = e[t] & 127;
  e:
    if (e[t++] >= 128 && (a |= (e[t] & 127) << 7, e[t++] < 128 || (a |= (e[t] & 127) << 14, e[t++] < 128) || (a |= (e[t] & 127) << 21, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 28), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 35), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 42), ++t, e[t++] < 128)))
      break e;
  return r && (r[0] = t), a;
}
function Ve(e) {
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
function ot(e) {
  var r = 0, t = e[r] & 127;
  e:
    if (e[r++] >= 128) {
      if (t |= (e[r] & 127) << 7, e[r++] < 128 || (t |= (e[r] & 127) << 14, e[r++] < 128) || (t |= (e[r] & 127) << 21, e[r++] < 128))
        break e;
      t |= (e[r] & 127) << 28;
    }
  return t;
}
function $e(e) {
  for (var r = [], t = [0]; t[0] < e.length; ) {
    var a = t[0], n = Xn(e, t), i = n & 7;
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
        s = Xn(e, t), f = e.slice(t[0], t[0] + s), t[0] += s;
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
function Ft(e) {
  var r = [];
  return e.forEach(function(t, a) {
    t.forEach(function(n) {
      n.data && (r.push(Ve(a * 8 + n.type)), n.type == 2 && r.push(Ve(n.data.length)), r.push(n.data));
    });
  }), oa(r);
}
function g0(e, r) {
  return (e == null ? void 0 : e.map(function(t) {
    return r(t.data);
  })) || [];
}
function cr(e) {
  for (var r, t = [], a = [0]; a[0] < e.length; ) {
    var n = Xn(e, a), i = $e(e.slice(a[0], a[0] + n));
    a[0] += n;
    var s = {
      id: ot(i[1][0].data),
      messages: []
    };
    i[2].forEach(function(f) {
      var o = $e(f.data), c = ot(o[3][0].data);
      s.messages.push({
        meta: o,
        data: e.slice(a[0], a[0] + c)
      }), a[0] += c;
    }), (r = i[3]) != null && r[0] && (s.merge = ot(i[3][0].data) >>> 0 > 0), t.push(s);
  }
  return t;
}
function Ma(e) {
  var r = [];
  return e.forEach(function(t) {
    var a = [];
    a[1] = [{ data: Ve(t.id), type: 0 }], a[2] = [], t.merge != null && (a[3] = [{ data: Ve(+!!t.merge), type: 0 }]);
    var n = [];
    t.messages.forEach(function(s) {
      n.push(s.data), s.meta[3] = [{ type: 0, data: Ve(s.data.length) }], a[2].push({ data: Ft(s.meta), type: 2 });
    });
    var i = Ft(a);
    r.push(Ve(i.length)), r.push(i), n.forEach(function(s) {
      return r.push(s);
    });
  }), oa(r);
}
function D_(e, r) {
  if (e != 0)
    throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var t = [0], a = Xn(r, t), n = []; t[0] < r.length; ) {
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
    t += 3, r.push(D_(a, e.slice(t, t + n))), t += n;
  }
  if (t !== e.length)
    throw new Error("data is not a valid framed stream!");
  return oa(r);
}
function Ua(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = Math.min(e.length - t, 268435455), n = new Uint8Array(4);
    r.push(n);
    var i = Ve(a), s = i.length;
    r.push(i), a <= 60 ? (s++, r.push(new Uint8Array([a - 1 << 2]))) : a <= 256 ? (s += 2, r.push(new Uint8Array([240, a - 1 & 255]))) : a <= 65536 ? (s += 3, r.push(new Uint8Array([244, a - 1 & 255, a - 1 >> 8 & 255]))) : a <= 16777216 ? (s += 4, r.push(new Uint8Array([248, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255]))) : a <= 4294967296 && (s += 5, r.push(new Uint8Array([252, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255, a - 1 >>> 24 & 255]))), r.push(e.slice(t, t + a)), s += a, n[0] = 0, n[1] = s & 255, n[2] = s >> 8 & 255, n[3] = s >> 16 & 255, t += a;
  }
  return oa(r);
}
function R_(e, r, t, a) {
  var n = Ca(e), i = n.getUint32(4, !0), s = (a > 1 ? 12 : 8) + jf(i & (a > 1 ? 3470 : 398)) * 4, f = -1, o = -1, c = NaN, l = new Date(2001, 0, 1);
  i & 512 && (f = n.getUint32(s, !0), s += 4), s += jf(i & (a > 1 ? 12288 : 4096)) * 4, i & 16 && (o = n.getUint32(s, !0), s += 4), i & 32 && (c = n.getFloat64(s, !0), s += 8), i & 64 && (l.setTime(l.getTime() + n.getFloat64(s, !0) * 1e3), s += 8);
  var h;
  switch (e[2]) {
    case 0:
      break;
    case 2:
      h = { t: "n", v: c };
      break;
    case 3:
      h = { t: "s", v: r[o] };
      break;
    case 5:
      h = { t: "d", v: l };
      break;
    case 6:
      h = { t: "b", v: c > 0 };
      break;
    case 7:
      h = { t: "n", v: c / 86400 };
      break;
    case 8:
      h = { t: "e", v: 0 };
      break;
    case 9:
      if (f > -1)
        h = { t: "s", v: t[f] };
      else if (o > -1)
        h = { t: "s", v: r[o] };
      else if (!isNaN(c))
        h = { t: "n", v: c };
      else
        throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
  }
  return h;
}
function P_(e, r, t) {
  var a = Ca(e), n = a.getUint32(8, !0), i = 12, s = -1, f = -1, o = NaN, c = NaN, l = new Date(2001, 0, 1);
  n & 1 && (o = N_(e, i), i += 16), n & 2 && (c = a.getFloat64(i, !0), i += 8), n & 4 && (l.setTime(l.getTime() + a.getFloat64(i, !0) * 1e3), i += 8), n & 8 && (f = a.getUint32(i, !0), i += 4), n & 16 && (s = a.getUint32(i, !0), i += 4);
  var h;
  switch (e[1]) {
    case 0:
      break;
    case 2:
      h = { t: "n", v: o };
      break;
    case 3:
      h = { t: "s", v: r[f] };
      break;
    case 5:
      h = { t: "d", v: l };
      break;
    case 6:
      h = { t: "b", v: c > 0 };
      break;
    case 7:
      h = { t: "n", v: c / 86400 };
      break;
    case 8:
      h = { t: "e", v: 0 };
      break;
    case 9:
      if (s > -1)
        h = { t: "s", v: t[s] };
      else
        throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
      break;
    case 10:
      h = { t: "n", v: o };
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
  }
  return h;
}
function hs(e, r) {
  var t = new Uint8Array(32), a = Ca(t), n = 12, i = 0;
  switch (t[0] = 5, e.t) {
    case "n":
      t[1] = 2, B_(t, n, e.v), i |= 1, n += 16;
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
function us(e, r) {
  var t = new Uint8Array(32), a = Ca(t), n = 12, i = 0;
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
function L_(e, r, t) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return R_(e, r, t, e[0]);
    case 5:
      return P_(e, r, t);
    default:
      throw new Error("Unsupported payload version ".concat(e[0]));
  }
}
function Dt(e) {
  var r = $e(e);
  return Xn(r[1][0].data);
}
function Gf(e, r) {
  var t = $e(r.data), a = ot(t[1][0].data), n = t[3], i = [];
  return (n || []).forEach(function(s) {
    var f = $e(s.data), o = ot(f[1][0].data) >>> 0;
    switch (a) {
      case 1:
        i[o] = Ns(f[3][0].data);
        break;
      case 8:
        {
          var c = e[Dt(f[9][0].data)][0], l = $e(c.data), h = e[Dt(l[1][0].data)][0], u = ot(h.meta[1][0].data);
          if (u != 2001)
            throw new Error("2000 unexpected reference to ".concat(u));
          var d = $e(h.data);
          i[o] = d[3].map(function(p) {
            return Ns(p.data);
          }).join("");
        }
        break;
    }
  }), i;
}
function M_(e, r) {
  var t, a, n, i, s, f, o, c, l, h, u, d, p, x, g = $e(e), w = ot(g[1][0].data) >>> 0, E = ot(g[2][0].data) >>> 0, v = ((a = (t = g[8]) == null ? void 0 : t[0]) == null ? void 0 : a.data) && ot(g[8][0].data) > 0 || !1, N, S;
  if ((i = (n = g[7]) == null ? void 0 : n[0]) != null && i.data && r != 0)
    N = (f = (s = g[7]) == null ? void 0 : s[0]) == null ? void 0 : f.data, S = (c = (o = g[6]) == null ? void 0 : o[0]) == null ? void 0 : c.data;
  else if ((h = (l = g[4]) == null ? void 0 : l[0]) != null && h.data && r != 1)
    N = (d = (u = g[4]) == null ? void 0 : u[0]) == null ? void 0 : d.data, S = (x = (p = g[3]) == null ? void 0 : p[0]) == null ? void 0 : x.data;
  else
    throw "NUMBERS Tile missing ".concat(r, " cell storage");
  for (var I = v ? 4 : 1, k = Ca(N), U = [], C = 0; C < N.length / 2; ++C) {
    var D = k.getUint16(C * 2, !0);
    D < 65535 && U.push([C, D]);
  }
  if (U.length != E)
    throw "Expected ".concat(E, " cells, found ").concat(U.length);
  var M = [];
  for (C = 0; C < U.length - 1; ++C)
    M[U[C][0]] = S.subarray(U[C][1] * I, U[C + 1][1] * I);
  return U.length >= 1 && (M[U[U.length - 1][0]] = S.subarray(U[U.length - 1][1] * I)), { R: w, cells: M };
}
function U_(e, r) {
  var t, a = $e(r.data), n = (t = a == null ? void 0 : a[7]) != null && t[0] ? ot(a[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, i = g0(a[5], function(s) {
    return M_(s, n);
  });
  return {
    nrows: ot(a[4][0].data) >>> 0,
    data: i.reduce(function(s, f) {
      return s[f.R] || (s[f.R] = []), f.cells.forEach(function(o, c) {
        if (s[f.R][c])
          throw new Error("Duplicate cell r=".concat(f.R, " c=").concat(c));
        s[f.R][c] = o;
      }), s;
    }, [])
  };
}
function W_(e, r, t) {
  var a, n = $e(r.data), i = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
  if (i.e.r = (ot(n[6][0].data) >>> 0) - 1, i.e.r < 0)
    throw new Error("Invalid row varint ".concat(n[6][0].data));
  if (i.e.c = (ot(n[7][0].data) >>> 0) - 1, i.e.c < 0)
    throw new Error("Invalid col varint ".concat(n[7][0].data));
  t["!ref"] = Fe(i);
  var s = $e(n[4][0].data), f = Gf(e, e[Dt(s[4][0].data)][0]), o = (a = s[17]) != null && a[0] ? Gf(e, e[Dt(s[17][0].data)][0]) : [], c = $e(s[3][0].data), l = 0;
  c[1].forEach(function(h) {
    var u = $e(h.data), d = e[Dt(u[2][0].data)][0], p = ot(d.meta[1][0].data);
    if (p != 6002)
      throw new Error("6001 unexpected reference to ".concat(p));
    var x = U_(e, d);
    x.data.forEach(function(g, w) {
      g.forEach(function(E, v) {
        var N = Se({ r: l + w, c: v }), S = L_(E, f, o);
        S && (t[N] = S);
      });
    }), l += x.nrows;
  });
}
function H_(e, r) {
  var t = $e(r.data), a = { "!ref": "A1" }, n = e[Dt(t[2][0].data)], i = ot(n[0].meta[1][0].data);
  if (i != 6001)
    throw new Error("6000 unexpected reference to ".concat(i));
  return W_(e, n[0], a), a;
}
function $_(e, r) {
  var t, a = $e(r.data), n = {
    name: (t = a[1]) != null && t[0] ? Ns(a[1][0].data) : "",
    sheets: []
  }, i = g0(a[2], Dt);
  return i.forEach(function(s) {
    e[s].forEach(function(f) {
      var o = ot(f.meta[1][0].data);
      o == 6e3 && n.sheets.push(H_(e, f));
    });
  }), n;
}
function V_(e, r) {
  var t = y0(), a = $e(r.data), n = g0(a[1], Dt);
  if (n.forEach(function(i) {
    e[i].forEach(function(s) {
      var f = ot(s.meta[1][0].data);
      if (f == 2) {
        var o = $_(e, s);
        o.sheets.forEach(function(c, l) {
          E0(t, c, l == 0 ? o.name : o.name + "_" + l, !0);
        });
      }
    });
  }), t.SheetNames.length == 0)
    throw new Error("Empty NUMBERS file");
  return t;
}
function ds(e) {
  var r, t, a, n, i = {}, s = [];
  if (e.FullPaths.forEach(function(o) {
    if (o.match(/\.iwpv2/))
      throw new Error("Unsupported password protection");
  }), e.FileIndex.forEach(function(o) {
    if (o.name.match(/\.iwa$/)) {
      var c;
      try {
        c = lr(o.content);
      } catch (h) {
        return console.log("?? " + o.content.length + " " + (h.message || h));
      }
      var l;
      try {
        l = cr(c);
      } catch (h) {
        return console.log("## " + (h.message || h));
      }
      l.forEach(function(h) {
        i[h.id] = h.messages, s.push(h.id);
      });
    }
  }), !s.length)
    throw new Error("File has no messages");
  var f = ((n = (a = (t = (r = i == null ? void 0 : i[1]) == null ? void 0 : r[0]) == null ? void 0 : t.meta) == null ? void 0 : a[1]) == null ? void 0 : n[0].data) && ot(i[1][0].meta[1][0].data) == 1 && i[1][0];
  if (f || s.forEach(function(o) {
    i[o].forEach(function(c) {
      var l = ot(c.meta[1][0].data) >>> 0;
      if (l == 1)
        if (!f)
          f = c;
        else
          throw new Error("Document has multiple roots");
    });
  }), !f)
    throw new Error("Cannot find Document root");
  return V_(i, f);
}
function z_(e, r, t) {
  var a, n, i, s;
  if (!((a = e[6]) != null && a[0]) || !((n = e[7]) != null && n[0]))
    throw "Mutation only works on post-BNC storages!";
  var f = ((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) && ot(e[8][0].data) > 0 || !1;
  if (f)
    throw "Math only works with normal offsets";
  for (var o = 0, c = Ca(e[7][0].data), l = 0, h = [], u = Ca(e[4][0].data), d = 0, p = [], x = 0; x < r.length; ++x) {
    if (r[x] == null) {
      c.setUint16(x * 2, 65535, !0), u.setUint16(x * 2, 65535);
      continue;
    }
    c.setUint16(x * 2, l, !0), u.setUint16(x * 2, d, !0);
    var g, w;
    switch (typeof r[x]) {
      case "string":
        g = hs({ t: "s", v: r[x] }, t), w = us({ t: "s", v: r[x] }, t);
        break;
      case "number":
        g = hs({ t: "n", v: r[x] }, t), w = us({ t: "n", v: r[x] }, t);
        break;
      case "boolean":
        g = hs({ t: "b", v: r[x] }, t), w = us({ t: "b", v: r[x] }, t);
        break;
      default:
        throw new Error("Unsupported value " + r[x]);
    }
    h.push(g), l += g.length, p.push(w), d += w.length, ++o;
  }
  for (e[2][0].data = Ve(o); x < e[7][0].data.length / 2; ++x)
    c.setUint16(x * 2, 65535, !0), u.setUint16(x * 2, 65535, !0);
  return e[6][0].data = oa(h), e[3][0].data = oa(p), o;
}
function j_(e, r) {
  if (!r || !r.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var t = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
  var a = Kt(t["!ref"]);
  a.s.r = a.s.c = 0;
  var n = !1;
  a.e.c > 9 && (n = !0, a.e.c = 9), a.e.r > 49 && (n = !0, a.e.r = 49), n && console.error("The Numbers writer is currently limited to ".concat(Fe(a)));
  var i = Ri(t, { range: a, header: 1 }), s = ["~Sh33tJ5~"];
  i.forEach(function(L) {
    return L.forEach(function(R) {
      typeof R == "string" && s.push(R);
    });
  });
  var f = {}, o = [], c = we.read(r.numbers, { type: "base64" });
  c.FileIndex.map(function(L, R) {
    return [L, c.FullPaths[R]];
  }).forEach(function(L) {
    var R = L[0], P = L[1];
    if (R.type == 2 && R.name.match(/\.iwa/)) {
      var Q = R.content, fe = lr(Q), oe = cr(fe);
      oe.forEach(function(ie) {
        o.push(ie.id), f[ie.id] = { deps: [], location: P, type: ot(ie.messages[0].meta[1][0].data) };
      });
    }
  }), o.sort(function(L, R) {
    return L - R;
  });
  var l = o.filter(function(L) {
    return L > 1;
  }).map(function(L) {
    return [L, Ve(L)];
  });
  c.FileIndex.map(function(L, R) {
    return [L, c.FullPaths[R]];
  }).forEach(function(L) {
    var R = L[0];
    if (L[1], !!R.name.match(/\.iwa/)) {
      var P = cr(lr(R.content));
      P.forEach(function(Q) {
        Q.messages.forEach(function(fe) {
          l.forEach(function(oe) {
            Q.messages.some(function(ie) {
              return ot(ie.meta[1][0].data) != 11006 && I_(ie.data, oe[1]);
            }) && f[oe[0]].deps.push(Q.id);
          });
        });
      });
    }
  });
  for (var h = we.find(c, f[1].location), u = cr(lr(h.content)), d, p = 0; p < u.length; ++p) {
    var x = u[p];
    x.id == 1 && (d = x);
  }
  var g = Dt($e(d.messages[0].data)[1][0].data);
  for (h = we.find(c, f[g].location), u = cr(lr(h.content)), p = 0; p < u.length; ++p)
    x = u[p], x.id == g && (d = x);
  for (g = Dt($e(d.messages[0].data)[2][0].data), h = we.find(c, f[g].location), u = cr(lr(h.content)), p = 0; p < u.length; ++p)
    x = u[p], x.id == g && (d = x);
  for (g = Dt($e(d.messages[0].data)[2][0].data), h = we.find(c, f[g].location), u = cr(lr(h.content)), p = 0; p < u.length; ++p)
    x = u[p], x.id == g && (d = x);
  var w = $e(d.messages[0].data);
  {
    w[6][0].data = Ve(a.e.r + 1), w[7][0].data = Ve(a.e.c + 1);
    var E = Dt(w[46][0].data), v = we.find(c, f[E].location), N = cr(lr(v.content));
    {
      for (var S = 0; S < N.length && N[S].id != E; ++S)
        ;
      if (N[S].id != E)
        throw "Bad ColumnRowUIDMapArchive";
      var I = $e(N[S].messages[0].data);
      I[1] = [], I[2] = [], I[3] = [];
      for (var k = 0; k <= a.e.c; ++k) {
        var U = [];
        U[1] = U[2] = [{ type: 0, data: Ve(k + 420690) }], I[1].push({ type: 2, data: Ft(U) }), I[2].push({ type: 0, data: Ve(k) }), I[3].push({ type: 0, data: Ve(k) });
      }
      I[4] = [], I[5] = [], I[6] = [];
      for (var C = 0; C <= a.e.r; ++C)
        U = [], U[1] = U[2] = [{ type: 0, data: Ve(C + 726270) }], I[4].push({ type: 2, data: Ft(U) }), I[5].push({ type: 0, data: Ve(C) }), I[6].push({ type: 0, data: Ve(C) });
      N[S].messages[0].data = Ft(I);
    }
    v.content = Ua(Ma(N)), v.size = v.content.length, delete w[46];
    var D = $e(w[4][0].data);
    {
      D[7][0].data = Ve(a.e.r + 1);
      var M = $e(D[1][0].data), B = Dt(M[2][0].data);
      v = we.find(c, f[B].location), N = cr(lr(v.content));
      {
        if (N[0].id != B)
          throw "Bad HeaderStorageBucket";
        var Y = $e(N[0].messages[0].data);
        for (C = 0; C < i.length; ++C) {
          var he = $e(Y[2][0].data);
          he[1][0].data = Ve(C), he[4][0].data = Ve(i[C].length), Y[2][C] = { type: Y[2][0].type, data: Ft(he) };
        }
        N[0].messages[0].data = Ft(Y);
      }
      v.content = Ua(Ma(N)), v.size = v.content.length;
      var W = Dt(D[2][0].data);
      v = we.find(c, f[W].location), N = cr(lr(v.content));
      {
        if (N[0].id != W)
          throw "Bad HeaderStorageBucket";
        for (Y = $e(N[0].messages[0].data), k = 0; k <= a.e.c; ++k)
          he = $e(Y[2][0].data), he[1][0].data = Ve(k), he[4][0].data = Ve(a.e.r + 1), Y[2][k] = { type: Y[2][0].type, data: Ft(he) };
        N[0].messages[0].data = Ft(Y);
      }
      v.content = Ua(Ma(N)), v.size = v.content.length;
      var ee = Dt(D[4][0].data);
      (function() {
        for (var L = we.find(c, f[ee].location), R = cr(lr(L.content)), P, Q = 0; Q < R.length; ++Q) {
          var fe = R[Q];
          fe.id == ee && (P = fe);
        }
        var oe = $e(P.messages[0].data);
        {
          oe[3] = [];
          var ie = [];
          s.forEach(function(b, Je) {
            ie[1] = [{ type: 0, data: Ve(Je) }], ie[2] = [{ type: 0, data: Ve(1) }], ie[3] = [{ type: 2, data: O_(b) }], oe[3].push({ type: 2, data: Ft(ie) });
          });
        }
        P.messages[0].data = Ft(oe);
        var re = Ma(R), Ce = Ua(re);
        L.content = Ce, L.size = L.content.length;
      })();
      var ae = $e(D[3][0].data);
      {
        var Re = ae[1][0];
        delete ae[2];
        var H = $e(Re.data);
        {
          var ye = Dt(H[2][0].data);
          (function() {
            for (var L = we.find(c, f[ye].location), R = cr(lr(L.content)), P, Q = 0; Q < R.length; ++Q) {
              var fe = R[Q];
              fe.id == ye && (P = fe);
            }
            var oe = $e(P.messages[0].data);
            {
              delete oe[6], delete ae[7];
              var ie = new Uint8Array(oe[5][0].data);
              oe[5] = [];
              for (var re = 0, Ce = 0; Ce <= a.e.r; ++Ce) {
                var b = $e(ie);
                re += z_(b, i[Ce], s), b[1][0].data = Ve(Ce), oe[5].push({ data: Ft(b), type: 2 });
              }
              oe[1] = [{ type: 0, data: Ve(a.e.c + 1) }], oe[2] = [{ type: 0, data: Ve(a.e.r + 1) }], oe[3] = [{ type: 0, data: Ve(re) }], oe[4] = [{ type: 0, data: Ve(a.e.r + 1) }];
            }
            P.messages[0].data = Ft(oe);
            var Je = Ma(R), Pe = Ua(Je);
            L.content = Pe, L.size = L.content.length;
          })();
        }
        Re.data = Ft(H);
      }
      D[3][0].data = Ft(ae);
    }
    w[4][0].data = Ft(D);
  }
  d.messages[0].data = Ft(w);
  var ke = Ma(u), O = Ua(ke);
  return h.content = O, h.size = h.content.length, c;
}
function gl(e) {
  return function(t) {
    for (var a = 0; a != e.length; ++a) {
      var n = e[a];
      t[n[0]] === void 0 && (t[n[0]] = n[1]), n[2] === "n" && (t[n[0]] = Number(t[n[0]]));
    }
  };
}
function m0(e) {
  gl([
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
function v0(e) {
  gl([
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
function G_(e) {
  return Be.WS.indexOf(e) > -1 ? "sheet" : e == Be.CS ? "chart" : e == Be.DS ? "dialog" : e == Be.MS ? "macro" : e && e.length ? e : "sheet";
}
function X_(e, r) {
  if (!e) return 0;
  try {
    e = r.map(function(a) {
      return a.id || (a.id = a.strRelID), [a.name, e["!id"][a.id].Target, G_(e["!id"][a.id].Type)];
    });
  } catch {
    return null;
  }
  return !e || e.length === 0 ? null : e;
}
function Y_(e, r, t, a, n, i, s, f, o, c, l, h) {
  try {
    i[a] = Cn(tr(e, t, !0), r);
    var u = mt(e, r), d;
    switch (f) {
      case "sheet":
        d = gw(u, r, n, o, i[a], c, l, h);
        break;
      case "chart":
        if (d = mw(u, r, n, o, i[a], c, l, h), !d || !d["!drawel"]) break;
        var p = Tn(d["!drawel"].Target, r), x = Hn(p), g = ag(tr(e, p, !0), Cn(tr(e, x, !0), p)), w = Tn(g, p), E = Hn(w);
        d = zv(tr(e, w, !0), w, o, Cn(tr(e, E, !0), w), c, d);
        break;
      case "macro":
        d = vw(u, r, n, o, i[a], c, l, h);
        break;
      case "dialog":
        d = ww(u, r, n, o, i[a], c, l, h);
        break;
      default:
        throw new Error("Unrecognized sheet type " + f);
    }
    s[a] = d;
    var v = [];
    i && i[a] && ct(i[a]).forEach(function(N) {
      var S = "";
      if (i[a][N].Type == Be.CMNT) {
        S = Tn(i[a][N].Target, r);
        var I = Sw(mt(e, S, !0), S, o);
        if (!I || !I.length) return;
        If(d, I, !1);
      }
      i[a][N].Type == Be.TCMNT && (S = Tn(i[a][N].Target, r), v = v.concat(ig(mt(e, S, !0), o)));
    }), v && v.length && If(d, v, !0, o.people || []);
  } catch (N) {
    if (o.WTF) throw N;
  }
}
function fr(e) {
  return e.charAt(0) == "/" ? e.slice(1) : e;
}
function K_(e, r) {
  if (nn(), r = r || {}, m0(r), ur(e, "META-INF/manifest.xml") || ur(e, "objectdata.xml")) return $f(e, r);
  if (ur(e, "Index/Document.iwa")) {
    if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
    if (typeof ds < "u") {
      if (e.FileIndex) return ds(e);
      var t = we.utils.cfb_new();
      return Z0(e).forEach(function(he) {
        be(t, he, su(e, he));
      }), ds(t);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!ur(e, "[Content_Types].xml"))
    throw ur(e, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : ur(e, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
  var a = Z0(e), n = Qu(tr(e, "[Content_Types].xml")), i = !1, s, f;
  if (n.workbooks.length === 0 && (f = "xl/workbook.xml", mt(e, f, !0) && n.workbooks.push(f)), n.workbooks.length === 0) {
    if (f = "xl/workbook.bin", !mt(e, f, !0)) throw new Error("Could not find workbook");
    n.workbooks.push(f), i = !0;
  }
  n.workbooks[0].slice(-3) == "bin" && (i = !0);
  var o = {}, c = {};
  if (!r.bookSheets && !r.bookProps) {
    if (On = [], n.sst) try {
      On = Ew(mt(e, fr(n.sst)), n.sst, r);
    } catch (he) {
      if (r.WTF) throw he;
    }
    r.cellStyles && n.themes.length && (o = yw(tr(e, n.themes[0].replace(/^\//, ""), !0) || "", n.themes[0], r)), n.style && (c = _w(mt(e, fr(n.style)), n.style, o, r));
  }
  n.links.map(function(he) {
    try {
      var W = Cn(tr(e, Hn(fr(he))), he);
      return kw(mt(e, fr(he)), W, he, r);
    } catch {
    }
  });
  var l = pw(mt(e, fr(n.workbooks[0])), n.workbooks[0], r), h = {}, u = "";
  n.coreprops.length && (u = mt(e, fr(n.coreprops[0]), !0), u && (h = nc(u)), n.extprops.length !== 0 && (u = mt(e, fr(n.extprops[0]), !0), u && s1(u, h, r)));
  var d = {};
  (!r.bookSheets || r.bookProps) && n.custprops.length !== 0 && (u = tr(e, fr(n.custprops[0]), !0), u && (d = o1(u, r)));
  var p = {};
  if ((r.bookSheets || r.bookProps) && (l.Sheets ? s = l.Sheets.map(function(W) {
    return W.name;
  }) : h.Worksheets && h.SheetNames.length > 0 && (s = h.SheetNames), r.bookProps && (p.Props = h, p.Custprops = d), r.bookSheets && typeof s < "u" && (p.SheetNames = s), r.bookSheets ? p.SheetNames : r.bookProps))
    return p;
  s = {};
  var x = {};
  r.bookDeps && n.calcchain && (x = Tw(mt(e, fr(n.calcchain)), n.calcchain));
  var g = 0, w = {}, E, v;
  {
    var N = l.Sheets;
    h.Worksheets = N.length, h.SheetNames = [];
    for (var S = 0; S != N.length; ++S)
      h.SheetNames[S] = N[S].name;
  }
  var I = i ? "bin" : "xml", k = n.workbooks[0].lastIndexOf("/"), U = (n.workbooks[0].slice(0, k + 1) + "_rels/" + n.workbooks[0].slice(k + 1) + ".rels").replace(/^\//, "");
  ur(e, U) || (U = "xl/_rels/workbook." + I + ".rels");
  var C = Cn(tr(e, U, !0), U.replace(/_rels.*/, "s5s"));
  (n.metadata || []).length >= 1 && (r.xlmeta = Aw(mt(e, fr(n.metadata[0])), n.metadata[0], r)), (n.people || []).length >= 1 && (r.people = fg(mt(e, fr(n.people[0])), r)), C && (C = X_(C, l.Sheets));
  var D = mt(e, "xl/worksheets/sheet.xml", !0) ? 1 : 0;
  e: for (g = 0; g != h.Worksheets; ++g) {
    var M = "sheet";
    if (C && C[g] ? (E = "xl/" + C[g][1].replace(/[\/]?xl\//, ""), ur(e, E) || (E = C[g][1]), ur(e, E) || (E = U.replace(/_rels\/.*$/, "") + C[g][1]), M = C[g][2]) : (E = "xl/worksheets/sheet" + (g + 1 - D) + "." + I, E = E.replace(/sheet0\./, "sheet.")), v = E.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), r && r.sheets != null) switch (typeof r.sheets) {
      case "number":
        if (g != r.sheets) continue e;
        break;
      case "string":
        if (h.SheetNames[g].toLowerCase() != r.sheets.toLowerCase()) continue e;
        break;
      default:
        if (Array.isArray && Array.isArray(r.sheets)) {
          for (var B = !1, Y = 0; Y != r.sheets.length; ++Y)
            typeof r.sheets[Y] == "number" && r.sheets[Y] == g && (B = 1), typeof r.sheets[Y] == "string" && r.sheets[Y].toLowerCase() == h.SheetNames[g].toLowerCase() && (B = 1);
          if (!B) continue e;
        }
    }
    Y_(e, E, v, h.SheetNames[g], g, w, s, M, r, l, o, c);
  }
  return p = {
    Directory: n,
    Workbook: l,
    Props: h,
    Custprops: d,
    Deps: x,
    Sheets: s,
    SheetNames: h.SheetNames,
    Strings: On,
    Styles: c,
    Themes: o,
    SSF: Qe(Ee)
  }, r && r.bookFiles && (e.files ? (p.keys = a, p.files = e.files) : (p.keys = [], p.files = {}, e.FullPaths.forEach(function(he, W) {
    he = he.replace(/^Root Entry[\/]/, ""), p.keys.push(he), p.files[he] = e.FileIndex[W];
  }))), r && r.bookVBA && (n.vba.length > 0 ? p.vbaraw = mt(e, fr(n.vba[0]), !0) : n.defaults && n.defaults.bin === pg && (p.vbaraw = mt(e, "xl/vbaProject.bin", !0))), p;
}
function J_(e, r) {
  var t = r || {}, a = "Workbook", n = we.find(e, a);
  try {
    if (a = "/!DataSpaces/Version", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    if (Ax(n.content), a = "/!DataSpaces/DataSpaceMap", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var i = bx(n.content);
    if (i.length !== 1 || i[0].comps.length !== 1 || i[0].comps[0].t !== 0 || i[0].name !== "StrongEncryptionDataSpace" || i[0].comps[0].v !== "EncryptedPackage")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var s = Cx(n.content);
    if (s.length != 1 || s[0] != "StrongEncryptionTransform")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    Ix(n.content);
  } catch {
  }
  if (a = "/EncryptionInfo", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  var f = Nx(n.content);
  if (a = "/EncryptedPackage", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  if (f[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(f[1], n.content, t.password || "", t);
  if (f[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(f[1], n.content, t.password || "", t);
  throw new Error("File is password-protected");
}
function Z_(e, r) {
  return r.bookType == "ods" ? pl(e, r) : r.bookType == "numbers" ? j_(e, r) : r.bookType == "xlsb" ? q_(e, r) : Q_(e, r);
}
function q_(e, r) {
  ja = 1024, e && !e.SSF && (e.SSF = Qe(Ee)), e && e.SSF && (nn(), Wi(e.SSF), r.revssf = $i(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, In ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = r.bookType == "xlsb" ? "bin" : "xml", a = Vc.indexOf(r.bookType) > -1, n = a0();
  v0(r = r || {});
  var i = Vs(), s = "", f = 0;
  if (r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", be(i, s, ic(e.Props, r)), n.coreprops.push(s), ze(r.rels, 2, s, Be.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var o = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && o.push(e.SheetNames[c]);
    e.Props.SheetNames = o;
  }
  for (e.Props.Worksheets = e.Props.SheetNames.length, be(i, s, oc(e.Props)), n.extprops.push(s), ze(r.rels, 3, s, Be.EXT_PROPS), e.Custprops !== e.Props && ct(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", be(i, s, cc(e.Custprops)), n.custprops.push(s), ze(r.rels, 4, s, Be.CUST_PROPS)), f = 1; f <= e.SheetNames.length; ++f) {
    var l = { "!id": {} }, h = e.Sheets[e.SheetNames[f - 1]], u = (h || {})["!type"] || "sheet";
    switch (u) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + t, be(i, s, bw(f - 1, s, r, e, l)), n.sheets.push(s), ze(r.wbrels, -1, "worksheets/sheet" + f + "." + t, Be.WS[0]);
    }
    if (h) {
      var d = h["!comments"], p = !1, x = "";
      d && d.length > 0 && (x = "xl/comments" + f + "." + t, be(i, x, Iw(d, x)), n.comments.push(x), ze(l, -1, "../comments" + f + "." + t, Be.CMNT), p = !0), h["!legacy"] && p && be(i, "xl/drawings/vmlDrawing" + f + ".vml", Hc(f, h["!comments"])), delete h["!comments"], delete h["!legacy"];
    }
    l["!id"].rId1 && be(i, Hn(s), Ka(l));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, be(i, s, Ow(r.Strings, s, r)), n.strs.push(s), ze(r.wbrels, -1, "sharedStrings." + t, Be.SST)), s = "xl/workbook." + t, be(i, s, Fw(e, s)), n.workbooks.push(s), ze(r.rels, 1, s, Be.WB), s = "xl/theme/theme1.xml", be(i, s, c0(e.Themes, r)), n.themes.push(s), ze(r.wbrels, -1, "theme/theme1.xml", Be.THEME), s = "xl/styles." + t, be(i, s, Cw(e, s, r)), n.styles.push(s), ze(r.wbrels, -1, "styles." + t, Be.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", be(i, s, e.vbaraw), n.vba.push(s), ze(r.wbrels, -1, "vbaProject.bin", Be.VBA)), s = "xl/metadata." + t, be(i, s, Nw(s)), n.metadata.push(s), ze(r.wbrels, -1, "metadata." + t, Be.XLMETA), be(i, "[Content_Types].xml", rc(n, r)), be(i, "_rels/.rels", Ka(r.rels)), be(i, "xl/_rels/workbook." + t + ".rels", Ka(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function Q_(e, r) {
  ja = 1024, e && !e.SSF && (e.SSF = Qe(Ee)), e && e.SSF && (nn(), Wi(e.SSF), r.revssf = $i(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, In ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = "xml", a = Vc.indexOf(r.bookType) > -1, n = a0();
  v0(r = r || {});
  var i = Vs(), s = "", f = 0;
  if (r.cellXfs = [], da(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", be(i, s, ic(e.Props, r)), n.coreprops.push(s), ze(r.rels, 2, s, Be.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var o = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && o.push(e.SheetNames[c]);
    e.Props.SheetNames = o;
  }
  e.Props.Worksheets = e.Props.SheetNames.length, be(i, s, oc(e.Props)), n.extprops.push(s), ze(r.rels, 3, s, Be.EXT_PROPS), e.Custprops !== e.Props && ct(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", be(i, s, cc(e.Custprops)), n.custprops.push(s), ze(r.rels, 4, s, Be.CUST_PROPS));
  var l = ["SheetJ5"];
  for (r.tcid = 0, f = 1; f <= e.SheetNames.length; ++f) {
    var h = { "!id": {} }, u = e.Sheets[e.SheetNames[f - 1]], d = (u || {})["!type"] || "sheet";
    switch (d) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + t, be(i, s, el(f - 1, r, e, h)), n.sheets.push(s), ze(r.wbrels, -1, "worksheets/sheet" + f + "." + t, Be.WS[0]);
    }
    if (u) {
      var p = u["!comments"], x = !1, g = "";
      if (p && p.length > 0) {
        var w = !1;
        p.forEach(function(E) {
          E[1].forEach(function(v) {
            v.T == !0 && (w = !0);
          });
        }), w && (g = "xl/threadedComments/threadedComment" + f + "." + t, be(i, g, sg(p, l, r)), n.threadedcomments.push(g), ze(h, -1, "../threadedComments/threadedComment" + f + "." + t, Be.TCMNT)), g = "xl/comments" + f + "." + t, be(i, g, $c(p)), n.comments.push(g), ze(h, -1, "../comments" + f + "." + t, Be.CMNT), x = !0;
      }
      u["!legacy"] && x && be(i, "xl/drawings/vmlDrawing" + f + ".vml", Hc(f, u["!comments"])), delete u["!comments"], delete u["!legacy"];
    }
    h["!id"].rId1 && be(i, Hn(s), Ka(h));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, be(i, s, Cc(r.Strings, r)), n.strs.push(s), ze(r.wbrels, -1, "sharedStrings." + t, Be.SST)), s = "xl/workbook." + t, be(i, s, il(e)), n.workbooks.push(s), ze(r.rels, 1, s, Be.WB), s = "xl/theme/theme1.xml", be(i, s, c0(e.Themes, r)), n.themes.push(s), ze(r.wbrels, -1, "theme/theme1.xml", Be.THEME), s = "xl/styles." + t, be(i, s, Lc(e, r)), n.styles.push(s), ze(r.wbrels, -1, "styles." + t, Be.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", be(i, s, e.vbaraw), n.vba.push(s), ze(r.wbrels, -1, "vbaProject.bin", Be.VBA)), s = "xl/metadata." + t, be(i, s, Wc()), n.metadata.push(s), ze(r.wbrels, -1, "metadata." + t, Be.XLMETA), l.length > 1 && (s = "xl/persons/person.xml", be(i, s, og(l)), n.people.push(s), ze(r.wbrels, -1, "persons/person.xml", Be.PEOPLE)), be(i, "[Content_Types].xml", rc(n, r)), be(i, "_rels/.rels", Ka(r.rels)), be(i, "xl/_rels/workbook." + t + ".rels", Ka(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function w0(e, r) {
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
function ey(e, r) {
  return we.find(e, "EncryptedPackage") ? J_(e, r) : cl(e, r);
}
function ty(e, r) {
  var t, a = e, n = r || {};
  return n.type || (n.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t = Io(a, n), K_(t, n);
}
function ml(e, r) {
  var t = 0;
  e: for (; t < e.length; ) switch (e.charCodeAt(t)) {
    case 10:
    case 13:
    case 32:
      ++t;
      break;
    case 60:
      return Os(e.slice(t), r);
    default:
      break e;
  }
  return Qa.to_workbook(e, r);
}
function ry(e, r) {
  var t = "", a = w0(e, r);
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
      t = ka(e);
      break;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return a[0] == 239 && a[1] == 187 && a[2] == 191 && (t = Ge(t)), r.type = "binary", ml(t, r);
}
function ay(e, r) {
  var t = e;
  return r.type == "base64" && (t = rr(t)), t = Rn.utils.decode(1200, t.slice(2), "str"), r.type = "binary", ml(t, r);
}
function ny(e) {
  return e.match(/[^\x00-\x7F]/) ? Nr(e) : e;
}
function xs(e, r, t, a) {
  return a ? (t.type = "string", Qa.to_workbook(e, t)) : Qa.to_workbook(r, t);
}
function Bs(e, r) {
  Ms();
  var t = r || {};
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return Bs(new Uint8Array(e), (t = Qe(t), t.type = "array", t));
  typeof Uint8Array < "u" && e instanceof Uint8Array && !t.type && (t.type = typeof Deno < "u" ? "buffer" : "array");
  var a = e, n = [0, 0, 0, 0], i = !1;
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), Za = {}, t.dateNF && (Za.dateNF = t.dateNF), t.type || (t.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t.type == "file" && (t.type = Oe ? "buffer" : "binary", a = qh(e), typeof Uint8Array < "u" && !Oe && (t.type = "array")), t.type == "string" && (i = !0, t.type = "binary", t.codepage = 65001, a = ny(e)), t.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
    var s = new ArrayBuffer(3), f = new Uint8Array(s);
    if (f.foo = "bar", !f.foo)
      return t = Qe(t), t.type = "array", Bs(Us(a), t);
  }
  switch ((n = w0(a, t))[0]) {
    case 208:
      if (n[1] === 207 && n[2] === 17 && n[3] === 224 && n[4] === 161 && n[5] === 177 && n[6] === 26 && n[7] === 225) return ey(we.read(a, t), t);
      break;
    case 9:
      if (n[1] <= 8) return cl(a, t);
      break;
    case 60:
      return Os(a, t);
    case 73:
      if (n[1] === 73 && n[2] === 42 && n[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
      if (n[1] === 68) return cx(a, t);
      break;
    case 84:
      if (n[1] === 65 && n[2] === 66 && n[3] === 76) return Fc.to_workbook(a, t);
      break;
    case 80:
      return n[1] === 75 && n[2] < 9 && n[3] < 9 ? ty(a, t) : xs(e, a, t, i);
    case 239:
      return n[3] === 60 ? Os(a, t) : xs(e, a, t, i);
    case 255:
      if (n[1] === 254)
        return ay(a, t);
      if (n[1] === 0 && n[2] === 2 && n[3] === 0) return Ea.to_workbook(a, t);
      break;
    case 0:
      if (n[1] === 0 && (n[2] >= 2 && n[3] === 0 || n[2] === 0 && (n[3] === 8 || n[3] === 9)))
        return Ea.to_workbook(a, t);
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return Cs.to_workbook(a, t);
    case 123:
      if (n[1] === 92 && n[2] === 114 && n[3] === 116) return Dc.to_workbook(a, t);
      break;
    case 10:
    case 13:
    case 32:
      return ry(a, t);
    case 137:
      if (n[1] === 80 && n[2] === 78 && n[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
      break;
  }
  return ox.indexOf(n[0]) > -1 && n[2] <= 12 && n[3] <= 31 ? Cs.to_workbook(a, t) : xs(e, a, t, i);
}
function vl(e, r) {
  switch (r.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      r.type = "";
      break;
    case "file":
      return Jn(r.file, we.write(e, { type: Oe ? "buffer" : "" }));
    case "string":
      throw new Error("'string' output type invalid for '" + r.bookType + "' files");
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return we.write(e, r);
}
function iy(e, r) {
  var t = Qe(r || {}), a = Z_(e, t);
  return sy(a, t);
}
function sy(e, r) {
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
    n = new Uint8Array(Ui(n));
  }
  return r.password && typeof encrypt_agile < "u" ? vl(encrypt_agile(n, r.password), r) : r.type === "file" ? Jn(r.file, n) : r.type == "string" ? Ge(
    /*::(*/
    n
    /*:: :any)*/
  ) : n;
}
function fy(e, r) {
  var t = r || {}, a = n_(e, t);
  return vl(a, t);
}
function Or(e, r, t) {
  t || (t = "");
  var a = t + e;
  switch (r.type) {
    case "base64":
      return Pn(Nr(a));
    case "binary":
      return Nr(a);
    case "string":
      return e;
    case "file":
      return Jn(r.file, a, "utf8");
    case "buffer":
      return Oe ? Yr(a, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(a) : Or(a, { type: "binary" }).split("").map(function(n) {
        return n.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function oy(e, r) {
  switch (r.type) {
    case "base64":
      return Pn(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return Jn(r.file, e, "binary");
    case "buffer":
      return Oe ? Yr(e, "binary") : e.split("").map(function(t) {
        return t.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function wi(e, r) {
  switch (r.type) {
    case "string":
    case "base64":
    case "binary":
      for (var t = "", a = 0; a < e.length; ++a) t += String.fromCharCode(e[a]);
      return r.type == "base64" ? Pn(t) : r.type == "string" ? Ge(t) : t;
    case "file":
      return Jn(r.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
}
function wl(e, r) {
  Ms(), ew(e);
  var t = Qe(r || {});
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), t.type == "array") {
    t.type = "binary";
    var a = wl(e, t);
    return t.type = "array", Ui(a);
  }
  var n = 0;
  if (t.sheet && (typeof t.sheet == "number" ? n = t.sheet : n = e.SheetNames.indexOf(t.sheet), !e.SheetNames[n]))
    throw new Error("Sheet not found: " + t.sheet + " : " + typeof t.sheet);
  switch (t.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Or(Zw(e, t), t);
    case "slk":
    case "sylk":
      return Or(Ac.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "htm":
    case "html":
      return Or(hl(e.Sheets[e.SheetNames[n]], t), t);
    case "txt":
      return oy(_l(e.Sheets[e.SheetNames[n]], t), t);
    case "csv":
      return Or(_0(e.Sheets[e.SheetNames[n]], t), t, "\uFEFF");
    case "dif":
      return Or(Fc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "dbf":
      return wi(Cs.from_sheet(e.Sheets[e.SheetNames[n]], t), t);
    case "prn":
      return Or(Qa.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "rtf":
      return Or(Dc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "eth":
      return Or(bc.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "fods":
      return Or(pl(e, t), t);
    case "wk1":
      return wi(Ea.sheet_to_wk1(e.Sheets[e.SheetNames[n]], t), t);
    case "wk3":
      return wi(Ea.book_to_wk3(e, t), t);
    case "biff2":
      t.biff || (t.biff = 2);
    case "biff3":
      t.biff || (t.biff = 3);
    case "biff4":
      return t.biff || (t.biff = 4), wi(ll(e, t), t);
    case "biff5":
      t.biff || (t.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return t.biff || (t.biff = 8), fy(e, t);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return iy(e, t);
    default:
      throw new Error("Unrecognized bookType |" + t.bookType + "|");
  }
}
function cy(e, r, t, a, n, i, s, f) {
  var o = xt(t), c = f.defval, l = f.raw || !Object.prototype.hasOwnProperty.call(f, "raw"), h = !0, u = n === 1 ? [] : {};
  if (n !== 1)
    if (Object.defineProperty) try {
      Object.defineProperty(u, "__rowNum__", { value: t, enumerable: !1 });
    } catch {
      u.__rowNum__ = t;
    }
    else u.__rowNum__ = t;
  if (!s || e[t]) for (var d = r.s.c; d <= r.e.c; ++d) {
    var p = s ? e[t][d] : e[a[d] + o];
    if (p === void 0 || p.t === void 0) {
      if (c === void 0) continue;
      i[d] != null && (u[i[d]] = c);
      continue;
    }
    var x = p.v;
    switch (p.t) {
      case "z":
        if (x == null) break;
        continue;
      case "e":
        x = x == 0 ? null : void 0;
        break;
      case "s":
      case "d":
      case "b":
      case "n":
        break;
      default:
        throw new Error("unrecognized type " + p.t);
    }
    if (i[d] != null) {
      if (x == null)
        if (p.t == "e" && x === null) u[i[d]] = null;
        else if (c !== void 0) u[i[d]] = c;
        else if (l && x === null) u[i[d]] = null;
        else continue;
      else
        u[i[d]] = l && (p.t !== "n" || p.t === "n" && f.rawNumbers !== !1) ? x : Gr(p, x, f);
      x != null && (h = !1);
    }
  }
  return { row: u, isempty: h };
}
function Ri(e, r) {
  if (e == null || e["!ref"] == null) return [];
  var t = { t: "n", v: 0 }, a = 0, n = 1, i = [], s = 0, f = "", o = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, c = r || {}, l = c.range != null ? c.range : e["!ref"];
  switch (c.header === 1 ? a = 1 : c.header === "A" ? a = 2 : Array.isArray(c.header) ? a = 3 : c.header == null && (a = 0), typeof l) {
    case "string":
      o = We(l);
      break;
    case "number":
      o = We(e["!ref"]), o.s.r = l;
      break;
    default:
      o = l;
  }
  a > 0 && (n = 0);
  var h = xt(o.s.r), u = [], d = [], p = 0, x = 0, g = Array.isArray(e), w = o.s.r, E = 0, v = {};
  g && !e[w] && (e[w] = []);
  var N = c.skipHidden && e["!cols"] || [], S = c.skipHidden && e["!rows"] || [];
  for (E = o.s.c; E <= o.e.c; ++E)
    if (!(N[E] || {}).hidden)
      switch (u[E] = nt(E), t = g ? e[w][E] : e[u[E] + h], a) {
        case 1:
          i[E] = E - o.s.c;
          break;
        case 2:
          i[E] = u[E];
          break;
        case 3:
          i[E] = c.header[E - o.s.c];
          break;
        default:
          if (t == null && (t = { w: "__EMPTY", t: "s" }), f = s = Gr(t, null, c), x = v[s] || 0, !x) v[s] = 1;
          else {
            do
              f = s + "_" + x++;
            while (v[f]);
            v[s] = x, v[f] = 1;
          }
          i[E] = f;
      }
  for (w = o.s.r + n; w <= o.e.r; ++w)
    if (!(S[w] || {}).hidden) {
      var I = cy(e, o, w, u, a, i, g, c);
      (I.isempty === !1 || (a === 1 ? c.blankrows !== !1 : c.blankrows)) && (d[p++] = I.row);
    }
  return d.length = p, d;
}
var Xf = /"/g;
function ly(e, r, t, a, n, i, s, f) {
  for (var o = !0, c = [], l = "", h = xt(t), u = r.s.c; u <= r.e.c; ++u)
    if (a[u]) {
      var d = f.dense ? (e[t] || [])[u] : e[a[u] + h];
      if (d == null) l = "";
      else if (d.v != null) {
        o = !1, l = "" + (f.rawNumbers && d.t == "n" ? d.v : Gr(d, null, f));
        for (var p = 0, x = 0; p !== l.length; ++p) if ((x = l.charCodeAt(p)) === n || x === i || x === 34 || f.forceQuotes) {
          l = '"' + l.replace(Xf, '""') + '"';
          break;
        }
        l == "ID" && (l = '"ID"');
      } else d.f != null && !d.F ? (o = !1, l = "=" + d.f, l.indexOf(",") >= 0 && (l = '"' + l.replace(Xf, '""') + '"')) : l = "";
      c.push(l);
    }
  return f.blankrows === !1 && o ? null : c.join(s);
}
function _0(e, r) {
  var t = [], a = r ?? {};
  if (e == null || e["!ref"] == null) return "";
  var n = We(e["!ref"]), i = a.FS !== void 0 ? a.FS : ",", s = i.charCodeAt(0), f = a.RS !== void 0 ? a.RS : `
`, o = f.charCodeAt(0), c = new RegExp((i == "|" ? "\\|" : i) + "+$"), l = "", h = [];
  a.dense = Array.isArray(e);
  for (var u = a.skipHidden && e["!cols"] || [], d = a.skipHidden && e["!rows"] || [], p = n.s.c; p <= n.e.c; ++p) (u[p] || {}).hidden || (h[p] = nt(p));
  for (var x = 0, g = n.s.r; g <= n.e.r; ++g)
    (d[g] || {}).hidden || (l = ly(e, n, g, h, s, o, i, a), l != null && (a.strip && (l = l.replace(c, "")), (l || a.blankrows !== !1) && t.push((x++ ? f : "") + l)));
  return delete a.dense, t.join("");
}
function _l(e, r) {
  r || (r = {}), r.FS = "	", r.RS = `
`;
  var t = _0(e, r);
  return t;
}
function hy(e) {
  var r = "", t, a = "";
  if (e == null || e["!ref"] == null) return [];
  var n = We(e["!ref"]), i = "", s = [], f, o = [], c = Array.isArray(e);
  for (f = n.s.c; f <= n.e.c; ++f) s[f] = nt(f);
  for (var l = n.s.r; l <= n.e.r; ++l)
    for (i = xt(l), f = n.s.c; f <= n.e.c; ++f)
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
function yl(e, r, t) {
  var a = t || {}, n = +!a.skipHeader, i = e || {}, s = 0, f = 0;
  if (i && a.origin != null)
    if (typeof a.origin == "number") s = a.origin;
    else {
      var o = typeof a.origin == "string" ? it(a.origin) : a.origin;
      s = o.r, f = o.c;
    }
  var c, l = { s: { c: 0, r: 0 }, e: { c: f, r: s + r.length - 1 + n } };
  if (i["!ref"]) {
    var h = We(i["!ref"]);
    l.e.c = Math.max(l.e.c, h.e.c), l.e.r = Math.max(l.e.r, h.e.r), s == -1 && (s = h.e.r + 1, l.e.r = s + r.length - 1 + n);
  } else
    s == -1 && (s = 0, l.e.r = r.length - 1 + n);
  var u = a.header || [], d = 0;
  r.forEach(function(x, g) {
    ct(x).forEach(function(w) {
      (d = u.indexOf(w)) == -1 && (u[d = u.length] = w);
      var E = x[w], v = "z", N = "", S = Se({ c: f + d, r: s + g + n });
      c = Yn(i, S), E && typeof E == "object" && !(E instanceof Date) ? i[S] = E : (typeof E == "number" ? v = "n" : typeof E == "boolean" ? v = "b" : typeof E == "string" ? v = "s" : E instanceof Date ? (v = "d", a.cellDates || (v = "n", E = St(E)), N = a.dateNF || Ee[14]) : E === null && a.nullError && (v = "e", E = 0), c ? (c.t = v, c.v = E, delete c.w, delete c.R, N && (c.z = N)) : i[S] = c = { t: v, v: E }, N && (c.z = N));
    });
  }), l.e.c = Math.max(l.e.c, f + u.length - 1);
  var p = xt(s);
  if (n) for (d = 0; d < u.length; ++d) i[nt(d + f) + p] = { t: "s", v: u[d] };
  return i["!ref"] = Fe(l), i;
}
function uy(e, r) {
  return yl(null, e, r);
}
function Yn(e, r, t) {
  if (typeof r == "string") {
    if (Array.isArray(e)) {
      var a = it(r);
      return e[a.r] || (e[a.r] = []), e[a.r][a.c] || (e[a.r][a.c] = { t: "z" });
    }
    return e[r] || (e[r] = { t: "z" });
  }
  return typeof r != "number" ? Yn(e, Se(r)) : Yn(e, Se({ r, c: t || 0 }));
}
function dy(e, r) {
  if (typeof r == "number") {
    if (r >= 0 && e.SheetNames.length > r) return r;
    throw new Error("Cannot find sheet # " + r);
  } else if (typeof r == "string") {
    var t = e.SheetNames.indexOf(r);
    if (t > -1) return t;
    throw new Error("Cannot find sheet name |" + r + "|");
  } else throw new Error("Cannot find sheet |" + r + "|");
}
function y0() {
  return { SheetNames: [], Sheets: {} };
}
function E0(e, r, t, a) {
  var n = 1;
  if (!t) for (; n <= 65535 && e.SheetNames.indexOf(t = "Sheet" + n) != -1; ++n, t = void 0) ;
  if (!t || e.SheetNames.length >= 65535) throw new Error("Too many worksheets");
  if (a && e.SheetNames.indexOf(t) >= 0) {
    var i = t.match(/(^.*?)(\d+)$/);
    n = i && +i[2] || 0;
    var s = i && i[1] || t;
    for (++n; n <= 65535 && e.SheetNames.indexOf(t = s + n) != -1; ++n) ;
  }
  if (nl(t), e.SheetNames.indexOf(t) >= 0) throw new Error("Worksheet with name |" + t + "| already exists!");
  return e.SheetNames.push(t), e.Sheets[t] = r, t;
}
function xy(e, r, t) {
  e.Workbook || (e.Workbook = {}), e.Workbook.Sheets || (e.Workbook.Sheets = []);
  var a = dy(e, r);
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
function py(e, r) {
  return e.z = r, e;
}
function El(e, r, t) {
  return r ? (e.l = { Target: r }, t && (e.l.Tooltip = t)) : delete e.l, e;
}
function gy(e, r, t) {
  return El(e, "#" + r, t);
}
function my(e, r, t) {
  e.c || (e.c = []), e.c.push({ t: r, a: t || "SheetJS" });
}
function vy(e, r, t, a) {
  for (var n = typeof r != "string" ? r : We(r), i = typeof r == "string" ? r : Fe(r), s = n.s.r; s <= n.e.r; ++s) for (var f = n.s.c; f <= n.e.c; ++f) {
    var o = Yn(e, s, f);
    o.t = "n", o.F = i, delete o.v, s == n.s.r && f == n.s.c && (o.f = t, a && (o.D = !0));
  }
  return e;
}
var _i = {
  encode_col: nt,
  encode_row: xt,
  encode_cell: Se,
  encode_range: Fe,
  decode_col: Zs,
  decode_row: Js,
  split_cell: Ou,
  decode_cell: it,
  decode_range: Kt,
  format_cell: Gr,
  sheet_add_aoa: Ko,
  sheet_add_json: yl,
  sheet_add_dom: ul,
  aoa_to_sheet: sn,
  json_to_sheet: uy,
  table_to_sheet: dl,
  table_to_book: A_,
  sheet_to_csv: _0,
  sheet_to_txt: _l,
  sheet_to_json: Ri,
  sheet_to_html: hl,
  sheet_to_formulae: hy,
  sheet_to_row_object_array: Ri,
  sheet_get_cell: Yn,
  book_new: y0,
  book_append_sheet: E0,
  book_set_sheet_visibility: xy,
  cell_set_number_format: py,
  cell_set_hyperlink: El,
  cell_set_internal_link: gy,
  cell_add_comment: my,
  sheet_set_array_formula: vy,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2
  }
};
const wy = (() => {
  const e = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
  return (r) => e.call(r);
})();
function tn(e) {
  return wy(e) === "Uint8Array";
}
function S0(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && (e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer");
}
function Pi(e) {
  return e instanceof RegExp || Object.prototype.toString.call(e) === "[object RegExp]";
}
function Yi(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && e[Symbol.toStringTag] === "Map";
}
function Li(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function ar(e, r) {
  return JSON.stringify(e, (t, a) => typeof a == "bigint" ? { $numberLong: `${a}` } : Yi(a) ? Object.fromEntries(a) : a);
}
function _y(e) {
  if (e != null && typeof e == "object" && "stylize" in e && typeof e.stylize == "function")
    return e.stylize;
}
const ni = 7, Ki = Symbol.for("@@mdb.bson.version"), ii = 2147483647, si = -2147483648, Sl = Math.pow(2, 63) - 1, Tl = -Math.pow(2, 63), kl = Math.pow(2, 53), Al = -Math.pow(2, 53), T0 = 1, Fl = 2, Dn = 3, kn = 4, k0 = 5, yy = 6, bl = 7, Cl = 8, Ol = 9, A0 = 10, Mi = 11, Ey = 12, F0 = 13, Il = 14, Ei = 15, Kn = 16, Nl = 17, b0 = 18, Bl = 19, Dl = 255, Rl = 127, Sy = 0, C0 = 4, Ty = Object.freeze({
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
class Ji extends J {
  get name() {
    return "BSONVersionError";
  }
  constructor() {
    super(`Unsupported BSON version, bson types must be from bson ${ni}.x.x`);
  }
}
class Ds extends J {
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
let Yf, Kf;
function Pl(e, r, t, a) {
  if (a) {
    Yf ?? (Yf = new TextDecoder("utf8", { fatal: !0 }));
    try {
      return Yf.decode(e.subarray(r, t));
    } catch (n) {
      throw new J("Invalid UTF-8 string in BSON document", { cause: n });
    }
  }
  return Kf ?? (Kf = new TextDecoder("utf8", { fatal: !1 })), Kf.decode(e.subarray(r, t));
}
function Ll(e, r, t) {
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
function ky(e, r, t) {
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
function Ay(e) {
  return dr.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
function Fy(e) {
  return crypto.getRandomValues(dr.allocate(e));
}
const by = (() => {
  const { crypto: e } = globalThis;
  return e != null && typeof e.getRandomValues == "function" ? Fy : Ay;
})(), dr = {
  isUint8Array: tn,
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
    const n = t - r <= 20 ? Ll(e, r, t) : null;
    if (n != null)
      return n;
    const i = dr.toLocalBufferType(e).toString("utf8", r, t);
    if (a) {
      for (let s = 0; s < i.length; s++)
        if (i.charCodeAt(s) === 65533) {
          Pl(e, r, t, !0);
          break;
        }
    }
    return i;
  },
  utf8ByteLength(e) {
    return Buffer.byteLength(e, "utf8");
  },
  encodeUTF8Into(e, r, t) {
    const a = ky(e, r, t);
    return a ?? dr.toLocalBufferType(e).write(r, t, void 0, "utf8");
  },
  randomBytes: by,
  swap32(e) {
    return dr.toLocalBufferType(e).swap32();
  }
};
function Cy() {
  const { navigator: e } = globalThis;
  return typeof e == "object" && e.product === "ReactNative";
}
function Oy(e) {
  if (e < 0)
    throw new RangeError(`The argument 'byteLength' is invalid. Received ${e}`);
  return wa.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
const Iy = (() => {
  var r;
  const { crypto: e } = globalThis;
  if (e != null && typeof e.getRandomValues == "function")
    return (t) => e.getRandomValues(wa.allocate(t));
  if (Cy()) {
    const { console: t } = globalThis;
    (r = t == null ? void 0 : t.warn) == null || r.call(t, "BSON: For React Native please polyfill crypto.getRandomValues, e.g. using: https://www.npmjs.com/package/react-native-get-random-values.");
  }
  return Oy;
})(), Jf = /(\d|[a-f])/i, wa = {
  isUint8Array: tn,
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
    return wa.allocate(e);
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
      return wa.allocate(0);
    let r = 0;
    for (const n of e)
      r += n.length;
    const t = wa.allocate(r);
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
    return btoa(wa.toISO88591(e));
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
      if (!Jf.test(n) || !Jf.test(i))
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
    const n = t - r <= 20 ? Ll(e, r, t) : null;
    return n ?? Pl(e, r, t, a);
  },
  utf8ByteLength(e) {
    return new TextEncoder().encode(e).byteLength;
  },
  encodeUTF8Into(e, r, t) {
    const a = new TextEncoder().encode(r);
    return e.set(a, t), a.byteLength;
  },
  randomBytes: Iy,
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
var uo;
const Ny = typeof Buffer == "function" && ((uo = Buffer.prototype) == null ? void 0 : uo._isBuffer) !== !0, X = Ny ? dr : wa, on = Symbol.for("@@mdb.bson.type");
class nr {
  get [on]() {
    return this._bsontype;
  }
  get [Ki]() {
    return ni;
  }
  [Symbol.for("nodejs.util.inspect.custom")](r, t, a) {
    return this.inspect(r, t, a);
  }
}
const Ga = new Float64Array(1), Le = new Uint8Array(Ga.buffer, 0, 8);
Ga[0] = -1;
const ps = Le[7] === 0, _e = {
  isBigEndian: ps,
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
  getFloat64LE: ps ? (e, r) => (Le[7] = e[r], Le[6] = e[r + 1], Le[5] = e[r + 2], Le[4] = e[r + 3], Le[3] = e[r + 4], Le[2] = e[r + 5], Le[1] = e[r + 6], Le[0] = e[r + 7], Ga[0]) : (e, r) => (Le[0] = e[r], Le[1] = e[r + 1], Le[2] = e[r + 2], Le[3] = e[r + 3], Le[4] = e[r + 4], Le[5] = e[r + 5], Le[6] = e[r + 6], Le[7] = e[r + 7], Ga[0]),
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
  setFloat64LE: ps ? (e, r, t) => (Ga[0] = t, e[r] = Le[7], e[r + 1] = Le[6], e[r + 2] = Le[5], e[r + 3] = Le[4], e[r + 4] = Le[3], e[r + 5] = Le[2], e[r + 6] = Le[1], e[r + 7] = Le[0], 8) : (e, r, t) => (Ga[0] = t, e[r] = Le[0], e[r + 1] = Le[1], e[r + 2] = Le[2], e[r + 3] = Le[3], e[r + 4] = Le[4], e[r + 5] = Le[5], e[r + 6] = Le[6], e[r + 7] = Le[7], 8)
}, Ne = class Ne extends nr {
  constructor(t, a) {
    super();
    de(this, "buffer");
    de(this, "sub_type");
    de(this, "position");
    if (t != null && typeof t == "string" && !ArrayBuffer.isView(t) && !S0(t) && !Array.isArray(t))
      throw new J("Binary can only be constructed from Uint8Array or number[]");
    this.sub_type = (a ?? Ne.BSON_BINARY_SUBTYPE_DEFAULT) & 255, t == null ? (this.buffer = X.allocate(Ne.BUFFER_SIZE), this.position = 0) : (this.buffer = Array.isArray(t) ? X.fromNumberArray(t) : X.toLocalBufferType(t), this.position = this.buffer.byteLength);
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
      const n = X.allocate(Ne.BUFFER_SIZE + this.buffer.length);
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
    t = t || {}, this.sub_type === Ne.SUBTYPE_VECTOR && Mr(this);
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
    if (this.sub_type === Ne.SUBTYPE_UUID)
      return new Bt(this.buffer.subarray(0, this.position));
    throw new J(`Binary sub_type "${this.sub_type}" (${typeof this.sub_type}) is not supported for converting to UUID. Only 0x${Ne.SUBTYPE_UUID.toString(16).padStart(2, "0")} is currently supported.`);
  }
  static createFromHexString(t, a) {
    return new Ne(X.fromHex(t), a);
  }
  static createFromBase64(t, a) {
    return new Ne(X.fromBase64(t), a);
  }
  static fromExtendedJSON(t, a) {
    a = a || {};
    let n, i;
    if ("$binary" in t ? a.legacy && typeof t.$binary == "string" && "$type" in t ? (i = t.$type ? parseInt(t.$type, 16) : 0, n = X.fromBase64(t.$binary)) : typeof t.$binary != "string" && (i = t.$binary.subType ? parseInt(t.$binary.subType, 16) : 0, n = X.fromBase64(t.$binary.base64)) : "$uuid" in t && (i = 4, n = Bt.bytesFromString(t.$uuid)), !n)
      throw new J(`Unexpected Binary Extended JSON format ${JSON.stringify(t)}`);
    return i === C0 ? new Bt(n) : new Ne(n, i);
  }
  inspect(t, a, n) {
    n ?? (n = ar);
    const i = X.toBase64(this.buffer.subarray(0, this.position)), s = n(i, a), f = n(this.sub_type, a);
    return `Binary.createFromBase64(${s}, ${f})`;
  }
  toInt8Array() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.Int8)
      throw new J("Binary datatype field is not Int8");
    return Mr(this), new Int8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toFloat32Array() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.Float32)
      throw new J("Binary datatype field is not Float32");
    Mr(this);
    const t = new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
    return _e.isBigEndian && X.swap32(t), new Float32Array(t.buffer);
  }
  toPackedBits() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    return Mr(this), new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toBits() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.PackedBit)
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
    a[0] = Ne.VECTOR_TYPE.Int8, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2);
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromFloat32Array(t) {
    const a = X.allocate(t.byteLength + 2);
    a[0] = Ne.VECTOR_TYPE.Float32, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2), _e.isBigEndian && X.swap32(new Uint8Array(a.buffer, 2));
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromPackedBits(t, a = 0) {
    const n = X.allocate(t.byteLength + 2);
    n[0] = Ne.VECTOR_TYPE.PackedBit, n[1] = a, n.set(t, 2);
    const i = new this(n, this.SUBTYPE_VECTOR);
    return Mr(i), i;
  }
  static fromBits(t) {
    const a = t.length + 7 >>> 3, n = new Uint8Array(a + 2);
    n[0] = Ne.VECTOR_TYPE.PackedBit;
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
    return new this(n, Ne.SUBTYPE_VECTOR);
  }
};
de(Ne, "BSON_BINARY_SUBTYPE_DEFAULT", 0), de(Ne, "BUFFER_SIZE", 256), de(Ne, "SUBTYPE_DEFAULT", 0), de(Ne, "SUBTYPE_FUNCTION", 1), de(Ne, "SUBTYPE_BYTE_ARRAY", 2), de(Ne, "SUBTYPE_UUID_OLD", 3), de(Ne, "SUBTYPE_UUID", 4), de(Ne, "SUBTYPE_MD5", 5), de(Ne, "SUBTYPE_ENCRYPTED", 6), de(Ne, "SUBTYPE_COLUMN", 7), de(Ne, "SUBTYPE_SENSITIVE", 8), de(Ne, "SUBTYPE_VECTOR", 9), de(Ne, "SUBTYPE_USER_DEFINED", 128), de(Ne, "VECTOR_TYPE", Object.freeze({
  Int8: 3,
  Float32: 39,
  PackedBit: 16
}));
let dt = Ne;
function Mr(e) {
  if (e.sub_type !== dt.SUBTYPE_VECTOR)
    return;
  const r = e.position, t = e.buffer[0], a = e.buffer[1];
  if ((t === dt.VECTOR_TYPE.Float32 || t === dt.VECTOR_TYPE.Int8) && a !== 0)
    throw new J("Invalid Vector: padding must be zero for int8 and float32 vectors");
  if (t === dt.VECTOR_TYPE.Float32 && r !== 0 && r - 2 !== 0 && (r - 2) % 4 !== 0)
    throw new J("Invalid Vector: Float32 vector must contain a multiple of 4 bytes");
  if (t === dt.VECTOR_TYPE.PackedBit && a !== 0 && r === 2)
    throw new J("Invalid Vector: padding must be zero for packed bit vectors that are empty");
  if (t === dt.VECTOR_TYPE.PackedBit && a > 7)
    throw new J(`Invalid Vector: padding must be a value between 0 and 7. found: ${a}`);
}
const gs = 16, By = /^[0-9A-F]{32}$/i, Dy = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
class Bt extends dt {
  constructor(r) {
    let t;
    if (r == null)
      t = Bt.generate();
    else if (r instanceof Bt)
      t = X.toLocalBufferType(new Uint8Array(r.buffer));
    else if (ArrayBuffer.isView(r) && r.byteLength === gs)
      t = X.toLocalBufferType(r);
    else if (typeof r == "string")
      t = Bt.bytesFromString(r);
    else
      throw new J("Argument passed in UUID constructor must be a UUID, a 16 byte Buffer or a 32/36 character hex string (dashes excluded/included, format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).");
    super(t, C0);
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
    return new dt(this.id, dt.SUBTYPE_UUID);
  }
  static generate() {
    const r = X.randomBytes(gs);
    return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, r;
  }
  static isValid(r) {
    return r ? typeof r == "string" ? Bt.isValidUUIDString(r) : tn(r) ? r.byteLength === gs : r._bsontype === "Binary" && r.sub_type === this.SUBTYPE_UUID && r.buffer.byteLength === 16 : !1;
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
    return By.test(r) || Dy.test(r);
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
function Ml(e) {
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
function Ul(e) {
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
function Ry(e, r) {
  r = r ?? 10;
  const t = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, r);
  return new RegExp(`[^-+${t}]`, "i").test(e) ? !1 : e;
}
let hr;
try {
  hr = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
} catch {
}
const Zf = 65536, Py = 1 << 24, Xa = Zf * Zf, Wl = Xa * Xa, qf = Wl / 2, Qf = {}, eo = {}, Ly = 20, My = /^(\+?0|(\+|-)?[1-9][0-9]*)$/, K = class K extends nr {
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
    return a ? (t >>>= 0, (s = 0 <= t && t < 256) && (i = eo[t], i) ? i : (n = K.fromBits(t, (t | 0) < 0 ? -1 : 0, !0), s && (eo[t] = n), n)) : (t |= 0, (s = -128 <= t && t < 128) && (i = Qf[t], i) ? i : (n = K.fromBits(t, t < 0 ? -1 : 0, !1), s && (Qf[t] = n), n));
  }
  static fromNumber(t, a) {
    if (isNaN(t))
      return a ? K.UZERO : K.ZERO;
    if (a) {
      if (t < 0)
        return K.UZERO;
      if (t >= Wl)
        return K.MAX_UNSIGNED_VALUE;
    } else {
      if (t <= -qf)
        return K.MIN_VALUE;
      if (t + 1 >= qf)
        return K.MAX_VALUE;
    }
    return t < 0 ? K.fromNumber(-t, a).neg() : K.fromBits(t % Xa | 0, t / Xa | 0, a);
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
        const h = K.fromNumber(Math.pow(n, c));
        f = f.mul(h).add(K.fromNumber(l));
      } else
        f = f.mul(s), f = f.add(K.fromNumber(l));
    }
    return f.unsigned = a, f;
  }
  static fromStringStrict(t, a, n) {
    let i = !1;
    if (typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), t.trim() !== t)
      throw new J(`Input: '${t}' contains leading and/or trailing whitespace`);
    if (!Ry(t, n))
      throw new J(`Input: '${t}' contains invalid characters for radix: ${n}`);
    const s = Ul(t), f = K._fromString(s, i, n);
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
    let h = 0, u = 0, d = 0, p = 0;
    return p += s + l, d += p >>> 16, p &= 65535, d += i + c, u += d >>> 16, d &= 65535, u += n + o, h += u >>> 16, u &= 65535, h += a + f, h &= 65535, K.fromBits(d << 16 | p, h << 16 | u, this.unsigned);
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
    if (hr) {
      if (!this.unsigned && this.high === -2147483648 && t.low === -1 && t.high === -1)
        return this;
      const s = (this.unsigned ? hr.div_u : hr.div_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(s, hr.get_high(), this.unsigned);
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
    if (K.isLong(t) || (t = K.fromValue(t)), hr) {
      const a = (this.unsigned ? hr.rem_u : hr.rem_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(a, hr.get_high(), this.unsigned);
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
    if (K.isLong(t) || (t = K.fromValue(t)), hr) {
      const x = hr.mul(this.low, this.high, t.low, t.high);
      return K.fromBits(x, hr.get_high(), this.unsigned);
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
    let h = 0, u = 0, d = 0, p = 0;
    return p += s * l, d += p >>> 16, p &= 65535, d += i * l, u += d >>> 16, d &= 65535, d += s * c, u += d >>> 16, d &= 65535, u += n * l, h += u >>> 16, u &= 65535, u += i * c, h += u >>> 16, u &= 65535, u += s * o, h += u >>> 16, u &= 65535, h += a * l + n * c + i * o + s * f, h &= 65535, K.fromBits(d << 16 | p, h << 16 | u, this.unsigned);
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
    return this.unsigned ? (this.high >>> 0) * Xa + (this.low >>> 0) : this.high * Xa + (this.low >>> 0);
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
    if (t.$numberLong.length > Ly)
      throw new J("$numberLong string is too long");
    if (!My.test(t.$numberLong))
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
de(K, "TWO_PWR_24", K.fromInt(Py)), de(K, "MAX_UNSIGNED_VALUE", K.fromBits(-1, -1, !0)), de(K, "ZERO", K.fromInt(0)), de(K, "UZERO", K.fromInt(0, !0)), de(K, "ONE", K.fromInt(1)), de(K, "UONE", K.fromInt(1, !0)), de(K, "NEG_ONE", K.fromInt(-1)), de(K, "MAX_VALUE", K.fromBits(-1, 2147483647, !1)), de(K, "MIN_VALUE", K.fromBits(0, -2147483648, !1));
let me = K;
const Uy = /^(\+|-)?(\d+|(\d*\.\d*))?(E|e)?([-+])?(\d+)?$/, Wy = /^(\+|-)?(Infinity|inf)$/i, Hy = /^(\+|-)?NaN$/i, Wa = 6111, wn = -6176, to = 6176, ro = 34, ms = X.fromNumberArray([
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
].reverse()), ao = X.fromNumberArray([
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
].reverse()), no = X.fromNumberArray([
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
].reverse()), $y = /^([-+])?(\d+)?$/, Vy = 31, io = 16383, zy = 30, jy = 31;
function so(e) {
  return !isNaN(parseInt(e, 10));
}
function Gy(e) {
  const r = me.fromNumber(1e9);
  let t = me.fromNumber(0);
  if (!e.parts[0] && !e.parts[1] && !e.parts[2] && !e.parts[3])
    return { quotient: e, rem: t };
  for (let a = 0; a <= 3; a++)
    t = t.shiftLeft(32), t = t.add(new me(e.parts[a], 0)), e.parts[a] = t.div(r).low, t = t.modulo(r);
  return { quotient: e, rem: t };
}
function Xy(e, r) {
  if (!e && !r)
    return { high: me.fromNumber(0), low: me.fromNumber(0) };
  const t = e.shiftRightUnsigned(32), a = new me(e.getLowBits(), 0), n = r.shiftRightUnsigned(32), i = new me(r.getLowBits(), 0);
  let s = t.multiply(n), f = t.multiply(i);
  const o = a.multiply(n);
  let c = a.multiply(i);
  return s = s.add(f.shiftRightUnsigned(32)), f = new me(f.getLowBits(), 0).add(o).add(c.shiftRightUnsigned(32)), s = s.add(f.shiftRightUnsigned(32)), c = f.shiftLeft(32).add(new me(c.getLowBits(), 0)), { high: s, low: c };
}
function Yy(e, r) {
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
    else if (t instanceof Uint8Array || tn(t)) {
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
    let n = !1, i = !1, s = !1, f = !1, o = 0, c = 0, l = 0, h = 0, u = 0;
    const d = [0];
    let p = 0, x = 0, g = 0, w = 0, E = new me(0, 0), v = new me(0, 0), N = 0, S = 0;
    if (t.length >= 7e3)
      throw new J("" + t + " not a valid Decimal128 string");
    const I = t.match(Uy), k = t.match(Wy), U = t.match(Hy);
    if (!I && !k && !U || t.length === 0)
      throw new J("" + t + " not a valid Decimal128 string");
    if (I) {
      const B = I[2], Y = I[4], he = I[5], W = I[6];
      Y && W === void 0 && wr(t, "missing exponent power"), Y && B === void 0 && wr(t, "missing exponent base"), Y === void 0 && (he || W) && wr(t, "missing e before exponent");
    }
    if ((t[S] === "+" || t[S] === "-") && (i = !0, n = t[S++] === "-"), !so(t[S]) && t[S] !== ".") {
      if (t[S] === "i" || t[S] === "I")
        return new Vt(n ? ao : no);
      if (t[S] === "N")
        return new Vt(ms);
    }
    for (; so(t[S]) || t[S] === "."; ) {
      if (t[S] === ".") {
        s && wr(t, "contains multiple periods"), s = !0, S = S + 1;
        continue;
      }
      p < ro && (t[S] !== "0" || f) && (f || (u = c), f = !0, d[x++] = parseInt(t[S], 10), p = p + 1), f && (l = l + 1), s && (h = h + 1), c = c + 1, S = S + 1;
    }
    if (s && !c)
      throw new J("" + t + " not a valid Decimal128 string");
    if (t[S] === "e" || t[S] === "E") {
      const B = t.substr(++S).match($y);
      if (!B || !B[2])
        return new Vt(ms);
      w = parseInt(B[0], 10), S = S + B[0].length;
    }
    if (t[S])
      return new Vt(ms);
    if (!p)
      d[0] = 0, l = 1, p = 1, o = 0;
    else if (g = p - 1, o = l, o !== 1)
      for (; t[u + o - 1 + Number(i) + Number(s)] === "0"; )
        o = o - 1;
    for (w <= h && h > w + 16384 ? w = wn : w = w - h; w > Wa; ) {
      if (g = g + 1, g >= ro) {
        if (o === 0) {
          w = Wa;
          break;
        }
        wr(t, "overflow");
      }
      w = w - 1;
    }
    if (a.allowRounding) {
      for (; w < wn || p < l; ) {
        if (g === 0 && o < p) {
          w = wn, o = 0;
          break;
        }
        if (p < l ? l = l - 1 : g = g - 1, w < Wa)
          w = w + 1;
        else {
          if (d.join("").match(/^0+$/)) {
            w = Wa;
            break;
          }
          wr(t, "overflow");
        }
      }
      if (g + 1 < o) {
        let B = c;
        s && (u = u + 1, B = B + 1), i && (u = u + 1, B = B + 1);
        const Y = parseInt(t[u + g + 1], 10);
        let he = 0;
        if (Y >= 5 && (he = 1, Y === 5)) {
          he = d[g] % 2 === 1 ? 1 : 0;
          for (let W = u + g + 2; W < B; W++)
            if (parseInt(t[W], 10)) {
              he = 1;
              break;
            }
        }
        if (he) {
          let W = g;
          for (; W >= 0 && ++d[W] > 9; W--)
            if (d[W] = 0, W === 0)
              if (w < Wa)
                w = w + 1, d[W] = 1;
              else
                return new Vt(n ? ao : no);
        }
      }
    } else {
      for (; w < wn || p < l; ) {
        if (g === 0) {
          if (o === 0) {
            w = wn;
            break;
          }
          wr(t, "exponent underflow");
        }
        p < l ? (t[l - 1 + Number(i) + Number(s)] !== "0" && o !== 0 && wr(t, "inexact rounding"), l = l - 1) : (d[g] !== 0 && wr(t, "inexact rounding"), g = g - 1), w < Wa ? w = w + 1 : wr(t, "overflow");
      }
      g + 1 < o && (s && (u = u + 1), i && (u = u + 1), parseInt(t[u + g + 1], 10) !== 0 && wr(t, "inexact rounding"));
    }
    if (E = me.fromNumber(0), v = me.fromNumber(0), o === 0)
      E = me.fromNumber(0), v = me.fromNumber(0);
    else if (g < 17) {
      let B = 0;
      for (v = me.fromNumber(d[B++]), E = new me(0, 0); B <= g; B++)
        v = v.multiply(me.fromNumber(10)), v = v.add(me.fromNumber(d[B]));
    } else {
      let B = 0;
      for (E = me.fromNumber(d[B++]); B <= g - 17; B++)
        E = E.multiply(me.fromNumber(10)), E = E.add(me.fromNumber(d[B]));
      for (v = me.fromNumber(d[B++]); B <= g; B++)
        v = v.multiply(me.fromNumber(10)), v = v.add(me.fromNumber(d[B]));
    }
    const C = Xy(E, me.fromString("100000000000000000"));
    C.low = C.low.add(v), Yy(C.low, v) && (C.high = C.high.add(me.fromNumber(1))), N = w + to;
    const D = { low: me.fromNumber(0), high: me.fromNumber(0) };
    C.high.shiftRightUnsigned(49).and(me.fromNumber(1)).equals(me.fromNumber(1)) ? (D.high = D.high.or(me.fromNumber(3).shiftLeft(61)), D.high = D.high.or(me.fromNumber(N).and(me.fromNumber(16383).shiftLeft(47))), D.high = D.high.or(C.high.and(me.fromNumber(140737488355327)))) : (D.high = D.high.or(me.fromNumber(N & 16383).shiftLeft(49)), D.high = D.high.or(C.high.and(me.fromNumber(562949953421311)))), D.low = C.low, n && (D.high = D.high.or(me.fromString("9223372036854775808")));
    const M = X.allocateUnsafe(16);
    return S = 0, M[S++] = D.low.low & 255, M[S++] = D.low.low >> 8 & 255, M[S++] = D.low.low >> 16 & 255, M[S++] = D.low.low >> 24 & 255, M[S++] = D.low.high & 255, M[S++] = D.low.high >> 8 & 255, M[S++] = D.low.high >> 16 & 255, M[S++] = D.low.high >> 24 & 255, M[S++] = D.high.low & 255, M[S++] = D.high.low >> 8 & 255, M[S++] = D.high.low >> 16 & 255, M[S++] = D.high.low >> 24 & 255, M[S++] = D.high.high & 255, M[S++] = D.high.high >> 8 & 255, M[S++] = D.high.high >> 16 & 255, M[S++] = D.high.high >> 24 & 255, new Vt(M);
  }
  toString() {
    let t, a = 0;
    const n = new Array(36);
    for (let S = 0; S < n.length; S++)
      n[S] = 0;
    let i = 0, s = !1, f, o = { parts: [0, 0, 0, 0] }, c, l;
    const h = [];
    i = 0;
    const u = this.bytes, d = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, p = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, x = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, g = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24;
    i = 0, {
      low: new me(d, p),
      high: new me(x, g)
    }.high.lessThan(me.ZERO) && h.push("-");
    const E = g >> 26 & Vy;
    if (E >> 3 === 3) {
      if (E === zy)
        return h.join("") + "Infinity";
      if (E === jy)
        return "NaN";
      t = g >> 15 & io, f = 8 + (g >> 14 & 1);
    } else
      f = g >> 14 & 7, t = g >> 17 & io;
    const v = t - to;
    if (o.parts[0] = (g & 16383) + ((f & 15) << 14), o.parts[1] = x, o.parts[2] = p, o.parts[3] = d, o.parts[0] === 0 && o.parts[1] === 0 && o.parts[2] === 0 && o.parts[3] === 0)
      s = !0;
    else
      for (l = 3; l >= 0; l--) {
        let S = 0;
        const I = Gy(o);
        if (o = I.quotient, S = I.rem.low, !!S)
          for (c = 8; c >= 0; c--)
            n[l * 9 + c] = S % 10, S = Math.floor(S / 10);
      }
    if (s)
      a = 1, n[i] = 0;
    else
      for (a = 36; !n[i]; )
        a = a - 1, i = i + 1;
    const N = a - 1 + v;
    if (N >= 34 || N <= -7 || v > 0) {
      if (a > 34)
        return h.push("0"), v > 0 ? h.push(`E+${v}`) : v < 0 && h.push(`E${v}`), h.join("");
      h.push(`${n[i++]}`), a = a - 1, a && h.push(".");
      for (let S = 0; S < a; S++)
        h.push(`${n[i++]}`);
      h.push("E"), N > 0 ? h.push(`+${N}`) : h.push(`${N}`);
    } else if (v >= 0)
      for (let S = 0; S < a; S++)
        h.push(`${n[i++]}`);
    else {
      let S = a + v;
      if (S > 0)
        for (let I = 0; I < S; I++)
          h.push(`${n[i++]}`);
      else
        h.push("0");
      for (h.push("."); S++ < 0; )
        h.push("0");
      for (let I = 0; I < a - Math.max(S - 1, 0); I++)
        h.push(`${n[i++]}`);
    }
    return h.join("");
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
class _r extends nr {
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
      return new _r(NaN);
    if (t === "Infinity")
      return new _r(1 / 0);
    if (t === "-Infinity")
      return new _r(-1 / 0);
    if (!Number.isFinite(a))
      throw new J(`Input: ${t} is not representable as a Double`);
    if (t.trim() !== t)
      throw new J(`Input: '${t}' contains whitespace`);
    if (t === "")
      throw new J("Input is an empty string");
    if (/[^-0-9.+eE]/.test(t))
      throw new J(`Input: '${t}' is not in decimal or exponential notation`);
    return new _r(a);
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
    return a && a.relaxed ? n : new _r(n);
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
    const a = Ul(t), n = Number(t);
    if (ii < n)
      throw new J(`Input: '${t}' is larger than the maximum value for Int32`);
    if (si > n)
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
class cn extends nr {
  get _bsontype() {
    return "MaxKey";
  }
  toExtendedJSON() {
    return { $maxKey: 1 };
  }
  static fromExtendedJSON() {
    return new cn();
  }
  inspect() {
    return "new MaxKey()";
  }
}
class ln extends nr {
  get _bsontype() {
    return "MinKey";
  }
  toExtendedJSON() {
    return { $minKey: 1 };
  }
  static fromExtendedJSON() {
    return new ln();
  }
  inspect() {
    return "new MinKey()";
  }
}
const _n = /* @__PURE__ */ new WeakMap(), Zt = [];
for (let e = 0; e < 256; e++)
  Zt.push(e.toString(16).padStart(2, "0"));
const Zi = new Int8Array(103);
for (let e = 48; e <= 57; e++)
  Zi[e] = e - 48;
for (let e = 65; e <= 70; e++)
  Zi[e] = e - 55;
for (let e = 97; e <= 102; e++)
  Zi[e] = e - 87;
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
        this.setFromHex(n), He.cacheHexString && _n.set(this, n);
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
    const a = Zi;
    this.i0 = a[t.charCodeAt(0)] << 20 | a[t.charCodeAt(1)] << 16 | a[t.charCodeAt(2)] << 12 | a[t.charCodeAt(3)] << 8 | a[t.charCodeAt(4)] << 4 | a[t.charCodeAt(5)], this.i1 = a[t.charCodeAt(6)] << 20 | a[t.charCodeAt(7)] << 16 | a[t.charCodeAt(8)] << 12 | a[t.charCodeAt(9)] << 8 | a[t.charCodeAt(10)] << 4 | a[t.charCodeAt(11)], this.i2 = a[t.charCodeAt(12)] << 20 | a[t.charCodeAt(13)] << 16 | a[t.charCodeAt(14)] << 12 | a[t.charCodeAt(15)] << 8 | a[t.charCodeAt(16)] << 4 | a[t.charCodeAt(17)], this.i3 = a[t.charCodeAt(18)] << 20 | a[t.charCodeAt(19)] << 16 | a[t.charCodeAt(20)] << 12 | a[t.charCodeAt(21)] << 8 | a[t.charCodeAt(22)] << 4 | a[t.charCodeAt(23)];
  }
  get id() {
    const t = X.allocateUnsafe(12);
    return t[0] = this.i0 >>> 16 & 255, t[1] = this.i0 >>> 8 & 255, t[2] = this.i0 & 255, t[3] = this.i1 >>> 16 & 255, t[4] = this.i1 >>> 8 & 255, t[5] = this.i1 & 255, t[6] = this.i2 >>> 16 & 255, t[7] = this.i2 >>> 8 & 255, t[8] = this.i2 & 255, t[9] = this.i3 >>> 16 & 255, t[10] = this.i3 >>> 8 & 255, t[11] = this.i3 & 255, t;
  }
  set id(t) {
    const a = t instanceof Uint8Array ? t : X.toLocalBufferType(t);
    this.setFromBytes(a), He.cacheHexString && _n.set(this, X.toHex(a));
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
      const f = _n.get(this);
      if (f)
        return f;
    }
    const t = this.i0, a = this.i1, n = this.i2, i = this.i3, s = Zt[t >>> 16 & 255] + Zt[t >>> 8 & 255] + Zt[t & 255] + Zt[a >>> 16 & 255] + Zt[a >>> 8 & 255] + Zt[a & 255] + Zt[n >>> 16 & 255] + Zt[n >>> 8 & 255] + Zt[n & 255] + Zt[i >>> 16 & 255] + Zt[i >>> 8 & 255] + Zt[i & 255];
    return He.cacheHexString && _n.set(this, s), s;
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
    return He.cacheHexString && _n.has(this);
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
let Oa = He;
function Ky(e, r, t) {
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
    const c = Array.isArray(f), l = !c && (f instanceof Map || Yi(f));
    let h = f;
    if (!c && !l && typeof (f == null ? void 0 : f.toBSON) == "function" && (h = f.toBSON()), c) {
      const u = h;
      for (let d = 0; d < u.length; d++)
        i += vs(d.toString(), u[d], r, !0, o, a, n);
    } else if (l)
      for (const [u, d] of h)
        i += vs(u, d, r, !1, o, a, n);
    else
      for (const u of Object.keys(h))
        i += vs(u, h[u], r, !1, o, a, n);
  }
  return i;
}
function vs(e, r, t = !1, a = !1, n = !1, i, s) {
  switch (typeof (r == null ? void 0 : r.toBSON) == "function" && (r = r.toBSON()), typeof r) {
    case "string":
      return 1 + X.utf8ByteLength(e) + 1 + 4 + X.utf8ByteLength(r) + 1;
    case "number":
      return Math.floor(r) === r && r >= Al && r <= kl && !Object.is(r, -0) && r >= si && r <= ii ? X.utf8ByteLength(e) + 1 + 5 : X.utf8ByteLength(e) + 1 + 9;
    case "undefined":
      return a || !n ? X.utf8ByteLength(e) + 1 + 1 : 0;
    case "boolean":
      return X.utf8ByteLength(e) + 1 + 2;
    case "object":
      if (r != null && typeof r._bsontype == "string" && r[Ki] !== ni)
        throw new Ji();
      if (r == null || r._bsontype === "MinKey" || r._bsontype === "MaxKey")
        return X.utf8ByteLength(e) + 1 + 1;
      if (r._bsontype === "ObjectId")
        return X.utf8ByteLength(e) + 1 + 13;
      if (r instanceof Date || Li(r))
        return X.utf8ByteLength(e) + 1 + 9;
      if (ArrayBuffer.isView(r) || r instanceof ArrayBuffer || S0(r))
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
        return f.sub_type === dt.SUBTYPE_BYTE_ARRAY ? X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1 + 4) : X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1);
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
          if (r instanceof RegExp || Pi(r))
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
function Jy(e) {
  return e.split("").sort().join("");
}
class Sr extends nr {
  constructor(t, a) {
    super();
    de(this, "pattern");
    de(this, "options");
    if (this.pattern = t, this.options = Jy(a ?? ""), this.pattern.indexOf("\0") !== -1)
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
        return new Sr(t.$regex, Sr.parseOptions(t.$options));
    if ("$regularExpression" in t)
      return new Sr(t.$regularExpression.pattern, Sr.parseOptions(t.$regularExpression.options));
    throw new J(`Unexpected BSONRegExp EJSON object form: ${JSON.stringify(t)}`);
  }
  inspect(t, a, n) {
    const i = _y(a) ?? ((o) => o);
    n ?? (n = ar);
    const s = i(n(this.pattern), "regexp"), f = i(n(this.options), "regexp");
    return `new BSONRegExp(${s}, ${f})`;
  }
}
class hn extends nr {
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
    return new hn(t.$symbol);
  }
  inspect(t, a, n) {
    return n ?? (n = ar), `new BSONSymbol(${n(this.value, a)})`;
  }
}
const Zy = me, ea = class ea extends Zy {
  get _bsontype() {
    return "Timestamp";
  }
  get [on]() {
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
    else if (me.isLong(r))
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
    return new ea(me.fromInt(r, !0));
  }
  static fromNumber(r) {
    return new ea(me.fromNumber(r, !0));
  }
  static fromBits(r, t) {
    return new ea({ i: r, t });
  }
  static fromString(r, t) {
    return new ea(me.fromString(r, !0, t));
  }
  toExtendedJSON() {
    return { $timestamp: { t: this.t, i: this.i } };
  }
  static fromExtendedJSON(r) {
    const t = me.isLong(r.$timestamp.i) ? r.$timestamp.i.getLowBitsUnsigned() : r.$timestamp.i, a = me.isLong(r.$timestamp.t) ? r.$timestamp.t.getLowBitsUnsigned() : r.$timestamp.t;
    return new ea({ t: a, i: t });
  }
  inspect(r, t, a) {
    a ?? (a = ar);
    const n = a(this.t, t), i = a(this.i, t);
    return `new Timestamp({ t: ${n}, i: ${i} })`;
  }
};
de(ea, "MAX_VALUE", me.MAX_UNSIGNED_VALUE);
let rn = ea;
const qy = me.fromNumber(kl), Qy = me.fromNumber(Al);
function Hl(e, r, t) {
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
  return eE(e, a, r, t);
}
const fo = /^\$ref$|^\$id$|^\$db$/;
function oo(e, r, t) {
  r === "__proto__" ? Object.defineProperty(e, r, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[r] = t;
}
function co(e) {
  if (Ml(e)) {
    const { $ref: r, $id: t, $db: a, ...n } = e;
    return new Xr(r, t, a, n);
  }
  return e;
}
function eE(e, r, t, a = !1) {
  t = { ...t };
  const n = t.fieldsAsRaw == null ? null : t.fieldsAsRaw, i = t.raw == null ? !1 : t.raw, s = typeof t.bsonRegExp == "boolean" ? t.bsonRegExp : !1, f = t.promoteBuffers ?? !1, o = t.promoteLongs ?? !0, c = t.promoteValues ?? !0, l = t.useBigInt64 ?? !1;
  if (l && !c)
    throw new J("Must either request bigint or Long for int64 deserialization");
  if (l && !o)
    throw new J("Must either request bigint or Long for int64 deserialization");
  const h = t.validation == null ? { utf8: !0 } : t.validation;
  let u = !0, d, p;
  const x = h.utf8;
  if (typeof x == "boolean")
    d = x;
  else {
    u = !1;
    const C = Object.keys(x).map(function(D) {
      return x[D];
    });
    if (C.length === 0)
      throw new J("UTF-8 validation setting cannot be empty");
    if (typeof C[0] != "boolean")
      throw new J("Invalid UTF-8 validation option, must specify boolean values");
    if (d = C[0], !C.every((D) => D === d))
      throw new J("Invalid UTF-8 validation option - keys must be all true or all false");
  }
  if (!u) {
    p = /* @__PURE__ */ new Set();
    for (const C of Object.keys(x))
      p.add(C);
  }
  const g = r;
  if (e.length < 5)
    throw new J("corrupt bson message < 5 bytes long");
  const w = _e.getInt32LE(e, r);
  if (r += 4, w < 5 || w > e.length)
    throw new J("corrupt bson message");
  const E = a ? [] : {};
  let v = 0, N = a ? !1 : null, S = null, I = E, k = a;
  for (; ; ) {
    const C = e[r++];
    if (C === 0)
      if (S)
        if (r === S.lastIndex) {
          const W = S;
          S = W.prev, S === null ? (I = E, k = a) : (I = S.holdingDocument, k = S.isArray);
          let ee = W.holdingDocument;
          switch (W.elementType) {
            case Dn:
              W.isPossibleDBRef && (ee = co(ee));
              break;
            case kn:
              break;
            case Ei:
              ee = new ca(W.functionString, W.holdingDocument);
              break;
            default:
              throw new J("Unexpected element type in frame stack");
          }
          oo(I, W.propertyName, ee);
          continue;
        } else
          throw S.elementType === kn ? new J("corrupted array bson") : new J("Bad BSON Document: object not properly terminated");
      else
        break;
    let D = r;
    for (; e[D] !== 0 && D < e.length; )
      D++;
    if (D >= e.byteLength)
      throw new J("Bad BSON Document: illegal CString");
    const M = k ? S !== null ? S.arrayIndex++ : v++ : X.toUTF8(e, r, D, !1);
    let B;
    S !== null ? B = S.validationSetting : u || p != null && p.has(M) ? B = d : B = !d, S !== null ? S.isPossibleDBRef !== !1 && typeof M == "string" && M[0] === "$" && (S.isPossibleDBRef = fo.test(M)) : N !== !1 && M[0] === "$" && (N = fo.test(M));
    let Y, he = !1;
    if (r = D + 1, C === Fl) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      Y = X.toUTF8(e, r, r + W - 1, B), r = r + W;
    } else if (C === bl)
      Y = new Oa(e, r), r = r + 12;
    else if (C === Kn && c === !1)
      Y = new la(_e.getInt32LE(e, r)), r += 4;
    else if (C === Kn)
      Y = _e.getInt32LE(e, r), r += 4;
    else if (C === T0)
      Y = _e.getFloat64LE(e, r), r += 8, c === !1 && (Y = new _r(Y));
    else if (C === Ol) {
      const W = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
      r += 8, Y = new Date(new me(W, ee).toNumber());
    } else if (C === Cl) {
      if (e[r] !== 0 && e[r] !== 1)
        throw new J("illegal boolean type value");
      Y = e[r++] === 1;
    } else if (C === Dn) {
      const W = _e.getInt32LE(e, r);
      if (W < 5 || W > e.length - r)
        throw new J("bad embedded document length in bson");
      if (i || ((S == null ? void 0 : S.raw) ?? !1))
        Y = e.subarray(r, r + W), r = r + W;
      else {
        he = !0;
        const ee = {
          holdingDocument: {},
          elementType: Dn,
          propertyName: M,
          functionString: null,
          lastIndex: r + W,
          isArray: !1,
          arrayIndex: 0,
          raw: !1,
          isPossibleDBRef: null,
          validationSetting: B,
          prev: S
        };
        S = ee, I = ee.holdingDocument, k = !1, r = r + 4;
      }
    } else if (C === kn) {
      const W = _e.getInt32LE(e, r);
      if (W < 5 || W > e.length - r)
        throw new J("bad embedded array length in bson");
      const ee = r + W, ae = !!(n && n[M]) || ((S == null ? void 0 : S.raw) ?? !1);
      he = !0;
      const Re = {
        holdingDocument: [],
        elementType: kn,
        propertyName: M,
        functionString: null,
        lastIndex: ee,
        isArray: !0,
        arrayIndex: 0,
        raw: ae,
        isPossibleDBRef: !1,
        validationSetting: B,
        prev: S
      };
      S = Re, I = Re.holdingDocument, k = !0, r = r + 4;
    } else if (C === yy)
      Y = void 0;
    else if (C === A0)
      Y = null;
    else if (C === b0)
      if (l)
        Y = _e.getBigInt64LE(e, r), r += 8;
      else {
        const W = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
        r += 8;
        const ae = new me(W, ee);
        o && c === !0 ? Y = ae.lessThanOrEqual(qy) && ae.greaterThanOrEqual(Qy) ? ae.toNumber() : ae : Y = ae;
      }
    else if (C === Bl) {
      const W = X.allocateUnsafe(16);
      for (let ee = 0; ee < 16; ee++)
        W[ee] = e[r + ee];
      r = r + 16, Y = new Vt(W);
    } else if (C === k0) {
      let W = _e.getInt32LE(e, r);
      r += 4;
      const ee = W, ae = e[r++];
      if (W < 0)
        throw new J("Negative binary type element size found");
      if (W > e.byteLength)
        throw new J("Binary type size larger than document size");
      if (ae === dt.SUBTYPE_BYTE_ARRAY) {
        if (W = _e.getInt32LE(e, r), r += 4, W < 0)
          throw new J("Negative binary type element size found for subtype 0x02");
        if (W > ee - 4)
          throw new J("Binary type with subtype 0x02 contains too long binary size");
        if (W < ee - 4)
          throw new J("Binary type with subtype 0x02 contains too short binary size");
      }
      f && c ? Y = X.toLocalBufferType(e.subarray(r, r + W)) : (Y = new dt(e.subarray(r, r + W), ae), ae === C0 && Bt.isValid(Y) && (Y = Y.toUUID())), r = r + W;
    } else if (C === Mi && s === !1) {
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
    } else if (C === Mi && s === !0) {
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
      r = D + 1, Y = new Sr(W, ee);
    } else if (C === Il) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      Y = c ? ee : new hn(ee), r = r + W;
    } else if (C === Nl)
      Y = new rn({
        i: _e.getUint32LE(e, r),
        t: _e.getUint32LE(e, r + 4)
      }), r += 8;
    else if (C === Dl)
      Y = new ln();
    else if (C === Rl)
      Y = new cn();
    else if (C === F0) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      Y = new ca(ee), r = r + W;
    } else if (C === Ei) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W < 13)
        throw new J("code_w_scope total size shorter minimum expected length");
      const ee = _e.getInt32LE(e, r);
      if (r += 4, ee <= 0 || ee > e.length - r || e[r + ee - 1] !== 0)
        throw new J("bad string length in bson");
      const ae = X.toUTF8(e, r, r + ee - 1, B);
      r = r + ee;
      const Re = r, H = _e.getInt32LE(e, r);
      if (H < 5 || H > e.length - r)
        throw new J("bad scope document size in code_w_scope");
      if (W < 8 + H + ee)
        throw new J("code_w_scope total size is too short, truncating scope");
      if (W > 8 + H + ee)
        throw new J("code_w_scope total size is too long, clips outer document");
      he = !0;
      const ye = {
        holdingDocument: {},
        elementType: Ei,
        propertyName: M,
        functionString: ae,
        lastIndex: Re + H,
        isArray: !1,
        arrayIndex: 0,
        raw: !1,
        isPossibleDBRef: null,
        validationSetting: B,
        prev: S
      };
      S = ye, I = ye.holdingDocument, k = !1, r = r + 4;
    } else if (C === Ey) {
      const W = _e.getInt32LE(e, r);
      if (r += 4, W <= 0 || W > e.length - r || e[r + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, r, r + W - 1, B);
      r = r + W;
      const ae = X.allocateUnsafe(12);
      for (let H = 0; H < 12; H++)
        ae[H] = e[r + H];
      const Re = new Oa(ae);
      r = r + 12, Y = new Xr(ee, Re);
    } else
      throw new J(`Detected unknown BSON type ${C.toString(16)} for fieldname "${M}"`);
    he || oo(I, M, Y);
  }
  if (S !== null)
    throw new J("corrupted bson, more objects expected based on the current document size");
  const U = E;
  if (w !== r - g)
    throw a ? new J("corrupt array bson") : new J("corrupt object bson");
  return N ? co(U) : U;
}
const O0 = /\x00/, tE = /* @__PURE__ */ new Set(["$db", "$ref", "$id", "$clusterTime"]);
function rE(e, r, t, a) {
  e[a++] = Fl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n + 1, e[a - 1] = 0;
  const i = X.encodeUTF8Into(e, t, a + 4);
  return _e.setInt32LE(e, a, i + 1), a = a + 4 + i, e[a++] = 0, a;
}
function aE(e, r, t, a) {
  const i = !Object.is(t, -0) && Number.isSafeInteger(t) && t <= ii && t >= si ? Kn : T0;
  e[a++] = i;
  const s = X.encodeUTF8Into(e, r, a);
  return a = a + s, e[a++] = 0, i === Kn ? a += _e.setInt32LE(e, a, t) : a += _e.setFloat64LE(e, a, t), a;
}
function nE(e, r, t, a) {
  e[a++] = b0;
  const n = X.encodeUTF8Into(e, r, a);
  return a += n, e[a++] = 0, a += _e.setBigInt64LE(e, a, t), a;
}
function lo(e, r, t, a) {
  e[a++] = A0;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function iE(e, r, t, a) {
  e[a++] = Cl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, e[a++] = t ? 1 : 0, a;
}
function sE(e, r, t, a) {
  e[a++] = Ol;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = me.fromNumber(t.getTime()), s = i.getLowBits(), f = i.getHighBits();
  return a += _e.setInt32LE(e, a, s), a += _e.setInt32LE(e, a, f), a;
}
function fE(e, r, t, a) {
  e[a++] = Mi;
  const n = X.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.source && t.source.match(O0) != null)
    throw new J("value " + t.source + " must not contain null bytes");
  return a = a + X.encodeUTF8Into(e, t.source, a), e[a++] = 0, t.ignoreCase && (e[a++] = 105), t.global && (e[a++] = 115), t.multiline && (e[a++] = 109), e[a++] = 0, a;
}
function oE(e, r, t, a) {
  e[a++] = Mi;
  const n = X.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.pattern.match(O0) != null)
    throw new J("pattern " + t.pattern + " must not contain null bytes");
  a = a + X.encodeUTF8Into(e, t.pattern, a), e[a++] = 0;
  const i = t.options.split("").sort().join("");
  return a = a + X.encodeUTF8Into(e, i, a), e[a++] = 0, a;
}
function cE(e, r, t, a) {
  t === null ? e[a++] = A0 : t[on] === "MinKey" ? e[a++] = Dl : e[a++] = Rl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function lE(e, r, t, a) {
  e[a++] = bl;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += t.serializeInto(e, a), a;
}
function hE(e, r, t, a) {
  e[a++] = k0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.length;
  if (a += _e.setInt32LE(e, a, i), e[a++] = Sy, i <= 16)
    for (let s = 0; s < i; s++)
      e[a + s] = t[s];
  else
    e.set(t, a);
  return a = a + i, a;
}
function uE(e, r, t, a) {
  e[a++] = Bl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  for (let i = 0; i < 16; i++)
    e[a + i] = t.bytes[i];
  return a + 16;
}
function dE(e, r, t, a) {
  e[a++] = t[on] === "Long" ? b0 : Nl;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.getLowBits(), s = t.getHighBits();
  return a += _e.setInt32LE(e, a, i), a += _e.setInt32LE(e, a, s), a;
}
function xE(e, r, t, a) {
  t = t.valueOf(), e[a++] = Kn;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setInt32LE(e, a, t), a;
}
function pE(e, r, t, a) {
  e[a++] = T0;
  const n = X.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setFloat64LE(e, a, t.value), a;
}
function gE(e, r, t, a) {
  e[a++] = F0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.toString(), s = X.encodeUTF8Into(e, i, a + 4) + 1;
  return _e.setInt32LE(e, a, s), a = a + 4 + s - 1, e[a++] = 0, a;
}
function mE(e, r, t, a) {
  e[a++] = k0;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.buffer;
  let s = t.position;
  if (t.sub_type === dt.SUBTYPE_BYTE_ARRAY && (s = s + 4), a += _e.setInt32LE(e, a, s), e[a++] = t.sub_type, t.sub_type === dt.SUBTYPE_BYTE_ARRAY && (s = s - 4, a += _e.setInt32LE(e, a, s)), t.sub_type === dt.SUBTYPE_VECTOR && Mr(t), s <= 16)
    for (let f = 0; f < s; f++)
      e[a + f] = i[f];
  else
    e.set(i, a);
  return a = a + t.position, a;
}
function vE(e, r, t, a) {
  e[a++] = Il;
  const n = X.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = X.encodeUTF8Into(e, t.value, a + 4) + 1;
  return _e.setInt32LE(e, a, i), a = a + 4 + i - 1, e[a++] = 0, a;
}
function yi(e, r, t, a, n, i) {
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
  if (e instanceof Map || Yi(e))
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
function $l(e, r, t, a, n, i, s) {
  if (s == null) {
    if (r == null)
      return e[0] = 5, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, 5;
    if (Array.isArray(r))
      throw new J("serialize does not support an array as the root input");
    if (typeof r != "object")
      throw new J("serialize does not support non-object as the root input");
    if ("_bsontype" in r && typeof r._bsontype == "string")
      throw new J("BSON types cannot be serialized as a document");
    if (Li(r) || Pi(r) || tn(r) || S0(r))
      throw new J("date, regexp, typedarray, and arraybuffer cannot be BSON documents");
    s = /* @__PURE__ */ new Set();
  }
  s.add(r);
  let f = yi(r, a, null, null, t, i), o = a + 4;
  for (; f !== null; ) {
    const c = f;
    let l, h;
    if (c.mapIterator !== null) {
      const d = c.mapIterator.next();
      if (d.done) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      l = d.value[0], h = d.value[1];
    } else if (c.keys !== null) {
      if (c.keyIndex >= c.keys.length) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      l = c.keys[c.keyIndex++], h = c.iterTarget[l];
    } else {
      const d = c.iterTarget;
      if (c.keyIndex >= d.length) {
        e[o++] = 0, _e.setInt32LE(e, c.objectSizeIndex, o - c.objectSizeIndex), c.codeSizeIndex !== null && _e.setInt32LE(e, c.codeSizeIndex, o - c.codeSizeIndex), s.delete(c.sourceObject), f = c.prev;
        continue;
      }
      const p = c.keyIndex++;
      l = String(p), h = d[p];
    }
    if (typeof (h == null ? void 0 : h.toBSON) == "function" && (h = h.toBSON()), !c.isArray && typeof l == "string" && !(l[0] === "$" && tE.has(l))) {
      if (O0.test(l))
        throw new J("key " + l + " must not contain null bytes");
      if (c.checkKeys) {
        if (l[0] === "$")
          throw new J("key " + l + " must not start with '$'");
        if (l.includes("."))
          throw new J("key " + l + " must not contain '.'");
      }
    }
    const u = typeof h;
    if (h === void 0)
      (c.isArray || c.ignoreUndefined === !1) && (o = lo(e, l, h, o));
    else if (h === null)
      o = lo(e, l, h, o);
    else if (u === "string")
      o = rE(e, l, h, o);
    else if (u === "number")
      o = aE(e, l, h, o);
    else if (u === "bigint")
      o = nE(e, l, h, o);
    else if (u === "boolean")
      o = iE(e, l, h, o);
    else if (u === "object" && h._bsontype == null)
      if (h instanceof Date || Li(h))
        o = sE(e, l, h, o);
      else if (h instanceof Uint8Array || tn(h))
        o = hE(e, l, h, o);
      else if (h instanceof RegExp || Pi(h))
        o = fE(e, l, h, o);
      else {
        if (s.has(h))
          throw new J("Cannot convert circular structure to BSON");
        const d = Array.isArray(h);
        e[o++] = d ? kn : Dn, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
        const p = o;
        s.add(h), f = yi(h, p, null, c, c.checkKeys, c.ignoreUndefined), o += 4;
      }
    else if (u === "object") {
      if (h[Ki] !== ni)
        throw new Ji();
      const d = h[on];
      if (d === "ObjectId")
        o = lE(e, l, h, o);
      else if (d === "Decimal128")
        o = uE(e, l, h, o);
      else if (d === "Long" || d === "Timestamp")
        o = dE(e, l, h, o);
      else if (d === "Double")
        o = pE(e, l, h, o);
      else if (d === "Code") {
        const p = h;
        if (p.scope && typeof p.scope == "object") {
          e[o++] = Ei, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
          const x = o;
          o += 4;
          const g = p.code, w = X.encodeUTF8Into(e, g, o + 4) + 1;
          _e.setInt32LE(e, o, w), e[o + 4 + w - 1] = 0, o = o + w + 4;
          const E = p.scope;
          if (s.has(E))
            throw new J("Cannot convert circular structure to BSON");
          s.add(E), f = yi(E, o, x, c, c.checkKeys, c.ignoreUndefined), o += 4;
        } else {
          e[o++] = F0, o += X.encodeUTF8Into(e, l, o), e[o++] = 0;
          const x = p.code.toString(), g = X.encodeUTF8Into(e, x, o + 4) + 1;
          _e.setInt32LE(e, o, g), o = o + 4 + g - 1, e[o++] = 0;
        }
      } else if (d === "Binary")
        o = mE(e, l, h, o);
      else if (d === "BSONSymbol")
        o = vE(e, l, h, o);
      else if (d === "DBRef") {
        const p = h, x = Object.assign({ $ref: p.collection, $id: p.oid }, p.db != null ? { $db: p.db } : null, p.fields);
        e[o++] = Dn, o += X.encodeUTF8Into(e, l, o), e[o++] = 0, s.add(x), f = yi(x, o, null, c, !1, !0), o += 4;
      } else if (d === "BSONRegExp")
        o = oE(e, l, h, o);
      else if (d === "Int32")
        o = xE(e, l, h, o);
      else if (d === "MinKey" || d === "MaxKey")
        o = cE(e, l, h, o);
      else if (typeof h._bsontype < "u")
        throw new J(`Unrecognized or invalid _bsontype: ${String(h._bsontype)}`);
    } else u === "function" && n && (o = gE(e, l, h, o));
  }
  return o;
}
function wE(e) {
  return e != null && typeof e == "object" && "_bsontype" in e && typeof e._bsontype == "string";
}
const _E = {
  $oid: Oa,
  $binary: dt,
  $uuid: dt,
  $symbol: hn,
  $numberInt: la,
  $numberDecimal: Vt,
  $numberDouble: _r,
  $numberLong: me,
  $minKey: ln,
  $maxKey: cn,
  $regex: Sr,
  $regularExpression: Sr,
  $timestamp: rn
};
function Vl(e, r = {}) {
  if (typeof e == "number") {
    const a = e <= ii && e >= si, n = e <= Sl && e >= Tl;
    if (r.relaxed || r.legacy)
      return e;
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (a)
        return new la(e);
      if (n)
        return r.useBigInt64 ? BigInt(e) : me.fromNumber(e);
    }
    return new _r(e);
  }
  if (e == null || typeof e != "object")
    return e;
  if (e.$undefined)
    return null;
  const t = Object.keys(e).filter((a) => a.startsWith("$") && e[a] != null);
  for (let a = 0; a < t.length; a++) {
    const n = _E[t[a]];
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
        throw new Ds(`Unrecognized type for EJSON date: ${typeof a}`);
    else if (typeof a == "string")
      n.setTime(Date.parse(a));
    else if (me.isLong(a))
      n.setTime(a.toNumber());
    else if (typeof a == "number" && r.relaxed)
      n.setTime(a);
    else if (typeof a == "bigint")
      n.setTime(Number(a));
    else
      throw new Ds(`Unrecognized type for EJSON date: ${typeof a}`);
    return n;
  }
  if (e.$code != null) {
    const a = Object.assign({}, e);
    return e.$scope && (a.$scope = Vl(e.$scope)), ca.fromExtendedJSON(e);
  }
  if (Ml(e) || e.$dbPointer) {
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
function yE(e, r) {
  return e.map((t, a) => {
    r.seenObjects.push({ propertyName: `index ${a}`, obj: null });
    try {
      return Wr(t, r);
    } finally {
      r.seenObjects.pop();
    }
  });
}
function ho(e) {
  const r = e.toISOString();
  return e.getUTCMilliseconds() !== 0 ? r : r.slice(0, -5) + "Z";
}
function Wr(e, r) {
  if (e instanceof Map || Yi(e)) {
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
    return yE(e, r);
  if (e === void 0)
    return r.ignoreUndefined ? void 0 : null;
  if (e instanceof Date || Li(e)) {
    const t = e.getTime(), a = t > -1 && t < 2534023008e5;
    return r.legacy ? r.relaxed && a ? { $date: e.getTime() } : { $date: ho(e) } : r.relaxed && a ? { $date: ho(e) } : { $date: { $numberLong: e.getTime().toString() } };
  }
  if (typeof e == "number" && (!r.relaxed || !isFinite(e))) {
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (e >= si && e <= ii)
        return { $numberInt: e.toString() };
      if (e >= Tl && e <= Sl)
        return { $numberLong: e.toString() };
    }
    return { $numberDouble: Object.is(e, -0) ? "-0.0" : e.toString() };
  }
  if (typeof e == "bigint")
    return r.relaxed ? Number(BigInt.asIntN(64, e)) : { $numberLong: BigInt.asIntN(64, e).toString() };
  if (e instanceof RegExp || Pi(e)) {
    let t = e.flags;
    if (t === void 0) {
      const n = e.toString().match(/[gimuy]*$/);
      n && (t = n[0]);
    }
    return new Sr(e.source, t).toExtendedJSON(r);
  }
  return e != null && typeof e == "object" ? SE(e, r) : e;
}
const EE = {
  Binary: (e) => new dt(e.value(), e.sub_type),
  Code: (e) => new ca(e.code, e.scope),
  DBRef: (e) => new Xr(e.collection || e.namespace, e.oid, e.db, e.fields),
  Decimal128: (e) => new Vt(e.bytes),
  Double: (e) => new _r(e.value),
  Int32: (e) => new la(e.value),
  Long: (e) => me.fromBits(e.low != null ? e.low : e.low_, e.low != null ? e.high : e.high_, e.low != null ? e.unsigned : e.unsigned_),
  MaxKey: () => new cn(),
  MinKey: () => new ln(),
  ObjectId: (e) => new Oa(e),
  BSONRegExp: (e) => new Sr(e.pattern, e.options),
  BSONSymbol: (e) => new hn(e.value),
  Timestamp: (e) => rn.fromBits(e.low, e.high)
};
function SE(e, r) {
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
    if (e != null && typeof e == "object" && typeof e._bsontype == "string" && e[Ki] !== ni)
      throw new Ji();
    if (wE(e)) {
      let a = e;
      if (typeof a.toExtendedJSON != "function") {
        const n = EE[e._bsontype];
        if (!n)
          throw new J("Unrecognized or invalid _bsontype: " + e._bsontype);
        a = n(a);
      }
      return t === "Code" && a.scope ? a = new ca(a.code, Wr(a.scope, r)) : t === "DBRef" && a.oid && (a = new Xr(Wr(a.collection, r), Wr(a.oid, r), Wr(a.db, r), Wr(a.fields, r))), a.toExtendedJSON(r);
    } else
      throw new J("_bsontype must be a string, but was: " + typeof t);
  }
}
function zl(e, r) {
  const t = {
    useBigInt64: (r == null ? void 0 : r.useBigInt64) ?? !1,
    relaxed: (r == null ? void 0 : r.relaxed) ?? !0,
    legacy: (r == null ? void 0 : r.legacy) ?? !1
  };
  return JSON.parse(e, (a, n) => {
    if (a.indexOf("\0") !== -1)
      throw new J(`BSON Document field names cannot contain null bytes, found: ${JSON.stringify(a)}`);
    return Vl(n, t);
  });
}
function jl(e, r, t, a) {
  t != null && typeof t == "object" && (a = t, t = void 0), r != null && typeof r == "object" && !Array.isArray(r) && (a = r, r = void 0);
  const n = Object.assign({ relaxed: !0, legacy: !1 }, a, {
    seenObjects: [{ propertyName: "(root)", obj: null }]
  }), i = Wr(e, n);
  return JSON.stringify(i, r, t);
}
function TE(e, r) {
  return r = r || {}, JSON.parse(jl(e, r));
}
function kE(e, r) {
  return r = r || {}, zl(JSON.stringify(e), r);
}
const un = /* @__PURE__ */ Object.create(null);
un.parse = zl;
un.stringify = jl;
un.serialize = TE;
un.deserialize = kE;
Object.freeze(un);
const at = {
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
function ws(e, r) {
  try {
    return _e.getNonnegativeInt32LE(e, r);
  } catch (t) {
    throw new Ur("BSON size cannot be negative", r, { cause: t });
  }
}
function _s(e, r) {
  let t = r;
  for (; e[t]; t++)
    ;
  if (t >= e.length - 1)
    throw new Ur("Null terminator not found", r);
  return t;
}
function AE(e, r = 0) {
  if (r ?? (r = 0), e.length < 5)
    throw new Ur(`Input must be at least 5 bytes, got ${e.length} bytes`, r);
  const t = ws(e, r);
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
    const s = n, f = _s(e, n) - s;
    n += f + 1;
    let o;
    if (i === at.double || i === at.long || i === at.date || i === at.timestamp)
      o = 8;
    else if (i === at.int)
      o = 4;
    else if (i === at.objectId)
      o = 12;
    else if (i === at.decimal)
      o = 16;
    else if (i === at.bool)
      o = 1;
    else if (i === at.null || i === at.undefined || i === at.maxKey || i === at.minKey)
      o = 0;
    else if (i === at.regex)
      o = _s(e, _s(e, n) + 1) + 1 - n;
    else if (i === at.object || i === at.array || i === at.javascriptWithScope)
      o = ws(e, n);
    else if (i === at.string || i === at.binData || i === at.dbPointer || i === at.javascript || i === at.symbol)
      o = ws(e, n) + 4, i === at.binData && (o += 1), i === at.dbPointer && (o += 12);
    else
      throw new Ur(`Invalid 0x${i.toString(16).padStart(2, "0")} type byte`, n);
    if (n + o > r + t - 1)
      throw new Ur("value reports length larger than document", n);
    a.push([i, s, f, n, o]), n += o;
  }
  return a;
}
const fi = /* @__PURE__ */ Object.create(null);
fi.parseToElements = AE;
fi.ByteUtils = X;
fi.NumberUtils = _e;
Object.freeze(fi);
const Gl = 1024 * 1024 * 17;
let aa = X.allocate(Gl);
function FE(e) {
  aa.length < e && (aa = X.allocate(e));
}
function bE(e, r = {}) {
  const t = typeof r.checkKeys == "boolean" ? r.checkKeys : !1, a = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, n = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0, i = typeof r.minInternalBufferSize == "number" ? r.minInternalBufferSize : Gl;
  aa.length < i && (aa = X.allocate(i));
  const s = $l(aa, e, t, 0, a, n, null), f = X.allocateUnsafe(s);
  return f.set(aa.subarray(0, s), 0), f;
}
function CE(e, r, t = {}) {
  const a = typeof t.checkKeys == "boolean" ? t.checkKeys : !1, n = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, i = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0, s = typeof t.index == "number" ? t.index : 0, f = $l(aa, e, a, 0, n, i, null);
  return r.set(aa.subarray(0, f), s), s + f - 1;
}
function OE(e, r = {}) {
  return Hl(X.toLocalBufferType(e), r);
}
function IE(e, r = {}) {
  r = r || {};
  const t = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, a = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0;
  return Ky(e, t, a);
}
function NE(e, r, t, a, n, i) {
  const s = Object.assign({ allowObjectSmallerThanBufferSize: !0, index: 0 }, i), f = X.toLocalBufferType(e);
  let o = r;
  for (let c = 0; c < t; c++) {
    const l = _e.getInt32LE(f, o);
    s.index = o, a[n + c] = Hl(f, s), o = o + l;
  }
  return o;
}
var wt = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BSONError: J,
  BSONOffsetError: Ur,
  BSONRegExp: Sr,
  BSONRuntimeError: Ds,
  BSONSymbol: hn,
  BSONType: Ty,
  BSONValue: nr,
  BSONVersionError: Ji,
  Binary: dt,
  ByteUtils: X,
  Code: ca,
  DBRef: Xr,
  Decimal128: Vt,
  Double: _r,
  EJSON: un,
  Int32: la,
  Long: me,
  MaxKey: cn,
  MinKey: ln,
  NumberUtils: _e,
  ObjectId: Oa,
  Timestamp: rn,
  UUID: Bt,
  bsonType: on,
  calculateObjectSize: IE,
  deserialize: OE,
  deserializeStream: NE,
  onDemand: fi,
  serialize: bE,
  serializeWithBufferAndIndex: CE,
  setInternalBufferSize: FE
});
const Ha = 1;
function $a(e) {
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
function Va(e) {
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
class BE {
  constructor(r) {
    de(this, "dataDir");
    de(this, "blueprintPath");
    de(this, "filesPath");
    de(this, "legacyPath");
    de(this, "queuePath");
    de(this, "syncConfigPath");
    de(this, "appSettingsPath");
    de(this, "backupPath");
    this.dataDir = r, this.blueprintPath = Me.join(r, "blueprint.bson"), this.filesPath = Me.join(r, "files.bson"), this.legacyPath = Me.join(r, "filemap-data.bson"), this.queuePath = Me.join(r, "sync-queue.bson"), this.syncConfigPath = Me.join(r, "sync-config.bson"), this.appSettingsPath = Me.join(r, "app-settings.bson"), this.backupPath = Me.join(r, "backup.bson");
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
    if (!_t(r))
      return {
        filePath: r,
        sizeBytes: 0,
        exists: !1,
        lastModified: null
      };
    const t = await Ye.stat(r);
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
    await Ye.mkdir(Me.dirname(r), { recursive: !0 });
    const a = wt.serialize(t), n = `${r}.tmp`;
    await Ye.writeFile(n, a), await Ye.rename(n, r);
  }
  async migrateLegacyIfNeeded() {
    if (_t(this.legacyPath) && !_t(this.blueprintPath) && !_t(this.filesPath))
      try {
        const r = await Ye.readFile(this.legacyPath);
        if (r.byteLength > 0) {
          const t = wt.deserialize(r), a = Array.isArray(t.locations) ? t.locations.map($a).filter((i) => i.id) : [], n = Array.isArray(t.files) ? t.files.map(Va).filter((i) => i.id) : [];
          await this.saveBlueprint(a), await this.saveFiles(n);
        }
      } catch (r) {
        console.error("Legacy BSON migration skipped:", r);
      }
  }
  async load() {
    await this.migrateLegacyIfNeeded();
    let r = [];
    if (_t(this.blueprintPath)) {
      const a = await Ye.readFile(this.blueprintPath);
      if (a.byteLength > 0) {
        const n = wt.deserialize(a);
        Array.isArray(n.locations) && (r = n.locations.map($a).filter((i) => i.id));
      }
    } else
      await this.saveBlueprint([]);
    let t = [];
    if (_t(this.filesPath)) {
      const a = await Ye.readFile(this.filesPath);
      if (a.byteLength > 0) {
        const n = wt.deserialize(a);
        Array.isArray(n.files) && (t = n.files.map(Va).filter((i) => i.id));
      }
    } else
      await this.saveFiles([]);
    return {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: r,
      files: t
    };
  }
  async saveBlueprint(r) {
    const t = {
      version: Ha,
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
      version: Ha,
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
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a.locations
    } : {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: a.files
    }, i = wt.serialize(n);
    await Ye.writeFile(t, i);
  }
  async importFromFile(r, t) {
    const a = await Ye.readFile(t), n = wt.deserialize(a);
    if (r === "blueprint") {
      const s = Array.isArray(n.locations) ? n.locations.map($a).filter((f) => f.id) : [];
      return await this.saveBlueprint(s), { locations: s };
    }
    const i = Array.isArray(n.files) ? n.files.map(Va).filter((s) => s.id) : [];
    return await this.saveFiles(i), { files: i };
  }
  async readRawBson(r) {
    await this.load();
    const t = r === "blueprint" ? this.blueprintPath : this.filesPath;
    return Ye.readFile(t);
  }
  async writeRawBson(r, t) {
    const a = wt.deserialize(t);
    if (r === "blueprint") {
      const i = Array.isArray(a.locations) ? a.locations.map($a).filter((s) => s.id) : [];
      await this.saveBlueprint(i);
      return;
    }
    const n = Array.isArray(a.files) ? a.files.map(Va).filter((i) => i.id) : [];
    await this.saveFiles(n);
  }
  async loadSyncConfig() {
    if (!_t(this.syncConfigPath))
      return { role: "standalone", adminIp: "", port: 4747 };
    try {
      const r = await Ye.readFile(this.syncConfigPath), t = wt.deserialize(r);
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
    if (!_t(this.appSettingsPath))
      return { autoStartOnBoot: !1, runInBackground: !0 };
    try {
      const r = await Ye.readFile(this.appSettingsPath), t = wt.deserialize(r);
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
    if (!_t(this.backupPath))
      return { destinationPath: "", items: [] };
    try {
      const r = await Ye.readFile(this.backupPath);
      if (r.byteLength === 0) return { destinationPath: "", items: [] };
      const t = wt.deserialize(r);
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
    if (!_t(this.queuePath)) return [];
    try {
      const r = await Ye.readFile(this.queuePath);
      if (r.byteLength === 0) return [];
      const t = wt.deserialize(r);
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
        const o = Va(f.file), c = n.findIndex((l) => l.id === o.id);
        c >= 0 ? n[c] = o : n.unshift(o), s = !0;
      } else if (f.type === "delete_file")
        n = n.filter((o) => o.id !== f.fileId), s = !0;
      else if (f.type === "replace_files")
        n = f.files.map(Va).filter((o) => o.id), s = !0;
      else if (f.type === "upsert_location") {
        const o = $a(f.location), c = a.findIndex((l) => l.id === o.id);
        c >= 0 ? a[c] = o : a.push(o), i = !0;
      } else if (f.type === "delete_location")
        a = a.filter((o) => o.id !== f.locationId), i = !0;
      else if (f.type === "replace_blueprint")
        a = f.locations.map($a).filter((o) => o.id), i = !0;
      else if (f.type === "replace_backup" && f.backup) {
        const o = await this.loadBackupData(), c = o.destinationPath || f.backup.destinationPath || "", l = new Map(o.items.map((d) => [d.id, d])), u = (Array.isArray(f.backup.items) ? f.backup.items : []).map((d) => {
          const p = l.get(d.id);
          return p && p.backedUp && !d.backedUp ? p : d;
        });
        await this.saveBackupData({
          destinationPath: c,
          items: u
        });
      }
    return i && await this.saveBlueprint(a), s && await this.saveFiles(n), {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a,
      files: n
    };
  }
}
function DE() {
  const e = wh.networkInterfaces(), r = [];
  for (const t of Object.keys(e))
    for (const a of e[t] ?? [])
      a.family === "IPv4" && !a.internal && r.push(a.address);
  return r;
}
function yn(e, r) {
  const t = e.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return t ? t.includes(":") ? `http://${t}` : `http://${t}:${r}` : "";
}
class RE {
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
      if (_t(t.sourcePath))
        try {
          const a = gh(t.sourcePath, { recursive: !0 }, () => {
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
      localIps: DE(),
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
    const r = vh.createServer(async (t, a) => {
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
          const i = await this.store.loadBackupData(), s = wt.serialize(i);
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
          const o = Me.join(f.destinationPath, s);
          await Ye.mkdir(Me.dirname(o), { recursive: !0 });
          const c = [];
          for await (const l of t)
            c.push(Buffer.isBuffer(l) ? l : Buffer.from(l));
          await Ye.writeFile(o, Buffer.concat(c)), this.emitStatus(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(JSON.stringify({ ok: !0, targetPath: o }));
          return;
        }
        if (t.method === "GET" && n === "/api/backup/files") {
          this.recordClient(t, "Listing backup files");
          const s = new URL(t.url ?? "/", "http://localhost").searchParams.get("itemId") ?? "", f = await this.store.loadBackupData(), o = f.items.find((h) => h.id === s);
          if (!o || !f.destinationPath) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          const c = o.backupTargetPath || Me.join(f.destinationPath, o.name);
          if (!_t(c)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up files not found on Admin disk" }));
            return;
          }
          const l = await this.collectFiles(c, o.name);
          a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              files: l.map((h) => h.relativePath)
            })
          );
          return;
        }
        if (t.method === "GET" && n === "/api/backup/file") {
          this.recordClient(t, "Downloading backup file");
          const s = (new URL(t.url ?? "/", "http://localhost").searchParams.get("rel") ?? "").replace(/^[/\\]+/, ""), f = await this.store.loadBackupData();
          if (!f.destinationPath || !s || s.includes("..")) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup file request" }));
            return;
          }
          const o = Me.join(f.destinationPath, s);
          if (!_t(o)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "File not found on Admin" }));
            return;
          }
          const c = await Ye.readFile(o);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": c.byteLength
          }), a.end(c);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/mark-done") {
          this.recordClient(t, "Completed backup upload");
          const i = [];
          for await (const u of t)
            i.push(Buffer.isBuffer(u) ? u : Buffer.from(u));
          const s = JSON.parse(Buffer.concat(i).toString("utf8")), f = await this.store.loadBackupData(), o = (/* @__PURE__ */ new Date()).toISOString(), c = f.items.map(
            (u) => u.id === s.itemId ? {
              ...u,
              backedUp: !0,
              lastBackedUpAt: o,
              backupTargetPath: f.destinationPath ? Me.join(f.destinationPath, u.name) : u.backupTargetPath,
              lastError: null
            } : u
          ), l = { ...f, items: c };
          await this.store.saveBackupData(l), this.onBackupUpdated(l), this.emitStatus();
          const h = wt.serialize(l);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": h.byteLength
          }), a.end(h);
          return;
        }
        if (t.method === "POST" && n === "/api/sync") {
          this.recordClient(t, "Synced changes");
          const i = [];
          for await (const u of t)
            i.push(Buffer.isBuffer(u) ? u : Buffer.from(u));
          const s = Buffer.concat(i), f = wt.deserialize(s), o = Array.isArray(f.ops) ? f.ops : [], c = await this.store.applySyncOperations(o), l = await this.store.loadBackupData();
          this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.onDataUpdated(c), o.some((u) => u.type === "replace_backup") && this.onBackupUpdated(l), this.emitStatus();
          const h = wt.serialize({
            ok: !0,
            data: c,
            backup: l
          });
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": h.byteLength
          }), a.end(h);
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
    if (!(await Ye.stat(r)).isDirectory())
      return [{ fullPath: r, relativePath: t }];
    const n = [], i = await Ye.readdir(r, { withFileTypes: !0 });
    for (const s of i) {
      const f = Me.join(r, s.name), o = Me.join(t, s.name);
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
      const o = await Ye.readFile(f.fullPath), c = await fetch(`${t}/api/backup/upload`, {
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
      const f = Buffer.from(await s.arrayBuffer()), o = wt.deserialize(f);
      return await this.store.saveBackupData(o), this.onBackupUpdated(o), o;
    }
    return null;
  }
  async forceUploadItem(r) {
    const t = await this.store.loadBackupData(), a = t.items.find((i) => i.id === r);
    if (!a)
      return { data: t, ok: !1, error: "Backup item not found." };
    if (!_t(a.sourcePath))
      return {
        data: t,
        ok: !1,
        error: "Source file or folder not found on this PC."
      };
    const n = yn(this.config.adminIp, this.config.port);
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
    const r = yn(this.config.adminIp, this.config.port);
    if (!r) return;
    const a = (await this.store.loadBackupData()).items.filter(
      (n) => !n.backedUp && _t(n.sourcePath)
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
    const a = yn(this.config.adminIp, this.config.port);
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
        const h = Buffer.from(await l.arrayBuffer()), u = Me.join(t, c);
        await Ye.mkdir(Me.dirname(u), { recursive: !0 }), await Ye.writeFile(u, h), o += 1, this.onBackupProgress({
          itemId: r.id,
          itemName: r.name,
          mode: "download",
          doneFiles: o,
          totalFiles: f,
          percent: Math.round(o / f * 100)
        });
      }
      return this.onBackupProgress(null), { ok: !0, savedPath: Me.join(t, r.name) };
    } catch (n) {
      return this.onBackupProgress(null), {
        ok: !1,
        error: n instanceof Error ? n.message : "Download failed"
      };
    }
  }
  async enqueueOperation(r) {
    if (this.config.role !== "employee") return;
    const t = await this.store.loadSyncQueue();
    t.push(r), await this.store.saveSyncQueue(t), await this.emitStatus(), r.type === "replace_backup" ? this.syncNow().then(() => this.uploadPendingBackups()) : this.syncNow();
  }
  async downloadFromAdmin() {
    const r = yn(this.config.adminIp, this.config.port);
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
        const o = Buffer.from(await n.arrayBuffer()), c = wt.deserialize(o), l = {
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
    const r = yn(this.config.adminIp, this.config.port);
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
            const c = Buffer.from(await o.arrayBuffer()), l = wt.deserialize(c), h = {
              destinationPath: typeof l.destinationPath == "string" ? l.destinationPath : "",
              items: Array.isArray(l.items) ? l.items : []
            };
            await this.store.saveBackupData(h), this.onBackupUpdated(h);
          }
        } catch {
        }
        return this.adminOnline = !0, this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: 0 };
      }
      const a = wt.serialize({ ops: t }), n = await fetch(`${r}/api/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: new Uint8Array(a),
        signal: AbortSignal.timeout(6e3)
      });
      if (!n.ok)
        throw new Error(`Sync failed (${n.status})`);
      const i = Buffer.from(await n.arrayBuffer()), s = wt.deserialize(i);
      return await this.store.saveSyncQueue([]), s.data && (await this.store.saveBlueprint(s.data.locations), await this.store.saveFiles(s.data.files), this.onDataUpdated(s.data)), s.backup && (await this.store.saveBackupData(s.backup), this.onBackupUpdated(s.backup)), this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: t.length, data: s.data };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Admin offline";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, syncedCount: 0, error: a };
    } finally {
      this.syncing = !1;
    }
  }
}
const Xl = Me.dirname(mh(import.meta.url));
process.env.APP_ROOT = Me.join(Xl, "..");
const Rs = process.env.VITE_DEV_SERVER_URL, XE = Me.join(process.env.APP_ROOT, "dist-electron"), Yl = Me.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = Rs ? Me.join(process.env.APP_ROOT, "public") : Yl;
let ve = null, ma = null, ys = null, jr = null, Lt = { autoStartOnBoot: !1, runInBackground: !0 }, I0 = !1;
function Ke() {
  return ys || (ys = new BE(na.getPath("userData"))), ys;
}
function st() {
  return jr || (jr = new RE(Ke(), {
    onDataUpdated: (e) => {
      ve == null || ve.webContents.send("filemap:data-updated", e);
    },
    onBackupUpdated: (e) => {
      ve == null || ve.webContents.send("filemap:backup-updated", e);
    },
    onBackupProgress: (e) => {
      ve == null || ve.webContents.send("filemap:backup-progress", e);
    },
    onStatusChanged: (e) => {
      ve == null || ve.webContents.send("filemap:sync-status-changed", e);
    }
  })), jr;
}
function PE() {
  et.handle("filemap:load", async () => Ke().load()), et.handle("filemap:save-blueprint", async (r, t) => {
    const a = await Ke().saveBlueprint(t);
    return await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_blueprint",
      locations: t
    }), a;
  }), et.handle("filemap:save-files", async (r, t) => {
    const a = await Ke().saveFiles(t);
    return await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_files",
      files: t
    }), a;
  }), et.handle("filemap:sync-status", async () => st().getStatus()), et.handle("filemap:set-sync-config", async (r, t) => st().setConfig(t)), et.handle("filemap:download-from-admin", async () => st().downloadFromAdmin()), et.handle("filemap:sync-now", async () => st().syncNow()), et.handle("filemap:get-app-settings", async () => Lt), et.handle("filemap:set-app-settings", async (r, t) => (Lt = {
    autoStartOnBoot: !!t.autoStartOnBoot,
    runInBackground: !!t.runInBackground
  }, await Ke().saveAppSettings(Lt), N0(Lt.autoStartOnBoot), Kl(), Lt)), et.handle("filemap:backup-load", async () => Ke().loadBackupData()), et.handle("filemap:backup-select-dest", async () => {
    const r = ve ?? Ir.getFocusedWindow(), t = {
      title: "Select Backup Location Folder",
      properties: ["openDirectory", "createDirectory"]
    }, a = r ? await It.showOpenDialog(r, t) : await It.showOpenDialog(t), n = await Ke().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const i = { ...n, destinationPath: a.filePaths[0] };
    return await Ke().saveBackupData(i), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), i;
  }), et.handle("filemap:backup-add-files", async () => {
    const r = ve ?? Ir.getFocusedWindow(), t = {
      title: "Select Files to Backup",
      properties: ["openFile", "multiSelections"]
    }, a = r ? await It.showOpenDialog(r, t) : await It.showOpenDialog(t), n = await Ke().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const s = (await st().getStatus()).role !== "employee" && !!n.destinationPath, f = new Set(n.items.map((h) => h.sourcePath)), o = a.filePaths.filter((h) => !f.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Me.basename(h),
      sourcePath: h,
      kind: "file",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), c = s ? await Promise.all(o.map((h) => e(h, n.destinationPath))) : o, l = { ...n, items: [...n.items, ...c] };
    return await Ke().saveBackupData(l), c.length > 0 && (await st().refreshBackupWatchers(), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: l
    })), l;
  }), et.handle("filemap:backup-add-folders", async () => {
    const r = ve ?? Ir.getFocusedWindow(), t = {
      title: "Select Folders to Backup",
      properties: ["openDirectory", "multiSelections"]
    }, a = r ? await It.showOpenDialog(r, t) : await It.showOpenDialog(t), n = await Ke().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const s = (await st().getStatus()).role !== "employee" && !!n.destinationPath, f = new Set(n.items.map((h) => h.sourcePath)), o = a.filePaths.filter((h) => !f.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Me.basename(h),
      sourcePath: h,
      kind: "folder",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), c = s ? await Promise.all(o.map((h) => e(h, n.destinationPath))) : o, l = { ...n, items: [...n.items, ...c] };
    return await Ke().saveBackupData(l), c.length > 0 && (await st().refreshBackupWatchers(), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: l
    })), l;
  }), et.handle("filemap:backup-remove-item", async (r, t) => {
    const a = await Ke().loadBackupData(), n = {
      ...a,
      items: a.items.filter((i) => i.id !== t)
    };
    return await Ke().saveBackupData(n), await st().refreshBackupWatchers(), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: n
    }), n;
  });
  const e = async (r, t) => {
    if (!t)
      return { ...r, backedUp: !1, lastError: "Please select a backup location first." };
    const a = Me.join(t, r.name);
    if (!_t(r.sourcePath))
      return _t(a) ? {
        ...r,
        backedUp: !0,
        lastBackedUpAt: r.lastBackedUpAt ?? (/* @__PURE__ */ new Date()).toISOString(),
        backupTargetPath: a,
        lastError: null
      } : {
        ...r,
        backedUp: r.backedUp,
        lastError: "Waiting for Employee PC to upload this file (keep Employee app open & connected)."
      };
    try {
      return await Ye.mkdir(t, { recursive: !0 }), await Ye.cp(r.sourcePath, a, { recursive: !0, force: !0 }), {
        ...r,
        backedUp: !0,
        lastBackedUpAt: (/* @__PURE__ */ new Date()).toISOString(),
        backupTargetPath: a,
        lastError: null
      };
    } catch (n) {
      return {
        ...r,
        backedUp: !1,
        lastError: n instanceof Error ? n.message : "Backup failed"
      };
    }
  };
  et.handle("filemap:backup-run-item", async (r, t) => {
    if ((await st().getStatus()).role === "employee")
      return st().forceUploadItem(t);
    const n = await Ke().loadBackupData();
    let i;
    const s = await Promise.all(
      n.items.map(async (o) => o.id !== t ? o : (i = await e(o, n.destinationPath), i))
    ), f = { ...n, items: s };
    return await Ke().saveBackupData(f), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: f
    }), {
      data: f,
      ok: !!(i != null && i.backedUp),
      error: (i == null ? void 0 : i.lastError) ?? void 0
    };
  }), et.handle("filemap:backup-run-all", async () => {
    const r = await Ke().loadBackupData();
    let t = 0, a = 0;
    const n = [];
    for (const s of r.items) {
      const f = await e(s, r.destinationPath);
      f.backedUp ? t += 1 : a += 1, n.push(f);
    }
    const i = { ...r, items: n };
    return await Ke().saveBackupData(i), await st().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), { data: i, successCount: t, failCount: a };
  }), et.handle("filemap:backup-download-item", async (r, t) => {
    const a = await Ke().loadBackupData(), n = a.items.find((h) => h.id === t);
    if (!n)
      return { ok: !1, error: "Backup item not found." };
    const i = ve ?? Ir.getFocusedWindow(), s = {
      title: `Save "${n.name}" To Folder`,
      properties: ["openDirectory", "createDirectory"]
    }, f = i ? await It.showOpenDialog(i, s) : await It.showOpenDialog(s);
    if (f.canceled || f.filePaths.length === 0)
      return { ok: !1, canceled: !0 };
    const o = f.filePaths[0];
    if ((await st().getStatus()).role === "employee")
      return st().downloadBackupItemFromAdmin(n, o);
    const l = n.backupTargetPath && _t(n.backupTargetPath) ? n.backupTargetPath : a.destinationPath && _t(Me.join(a.destinationPath, n.name)) ? Me.join(a.destinationPath, n.name) : n.sourcePath;
    if (!_t(l))
      return { ok: !1, error: "Backed up file or folder not found on disk." };
    try {
      ve == null || ve.webContents.send("filemap:backup-progress", {
        itemId: n.id,
        itemName: n.name,
        mode: "download",
        doneFiles: 0,
        totalFiles: 1,
        percent: 25
      });
      const h = Me.join(o, n.name);
      return await Ye.cp(l, h, { recursive: !0, force: !0 }), ve == null || ve.webContents.send("filemap:backup-progress", {
        itemId: n.id,
        itemName: n.name,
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
        ve == null || ve.webContents.send("filemap:backup-progress", null);
      }, 400);
    }
  }), et.handle("filemap:backup-open-dest", async () => {
    const r = await Ke().loadBackupData();
    r.destinationPath && await L0.openPath(r.destinationPath);
  }), et.handle("filemap:storage-info", async () => Ke().getStorageInfo()), et.handle("filemap:open-data-folder", async () => {
    const r = Ke().getFilesPath();
    L0.showItemInFolder(r);
  }), et.handle("filemap:export-bson", async (r, t) => {
    const a = ve ?? Ir.getFocusedWindow(), i = {
      title: `Export ${t === "blueprint" ? "Blueprint" : "Files"} as BSON`,
      defaultPath: `${t === "blueprint" ? "blueprint" : "files"}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.bson`,
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, s = a ? await It.showSaveDialog(a, i) : await It.showSaveDialog(i);
    return s.canceled || !s.filePath ? { canceled: !0 } : (await Ke().exportToFile(t, s.filePath), { canceled: !1, target: t, filePath: s.filePath });
  }), et.handle("filemap:import-bson", async (r, t) => {
    const a = ve ?? Ir.getFocusedWindow(), n = {
      title: `Import ${t === "blueprint" ? "Blueprint" : "Files"} BSON`,
      properties: ["openFile"],
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, i = a ? await It.showOpenDialog(a, n) : await It.showOpenDialog(n);
    if (i.canceled || i.filePaths.length === 0)
      return { canceled: !0 };
    const s = await Ke().importFromFile(t, i.filePaths[0]);
    return {
      canceled: !1,
      target: t,
      filePath: i.filePaths[0],
      locations: s.locations,
      files: s.files
    };
  }), et.handle("filemap:download-sample-excel", async () => {
    const r = ve ?? Ir.getFocusedWindow(), t = {
      title: "Save Sample Excel Template",
      defaultPath: "filemap-sample.xlsx",
      filters: [{ name: "Excel Workbook", extensions: ["xlsx"] }]
    }, a = r ? await It.showSaveDialog(r, t) : await It.showSaveDialog(t);
    if (a.canceled || !a.filePath)
      return { canceled: !0 };
    const n = [
      { sno: 1, filename: "GST Returns FY 2025-26", "file number": "FIN-014" },
      { sno: 2, filename: "Vendor Invoices Q3", "file number": "VND-089" },
      { sno: 3, filename: "Employee Offer Letters & NDAs", "file number": "HR-021" }
    ], i = _i.json_to_sheet(n);
    i["!cols"] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }];
    const s = _i.book_new();
    _i.book_append_sheet(s, i, "Files");
    const f = wl(s, { type: "buffer", bookType: "xlsx" });
    return await Ye.writeFile(a.filePath, f), { canceled: !1, filePath: a.filePath };
  }), et.handle("filemap:import-excel", async () => {
    const r = ve ?? Ir.getFocusedWindow(), t = {
      title: "Upload Excel / CSV File List",
      properties: ["openFile"],
      filters: [
        { name: "Excel & CSV Files", extensions: ["xlsx", "xls", "csv"] }
      ]
    }, a = r ? await It.showOpenDialog(r, t) : await It.showOpenDialog(t);
    if (a.canceled || a.filePaths.length === 0)
      return { canceled: !0 };
    const n = a.filePaths[0];
    try {
      const i = await Ye.readFile(n), s = Bs(i, { type: "buffer" }), f = s.SheetNames[0];
      if (!f)
        return { canceled: !1, filePath: n, error: "Excel file has no sheets." };
      const o = s.Sheets[f], c = _i.sheet_to_json(o, {
        defval: ""
      }), l = (u) => u.toLowerCase().replace(/[\s._-]+/g, ""), h = [];
      for (const u of c) {
        const d = Object.entries(u);
        let p = "", x = "", g = "";
        for (const [w, E] of d) {
          const v = l(w), N = String(E ?? "").trim();
          !p && ["sno", "slno", "srno", "serial", "serialno", "serialnumber"].includes(v) ? p = N : !g && ["filenumber", "fileno", "filecode", "filenum", "fnum", "fno", "docno", "number", "code", "ref", "refno"].includes(v) ? g = N : !x && ["filename", "name", "title", "particulars", "subject", "description", "details", "document", "documentname", "file"].includes(v) && (x = N);
        }
        if (!x && d.length >= 2) {
          const w = d.map(([, E]) => String(E ?? "").trim()).filter((E) => E !== p && E !== g);
          !p && !g && d.length >= 3 ? (p = w[0] ?? "", x = w[1] ?? "", g = w[2] ?? "") : w.length > 0 && (x = w[0], !g && w.length > 1 && (g = w[1]));
        }
        (x || g) && h.push({
          sno: p,
          title: x || `File ${g}`,
          fileCode: g.toUpperCase()
        });
      }
      return {
        canceled: !1,
        filePath: n,
        fileName: Me.basename(n),
        rows: h
      };
    } catch (i) {
      return {
        canceled: !1,
        filePath: n,
        error: i instanceof Error ? i.message : "Failed to read Excel file"
      };
    }
  });
}
function N0(e) {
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
function LE() {
  const r = Buffer.alloc(1024);
  for (let t = 0; t < 16; t++)
    for (let a = 0; a < 16; a++) {
      const n = (t * 16 + a) * 4, i = a === 0 || t === 0 || a === 15 || t === 15, s = a >= 5 && a <= 10 && t >= 5 && t <= 10;
      i ? (r[n] = 55, r[n + 1] = 48, r[n + 2] = 163, r[n + 3] = 255) : s ? (r[n] = 255, r[n + 1] = 255, r[n + 2] = 255, r[n + 3] = 255) : (r[n] = 79, r[n + 1] = 70, r[n + 2] = 229, r[n + 3] = 255);
    }
  return xh.createFromBitmap(r, { width: 16, height: 16 });
}
function Kl() {
  if (!ma) return;
  const e = () => {
    ve ? (ve.isMaximized() || ve.maximize(), ve.show(), ve.focus()) : qi(!1);
  }, r = ph.buildFromTemplate([
    { label: "Open FileMap", click: e },
    {
      label: "Start on System Boot",
      type: "checkbox",
      checked: Lt.autoStartOnBoot,
      click: async (t) => {
        Lt = { ...Lt, autoStartOnBoot: t.checked }, await Ke().saveAppSettings(Lt), N0(Lt.autoStartOnBoot), ve == null || ve.webContents.send("filemap:app-settings-changed", Lt);
      }
    },
    { type: "separator" },
    {
      label: "Quit FileMap",
      click: () => {
        I0 = !0, jr == null || jr.dispose(), na.quit();
      }
    }
  ]);
  ma.setContextMenu(r);
}
function ME() {
  if (ma) return;
  const e = LE();
  ma = new dh(e), ma.setToolTip("FileMap — Office File Locator");
  const r = () => {
    ve ? (ve.isMaximized() || ve.maximize(), ve.show(), ve.focus()) : qi(!1);
  };
  Kl(), ma.on("click", r), ma.on("double-click", r);
}
function qi(e = !1) {
  ve = new Ir({
    title: "FileMap — Office File Locator",
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: !0,
    fullscreen: !1,
    show: !1,
    backgroundColor: "#f8fafc",
    icon: Me.join(process.env.VITE_PUBLIC, "logomain.png"),
    webPreferences: {
      preload: Me.join(Xl, "preload.mjs")
    }
  }), ve.setMenuBarVisibility(!1), ve.once("ready-to-show", () => {
    e || (ve == null || ve.maximize(), ve == null || ve.show());
  }), ve.on("close", (r) => {
    !I0 && Lt.runInBackground && (r.preventDefault(), ve == null || ve.hide());
  }), Rs ? ve.loadURL(Rs) : ve.loadFile(Me.join(Yl, "index.html"));
}
na.on("before-quit", () => {
  I0 = !0;
});
na.on("window-all-closed", () => {
  process.platform !== "darwin" && !Lt.runInBackground && (jr == null || jr.dispose(), na.quit(), ve = null);
});
na.on("activate", () => {
  Ir.getAllWindows().length === 0 ? qi(!1) : ve == null || ve.show();
});
na.whenReady().then(async () => {
  PE(), Lt = await Ke().loadAppSettings(), N0(Lt.autoStartOnBoot), await st().init(), ME();
  const e = process.argv.includes("--hidden") && Lt.runInBackground;
  qi(e);
});
export {
  XE as MAIN_DIST,
  Yl as RENDERER_DIST,
  Rs as VITE_DEV_SERVER_URL
};
