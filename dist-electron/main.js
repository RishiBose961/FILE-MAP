var zu = Object.defineProperty;
var Wu = (e, r, t) => r in e ? zu(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var he = (e, r, t) => Wu(e, typeof r != "symbol" ? r + "" : r, t);
import { app as or, BrowserWindow as jt, ipcMain as Ge, dialog as nt, shell as gs, Tray as Hu, nativeImage as Vu, Menu as ju } from "electron";
import _e from "node:fs/promises";
import { existsSync as je, watch as Gu, createWriteStream as Ws, createReadStream as Hs } from "node:fs";
import be from "node:path";
import { fileURLToPath as Xu } from "node:url";
import i0 from "node:os";
import vs from "node:http";
import { pipeline as Yu } from "node:stream/promises";
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var Ui = {};
Ui.version = "0.18.5";
var Wf = 1252, Ku = [874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 1e4], s0 = {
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
}, o0 = function(e) {
  Ku.indexOf(e) != -1 && (Wf = s0[0] = e);
};
function Ju() {
  o0(1252);
}
var Ar = function(e) {
  o0(e);
};
function f0() {
  Ar(1200), Ju();
}
function oo(e) {
  for (var r = [], t = 0, a = e.length; t < a; ++t) r[t] = e.charCodeAt(t);
  return r;
}
function Zu(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t) + (e.charCodeAt(2 * t + 1) << 8));
  return r.join("");
}
function Hf(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t + 1) + (e.charCodeAt(2 * t) << 8));
  return r.join("");
}
var Pn = function(e) {
  var r = e.charCodeAt(0), t = e.charCodeAt(1);
  return r == 255 && t == 254 ? Zu(e.slice(2)) : r == 254 && t == 255 ? Hf(e.slice(2)) : r == 65279 ? e.slice(1) : e;
}, Ei = function(r) {
  return String.fromCharCode(r);
}, fo = function(r) {
  return String.fromCharCode(r);
}, Kn, oa = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function Jn(e) {
  for (var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, o = 0, f = 0, c = 0; c < e.length; )
    t = e.charCodeAt(c++), i = t >> 2, a = e.charCodeAt(c++), s = (t & 3) << 4 | a >> 4, n = e.charCodeAt(c++), o = (a & 15) << 2 | n >> 6, f = n & 63, isNaN(a) ? o = f = 64 : isNaN(n) && (f = 64), r += oa.charAt(i) + oa.charAt(s) + oa.charAt(o) + oa.charAt(f);
  return r;
}
function fr(e) {
  var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, o = 0, f = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var c = 0; c < e.length; )
    i = oa.indexOf(e.charAt(c++)), s = oa.indexOf(e.charAt(c++)), t = i << 2 | s >> 4, r += String.fromCharCode(t), o = oa.indexOf(e.charAt(c++)), a = (s & 15) << 4 | o >> 2, o !== 64 && (r += String.fromCharCode(a)), f = oa.indexOf(e.charAt(c++)), n = (o & 3) << 6 | f, f !== 64 && (r += String.fromCharCode(n));
  return r;
}
var Oe = /* @__PURE__ */ function() {
  return typeof Buffer < "u" && typeof process < "u" && typeof process.versions < "u" && !!process.versions.node;
}(), ea = /* @__PURE__ */ function() {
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
function la(e) {
  return Oe ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
function co(e) {
  return Oe ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
var ir = function(r) {
  return Oe ? ea(r, "binary") : r.split("").map(function(t) {
    return t.charCodeAt(0) & 255;
  });
};
function rs(e) {
  if (typeof ArrayBuffer > "u") return ir(e);
  for (var r = new ArrayBuffer(e.length), t = new Uint8Array(r), a = 0; a != e.length; ++a) t[a] = e.charCodeAt(a) & 255;
  return r;
}
function xa(e) {
  if (Array.isArray(e)) return e.map(function(a) {
    return String.fromCharCode(a);
  }).join("");
  for (var r = [], t = 0; t < e.length; ++t) r[t] = String.fromCharCode(e[t]);
  return r.join("");
}
function qu(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
function c0(e) {
  if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
  if (e instanceof ArrayBuffer) return c0(new Uint8Array(e));
  for (var r = new Array(e.length), t = 0; t < e.length; ++t) r[t] = e[t];
  return r;
}
var At = Oe ? function(e) {
  return Buffer.concat(e.map(function(r) {
    return Buffer.isBuffer(r) ? r : ea(r);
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
function Qu(e) {
  for (var r = [], t = 0, a = e.length + 250, n = la(e.length + 255), i = 0; i < e.length; ++i) {
    var s = e.charCodeAt(i);
    if (s < 128) n[t++] = s;
    else if (s < 2048)
      n[t++] = 192 | s >> 6 & 31, n[t++] = 128 | s & 63;
    else if (s >= 55296 && s < 57344) {
      s = (s & 1023) + 64;
      var o = e.charCodeAt(++i) & 1023;
      n[t++] = 240 | s >> 8 & 7, n[t++] = 128 | s >> 2 & 63, n[t++] = 128 | o >> 6 & 15 | (s & 3) << 4, n[t++] = 128 | o & 63;
    } else
      n[t++] = 224 | s >> 12 & 15, n[t++] = 128 | s >> 6 & 63, n[t++] = 128 | s & 63;
    t > a && (r.push(n.slice(0, t)), t = 0, n = la(65535), a = 65530);
  }
  return r.push(n.slice(0, t)), At(r);
}
var Kt = /\u0000/g, Rn = /[\u0001-\u0006]/g;
function fn(e) {
  for (var r = "", t = e.length - 1; t >= 0; ) r += e.charAt(t--);
  return r;
}
function Cr(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
function l0(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut(" ", r - t.length) + t;
}
function $i(e, r) {
  var t = "" + e;
  return t.length >= r ? t : t + ut(" ", r - t.length);
}
function eh(e, r) {
  var t = "" + Math.round(e);
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
function th(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
var lo = /* @__PURE__ */ Math.pow(2, 32);
function Ga(e, r) {
  if (e > lo || e < -lo) return eh(e, r);
  var t = Math.round(e);
  return th(t, r);
}
function zi(e, r) {
  return r = r || 0, e.length >= 7 + r && (e.charCodeAt(r) | 32) === 103 && (e.charCodeAt(r + 1) | 32) === 101 && (e.charCodeAt(r + 2) | 32) === 110 && (e.charCodeAt(r + 3) | 32) === 101 && (e.charCodeAt(r + 4) | 32) === 114 && (e.charCodeAt(r + 5) | 32) === 97 && (e.charCodeAt(r + 6) | 32) === 108;
}
var uo = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"]
], ws = [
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
function rh(e) {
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
}, ho = {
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
}, ah = {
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
function Wi(e, r, t) {
  for (var a = e < 0 ? -1 : 1, n = e * a, i = 0, s = 1, o = 0, f = 1, c = 0, l = 0, u = Math.floor(n); c < r && (u = Math.floor(n), o = u * s + i, l = u * c + f, !(n - u < 5e-8)); )
    n = 1 / (n - u), i = s, s = o, f = c, c = l;
  if (l > r && (c > r ? (l = f, o = i) : (l = c, o = s)), !t) return [0, a * o, l];
  var h = Math.floor(a * o / l);
  return [h, a * o - h * l, l];
}
function Ea(e, r, t) {
  if (e > 2958465 || e < 0) return null;
  var a = e | 0, n = Math.floor(86400 * (e - a)), i = 0, s = [], o = { D: a, T: n, u: 86400 * (e - a) - n, y: 0, m: 0, d: 0, H: 0, M: 0, S: 0, q: 0 };
  if (Math.abs(o.u) < 1e-6 && (o.u = 0), r && r.date1904 && (a += 1462), o.u > 0.9999 && (o.u = 0, ++n == 86400 && (o.T = n = 0, ++a, ++o.D)), a === 60)
    s = t ? [1317, 10, 29] : [1900, 2, 29], i = 3;
  else if (a === 0)
    s = t ? [1317, 8, 29] : [1900, 1, 0], i = 6;
  else {
    a > 60 && --a;
    var f = new Date(1900, 0, 1);
    f.setDate(f.getDate() + a - 1), s = [f.getFullYear(), f.getMonth() + 1, f.getDate()], i = f.getDay(), a < 60 && (i = (i + 6) % 7), t && (i = ch(f, s));
  }
  return o.y = s[0], o.m = s[1], o.d = s[2], o.S = n % 60, n = Math.floor(n / 60), o.M = n % 60, n = Math.floor(n / 60), o.H = n, o.q = i, o;
}
var Vf = /* @__PURE__ */ new Date(1899, 11, 31, 0, 0, 0), nh = /* @__PURE__ */ Vf.getTime(), ih = /* @__PURE__ */ new Date(1900, 2, 1, 0, 0, 0);
function jf(e, r) {
  var t = /* @__PURE__ */ e.getTime();
  return r ? t -= 1461 * 24 * 60 * 60 * 1e3 : e >= ih && (t += 24 * 60 * 60 * 1e3), (t - (nh + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ Vf.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3);
}
function u0(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function sh(e) {
  return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function oh(e) {
  var r = e < 0 ? 12 : 11, t = u0(e.toFixed(12));
  return t.length <= r || (t = e.toPrecision(10), t.length <= r) ? t : e.toExponential(5);
}
function fh(e) {
  var r = u0(e.toFixed(11));
  return r.length > (e < 0 ? 12 : 11) || r === "0" || r === "-0" ? e.toPrecision(6) : r;
}
function Zn(e) {
  var r = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E), t;
  return r >= -4 && r <= -1 ? t = e.toPrecision(10 + r) : Math.abs(r) <= 9 ? t = oh(e) : r === 10 ? t = e.toFixed(10).substr(0, 12) : t = fh(e), u0(sh(t.toUpperCase()));
}
function Na(e, r) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      return e ? "TRUE" : "FALSE";
    case "number":
      return (e | 0) === e ? e.toString(10) : Zn(e);
    case "undefined":
      return "";
    case "object":
      if (e == null) return "";
      if (e instanceof Date) return kr(14, jf(e, r && r.date1904), r);
  }
  throw new Error("unsupported value in General format: " + e);
}
function ch(e, r) {
  r[0] -= 581;
  var t = e.getDay();
  return e < 60 && (t = (t + 6) % 7), t;
}
function lh(e, r, t, a) {
  var n = "", i = 0, s = 0, o = t.y, f, c = 0;
  switch (e) {
    case 98:
      o = t.y + 543;
    case 121:
      switch (r.length) {
        case 1:
        case 2:
          f = o % 100, c = 2;
          break;
        default:
          f = o % 1e4, c = 4;
          break;
      }
      break;
    case 109:
      switch (r.length) {
        case 1:
        case 2:
          f = t.m, c = r.length;
          break;
        case 3:
          return ws[t.m - 1][1];
        case 5:
          return ws[t.m - 1][0];
        default:
          return ws[t.m - 1][2];
      }
      break;
    case 100:
      switch (r.length) {
        case 1:
        case 2:
          f = t.d, c = r.length;
          break;
        case 3:
          return uo[t.q][0];
        default:
          return uo[t.q][1];
      }
      break;
    case 104:
      switch (r.length) {
        case 1:
        case 2:
          f = 1 + (t.H + 11) % 12, c = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 72:
      switch (r.length) {
        case 1:
        case 2:
          f = t.H, c = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 77:
      switch (r.length) {
        case 1:
        case 2:
          f = t.M, c = r.length;
          break;
        default:
          throw "bad minute format: " + r;
      }
      break;
    case 115:
      if (r != "s" && r != "ss" && r != ".0" && r != ".00" && r != ".000") throw "bad second format: " + r;
      return t.u === 0 && (r == "s" || r == "ss") ? Cr(t.S, r.length) : (a >= 2 ? s = a === 3 ? 1e3 : 100 : s = a === 1 ? 10 : 1, i = Math.round(s * (t.S + t.u)), i >= 60 * s && (i = 0), r === "s" ? i === 0 ? "0" : "" + i / s : (n = Cr(i, 2 + a), r === "ss" ? n.substr(0, 2) : "." + n.substr(2, r.length - 1)));
    case 90:
      switch (r) {
        case "[h]":
        case "[hh]":
          f = t.D * 24 + t.H;
          break;
        case "[m]":
        case "[mm]":
          f = (t.D * 24 + t.H) * 60 + t.M;
          break;
        case "[s]":
        case "[ss]":
          f = ((t.D * 24 + t.H) * 60 + t.M) * 60 + Math.round(t.S + t.u);
          break;
        default:
          throw "bad abstime format: " + r;
      }
      c = r.length === 3 ? 1 : 2;
      break;
    case 101:
      f = o, c = 1;
      break;
  }
  var l = c > 0 ? Cr(f, c) : "";
  return l;
}
function fa(e) {
  var r = 3;
  if (e.length <= r) return e;
  for (var t = e.length % r, a = e.substr(0, t); t != e.length; t += r) a += (a.length > 0 ? "," : "") + e.substr(t, r);
  return a;
}
var Gf = /%/g;
function uh(e, r, t) {
  var a = r.replace(Gf, ""), n = r.length - a.length;
  return Yr(e, a, t * Math.pow(10, 2 * n)) + ut("%", n);
}
function hh(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return Yr(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function Xf(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + Xf(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), t.indexOf("e") === -1) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      for (t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i); t.substr(0, 2) === "0."; )
        t = t.charAt(0) + t.substr(2, n) + "." + t.substr(2 + n), t = t.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
      t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(o, f, c, l) {
      return f + c + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
var Yf = /# (\?+)( ?)\/( ?)(\d+)/;
function dh(e, r, t) {
  var a = parseInt(e[4], 10), n = Math.round(r * a), i = Math.floor(n / a), s = n - i * a, o = a;
  return t + (i === 0 ? "" : "" + i) + " " + (s === 0 ? ut(" ", e[1].length + 1 + e[4].length) : l0(s, e[1].length) + e[2] + "/" + e[3] + Cr(o, e[4].length));
}
function ph(e, r, t) {
  return t + (r === 0 ? "" : "" + r) + ut(" ", e[1].length + 2 + e[4].length);
}
var Kf = /^#*0*\.([0#]+)/, Jf = /\).*[0#]/, Zf = /\(###\) ###\\?-####/;
function Xt(e) {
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
function po(e, r) {
  var t = Math.pow(10, r);
  return "" + Math.round(e * t) / t;
}
function mo(e, r) {
  var t = e - Math.floor(e), a = Math.pow(10, r);
  return r < ("" + Math.round(t * a)).length ? 0 : Math.round(t * a);
}
function mh(e, r) {
  return r < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, r))).length ? 1 : 0;
}
function xh(e) {
  return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function pr(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Jf)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? pr("n", a, t) : "(" + pr("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return hh(e, r, t);
  if (r.indexOf("%") !== -1) return uh(e, r, t);
  if (r.indexOf("E") !== -1) return Xf(r, t);
  if (r.charCodeAt(0) === 36) return "$" + pr(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, o, f = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + Ga(f, r.length);
  if (r.match(/^[#?]+$/))
    return n = Ga(t, 0), n === "0" && (n = ""), n.length > r.length ? n : Xt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(Yf)) return dh(i, f, c);
  if (r.match(/^#+0+$/)) return c + Ga(f, r.length - r.indexOf("0"));
  if (i = r.match(Kf))
    return n = po(t, i[1].length).replace(/^([^\.]+)$/, "$1." + Xt(i[1])).replace(/\.$/, "." + Xt(i[1])).replace(/\.(\d*)$/, function(m, p) {
      return "." + p + ut("0", Xt(
        /*::(*/
        i[1]
      ).length - p.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + po(f, i[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + fa(Ga(f, 0));
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + pr(e, r, -t) : fa("" + (Math.floor(t) + mh(t, i[1].length))) + "." + Cr(mo(t, i[1].length), i[1].length);
  if (i = r.match(/^#,#*,#0/)) return pr(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = fn(pr(e, r.replace(/[\\-]/g, ""), t)), s = 0, fn(fn(r.replace(/\\/g, "")).replace(/[0#]/g, function(m) {
      return s < n.length ? n.charAt(s++) : m === "0" ? "0" : "";
    }));
  if (r.match(Zf))
    return n = pr(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), o = Wi(f, Math.pow(10, s) - 1, !1), n = "" + c, l = Yr(
      "n",
      /*::String(*/
      i[1],
      o[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = $i(o[2], s), l.length < i[4].length && (l = Xt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), o = Wi(f, Math.pow(10, s) - 1, !0), c + (o[0] || (o[1] ? "" : "0")) + " " + (o[1] ? l0(o[1], s) + i[2] + "/" + i[3] + $i(o[2], s) : ut(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = Ga(t, 0), r.length <= n.length ? n : Xt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0?]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, h = r.length - n.length - u;
    return Xt(r.substr(0, u) + n + r.substr(r.length - h));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return s = mo(t, i[1].length), t < 0 ? "-" + pr(e, r, -t) : fa(xh(t)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(m) {
      return "00," + (m.length < 3 ? Cr(0, 3 - m.length) : "") + m;
    }) + "." + Cr(s, i[1].length);
  switch (r) {
    case "###,##0.00":
      return pr(e, "#,##0.00", t);
    case "###,###":
    case "##,###":
    case "#,###":
      var d = fa(Ga(f, 0));
      return d !== "0" ? c + d : "";
    case "###,###.00":
      return pr(e, "###,##0.00", t).replace(/^0\./, ".");
    case "#,###.00":
      return pr(e, "#,##0.00", t).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + r + "|");
}
function gh(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return Yr(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function vh(e, r, t) {
  var a = r.replace(Gf, ""), n = r.length - a.length;
  return Yr(e, a, t * Math.pow(10, 2 * n)) + ut("%", n);
}
function qf(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + qf(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), !t.match(/[Ee]/)) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i), t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(o, f, c, l) {
      return f + c + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
function Rr(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(Jf)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? Rr("n", a, t) : "(" + Rr("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return gh(e, r, t);
  if (r.indexOf("%") !== -1) return vh(e, r, t);
  if (r.indexOf("E") !== -1) return qf(r, t);
  if (r.charCodeAt(0) === 36) return "$" + Rr(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, o, f = Math.abs(t), c = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return c + Cr(f, r.length);
  if (r.match(/^[#?]+$/))
    return n = "" + t, t === 0 && (n = ""), n.length > r.length ? n : Xt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(Yf)) return ph(i, f, c);
  if (r.match(/^#+0+$/)) return c + Cr(f, r.length - r.indexOf("0"));
  if (i = r.match(Kf))
    return n = ("" + t).replace(/^([^\.]+)$/, "$1." + Xt(i[1])).replace(/\.$/, "." + Xt(i[1])), n = n.replace(/\.(\d*)$/, function(m, p) {
      return "." + p + ut("0", Xt(i[1]).length - p.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return c + ("" + f).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return c + fa("" + f);
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + Rr(e, r, -t) : fa("" + t) + "." + ut("0", i[1].length);
  if (i = r.match(/^#,#*,#0/)) return Rr(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = fn(Rr(e, r.replace(/[\\-]/g, ""), t)), s = 0, fn(fn(r.replace(/\\/g, "")).replace(/[0#]/g, function(m) {
      return s < n.length ? n.charAt(s++) : m === "0" ? "0" : "";
    }));
  if (r.match(Zf))
    return n = Rr(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), o = Wi(f, Math.pow(10, s) - 1, !1), n = "" + c, l = Yr(
      "n",
      /*::String(*/
      i[1],
      o[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = $i(o[2], s), l.length < i[4].length && (l = Xt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), o = Wi(f, Math.pow(10, s) - 1, !0), c + (o[0] || (o[1] ? "" : "0")) + " " + (o[1] ? l0(o[1], s) + i[2] + "/" + i[3] + $i(o[2], s) : ut(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = "" + t, r.length <= n.length ? n : Xt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, h = r.length - n.length - u;
    return Xt(r.substr(0, u) + n + r.substr(r.length - h));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return t < 0 ? "-" + Rr(e, r, -t) : fa("" + t).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(m) {
      return "00," + (m.length < 3 ? Cr(0, 3 - m.length) : "") + m;
    }) + "." + Cr(0, i[1].length);
  switch (r) {
    case "###,###":
    case "##,###":
    case "#,###":
      var d = fa("" + f);
      return d !== "0" ? c + d : "";
    default:
      if (r.match(/\.[0#?]*$/)) return Rr(e, r.slice(0, r.lastIndexOf(".")), t) + Xt(r.slice(r.lastIndexOf(".")));
  }
  throw new Error("unsupported format |" + r + "|");
}
function Yr(e, r, t) {
  return (t | 0) === t ? Rr(e, r, t) : pr(e, r, t);
}
function wh(e) {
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
var Qf = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function gn(e) {
  for (var r = 0, t = "", a = ""; r < e.length; )
    switch (t = e.charAt(r)) {
      case "G":
        zi(e, r) && (r += 6), r++;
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
        if (a.match(Qf)) return !0;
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
function yh(e, r, t, a) {
  for (var n = [], i = "", s = 0, o = "", f = "t", c, l, u, h = "H"; s < e.length; )
    switch (o = e.charAt(s)) {
      case "G":
        if (!zi(e, s)) throw new Error("unrecognized character " + o + " in " + e);
        n[n.length] = { t: "G", v: "General" }, s += 7;
        break;
      case '"':
        for (i = ""; (u = e.charCodeAt(++s)) !== 34 && s < e.length; ) i += String.fromCharCode(u);
        n[n.length] = { t: "t", v: i }, ++s;
        break;
      case "\\":
        var d = e.charAt(++s), m = d === "(" || d === ")" ? d : "t";
        n[n.length] = { t: m, v: d }, ++s;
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
          if (c == null && (c = Ea(r, t, e.charAt(s + 1) === "2"), c == null))
            return "";
          n[n.length] = { t: "X", v: e.substr(s, 2) }, f = o, s += 2;
          break;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
        o = o.toLowerCase();
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        if (r < 0 || c == null && (c = Ea(r, t), c == null))
          return "";
        for (i = o; ++s < e.length && e.charAt(s).toLowerCase() === o; ) i += o;
        o === "m" && f.toLowerCase() === "h" && (o = "M"), o === "h" && (o = h), n[n.length] = { t: o, v: i }, f = o;
        break;
      case "A":
      case "a":
      case "上":
        var p = { t: o, v: o };
        if (c == null && (c = Ea(r, t)), e.substr(s, 3).toUpperCase() === "A/P" ? (c != null && (p.v = c.H >= 12 ? "P" : "A"), p.t = "T", h = "h", s += 3) : e.substr(s, 5).toUpperCase() === "AM/PM" ? (c != null && (p.v = c.H >= 12 ? "PM" : "AM"), p.t = "T", s += 5, h = "h") : e.substr(s, 5).toUpperCase() === "上午/下午" ? (c != null && (p.v = c.H >= 12 ? "下午" : "上午"), p.t = "T", s += 5, h = "h") : (p.t = "t", ++s), c == null && p.t === "T") return "";
        n[n.length] = p, f = o;
        break;
      case "[":
        for (i = o; e.charAt(s++) !== "]" && s < e.length; ) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(Qf)) {
          if (c == null && (c = Ea(r, t), c == null))
            return "";
          n[n.length] = { t: "Z", v: i.toLowerCase() }, f = i.charAt(1);
        } else i.indexOf("$") > -1 && (i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$", gn(e) || (n[n.length] = { t: "t", v: i }));
        break;
      case ".":
        if (c != null) {
          for (i = o; ++s < e.length && (o = e.charAt(s)) === "0"; ) i += o;
          n[n.length] = { t: "s", v: i };
          break;
        }
      case "0":
      case "#":
        for (i = o; ++s < e.length && "0#?.,E+-%".indexOf(o = e.charAt(s)) > -1; ) i += o;
        n[n.length] = { t: "n", v: i };
        break;
      case "?":
        for (i = o; e.charAt(++s) === o; ) i += o;
        n[n.length] = { t: o, v: i }, f = o;
        break;
      case "*":
        ++s, (e.charAt(s) == " " || e.charAt(s) == "*") && ++s;
        break;
      case "(":
      case ")":
        n[n.length] = { t: a === 1 ? "t" : o, v: o }, ++s;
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
        for (i = o; s < e.length && "0123456789".indexOf(e.charAt(++s)) > -1; ) i += e.charAt(s);
        n[n.length] = { t: "D", v: i };
        break;
      case " ":
        n[n.length] = { t: o, v: o }, ++s;
        break;
      case "$":
        n[n.length] = { t: "t", v: "$" }, ++s;
        break;
      default:
        if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(o) === -1) throw new Error("unrecognized character " + o + " in " + e);
        n[n.length] = { t: "t", v: o }, ++s;
        break;
    }
  var x = 0, v = 0, y;
  for (s = n.length - 1, f = "t"; s >= 0; --s)
    switch (n[s].t) {
      case "h":
      case "H":
        n[s].t = h, f = "h", x < 1 && (x = 1);
        break;
      case "s":
        (y = n[s].v.match(/\.0+$/)) && (v = Math.max(v, y[0].length - 1)), x < 3 && (x = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        f = n[s].t;
        break;
      case "m":
        f === "s" && (n[s].t = "M", x < 2 && (x = 2));
        break;
      case "X":
        break;
      case "Z":
        x < 1 && n[s].v.match(/[Hh]/) && (x = 1), x < 2 && n[s].v.match(/[Mm]/) && (x = 2), x < 3 && n[s].v.match(/[Ss]/) && (x = 3);
    }
  switch (x) {
    case 0:
      break;
    case 1:
      c.u >= 0.5 && (c.u = 0, ++c.S), c.S >= 60 && (c.S = 0, ++c.M), c.M >= 60 && (c.M = 0, ++c.H);
      break;
    case 2:
      c.u >= 0.5 && (c.u = 0, ++c.S), c.S >= 60 && (c.S = 0, ++c.M);
      break;
  }
  var g = "", b;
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
        n[s].v = lh(n[s].t.charCodeAt(0), n[s].v, c, v), n[s].t = "t";
        break;
      case "n":
      case "?":
        for (b = s + 1; n[b] != null && ((o = n[b].t) === "?" || o === "D" || (o === " " || o === "t") && n[b + 1] != null && (n[b + 1].t === "?" || n[b + 1].t === "t" && n[b + 1].v === "/") || n[s].t === "(" && (o === " " || o === "n" || o === ")") || o === "t" && (n[b].v === "/" || n[b].v === " " && n[b + 1] != null && n[b + 1].t == "?")); )
          n[s].v += n[b].v, n[b] = { v: "", t: ";" }, ++b;
        g += n[s].v, s = b - 1;
        break;
      case "G":
        n[s].t = "t", n[s].v = Na(r, t);
        break;
    }
  var _ = "", k, S;
  if (g.length > 0) {
    g.charCodeAt(0) == 40 ? (k = r < 0 && g.charCodeAt(0) === 45 ? -r : r, S = Yr("n", g, k)) : (k = r < 0 && a > 1 ? -r : r, S = Yr("n", g, k), k < 0 && n[0] && n[0].t == "t" && (S = S.substr(1), n[0].v = "-" + n[0].v)), b = S.length - 1;
    var R = n.length;
    for (s = 0; s < n.length; ++s) if (n[s] != null && n[s].t != "t" && n[s].v.indexOf(".") > -1) {
      R = s;
      break;
    }
    var T = n.length;
    if (R === n.length && S.indexOf("E") === -1) {
      for (s = n.length - 1; s >= 0; --s)
        n[s] == null || "n?".indexOf(n[s].t) === -1 || (b >= n[s].v.length - 1 ? (b -= n[s].v.length, n[s].v = S.substr(b + 1, n[s].v.length)) : b < 0 ? n[s].v = "" : (n[s].v = S.substr(0, b + 1), b = -1), n[s].t = "t", T = s);
      b >= 0 && T < n.length && (n[T].v = S.substr(0, b + 1) + n[T].v);
    } else if (R !== n.length && S.indexOf("E") === -1) {
      for (b = S.indexOf(".") - 1, s = R; s >= 0; --s)
        if (!(n[s] == null || "n?".indexOf(n[s].t) === -1)) {
          for (l = n[s].v.indexOf(".") > -1 && s === R ? n[s].v.indexOf(".") - 1 : n[s].v.length - 1, _ = n[s].v.substr(l + 1); l >= 0; --l)
            b >= 0 && (n[s].v.charAt(l) === "0" || n[s].v.charAt(l) === "#") && (_ = S.charAt(b--) + _);
          n[s].v = _, n[s].t = "t", T = s;
        }
      for (b >= 0 && T < n.length && (n[T].v = S.substr(0, b + 1) + n[T].v), b = S.indexOf(".") + 1, s = R; s < n.length; ++s)
        if (!(n[s] == null || "n?(".indexOf(n[s].t) === -1 && s !== R)) {
          for (l = n[s].v.indexOf(".") > -1 && s === R ? n[s].v.indexOf(".") + 1 : 0, _ = n[s].v.substr(0, l); l < n[s].v.length; ++l)
            b < S.length && (_ += S.charAt(b++));
          n[s].v = _, n[s].t = "t", T = s;
        }
    }
  }
  for (s = 0; s < n.length; ++s) n[s] != null && "n?".indexOf(n[s].t) > -1 && (k = a > 1 && r < 0 && s > 0 && n[s - 1].v === "-" ? -r : r, n[s].v = Yr(n[s].t, n[s].v, k), n[s].t = "t");
  var B = "";
  for (s = 0; s !== n.length; ++s) n[s] != null && (B += n[s].v);
  return B;
}
var xo = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function go(e, r) {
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
function _h(e, r) {
  var t = wh(e), a = t.length, n = t[a - 1].indexOf("@");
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
    var s = t[0].match(xo), o = t[1].match(xo);
    return go(r, s) ? [a, t[0]] : go(r, o) ? [a, t[1]] : [a, t[s != null && o != null ? 2 : 1]];
  }
  return [a, i];
}
function kr(e, r, t) {
  t == null && (t = {});
  var a = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && t.dateNF ? a = t.dateNF : a = e;
      break;
    case "number":
      e == 14 && t.dateNF ? a = t.dateNF : a = (t.table != null ? t.table : Se)[e], a == null && (a = t.table && t.table[ho[e]] || Se[ho[e]]), a == null && (a = ah[e] || "General");
      break;
  }
  if (zi(a, 0)) return Na(r, t);
  r instanceof Date && (r = jf(r, t.date1904));
  var n = _h(a, r);
  if (zi(n[1])) return Na(r, t);
  if (r === !0) r = "TRUE";
  else if (r === !1) r = "FALSE";
  else if (r === "" || r == null) return "";
  return yh(n[1], r, t, n[0]);
}
function Kr(e, r) {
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
function as(e) {
  for (var r = 0; r != 392; ++r)
    e[r] !== void 0 && Kr(e[r], r);
}
function vn() {
  Se = rh();
}
var kh = {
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
}, ec = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function Sh(e) {
  var r = typeof e == "number" ? Se[e] : e;
  return r = r.replace(ec, "(\\d+)"), new RegExp("^" + r + "$");
}
function Eh(e, r, t) {
  var a = -1, n = -1, i = -1, s = -1, o = -1, f = -1;
  (r.match(ec) || []).forEach(function(u, h) {
    var d = parseInt(t[h + 1], 10);
    switch (u.toLowerCase().charAt(0)) {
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
        f = d;
        break;
      case "m":
        s >= 0 ? o = d : n = d;
        break;
    }
  }), f >= 0 && o == -1 && n >= 0 && (o = n, n = -1);
  var c = ("" + (a >= 0 ? a : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (n >= 1 ? n : 1)).slice(-2) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2);
  c.length == 7 && (c = "0" + c), c.length == 8 && (c = "20" + c);
  var l = ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (o >= 0 ? o : 0)).slice(-2) + ":" + ("00" + (f >= 0 ? f : 0)).slice(-2);
  return s == -1 && o == -1 && f == -1 ? c : a == -1 && n == -1 && i == -1 ? l : c + "T" + l;
}
var Th = /* @__PURE__ */ function() {
  var e = {};
  e.version = "1.2.0";
  function r() {
    for (var S = 0, R = new Array(256), T = 0; T != 256; ++T)
      S = T, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, S = S & 1 ? -306674912 ^ S >>> 1 : S >>> 1, R[T] = S;
    return typeof Int32Array < "u" ? new Int32Array(R) : R;
  }
  var t = r();
  function a(S) {
    var R = 0, T = 0, B = 0, P = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
    for (B = 0; B != 256; ++B) P[B] = S[B];
    for (B = 0; B != 256; ++B)
      for (T = S[B], R = 256 + B; R < 4096; R += 256) T = P[R] = T >>> 8 ^ S[T & 255];
    var D = [];
    for (B = 1; B != 16; ++B) D[B - 1] = typeof Int32Array < "u" ? P.subarray(B * 256, B * 256 + 256) : P.slice(B * 256, B * 256 + 256);
    return D;
  }
  var n = a(t), i = n[0], s = n[1], o = n[2], f = n[3], c = n[4], l = n[5], u = n[6], h = n[7], d = n[8], m = n[9], p = n[10], x = n[11], v = n[12], y = n[13], g = n[14];
  function b(S, R) {
    for (var T = R ^ -1, B = 0, P = S.length; B < P; ) T = T >>> 8 ^ t[(T ^ S.charCodeAt(B++)) & 255];
    return ~T;
  }
  function _(S, R) {
    for (var T = R ^ -1, B = S.length - 15, P = 0; P < B; ) T = g[S[P++] ^ T & 255] ^ y[S[P++] ^ T >> 8 & 255] ^ v[S[P++] ^ T >> 16 & 255] ^ x[S[P++] ^ T >>> 24] ^ p[S[P++]] ^ m[S[P++]] ^ d[S[P++]] ^ h[S[P++]] ^ u[S[P++]] ^ l[S[P++]] ^ c[S[P++]] ^ f[S[P++]] ^ o[S[P++]] ^ s[S[P++]] ^ i[S[P++]] ^ t[S[P++]];
    for (B += 15; P < B; ) T = T >>> 8 ^ t[(T ^ S[P++]) & 255];
    return ~T;
  }
  function k(S, R) {
    for (var T = R ^ -1, B = 0, P = S.length, D = 0, W = 0; B < P; )
      D = S.charCodeAt(B++), D < 128 ? T = T >>> 8 ^ t[(T ^ D) & 255] : D < 2048 ? (T = T >>> 8 ^ t[(T ^ (192 | D >> 6 & 31)) & 255], T = T >>> 8 ^ t[(T ^ (128 | D & 63)) & 255]) : D >= 55296 && D < 57344 ? (D = (D & 1023) + 64, W = S.charCodeAt(B++) & 1023, T = T >>> 8 ^ t[(T ^ (240 | D >> 8 & 7)) & 255], T = T >>> 8 ^ t[(T ^ (128 | D >> 2 & 63)) & 255], T = T >>> 8 ^ t[(T ^ (128 | W >> 6 & 15 | (D & 3) << 4)) & 255], T = T >>> 8 ^ t[(T ^ (128 | W & 63)) & 255]) : (T = T >>> 8 ^ t[(T ^ (224 | D >> 12 & 15)) & 255], T = T >>> 8 ^ t[(T ^ (128 | D >> 6 & 63)) & 255], T = T >>> 8 ^ t[(T ^ (128 | D & 63)) & 255]);
    return ~T;
  }
  return e.table = t, e.bstr = b, e.buf = _, e.str = k, e;
}(), we = /* @__PURE__ */ function() {
  var r = {};
  r.version = "1.2.1";
  function t(w, A) {
    for (var E = w.split("/"), F = A.split("/"), C = 0, I = 0, j = Math.min(E.length, F.length); C < j; ++C) {
      if (I = E[C].length - F[C].length) return I;
      if (E[C] != F[C]) return E[C] < F[C] ? -1 : 1;
    }
    return E.length - F.length;
  }
  function a(w) {
    if (w.charAt(w.length - 1) == "/") return w.slice(0, -1).indexOf("/") === -1 ? w : a(w.slice(0, -1));
    var A = w.lastIndexOf("/");
    return A === -1 ? w : w.slice(0, A + 1);
  }
  function n(w) {
    if (w.charAt(w.length - 1) == "/") return n(w.slice(0, -1));
    var A = w.lastIndexOf("/");
    return A === -1 ? w : w.slice(A + 1);
  }
  function i(w, A) {
    typeof A == "string" && (A = new Date(A));
    var E = A.getHours();
    E = E << 6 | A.getMinutes(), E = E << 5 | A.getSeconds() >>> 1, w.write_shift(2, E);
    var F = A.getFullYear() - 1980;
    F = F << 4 | A.getMonth() + 1, F = F << 5 | A.getDate(), w.write_shift(2, F);
  }
  function s(w) {
    var A = w.read_shift(2) & 65535, E = w.read_shift(2) & 65535, F = /* @__PURE__ */ new Date(), C = E & 31;
    E >>>= 5;
    var I = E & 15;
    E >>>= 4, F.setMilliseconds(0), F.setFullYear(E + 1980), F.setMonth(I - 1), F.setDate(C);
    var j = A & 31;
    A >>>= 5;
    var q = A & 63;
    return A >>>= 6, F.setHours(A), F.setMinutes(q), F.setSeconds(j << 1), F;
  }
  function o(w) {
    It(w, 0);
    for (var A = (
      /*::(*/
      {}
    ), E = 0; w.l <= w.length - 4; ) {
      var F = w.read_shift(2), C = w.read_shift(2), I = w.l + C, j = {};
      switch (F) {
        case 21589:
          E = w.read_shift(1), E & 1 && (j.mtime = w.read_shift(4)), C > 5 && (E & 2 && (j.atime = w.read_shift(4)), E & 4 && (j.ctime = w.read_shift(4))), j.mtime && (j.mt = new Date(j.mtime * 1e3));
          break;
      }
      w.l = I, A[F] = j;
    }
    return A;
  }
  var f;
  function c() {
    return f || (f = {});
  }
  function l(w, A) {
    if (w[0] == 80 && w[1] == 75) return so(w, A);
    if ((w[0] | 32) == 109 && (w[1] | 32) == 105) return Pu(w, A);
    if (w.length < 512) throw new Error("CFB file size " + w.length + " < 512");
    var E = 3, F = 512, C = 0, I = 0, j = 0, q = 0, V = 0, G = [], X = (
      /*::(*/
      w.slice(0, 512)
    );
    It(X, 0);
    var ne = u(X);
    switch (E = ne[0], E) {
      case 3:
        F = 512;
        break;
      case 4:
        F = 4096;
        break;
      case 0:
        if (ne[1] == 0) return so(w, A);
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + E);
    }
    F !== 512 && (X = /*::(*/
    w.slice(0, F), It(
      X,
      28
      /* blob.l */
    ));
    var de = w.slice(0, F);
    h(X, E);
    var xe = X.read_shift(4, "i");
    if (E === 3 && xe !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + xe);
    X.l += 4, j = X.read_shift(4, "i"), X.l += 4, X.chk("00100000", "Mini Stream Cutoff Size: "), q = X.read_shift(4, "i"), C = X.read_shift(4, "i"), V = X.read_shift(4, "i"), I = X.read_shift(4, "i");
    for (var oe = -1, me = 0; me < 109 && (oe = X.read_shift(4, "i"), !(oe < 0)); ++me)
      G[me] = oe;
    var Ae = d(w, F);
    x(V, I, Ae, F, G);
    var st = y(Ae, j, G, F);
    st[j].name = "!Directory", C > 0 && q !== W && (st[q].name = "!MiniFAT"), st[G[0]].name = "!FAT", st.fat_addrs = G, st.ssz = F;
    var ot = {}, Nt = [], An = [], Cn = [];
    g(j, st, Ae, Nt, C, ot, An, q), m(An, Cn, Nt), Nt.shift();
    var Bn = {
      FileIndex: An,
      FullPaths: Cn
    };
    return A && A.raw && (Bn.raw = { header: de, sectors: Ae }), Bn;
  }
  function u(w) {
    if (w[w.l] == 80 && w[w.l + 1] == 75) return [0, 0];
    w.chk(se, "Header Signature: "), w.l += 16;
    var A = w.read_shift(2, "u");
    return [w.read_shift(2, "u"), A];
  }
  function h(w, A) {
    var E = 9;
    switch (w.l += 2, E = w.read_shift(2)) {
      case 9:
        if (A != 3) throw new Error("Sector Shift: Expected 9 saw " + E);
        break;
      case 12:
        if (A != 4) throw new Error("Sector Shift: Expected 12 saw " + E);
        break;
      default:
        throw new Error("Sector Shift: Expected 9 or 12 saw " + E);
    }
    w.chk("0600", "Mini Sector Shift: "), w.chk("000000000000", "Reserved: ");
  }
  function d(w, A) {
    for (var E = Math.ceil(w.length / A) - 1, F = [], C = 1; C < E; ++C) F[C - 1] = w.slice(C * A, (C + 1) * A);
    return F[E - 1] = w.slice(E * A), F;
  }
  function m(w, A, E) {
    for (var F = 0, C = 0, I = 0, j = 0, q = 0, V = E.length, G = [], X = []; F < V; ++F)
      G[F] = X[F] = F, A[F] = E[F];
    for (; q < X.length; ++q)
      F = X[q], C = w[F].L, I = w[F].R, j = w[F].C, G[F] === F && (C !== -1 && G[C] !== C && (G[F] = G[C]), I !== -1 && G[I] !== I && (G[F] = G[I])), j !== -1 && (G[j] = F), C !== -1 && F != G[F] && (G[C] = G[F], X.lastIndexOf(C) < q && X.push(C)), I !== -1 && F != G[F] && (G[I] = G[F], X.lastIndexOf(I) < q && X.push(I));
    for (F = 1; F < V; ++F) G[F] === F && (I !== -1 && G[I] !== I ? G[F] = G[I] : C !== -1 && G[C] !== C && (G[F] = G[C]));
    for (F = 1; F < V; ++F)
      if (w[F].type !== 0) {
        if (q = F, q != G[q]) do
          q = G[q], A[F] = A[q] + "/" + A[F];
        while (q !== 0 && G[q] !== -1 && q != G[q]);
        G[F] = -1;
      }
    for (A[0] += "/", F = 1; F < V; ++F)
      w[F].type !== 2 && (A[F] += "/");
  }
  function p(w, A, E) {
    for (var F = w.start, C = w.size, I = [], j = F; E && C > 0 && j >= 0; )
      I.push(A.slice(j * D, j * D + D)), C -= D, j = ka(E, j * 4);
    return I.length === 0 ? Z(0) : At(I).slice(0, w.size);
  }
  function x(w, A, E, F, C) {
    var I = W;
    if (w === W) {
      if (A !== 0) throw new Error("DIFAT chain shorter than expected");
    } else if (w !== -1) {
      var j = E[w], q = (F >>> 2) - 1;
      if (!j) return;
      for (var V = 0; V < q && (I = ka(j, V * 4)) !== W; ++V)
        C.push(I);
      x(ka(j, F - 4), A - 1, E, F, C);
    }
  }
  function v(w, A, E, F, C) {
    var I = [], j = [];
    C || (C = []);
    var q = F - 1, V = 0, G = 0;
    for (V = A; V >= 0; ) {
      C[V] = !0, I[I.length] = V, j.push(w[V]);
      var X = E[Math.floor(V * 4 / F)];
      if (G = V * 4 & q, F < 4 + G) throw new Error("FAT boundary crossed: " + V + " 4 " + F);
      if (!w[X]) break;
      V = ka(w[X], G);
    }
    return { nodes: I, data: Co([j]) };
  }
  function y(w, A, E, F) {
    var C = w.length, I = [], j = [], q = [], V = [], G = F - 1, X = 0, ne = 0, de = 0, xe = 0;
    for (X = 0; X < C; ++X)
      if (q = [], de = X + A, de >= C && (de -= C), !j[de]) {
        V = [];
        var oe = [];
        for (ne = de; ne >= 0; ) {
          oe[ne] = !0, j[ne] = !0, q[q.length] = ne, V.push(w[ne]);
          var me = E[Math.floor(ne * 4 / F)];
          if (xe = ne * 4 & G, F < 4 + xe) throw new Error("FAT boundary crossed: " + ne + " 4 " + F);
          if (!w[me] || (ne = ka(w[me], xe), oe[ne])) break;
        }
        I[de] = { nodes: q, data: Co([V]) };
      }
    return I;
  }
  function g(w, A, E, F, C, I, j, q) {
    for (var V = 0, G = F.length ? 2 : 0, X = A[w].data, ne = 0, de = 0, xe; ne < X.length; ne += 128) {
      var oe = (
        /*::(*/
        X.slice(ne, ne + 128)
      );
      It(oe, 64), de = oe.read_shift(2), xe = v0(oe, 0, de - G), F.push(xe);
      var me = {
        name: xe,
        type: oe.read_shift(1),
        color: oe.read_shift(1),
        L: oe.read_shift(4, "i"),
        R: oe.read_shift(4, "i"),
        C: oe.read_shift(4, "i"),
        clsid: oe.read_shift(16),
        state: oe.read_shift(4, "i"),
        start: 0,
        size: 0
      }, Ae = oe.read_shift(2) + oe.read_shift(2) + oe.read_shift(2) + oe.read_shift(2);
      Ae !== 0 && (me.ct = b(oe, oe.l - 8));
      var st = oe.read_shift(2) + oe.read_shift(2) + oe.read_shift(2) + oe.read_shift(2);
      st !== 0 && (me.mt = b(oe, oe.l - 8)), me.start = oe.read_shift(4, "i"), me.size = oe.read_shift(4, "i"), me.size < 0 && me.start < 0 && (me.size = me.type = 0, me.start = W, me.name = ""), me.type === 5 ? (V = me.start, C > 0 && V !== W && (A[V].name = "!StreamData")) : me.size >= 4096 ? (me.storage = "fat", A[me.start] === void 0 && (A[me.start] = v(E, me.start, A.fat_addrs, A.ssz)), A[me.start].name = me.name, me.content = A[me.start].data.slice(0, me.size)) : (me.storage = "minifat", me.size < 0 ? me.size = 0 : V !== W && me.start !== W && A[V] && (me.content = p(me, A[V].data, (A[q] || {}).data))), me.content && It(me.content, 0), I[xe] = me, j.push(me);
    }
  }
  function b(w, A) {
    return new Date((nr(w, A + 4) / 1e7 * Math.pow(2, 32) + nr(w, A) / 1e7 - 11644473600) * 1e3);
  }
  function _(w, A) {
    return c(), l(f.readFileSync(w), A);
  }
  function k(w, A) {
    var E = A && A.type;
    switch (E || Oe && Buffer.isBuffer(w) && (E = "buffer"), E || "base64") {
      case "file":
        return _(w, A);
      case "base64":
        return l(ir(fr(w)), A);
      case "binary":
        return l(ir(w), A);
    }
    return l(
      /*::typeof blob == 'string' ? new Buffer(blob, 'utf-8') : */
      w,
      A
    );
  }
  function S(w, A) {
    var E = A || {}, F = E.root || "Root Entry";
    if (w.FullPaths || (w.FullPaths = []), w.FileIndex || (w.FileIndex = []), w.FullPaths.length !== w.FileIndex.length) throw new Error("inconsistent CFB structure");
    w.FullPaths.length === 0 && (w.FullPaths[0] = F + "/", w.FileIndex[0] = { name: F, type: 5 }), E.CLSID && (w.FileIndex[0].clsid = E.CLSID), R(w);
  }
  function R(w) {
    var A = "Sh33tJ5";
    if (!we.find(w, "/" + A)) {
      var E = Z(4);
      E[0] = 55, E[1] = E[3] = 50, E[2] = 54, w.FileIndex.push({ name: A, type: 2, content: E, size: 4, L: 69, R: 69, C: 69 }), w.FullPaths.push(w.FullPaths[0] + A), T(w);
    }
  }
  function T(w, A) {
    S(w);
    for (var E = !1, F = !1, C = w.FullPaths.length - 1; C >= 0; --C) {
      var I = w.FileIndex[C];
      switch (I.type) {
        case 0:
          F ? E = !0 : (w.FileIndex.pop(), w.FullPaths.pop());
          break;
        case 1:
        case 2:
        case 5:
          F = !0, isNaN(I.R * I.L * I.C) && (E = !0), I.R > -1 && I.L > -1 && I.R == I.L && (E = !0);
          break;
        default:
          E = !0;
          break;
      }
    }
    if (!(!E && !A)) {
      var j = new Date(1987, 1, 19), q = 0, V = Object.create ? /* @__PURE__ */ Object.create(null) : {}, G = [];
      for (C = 0; C < w.FullPaths.length; ++C)
        V[w.FullPaths[C]] = !0, w.FileIndex[C].type !== 0 && G.push([w.FullPaths[C], w.FileIndex[C]]);
      for (C = 0; C < G.length; ++C) {
        var X = a(G[C][0]);
        F = V[X], F || (G.push([X, {
          name: n(X).replace("/", ""),
          type: 1,
          clsid: ee,
          ct: j,
          mt: j,
          content: null
        }]), V[X] = !0);
      }
      for (G.sort(function(xe, oe) {
        return t(xe[0], oe[0]);
      }), w.FullPaths = [], w.FileIndex = [], C = 0; C < G.length; ++C)
        w.FullPaths[C] = G[C][0], w.FileIndex[C] = G[C][1];
      for (C = 0; C < G.length; ++C) {
        var ne = w.FileIndex[C], de = w.FullPaths[C];
        if (ne.name = n(de).replace("/", ""), ne.L = ne.R = ne.C = -(ne.color = 1), ne.size = ne.content ? ne.content.length : 0, ne.start = 0, ne.clsid = ne.clsid || ee, C === 0)
          ne.C = G.length > 1 ? 1 : -1, ne.size = 0, ne.type = 5;
        else if (de.slice(-1) == "/") {
          for (q = C + 1; q < G.length && a(w.FullPaths[q]) != de; ++q) ;
          for (ne.C = q >= G.length ? -1 : q, q = C + 1; q < G.length && a(w.FullPaths[q]) != a(de); ++q) ;
          ne.R = q >= G.length ? -1 : q, ne.type = 1;
        } else
          a(w.FullPaths[C + 1] || "") == a(de) && (ne.R = C + 1), ne.type = 2;
      }
    }
  }
  function B(w, A) {
    var E = A || {};
    if (E.fileType == "mad") return Ru(w, E);
    switch (T(w), E.fileType) {
      case "zip":
        return Cu(w, E);
    }
    var F = function(xe) {
      for (var oe = 0, me = 0, Ae = 0; Ae < xe.FileIndex.length; ++Ae) {
        var st = xe.FileIndex[Ae];
        if (st.content) {
          var ot = st.content.length;
          ot > 0 && (ot < 4096 ? oe += ot + 63 >> 6 : me += ot + 511 >> 9);
        }
      }
      for (var Nt = xe.FullPaths.length + 3 >> 2, An = oe + 7 >> 3, Cn = oe + 127 >> 7, Bn = An + me + Nt + Cn, ya = Bn + 127 >> 7, xs = ya <= 109 ? 0 : Math.ceil((ya - 109) / 127); Bn + ya + xs + 127 >> 7 > ya; ) xs = ++ya <= 109 ? 0 : Math.ceil((ya - 109) / 127);
      var Hr = [1, xs, ya, Cn, Nt, me, oe, 0];
      return xe.FileIndex[0].size = oe << 6, Hr[7] = (xe.FileIndex[0].start = Hr[0] + Hr[1] + Hr[2] + Hr[3] + Hr[4] + Hr[5]) + (Hr[6] + 7 >> 3), Hr;
    }(w), C = Z(F[7] << 9), I = 0, j = 0;
    {
      for (I = 0; I < 8; ++I) C.write_shift(1, z[I]);
      for (I = 0; I < 8; ++I) C.write_shift(2, 0);
      for (C.write_shift(2, 62), C.write_shift(2, 3), C.write_shift(2, 65534), C.write_shift(2, 9), C.write_shift(2, 6), I = 0; I < 3; ++I) C.write_shift(2, 0);
      for (C.write_shift(4, 0), C.write_shift(4, F[2]), C.write_shift(4, F[0] + F[1] + F[2] + F[3] - 1), C.write_shift(4, 0), C.write_shift(4, 4096), C.write_shift(4, F[3] ? F[0] + F[1] + F[2] - 1 : W), C.write_shift(4, F[3]), C.write_shift(-4, F[1] ? F[0] - 1 : W), C.write_shift(4, F[1]), I = 0; I < 109; ++I) C.write_shift(-4, I < F[2] ? F[1] + I : -1);
    }
    if (F[1])
      for (j = 0; j < F[1]; ++j) {
        for (; I < 236 + j * 127; ++I) C.write_shift(-4, I < F[2] ? F[1] + I : -1);
        C.write_shift(-4, j === F[1] - 1 ? W : j + 1);
      }
    var q = function(xe) {
      for (j += xe; I < j - 1; ++I) C.write_shift(-4, I + 1);
      xe && (++I, C.write_shift(-4, W));
    };
    for (j = I = 0, j += F[1]; I < j; ++I) C.write_shift(-4, re.DIFSECT);
    for (j += F[2]; I < j; ++I) C.write_shift(-4, re.FATSECT);
    q(F[3]), q(F[4]);
    for (var V = 0, G = 0, X = w.FileIndex[0]; V < w.FileIndex.length; ++V)
      X = w.FileIndex[V], X.content && (G = X.content.length, !(G < 4096) && (X.start = j, q(G + 511 >> 9)));
    for (q(F[6] + 7 >> 3); C.l & 511; ) C.write_shift(-4, re.ENDOFCHAIN);
    for (j = I = 0, V = 0; V < w.FileIndex.length; ++V)
      X = w.FileIndex[V], X.content && (G = X.content.length, !(!G || G >= 4096) && (X.start = j, q(G + 63 >> 6)));
    for (; C.l & 511; ) C.write_shift(-4, re.ENDOFCHAIN);
    for (I = 0; I < F[4] << 2; ++I) {
      var ne = w.FullPaths[I];
      if (!ne || ne.length === 0) {
        for (V = 0; V < 17; ++V) C.write_shift(4, 0);
        for (V = 0; V < 3; ++V) C.write_shift(4, -1);
        for (V = 0; V < 12; ++V) C.write_shift(4, 0);
        continue;
      }
      X = w.FileIndex[I], I === 0 && (X.start = X.size ? X.start - 1 : W);
      var de = I === 0 && E.root || X.name;
      if (G = 2 * (de.length + 1), C.write_shift(64, de, "utf16le"), C.write_shift(2, G), C.write_shift(1, X.type), C.write_shift(1, X.color), C.write_shift(-4, X.L), C.write_shift(-4, X.R), C.write_shift(-4, X.C), X.clsid) C.write_shift(16, X.clsid, "hex");
      else for (V = 0; V < 4; ++V) C.write_shift(4, 0);
      C.write_shift(4, X.state || 0), C.write_shift(4, 0), C.write_shift(4, 0), C.write_shift(4, 0), C.write_shift(4, 0), C.write_shift(4, X.start), C.write_shift(4, X.size), C.write_shift(4, 0);
    }
    for (I = 1; I < w.FileIndex.length; ++I)
      if (X = w.FileIndex[I], X.size >= 4096)
        if (C.l = X.start + 1 << 9, Oe && Buffer.isBuffer(X.content))
          X.content.copy(C, C.l, 0, X.size), C.l += X.size + 511 & -512;
        else {
          for (V = 0; V < X.size; ++V) C.write_shift(1, X.content[V]);
          for (; V & 511; ++V) C.write_shift(1, 0);
        }
    for (I = 1; I < w.FileIndex.length; ++I)
      if (X = w.FileIndex[I], X.size > 0 && X.size < 4096)
        if (Oe && Buffer.isBuffer(X.content))
          X.content.copy(C, C.l, 0, X.size), C.l += X.size + 63 & -64;
        else {
          for (V = 0; V < X.size; ++V) C.write_shift(1, X.content[V]);
          for (; V & 63; ++V) C.write_shift(1, 0);
        }
    if (Oe)
      C.l = C.length;
    else
      for (; C.l < C.length; ) C.write_shift(1, 0);
    return C;
  }
  function P(w, A) {
    var E = w.FullPaths.map(function(V) {
      return V.toUpperCase();
    }), F = E.map(function(V) {
      var G = V.split("/");
      return G[G.length - (V.slice(-1) == "/" ? 2 : 1)];
    }), C = !1;
    A.charCodeAt(0) === 47 ? (C = !0, A = E[0].slice(0, -1) + A) : C = A.indexOf("/") !== -1;
    var I = A.toUpperCase(), j = C === !0 ? E.indexOf(I) : F.indexOf(I);
    if (j !== -1) return w.FileIndex[j];
    var q = !I.match(Rn);
    for (I = I.replace(Kt, ""), q && (I = I.replace(Rn, "!")), j = 0; j < E.length; ++j)
      if ((q ? E[j].replace(Rn, "!") : E[j]).replace(Kt, "") == I || (q ? F[j].replace(Rn, "!") : F[j]).replace(Kt, "") == I) return w.FileIndex[j];
    return null;
  }
  var D = 64, W = -2, se = "d0cf11e0a1b11ae1", z = [208, 207, 17, 224, 161, 177, 26, 225], ee = "00000000000000000000000000000000", re = {
    /* 2.1 Compund File Sector Numbers and Types */
    MAXREGSECT: -6,
    DIFSECT: -4,
    FATSECT: -3,
    ENDOFCHAIN: W,
    FREESECT: -1,
    /* 2.2 Compound File Header */
    HEADER_SIGNATURE: se,
    HEADER_MINOR_VERSION: "3e00",
    MAXREGSID: -6,
    NOSTREAM: -1,
    HEADER_CLSID: ee,
    /* 2.6.1 Compound File Directory Entry */
    EntryTypes: ["unknown", "storage", "stream", "lockbytes", "property", "root"]
  };
  function Le(w, A, E) {
    c();
    var F = B(w, E);
    f.writeFileSync(A, F);
  }
  function H(w) {
    for (var A = new Array(w.length), E = 0; E < w.length; ++E) A[E] = String.fromCharCode(w[E]);
    return A.join("");
  }
  function ke(w, A) {
    var E = B(w, A);
    switch (A && A.type || "buffer") {
      case "file":
        return c(), f.writeFileSync(A.filename, E), E;
      case "binary":
        return typeof E == "string" ? E : H(E);
      case "base64":
        return Jn(typeof E == "string" ? E : H(E));
      case "buffer":
        if (Oe) return Buffer.isBuffer(E) ? E : ea(E);
      case "array":
        return typeof E == "string" ? ir(E) : E;
    }
    return E;
  }
  var Fe;
  function N(w) {
    try {
      var A = w.InflateRaw, E = new A();
      if (E._processChunk(new Uint8Array([3, 0]), E._finishFlushFlag), E.bytesRead) Fe = w;
      else throw new Error("zlib does not expose bytesRead");
    } catch (F) {
      console.error("cannot use native zlib: " + (F.message || F));
    }
  }
  function U(w, A) {
    if (!Fe) return no(w, A);
    var E = Fe.InflateRaw, F = new E(), C = F._processChunk(w.slice(w.l), F._finishFlushFlag);
    return w.l += F.bytesRead, C;
  }
  function L(w) {
    return Fe ? Fe.deflateRawSync(w) : Ne(w);
  }
  var M = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Q = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], fe = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  function ce(w) {
    var A = (w << 1 | w << 11) & 139536 | (w << 5 | w << 15) & 558144;
    return (A >> 16 | A >> 8 | A) & 255;
  }
  for (var ie = typeof Uint8Array < "u", ae = ie ? new Uint8Array(256) : [], Ie = 0; Ie < 256; ++Ie) ae[Ie] = ce(Ie);
  function O(w, A) {
    var E = ae[w & 255];
    return A <= 8 ? E >>> 8 - A : (E = E << 8 | ae[w >> 8 & 255], A <= 16 ? E >>> 16 - A : (E = E << 8 | ae[w >> 16 & 255], E >>> 24 - A));
  }
  function et(w, A) {
    var E = A & 7, F = A >>> 3;
    return (w[F] | (E <= 6 ? 0 : w[F + 1] << 8)) >>> E & 3;
  }
  function Ue(w, A) {
    var E = A & 7, F = A >>> 3;
    return (w[F] | (E <= 5 ? 0 : w[F + 1] << 8)) >>> E & 7;
  }
  function qe(w, A) {
    var E = A & 7, F = A >>> 3;
    return (w[F] | (E <= 4 ? 0 : w[F + 1] << 8)) >>> E & 15;
  }
  function Re(w, A) {
    var E = A & 7, F = A >>> 3;
    return (w[F] | (E <= 3 ? 0 : w[F + 1] << 8)) >>> E & 31;
  }
  function pe(w, A) {
    var E = A & 7, F = A >>> 3;
    return (w[F] | (E <= 1 ? 0 : w[F + 1] << 8)) >>> E & 127;
  }
  function pt(w, A, E) {
    var F = A & 7, C = A >>> 3, I = (1 << E) - 1, j = w[C] >>> F;
    return E < 8 - F || (j |= w[C + 1] << 8 - F, E < 16 - F) || (j |= w[C + 2] << 16 - F, E < 24 - F) || (j |= w[C + 3] << 24 - F), j & I;
  }
  function ur(w, A, E) {
    var F = A & 7, C = A >>> 3;
    return F <= 5 ? w[C] |= (E & 7) << F : (w[C] |= E << F & 255, w[C + 1] = (E & 7) >> 8 - F), A + 3;
  }
  function Nr(w, A, E) {
    var F = A & 7, C = A >>> 3;
    return E = (E & 1) << F, w[C] |= E, A + 1;
  }
  function zr(w, A, E) {
    var F = A & 7, C = A >>> 3;
    return E <<= F, w[C] |= E & 255, E >>>= 8, w[C + 1] = E, A + 8;
  }
  function Fn(w, A, E) {
    var F = A & 7, C = A >>> 3;
    return E <<= F, w[C] |= E & 255, E >>>= 8, w[C + 1] = E & 255, w[C + 2] = E >>> 8, A + 16;
  }
  function aa(w, A) {
    var E = w.length, F = 2 * E > A ? 2 * E : A + 5, C = 0;
    if (E >= A) return w;
    if (Oe) {
      var I = co(F);
      if (w.copy) w.copy(I);
      else for (; C < w.length; ++C) I[C] = w[C];
      return I;
    } else if (ie) {
      var j = new Uint8Array(F);
      if (j.set) j.set(w);
      else for (; C < E; ++C) j[C] = w[C];
      return j;
    }
    return w.length = F, w;
  }
  function tr(w) {
    for (var A = new Array(w), E = 0; E < w; ++E) A[E] = 0;
    return A;
  }
  function Wr(w, A, E) {
    var F = 1, C = 0, I = 0, j = 0, q = 0, V = w.length, G = ie ? new Uint16Array(32) : tr(32);
    for (I = 0; I < 32; ++I) G[I] = 0;
    for (I = V; I < E; ++I) w[I] = 0;
    V = w.length;
    var X = ie ? new Uint16Array(V) : tr(V);
    for (I = 0; I < V; ++I)
      G[C = w[I]]++, F < C && (F = C), X[I] = 0;
    for (G[0] = 0, I = 1; I <= F; ++I) G[I + 16] = q = q + G[I - 1] << 1;
    for (I = 0; I < V; ++I)
      q = w[I], q != 0 && (X[I] = G[q + 16]++);
    var ne = 0;
    for (I = 0; I < V; ++I)
      if (ne = w[I], ne != 0)
        for (q = O(X[I], F) >> F - ne, j = (1 << F + 4 - ne) - 1; j >= 0; --j)
          A[q | j << ne] = ne & 15 | I << 4;
    return F;
  }
  var na = ie ? new Uint16Array(512) : tr(512), bn = ie ? new Uint16Array(32) : tr(32);
  if (!ie) {
    for (var Vt = 0; Vt < 512; ++Vt) na[Vt] = 0;
    for (Vt = 0; Vt < 32; ++Vt) bn[Vt] = 0;
  }
  (function() {
    for (var w = [], A = 0; A < 32; A++) w.push(5);
    Wr(w, bn, 32);
    var E = [];
    for (A = 0; A <= 143; A++) E.push(8);
    for (; A <= 255; A++) E.push(9);
    for (; A <= 279; A++) E.push(7);
    for (; A <= 287; A++) E.push(8);
    Wr(E, na, 288);
  })();
  var Dr = /* @__PURE__ */ function() {
    for (var A = ie ? new Uint8Array(32768) : [], E = 0, F = 0; E < fe.length - 1; ++E)
      for (; F < fe[E + 1]; ++F) A[F] = E;
    for (; F < 32768; ++F) A[F] = 29;
    var C = ie ? new Uint8Array(259) : [];
    for (E = 0, F = 0; E < Q.length - 1; ++E)
      for (; F < Q[E + 1]; ++F) C[F] = E;
    function I(q, V) {
      for (var G = 0; G < q.length; ) {
        var X = Math.min(65535, q.length - G), ne = G + X == q.length;
        for (V.write_shift(1, +ne), V.write_shift(2, X), V.write_shift(2, ~X & 65535); X-- > 0; ) V[V.l++] = q[G++];
      }
      return V.l;
    }
    function j(q, V) {
      for (var G = 0, X = 0, ne = ie ? new Uint16Array(32768) : []; X < q.length; ) {
        var de = (
          /* data.length - boff; */
          Math.min(65535, q.length - X)
        );
        if (de < 10) {
          for (G = ur(V, G, +(X + de == q.length)), G & 7 && (G += 8 - (G & 7)), V.l = G / 8 | 0, V.write_shift(2, de), V.write_shift(2, ~de & 65535); de-- > 0; ) V[V.l++] = q[X++];
          G = V.l * 8;
          continue;
        }
        G = ur(V, G, +(X + de == q.length) + 2);
        for (var xe = 0; de-- > 0; ) {
          var oe = q[X];
          xe = (xe << 5 ^ oe) & 32767;
          var me = -1, Ae = 0;
          if ((me = ne[xe]) && (me |= X & -32768, me > X && (me -= 32768), me < X))
            for (; q[me + Ae] == q[X + Ae] && Ae < 250; ) ++Ae;
          if (Ae > 2) {
            oe = C[Ae], oe <= 22 ? G = zr(V, G, ae[oe + 1] >> 1) - 1 : (zr(V, G, 3), G += 5, zr(V, G, ae[oe - 23] >> 5), G += 3);
            var st = oe < 8 ? 0 : oe - 4 >> 2;
            st > 0 && (Fn(V, G, Ae - Q[oe]), G += st), oe = A[X - me], G = zr(V, G, ae[oe] >> 3), G -= 3;
            var ot = oe < 4 ? 0 : oe - 2 >> 1;
            ot > 0 && (Fn(V, G, X - me - fe[oe]), G += ot);
            for (var Nt = 0; Nt < Ae; ++Nt)
              ne[xe] = X & 32767, xe = (xe << 5 ^ q[X]) & 32767, ++X;
            de -= Ae - 1;
          } else
            oe <= 143 ? oe = oe + 48 : G = Nr(V, G, 1), G = zr(V, G, ae[oe]), ne[xe] = X & 32767, ++X;
        }
        G = zr(V, G, 0) - 1;
      }
      return V.l = (G + 7) / 8 | 0, V.l;
    }
    return function(V, G) {
      return V.length < 8 ? I(V, G) : j(V, G);
    };
  }();
  function Ne(w) {
    var A = Z(50 + Math.floor(w.length * 1.1)), E = Dr(w, A);
    return A.slice(0, E);
  }
  var mt = ie ? new Uint16Array(32768) : tr(32768), hr = ie ? new Uint16Array(32768) : tr(32768), Et = ie ? new Uint16Array(128) : tr(128), wa = 1, ao = 1;
  function Fu(w, A) {
    var E = Re(w, A) + 257;
    A += 5;
    var F = Re(w, A) + 1;
    A += 5;
    var C = qe(w, A) + 4;
    A += 4;
    for (var I = 0, j = ie ? new Uint8Array(19) : tr(19), q = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], V = 1, G = ie ? new Uint8Array(8) : tr(8), X = ie ? new Uint8Array(8) : tr(8), ne = j.length, de = 0; de < C; ++de)
      j[M[de]] = I = Ue(w, A), V < I && (V = I), G[I]++, A += 3;
    var xe = 0;
    for (G[0] = 0, de = 1; de <= V; ++de) X[de] = xe = xe + G[de - 1] << 1;
    for (de = 0; de < ne; ++de) (xe = j[de]) != 0 && (q[de] = X[xe]++);
    var oe = 0;
    for (de = 0; de < ne; ++de)
      if (oe = j[de], oe != 0) {
        xe = ae[q[de]] >> 8 - oe;
        for (var me = (1 << 7 - oe) - 1; me >= 0; --me) Et[xe | me << oe] = oe & 7 | de << 3;
      }
    var Ae = [];
    for (V = 1; Ae.length < E + F; )
      switch (xe = Et[pe(w, A)], A += xe & 7, xe >>>= 3) {
        case 16:
          for (I = 3 + et(w, A), A += 2, xe = Ae[Ae.length - 1]; I-- > 0; ) Ae.push(xe);
          break;
        case 17:
          for (I = 3 + Ue(w, A), A += 3; I-- > 0; ) Ae.push(0);
          break;
        case 18:
          for (I = 11 + pe(w, A), A += 7; I-- > 0; ) Ae.push(0);
          break;
        default:
          Ae.push(xe), V < xe && (V = xe);
          break;
      }
    var st = Ae.slice(0, E), ot = Ae.slice(E);
    for (de = E; de < 286; ++de) st[de] = 0;
    for (de = F; de < 30; ++de) ot[de] = 0;
    return wa = Wr(st, mt, 286), ao = Wr(ot, hr, 30), A;
  }
  function bu(w, A) {
    if (w[0] == 3 && !(w[1] & 3))
      return [la(A), 2];
    for (var E = 0, F = 0, C = co(A || 1 << 18), I = 0, j = C.length >>> 0, q = 0, V = 0; !(F & 1); ) {
      if (F = Ue(w, E), E += 3, F >>> 1)
        F >> 1 == 1 ? (q = 9, V = 5) : (E = Fu(w, E), q = wa, V = ao);
      else {
        E & 7 && (E += 8 - (E & 7));
        var G = w[E >>> 3] | w[(E >>> 3) + 1] << 8;
        if (E += 32, G > 0)
          for (!A && j < I + G && (C = aa(C, I + G), j = C.length); G-- > 0; )
            C[I++] = w[E >>> 3], E += 8;
        continue;
      }
      for (; ; ) {
        !A && j < I + 32767 && (C = aa(C, I + 32767), j = C.length);
        var X = pt(w, E, q), ne = F >>> 1 == 1 ? na[X] : mt[X];
        if (E += ne & 15, ne >>>= 4, !(ne >>> 8 & 255)) C[I++] = ne;
        else {
          if (ne == 256) break;
          ne -= 257;
          var de = ne < 8 ? 0 : ne - 4 >> 2;
          de > 5 && (de = 0);
          var xe = I + Q[ne];
          de > 0 && (xe += pt(w, E, de), E += de), X = pt(w, E, V), ne = F >>> 1 == 1 ? bn[X] : hr[X], E += ne & 15, ne >>>= 4;
          var oe = ne < 4 ? 0 : ne - 2 >> 1, me = fe[ne];
          for (oe > 0 && (me += pt(w, E, oe), E += oe), !A && j < xe && (C = aa(C, xe + 100), j = C.length); I < xe; )
            C[I] = C[I - me], ++I;
        }
      }
    }
    return A ? [C, E + 7 >>> 3] : [C.slice(0, I), E + 7 >>> 3];
  }
  function no(w, A) {
    var E = w.slice(w.l || 0), F = bu(E, A);
    return w.l += F[1], F[0];
  }
  function io(w, A) {
    if (w)
      typeof console < "u" && console.error(A);
    else throw new Error(A);
  }
  function so(w, A) {
    var E = (
      /*::(*/
      w
    );
    It(E, 0);
    var F = [], C = [], I = {
      FileIndex: F,
      FullPaths: C
    };
    S(I, { root: A.root });
    for (var j = E.length - 4; (E[j] != 80 || E[j + 1] != 75 || E[j + 2] != 5 || E[j + 3] != 6) && j >= 0; ) --j;
    E.l = j + 4, E.l += 4;
    var q = E.read_shift(2);
    E.l += 6;
    var V = E.read_shift(4);
    for (E.l = V, j = 0; j < q; ++j) {
      E.l += 20;
      var G = E.read_shift(4), X = E.read_shift(4), ne = E.read_shift(2), de = E.read_shift(2), xe = E.read_shift(2);
      E.l += 8;
      var oe = E.read_shift(4), me = o(
        /*::(*/
        E.slice(E.l + ne, E.l + ne + de)
        /*:: :any)*/
      );
      E.l += ne + de + xe;
      var Ae = E.l;
      E.l = oe + 4, Au(E, G, X, I, me), E.l = Ae;
    }
    return I;
  }
  function Au(w, A, E, F, C) {
    w.l += 2;
    var I = w.read_shift(2), j = w.read_shift(2), q = s(w);
    if (I & 8257) throw new Error("Unsupported ZIP encryption");
    for (var V = w.read_shift(4), G = w.read_shift(4), X = w.read_shift(4), ne = w.read_shift(2), de = w.read_shift(2), xe = "", oe = 0; oe < ne; ++oe) xe += String.fromCharCode(w[w.l++]);
    if (de) {
      var me = o(
        /*::(*/
        w.slice(w.l, w.l + de)
        /*:: :any)*/
      );
      (me[21589] || {}).mt && (q = me[21589].mt), ((C || {})[21589] || {}).mt && (q = C[21589].mt);
    }
    w.l += de;
    var Ae = w.slice(w.l, w.l + G);
    switch (j) {
      case 8:
        Ae = U(w, X);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + j);
    }
    var st = !1;
    I & 8 && (V = w.read_shift(4), V == 134695760 && (V = w.read_shift(4), st = !0), G = w.read_shift(4), X = w.read_shift(4)), G != A && io(st, "Bad compressed size: " + A + " != " + G), X != E && io(st, "Bad uncompressed size: " + E + " != " + X), ms(F, xe, Ae, { unsafe: !0, mt: q });
  }
  function Cu(w, A) {
    var E = A || {}, F = [], C = [], I = Z(1), j = E.compression ? 8 : 0, q = 0, V = 0, G = 0, X = 0, ne = 0, de = w.FullPaths[0], xe = de, oe = w.FileIndex[0], me = [], Ae = 0;
    for (V = 1; V < w.FullPaths.length; ++V)
      if (xe = w.FullPaths[V].slice(de.length), oe = w.FileIndex[V], !(!oe.size || !oe.content || xe == "Sh33tJ5")) {
        var st = X, ot = Z(xe.length);
        for (G = 0; G < xe.length; ++G) ot.write_shift(1, xe.charCodeAt(G) & 127);
        ot = ot.slice(0, ot.l), me[ne] = Th.buf(
          /*::((*/
          oe.content,
          0
        );
        var Nt = oe.content;
        j == 8 && (Nt = L(Nt)), I = Z(30), I.write_shift(4, 67324752), I.write_shift(2, 20), I.write_shift(2, q), I.write_shift(2, j), oe.mt ? i(I, oe.mt) : I.write_shift(4, 0), I.write_shift(-4, me[ne]), I.write_shift(4, Nt.length), I.write_shift(
          4,
          /*::(*/
          oe.content.length
        ), I.write_shift(2, ot.length), I.write_shift(2, 0), X += I.length, F.push(I), X += ot.length, F.push(ot), X += Nt.length, F.push(Nt), I = Z(46), I.write_shift(4, 33639248), I.write_shift(2, 0), I.write_shift(2, 20), I.write_shift(2, q), I.write_shift(2, j), I.write_shift(4, 0), I.write_shift(-4, me[ne]), I.write_shift(4, Nt.length), I.write_shift(
          4,
          /*::(*/
          oe.content.length
        ), I.write_shift(2, ot.length), I.write_shift(2, 0), I.write_shift(2, 0), I.write_shift(2, 0), I.write_shift(2, 0), I.write_shift(4, 0), I.write_shift(4, st), Ae += I.l, C.push(I), Ae += ot.length, C.push(ot), ++ne;
      }
    return I = Z(22), I.write_shift(4, 101010256), I.write_shift(2, 0), I.write_shift(2, 0), I.write_shift(2, ne), I.write_shift(2, ne), I.write_shift(4, Ae), I.write_shift(4, X), I.write_shift(2, 0), At([At(F), At(C), I]);
  }
  var Si = {
    htm: "text/html",
    xml: "text/xml",
    gif: "image/gif",
    jpg: "image/jpeg",
    png: "image/png",
    mso: "application/x-mso",
    thmx: "application/vnd.ms-officetheme",
    sh33tj5: "application/octet-stream"
  };
  function Bu(w, A) {
    if (w.ctype) return w.ctype;
    var E = w.name || "", F = E.match(/\.([^\.]+)$/);
    return F && Si[F[1]] || A && (F = (E = A).match(/[\.\\]([^\.\\])+$/), F && Si[F[1]]) ? Si[F[1]] : "application/octet-stream";
  }
  function Iu(w) {
    for (var A = Jn(w), E = [], F = 0; F < A.length; F += 76) E.push(A.slice(F, F + 76));
    return E.join(`\r
`) + `\r
`;
  }
  function Ou(w) {
    var A = w.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(G) {
      var X = G.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (X.length == 1 ? "0" + X : X);
    });
    A = A.replace(/ $/mg, "=20").replace(/\t$/mg, "=09"), A.charAt(0) == `
` && (A = "=0D" + A.slice(1)), A = A.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, `
=0A`).replace(/([^\r\n])\n/mg, "$1=0A");
    for (var E = [], F = A.split(`\r
`), C = 0; C < F.length; ++C) {
      var I = F[C];
      if (I.length == 0) {
        E.push("");
        continue;
      }
      for (var j = 0; j < I.length; ) {
        var q = 76, V = I.slice(j, j + q);
        V.charAt(q - 1) == "=" ? q-- : V.charAt(q - 2) == "=" ? q -= 2 : V.charAt(q - 3) == "=" && (q -= 3), V = I.slice(j, j + q), j += q, j < I.length && (V += "="), E.push(V);
      }
    }
    return E.join(`\r
`);
  }
  function Nu(w) {
    for (var A = [], E = 0; E < w.length; ++E) {
      for (var F = w[E]; E <= w.length && F.charAt(F.length - 1) == "="; ) F = F.slice(0, F.length - 1) + w[++E];
      A.push(F);
    }
    for (var C = 0; C < A.length; ++C) A[C] = A[C].replace(/[=][0-9A-Fa-f]{2}/g, function(I) {
      return String.fromCharCode(parseInt(I.slice(1), 16));
    });
    return ir(A.join(`\r
`));
  }
  function Du(w, A, E) {
    for (var F = "", C = "", I = "", j, q = 0; q < 10; ++q) {
      var V = A[q];
      if (!V || V.match(/^\s*$/)) break;
      var G = V.match(/^(.*?):\s*([^\s].*)$/);
      if (G) switch (G[1].toLowerCase()) {
        case "content-location":
          F = G[2].trim();
          break;
        case "content-type":
          I = G[2].trim();
          break;
        case "content-transfer-encoding":
          C = G[2].trim();
          break;
      }
    }
    switch (++q, C.toLowerCase()) {
      case "base64":
        j = ir(fr(A.slice(q).join("")));
        break;
      case "quoted-printable":
        j = Nu(A.slice(q));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + C);
    }
    var X = ms(w, F.slice(E.length), j, { unsafe: !0 });
    I && (X.ctype = I);
  }
  function Pu(w, A) {
    if (H(w.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
    var E = A && A.root || "", F = (Oe && Buffer.isBuffer(w) ? w.toString("binary") : H(w)).split(`\r
`), C = 0, I = "";
    for (C = 0; C < F.length; ++C)
      if (I = F[C], !!/^Content-Location:/i.test(I) && (I = I.slice(I.indexOf("file")), E || (E = I.slice(0, I.lastIndexOf("/") + 1)), I.slice(0, E.length) != E))
        for (; E.length > 0 && (E = E.slice(0, E.length - 1), E = E.slice(0, E.lastIndexOf("/") + 1), I.slice(0, E.length) != E); )
          ;
    var j = (F[1] || "").match(/boundary="(.*?)"/);
    if (!j) throw new Error("MAD cannot find boundary");
    var q = "--" + (j[1] || ""), V = [], G = [], X = {
      FileIndex: V,
      FullPaths: G
    };
    S(X);
    var ne, de = 0;
    for (C = 0; C < F.length; ++C) {
      var xe = F[C];
      xe !== q && xe !== q + "--" || (de++ && Du(X, F.slice(ne, C), E), ne = C);
    }
    return X;
  }
  function Ru(w, A) {
    var E = A || {}, F = E.boundary || "SheetJS";
    F = "------=" + F;
    for (var C = [
      "MIME-Version: 1.0",
      'Content-Type: multipart/related; boundary="' + F.slice(2) + '"',
      "",
      "",
      ""
    ], I = w.FullPaths[0], j = I, q = w.FileIndex[0], V = 1; V < w.FullPaths.length; ++V)
      if (j = w.FullPaths[V].slice(I.length), q = w.FileIndex[V], !(!q.size || !q.content || j == "Sh33tJ5")) {
        j = j.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(Ae) {
          return "_x" + Ae.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(Ae) {
          return "_u" + Ae.charCodeAt(0).toString(16) + "_";
        });
        for (var G = q.content, X = Oe && Buffer.isBuffer(G) ? G.toString("binary") : H(G), ne = 0, de = Math.min(1024, X.length), xe = 0, oe = 0; oe <= de; ++oe) (xe = X.charCodeAt(oe)) >= 32 && xe < 128 && ++ne;
        var me = ne >= de * 4 / 5;
        C.push(F), C.push("Content-Location: " + (E.root || "file:///C:/SheetJS/") + j), C.push("Content-Transfer-Encoding: " + (me ? "quoted-printable" : "base64")), C.push("Content-Type: " + Bu(q, j)), C.push(""), C.push(me ? Ou(X) : Iu(X));
      }
    return C.push(F + `--\r
`), C.join(`\r
`);
  }
  function Lu(w) {
    var A = {};
    return S(A, w), A;
  }
  function ms(w, A, E, F) {
    var C = F && F.unsafe;
    C || S(w);
    var I = !C && we.find(w, A);
    if (!I) {
      var j = w.FullPaths[0];
      A.slice(0, j.length) == j ? j = A : (j.slice(-1) != "/" && (j += "/"), j = (j + A).replace("//", "/")), I = { name: n(A), type: 2 }, w.FileIndex.push(I), w.FullPaths.push(j), C || we.utils.cfb_gc(w);
    }
    return I.content = E, I.size = E ? E.length : 0, F && (F.CLSID && (I.clsid = F.CLSID), F.mt && (I.mt = F.mt), F.ct && (I.ct = F.ct)), I;
  }
  function Mu(w, A) {
    S(w);
    var E = we.find(w, A);
    if (E) {
      for (var F = 0; F < w.FileIndex.length; ++F) if (w.FileIndex[F] == E)
        return w.FileIndex.splice(F, 1), w.FullPaths.splice(F, 1), !0;
    }
    return !1;
  }
  function Uu(w, A, E) {
    S(w);
    var F = we.find(w, A);
    if (F) {
      for (var C = 0; C < w.FileIndex.length; ++C) if (w.FileIndex[C] == F)
        return w.FileIndex[C].name = n(E), w.FullPaths[C] = E, !0;
    }
    return !1;
  }
  function $u(w) {
    T(w, !0);
  }
  return r.find = P, r.read = k, r.parse = l, r.write = ke, r.writeFile = Le, r.utils = {
    cfb_new: Lu,
    cfb_add: ms,
    cfb_del: Mu,
    cfb_mov: Uu,
    cfb_gc: $u,
    ReadShift: Un,
    CheckField: kc,
    prep_blob: It,
    bconcat: At,
    use_zlib: N,
    _deflateRaw: Ne,
    _inflateRaw: no,
    consts: re
  }, r;
}();
function Fh(e) {
  return typeof e == "string" ? rs(e) : Array.isArray(e) ? qu(e) : e;
}
function ui(e, r, t) {
  if (typeof Deno < "u") {
    if (t && typeof r == "string") switch (t) {
      case "utf8":
        r = new TextEncoder(t).encode(r);
        break;
      case "binary":
        r = rs(r);
        break;
      default:
        throw new Error("Unsupported encoding " + t);
    }
    return Deno.writeFileSync(e, r);
  }
  var a = t == "utf8" ? Mr(r) : r;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(a, e);
  if (typeof Blob < "u") {
    var n = new Blob([Fh(a)], { type: "application/octet-stream" });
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
    var o = File(e);
    return o.open("w"), o.encoding = "binary", Array.isArray(r) && (r = xa(r)), o.write(r), o.close(), r;
  } catch (f) {
    if (!f.message || !f.message.match(/onstruct/)) throw f;
  }
  throw new Error("cannot save file " + e);
}
function bh(e) {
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
function dt(e) {
  for (var r = Object.keys(e), t = [], a = 0; a < r.length; ++a) Object.prototype.hasOwnProperty.call(e, r[a]) && t.push(r[a]);
  return t;
}
function vo(e, r) {
  for (var t = [], a = dt(e), n = 0; n !== a.length; ++n) t[e[a[n]][r]] == null && (t[e[a[n]][r]] = a[n]);
  return t;
}
function ns(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = t[a];
  return r;
}
function is(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = parseInt(t[a], 10);
  return r;
}
function Ah(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a)
    r[e[t[a]]] == null && (r[e[t[a]]] = []), r[e[t[a]]].push(t[a]);
  return r;
}
var Hi = /* @__PURE__ */ new Date(1899, 11, 30, 0, 0, 0);
function Ft(e, r) {
  var t = /* @__PURE__ */ e.getTime(), a = /* @__PURE__ */ Hi.getTime() + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ Hi.getTimezoneOffset()) * 6e4;
  return (t - a) / (24 * 60 * 60 * 1e3);
}
var tc = /* @__PURE__ */ new Date(), Ch = /* @__PURE__ */ Hi.getTime() + (/* @__PURE__ */ tc.getTimezoneOffset() - /* @__PURE__ */ Hi.getTimezoneOffset()) * 6e4, wo = /* @__PURE__ */ tc.getTimezoneOffset();
function ss(e) {
  var r = /* @__PURE__ */ new Date();
  return r.setTime(e * 24 * 60 * 60 * 1e3 + Ch), r.getTimezoneOffset() !== wo && r.setTime(r.getTime() + (r.getTimezoneOffset() - wo) * 6e4), r;
}
function Bh(e) {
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
var yo = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), rc = /* @__PURE__ */ isNaN(/* @__PURE__ */ yo.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : yo, Ih = /* @__PURE__ */ rc.getFullYear() == 2017;
function rt(e, r) {
  var t = new Date(e);
  if (Ih)
    return r > 0 ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3) : r < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3), t;
  if (e instanceof Date) return e;
  if (rc.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
    var a = t.getFullYear();
    return e.indexOf("" + a) > -1 || t.setFullYear(t.getFullYear() + 100), t;
  }
  var n = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"], i = new Date(+n[0], +n[1] - 1, +n[2], +n[3] || 0, +n[4] || 0, +n[5] || 0);
  return e.indexOf("Z") > -1 && (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)), i;
}
function Da(e, r) {
  if (Oe && Buffer.isBuffer(e)) {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return Mr(e.slice(2).toString("utf16le"));
      if (e[1] == 254 && e[2] == 255) return Mr(Hf(e.slice(2).toString("binary")));
    }
    return e.toString("binary");
  }
  if (typeof TextDecoder < "u") try {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return Mr(new TextDecoder("utf-16le").decode(e.slice(2)));
      if (e[0] == 254 && e[1] == 255) return Mr(new TextDecoder("utf-16be").decode(e.slice(2)));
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
function at(e) {
  if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var r = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = at(e[t]));
  return r;
}
function ut(e, r) {
  for (var t = ""; t.length < r; ) t += e;
  return t;
}
function Ir(e) {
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
var Oh = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function hn(e) {
  var r = new Date(e), t = /* @__PURE__ */ new Date(NaN), a = r.getYear(), n = r.getMonth(), i = r.getDate();
  if (isNaN(i)) return t;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), s.length > 3 && Oh.indexOf(s) == -1) return t;
  } else if (s.match(/[a-z]/)) return t;
  return a < 0 || a > 8099 ? t : (n > 0 || i > 1) && a != 101 ? r : e.match(/[^-0-9:,\/\\]/) ? t : r;
}
var Nh = /* @__PURE__ */ function() {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function(t, a, n) {
    if (e || typeof a == "string") return t.split(a);
    for (var i = t.split(a), s = [i[0]], o = 1; o < i.length; ++o)
      s.push(n), s.push(i[o]);
    return s;
  };
}();
function ac(e) {
  return e ? e.content && e.type ? Da(e.content, !0) : e.data ? Pn(e.data) : e.asNodeBuffer && Oe ? Pn(e.asNodeBuffer().toString("binary")) : e.asBinary ? Pn(e.asBinary()) : e._data && e._data.getContent ? Pn(Da(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function nc(e) {
  if (!e) return null;
  if (e.data) return oo(e.data);
  if (e.asNodeBuffer && Oe) return e.asNodeBuffer();
  if (e._data && e._data.getContent) {
    var r = e._data.getContent();
    return typeof r == "string" ? oo(r) : Array.prototype.slice.call(r);
  }
  return e.content && e.type ? e.content : null;
}
function Dh(e) {
  return e && e.name.slice(-4) === ".bin" ? nc(e) : ac(e);
}
function vr(e, r) {
  for (var t = e.FullPaths || dt(e.files), a = r.toLowerCase().replace(/[\/]/g, "\\"), n = a.replace(/\\/g, "/"), i = 0; i < t.length; ++i) {
    var s = t[i].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (a == s || n == s) return e.files ? e.files[t[i]] : e.FileIndex[i];
  }
  return null;
}
function h0(e, r) {
  var t = vr(e, r);
  if (t == null) throw new Error("Cannot find file " + r + " in zip");
  return t;
}
function kt(e, r, t) {
  if (!t) return Dh(h0(e, r));
  if (!r) return null;
  try {
    return kt(e, r);
  } catch {
    return null;
  }
}
function sr(e, r, t) {
  if (!t) return ac(h0(e, r));
  if (!r) return null;
  try {
    return sr(e, r);
  } catch {
    return null;
  }
}
function Ph(e, r, t) {
  return nc(h0(e, r));
}
function _o(e) {
  for (var r = e.FullPaths || dt(e.files), t = [], a = 0; a < r.length; ++a) r[a].slice(-1) != "/" && t.push(r[a].replace(/^Root Entry[\/]/, ""));
  return t.sort();
}
function Be(e, r, t) {
  if (e.FullPaths) {
    if (typeof t == "string") {
      var a;
      return Oe ? a = ea(t) : a = Qu(t), we.utils.cfb_add(e, r, a);
    }
    we.utils.cfb_add(e, r, t);
  } else e.file(r, t);
}
function d0() {
  return we.utils.cfb_new();
}
function ic(e, r) {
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
function Ln(e, r) {
  if (e.charAt(0) == "/") return e.slice(1);
  var t = r.split("/");
  r.slice(-1) != "/" && t.pop();
  for (var a = e.split("/"); a.length !== 0; ) {
    var n = a.shift();
    n === ".." ? t.pop() : n !== "." && t.push(n);
  }
  return t.join("/");
}
var yt = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`, Rh = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, ko = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, Lh = /<[^>]*>/g, Ht = /* @__PURE__ */ yt.match(ko) ? ko : Lh, Mh = /<\w*:/, Uh = /<(\/?)\w+:/;
function Te(e, r, t) {
  for (var a = {}, n = 0, i = 0; n !== e.length && !((i = e.charCodeAt(n)) === 32 || i === 10 || i === 13); ++n) ;
  if (r || (a[0] = e.slice(0, n)), n === e.length) return a;
  var s = e.match(Rh), o = 0, f = "", c = 0, l = "", u = "", h = 1;
  if (s) for (c = 0; c != s.length; ++c) {
    for (u = s[c], i = 0; i != u.length && u.charCodeAt(i) !== 61; ++i) ;
    for (l = u.slice(0, i).trim(); u.charCodeAt(i + 1) == 32; ) ++i;
    for (h = (n = u.charCodeAt(i + 1)) == 34 || n == 39 ? 1 : 0, f = u.slice(i + 1 + h, u.length - h), o = 0; o != l.length && l.charCodeAt(o) !== 58; ++o) ;
    if (o === l.length)
      l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), a[l] = f, a[l.toLowerCase()] = f;
    else {
      var d = (o === 5 && l.slice(0, 5) === "xmlns" ? "xmlns" : "") + l.slice(o + 1);
      if (a[d] && l.slice(o - 3, o) == "ext") continue;
      a[d] = f, a[d.toLowerCase()] = f;
    }
  }
  return a;
}
function Ur(e) {
  return e.replace(Uh, "<$1");
}
var sc = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&"
}, p0 = /* @__PURE__ */ ns(sc), ze = /* @__PURE__ */ function() {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, r = /_x([\da-fA-F]{4})_/ig;
  return function t(a) {
    var n = a + "", i = n.indexOf("<![CDATA[");
    if (i == -1) return n.replace(e, function(o, f) {
      return sc[o] || String.fromCharCode(parseInt(f, o.indexOf("x") > -1 ? 16 : 10)) || o;
    }).replace(r, function(o, f) {
      return String.fromCharCode(parseInt(f, 16));
    });
    var s = n.indexOf("]]>");
    return t(n.slice(0, i)) + n.slice(i + 9, s) + t(n.slice(s + 3));
  };
}(), m0 = /[&<>'"]/g, $h = /[\u0000-\u0008\u000b-\u001f]/g;
function Je(e) {
  var r = e + "";
  return r.replace(m0, function(t) {
    return p0[t];
  }).replace($h, function(t) {
    return "_x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + "_";
  });
}
function So(e) {
  return Je(e).replace(/ /g, "_x0020_");
}
var oc = /[\u0000-\u001f]/g;
function x0(e) {
  var r = e + "";
  return r.replace(m0, function(t) {
    return p0[t];
  }).replace(/\n/g, "<br/>").replace(oc, function(t) {
    return "&#x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + ";";
  });
}
function zh(e) {
  var r = e + "";
  return r.replace(m0, function(t) {
    return p0[t];
  }).replace(oc, function(t) {
    return "&#x" + t.charCodeAt(0).toString(16).toUpperCase() + ";";
  });
}
var Eo = /* @__PURE__ */ function() {
  var e = /&#(\d+);/g;
  function r(t, a) {
    return String.fromCharCode(parseInt(a, 10));
  }
  return function(a) {
    return a.replace(e, r);
  };
}();
function Wh(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function tt(e) {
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
function ys(e) {
  for (var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, o = 0; t < e.length; ) {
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
    s = e.charCodeAt(t++), o = ((a & 7) << 18 | (n & 63) << 12 | (i & 63) << 6 | s & 63) - 65536, r += String.fromCharCode(55296 + (o >>> 10 & 1023)), r += String.fromCharCode(56320 + (o & 1023));
  }
  return r;
}
function To(e) {
  var r = la(2 * e.length), t, a, n = 1, i = 0, s = 0, o;
  for (a = 0; a < e.length; a += n)
    n = 1, (o = e.charCodeAt(a)) < 128 ? t = o : o < 224 ? (t = (o & 31) * 64 + (e.charCodeAt(a + 1) & 63), n = 2) : o < 240 ? (t = (o & 15) * 4096 + (e.charCodeAt(a + 1) & 63) * 64 + (e.charCodeAt(a + 2) & 63), n = 3) : (n = 4, t = (o & 7) * 262144 + (e.charCodeAt(a + 1) & 63) * 4096 + (e.charCodeAt(a + 2) & 63) * 64 + (e.charCodeAt(a + 3) & 63), t -= 65536, s = 55296 + (t >>> 10 & 1023), t = 56320 + (t & 1023)), s !== 0 && (r[i++] = s & 255, r[i++] = s >>> 8, s = 0), r[i++] = t % 256, r[i++] = t >>> 8;
  return r.slice(0, i).toString("ucs2");
}
function Fo(e) {
  return ea(e, "binary").toString("utf8");
}
var Ti = "foo bar bazâð£", Ze = Oe && (/* @__PURE__ */ Fo(Ti) == /* @__PURE__ */ ys(Ti) && Fo || /* @__PURE__ */ To(Ti) == /* @__PURE__ */ ys(Ti) && To) || ys, Mr = Oe ? function(e) {
  return ea(e, "utf8").toString("binary");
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
}, qn = /* @__PURE__ */ function() {
  var e = {};
  return function(t, a) {
    var n = t + "|" + (a || "");
    return e[n] ? e[n] : e[n] = new RegExp("<(?:\\w+:)?" + t + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + t + ">", a || "");
  };
}(), fc = /* @__PURE__ */ function() {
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
}(), Hh = /* @__PURE__ */ function() {
  var e = {};
  return function(t) {
    return e[t] !== void 0 ? e[t] : e[t] = new RegExp("<(?:vt:)?" + t + ">([\\s\\S]*?)</(?:vt:)?" + t + ">", "g");
  };
}(), Vh = /<\/?(?:vt:)?variant>/g, jh = /<(?:vt:)([^>]*)>([\s\S]*)</;
function bo(e, r) {
  var t = Te(e), a = e.match(Hh(t.baseType)) || [], n = [];
  if (a.length != t.size) {
    if (r.WTF) throw new Error("unexpected vector length " + a.length + " != " + t.size);
    return n;
  }
  return a.forEach(function(i) {
    var s = i.replace(Vh, "").match(jh);
    s && n.push({ v: Ze(s[2]), t: s[1] });
  }), n;
}
var cc = /(^\s|\s$|\n)/;
function Ot(e, r) {
  return "<" + e + (r.match(cc) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e + ">";
}
function Qn(e) {
  return dt(e).map(function(r) {
    return " " + r + '="' + e[r] + '"';
  }).join("");
}
function le(e, r, t) {
  return "<" + e + (t != null ? Qn(t) : "") + (r != null ? (r.match(cc) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e : "/") + ">";
}
function Vs(e, r) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (t) {
    if (r) throw t;
  }
  return "";
}
function Gh(e, r) {
  switch (typeof e) {
    case "string":
      var t = le("vt:lpwstr", Je(e));
      return t = t.replace(/&quot;/g, "_x0022_"), t;
    case "number":
      return le((e | 0) == e ? "vt:i4" : "vt:r8", Je(String(e)));
    case "boolean":
      return le("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return le("vt:filetime", Vs(e));
  throw new Error("Unable to serialize " + e);
}
function g0(e) {
  if (Oe && /*::typeof Buffer !== "undefined" && d != null && d instanceof Buffer &&*/
  Buffer.isBuffer(e)) return e.toString("utf8");
  if (typeof e == "string") return e;
  if (typeof Uint8Array < "u" && e instanceof Uint8Array) return Ze(xa(c0(e)));
  throw new Error("Bad input format: expected Buffer or string");
}
var ei = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, Tt = {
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
}, $a = [
  "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
  "http://purl.oclc.org/ooxml/spreadsheetml/main",
  "http://schemas.microsoft.com/office/excel/2006/main",
  "http://schemas.microsoft.com/office/excel/2006/2"
], ar = {
  o: "urn:schemas-microsoft-com:office:office",
  x: "urn:schemas-microsoft-com:office:excel",
  ss: "urn:schemas-microsoft-com:office:spreadsheet",
  dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
  mv: "http://macVmlSchemaUri",
  v: "urn:schemas-microsoft-com:vml",
  html: "http://www.w3.org/TR/REC-html40"
};
function Xh(e, r) {
  for (var t = 1 - 2 * (e[r + 7] >>> 7), a = ((e[r + 7] & 127) << 4) + (e[r + 6] >>> 4 & 15), n = e[r + 6] & 15, i = 5; i >= 0; --i) n = n * 256 + e[r + i];
  return a == 2047 ? n == 0 ? t * (1 / 0) : NaN : (a == 0 ? a = -1022 : (a -= 1023, n += Math.pow(2, 52)), t * Math.pow(2, a - 52) * n);
}
function Yh(e, r, t) {
  var a = (r < 0 || 1 / r == -1 / 0 ? 1 : 0) << 7, n = 0, i = 0, s = a ? -r : r;
  isFinite(s) ? s == 0 ? n = i = 0 : (n = Math.floor(Math.log(s) / Math.LN2), i = s * Math.pow(2, 52 - n), n <= -1023 && (!isFinite(i) || i < Math.pow(2, 52)) ? n = -1022 : (i -= Math.pow(2, 52), n += 1023)) : (n = 2047, i = isNaN(r) ? 26985 : 0);
  for (var o = 0; o <= 5; ++o, i /= 256) e[t + o] = i & 255;
  e[t + 6] = (n & 15) << 4 | i & 15, e[t + 7] = n >> 4 | a;
}
var Ao = function(e) {
  for (var r = [], t = 10240, a = 0; a < e[0].length; ++a) if (e[0][a]) for (var n = 0, i = e[0][a].length; n < i; n += t) r.push.apply(r, e[0][a].slice(n, n + t));
  return r;
}, Co = Oe ? function(e) {
  return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(r) {
    return Buffer.isBuffer(r) ? r : ea(r);
  })) : Ao(e);
} : Ao, Bo = function(e, r, t) {
  for (var a = [], n = r; n < t; n += 2) a.push(String.fromCharCode(Xr(e, n)));
  return a.join("").replace(Kt, "");
}, v0 = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("utf16le", r, t).replace(Kt, "") : Bo(e, r, t);
} : Bo, Io = function(e, r, t) {
  for (var a = [], n = r; n < r + t; ++n) a.push(("0" + e[n].toString(16)).slice(-2));
  return a.join("");
}, lc = Oe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("hex", r, r + t) : Io(e, r, t);
} : Io, Oo = function(e, r, t) {
  for (var a = [], n = r; n < t; n++) a.push(String.fromCharCode(tn(e, n)));
  return a.join("");
}, hi = Oe ? function(r, t, a) {
  return Buffer.isBuffer(r) ? r.toString("utf8", t, a) : Oo(r, t, a);
} : Oo, uc = function(e, r) {
  var t = nr(e, r);
  return t > 0 ? hi(e, r + 4, r + 4 + t - 1) : "";
}, hc = uc, dc = function(e, r) {
  var t = nr(e, r);
  return t > 0 ? hi(e, r + 4, r + 4 + t - 1) : "";
}, pc = dc, mc = function(e, r) {
  var t = 2 * nr(e, r);
  return t > 0 ? hi(e, r + 4, r + 4 + t - 1) : "";
}, xc = mc, gc = function(r, t) {
  var a = nr(r, t);
  return a > 0 ? v0(r, t + 4, t + 4 + a) : "";
}, vc = gc, wc = function(e, r) {
  var t = nr(e, r);
  return t > 0 ? hi(e, r + 4, r + 4 + t) : "";
}, yc = wc, _c = function(e, r) {
  return Xh(e, r);
}, Vi = _c, w0 = function(r) {
  return Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
};
Oe && (hc = function(r, t) {
  if (!Buffer.isBuffer(r)) return uc(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, pc = function(r, t) {
  if (!Buffer.isBuffer(r)) return dc(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, xc = function(r, t) {
  if (!Buffer.isBuffer(r)) return mc(r, t);
  var a = 2 * r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a - 1);
}, vc = function(r, t) {
  if (!Buffer.isBuffer(r)) return gc(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a);
}, yc = function(r, t) {
  if (!Buffer.isBuffer(r)) return wc(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf8", t + 4, t + 4 + a);
}, Vi = function(r, t) {
  return Buffer.isBuffer(r) ? r.readDoubleLE(t) : _c(r, t);
}, w0 = function(r) {
  return Buffer.isBuffer(r) || Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
});
var tn = function(e, r) {
  return e[r];
}, Xr = function(e, r) {
  return e[r + 1] * 256 + e[r];
}, Kh = function(e, r) {
  var t = e[r + 1] * 256 + e[r];
  return t < 32768 ? t : (65535 - t + 1) * -1;
}, nr = function(e, r) {
  return e[r + 3] * (1 << 24) + (e[r + 2] << 16) + (e[r + 1] << 8) + e[r];
}, ka = function(e, r) {
  return e[r + 3] << 24 | e[r + 2] << 16 | e[r + 1] << 8 | e[r];
}, Jh = function(e, r) {
  return e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3];
};
function Un(e, r) {
  var t = "", a, n, i = [], s, o, f, c;
  switch (r) {
    case "dbcs":
      if (c = this.l, Oe && Buffer.isBuffer(this)) t = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else for (f = 0; f < e; ++f)
        t += String.fromCharCode(Xr(this, c)), c += 2;
      e *= 2;
      break;
    case "utf8":
      t = hi(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2, t = v0(this, this.l, this.l + e);
      break;
    case "wstr":
      return Un.call(this, e, "dbcs");
    case "lpstr-ansi":
      t = hc(this, this.l), e = 4 + nr(this, this.l);
      break;
    case "lpstr-cp":
      t = pc(this, this.l), e = 4 + nr(this, this.l);
      break;
    case "lpwstr":
      t = xc(this, this.l), e = 4 + 2 * nr(this, this.l);
      break;
    case "lpp4":
      e = 4 + nr(this, this.l), t = vc(this, this.l), e & 2 && (e += 2);
      break;
    case "8lpp4":
      e = 4 + nr(this, this.l), t = yc(this, this.l), e & 3 && (e += 4 - (e & 3));
      break;
    case "cstr":
      for (e = 0, t = ""; (s = tn(this, this.l + e++)) !== 0; ) i.push(Ei(s));
      t = i.join("");
      break;
    case "_wstr":
      for (e = 0, t = ""; (s = Xr(this, this.l + e)) !== 0; )
        i.push(Ei(s)), e += 2;
      e += 2, t = i.join("");
      break;
    case "dbcs-cont":
      for (t = "", c = this.l, f = 0; f < e; ++f) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = tn(this, c), this.l = c + 1, o = Un.call(this, e - f, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + o;
        i.push(Ei(Xr(this, c))), c += 2;
      }
      t = i.join(""), e *= 2;
      break;
    case "cpstr":
    case "sbcs-cont":
      for (t = "", c = this.l, f = 0; f != e; ++f) {
        if (this.lens && this.lens.indexOf(c) !== -1)
          return s = tn(this, c), this.l = c + 1, o = Un.call(this, e - f, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + o;
        i.push(Ei(tn(this, c))), c += 1;
      }
      t = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return a = tn(this, this.l), this.l++, a;
        case 2:
          return a = (r === "i" ? Kh : Xr)(this, this.l), this.l += 2, a;
        case 4:
        case -4:
          return r === "i" || !(this[this.l + 3] & 128) ? (a = (e > 0 ? ka : Jh)(this, this.l), this.l += 4, a) : (n = nr(this, this.l), this.l += 4, n);
        case 8:
        case -8:
          if (r === "f")
            return e == 8 ? n = Vi(this, this.l) : n = Vi([this[this.l + 7], this[this.l + 6], this[this.l + 5], this[this.l + 4], this[this.l + 3], this[this.l + 2], this[this.l + 1], this[this.l + 0]], 0), this.l += 8, n;
          e = 8;
        case 16:
          t = lc(this, this.l, e);
          break;
      }
  }
  return this.l += e, t;
}
var Zh = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255, e[t + 2] = r >>> 16 & 255, e[t + 3] = r >>> 24 & 255;
}, qh = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >> 8 & 255, e[t + 2] = r >> 16 & 255, e[t + 3] = r >> 24 & 255;
}, Qh = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255;
};
function e1(e, r, t) {
  var a = 0, n = 0;
  if (t === "dbcs") {
    for (n = 0; n != r.length; ++n) Qh(this, r.charCodeAt(n), this.l + 2 * n);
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
      a = 4, Zh(this, r, this.l);
      break;
    case 8:
      if (a = 8, t === "f") {
        Yh(this, r, this.l);
        break;
      }
    case 16:
      break;
    case -4:
      a = 4, qh(this, r, this.l);
      break;
  }
  return this.l += a, this;
}
function kc(e, r) {
  var t = lc(this, this.l, e.length >> 1);
  if (t !== e) throw new Error(r + "Expected " + e + " saw " + t);
  this.l += e.length >> 1;
}
function It(e, r) {
  e.l = r, e.read_shift = /*::(*/
  Un, e.chk = kc, e.write_shift = e1;
}
function Wt(e, r) {
  e.l += r;
}
function Z(e) {
  var r = la(e);
  return It(r, 0), r;
}
function ta(e, r, t) {
  if (e) {
    var a, n, i;
    It(e, e.l || 0);
    for (var s = e.length, o = 0, f = 0; e.l < s; ) {
      o = e.read_shift(1), o & 128 && (o = (o & 127) + ((e.read_shift(1) & 127) << 7));
      var c = si[o] || si[65535];
      for (a = e.read_shift(1), i = a & 127, n = 1; n < 4 && a & 128; ++n) i += ((a = e.read_shift(1)) & 127) << 7 * n;
      f = e.l + i;
      var l = c.f && c.f(e, i, t);
      if (e.l = f, r(l, c, o)) return;
    }
  }
}
function Qt() {
  var e = [], r = Oe ? 256 : 2048, t = function(c) {
    var l = Z(c);
    return It(l, 0), l;
  }, a = t(r), n = function() {
    a && (a.length > a.l && (a = a.slice(0, a.l), a.l = a.length), a.length > 0 && e.push(a), a = null);
  }, i = function(c) {
    return a && c < a.length - a.l ? a : (n(), a = t(Math.max(c + 1, r)));
  }, s = function() {
    return n(), At(e);
  }, o = function(c) {
    n(), a = c, a.l == null && (a.l = a.length), i(r);
  };
  return { next: i, push: o, end: s, _bufs: e };
}
function te(e, r, t, a) {
  var n = +r, i;
  if (!isNaN(n)) {
    a || (a = si[n].p || (t || []).length || 0), i = 1 + (n >= 128 ? 1 : 0) + 1, a >= 128 && ++i, a >= 16384 && ++i, a >= 2097152 && ++i;
    var s = e.next(i);
    n <= 127 ? s.write_shift(1, n) : (s.write_shift(1, (n & 127) + 128), s.write_shift(1, n >> 7));
    for (var o = 0; o != 4; ++o)
      if (a >= 128)
        s.write_shift(1, (a & 127) + 128), a >>= 7;
      else {
        s.write_shift(1, a);
        break;
      }
    /*:: length != null &&*/
    a > 0 && w0(t) && e.push(t);
  }
}
function $n(e, r, t) {
  var a = at(e);
  if (r.s ? (a.cRel && (a.c += r.s.c), a.rRel && (a.r += r.s.r)) : (a.cRel && (a.c += r.c), a.rRel && (a.r += r.r)), !t || t.biff < 12) {
    for (; a.c >= 256; ) a.c -= 256;
    for (; a.r >= 65536; ) a.r -= 65536;
  }
  return a;
}
function No(e, r, t) {
  var a = at(e);
  return a.s = $n(a.s, r.s, t), a.e = $n(a.e, r.s, t), a;
}
function zn(e, r) {
  if (e.cRel && e.c < 0)
    for (e = at(e); e.c < 0; ) e.c += r > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = at(e); e.r < 0; ) e.r += r > 8 ? 1048576 : r > 5 ? 65536 : 16384;
  var t = Ee(e);
  return !e.cRel && e.cRel != null && (t = a1(t)), !e.rRel && e.rRel != null && (t = t1(t)), t;
}
function _s(e, r) {
  return e.s.r == 0 && !e.s.rRel && e.e.r == (r.biff >= 12 ? 1048575 : r.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + ct(e.s.c) + ":" + (e.e.cRel ? "" : "$") + ct(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (r.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + wt(e.s.r) + ":" + (e.e.rRel ? "" : "$") + wt(e.e.r) : zn(e.s, r.biff) + ":" + zn(e.e, r.biff);
}
function y0(e) {
  return parseInt(r1(e), 10) - 1;
}
function wt(e) {
  return "" + (e + 1);
}
function t1(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function r1(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function _0(e) {
  for (var r = n1(e), t = 0, a = 0; a !== r.length; ++a) t = 26 * t + r.charCodeAt(a) - 64;
  return t - 1;
}
function ct(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var r = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) r = String.fromCharCode((e - 1) % 26 + 65) + r;
  return r;
}
function a1(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function n1(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function i1(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function lt(e) {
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
function er(e) {
  var r = e.indexOf(":");
  return r == -1 ? { s: lt(e), e: lt(e) } : { s: lt(e.slice(0, r)), e: lt(e.slice(r + 1)) };
}
function Ce(e, r) {
  return typeof r > "u" || typeof r == "number" ? Ce(e.s, e.e) : (typeof e != "string" && (e = Ee(e)), typeof r != "string" && (r = Ee(r)), e == r ? e : e + ":" + r);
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
function Do(e, r) {
  var t = e.t == "d" && r instanceof Date;
  if (e.z != null) try {
    return e.w = kr(e.z, t ? Ft(r) : r);
  } catch {
  }
  try {
    return e.w = kr((e.XF || {}).numFmtId || (t ? 14 : 0), t ? Ft(r) : r);
  } catch {
    return "" + r;
  }
}
function qr(e, r, t) {
  return e == null || e.t == null || e.t == "z" ? "" : e.w !== void 0 ? e.w : (e.t == "d" && !e.z && t && t.dateNF && (e.z = t.dateNF), e.t == "e" ? ra[e.v] || e.v : r == null ? Do(e, e.v) : Do(e, r));
}
function ga(e, r) {
  var t = r && r.sheet ? r.sheet : "Sheet1", a = {};
  return a[t] = e, { SheetNames: [t], Sheets: a };
}
function Sc(e, r, t) {
  var a = t || {}, n = e ? Array.isArray(e) : a.dense, i = e || (n ? [] : {}), s = 0, o = 0;
  if (i && a.origin != null) {
    if (typeof a.origin == "number") s = a.origin;
    else {
      var f = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      s = f.r, o = f.c;
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var c = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var l = We(i["!ref"]);
    c.s.c = l.s.c, c.s.r = l.s.r, c.e.c = Math.max(c.e.c, l.e.c), c.e.r = Math.max(c.e.r, l.e.r), s == -1 && (c.e.r = s = l.e.r + 1);
  }
  for (var u = 0; u != r.length; ++u)
    if (r[u]) {
      if (!Array.isArray(r[u])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var h = 0; h != r[u].length; ++h)
        if (!(typeof r[u][h] > "u")) {
          var d = { v: r[u][h] }, m = s + u, p = o + h;
          if (c.s.r > m && (c.s.r = m), c.s.c > p && (c.s.c = p), c.e.r < m && (c.e.r = m), c.e.c < p && (c.e.c = p), r[u][h] && typeof r[u][h] == "object" && !Array.isArray(r[u][h]) && !(r[u][h] instanceof Date)) d = r[u][h];
          else if (Array.isArray(d.v) && (d.f = r[u][h][1], d.v = d.v[0]), d.v === null)
            if (d.f) d.t = "n";
            else if (a.nullError)
              d.t = "e", d.v = 0;
            else if (a.sheetStubs) d.t = "z";
            else continue;
          else typeof d.v == "number" ? d.t = "n" : typeof d.v == "boolean" ? d.t = "b" : d.v instanceof Date ? (d.z = a.dateNF || Se[14], a.cellDates ? (d.t = "d", d.w = kr(d.z, Ft(d.v))) : (d.t = "n", d.v = Ft(d.v), d.w = kr(d.z, d.v))) : d.t = "s";
          if (n)
            i[m] || (i[m] = []), i[m][p] && i[m][p].z && (d.z = i[m][p].z), i[m][p] = d;
          else {
            var x = Ee({ c: p, r: m });
            i[x] && i[x].z && (d.z = i[x].z), i[x] = d;
          }
        }
    }
  return c.s.c < 1e7 && (i["!ref"] = Ce(c)), i;
}
function wn(e, r) {
  return Sc(null, e, r);
}
function s1(e) {
  return e.read_shift(4, "i");
}
function Or(e, r) {
  return r || (r = Z(4)), r.write_shift(4, e), r;
}
function zt(e) {
  var r = e.read_shift(4);
  return r === 0 ? "" : e.read_shift(r, "dbcs");
}
function Ct(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(4 + 2 * e.length)), r.write_shift(4, e.length), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
function o1(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function f1(e, r) {
  return r || (r = Z(4)), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function k0(e, r) {
  var t = e.l, a = e.read_shift(1), n = zt(e), i = [], s = { t: n, h: n };
  if (a & 1) {
    for (var o = e.read_shift(4), f = 0; f != o; ++f) i.push(o1(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return e.l = t + r, s;
}
function c1(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(15 + 4 * e.t.length)), r.write_shift(1, 0), Ct(e.t, r), t ? r.slice(0, r.l) : r;
}
var l1 = k0;
function u1(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(23 + 4 * e.t.length)), r.write_shift(1, 1), Ct(e.t, r), r.write_shift(4, 1), f1({}, r), t ? r.slice(0, r.l) : r;
}
function Sr(e) {
  var r = e.read_shift(4), t = e.read_shift(2);
  return t += e.read_shift(1) << 16, e.l++, { c: r, iStyleRef: t };
}
function za(e, r) {
  return r == null && (r = Z(8)), r.write_shift(-4, e.c), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
function Wa(e) {
  var r = e.read_shift(2);
  return r += e.read_shift(1) << 16, e.l++, { c: -1, iStyleRef: r };
}
function Ha(e, r) {
  return r == null && (r = Z(4)), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
var h1 = zt, Ec = Ct;
function S0(e) {
  var r = e.read_shift(4);
  return r === 0 || r === 4294967295 ? "" : e.read_shift(r, "dbcs");
}
function ji(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(127)), r.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
var d1 = zt, js = S0, E0 = ji;
function T0(e) {
  var r = e.slice(e.l, e.l + 4), t = r[0] & 1, a = r[0] & 2;
  e.l += 4;
  var n = a === 0 ? Vi([0, 0, 0, 0, r[0] & 252, r[1], r[2], r[3]], 0) : ka(r, 0) >> 2;
  return t ? n / 100 : n;
}
function Tc(e, r) {
  r == null && (r = Z(4));
  var t = 0, a = 0, n = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? a = 1 : n == (n | 0) && n >= -536870912 && n < 1 << 29 && (a = 1, t = 1), a) r.write_shift(-4, ((t ? n : e) << 2) + (t + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function Fc(e) {
  var r = { s: {}, e: {} };
  return r.s.r = e.read_shift(4), r.e.r = e.read_shift(4), r.s.c = e.read_shift(4), r.e.c = e.read_shift(4), r;
}
function p1(e, r) {
  return r || (r = Z(16)), r.write_shift(4, e.s.r), r.write_shift(4, e.e.r), r.write_shift(4, e.s.c), r.write_shift(4, e.e.c), r;
}
var Va = Fc, yn = p1;
function $t(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function Pa(e, r) {
  return (r || Z(8)).write_shift(8, e, "f");
}
function m1(e) {
  var r = {}, t = e.read_shift(1), a = t >>> 1, n = e.read_shift(1), i = e.read_shift(2, "i"), s = e.read_shift(1), o = e.read_shift(1), f = e.read_shift(1);
  switch (e.l++, a) {
    case 0:
      r.auto = 1;
      break;
    case 1:
      r.index = n;
      var c = Aa[n];
      c && (r.rgb = ri(c));
      break;
    case 2:
      r.rgb = ri([s, o, f]);
      break;
    case 3:
      r.theme = n;
      break;
  }
  return i != 0 && (r.tint = i > 0 ? i / 32767 : i / 32768), r;
}
function Gi(e, r) {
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
function x1(e) {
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
function g1(e, r) {
  r || (r = Z(2));
  var t = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
  return r.write_shift(1, t), r.write_shift(1, 0), r;
}
function bc(e, r) {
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
function v1(e) {
  return bc(e, 1);
}
function w1(e) {
  return bc(e, 2);
}
var F0 = 2, Zt = 3, Fi = 11, Po = 12, Xi = 19, bi = 64, y1 = 65, _1 = 71, k1 = 4108, S1 = 4126, bt = 80, Ac = 81, E1 = [bt, Ac], Gs = {
  /*::[*/
  1: { n: "CodePage", t: F0 },
  /*::[*/
  2: { n: "Category", t: bt },
  /*::[*/
  3: { n: "PresentationFormat", t: bt },
  /*::[*/
  4: { n: "ByteCount", t: Zt },
  /*::[*/
  5: { n: "LineCount", t: Zt },
  /*::[*/
  6: { n: "ParagraphCount", t: Zt },
  /*::[*/
  7: { n: "SlideCount", t: Zt },
  /*::[*/
  8: { n: "NoteCount", t: Zt },
  /*::[*/
  9: { n: "HiddenCount", t: Zt },
  /*::[*/
  10: { n: "MultimediaClipCount", t: Zt },
  /*::[*/
  11: { n: "ScaleCrop", t: Fi },
  /*::[*/
  12: {
    n: "HeadingPairs",
    t: k1
    /* VT_VECTOR | VT_VARIANT */
  },
  /*::[*/
  13: {
    n: "TitlesOfParts",
    t: S1
    /* VT_VECTOR | VT_LPSTR */
  },
  /*::[*/
  14: { n: "Manager", t: bt },
  /*::[*/
  15: { n: "Company", t: bt },
  /*::[*/
  16: { n: "LinksUpToDate", t: Fi },
  /*::[*/
  17: { n: "CharacterCount", t: Zt },
  /*::[*/
  19: { n: "SharedDoc", t: Fi },
  /*::[*/
  22: { n: "HyperlinksChanged", t: Fi },
  /*::[*/
  23: { n: "AppVersion", t: Zt, p: "version" },
  /*::[*/
  24: { n: "DigSig", t: y1 },
  /*::[*/
  26: { n: "ContentType", t: bt },
  /*::[*/
  27: { n: "ContentStatus", t: bt },
  /*::[*/
  28: { n: "Language", t: bt },
  /*::[*/
  29: { n: "Version", t: bt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Xi },
  /*::[*/
  2147483651: { n: "Behavior", t: Xi },
  /*::[*/
  1919054434: {}
}, Xs = {
  /*::[*/
  1: { n: "CodePage", t: F0 },
  /*::[*/
  2: { n: "Title", t: bt },
  /*::[*/
  3: { n: "Subject", t: bt },
  /*::[*/
  4: { n: "Author", t: bt },
  /*::[*/
  5: { n: "Keywords", t: bt },
  /*::[*/
  6: { n: "Comments", t: bt },
  /*::[*/
  7: { n: "Template", t: bt },
  /*::[*/
  8: { n: "LastAuthor", t: bt },
  /*::[*/
  9: { n: "RevNumber", t: bt },
  /*::[*/
  10: { n: "EditTime", t: bi },
  /*::[*/
  11: { n: "LastPrinted", t: bi },
  /*::[*/
  12: { n: "CreatedDate", t: bi },
  /*::[*/
  13: { n: "ModifiedDate", t: bi },
  /*::[*/
  14: { n: "PageCount", t: Zt },
  /*::[*/
  15: { n: "WordCount", t: Zt },
  /*::[*/
  16: { n: "CharCount", t: Zt },
  /*::[*/
  17: { n: "Thumbnail", t: _1 },
  /*::[*/
  18: { n: "Application", t: bt },
  /*::[*/
  19: { n: "DocSecurity", t: Zt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Xi },
  /*::[*/
  2147483651: { n: "Behavior", t: Xi },
  /*::[*/
  1919054434: {}
}, Ro = {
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
}, T1 = [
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
function F1(e) {
  return e.map(function(r) {
    return [r >> 16 & 255, r >> 8 & 255, r & 255];
  });
}
var b1 = /* @__PURE__ */ F1([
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
]), Aa = /* @__PURE__ */ at(b1), ra = {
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
}, Cc = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255
}, Ys = {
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
}, Ai = {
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
function b0() {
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
function A1(e) {
  var r = b0();
  if (!e || !e.match) return r;
  var t = {};
  if ((e.match(Ht) || []).forEach(function(a) {
    var n = Te(a);
    switch (n[0].replace(Mh, "<")) {
      case "<?xml":
        break;
      case "<Types":
        r.xmlns = n["xmlns" + (n[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        t[n.Extension] = n.ContentType;
        break;
      case "<Override":
        r[Ys[n.ContentType]] !== void 0 && r[Ys[n.ContentType]].push(n.PartName);
        break;
    }
  }), r.xmlns !== Tt.CT) throw new Error("Unknown Namespace: " + r.xmlns);
  return r.calcchain = r.calcchains.length > 0 ? r.calcchains[0] : "", r.sst = r.strs.length > 0 ? r.strs[0] : "", r.style = r.styles.length > 0 ? r.styles[0] : "", r.defaults = t, delete r.calcchains, r;
}
function Bc(e, r) {
  var t = Ah(Ys), a = [], n;
  a[a.length] = yt, a[a.length] = le("Types", null, {
    xmlns: Tt.CT,
    "xmlns:xsd": Tt.xsd,
    "xmlns:xsi": Tt.xsi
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
  ].map(function(f) {
    return le("Default", null, { Extension: f[0], ContentType: f[1] });
  }));
  var i = function(f) {
    e[f] && e[f].length > 0 && (n = e[f][0], a[a.length] = le("Override", null, {
      PartName: (n[0] == "/" ? "" : "/") + n,
      ContentType: Ai[f][r.bookType] || Ai[f].xlsx
    }));
  }, s = function(f) {
    (e[f] || []).forEach(function(c) {
      a[a.length] = le("Override", null, {
        PartName: (c[0] == "/" ? "" : "/") + c,
        ContentType: Ai[f][r.bookType] || Ai[f].xlsx
      });
    });
  }, o = function(f) {
    (e[f] || []).forEach(function(c) {
      a[a.length] = le("Override", null, {
        PartName: (c[0] == "/" ? "" : "/") + c,
        ContentType: t[f][0]
      });
    });
  };
  return i("workbooks"), s("sheets"), s("charts"), o("themes"), ["strs", "styles"].forEach(i), ["coreprops", "extprops", "custprops"].forEach(o), o("vba"), o("comments"), o("threadedcomments"), o("drawings"), s("metadata"), o("people"), a.length > 2 && (a[a.length] = "</Types>", a[1] = a[1].replace("/>", ">")), a.join("");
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
function ti(e) {
  var r = e.lastIndexOf("/");
  return e.slice(0, r + 1) + "_rels/" + e.slice(r + 1) + ".rels";
}
function Wn(e, r) {
  var t = { "!id": {} };
  if (!e) return t;
  r.charAt(0) !== "/" && (r = "/" + r);
  var a = {};
  return (e.match(Ht) || []).forEach(function(n) {
    var i = Te(n);
    if (i[0] === "<Relationship") {
      var s = {};
      s.Type = i.Type, s.Target = i.Target, s.Id = i.Id, i.TargetMode && (s.TargetMode = i.TargetMode);
      var o = i.TargetMode === "External" ? i.Target : Ln(i.Target, r);
      t[o] = s, a[i.Id] = s;
    }
  }), t["!id"] = a, t;
}
function cn(e) {
  var r = [yt, le("Relationships", null, {
    //'xmlns:ns0': XMLNS.RELS,
    xmlns: Tt.RELS
  })];
  return dt(e["!id"]).forEach(function(t) {
    r[r.length] = le("Relationship", null, e["!id"][t]);
  }), r.length > 2 && (r[r.length] = "</Relationships>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function Ke(e, r, t, a, n, i) {
  if (n || (n = {}), e["!id"] || (e["!id"] = {}), e["!idx"] || (e["!idx"] = 1), r < 0) for (r = e["!idx"]; e["!id"]["rId" + r]; ++r)
    ;
  if (e["!idx"] = r + 1, n.Id = "rId" + r, n.Type = a, n.Target = t, [Pe.HLINK, Pe.XPATH, Pe.XMISS].indexOf(n.Type) > -1 && (n.TargetMode = "External"), e["!id"][n.Id]) throw new Error("Cannot rewrite rId " + r);
  return e["!id"][n.Id] = n, e[("/" + n.Target).replace("//", "/")] = n, r;
}
var C1 = "application/vnd.oasis.opendocument.spreadsheet";
function B1(e, r) {
  for (var t = g0(e), a, n; a = ei.exec(t); ) switch (a[3]) {
    case "manifest":
      break;
    case "file-entry":
      if (n = Te(a[0], !1), n.path == "/" && n.type !== C1) throw new Error("This OpenDocument is not a spreadsheet");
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
function I1(e) {
  var r = [yt];
  r.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), r.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
  for (var t = 0; t < e.length; ++t) r.push('  <manifest:file-entry manifest:full-path="' + e[t][0] + '" manifest:media-type="' + e[t][1] + `"/>
`);
  return r.push("</manifest:manifest>"), r.join("");
}
function Lo(e, r, t) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (t || "odf") + "#" + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function O1(e, r) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function N1(e) {
  var r = [yt];
  r.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var t = 0; t != e.length; ++t)
    r.push(Lo(e[t][0], e[t][1])), r.push(O1("", e[t][0]));
  return r.push(Lo("", "Document", "pkg")), r.push("</rdf:RDF>"), r.join("");
}
function Ic() {
  return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + Ui.version + "</meta:generator></office:meta></office:document-meta>";
}
var _r = [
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
], D1 = /* @__PURE__ */ function() {
  for (var e = new Array(_r.length), r = 0; r < _r.length; ++r) {
    var t = _r[r], a = "(?:" + t[0].slice(0, t[0].indexOf(":")) + ":)" + t[0].slice(t[0].indexOf(":") + 1);
    e[r] = new RegExp("<" + a + "[^>]*>([\\s\\S]*?)</" + a + ">");
  }
  return e;
}();
function Oc(e) {
  var r = {};
  e = Ze(e);
  for (var t = 0; t < _r.length; ++t) {
    var a = _r[t], n = e.match(D1[t]);
    n != null && n.length > 0 && (r[a[1]] = ze(n[1])), a[2] === "date" && r[a[1]] && (r[a[1]] = rt(r[a[1]]));
  }
  return r;
}
function ks(e, r, t, a, n) {
  n[e] != null || r == null || r === "" || (n[e] = r, r = Je(r), a[a.length] = t ? le(e, r, t) : Ot(e, r));
}
function Nc(e, r) {
  var t = r || {}, a = [yt, le("cp:coreProperties", null, {
    //'xmlns': XMLNS.CORE_PROPS,
    "xmlns:cp": Tt.CORE_PROPS,
    "xmlns:dc": Tt.dc,
    "xmlns:dcterms": Tt.dcterms,
    "xmlns:dcmitype": Tt.dcmitype,
    "xmlns:xsi": Tt.xsi
  })], n = {};
  if (!e && !t.Props) return a.join("");
  e && (e.CreatedDate != null && ks("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : Vs(e.CreatedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n), e.ModifiedDate != null && ks("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : Vs(e.ModifiedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n));
  for (var i = 0; i != _r.length; ++i) {
    var s = _r[i], o = t.Props && t.Props[s[1]] != null ? t.Props[s[1]] : e ? e[s[1]] : null;
    o === !0 ? o = "1" : o === !1 ? o = "0" : typeof o == "number" && (o = String(o)), o != null && ks(s[0], o, null, a, n);
  }
  return a.length > 2 && (a[a.length] = "</cp:coreProperties>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var Ca = [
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
], Dc = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames"
];
function Pc(e, r, t, a) {
  var n = [];
  if (typeof e == "string") n = bo(e, a);
  else for (var i = 0; i < e.length; ++i) n = n.concat(e[i].map(function(l) {
    return { v: l };
  }));
  var s = typeof r == "string" ? bo(r, a).map(function(l) {
    return l.v;
  }) : r, o = 0, f = 0;
  if (s.length > 0) for (var c = 0; c !== n.length; c += 2) {
    switch (f = +n[c + 1].v, n[c].v) {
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
        t.Worksheets = f, t.SheetNames = s.slice(o, o + f);
        break;
      case "Named Ranges":
      case "Rangos con nombre":
      case "名前付き一覧":
      case "Benannte Bereiche":
      case "Navngivne områder":
        t.NamedRanges = f, t.DefinedNames = s.slice(o, o + f);
        break;
      case "Charts":
      case "Diagramme":
        t.Chartsheets = f, t.ChartNames = s.slice(o, o + f);
        break;
    }
    o += f;
  }
}
function P1(e, r, t) {
  var a = {};
  return r || (r = {}), e = Ze(e), Ca.forEach(function(n) {
    var i = (e.match(qn(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        i && (r[n[1]] = ze(i));
        break;
      case "bool":
        r[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"));
        s && s.length > 0 && (a[n[1]] = s[1]);
        break;
    }
  }), a.HeadingPairs && a.TitlesOfParts && Pc(a.HeadingPairs, a.TitlesOfParts, r, t), r;
}
function Rc(e) {
  var r = [], t = le;
  return e || (e = {}), e.Application = "SheetJS", r[r.length] = yt, r[r.length] = le("Properties", null, {
    xmlns: Tt.EXT_PROPS,
    "xmlns:vt": Tt.vt
  }), Ca.forEach(function(a) {
    if (e[a[1]] !== void 0) {
      var n;
      switch (a[2]) {
        case "string":
          n = Je(String(e[a[1]]));
          break;
        case "bool":
          n = e[a[1]] ? "true" : "false";
          break;
      }
      n !== void 0 && (r[r.length] = t(a[0], n));
    }
  }), r[r.length] = t("HeadingPairs", t("vt:vector", t("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + t("vt:variant", t("vt:i4", String(e.Worksheets))), { size: 2, baseType: "variant" })), r[r.length] = t("TitlesOfParts", t("vt:vector", e.SheetNames.map(function(a) {
    return "<vt:lpstr>" + Je(a) + "</vt:lpstr>";
  }).join(""), { size: e.Worksheets, baseType: "lpstr" })), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var R1 = /<[^>]+>[^<]*/g;
function L1(e, r) {
  var t = {}, a = "", n = e.match(R1);
  if (n) for (var i = 0; i != n.length; ++i) {
    var s = n[i], o = Te(s);
    switch (o[0]) {
      case "<?xml":
        break;
      case "<Properties":
        break;
      case "<property":
        a = ze(o.name);
        break;
      case "</property>":
        a = null;
        break;
      default:
        if (s.indexOf("<vt:") === 0) {
          var f = s.split(">"), c = f[0].slice(4), l = f[1];
          switch (c) {
            case "lpstr":
            case "bstr":
            case "lpwstr":
              t[a] = ze(l);
              break;
            case "bool":
              t[a] = tt(l);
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
              t[a] = rt(l);
              break;
            case "cy":
            case "error":
              t[a] = ze(l);
              break;
            default:
              if (c.slice(-1) == "/") break;
              r.WTF && typeof console < "u" && console.warn("Unexpected", s, c, f);
          }
        } else if (s.slice(0, 2) !== "</") {
          if (r.WTF) throw new Error(s);
        }
    }
  }
  return t;
}
function Lc(e) {
  var r = [yt, le("Properties", null, {
    xmlns: Tt.CUST_PROPS,
    "xmlns:vt": Tt.vt
  })];
  if (!e) return r.join("");
  var t = 1;
  return dt(e).forEach(function(n) {
    ++t, r[r.length] = le("property", Gh(e[n]), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: t,
      name: Je(n)
    });
  }), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var Ks = {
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
}, Ss;
function M1(e, r, t) {
  Ss || (Ss = ns(Ks)), r = Ss[r] || r, e[r] = t;
}
function U1(e, r) {
  var t = [];
  return dt(Ks).map(function(a) {
    for (var n = 0; n < _r.length; ++n) if (_r[n][1] == a) return _r[n];
    for (n = 0; n < Ca.length; ++n) if (Ca[n][1] == a) return Ca[n];
    throw a;
  }).forEach(function(a) {
    if (e[a[1]] != null) {
      var n = r && r.Props && r.Props[a[1]] != null ? r.Props[a[1]] : e[a[1]];
      switch (a[2]) {
        case "date":
          n = new Date(n).toISOString().replace(/\.\d*Z/, "Z");
          break;
      }
      typeof n == "number" ? n = String(n) : n === !0 || n === !1 ? n = n ? "1" : "0" : n instanceof Date && (n = new Date(n).toISOString().replace(/\.\d*Z/, "")), t.push(Ot(Ks[a[1]] || a[1], n));
    }
  }), le("DocumentProperties", t.join(""), { xmlns: ar.o });
}
function $1(e, r) {
  var t = ["Worksheets", "SheetNames"], a = "CustomDocumentProperties", n = [];
  return e && dt(e).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      for (var s = 0; s < _r.length; ++s) if (i == _r[s][1]) return;
      for (s = 0; s < Ca.length; ++s) if (i == Ca[s][1]) return;
      for (s = 0; s < t.length; ++s) if (i == t[s]) return;
      var o = e[i], f = "string";
      typeof o == "number" ? (f = "float", o = String(o)) : o === !0 || o === !1 ? (f = "boolean", o = o ? "1" : "0") : o = String(o), n.push(le(So(i), o, { "dt:dt": f }));
    }
  }), r && dt(r).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(r, i) && !(e && Object.prototype.hasOwnProperty.call(e, i))) {
      var s = r[i], o = "string";
      typeof s == "number" ? (o = "float", s = String(s)) : s === !0 || s === !1 ? (o = "boolean", s = s ? "1" : "0") : s instanceof Date ? (o = "dateTime.tz", s = s.toISOString()) : s = String(s), n.push(le(So(i), s, { "dt:dt": o }));
    }
  }), "<" + a + ' xmlns="' + ar.o + '">' + n.join("") + "</" + a + ">";
}
function A0(e) {
  var r = e.read_shift(4), t = e.read_shift(4);
  return new Date((t / 1e7 * Math.pow(2, 32) + r / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
}
function z1(e) {
  var r = typeof e == "string" ? new Date(Date.parse(e)) : e, t = r.getTime() / 1e3 + 11644473600, a = t % Math.pow(2, 32), n = (t - a) / Math.pow(2, 32);
  a *= 1e7, n *= 1e7;
  var i = a / Math.pow(2, 32) | 0;
  i > 0 && (a = a % Math.pow(2, 32), n += i);
  var s = Z(8);
  return s.write_shift(4, a), s.write_shift(4, n), s;
}
function Mc(e, r, t) {
  var a = e.l, n = e.read_shift(0, "lpstr-cp");
  if (t) for (; e.l - a & 3; ) ++e.l;
  return n;
}
function Uc(e, r, t) {
  var a = e.read_shift(0, "lpwstr");
  return a;
}
function $c(e, r, t) {
  return r === 31 ? Uc(e) : Mc(e, r, t);
}
function Js(e, r, t) {
  return $c(e, r, t === !1 ? 0 : 4);
}
function W1(e, r) {
  if (!r) throw new Error("VtUnalignedString must have positive length");
  return $c(e, r, 0);
}
function H1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) {
    var n = e.l;
    t[a] = e.read_shift(0, "lpwstr").replace(Kt, ""), e.l - n & 2 && (e.l += 2);
  }
  return t;
}
function V1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) t[a] = e.read_shift(0, "lpstr-cp").replace(Kt, "");
  return t;
}
function j1(e) {
  var r = e.l, t = Yi(e, Ac);
  e[e.l] == 0 && e[e.l + 1] == 0 && e.l - r & 2 && (e.l += 2);
  var a = Yi(e, Zt);
  return [t, a];
}
function G1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a < r / 2; ++a) t.push(j1(e));
  return t;
}
function Mo(e, r) {
  for (var t = e.read_shift(4), a = {}, n = 0; n != t; ++n) {
    var i = e.read_shift(4), s = e.read_shift(4);
    a[i] = e.read_shift(s, r === 1200 ? "utf16le" : "utf8").replace(Kt, "").replace(Rn, "!"), r === 1200 && s % 2 && (e.l += 2);
  }
  return e.l & 3 && (e.l = e.l >> 3 << 2), a;
}
function zc(e) {
  var r = e.read_shift(4), t = e.slice(e.l, e.l + r);
  return e.l += r, (r & 3) > 0 && (e.l += 4 - (r & 3) & 3), t;
}
function X1(e) {
  var r = {};
  return r.Size = e.read_shift(4), e.l += r.Size + 3 - (r.Size - 1) % 4, r;
}
function Yi(e, r, t) {
  var a = e.read_shift(2), n, i = t || {};
  if (e.l += 2, r !== Po && a !== r && E1.indexOf(r) === -1 && !((r & 65534) == 4126 && (a & 65534) == 4126))
    throw new Error("Expected type " + r + " saw " + a);
  switch (r === Po ? a : r) {
    case 2:
      return n = e.read_shift(2, "i"), i.raw || (e.l += 2), n;
    case 3:
      return n = e.read_shift(4, "i"), n;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      return n = e.read_shift(4), n;
    case 30:
      return Mc(e, a, 4).replace(Kt, "");
    case 31:
      return Uc(e);
    case 64:
      return A0(e);
    case 65:
      return zc(e);
    case 71:
      return X1(e);
    case 80:
      return Js(e, a, !i.raw).replace(Kt, "");
    case 81:
      return W1(
        e,
        a
        /*, 4*/
      ).replace(Kt, "");
    case 4108:
      return G1(e);
    case 4126:
    case 4127:
      return a == 4127 ? H1(e) : V1(e);
    default:
      throw new Error("TypedPropertyValue unrecognized type " + r + " " + a);
  }
}
function Uo(e, r) {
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
      a = z1(r);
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
function $o(e, r) {
  var t = e.l, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0, o = 0, f = -1, c = {};
  for (s = 0; s != n; ++s) {
    var l = e.read_shift(4), u = e.read_shift(4);
    i[s] = [l, u + t];
  }
  i.sort(function(y, g) {
    return y[1] - g[1];
  });
  var h = {};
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
      var m = r[i[s][0]];
      if (h[m.n] = Yi(e, m.t, { raw: !0 }), m.p === "version" && (h[m.n] = String(h[m.n] >> 16) + "." + ("0000" + String(h[m.n] & 65535)).slice(-4)), m.n == "CodePage") switch (h[m.n]) {
        case 0:
          h[m.n] = 1252;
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
          Ar(o = h[m.n] >>> 0 & 65535);
          break;
        default:
          throw new Error("Unsupported CodePage: " + h[m.n]);
      }
    } else if (i[s][0] === 1) {
      if (o = h.CodePage = Yi(e, F0), Ar(o), f !== -1) {
        var p = e.l;
        e.l = i[f][1], c = Mo(e, o), e.l = p;
      }
    } else if (i[s][0] === 0) {
      if (o === 0) {
        f = s, e.l = i[s + 1][1];
        continue;
      }
      c = Mo(e, o);
    } else {
      var x = c[i[s][0]], v;
      switch (e[e.l]) {
        case 65:
          e.l += 4, v = zc(e);
          break;
        case 30:
          e.l += 4, v = Js(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4, v = Js(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 3:
          e.l += 4, v = e.read_shift(4, "i");
          break;
        case 19:
          e.l += 4, v = e.read_shift(4);
          break;
        case 5:
          e.l += 4, v = e.read_shift(8, "f");
          break;
        case 11:
          e.l += 4, v = xt(e, 4);
          break;
        case 64:
          e.l += 4, v = rt(A0(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      h[x] = v;
    }
  }
  return e.l = t + a, h;
}
var Wc = ["CodePage", "Thumbnail", "_PID_LINKBASE", "_PID_HLINKS", "SystemIdentifier", "FMTID"];
function Y1(e) {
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
function zo(e, r, t) {
  var a = Z(8), n = [], i = [], s = 8, o = 0, f = Z(8), c = Z(8);
  if (f.write_shift(4, 2), f.write_shift(4, 1200), c.write_shift(4, 1), i.push(f), n.push(c), s += 8 + f.length, !r) {
    c = Z(8), c.write_shift(4, 0), n.unshift(c);
    var l = [Z(4)];
    for (l[0].write_shift(4, e.length), o = 0; o < e.length; ++o) {
      var u = e[o][0];
      for (f = Z(8 + 2 * (u.length + 1) + (u.length % 2 ? 0 : 2)), f.write_shift(4, o + 2), f.write_shift(4, u.length + 1), f.write_shift(0, u, "dbcs"); f.l != f.length; ) f.write_shift(1, 0);
      l.push(f);
    }
    f = At(l), i.unshift(f), s += 8 + f.length;
  }
  for (o = 0; o < e.length; ++o)
    if (!(r && !r[e[o][0]]) && !(Wc.indexOf(e[o][0]) > -1 || Dc.indexOf(e[o][0]) > -1) && e[o][1] != null) {
      var h = e[o][1], d = 0;
      if (r) {
        d = +r[e[o][0]];
        var m = t[d];
        if (m.p == "version" && typeof h == "string") {
          var p = h.split(".");
          h = (+p[0] << 16) + (+p[1] || 0);
        }
        f = Uo(m.t, h);
      } else {
        var x = Y1(h);
        x == -1 && (x = 31, h = String(h)), f = Uo(x, h);
      }
      i.push(f), c = Z(8), c.write_shift(4, r ? d : 2 + o), n.push(c), s += 8 + f.length;
    }
  var v = 8 * (i.length + 1);
  for (o = 0; o < i.length; ++o)
    n[o].write_shift(4, v), v += i[o].length;
  return a.write_shift(4, s), a.write_shift(4, i.length), At([a].concat(n).concat(i));
}
function Wo(e, r, t) {
  var a = e.content;
  if (!a) return {};
  It(a, 0);
  var n, i, s, o, f = 0;
  a.chk("feff", "Byte Order: "), a.read_shift(2);
  var c = a.read_shift(4), l = a.read_shift(16);
  if (l !== we.utils.consts.HEADER_CLSID && l !== t) throw new Error("Bad PropertySet CLSID " + l);
  if (n = a.read_shift(4), n !== 1 && n !== 2) throw new Error("Unrecognized #Sets: " + n);
  if (i = a.read_shift(16), o = a.read_shift(4), n === 1 && o !== a.l) throw new Error("Length mismatch: " + o + " !== " + a.l);
  n === 2 && (s = a.read_shift(16), f = a.read_shift(4));
  var u = $o(a, r), h = { SystemIdentifier: c };
  for (var d in u) h[d] = u[d];
  if (h.FMTID = i, n === 1) return h;
  if (f - a.l == 2 && (a.l += 2), a.l !== f) throw new Error("Length mismatch 2: " + a.l + " !== " + f);
  var m;
  try {
    m = $o(a, null);
  } catch {
  }
  for (d in m) h[d] = m[d];
  return h.FMTID = [i, s], h;
}
function Ho(e, r, t, a, n, i) {
  var s = Z(n ? 68 : 48), o = [s];
  s.write_shift(2, 65534), s.write_shift(2, 0), s.write_shift(4, 842412599), s.write_shift(16, we.utils.consts.HEADER_CLSID, "hex"), s.write_shift(4, n ? 2 : 1), s.write_shift(16, r, "hex"), s.write_shift(4, n ? 68 : 48);
  var f = zo(e, t, a);
  if (o.push(f), n) {
    var c = zo(n, null, null);
    s.write_shift(16, i, "hex"), s.write_shift(4, 68 + f.length), o.push(c);
  }
  return At(o);
}
function ia(e, r) {
  return e.read_shift(r), null;
}
function K1(e, r) {
  r || (r = Z(e));
  for (var t = 0; t < e; ++t) r.write_shift(1, 0);
  return r;
}
function J1(e, r, t) {
  for (var a = [], n = e.l + r; e.l < n; ) a.push(t(e, n - e.l));
  if (n !== e.l) throw new Error("Slurp error");
  return a;
}
function xt(e, r) {
  return e.read_shift(r) === 1;
}
function Yt(e, r) {
  return r || (r = Z(2)), r.write_shift(2, +!!e), r;
}
function St(e) {
  return e.read_shift(2, "u");
}
function yr(e, r) {
  return r || (r = Z(2)), r.write_shift(2, e), r;
}
function Hc(e, r) {
  return J1(e, r, St);
}
function Z1(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return t === 1 ? r : r === 1;
}
function Vc(e, r, t) {
  return t || (t = Z(2)), t.write_shift(1, r == "e" ? +e : +!!e), t.write_shift(1, r == "e" ? 1 : 0), t;
}
function di(e, r, t) {
  var a = e.read_shift(t && t.biff >= 12 ? 2 : 1), n = "sbcs-cont";
  if (t && t.biff >= 8, !t || t.biff == 8) {
    var i = e.read_shift(1);
    i && (n = "dbcs-cont");
  } else t.biff == 12 && (n = "wstr");
  t.biff >= 2 && t.biff <= 5 && (n = "cpstr");
  var s = a ? e.read_shift(a, n) : "";
  return s;
}
function q1(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = t & 4, n = t & 8, i = 1 + (t & 1), s = 0, o, f = {};
  n && (s = e.read_shift(2)), a && (o = e.read_shift(4));
  var c = i == 2 ? "dbcs-cont" : "sbcs-cont", l = r === 0 ? "" : e.read_shift(r, c);
  return n && (e.l += 4 * s), a && (e.l += o), f.t = l, n || (f.raw = "<t>" + f.t + "</t>", f.r = f.t), f;
}
function Q1(e) {
  var r = e.t || "", t = Z(3);
  t.write_shift(2, r.length), t.write_shift(1, 1);
  var a = Z(2 * r.length);
  a.write_shift(2 * r.length, r, "utf16le");
  var n = [t, a];
  return At(n);
}
function Ra(e, r, t) {
  var a;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return e.read_shift(r, "cpstr");
    if (t.biff >= 12) return e.read_shift(r, "dbcs-cont");
  }
  var n = e.read_shift(1);
  return n === 0 ? a = e.read_shift(r, "sbcs-cont") : a = e.read_shift(r, "dbcs-cont"), a;
}
function pi(e, r, t) {
  var a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return a === 0 ? (e.l++, "") : Ra(e, a, t);
}
function ja(e, r, t) {
  if (t.biff > 5) return pi(e, r, t);
  var a = e.read_shift(1);
  return a === 0 ? (e.l++, "") : e.read_shift(a, t.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function jc(e, r, t) {
  return t || (t = Z(3 + 2 * e.length)), t.write_shift(2, e.length), t.write_shift(1, 1), t.write_shift(31, e, "utf16le"), t;
}
function ed(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = e.read_shift(2);
  return e.l += 2, [r, t];
}
function td(e) {
  var r = e.read_shift(4), t = e.l, a = !1;
  r > 24 && (e.l += r - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (a = !0), e.l = t);
  var n = e.read_shift((a ? r - 24 : r) >> 1, "utf16le").replace(Kt, "");
  return a && (e.l += 24), n;
}
function rd(e) {
  for (var r = e.read_shift(2), t = ""; r-- > 0; ) t += "../";
  var a = e.read_shift(0, "lpstr-ansi");
  if (e.l += 2, e.read_shift(2) != 57005) throw new Error("Bad FileMoniker");
  var n = e.read_shift(4);
  if (n === 0) return t + a.replace(/\\/g, "/");
  var i = e.read_shift(4);
  if (e.read_shift(2) != 3) throw new Error("Bad FileMoniker");
  var s = e.read_shift(i >> 1, "utf16le").replace(Kt, "");
  return t + s;
}
function ad(e, r) {
  var t = e.read_shift(16);
  switch (t) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return td(e);
    case "0303000000000000c000000000000046":
      return rd(e);
    default:
      throw new Error("Unsupported Moniker " + t);
  }
}
function Ci(e) {
  var r = e.read_shift(4), t = r > 0 ? e.read_shift(r, "utf16le").replace(Kt, "") : "";
  return t;
}
function Vo(e, r) {
  r || (r = Z(6 + e.length * 2)), r.write_shift(4, 1 + e.length);
  for (var t = 0; t < e.length; ++t) r.write_shift(2, e.charCodeAt(t));
  return r.write_shift(2, 0), r;
}
function nd(e, r) {
  var t = e.l + r, a = e.read_shift(4);
  if (a !== 2) throw new Error("Unrecognized streamVersion: " + a);
  var n = e.read_shift(2);
  e.l += 2;
  var i, s, o, f, c = "", l, u;
  n & 16 && (i = Ci(e, t - e.l)), n & 128 && (s = Ci(e, t - e.l)), (n & 257) === 257 && (o = Ci(e, t - e.l)), (n & 257) === 1 && (f = ad(e, t - e.l)), n & 8 && (c = Ci(e, t - e.l)), n & 32 && (l = e.read_shift(16)), n & 64 && (u = A0(
    e
    /*, 8*/
  )), e.l = t;
  var h = s || o || f || "";
  h && c && (h += "#" + c), h || (h = "#" + c), n & 2 && h.charAt(0) == "/" && h.charAt(1) != "/" && (h = "file://" + h);
  var d = { Target: h };
  return l && (d.guid = l), u && (d.time = u), i && (d.Tooltip = i), d;
}
function id(e) {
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
    a = a.slice(1), Vo(a, r);
  else if (i & 2) {
    for (s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    var o = n > -1 ? a.slice(0, n) : a;
    for (r.write_shift(4, 2 * (o.length + 1)), t = 0; t < o.length; ++t) r.write_shift(2, o.charCodeAt(t));
    r.write_shift(2, 0), i & 8 && Vo(n > -1 ? a.slice(n + 1) : "", r);
  } else {
    for (s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    for (var f = 0; a.slice(f * 3, f * 3 + 3) == "../" || a.slice(f * 3, f * 3 + 3) == "..\\"; ) ++f;
    for (r.write_shift(2, f), r.write_shift(4, a.length - 3 * f + 1), t = 0; t < a.length - 3 * f; ++t) r.write_shift(1, a.charCodeAt(t + 3 * f) & 255);
    for (r.write_shift(1, 0), r.write_shift(2, 65535), r.write_shift(2, 57005), t = 0; t < 6; ++t) r.write_shift(4, 0);
  }
  return r.slice(0, r.l);
}
function Gc(e) {
  var r = e.read_shift(1), t = e.read_shift(1), a = e.read_shift(1), n = e.read_shift(1);
  return [r, t, a, n];
}
function Xc(e, r) {
  var t = Gc(e);
  return t[3] = 0, t;
}
function $r(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return { r, c: t, ixfe: a };
}
function La(e, r, t, a) {
  return a || (a = Z(6)), a.write_shift(2, e), a.write_shift(2, r), a.write_shift(2, t || 0), a;
}
function sd(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return e.l += 8, { type: r, flags: t };
}
function od(e, r, t) {
  return r === 0 ? "" : ja(e, r, t);
}
function fd(e, r, t) {
  var a = t.biff > 8 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a, "i"), s = e.read_shift(a, "i");
  return [n, i, s];
}
function Yc(e) {
  var r = e.read_shift(2), t = T0(e);
  return [r, t];
}
function cd(e, r, t) {
  e.l += 4, r -= 4;
  var a = e.l + r, n = di(e, r, t), i = e.read_shift(2);
  if (a -= e.l, i !== a) throw new Error("Malformed AddinUdf: padding = " + a + " != " + i);
  return e.l += i, n;
}
function os(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
function Kc(e, r) {
  return r || (r = Z(8)), r.write_shift(2, e.s.r), r.write_shift(2, e.e.r), r.write_shift(2, e.s.c), r.write_shift(2, e.e.c), r;
}
function Jc(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
var ld = Jc;
function Zc(e) {
  e.l += 4;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return e.l += 12, [t, r, a];
}
function ud(e) {
  var r = {};
  return e.l += 4, e.l += 16, r.fSharedNote = e.read_shift(2), e.l += 4, r;
}
function hd(e) {
  var r = {};
  return e.l += 4, e.cf = e.read_shift(2), r;
}
function Dt(e) {
  e.l += 2, e.l += e.read_shift(2);
}
var dd = {
  /*::[*/
  0: Dt,
  /* FtEnd */
  /*::[*/
  4: Dt,
  /* FtMacro */
  /*::[*/
  5: Dt,
  /* FtButton */
  /*::[*/
  6: Dt,
  /* FtGmo */
  /*::[*/
  7: hd,
  /* FtCf */
  /*::[*/
  8: Dt,
  /* FtPioGrbit */
  /*::[*/
  9: Dt,
  /* FtPictFmla */
  /*::[*/
  10: Dt,
  /* FtCbls */
  /*::[*/
  11: Dt,
  /* FtRbo */
  /*::[*/
  12: Dt,
  /* FtSbs */
  /*::[*/
  13: ud,
  /* FtNts */
  /*::[*/
  14: Dt,
  /* FtSbsFmla */
  /*::[*/
  15: Dt,
  /* FtGboData */
  /*::[*/
  16: Dt,
  /* FtEdoData */
  /*::[*/
  17: Dt,
  /* FtRboData */
  /*::[*/
  18: Dt,
  /* FtCblsData */
  /*::[*/
  19: Dt,
  /* FtLbsData */
  /*::[*/
  20: Dt,
  /* FtCblsFmla */
  /*::[*/
  21: Zc
};
function pd(e, r) {
  for (var t = e.l + r, a = []; e.l < t; ) {
    var n = e.read_shift(2);
    e.l -= 2;
    try {
      a.push(dd[n](e, t - e.l));
    } catch {
      return e.l = t, a;
    }
  }
  return e.l != t && (e.l = t), a;
}
function Bi(e, r) {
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
function C0(e, r, t) {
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
function md(e, r) {
  return r === 0 || e.read_shift(2), 1200;
}
function xd(e, r, t) {
  if (t.enc)
    return e.l += r, "";
  var a = e.l, n = ja(e, 0, t);
  return e.read_shift(r + a - e.l), n;
}
function gd(e, r) {
  var t = !r || r.biff == 8, a = Z(t ? 112 : 54);
  for (a.write_shift(r.biff == 8 ? 2 : 1, 7), t && a.write_shift(1, 0), a.write_shift(4, 859007059), a.write_shift(4, 5458548 | (t ? 0 : 536870912)); a.l < a.length; ) a.write_shift(1, t ? 0 : 32);
  return a;
}
function vd(e, r, t) {
  var a = t && t.biff == 8 || r == 2 ? e.read_shift(2) : (e.l += r, 0);
  return { fDialog: a & 16, fBelow: a & 64, fRight: a & 128 };
}
function wd(e, r, t) {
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
  var s = di(e, 0, t);
  return s.length === 0 && (s = "Sheet1"), { pos: a, hs: n, dt: i, name: s };
}
function yd(e, r) {
  var t = !r || r.biff >= 8 ? 2 : 1, a = Z(8 + t * e.name.length);
  a.write_shift(4, e.pos), a.write_shift(1, e.hs || 0), a.write_shift(1, e.dt), a.write_shift(1, e.name.length), r.biff >= 8 && a.write_shift(1, 1), a.write_shift(t * e.name.length, e.name, r.biff < 8 ? "sbcs" : "utf16le");
  var n = a.slice(0, a.l);
  return n.l = a.l, n;
}
function _d(e, r) {
  for (var t = e.l + r, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0; s != n && e.l < t; ++s)
    i.push(q1(e));
  return i.Count = a, i.Unique = n, i;
}
function kd(e, r) {
  var t = Z(8);
  t.write_shift(4, e.Count), t.write_shift(4, e.Unique);
  for (var a = [], n = 0; n < e.length; ++n) a[n] = Q1(e[n]);
  var i = At([t].concat(a));
  return i.parts = [t.length].concat(a.map(function(s) {
    return s.length;
  })), i;
}
function Sd(e, r) {
  var t = {};
  return t.dsst = e.read_shift(2), e.l += r - 2, t;
}
function Ed(e) {
  var r = {};
  r.r = e.read_shift(2), r.c = e.read_shift(2), r.cnt = e.read_shift(2) - r.c;
  var t = e.read_shift(2);
  e.l += 4;
  var a = e.read_shift(1);
  return e.l += 3, a & 7 && (r.level = a & 7), a & 32 && (r.hidden = !0), a & 64 && (r.hpt = t / 20), r;
}
function Td(e) {
  var r = sd(e);
  if (r.type != 2211) throw new Error("Invalid Future Record " + r.type);
  var t = e.read_shift(4);
  return t !== 0;
}
function Fd(e) {
  return e.read_shift(2), e.read_shift(4);
}
function jo(e, r, t) {
  var a = 0;
  t && t.biff == 2 || (a = e.read_shift(2));
  var n = e.read_shift(2);
  t && t.biff == 2 && (a = 1 - (n >> 15), n &= 32767);
  var i = { Unsynced: a & 1, DyZero: (a & 2) >> 1, ExAsc: (a & 4) >> 2, ExDsc: (a & 8) >> 3 };
  return [i, n];
}
function bd(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), o = e.read_shift(2), f = e.read_shift(2), c = e.read_shift(2);
  return {
    Pos: [r, t],
    Dim: [a, n],
    Flags: i,
    CurTab: s,
    FirstTab: o,
    Selected: f,
    TabRatio: c
  };
}
function Ad() {
  var e = Z(18);
  return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function Cd(e, r, t) {
  if (t && t.biff >= 2 && t.biff < 5) return {};
  var a = e.read_shift(2);
  return { RTL: a & 64 };
}
function Bd(e) {
  var r = Z(18), t = 1718;
  return e && e.RTL && (t |= 64), r.write_shift(2, t), r.write_shift(4, 0), r.write_shift(4, 64), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
function Id() {
}
function Od(e, r, t) {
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
  return a.name = di(e, 0, t), a;
}
function Nd(e, r) {
  var t = e.name || "Arial", a = r && r.biff == 5, n = a ? 15 + t.length : 16 + 2 * t.length, i = Z(n);
  return i.write_shift(2, e.sz * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, t.length), a || i.write_shift(1, 1), i.write_shift((a ? 1 : 2) * t.length, t, a ? "sbcs" : "utf16le"), i;
}
function Dd(e) {
  var r = $r(e);
  return r.isst = e.read_shift(4), r;
}
function Pd(e, r, t, a) {
  var n = Z(10);
  return La(e, r, a, n), n.write_shift(4, t), n;
}
function Rd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = e.l + r, n = $r(e);
  t.biff == 2 && e.l++;
  var i = pi(e, a - e.l, t);
  return n.val = i, n;
}
function Ld(e, r, t, a, n) {
  var i = !n || n.biff == 8, s = Z(8 + +i + (1 + i) * t.length);
  return La(e, r, a, s), s.write_shift(2, t.length), i && s.write_shift(1, 1), s.write_shift((1 + i) * t.length, t, i ? "utf16le" : "sbcs"), s;
}
function Md(e, r, t) {
  var a = e.read_shift(2), n = ja(e, 0, t);
  return [a, n];
}
function Ud(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 3 + r.length : 5 + 2 * r.length)), a.write_shift(2, e), a.write_shift(n ? 1 : 2, r.length), n || a.write_shift(1, 1), a.write_shift((n ? 1 : 2) * r.length, r, n ? "sbcs" : "utf16le");
  var i = a.length > a.l ? a.slice(0, a.l) : a;
  return i.l == null && (i.l = i.length), i;
}
var $d = ja;
function Go(e, r, t) {
  var a = e.l + r, n = t.biff == 8 || !t.biff ? 4 : 2, i = e.read_shift(n), s = e.read_shift(n), o = e.read_shift(2), f = e.read_shift(2);
  return e.l = a, { s: { r: i, c: o }, e: { r: s, c: f } };
}
function zd(e, r) {
  var t = r.biff == 8 || !r.biff ? 4 : 2, a = Z(2 * t + 6);
  return a.write_shift(t, e.s.r), a.write_shift(t, e.e.r + 1), a.write_shift(2, e.s.c), a.write_shift(2, e.e.c + 1), a.write_shift(2, 0), a;
}
function Wd(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = Yc(e);
  return { r, c: t, ixfe: a[0], rknum: a[1] };
}
function Hd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(Yc(e));
  if (e.l !== t) throw new Error("MulRK read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulRK length mismatch");
  return { r: a, c: n, C: s, rkrec: i };
}
function Vd(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(e.read_shift(2));
  if (e.l !== t) throw new Error("MulBlank read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulBlank length mismatch");
  return { r: a, c: n, C: s, ixfe: i };
}
function jd(e, r, t, a) {
  var n = {}, i = e.read_shift(4), s = e.read_shift(4), o = e.read_shift(4), f = e.read_shift(2);
  return n.patternType = T1[o >> 26], a.cellStyles && (n.alc = i & 7, n.fWrap = i >> 3 & 1, n.alcV = i >> 4 & 7, n.fJustLast = i >> 7 & 1, n.trot = i >> 8 & 255, n.cIndent = i >> 16 & 15, n.fShrinkToFit = i >> 20 & 1, n.iReadOrder = i >> 22 & 2, n.fAtrNum = i >> 26 & 1, n.fAtrFnt = i >> 27 & 1, n.fAtrAlc = i >> 28 & 1, n.fAtrBdr = i >> 29 & 1, n.fAtrPat = i >> 30 & 1, n.fAtrProt = i >> 31 & 1, n.dgLeft = s & 15, n.dgRight = s >> 4 & 15, n.dgTop = s >> 8 & 15, n.dgBottom = s >> 12 & 15, n.icvLeft = s >> 16 & 127, n.icvRight = s >> 23 & 127, n.grbitDiag = s >> 30 & 3, n.icvTop = o & 127, n.icvBottom = o >> 7 & 127, n.icvDiag = o >> 14 & 127, n.dgDiag = o >> 21 & 15, n.icvFore = f & 127, n.icvBack = f >> 7 & 127, n.fsxButton = f >> 14 & 1), n;
}
function Gd(e, r, t) {
  var a = {};
  return a.ifnt = e.read_shift(2), a.numFmtId = e.read_shift(2), a.flags = e.read_shift(2), a.fStyle = a.flags >> 2 & 1, r -= 6, a.data = jd(e, r, a.fStyle, t), a;
}
function Xo(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 16 : 20)), a.write_shift(2, 0), e.style ? (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, 65524)) : (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, r << 4));
  var i = 0;
  return e.numFmtId > 0 && n && (i |= 1024), a.write_shift(4, i), a.write_shift(4, 0), n || a.write_shift(4, 0), a.write_shift(2, 0), a;
}
function Xd(e) {
  e.l += 4;
  var r = [e.read_shift(2), e.read_shift(2)];
  if (r[0] !== 0 && r[0]--, r[1] !== 0 && r[1]--, r[0] > 7 || r[1] > 7) throw new Error("Bad Gutters: " + r.join("|"));
  return r;
}
function Yd(e) {
  var r = Z(8);
  return r.write_shift(4, 0), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function Yo(e, r, t) {
  var a = $r(e);
  (t.biff == 2 || r == 9) && ++e.l;
  var n = Z1(e);
  return a.val = n, a.t = n === !0 || n === !1 ? "b" : "e", a;
}
function Kd(e, r, t, a, n, i) {
  var s = Z(8);
  return La(e, r, a, s), Vc(t, i, s), s;
}
function Jd(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = $r(e), n = $t(e);
  return a.val = n, a;
}
function Zd(e, r, t, a) {
  var n = Z(14);
  return La(e, r, a, n), Pa(t, n), n;
}
var Ko = od;
function qd(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(2);
  if (t.sbcch = i, i == 1025 || i == 14849) return [i, n];
  if (i < 1 || i > 255) throw new Error("Unexpected SupBook type: " + i);
  for (var s = Ra(e, i), o = []; a > e.l; ) o.push(pi(e));
  return [i, n, s, o];
}
function Jo(e, r, t) {
  var a = e.read_shift(2), n, i = {
    fBuiltIn: a & 1,
    fWantAdvise: a >>> 1 & 1,
    fWantPict: a >>> 2 & 1,
    fOle: a >>> 3 & 1,
    fOleLink: a >>> 4 & 1,
    cf: a >>> 5 & 1023,
    fIcon: a >>> 15 & 1
  };
  return t.sbcch === 14849 && (n = cd(e, r - 2, t)), i.body = n || e.read_shift(r - 2), typeof n == "string" && (i.Name = n), i;
}
var Qd = [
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
function Zo(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(1), s = e.read_shift(1), o = e.read_shift(t && t.biff == 2 ? 1 : 2), f = 0;
  (!t || t.biff >= 5) && (t.biff != 5 && (e.l += 2), f = e.read_shift(2), t.biff == 5 && (e.l += 2), e.l += 4);
  var c = Ra(e, s, t);
  n & 32 && (c = Qd[c.charCodeAt(0)]);
  var l = a - e.l;
  t && t.biff == 2 && --l;
  var u = a == e.l || o === 0 || !(l > 0) ? [] : p2(e, l, t, o);
  return {
    chKey: i,
    Name: c,
    itab: f,
    rgce: u
  };
}
function qc(e, r, t) {
  if (t.biff < 8) return ep(e, r, t);
  for (var a = [], n = e.l + r, i = e.read_shift(t.biff > 8 ? 4 : 2); i-- !== 0; ) a.push(fd(e, t.biff > 8 ? 12 : 6, t));
  if (e.l != n) throw new Error("Bad ExternSheet: " + e.l + " != " + n);
  return a;
}
function ep(e, r, t) {
  e[e.l + 1] == 3 && e[e.l]++;
  var a = di(e, r, t);
  return a.charCodeAt(0) == 3 ? a.slice(1) : a;
}
function tp(e, r, t) {
  if (t.biff < 8) {
    e.l += r;
    return;
  }
  var a = e.read_shift(2), n = e.read_shift(2), i = Ra(e, a, t), s = Ra(e, n, t);
  return [i, s];
}
function rp(e, r, t) {
  var a = Jc(e);
  e.l++;
  var n = e.read_shift(1);
  return r -= 8, [m2(e, r, t), n, a];
}
function qo(e, r, t) {
  var a = ld(e);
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
  return [a, h2(e, r, t)];
}
function ap(e) {
  var r = e.read_shift(4) !== 0, t = e.read_shift(4) !== 0, a = e.read_shift(4);
  return [r, t, a];
}
function np(e, r, t) {
  if (!(t.biff < 8)) {
    var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), o = ja(e, 0, t);
    return t.biff < 8 && e.read_shift(1), [{ r: a, c: n }, o, s, i];
  }
}
function ip(e, r, t) {
  return np(e, r, t);
}
function sp(e, r) {
  for (var t = [], a = e.read_shift(2); a--; ) t.push(os(e));
  return t;
}
function op(e) {
  var r = Z(2 + e.length * 8);
  r.write_shift(2, e.length);
  for (var t = 0; t < e.length; ++t) Kc(e[t], r);
  return r;
}
function fp(e, r, t) {
  if (t && t.biff < 8) return lp(e, r, t);
  var a = Zc(e), n = pd(e, r - 22, a[1]);
  return { cmo: a, ft: n };
}
var cp = {
  8: function(e, r) {
    var t = e.l + r;
    e.l += 10;
    var a = e.read_shift(2);
    e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
    var n = e.read_shift(1);
    return e.l += n, e.l = t, { fmt: a };
  }
};
function lp(e, r, t) {
  e.l += 4;
  var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2);
  e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, r -= 36;
  var s = [];
  return s.push((cp[a] || Wt)(e, r, t)), { cmo: [n, a, i], ft: s };
}
function up(e, r, t) {
  var a = e.l, n = "";
  try {
    e.l += 4;
    var i = (t.lastobj || { cmo: [0, 0] }).cmo[1], s;
    [0, 5, 7, 11, 12, 14].indexOf(i) == -1 ? e.l += 6 : s = ed(e, 6, t);
    var o = e.read_shift(2);
    e.read_shift(2), St(e, 2);
    var f = e.read_shift(2);
    e.l += f;
    for (var c = 1; c < e.lens.length - 1; ++c) {
      if (e.l - a != e.lens[c]) throw new Error("TxO: bad continue record");
      var l = e[e.l], u = Ra(e, e.lens[c + 1] - e.lens[c] - 1);
      if (n += u, n.length >= (l ? o : 2 * o)) break;
    }
    if (n.length !== o && n.length !== o * 2)
      throw new Error("cchText: " + o + " != " + n.length);
    return e.l = a + r, { t: n };
  } catch {
    return e.l = a + r, { t: n };
  }
}
function hp(e, r) {
  var t = os(e);
  e.l += 16;
  var a = nd(e, r - 24);
  return [t, a];
}
function dp(e) {
  var r = Z(24), t = lt(e[0]);
  r.write_shift(2, t.r), r.write_shift(2, t.r), r.write_shift(2, t.c), r.write_shift(2, t.c);
  for (var a = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < 16; ++n) r.write_shift(1, parseInt(a[n], 16));
  return At([r, id(e[1])]);
}
function pp(e, r) {
  e.read_shift(2);
  var t = os(e), a = e.read_shift((r - 10) / 2, "dbcs-cont");
  return a = a.replace(Kt, ""), [t, a];
}
function mp(e) {
  var r = e[1].Tooltip, t = Z(10 + 2 * (r.length + 1));
  t.write_shift(2, 2048);
  var a = lt(e[0]);
  t.write_shift(2, a.r), t.write_shift(2, a.r), t.write_shift(2, a.c), t.write_shift(2, a.c);
  for (var n = 0; n < r.length; ++n) t.write_shift(2, r.charCodeAt(n));
  return t.write_shift(2, 0), t;
}
function xp(e) {
  var r = [0, 0], t;
  return t = e.read_shift(2), r[0] = Ro[t] || t, t = e.read_shift(2), r[1] = Ro[t] || t, r;
}
function gp(e) {
  return e || (e = Z(4)), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function vp(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(Xc(e));
  return t;
}
function wp(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(Xc(e));
  return t;
}
function yp(e) {
  e.l += 2;
  var r = { cxfs: 0, crc: 0 };
  return r.cxfs = e.read_shift(2), r.crc = e.read_shift(4), r;
}
function Qc(e, r, t) {
  if (!t.cellStyles) return Wt(e, r);
  var a = t && t.biff >= 12 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a), s = e.read_shift(a), o = e.read_shift(a), f = e.read_shift(2);
  a == 2 && (e.l += 2);
  var c = { s: n, e: i, w: s, ixfe: o, flags: f };
  return (t.biff >= 5 || !t.biff) && (c.level = f >> 8 & 7), c;
}
function _p(e, r) {
  var t = Z(12);
  t.write_shift(2, r), t.write_shift(2, r), t.write_shift(2, e.width * 256), t.write_shift(2, 0);
  var a = 0;
  return e.hidden && (a |= 1), t.write_shift(1, a), a = e.level || 0, t.write_shift(1, a), t.write_shift(2, 0), t;
}
function kp(e, r) {
  var t = {};
  return r < 32 || (e.l += 16, t.header = $t(e), t.footer = $t(e), e.l += 2), t;
}
function Sp(e, r, t) {
  var a = { area: !1 };
  if (t.biff != 5)
    return e.l += r, a;
  var n = e.read_shift(1);
  return e.l += 3, n & 16 && (a.area = !0), a;
}
function Ep(e) {
  for (var r = Z(2 * e), t = 0; t < e; ++t) r.write_shift(2, t + 1);
  return r;
}
var Tp = $r, Fp = Hc, bp = pi;
function Ap(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = { fmt: r, env: t, len: a, data: e.slice(e.l, e.l + a) };
  return e.l += a, n;
}
function Cp(e, r, t) {
  t.biffguess && t.biff == 5 && (t.biff = 2);
  var a = $r(e);
  ++e.l;
  var n = ja(e, r - 7, t);
  return a.t = "str", a.val = n, a;
}
function Bp(e) {
  var r = $r(e);
  ++e.l;
  var t = $t(e);
  return r.t = "n", r.val = t, r;
}
function Ip(e, r, t) {
  var a = Z(15);
  return vi(a, e, r), a.write_shift(8, t, "f"), a;
}
function Op(e) {
  var r = $r(e);
  ++e.l;
  var t = e.read_shift(2);
  return r.t = "n", r.val = t, r;
}
function Np(e, r, t) {
  var a = Z(9);
  return vi(a, e, r), a.write_shift(2, t), a;
}
function Dp(e) {
  var r = e.read_shift(1);
  return r === 0 ? (e.l++, "") : e.read_shift(r, "sbcs-cont");
}
function Pp(e, r) {
  e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += r - 13;
}
function Rp(e, r, t) {
  var a = e.l + r, n = $r(e), i = e.read_shift(2), s = Ra(e, i, t);
  return e.l = a, n.t = "str", n.val = s, n;
}
var Lp = [2, 3, 48, 49, 131, 139, 140, 245], Zs = /* @__PURE__ */ function() {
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
  }, r = ns({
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
  function t(o, f) {
    var c = [], l = la(1);
    switch (f.type) {
      case "base64":
        l = ir(fr(o));
        break;
      case "binary":
        l = ir(o);
        break;
      case "buffer":
      case "array":
        l = o;
        break;
    }
    It(l, 0);
    var u = l.read_shift(1), h = !!(u & 136), d = !1, m = !1;
    switch (u) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        d = !0, h = !0;
        break;
      case 49:
        d = !0, h = !0;
        break;
      case 131:
        break;
      case 139:
        break;
      case 140:
        m = !0;
        break;
      case 245:
        break;
      default:
        throw new Error("DBF Unsupported Version: " + u.toString(16));
    }
    var p = 0, x = 521;
    u == 2 && (p = l.read_shift(2)), l.l += 3, u != 2 && (p = l.read_shift(4)), p > 1048576 && (p = 1e6), u != 2 && (x = l.read_shift(2));
    var v = l.read_shift(2), y = f.codepage || 1252;
    u != 2 && (l.l += 16, l.read_shift(1), l[l.l] !== 0 && (y = e[l[l.l]]), l.l += 1, l.l += 2), m && (l.l += 36);
    for (var g = [], b = {}, _ = Math.min(l.length, u == 2 ? 521 : x - 10 - (d ? 264 : 0)), k = m ? 32 : 11; l.l < _ && l[l.l] != 13; )
      switch (b = {}, b.name = Kn.utils.decode(y, l.slice(l.l, l.l + k)).replace(/[\u0000\r\n].*$/g, ""), l.l += k, b.type = String.fromCharCode(l.read_shift(1)), u != 2 && !m && (b.offset = l.read_shift(4)), b.len = l.read_shift(1), u == 2 && (b.offset = l.read_shift(2)), b.dec = l.read_shift(1), b.name.length && g.push(b), u != 2 && (l.l += m ? 13 : 14), b.type) {
        case "B":
          (!d || b.len != 8) && f.WTF && console.log("Skipping " + b.name + ":" + b.type);
          break;
        case "G":
        case "P":
          f.WTF && console.log("Skipping " + b.name + ":" + b.type);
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
          throw new Error("Unknown Field Type: " + b.type);
      }
    if (l[l.l] !== 13 && (l.l = x - 1), l.read_shift(1) !== 13) throw new Error("DBF Terminator not found " + l.l + " " + l[l.l]);
    l.l = x;
    var S = 0, R = 0;
    for (c[0] = [], R = 0; R != g.length; ++R) c[0][R] = g[R].name;
    for (; p-- > 0; ) {
      if (l[l.l] === 42) {
        l.l += v;
        continue;
      }
      for (++l.l, c[++S] = [], R = 0, R = 0; R != g.length; ++R) {
        var T = l.slice(l.l, l.l + g[R].len);
        l.l += g[R].len, It(T, 0);
        var B = Kn.utils.decode(y, T);
        switch (g[R].type) {
          case "C":
            B.trim().length && (c[S][R] = B.replace(/\s+$/, ""));
            break;
          case "D":
            B.length === 8 ? c[S][R] = new Date(+B.slice(0, 4), +B.slice(4, 6) - 1, +B.slice(6, 8)) : c[S][R] = B;
            break;
          case "F":
            c[S][R] = parseFloat(B.trim());
            break;
          case "+":
          case "I":
            c[S][R] = m ? T.read_shift(-4, "i") ^ 2147483648 : T.read_shift(4, "i");
            break;
          case "L":
            switch (B.trim().toUpperCase()) {
              case "Y":
              case "T":
                c[S][R] = !0;
                break;
              case "N":
              case "F":
                c[S][R] = !1;
                break;
              case "":
              case "?":
                break;
              default:
                throw new Error("DBF Unrecognized L:|" + B + "|");
            }
            break;
          case "M":
            if (!h) throw new Error("DBF Unexpected MEMO for type " + u.toString(16));
            c[S][R] = "##MEMO##" + (m ? parseInt(B.trim(), 10) : T.read_shift(4));
            break;
          case "N":
            B = B.replace(/\u0000/g, "").trim(), B && B != "." && (c[S][R] = +B || 0);
            break;
          case "@":
            c[S][R] = new Date(T.read_shift(-8, "f") - 621356832e5);
            break;
          case "T":
            c[S][R] = new Date((T.read_shift(4) - 2440588) * 864e5 + T.read_shift(4));
            break;
          case "Y":
            c[S][R] = T.read_shift(4, "i") / 1e4 + T.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
            break;
          case "O":
            c[S][R] = -T.read_shift(-8, "f");
            break;
          case "B":
            if (d && g[R].len == 8) {
              c[S][R] = T.read_shift(8, "f");
              break;
            }
          case "G":
          case "P":
            T.l += g[R].len;
            break;
          case "0":
            if (g[R].name === "_NullFlags") break;
          default:
            throw new Error("DBF Unsupported data type " + g[R].type);
        }
      }
    }
    if (u != 2 && l.l < l.length && l[l.l++] != 26) throw new Error("DBF EOF Marker missing " + (l.l - 1) + " of " + l.length + " " + l[l.l - 1].toString(16));
    return f && f.sheetRows && (c = c.slice(0, f.sheetRows)), f.DBF = g, c;
  }
  function a(o, f) {
    var c = f || {};
    c.dateNF || (c.dateNF = "yyyymmdd");
    var l = wn(t(o, c), c);
    return l["!cols"] = c.DBF.map(function(u) {
      return {
        wch: u.len,
        DBF: u
      };
    }), delete c.DBF, l;
  }
  function n(o, f) {
    try {
      return ga(a(o, f), f);
    } catch (c) {
      if (f && f.WTF) throw c;
    }
    return { SheetNames: [], Sheets: {} };
  }
  var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
  function s(o, f) {
    var c = f || {};
    if (+c.codepage >= 0 && Ar(+c.codepage), c.type == "string") throw new Error("Cannot write DBF to JS string");
    var l = Qt(), u = Zi(o, { header: 1, raw: !0, cellDates: !0 }), h = u[0], d = u.slice(1), m = o["!cols"] || [], p = 0, x = 0, v = 0, y = 1;
    for (p = 0; p < h.length; ++p) {
      if (((m[p] || {}).DBF || {}).name) {
        h[p] = m[p].DBF.name, ++v;
        continue;
      }
      if (h[p] != null) {
        if (++v, typeof h[p] == "number" && (h[p] = h[p].toString(10)), typeof h[p] != "string") throw new Error("DBF Invalid column name " + h[p] + " |" + typeof h[p] + "|");
        if (h.indexOf(h[p]) !== p) {
          for (x = 0; x < 1024; ++x)
            if (h.indexOf(h[p] + "_" + x) == -1) {
              h[p] += "_" + x;
              break;
            }
        }
      }
    }
    var g = We(o["!ref"]), b = [], _ = [], k = [];
    for (p = 0; p <= g.e.c - g.s.c; ++p) {
      var S = "", R = "", T = 0, B = [];
      for (x = 0; x < d.length; ++x)
        d[x][p] != null && B.push(d[x][p]);
      if (B.length == 0 || h[p] == null) {
        b[p] = "?";
        continue;
      }
      for (x = 0; x < B.length; ++x) {
        switch (typeof B[x]) {
          case "number":
            R = "B";
            break;
          case "string":
            R = "C";
            break;
          case "boolean":
            R = "L";
            break;
          case "object":
            R = B[x] instanceof Date ? "D" : "C";
            break;
          default:
            R = "C";
        }
        T = Math.max(T, String(B[x]).length), S = S && S != R ? "C" : R;
      }
      T > 250 && (T = 250), R = ((m[p] || {}).DBF || {}).type, R == "C" && m[p].DBF.len > T && (T = m[p].DBF.len), S == "B" && R == "N" && (S = "N", k[p] = m[p].DBF.dec, T = m[p].DBF.len), _[p] = S == "C" || R == "N" ? T : i[S] || 0, y += _[p], b[p] = S;
    }
    var P = l.next(32);
    for (P.write_shift(4, 318902576), P.write_shift(4, d.length), P.write_shift(2, 296 + 32 * v), P.write_shift(2, y), p = 0; p < 4; ++p) P.write_shift(4, 0);
    for (P.write_shift(4, 0 | (+r[
      /*::String(*/
      Wf
      /*::)*/
    ] || 3) << 8), p = 0, x = 0; p < h.length; ++p)
      if (h[p] != null) {
        var D = l.next(32), W = (h[p].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        D.write_shift(1, W, "sbcs"), D.write_shift(1, b[p] == "?" ? "C" : b[p], "sbcs"), D.write_shift(4, x), D.write_shift(1, _[p] || i[b[p]] || 0), D.write_shift(1, k[p] || 0), D.write_shift(1, 2), D.write_shift(4, 0), D.write_shift(1, 0), D.write_shift(4, 0), D.write_shift(4, 0), x += _[p] || i[b[p]] || 0;
      }
    var se = l.next(264);
    for (se.write_shift(4, 13), p = 0; p < 65; ++p) se.write_shift(4, 0);
    for (p = 0; p < d.length; ++p) {
      var z = l.next(y);
      for (z.write_shift(1, 0), x = 0; x < h.length; ++x)
        if (h[x] != null)
          switch (b[x]) {
            case "L":
              z.write_shift(1, d[p][x] == null ? 63 : d[p][x] ? 84 : 70);
              break;
            case "B":
              z.write_shift(8, d[p][x] || 0, "f");
              break;
            case "N":
              var ee = "0";
              for (typeof d[p][x] == "number" && (ee = d[p][x].toFixed(k[x] || 0)), v = 0; v < _[x] - ee.length; ++v) z.write_shift(1, 32);
              z.write_shift(1, ee, "sbcs");
              break;
            case "D":
              d[p][x] ? (z.write_shift(4, ("0000" + d[p][x].getFullYear()).slice(-4), "sbcs"), z.write_shift(2, ("00" + (d[p][x].getMonth() + 1)).slice(-2), "sbcs"), z.write_shift(2, ("00" + d[p][x].getDate()).slice(-2), "sbcs")) : z.write_shift(8, "00000000", "sbcs");
              break;
            case "C":
              var re = String(d[p][x] != null ? d[p][x] : "").slice(0, _[x]);
              for (z.write_shift(1, re, "sbcs"), v = 0; v < _[x] - re.length; ++v) z.write_shift(1, 32);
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
}(), el = /* @__PURE__ */ function() {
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
  }, r = new RegExp("\x1BN(" + dt(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), t = function(h, d) {
    var m = e[d];
    return typeof m == "number" ? fo(m) : m;
  }, a = function(h, d, m) {
    var p = d.charCodeAt(0) - 32 << 4 | m.charCodeAt(0) - 48;
    return p == 59 ? h : fo(p);
  };
  e["|"] = 254;
  function n(h, d) {
    switch (d.type) {
      case "base64":
        return i(fr(h), d);
      case "binary":
        return i(h, d);
      case "buffer":
        return i(Oe && Buffer.isBuffer(h) ? h.toString("binary") : xa(h), d);
      case "array":
        return i(Da(h), d);
    }
    throw new Error("Unrecognized type " + d.type);
  }
  function i(h, d) {
    var m = h.split(/[\n\r]+/), p = -1, x = -1, v = 0, y = 0, g = [], b = [], _ = null, k = {}, S = [], R = [], T = [], B = 0, P;
    for (+d.codepage >= 0 && Ar(+d.codepage); v !== m.length; ++v) {
      B = 0;
      var D = m[v].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, a).replace(r, t), W = D.replace(/;;/g, "\0").split(";").map(function(M) {
        return M.replace(/\u0000/g, ";");
      }), se = W[0], z;
      if (D.length > 0) switch (se) {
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
          W[1].charAt(0) == "P" && b.push(D.slice(3).replace(/;;/g, ";"));
          break;
        case "C":
          var ee = !1, re = !1, Le = !1, H = !1, ke = -1, Fe = -1;
          for (y = 1; y < W.length; ++y) switch (W[y].charAt(0)) {
            case "A":
              break;
            case "X":
              x = parseInt(W[y].slice(1)) - 1, re = !0;
              break;
            case "Y":
              for (p = parseInt(W[y].slice(1)) - 1, re || (x = 0), P = g.length; P <= p; ++P) g[P] = [];
              break;
            case "K":
              z = W[y].slice(1), z.charAt(0) === '"' ? z = z.slice(1, z.length - 1) : z === "TRUE" ? z = !0 : z === "FALSE" ? z = !1 : isNaN(Ir(z)) ? isNaN(hn(z).getDate()) || (z = rt(z)) : (z = Ir(z), _ !== null && gn(_) && (z = ss(z))), ee = !0;
              break;
            case "E":
              H = !0;
              var N = ln(W[y].slice(1), { r: p, c: x });
              g[p][x] = [g[p][x], N];
              break;
            case "S":
              Le = !0, g[p][x] = [g[p][x], "S5S"];
              break;
            case "G":
              break;
            case "R":
              ke = parseInt(W[y].slice(1)) - 1;
              break;
            case "C":
              Fe = parseInt(W[y].slice(1)) - 1;
              break;
            default:
              if (d && d.WTF) throw new Error("SYLK bad record " + D);
          }
          if (ee && (g[p][x] && g[p][x].length == 2 ? g[p][x][0] = z : g[p][x] = z, _ = null), Le) {
            if (H) throw new Error("SYLK shared formula cannot have own formula");
            var U = ke > -1 && g[ke][Fe];
            if (!U || !U[1]) throw new Error("SYLK shared formula cannot find base");
            g[p][x][1] = vl(U[1], { r: p - ke, c: x - Fe });
          }
          break;
        case "F":
          var L = 0;
          for (y = 1; y < W.length; ++y) switch (W[y].charAt(0)) {
            case "X":
              x = parseInt(W[y].slice(1)) - 1, ++L;
              break;
            case "Y":
              for (p = parseInt(W[y].slice(1)) - 1, P = g.length; P <= p; ++P) g[P] = [];
              break;
            case "M":
              B = parseInt(W[y].slice(1)) / 20;
              break;
            case "F":
              break;
            case "G":
              break;
            case "P":
              _ = b[parseInt(W[y].slice(1))];
              break;
            case "S":
              break;
            case "D":
              break;
            case "N":
              break;
            case "W":
              for (T = W[y].slice(1).split(" "), P = parseInt(T[0], 10); P <= parseInt(T[1], 10); ++P)
                B = parseInt(T[2], 10), R[P - 1] = B === 0 ? { hidden: !0 } : { wch: B }, ua(R[P - 1]);
              break;
            case "C":
              x = parseInt(W[y].slice(1)) - 1, R[x] || (R[x] = {});
              break;
            case "R":
              p = parseInt(W[y].slice(1)) - 1, S[p] || (S[p] = {}), B > 0 ? (S[p].hpt = B, S[p].hpx = pn(B)) : B === 0 && (S[p].hidden = !0);
              break;
            default:
              if (d && d.WTF) throw new Error("SYLK bad record " + D);
          }
          L < 1 && (_ = null);
          break;
        default:
          if (d && d.WTF) throw new Error("SYLK bad record " + D);
      }
    }
    return S.length > 0 && (k["!rows"] = S), R.length > 0 && (k["!cols"] = R), d && d.sheetRows && (g = g.slice(0, d.sheetRows)), [g, k];
  }
  function s(h, d) {
    var m = n(h, d), p = m[0], x = m[1], v = wn(p, d);
    return dt(x).forEach(function(y) {
      v[y] = x[y];
    }), v;
  }
  function o(h, d) {
    return ga(s(h, d), d);
  }
  function f(h, d, m, p) {
    var x = "C;Y" + (m + 1) + ";X" + (p + 1) + ";K";
    switch (h.t) {
      case "n":
        x += h.v || 0, h.f && !h.F && (x += ";E" + P0(h.f, { r: m, c: p }));
        break;
      case "b":
        x += h.v ? "TRUE" : "FALSE";
        break;
      case "e":
        x += h.w || h.v;
        break;
      case "d":
        x += '"' + (h.w || h.v) + '"';
        break;
      case "s":
        x += '"' + h.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
        break;
    }
    return x;
  }
  function c(h, d) {
    d.forEach(function(m, p) {
      var x = "F;W" + (p + 1) + " " + (p + 1) + " ";
      m.hidden ? x += "0" : (typeof m.width == "number" && !m.wpx && (m.wpx = ai(m.width)), typeof m.wpx == "number" && !m.wch && (m.wch = ni(m.wpx)), typeof m.wch == "number" && (x += Math.round(m.wch))), x.charAt(x.length - 1) != " " && h.push(x);
    });
  }
  function l(h, d) {
    d.forEach(function(m, p) {
      var x = "F;";
      m.hidden ? x += "M0;" : m.hpt ? x += "M" + 20 * m.hpt + ";" : m.hpx && (x += "M" + 20 * ii(m.hpx) + ";"), x.length > 2 && h.push(x + "R" + (p + 1));
    });
  }
  function u(h, d) {
    var m = ["ID;PWXL;N;E"], p = [], x = We(h["!ref"]), v, y = Array.isArray(h), g = `\r
`;
    m.push("P;PGeneral"), m.push("F;P0;DG0G8;M255"), h["!cols"] && c(m, h["!cols"]), h["!rows"] && l(m, h["!rows"]), m.push("B;Y" + (x.e.r - x.s.r + 1) + ";X" + (x.e.c - x.s.c + 1) + ";D" + [x.s.c, x.s.r, x.e.c, x.e.r].join(" "));
    for (var b = x.s.r; b <= x.e.r; ++b)
      for (var _ = x.s.c; _ <= x.e.c; ++_) {
        var k = Ee({ r: b, c: _ });
        v = y ? (h[b] || [])[_] : h[k], !(!v || v.v == null && (!v.f || v.F)) && p.push(f(v, h, b, _));
      }
    return m.join(g) + g + p.join(g) + g + "E" + g;
  }
  return {
    to_workbook: o,
    to_sheet: s,
    from_sheet: u
  };
}(), tl = /* @__PURE__ */ function() {
  function e(i, s) {
    switch (s.type) {
      case "base64":
        return r(fr(i), s);
      case "binary":
        return r(i, s);
      case "buffer":
        return r(Oe && Buffer.isBuffer(i) ? i.toString("binary") : xa(i), s);
      case "array":
        return r(Da(i), s);
    }
    throw new Error("Unrecognized type " + s.type);
  }
  function r(i, s) {
    for (var o = i.split(`
`), f = -1, c = -1, l = 0, u = []; l !== o.length; ++l) {
      if (o[l].trim() === "BOT") {
        u[++f] = [], c = 0;
        continue;
      }
      if (!(f < 0)) {
        var h = o[l].trim().split(","), d = h[0], m = h[1];
        ++l;
        for (var p = o[l] || ""; (p.match(/["]/g) || []).length & 1 && l < o.length - 1; ) p += `
` + o[++l];
        switch (p = p.trim(), +d) {
          case -1:
            if (p === "BOT") {
              u[++f] = [], c = 0;
              continue;
            } else if (p !== "EOD") throw new Error("Unrecognized DIF special command " + p);
            break;
          case 0:
            p === "TRUE" ? u[f][c] = !0 : p === "FALSE" ? u[f][c] = !1 : isNaN(Ir(m)) ? isNaN(hn(m).getDate()) ? u[f][c] = m : u[f][c] = rt(m) : u[f][c] = Ir(m), ++c;
            break;
          case 1:
            p = p.slice(1, p.length - 1), p = p.replace(/""/g, '"'), p && p.match(/^=".*"$/) && (p = p.slice(2, -1)), u[f][c++] = p !== "" ? p : null;
            break;
        }
        if (p === "EOD") break;
      }
    }
    return s && s.sheetRows && (u = u.slice(0, s.sheetRows)), u;
  }
  function t(i, s) {
    return wn(e(i, s), s);
  }
  function a(i, s) {
    return ga(t(i, s), s);
  }
  var n = /* @__PURE__ */ function() {
    var i = function(f, c, l, u, h) {
      f.push(c), f.push(l + "," + u), f.push('"' + h.replace(/"/g, '""') + '"');
    }, s = function(f, c, l, u) {
      f.push(c + "," + l), f.push(c == 1 ? '"' + u.replace(/"/g, '""') + '"' : u);
    };
    return function(f) {
      var c = [], l = We(f["!ref"]), u, h = Array.isArray(f);
      i(c, "TABLE", 0, 1, "sheetjs"), i(c, "VECTORS", 0, l.e.r - l.s.r + 1, ""), i(c, "TUPLES", 0, l.e.c - l.s.c + 1, ""), i(c, "DATA", 0, 0, "");
      for (var d = l.s.r; d <= l.e.r; ++d) {
        s(c, -1, 0, "BOT");
        for (var m = l.s.c; m <= l.e.c; ++m) {
          var p = Ee({ r: d, c: m });
          if (u = h ? (f[d] || [])[m] : f[p], !u) {
            s(c, 1, 0, "");
            continue;
          }
          switch (u.t) {
            case "n":
              var x = u.w;
              !x && u.v != null && (x = u.v), x == null ? u.f && !u.F ? s(c, 1, 0, "=" + u.f) : s(c, 1, 0, "") : s(c, 0, x, "V");
              break;
            case "b":
              s(c, 0, u.v ? 1 : 0, u.v ? "TRUE" : "FALSE");
              break;
            case "s":
              s(c, 1, 0, isNaN(u.v) ? u.v : '="' + u.v + '"');
              break;
            case "d":
              u.w || (u.w = kr(u.z || Se[14], Ft(rt(u.v)))), s(c, 0, u.w, "V");
              break;
            default:
              s(c, 1, 0, "");
          }
        }
      }
      s(c, -1, 0, "EOD");
      var v = `\r
`, y = c.join(v);
      return y;
    };
  }();
  return {
    to_workbook: a,
    to_sheet: t,
    from_sheet: n
  };
}(), rl = /* @__PURE__ */ function() {
  function e(u) {
    return u.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
  }
  function r(u) {
    return u.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function t(u, h) {
    for (var d = u.split(`
`), m = -1, p = -1, x = 0, v = []; x !== d.length; ++x) {
      var y = d[x].trim().split(":");
      if (y[0] === "cell") {
        var g = lt(y[1]);
        if (v.length <= g.r) for (m = v.length; m <= g.r; ++m) v[m] || (v[m] = []);
        switch (m = g.r, p = g.c, y[2]) {
          case "t":
            v[m][p] = e(y[3]);
            break;
          case "v":
            v[m][p] = +y[3];
            break;
          case "vtf":
            var b = y[y.length - 1];
          case "vtc":
            switch (y[3]) {
              case "nl":
                v[m][p] = !!+y[4];
                break;
              default:
                v[m][p] = +y[4];
                break;
            }
            y[2] == "vtf" && (v[m][p] = [v[m][p], b]);
        }
      }
    }
    return h && h.sheetRows && (v = v.slice(0, h.sheetRows)), v;
  }
  function a(u, h) {
    return wn(t(u, h), h);
  }
  function n(u, h) {
    return ga(a(u, h), h);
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
`, o = [
    "# SocialCalc Spreadsheet Control Save",
    "part:sheet"
  ].join(`
`), f = "--SocialCalcSpreadsheetControlSave--";
  function c(u) {
    if (!u || !u["!ref"]) return "";
    for (var h = [], d = [], m, p = "", x = er(u["!ref"]), v = Array.isArray(u), y = x.s.r; y <= x.e.r; ++y)
      for (var g = x.s.c; g <= x.e.c; ++g)
        if (p = Ee({ r: y, c: g }), m = v ? (u[y] || [])[g] : u[p], !(!m || m.v == null || m.t === "z")) {
          switch (d = ["cell", p, "t"], m.t) {
            case "s":
            case "str":
              d.push(r(m.v));
              break;
            case "n":
              m.f ? (d[2] = "vtf", d[3] = "n", d[4] = m.v, d[5] = r(m.f)) : (d[2] = "v", d[3] = m.v);
              break;
            case "b":
              d[2] = "vt" + (m.f ? "f" : "c"), d[3] = "nl", d[4] = m.v ? "1" : "0", d[5] = r(m.f || (m.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var b = Ft(rt(m.v));
              d[2] = "vtc", d[3] = "nd", d[4] = "" + b, d[5] = m.w || kr(m.z || Se[14], b);
              break;
            case "e":
              continue;
          }
          h.push(d.join(":"));
        }
    return h.push("sheet:c:" + (x.e.c - x.s.c + 1) + ":r:" + (x.e.r - x.s.r + 1) + ":tvf:1"), h.push("valueformat:1:text-wiki"), h.join(`
`);
  }
  function l(u) {
    return [i, s, o, s, c(u), f].join(`
`);
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: l
  };
}(), dn = /* @__PURE__ */ function() {
  function e(l, u, h, d, m) {
    m.raw ? u[h][d] = l : l === "" || (l === "TRUE" ? u[h][d] = !0 : l === "FALSE" ? u[h][d] = !1 : isNaN(Ir(l)) ? isNaN(hn(l).getDate()) ? u[h][d] = l : u[h][d] = rt(l) : u[h][d] = Ir(l));
  }
  function r(l, u) {
    var h = u || {}, d = [];
    if (!l || l.length === 0) return d;
    for (var m = l.split(/[\r\n]/), p = m.length - 1; p >= 0 && m[p].length === 0; ) --p;
    for (var x = 10, v = 0, y = 0; y <= p; ++y)
      v = m[y].indexOf(" "), v == -1 ? v = m[y].length : v++, x = Math.max(x, v);
    for (y = 0; y <= p; ++y) {
      d[y] = [];
      var g = 0;
      for (e(m[y].slice(0, x).trim(), d, y, g, h), g = 1; g <= (m[y].length - x) / 10 + 1; ++g)
        e(m[y].slice(x + (g - 1) * 10, x + g * 10).trim(), d, y, g, h);
    }
    return h.sheetRows && (d = d.slice(0, h.sheetRows)), d;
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
    for (var u = {}, h = !1, d = 0, m = 0; d < l.length; ++d)
      (m = l.charCodeAt(d)) == 34 ? h = !h : !h && m in t && (u[m] = (u[m] || 0) + 1);
    m = [];
    for (d in u) Object.prototype.hasOwnProperty.call(u, d) && m.push([u[d], d]);
    if (!m.length) {
      u = a;
      for (d in u) Object.prototype.hasOwnProperty.call(u, d) && m.push([u[d], d]);
    }
    return m.sort(function(p, x) {
      return p[0] - x[0] || a[p[1]] - a[x[1]];
    }), t[m.pop()[1]] || 44;
  }
  function i(l, u) {
    var h = u || {}, d = "", m = h.dense ? [] : {}, p = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    l.slice(0, 4) == "sep=" ? l.charCodeAt(5) == 13 && l.charCodeAt(6) == 10 ? (d = l.charAt(4), l = l.slice(7)) : l.charCodeAt(5) == 13 || l.charCodeAt(5) == 10 ? (d = l.charAt(4), l = l.slice(6)) : d = n(l.slice(0, 1024)) : h && h.FS ? d = h.FS : d = n(l.slice(0, 1024));
    var x = 0, v = 0, y = 0, g = 0, b = 0, _ = d.charCodeAt(0), k = !1, S = 0, R = l.charCodeAt(0);
    l = l.replace(/\r\n/mg, `
`);
    var T = h.dateNF != null ? Sh(h.dateNF) : null;
    function B() {
      var P = l.slice(g, b), D = {};
      if (P.charAt(0) == '"' && P.charAt(P.length - 1) == '"' && (P = P.slice(1, -1).replace(/""/g, '"')), P.length === 0) D.t = "z";
      else if (h.raw)
        D.t = "s", D.v = P;
      else if (P.trim().length === 0)
        D.t = "s", D.v = P;
      else if (P.charCodeAt(0) == 61)
        P.charCodeAt(1) == 34 && P.charCodeAt(P.length - 1) == 34 ? (D.t = "s", D.v = P.slice(2, -1).replace(/""/g, '"')) : qx(P) ? (D.t = "n", D.f = P.slice(1)) : (D.t = "s", D.v = P);
      else if (P == "TRUE")
        D.t = "b", D.v = !0;
      else if (P == "FALSE")
        D.t = "b", D.v = !1;
      else if (!isNaN(y = Ir(P)))
        D.t = "n", h.cellText !== !1 && (D.w = P), D.v = y;
      else if (!isNaN(hn(P).getDate()) || T && P.match(T)) {
        D.z = h.dateNF || Se[14];
        var W = 0;
        T && P.match(T) && (P = Eh(P, h.dateNF, P.match(T) || []), W = 1), h.cellDates ? (D.t = "d", D.v = rt(P, W)) : (D.t = "n", D.v = Ft(rt(P, W))), h.cellText !== !1 && (D.w = kr(D.z, D.v instanceof Date ? Ft(D.v) : D.v)), h.cellNF || delete D.z;
      } else
        D.t = "s", D.v = P;
      if (D.t == "z" || (h.dense ? (m[x] || (m[x] = []), m[x][v] = D) : m[Ee({ c: v, r: x })] = D), g = b + 1, R = l.charCodeAt(g), p.e.c < v && (p.e.c = v), p.e.r < x && (p.e.r = x), S == _) ++v;
      else if (v = 0, ++x, h.sheetRows && h.sheetRows <= x) return !0;
    }
    e: for (; b < l.length; ++b) switch (S = l.charCodeAt(b)) {
      case 34:
        R === 34 && (k = !k);
        break;
      case _:
      case 10:
      case 13:
        if (!k && B()) break e;
        break;
    }
    return b - g > 0 && B(), m["!ref"] = Ce(p), m;
  }
  function s(l, u) {
    return !(u && u.PRN) || u.FS || l.slice(0, 4) == "sep=" || l.indexOf("	") >= 0 || l.indexOf(",") >= 0 || l.indexOf(";") >= 0 ? i(l, u) : wn(r(l, u), u);
  }
  function o(l, u) {
    var h = "", d = u.type == "string" ? [0, 0, 0, 0] : H0(l, u);
    switch (u.type) {
      case "base64":
        h = fr(l);
        break;
      case "binary":
        h = l;
        break;
      case "buffer":
        u.codepage == 65001 ? h = l.toString("utf8") : u.codepage && typeof Kn < "u" || (h = Oe && Buffer.isBuffer(l) ? l.toString("binary") : xa(l));
        break;
      case "array":
        h = Da(l);
        break;
      case "string":
        h = l;
        break;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    return d[0] == 239 && d[1] == 187 && d[2] == 191 ? h = Ze(h.slice(3)) : u.type != "string" && u.type != "buffer" && u.codepage == 65001 ? h = Ze(h) : u.type == "binary" && typeof Kn < "u", h.slice(0, 19) == "socialcalc:version:" ? rl.to_sheet(u.type == "string" ? h : Ze(h), u) : s(h, u);
  }
  function f(l, u) {
    return ga(o(l, u), u);
  }
  function c(l) {
    for (var u = [], h = We(l["!ref"]), d, m = Array.isArray(l), p = h.s.r; p <= h.e.r; ++p) {
      for (var x = [], v = h.s.c; v <= h.e.c; ++v) {
        var y = Ee({ r: p, c: v });
        if (d = m ? (l[p] || [])[v] : l[y], !d || d.v == null) {
          x.push("          ");
          continue;
        }
        for (var g = (d.w || (qr(d), d.w) || "").slice(0, 10); g.length < 10; ) g += " ";
        x.push(g + (v === 0 ? " " : ""));
      }
      u.push(x.join(""));
    }
    return u.join(`
`);
  }
  return {
    to_workbook: f,
    to_sheet: o,
    from_sheet: c
  };
}();
function Mp(e, r) {
  var t = r || {}, a = !!t.WTF;
  t.WTF = !0;
  try {
    var n = el.to_workbook(e, t);
    return t.WTF = a, n;
  } catch (i) {
    if (t.WTF = a, !i.message.match(/SYLK bad record ID/) && a) throw i;
    return dn.to_workbook(e, r);
  }
}
var Ba = /* @__PURE__ */ function() {
  function e(N, U, L) {
    if (N) {
      It(N, N.l || 0);
      for (var M = L.Enum || ke; N.l < N.length; ) {
        var Q = N.read_shift(2), fe = M[Q] || M[65535], ce = N.read_shift(2), ie = N.l + ce, ae = fe.f && fe.f(N, ce, L);
        if (N.l = ie, U(ae, fe, Q)) return;
      }
    }
  }
  function r(N, U) {
    switch (U.type) {
      case "base64":
        return t(ir(fr(N)), U);
      case "binary":
        return t(ir(N), U);
      case "buffer":
      case "array":
        return t(N, U);
    }
    throw "Unsupported type " + U.type;
  }
  function t(N, U) {
    if (!N) return N;
    var L = U || {}, M = L.dense ? [] : {}, Q = "Sheet1", fe = "", ce = 0, ie = {}, ae = [], Ie = [], O = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, et = L.sheetRows || 0;
    if (N[2] == 0 && (N[3] == 8 || N[3] == 9) && N.length >= 16 && N[14] == 5 && N[15] === 108)
      throw new Error("Unsupported Works 3 for Mac file");
    if (N[2] == 2)
      L.Enum = ke, e(N, function(pe, pt, ur) {
        switch (ur) {
          case 0:
            L.vers = pe, pe >= 4096 && (L.qpro = !0);
            break;
          case 6:
            O = pe;
            break;
          case 204:
            pe && (fe = pe);
            break;
          case 222:
            fe = pe;
            break;
          case 15:
          case 51:
            L.qpro || (pe[1].v = pe[1].v.slice(1));
          case 13:
          case 14:
          case 16:
            ur == 14 && (pe[2] & 112) == 112 && (pe[2] & 15) > 1 && (pe[2] & 15) < 15 && (pe[1].z = L.dateNF || Se[14], L.cellDates && (pe[1].t = "d", pe[1].v = ss(pe[1].v))), L.qpro && pe[3] > ce && (M["!ref"] = Ce(O), ie[Q] = M, ae.push(Q), M = L.dense ? [] : {}, O = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, ce = pe[3], Q = fe || "Sheet" + (ce + 1), fe = "");
            var Nr = L.dense ? (M[pe[0].r] || [])[pe[0].c] : M[Ee(pe[0])];
            if (Nr) {
              Nr.t = pe[1].t, Nr.v = pe[1].v, pe[1].z != null && (Nr.z = pe[1].z), pe[1].f != null && (Nr.f = pe[1].f);
              break;
            }
            L.dense ? (M[pe[0].r] || (M[pe[0].r] = []), M[pe[0].r][pe[0].c] = pe[1]) : M[Ee(pe[0])] = pe[1];
            break;
        }
      }, L);
    else if (N[2] == 26 || N[2] == 14)
      L.Enum = Fe, N[2] == 14 && (L.qpro = !0, N.l = 0), e(N, function(pe, pt, ur) {
        switch (ur) {
          case 204:
            Q = pe;
            break;
          case 22:
            pe[1].v = pe[1].v.slice(1);
          case 23:
          case 24:
          case 25:
          case 37:
          case 39:
          case 40:
            if (pe[3] > ce && (M["!ref"] = Ce(O), ie[Q] = M, ae.push(Q), M = L.dense ? [] : {}, O = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, ce = pe[3], Q = "Sheet" + (ce + 1)), et > 0 && pe[0].r >= et) break;
            L.dense ? (M[pe[0].r] || (M[pe[0].r] = []), M[pe[0].r][pe[0].c] = pe[1]) : M[Ee(pe[0])] = pe[1], O.e.c < pe[0].c && (O.e.c = pe[0].c), O.e.r < pe[0].r && (O.e.r = pe[0].r);
            break;
          case 27:
            pe[14e3] && (Ie[pe[14e3][0]] = pe[14e3][1]);
            break;
          case 1537:
            Ie[pe[0]] = pe[1], pe[0] == ce && (Q = pe[1]);
            break;
        }
      }, L);
    else throw new Error("Unrecognized LOTUS BOF " + N[2]);
    if (M["!ref"] = Ce(O), ie[fe || Q] = M, ae.push(fe || Q), !Ie.length) return { SheetNames: ae, Sheets: ie };
    for (var Ue = {}, qe = [], Re = 0; Re < Ie.length; ++Re) ie[ae[Re]] ? (qe.push(Ie[Re] || ae[Re]), Ue[Ie[Re]] = ie[Ie[Re]] || ie[ae[Re]]) : (qe.push(Ie[Re]), Ue[Ie[Re]] = { "!ref": "A1" });
    return { SheetNames: qe, Sheets: Ue };
  }
  function a(N, U) {
    var L = U || {};
    if (+L.codepage >= 0 && Ar(+L.codepage), L.type == "string") throw new Error("Cannot write WK1 to JS string");
    var M = Qt(), Q = We(N["!ref"]), fe = Array.isArray(N), ce = [];
    ue(M, 0, i(1030)), ue(M, 6, f(Q));
    for (var ie = Math.min(Q.e.r, 8191), ae = Q.s.r; ae <= ie; ++ae)
      for (var Ie = wt(ae), O = Q.s.c; O <= Q.e.c; ++O) {
        ae === Q.s.r && (ce[O] = ct(O));
        var et = ce[O] + Ie, Ue = fe ? (N[ae] || [])[O] : N[et];
        if (!(!Ue || Ue.t == "z"))
          if (Ue.t == "n")
            (Ue.v | 0) == Ue.v && Ue.v >= -32768 && Ue.v <= 32767 ? ue(M, 13, d(ae, O, Ue.v)) : ue(M, 14, p(ae, O, Ue.v));
          else {
            var qe = qr(Ue);
            ue(M, 15, u(ae, O, qe.slice(0, 239)));
          }
      }
    return ue(M, 1), M.end();
  }
  function n(N, U) {
    var L = U || {};
    if (+L.codepage >= 0 && Ar(+L.codepage), L.type == "string") throw new Error("Cannot write WK3 to JS string");
    var M = Qt();
    ue(M, 0, s(N));
    for (var Q = 0, fe = 0; Q < N.SheetNames.length; ++Q) (N.Sheets[N.SheetNames[Q]] || {})["!ref"] && ue(M, 27, H(N.SheetNames[Q], fe++));
    var ce = 0;
    for (Q = 0; Q < N.SheetNames.length; ++Q) {
      var ie = N.Sheets[N.SheetNames[Q]];
      if (!(!ie || !ie["!ref"])) {
        for (var ae = We(ie["!ref"]), Ie = Array.isArray(ie), O = [], et = Math.min(ae.e.r, 8191), Ue = ae.s.r; Ue <= et; ++Ue)
          for (var qe = wt(Ue), Re = ae.s.c; Re <= ae.e.c; ++Re) {
            Ue === ae.s.r && (O[Re] = ct(Re));
            var pe = O[Re] + qe, pt = Ie ? (ie[Ue] || [])[Re] : ie[pe];
            if (!(!pt || pt.t == "z"))
              if (pt.t == "n")
                ue(M, 23, B(Ue, Re, ce, pt.v));
              else {
                var ur = qr(pt);
                ue(M, 22, S(Ue, Re, ce, ur.slice(0, 239)));
              }
          }
        ++ce;
      }
    }
    return ue(M, 1), M.end();
  }
  function i(N) {
    var U = Z(2);
    return U.write_shift(2, N), U;
  }
  function s(N) {
    var U = Z(26);
    U.write_shift(2, 4096), U.write_shift(2, 4), U.write_shift(4, 0);
    for (var L = 0, M = 0, Q = 0, fe = 0; fe < N.SheetNames.length; ++fe) {
      var ce = N.SheetNames[fe], ie = N.Sheets[ce];
      if (!(!ie || !ie["!ref"])) {
        ++Q;
        var ae = er(ie["!ref"]);
        L < ae.e.r && (L = ae.e.r), M < ae.e.c && (M = ae.e.c);
      }
    }
    return L > 8191 && (L = 8191), U.write_shift(2, L), U.write_shift(1, Q), U.write_shift(1, M), U.write_shift(2, 0), U.write_shift(2, 0), U.write_shift(1, 1), U.write_shift(1, 2), U.write_shift(4, 0), U.write_shift(4, 0), U;
  }
  function o(N, U, L) {
    var M = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    return U == 8 && L.qpro ? (M.s.c = N.read_shift(1), N.l++, M.s.r = N.read_shift(2), M.e.c = N.read_shift(1), N.l++, M.e.r = N.read_shift(2), M) : (M.s.c = N.read_shift(2), M.s.r = N.read_shift(2), U == 12 && L.qpro && (N.l += 2), M.e.c = N.read_shift(2), M.e.r = N.read_shift(2), U == 12 && L.qpro && (N.l += 2), M.s.c == 65535 && (M.s.c = M.e.c = M.s.r = M.e.r = 0), M);
  }
  function f(N) {
    var U = Z(8);
    return U.write_shift(2, N.s.c), U.write_shift(2, N.s.r), U.write_shift(2, N.e.c), U.write_shift(2, N.e.r), U;
  }
  function c(N, U, L) {
    var M = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
    return L.qpro && L.vers != 20768 ? (M[0].c = N.read_shift(1), M[3] = N.read_shift(1), M[0].r = N.read_shift(2), N.l += 2) : (M[2] = N.read_shift(1), M[0].c = N.read_shift(2), M[0].r = N.read_shift(2)), M;
  }
  function l(N, U, L) {
    var M = N.l + U, Q = c(N, U, L);
    if (Q[1].t = "s", L.vers == 20768) {
      N.l++;
      var fe = N.read_shift(1);
      return Q[1].v = N.read_shift(fe, "utf8"), Q;
    }
    return L.qpro && N.l++, Q[1].v = N.read_shift(M - N.l, "cstr"), Q;
  }
  function u(N, U, L) {
    var M = Z(7 + L.length);
    M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, N), M.write_shift(1, 39);
    for (var Q = 0; Q < M.length; ++Q) {
      var fe = L.charCodeAt(Q);
      M.write_shift(1, fe >= 128 ? 95 : fe);
    }
    return M.write_shift(1, 0), M;
  }
  function h(N, U, L) {
    var M = c(N, U, L);
    return M[1].v = N.read_shift(2, "i"), M;
  }
  function d(N, U, L) {
    var M = Z(7);
    return M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, N), M.write_shift(2, L, "i"), M;
  }
  function m(N, U, L) {
    var M = c(N, U, L);
    return M[1].v = N.read_shift(8, "f"), M;
  }
  function p(N, U, L) {
    var M = Z(13);
    return M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, N), M.write_shift(8, L, "f"), M;
  }
  function x(N, U, L) {
    var M = N.l + U, Q = c(N, U, L);
    if (Q[1].v = N.read_shift(8, "f"), L.qpro) N.l = M;
    else {
      var fe = N.read_shift(2);
      b(N.slice(N.l, N.l + fe), Q), N.l += fe;
    }
    return Q;
  }
  function v(N, U, L) {
    var M = U & 32768;
    return U &= -32769, U = (M ? N : 0) + (U >= 8192 ? U - 16384 : U), (M ? "" : "$") + (L ? ct(U) : wt(U));
  }
  var y = {
    51: ["FALSE", 0],
    52: ["TRUE", 0],
    70: ["LEN", 1],
    80: ["SUM", 69],
    81: ["AVERAGEA", 69],
    82: ["COUNTA", 69],
    83: ["MINA", 69],
    84: ["MAXA", 69],
    111: ["T", 1]
  }, g = [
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
  function b(N, U) {
    It(N, 0);
    for (var L = [], M = 0, Q = "", fe = "", ce = "", ie = ""; N.l < N.length; ) {
      var ae = N[N.l++];
      switch (ae) {
        case 0:
          L.push(N.read_shift(8, "f"));
          break;
        case 1:
          fe = v(U[0].c, N.read_shift(2), !0), Q = v(U[0].r, N.read_shift(2), !1), L.push(fe + Q);
          break;
        case 2:
          {
            var Ie = v(U[0].c, N.read_shift(2), !0), O = v(U[0].r, N.read_shift(2), !1);
            fe = v(U[0].c, N.read_shift(2), !0), Q = v(U[0].r, N.read_shift(2), !1), L.push(Ie + O + ":" + fe + Q);
          }
          break;
        case 3:
          if (N.l < N.length) {
            console.error("WK1 premature formula end");
            return;
          }
          break;
        case 4:
          L.push("(" + L.pop() + ")");
          break;
        case 5:
          L.push(N.read_shift(2));
          break;
        case 6:
          {
            for (var et = ""; ae = N[N.l++]; ) et += String.fromCharCode(ae);
            L.push('"' + et.replace(/"/g, '""') + '"');
          }
          break;
        case 8:
          L.push("-" + L.pop());
          break;
        case 23:
          L.push("+" + L.pop());
          break;
        case 22:
          L.push("NOT(" + L.pop() + ")");
          break;
        case 20:
        case 21:
          ie = L.pop(), ce = L.pop(), L.push(["AND", "OR"][ae - 20] + "(" + ce + "," + ie + ")");
          break;
        default:
          if (ae < 32 && g[ae])
            ie = L.pop(), ce = L.pop(), L.push(ce + g[ae] + ie);
          else if (y[ae]) {
            if (M = y[ae][1], M == 69 && (M = N[N.l++]), M > L.length) {
              console.error("WK1 bad formula parse 0x" + ae.toString(16) + ":|" + L.join("|") + "|");
              return;
            }
            var Ue = L.slice(-M);
            L.length -= M, L.push(y[ae][0] + "(" + Ue.join(",") + ")");
          } else return ae <= 7 ? console.error("WK1 invalid opcode " + ae.toString(16)) : ae <= 24 ? console.error("WK1 unsupported op " + ae.toString(16)) : ae <= 30 ? console.error("WK1 invalid opcode " + ae.toString(16)) : ae <= 115 ? console.error("WK1 unsupported function opcode " + ae.toString(16)) : console.error("WK1 unrecognized opcode " + ae.toString(16));
      }
    }
    L.length == 1 ? U[1].f = "" + L[0] : console.error("WK1 bad formula parse |" + L.join("|") + "|");
  }
  function _(N) {
    var U = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
    return U[0].r = N.read_shift(2), U[3] = N[N.l++], U[0].c = N[N.l++], U;
  }
  function k(N, U) {
    var L = _(N);
    return L[1].t = "s", L[1].v = N.read_shift(U - 4, "cstr"), L;
  }
  function S(N, U, L, M) {
    var Q = Z(6 + M.length);
    Q.write_shift(2, N), Q.write_shift(1, L), Q.write_shift(1, U), Q.write_shift(1, 39);
    for (var fe = 0; fe < M.length; ++fe) {
      var ce = M.charCodeAt(fe);
      Q.write_shift(1, ce >= 128 ? 95 : ce);
    }
    return Q.write_shift(1, 0), Q;
  }
  function R(N, U) {
    var L = _(N);
    L[1].v = N.read_shift(2);
    var M = L[1].v >> 1;
    if (L[1].v & 1)
      switch (M & 7) {
        case 0:
          M = (M >> 3) * 5e3;
          break;
        case 1:
          M = (M >> 3) * 500;
          break;
        case 2:
          M = (M >> 3) / 20;
          break;
        case 3:
          M = (M >> 3) / 200;
          break;
        case 4:
          M = (M >> 3) / 2e3;
          break;
        case 5:
          M = (M >> 3) / 2e4;
          break;
        case 6:
          M = (M >> 3) / 16;
          break;
        case 7:
          M = (M >> 3) / 64;
          break;
      }
    return L[1].v = M, L;
  }
  function T(N, U) {
    var L = _(N), M = N.read_shift(4), Q = N.read_shift(4), fe = N.read_shift(2);
    if (fe == 65535)
      return M === 0 && Q === 3221225472 ? (L[1].t = "e", L[1].v = 15) : M === 0 && Q === 3489660928 ? (L[1].t = "e", L[1].v = 42) : L[1].v = 0, L;
    var ce = fe & 32768;
    return fe = (fe & 32767) - 16446, L[1].v = (1 - ce * 2) * (Q * Math.pow(2, fe + 32) + M * Math.pow(2, fe)), L;
  }
  function B(N, U, L, M) {
    var Q = Z(14);
    if (Q.write_shift(2, N), Q.write_shift(1, L), Q.write_shift(1, U), M == 0)
      return Q.write_shift(4, 0), Q.write_shift(4, 0), Q.write_shift(2, 65535), Q;
    var fe = 0, ce = 0, ie = 0, ae = 0;
    return M < 0 && (fe = 1, M = -M), ce = Math.log2(M) | 0, M /= Math.pow(2, ce - 31), ae = M >>> 0, ae & 2147483648 || (M /= 2, ++ce, ae = M >>> 0), M -= ae, ae |= 2147483648, ae >>>= 0, M *= Math.pow(2, 32), ie = M >>> 0, Q.write_shift(4, ie), Q.write_shift(4, ae), ce += 16383 + (fe ? 32768 : 0), Q.write_shift(2, ce), Q;
  }
  function P(N, U) {
    var L = T(N);
    return N.l += U - 14, L;
  }
  function D(N, U) {
    var L = _(N), M = N.read_shift(4);
    return L[1].v = M >> 6, L;
  }
  function W(N, U) {
    var L = _(N), M = N.read_shift(8, "f");
    return L[1].v = M, L;
  }
  function se(N, U) {
    var L = W(N);
    return N.l += U - 10, L;
  }
  function z(N, U) {
    return N[N.l + U - 1] == 0 ? N.read_shift(U, "cstr") : "";
  }
  function ee(N, U) {
    var L = N[N.l++];
    L > U - 1 && (L = U - 1);
    for (var M = ""; M.length < L; ) M += String.fromCharCode(N[N.l++]);
    return M;
  }
  function re(N, U, L) {
    if (!(!L.qpro || U < 21)) {
      var M = N.read_shift(1);
      N.l += 17, N.l += 1, N.l += 2;
      var Q = N.read_shift(U - 21, "cstr");
      return [M, Q];
    }
  }
  function Le(N, U) {
    for (var L = {}, M = N.l + U; N.l < M; ) {
      var Q = N.read_shift(2);
      if (Q == 14e3) {
        for (L[Q] = [0, ""], L[Q][0] = N.read_shift(2); N[N.l]; )
          L[Q][1] += String.fromCharCode(N[N.l]), N.l++;
        N.l++;
      }
    }
    return L;
  }
  function H(N, U) {
    var L = Z(5 + N.length);
    L.write_shift(2, 14e3), L.write_shift(2, U);
    for (var M = 0; M < N.length; ++M) {
      var Q = N.charCodeAt(M);
      L[L.l++] = Q > 127 ? 95 : Q;
    }
    return L[L.l++] = 0, L;
  }
  var ke = {
    /*::[*/
    0: { n: "BOF", f: St },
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
    6: { n: "RANGE", f: o },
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
    14: { n: "NUMBER", f: m },
    /*::[*/
    15: { n: "LABEL", f: l },
    /*::[*/
    16: { n: "FORMULA", f: x },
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
    204: { n: "SHEETNAMECS", f: z },
    /*::[*/
    222: { n: "SHEETNAMELP", f: ee },
    /*::[*/
    65535: { n: "" }
  }, Fe = {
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
    22: { n: "LABEL16", f: k },
    /*::[*/
    23: { n: "NUMBER17", f: T },
    /*::[*/
    24: { n: "NUMBER18", f: R },
    /*::[*/
    25: { n: "FORMULA19", f: P },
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
    37: { n: "NUMBER25", f: D },
    /*::[*/
    38: { n: "??" },
    /*::[*/
    39: { n: "NUMBER27", f: W },
    /*::[*/
    40: { n: "FORMULA28", f: se },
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
    204: { n: "SHEETNAMECS", f: z },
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
    1537: { n: "SHEETINFOQP", f: re },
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
function Up(e) {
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
        r.cp = s0[parseInt(i.val, 10)];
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
var $p = /* @__PURE__ */ function() {
  var e = qn("t"), r = qn("rPr");
  function t(i) {
    var s = i.match(e);
    if (!s) return { t: "s", v: "" };
    var o = { t: "s", v: ze(s[1]) }, f = i.match(r);
    return f && (o.s = Up(f[1])), o;
  }
  var a = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
  return function(s) {
    return s.replace(a, "").split(n).map(t).filter(function(o) {
      return o.v;
    });
  };
}(), zp = /* @__PURE__ */ function() {
  var r = /(\r\n|\n)/g;
  function t(n, i, s) {
    var o = [];
    n.u && o.push("text-decoration: underline;"), n.uval && o.push("text-underline-style:" + n.uval + ";"), n.sz && o.push("font-size:" + n.sz + "pt;"), n.outline && o.push("text-effect: outline;"), n.shadow && o.push("text-shadow: auto;"), i.push('<span style="' + o.join("") + '">'), n.b && (i.push("<b>"), s.push("</b>")), n.i && (i.push("<i>"), s.push("</i>")), n.strike && (i.push("<s>"), s.push("</s>"));
    var f = n.valign || "";
    return f == "superscript" || f == "super" ? f = "sup" : f == "subscript" && (f = "sub"), f != "" && (i.push("<" + f + ">"), s.push("</" + f + ">")), s.push("</span>"), n;
  }
  function a(n) {
    var i = [[], n.v, []];
    return n.v ? (n.s && t(n.s, i[0], i[2]), i[0].join("") + i[1].replace(r, "<br/>") + i[2].join("")) : "";
  }
  return function(i) {
    return i.map(a).join("");
  };
}(), Wp = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, Hp = /<(?:\w+:)?r>/, Vp = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function B0(e, r) {
  var t = r ? r.cellHTML : !0, a = {};
  return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (a.t = ze(Ze(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), a.r = Ze(e), t && (a.h = x0(a.t))) : (
    /*y = */
    e.match(Hp) && (a.r = Ze(e), a.t = ze(Ze((e.replace(Vp, "").match(Wp) || []).join("").replace(Ht, ""))), t && (a.h = zp($p(a.r))))
  ), a) : { t: "" };
}
var jp = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, Gp = /<(?:\w+:)?(?:si|sstItem)>/g, Xp = /<\/(?:\w+:)?(?:si|sstItem)>/;
function Yp(e, r) {
  var t = [], a = "";
  if (!e) return t;
  var n = e.match(jp);
  if (n) {
    a = n[2].replace(Gp, "").split(Xp);
    for (var i = 0; i != a.length; ++i) {
      var s = B0(a[i].trim(), r);
      s != null && (t[t.length] = s);
    }
    n = Te(n[1]), t.Count = n.count, t.Unique = n.uniqueCount;
  }
  return t;
}
var Kp = /^\s|\s$|[\t\n\r]/;
function al(e, r) {
  if (!r.bookSST) return "";
  var t = [yt];
  t[t.length] = le("sst", null, {
    xmlns: $a[0],
    count: e.Count,
    uniqueCount: e.Unique
  });
  for (var a = 0; a != e.length; ++a)
    if (e[a] != null) {
      var n = e[a], i = "<si>";
      n.r ? i += n.r : (i += "<t", n.t || (n.t = ""), n.t.match(Kp) && (i += ' xml:space="preserve"'), i += ">" + Je(n.t) + "</t>"), i += "</si>", t[t.length] = i;
    }
  return t.length > 2 && (t[t.length] = "</sst>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function Jp(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function Zp(e, r) {
  var t = [], a = !1;
  return ta(e, function(i, s, o) {
    switch (o) {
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
        if (s.T, !a || r.WTF) throw new Error("Unexpected record 0x" + o.toString(16));
    }
  }), t;
}
function qp(e, r) {
  return r || (r = Z(8)), r.write_shift(4, e.Count), r.write_shift(4, e.Unique), r;
}
var Qp = c1;
function em(e) {
  var r = Qt();
  te(r, 159, qp(e));
  for (var t = 0; t < e.length; ++t) te(r, 19, Qp(e[t]));
  return te(
    r,
    160
    /* BrtEndSst */
  ), r.end();
}
function nl(e) {
  for (var r = [], t = e.split(""), a = 0; a < t.length; ++a) r[a] = t[a].charCodeAt(0);
  return r;
}
function Jr(e, r) {
  var t = {};
  return t.Major = e.read_shift(2), t.Minor = e.read_shift(2), r >= 4 && (e.l += r - 4), t;
}
function tm(e) {
  var r = {};
  return r.id = e.read_shift(0, "lpp4"), r.R = Jr(e, 4), r.U = Jr(e, 4), r.W = Jr(e, 4), r;
}
function rm(e) {
  for (var r = e.read_shift(4), t = e.l + r - 4, a = {}, n = e.read_shift(4), i = []; n-- > 0; ) i.push({ t: e.read_shift(4), v: e.read_shift(0, "lpp4") });
  if (a.name = e.read_shift(0, "lpp4"), a.comps = i, e.l != t) throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + t);
  return a;
}
function am(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(rm(e));
  return r;
}
function nm(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(e.read_shift(0, "lpp4"));
  return r;
}
function im(e) {
  var r = {};
  return e.read_shift(4), e.l += 4, r.id = e.read_shift(0, "lpp4"), r.name = e.read_shift(0, "lpp4"), r.R = Jr(e, 4), r.U = Jr(e, 4), r.W = Jr(e, 4), r;
}
function sm(e) {
  var r = im(e);
  if (r.ename = e.read_shift(0, "8lpp4"), r.blksz = e.read_shift(4), r.cmode = e.read_shift(4), e.read_shift(4) != 4) throw new Error("Bad !Primary record");
  return r;
}
function il(e, r) {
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
function sl(e, r) {
  var t = {}, a = e.l + r;
  return e.l += 4, t.Salt = e.slice(e.l, e.l + 16), e.l += 16, t.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), t.VerifierHash = e.slice(e.l, a), e.l = a, t;
}
function om(e) {
  var r = Jr(e);
  switch (r.Minor) {
    case 2:
      return [r.Minor, fm(e)];
    case 3:
      return [r.Minor, cm()];
    case 4:
      return [r.Minor, lm(e)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + r.Minor);
}
function fm(e) {
  var r = e.read_shift(4);
  if ((r & 63) != 36) throw new Error("EncryptionInfo mismatch");
  var t = e.read_shift(4), a = il(e, t), n = sl(e, e.length - e.l);
  return { t: "Std", h: a, v: n };
}
function cm() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function lm(e) {
  var r = ["saltSize", "blockSize", "keyBits", "hashSize", "cipherAlgorithm", "cipherChaining", "hashAlgorithm", "saltValue"];
  e.l += 4;
  var t = e.read_shift(e.length - e.l, "utf8"), a = {};
  return t.replace(Ht, function(i) {
    var s = Te(i);
    switch (Ur(s[0])) {
      case "<?xml":
        break;
      case "<encryption":
      case "</encryption>":
        break;
      case "<keyData":
        r.forEach(function(o) {
          a[o] = s[o];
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
function um(e, r) {
  var t = {}, a = t.EncryptionVersionInfo = Jr(e, 4);
  if (r -= 4, a.Minor != 2) throw new Error("unrecognized minor version code: " + a.Minor);
  if (a.Major > 4 || a.Major < 2) throw new Error("unrecognized major version code: " + a.Major);
  t.Flags = e.read_shift(4), r -= 4;
  var n = e.read_shift(4);
  return r -= 4, t.EncryptionHeader = il(e, n), r -= n, t.EncryptionVerifier = sl(e, r), t;
}
function hm(e) {
  var r = {}, t = r.EncryptionVersionInfo = Jr(e, 4);
  if (t.Major != 1 || t.Minor != 1) throw "unrecognized version code " + t.Major + " : " + t.Minor;
  return r.Salt = e.read_shift(16), r.EncryptedVerifier = e.read_shift(16), r.EncryptedVerifierHash = e.read_shift(16), r;
}
function I0(e) {
  var r = 0, t, a = nl(e), n = a.length + 1, i, s, o, f, c;
  for (t = la(n), t[0] = a.length, i = 1; i != n; ++i) t[i] = a[i - 1];
  for (i = n - 1; i >= 0; --i)
    s = t[i], o = r & 16384 ? 1 : 0, f = r << 1 & 32767, c = o | f, r = c ^ s;
  return r ^ 52811;
}
var ol = /* @__PURE__ */ function() {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0], r = [57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287, 34041, 10252, 43370, 20163], t = [44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267, 50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885, 1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821, 43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791, 40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592, 63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697, 3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388, 60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251, 34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516, 33032, 4657, 9314, 18628], a = function(s) {
    return (s / 2 | s * 128) & 255;
  }, n = function(s, o) {
    return a(s ^ o);
  }, i = function(s) {
    for (var o = r[s.length - 1], f = 104, c = s.length - 1; c >= 0; --c)
      for (var l = s[c], u = 0; u != 7; ++u)
        l & 64 && (o ^= t[f]), l *= 2, --f;
    return o;
  };
  return function(s) {
    for (var o = nl(s), f = i(o), c = o.length, l = la(16), u = 0; u != 16; ++u) l[u] = 0;
    var h, d, m;
    for ((c & 1) === 1 && (h = f >> 8, l[c] = n(e[0], h), --c, h = f & 255, d = o[o.length - 1], l[c] = n(d, h)); c > 0; )
      --c, h = f >> 8, l[c] = n(o[c], h), --c, h = f & 255, l[c] = n(o[c], h);
    for (c = 15, m = 15 - o.length; m > 0; )
      h = f >> 8, l[c] = n(e[m], h), --c, --m, h = f & 255, l[c] = n(o[c], h), --c, --m;
    return l;
  };
}(), dm = function(e, r, t, a, n) {
  n || (n = r), a || (a = ol(e));
  var i, s;
  for (i = 0; i != r.length; ++i)
    s = r[i], s ^= a[t], s = (s >> 5 | s << 3) & 255, n[i] = s, ++t;
  return [n, t, a];
}, pm = function(e) {
  var r = 0, t = ol(e);
  return function(a) {
    var n = dm("", a, r, t);
    return r = n[1], n[0];
  };
};
function mm(e, r, t, a) {
  var n = { key: St(e), verificationBytes: St(e) };
  return t.password && (n.verifier = I0(t.password)), a.valid = n.verificationBytes === n.verifier, a.valid && (a.insitu = pm(t.password)), n;
}
function xm(e, r, t) {
  var a = t || {};
  return a.Info = e.read_shift(2), e.l -= 2, a.Info === 1 ? a.Data = hm(e) : a.Data = um(e, r), a;
}
function gm(e, r, t) {
  var a = { Type: t.biff >= 8 ? e.read_shift(2) : 0 };
  return a.Type ? xm(e, r - 2, a) : mm(e, t.biff >= 8 ? r : r - 2, t, a), a;
}
var fl = /* @__PURE__ */ function() {
  function e(n, i) {
    switch (i.type) {
      case "base64":
        return r(fr(n), i);
      case "binary":
        return r(n, i);
      case "buffer":
        return r(Oe && Buffer.isBuffer(n) ? n.toString("binary") : xa(n), i);
      case "array":
        return r(Da(n), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function r(n, i) {
    var s = i || {}, o = s.dense ? [] : {}, f = n.match(/\\trowd.*?\\row\b/g);
    if (!f.length) throw new Error("RTF missing table");
    var c = { s: { c: 0, r: 0 }, e: { c: 0, r: f.length - 1 } };
    return f.forEach(function(l, u) {
      Array.isArray(o) && (o[u] = []);
      for (var h = /\\\w+\b/g, d = 0, m, p = -1; m = h.exec(l); ) {
        switch (m[0]) {
          case "\\cell":
            var x = l.slice(d, h.lastIndex - m[0].length);
            if (x[0] == " " && (x = x.slice(1)), ++p, x.length) {
              var v = { v: x, t: "s" };
              Array.isArray(o) ? o[u][p] = v : o[Ee({ r: u, c: p })] = v;
            }
            break;
        }
        d = h.lastIndex;
      }
      p > c.e.c && (c.e.c = p);
    }), o["!ref"] = Ce(c), o;
  }
  function t(n, i) {
    return ga(e(n, i), i);
  }
  function a(n) {
    for (var i = ["{\\rtf1\\ansi"], s = We(n["!ref"]), o, f = Array.isArray(n), c = s.s.r; c <= s.e.r; ++c) {
      i.push("\\trowd\\trautofit1");
      for (var l = s.s.c; l <= s.e.c; ++l) i.push("\\cellx" + (l + 1));
      for (i.push("\\pard\\intbl"), l = s.s.c; l <= s.e.c; ++l) {
        var u = Ee({ r: c, c: l });
        o = f ? (n[c] || [])[l] : n[u], !(!o || o.v == null && (!o.f || o.F)) && (i.push(" " + (o.w || (qr(o), o.w))), i.push("\\cell"));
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
function vm(e) {
  var r = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [parseInt(r.slice(0, 2), 16), parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16)];
}
function ri(e) {
  for (var r = 0, t = 1; r != 3; ++r) t = t * 256 + (e[r] > 255 ? 255 : e[r] < 0 ? 0 : e[r]);
  return t.toString(16).toUpperCase().slice(1);
}
function wm(e) {
  var r = e[0] / 255, t = e[1] / 255, a = e[2] / 255, n = Math.max(r, t, a), i = Math.min(r, t, a), s = n - i;
  if (s === 0) return [0, 0, r];
  var o = 0, f = 0, c = n + i;
  switch (f = s / (c > 1 ? 2 - c : c), n) {
    case r:
      o = ((t - a) / s + 6) % 6;
      break;
    case t:
      o = (a - r) / s + 2;
      break;
    case a:
      o = (r - t) / s + 4;
      break;
  }
  return [o / 6, f, c / 2];
}
function ym(e) {
  var r = e[0], t = e[1], a = e[2], n = t * 2 * (a < 0.5 ? a : 1 - a), i = a - n / 2, s = [i, i, i], o = 6 * r, f;
  if (t !== 0) switch (o | 0) {
    case 0:
    case 6:
      f = n * o, s[0] += n, s[1] += f;
      break;
    case 1:
      f = n * (2 - o), s[0] += f, s[1] += n;
      break;
    case 2:
      f = n * (o - 2), s[1] += n, s[2] += f;
      break;
    case 3:
      f = n * (4 - o), s[1] += f, s[2] += n;
      break;
    case 4:
      f = n * (o - 4), s[2] += n, s[0] += f;
      break;
    case 5:
      f = n * (6 - o), s[2] += f, s[0] += n;
      break;
  }
  for (var c = 0; c != 3; ++c) s[c] = Math.round(s[c] * 255);
  return s;
}
function Ki(e, r) {
  if (r === 0) return e;
  var t = wm(vm(e));
  return r < 0 ? t[2] = t[2] * (1 + r) : t[2] = 1 - (1 - t[2]) * (1 - r), ri(ym(t));
}
var cl = 6, _m = 15, km = 1, Mt = cl;
function ai(e) {
  return Math.floor((e + Math.round(128 / Mt) / 256) * Mt);
}
function ni(e) {
  return Math.floor((e - 5) / Mt * 100 + 0.5) / 100;
}
function Ji(e) {
  return Math.round((e * Mt + 5) / Mt * 256) / 256;
}
function Es(e) {
  return Ji(ni(ai(e)));
}
function O0(e) {
  var r = Math.abs(e - Es(e)), t = Mt;
  if (r > 5e-3) for (Mt = km; Mt < _m; ++Mt) Math.abs(e - Es(e)) <= r && (r = Math.abs(e - Es(e)), t = Mt);
  Mt = t;
}
function ua(e) {
  e.width ? (e.wpx = ai(e.width), e.wch = ni(e.wpx), e.MDW = Mt) : e.wpx ? (e.wch = ni(e.wpx), e.width = Ji(e.wch), e.MDW = Mt) : typeof e.wch == "number" && (e.width = Ji(e.wch), e.wpx = ai(e.width), e.MDW = Mt), e.customWidth && delete e.customWidth;
}
var Sm = 96, ll = Sm;
function ii(e) {
  return e * 96 / ll;
}
function pn(e) {
  return e * ll / 96;
}
var Em = {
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
function Tm(e, r, t, a) {
  r.Borders = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var o = Te(s);
    switch (Ur(o[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        n = /*::(*/
        {}, o.diagonalUp && (n.diagonalUp = tt(o.diagonalUp)), o.diagonalDown && (n.diagonalDown = tt(o.diagonalDown)), r.Borders.push(n);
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
          throw new Error("unrecognized " + o[0] + " in borders");
    }
  });
}
function Fm(e, r, t, a) {
  r.Fills = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var o = Te(s);
    switch (Ur(o[0])) {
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
        o.patternType && (n.patternType = o.patternType);
        break;
      case "<patternFill/>":
      case "</patternFill>":
        break;
      case "<bgColor":
        n.bgColor || (n.bgColor = {}), o.indexed && (n.bgColor.indexed = parseInt(o.indexed, 10)), o.theme && (n.bgColor.theme = parseInt(o.theme, 10)), o.tint && (n.bgColor.tint = parseFloat(o.tint)), o.rgb && (n.bgColor.rgb = o.rgb.slice(-6));
        break;
      case "<bgColor/>":
      case "</bgColor>":
        break;
      case "<fgColor":
        n.fgColor || (n.fgColor = {}), o.theme && (n.fgColor.theme = parseInt(o.theme, 10)), o.tint && (n.fgColor.tint = parseFloat(o.tint)), o.rgb != null && (n.fgColor.rgb = o.rgb.slice(-6));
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
          throw new Error("unrecognized " + o[0] + " in fills");
    }
  });
}
function bm(e, r, t, a) {
  r.Fonts = [];
  var n = {}, i = !1;
  (e[0].match(Ht) || []).forEach(function(s) {
    var o = Te(s);
    switch (Ur(o[0])) {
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
        o.val && (n.name = Ze(o.val));
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        n.bold = o.val ? tt(o.val) : 1;
        break;
      case "<b/>":
        n.bold = 1;
        break;
      case "<i":
        n.italic = o.val ? tt(o.val) : 1;
        break;
      case "<i/>":
        n.italic = 1;
        break;
      case "<u":
        switch (o.val) {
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
        n.strike = o.val ? tt(o.val) : 1;
        break;
      case "<strike/>":
        n.strike = 1;
        break;
      case "<outline":
        n.outline = o.val ? tt(o.val) : 1;
        break;
      case "<outline/>":
        n.outline = 1;
        break;
      case "<shadow":
        n.shadow = o.val ? tt(o.val) : 1;
        break;
      case "<shadow/>":
        n.shadow = 1;
        break;
      case "<condense":
        n.condense = o.val ? tt(o.val) : 1;
        break;
      case "<condense/>":
        n.condense = 1;
        break;
      case "<extend":
        n.extend = o.val ? tt(o.val) : 1;
        break;
      case "<extend/>":
        n.extend = 1;
        break;
      case "<sz":
        o.val && (n.sz = +o.val);
        break;
      case "<sz/>":
      case "</sz>":
        break;
      case "<vertAlign":
        o.val && (n.vertAlign = o.val);
        break;
      case "<vertAlign/>":
      case "</vertAlign>":
        break;
      case "<family":
        o.val && (n.family = parseInt(o.val, 10));
        break;
      case "<family/>":
      case "</family>":
        break;
      case "<scheme":
        o.val && (n.scheme = o.val);
        break;
      case "<scheme/>":
      case "</scheme>":
        break;
      case "<charset":
        if (o.val == "1") break;
        o.codepage = s0[parseInt(o.val, 10)];
        break;
      case "<color":
        if (n.color || (n.color = {}), o.auto && (n.color.auto = tt(o.auto)), o.rgb) n.color.rgb = o.rgb.slice(-6);
        else if (o.indexed) {
          n.color.index = parseInt(o.indexed, 10);
          var f = Aa[n.color.index];
          n.color.index == 81 && (f = Aa[1]), f || (f = Aa[1]), n.color.rgb = f[0].toString(16) + f[1].toString(16) + f[2].toString(16);
        } else o.theme && (n.color.theme = parseInt(o.theme, 10), o.tint && (n.color.tint = parseFloat(o.tint)), o.theme && t.themeElements && t.themeElements.clrScheme && (n.color.rgb = Ki(t.themeElements.clrScheme[n.color.theme].rgb, n.color.tint || 0)));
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
          throw new Error("unrecognized " + o[0] + " in fonts");
    }
  });
}
function Am(e, r, t) {
  r.NumberFmt = [];
  for (var a = dt(Se), n = 0; n < a.length; ++n) r.NumberFmt[a[n]] = Se[a[n]];
  var i = e[0].match(Ht);
  if (i)
    for (n = 0; n < i.length; ++n) {
      var s = Te(i[n]);
      switch (Ur(s[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var o = ze(Ze(s.formatCode)), f = parseInt(s.numFmtId, 10);
            if (r.NumberFmt[f] = o, f > 0) {
              if (f > 392) {
                for (f = 392; f > 60 && r.NumberFmt[f] != null; --f) ;
                r.NumberFmt[f] = o;
              }
              Kr(o, f);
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
function Cm(e) {
  var r = ["<numFmts>"];
  return [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(t) {
    for (var a = t[0]; a <= t[1]; ++a) e[a] != null && (r[r.length] = le("numFmt", null, { numFmtId: a, formatCode: Je(e[a]) }));
  }), r.length === 1 ? "" : (r[r.length] = "</numFmts>", r[0] = le("numFmts", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var Ii = ["numFmtId", "fillId", "fontId", "borderId", "xfId"], Oi = ["applyAlignment", "applyBorder", "applyFill", "applyFont", "applyNumberFormat", "applyProtection", "pivotButton", "quotePrefix"];
function Bm(e, r, t) {
  r.CellXf = [];
  var a, n = !1;
  (e[0].match(Ht) || []).forEach(function(i) {
    var s = Te(i), o = 0;
    switch (Ur(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        for (a = s, delete a[0], o = 0; o < Ii.length; ++o) a[Ii[o]] && (a[Ii[o]] = parseInt(a[Ii[o]], 10));
        for (o = 0; o < Oi.length; ++o) a[Oi[o]] && (a[Oi[o]] = tt(a[Oi[o]]));
        if (r.NumberFmt && a.numFmtId > 392) {
          for (o = 392; o > 60; --o) if (r.NumberFmt[a.numFmtId] == r.NumberFmt[o]) {
            a.numFmtId = o;
            break;
          }
        }
        r.CellXf.push(a);
        break;
      case "</xf>":
        break;
      case "<alignment":
      case "<alignment/>":
        var f = {};
        s.vertical && (f.vertical = s.vertical), s.horizontal && (f.horizontal = s.horizontal), s.textRotation != null && (f.textRotation = s.textRotation), s.indent && (f.indent = s.indent), s.wrapText && (f.wrapText = tt(s.wrapText)), a.alignment = f;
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
function Im(e) {
  var r = [];
  return r[r.length] = le("cellXfs", null), e.forEach(function(t) {
    r[r.length] = le("xf", null, t);
  }), r[r.length] = "</cellXfs>", r.length === 2 ? "" : (r[0] = le("cellXfs", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var Om = /* @__PURE__ */ function() {
  var r = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, t = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, a = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, n = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function(o, f, c) {
    var l = {};
    if (!o) return l;
    o = o.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
    var u;
    return (u = o.match(r)) && Am(u, l, c), (u = o.match(n)) && bm(u, l, f, c), (u = o.match(a)) && Fm(u, l, f, c), (u = o.match(i)) && Tm(u, l, f, c), (u = o.match(t)) && Bm(u, l, c), l;
  };
}();
function ul(e, r) {
  var t = [yt, le("styleSheet", null, {
    xmlns: $a[0],
    "xmlns:vt": Tt.vt
  })], a;
  return e.SSF && (a = Cm(e.SSF)) != null && (t[t.length] = a), t[t.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', t[t.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', t[t.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', t[t.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (a = Im(r.cellXfs)) && (t[t.length] = a), t[t.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', t[t.length] = '<dxfs count="0"/>', t[t.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', t.length > 2 && (t[t.length] = "</styleSheet>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function Nm(e, r) {
  var t = e.read_shift(2), a = zt(e);
  return [t, a];
}
function Dm(e, r, t) {
  t || (t = Z(6 + 4 * r.length)), t.write_shift(2, e), Ct(r, t);
  var a = t.length > t.l ? t.slice(0, t.l) : t;
  return t.l == null && (t.l = t.length), a;
}
function Pm(e, r, t) {
  var a = {};
  a.sz = e.read_shift(2) / 20;
  var n = x1(e);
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
  var o = e.read_shift(1);
  o > 0 && (a.family = o);
  var f = e.read_shift(1);
  switch (f > 0 && (a.charset = f), e.l++, a.color = m1(e), e.read_shift(1)) {
    case 1:
      a.scheme = "major";
      break;
    case 2:
      a.scheme = "minor";
      break;
  }
  return a.name = zt(e), a;
}
function Rm(e, r) {
  r || (r = Z(25 + 4 * 32)), r.write_shift(2, e.sz * 20), g1(e, r), r.write_shift(2, e.bold ? 700 : 400);
  var t = 0;
  e.vertAlign == "superscript" ? t = 1 : e.vertAlign == "subscript" && (t = 2), r.write_shift(2, t), r.write_shift(1, e.underline || 0), r.write_shift(1, e.family || 0), r.write_shift(1, e.charset || 0), r.write_shift(1, 0), Gi(e.color, r);
  var a = 0;
  return a = 2, r.write_shift(1, a), Ct(e.name, r), r.length > r.l ? r.slice(0, r.l) : r;
}
var Lm = [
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
], Ts, Mm = Wt;
function Qo(e, r) {
  r || (r = Z(4 * 3 + 8 * 7 + 16 * 1)), Ts || (Ts = ns(Lm));
  var t = Ts[e.patternType];
  t == null && (t = 40), r.write_shift(4, t);
  var a = 0;
  if (t != 40)
    for (Gi({ auto: 1 }, r), Gi({ auto: 1 }, r); a < 12; ++a) r.write_shift(4, 0);
  else {
    for (; a < 4; ++a) r.write_shift(4, 0);
    for (; a < 12; ++a) r.write_shift(4, 0);
  }
  return r.length > r.l ? r.slice(0, r.l) : r;
}
function Um(e, r) {
  var t = e.l + r, a = e.read_shift(2), n = e.read_shift(2);
  return e.l = t, { ixfe: a, numFmtId: n };
}
function hl(e, r, t) {
  t || (t = Z(16)), t.write_shift(2, r || 0), t.write_shift(2, e.numFmtId || 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
  var a = 0;
  return t.write_shift(1, a), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(1, 0), t;
}
function In(e, r) {
  return r || (r = Z(10)), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var $m = Wt;
function zm(e, r) {
  return r || (r = Z(51)), r.write_shift(1, 0), In(null, r), In(null, r), In(null, r), In(null, r), In(null, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function Wm(e, r) {
  return r || (r = Z(12 + 4 * 10)), r.write_shift(4, e.xfId), r.write_shift(2, 1), r.write_shift(1, 0), r.write_shift(1, 0), ji(e.name || "", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function Hm(e, r, t) {
  var a = Z(2052);
  return a.write_shift(4, e), ji(r, a), ji(t, a), a.length > a.l ? a.slice(0, a.l) : a;
}
function Vm(e, r, t) {
  var a = {};
  a.NumberFmt = [];
  for (var n in Se) a.NumberFmt[n] = Se[n];
  a.CellXf = [], a.Fonts = [];
  var i = [], s = !1;
  return ta(e, function(f, c, l) {
    switch (l) {
      case 44:
        a.NumberFmt[f[0]] = f[1], Kr(f[1], f[0]);
        break;
      case 43:
        a.Fonts.push(f), f.color.theme != null && r && r.themeElements && r.themeElements.clrScheme && (f.color.rgb = Ki(r.themeElements.clrScheme[f.color.theme].rgb, f.color.tint || 0));
        break;
      case 1025:
        break;
      case 45:
        break;
      case 46:
        break;
      case 47:
        i[i.length - 1] == 617 && a.CellXf.push(f);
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
function jm(e, r) {
  if (r) {
    var t = 0;
    [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && ++t;
    }), t != 0 && (te(e, 615, Or(t)), [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && te(e, 44, Dm(n, r[n]));
    }), te(
      e,
      616
      /* BrtEndFmts */
    ));
  }
}
function Gm(e) {
  var r = 1;
  te(e, 611, Or(r)), te(e, 43, Rm({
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
function Xm(e) {
  var r = 2;
  te(e, 603, Or(r)), te(e, 45, Qo({ patternType: "none" })), te(e, 45, Qo({ patternType: "gray125" })), te(
    e,
    604
    /* BrtEndFills */
  );
}
function Ym(e) {
  var r = 1;
  te(e, 613, Or(r)), te(e, 46, zm()), te(
    e,
    614
    /* BrtEndBorders */
  );
}
function Km(e) {
  var r = 1;
  te(e, 626, Or(r)), te(e, 47, hl({
    numFmtId: 0
  }, 65535)), te(
    e,
    627
    /* BrtEndCellStyleXFs */
  );
}
function Jm(e, r) {
  te(e, 617, Or(r.length)), r.forEach(function(t) {
    te(e, 47, hl(t, 0));
  }), te(
    e,
    618
    /* BrtEndCellXFs */
  );
}
function Zm(e) {
  var r = 1;
  te(e, 619, Or(r)), te(e, 48, Wm({
    xfId: 0,
    name: "Normal"
  })), te(
    e,
    620
    /* BrtEndStyles */
  );
}
function qm(e) {
  var r = 0;
  te(e, 505, Or(r)), te(
    e,
    506
    /* BrtEndDXFs */
  );
}
function Qm(e) {
  var r = 0;
  te(e, 508, Hm(r, "TableStyleMedium9", "PivotStyleMedium4")), te(
    e,
    509
    /* BrtEndTableStyles */
  );
}
function ex(e, r) {
  var t = Qt();
  return te(
    t,
    278
    /* BrtBeginStyleSheet */
  ), jm(t, e.SSF), Gm(t), Xm(t), Ym(t), Km(t), Jm(t, r.cellXfs), Zm(t), qm(t), Qm(t), te(
    t,
    279
    /* BrtEndStyleSheet */
  ), t.end();
}
var tx = [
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
function rx(e, r, t) {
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
        i[0].charAt(1) === "/" ? (r.themeElements.clrScheme[tx.indexOf(i[0])] = a, a = {}) : a.name = i[0].slice(3, i[0].length - 1);
        break;
      default:
        if (t && t.WTF) throw new Error("Unrecognized " + i[0] + " in clrScheme");
    }
  });
}
function ax() {
}
function nx() {
}
var ix = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, sx = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, ox = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function fx(e, r, t) {
  r.themeElements = {};
  var a;
  [
    /* clrScheme CT_ColorScheme */
    ["clrScheme", ix, rx],
    /* fontScheme CT_FontScheme */
    ["fontScheme", sx, ax],
    /* fmtScheme CT_StyleMatrix */
    ["fmtScheme", ox, nx]
  ].forEach(function(n) {
    if (!(a = e.match(n[1]))) throw new Error(n[0] + " not found in themeElements");
    n[2](a, r, t);
  });
}
var cx = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function dl(e, r) {
  (!e || e.length === 0) && (e = N0());
  var t, a = {};
  if (!(t = e.match(cx))) throw new Error("themeElements not found in theme");
  return fx(t[0], a, r), a.raw = e, a;
}
function N0(e, r) {
  if (r && r.themeXLSX) return r.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var t = [yt];
  return t[t.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', t[t.length] = "<a:themeElements>", t[t.length] = '<a:clrScheme name="Office">', t[t.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', t[t.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', t[t.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', t[t.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', t[t.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', t[t.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', t[t.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', t[t.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', t[t.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', t[t.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', t[t.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', t[t.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', t[t.length] = "</a:clrScheme>", t[t.length] = '<a:fontScheme name="Office">', t[t.length] = "<a:majorFont>", t[t.length] = '<a:latin typeface="Cambria"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:majorFont>", t[t.length] = "<a:minorFont>", t[t.length] = '<a:latin typeface="Calibri"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Arial"/>', t[t.length] = '<a:font script="Hebr" typeface="Arial"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Arial"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:minorFont>", t[t.length] = "</a:fontScheme>", t[t.length] = '<a:fmtScheme name="Office">', t[t.length] = "<a:fillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="1"/>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="0"/>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:fillStyleLst>", t[t.length] = "<a:lnStyleLst>", t[t.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = "</a:lnStyleLst>", t[t.length] = "<a:effectStyleLst>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', t[t.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', t[t.length] = "</a:effectStyle>", t[t.length] = "</a:effectStyleLst>", t[t.length] = "<a:bgFillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:bgFillStyleLst>", t[t.length] = "</a:fmtScheme>", t[t.length] = "</a:themeElements>", t[t.length] = "<a:objectDefaults>", t[t.length] = "<a:spDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', t[t.length] = "</a:spDef>", t[t.length] = "<a:lnDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', t[t.length] = "</a:lnDef>", t[t.length] = "</a:objectDefaults>", t[t.length] = "<a:extraClrSchemeLst/>", t[t.length] = "</a:theme>", t.join("");
}
function lx(e, r, t) {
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
      s = ic(i, { type: "array" });
    } catch {
      return;
    }
    var o = sr(s, "theme/theme/theme1.xml", !0);
    if (o)
      return dl(o, t);
  }
}
function ux(e) {
  return e.read_shift(4);
}
function hx(e) {
  var r = {};
  switch (r.xclrType = e.read_shift(2), r.nTintShade = e.read_shift(2), r.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      r.xclrValue = dx(e, 4);
      break;
    case 2:
      r.xclrValue = Gc(e);
      break;
    case 3:
      r.xclrValue = ux(e);
      break;
    case 4:
      e.l += 4;
      break;
  }
  return e.l += 8, r;
}
function dx(e, r) {
  return Wt(e, r);
}
function px(e, r) {
  return Wt(e, r);
}
function mx(e) {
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
      a[1] = hx(e);
      break;
    case 6:
      a[1] = px(e, t);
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
function xx(e, r) {
  var t = e.l + r;
  e.l += 2;
  var a = e.read_shift(2);
  e.l += 2;
  for (var n = e.read_shift(2), i = []; n-- > 0; ) i.push(mx(e, t - e.l));
  return { ixfe: a, ext: i };
}
function gx(e, r) {
  r.forEach(function(t) {
    switch (t[0]) {
    }
  });
}
function vx(e, r) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: zt(e)
  };
}
function wx(e) {
  var r = Z(12 + 2 * e.name.length);
  return r.write_shift(4, e.flags), r.write_shift(4, e.version), Ct(e.name, r), r.slice(0, r.l);
}
function yx(e) {
  for (var r = [], t = e.read_shift(4); t-- > 0; )
    r.push([e.read_shift(4), e.read_shift(4)]);
  return r;
}
function _x(e) {
  var r = Z(4 + 8 * e.length);
  r.write_shift(4, e.length);
  for (var t = 0; t < e.length; ++t)
    r.write_shift(4, e[t][0]), r.write_shift(4, e[t][1]);
  return r;
}
function kx(e, r) {
  var t = Z(8 + 2 * r.length);
  return t.write_shift(4, e), Ct(r, t), t.slice(0, t.l);
}
function Sx(e) {
  return e.l += 4, e.read_shift(4) != 0;
}
function Ex(e, r) {
  var t = Z(8);
  return t.write_shift(4, e), t.write_shift(4, 1), t;
}
function Tx(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] }, n = t || {}, i = [], s = !1, o = 2;
  return ta(e, function(f, c, l) {
    switch (l) {
      case 335:
        a.Types.push({ name: f.name });
        break;
      case 51:
        f.forEach(function(u) {
          o == 1 ? a.Cell.push({ type: a.Types[u[0] - 1].name, index: u[1] }) : o == 0 && a.Value.push({ type: a.Types[u[0] - 1].name, index: u[1] });
        });
        break;
      case 337:
        o = f ? 1 : 0;
        break;
      case 338:
        o = 2;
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
function Fx() {
  var e = Qt();
  return te(e, 332), te(e, 334, Or(1)), te(e, 335, wx({
    name: "XLDAPR",
    version: 12e4,
    flags: 3496657072
  })), te(e, 336), te(e, 339, kx(1, "XLDAPR")), te(e, 52), te(e, 35, Or(514)), te(e, 4096, Or(0)), te(e, 4097, yr(1)), te(e, 36), te(e, 53), te(e, 340), te(e, 337, Ex(1)), te(e, 51, _x([[1, 0]])), te(e, 338), te(e, 333), e.end();
}
function bx(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] };
  if (!e)
    return a;
  var n = !1, i = 2, s;
  return e.replace(Ht, function(o) {
    var f = Te(o);
    switch (Ur(f[0])) {
      case "<?xml":
        break;
      case "<metadata":
      case "</metadata>":
        break;
      case "<metadataTypes":
      case "</metadataTypes>":
        break;
      case "<metadataType":
        a.Types.push({ name: f.name });
        break;
      case "</metadataType>":
        break;
      case "<futureMetadata":
        for (var c = 0; c < a.Types.length; ++c)
          a.Types[c].name == f.name && (s = a.Types[c]);
        break;
      case "</futureMetadata>":
        break;
      case "<bk>":
        break;
      case "</bk>":
        break;
      case "<rc":
        i == 1 ? a.Cell.push({ type: a.Types[f.t - 1].name, index: +f.v }) : i == 0 && a.Value.push({ type: a.Types[f.t - 1].name, index: +f.v });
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
        s.offsets || (s.offsets = []), s.offsets.push(+f.i);
        break;
      default:
        if (!n && t.WTF)
          throw new Error("unrecognized " + f[0] + " in metadata");
    }
    return o;
  }), a;
}
function pl() {
  var e = [yt];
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
function Ax(e) {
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
function Cx(e) {
  var r = {};
  r.i = e.read_shift(4);
  var t = {};
  t.r = e.read_shift(4), t.c = e.read_shift(4), r.r = Ee(t);
  var a = e.read_shift(1);
  return a & 2 && (r.l = "1"), a & 8 && (r.a = "1"), r;
}
function Bx(e, r, t) {
  var a = [];
  return ta(e, function(i, s, o) {
    switch (o) {
      case 63:
        a.push(i);
        break;
      default:
        if (!s.T) throw new Error("Unexpected record 0x" + o.toString(16));
    }
  }), a;
}
function Ix(e, r, t, a) {
  if (!e) return e;
  var n = a || {}, i = !1;
  ta(e, function(o, f, c) {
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
        if (!f.T) {
          if (!i || n.WTF) throw new Error("Unexpected record 0x" + c.toString(16));
        }
    }
  }, n);
}
function Ox(e, r) {
  if (!e) return "??";
  var t = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return r["!id"][t].Target;
}
var rn = 1024;
function ml(e, r) {
  for (var t = [21600, 21600], a = ["m0,0l0", t[1], t[0], t[1], t[0], "0xe"].join(","), n = [
    le("xml", null, { "xmlns:v": ar.v, "xmlns:o": ar.o, "xmlns:x": ar.x, "xmlns:mv": ar.mv }).replace(/\/>/, ">"),
    le("o:shapelayout", le("o:idmap", null, { "v:ext": "edit", data: e }), { "v:ext": "edit" }),
    le("v:shapetype", [
      le("v:stroke", null, { joinstyle: "miter" }),
      le("v:path", null, { gradientshapeok: "t", "o:connecttype": "rect" })
    ].join(""), { id: "_x0000_t202", "o:spt": 202, coordsize: t.join(","), path: a })
  ]; rn < e * 1e3; ) rn += 1e3;
  return r.forEach(function(i) {
    var s = lt(i[0]), o = (
      /*::(*/
      { color2: "#BEFF82", type: "gradient" }
    );
    o.type == "gradient" && (o.angle = "-180");
    var f = o.type == "gradient" ? le("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" }) : null, c = le("v:fill", f, o), l = { on: "t", obscured: "t" };
    ++rn, n = n.concat([
      "<v:shape" + Qn({
        id: "_x0000_s" + rn,
        type: "#_x0000_t202",
        style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (i[1].hidden ? ";visibility:hidden" : ""),
        fillcolor: "#ECFAD4",
        strokecolor: "#edeaa1"
      }) + ">",
      c,
      le("v:shadow", null, l),
      le("v:path", null, { "o:connecttype": "none" }),
      '<v:textbox><div style="text-align:left"></div></v:textbox>',
      '<x:ClientData ObjectType="Note">',
      "<x:MoveWithCells/>",
      "<x:SizeWithCells/>",
      /* Part 4 19.4.2.3 Anchor (Anchor) */
      Ot("x:Anchor", [s.c + 1, 0, s.r + 1, 0, s.c + 3, 20, s.r + 5, 20].join(",")),
      Ot("x:AutoFill", "False"),
      Ot("x:Row", String(s.r)),
      Ot("x:Column", String(s.c)),
      i[1].hidden ? "" : "<x:Visible/>",
      "</x:ClientData>",
      "</v:shape>"
    ]);
  }), n.push("</xml>"), n.join("");
}
function ef(e, r, t, a) {
  var n = Array.isArray(e), i;
  r.forEach(function(s) {
    var o = lt(s.ref);
    if (n ? (e[o.r] || (e[o.r] = []), i = e[o.r][o.c]) : i = e[s.ref], !i) {
      i = { t: "z" }, n ? e[o.r][o.c] = i : e[s.ref] = i;
      var f = We(e["!ref"] || "BDWGO1000001:A1");
      f.s.r > o.r && (f.s.r = o.r), f.e.r < o.r && (f.e.r = o.r), f.s.c > o.c && (f.s.c = o.c), f.e.c < o.c && (f.e.c = o.c);
      var c = Ce(f);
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
function Nx(e, r) {
  if (e.match(/<(?:\w+:)?comments *\/>/)) return [];
  var t = [], a = [], n = e.match(/<(?:\w+:)?authors>([\s\S]*)<\/(?:\w+:)?authors>/);
  n && n[1] && n[1].split(/<\/\w*:?author>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var o = s.match(/<(?:\w+:)?author[^>]*>(.*)/);
      o && t.push(o[1]);
    }
  });
  var i = e.match(/<(?:\w+:)?commentList>([\s\S]*)<\/(?:\w+:)?commentList>/);
  return i && i[1] && i[1].split(/<\/\w*:?comment>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var o = s.match(/<(?:\w+:)?comment[^>]*>/);
      if (o) {
        var f = Te(o[0]), c = { author: f.authorId && t[f.authorId] || "sheetjsghost", ref: f.ref, guid: f.guid }, l = lt(f.ref);
        if (!(r.sheetRows && r.sheetRows <= l.r)) {
          var u = s.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), h = !!u && !!u[1] && B0(u[1]) || { r: "", t: "", h: "" };
          c.r = h.r, h.r == "<t></t>" && (h.t = h.h = ""), c.t = (h.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), r.cellHTML && (c.h = h.h), a.push(c);
        }
      }
    }
  }), a;
}
function xl(e) {
  var r = [yt, le("comments", null, { xmlns: $a[0] })], t = [];
  return r.push("<authors>"), e.forEach(function(a) {
    a[1].forEach(function(n) {
      var i = Je(n.a);
      t.indexOf(i) == -1 && (t.push(i), r.push("<author>" + i + "</author>")), n.T && n.ID && t.indexOf("tc=" + n.ID) == -1 && (t.push("tc=" + n.ID), r.push("<author>tc=" + n.ID + "</author>"));
    });
  }), t.length == 0 && (t.push("SheetJ5"), r.push("<author>SheetJ5</author>")), r.push("</authors>"), r.push("<commentList>"), e.forEach(function(a) {
    var n = 0, i = [];
    if (a[1][0] && a[1][0].T && a[1][0].ID ? n = t.indexOf("tc=" + a[1][0].ID) : a[1].forEach(function(f) {
      f.a && (n = t.indexOf(Je(f.a))), i.push(f.t || "");
    }), r.push('<comment ref="' + a[0] + '" authorId="' + n + '"><text>'), i.length <= 1) r.push(Ot("t", Je(i[0] || "")));
    else {
      for (var s = `Comment:
    ` + i[0] + `
`, o = 1; o < i.length; ++o) s += `Reply:
    ` + i[o] + `
`;
      r.push(Ot("t", Je(s)));
    }
    r.push("</text></comment>");
  }), r.push("</commentList>"), r.length > 2 && (r[r.length] = "</comments>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function Dx(e, r) {
  var t = [], a = !1, n = {}, i = 0;
  return e.replace(Ht, function(o, f) {
    var c = Te(o);
    switch (Ur(c[0])) {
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
        i = f + o.length;
        break;
      case "</text>":
        n.t = e.slice(i, f).replace(/\r\n/g, `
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
    return o;
  }), t;
}
function Px(e, r, t) {
  var a = [yt, le("ThreadedComments", null, { xmlns: Tt.TCMNT }).replace(/[\/]>/, ">")];
  return e.forEach(function(n) {
    var i = "";
    (n[1] || []).forEach(function(s, o) {
      if (!s.T) {
        delete s.ID;
        return;
      }
      s.a && r.indexOf(s.a) == -1 && r.push(s.a);
      var f = {
        ref: n[0],
        id: "{54EE7951-7262-4200-6969-" + ("000000000000" + t.tcid++).slice(-12) + "}"
      };
      o == 0 ? i = f.id : f.parentId = i, s.ID = f.id, s.a && (f.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + r.indexOf(s.a)).slice(-12) + "}"), a.push(le("threadedComment", Ot("text", s.t || ""), f));
    });
  }), a.push("</ThreadedComments>"), a.join("");
}
function Rx(e, r) {
  var t = [], a = !1;
  return e.replace(Ht, function(i) {
    var s = Te(i);
    switch (Ur(s[0])) {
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
function Lx(e) {
  var r = [yt, le("personList", null, {
    xmlns: Tt.TCMNT,
    "xmlns:x": $a[0]
  }).replace(/[\/]>/, ">")];
  return e.forEach(function(t, a) {
    r.push(le("person", null, {
      displayName: t,
      id: "{54EE7950-7262-4200-6969-" + ("000000000000" + a).slice(-12) + "}",
      userId: t,
      providerId: "None"
    }));
  }), r.push("</personList>"), r.join("");
}
function Mx(e) {
  var r = {};
  r.iauthor = e.read_shift(4);
  var t = Va(e);
  return r.rfx = t.s, r.ref = Ee(t.s), e.l += 16, r;
}
function Ux(e, r) {
  return r == null && (r = Z(36)), r.write_shift(4, e[1].iauthor), yn(e[0], r), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var $x = zt;
function zx(e) {
  return Ct(e.slice(0, 54));
}
function Wx(e, r) {
  var t = [], a = [], n = {}, i = !1;
  return ta(e, function(o, f, c) {
    switch (c) {
      case 632:
        a.push(o);
        break;
      case 635:
        n = o;
        break;
      case 637:
        n.t = o.t, n.h = o.h, n.r = o.r;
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
        if (!f.T) {
          if (!i || r.WTF) throw new Error("Unexpected record 0x" + c.toString(16));
        }
    }
  }), t;
}
function Hx(e) {
  var r = Qt(), t = [];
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
      t.indexOf(n.a) > -1 || (t.push(n.a.slice(0, 54)), te(r, 632, zx(n.a)));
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
      var i = { s: lt(a[0]), e: lt(a[0]) };
      te(r, 635, Ux([i, n])), n.t && n.t.length > 0 && te(r, 637, u1(n)), te(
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
var Vx = "application/vnd.ms-office.vbaProject";
function jx(e) {
  var r = we.utils.cfb_new({ root: "R" });
  return e.FullPaths.forEach(function(t, a) {
    if (!(t.slice(-1) === "/" || !t.match(/_VBA_PROJECT_CUR/))) {
      var n = t.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      we.utils.cfb_add(r, n, e.FileIndex[a].content);
    }
  }), we.write(r);
}
function Gx(e, r) {
  r.FullPaths.forEach(function(t, a) {
    if (a != 0) {
      var n = t.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      n.slice(-1) !== "/" && we.utils.cfb_add(e, n, r.FileIndex[a].content);
    }
  });
}
var gl = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function Xx() {
  return { "!type": "dialog" };
}
function Yx() {
  return { "!type": "dialog" };
}
function Kx() {
  return { "!type": "macro" };
}
function Jx() {
  return { "!type": "macro" };
}
var ln = /* @__PURE__ */ function() {
  var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, r = { r: 0, c: 0 };
  function t(a, n, i, s) {
    var o = !1, f = !1;
    i.length == 0 ? f = !0 : i.charAt(0) == "[" && (f = !0, i = i.slice(1, -1)), s.length == 0 ? o = !0 : s.charAt(0) == "[" && (o = !0, s = s.slice(1, -1));
    var c = i.length > 0 ? parseInt(i, 10) | 0 : 0, l = s.length > 0 ? parseInt(s, 10) | 0 : 0;
    return o ? l += r.c : --l, f ? c += r.r : --c, n + (o ? "" : "$") + ct(l) + (f ? "" : "$") + wt(c);
  }
  return function(n, i) {
    return r = i, n.replace(e, t);
  };
}(), D0 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, P0 = /* @__PURE__ */ function() {
  return function(r, t) {
    return r.replace(D0, function(a, n, i, s, o, f) {
      var c = _0(s) - (i ? 0 : t.c), l = y0(f) - (o ? 0 : t.r), u = l == 0 ? "" : o ? l + 1 : "[" + l + "]", h = c == 0 ? "" : i ? c + 1 : "[" + c + "]";
      return n + "R" + u + "C" + h;
    });
  };
}();
function vl(e, r) {
  return e.replace(D0, function(t, a, n, i, s, o) {
    return a + (n == "$" ? n + i : ct(_0(i) + r.c)) + (s == "$" ? s + o : wt(y0(o) + r.r));
  });
}
function Zx(e, r, t) {
  var a = er(r), n = a.s, i = lt(t), s = { r: i.r - n.r, c: i.c - n.c };
  return vl(e, s);
}
function qx(e) {
  return e.length != 1;
}
function tf(e) {
  return e.replace(/_xlfn\./g, "");
}
function _t(e) {
  e.l += 1;
}
function ha(e, r) {
  var t = e.read_shift(2);
  return [t & 16383, t >> 14 & 1, t >> 15 & 1];
}
function wl(e, r, t) {
  var a = 2;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return yl(e);
    t.biff == 12 && (a = 4);
  }
  var n = e.read_shift(a), i = e.read_shift(a), s = ha(e), o = ha(e);
  return { s: { r: n, c: s[0], cRel: s[1], rRel: s[2] }, e: { r: i, c: o[0], cRel: o[1], rRel: o[2] } };
}
function yl(e) {
  var r = ha(e), t = ha(e), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { r: r[0], c: a, cRel: r[1], rRel: r[2] }, e: { r: t[0], c: n, cRel: t[1], rRel: t[2] } };
}
function Qx(e, r, t) {
  if (t.biff < 8) return yl(e);
  var a = e.read_shift(t.biff == 12 ? 4 : 2), n = e.read_shift(t.biff == 12 ? 4 : 2), i = ha(e), s = ha(e);
  return { s: { r: a, c: i[0], cRel: i[1], rRel: i[2] }, e: { r: n, c: s[0], cRel: s[1], rRel: s[2] } };
}
function _l(e, r, t) {
  if (t && t.biff >= 2 && t.biff <= 5) return eg(e);
  var a = e.read_shift(t && t.biff == 12 ? 4 : 2), n = ha(e);
  return { r: a, c: n[0], cRel: n[1], rRel: n[2] };
}
function eg(e) {
  var r = ha(e), t = e.read_shift(1);
  return { r: r[0], c: t, cRel: r[1], rRel: r[2] };
}
function tg(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return { r, c: t & 255, fQuoted: !!(t & 16384), cRel: t >> 15, rRel: t >> 15 };
}
function rg(e, r, t) {
  var a = t && t.biff ? t.biff : 8;
  if (a >= 2 && a <= 5) return ag(e);
  var n = e.read_shift(a >= 12 ? 4 : 2), i = e.read_shift(2), s = (i & 16384) >> 14, o = (i & 32768) >> 15;
  if (i &= 16383, o == 1) for (; n > 524287; ) n -= 1048576;
  if (s == 1) for (; i > 8191; ) i = i - 16384;
  return { r: n, c: i, cRel: s, rRel: o };
}
function ag(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = (r & 32768) >> 15, n = (r & 16384) >> 14;
  return r &= 16383, a == 1 && r >= 8192 && (r = r - 16384), n == 1 && t >= 128 && (t = t - 256), { r, c: t, cRel: n, rRel: a };
}
function ng(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = wl(e, t.biff >= 2 && t.biff <= 5 ? 6 : 8, t);
  return [a, n];
}
function ig(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2, "i"), i = 8;
  if (t) switch (t.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  var s = wl(e, i, t);
  return [a, n, s];
}
function sg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t && t.biff > 8 ? 12 : t.biff < 8 ? 6 : 8, [a];
}
function og(e, r, t) {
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
function fg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = Qx(e, r - 1, t);
  return [a, n];
}
function cg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t.biff == 2 ? 6 : t.biff == 12 ? 14 : 7, [a];
}
function rf(e) {
  var r = e[e.l + 1] & 1, t = 1;
  return e.l += 4, [r, t];
}
function lg(e, r, t) {
  e.l += 2;
  for (var a = e.read_shift(t && t.biff == 2 ? 1 : 2), n = [], i = 0; i <= a; ++i) n.push(e.read_shift(t && t.biff == 2 ? 1 : 2));
  return n;
}
function ug(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function hg(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function dg(e) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [r, e.read_shift(2)];
}
function pg(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += t && t.biff == 2 ? 3 : 4, [a];
}
function kl(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return [r, t];
}
function mg(e) {
  return e.read_shift(2), kl(e);
}
function xg(e) {
  return e.read_shift(2), kl(e);
}
function gg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = _l(e, 0, t);
  return [a, n];
}
function vg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = rg(e, 0, t);
  return [a, n];
}
function wg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(2);
  t && t.biff == 5 && (e.l += 12);
  var i = _l(e, 0, t);
  return [a, n, i];
}
function yg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(t && t.biff <= 3 ? 1 : 2);
  return [S2[n], Tl[n], a];
}
function _g(e, r, t) {
  var a = e[e.l++], n = e.read_shift(1), i = t && t.biff <= 3 ? [a == 88 ? -1 : 0, e.read_shift(1)] : kg(e);
  return [n, (i[0] === 0 ? Tl : k2)[i[1]]];
}
function kg(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function Sg(e, r, t) {
  e.l += t && t.biff == 2 ? 3 : 4;
}
function Eg(e, r, t) {
  if (e.l++, t && t.biff == 12) return [e.read_shift(4, "i"), 0];
  var a = e.read_shift(2), n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function Tg(e) {
  return e.l++, ra[e.read_shift(1)];
}
function Fg(e) {
  return e.l++, e.read_shift(2);
}
function bg(e) {
  return e.l++, e.read_shift(1) !== 0;
}
function Ag(e) {
  return e.l++, $t(e);
}
function Cg(e, r, t) {
  return e.l++, di(e, r - 1, t);
}
function Bg(e, r) {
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
      t[1] = xt(e, 1) ? "TRUE" : "FALSE", r != 12 && (e.l += 7);
      break;
    case 37:
    case 16:
      t[1] = ra[e[e.l]], e.l += r == 12 ? 4 : 8;
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      t[1] = $t(e);
      break;
    case 2:
      t[1] = ja(e, 0, { biff: r > 0 && r < 8 ? 2 : r });
      break;
    default:
      throw new Error("Bad SerAr: " + t[0]);
  }
  return t;
}
function Ig(e, r, t) {
  for (var a = e.read_shift(t.biff == 12 ? 4 : 2), n = [], i = 0; i != a; ++i) n.push((t.biff == 12 ? Va : os)(e));
  return n;
}
function Og(e, r, t) {
  var a = 0, n = 0;
  t.biff == 12 ? (a = e.read_shift(4), n = e.read_shift(4)) : (n = 1 + e.read_shift(1), a = 1 + e.read_shift(2)), t.biff >= 2 && t.biff < 8 && (--a, --n == 0 && (n = 256));
  for (var i = 0, s = []; i != a && (s[i] = []); ++i)
    for (var o = 0; o != n; ++o) s[i][o] = Bg(e, t.biff);
  return s;
}
function Ng(e, r, t) {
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
function Dg(e, r, t) {
  if (t.biff == 5) return Pg(e);
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2), i = e.read_shift(4);
  return [a, n, i];
}
function Pg(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2, "i");
  e.l += 8;
  var a = e.read_shift(2);
  return e.l += 12, [r, t, a];
}
function Rg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  e.l += t && t.biff == 2 ? 3 : 4;
  var n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function Lg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function Mg(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  return e.l += 4, t.biff < 8 && e.l--, t.biff == 12 && (e.l += 2), [a];
}
function Ug(e, r, t) {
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
var $g = Wt, zg = Wt, Wg = Wt;
function mi(e, r, t) {
  return e.l += 2, [tg(e)];
}
function R0(e) {
  return e.l += 6, [];
}
var Hg = mi, Vg = R0, jg = R0, Gg = mi;
function Sl(e) {
  return e.l += 2, [St(e), e.read_shift(2) & 1];
}
var Xg = mi, Yg = Sl, Kg = R0, Jg = mi, Zg = mi, qg = [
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
function Qg(e) {
  e.l += 2;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = e.read_shift(2), i = e.read_shift(2), s = qg[t >> 2 & 31];
  return { ixti: r, coltype: t & 3, rt: s, idx: a, c: n, C: i };
}
function e2(e) {
  return e.l += 2, [e.read_shift(4)];
}
function t2(e, r, t) {
  return e.l += 5, e.l += 2, e.l += t.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function r2(e, r, t) {
  return e.l += t.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function a2(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function n2(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function i2(e) {
  return e.l += 4, [0, 0];
}
var af = {
  /*::[*/
  1: { n: "PtgExp", f: Eg },
  /*::[*/
  2: { n: "PtgTbl", f: Wg },
  /*::[*/
  3: { n: "PtgAdd", f: _t },
  /*::[*/
  4: { n: "PtgSub", f: _t },
  /*::[*/
  5: { n: "PtgMul", f: _t },
  /*::[*/
  6: { n: "PtgDiv", f: _t },
  /*::[*/
  7: { n: "PtgPower", f: _t },
  /*::[*/
  8: { n: "PtgConcat", f: _t },
  /*::[*/
  9: { n: "PtgLt", f: _t },
  /*::[*/
  10: { n: "PtgLe", f: _t },
  /*::[*/
  11: { n: "PtgEq", f: _t },
  /*::[*/
  12: { n: "PtgGe", f: _t },
  /*::[*/
  13: { n: "PtgGt", f: _t },
  /*::[*/
  14: { n: "PtgNe", f: _t },
  /*::[*/
  15: { n: "PtgIsect", f: _t },
  /*::[*/
  16: { n: "PtgUnion", f: _t },
  /*::[*/
  17: { n: "PtgRange", f: _t },
  /*::[*/
  18: { n: "PtgUplus", f: _t },
  /*::[*/
  19: { n: "PtgUminus", f: _t },
  /*::[*/
  20: { n: "PtgPercent", f: _t },
  /*::[*/
  21: { n: "PtgParen", f: _t },
  /*::[*/
  22: { n: "PtgMissArg", f: _t },
  /*::[*/
  23: { n: "PtgStr", f: Cg },
  /*::[*/
  26: { n: "PtgSheet", f: t2 },
  /*::[*/
  27: { n: "PtgEndSheet", f: r2 },
  /*::[*/
  28: { n: "PtgErr", f: Tg },
  /*::[*/
  29: { n: "PtgBool", f: bg },
  /*::[*/
  30: { n: "PtgInt", f: Fg },
  /*::[*/
  31: { n: "PtgNum", f: Ag },
  /*::[*/
  32: { n: "PtgArray", f: cg },
  /*::[*/
  33: { n: "PtgFunc", f: yg },
  /*::[*/
  34: { n: "PtgFuncVar", f: _g },
  /*::[*/
  35: { n: "PtgName", f: Ng },
  /*::[*/
  36: { n: "PtgRef", f: gg },
  /*::[*/
  37: { n: "PtgArea", f: ng },
  /*::[*/
  38: { n: "PtgMemArea", f: Rg },
  /*::[*/
  39: { n: "PtgMemErr", f: $g },
  /*::[*/
  40: { n: "PtgMemNoMem", f: zg },
  /*::[*/
  41: { n: "PtgMemFunc", f: Lg },
  /*::[*/
  42: { n: "PtgRefErr", f: Mg },
  /*::[*/
  43: { n: "PtgAreaErr", f: sg },
  /*::[*/
  44: { n: "PtgRefN", f: vg },
  /*::[*/
  45: { n: "PtgAreaN", f: fg },
  /*::[*/
  46: { n: "PtgMemAreaN", f: a2 },
  /*::[*/
  47: { n: "PtgMemNoMemN", f: n2 },
  /*::[*/
  57: { n: "PtgNameX", f: Dg },
  /*::[*/
  58: { n: "PtgRef3d", f: wg },
  /*::[*/
  59: { n: "PtgArea3d", f: ig },
  /*::[*/
  60: { n: "PtgRefErr3d", f: Ug },
  /*::[*/
  61: { n: "PtgAreaErr3d", f: og },
  /*::[*/
  255: {}
}, s2 = {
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
}, o2 = {
  /*::[*/
  1: { n: "PtgElfLel", f: Sl },
  /*::[*/
  2: { n: "PtgElfRw", f: Jg },
  /*::[*/
  3: { n: "PtgElfCol", f: Hg },
  /*::[*/
  6: { n: "PtgElfRwV", f: Zg },
  /*::[*/
  7: { n: "PtgElfColV", f: Gg },
  /*::[*/
  10: { n: "PtgElfRadical", f: Xg },
  /*::[*/
  11: { n: "PtgElfRadicalS", f: Kg },
  /*::[*/
  13: { n: "PtgElfColS", f: Vg },
  /*::[*/
  15: { n: "PtgElfColSV", f: jg },
  /*::[*/
  16: { n: "PtgElfRadicalLel", f: Yg },
  /*::[*/
  25: { n: "PtgList", f: Qg },
  /*::[*/
  29: { n: "PtgSxName", f: e2 },
  /*::[*/
  255: {}
}, f2 = {
  /*::[*/
  0: { n: "PtgAttrNoop", f: i2 },
  /*::[*/
  1: { n: "PtgAttrSemi", f: pg },
  /*::[*/
  2: { n: "PtgAttrIf", f: hg },
  /*::[*/
  4: { n: "PtgAttrChoose", f: lg },
  /*::[*/
  8: { n: "PtgAttrGoto", f: ug },
  /*::[*/
  16: { n: "PtgAttrSum", f: Sg },
  /*::[*/
  32: { n: "PtgAttrBaxcel", f: rf },
  /*::[*/
  33: { n: "PtgAttrBaxcel", f: rf },
  /*::[*/
  64: { n: "PtgAttrSpace", f: mg },
  /*::[*/
  65: { n: "PtgAttrSpaceSemi", f: xg },
  /*::[*/
  128: { n: "PtgAttrIfError", f: dg },
  /*::[*/
  255: {}
};
function xi(e, r, t, a) {
  if (a.biff < 8) return Wt(e, r);
  for (var n = e.l + r, i = [], s = 0; s !== t.length; ++s)
    switch (t[s][0]) {
      case "PtgArray":
        t[s][1] = Og(e, 0, a), i.push(t[s][1]);
        break;
      case "PtgMemArea":
        t[s][2] = Ig(e, t[s][1], a), i.push(t[s][2]);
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
function gi(e, r, t) {
  for (var a = e.l + r, n, i, s = []; a != e.l; )
    r = a - e.l, i = e[e.l], n = af[i] || af[s2[i]], (i === 24 || i === 25) && (n = (i === 24 ? o2 : f2)[e[e.l + 1]]), !n || !n.f ? Wt(e, r) : s.push([n.n, n.f(e, r, t)]);
  return s;
}
function c2(e) {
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
var l2 = {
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
function u2(e, r) {
  if (!e && !(r && r.biff <= 5 && r.biff >= 2)) throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function El(e, r, t) {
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
function nf(e, r, t) {
  var a = El(e, r, t);
  return a == "#REF" ? a : u2(a, t);
}
function Lt(e, r, t, a, n) {
  var i = n && n.biff || 8, s = (
    /*range != null ? range :*/
    { s: { c: 0, r: 0 } }
  ), o = [], f, c, l, u = 0, h = 0, d, m = "";
  if (!e[0] || !e[0][0]) return "";
  for (var p = -1, x = "", v = 0, y = e[0].length; v < y; ++v) {
    var g = e[0][v];
    switch (g[0]) {
      case "PtgUminus":
        o.push("-" + o.pop());
        break;
      case "PtgUplus":
        o.push("+" + o.pop());
        break;
      case "PtgPercent":
        o.push(o.pop() + "%");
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
        if (f = o.pop(), c = o.pop(), p >= 0) {
          switch (e[0][p][1][0]) {
            case 0:
              x = ut(" ", e[0][p][1][1]);
              break;
            case 1:
              x = ut("\r", e[0][p][1][1]);
              break;
            default:
              if (x = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][p][1][0]);
          }
          c = c + x, p = -1;
        }
        o.push(c + l2[g[0]] + f);
        break;
      case "PtgIsect":
        f = o.pop(), c = o.pop(), o.push(c + " " + f);
        break;
      case "PtgUnion":
        f = o.pop(), c = o.pop(), o.push(c + "," + f);
        break;
      case "PtgRange":
        f = o.pop(), c = o.pop(), o.push(c + ":" + f);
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
        l = $n(g[1][1], s, n), o.push(zn(l, i));
        break;
      case "PtgRefN":
        l = t ? $n(g[1][1], t, n) : g[1][1], o.push(zn(l, i));
        break;
      case "PtgRef3d":
        u = /*::Number(*/
        g[1][1], l = $n(g[1][2], s, n), m = nf(a, u, n), o.push(m + "!" + zn(l, i));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var b = g[1][0], _ = g[1][1];
        b || (b = 0), b &= 127;
        var k = b == 0 ? [] : o.slice(-b);
        o.length -= b, _ === "User" && (_ = k.shift()), o.push(_ + "(" + k.join(",") + ")");
        break;
      case "PtgBool":
        o.push(g[1] ? "TRUE" : "FALSE");
        break;
      case "PtgInt":
        o.push(
          /*::String(*/
          g[1]
          /*::)*/
        );
        break;
      case "PtgNum":
        o.push(String(g[1]));
        break;
      case "PtgStr":
        o.push('"' + g[1].replace(/"/g, '""') + '"');
        break;
      case "PtgErr":
        o.push(
          /*::String(*/
          g[1]
          /*::)*/
        );
        break;
      case "PtgAreaN":
        d = No(g[1][1], t ? { s: t } : s, n), o.push(_s(d, n));
        break;
      case "PtgArea":
        d = No(g[1][1], s, n), o.push(_s(d, n));
        break;
      case "PtgArea3d":
        u = /*::Number(*/
        g[1][1], d = g[1][2], m = nf(a, u, n), o.push(m + "!" + _s(d, n));
        break;
      case "PtgAttrSum":
        o.push("SUM(" + o.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        h = g[1][2];
        var S = (a.names || [])[h - 1] || (a[0] || [])[h], R = S ? S.Name : "SH33TJSNAME" + String(h);
        R && R.slice(0, 6) == "_xlfn." && !n.xlfn && (R = R.slice(6)), o.push(R);
        break;
      case "PtgNameX":
        var T = g[1][1];
        h = g[1][2];
        var B;
        if (n.biff <= 5)
          T < 0 && (T = -T), a[T] && (B = a[T][h]);
        else {
          var P = "";
          if (((a[T] || [])[0] || [])[0] == 14849 || (((a[T] || [])[0] || [])[0] == 1025 ? a[T][h] && a[T][h].itab > 0 && (P = a.SheetNames[a[T][h].itab - 1] + "!") : P = a.SheetNames[h - 1] + "!"), a[T] && a[T][h]) P += a[T][h].Name;
          else if (a[0] && a[0][h]) P += a[0][h].Name;
          else {
            var D = (El(a, T, n) || "").split(";;");
            D[h - 1] ? P = D[h - 1] : P += "SH33TJSERRX";
          }
          o.push(P);
          break;
        }
        B || (B = { Name: "SH33TJSERRY" }), o.push(B.Name);
        break;
      case "PtgParen":
        var W = "(", se = ")";
        if (p >= 0) {
          switch (x = "", e[0][p][1][0]) {
            case 2:
              W = ut(" ", e[0][p][1][1]) + W;
              break;
            case 3:
              W = ut("\r", e[0][p][1][1]) + W;
              break;
            case 4:
              se = ut(" ", e[0][p][1][1]) + se;
              break;
            case 5:
              se = ut("\r", e[0][p][1][1]) + se;
              break;
            default:
              if (n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][p][1][0]);
          }
          p = -1;
        }
        o.push(W + o.pop() + se);
        break;
      case "PtgRefErr":
        o.push("#REF!");
        break;
      case "PtgRefErr3d":
        o.push("#REF!");
        break;
      case "PtgExp":
        l = { c: g[1][1], r: g[1][0] };
        var z = { c: t.c, r: t.r };
        if (a.sharedf[Ee(l)]) {
          var ee = a.sharedf[Ee(l)];
          o.push(Lt(ee, s, z, a, n));
        } else {
          var re = !1;
          for (f = 0; f != a.arrayf.length; ++f)
            if (c = a.arrayf[f], !(l.c < c[0].s.c || l.c > c[0].e.c) && !(l.r < c[0].s.r || l.r > c[0].e.r)) {
              o.push(Lt(c[1], s, z, a, n)), re = !0;
              break;
            }
          re || o.push(
            /*::String(*/
            g[1]
            /*::)*/
          );
        }
        break;
      case "PtgArray":
        o.push("{" + c2(
          /*::(*/
          g[1]
          /*:: :any)*/
        ) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        p = v;
        break;
      case "PtgTbl":
        break;
      case "PtgMemErr":
        break;
      case "PtgMissArg":
        o.push("");
        break;
      case "PtgAreaErr":
        o.push("#REF!");
        break;
      case "PtgAreaErr3d":
        o.push("#REF!");
        break;
      case "PtgList":
        o.push("Table" + g[1].idx + "[#" + g[1].rt + "]");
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
        throw new Error("Unrecognized Formula Token: " + String(g));
      default:
        throw new Error("Unrecognized Formula Token: " + String(g));
    }
    var Le = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (n.biff != 3 && p >= 0 && Le.indexOf(e[0][v][0]) == -1) {
      g = e[0][p];
      var H = !0;
      switch (g[1][0]) {
        case 4:
          H = !1;
        case 0:
          x = ut(" ", g[1][1]);
          break;
        case 5:
          H = !1;
        case 1:
          x = ut("\r", g[1][1]);
          break;
        default:
          if (x = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + g[1][0]);
      }
      o.push((H ? x : "") + o.pop() + (H ? "" : x)), p = -1;
    }
  }
  if (o.length > 1 && n.WTF) throw new Error("bad formula stack");
  return o[0];
}
function h2(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var o = gi(e, s, t);
  return r !== s + n && (i = xi(e, r - s - n, o, t)), e.l = a, [o, i];
}
function d2(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Wt(e, r - 2)];
  var o = gi(e, s, t);
  return r !== s + n && (i = xi(e, r - s - n, o, t)), e.l = a, [o, i];
}
function p2(e, r, t, a) {
  var n = e.l + r, i = gi(e, a, t), s;
  return n !== e.l && (s = xi(e, n - e.l, i, t)), [i, s];
}
function m2(e, r, t) {
  var a = e.l + r, n, i = e.read_shift(2), s = gi(e, i, t);
  return i == 65535 ? [[], Wt(e, r - 2)] : (r !== i + 2 && (n = xi(e, a - i - 2, s, t)), [s, n]);
}
function x2(e) {
  var r;
  if (Xr(e, e.l + 6) !== 65535) return [$t(e), "n"];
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
function g2(e) {
  if (e == null) {
    var r = Z(8);
    return r.write_shift(1, 3), r.write_shift(1, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 65535), r;
  } else if (typeof e == "number") return Pa(e);
  return Pa(0);
}
function Fs(e, r, t) {
  var a = e.l + r, n = $r(e);
  t.biff == 2 && ++e.l;
  var i = x2(e), s = e.read_shift(1);
  t.biff != 2 && (e.read_shift(1), t.biff >= 5 && e.read_shift(4));
  var o = d2(e, a - e.l, t);
  return { cell: n, val: i[0], formula: o, shared: s >> 3 & 1, tt: i[1] };
}
function v2(e, r, t, a, n) {
  var i = La(r, t, n), s = g2(e.v), o = Z(6), f = 33;
  o.write_shift(2, f), o.write_shift(4, 0);
  for (var c = Z(e.bf.length), l = 0; l < e.bf.length; ++l) c[l] = e.bf[l];
  var u = At([i, s, o, c]);
  return u;
}
function fs(e, r, t) {
  var a = e.read_shift(4), n = gi(e, a, t), i = e.read_shift(4), s = i > 0 ? xi(e, i, n, t) : null;
  return [n, s];
}
var w2 = fs, cs = fs, y2 = fs, _2 = fs, k2 = {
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
}, Tl = {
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
}, S2 = {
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
function sf(e) {
  return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(r, t) {
    return t.replace(/\./g, "");
  }), e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function E2(e) {
  var r = "of:=" + e.replace(D0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return r.replace(/;/g, "|").replace(/,/g, ";");
}
function bs(e) {
  var r = e.split(":"), t = r[0].split(".")[0];
  return [t, r[0].split(".")[1] + (r.length > 1 ? ":" + (r[1].split(".")[1] || r[1].split(".")[0]) : "")];
}
function T2(e) {
  return e.replace(/\./, "!");
}
var Hn = {}, un = {}, Vn = typeof Map < "u";
function L0(e, r, t) {
  var a = 0, n = e.length;
  if (t) {
    if (Vn ? t.has(r) : Object.prototype.hasOwnProperty.call(t, r)) {
      for (var i = Vn ? t.get(r) : t[r]; a < i.length; ++a)
        if (e[i[a]].t === r)
          return e.Count++, i[a];
    }
  } else for (; a < n; ++a)
    if (e[a].t === r)
      return e.Count++, a;
  return e[n] = { t: r }, e.Count++, e.Unique++, t && (Vn ? (t.has(r) || t.set(r, []), t.get(r).push(n)) : (Object.prototype.hasOwnProperty.call(t, r) || (t[r] = []), t[r].push(n))), n;
}
function ls(e, r) {
  var t = { min: e + 1, max: e + 1 }, a = -1;
  return r.MDW && (Mt = r.MDW), r.width != null ? t.customWidth = 1 : r.wpx != null ? a = ni(r.wpx) : r.wch != null && (a = r.wch), a > -1 ? (t.width = Ji(a), t.customWidth = 1) : r.width != null && (t.width = r.width), r.hidden && (t.hidden = !0), r.level != null && (t.outlineLevel = t.level = r.level), t;
}
function Ia(e, r) {
  if (e) {
    var t = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    r == "xlml" && (t = [1, 1, 1, 1, 0.5, 0.5]), e.left == null && (e.left = t[0]), e.right == null && (e.right = t[1]), e.top == null && (e.top = t[2]), e.bottom == null && (e.bottom = t[3]), e.header == null && (e.header = t[4]), e.footer == null && (e.footer = t[5]);
  }
}
function va(e, r, t) {
  var a = t.revssf[r.z != null ? r.z : "General"], n = 60, i = e.length;
  if (a == null && t.ssf) {
    for (; n < 392; ++n) if (t.ssf[n] == null) {
      Kr(r.z, n), t.ssf[n] = r.z, t.revssf[r.z] = a = n;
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
function Fl(e, r, t, a, n, i) {
  try {
    a.cellNF && (e.z = Se[r]);
  } catch (o) {
    if (a.WTF) throw o;
  }
  if (!(e.t === "z" && !a.cellStyles)) {
    if (e.t === "d" && typeof e.v == "string" && (e.v = rt(e.v)), (!a || a.cellText !== !1) && e.t !== "z") try {
      if (Se[r] == null && Kr(kh[r] || "General", r), e.t === "e") e.w = e.w || ra[e.v];
      else if (r === 0)
        if (e.t === "n")
          (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Zn(e.v);
        else if (e.t === "d") {
          var s = Ft(e.v);
          (s | 0) === s ? e.w = s.toString(10) : e.w = Zn(s);
        } else {
          if (e.v === void 0) return "";
          e.w = Na(e.v, un);
        }
      else e.t === "d" ? e.w = kr(r, Ft(e.v), un) : e.w = kr(r, e.v, un);
    } catch (o) {
      if (a.WTF) throw o;
    }
    if (a.cellStyles && t != null)
      try {
        e.s = i.Fills[t], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = Ki(n.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), a.WTF && (e.s.fgColor.raw_rgb = n.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = Ki(n.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), a.WTF && (e.s.bgColor.raw_rgb = n.themeElements.clrScheme[e.s.bgColor.theme].rgb));
      } catch (o) {
        if (a.WTF && i.Fills) throw o;
      }
  }
}
function F2(e, r, t) {
  if (e && e["!ref"]) {
    var a = We(e["!ref"]);
    if (a.e.c < a.s.c || a.e.r < a.s.r) throw new Error("Bad range (" + t + "): " + e["!ref"]);
  }
}
function b2(e, r) {
  var t = We(r);
  t.s.r <= t.e.r && t.s.c <= t.e.c && t.s.r >= 0 && t.s.c >= 0 && (e["!ref"] = Ce(t));
}
var A2 = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, C2 = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, B2 = /<(?:\w:)?hyperlink [^>]*>/mg, I2 = /"(\w*:\w*)"/, O2 = /<(?:\w:)?col\b[^>]*[\/]?>/g, N2 = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, D2 = /<(?:\w:)?pageMargins[^>]*\/>/g, bl = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, P2 = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, R2 = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function L2(e, r, t, a, n, i, s) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var o = r.dense ? [] : {}, f = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, c = "", l = "", u = e.match(C2);
  u ? (c = e.slice(0, u.index), l = e.slice(u.index + u[0].length)) : c = l = e;
  var h = c.match(bl);
  h ? M0(h[0], o, n, t) : (h = c.match(P2)) && U2(h[0], h[1] || "", o, n, t);
  var d = (c.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
  if (d > 0) {
    var m = c.slice(d, d + 50).match(I2);
    m && b2(o, m[1]);
  }
  var p = c.match(R2);
  p && p[1] && q2(p[1], n);
  var x = [];
  if (r.cellStyles) {
    var v = c.match(O2);
    v && X2(x, v);
  }
  u && tv(u[1], o, r, f, i, s);
  var y = l.match(N2);
  y && (o["!autofilter"] = K2(y[0]));
  var g = [], b = l.match(A2);
  if (b) for (d = 0; d != b.length; ++d)
    g[d] = We(b[d].slice(b[d].indexOf('"') + 1));
  var _ = l.match(B2);
  _ && V2(o, _, a);
  var k = l.match(D2);
  if (k && (o["!margins"] = j2(Te(k[0]))), !o["!ref"] && f.e.c >= f.s.c && f.e.r >= f.s.r && (o["!ref"] = Ce(f)), r.sheetRows > 0 && o["!ref"]) {
    var S = We(o["!ref"]);
    r.sheetRows <= +S.e.r && (S.e.r = r.sheetRows - 1, S.e.r > f.e.r && (S.e.r = f.e.r), S.e.r < S.s.r && (S.s.r = S.e.r), S.e.c > f.e.c && (S.e.c = f.e.c), S.e.c < S.s.c && (S.s.c = S.e.c), o["!fullref"] = o["!ref"], o["!ref"] = Ce(S));
  }
  return x.length > 0 && (o["!cols"] = x), g.length > 0 && (o["!merges"] = g), o;
}
function M2(e) {
  if (e.length === 0) return "";
  for (var r = '<mergeCells count="' + e.length + '">', t = 0; t != e.length; ++t) r += '<mergeCell ref="' + Ce(e[t]) + '"/>';
  return r + "</mergeCells>";
}
function M0(e, r, t, a) {
  var n = Te(e);
  t.Sheets[a] || (t.Sheets[a] = {}), n.codeName && (t.Sheets[a].CodeName = ze(Ze(n.codeName)));
}
function U2(e, r, t, a, n) {
  M0(e.slice(0, e.indexOf(">")), t, a, n);
}
function $2(e, r, t, a, n) {
  var i = !1, s = {}, o = null;
  if (a.bookType !== "xlsx" && r.vbaraw) {
    var f = r.SheetNames[t];
    try {
      r.Workbook && (f = r.Workbook.Sheets[t].CodeName || f);
    } catch {
    }
    i = !0, s.codeName = Mr(Je(f));
  }
  if (e && e["!outline"]) {
    var c = { summaryBelow: 1, summaryRight: 1 };
    e["!outline"].above && (c.summaryBelow = 0), e["!outline"].left && (c.summaryRight = 0), o = (o || "") + le("outlinePr", null, c);
  }
  !i && !o || (n[n.length] = le("sheetPr", o, s));
}
var z2 = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"], W2 = [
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
function H2(e) {
  var r = { sheet: 1 };
  return z2.forEach(function(t) {
    e[t] != null && e[t] && (r[t] = "1");
  }), W2.forEach(function(t) {
    e[t] != null && !e[t] && (r[t] = "0");
  }), e.password && (r.password = I0(e.password).toString(16).toUpperCase()), le("sheetProtection", null, r);
}
function V2(e, r, t) {
  for (var a = Array.isArray(e), n = 0; n != r.length; ++n) {
    var i = Te(Ze(r[n]), !0);
    if (!i.ref) return;
    var s = ((t || {})["!id"] || [])[i.id];
    s ? (i.Target = s.Target, i.location && (i.Target += "#" + ze(i.location))) : (i.Target = "#" + ze(i.location), s = { Target: i.Target, TargetMode: "Internal" }), i.Rel = s, i.tooltip && (i.Tooltip = i.tooltip, delete i.tooltip);
    for (var o = We(i.ref), f = o.s.r; f <= o.e.r; ++f) for (var c = o.s.c; c <= o.e.c; ++c) {
      var l = Ee({ c, r: f });
      a ? (e[f] || (e[f] = []), e[f][c] || (e[f][c] = { t: "z", v: void 0 }), e[f][c].l = i) : (e[l] || (e[l] = { t: "z", v: void 0 }), e[l].l = i);
    }
  }
}
function j2(e) {
  var r = {};
  return ["left", "right", "top", "bottom", "header", "footer"].forEach(function(t) {
    e[t] && (r[t] = parseFloat(e[t]));
  }), r;
}
function G2(e) {
  return Ia(e), le("pageMargins", null, e);
}
function X2(e, r) {
  for (var t = !1, a = 0; a != r.length; ++a) {
    var n = Te(r[a], !0);
    n.hidden && (n.hidden = tt(n.hidden));
    var i = parseInt(n.min, 10) - 1, s = parseInt(n.max, 10) - 1;
    for (n.outlineLevel && (n.level = +n.outlineLevel || 0), delete n.min, delete n.max, n.width = +n.width, !t && n.width && (t = !0, O0(n.width)), ua(n); i <= s; ) e[i++] = at(n);
  }
}
function Y2(e, r) {
  for (var t = ["<cols>"], a, n = 0; n != r.length; ++n)
    (a = r[n]) && (t[t.length] = le("col", null, ls(n, a)));
  return t[t.length] = "</cols>", t.join("");
}
function K2(e) {
  var r = { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
  return r;
}
function J2(e, r, t, a) {
  var n = typeof e.ref == "string" ? e.ref : Ce(e.ref);
  t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
  var i = t.Workbook.Names, s = er(n);
  s.s.r == s.e.r && (s.e.r = er(r["!ref"]).e.r, n = Ce(s));
  for (var o = 0; o < i.length; ++o) {
    var f = i[o];
    if (f.Name == "_xlnm._FilterDatabase" && f.Sheet == a) {
      f.Ref = "'" + t.SheetNames[a] + "'!" + n;
      break;
    }
  }
  return o == i.length && i.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + n }), le("autoFilter", null, { ref: n });
}
var Z2 = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function q2(e, r) {
  r.Views || (r.Views = [{}]), (e.match(Z2) || []).forEach(function(t, a) {
    var n = Te(t);
    r.Views[a] || (r.Views[a] = {}), +n.zoomScale && (r.Views[a].zoom = +n.zoomScale), tt(n.rightToLeft) && (r.Views[a].RTL = !0);
  });
}
function Q2(e, r, t, a) {
  var n = { workbookViewId: "0" };
  return (((a || {}).Workbook || {}).Views || [])[0] && (n.rightToLeft = a.Workbook.Views[0].RTL ? "1" : "0"), le("sheetViews", le("sheetView", null, n), {});
}
function ev(e, r, t, a) {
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
      n = ra[e.v];
      break;
    case "d":
      a && a.cellDates ? n = rt(e.v, -1).toISOString() : (e = at(e), e.t = "n", n = "" + (e.v = Ft(rt(e.v)))), typeof e.z > "u" && (e.z = Se[14]);
      break;
    default:
      n = e.v;
      break;
  }
  var o = Ot("v", Je(n)), f = { r }, c = va(a.cellXfs, e, a);
  switch (c !== 0 && (f.s = c), e.t) {
    case "n":
      break;
    case "d":
      f.t = "d";
      break;
    case "b":
      f.t = "b";
      break;
    case "e":
      f.t = "e";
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
        o = Ot("v", "" + L0(a.Strings, e.v, a.revStrings)), f.t = "s";
        break;
      }
      f.t = "str";
      break;
  }
  if (e.t != i && (e.t = i, e.v = s), typeof e.f == "string" && e.f) {
    var l = e.F && e.F.slice(0, r.length) == r ? { t: "array", ref: e.F } : null;
    o = le("f", Je(e.f), l) + (e.v != null ? o : "");
  }
  return e.l && t["!links"].push([r, e.l]), e.D && (f.cm = 1), le("c", o, f);
}
var tv = /* @__PURE__ */ function() {
  var e = /<(?:\w+:)?c[ \/>]/, r = /<\/(?:\w+:)?row>/, t = /r=["']([^"']*)["']/, a = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, n = /ref=["']([^"']*)["']/, i = qn("v"), s = qn("f");
  return function(f, c, l, u, h, d) {
    for (var m = 0, p = "", x = [], v = [], y = 0, g = 0, b = 0, _ = "", k, S, R = 0, T = 0, B, P, D = 0, W = 0, se = Array.isArray(d.CellXf), z, ee = [], re = [], Le = Array.isArray(c), H = [], ke = {}, Fe = !1, N = !!l.sheetStubs, U = f.split(r), L = 0, M = U.length; L != M; ++L) {
      p = U[L].trim();
      var Q = p.length;
      if (Q !== 0) {
        var fe = 0;
        e: for (m = 0; m < Q; ++m) switch (
          /*x.charCodeAt(ri)*/
          p[m]
        ) {
          case ">":
            if (
              /*x.charCodeAt(ri-1) != 47*/
              p[m - 1] != "/"
            ) {
              ++m;
              break e;
            }
            if (l && l.cellStyles) {
              if (S = Te(p.slice(fe, m), !0), R = S.r != null ? parseInt(S.r, 10) : R + 1, T = -1, l.sheetRows && l.sheetRows < R) continue;
              ke = {}, Fe = !1, S.ht && (Fe = !0, ke.hpt = parseFloat(S.ht), ke.hpx = pn(ke.hpt)), S.hidden == "1" && (Fe = !0, ke.hidden = !0), S.outlineLevel != null && (Fe = !0, ke.level = +S.outlineLevel), Fe && (H[R - 1] = ke);
            }
            break;
          case "<":
            fe = m;
            break;
        }
        if (fe >= m) break;
        if (S = Te(p.slice(fe, m), !0), R = S.r != null ? parseInt(S.r, 10) : R + 1, T = -1, !(l.sheetRows && l.sheetRows < R)) {
          u.s.r > R - 1 && (u.s.r = R - 1), u.e.r < R - 1 && (u.e.r = R - 1), l && l.cellStyles && (ke = {}, Fe = !1, S.ht && (Fe = !0, ke.hpt = parseFloat(S.ht), ke.hpx = pn(ke.hpt)), S.hidden == "1" && (Fe = !0, ke.hidden = !0), S.outlineLevel != null && (Fe = !0, ke.level = +S.outlineLevel), Fe && (H[R - 1] = ke)), x = p.slice(m).split(e);
          for (var ce = 0; ce != x.length && x[ce].trim().charAt(0) == "<"; ++ce) ;
          for (x = x.slice(ce), m = 0; m != x.length; ++m)
            if (p = x[m].trim(), p.length !== 0) {
              if (v = p.match(t), y = m, g = 0, b = 0, p = "<c " + (p.slice(0, 1) == "<" ? ">" : "") + p, v != null && v.length === 2) {
                for (y = 0, _ = v[1], g = 0; g != _.length && !((b = _.charCodeAt(g) - 64) < 1 || b > 26); ++g)
                  y = 26 * y + b;
                --y, T = y;
              } else ++T;
              for (g = 0; g != p.length && p.charCodeAt(g) !== 62; ++g) ;
              if (++g, S = Te(p.slice(0, g), !0), S.r || (S.r = Ee({ r: R - 1, c: T })), _ = p.slice(g), k = { t: "" }, (v = _.match(i)) != null && /*::cref != null && */
              v[1] !== "" && (k.v = ze(v[1])), l.cellFormula) {
                if ((v = _.match(s)) != null && /*::cref != null && */
                v[1] !== "") {
                  if (k.f = ze(Ze(v[1])).replace(/\r\n/g, `
`), l.xlfn || (k.f = tf(k.f)), /*::cref != null && cref[0] != null && */
                  v[0].indexOf('t="array"') > -1)
                    k.F = (_.match(n) || [])[1], k.F.indexOf(":") > -1 && ee.push([We(k.F), k.F]);
                  else if (
                    /*::cref != null && cref[0] != null && */
                    v[0].indexOf('t="shared"') > -1
                  ) {
                    P = Te(v[0]);
                    var ie = ze(Ze(v[1]));
                    l.xlfn || (ie = tf(ie)), re[parseInt(P.si, 10)] = [P, ie, S.r];
                  }
                } else (v = _.match(/<f[^>]*\/>/)) && (P = Te(v[0]), re[P.si] && (k.f = Zx(re[P.si][1], re[P.si][2], S.r)));
                var ae = lt(S.r);
                for (g = 0; g < ee.length; ++g)
                  ae.r >= ee[g][0].s.r && ae.r <= ee[g][0].e.r && ae.c >= ee[g][0].s.c && ae.c <= ee[g][0].e.c && (k.F = ee[g][1]);
              }
              if (S.t == null && k.v === void 0)
                if (k.f || k.F)
                  k.v = 0, k.t = "n";
                else if (N) k.t = "z";
                else continue;
              else k.t = S.t || "n";
              switch (u.s.c > T && (u.s.c = T), u.e.c < T && (u.e.c = T), k.t) {
                case "n":
                  if (k.v == "" || k.v == null) {
                    if (!N) continue;
                    k.t = "z";
                  } else k.v = parseFloat(k.v);
                  break;
                case "s":
                  if (typeof k.v > "u") {
                    if (!N) continue;
                    k.t = "z";
                  } else
                    B = Hn[parseInt(k.v, 10)], k.v = B.t, k.r = B.r, l.cellHTML && (k.h = B.h);
                  break;
                case "str":
                  k.t = "s", k.v = k.v != null ? Ze(k.v) : "", l.cellHTML && (k.h = x0(k.v));
                  break;
                case "inlineStr":
                  v = _.match(a), k.t = "s", v != null && (B = B0(v[1])) ? (k.v = B.t, l.cellHTML && (k.h = B.h)) : k.v = "";
                  break;
                case "b":
                  k.v = tt(k.v);
                  break;
                case "d":
                  l.cellDates ? k.v = rt(k.v, 1) : (k.v = Ft(rt(k.v, 1)), k.t = "n");
                  break;
                case "e":
                  (!l || l.cellText !== !1) && (k.w = k.v), k.v = Cc[k.v];
                  break;
              }
              if (D = W = 0, z = null, se && S.s !== void 0 && (z = d.CellXf[S.s], z != null && (z.numFmtId != null && (D = z.numFmtId), l.cellStyles && z.fillId != null && (W = z.fillId))), Fl(k, D, W, l, h, d), l.cellDates && se && k.t == "n" && gn(Se[D]) && (k.t = "d", k.v = ss(k.v)), S.cm && l.xlmeta) {
                var Ie = (l.xlmeta.Cell || [])[+S.cm - 1];
                Ie && Ie.type == "XLDAPR" && (k.D = !0);
              }
              if (Le) {
                var O = lt(S.r);
                c[O.r] || (c[O.r] = []), c[O.r][O.c] = k;
              } else c[S.r] = k;
            }
        }
      }
    }
    H.length > 0 && (c["!rows"] = H);
  };
}();
function rv(e, r, t, a) {
  var n = [], i = [], s = We(e["!ref"]), o = "", f, c = "", l = [], u = 0, h = 0, d = e["!rows"], m = Array.isArray(e), p = { r: c }, x, v = -1;
  for (h = s.s.c; h <= s.e.c; ++h) l[h] = ct(h);
  for (u = s.s.r; u <= s.e.r; ++u) {
    for (i = [], c = wt(u), h = s.s.c; h <= s.e.c; ++h) {
      f = l[h] + c;
      var y = m ? (e[u] || [])[h] : e[f];
      y !== void 0 && (o = ev(y, f, e, r)) != null && i.push(o);
    }
    (i.length > 0 || d && d[u]) && (p = { r: c }, d && d[u] && (x = d[u], x.hidden && (p.hidden = 1), v = -1, x.hpx ? v = ii(x.hpx) : x.hpt && (v = x.hpt), v > -1 && (p.ht = v, p.customHeight = 1), x.level && (p.outlineLevel = x.level)), n[n.length] = le("row", i.join(""), p));
  }
  if (d) for (; u < d.length; ++u)
    d && d[u] && (p = { r: u + 1 }, x = d[u], x.hidden && (p.hidden = 1), v = -1, x.hpx ? v = ii(x.hpx) : x.hpt && (v = x.hpt), v > -1 && (p.ht = v, p.customHeight = 1), x.level && (p.outlineLevel = x.level), n[n.length] = le("row", "", p));
  return n.join("");
}
function Al(e, r, t, a) {
  var n = [yt, le("worksheet", null, {
    xmlns: $a[0],
    "xmlns:r": Tt.r
  })], i = t.SheetNames[e], s = 0, o = "", f = t.Sheets[i];
  f == null && (f = {});
  var c = f["!ref"] || "A1", l = We(c);
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + c + " exceeds format limit A1:XFD1048576");
    l.e.c = Math.min(l.e.c, 16383), l.e.r = Math.min(l.e.c, 1048575), c = Ce(l);
  }
  a || (a = {}), f["!comments"] = [];
  var u = [];
  $2(f, t, e, r, n), n[n.length] = le("dimension", null, { ref: c }), n[n.length] = Q2(f, r, e, t), r.sheetFormat && (n[n.length] = le("sheetFormatPr", null, {
    defaultRowHeight: r.sheetFormat.defaultRowHeight || "16",
    baseColWidth: r.sheetFormat.baseColWidth || "10",
    outlineLevelRow: r.sheetFormat.outlineLevelRow || "7"
  })), f["!cols"] != null && f["!cols"].length > 0 && (n[n.length] = Y2(f, f["!cols"])), n[s = n.length] = "<sheetData/>", f["!links"] = [], f["!ref"] != null && (o = rv(f, r), o.length > 0 && (n[n.length] = o)), n.length > s + 1 && (n[n.length] = "</sheetData>", n[s] = n[s].replace("/>", ">")), f["!protect"] && (n[n.length] = H2(f["!protect"])), f["!autofilter"] != null && (n[n.length] = J2(f["!autofilter"], f, t, e)), f["!merges"] != null && f["!merges"].length > 0 && (n[n.length] = M2(f["!merges"]));
  var h = -1, d, m = -1;
  return (
    /*::(*/
    f["!links"].length > 0 && (n[n.length] = "<hyperlinks>", f["!links"].forEach(function(p) {
      p[1].Target && (d = { ref: p[0] }, p[1].Target.charAt(0) != "#" && (m = Ke(a, -1, Je(p[1].Target).replace(/#.*$/, ""), Pe.HLINK), d["r:id"] = "rId" + m), (h = p[1].Target.indexOf("#")) > -1 && (d.location = Je(p[1].Target.slice(h + 1))), p[1].Tooltip && (d.tooltip = Je(p[1].Tooltip)), n[n.length] = le("hyperlink", null, d));
    }), n[n.length] = "</hyperlinks>"), delete f["!links"], f["!margins"] != null && (n[n.length] = G2(f["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && (n[n.length] = Ot("ignoredErrors", le("ignoredError", null, { numberStoredAsText: 1, sqref: c }))), u.length > 0 && (m = Ke(a, -1, "../drawings/drawing" + (e + 1) + ".xml", Pe.DRAW), n[n.length] = le("drawing", null, { "r:id": "rId" + m }), f["!drawing"] = u), f["!comments"].length > 0 && (m = Ke(a, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Pe.VML), n[n.length] = le("legacyDrawing", null, { "r:id": "rId" + m }), f["!legacy"] = m), n.length > 1 && (n[n.length] = "</worksheet>", n[1] = n[1].replace("/>", ">")), n.join("")
  );
}
function av(e, r) {
  var t = {}, a = e.l + r;
  t.r = e.read_shift(4), e.l += 4;
  var n = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return e.l = a, i & 7 && (t.level = i & 7), i & 16 && (t.hidden = !0), i & 32 && (t.hpt = n / 20), t;
}
function nv(e, r, t) {
  var a = Z(145), n = (t["!rows"] || [])[e] || {};
  a.write_shift(4, e), a.write_shift(4, 0);
  var i = 320;
  n.hpx ? i = ii(n.hpx) * 20 : n.hpt && (i = n.hpt * 20), a.write_shift(2, i), a.write_shift(1, 0);
  var s = 0;
  n.level && (s |= n.level), n.hidden && (s |= 16), (n.hpx || n.hpt) && (s |= 32), a.write_shift(1, s), a.write_shift(1, 0);
  var o = 0, f = a.l;
  a.l += 4;
  for (var c = { r: e, c: 0 }, l = 0; l < 16; ++l)
    if (!(r.s.c > l + 1 << 10 || r.e.c < l << 10)) {
      for (var u = -1, h = -1, d = l << 10; d < l + 1 << 10; ++d) {
        c.c = d;
        var m = Array.isArray(t) ? (t[c.r] || [])[c.c] : t[Ee(c)];
        m && (u < 0 && (u = d), h = d);
      }
      u < 0 || (++o, a.write_shift(4, u), a.write_shift(4, h));
    }
  var p = a.l;
  return a.l = f, a.write_shift(4, o), a.l = p, a.length > a.l ? a.slice(0, a.l) : a;
}
function iv(e, r, t, a) {
  var n = nv(a, t, r);
  (n.length > 17 || (r["!rows"] || [])[a]) && te(e, 0, n);
}
var sv = Va, ov = yn;
function fv() {
}
function cv(e, r) {
  var t = {}, a = e[e.l];
  return ++e.l, t.above = !(a & 64), t.left = !(a & 128), e.l += 18, t.name = h1(e), t;
}
function lv(e, r, t) {
  t == null && (t = Z(84 + 4 * e.length));
  var a = 192;
  r && (r.above && (a &= -65), r.left && (a &= -129)), t.write_shift(1, a);
  for (var n = 1; n < 3; ++n) t.write_shift(1, 0);
  return Gi({ auto: 1 }, t), t.write_shift(-4, -1), t.write_shift(-4, -1), Ec(e, t), t.slice(0, t.l);
}
function uv(e) {
  var r = Sr(e);
  return [r];
}
function hv(e, r, t) {
  return t == null && (t = Z(8)), za(r, t);
}
function dv(e) {
  var r = Wa(e);
  return [r];
}
function pv(e, r, t) {
  return t == null && (t = Z(4)), Ha(r, t);
}
function mv(e) {
  var r = Sr(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function xv(e, r, t) {
  return t == null && (t = Z(9)), za(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function gv(e) {
  var r = Wa(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function vv(e, r, t) {
  return t == null && (t = Z(5)), Ha(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function wv(e) {
  var r = Sr(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function yv(e, r, t) {
  return t == null && (t = Z(9)), za(r, t), t.write_shift(1, e.v), t;
}
function _v(e) {
  var r = Wa(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function kv(e, r, t) {
  return t == null && (t = Z(8)), Ha(r, t), t.write_shift(1, e.v), t.write_shift(2, 0), t.write_shift(1, 0), t;
}
function Sv(e) {
  var r = Sr(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function Ev(e, r, t) {
  return t == null && (t = Z(12)), za(r, t), t.write_shift(4, r.v), t;
}
function Tv(e) {
  var r = Wa(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function Fv(e, r, t) {
  return t == null && (t = Z(8)), Ha(r, t), t.write_shift(4, r.v), t;
}
function bv(e) {
  var r = Sr(e), t = $t(e);
  return [r, t, "n"];
}
function Av(e, r, t) {
  return t == null && (t = Z(16)), za(r, t), Pa(e.v, t), t;
}
function Cl(e) {
  var r = Wa(e), t = $t(e);
  return [r, t, "n"];
}
function Cv(e, r, t) {
  return t == null && (t = Z(12)), Ha(r, t), Pa(e.v, t), t;
}
function Bv(e) {
  var r = Sr(e), t = T0(e);
  return [r, t, "n"];
}
function Iv(e, r, t) {
  return t == null && (t = Z(12)), za(r, t), Tc(e.v, t), t;
}
function Ov(e) {
  var r = Wa(e), t = T0(e);
  return [r, t, "n"];
}
function Nv(e, r, t) {
  return t == null && (t = Z(8)), Ha(r, t), Tc(e.v, t), t;
}
function Dv(e) {
  var r = Sr(e), t = k0(e);
  return [r, t, "is"];
}
function Pv(e) {
  var r = Sr(e), t = zt(e);
  return [r, t, "str"];
}
function Rv(e, r, t) {
  return t == null && (t = Z(12 + 4 * e.v.length)), za(r, t), Ct(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function Lv(e) {
  var r = Wa(e), t = zt(e);
  return [r, t, "str"];
}
function Mv(e, r, t) {
  return t == null && (t = Z(8 + 4 * e.v.length)), Ha(r, t), Ct(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function Uv(e, r, t) {
  var a = e.l + r, n = Sr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "b"];
  if (t.cellFormula) {
    e.l += 2;
    var o = cs(e, a - e.l, t);
    s[3] = Lt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function $v(e, r, t) {
  var a = e.l + r, n = Sr(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "e"];
  if (t.cellFormula) {
    e.l += 2;
    var o = cs(e, a - e.l, t);
    s[3] = Lt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function zv(e, r, t) {
  var a = e.l + r, n = Sr(e);
  n.r = t["!row"];
  var i = $t(e), s = [n, i, "n"];
  if (t.cellFormula) {
    e.l += 2;
    var o = cs(e, a - e.l, t);
    s[3] = Lt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function Wv(e, r, t) {
  var a = e.l + r, n = Sr(e);
  n.r = t["!row"];
  var i = zt(e), s = [n, i, "str"];
  if (t.cellFormula) {
    e.l += 2;
    var o = cs(e, a - e.l, t);
    s[3] = Lt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
var Hv = Va, Vv = yn;
function jv(e, r) {
  return r == null && (r = Z(4)), r.write_shift(4, e), r;
}
function Gv(e, r) {
  var t = e.l + r, a = Va(e), n = S0(e), i = zt(e), s = zt(e), o = zt(e);
  e.l = t;
  var f = { rfx: a, relId: n, loc: i, display: o };
  return s && (f.Tooltip = s), f;
}
function Xv(e, r) {
  var t = Z(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  yn({ s: lt(e[0]), e: lt(e[0]) }, t), E0("rId" + r, t);
  var a = e[1].Target.indexOf("#"), n = a == -1 ? "" : e[1].Target.slice(a + 1);
  return Ct(n || "", t), Ct(e[1].Tooltip || "", t), Ct("", t), t.slice(0, t.l);
}
function Yv() {
}
function Kv(e, r, t) {
  var a = e.l + r, n = Fc(e), i = e.read_shift(1), s = [n];
  if (s[2] = i, t.cellFormula) {
    var o = w2(e, a - e.l, t);
    s[1] = o;
  } else e.l = a;
  return s;
}
function Jv(e, r, t) {
  var a = e.l + r, n = Va(e), i = [n];
  if (t.cellFormula) {
    var s = _2(e, a - e.l, t);
    i[1] = s, e.l = a;
  } else e.l = a;
  return i;
}
function Zv(e, r, t) {
  t == null && (t = Z(18));
  var a = ls(e, r);
  t.write_shift(-4, e), t.write_shift(-4, e), t.write_shift(4, (a.width || 10) * 256), t.write_shift(
    4,
    0
    /*ixfe*/
  );
  var n = 0;
  return r.hidden && (n |= 1), typeof a.width == "number" && (n |= 2), r.level && (n |= r.level << 8), t.write_shift(2, n), t;
}
var Bl = ["left", "right", "top", "bottom", "header", "footer"];
function qv(e) {
  var r = {};
  return Bl.forEach(function(t) {
    r[t] = $t(e);
  }), r;
}
function Qv(e, r) {
  return r == null && (r = Z(6 * 8)), Ia(e), Bl.forEach(function(t) {
    Pa(e[t], r);
  }), r;
}
function ew(e) {
  var r = e.read_shift(2);
  return e.l += 28, { RTL: r & 32 };
}
function tw(e, r, t) {
  t == null && (t = Z(30));
  var a = 924;
  return (((r || {}).Views || [])[0] || {}).RTL && (a |= 32), t.write_shift(2, a), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 100), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(4, 0), t;
}
function rw(e) {
  var r = Z(24);
  return r.write_shift(4, 4), r.write_shift(4, 1), yn(e, r), r;
}
function aw(e, r) {
  return r == null && (r = Z(16 * 4 + 2)), r.write_shift(2, e.password ? I0(e.password) : 0), r.write_shift(4, 1), [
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
function nw() {
}
function iw() {
}
function sw(e, r, t, a, n, i, s) {
  if (!e) return e;
  var o = r || {};
  a || (a = { "!id": {} });
  var f = o.dense ? [] : {}, c, l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, u = !1, h = !1, d, m, p, x, v, y, g, b, _, k = [];
  o.biff = 12, o["!row"] = 0;
  var S = 0, R = !1, T = [], B = {}, P = o.supbooks || /*::(*/
  n.supbooks || [[]];
  if (P.sharedf = B, P.arrayf = T, P.SheetNames = n.SheetNames || n.Sheets.map(function(Le) {
    return Le.name;
  }), !o.supbooks && (o.supbooks = P, n.Names))
    for (var D = 0; D < n.Names.length; ++D) P[0][D + 1] = n.Names[D];
  var W = [], se = [], z = !1;
  si[16] = { n: "BrtShortReal", f: Cl };
  var ee;
  if (ta(e, function(H, ke, Fe) {
    if (!h)
      switch (Fe) {
        case 148:
          c = H;
          break;
        case 0:
          d = H, o.sheetRows && o.sheetRows <= d.r && (h = !0), b = wt(x = d.r), o["!row"] = d.r, (H.hidden || H.hpt || H.level != null) && (H.hpt && (H.hpx = pn(H.hpt)), se[H.r] = H);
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
          switch (m = { t: H[2] }, H[2]) {
            case "n":
              m.v = H[1];
              break;
            case "s":
              g = Hn[H[1]], m.v = g.t, m.r = g.r;
              break;
            case "b":
              m.v = !!H[1];
              break;
            case "e":
              m.v = H[1], o.cellText !== !1 && (m.w = ra[m.v]);
              break;
            case "str":
              m.t = "s", m.v = H[1];
              break;
            case "is":
              m.t = "s", m.v = H[1].t;
              break;
          }
          if ((p = s.CellXf[H[0].iStyleRef]) && Fl(m, p.numFmtId, null, o, i, s), v = H[0].c == -1 ? v + 1 : H[0].c, o.dense ? (f[x] || (f[x] = []), f[x][v] = m) : f[ct(v) + b] = m, o.cellFormula) {
            for (R = !1, S = 0; S < T.length; ++S) {
              var N = T[S];
              d.r >= N[0].s.r && d.r <= N[0].e.r && v >= N[0].s.c && v <= N[0].e.c && (m.F = Ce(N[0]), R = !0);
            }
            !R && H.length > 3 && (m.f = H[3]);
          }
          if (l.s.r > d.r && (l.s.r = d.r), l.s.c > v && (l.s.c = v), l.e.r < d.r && (l.e.r = d.r), l.e.c < v && (l.e.c = v), o.cellDates && p && m.t == "n" && gn(Se[p.numFmtId])) {
            var U = Ea(m.v);
            U && (m.t = "d", m.v = new Date(U.y, U.m - 1, U.d, U.H, U.M, U.S, U.u));
          }
          ee && (ee.type == "XLDAPR" && (m.D = !0), ee = void 0);
          break;
        case 1:
        case 12:
          if (!o.sheetStubs || u) break;
          m = { t: "z", v: void 0 }, v = H[0].c == -1 ? v + 1 : H[0].c, o.dense ? (f[x] || (f[x] = []), f[x][v] = m) : f[ct(v) + b] = m, l.s.r > d.r && (l.s.r = d.r), l.s.c > v && (l.s.c = v), l.e.r < d.r && (l.e.r = d.r), l.e.c < v && (l.e.c = v), ee && (ee.type == "XLDAPR" && (m.D = !0), ee = void 0);
          break;
        case 176:
          k.push(H);
          break;
        case 49:
          ee = ((o.xlmeta || {}).Cell || [])[H - 1];
          break;
        case 494:
          var L = a["!id"][H.relId];
          for (L ? (H.Target = L.Target, H.loc && (H.Target += "#" + H.loc), H.Rel = L) : H.relId == "" && (H.Target = "#" + H.loc), x = H.rfx.s.r; x <= H.rfx.e.r; ++x) for (v = H.rfx.s.c; v <= H.rfx.e.c; ++v)
            o.dense ? (f[x] || (f[x] = []), f[x][v] || (f[x][v] = { t: "z", v: void 0 }), f[x][v].l = H) : (y = Ee({ c: v, r: x }), f[y] || (f[y] = { t: "z", v: void 0 }), f[y].l = H);
          break;
        case 426:
          if (!o.cellFormula) break;
          T.push(H), _ = o.dense ? f[x][v] : f[ct(v) + b], _.f = Lt(H[1], l, { r: d.r, c: v }, P, o), _.F = Ce(H[0]);
          break;
        case 427:
          if (!o.cellFormula) break;
          B[Ee(H[0].s)] = H[1], _ = o.dense ? f[x][v] : f[ct(v) + b], _.f = Lt(H[1], l, { r: d.r, c: v }, P, o);
          break;
        case 60:
          if (!o.cellStyles) break;
          for (; H.e >= H.s; )
            W[H.e--] = { width: H.w / 256, hidden: !!(H.flags & 1), level: H.level }, z || (z = !0, O0(H.w / 256)), ua(W[H.e + 1]);
          break;
        case 161:
          f["!autofilter"] = { ref: Ce(H) };
          break;
        case 476:
          f["!margins"] = H;
          break;
        case 147:
          n.Sheets[t] || (n.Sheets[t] = {}), H.name && (n.Sheets[t].CodeName = H.name), (H.above || H.left) && (f["!outline"] = { above: H.above, left: H.left });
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
          if (!ke.T) {
            if (!u || o.WTF) throw new Error("Unexpected record 0x" + Fe.toString(16));
          }
      }
  }, o), delete o.supbooks, delete o["!row"], !f["!ref"] && (l.s.r < 2e6 || c && (c.e.r > 0 || c.e.c > 0 || c.s.r > 0 || c.s.c > 0)) && (f["!ref"] = Ce(c || l)), o.sheetRows && f["!ref"]) {
    var re = We(f["!ref"]);
    o.sheetRows <= +re.e.r && (re.e.r = o.sheetRows - 1, re.e.r > l.e.r && (re.e.r = l.e.r), re.e.r < re.s.r && (re.s.r = re.e.r), re.e.c > l.e.c && (re.e.c = l.e.c), re.e.c < re.s.c && (re.s.c = re.e.c), f["!fullref"] = f["!ref"], f["!ref"] = Ce(re));
  }
  return k.length > 0 && (f["!merges"] = k), W.length > 0 && (f["!cols"] = W), se.length > 0 && (f["!rows"] = se), f;
}
function ow(e, r, t, a, n, i, s) {
  if (r.v === void 0) return !1;
  var o = "";
  switch (r.t) {
    case "b":
      o = r.v ? "1" : "0";
      break;
    case "d":
      r = at(r), r.z = r.z || Se[14], r.v = Ft(rt(r.v)), r.t = "n";
      break;
    case "n":
    case "e":
      o = "" + r.v;
      break;
    default:
      o = r.v;
      break;
  }
  var f = { r: t, c: a };
  switch (f.s = va(n.cellXfs, r, n), r.l && i["!links"].push([Ee(f), r.l]), r.c && i["!comments"].push([Ee(f), r.c]), r.t) {
    case "s":
    case "str":
      return n.bookSST ? (o = L0(n.Strings, r.v, n.revStrings), f.t = "s", f.v = o, s ? te(e, 18, Fv(r, f)) : te(e, 7, Ev(r, f))) : (f.t = "str", s ? te(e, 17, Mv(r, f)) : te(e, 6, Rv(r, f))), !0;
    case "n":
      return r.v == (r.v | 0) && r.v > -1e3 && r.v < 1e3 ? s ? te(e, 13, Nv(r, f)) : te(e, 2, Iv(r, f)) : s ? te(e, 16, Cv(r, f)) : te(e, 5, Av(r, f)), !0;
    case "b":
      return f.t = "b", s ? te(e, 15, vv(r, f)) : te(e, 4, xv(r, f)), !0;
    case "e":
      return f.t = "e", s ? te(e, 14, kv(r, f)) : te(e, 3, yv(r, f)), !0;
  }
  return s ? te(e, 12, pv(r, f)) : te(e, 1, hv(r, f)), !0;
}
function fw(e, r, t, a) {
  var n = We(r["!ref"] || "A1"), i, s = "", o = [];
  te(
    e,
    145
    /* BrtBeginSheetData */
  );
  var f = Array.isArray(r), c = n.e.r;
  r["!rows"] && (c = Math.max(n.e.r, r["!rows"].length - 1));
  for (var l = n.s.r; l <= c; ++l) {
    s = wt(l), iv(e, r, n, l);
    var u = !1;
    if (l <= n.e.r) for (var h = n.s.c; h <= n.e.c; ++h) {
      l === n.s.r && (o[h] = ct(h)), i = o[h] + s;
      var d = f ? (r[l] || [])[h] : r[i];
      if (!d) {
        u = !1;
        continue;
      }
      u = ow(e, d, l, h, a, r, u);
    }
  }
  te(
    e,
    146
    /* BrtEndSheetData */
  );
}
function cw(e, r) {
  !r || !r["!merges"] || (te(e, 177, jv(r["!merges"].length)), r["!merges"].forEach(function(t) {
    te(e, 176, Vv(t));
  }), te(
    e,
    178
    /* BrtEndMergeCells */
  ));
}
function lw(e, r) {
  !r || !r["!cols"] || (te(
    e,
    390
    /* BrtBeginColInfos */
  ), r["!cols"].forEach(function(t, a) {
    t && te(e, 60, Zv(a, t));
  }), te(
    e,
    391
    /* BrtEndColInfos */
  ));
}
function uw(e, r) {
  !r || !r["!ref"] || (te(
    e,
    648
    /* BrtBeginCellIgnoreECs */
  ), te(e, 649, rw(We(r["!ref"]))), te(
    e,
    650
    /* BrtEndCellIgnoreECs */
  ));
}
function hw(e, r, t) {
  r["!links"].forEach(function(a) {
    if (a[1].Target) {
      var n = Ke(t, -1, a[1].Target.replace(/#.*$/, ""), Pe.HLINK);
      te(e, 494, Xv(a, n));
    }
  }), delete r["!links"];
}
function dw(e, r, t, a) {
  if (r["!comments"].length > 0) {
    var n = Ke(a, -1, "../drawings/vmlDrawing" + (t + 1) + ".vml", Pe.VML);
    te(e, 551, E0("rId" + n)), r["!legacy"] = n;
  }
}
function pw(e, r, t, a) {
  if (r["!autofilter"]) {
    var n = r["!autofilter"], i = typeof n.ref == "string" ? n.ref : Ce(n.ref);
    t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
    var s = t.Workbook.Names, o = er(i);
    o.s.r == o.e.r && (o.e.r = er(r["!ref"]).e.r, i = Ce(o));
    for (var f = 0; f < s.length; ++f) {
      var c = s[f];
      if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == a) {
        c.Ref = "'" + t.SheetNames[a] + "'!" + i;
        break;
      }
    }
    f == s.length && s.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + i }), te(e, 161, yn(We(i))), te(
      e,
      162
      /* BrtEndAFilter */
    );
  }
}
function mw(e, r, t) {
  te(
    e,
    133
    /* BrtBeginWsViews */
  ), te(e, 137, tw(r, t)), te(
    e,
    138
    /* BrtEndWsView */
  ), te(
    e,
    134
    /* BrtEndWsViews */
  );
}
function xw(e, r) {
  r["!protect"] && te(e, 535, aw(r["!protect"]));
}
function gw(e, r, t, a) {
  var n = Qt(), i = t.SheetNames[e], s = t.Sheets[i] || {}, o = i;
  try {
    t && t.Workbook && (o = t.Workbook.Sheets[e].CodeName || o);
  } catch {
  }
  var f = We(s["!ref"] || "A1");
  if (f.e.c > 16383 || f.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
    f.e.c = Math.min(f.e.c, 16383), f.e.r = Math.min(f.e.c, 1048575);
  }
  return s["!links"] = [], s["!comments"] = [], te(
    n,
    129
    /* BrtBeginSheet */
  ), (t.vbaraw || s["!outline"]) && te(n, 147, lv(o, s["!outline"])), te(n, 148, ov(f)), mw(n, s, t.Workbook), lw(n, s), fw(n, s, e, r), xw(n, s), pw(n, s, t, e), cw(n, s), hw(n, s, a), s["!margins"] && te(n, 476, Qv(s["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && uw(n, s), dw(n, s, e, a), te(
    n,
    130
    /* BrtEndSheet */
  ), n.end();
}
function vw(e) {
  var r = [], t = e.match(/^<c:numCache>/), a;
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(i) {
    var s = i.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    s && (r[+s[1]] = t ? +s[2] : s[2]);
  });
  var n = ze((e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1]);
  return (e.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(i) {
    a = i.replace(/<.*?>/g, "");
  }), [r, n, a];
}
function ww(e, r, t, a, n, i) {
  var s = i || { "!type": "chart" };
  if (!e) return i;
  var o = 0, f = 0, c = "A", l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } };
  return (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(u) {
    var h = vw(u);
    l.s.r = l.s.c = 0, l.e.c = o, c = ct(o), h[0].forEach(function(d, m) {
      s[c + wt(m)] = { t: "n", v: d, z: h[1] }, f = m;
    }), l.e.r < f && (l.e.r = f), ++o;
  }), o > 0 && (s["!ref"] = Ce(l)), s;
}
function yw(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s, o = e.match(bl);
  return o && M0(o[0], i, n, t), (s = e.match(/drawing r:id="(.*?)"/)) && (i["!rel"] = s[1]), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
function _w(e, r) {
  e.l += 10;
  var t = zt(e);
  return { name: t };
}
function kw(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s = !1;
  return ta(e, function(f, c, l) {
    switch (l) {
      case 550:
        i["!rel"] = f;
        break;
      case 651:
        n.Sheets[t] || (n.Sheets[t] = {}), f.name && (n.Sheets[t].CodeName = f.name);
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
var U0 = [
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
], Sw = [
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
], Ew = [
  //['state', 'visible']
], Tw = [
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
function of(e, r) {
  for (var t = 0; t != e.length; ++t)
    for (var a = e[t], n = 0; n != r.length; ++n) {
      var i = r[n];
      if (a[i[0]] == null) a[i[0]] = i[1];
      else switch (i[2]) {
        case "bool":
          typeof a[i[0]] == "string" && (a[i[0]] = tt(a[i[0]]));
          break;
        case "int":
          typeof a[i[0]] == "string" && (a[i[0]] = parseInt(a[i[0]], 10));
          break;
      }
    }
}
function ff(e, r) {
  for (var t = 0; t != r.length; ++t) {
    var a = r[t];
    if (e[a[0]] == null) e[a[0]] = a[1];
    else switch (a[2]) {
      case "bool":
        typeof e[a[0]] == "string" && (e[a[0]] = tt(e[a[0]]));
        break;
      case "int":
        typeof e[a[0]] == "string" && (e[a[0]] = parseInt(e[a[0]], 10));
        break;
    }
  }
}
function Il(e) {
  ff(e.WBProps, U0), ff(e.CalcPr, Tw), of(e.WBView, Sw), of(e.Sheets, Ew), un.date1904 = tt(e.WBProps.date1904);
}
function Fw(e) {
  return !e.Workbook || !e.Workbook.WBProps ? "false" : tt(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var bw = /* @__PURE__ */ "][*?/\\".split("");
function Ol(e, r) {
  if (e.length > 31)
    throw new Error("Sheet names cannot exceed 31 chars");
  var t = !0;
  return bw.forEach(function(a) {
    if (e.indexOf(a) != -1)
      throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
  }), t;
}
function Aw(e, r, t) {
  e.forEach(function(a, n) {
    Ol(a);
    for (var i = 0; i < n; ++i) if (a == e[i]) throw new Error("Duplicate Sheet Name: " + a);
    if (t) {
      var s = r && r[n] && r[n].CodeName || a;
      if (s.charCodeAt(0) == 95 && s.length > 22) throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function Cw(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var r = e.Workbook && e.Workbook.Sheets || [];
  Aw(e.SheetNames, r, !!e.vbaraw);
  for (var t = 0; t < e.SheetNames.length; ++t) F2(e.Sheets[e.SheetNames[t]], e.SheetNames[t], t);
}
var Bw = /<\w+:workbook/;
function Iw(e, r) {
  if (!e) throw new Error("Could not find file");
  var t = (
    /*::(*/
    { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, Names: [], xmlns: "" }
  ), a = !1, n = "xmlns", i = {}, s = 0;
  if (e.replace(Ht, function(f, c) {
    var l = Te(f);
    switch (Ur(l[0])) {
      case "<?xml":
        break;
      case "<workbook":
        f.match(Bw) && (n = "xmlns" + f.match(/<(\w+):/)[1]), t.xmlns = l[n];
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
        U0.forEach(function(u) {
          if (l[u[0]] != null)
            switch (u[2]) {
              case "bool":
                t.WBProps[u[0]] = tt(l[u[0]]);
                break;
              case "int":
                t.WBProps[u[0]] = parseInt(l[u[0]], 10);
                break;
              default:
                t.WBProps[u[0]] = l[u[0]];
            }
        }), l.codeName && (t.WBProps.CodeName = Ze(l.codeName));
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
        delete l.state, l.name = ze(Ze(l.name)), delete l[0], t.Sheets.push(l);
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
        i = {}, i.Name = Ze(l.name), l.comment && (i.Comment = l.comment), l.localSheetId && (i.Sheet = +l.localSheetId), tt(l.hidden || "0") && (i.Hidden = !0), s = c + f.length;
        break;
      case "</definedName>":
        i.Ref = ze(Ze(e.slice(s, c))), t.Names.push(i);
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
    return f;
  }), $a.indexOf(t.xmlns) === -1) throw new Error("Unknown Namespace: " + t.xmlns);
  return Il(t), t;
}
function Nl(e) {
  var r = [yt];
  r[r.length] = le("workbook", null, {
    xmlns: $a[0],
    //'xmlns:mx': XMLNS.mx,
    //'xmlns:s': XMLNS_main[0],
    "xmlns:r": Tt.r
  });
  var t = e.Workbook && (e.Workbook.Names || []).length > 0, a = { codeName: "ThisWorkbook" };
  e.Workbook && e.Workbook.WBProps && (U0.forEach(function(o) {
    e.Workbook.WBProps[o[0]] != null && e.Workbook.WBProps[o[0]] != o[1] && (a[o[0]] = e.Workbook.WBProps[o[0]]);
  }), e.Workbook.WBProps.CodeName && (a.codeName = e.Workbook.WBProps.CodeName, delete a.CodeName)), r[r.length] = le("workbookPr", null, a);
  var n = e.Workbook && e.Workbook.Sheets || [], i = 0;
  if (n && n[0] && n[0].Hidden) {
    for (r[r.length] = "<bookViews>", i = 0; i != e.SheetNames.length && !(!n[i] || !n[i].Hidden); ++i)
      ;
    i == e.SheetNames.length && (i = 0), r[r.length] = '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>', r[r.length] = "</bookViews>";
  }
  for (r[r.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: Je(e.SheetNames[i].slice(0, 31)) };
    if (s.sheetId = "" + (i + 1), s["r:id"] = "rId" + (i + 1), n[i]) switch (n[i].Hidden) {
      case 1:
        s.state = "hidden";
        break;
      case 2:
        s.state = "veryHidden";
        break;
    }
    r[r.length] = le("sheet", null, s);
  }
  return r[r.length] = "</sheets>", t && (r[r.length] = "<definedNames>", e.Workbook && e.Workbook.Names && e.Workbook.Names.forEach(function(o) {
    var f = { name: o.Name };
    o.Comment && (f.comment = o.Comment), o.Sheet != null && (f.localSheetId = "" + o.Sheet), o.Hidden && (f.hidden = "1"), o.Ref && (r[r.length] = le("definedName", Je(o.Ref), f));
  }), r[r.length] = "</definedNames>"), r.length > 2 && (r[r.length] = "</workbook>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function Ow(e, r) {
  var t = {};
  return t.Hidden = e.read_shift(4), t.iTabID = e.read_shift(4), t.strRelID = js(e), t.name = zt(e), t;
}
function Nw(e, r) {
  return r || (r = Z(127)), r.write_shift(4, e.Hidden), r.write_shift(4, e.iTabID), E0(e.strRelID, r), Ct(e.name.slice(0, 31), r), r.length > r.l ? r.slice(0, r.l) : r;
}
function Dw(e, r) {
  var t = {}, a = e.read_shift(4);
  t.defaultThemeVersion = e.read_shift(4);
  var n = r > 8 ? zt(e) : "";
  return n.length > 0 && (t.CodeName = n), t.autoCompressPictures = !!(a & 65536), t.backupFile = !!(a & 64), t.checkCompatibility = !!(a & 4096), t.date1904 = !!(a & 1), t.filterPrivacy = !!(a & 8), t.hidePivotFieldList = !!(a & 1024), t.promptedSolutions = !!(a & 16), t.publishItems = !!(a & 2048), t.refreshAllConnections = !!(a & 262144), t.saveExternalLinkValues = !!(a & 128), t.showBorderUnselectedTables = !!(a & 4), t.showInkAnnotation = !!(a & 32), t.showObjects = ["all", "placeholders", "none"][a >> 13 & 3], t.showPivotChartFilter = !!(a & 32768), t.updateLinks = ["userSet", "never", "always"][a >> 8 & 3], t;
}
function Pw(e, r) {
  r || (r = Z(72));
  var t = 0;
  return e && e.filterPrivacy && (t |= 8), r.write_shift(4, t), r.write_shift(4, 0), Ec(e && e.CodeName || "ThisWorkbook", r), r.slice(0, r.l);
}
function Rw(e, r) {
  var t = {};
  return e.read_shift(4), t.ArchID = e.read_shift(4), e.l += r - 8, t;
}
function Lw(e, r, t) {
  var a = e.l + r;
  e.l += 4, e.l += 1;
  var n = e.read_shift(4), i = d1(e), s = y2(e, 0, t), o = S0(e);
  e.l = a;
  var f = { Name: i, Ptg: s };
  return n < 268435455 && (f.Sheet = n), o && (f.Comment = o), f;
}
function Mw(e, r) {
  var t = { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, xmlns: "" }, a = [], n = !1;
  r || (r = {}), r.biff = 12;
  var i = [], s = [[]];
  return s.SheetNames = [], s.XTI = [], si[16] = { n: "BrtFRTArchID$", f: Rw }, ta(e, function(f, c, l) {
    switch (l) {
      case 156:
        s.SheetNames.push(f.name), t.Sheets.push(f);
        break;
      case 153:
        t.WBProps = f;
        break;
      case 39:
        f.Sheet != null && (r.SID = f.Sheet), f.Ref = Lt(f.Ptg, null, null, s, r), delete r.SID, delete f.Ptg, i.push(f);
        break;
      case 1036:
        break;
      case 357:
      case 358:
      case 355:
      case 667:
        s[0].length ? s.push([l, f]) : s[0] = [l, f], s[s.length - 1].XTI = [];
        break;
      case 362:
        s.length === 0 && (s[0] = [], s[0].XTI = []), s[s.length - 1].XTI = s[s.length - 1].XTI.concat(f), s.XTI = s.XTI.concat(f);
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
  }, r), Il(t), t.Names = i, t.supbooks = s, t;
}
function Uw(e, r) {
  te(
    e,
    143
    /* BrtBeginBundleShs */
  );
  for (var t = 0; t != r.SheetNames.length; ++t) {
    var a = r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[t] && r.Workbook.Sheets[t].Hidden || 0, n = { Hidden: a, iTabID: t + 1, strRelID: "rId" + (t + 1), name: r.SheetNames[t] };
    te(e, 156, Nw(n));
  }
  te(
    e,
    144
    /* BrtEndBundleShs */
  );
}
function $w(e, r) {
  r || (r = Z(127));
  for (var t = 0; t != 4; ++t) r.write_shift(4, 0);
  return Ct("SheetJS", r), Ct(Ui.version, r), Ct(Ui.version, r), Ct("7262", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function zw(e, r) {
  r || (r = Z(29)), r.write_shift(-4, 0), r.write_shift(-4, 460), r.write_shift(4, 28800), r.write_shift(4, 17600), r.write_shift(4, 500), r.write_shift(4, e), r.write_shift(4, e);
  var t = 120;
  return r.write_shift(1, t), r.length > r.l ? r.slice(0, r.l) : r;
}
function Ww(e, r) {
  if (!(!r.Workbook || !r.Workbook.Sheets)) {
    for (var t = r.Workbook.Sheets, a = 0, n = -1, i = -1; a < t.length; ++a)
      !t[a] || !t[a].Hidden && n == -1 ? n = a : t[a].Hidden == 1 && i == -1 && (i = a);
    i > n || (te(
      e,
      135
      /* BrtBeginBookViews */
    ), te(e, 158, zw(n)), te(
      e,
      136
      /* BrtEndBookViews */
    ));
  }
}
function Hw(e, r) {
  var t = Qt();
  return te(
    t,
    131
    /* BrtBeginBook */
  ), te(t, 128, $w()), te(t, 153, Pw(e.Workbook && e.Workbook.WBProps || null)), Ww(t, e), Uw(t, e), te(
    t,
    132
    /* BrtEndBook */
  ), t.end();
}
function Vw(e, r, t) {
  return r.slice(-4) === ".bin" ? Mw(e, t) : Iw(e, t);
}
function jw(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? sw(e, a, t, n, i, s, o) : L2(e, a, t, n, i, s, o);
}
function Gw(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? kw(e, a, t, n, i) : yw(e, a, t, n, i);
}
function Xw(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? Kx() : Jx();
}
function Yw(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? Xx() : Yx();
}
function Kw(e, r, t, a) {
  return r.slice(-4) === ".bin" ? Vm(e, t, a) : Om(e, t, a);
}
function Jw(e, r, t) {
  return dl(e, t);
}
function Zw(e, r, t) {
  return r.slice(-4) === ".bin" ? Zp(e, t) : Yp(e, t);
}
function qw(e, r, t) {
  return r.slice(-4) === ".bin" ? Wx(e, t) : Nx(e, t);
}
function Qw(e, r, t) {
  return r.slice(-4) === ".bin" ? Bx(e) : Ax(e);
}
function ey(e, r, t, a) {
  return t.slice(-4) === ".bin" ? Ix(e, r, t, a) : void 0;
}
function ty(e, r, t) {
  return r.slice(-4) === ".bin" ? Tx(e, r, t) : bx(e, r, t);
}
function ry(e, r, t) {
  return (r.slice(-4) === ".bin" ? Hw : Nl)(e);
}
function ay(e, r, t, a, n) {
  return (r.slice(-4) === ".bin" ? gw : Al)(e, t, a, n);
}
function ny(e, r, t) {
  return (r.slice(-4) === ".bin" ? ex : ul)(e, t);
}
function iy(e, r, t) {
  return (r.slice(-4) === ".bin" ? em : al)(e, t);
}
function sy(e, r, t) {
  return (r.slice(-4) === ".bin" ? Hx : xl)(e);
}
function oy(e) {
  return (e.slice(-4) === ".bin" ? Fx : pl)();
}
var Dl = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, Pl = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function Er(e, r) {
  var t = e.split(/\s+/), a = [];
  if (a[0] = t[0], t.length === 1) return a;
  var n = e.match(Dl), i, s, o, f;
  if (n) for (f = 0; f != n.length; ++f)
    i = n[f].match(Pl), (s = i[1].indexOf(":")) === -1 ? a[i[1]] = i[2].slice(1, i[2].length - 1) : (i[1].slice(0, 6) === "xmlns:" ? o = "xmlns" + i[1].slice(6) : o = i[1].slice(s + 1), a[o] = i[2].slice(1, i[2].length - 1));
  return a;
}
function fy(e) {
  var r = e.split(/\s+/), t = {};
  if (r.length === 1) return t;
  var a = e.match(Dl), n, i, s, o;
  if (a) for (o = 0; o != a.length; ++o)
    n = a[o].match(Pl), (i = n[1].indexOf(":")) === -1 ? t[n[1]] = n[2].slice(1, n[2].length - 1) : (n[1].slice(0, 6) === "xmlns:" ? s = "xmlns" + n[1].slice(6) : s = n[1].slice(i + 1), t[s] = n[2].slice(1, n[2].length - 1));
  return t;
}
var jn;
function cy(e, r) {
  var t = jn[e] || ze(e);
  return t === "General" ? Na(r) : kr(t, r);
}
function ly(e, r, t, a) {
  var n = a;
  switch ((t[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      n = tt(a);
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
      n = rt(a);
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
  e[ze(r)] = n;
}
function uy(e, r, t) {
  if (e.t !== "z") {
    if (!t || t.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || ra[e.v] : r === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Zn(e.v) : e.w = Na(e.v) : e.w = cy(r || "General", e.v);
    } catch (i) {
      if (t.WTF) throw i;
    }
    try {
      var a = jn[r] || r || "General";
      if (t.cellNF && (e.z = a), t.cellDates && e.t == "n" && gn(a)) {
        var n = Ea(e.v);
        n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
      }
    } catch (i) {
      if (t.WTF) throw i;
    }
  }
}
function hy(e, r, t) {
  if (t.cellStyles && r.Interior) {
    var a = r.Interior;
    a.Pattern && (a.patternType = Em[a.Pattern] || a.Pattern);
  }
  e[r.ID] = r;
}
function dy(e, r, t, a, n, i, s, o, f, c) {
  var l = "General", u = a.StyleID, h = {};
  c = c || {};
  var d = [], m = 0;
  for (u === void 0 && o && (u = o.StyleID), u === void 0 && s && (u = s.StyleID); i[u] !== void 0 && (i[u].nf && (l = i[u].nf), i[u].Interior && d.push(i[u].Interior), !!i[u].Parent); )
    u = i[u].Parent;
  switch (t.Type) {
    case "Boolean":
      a.t = "b", a.v = tt(e);
      break;
    case "String":
      a.t = "s", a.r = Eo(ze(e)), a.v = e.indexOf("<") > -1 ? ze(r || e).replace(/<.*?>/g, "") : a.r;
      break;
    case "DateTime":
      e.slice(-1) != "Z" && (e += "Z"), a.v = (rt(e) - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1e3), a.v !== a.v ? a.v = ze(e) : a.v < 60 && (a.v = a.v - 1), (!l || l == "General") && (l = "yyyy-mm-dd");
    case "Number":
      a.v === void 0 && (a.v = +e), a.t || (a.t = "n");
      break;
    case "Error":
      a.t = "e", a.v = Cc[e], c.cellText !== !1 && (a.w = e);
      break;
    default:
      e == "" && r == "" ? a.t = "z" : (a.t = "s", a.v = Eo(r || e));
      break;
  }
  if (uy(a, l, c), c.cellFormula !== !1)
    if (a.Formula) {
      var p = ze(a.Formula);
      p.charCodeAt(0) == 61 && (p = p.slice(1)), a.f = ln(p, n), delete a.Formula, a.ArrayRange == "RC" ? a.F = ln("RC:RC", n) : a.ArrayRange && (a.F = ln(a.ArrayRange, n), f.push([We(a.F), a.F]));
    } else
      for (m = 0; m < f.length; ++m)
        n.r >= f[m][0].s.r && n.r <= f[m][0].e.r && n.c >= f[m][0].s.c && n.c <= f[m][0].e.c && (a.F = f[m][1]);
  c.cellStyles && (d.forEach(function(x) {
    !h.patternType && x.patternType && (h.patternType = x.patternType);
  }), a.s = h), a.StyleID !== void 0 && (a.ixfe = a.StyleID);
}
function py(e) {
  e.t = e.v || "", e.t = e.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), e.v = e.w = e.ixfe = void 0;
}
function As(e, r) {
  var t = r || {};
  vn();
  var a = Pn(g0(e));
  (t.type == "binary" || t.type == "array" || t.type == "base64") && (a = Ze(a));
  var n = a.slice(0, 1024).toLowerCase(), i = !1;
  if (n = n.replace(/".*?"/g, ""), (n.indexOf(">") & 1023) > Math.min(n.indexOf(",") & 1023, n.indexOf(";") & 1023)) {
    var s = at(t);
    return s.type = "string", dn.to_workbook(a, s);
  }
  if (n.indexOf("<?xml") == -1 && ["html", "table", "head", "meta", "script", "style", "div"].forEach(function(pt) {
    n.indexOf("<" + pt) >= 0 && (i = !0);
  }), i) return Qy(a, t);
  jn = {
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
  var o, f = [], c, l = {}, u = [], h = t.dense ? [] : {}, d = "", m = {}, p = {}, x = Er('<Data ss:Type="String">'), v = 0, y = 0, g = 0, b = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, _ = {}, k = {}, S = "", R = 0, T = [], B = {}, P = {}, D = 0, W = [], se = [], z = {}, ee = [], re, Le = !1, H = [], ke = [], Fe = {}, N = 0, U = 0, L = { Sheets: [], WBProps: { date1904: !1 } }, M = {};
  ei.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "");
  for (var Q = ""; o = ei.exec(a); ) switch (o[3] = (Q = o[3]).toLowerCase()) {
    case "data":
      if (Q == "data") {
        if (o[1] === "/") {
          if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
        } else o[0].charAt(o[0].length - 2) !== "/" && f.push([o[3], !0]);
        break;
      }
      if (f[f.length - 1][1]) break;
      o[1] === "/" ? dy(a.slice(v, o.index), S, x, f[f.length - 1][0] == /*"Comment"*/
      "comment" ? z : m, { c: y, r: g }, _, ee[y], p, H, t) : (S = "", x = Er(o[0]), v = o.index + o[0].length);
      break;
    case "cell":
      if (o[1] === "/")
        if (se.length > 0 && (m.c = se), (!t.sheetRows || t.sheetRows > g) && m.v !== void 0 && (t.dense ? (h[g] || (h[g] = []), h[g][y] = m) : h[ct(y) + wt(g)] = m), m.HRef && (m.l = { Target: ze(m.HRef) }, m.HRefScreenTip && (m.l.Tooltip = m.HRefScreenTip), delete m.HRef, delete m.HRefScreenTip), (m.MergeAcross || m.MergeDown) && (N = y + (parseInt(m.MergeAcross, 10) | 0), U = g + (parseInt(m.MergeDown, 10) | 0), T.push({ s: { c: y, r: g }, e: { c: N, r: U } })), !t.sheetStubs)
          m.MergeAcross ? y = N + 1 : ++y;
        else if (m.MergeAcross || m.MergeDown) {
          for (var fe = y; fe <= N; ++fe)
            for (var ce = g; ce <= U; ++ce)
              (fe > y || ce > g) && (t.dense ? (h[ce] || (h[ce] = []), h[ce][fe] = { t: "z" }) : h[ct(fe) + wt(ce)] = { t: "z" });
          y = N + 1;
        } else ++y;
      else
        m = fy(o[0]), m.Index && (y = +m.Index - 1), y < b.s.c && (b.s.c = y), y > b.e.c && (b.e.c = y), o[0].slice(-2) === "/>" && ++y, se = [];
      break;
    case "row":
      o[1] === "/" || o[0].slice(-2) === "/>" ? (g < b.s.r && (b.s.r = g), g > b.e.r && (b.e.r = g), o[0].slice(-2) === "/>" && (p = Er(o[0]), p.Index && (g = +p.Index - 1)), y = 0, ++g) : (p = Er(o[0]), p.Index && (g = +p.Index - 1), Fe = {}, (p.AutoFitHeight == "0" || p.Height) && (Fe.hpx = parseInt(p.Height, 10), Fe.hpt = ii(Fe.hpx), ke[g] = Fe), p.Hidden == "1" && (Fe.hidden = !0, ke[g] = Fe));
      break;
    case "worksheet":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
        u.push(d), b.s.r <= b.e.r && b.s.c <= b.e.c && (h["!ref"] = Ce(b), t.sheetRows && t.sheetRows <= b.e.r && (h["!fullref"] = h["!ref"], b.e.r = t.sheetRows - 1, h["!ref"] = Ce(b))), T.length && (h["!merges"] = T), ee.length > 0 && (h["!cols"] = ee), ke.length > 0 && (h["!rows"] = ke), l[d] = h;
      } else
        b = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, g = y = 0, f.push([o[3], !1]), c = Er(o[0]), d = ze(c.Name), h = t.dense ? [] : {}, T = [], H = [], ke = [], M = { name: d, Hidden: 0 }, L.Sheets.push(M);
      break;
    case "table":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
      } else {
        if (o[0].slice(-2) == "/>") break;
        f.push([o[3], !1]), ee = [], Le = !1;
      }
      break;
    case "style":
      o[1] === "/" ? hy(_, k, t) : k = Er(o[0]);
      break;
    case "numberformat":
      k.nf = ze(Er(o[0]).Format || "General"), jn[k.nf] && (k.nf = jn[k.nf]);
      for (var ie = 0; ie != 392 && Se[ie] != k.nf; ++ie) ;
      if (ie == 392) {
        for (ie = 57; ie != 392; ++ie) if (Se[ie] == null) {
          Kr(k.nf, ie);
          break;
        }
      }
      break;
    case "column":
      if (f[f.length - 1][0] !== /*'Table'*/
      "table") break;
      if (re = Er(o[0]), re.Hidden && (re.hidden = !0, delete re.Hidden), re.Width && (re.wpx = parseInt(re.Width, 10)), !Le && re.wpx > 10) {
        Le = !0, Mt = cl;
        for (var ae = 0; ae < ee.length; ++ae) ee[ae] && ua(ee[ae]);
      }
      Le && ua(re), ee[re.Index - 1 || ee.length] = re;
      for (var Ie = 0; Ie < +re.Span; ++Ie) ee[ee.length] = at(re);
      break;
    case "namedrange":
      if (o[1] === "/") break;
      L.Names || (L.Names = []);
      var O = Te(o[0]), et = {
        Name: O.Name,
        Ref: ln(O.RefersTo.slice(1), { r: 0, c: 0 })
      };
      L.Sheets.length > 0 && (et.Sheet = L.Sheets.length - 1), L.Names.push(et);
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
      if (o[0].slice(-2) === "/>") break;
      o[1] === "/" ? S += a.slice(R, o.index) : R = o.index + o[0].length;
      break;
    case "interior":
      if (!t.cellStyles) break;
      k.Interior = Er(o[0]);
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
      if (o[0].slice(-2) === "/>") break;
      o[1] === "/" ? M1(B, Q, a.slice(D, o.index)) : D = o.index + o[0].length;
      break;
    case "paragraphs":
      break;
    case "styles":
    case "workbook":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
      } else f.push([o[3], !1]);
      break;
    case "comment":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
        py(z), se.push(z);
      } else
        f.push([o[3], !1]), c = Er(o[0]), z = { a: c.Author };
      break;
    case "autofilter":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
      } else if (o[0].charAt(o[0].length - 2) !== "/") {
        var Ue = Er(o[0]);
        h["!autofilter"] = { ref: ln(Ue.Range).replace(/\$/g, "") }, f.push([o[3], !0]);
      }
      break;
    case "name":
      break;
    case "datavalidation":
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
      } else
        o[0].charAt(o[0].length - 2) !== "/" && f.push([o[3], !0]);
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
      if (o[1] === "/") {
        if ((c = f.pop())[0] !== o[3]) throw new Error("Bad state: " + c.join("|"));
      } else o[0].charAt(o[0].length - 2) !== "/" && f.push([o[3], !0]);
      break;
    case "null":
      break;
    default:
      if (f.length == 0 && o[3] == "document" || f.length == 0 && o[3] == "uof") return df(a, t);
      var qe = !0;
      switch (f[f.length - 1][0]) {
        case "officedocumentsettings":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "componentoptions":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "excelworkbook":
          switch (o[3]) {
            case "date1904":
              L.WBProps.date1904 = !0;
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
              qe = !1;
          }
          break;
        case "workbookoptions":
          switch (o[3]) {
            case "owcversion":
              break;
            case "height":
              break;
            case "width":
              break;
            default:
              qe = !1;
          }
          break;
        case "worksheetoptions":
          switch (o[3]) {
            case "visible":
              if (o[0].slice(-2) !== "/>") if (o[1] === "/") switch (a.slice(D, o.index)) {
                case "SheetHidden":
                  M.Hidden = 1;
                  break;
                case "SheetVeryHidden":
                  M.Hidden = 2;
                  break;
              }
              else D = o.index + o[0].length;
              break;
            case "header":
              h["!margins"] || Ia(h["!margins"] = {}, "xlml"), isNaN(+Te(o[0]).Margin) || (h["!margins"].header = +Te(o[0]).Margin);
              break;
            case "footer":
              h["!margins"] || Ia(h["!margins"] = {}, "xlml"), isNaN(+Te(o[0]).Margin) || (h["!margins"].footer = +Te(o[0]).Margin);
              break;
            case "pagemargins":
              var Re = Te(o[0]);
              h["!margins"] || Ia(h["!margins"] = {}, "xlml"), isNaN(+Re.Top) || (h["!margins"].top = +Re.Top), isNaN(+Re.Left) || (h["!margins"].left = +Re.Left), isNaN(+Re.Right) || (h["!margins"].right = +Re.Right), isNaN(+Re.Bottom) || (h["!margins"].bottom = +Re.Bottom);
              break;
            case "displayrighttoleft":
              L.Views || (L.Views = []), L.Views[0] || (L.Views[0] = {}), L.Views[0].RTL = !0;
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
              qe = !1;
          }
          break;
        case "pivottable":
        case "pivotcache":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "pagebreaks":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "autofilter":
          switch (o[3]) {
            case "autofiltercolumn":
              break;
            case "autofiltercondition":
              break;
            case "autofilterand":
              break;
            case "autofilteror":
              break;
            default:
              qe = !1;
          }
          break;
        case "querytable":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "datavalidation":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "sorting":
        case "conditionalformatting":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "mapinfo":
        case "schema":
        case "data":
          switch (o[3]) {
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
              qe = !1;
          }
          break;
        case "smarttags":
          break;
        default:
          qe = !1;
          break;
      }
      if (qe || o[3].match(/!\[CDATA/)) break;
      if (!f[f.length - 1][1]) throw "Unrecognized tag: " + o[3] + "|" + f.join("|");
      if (f[f.length - 1][0] === /*'CustomDocumentProperties'*/
      "customdocumentproperties") {
        if (o[0].slice(-2) === "/>") break;
        o[1] === "/" ? ly(P, Q, W, a.slice(D, o.index)) : (W = o, D = o.index + o[0].length);
        break;
      }
      if (t.WTF) throw "Unrecognized tag: " + o[3] + "|" + f.join("|");
  }
  var pe = {};
  return !t.bookSheets && !t.bookProps && (pe.Sheets = l), pe.SheetNames = u, pe.Workbook = L, pe.SSF = at(Se), pe.Props = B, pe.Custprops = P, pe;
}
function qs(e, r) {
  switch (z0(r = r || {}), r.type || "base64") {
    case "base64":
      return As(fr(e), r);
    case "binary":
    case "buffer":
    case "file":
      return As(e, r);
    case "array":
      return As(xa(e), r);
  }
}
function my(e, r) {
  var t = [];
  return e.Props && t.push(U1(e.Props, r)), e.Custprops && t.push($1(e.Props, e.Custprops)), t.join("");
}
function xy() {
  return "";
}
function gy(e, r) {
  var t = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return r.cellXfs.forEach(function(a, n) {
    var i = [];
    i.push(le("NumberFormat", null, { "ss:Format": Je(Se[a.numFmtId]) }));
    var s = (
      /*::(*/
      { "ss:ID": "s" + (21 + n) }
    );
    t.push(le("Style", i.join(""), s));
  }), le("Styles", t.join(""));
}
function Rl(e) {
  return le("NamedRange", null, { "ss:Name": e.Name, "ss:RefersTo": "=" + P0(e.Ref, { r: 0, c: 0 }) });
}
function vy(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var r = e.Workbook.Names, t = [], a = 0; a < r.length; ++a) {
    var n = r[a];
    n.Sheet == null && (n.Name.match(/^_xlfn\./) || t.push(Rl(n)));
  }
  return le("Names", t.join(""));
}
function wy(e, r, t, a) {
  if (!e || !((a || {}).Workbook || {}).Names) return "";
  for (var n = a.Workbook.Names, i = [], s = 0; s < n.length; ++s) {
    var o = n[s];
    o.Sheet == t && (o.Name.match(/^_xlfn\./) || i.push(Rl(o)));
  }
  return i.join("");
}
function yy(e, r, t, a) {
  if (!e) return "";
  var n = [];
  if (e["!margins"] && (n.push("<PageSetup>"), e["!margins"].header && n.push(le("Header", null, { "x:Margin": e["!margins"].header })), e["!margins"].footer && n.push(le("Footer", null, { "x:Margin": e["!margins"].footer })), n.push(le("PageMargins", null, {
    "x:Bottom": e["!margins"].bottom || "0.75",
    "x:Left": e["!margins"].left || "0.7",
    "x:Right": e["!margins"].right || "0.7",
    "x:Top": e["!margins"].top || "0.75"
  })), n.push("</PageSetup>")), a && a.Workbook && a.Workbook.Sheets && a.Workbook.Sheets[t])
    if (a.Workbook.Sheets[t].Hidden) n.push(le("Visible", a.Workbook.Sheets[t].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
    else {
      for (var i = 0; i < t && !(a.Workbook.Sheets[i] && !a.Workbook.Sheets[i].Hidden); ++i) ;
      i == t && n.push("<Selected/>");
    }
  return ((((a || {}).Workbook || {}).Views || [])[0] || {}).RTL && n.push("<DisplayRightToLeft/>"), e["!protect"] && (n.push(Ot("ProtectContents", "True")), e["!protect"].objects && n.push(Ot("ProtectObjects", "True")), e["!protect"].scenarios && n.push(Ot("ProtectScenarios", "True")), e["!protect"].selectLockedCells != null && !e["!protect"].selectLockedCells ? n.push(Ot("EnableSelection", "NoSelection")) : e["!protect"].selectUnlockedCells != null && !e["!protect"].selectUnlockedCells && n.push(Ot("EnableSelection", "UnlockedCells")), [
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
  })), n.length == 0 ? "" : le("WorksheetOptions", n.join(""), { xmlns: ar.x });
}
function _y(e) {
  return e.map(function(r) {
    var t = Wh(r.t || ""), a = le("ss:Data", t, { xmlns: "http://www.w3.org/TR/REC-html40" });
    return le("Comment", a, { "ss:Author": r.a });
  }).join("");
}
function ky(e, r, t, a, n, i, s) {
  if (!e || e.v == null && e.f == null) return "";
  var o = {};
  if (e.f && (o["ss:Formula"] = "=" + Je(P0(e.f, s))), e.F && e.F.slice(0, r.length) == r) {
    var f = lt(e.F.slice(r.length + 1));
    o["ss:ArrayRange"] = "RC:R" + (f.r == s.r ? "" : "[" + (f.r - s.r) + "]") + "C" + (f.c == s.c ? "" : "[" + (f.c - s.c) + "]");
  }
  if (e.l && e.l.Target && (o["ss:HRef"] = Je(e.l.Target), e.l.Tooltip && (o["x:HRefScreenTip"] = Je(e.l.Tooltip))), t["!merges"])
    for (var c = t["!merges"], l = 0; l != c.length; ++l)
      c[l].s.c != s.c || c[l].s.r != s.r || (c[l].e.c > c[l].s.c && (o["ss:MergeAcross"] = c[l].e.c - c[l].s.c), c[l].e.r > c[l].s.r && (o["ss:MergeDown"] = c[l].e.r - c[l].s.r));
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
      u = "Error", h = ra[e.v];
      break;
    case "d":
      u = "DateTime", h = new Date(e.v).toISOString(), e.z == null && (e.z = e.z || Se[14]);
      break;
    case "s":
      u = "String", h = zh(e.v || "");
      break;
  }
  var d = va(a.cellXfs, e, a);
  o["ss:StyleID"] = "s" + (21 + d), o["ss:Index"] = s.c + 1;
  var m = e.v != null ? h : "", p = e.t == "z" ? "" : '<Data ss:Type="' + u + '">' + m + "</Data>";
  return (e.c || []).length > 0 && (p += _y(e.c)), le("Cell", p, o);
}
function Sy(e, r) {
  var t = '<Row ss:Index="' + (e + 1) + '"';
  return r && (r.hpt && !r.hpx && (r.hpx = pn(r.hpt)), r.hpx && (t += ' ss:AutoFitHeight="0" ss:Height="' + r.hpx + '"'), r.hidden && (t += ' ss:Hidden="1"')), t + ">";
}
function Ey(e, r, t, a) {
  if (!e["!ref"]) return "";
  var n = We(e["!ref"]), i = e["!merges"] || [], s = 0, o = [];
  e["!cols"] && e["!cols"].forEach(function(x, v) {
    ua(x);
    var y = !!x.width, g = ls(v, x), b = { "ss:Index": v + 1 };
    y && (b["ss:Width"] = ai(g.width)), x.hidden && (b["ss:Hidden"] = "1"), o.push(le("Column", null, b));
  });
  for (var f = Array.isArray(e), c = n.s.r; c <= n.e.r; ++c) {
    for (var l = [Sy(c, (e["!rows"] || [])[c])], u = n.s.c; u <= n.e.c; ++u) {
      var h = !1;
      for (s = 0; s != i.length; ++s)
        if (!(i[s].s.c > u) && !(i[s].s.r > c) && !(i[s].e.c < u) && !(i[s].e.r < c)) {
          (i[s].s.c != u || i[s].s.r != c) && (h = !0);
          break;
        }
      if (!h) {
        var d = { r: c, c: u }, m = Ee(d), p = f ? (e[c] || [])[u] : e[m];
        l.push(ky(p, m, e, r, t, a, d));
      }
    }
    l.push("</Row>"), l.length > 2 && o.push(l.join(""));
  }
  return o.join("");
}
function Ty(e, r, t) {
  var a = [], n = t.SheetNames[e], i = t.Sheets[n], s = i ? wy(i, r, e, t) : "";
  return s.length > 0 && a.push("<Names>" + s + "</Names>"), s = i ? Ey(i, r, e, t) : "", s.length > 0 && a.push("<Table>" + s + "</Table>"), a.push(yy(i, r, e, t)), a.join("");
}
function Fy(e, r) {
  r || (r = {}), e.SSF || (e.SSF = at(Se)), e.SSF && (vn(), as(e.SSF), r.revssf = is(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF, r.cellXfs = [], va(r.cellXfs, {}, { revssf: { General: 0 } }));
  var t = [];
  t.push(my(e, r)), t.push(xy()), t.push(""), t.push("");
  for (var a = 0; a < e.SheetNames.length; ++a)
    t.push(le("Worksheet", Ty(a, r, e), { "ss:Name": Je(e.SheetNames[a]) }));
  return t[2] = gy(e, r), t[3] = vy(e), yt + le("Workbook", t.join(""), {
    xmlns: ar.ss,
    "xmlns:o": ar.o,
    "xmlns:x": ar.x,
    "xmlns:ss": ar.ss,
    "xmlns:dt": ar.dt,
    "xmlns:html": ar.html
  });
}
function by(e) {
  var r = {}, t = e.content;
  if (t.l = 28, r.AnsiUserType = t.read_shift(0, "lpstr-ansi"), r.AnsiClipboardFormat = v1(t), t.length - t.l <= 4) return r;
  var a = t.read_shift(4);
  if (a == 0 || a > 40 || (t.l -= 4, r.Reserved1 = t.read_shift(0, "lpstr-ansi"), t.length - t.l <= 4) || (a = t.read_shift(4), a !== 1907505652) || (r.UnicodeClipboardFormat = w1(t), a = t.read_shift(4), a == 0 || a > 40)) return r;
  t.l -= 4, r.Reserved2 = t.read_shift(0, "lpwstr");
}
var Ay = [60, 1084, 2066, 2165, 2175];
function Cy(e, r, t, a, n) {
  var i = a, s = [], o = t.slice(t.l, t.l + i);
  if (n && n.enc && n.enc.insitu && o.length > 0) switch (e) {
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
      n.enc.insitu(o);
  }
  s.push(o), t.l += i;
  for (var f = Xr(t, t.l), c = Qs[f], l = 0; c != null && Ay.indexOf(f) > -1; )
    i = Xr(t, t.l + 2), l = t.l + 4, f == 2066 ? l += 4 : (f == 2165 || f == 2175) && (l += 12), o = t.slice(l, t.l + 4 + i), s.push(o), t.l += 4 + i, c = Qs[f = Xr(t, t.l)];
  var u = At(s);
  It(u, 0);
  var h = 0;
  u.lens = [];
  for (var d = 0; d < s.length; ++d)
    u.lens.push(h), h += s[d].length;
  if (u.length < a) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + u.length + " < " + a;
  return r.f(u, u.length, n);
}
function Pr(e, r, t) {
  if (e.t !== "z" && e.XF) {
    var a = 0;
    try {
      a = e.z || e.XF.numFmtId || 0, r.cellNF && (e.z = Se[a]);
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (!r || r.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || ra[e.v] : a === 0 || a == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Zn(e.v) : e.w = Na(e.v) : e.w = kr(a, e.v, { date1904: !!t, dateNF: r && r.dateNF });
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (r.cellDates && a && e.t == "n" && gn(Se[a] || String(a))) {
      var n = Ea(e.v);
      n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
    }
  }
}
function Ni(e, r, t) {
  return { v: e, ixfe: r, t };
}
function By(e, r) {
  var t = { opts: {} }, a = {}, n = r.dense ? [] : {}, i = {}, s = {}, o = null, f = [], c = "", l = {}, u, h = "", d, m, p, x, v = {}, y = [], g, b, _ = [], k = [], S = { Sheets: [], WBProps: { date1904: !1 }, Views: [{}] }, R = {}, T = function(Ne) {
    return Ne < 8 ? Aa[Ne] : Ne < 64 && k[Ne - 8] || Aa[Ne];
  }, B = function(Ne, mt, hr) {
    var Et = mt.XF.data;
    if (!(!Et || !Et.patternType || !hr || !hr.cellStyles)) {
      mt.s = {}, mt.s.patternType = Et.patternType;
      var wa;
      (wa = ri(T(Et.icvFore))) && (mt.s.fgColor = { rgb: wa }), (wa = ri(T(Et.icvBack))) && (mt.s.bgColor = { rgb: wa });
    }
  }, P = function(Ne, mt, hr) {
    if (!(Fe > 1) && !(hr.sheetRows && Ne.r >= hr.sheetRows)) {
      if (hr.cellStyles && mt.XF && mt.XF.data && B(Ne, mt, hr), delete mt.ixfe, delete mt.XF, u = Ne, h = Ee(Ne), (!s || !s.s || !s.e) && (s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }), Ne.r < s.s.r && (s.s.r = Ne.r), Ne.c < s.s.c && (s.s.c = Ne.c), Ne.r + 1 > s.e.r && (s.e.r = Ne.r + 1), Ne.c + 1 > s.e.c && (s.e.c = Ne.c + 1), hr.cellFormula && mt.f) {
        for (var Et = 0; Et < y.length; ++Et)
          if (!(y[Et][0].s.c > Ne.c || y[Et][0].s.r > Ne.r) && !(y[Et][0].e.c < Ne.c || y[Et][0].e.r < Ne.r)) {
            mt.F = Ce(y[Et][0]), (y[Et][0].s.c != Ne.c || y[Et][0].s.r != Ne.r) && delete mt.f, mt.f && (mt.f = "" + Lt(y[Et][1], s, Ne, H, D));
            break;
          }
      }
      hr.dense ? (n[Ne.r] || (n[Ne.r] = []), n[Ne.r][Ne.c] = mt) : n[h] = mt;
    }
  }, D = {
    enc: !1,
    // encrypted
    sbcch: 0,
    // cch in the preceding SupBook
    snames: [],
    // sheetnames
    sharedf: v,
    // shared formulae by address
    arrayf: y,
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
  r.password && (D.password = r.password);
  var W, se = [], z = [], ee = [], re = [], Le = !1, H = [];
  H.SheetNames = D.snames, H.sharedf = D.sharedf, H.arrayf = D.arrayf, H.names = [], H.XTI = [];
  var ke = 0, Fe = 0, N = 0, U = [], L = [], M;
  D.codepage = 1200, Ar(1200);
  for (var Q = !1; e.l < e.length - 1; ) {
    var fe = e.l, ce = e.read_shift(2);
    if (ce === 0 && ke === 10) break;
    var ie = e.l === e.length ? 0 : e.read_shift(2), ae = Qs[ce];
    if (ae && ae.f) {
      if (r.bookSheets && ke === 133 && ce !== 133)
        break;
      if (ke = ce, ae.r === 2 || ae.r == 12) {
        var Ie = e.read_shift(2);
        if (ie -= 2, !D.enc && Ie !== ce && ((Ie & 255) << 8 | Ie >> 8) !== ce) throw new Error("rt mismatch: " + Ie + "!=" + ce);
        ae.r == 12 && (e.l += 10, ie -= 10);
      }
      var O = {};
      if (ce === 10 ? O = /*::(*/
      ae.f(e, ie, D) : O = /*::(*/
      Cy(ce, ae, e, ie, D), Fe == 0 && [9, 521, 1033, 2057].indexOf(ke) === -1) continue;
      switch (ce) {
        case 34:
          t.opts.Date1904 = S.WBProps.date1904 = O;
          break;
        case 134:
          t.opts.WriteProtect = !0;
          break;
        case 47:
          if (D.enc || (e.l = 0), D.enc = O, !r.password) throw new Error("File is password-protected");
          if (O.valid == null) throw new Error("Encryption scheme unsupported");
          if (!O.valid) throw new Error("Password is incorrect");
          break;
        case 92:
          D.lastuser = O;
          break;
        case 66:
          var et = Number(O);
          switch (et) {
            case 21010:
              et = 1200;
              break;
            case 32768:
              et = 1e4;
              break;
            case 32769:
              et = 1252;
              break;
          }
          Ar(D.codepage = et), Q = !0;
          break;
        case 317:
          D.rrtabid = O;
          break;
        case 25:
          D.winlocked = O;
          break;
        case 439:
          t.opts.RefreshAll = O;
          break;
        case 12:
          t.opts.CalcCount = O;
          break;
        case 16:
          t.opts.CalcDelta = O;
          break;
        case 17:
          t.opts.CalcIter = O;
          break;
        case 13:
          t.opts.CalcMode = O;
          break;
        case 14:
          t.opts.CalcPrecision = O;
          break;
        case 95:
          t.opts.CalcSaveRecalc = O;
          break;
        case 15:
          D.CalcRefMode = O;
          break;
        case 2211:
          t.opts.FullCalc = O;
          break;
        case 129:
          O.fDialog && (n["!type"] = "dialog"), O.fBelow || ((n["!outline"] || (n["!outline"] = {})).above = !0), O.fRight || ((n["!outline"] || (n["!outline"] = {})).left = !0);
          break;
        case 224:
          _.push(O);
          break;
        case 430:
          H.push([O]), H[H.length - 1].XTI = [];
          break;
        case 35:
        case 547:
          H[H.length - 1].push(O);
          break;
        case 24:
        case 536:
          M = {
            Name: O.Name,
            Ref: Lt(O.rgce, s, null, H, D)
          }, O.itab > 0 && (M.Sheet = O.itab - 1), H.names.push(M), H[0] || (H[0] = [], H[0].XTI = []), H[H.length - 1].push(O), O.Name == "_xlnm._FilterDatabase" && O.itab > 0 && O.rgce && O.rgce[0] && O.rgce[0][0] && O.rgce[0][0][0] == "PtgArea3d" && (L[O.itab - 1] = { ref: Ce(O.rgce[0][0][1][2]) });
          break;
        case 22:
          D.ExternCount = O;
          break;
        case 23:
          H.length == 0 && (H[0] = [], H[0].XTI = []), H[H.length - 1].XTI = H[H.length - 1].XTI.concat(O), H.XTI = H.XTI.concat(O);
          break;
        case 2196:
          if (D.biff < 8) break;
          M != null && (M.Comment = O[1]);
          break;
        case 18:
          n["!protect"] = O;
          break;
        case 19:
          O !== 0 && D.WTF && console.error("Password verifier: " + O);
          break;
        case 133:
          i[O.pos] = O, D.snames.push(O.name);
          break;
        case 10:
          {
            if (--Fe) break;
            if (s.e) {
              if (s.e.r > 0 && s.e.c > 0) {
                if (s.e.r--, s.e.c--, n["!ref"] = Ce(s), r.sheetRows && r.sheetRows <= s.e.r) {
                  var Ue = s.e.r;
                  s.e.r = r.sheetRows - 1, n["!fullref"] = n["!ref"], n["!ref"] = Ce(s), s.e.r = Ue;
                }
                s.e.r++, s.e.c++;
              }
              se.length > 0 && (n["!merges"] = se), z.length > 0 && (n["!objects"] = z), ee.length > 0 && (n["!cols"] = ee), re.length > 0 && (n["!rows"] = re), S.Sheets.push(R);
            }
            c === "" ? l = n : a[c] = n, n = r.dense ? [] : {};
          }
          break;
        case 9:
        case 521:
        case 1033:
        case 2057:
          {
            if (D.biff === 8 && (D.biff = {
              /*::[*/
              9: 2,
              /*::[*/
              521: 3,
              /*::[*/
              1033: 4
            }[ce] || {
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
            }[O.BIFFVer] || 8), D.biffguess = O.BIFFVer == 0, O.BIFFVer == 0 && O.dt == 4096 && (D.biff = 5, Q = !0, Ar(D.codepage = 28591)), D.biff == 8 && O.BIFFVer == 0 && O.dt == 16 && (D.biff = 2), Fe++) break;
            if (n = r.dense ? [] : {}, D.biff < 8 && !Q && (Q = !0, Ar(D.codepage = r.codepage || 1252)), D.biff < 5 || O.BIFFVer == 0 && O.dt == 4096) {
              c === "" && (c = "Sheet1"), s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
              var qe = { pos: e.l - ie, name: c };
              i[qe.pos] = qe, D.snames.push(c);
            } else c = (i[fe] || { name: "" }).name;
            O.dt == 32 && (n["!type"] = "chart"), O.dt == 64 && (n["!type"] = "macro"), se = [], z = [], D.arrayf = y = [], ee = [], re = [], Le = !1, R = { Hidden: (i[fe] || { hs: 0 }).hs, name: c };
          }
          break;
        case 515:
        case 3:
        case 2:
          n["!type"] == "chart" && (r.dense ? (n[O.r] || [])[O.c] : n[Ee({ c: O.c, r: O.r })]) && ++O.c, g = { ixfe: O.ixfe, XF: _[O.ixfe] || {}, v: O.val, t: "n" }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r);
          break;
        case 5:
        case 517:
          g = { ixfe: O.ixfe, XF: _[O.ixfe], v: O.val, t: O.t }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r);
          break;
        case 638:
          g = { ixfe: O.ixfe, XF: _[O.ixfe], v: O.rknum, t: "n" }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r);
          break;
        case 189:
          for (var Re = O.c; Re <= O.C; ++Re) {
            var pe = O.rkrec[Re - O.c][0];
            g = { ixfe: pe, XF: _[pe], v: O.rkrec[Re - O.c][1], t: "n" }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: Re, r: O.r }, g, r);
          }
          break;
        case 6:
        case 518:
        case 1030:
          {
            if (O.val == "String") {
              o = O;
              break;
            }
            if (g = Ni(O.val, O.cell.ixfe, O.tt), g.XF = _[g.ixfe], r.cellFormula) {
              var pt = O.formula;
              if (pt && pt[0] && pt[0][0] && pt[0][0][0] == "PtgExp") {
                var ur = pt[0][0][1][0], Nr = pt[0][0][1][1], zr = Ee({ r: ur, c: Nr });
                v[zr] ? g.f = "" + Lt(O.formula, s, O.cell, H, D) : g.F = ((r.dense ? (n[ur] || [])[Nr] : n[zr]) || {}).F;
              } else g.f = "" + Lt(O.formula, s, O.cell, H, D);
            }
            N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P(O.cell, g, r), o = O;
          }
          break;
        case 7:
        case 519:
          if (o)
            o.val = O, g = Ni(O, o.cell.ixfe, "s"), g.XF = _[g.ixfe], r.cellFormula && (g.f = "" + Lt(o.formula, s, o.cell, H, D)), N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P(o.cell, g, r), o = null;
          else throw new Error("String record expects Formula");
          break;
        case 33:
        case 545:
          {
            y.push(O);
            var Fn = Ee(O[0].s);
            if (d = r.dense ? (n[O[0].s.r] || [])[O[0].s.c] : n[Fn], r.cellFormula && d) {
              if (!o || !Fn || !d) break;
              d.f = "" + Lt(O[1], s, O[0], H, D), d.F = Ce(O[0]);
            }
          }
          break;
        case 1212:
          {
            if (!r.cellFormula) break;
            if (h) {
              if (!o) break;
              v[Ee(o.cell)] = O[0], d = r.dense ? (n[o.cell.r] || [])[o.cell.c] : n[Ee(o.cell)], (d || {}).f = "" + Lt(O[0], s, u, H, D);
            }
          }
          break;
        case 253:
          g = Ni(f[O.isst].t, O.ixfe, "s"), f[O.isst].h && (g.h = f[O.isst].h), g.XF = _[g.ixfe], N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r);
          break;
        case 513:
          r.sheetStubs && (g = { ixfe: O.ixfe, XF: _[O.ixfe], t: "z" }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r));
          break;
        case 190:
          if (r.sheetStubs)
            for (var aa = O.c; aa <= O.C; ++aa) {
              var tr = O.ixfe[aa - O.c];
              g = { ixfe: tr, XF: _[tr], t: "z" }, N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: aa, r: O.r }, g, r);
            }
          break;
        case 214:
        case 516:
        case 4:
          g = Ni(O.val, O.ixfe, "s"), g.XF = _[g.ixfe], N > 0 && (g.z = U[g.ixfe >> 8 & 63]), Pr(g, r, t.opts.Date1904), P({ c: O.c, r: O.r }, g, r);
          break;
        case 0:
        case 512:
          Fe === 1 && (s = O);
          break;
        case 252:
          f = O;
          break;
        case 1054:
          if (D.biff == 4) {
            U[N++] = O[1];
            for (var Wr = 0; Wr < N + 163 && Se[Wr] != O[1]; ++Wr) ;
            Wr >= 163 && Kr(O[1], N + 163);
          } else Kr(O[1], O[0]);
          break;
        case 30:
          {
            U[N++] = O;
            for (var na = 0; na < N + 163 && Se[na] != O; ++na) ;
            na >= 163 && Kr(O, N + 163);
          }
          break;
        case 229:
          se = se.concat(O);
          break;
        case 93:
          z[O.cmo[0]] = D.lastobj = O;
          break;
        case 438:
          D.lastobj.TxO = O;
          break;
        case 127:
          D.lastobj.ImData = O;
          break;
        case 440:
          for (x = O[0].s.r; x <= O[0].e.r; ++x)
            for (p = O[0].s.c; p <= O[0].e.c; ++p)
              d = r.dense ? (n[x] || [])[p] : n[Ee({ c: p, r: x })], d && (d.l = O[1]);
          break;
        case 2048:
          for (x = O[0].s.r; x <= O[0].e.r; ++x)
            for (p = O[0].s.c; p <= O[0].e.c; ++p)
              d = r.dense ? (n[x] || [])[p] : n[Ee({ c: p, r: x })], d && d.l && (d.l.Tooltip = O[1]);
          break;
        case 28:
          {
            if (D.biff <= 5 && D.biff >= 2) break;
            d = r.dense ? (n[O[0].r] || [])[O[0].c] : n[Ee(O[0])];
            var bn = z[O[2]];
            d || (r.dense ? (n[O[0].r] || (n[O[0].r] = []), d = n[O[0].r][O[0].c] = { t: "z" }) : d = n[Ee(O[0])] = { t: "z" }, s.e.r = Math.max(s.e.r, O[0].r), s.s.r = Math.min(s.s.r, O[0].r), s.e.c = Math.max(s.e.c, O[0].c), s.s.c = Math.min(s.s.c, O[0].c)), d.c || (d.c = []), m = { a: O[1], t: bn.TxO.t }, d.c.push(m);
          }
          break;
        case 2173:
          gx(_[O.ixfe], O.ext);
          break;
        case 125:
          {
            if (!D.cellStyles) break;
            for (; O.e >= O.s; )
              ee[O.e--] = { width: O.w / 256, level: O.level || 0, hidden: !!(O.flags & 1) }, Le || (Le = !0, O0(O.w / 256)), ua(ee[O.e + 1]);
          }
          break;
        case 520:
          {
            var Vt = {};
            O.level != null && (re[O.r] = Vt, Vt.level = O.level), O.hidden && (re[O.r] = Vt, Vt.hidden = !0), O.hpt && (re[O.r] = Vt, Vt.hpt = O.hpt, Vt.hpx = pn(O.hpt));
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          n["!margins"] || Ia(n["!margins"] = {}), n["!margins"][{ 38: "left", 39: "right", 40: "top", 41: "bottom" }[ce]] = O;
          break;
        case 161:
          n["!margins"] || Ia(n["!margins"] = {}), n["!margins"].header = O.header, n["!margins"].footer = O.footer;
          break;
        case 574:
          O.RTL && (S.Views[0].RTL = !0);
          break;
        case 146:
          k = O;
          break;
        case 2198:
          W = O;
          break;
        case 140:
          b = O;
          break;
        case 442:
          c ? R.CodeName = O || R.name : S.WBProps.CodeName = O || "ThisWorkbook";
          break;
      }
    } else
      ae || console.error("Missing Info for XLS Record 0x" + ce.toString(16)), e.l += ie;
  }
  return t.SheetNames = dt(i).sort(function(Dr, Ne) {
    return Number(Dr) - Number(Ne);
  }).map(function(Dr) {
    return i[Dr].name;
  }), r.bookSheets || (t.Sheets = a), !t.SheetNames.length && l["!ref"] ? (t.SheetNames.push("Sheet1"), t.Sheets && (t.Sheets.Sheet1 = l)) : t.Preamble = l, t.Sheets && L.forEach(function(Dr, Ne) {
    t.Sheets[t.SheetNames[Ne]]["!autofilter"] = Dr;
  }), t.Strings = f, t.SSF = at(Se), D.enc && (t.Encryption = D.enc), W && (t.Themes = W), t.Metadata = {}, b !== void 0 && (t.Metadata.Country = b), H.names.length > 0 && (S.Names = H.names), t.Workbook = S, t;
}
var Gn = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function Iy(e, r, t) {
  var a = we.find(e, "/!DocumentSummaryInformation");
  if (a && a.size > 0) try {
    var n = Wo(a, Gs, Gn.DSI);
    for (var i in n) r[i] = n[i];
  } catch (c) {
    if (t.WTF) throw c;
  }
  var s = we.find(e, "/!SummaryInformation");
  if (s && s.size > 0) try {
    var o = Wo(s, Xs, Gn.SI);
    for (var f in o) r[f] == null && (r[f] = o[f]);
  } catch (c) {
    if (t.WTF) throw c;
  }
  r.HeadingPairs && r.TitlesOfParts && (Pc(r.HeadingPairs, r.TitlesOfParts, r, t), delete r.HeadingPairs, delete r.TitlesOfParts);
}
function Oy(e, r) {
  var t = [], a = [], n = [], i = 0, s, o = vo(Gs, "n"), f = vo(Xs, "n");
  if (e.Props)
    for (s = dt(e.Props), i = 0; i < s.length; ++i) (Object.prototype.hasOwnProperty.call(o, s[i]) ? t : Object.prototype.hasOwnProperty.call(f, s[i]) ? a : n).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = dt(e.Custprops), i = 0; i < s.length; ++i) Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) || (Object.prototype.hasOwnProperty.call(o, s[i]) ? t : Object.prototype.hasOwnProperty.call(f, s[i]) ? a : n).push([s[i], e.Custprops[s[i]]]);
  var c = [];
  for (i = 0; i < n.length; ++i)
    Wc.indexOf(n[i][0]) > -1 || Dc.indexOf(n[i][0]) > -1 || n[i][1] != null && c.push(n[i]);
  a.length && we.utils.cfb_add(r, "/SummaryInformation", Ho(a, Gn.SI, f, Xs)), (t.length || c.length) && we.utils.cfb_add(r, "/DocumentSummaryInformation", Ho(t, Gn.DSI, o, Gs, c.length ? c : null, Gn.UDI));
}
function Ll(e, r) {
  r || (r = {}), z0(r), f0(), r.codepage && o0(r.codepage);
  var t, a;
  if (e.FullPaths) {
    if (we.find(e, "/encryption")) throw new Error("File is password-protected");
    t = we.find(e, "!CompObj"), a = we.find(e, "/Workbook") || we.find(e, "/Book");
  } else {
    switch (r.type) {
      case "base64":
        e = ir(fr(e));
        break;
      case "binary":
        e = ir(e);
        break;
      case "buffer":
        break;
      case "array":
        Array.isArray(e) || (e = Array.prototype.slice.call(e));
        break;
    }
    It(e, 0), a = { content: e };
  }
  var n, i;
  if (t && by(t), r.bookProps && !r.bookSheets) n = {};
  else {
    var s = Oe ? "buffer" : "array";
    if (a && a.content) n = By(a.content, r);
    else if ((i = we.find(e, "PerfectOffice_MAIN")) && i.content) n = Ba.to_workbook(i.content, (r.type = s, r));
    else if ((i = we.find(e, "NativeContent_MAIN")) && i.content) n = Ba.to_workbook(i.content, (r.type = s, r));
    else throw (i = we.find(e, "MN0")) && i.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
    r.bookVBA && e.FullPaths && we.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (n.vbaraw = jx(e));
  }
  var o = {};
  return e.FullPaths && Iy(
    /*::((*/
    e,
    o,
    r
  ), n.Props = n.Custprops = o, r.bookFiles && (n.cfb = e), n;
}
function Ny(e, r) {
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
  return we.utils.cfb_add(a, n, Ml(e, t)), t.biff == 8 && (e.Props || e.Custprops) && Oy(e, a), t.biff == 8 && e.vbaraw && Gx(a, we.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), a;
}
var si = {
  /*::[*/
  0: {
    /* n:"BrtRowHdr", */
    f: av
  },
  /*::[*/
  1: {
    /* n:"BrtCellBlank", */
    f: uv
  },
  /*::[*/
  2: {
    /* n:"BrtCellRk", */
    f: Bv
  },
  /*::[*/
  3: {
    /* n:"BrtCellError", */
    f: wv
  },
  /*::[*/
  4: {
    /* n:"BrtCellBool", */
    f: mv
  },
  /*::[*/
  5: {
    /* n:"BrtCellReal", */
    f: bv
  },
  /*::[*/
  6: {
    /* n:"BrtCellSt", */
    f: Pv
  },
  /*::[*/
  7: {
    /* n:"BrtCellIsst", */
    f: Sv
  },
  /*::[*/
  8: {
    /* n:"BrtFmlaString", */
    f: Wv
  },
  /*::[*/
  9: {
    /* n:"BrtFmlaNum", */
    f: zv
  },
  /*::[*/
  10: {
    /* n:"BrtFmlaBool", */
    f: Uv
  },
  /*::[*/
  11: {
    /* n:"BrtFmlaError", */
    f: $v
  },
  /*::[*/
  12: {
    /* n:"BrtShortBlank", */
    f: dv
  },
  /*::[*/
  13: {
    /* n:"BrtShortRk", */
    f: Ov
  },
  /*::[*/
  14: {
    /* n:"BrtShortError", */
    f: _v
  },
  /*::[*/
  15: {
    /* n:"BrtShortBool", */
    f: gv
  },
  /*::[*/
  16: {
    /* n:"BrtShortReal", */
    f: Cl
  },
  /*::[*/
  17: {
    /* n:"BrtShortSt", */
    f: Lv
  },
  /*::[*/
  18: {
    /* n:"BrtShortIsst", */
    f: Tv
  },
  /*::[*/
  19: {
    /* n:"BrtSSTItem", */
    f: k0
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
    f: Lw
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
    f: Pm
  },
  /*::[*/
  44: {
    /* n:"BrtFmt", */
    f: Nm
  },
  /*::[*/
  45: {
    /* n:"BrtFill", */
    f: Mm
  },
  /*::[*/
  46: {
    /* n:"BrtBorder", */
    f: $m
  },
  /*::[*/
  47: {
    /* n:"BrtXF", */
    f: Um
  },
  /*::[*/
  48: {
    /* n:"BrtStyle" */
  },
  /*::[*/
  49: {
    /* n:"BrtCellMeta", */
    f: s1
  },
  /*::[*/
  50: {
    /* n:"BrtValueMeta" */
  },
  /*::[*/
  51: {
    /* n:"BrtMdb" */
    f: yx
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
    f: Qc
  },
  /*::[*/
  62: {
    /* n:"BrtCellRString", */
    f: Dv
  },
  /*::[*/
  63: {
    /* n:"BrtCalcChainItem$", */
    f: Cx
  },
  /*::[*/
  64: {
    /* n:"BrtDVal", */
    f: nw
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
    f: ew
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
    f: cv
  },
  /*::[*/
  148: {
    /* n:"BrtWsDim", */
    f: sv,
    p: 16
  },
  /*::[*/
  151: {
    /* n:"BrtPane", */
    f: Yv
  },
  /*::[*/
  152: {
    /* n:"BrtSel" */
  },
  /*::[*/
  153: {
    /* n:"BrtWbProp", */
    f: Dw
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
    f: Ow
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
    f: Jp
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
    f: Va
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
    f: Hv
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
    f: vx
  },
  /*::[*/
  336: {
    /* n:"BrtEndEsmdtinfo", */
    T: -1
  },
  /*::[*/
  337: {
    /* n:"BrtBeginEsmdb", */
    f: Sx,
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
    f: js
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
    f: qc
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
    f: Kv
  },
  /*::[*/
  427: {
    /* n:"BrtShrFmla", */
    f: Jv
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
    f: qv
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
    f: fv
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
    f: Gv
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
    f: js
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
    f: $x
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
    f: Mx
  },
  /*::[*/
  636: {
    /* n:"BrtEndComment", */
    T: -1
  },
  /*::[*/
  637: {
    /* n:"BrtCommentText", */
    f: l1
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
    f: _w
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
    f: iw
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
}, Qs = {
  /* [MS-XLS] 2.3 Record Enumeration 2021-08-17 */
  /*::[*/
  6: {
    /* n:"Formula", */
    f: Fs
  },
  /*::[*/
  10: {
    /* n:"EOF", */
    f: ia
  },
  /*::[*/
  12: {
    /* n:"CalcCount", */
    f: St
  },
  //
  /*::[*/
  13: {
    /* n:"CalcMode", */
    f: St
  },
  //
  /*::[*/
  14: {
    /* n:"CalcPrecision", */
    f: xt
  },
  //
  /*::[*/
  15: {
    /* n:"CalcRefMode", */
    f: xt
  },
  //
  /*::[*/
  16: {
    /* n:"CalcDelta", */
    f: $t
  },
  //
  /*::[*/
  17: {
    /* n:"CalcIter", */
    f: xt
  },
  //
  /*::[*/
  18: {
    /* n:"Protect", */
    f: xt
  },
  /*::[*/
  19: {
    /* n:"Password", */
    f: St
  },
  /*::[*/
  20: {
    /* n:"Header", */
    f: Ko
  },
  /*::[*/
  21: {
    /* n:"Footer", */
    f: Ko
  },
  /*::[*/
  23: {
    /* n:"ExternSheet", */
    f: qc
  },
  /*::[*/
  24: {
    /* n:"Lbl", */
    f: Zo
  },
  /*::[*/
  25: {
    /* n:"WinProtect", */
    f: xt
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
    f: ip
  },
  /*::[*/
  29: {
    /* n:"Selection", */
  },
  /*::[*/
  34: {
    /* n:"Date1904", */
    f: xt
  },
  /*::[*/
  35: {
    /* n:"ExternName", */
    f: Jo
  },
  /*::[*/
  38: {
    /* n:"LeftMargin", */
    f: $t
  },
  // *
  /*::[*/
  39: {
    /* n:"RightMargin", */
    f: $t
  },
  // *
  /*::[*/
  40: {
    /* n:"TopMargin", */
    f: $t
  },
  // *
  /*::[*/
  41: {
    /* n:"BottomMargin", */
    f: $t
  },
  // *
  /*::[*/
  42: {
    /* n:"PrintRowCol", */
    f: xt
  },
  /*::[*/
  43: {
    /* n:"PrintGrid", */
    f: xt
  },
  /*::[*/
  47: {
    /* n:"FilePass", */
    f: gm
  },
  /*::[*/
  49: {
    /* n:"Font", */
    f: Od
  },
  /*::[*/
  51: {
    /* n:"PrintSize", */
    f: St
  },
  /*::[*/
  60: {
    /* n:"Continue", */
  },
  /*::[*/
  61: {
    /* n:"Window1", */
    f: bd
  },
  /*::[*/
  64: {
    /* n:"Backup", */
    f: xt
  },
  /*::[*/
  65: {
    /* n:"Pane", */
    f: Id
  },
  /*::[*/
  66: {
    /* n:"CodePage", */
    f: St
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
    f: St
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
    f: xd
  },
  /*::[*/
  93: {
    /* n:"Obj", */
    f: fp
  },
  /*::[*/
  94: {
    /* n:"Uncalced", */
  },
  /*::[*/
  95: {
    /* n:"CalcSaveRecalc", */
    f: xt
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
    f: xt
  },
  /*::[*/
  125: {
    /* n:"ColInfo", */
    f: Qc
  },
  /*::[*/
  128: {
    /* n:"Guts", */
    f: Xd
  },
  /*::[*/
  129: {
    /* n:"WsBool", */
    f: vd
  },
  /*::[*/
  130: {
    /* n:"GridSet", */
    f: St
  },
  /*::[*/
  131: {
    /* n:"HCenter", */
    f: xt
  },
  /*::[*/
  132: {
    /* n:"VCenter", */
    f: xt
  },
  /*::[*/
  133: {
    /* n:"BoundSheet8", */
    f: wd
  },
  /*::[*/
  134: {
    /* n:"WriteProtect", */
  },
  /*::[*/
  140: {
    /* n:"Country", */
    f: xp
  },
  /*::[*/
  141: {
    /* n:"HideObj", */
    f: St
  },
  /*::[*/
  144: {
    /* n:"Sort", */
  },
  /*::[*/
  146: {
    /* n:"Palette", */
    f: wp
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
    f: St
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
    f: Fp
  },
  /*::[*/
  161: {
    /* n:"Setup", */
    f: kp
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
    f: Hd
  },
  /*::[*/
  190: {
    /* n:"MulBlank", */
    f: Vd
  },
  /*::[*/
  193: {
    /* n:"Mms", */
    f: ia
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
    f: xt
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
    f: St
  },
  /*::[*/
  220: {
    /* n:"DbOrParamQry", */
  },
  /*::[*/
  221: {
    /* n:"ScenarioProtect", */
    f: xt
  },
  /*::[*/
  222: {
    /* n:"OleObjectSize", */
  },
  /*::[*/
  224: {
    /* n:"XF", */
    f: Gd
  },
  /*::[*/
  225: {
    /* n:"InterfaceHdr", */
    f: md
  },
  /*::[*/
  226: {
    /* n:"InterfaceEnd", */
    f: ia
  },
  /*::[*/
  227: {
    /* n:"SXVS", */
  },
  /*::[*/
  229: {
    /* n:"MergeCells", */
    f: sp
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
    f: _d
  },
  /*::[*/
  253: {
    /* n:"LabelSst", */
    f: Dd
  },
  /*::[*/
  255: {
    /* n:"ExtSST", */
    f: Sd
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
    f: Hc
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
    f: xt
  },
  /*::[*/
  353: {
    /* n:"DSF", */
    f: ia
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
    f: qd
  },
  /*::[*/
  431: {
    /* n:"Prot4Rev", */
    f: xt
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
    f: up
  },
  /*::[*/
  439: {
    /* n:"RefreshAll", */
    f: xt
  },
  //
  /*::[*/
  440: {
    /* n:"HLink", */
    f: hp
  },
  /*::[*/
  441: {
    /* n:"Lel", */
  },
  /*::[*/
  442: {
    /* n:"CodeName", */
    f: pi
  },
  /*::[*/
  443: {
    /* n:"SXFDBType", */
  },
  /*::[*/
  444: {
    /* n:"Prot4RevPass", */
    f: St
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
    f: ia
  },
  /*::[*/
  449: {
    /* n:"RecalcId", */
    f: Fd,
    r: 2
  },
  /*::[*/
  450: {
    /* n:"EntExU2", */
    f: ia
  },
  /*::[*/
  512: {
    /* n:"Dimensions", */
    f: Go
  },
  /*::[*/
  513: {
    /* n:"Blank", */
    f: Tp
  },
  /*::[*/
  515: {
    /* n:"Number", */
    f: Jd
  },
  /*::[*/
  516: {
    /* n:"Label", */
    f: Rd
  },
  /*::[*/
  517: {
    /* n:"BoolErr", */
    f: Yo
  },
  /*::[*/
  519: {
    /* n:"String", */
    f: bp
  },
  /*::[*/
  520: {
    /* n:"Row", */
    f: Ed
  },
  /*::[*/
  523: {
    /* n:"Index", */
  },
  /*::[*/
  545: {
    /* n:"Array", */
    f: qo
  },
  /*::[*/
  549: {
    /* n:"DefaultRowHeight", */
    f: jo
  },
  /*::[*/
  566: {
    /* n:"Table", */
  },
  /*::[*/
  574: {
    /* n:"Window2", */
    f: Cd
  },
  /*::[*/
  638: {
    /* n:"RK", */
    f: Wd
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
    f: Md
  },
  /*::[*/
  1084: {
    /* n:"ContinueBigName", */
  },
  /*::[*/
  1212: {
    /* n:"ShrFmla", */
    f: rp
  },
  /*::[*/
  2048: {
    /* n:"HLinkTooltip", */
    f: pp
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
    f: Bi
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
    f: ia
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
    f: yp,
    r: 12
  },
  /*::[*/
  2173: {
    /* n:"XFExt", */
    f: xx,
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
    f: xt,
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
    f: tp,
    r: 12
  },
  /*::[*/
  2197: {
    /* n:"SortData", */
  },
  /*::[*/
  2198: {
    /* n:"Theme", */
    f: lx,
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
    f: ap,
    r: 12
  },
  /*::[*/
  2203: {
    /* n:"CompressPictures", */
    f: ia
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
    f: Td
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
    f: St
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
    f: Sp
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
    f: vp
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
    f: Go
  },
  /*::[*/
  1: {
    /* n:"BIFF2BLANK", */
  },
  /*::[*/
  2: {
    /* n:"BIFF2INT", */
    f: Op
  },
  /*::[*/
  3: {
    /* n:"BIFF2NUM", */
    f: Bp
  },
  /*::[*/
  4: {
    /* n:"BIFF2STR", */
    f: Cp
  },
  /*::[*/
  5: {
    /* n:"BoolErr", */
    f: Yo
  },
  /*::[*/
  7: {
    /* n:"String", */
    f: Dp
  },
  /*::[*/
  8: {
    /* n:"BIFF2ROW", */
  },
  /*::[*/
  9: {
    /* n:"BOF", */
    f: Bi
  },
  /*::[*/
  11: {
    /* n:"Index", */
  },
  /*::[*/
  22: {
    /* n:"ExternCount", */
    f: St
  },
  /*::[*/
  30: {
    /* n:"BIFF2FORMAT", */
    f: $d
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
    f: qo
  },
  /*::[*/
  36: {
    /* n:"COLWIDTH", */
  },
  /*::[*/
  37: {
    /* n:"DefaultRowHeight", */
    f: jo
  },
  // 0x2c ??
  // 0x2d ??
  // 0x2e ??
  // 0x30 FONTCOUNT: number of fonts
  /*::[*/
  50: {
    /* n:"BIFF2FONTXTRA", */
    f: Pp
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
    f: St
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
    f: Ap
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
    f: Rp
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
    f: Fs
  },
  /*::[*/
  521: {
    /* n:"BOF", */
    f: Bi
  },
  /*::[*/
  536: {
    /* n:"Lbl", */
    f: Zo
  },
  /*::[*/
  547: {
    /* n:"ExternName", */
    f: Jo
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
    f: Fs
  },
  /*::[*/
  1033: {
    /* n:"BOF", */
    f: Bi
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
function ue(e, r, t, a) {
  var n = r;
  if (!isNaN(n)) {
    var i = a || (t || []).length || 0, s = e.next(4);
    s.write_shift(2, n), s.write_shift(2, i), /*:: len != null &&*/
    i > 0 && w0(t) && e.push(t);
  }
}
function Dy(e, r, t, a) {
  var n = (t || []).length || 0;
  if (n <= 8224) return ue(e, r, t, n);
  var i = r;
  if (!isNaN(i)) {
    for (var s = t.parts || [], o = 0, f = 0, c = 0; c + (s[o] || 8224) <= 8224; )
      c += s[o] || 8224, o++;
    var l = e.next(4);
    for (l.write_shift(2, i), l.write_shift(2, c), e.push(t.slice(f, f + c)), f += c; f < n; ) {
      for (l = e.next(4), l.write_shift(2, 60), c = 0; c + (s[o] || 8224) <= 8224; )
        c += s[o] || 8224, o++;
      l.write_shift(2, c), e.push(t.slice(f, f + c)), f += c;
    }
  }
}
function vi(e, r, t) {
  return e || (e = Z(7)), e.write_shift(2, r), e.write_shift(2, t), e.write_shift(2, 0), e.write_shift(1, 0), e;
}
function Py(e, r, t, a) {
  var n = Z(9);
  return vi(n, e, r), Vc(t, a || "b", n), n;
}
function Ry(e, r, t) {
  var a = Z(8 + 2 * t.length);
  return vi(a, e, r), a.write_shift(1, t.length), a.write_shift(t.length, t, "sbcs"), a.l < a.length ? a.slice(0, a.l) : a;
}
function Ly(e, r, t, a) {
  if (r.v != null) switch (r.t) {
    case "d":
    case "n":
      var n = r.t == "d" ? Ft(rt(r.v)) : r.v;
      n == (n | 0) && n >= 0 && n < 65536 ? ue(e, 2, Np(t, a, n)) : ue(e, 3, Ip(t, a, n));
      return;
    case "b":
    case "e":
      ue(e, 5, Py(t, a, r.v, r.t));
      return;
    case "s":
    case "str":
      ue(e, 4, Ry(t, a, (r.v || "").slice(0, 255)));
      return;
  }
  ue(e, 1, vi(null, t, a));
}
function My(e, r, t, a) {
  var n = Array.isArray(r), i = We(r["!ref"] || "A1"), s, o = "", f = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (a.WTF) throw new Error("Range " + (r["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    i.e.c = Math.min(i.e.c, 255), i.e.r = Math.min(i.e.c, 16383), s = Ce(i);
  }
  for (var c = i.s.r; c <= i.e.r; ++c) {
    o = wt(c);
    for (var l = i.s.c; l <= i.e.c; ++l) {
      c === i.s.r && (f[l] = ct(l)), s = f[l] + o;
      var u = n ? (r[c] || [])[l] : r[s];
      u && Ly(e, u, c, l);
    }
  }
}
function Uy(e, r) {
  for (var t = r || {}, a = Qt(), n = 0, i = 0; i < e.SheetNames.length; ++i) e.SheetNames[i] == t.sheet && (n = i);
  if (n == 0 && t.sheet && e.SheetNames[0] != t.sheet) throw new Error("Sheet not found: " + t.sheet);
  return ue(a, t.biff == 4 ? 1033 : t.biff == 3 ? 521 : 9, C0(e, 16, t)), My(a, e.Sheets[e.SheetNames[n]], n, t), ue(a, 10), a.end();
}
function $y(e, r, t) {
  ue(e, 49, Nd({
    sz: 12,
    name: "Arial"
  }, t));
}
function zy(e, r, t) {
  r && [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(a) {
    for (var n = a[0]; n <= a[1]; ++n) r[n] != null && ue(e, 1054, Ud(n, r[n], t));
  });
}
function Wy(e, r) {
  var t = Z(19);
  t.write_shift(4, 2151), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 1), t.write_shift(4, 0), ue(e, 2151, t), t = Z(39), t.write_shift(4, 2152), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(2, 1), t.write_shift(4, 4), t.write_shift(2, 0), Kc(We(r["!ref"] || "A1"), t), t.write_shift(4, 4), ue(e, 2152, t);
}
function Hy(e, r) {
  for (var t = 0; t < 16; ++t) ue(e, 224, Xo({ numFmtId: 0, style: !0 }, 0, r));
  r.cellXfs.forEach(function(a) {
    ue(e, 224, Xo(a, 0, r));
  });
}
function Vy(e, r) {
  for (var t = 0; t < r["!links"].length; ++t) {
    var a = r["!links"][t];
    ue(e, 440, dp(a)), a[1].Tooltip && ue(e, 2048, mp(a));
  }
  delete r["!links"];
}
function jy(e, r) {
  if (r) {
    var t = 0;
    r.forEach(function(a, n) {
      ++t <= 256 && a && ue(e, 125, _p(ls(n, a), n));
    });
  }
}
function Gy(e, r, t, a, n) {
  var i = 16 + va(n.cellXfs, r, n);
  if (r.v == null && !r.bf) {
    ue(e, 513, La(t, a, i));
    return;
  }
  if (r.bf) ue(e, 6, v2(r, t, a, n, i));
  else switch (r.t) {
    case "d":
    case "n":
      var s = r.t == "d" ? Ft(rt(r.v)) : r.v;
      ue(e, 515, Zd(t, a, s, i));
      break;
    case "b":
    case "e":
      ue(e, 517, Kd(t, a, r.v, i, n, r.t));
      break;
    case "s":
    case "str":
      if (n.bookSST) {
        var o = L0(n.Strings, r.v, n.revStrings);
        ue(e, 253, Pd(t, a, o, i));
      } else ue(e, 516, Ld(t, a, (r.v || "").slice(0, 255), i, n));
      break;
    default:
      ue(e, 513, La(t, a, i));
  }
}
function Xy(e, r, t) {
  var a = Qt(), n = t.SheetNames[e], i = t.Sheets[n] || {}, s = (t || {}).Workbook || {}, o = (s.Sheets || [])[e] || {}, f = Array.isArray(i), c = r.biff == 8, l, u = "", h = [], d = We(i["!ref"] || "A1"), m = c ? 65536 : 16384;
  if (d.e.c > 255 || d.e.r >= m) {
    if (r.WTF) throw new Error("Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    d.e.c = Math.min(d.e.c, 255), d.e.r = Math.min(d.e.c, m - 1);
  }
  ue(a, 2057, C0(t, 16, r)), ue(a, 13, yr(1)), ue(a, 12, yr(100)), ue(a, 15, Yt(!0)), ue(a, 17, Yt(!1)), ue(a, 16, Pa(1e-3)), ue(a, 95, Yt(!0)), ue(a, 42, Yt(!1)), ue(a, 43, Yt(!1)), ue(a, 130, yr(1)), ue(a, 128, Yd()), ue(a, 131, Yt(!1)), ue(a, 132, Yt(!1)), c && jy(a, i["!cols"]), ue(a, 512, zd(d, r)), c && (i["!links"] = []);
  for (var p = d.s.r; p <= d.e.r; ++p) {
    u = wt(p);
    for (var x = d.s.c; x <= d.e.c; ++x) {
      p === d.s.r && (h[x] = ct(x)), l = h[x] + u;
      var v = f ? (i[p] || [])[x] : i[l];
      v && (Gy(a, v, p, x, r), c && v.l && i["!links"].push([l, v.l]));
    }
  }
  var y = o.CodeName || o.name || n;
  return c && ue(a, 574, Bd((s.Views || [])[0])), c && (i["!merges"] || []).length && ue(a, 229, op(i["!merges"])), c && Vy(a, i), ue(a, 442, jc(y)), c && Wy(a, i), ue(
    a,
    10
    /* EOF */
  ), a.end();
}
function Yy(e, r, t) {
  var a = Qt(), n = (e || {}).Workbook || {}, i = n.Sheets || [], s = (
    /*::((*/
    n.WBProps || {
      /*::CodeName:"ThisWorkbook"*/
    }
  ), o = t.biff == 8, f = t.biff == 5;
  if (ue(a, 2057, C0(e, 5, t)), t.bookType == "xla" && ue(
    a,
    135
    /* Addin */
  ), ue(a, 225, o ? yr(1200) : null), ue(a, 193, K1(2)), f && ue(
    a,
    191
    /* ToolbarHdr */
  ), f && ue(
    a,
    192
    /* ToolbarEnd */
  ), ue(
    a,
    226
    /* InterfaceEnd */
  ), ue(a, 92, gd("SheetJS", t)), ue(a, 66, yr(o ? 1200 : 1252)), o && ue(a, 353, yr(0)), o && ue(
    a,
    448
    /* Excel9File */
  ), ue(a, 317, Ep(e.SheetNames.length)), o && e.vbaraw && ue(
    a,
    211
    /* ObProj */
  ), o && e.vbaraw) {
    var c = s.CodeName || "ThisWorkbook";
    ue(a, 442, jc(c));
  }
  ue(a, 156, yr(17)), ue(a, 25, Yt(!1)), ue(a, 18, Yt(!1)), ue(a, 19, yr(0)), o && ue(a, 431, Yt(!1)), o && ue(a, 444, yr(0)), ue(a, 61, Ad()), ue(a, 64, Yt(!1)), ue(a, 141, yr(0)), ue(a, 34, Yt(Fw(e) == "true")), ue(a, 14, Yt(!0)), o && ue(a, 439, Yt(!1)), ue(a, 218, yr(0)), $y(a, e, t), zy(a, e.SSF, t), Hy(a, t), o && ue(a, 352, Yt(!1));
  var l = a.end(), u = Qt();
  o && ue(u, 140, gp()), o && t.Strings && Dy(u, 252, kd(t.Strings)), ue(
    u,
    10
    /* EOF */
  );
  var h = u.end(), d = Qt(), m = 0, p = 0;
  for (p = 0; p < e.SheetNames.length; ++p) m += (o ? 12 : 11) + (o ? 2 : 1) * e.SheetNames[p].length;
  var x = l.length + m + h.length;
  for (p = 0; p < e.SheetNames.length; ++p) {
    var v = i[p] || {};
    ue(d, 133, yd({ pos: x, hs: v.Hidden || 0, dt: 0, name: e.SheetNames[p] }, t)), x += r[p].length;
  }
  var y = d.end();
  if (m != y.length) throw new Error("BS8 " + m + " != " + y.length);
  var g = [];
  return l.length && g.push(l), y.length && g.push(y), h.length && g.push(h), At(g);
}
function Ky(e, r) {
  var t = r || {}, a = [];
  e && !e.SSF && (e.SSF = at(Se)), e && e.SSF && (vn(), as(e.SSF), t.revssf = is(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, W0(t), t.cellXfs = [], va(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {});
  for (var n = 0; n < e.SheetNames.length; ++n) a[a.length] = Xy(n, t, e);
  return a.unshift(Yy(e, a, t)), At(a);
}
function Ml(e, r) {
  for (var t = 0; t <= e.SheetNames.length; ++t) {
    var a = e.Sheets[e.SheetNames[t]];
    if (!(!a || !a["!ref"])) {
      var n = er(a["!ref"]);
      n.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[t] + "' extends beyond column IV (255).  Data may be lost.");
    }
  }
  var i = r || {};
  switch (i.biff || 2) {
    case 8:
    case 5:
      return Ky(e, r);
    case 4:
    case 3:
    case 2:
      return Uy(e, r);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function cf(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var n = e.match(/<table/i);
  if (!n) throw new Error("Invalid HTML: could not find <table>");
  var i = e.match(/<\/table/i), s = n.index, o = i && i.index || e.length, f = Nh(e.slice(s, o), /(:?<tr[^>]*>)/i, "<tr>"), c = -1, l = 0, u = 0, h = 0, d = { s: { r: 1e7, c: 1e7 }, e: { r: 0, c: 0 } }, m = [];
  for (s = 0; s < f.length; ++s) {
    var p = f[s].trim(), x = p.slice(0, 3).toLowerCase();
    if (x == "<tr") {
      if (++c, t.sheetRows && t.sheetRows <= c) {
        --c;
        break;
      }
      l = 0;
      continue;
    }
    if (!(x != "<td" && x != "<th")) {
      var v = p.split(/<\/t[dh]>/i);
      for (o = 0; o < v.length; ++o) {
        var y = v[o].trim();
        if (y.match(/<t[dh]/i)) {
          for (var g = y, b = 0; g.charAt(0) == "<" && (b = g.indexOf(">")) > -1; ) g = g.slice(b + 1);
          for (var _ = 0; _ < m.length; ++_) {
            var k = m[_];
            k.s.c == l && k.s.r < c && c <= k.e.r && (l = k.e.c + 1, _ = -1);
          }
          var S = Te(y.slice(0, y.indexOf(">")));
          h = S.colspan ? +S.colspan : 1, ((u = +S.rowspan) > 1 || h > 1) && m.push({ s: { r: c, c: l }, e: { r: c + (u || 1) - 1, c: l + h - 1 } });
          var R = S.t || S["data-t"] || "";
          if (!g.length) {
            l += h;
            continue;
          }
          if (g = fc(g), d.s.r > c && (d.s.r = c), d.e.r < c && (d.e.r = c), d.s.c > l && (d.s.c = l), d.e.c < l && (d.e.c = l), !g.length) {
            l += h;
            continue;
          }
          var T = { t: "s", v: g };
          t.raw || !g.trim().length || R == "s" || (g === "TRUE" ? T = { t: "b", v: !0 } : g === "FALSE" ? T = { t: "b", v: !1 } : isNaN(Ir(g)) ? isNaN(hn(g).getDate()) || (T = { t: "d", v: rt(g) }, t.cellDates || (T = { t: "n", v: Ft(T.v) }), T.z = t.dateNF || Se[14]) : T = { t: "n", v: Ir(g) }), t.dense ? (a[c] || (a[c] = []), a[c][l] = T) : a[Ee({ r: c, c: l })] = T, l += h;
        }
      }
    }
  }
  return a["!ref"] = Ce(d), m.length && (a["!merges"] = m), a;
}
function Jy(e, r, t, a) {
  for (var n = e["!merges"] || [], i = [], s = r.s.c; s <= r.e.c; ++s) {
    for (var o = 0, f = 0, c = 0; c < n.length; ++c)
      if (!(n[c].s.r > t || n[c].s.c > s) && !(n[c].e.r < t || n[c].e.c < s)) {
        if (n[c].s.r < t || n[c].s.c < s) {
          o = -1;
          break;
        }
        o = n[c].e.r - n[c].s.r + 1, f = n[c].e.c - n[c].s.c + 1;
        break;
      }
    if (!(o < 0)) {
      var l = Ee({ r: t, c: s }), u = a.dense ? (e[t] || [])[s] : e[l], h = u && u.v != null && (u.h || x0(u.w || (qr(u), u.w) || "")) || "", d = {};
      o > 1 && (d.rowspan = o), f > 1 && (d.colspan = f), a.editable ? h = '<span contenteditable="true">' + h + "</span>" : u && (d["data-t"] = u && u.t || "z", u.v != null && (d["data-v"] = u.v), u.z != null && (d["data-z"] = u.z), u.l && (u.l.Target || "#").charAt(0) != "#" && (h = '<a href="' + u.l.Target + '">' + h + "</a>")), d.id = (a.id || "sjs") + "-" + l, i.push(le("td", h, d));
    }
  }
  var m = "<tr>";
  return m + i.join("") + "</tr>";
}
var Zy = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', qy = "</body></html>";
function Qy(e, r) {
  var t = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!t || t.length == 0) throw new Error("Invalid HTML: could not find <table>");
  if (t.length == 1) return ga(cf(t[0], r), r);
  var a = j0();
  return t.forEach(function(n, i) {
    G0(a, cf(n, r), "Sheet" + (i + 1));
  }), a;
}
function e_(e, r, t) {
  var a = [];
  return a.join("") + "<table" + (t && t.id ? ' id="' + t.id + '"' : "") + ">";
}
function Ul(e, r) {
  var t = r || {}, a = t.header != null ? t.header : Zy, n = t.footer != null ? t.footer : qy, i = [a], s = er(e["!ref"]);
  t.dense = Array.isArray(e), i.push(e_(e, s, t));
  for (var o = s.s.r; o <= s.e.r; ++o) i.push(Jy(e, s, o, t));
  return i.push("</table>" + n), i.join("");
}
function $l(e, r, t) {
  var a = t || {}, n = 0, i = 0;
  if (a.origin != null)
    if (typeof a.origin == "number") n = a.origin;
    else {
      var s = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      n = s.r, i = s.c;
    }
  var o = r.getElementsByTagName("tr"), f = Math.min(a.sheetRows || 1e7, o.length), c = { s: { r: 0, c: 0 }, e: { r: n, c: i } };
  if (e["!ref"]) {
    var l = er(e["!ref"]);
    c.s.r = Math.min(c.s.r, l.s.r), c.s.c = Math.min(c.s.c, l.s.c), c.e.r = Math.max(c.e.r, l.e.r), c.e.c = Math.max(c.e.c, l.e.c), n == -1 && (c.e.r = n = l.e.r + 1);
  }
  var u = [], h = 0, d = e["!rows"] || (e["!rows"] = []), m = 0, p = 0, x = 0, v = 0, y = 0, g = 0;
  for (e["!cols"] || (e["!cols"] = []); m < o.length && p < f; ++m) {
    var b = o[m];
    if (lf(b)) {
      if (a.display) continue;
      d[p] = { hidden: !0 };
    }
    var _ = b.children;
    for (x = v = 0; x < _.length; ++x) {
      var k = _[x];
      if (!(a.display && lf(k))) {
        var S = k.hasAttribute("data-v") ? k.getAttribute("data-v") : k.hasAttribute("v") ? k.getAttribute("v") : fc(k.innerHTML), R = k.getAttribute("data-z") || k.getAttribute("z");
        for (h = 0; h < u.length; ++h) {
          var T = u[h];
          T.s.c == v + i && T.s.r < p + n && p + n <= T.e.r && (v = T.e.c + 1 - i, h = -1);
        }
        g = +k.getAttribute("colspan") || 1, ((y = +k.getAttribute("rowspan") || 1) > 1 || g > 1) && u.push({ s: { r: p + n, c: v + i }, e: { r: p + n + (y || 1) - 1, c: v + i + (g || 1) - 1 } });
        var B = { t: "s", v: S }, P = k.getAttribute("data-t") || k.getAttribute("t") || "";
        S != null && (S.length == 0 ? B.t = P || "z" : a.raw || S.trim().length == 0 || P == "s" || (S === "TRUE" ? B = { t: "b", v: !0 } : S === "FALSE" ? B = { t: "b", v: !1 } : isNaN(Ir(S)) ? isNaN(hn(S).getDate()) || (B = { t: "d", v: rt(S) }, a.cellDates || (B = { t: "n", v: Ft(B.v) }), B.z = a.dateNF || Se[14]) : B = { t: "n", v: Ir(S) })), B.z === void 0 && R != null && (B.z = R);
        var D = "", W = k.getElementsByTagName("A");
        if (W && W.length) for (var se = 0; se < W.length && !(W[se].hasAttribute("href") && (D = W[se].getAttribute("href"), D.charAt(0) != "#")); ++se) ;
        D && D.charAt(0) != "#" && (B.l = { Target: D }), a.dense ? (e[p + n] || (e[p + n] = []), e[p + n][v + i] = B) : e[Ee({ c: v + i, r: p + n })] = B, c.e.c < v + i && (c.e.c = v + i), v += g;
      }
    }
    ++p;
  }
  return u.length && (e["!merges"] = (e["!merges"] || []).concat(u)), c.e.r = Math.max(c.e.r, p - 1 + n), e["!ref"] = Ce(c), p >= f && (e["!fullref"] = Ce((c.e.r = o.length - m + p - 1 + n, c))), e;
}
function zl(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  return $l(a, e, r);
}
function t_(e, r) {
  return ga(zl(e, r), r);
}
function lf(e) {
  var r = "", t = r_(e);
  return t && (r = t(e).getPropertyValue("display")), r || (r = e.style && e.style.display), r === "none";
}
function r_(e) {
  return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function a_(e) {
  var r = e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(a, n) {
    return Array(parseInt(n, 10) + 1).join(" ");
  }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), t = ze(r.replace(/<[^>]*>/g, ""));
  return [t];
}
var uf = {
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
function Wl(e, r) {
  var t = r || {}, a = g0(e), n = [], i, s, o = { name: "" }, f = "", c = 0, l, u, h = {}, d = [], m = t.dense ? [] : {}, p, x, v = { value: "" }, y = "", g = 0, b = [], _ = -1, k = -1, S = { s: { r: 1e6, c: 1e7 }, e: { r: 0, c: 0 } }, R = 0, T = {}, B = [], P = {}, D = 0, W = 0, se = [], z = 1, ee = 1, re = [], Le = { Names: [] }, H = {}, ke = ["", ""], Fe = [], N = {}, U = "", L = 0, M = !1, Q = !1, fe = 0;
  for (ei.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); p = ei.exec(a); ) switch (p[3] = p[3].replace(/_.*$/, "")) {
    case "table":
    case "工作表":
      p[1] === "/" ? (S.e.c >= S.s.c && S.e.r >= S.s.r ? m["!ref"] = Ce(S) : m["!ref"] = "A1:A1", t.sheetRows > 0 && t.sheetRows <= S.e.r && (m["!fullref"] = m["!ref"], S.e.r = t.sheetRows - 1, m["!ref"] = Ce(S)), B.length && (m["!merges"] = B), se.length && (m["!rows"] = se), l.name = l.名称 || l.name, typeof JSON < "u" && JSON.stringify(l), d.push(l.name), h[l.name] = m, Q = !1) : p[0].charAt(p[0].length - 2) !== "/" && (l = Te(p[0], !1), _ = k = -1, S.s.r = S.s.c = 1e7, S.e.r = S.e.c = 0, m = t.dense ? [] : {}, B = [], se = [], Q = !0);
      break;
    case "table-row-group":
      p[1] === "/" ? --R : ++R;
      break;
    case "table-row":
    case "行":
      if (p[1] === "/") {
        _ += z, z = 1;
        break;
      }
      if (u = Te(p[0], !1), u.行号 ? _ = u.行号 - 1 : _ == -1 && (_ = 0), z = +u["number-rows-repeated"] || 1, z < 10) for (fe = 0; fe < z; ++fe) R > 0 && (se[_ + fe] = { level: R });
      k = -1;
      break;
    case "covered-table-cell":
      p[1] !== "/" && ++k, t.sheetStubs && (t.dense ? (m[_] || (m[_] = []), m[_][k] = { t: "z" }) : m[Ee({ r: _, c: k })] = { t: "z" }), y = "", b = [];
      break;
    case "table-cell":
    case "数据":
      if (p[0].charAt(p[0].length - 2) === "/")
        ++k, v = Te(p[0], !1), ee = parseInt(v["number-columns-repeated"] || "1", 10), x = {
          t: "z",
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, v.formula && t.cellFormula != !1 && (x.f = sf(ze(v.formula))), (v.数据类型 || v["value-type"]) == "string" && (x.t = "s", x.v = ze(v["string-value"] || ""), t.dense ? (m[_] || (m[_] = []), m[_][k] = x) : m[Ee({ r: _, c: k })] = x), k += ee - 1;
      else if (p[1] !== "/") {
        ++k, y = "", g = 0, b = [], ee = 1;
        var ce = z ? _ + z - 1 : _;
        if (k > S.e.c && (S.e.c = k), k < S.s.c && (S.s.c = k), _ < S.s.r && (S.s.r = _), ce > S.e.r && (S.e.r = ce), v = Te(p[0], !1), Fe = [], N = {}, x = {
          t: v.数据类型 || v["value-type"],
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, t.cellFormula)
          if (v.formula && (v.formula = ze(v.formula)), v["number-matrix-columns-spanned"] && v["number-matrix-rows-spanned"] && (D = parseInt(v["number-matrix-rows-spanned"], 10) || 0, W = parseInt(v["number-matrix-columns-spanned"], 10) || 0, P = { s: { r: _, c: k }, e: { r: _ + D - 1, c: k + W - 1 } }, x.F = Ce(P), re.push([P, x.F])), v.formula) x.f = sf(v.formula);
          else for (fe = 0; fe < re.length; ++fe)
            _ >= re[fe][0].s.r && _ <= re[fe][0].e.r && k >= re[fe][0].s.c && k <= re[fe][0].e.c && (x.F = re[fe][1]);
        switch ((v["number-columns-spanned"] || v["number-rows-spanned"]) && (D = parseInt(v["number-rows-spanned"], 10) || 0, W = parseInt(v["number-columns-spanned"], 10) || 0, P = { s: { r: _, c: k }, e: { r: _ + D - 1, c: k + W - 1 } }, B.push(P)), v["number-columns-repeated"] && (ee = parseInt(v["number-columns-repeated"], 10)), x.t) {
          case "boolean":
            x.t = "b", x.v = tt(v["boolean-value"]);
            break;
          case "float":
            x.t = "n", x.v = parseFloat(v.value);
            break;
          case "percentage":
            x.t = "n", x.v = parseFloat(v.value);
            break;
          case "currency":
            x.t = "n", x.v = parseFloat(v.value);
            break;
          case "date":
            x.t = "d", x.v = rt(v["date-value"]), t.cellDates || (x.t = "n", x.v = Ft(x.v)), x.z = "m/d/yy";
            break;
          case "time":
            x.t = "n", x.v = Bh(v["time-value"]) / 86400, t.cellDates && (x.t = "d", x.v = ss(x.v)), x.z = "HH:MM:SS";
            break;
          case "number":
            x.t = "n", x.v = parseFloat(v.数据数值);
            break;
          default:
            if (x.t === "string" || x.t === "text" || !x.t)
              x.t = "s", v["string-value"] != null && (y = ze(v["string-value"]), b = []);
            else throw new Error("Unsupported value type " + x.t);
        }
      } else {
        if (M = !1, x.t === "s" && (x.v = y || "", b.length && (x.R = b), M = g == 0), H.Target && (x.l = H), Fe.length > 0 && (x.c = Fe, Fe = []), y && t.cellText !== !1 && (x.w = y), M && (x.t = "z", delete x.v), (!M || t.sheetStubs) && !(t.sheetRows && t.sheetRows <= _))
          for (var ie = 0; ie < z; ++ie) {
            if (ee = parseInt(v["number-columns-repeated"] || "1", 10), t.dense)
              for (m[_ + ie] || (m[_ + ie] = []), m[_ + ie][k] = ie == 0 ? x : at(x); --ee > 0; ) m[_ + ie][k + ee] = at(x);
            else
              for (m[Ee({ r: _ + ie, c: k })] = x; --ee > 0; ) m[Ee({ r: _ + ie, c: k + ee })] = at(x);
            S.e.c <= k && (S.e.c = k);
          }
        ee = parseInt(v["number-columns-repeated"] || "1", 10), k += ee - 1, ee = 0, x = {
          /*:: t:"", v:null, z:null, w:"",c:[]*/
        }, y = "", b = [];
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
      if (p[1] === "/") {
        if ((i = n.pop())[0] !== p[3]) throw "Bad state: " + i;
      } else p[0].charAt(p[0].length - 2) !== "/" && n.push([p[3], !0]);
      break;
    case "annotation":
      if (p[1] === "/") {
        if ((i = n.pop())[0] !== p[3]) throw "Bad state: " + i;
        N.t = y, b.length && (N.R = b), N.a = U, Fe.push(N);
      } else p[0].charAt(p[0].length - 2) !== "/" && n.push([p[3], !1]);
      U = "", L = 0, y = "", g = 0, b = [];
      break;
    case "creator":
      p[1] === "/" ? U = a.slice(L, p.index) : L = p.index + p[0].length;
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
      if (p[1] === "/") {
        if ((i = n.pop())[0] !== p[3]) throw "Bad state: " + i;
      } else p[0].charAt(p[0].length - 2) !== "/" && n.push([p[3], !1]);
      y = "", g = 0, b = [];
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
      if (p[1] === "/") {
        if (T[o.name] = f, (i = n.pop())[0] !== p[3]) throw "Bad state: " + i;
      } else p[0].charAt(p[0].length - 2) !== "/" && (f = "", o = Te(p[0], !1), n.push([p[3], !0]));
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
          s = Te(p[0], !1), f += uf[p[3]][s.style === "long" ? 1 : 0];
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
          s = Te(p[0], !1), f += uf[p[3]][s.style === "long" ? 1 : 0];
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
      if (p[0].slice(-2) === "/>") break;
      if (p[1] === "/") switch (n[n.length - 1][0]) {
        case "number-style":
        case "date-style":
        case "time-style":
          f += a.slice(c, p.index);
          break;
      }
      else c = p.index + p[0].length;
      break;
    case "named-range":
      s = Te(p[0], !1), ke = bs(s["cell-range-address"]);
      var ae = { Name: s.name, Ref: ke[0] + "!" + ke[1] };
      Q && (ae.Sheet = d.length), Le.Names.push(ae);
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
      if (p[1] === "/" && (!v || !v["string-value"])) {
        var Ie = a_(a.slice(g, p.index));
        y = (y.length > 0 ? y + `
` : "") + Ie[0];
      } else
        Te(p[0], !1), g = p.index + p[0].length;
      break;
    case "s":
      break;
    case "database-range":
      if (p[1] === "/") break;
      try {
        ke = bs(Te(p[0])["target-range-address"]), h[ke[0]]["!autofilter"] = { ref: ke[1] };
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
      if (p[1] !== "/") {
        if (H = Te(p[0], !1), !H.href) break;
        H.Target = ze(H.href), delete H.href, H.Target.charAt(0) == "#" && H.Target.indexOf(".") > -1 ? (ke = bs(H.Target.slice(1)), H.Target = "#" + ke[0] + "!" + ke[1]) : H.Target.match(/^\.\.[\\\/]/) && (H.Target = H.Target.slice(3));
      }
      break;
    case "table-protection":
      break;
    case "data-pilot-grand-total":
      break;
    case "office-document-common-attrs":
      break;
    default:
      switch (p[2]) {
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
          if (t.WTF) throw new Error(p);
      }
  }
  var O = {
    Sheets: h,
    SheetNames: d,
    Workbook: Le
  };
  return t.bookSheets && delete /*::(*/
  O.Sheets, O;
}
function hf(e, r) {
  r = r || {}, vr(e, "META-INF/manifest.xml") && B1(kt(e, "META-INF/manifest.xml"), r);
  var t = sr(e, "content.xml");
  if (!t) throw new Error("Missing content.xml in ODS / UOF file");
  var a = Wl(Ze(t), r);
  return vr(e, "meta.xml") && (a.Props = Oc(kt(e, "meta.xml"))), a;
}
function df(e, r) {
  return Wl(e, r);
}
var n_ = /* @__PURE__ */ function() {
  var e = [
    "<office:master-styles>",
    '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
    "<style:header/>",
    '<style:header-left style:display="false"/>',
    "<style:footer/>",
    '<style:footer-left style:display="false"/>',
    "</style:master-page>",
    "</office:master-styles>"
  ].join(""), r = "<office:document-styles " + Qn({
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
    return yt + r;
  };
}(), pf = /* @__PURE__ */ function() {
  var e = function(i) {
    return Je(i).replace(/  +/g, function(s) {
      return '<text:s text:c="' + s.length + '"/>';
    }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
  }, r = `          <table:table-cell />
`, t = `          <table:covered-table-cell/>
`, a = function(i, s, o) {
    var f = [];
    f.push('      <table:table table:name="' + Je(s.SheetNames[o]) + `" table:style-name="ta1">
`);
    var c = 0, l = 0, u = er(i["!ref"] || "A1"), h = i["!merges"] || [], d = 0, m = Array.isArray(i);
    if (i["!cols"])
      for (l = 0; l <= u.e.c; ++l) f.push("        <table:table-column" + (i["!cols"][l] ? ' table:style-name="co' + i["!cols"][l].ods + '"' : "") + `></table:table-column>
`);
    var p = "", x = i["!rows"] || [];
    for (c = 0; c < u.s.r; ++c)
      p = x[c] ? ' table:style-name="ro' + x[c].ods + '"' : "", f.push("        <table:table-row" + p + `></table:table-row>
`);
    for (; c <= u.e.r; ++c) {
      for (p = x[c] ? ' table:style-name="ro' + x[c].ods + '"' : "", f.push("        <table:table-row" + p + `>
`), l = 0; l < u.s.c; ++l) f.push(r);
      for (; l <= u.e.c; ++l) {
        var v = !1, y = {}, g = "";
        for (d = 0; d != h.length; ++d)
          if (!(h[d].s.c > l) && !(h[d].s.r > c) && !(h[d].e.c < l) && !(h[d].e.r < c)) {
            (h[d].s.c != l || h[d].s.r != c) && (v = !0), y["table:number-columns-spanned"] = h[d].e.c - h[d].s.c + 1, y["table:number-rows-spanned"] = h[d].e.r - h[d].s.r + 1;
            break;
          }
        if (v) {
          f.push(t);
          continue;
        }
        var b = Ee({ r: c, c: l }), _ = m ? (i[c] || [])[l] : i[b];
        if (_ && _.f && (y["table:formula"] = Je(E2(_.f)), _.F && _.F.slice(0, b.length) == b)) {
          var k = er(_.F);
          y["table:number-matrix-columns-spanned"] = k.e.c - k.s.c + 1, y["table:number-matrix-rows-spanned"] = k.e.r - k.s.r + 1;
        }
        if (!_) {
          f.push(r);
          continue;
        }
        switch (_.t) {
          case "b":
            g = _.v ? "TRUE" : "FALSE", y["office:value-type"] = "boolean", y["office:boolean-value"] = _.v ? "true" : "false";
            break;
          case "n":
            g = _.w || String(_.v || 0), y["office:value-type"] = "float", y["office:value"] = _.v || 0;
            break;
          case "s":
          case "str":
            g = _.v == null ? "" : _.v, y["office:value-type"] = "string";
            break;
          case "d":
            g = _.w || rt(_.v).toISOString(), y["office:value-type"] = "date", y["office:date-value"] = rt(_.v).toISOString(), y["table:style-name"] = "ce1";
            break;
          default:
            f.push(r);
            continue;
        }
        var S = e(g);
        if (_.l && _.l.Target) {
          var R = _.l.Target;
          R = R.charAt(0) == "#" ? "#" + T2(R.slice(1)) : R, R.charAt(0) != "#" && !R.match(/^\w+:/) && (R = "../" + R), S = le("text:a", S, { "xlink:href": R.replace(/&/g, "&amp;") });
        }
        f.push("          " + le("table:table-cell", le("text:p", S, {}), y) + `
`);
      }
      f.push(`        </table:table-row>
`);
    }
    return f.push(`      </table:table>
`), f.join("");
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
    var o = 0;
    s.SheetNames.map(function(c) {
      return s.Sheets[c];
    }).forEach(function(c) {
      if (c && c["!cols"]) {
        for (var l = 0; l < c["!cols"].length; ++l) if (c["!cols"][l]) {
          var u = c["!cols"][l];
          if (u.width == null && u.wpx == null && u.wch == null) continue;
          ua(u), u.ods = o;
          var h = c["!cols"][l].wpx + "px";
          i.push('  <style:style style:name="co' + o + `" style:family="table-column">
`), i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + h + `"/>
`), i.push(`  </style:style>
`), ++o;
        }
      }
    });
    var f = 0;
    s.SheetNames.map(function(c) {
      return s.Sheets[c];
    }).forEach(function(c) {
      if (c && c["!rows"]) {
        for (var l = 0; l < c["!rows"].length; ++l) if (c["!rows"][l]) {
          c["!rows"][l].ods = f;
          var u = c["!rows"][l].hpx + "px";
          i.push('  <style:style style:name="ro' + f + `" style:family="table-row">
`), i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + u + `"/>
`), i.push(`  </style:style>
`), ++f;
        }
      }
    }), i.push(`  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">
`), i.push(`   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>
`), i.push(`  </style:style>
`), i.push(`  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>
`), i.push(` </office:automatic-styles>
`);
  };
  return function(s, o) {
    var f = [yt], c = Qn({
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
    }), l = Qn({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
    });
    o.bookType == "fods" ? (f.push("<office:document" + c + l + `>
`), f.push(Ic().replace(/office:document-meta/g, "office:meta"))) : f.push("<office:document-content" + c + `>
`), n(f, s), f.push(`  <office:body>
`), f.push(`    <office:spreadsheet>
`);
    for (var u = 0; u != s.SheetNames.length; ++u) f.push(a(s.Sheets[s.SheetNames[u]], s, u));
    return f.push(`    </office:spreadsheet>
`), f.push(`  </office:body>
`), o.bookType == "fods" ? f.push("</office:document>") : f.push("</office:document-content>"), f.join("");
  };
}();
function Hl(e, r) {
  if (r.bookType == "fods") return pf(e, r);
  var t = d0(), a = "", n = [], i = [];
  return a = "mimetype", Be(t, a, "application/vnd.oasis.opendocument.spreadsheet"), a = "content.xml", Be(t, a, pf(e, r)), n.push([a, "text/xml"]), i.push([a, "ContentFile"]), a = "styles.xml", Be(t, a, n_()), n.push([a, "text/xml"]), i.push([a, "StylesFile"]), a = "meta.xml", Be(t, a, yt + Ic(
    /*::wb, opts*/
  )), n.push([a, "text/xml"]), i.push([a, "MetadataFile"]), a = "manifest.rdf", Be(t, a, N1(
    i
    /*, opts*/
  )), n.push([a, "application/rdf+xml"]), a = "META-INF/manifest.xml", Be(t, a, I1(
    n
    /*, opts*/
  )), t;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function Ma(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function e0(e) {
  return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : Ze(xa(e));
}
function i_(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : ir(Mr(e));
}
function s_(e, r) {
  e:
    for (var t = 0; t <= e.length - r.length; ++t) {
      for (var a = 0; a < r.length; ++a)
        if (e[t + a] != r[a])
          continue e;
      return !0;
    }
  return !1;
}
function da(e) {
  var r = e.reduce(function(n, i) {
    return n + i.length;
  }, 0), t = new Uint8Array(r), a = 0;
  return e.forEach(function(n) {
    t.set(n, a), a += n.length;
  }), t;
}
function mf(e) {
  return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function o_(e, r) {
  for (var t = (e[r + 15] & 127) << 7 | e[r + 14] >> 1, a = e[r + 14] & 1, n = r + 13; n >= r; --n)
    a = a * 256 + e[n];
  return (e[r + 15] & 128 ? -a : a) * Math.pow(10, t - 6176);
}
function f_(e, r, t) {
  var a = Math.floor(t == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(t))) + 6176 - 20, n = t / Math.pow(10, a - 6176);
  e[r + 15] |= a >> 7, e[r + 14] |= (a & 127) << 1;
  for (var i = 0; n >= 1; ++i, n /= 256)
    e[r + i] = n & 255;
  e[r + 15] |= t >= 0 ? 0 : 128;
}
function oi(e, r) {
  var t = r ? r[0] : 0, a = e[t] & 127;
  e:
    if (e[t++] >= 128 && (a |= (e[t] & 127) << 7, e[t++] < 128 || (a |= (e[t] & 127) << 14, e[t++] < 128) || (a |= (e[t] & 127) << 21, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 28), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 35), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 42), ++t, e[t++] < 128)))
      break e;
  return r && (r[0] = t), a;
}
function Ye(e) {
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
function ht(e) {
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
    var a = t[0], n = oi(e, t), i = n & 7;
    n = Math.floor(n / 8);
    var s = 0, o;
    if (n == 0)
      break;
    switch (i) {
      case 0:
        {
          for (var f = t[0]; e[t[0]++] >= 128; )
            ;
          o = e.slice(f, t[0]);
        }
        break;
      case 5:
        s = 4, o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 1:
        s = 8, o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 2:
        s = oi(e, t), o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 3:
      case 4:
      default:
        throw new Error("PB Type ".concat(i, " for Field ").concat(n, " at offset ").concat(a));
    }
    var c = { data: o, type: i };
    r[n] == null ? r[n] = [c] : r[n].push(c);
  }
  return r;
}
function Bt(e) {
  var r = [];
  return e.forEach(function(t, a) {
    t.forEach(function(n) {
      n.data && (r.push(Ye(a * 8 + n.type)), n.type == 2 && r.push(Ye(n.data.length)), r.push(n.data));
    });
  }), da(r);
}
function $0(e, r) {
  return (e == null ? void 0 : e.map(function(t) {
    return r(t.data);
  })) || [];
}
function mr(e) {
  for (var r, t = [], a = [0]; a[0] < e.length; ) {
    var n = oi(e, a), i = Ve(e.slice(a[0], a[0] + n));
    a[0] += n;
    var s = {
      id: ht(i[1][0].data),
      messages: []
    };
    i[2].forEach(function(o) {
      var f = Ve(o.data), c = ht(f[3][0].data);
      s.messages.push({
        meta: f,
        data: e.slice(a[0], a[0] + c)
      }), a[0] += c;
    }), (r = i[3]) != null && r[0] && (s.merge = ht(i[3][0].data) >>> 0 > 0), t.push(s);
  }
  return t;
}
function Xa(e) {
  var r = [];
  return e.forEach(function(t) {
    var a = [];
    a[1] = [{ data: Ye(t.id), type: 0 }], a[2] = [], t.merge != null && (a[3] = [{ data: Ye(+!!t.merge), type: 0 }]);
    var n = [];
    t.messages.forEach(function(s) {
      n.push(s.data), s.meta[3] = [{ type: 0, data: Ye(s.data.length) }], a[2].push({ data: Bt(s.meta), type: 2 });
    });
    var i = Bt(a);
    r.push(Ye(i.length)), r.push(i), n.forEach(function(s) {
      return r.push(s);
    });
  }), da(r);
}
function c_(e, r) {
  if (e != 0)
    throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var t = [0], a = oi(r, t), n = []; t[0] < r.length; ) {
    var i = r[t[0]] & 3;
    if (i == 0) {
      var s = r[t[0]++] >> 2;
      if (s < 60)
        ++s;
      else {
        var o = s - 59;
        s = r[t[0]], o > 1 && (s |= r[t[0] + 1] << 8), o > 2 && (s |= r[t[0] + 2] << 16), o > 3 && (s |= r[t[0] + 3] << 24), s >>>= 0, s++, t[0] += o;
      }
      n.push(r.slice(t[0], t[0] + s)), t[0] += s;
      continue;
    } else {
      var f = 0, c = 0;
      if (i == 1 ? (c = (r[t[0]] >> 2 & 7) + 4, f = (r[t[0]++] & 224) << 3, f |= r[t[0]++]) : (c = (r[t[0]++] >> 2) + 1, i == 2 ? (f = r[t[0]] | r[t[0] + 1] << 8, t[0] += 2) : (f = (r[t[0]] | r[t[0] + 1] << 8 | r[t[0] + 2] << 16 | r[t[0] + 3] << 24) >>> 0, t[0] += 4)), n = [da(n)], f == 0)
        throw new Error("Invalid offset 0");
      if (f > n[0].length)
        throw new Error("Invalid offset beyond length");
      if (c >= f)
        for (n.push(n[0].slice(-f)), c -= f; c >= n[n.length - 1].length; )
          n.push(n[n.length - 1]), c -= n[n.length - 1].length;
      n.push(n[0].slice(-f, -f + c));
    }
  }
  var l = da(n);
  if (l.length != a)
    throw new Error("Unexpected length: ".concat(l.length, " != ").concat(a));
  return l;
}
function xr(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = e[t++], n = e[t] | e[t + 1] << 8 | e[t + 2] << 16;
    t += 3, r.push(c_(a, e.slice(t, t + n))), t += n;
  }
  if (t !== e.length)
    throw new Error("data is not a valid framed stream!");
  return da(r);
}
function Ya(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = Math.min(e.length - t, 268435455), n = new Uint8Array(4);
    r.push(n);
    var i = Ye(a), s = i.length;
    r.push(i), a <= 60 ? (s++, r.push(new Uint8Array([a - 1 << 2]))) : a <= 256 ? (s += 2, r.push(new Uint8Array([240, a - 1 & 255]))) : a <= 65536 ? (s += 3, r.push(new Uint8Array([244, a - 1 & 255, a - 1 >> 8 & 255]))) : a <= 16777216 ? (s += 4, r.push(new Uint8Array([248, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255]))) : a <= 4294967296 && (s += 5, r.push(new Uint8Array([252, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255, a - 1 >>> 24 & 255]))), r.push(e.slice(t, t + a)), s += a, n[0] = 0, n[1] = s & 255, n[2] = s >> 8 & 255, n[3] = s >> 16 & 255, t += a;
  }
  return da(r);
}
function l_(e, r, t, a) {
  var n = Ma(e), i = n.getUint32(4, !0), s = (a > 1 ? 12 : 8) + mf(i & (a > 1 ? 3470 : 398)) * 4, o = -1, f = -1, c = NaN, l = new Date(2001, 0, 1);
  i & 512 && (o = n.getUint32(s, !0), s += 4), s += mf(i & (a > 1 ? 12288 : 4096)) * 4, i & 16 && (f = n.getUint32(s, !0), s += 4), i & 32 && (c = n.getFloat64(s, !0), s += 8), i & 64 && (l.setTime(l.getTime() + n.getFloat64(s, !0) * 1e3), s += 8);
  var u;
  switch (e[2]) {
    case 0:
      break;
    case 2:
      u = { t: "n", v: c };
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
      if (o > -1)
        u = { t: "s", v: t[o] };
      else if (f > -1)
        u = { t: "s", v: r[f] };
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
function u_(e, r, t) {
  var a = Ma(e), n = a.getUint32(8, !0), i = 12, s = -1, o = -1, f = NaN, c = NaN, l = new Date(2001, 0, 1);
  n & 1 && (f = o_(e, i), i += 16), n & 2 && (c = a.getFloat64(i, !0), i += 8), n & 4 && (l.setTime(l.getTime() + a.getFloat64(i, !0) * 1e3), i += 8), n & 8 && (o = a.getUint32(i, !0), i += 4), n & 16 && (s = a.getUint32(i, !0), i += 4);
  var u;
  switch (e[1]) {
    case 0:
      break;
    case 2:
      u = { t: "n", v: f };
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
      if (s > -1)
        u = { t: "s", v: t[s] };
      else
        throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
      break;
    case 10:
      u = { t: "n", v: f };
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
  }
  return u;
}
function Cs(e, r) {
  var t = new Uint8Array(32), a = Ma(t), n = 12, i = 0;
  switch (t[0] = 5, e.t) {
    case "n":
      t[1] = 2, f_(t, n, e.v), i |= 1, n += 16;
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
function Bs(e, r) {
  var t = new Uint8Array(32), a = Ma(t), n = 12, i = 0;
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
function h_(e, r, t) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return l_(e, r, t, e[0]);
    case 5:
      return u_(e, r, t);
    default:
      throw new Error("Unsupported payload version ".concat(e[0]));
  }
}
function Rt(e) {
  var r = Ve(e);
  return oi(r[1][0].data);
}
function xf(e, r) {
  var t = Ve(r.data), a = ht(t[1][0].data), n = t[3], i = [];
  return (n || []).forEach(function(s) {
    var o = Ve(s.data), f = ht(o[1][0].data) >>> 0;
    switch (a) {
      case 1:
        i[f] = e0(o[3][0].data);
        break;
      case 8:
        {
          var c = e[Rt(o[9][0].data)][0], l = Ve(c.data), u = e[Rt(l[1][0].data)][0], h = ht(u.meta[1][0].data);
          if (h != 2001)
            throw new Error("2000 unexpected reference to ".concat(h));
          var d = Ve(u.data);
          i[f] = d[3].map(function(m) {
            return e0(m.data);
          }).join("");
        }
        break;
    }
  }), i;
}
function d_(e, r) {
  var t, a, n, i, s, o, f, c, l, u, h, d, m, p, x = Ve(e), v = ht(x[1][0].data) >>> 0, y = ht(x[2][0].data) >>> 0, g = ((a = (t = x[8]) == null ? void 0 : t[0]) == null ? void 0 : a.data) && ht(x[8][0].data) > 0 || !1, b, _;
  if ((i = (n = x[7]) == null ? void 0 : n[0]) != null && i.data && r != 0)
    b = (o = (s = x[7]) == null ? void 0 : s[0]) == null ? void 0 : o.data, _ = (c = (f = x[6]) == null ? void 0 : f[0]) == null ? void 0 : c.data;
  else if ((u = (l = x[4]) == null ? void 0 : l[0]) != null && u.data && r != 1)
    b = (d = (h = x[4]) == null ? void 0 : h[0]) == null ? void 0 : d.data, _ = (p = (m = x[3]) == null ? void 0 : m[0]) == null ? void 0 : p.data;
  else
    throw "NUMBERS Tile missing ".concat(r, " cell storage");
  for (var k = g ? 4 : 1, S = Ma(b), R = [], T = 0; T < b.length / 2; ++T) {
    var B = S.getUint16(T * 2, !0);
    B < 65535 && R.push([T, B]);
  }
  if (R.length != y)
    throw "Expected ".concat(y, " cells, found ").concat(R.length);
  var P = [];
  for (T = 0; T < R.length - 1; ++T)
    P[R[T][0]] = _.subarray(R[T][1] * k, R[T + 1][1] * k);
  return R.length >= 1 && (P[R[R.length - 1][0]] = _.subarray(R[R.length - 1][1] * k)), { R: v, cells: P };
}
function p_(e, r) {
  var t, a = Ve(r.data), n = (t = a == null ? void 0 : a[7]) != null && t[0] ? ht(a[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, i = $0(a[5], function(s) {
    return d_(s, n);
  });
  return {
    nrows: ht(a[4][0].data) >>> 0,
    data: i.reduce(function(s, o) {
      return s[o.R] || (s[o.R] = []), o.cells.forEach(function(f, c) {
        if (s[o.R][c])
          throw new Error("Duplicate cell r=".concat(o.R, " c=").concat(c));
        s[o.R][c] = f;
      }), s;
    }, [])
  };
}
function m_(e, r, t) {
  var a, n = Ve(r.data), i = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
  if (i.e.r = (ht(n[6][0].data) >>> 0) - 1, i.e.r < 0)
    throw new Error("Invalid row varint ".concat(n[6][0].data));
  if (i.e.c = (ht(n[7][0].data) >>> 0) - 1, i.e.c < 0)
    throw new Error("Invalid col varint ".concat(n[7][0].data));
  t["!ref"] = Ce(i);
  var s = Ve(n[4][0].data), o = xf(e, e[Rt(s[4][0].data)][0]), f = (a = s[17]) != null && a[0] ? xf(e, e[Rt(s[17][0].data)][0]) : [], c = Ve(s[3][0].data), l = 0;
  c[1].forEach(function(u) {
    var h = Ve(u.data), d = e[Rt(h[2][0].data)][0], m = ht(d.meta[1][0].data);
    if (m != 6002)
      throw new Error("6001 unexpected reference to ".concat(m));
    var p = p_(e, d);
    p.data.forEach(function(x, v) {
      x.forEach(function(y, g) {
        var b = Ee({ r: l + v, c: g }), _ = h_(y, o, f);
        _ && (t[b] = _);
      });
    }), l += p.nrows;
  });
}
function x_(e, r) {
  var t = Ve(r.data), a = { "!ref": "A1" }, n = e[Rt(t[2][0].data)], i = ht(n[0].meta[1][0].data);
  if (i != 6001)
    throw new Error("6000 unexpected reference to ".concat(i));
  return m_(e, n[0], a), a;
}
function g_(e, r) {
  var t, a = Ve(r.data), n = {
    name: (t = a[1]) != null && t[0] ? e0(a[1][0].data) : "",
    sheets: []
  }, i = $0(a[2], Rt);
  return i.forEach(function(s) {
    e[s].forEach(function(o) {
      var f = ht(o.meta[1][0].data);
      f == 6e3 && n.sheets.push(x_(e, o));
    });
  }), n;
}
function v_(e, r) {
  var t = j0(), a = Ve(r.data), n = $0(a[1], Rt);
  if (n.forEach(function(i) {
    e[i].forEach(function(s) {
      var o = ht(s.meta[1][0].data);
      if (o == 2) {
        var f = g_(e, s);
        f.sheets.forEach(function(c, l) {
          G0(t, c, l == 0 ? f.name : f.name + "_" + l, !0);
        });
      }
    });
  }), t.SheetNames.length == 0)
    throw new Error("Empty NUMBERS file");
  return t;
}
function Is(e) {
  var r, t, a, n, i = {}, s = [];
  if (e.FullPaths.forEach(function(f) {
    if (f.match(/\.iwpv2/))
      throw new Error("Unsupported password protection");
  }), e.FileIndex.forEach(function(f) {
    if (f.name.match(/\.iwa$/)) {
      var c;
      try {
        c = xr(f.content);
      } catch (u) {
        return console.log("?? " + f.content.length + " " + (u.message || u));
      }
      var l;
      try {
        l = mr(c);
      } catch (u) {
        return console.log("## " + (u.message || u));
      }
      l.forEach(function(u) {
        i[u.id] = u.messages, s.push(u.id);
      });
    }
  }), !s.length)
    throw new Error("File has no messages");
  var o = ((n = (a = (t = (r = i == null ? void 0 : i[1]) == null ? void 0 : r[0]) == null ? void 0 : t.meta) == null ? void 0 : a[1]) == null ? void 0 : n[0].data) && ht(i[1][0].meta[1][0].data) == 1 && i[1][0];
  if (o || s.forEach(function(f) {
    i[f].forEach(function(c) {
      var l = ht(c.meta[1][0].data) >>> 0;
      if (l == 1)
        if (!o)
          o = c;
        else
          throw new Error("Document has multiple roots");
    });
  }), !o)
    throw new Error("Cannot find Document root");
  return v_(i, o);
}
function w_(e, r, t) {
  var a, n, i, s;
  if (!((a = e[6]) != null && a[0]) || !((n = e[7]) != null && n[0]))
    throw "Mutation only works on post-BNC storages!";
  var o = ((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) && ht(e[8][0].data) > 0 || !1;
  if (o)
    throw "Math only works with normal offsets";
  for (var f = 0, c = Ma(e[7][0].data), l = 0, u = [], h = Ma(e[4][0].data), d = 0, m = [], p = 0; p < r.length; ++p) {
    if (r[p] == null) {
      c.setUint16(p * 2, 65535, !0), h.setUint16(p * 2, 65535);
      continue;
    }
    c.setUint16(p * 2, l, !0), h.setUint16(p * 2, d, !0);
    var x, v;
    switch (typeof r[p]) {
      case "string":
        x = Cs({ t: "s", v: r[p] }, t), v = Bs({ t: "s", v: r[p] }, t);
        break;
      case "number":
        x = Cs({ t: "n", v: r[p] }, t), v = Bs({ t: "n", v: r[p] }, t);
        break;
      case "boolean":
        x = Cs({ t: "b", v: r[p] }, t), v = Bs({ t: "b", v: r[p] }, t);
        break;
      default:
        throw new Error("Unsupported value " + r[p]);
    }
    u.push(x), l += x.length, m.push(v), d += v.length, ++f;
  }
  for (e[2][0].data = Ye(f); p < e[7][0].data.length / 2; ++p)
    c.setUint16(p * 2, 65535, !0), h.setUint16(p * 2, 65535, !0);
  return e[6][0].data = da(u), e[3][0].data = da(m), f;
}
function y_(e, r) {
  if (!r || !r.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var t = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
  var a = er(t["!ref"]);
  a.s.r = a.s.c = 0;
  var n = !1;
  a.e.c > 9 && (n = !0, a.e.c = 9), a.e.r > 49 && (n = !0, a.e.r = 49), n && console.error("The Numbers writer is currently limited to ".concat(Ce(a)));
  var i = Zi(t, { range: a, header: 1 }), s = ["~Sh33tJ5~"];
  i.forEach(function(U) {
    return U.forEach(function(L) {
      typeof L == "string" && s.push(L);
    });
  });
  var o = {}, f = [], c = we.read(r.numbers, { type: "base64" });
  c.FileIndex.map(function(U, L) {
    return [U, c.FullPaths[L]];
  }).forEach(function(U) {
    var L = U[0], M = U[1];
    if (L.type == 2 && L.name.match(/\.iwa/)) {
      var Q = L.content, fe = xr(Q), ce = mr(fe);
      ce.forEach(function(ie) {
        f.push(ie.id), o[ie.id] = { deps: [], location: M, type: ht(ie.messages[0].meta[1][0].data) };
      });
    }
  }), f.sort(function(U, L) {
    return U - L;
  });
  var l = f.filter(function(U) {
    return U > 1;
  }).map(function(U) {
    return [U, Ye(U)];
  });
  c.FileIndex.map(function(U, L) {
    return [U, c.FullPaths[L]];
  }).forEach(function(U) {
    var L = U[0];
    if (U[1], !!L.name.match(/\.iwa/)) {
      var M = mr(xr(L.content));
      M.forEach(function(Q) {
        Q.messages.forEach(function(fe) {
          l.forEach(function(ce) {
            Q.messages.some(function(ie) {
              return ht(ie.meta[1][0].data) != 11006 && s_(ie.data, ce[1]);
            }) && o[ce[0]].deps.push(Q.id);
          });
        });
      });
    }
  });
  for (var u = we.find(c, o[1].location), h = mr(xr(u.content)), d, m = 0; m < h.length; ++m) {
    var p = h[m];
    p.id == 1 && (d = p);
  }
  var x = Rt(Ve(d.messages[0].data)[1][0].data);
  for (u = we.find(c, o[x].location), h = mr(xr(u.content)), m = 0; m < h.length; ++m)
    p = h[m], p.id == x && (d = p);
  for (x = Rt(Ve(d.messages[0].data)[2][0].data), u = we.find(c, o[x].location), h = mr(xr(u.content)), m = 0; m < h.length; ++m)
    p = h[m], p.id == x && (d = p);
  for (x = Rt(Ve(d.messages[0].data)[2][0].data), u = we.find(c, o[x].location), h = mr(xr(u.content)), m = 0; m < h.length; ++m)
    p = h[m], p.id == x && (d = p);
  var v = Ve(d.messages[0].data);
  {
    v[6][0].data = Ye(a.e.r + 1), v[7][0].data = Ye(a.e.c + 1);
    var y = Rt(v[46][0].data), g = we.find(c, o[y].location), b = mr(xr(g.content));
    {
      for (var _ = 0; _ < b.length && b[_].id != y; ++_)
        ;
      if (b[_].id != y)
        throw "Bad ColumnRowUIDMapArchive";
      var k = Ve(b[_].messages[0].data);
      k[1] = [], k[2] = [], k[3] = [];
      for (var S = 0; S <= a.e.c; ++S) {
        var R = [];
        R[1] = R[2] = [{ type: 0, data: Ye(S + 420690) }], k[1].push({ type: 2, data: Bt(R) }), k[2].push({ type: 0, data: Ye(S) }), k[3].push({ type: 0, data: Ye(S) });
      }
      k[4] = [], k[5] = [], k[6] = [];
      for (var T = 0; T <= a.e.r; ++T)
        R = [], R[1] = R[2] = [{ type: 0, data: Ye(T + 726270) }], k[4].push({ type: 2, data: Bt(R) }), k[5].push({ type: 0, data: Ye(T) }), k[6].push({ type: 0, data: Ye(T) });
      b[_].messages[0].data = Bt(k);
    }
    g.content = Ya(Xa(b)), g.size = g.content.length, delete v[46];
    var B = Ve(v[4][0].data);
    {
      B[7][0].data = Ye(a.e.r + 1);
      var P = Ve(B[1][0].data), D = Rt(P[2][0].data);
      g = we.find(c, o[D].location), b = mr(xr(g.content));
      {
        if (b[0].id != D)
          throw "Bad HeaderStorageBucket";
        var W = Ve(b[0].messages[0].data);
        for (T = 0; T < i.length; ++T) {
          var se = Ve(W[2][0].data);
          se[1][0].data = Ye(T), se[4][0].data = Ye(i[T].length), W[2][T] = { type: W[2][0].type, data: Bt(se) };
        }
        b[0].messages[0].data = Bt(W);
      }
      g.content = Ya(Xa(b)), g.size = g.content.length;
      var z = Rt(B[2][0].data);
      g = we.find(c, o[z].location), b = mr(xr(g.content));
      {
        if (b[0].id != z)
          throw "Bad HeaderStorageBucket";
        for (W = Ve(b[0].messages[0].data), S = 0; S <= a.e.c; ++S)
          se = Ve(W[2][0].data), se[1][0].data = Ye(S), se[4][0].data = Ye(a.e.r + 1), W[2][S] = { type: W[2][0].type, data: Bt(se) };
        b[0].messages[0].data = Bt(W);
      }
      g.content = Ya(Xa(b)), g.size = g.content.length;
      var ee = Rt(B[4][0].data);
      (function() {
        for (var U = we.find(c, o[ee].location), L = mr(xr(U.content)), M, Q = 0; Q < L.length; ++Q) {
          var fe = L[Q];
          fe.id == ee && (M = fe);
        }
        var ce = Ve(M.messages[0].data);
        {
          ce[3] = [];
          var ie = [];
          s.forEach(function(O, et) {
            ie[1] = [{ type: 0, data: Ye(et) }], ie[2] = [{ type: 0, data: Ye(1) }], ie[3] = [{ type: 2, data: i_(O) }], ce[3].push({ type: 2, data: Bt(ie) });
          });
        }
        M.messages[0].data = Bt(ce);
        var ae = Xa(L), Ie = Ya(ae);
        U.content = Ie, U.size = U.content.length;
      })();
      var re = Ve(B[3][0].data);
      {
        var Le = re[1][0];
        delete re[2];
        var H = Ve(Le.data);
        {
          var ke = Rt(H[2][0].data);
          (function() {
            for (var U = we.find(c, o[ke].location), L = mr(xr(U.content)), M, Q = 0; Q < L.length; ++Q) {
              var fe = L[Q];
              fe.id == ke && (M = fe);
            }
            var ce = Ve(M.messages[0].data);
            {
              delete ce[6], delete re[7];
              var ie = new Uint8Array(ce[5][0].data);
              ce[5] = [];
              for (var ae = 0, Ie = 0; Ie <= a.e.r; ++Ie) {
                var O = Ve(ie);
                ae += w_(O, i[Ie], s), O[1][0].data = Ye(Ie), ce[5].push({ data: Bt(O), type: 2 });
              }
              ce[1] = [{ type: 0, data: Ye(a.e.c + 1) }], ce[2] = [{ type: 0, data: Ye(a.e.r + 1) }], ce[3] = [{ type: 0, data: Ye(ae) }], ce[4] = [{ type: 0, data: Ye(a.e.r + 1) }];
            }
            M.messages[0].data = Bt(ce);
            var et = Xa(L), Ue = Ya(et);
            U.content = Ue, U.size = U.content.length;
          })();
        }
        Le.data = Bt(H);
      }
      B[3][0].data = Bt(re);
    }
    v[4][0].data = Bt(B);
  }
  d.messages[0].data = Bt(v);
  var Fe = Xa(h), N = Ya(Fe);
  return u.content = N, u.size = u.content.length, c;
}
function Vl(e) {
  return function(t) {
    for (var a = 0; a != e.length; ++a) {
      var n = e[a];
      t[n[0]] === void 0 && (t[n[0]] = n[1]), n[2] === "n" && (t[n[0]] = Number(t[n[0]]));
    }
  };
}
function z0(e) {
  Vl([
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
function W0(e) {
  Vl([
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
function __(e) {
  return Pe.WS.indexOf(e) > -1 ? "sheet" : e == Pe.CS ? "chart" : e == Pe.DS ? "dialog" : e == Pe.MS ? "macro" : e && e.length ? e : "sheet";
}
function k_(e, r) {
  if (!e) return 0;
  try {
    e = r.map(function(a) {
      return a.id || (a.id = a.strRelID), [a.name, e["!id"][a.id].Target, __(e["!id"][a.id].Type)];
    });
  } catch {
    return null;
  }
  return !e || e.length === 0 ? null : e;
}
function S_(e, r, t, a, n, i, s, o, f, c, l, u) {
  try {
    i[a] = Wn(sr(e, t, !0), r);
    var h = kt(e, r), d;
    switch (o) {
      case "sheet":
        d = jw(h, r, n, f, i[a], c, l, u);
        break;
      case "chart":
        if (d = Gw(h, r, n, f, i[a], c, l, u), !d || !d["!drawel"]) break;
        var m = Ln(d["!drawel"].Target, r), p = ti(m), x = Ox(sr(e, m, !0), Wn(sr(e, p, !0), m)), v = Ln(x, m), y = ti(v);
        d = ww(sr(e, v, !0), v, f, Wn(sr(e, y, !0), v), c, d);
        break;
      case "macro":
        d = Xw(h, r, n, f, i[a], c, l, u);
        break;
      case "dialog":
        d = Yw(h, r, n, f, i[a], c, l, u);
        break;
      default:
        throw new Error("Unrecognized sheet type " + o);
    }
    s[a] = d;
    var g = [];
    i && i[a] && dt(i[a]).forEach(function(b) {
      var _ = "";
      if (i[a][b].Type == Pe.CMNT) {
        _ = Ln(i[a][b].Target, r);
        var k = qw(kt(e, _, !0), _, f);
        if (!k || !k.length) return;
        ef(d, k, !1);
      }
      i[a][b].Type == Pe.TCMNT && (_ = Ln(i[a][b].Target, r), g = g.concat(Dx(kt(e, _, !0), f)));
    }), g && g.length && ef(d, g, !0, f.people || []);
  } catch (b) {
    if (f.WTF) throw b;
  }
}
function dr(e) {
  return e.charAt(0) == "/" ? e.slice(1) : e;
}
function E_(e, r) {
  if (vn(), r = r || {}, z0(r), vr(e, "META-INF/manifest.xml") || vr(e, "objectdata.xml")) return hf(e, r);
  if (vr(e, "Index/Document.iwa")) {
    if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
    if (typeof Is < "u") {
      if (e.FileIndex) return Is(e);
      var t = we.utils.cfb_new();
      return _o(e).forEach(function(se) {
        Be(t, se, Ph(e, se));
      }), Is(t);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!vr(e, "[Content_Types].xml"))
    throw vr(e, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : vr(e, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
  var a = _o(e), n = A1(sr(e, "[Content_Types].xml")), i = !1, s, o;
  if (n.workbooks.length === 0 && (o = "xl/workbook.xml", kt(e, o, !0) && n.workbooks.push(o)), n.workbooks.length === 0) {
    if (o = "xl/workbook.bin", !kt(e, o, !0)) throw new Error("Could not find workbook");
    n.workbooks.push(o), i = !0;
  }
  n.workbooks[0].slice(-3) == "bin" && (i = !0);
  var f = {}, c = {};
  if (!r.bookSheets && !r.bookProps) {
    if (Hn = [], n.sst) try {
      Hn = Zw(kt(e, dr(n.sst)), n.sst, r);
    } catch (se) {
      if (r.WTF) throw se;
    }
    r.cellStyles && n.themes.length && (f = Jw(sr(e, n.themes[0].replace(/^\//, ""), !0) || "", n.themes[0], r)), n.style && (c = Kw(kt(e, dr(n.style)), n.style, f, r));
  }
  n.links.map(function(se) {
    try {
      var z = Wn(sr(e, ti(dr(se))), se);
      return ey(kt(e, dr(se)), z, se, r);
    } catch {
    }
  });
  var l = Vw(kt(e, dr(n.workbooks[0])), n.workbooks[0], r), u = {}, h = "";
  n.coreprops.length && (h = kt(e, dr(n.coreprops[0]), !0), h && (u = Oc(h)), n.extprops.length !== 0 && (h = kt(e, dr(n.extprops[0]), !0), h && P1(h, u, r)));
  var d = {};
  (!r.bookSheets || r.bookProps) && n.custprops.length !== 0 && (h = sr(e, dr(n.custprops[0]), !0), h && (d = L1(h, r)));
  var m = {};
  if ((r.bookSheets || r.bookProps) && (l.Sheets ? s = l.Sheets.map(function(z) {
    return z.name;
  }) : u.Worksheets && u.SheetNames.length > 0 && (s = u.SheetNames), r.bookProps && (m.Props = u, m.Custprops = d), r.bookSheets && typeof s < "u" && (m.SheetNames = s), r.bookSheets ? m.SheetNames : r.bookProps))
    return m;
  s = {};
  var p = {};
  r.bookDeps && n.calcchain && (p = Qw(kt(e, dr(n.calcchain)), n.calcchain));
  var x = 0, v = {}, y, g;
  {
    var b = l.Sheets;
    u.Worksheets = b.length, u.SheetNames = [];
    for (var _ = 0; _ != b.length; ++_)
      u.SheetNames[_] = b[_].name;
  }
  var k = i ? "bin" : "xml", S = n.workbooks[0].lastIndexOf("/"), R = (n.workbooks[0].slice(0, S + 1) + "_rels/" + n.workbooks[0].slice(S + 1) + ".rels").replace(/^\//, "");
  vr(e, R) || (R = "xl/_rels/workbook." + k + ".rels");
  var T = Wn(sr(e, R, !0), R.replace(/_rels.*/, "s5s"));
  (n.metadata || []).length >= 1 && (r.xlmeta = ty(kt(e, dr(n.metadata[0])), n.metadata[0], r)), (n.people || []).length >= 1 && (r.people = Rx(kt(e, dr(n.people[0])), r)), T && (T = k_(T, l.Sheets));
  var B = kt(e, "xl/worksheets/sheet.xml", !0) ? 1 : 0;
  e: for (x = 0; x != u.Worksheets; ++x) {
    var P = "sheet";
    if (T && T[x] ? (y = "xl/" + T[x][1].replace(/[\/]?xl\//, ""), vr(e, y) || (y = T[x][1]), vr(e, y) || (y = R.replace(/_rels\/.*$/, "") + T[x][1]), P = T[x][2]) : (y = "xl/worksheets/sheet" + (x + 1 - B) + "." + k, y = y.replace(/sheet0\./, "sheet.")), g = y.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), r && r.sheets != null) switch (typeof r.sheets) {
      case "number":
        if (x != r.sheets) continue e;
        break;
      case "string":
        if (u.SheetNames[x].toLowerCase() != r.sheets.toLowerCase()) continue e;
        break;
      default:
        if (Array.isArray && Array.isArray(r.sheets)) {
          for (var D = !1, W = 0; W != r.sheets.length; ++W)
            typeof r.sheets[W] == "number" && r.sheets[W] == x && (D = 1), typeof r.sheets[W] == "string" && r.sheets[W].toLowerCase() == u.SheetNames[x].toLowerCase() && (D = 1);
          if (!D) continue e;
        }
    }
    S_(e, y, g, u.SheetNames[x], x, v, s, P, r, l, f, c);
  }
  return m = {
    Directory: n,
    Workbook: l,
    Props: u,
    Custprops: d,
    Deps: p,
    Sheets: s,
    SheetNames: u.SheetNames,
    Strings: Hn,
    Styles: c,
    Themes: f,
    SSF: at(Se)
  }, r && r.bookFiles && (e.files ? (m.keys = a, m.files = e.files) : (m.keys = [], m.files = {}, e.FullPaths.forEach(function(se, z) {
    se = se.replace(/^Root Entry[\/]/, ""), m.keys.push(se), m.files[se] = e.FileIndex[z];
  }))), r && r.bookVBA && (n.vba.length > 0 ? m.vbaraw = kt(e, dr(n.vba[0]), !0) : n.defaults && n.defaults.bin === Vx && (m.vbaraw = kt(e, "xl/vbaProject.bin", !0))), m;
}
function T_(e, r) {
  var t = r || {}, a = "Workbook", n = we.find(e, a);
  try {
    if (a = "/!DataSpaces/Version", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    if (tm(n.content), a = "/!DataSpaces/DataSpaceMap", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var i = am(n.content);
    if (i.length !== 1 || i[0].comps.length !== 1 || i[0].comps[0].t !== 0 || i[0].name !== "StrongEncryptionDataSpace" || i[0].comps[0].v !== "EncryptedPackage")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var s = nm(n.content);
    if (s.length != 1 || s[0] != "StrongEncryptionTransform")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    sm(n.content);
  } catch {
  }
  if (a = "/EncryptionInfo", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  var o = om(n.content);
  if (a = "/EncryptedPackage", n = we.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  if (o[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(o[1], n.content, t.password || "", t);
  if (o[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(o[1], n.content, t.password || "", t);
  throw new Error("File is password-protected");
}
function F_(e, r) {
  return r.bookType == "ods" ? Hl(e, r) : r.bookType == "numbers" ? y_(e, r) : r.bookType == "xlsb" ? b_(e, r) : A_(e, r);
}
function b_(e, r) {
  rn = 1024, e && !e.SSF && (e.SSF = at(Se)), e && e.SSF && (vn(), as(e.SSF), r.revssf = is(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, Vn ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = r.bookType == "xlsb" ? "bin" : "xml", a = gl.indexOf(r.bookType) > -1, n = b0();
  W0(r = r || {});
  var i = d0(), s = "", o = 0;
  if (r.cellXfs = [], va(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Be(i, s, Nc(e.Props, r)), n.coreprops.push(s), Ke(r.rels, 2, s, Pe.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var f = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && f.push(e.SheetNames[c]);
    e.Props.SheetNames = f;
  }
  for (e.Props.Worksheets = e.Props.SheetNames.length, Be(i, s, Rc(e.Props)), n.extprops.push(s), Ke(r.rels, 3, s, Pe.EXT_PROPS), e.Custprops !== e.Props && dt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Be(i, s, Lc(e.Custprops)), n.custprops.push(s), Ke(r.rels, 4, s, Pe.CUST_PROPS)), o = 1; o <= e.SheetNames.length; ++o) {
    var l = { "!id": {} }, u = e.Sheets[e.SheetNames[o - 1]], h = (u || {})["!type"] || "sheet";
    switch (h) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + o + "." + t, Be(i, s, ay(o - 1, s, r, e, l)), n.sheets.push(s), Ke(r.wbrels, -1, "worksheets/sheet" + o + "." + t, Pe.WS[0]);
    }
    if (u) {
      var d = u["!comments"], m = !1, p = "";
      d && d.length > 0 && (p = "xl/comments" + o + "." + t, Be(i, p, sy(d, p)), n.comments.push(p), Ke(l, -1, "../comments" + o + "." + t, Pe.CMNT), m = !0), u["!legacy"] && m && Be(i, "xl/drawings/vmlDrawing" + o + ".vml", ml(o, u["!comments"])), delete u["!comments"], delete u["!legacy"];
    }
    l["!id"].rId1 && Be(i, ti(s), cn(l));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Be(i, s, iy(r.Strings, s, r)), n.strs.push(s), Ke(r.wbrels, -1, "sharedStrings." + t, Pe.SST)), s = "xl/workbook." + t, Be(i, s, ry(e, s)), n.workbooks.push(s), Ke(r.rels, 1, s, Pe.WB), s = "xl/theme/theme1.xml", Be(i, s, N0(e.Themes, r)), n.themes.push(s), Ke(r.wbrels, -1, "theme/theme1.xml", Pe.THEME), s = "xl/styles." + t, Be(i, s, ny(e, s, r)), n.styles.push(s), Ke(r.wbrels, -1, "styles." + t, Pe.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Be(i, s, e.vbaraw), n.vba.push(s), Ke(r.wbrels, -1, "vbaProject.bin", Pe.VBA)), s = "xl/metadata." + t, Be(i, s, oy(s)), n.metadata.push(s), Ke(r.wbrels, -1, "metadata." + t, Pe.XLMETA), Be(i, "[Content_Types].xml", Bc(n, r)), Be(i, "_rels/.rels", cn(r.rels)), Be(i, "xl/_rels/workbook." + t + ".rels", cn(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function A_(e, r) {
  rn = 1024, e && !e.SSF && (e.SSF = at(Se)), e && e.SSF && (vn(), as(e.SSF), r.revssf = is(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, Vn ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = "xml", a = gl.indexOf(r.bookType) > -1, n = b0();
  W0(r = r || {});
  var i = d0(), s = "", o = 0;
  if (r.cellXfs = [], va(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Be(i, s, Nc(e.Props, r)), n.coreprops.push(s), Ke(r.rels, 2, s, Pe.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var f = [], c = 0; c < e.SheetNames.length; ++c)
      (e.Workbook.Sheets[c] || {}).Hidden != 2 && f.push(e.SheetNames[c]);
    e.Props.SheetNames = f;
  }
  e.Props.Worksheets = e.Props.SheetNames.length, Be(i, s, Rc(e.Props)), n.extprops.push(s), Ke(r.rels, 3, s, Pe.EXT_PROPS), e.Custprops !== e.Props && dt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Be(i, s, Lc(e.Custprops)), n.custprops.push(s), Ke(r.rels, 4, s, Pe.CUST_PROPS));
  var l = ["SheetJ5"];
  for (r.tcid = 0, o = 1; o <= e.SheetNames.length; ++o) {
    var u = { "!id": {} }, h = e.Sheets[e.SheetNames[o - 1]], d = (h || {})["!type"] || "sheet";
    switch (d) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + o + "." + t, Be(i, s, Al(o - 1, r, e, u)), n.sheets.push(s), Ke(r.wbrels, -1, "worksheets/sheet" + o + "." + t, Pe.WS[0]);
    }
    if (h) {
      var m = h["!comments"], p = !1, x = "";
      if (m && m.length > 0) {
        var v = !1;
        m.forEach(function(y) {
          y[1].forEach(function(g) {
            g.T == !0 && (v = !0);
          });
        }), v && (x = "xl/threadedComments/threadedComment" + o + "." + t, Be(i, x, Px(m, l, r)), n.threadedcomments.push(x), Ke(u, -1, "../threadedComments/threadedComment" + o + "." + t, Pe.TCMNT)), x = "xl/comments" + o + "." + t, Be(i, x, xl(m)), n.comments.push(x), Ke(u, -1, "../comments" + o + "." + t, Pe.CMNT), p = !0;
      }
      h["!legacy"] && p && Be(i, "xl/drawings/vmlDrawing" + o + ".vml", ml(o, h["!comments"])), delete h["!comments"], delete h["!legacy"];
    }
    u["!id"].rId1 && Be(i, ti(s), cn(u));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Be(i, s, al(r.Strings, r)), n.strs.push(s), Ke(r.wbrels, -1, "sharedStrings." + t, Pe.SST)), s = "xl/workbook." + t, Be(i, s, Nl(e)), n.workbooks.push(s), Ke(r.rels, 1, s, Pe.WB), s = "xl/theme/theme1.xml", Be(i, s, N0(e.Themes, r)), n.themes.push(s), Ke(r.wbrels, -1, "theme/theme1.xml", Pe.THEME), s = "xl/styles." + t, Be(i, s, ul(e, r)), n.styles.push(s), Ke(r.wbrels, -1, "styles." + t, Pe.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Be(i, s, e.vbaraw), n.vba.push(s), Ke(r.wbrels, -1, "vbaProject.bin", Pe.VBA)), s = "xl/metadata." + t, Be(i, s, pl()), n.metadata.push(s), Ke(r.wbrels, -1, "metadata." + t, Pe.XLMETA), l.length > 1 && (s = "xl/persons/person.xml", Be(i, s, Lx(l)), n.people.push(s), Ke(r.wbrels, -1, "persons/person.xml", Pe.PEOPLE)), Be(i, "[Content_Types].xml", Bc(n, r)), Be(i, "_rels/.rels", cn(r.rels)), Be(i, "xl/_rels/workbook." + t + ".rels", cn(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function H0(e, r) {
  var t = "";
  switch ((r || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      t = fr(e.slice(0, 12));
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
function C_(e, r) {
  return we.find(e, "EncryptedPackage") ? T_(e, r) : Ll(e, r);
}
function B_(e, r) {
  var t, a = e, n = r || {};
  return n.type || (n.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t = ic(a, n), E_(t, n);
}
function jl(e, r) {
  var t = 0;
  e: for (; t < e.length; ) switch (e.charCodeAt(t)) {
    case 10:
    case 13:
    case 32:
      ++t;
      break;
    case 60:
      return qs(e.slice(t), r);
    default:
      break e;
  }
  return dn.to_workbook(e, r);
}
function I_(e, r) {
  var t = "", a = H0(e, r);
  switch (r.type) {
    case "base64":
      t = fr(e);
      break;
    case "binary":
      t = e;
      break;
    case "buffer":
      t = e.toString("binary");
      break;
    case "array":
      t = Da(e);
      break;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return a[0] == 239 && a[1] == 187 && a[2] == 191 && (t = Ze(t)), r.type = "binary", jl(t, r);
}
function O_(e, r) {
  var t = e;
  return r.type == "base64" && (t = fr(t)), t = Kn.utils.decode(1200, t.slice(2), "str"), r.type = "binary", jl(t, r);
}
function N_(e) {
  return e.match(/[^\x00-\x7F]/) ? Mr(e) : e;
}
function Os(e, r, t, a) {
  return a ? (t.type = "string", dn.to_workbook(e, t)) : dn.to_workbook(r, t);
}
function t0(e, r) {
  f0();
  var t = r || {};
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return t0(new Uint8Array(e), (t = at(t), t.type = "array", t));
  typeof Uint8Array < "u" && e instanceof Uint8Array && !t.type && (t.type = typeof Deno < "u" ? "buffer" : "array");
  var a = e, n = [0, 0, 0, 0], i = !1;
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), un = {}, t.dateNF && (un.dateNF = t.dateNF), t.type || (t.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), t.type == "file" && (t.type = Oe ? "buffer" : "binary", a = bh(e), typeof Uint8Array < "u" && !Oe && (t.type = "array")), t.type == "string" && (i = !0, t.type = "binary", t.codepage = 65001, a = N_(e)), t.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
    var s = new ArrayBuffer(3), o = new Uint8Array(s);
    if (o.foo = "bar", !o.foo)
      return t = at(t), t.type = "array", t0(c0(a), t);
  }
  switch ((n = H0(a, t))[0]) {
    case 208:
      if (n[1] === 207 && n[2] === 17 && n[3] === 224 && n[4] === 161 && n[5] === 177 && n[6] === 26 && n[7] === 225) return C_(we.read(a, t), t);
      break;
    case 9:
      if (n[1] <= 8) return Ll(a, t);
      break;
    case 60:
      return qs(a, t);
    case 73:
      if (n[1] === 73 && n[2] === 42 && n[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
      if (n[1] === 68) return Mp(a, t);
      break;
    case 84:
      if (n[1] === 65 && n[2] === 66 && n[3] === 76) return tl.to_workbook(a, t);
      break;
    case 80:
      return n[1] === 75 && n[2] < 9 && n[3] < 9 ? B_(a, t) : Os(e, a, t, i);
    case 239:
      return n[3] === 60 ? qs(a, t) : Os(e, a, t, i);
    case 255:
      if (n[1] === 254)
        return O_(a, t);
      if (n[1] === 0 && n[2] === 2 && n[3] === 0) return Ba.to_workbook(a, t);
      break;
    case 0:
      if (n[1] === 0 && (n[2] >= 2 && n[3] === 0 || n[2] === 0 && (n[3] === 8 || n[3] === 9)))
        return Ba.to_workbook(a, t);
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return Zs.to_workbook(a, t);
    case 123:
      if (n[1] === 92 && n[2] === 114 && n[3] === 116) return fl.to_workbook(a, t);
      break;
    case 10:
    case 13:
    case 32:
      return I_(a, t);
    case 137:
      if (n[1] === 80 && n[2] === 78 && n[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
      break;
  }
  return Lp.indexOf(n[0]) > -1 && n[2] <= 12 && n[3] <= 31 ? Zs.to_workbook(a, t) : Os(e, a, t, i);
}
function Gl(e, r) {
  switch (r.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      r.type = "";
      break;
    case "file":
      return ui(r.file, we.write(e, { type: Oe ? "buffer" : "" }));
    case "string":
      throw new Error("'string' output type invalid for '" + r.bookType + "' files");
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return we.write(e, r);
}
function D_(e, r) {
  var t = at(r || {}), a = F_(e, t);
  return P_(a, t);
}
function P_(e, r) {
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
    n = new Uint8Array(rs(n));
  }
  return r.password && typeof encrypt_agile < "u" ? Gl(encrypt_agile(n, r.password), r) : r.type === "file" ? ui(r.file, n) : r.type == "string" ? Ze(
    /*::(*/
    n
    /*:: :any)*/
  ) : n;
}
function R_(e, r) {
  var t = r || {}, a = Ny(e, t);
  return Gl(a, t);
}
function Lr(e, r, t) {
  t || (t = "");
  var a = t + e;
  switch (r.type) {
    case "base64":
      return Jn(Mr(a));
    case "binary":
      return Mr(a);
    case "string":
      return e;
    case "file":
      return ui(r.file, a, "utf8");
    case "buffer":
      return Oe ? ea(a, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(a) : Lr(a, { type: "binary" }).split("").map(function(n) {
        return n.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function L_(e, r) {
  switch (r.type) {
    case "base64":
      return Jn(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return ui(r.file, e, "binary");
    case "buffer":
      return Oe ? ea(e, "binary") : e.split("").map(function(t) {
        return t.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function Di(e, r) {
  switch (r.type) {
    case "string":
    case "base64":
    case "binary":
      for (var t = "", a = 0; a < e.length; ++a) t += String.fromCharCode(e[a]);
      return r.type == "base64" ? Jn(t) : r.type == "string" ? Ze(t) : t;
    case "file":
      return ui(r.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
}
function Xl(e, r) {
  f0(), Cw(e);
  var t = at(r || {});
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), t.type == "array") {
    t.type = "binary";
    var a = Xl(e, t);
    return t.type = "array", rs(a);
  }
  var n = 0;
  if (t.sheet && (typeof t.sheet == "number" ? n = t.sheet : n = e.SheetNames.indexOf(t.sheet), !e.SheetNames[n]))
    throw new Error("Sheet not found: " + t.sheet + " : " + typeof t.sheet);
  switch (t.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Lr(Fy(e, t), t);
    case "slk":
    case "sylk":
      return Lr(el.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "htm":
    case "html":
      return Lr(Ul(e.Sheets[e.SheetNames[n]], t), t);
    case "txt":
      return L_(Yl(e.Sheets[e.SheetNames[n]], t), t);
    case "csv":
      return Lr(V0(e.Sheets[e.SheetNames[n]], t), t, "\uFEFF");
    case "dif":
      return Lr(tl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "dbf":
      return Di(Zs.from_sheet(e.Sheets[e.SheetNames[n]], t), t);
    case "prn":
      return Lr(dn.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "rtf":
      return Lr(fl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "eth":
      return Lr(rl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "fods":
      return Lr(Hl(e, t), t);
    case "wk1":
      return Di(Ba.sheet_to_wk1(e.Sheets[e.SheetNames[n]], t), t);
    case "wk3":
      return Di(Ba.book_to_wk3(e, t), t);
    case "biff2":
      t.biff || (t.biff = 2);
    case "biff3":
      t.biff || (t.biff = 3);
    case "biff4":
      return t.biff || (t.biff = 4), Di(Ml(e, t), t);
    case "biff5":
      t.biff || (t.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return t.biff || (t.biff = 8), R_(e, t);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return D_(e, t);
    default:
      throw new Error("Unrecognized bookType |" + t.bookType + "|");
  }
}
function M_(e, r, t, a, n, i, s, o) {
  var f = wt(t), c = o.defval, l = o.raw || !Object.prototype.hasOwnProperty.call(o, "raw"), u = !0, h = n === 1 ? [] : {};
  if (n !== 1)
    if (Object.defineProperty) try {
      Object.defineProperty(h, "__rowNum__", { value: t, enumerable: !1 });
    } catch {
      h.__rowNum__ = t;
    }
    else h.__rowNum__ = t;
  if (!s || e[t]) for (var d = r.s.c; d <= r.e.c; ++d) {
    var m = s ? e[t][d] : e[a[d] + f];
    if (m === void 0 || m.t === void 0) {
      if (c === void 0) continue;
      i[d] != null && (h[i[d]] = c);
      continue;
    }
    var p = m.v;
    switch (m.t) {
      case "z":
        if (p == null) break;
        continue;
      case "e":
        p = p == 0 ? null : void 0;
        break;
      case "s":
      case "d":
      case "b":
      case "n":
        break;
      default:
        throw new Error("unrecognized type " + m.t);
    }
    if (i[d] != null) {
      if (p == null)
        if (m.t == "e" && p === null) h[i[d]] = null;
        else if (c !== void 0) h[i[d]] = c;
        else if (l && p === null) h[i[d]] = null;
        else continue;
      else
        h[i[d]] = l && (m.t !== "n" || m.t === "n" && o.rawNumbers !== !1) ? p : qr(m, p, o);
      p != null && (u = !1);
    }
  }
  return { row: h, isempty: u };
}
function Zi(e, r) {
  if (e == null || e["!ref"] == null) return [];
  var t = { t: "n", v: 0 }, a = 0, n = 1, i = [], s = 0, o = "", f = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, c = r || {}, l = c.range != null ? c.range : e["!ref"];
  switch (c.header === 1 ? a = 1 : c.header === "A" ? a = 2 : Array.isArray(c.header) ? a = 3 : c.header == null && (a = 0), typeof l) {
    case "string":
      f = We(l);
      break;
    case "number":
      f = We(e["!ref"]), f.s.r = l;
      break;
    default:
      f = l;
  }
  a > 0 && (n = 0);
  var u = wt(f.s.r), h = [], d = [], m = 0, p = 0, x = Array.isArray(e), v = f.s.r, y = 0, g = {};
  x && !e[v] && (e[v] = []);
  var b = c.skipHidden && e["!cols"] || [], _ = c.skipHidden && e["!rows"] || [];
  for (y = f.s.c; y <= f.e.c; ++y)
    if (!(b[y] || {}).hidden)
      switch (h[y] = ct(y), t = x ? e[v][y] : e[h[y] + u], a) {
        case 1:
          i[y] = y - f.s.c;
          break;
        case 2:
          i[y] = h[y];
          break;
        case 3:
          i[y] = c.header[y - f.s.c];
          break;
        default:
          if (t == null && (t = { w: "__EMPTY", t: "s" }), o = s = qr(t, null, c), p = g[s] || 0, !p) g[s] = 1;
          else {
            do
              o = s + "_" + p++;
            while (g[o]);
            g[s] = p, g[o] = 1;
          }
          i[y] = o;
      }
  for (v = f.s.r + n; v <= f.e.r; ++v)
    if (!(_[v] || {}).hidden) {
      var k = M_(e, f, v, h, a, i, x, c);
      (k.isempty === !1 || (a === 1 ? c.blankrows !== !1 : c.blankrows)) && (d[m++] = k.row);
    }
  return d.length = m, d;
}
var gf = /"/g;
function U_(e, r, t, a, n, i, s, o) {
  for (var f = !0, c = [], l = "", u = wt(t), h = r.s.c; h <= r.e.c; ++h)
    if (a[h]) {
      var d = o.dense ? (e[t] || [])[h] : e[a[h] + u];
      if (d == null) l = "";
      else if (d.v != null) {
        f = !1, l = "" + (o.rawNumbers && d.t == "n" ? d.v : qr(d, null, o));
        for (var m = 0, p = 0; m !== l.length; ++m) if ((p = l.charCodeAt(m)) === n || p === i || p === 34 || o.forceQuotes) {
          l = '"' + l.replace(gf, '""') + '"';
          break;
        }
        l == "ID" && (l = '"ID"');
      } else d.f != null && !d.F ? (f = !1, l = "=" + d.f, l.indexOf(",") >= 0 && (l = '"' + l.replace(gf, '""') + '"')) : l = "";
      c.push(l);
    }
  return o.blankrows === !1 && f ? null : c.join(s);
}
function V0(e, r) {
  var t = [], a = r ?? {};
  if (e == null || e["!ref"] == null) return "";
  var n = We(e["!ref"]), i = a.FS !== void 0 ? a.FS : ",", s = i.charCodeAt(0), o = a.RS !== void 0 ? a.RS : `
`, f = o.charCodeAt(0), c = new RegExp((i == "|" ? "\\|" : i) + "+$"), l = "", u = [];
  a.dense = Array.isArray(e);
  for (var h = a.skipHidden && e["!cols"] || [], d = a.skipHidden && e["!rows"] || [], m = n.s.c; m <= n.e.c; ++m) (h[m] || {}).hidden || (u[m] = ct(m));
  for (var p = 0, x = n.s.r; x <= n.e.r; ++x)
    (d[x] || {}).hidden || (l = U_(e, n, x, u, s, f, i, a), l != null && (a.strip && (l = l.replace(c, "")), (l || a.blankrows !== !1) && t.push((p++ ? o : "") + l)));
  return delete a.dense, t.join("");
}
function Yl(e, r) {
  r || (r = {}), r.FS = "	", r.RS = `
`;
  var t = V0(e, r);
  return t;
}
function $_(e) {
  var r = "", t, a = "";
  if (e == null || e["!ref"] == null) return [];
  var n = We(e["!ref"]), i = "", s = [], o, f = [], c = Array.isArray(e);
  for (o = n.s.c; o <= n.e.c; ++o) s[o] = ct(o);
  for (var l = n.s.r; l <= n.e.r; ++l)
    for (i = wt(l), o = n.s.c; o <= n.e.c; ++o)
      if (r = s[o] + i, t = c ? (e[l] || [])[o] : e[r], a = "", t !== void 0) {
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
        f[f.length] = r + "=" + a;
      }
  return f;
}
function Kl(e, r, t) {
  var a = t || {}, n = +!a.skipHeader, i = e || {}, s = 0, o = 0;
  if (i && a.origin != null)
    if (typeof a.origin == "number") s = a.origin;
    else {
      var f = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      s = f.r, o = f.c;
    }
  var c, l = { s: { c: 0, r: 0 }, e: { c: o, r: s + r.length - 1 + n } };
  if (i["!ref"]) {
    var u = We(i["!ref"]);
    l.e.c = Math.max(l.e.c, u.e.c), l.e.r = Math.max(l.e.r, u.e.r), s == -1 && (s = u.e.r + 1, l.e.r = s + r.length - 1 + n);
  } else
    s == -1 && (s = 0, l.e.r = r.length - 1 + n);
  var h = a.header || [], d = 0;
  r.forEach(function(p, x) {
    dt(p).forEach(function(v) {
      (d = h.indexOf(v)) == -1 && (h[d = h.length] = v);
      var y = p[v], g = "z", b = "", _ = Ee({ c: o + d, r: s + x + n });
      c = fi(i, _), y && typeof y == "object" && !(y instanceof Date) ? i[_] = y : (typeof y == "number" ? g = "n" : typeof y == "boolean" ? g = "b" : typeof y == "string" ? g = "s" : y instanceof Date ? (g = "d", a.cellDates || (g = "n", y = Ft(y)), b = a.dateNF || Se[14]) : y === null && a.nullError && (g = "e", y = 0), c ? (c.t = g, c.v = y, delete c.w, delete c.R, b && (c.z = b)) : i[_] = c = { t: g, v: y }, b && (c.z = b));
    });
  }), l.e.c = Math.max(l.e.c, o + h.length - 1);
  var m = wt(s);
  if (n) for (d = 0; d < h.length; ++d) i[ct(d + o) + m] = { t: "s", v: h[d] };
  return i["!ref"] = Ce(l), i;
}
function z_(e, r) {
  return Kl(null, e, r);
}
function fi(e, r, t) {
  if (typeof r == "string") {
    if (Array.isArray(e)) {
      var a = lt(r);
      return e[a.r] || (e[a.r] = []), e[a.r][a.c] || (e[a.r][a.c] = { t: "z" });
    }
    return e[r] || (e[r] = { t: "z" });
  }
  return typeof r != "number" ? fi(e, Ee(r)) : fi(e, Ee({ r, c: t || 0 }));
}
function W_(e, r) {
  if (typeof r == "number") {
    if (r >= 0 && e.SheetNames.length > r) return r;
    throw new Error("Cannot find sheet # " + r);
  } else if (typeof r == "string") {
    var t = e.SheetNames.indexOf(r);
    if (t > -1) return t;
    throw new Error("Cannot find sheet name |" + r + "|");
  } else throw new Error("Cannot find sheet |" + r + "|");
}
function j0() {
  return { SheetNames: [], Sheets: {} };
}
function G0(e, r, t, a) {
  var n = 1;
  if (!t) for (; n <= 65535 && e.SheetNames.indexOf(t = "Sheet" + n) != -1; ++n, t = void 0) ;
  if (!t || e.SheetNames.length >= 65535) throw new Error("Too many worksheets");
  if (a && e.SheetNames.indexOf(t) >= 0) {
    var i = t.match(/(^.*?)(\d+)$/);
    n = i && +i[2] || 0;
    var s = i && i[1] || t;
    for (++n; n <= 65535 && e.SheetNames.indexOf(t = s + n) != -1; ++n) ;
  }
  if (Ol(t), e.SheetNames.indexOf(t) >= 0) throw new Error("Worksheet with name |" + t + "| already exists!");
  return e.SheetNames.push(t), e.Sheets[t] = r, t;
}
function H_(e, r, t) {
  e.Workbook || (e.Workbook = {}), e.Workbook.Sheets || (e.Workbook.Sheets = []);
  var a = W_(e, r);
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
function V_(e, r) {
  return e.z = r, e;
}
function Jl(e, r, t) {
  return r ? (e.l = { Target: r }, t && (e.l.Tooltip = t)) : delete e.l, e;
}
function j_(e, r, t) {
  return Jl(e, "#" + r, t);
}
function G_(e, r, t) {
  e.c || (e.c = []), e.c.push({ t: r, a: t || "SheetJS" });
}
function X_(e, r, t, a) {
  for (var n = typeof r != "string" ? r : We(r), i = typeof r == "string" ? r : Ce(r), s = n.s.r; s <= n.e.r; ++s) for (var o = n.s.c; o <= n.e.c; ++o) {
    var f = fi(e, s, o);
    f.t = "n", f.F = i, delete f.v, s == n.s.r && o == n.s.c && (f.f = t, a && (f.D = !0));
  }
  return e;
}
var Pi = {
  encode_col: ct,
  encode_row: wt,
  encode_cell: Ee,
  encode_range: Ce,
  decode_col: _0,
  decode_row: y0,
  split_cell: i1,
  decode_cell: lt,
  decode_range: er,
  format_cell: qr,
  sheet_add_aoa: Sc,
  sheet_add_json: Kl,
  sheet_add_dom: $l,
  aoa_to_sheet: wn,
  json_to_sheet: z_,
  table_to_sheet: zl,
  table_to_book: t_,
  sheet_to_csv: V0,
  sheet_to_txt: Yl,
  sheet_to_json: Zi,
  sheet_to_html: Ul,
  sheet_to_formulae: $_,
  sheet_to_row_object_array: Zi,
  sheet_get_cell: fi,
  book_new: j0,
  book_append_sheet: G0,
  book_set_sheet_visibility: H_,
  cell_set_number_format: V_,
  cell_set_hyperlink: Jl,
  cell_set_internal_link: j_,
  cell_add_comment: G_,
  sheet_set_array_formula: X_,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2
  }
};
const Y_ = (() => {
  const e = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
  return (r) => e.call(r);
})();
function mn(e) {
  return Y_(e) === "Uint8Array";
}
function X0(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && (e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer");
}
function qi(e) {
  return e instanceof RegExp || Object.prototype.toString.call(e) === "[object RegExp]";
}
function us(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && e[Symbol.toStringTag] === "Map";
}
function Qi(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function cr(e, r) {
  return JSON.stringify(e, (t, a) => typeof a == "bigint" ? { $numberLong: `${a}` } : us(a) ? Object.fromEntries(a) : a);
}
function K_(e) {
  if (e != null && typeof e == "object" && "stylize" in e && typeof e.stylize == "function")
    return e.stylize;
}
const wi = 7, hs = Symbol.for("@@mdb.bson.version"), yi = 2147483647, _i = -2147483648, Zl = Math.pow(2, 63) - 1, ql = -Math.pow(2, 63), Ql = Math.pow(2, 53), eu = -Math.pow(2, 53), Y0 = 1, tu = 2, Xn = 3, Mn = 4, K0 = 5, J_ = 6, ru = 7, au = 8, nu = 9, J0 = 10, es = 11, Z_ = 12, Z0 = 13, iu = 14, Li = 15, ci = 16, su = 17, q0 = 18, ou = 19, fu = 255, cu = 127, q_ = 0, Q0 = 4, Q_ = Object.freeze({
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
class ds extends J {
  get name() {
    return "BSONVersionError";
  }
  constructor() {
    super(`Unsupported BSON version, bson types must be from bson ${wi}.x.x`);
  }
}
class r0 extends J {
  get name() {
    return "BSONRuntimeError";
  }
  constructor(r) {
    super(r);
  }
}
class jr extends J {
  constructor(t, a, n) {
    super(`${t}. offset: ${a}`, n);
    he(this, "offset");
    this.offset = a;
  }
  get name() {
    return "BSONOffsetError";
  }
}
let vf, wf;
function lu(e, r, t, a) {
  if (a) {
    vf ?? (vf = new TextDecoder("utf8", { fatal: !0 }));
    try {
      return vf.decode(e.subarray(r, t));
    } catch (n) {
      throw new J("Invalid UTF-8 string in BSON document", { cause: n });
    }
  }
  return wf ?? (wf = new TextDecoder("utf8", { fatal: !1 })), wf.decode(e.subarray(r, t));
}
function uu(e, r, t) {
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
function ek(e, r, t) {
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
function tk(e) {
  return wr.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
function rk(e) {
  return crypto.getRandomValues(wr.allocate(e));
}
const ak = (() => {
  const { crypto: e } = globalThis;
  return e != null && typeof e.getRandomValues == "function" ? rk : tk;
})(), wr = {
  isUint8Array: mn,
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
    return wr.toLocalBufferType(e).compare(r);
  },
  concat(e) {
    return Buffer.concat(e);
  },
  copy(e, r, t, a, n) {
    return wr.toLocalBufferType(e).copy(r, t ?? 0, a ?? 0, n ?? e.length);
  },
  equals(e, r) {
    return wr.toLocalBufferType(e).equals(r);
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
    return wr.toLocalBufferType(e).toString("base64");
  },
  fromISO88591(e) {
    return Buffer.from(e, "binary");
  },
  toISO88591(e) {
    return wr.toLocalBufferType(e).toString("binary");
  },
  fromHex(e) {
    return Buffer.from(e, "hex");
  },
  toHex(e) {
    return wr.toLocalBufferType(e).toString("hex");
  },
  toUTF8(e, r, t, a) {
    const n = t - r <= 20 ? uu(e, r, t) : null;
    if (n != null)
      return n;
    const i = wr.toLocalBufferType(e).toString("utf8", r, t);
    if (a) {
      for (let s = 0; s < i.length; s++)
        if (i.charCodeAt(s) === 65533) {
          lu(e, r, t, !0);
          break;
        }
    }
    return i;
  },
  utf8ByteLength(e) {
    return Buffer.byteLength(e, "utf8");
  },
  encodeUTF8Into(e, r, t) {
    const a = ek(e, r, t);
    return a ?? wr.toLocalBufferType(e).write(r, t, void 0, "utf8");
  },
  randomBytes: ak,
  swap32(e) {
    return wr.toLocalBufferType(e).swap32();
  }
};
function nk() {
  const { navigator: e } = globalThis;
  return typeof e == "object" && e.product === "ReactNative";
}
function ik(e) {
  if (e < 0)
    throw new RangeError(`The argument 'byteLength' is invalid. Received ${e}`);
  return Ta.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
const sk = (() => {
  var r;
  const { crypto: e } = globalThis;
  if (e != null && typeof e.getRandomValues == "function")
    return (t) => e.getRandomValues(Ta.allocate(t));
  if (nk()) {
    const { console: t } = globalThis;
    (r = t == null ? void 0 : t.warn) == null || r.call(t, "BSON: For React Native please polyfill crypto.getRandomValues, e.g. using: https://www.npmjs.com/package/react-native-get-random-values.");
  }
  return ik;
})(), yf = /(\d|[a-f])/i, Ta = {
  isUint8Array: mn,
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
    return Ta.allocate(e);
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
      return Ta.allocate(0);
    let r = 0;
    for (const n of e)
      r += n.length;
    const t = Ta.allocate(r);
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
    return btoa(Ta.toISO88591(e));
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
      if (!yf.test(n) || !yf.test(i))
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
    const n = t - r <= 20 ? uu(e, r, t) : null;
    return n ?? lu(e, r, t, a);
  },
  utf8ByteLength(e) {
    return new TextEncoder().encode(e).byteLength;
  },
  encodeUTF8Into(e, r, t) {
    const a = new TextEncoder().encode(r);
    return e.set(a, t), a.byteLength;
  },
  randomBytes: sk,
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
var zf;
const ok = typeof Buffer == "function" && ((zf = Buffer.prototype) == null ? void 0 : zf._isBuffer) !== !0, Y = ok ? wr : Ta, _n = Symbol.for("@@mdb.bson.type");
class lr {
  get [_n]() {
    return this._bsontype;
  }
  get [hs]() {
    return wi;
  }
  [Symbol.for("nodejs.util.inspect.custom")](r, t, a) {
    return this.inspect(r, t, a);
  }
}
const an = new Float64Array(1), $e = new Uint8Array(an.buffer, 0, 8);
an[0] = -1;
const Ns = $e[7] === 0, ye = {
  isBigEndian: Ns,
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
  getFloat64LE: Ns ? (e, r) => ($e[7] = e[r], $e[6] = e[r + 1], $e[5] = e[r + 2], $e[4] = e[r + 3], $e[3] = e[r + 4], $e[2] = e[r + 5], $e[1] = e[r + 6], $e[0] = e[r + 7], an[0]) : (e, r) => ($e[0] = e[r], $e[1] = e[r + 1], $e[2] = e[r + 2], $e[3] = e[r + 3], $e[4] = e[r + 4], $e[5] = e[r + 5], $e[6] = e[r + 6], $e[7] = e[r + 7], an[0]),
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
  setFloat64LE: Ns ? (e, r, t) => (an[0] = t, e[r] = $e[7], e[r + 1] = $e[6], e[r + 2] = $e[5], e[r + 3] = $e[4], e[r + 4] = $e[3], e[r + 5] = $e[2], e[r + 6] = $e[1], e[r + 7] = $e[0], 8) : (e, r, t) => (an[0] = t, e[r] = $e[0], e[r + 1] = $e[1], e[r + 2] = $e[2], e[r + 3] = $e[3], e[r + 4] = $e[4], e[r + 5] = $e[5], e[r + 6] = $e[6], e[r + 7] = $e[7], 8)
}, De = class De extends lr {
  constructor(t, a) {
    super();
    he(this, "buffer");
    he(this, "sub_type");
    he(this, "position");
    if (t != null && typeof t == "string" && !ArrayBuffer.isView(t) && !X0(t) && !Array.isArray(t))
      throw new J("Binary can only be constructed from Uint8Array or number[]");
    this.sub_type = (a ?? De.BSON_BINARY_SUBTYPE_DEFAULT) & 255, t == null ? (this.buffer = Y.allocate(De.BUFFER_SIZE), this.position = 0) : (this.buffer = Array.isArray(t) ? Y.fromNumberArray(t) : Y.toLocalBufferType(t), this.position = this.buffer.byteLength);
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
      const n = Y.allocate(De.BUFFER_SIZE + this.buffer.length);
      n.set(this.buffer, 0), this.buffer = n, this.buffer[this.position++] = a;
    }
  }
  write(t, a) {
    if (a = typeof a == "number" ? a : this.position, this.buffer.byteLength < a + t.length) {
      const n = Y.allocate(this.buffer.byteLength + t.length);
      n.set(this.buffer, 0), this.buffer = n;
    }
    if (ArrayBuffer.isView(t))
      this.buffer.set(Y.toLocalBufferType(t), a), this.position = a + t.byteLength > this.position ? a + t.length : this.position;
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
    return Y.toBase64(this.buffer.subarray(0, this.position));
  }
  toString(t) {
    return t === "hex" ? Y.toHex(this.buffer.subarray(0, this.position)) : t === "base64" ? Y.toBase64(this.buffer.subarray(0, this.position)) : t === "utf8" || t === "utf-8" ? Y.toUTF8(this.buffer, 0, this.position, !1) : Y.toUTF8(this.buffer, 0, this.position, !1);
  }
  toExtendedJSON(t) {
    t = t || {}, this.sub_type === De.SUBTYPE_VECTOR && Vr(this);
    const a = Y.toBase64(this.buffer), n = Number(this.sub_type).toString(16);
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
    if (this.sub_type === De.SUBTYPE_UUID)
      return new Pt(this.buffer.subarray(0, this.position));
    throw new J(`Binary sub_type "${this.sub_type}" (${typeof this.sub_type}) is not supported for converting to UUID. Only 0x${De.SUBTYPE_UUID.toString(16).padStart(2, "0")} is currently supported.`);
  }
  static createFromHexString(t, a) {
    return new De(Y.fromHex(t), a);
  }
  static createFromBase64(t, a) {
    return new De(Y.fromBase64(t), a);
  }
  static fromExtendedJSON(t, a) {
    a = a || {};
    let n, i;
    if ("$binary" in t ? a.legacy && typeof t.$binary == "string" && "$type" in t ? (i = t.$type ? parseInt(t.$type, 16) : 0, n = Y.fromBase64(t.$binary)) : typeof t.$binary != "string" && (i = t.$binary.subType ? parseInt(t.$binary.subType, 16) : 0, n = Y.fromBase64(t.$binary.base64)) : "$uuid" in t && (i = 4, n = Pt.bytesFromString(t.$uuid)), !n)
      throw new J(`Unexpected Binary Extended JSON format ${JSON.stringify(t)}`);
    return i === Q0 ? new Pt(n) : new De(n, i);
  }
  inspect(t, a, n) {
    n ?? (n = cr);
    const i = Y.toBase64(this.buffer.subarray(0, this.position)), s = n(i, a), o = n(this.sub_type, a);
    return `Binary.createFromBase64(${s}, ${o})`;
  }
  toInt8Array() {
    if (this.sub_type !== De.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== De.VECTOR_TYPE.Int8)
      throw new J("Binary datatype field is not Int8");
    return Vr(this), new Int8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toFloat32Array() {
    if (this.sub_type !== De.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== De.VECTOR_TYPE.Float32)
      throw new J("Binary datatype field is not Float32");
    Vr(this);
    const t = new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
    return ye.isBigEndian && Y.swap32(t), new Float32Array(t.buffer);
  }
  toPackedBits() {
    if (this.sub_type !== De.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== De.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    return Vr(this), new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toBits() {
    if (this.sub_type !== De.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== De.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    Vr(this);
    const a = (this.length() - 2) * 8 - this.buffer[1], n = new Int8Array(a);
    for (let i = 0; i < n.length; i++) {
      const s = i / 8 | 0, o = this.buffer[s + 2], f = 7 - i % 8, c = o >> f & 1;
      n[i] = c;
    }
    return n;
  }
  static fromInt8Array(t) {
    const a = Y.allocate(t.byteLength + 2);
    a[0] = De.VECTOR_TYPE.Int8, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2);
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Vr(i), i;
  }
  static fromFloat32Array(t) {
    const a = Y.allocate(t.byteLength + 2);
    a[0] = De.VECTOR_TYPE.Float32, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2), ye.isBigEndian && Y.swap32(new Uint8Array(a.buffer, 2));
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Vr(i), i;
  }
  static fromPackedBits(t, a = 0) {
    const n = Y.allocate(t.byteLength + 2);
    n[0] = De.VECTOR_TYPE.PackedBit, n[1] = a, n.set(t, 2);
    const i = new this(n, this.SUBTYPE_VECTOR);
    return Vr(i), i;
  }
  static fromBits(t) {
    const a = t.length + 7 >>> 3, n = new Uint8Array(a + 2);
    n[0] = De.VECTOR_TYPE.PackedBit;
    const i = t.length % 8;
    n[1] = i === 0 ? 0 : 8 - i;
    for (let s = 0; s < t.length; s++) {
      const o = s >>> 3, f = t[s];
      if (f !== 0 && f !== 1)
        throw new J(`Invalid bit value at ${s}: must be 0 or 1, found ${t[s]}`);
      if (f === 0)
        continue;
      const c = 7 - s % 8;
      n[o + 2] |= f << c;
    }
    return new this(n, De.SUBTYPE_VECTOR);
  }
};
he(De, "BSON_BINARY_SUBTYPE_DEFAULT", 0), he(De, "BUFFER_SIZE", 256), he(De, "SUBTYPE_DEFAULT", 0), he(De, "SUBTYPE_FUNCTION", 1), he(De, "SUBTYPE_BYTE_ARRAY", 2), he(De, "SUBTYPE_UUID_OLD", 3), he(De, "SUBTYPE_UUID", 4), he(De, "SUBTYPE_MD5", 5), he(De, "SUBTYPE_ENCRYPTED", 6), he(De, "SUBTYPE_COLUMN", 7), he(De, "SUBTYPE_SENSITIVE", 8), he(De, "SUBTYPE_VECTOR", 9), he(De, "SUBTYPE_USER_DEFINED", 128), he(De, "VECTOR_TYPE", Object.freeze({
  Int8: 3,
  Float32: 39,
  PackedBit: 16
}));
let vt = De;
function Vr(e) {
  if (e.sub_type !== vt.SUBTYPE_VECTOR)
    return;
  const r = e.position, t = e.buffer[0], a = e.buffer[1];
  if ((t === vt.VECTOR_TYPE.Float32 || t === vt.VECTOR_TYPE.Int8) && a !== 0)
    throw new J("Invalid Vector: padding must be zero for int8 and float32 vectors");
  if (t === vt.VECTOR_TYPE.Float32 && r !== 0 && r - 2 !== 0 && (r - 2) % 4 !== 0)
    throw new J("Invalid Vector: Float32 vector must contain a multiple of 4 bytes");
  if (t === vt.VECTOR_TYPE.PackedBit && a !== 0 && r === 2)
    throw new J("Invalid Vector: padding must be zero for packed bit vectors that are empty");
  if (t === vt.VECTOR_TYPE.PackedBit && a > 7)
    throw new J(`Invalid Vector: padding must be a value between 0 and 7. found: ${a}`);
}
const Ds = 16, fk = /^[0-9A-F]{32}$/i, ck = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
class Pt extends vt {
  constructor(r) {
    let t;
    if (r == null)
      t = Pt.generate();
    else if (r instanceof Pt)
      t = Y.toLocalBufferType(new Uint8Array(r.buffer));
    else if (ArrayBuffer.isView(r) && r.byteLength === Ds)
      t = Y.toLocalBufferType(r);
    else if (typeof r == "string")
      t = Pt.bytesFromString(r);
    else
      throw new J("Argument passed in UUID constructor must be a UUID, a 16 byte Buffer or a 32/36 character hex string (dashes excluded/included, format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).");
    super(t, Q0);
  }
  get id() {
    return this.buffer;
  }
  set id(r) {
    this.buffer = r;
  }
  toHexString(r = !0) {
    return r ? [
      Y.toHex(this.buffer.subarray(0, 4)),
      Y.toHex(this.buffer.subarray(4, 6)),
      Y.toHex(this.buffer.subarray(6, 8)),
      Y.toHex(this.buffer.subarray(8, 10)),
      Y.toHex(this.buffer.subarray(10, 16))
    ].join("-") : Y.toHex(this.buffer);
  }
  toString(r) {
    return r === "hex" ? Y.toHex(this.id) : r === "base64" ? Y.toBase64(this.id) : this.toHexString();
  }
  toJSON() {
    return this.toHexString();
  }
  equals(r) {
    if (!r)
      return !1;
    if (r instanceof Pt)
      return Y.equals(r.id, this.id);
    try {
      return Y.equals(new Pt(r).id, this.id);
    } catch {
      return !1;
    }
  }
  toBinary() {
    return new vt(this.id, vt.SUBTYPE_UUID);
  }
  static generate() {
    const r = Y.randomBytes(Ds);
    return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, r;
  }
  static isValid(r) {
    return r ? typeof r == "string" ? Pt.isValidUUIDString(r) : mn(r) ? r.byteLength === Ds : r._bsontype === "Binary" && r.sub_type === this.SUBTYPE_UUID && r.buffer.byteLength === 16 : !1;
  }
  static createFromHexString(r) {
    const t = Pt.bytesFromString(r);
    return new Pt(t);
  }
  static createFromBase64(r) {
    return new Pt(Y.fromBase64(r));
  }
  static bytesFromString(r) {
    if (!Pt.isValidUUIDString(r))
      throw new J("UUID string representation must be 32 hex digits or canonical hyphenated representation");
    return Y.fromHex(r.replace(/-/g, ""));
  }
  static isValidUUIDString(r) {
    return fk.test(r) || ck.test(r);
  }
  inspect(r, t, a) {
    return a ?? (a = cr), `new UUID(${a(this.toHexString(), t)})`;
  }
}
class pa extends lr {
  constructor(t, a) {
    super();
    he(this, "code");
    he(this, "scope");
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
    return new pa(t.$code, t.$scope);
  }
  inspect(t, a, n) {
    n ?? (n = cr);
    let i = n(this.code, a);
    const s = i.includes(`
`);
    this.scope != null && (i += `,${s ? `
` : " "}${n(this.scope, a)}`);
    const o = s && this.scope === null;
    return `new Code(${s ? `
` : ""}${i}${o ? `
` : ""})`;
  }
}
function hu(e) {
  return e != null && typeof e == "object" && "$id" in e && e.$id != null && "$ref" in e && typeof e.$ref == "string" && (!("$db" in e) || "$db" in e && typeof e.$db == "string");
}
class Qr extends lr {
  constructor(t, a, n, i) {
    super();
    he(this, "collection");
    he(this, "oid");
    he(this, "db");
    he(this, "fields");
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
    return delete a.$ref, delete a.$id, delete a.$db, new Qr(t.$ref, t.$id, t.$db, a);
  }
  inspect(t, a, n) {
    n ?? (n = cr);
    const i = [
      n(this.namespace, a),
      n(this.oid, a),
      ...this.db ? [n(this.db, a)] : [],
      ...Object.keys(this.fields).length > 0 ? [n(this.fields, a)] : []
    ];
    return i[1] = n === cr ? `new ObjectId(${i[1]})` : i[1], `new DBRef(${i.join(", ")})`;
  }
}
function du(e) {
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
function lk(e, r) {
  r = r ?? 10;
  const t = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, r);
  return new RegExp(`[^-+${t}]`, "i").test(e) ? !1 : e;
}
let gr;
try {
  gr = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
} catch {
}
const _f = 65536, uk = 1 << 24, nn = _f * _f, pu = nn * nn, kf = pu / 2, Sf = {}, Ef = {}, hk = 20, dk = /^(\+?0|(\+|-)?[1-9][0-9]*)$/, K = class K extends lr {
  constructor(t = 0, a, n) {
    super();
    he(this, "high");
    he(this, "low");
    he(this, "unsigned");
    const i = typeof a == "boolean" ? a : !!n, s = typeof a == "number" ? a : 0, o = typeof t == "string" ? K.fromString(t, i) : typeof t == "bigint" ? K.fromBigInt(t, i) : { low: t | 0, high: s | 0, unsigned: i };
    this.low = o.low, this.high = o.high, this.unsigned = o.unsigned;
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
    return a ? (t >>>= 0, (s = 0 <= t && t < 256) && (i = Ef[t], i) ? i : (n = K.fromBits(t, (t | 0) < 0 ? -1 : 0, !0), s && (Ef[t] = n), n)) : (t |= 0, (s = -128 <= t && t < 128) && (i = Sf[t], i) ? i : (n = K.fromBits(t, t < 0 ? -1 : 0, !1), s && (Sf[t] = n), n));
  }
  static fromNumber(t, a) {
    if (isNaN(t))
      return a ? K.UZERO : K.ZERO;
    if (a) {
      if (t < 0)
        return K.UZERO;
      if (t >= pu)
        return K.MAX_UNSIGNED_VALUE;
    } else {
      if (t <= -kf)
        return K.MIN_VALUE;
      if (t + 1 >= kf)
        return K.MAX_VALUE;
    }
    return t < 0 ? K.fromNumber(-t, a).neg() : K.fromBits(t % nn | 0, t / nn | 0, a);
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
    let o = K.ZERO;
    for (let f = 0; f < t.length; f += 8) {
      const c = Math.min(8, t.length - f), l = parseInt(t.substring(f, f + c), n);
      if (c < 8) {
        const u = K.fromNumber(Math.pow(n, c));
        o = o.mul(u).add(K.fromNumber(l));
      } else
        o = o.mul(s), o = o.add(K.fromNumber(l));
    }
    return o.unsigned = a, o;
  }
  static fromStringStrict(t, a, n) {
    let i = !1;
    if (typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), t.trim() !== t)
      throw new J(`Input: '${t}' contains leading and/or trailing whitespace`);
    if (!lk(t, n))
      throw new J(`Input: '${t}' contains invalid characters for radix: ${n}`);
    const s = du(t), o = K._fromString(s, i, n);
    if (o.toString(n).toLowerCase() !== s.toLowerCase())
      throw new J(`Input: ${t} is not representable as ${o.unsigned ? "an unsigned" : "a signed"} 64-bit Long ${n != null ? `with radix: ${n}` : ""}`);
    return o;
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
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, o = t.high >>> 16, f = t.high & 65535, c = t.low >>> 16, l = t.low & 65535;
    let u = 0, h = 0, d = 0, m = 0;
    return m += s + l, d += m >>> 16, m &= 65535, d += i + c, h += d >>> 16, d &= 65535, h += n + f, u += h >>> 16, h &= 65535, u += a + o, u &= 65535, K.fromBits(d << 16 | m, u << 16 | h, this.unsigned);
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
    if (gr) {
      if (!this.unsigned && this.high === -2147483648 && t.low === -1 && t.high === -1)
        return this;
      const s = (this.unsigned ? gr.div_u : gr.div_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(s, gr.get_high(), this.unsigned);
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
      const s = Math.ceil(Math.log(a) / Math.LN2), o = s <= 48 ? 1 : Math.pow(2, s - 48);
      let f = K.fromNumber(a), c = f.mul(t);
      for (; c.isNegative() || c.gt(n); )
        a -= o, f = K.fromNumber(a, this.unsigned), c = f.mul(t);
      f.isZero() && (f = K.ONE), i = i.add(f), n = n.sub(c);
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
    if (K.isLong(t) || (t = K.fromValue(t)), gr) {
      const a = (this.unsigned ? gr.rem_u : gr.rem_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(a, gr.get_high(), this.unsigned);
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
    if (K.isLong(t) || (t = K.fromValue(t)), gr) {
      const p = gr.mul(this.low, this.high, t.low, t.high);
      return K.fromBits(p, gr.get_high(), this.unsigned);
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
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, o = t.high >>> 16, f = t.high & 65535, c = t.low >>> 16, l = t.low & 65535;
    let u = 0, h = 0, d = 0, m = 0;
    return m += s * l, d += m >>> 16, m &= 65535, d += i * l, h += d >>> 16, d &= 65535, d += s * c, h += d >>> 16, d &= 65535, h += n * l, u += h >>> 16, h &= 65535, h += i * c, u += h >>> 16, h &= 65535, h += s * f, u += h >>> 16, h &= 65535, u += a * l + n * c + i * f + s * o, u &= 65535, K.fromBits(d << 16 | m, u << 16 | h, this.unsigned);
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
    return this.unsigned ? (this.high >>> 0) * nn + (this.low >>> 0) : this.high * nn + (this.low >>> 0);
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
        const s = K.fromNumber(t), o = this.div(s), f = o.mul(s).sub(this);
        return o.toString(t) + f.toInt().toString(t);
      } else
        return "-" + this.neg().toString(t);
    const a = K.fromNumber(Math.pow(t, 6), this.unsigned);
    let n = this, i = "";
    for (; ; ) {
      const s = n.div(a);
      let f = (n.sub(s.mul(a)).toInt() >>> 0).toString(t);
      if (n = s, n.isZero())
        return f + i;
      for (; f.length < 6; )
        f = "0" + f;
      i = "" + f + i;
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
    if (t.$numberLong.length > hk)
      throw new J("$numberLong string is too long");
    if (!dk.test(t.$numberLong))
      throw new J(`$numberLong string "${t.$numberLong}" is in an invalid format`);
    if (n) {
      const o = BigInt(t.$numberLong);
      return BigInt.asIntN(64, o);
    }
    const s = K.fromString(t.$numberLong);
    return i ? s.toNumber() : s;
  }
  inspect(t, a, n) {
    n ?? (n = cr);
    const i = n(this.toString(), a), s = this.unsigned ? `, ${n(this.unsigned, a)}` : "";
    return `new Long(${i}${s})`;
  }
};
he(K, "TWO_PWR_24", K.fromInt(uk)), he(K, "MAX_UNSIGNED_VALUE", K.fromBits(-1, -1, !0)), he(K, "ZERO", K.fromInt(0)), he(K, "UZERO", K.fromInt(0, !0)), he(K, "ONE", K.fromInt(1)), he(K, "UONE", K.fromInt(1, !0)), he(K, "NEG_ONE", K.fromInt(-1)), he(K, "MAX_VALUE", K.fromBits(-1, 2147483647, !1)), he(K, "MIN_VALUE", K.fromBits(0, -2147483648, !1));
let ve = K;
const pk = /^(\+|-)?(\d+|(\d*\.\d*))?(E|e)?([-+])?(\d+)?$/, mk = /^(\+|-)?(Infinity|inf)$/i, xk = /^(\+|-)?NaN$/i, Ka = 6111, On = -6176, Tf = 6176, Ff = 34, Ps = Y.fromNumberArray([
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
].reverse()), bf = Y.fromNumberArray([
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
].reverse()), Af = Y.fromNumberArray([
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
].reverse()), gk = /^([-+])?(\d+)?$/, vk = 31, Cf = 16383, wk = 30, yk = 31;
function Bf(e) {
  return !isNaN(parseInt(e, 10));
}
function _k(e) {
  const r = ve.fromNumber(1e9);
  let t = ve.fromNumber(0);
  if (!e.parts[0] && !e.parts[1] && !e.parts[2] && !e.parts[3])
    return { quotient: e, rem: t };
  for (let a = 0; a <= 3; a++)
    t = t.shiftLeft(32), t = t.add(new ve(e.parts[a], 0)), e.parts[a] = t.div(r).low, t = t.modulo(r);
  return { quotient: e, rem: t };
}
function kk(e, r) {
  if (!e && !r)
    return { high: ve.fromNumber(0), low: ve.fromNumber(0) };
  const t = e.shiftRightUnsigned(32), a = new ve(e.getLowBits(), 0), n = r.shiftRightUnsigned(32), i = new ve(r.getLowBits(), 0);
  let s = t.multiply(n), o = t.multiply(i);
  const f = a.multiply(n);
  let c = a.multiply(i);
  return s = s.add(o.shiftRightUnsigned(32)), o = new ve(o.getLowBits(), 0).add(f).add(c.shiftRightUnsigned(32)), s = s.add(o.shiftRightUnsigned(32)), c = o.shiftLeft(32).add(new ve(c.getLowBits(), 0)), { high: s, low: c };
}
function Sk(e, r) {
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
function Tr(e, r) {
  throw new J(`"${e}" is not a valid Decimal128 string - ${r}`);
}
class Gt extends lr {
  constructor(t) {
    super();
    he(this, "bytes");
    if (typeof t == "string")
      this.bytes = Gt.fromString(t).bytes;
    else if (t instanceof Uint8Array || mn(t)) {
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
    return Gt._fromString(t, { allowRounding: !1 });
  }
  static fromStringWithRounding(t) {
    return Gt._fromString(t, { allowRounding: !0 });
  }
  static _fromString(t, a) {
    let n = !1, i = !1, s = !1, o = !1, f = 0, c = 0, l = 0, u = 0, h = 0;
    const d = [0];
    let m = 0, p = 0, x = 0, v = 0, y = new ve(0, 0), g = new ve(0, 0), b = 0, _ = 0;
    if (t.length >= 7e3)
      throw new J("" + t + " not a valid Decimal128 string");
    const k = t.match(pk), S = t.match(mk), R = t.match(xk);
    if (!k && !S && !R || t.length === 0)
      throw new J("" + t + " not a valid Decimal128 string");
    if (k) {
      const D = k[2], W = k[4], se = k[5], z = k[6];
      W && z === void 0 && Tr(t, "missing exponent power"), W && D === void 0 && Tr(t, "missing exponent base"), W === void 0 && (se || z) && Tr(t, "missing e before exponent");
    }
    if ((t[_] === "+" || t[_] === "-") && (i = !0, n = t[_++] === "-"), !Bf(t[_]) && t[_] !== ".") {
      if (t[_] === "i" || t[_] === "I")
        return new Gt(n ? bf : Af);
      if (t[_] === "N")
        return new Gt(Ps);
    }
    for (; Bf(t[_]) || t[_] === "."; ) {
      if (t[_] === ".") {
        s && Tr(t, "contains multiple periods"), s = !0, _ = _ + 1;
        continue;
      }
      m < Ff && (t[_] !== "0" || o) && (o || (h = c), o = !0, d[p++] = parseInt(t[_], 10), m = m + 1), o && (l = l + 1), s && (u = u + 1), c = c + 1, _ = _ + 1;
    }
    if (s && !c)
      throw new J("" + t + " not a valid Decimal128 string");
    if (t[_] === "e" || t[_] === "E") {
      const D = t.substr(++_).match(gk);
      if (!D || !D[2])
        return new Gt(Ps);
      v = parseInt(D[0], 10), _ = _ + D[0].length;
    }
    if (t[_])
      return new Gt(Ps);
    if (!m)
      d[0] = 0, l = 1, m = 1, f = 0;
    else if (x = m - 1, f = l, f !== 1)
      for (; t[h + f - 1 + Number(i) + Number(s)] === "0"; )
        f = f - 1;
    for (v <= u && u > v + 16384 ? v = On : v = v - u; v > Ka; ) {
      if (x = x + 1, x >= Ff) {
        if (f === 0) {
          v = Ka;
          break;
        }
        Tr(t, "overflow");
      }
      v = v - 1;
    }
    if (a.allowRounding) {
      for (; v < On || m < l; ) {
        if (x === 0 && f < m) {
          v = On, f = 0;
          break;
        }
        if (m < l ? l = l - 1 : x = x - 1, v < Ka)
          v = v + 1;
        else {
          if (d.join("").match(/^0+$/)) {
            v = Ka;
            break;
          }
          Tr(t, "overflow");
        }
      }
      if (x + 1 < f) {
        let D = c;
        s && (h = h + 1, D = D + 1), i && (h = h + 1, D = D + 1);
        const W = parseInt(t[h + x + 1], 10);
        let se = 0;
        if (W >= 5 && (se = 1, W === 5)) {
          se = d[x] % 2 === 1 ? 1 : 0;
          for (let z = h + x + 2; z < D; z++)
            if (parseInt(t[z], 10)) {
              se = 1;
              break;
            }
        }
        if (se) {
          let z = x;
          for (; z >= 0 && ++d[z] > 9; z--)
            if (d[z] = 0, z === 0)
              if (v < Ka)
                v = v + 1, d[z] = 1;
              else
                return new Gt(n ? bf : Af);
        }
      }
    } else {
      for (; v < On || m < l; ) {
        if (x === 0) {
          if (f === 0) {
            v = On;
            break;
          }
          Tr(t, "exponent underflow");
        }
        m < l ? (t[l - 1 + Number(i) + Number(s)] !== "0" && f !== 0 && Tr(t, "inexact rounding"), l = l - 1) : (d[x] !== 0 && Tr(t, "inexact rounding"), x = x - 1), v < Ka ? v = v + 1 : Tr(t, "overflow");
      }
      x + 1 < f && (s && (h = h + 1), i && (h = h + 1), parseInt(t[h + x + 1], 10) !== 0 && Tr(t, "inexact rounding"));
    }
    if (y = ve.fromNumber(0), g = ve.fromNumber(0), f === 0)
      y = ve.fromNumber(0), g = ve.fromNumber(0);
    else if (x < 17) {
      let D = 0;
      for (g = ve.fromNumber(d[D++]), y = new ve(0, 0); D <= x; D++)
        g = g.multiply(ve.fromNumber(10)), g = g.add(ve.fromNumber(d[D]));
    } else {
      let D = 0;
      for (y = ve.fromNumber(d[D++]); D <= x - 17; D++)
        y = y.multiply(ve.fromNumber(10)), y = y.add(ve.fromNumber(d[D]));
      for (g = ve.fromNumber(d[D++]); D <= x; D++)
        g = g.multiply(ve.fromNumber(10)), g = g.add(ve.fromNumber(d[D]));
    }
    const T = kk(y, ve.fromString("100000000000000000"));
    T.low = T.low.add(g), Sk(T.low, g) && (T.high = T.high.add(ve.fromNumber(1))), b = v + Tf;
    const B = { low: ve.fromNumber(0), high: ve.fromNumber(0) };
    T.high.shiftRightUnsigned(49).and(ve.fromNumber(1)).equals(ve.fromNumber(1)) ? (B.high = B.high.or(ve.fromNumber(3).shiftLeft(61)), B.high = B.high.or(ve.fromNumber(b).and(ve.fromNumber(16383).shiftLeft(47))), B.high = B.high.or(T.high.and(ve.fromNumber(140737488355327)))) : (B.high = B.high.or(ve.fromNumber(b & 16383).shiftLeft(49)), B.high = B.high.or(T.high.and(ve.fromNumber(562949953421311)))), B.low = T.low, n && (B.high = B.high.or(ve.fromString("9223372036854775808")));
    const P = Y.allocateUnsafe(16);
    return _ = 0, P[_++] = B.low.low & 255, P[_++] = B.low.low >> 8 & 255, P[_++] = B.low.low >> 16 & 255, P[_++] = B.low.low >> 24 & 255, P[_++] = B.low.high & 255, P[_++] = B.low.high >> 8 & 255, P[_++] = B.low.high >> 16 & 255, P[_++] = B.low.high >> 24 & 255, P[_++] = B.high.low & 255, P[_++] = B.high.low >> 8 & 255, P[_++] = B.high.low >> 16 & 255, P[_++] = B.high.low >> 24 & 255, P[_++] = B.high.high & 255, P[_++] = B.high.high >> 8 & 255, P[_++] = B.high.high >> 16 & 255, P[_++] = B.high.high >> 24 & 255, new Gt(P);
  }
  toString() {
    let t, a = 0;
    const n = new Array(36);
    for (let _ = 0; _ < n.length; _++)
      n[_] = 0;
    let i = 0, s = !1, o, f = { parts: [0, 0, 0, 0] }, c, l;
    const u = [];
    i = 0;
    const h = this.bytes, d = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, m = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, p = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24, x = h[i++] | h[i++] << 8 | h[i++] << 16 | h[i++] << 24;
    i = 0, {
      low: new ve(d, m),
      high: new ve(p, x)
    }.high.lessThan(ve.ZERO) && u.push("-");
    const y = x >> 26 & vk;
    if (y >> 3 === 3) {
      if (y === wk)
        return u.join("") + "Infinity";
      if (y === yk)
        return "NaN";
      t = x >> 15 & Cf, o = 8 + (x >> 14 & 1);
    } else
      o = x >> 14 & 7, t = x >> 17 & Cf;
    const g = t - Tf;
    if (f.parts[0] = (x & 16383) + ((o & 15) << 14), f.parts[1] = p, f.parts[2] = m, f.parts[3] = d, f.parts[0] === 0 && f.parts[1] === 0 && f.parts[2] === 0 && f.parts[3] === 0)
      s = !0;
    else
      for (l = 3; l >= 0; l--) {
        let _ = 0;
        const k = _k(f);
        if (f = k.quotient, _ = k.rem.low, !!_)
          for (c = 8; c >= 0; c--)
            n[l * 9 + c] = _ % 10, _ = Math.floor(_ / 10);
      }
    if (s)
      a = 1, n[i] = 0;
    else
      for (a = 36; !n[i]; )
        a = a - 1, i = i + 1;
    const b = a - 1 + g;
    if (b >= 34 || b <= -7 || g > 0) {
      if (a > 34)
        return u.push("0"), g > 0 ? u.push(`E+${g}`) : g < 0 && u.push(`E${g}`), u.join("");
      u.push(`${n[i++]}`), a = a - 1, a && u.push(".");
      for (let _ = 0; _ < a; _++)
        u.push(`${n[i++]}`);
      u.push("E"), b > 0 ? u.push(`+${b}`) : u.push(`${b}`);
    } else if (g >= 0)
      for (let _ = 0; _ < a; _++)
        u.push(`${n[i++]}`);
    else {
      let _ = a + g;
      if (_ > 0)
        for (let k = 0; k < _; k++)
          u.push(`${n[i++]}`);
      else
        u.push("0");
      for (u.push("."); _++ < 0; )
        u.push("0");
      for (let k = 0; k < a - Math.max(_ - 1, 0); k++)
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
    return Gt.fromString(t.$numberDecimal);
  }
  inspect(t, a, n) {
    return n ?? (n = cr), `new Decimal128(${n(this.toString(), a)})`;
  }
}
class br extends lr {
  constructor(t) {
    super();
    he(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t;
  }
  get _bsontype() {
    return "Double";
  }
  static fromString(t) {
    const a = Number(t);
    if (t === "NaN")
      return new br(NaN);
    if (t === "Infinity")
      return new br(1 / 0);
    if (t === "-Infinity")
      return new br(-1 / 0);
    if (!Number.isFinite(a))
      throw new J(`Input: ${t} is not representable as a Double`);
    if (t.trim() !== t)
      throw new J(`Input: '${t}' contains whitespace`);
    if (t === "")
      throw new J("Input is an empty string");
    if (/[^-0-9.+eE]/.test(t))
      throw new J(`Input: '${t}' is not in decimal or exponential notation`);
    return new br(a);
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
    return a && a.relaxed ? n : new br(n);
  }
  inspect(t, a, n) {
    return n ?? (n = cr), `new Double(${n(this.value, a)})`;
  }
}
class ma extends lr {
  constructor(t) {
    super();
    he(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t | 0;
  }
  get _bsontype() {
    return "Int32";
  }
  static fromString(t) {
    const a = du(t), n = Number(t);
    if (yi < n)
      throw new J(`Input: '${t}' is larger than the maximum value for Int32`);
    if (_i > n)
      throw new J(`Input: '${t}' is smaller than the minimum value for Int32`);
    if (Number.isSafeInteger(n)) {
      if (n.toString() !== a)
        throw new J(`Input: '${t}' is not a valid Int32 string`);
    } else throw new J(`Input: '${t}' is not a safe integer`);
    return new ma(n);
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
    return a && a.relaxed ? parseInt(t.$numberInt, 10) : new ma(t.$numberInt);
  }
  inspect(t, a, n) {
    return n ?? (n = cr), `new Int32(${n(this.value, a)})`;
  }
}
class kn extends lr {
  get _bsontype() {
    return "MaxKey";
  }
  toExtendedJSON() {
    return { $maxKey: 1 };
  }
  static fromExtendedJSON() {
    return new kn();
  }
  inspect() {
    return "new MaxKey()";
  }
}
class Sn extends lr {
  get _bsontype() {
    return "MinKey";
  }
  toExtendedJSON() {
    return { $minKey: 1 };
  }
  static fromExtendedJSON() {
    return new Sn();
  }
  inspect() {
    return "new MinKey()";
  }
}
const Nn = /* @__PURE__ */ new WeakMap(), rr = [];
for (let e = 0; e < 256; e++)
  rr.push(e.toString(16).padStart(2, "0"));
const ps = new Int8Array(103);
for (let e = 48; e <= 57; e++)
  ps[e] = e - 48;
for (let e = 65; e <= 70; e++)
  ps[e] = e - 55;
for (let e = 97; e <= 102; e++)
  ps[e] = e - 87;
var i, s, o, f;
const He = class He extends lr {
  constructor(t, a) {
    super();
    he(this, "i0");
    he(this, "i1");
    he(this, "i2");
    he(this, "i3");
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
      "toHexString" in t && typeof t.toHexString == "function" ? n = Y.fromHex(t.toHexString()) : n = t.id;
    } else
      n = t;
    if (n == null) {
      const i = Math.floor(Date.now() / 1e3), s = He.getInc(), o = He.PROCESS_UNIQUE ?? (He.PROCESS_UNIQUE = Y.randomBytes(5));
      this.i0 = i >>> 8 & 16777215, this.i1 = (i & 255) << 16 | o[0] << 8 | o[1], this.i2 = o[2] << 16 | o[3] << 8 | o[4], this.i3 = s & 16777215;
    } else if (ArrayBuffer.isView(n) && n.byteLength === 12)
      this.setFromBytes(n instanceof Uint8Array ? n : Y.toLocalBufferType(n));
    else if (typeof n == "string")
      if (He.validateHexString(n))
        this.setFromHex(n), He.cacheHexString && Nn.set(this, n);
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
    const a = ps;
    this.i0 = a[t.charCodeAt(0)] << 20 | a[t.charCodeAt(1)] << 16 | a[t.charCodeAt(2)] << 12 | a[t.charCodeAt(3)] << 8 | a[t.charCodeAt(4)] << 4 | a[t.charCodeAt(5)], this.i1 = a[t.charCodeAt(6)] << 20 | a[t.charCodeAt(7)] << 16 | a[t.charCodeAt(8)] << 12 | a[t.charCodeAt(9)] << 8 | a[t.charCodeAt(10)] << 4 | a[t.charCodeAt(11)], this.i2 = a[t.charCodeAt(12)] << 20 | a[t.charCodeAt(13)] << 16 | a[t.charCodeAt(14)] << 12 | a[t.charCodeAt(15)] << 8 | a[t.charCodeAt(16)] << 4 | a[t.charCodeAt(17)], this.i3 = a[t.charCodeAt(18)] << 20 | a[t.charCodeAt(19)] << 16 | a[t.charCodeAt(20)] << 12 | a[t.charCodeAt(21)] << 8 | a[t.charCodeAt(22)] << 4 | a[t.charCodeAt(23)];
  }
  get id() {
    const t = Y.allocateUnsafe(12);
    return t[0] = this.i0 >>> 16 & 255, t[1] = this.i0 >>> 8 & 255, t[2] = this.i0 & 255, t[3] = this.i1 >>> 16 & 255, t[4] = this.i1 >>> 8 & 255, t[5] = this.i1 & 255, t[6] = this.i2 >>> 16 & 255, t[7] = this.i2 >>> 8 & 255, t[8] = this.i2 & 255, t[9] = this.i3 >>> 16 & 255, t[10] = this.i3 >>> 8 & 255, t[11] = this.i3 & 255, t;
  }
  set id(t) {
    const a = t instanceof Uint8Array ? t : Y.toLocalBufferType(t);
    this.setFromBytes(a), He.cacheHexString && Nn.set(this, Y.toHex(a));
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
      const o = Nn.get(this);
      if (o)
        return o;
    }
    const t = this.i0, a = this.i1, n = this.i2, i = this.i3, s = rr[t >>> 16 & 255] + rr[t >>> 8 & 255] + rr[t & 255] + rr[a >>> 16 & 255] + rr[a >>> 8 & 255] + rr[a & 255] + rr[n >>> 16 & 255] + rr[n >>> 8 & 255] + rr[n & 255] + rr[i >>> 16 & 255] + rr[i >>> 8 & 255] + rr[i & 255];
    return He.cacheHexString && Nn.set(this, s), s;
  }
  static getInc() {
    return He.index = (He.index + 1) % 16777216;
  }
  static generate(t) {
    typeof t != "number" && (t = Math.floor(Date.now() / 1e3));
    const a = He.getInc(), n = Y.allocateUnsafe(12);
    ye.setInt32BE(n, 0, t);
    const i = this.PROCESS_UNIQUE ?? (this.PROCESS_UNIQUE = Y.randomBytes(5));
    return n[4] = i[0], n[5] = i[1], n[6] = i[2], n[7] = i[3], n[8] = i[4], n[11] = a & 255, n[10] = a >>> 8 & 255, n[9] = a >>> 16 & 255, n;
  }
  toString(t) {
    return t === "base64" ? Y.toBase64(this.id) : t === "hex" ? this.toHexString() : this.toHexString();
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
    const a = Y.allocate(12);
    for (let n = 11; n >= 4; n--)
      a[n] = 0;
    return ye.setInt32BE(a, 0, t), new He(a);
  }
  static createFromHexString(t) {
    if ((t == null ? void 0 : t.length) !== 24)
      throw new J("hex string must be 24 characters");
    return new He(Y.fromHex(t));
  }
  static createFromBase64(t) {
    if ((t == null ? void 0 : t.length) !== 16)
      throw new J("base64 string must be 16 characters");
    return new He(Y.fromBase64(t));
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
    return He.cacheHexString && Nn.has(this);
  }
  inspect(t, a, n) {
    return n ?? (n = cr), `new ObjectId(${n(this.toHexString(), a)})`;
  }
};
he(He, "index", 0), he(He, "PROCESS_UNIQUE", null), he(He, "resetState", () => {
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
    a = (o = n == null ? void 0 : n.isBuildingSnapshot) == null ? void 0 : o.call(n);
  } catch {
  }
  a && ((f = n == null ? void 0 : n.addDeserializeCallback) == null || f.call(n, He.resetState));
})(), he(He, "cacheHexString");
let Ua = He;
function Ek(e, r, t) {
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
    const { object: o, ignoreUndefined: f } = s;
    n.add(o), s.exit = !0, a.push(s), i += 5;
    const c = Array.isArray(o), l = !c && (o instanceof Map || us(o));
    let u = o;
    if (!c && !l && typeof (o == null ? void 0 : o.toBSON) == "function" && (u = o.toBSON()), c) {
      const h = u;
      for (let d = 0; d < h.length; d++)
        i += Rs(d.toString(), h[d], r, !0, f, a, n);
    } else if (l)
      for (const [h, d] of u)
        i += Rs(h, d, r, !1, f, a, n);
    else
      for (const h of Object.keys(u))
        i += Rs(h, u[h], r, !1, f, a, n);
  }
  return i;
}
function Rs(e, r, t = !1, a = !1, n = !1, i, s) {
  switch (typeof (r == null ? void 0 : r.toBSON) == "function" && (r = r.toBSON()), typeof r) {
    case "string":
      return 1 + Y.utf8ByteLength(e) + 1 + 4 + Y.utf8ByteLength(r) + 1;
    case "number":
      return Math.floor(r) === r && r >= eu && r <= Ql && !Object.is(r, -0) && r >= _i && r <= yi ? Y.utf8ByteLength(e) + 1 + 5 : Y.utf8ByteLength(e) + 1 + 9;
    case "undefined":
      return a || !n ? Y.utf8ByteLength(e) + 1 + 1 : 0;
    case "boolean":
      return Y.utf8ByteLength(e) + 1 + 2;
    case "object":
      if (r != null && typeof r._bsontype == "string" && r[hs] !== wi)
        throw new ds();
      if (r == null || r._bsontype === "MinKey" || r._bsontype === "MaxKey")
        return Y.utf8ByteLength(e) + 1 + 1;
      if (r._bsontype === "ObjectId")
        return Y.utf8ByteLength(e) + 1 + 13;
      if (r instanceof Date || Qi(r))
        return Y.utf8ByteLength(e) + 1 + 9;
      if (ArrayBuffer.isView(r) || r instanceof ArrayBuffer || X0(r))
        return Y.utf8ByteLength(e) + 1 + 6 + r.byteLength;
      if (r._bsontype === "Long" || r._bsontype === "Double" || r._bsontype === "Timestamp")
        return Y.utf8ByteLength(e) + 1 + 9;
      if (r._bsontype === "Decimal128")
        return Y.utf8ByteLength(e) + 1 + 17;
      if (r._bsontype === "Int32")
        return Y.utf8ByteLength(e) + 1 + 5;
      if (r._bsontype === "Code")
        if (r.scope != null && typeof r.scope == "object") {
          if (s.has(r.scope))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: r.scope, ignoreUndefined: n, exit: !1 }), Y.utf8ByteLength(e) + 1 + 1 + 4 + 4 + Y.utf8ByteLength(r.code.toString()) + 1;
        } else
          return Y.utf8ByteLength(e) + 1 + 1 + 4 + Y.utf8ByteLength(r.code.toString()) + 1;
      else if (r._bsontype === "Binary") {
        const o = r;
        return o.sub_type === vt.SUBTYPE_BYTE_ARRAY ? Y.utf8ByteLength(e) + 1 + (o.position + 1 + 4 + 1 + 4) : Y.utf8ByteLength(e) + 1 + (o.position + 1 + 4 + 1);
      } else {
        if (r._bsontype === "BSONSymbol")
          return Y.utf8ByteLength(e) + 1 + Y.utf8ByteLength(r.value) + 4 + 1 + 1;
        if (r._bsontype === "DBRef") {
          const o = Object.assign({
            $ref: r.collection,
            $id: r.oid
          }, r.fields);
          return r.db != null && (o.$db = r.db), i.push({ object: o, ignoreUndefined: !0, exit: !1 }), Y.utf8ByteLength(e) + 1 + 1;
        } else {
          if (r instanceof RegExp || qi(r))
            return Y.utf8ByteLength(e) + 1 + 1 + Y.utf8ByteLength(r.source) + 1 + (r.global ? 1 : 0) + (r.ignoreCase ? 1 : 0) + (r.multiline ? 1 : 0) + 1;
          if (r._bsontype === "BSONRegExp")
            return Y.utf8ByteLength(e) + 1 + 1 + Y.utf8ByteLength(r.pattern) + 1 + Y.utf8ByteLength(r.options) + 1;
          if (s.has(r))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: r, ignoreUndefined: n, exit: !1 }), Y.utf8ByteLength(e) + 1 + 1;
        }
      }
    case "function":
      return t ? Y.utf8ByteLength(e) + 1 + 1 + 4 + Y.utf8ByteLength(r.toString()) + 1 : 0;
    case "bigint":
      return Y.utf8ByteLength(e) + 1 + 9;
    case "symbol":
      return 0;
    default:
      throw new J(`Unrecognized JS type: ${typeof r}`);
  }
}
function Tk(e) {
  return e.split("").sort().join("");
}
class Br extends lr {
  constructor(t, a) {
    super();
    he(this, "pattern");
    he(this, "options");
    if (this.pattern = t, this.options = Tk(a ?? ""), this.pattern.indexOf("\0") !== -1)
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
        return new Br(t.$regex, Br.parseOptions(t.$options));
    if ("$regularExpression" in t)
      return new Br(t.$regularExpression.pattern, Br.parseOptions(t.$regularExpression.options));
    throw new J(`Unexpected BSONRegExp EJSON object form: ${JSON.stringify(t)}`);
  }
  inspect(t, a, n) {
    const i = K_(a) ?? ((f) => f);
    n ?? (n = cr);
    const s = i(n(this.pattern), "regexp"), o = i(n(this.options), "regexp");
    return `new BSONRegExp(${s}, ${o})`;
  }
}
class En extends lr {
  constructor(t) {
    super();
    he(this, "value");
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
    return new En(t.$symbol);
  }
  inspect(t, a, n) {
    return n ?? (n = cr), `new BSONSymbol(${n(this.value, a)})`;
  }
}
const Fk = ve, sa = class sa extends Fk {
  get _bsontype() {
    return "Timestamp";
  }
  get [_n]() {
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
    return new sa(ve.fromInt(r, !0));
  }
  static fromNumber(r) {
    return new sa(ve.fromNumber(r, !0));
  }
  static fromBits(r, t) {
    return new sa({ i: r, t });
  }
  static fromString(r, t) {
    return new sa(ve.fromString(r, !0, t));
  }
  toExtendedJSON() {
    return { $timestamp: { t: this.t, i: this.i } };
  }
  static fromExtendedJSON(r) {
    const t = ve.isLong(r.$timestamp.i) ? r.$timestamp.i.getLowBitsUnsigned() : r.$timestamp.i, a = ve.isLong(r.$timestamp.t) ? r.$timestamp.t.getLowBitsUnsigned() : r.$timestamp.t;
    return new sa({ t: a, i: t });
  }
  inspect(r, t, a) {
    a ?? (a = cr);
    const n = a(this.t, t), i = a(this.i, t);
    return `new Timestamp({ t: ${n}, i: ${i} })`;
  }
};
he(sa, "MAX_VALUE", ve.MAX_UNSIGNED_VALUE);
let xn = sa;
const bk = ve.fromNumber(Ql), Ak = ve.fromNumber(eu);
function mu(e, r, t) {
  r = r ?? {};
  const a = r && r.index ? r.index : 0, n = ye.getInt32LE(e, a);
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
  return Ck(e, a, r, t);
}
const If = /^\$ref$|^\$id$|^\$db$/;
function Of(e, r, t) {
  r === "__proto__" ? Object.defineProperty(e, r, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[r] = t;
}
function Nf(e) {
  if (hu(e)) {
    const { $ref: r, $id: t, $db: a, ...n } = e;
    return new Qr(r, t, a, n);
  }
  return e;
}
function Ck(e, r, t, a = !1) {
  t = { ...t };
  const n = t.fieldsAsRaw == null ? null : t.fieldsAsRaw, i = t.raw == null ? !1 : t.raw, s = typeof t.bsonRegExp == "boolean" ? t.bsonRegExp : !1, o = t.promoteBuffers ?? !1, f = t.promoteLongs ?? !0, c = t.promoteValues ?? !0, l = t.useBigInt64 ?? !1;
  if (l && !c)
    throw new J("Must either request bigint or Long for int64 deserialization");
  if (l && !f)
    throw new J("Must either request bigint or Long for int64 deserialization");
  const u = t.validation == null ? { utf8: !0 } : t.validation;
  let h = !0, d, m;
  const p = u.utf8;
  if (typeof p == "boolean")
    d = p;
  else {
    h = !1;
    const T = Object.keys(p).map(function(B) {
      return p[B];
    });
    if (T.length === 0)
      throw new J("UTF-8 validation setting cannot be empty");
    if (typeof T[0] != "boolean")
      throw new J("Invalid UTF-8 validation option, must specify boolean values");
    if (d = T[0], !T.every((B) => B === d))
      throw new J("Invalid UTF-8 validation option - keys must be all true or all false");
  }
  if (!h) {
    m = /* @__PURE__ */ new Set();
    for (const T of Object.keys(p))
      m.add(T);
  }
  const x = r;
  if (e.length < 5)
    throw new J("corrupt bson message < 5 bytes long");
  const v = ye.getInt32LE(e, r);
  if (r += 4, v < 5 || v > e.length)
    throw new J("corrupt bson message");
  const y = a ? [] : {};
  let g = 0, b = a ? !1 : null, _ = null, k = y, S = a;
  for (; ; ) {
    const T = e[r++];
    if (T === 0)
      if (_)
        if (r === _.lastIndex) {
          const z = _;
          _ = z.prev, _ === null ? (k = y, S = a) : (k = _.holdingDocument, S = _.isArray);
          let ee = z.holdingDocument;
          switch (z.elementType) {
            case Xn:
              z.isPossibleDBRef && (ee = Nf(ee));
              break;
            case Mn:
              break;
            case Li:
              ee = new pa(z.functionString, z.holdingDocument);
              break;
            default:
              throw new J("Unexpected element type in frame stack");
          }
          Of(k, z.propertyName, ee);
          continue;
        } else
          throw _.elementType === Mn ? new J("corrupted array bson") : new J("Bad BSON Document: object not properly terminated");
      else
        break;
    let B = r;
    for (; e[B] !== 0 && B < e.length; )
      B++;
    if (B >= e.byteLength)
      throw new J("Bad BSON Document: illegal CString");
    const P = S ? _ !== null ? _.arrayIndex++ : g++ : Y.toUTF8(e, r, B, !1);
    let D;
    _ !== null ? D = _.validationSetting : h || m != null && m.has(P) ? D = d : D = !d, _ !== null ? _.isPossibleDBRef !== !1 && typeof P == "string" && P[0] === "$" && (_.isPossibleDBRef = If.test(P)) : b !== !1 && P[0] === "$" && (b = If.test(P));
    let W, se = !1;
    if (r = B + 1, T === tu) {
      const z = ye.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      W = Y.toUTF8(e, r, r + z - 1, D), r = r + z;
    } else if (T === ru)
      W = new Ua(e, r), r = r + 12;
    else if (T === ci && c === !1)
      W = new ma(ye.getInt32LE(e, r)), r += 4;
    else if (T === ci)
      W = ye.getInt32LE(e, r), r += 4;
    else if (T === Y0)
      W = ye.getFloat64LE(e, r), r += 8, c === !1 && (W = new br(W));
    else if (T === nu) {
      const z = ye.getInt32LE(e, r), ee = ye.getInt32LE(e, r + 4);
      r += 8, W = new Date(new ve(z, ee).toNumber());
    } else if (T === au) {
      if (e[r] !== 0 && e[r] !== 1)
        throw new J("illegal boolean type value");
      W = e[r++] === 1;
    } else if (T === Xn) {
      const z = ye.getInt32LE(e, r);
      if (z < 5 || z > e.length - r)
        throw new J("bad embedded document length in bson");
      if (i || ((_ == null ? void 0 : _.raw) ?? !1))
        W = e.subarray(r, r + z), r = r + z;
      else {
        se = !0;
        const ee = {
          holdingDocument: {},
          elementType: Xn,
          propertyName: P,
          functionString: null,
          lastIndex: r + z,
          isArray: !1,
          arrayIndex: 0,
          raw: !1,
          isPossibleDBRef: null,
          validationSetting: D,
          prev: _
        };
        _ = ee, k = ee.holdingDocument, S = !1, r = r + 4;
      }
    } else if (T === Mn) {
      const z = ye.getInt32LE(e, r);
      if (z < 5 || z > e.length - r)
        throw new J("bad embedded array length in bson");
      const ee = r + z, re = !!(n && n[P]) || ((_ == null ? void 0 : _.raw) ?? !1);
      se = !0;
      const Le = {
        holdingDocument: [],
        elementType: Mn,
        propertyName: P,
        functionString: null,
        lastIndex: ee,
        isArray: !0,
        arrayIndex: 0,
        raw: re,
        isPossibleDBRef: !1,
        validationSetting: D,
        prev: _
      };
      _ = Le, k = Le.holdingDocument, S = !0, r = r + 4;
    } else if (T === J_)
      W = void 0;
    else if (T === J0)
      W = null;
    else if (T === q0)
      if (l)
        W = ye.getBigInt64LE(e, r), r += 8;
      else {
        const z = ye.getInt32LE(e, r), ee = ye.getInt32LE(e, r + 4);
        r += 8;
        const re = new ve(z, ee);
        f && c === !0 ? W = re.lessThanOrEqual(bk) && re.greaterThanOrEqual(Ak) ? re.toNumber() : re : W = re;
      }
    else if (T === ou) {
      const z = Y.allocateUnsafe(16);
      for (let ee = 0; ee < 16; ee++)
        z[ee] = e[r + ee];
      r = r + 16, W = new Gt(z);
    } else if (T === K0) {
      let z = ye.getInt32LE(e, r);
      r += 4;
      const ee = z, re = e[r++];
      if (z < 0)
        throw new J("Negative binary type element size found");
      if (z > e.byteLength)
        throw new J("Binary type size larger than document size");
      if (re === vt.SUBTYPE_BYTE_ARRAY) {
        if (z = ye.getInt32LE(e, r), r += 4, z < 0)
          throw new J("Negative binary type element size found for subtype 0x02");
        if (z > ee - 4)
          throw new J("Binary type with subtype 0x02 contains too long binary size");
        if (z < ee - 4)
          throw new J("Binary type with subtype 0x02 contains too short binary size");
      }
      o && c ? W = Y.toLocalBufferType(e.subarray(r, r + z)) : (W = new vt(e.subarray(r, r + z), re), re === Q0 && Pt.isValid(W) && (W = W.toUUID())), r = r + z;
    } else if (T === es && s === !1) {
      for (B = r; e[B] !== 0 && B < e.length; )
        B++;
      if (B >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const z = Y.toUTF8(e, r, B, !1);
      for (r = B + 1, B = r; e[B] !== 0 && B < e.length; )
        B++;
      if (B >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = Y.toUTF8(e, r, B, !1);
      r = B + 1;
      const re = new Array(ee.length);
      for (B = 0; B < ee.length; B++)
        switch (ee[B]) {
          case "m":
            re[B] = "m";
            break;
          case "s":
            re[B] = "g";
            break;
          case "i":
            re[B] = "i";
            break;
        }
      W = new RegExp(z, re.join(""));
    } else if (T === es && s === !0) {
      for (B = r; e[B] !== 0 && B < e.length; )
        B++;
      if (B >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const z = Y.toUTF8(e, r, B, !1);
      for (r = B + 1, B = r; e[B] !== 0 && B < e.length; )
        B++;
      if (B >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = Y.toUTF8(e, r, B, !1);
      r = B + 1, W = new Br(z, ee);
    } else if (T === iu) {
      const z = ye.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, D);
      W = c ? ee : new En(ee), r = r + z;
    } else if (T === su)
      W = new xn({
        i: ye.getUint32LE(e, r),
        t: ye.getUint32LE(e, r + 4)
      }), r += 8;
    else if (T === fu)
      W = new Sn();
    else if (T === cu)
      W = new kn();
    else if (T === Z0) {
      const z = ye.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, D);
      W = new pa(ee), r = r + z;
    } else if (T === Li) {
      const z = ye.getInt32LE(e, r);
      if (r += 4, z < 13)
        throw new J("code_w_scope total size shorter minimum expected length");
      const ee = ye.getInt32LE(e, r);
      if (r += 4, ee <= 0 || ee > e.length - r || e[r + ee - 1] !== 0)
        throw new J("bad string length in bson");
      const re = Y.toUTF8(e, r, r + ee - 1, D);
      r = r + ee;
      const Le = r, H = ye.getInt32LE(e, r);
      if (H < 5 || H > e.length - r)
        throw new J("bad scope document size in code_w_scope");
      if (z < 8 + H + ee)
        throw new J("code_w_scope total size is too short, truncating scope");
      if (z > 8 + H + ee)
        throw new J("code_w_scope total size is too long, clips outer document");
      se = !0;
      const ke = {
        holdingDocument: {},
        elementType: Li,
        propertyName: P,
        functionString: re,
        lastIndex: Le + H,
        isArray: !1,
        arrayIndex: 0,
        raw: !1,
        isPossibleDBRef: null,
        validationSetting: D,
        prev: _
      };
      _ = ke, k = ke.holdingDocument, S = !1, r = r + 4;
    } else if (T === Z_) {
      const z = ye.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, D);
      r = r + z;
      const re = Y.allocateUnsafe(12);
      for (let H = 0; H < 12; H++)
        re[H] = e[r + H];
      const Le = new Ua(re);
      r = r + 12, W = new Qr(ee, Le);
    } else
      throw new J(`Detected unknown BSON type ${T.toString(16)} for fieldname "${P}"`);
    se || Of(k, P, W);
  }
  if (_ !== null)
    throw new J("corrupted bson, more objects expected based on the current document size");
  const R = y;
  if (v !== r - x)
    throw a ? new J("corrupt array bson") : new J("corrupt object bson");
  return b ? Nf(R) : R;
}
const eo = /\x00/, Bk = /* @__PURE__ */ new Set(["$db", "$ref", "$id", "$clusterTime"]);
function Ik(e, r, t, a) {
  e[a++] = tu;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n + 1, e[a - 1] = 0;
  const i = Y.encodeUTF8Into(e, t, a + 4);
  return ye.setInt32LE(e, a, i + 1), a = a + 4 + i, e[a++] = 0, a;
}
function Ok(e, r, t, a) {
  const i = !Object.is(t, -0) && Number.isSafeInteger(t) && t <= yi && t >= _i ? ci : Y0;
  e[a++] = i;
  const s = Y.encodeUTF8Into(e, r, a);
  return a = a + s, e[a++] = 0, i === ci ? a += ye.setInt32LE(e, a, t) : a += ye.setFloat64LE(e, a, t), a;
}
function Nk(e, r, t, a) {
  e[a++] = q0;
  const n = Y.encodeUTF8Into(e, r, a);
  return a += n, e[a++] = 0, a += ye.setBigInt64LE(e, a, t), a;
}
function Df(e, r, t, a) {
  e[a++] = J0;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function Dk(e, r, t, a) {
  e[a++] = au;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, e[a++] = t ? 1 : 0, a;
}
function Pk(e, r, t, a) {
  e[a++] = nu;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = ve.fromNumber(t.getTime()), s = i.getLowBits(), o = i.getHighBits();
  return a += ye.setInt32LE(e, a, s), a += ye.setInt32LE(e, a, o), a;
}
function Rk(e, r, t, a) {
  e[a++] = es;
  const n = Y.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.source && t.source.match(eo) != null)
    throw new J("value " + t.source + " must not contain null bytes");
  return a = a + Y.encodeUTF8Into(e, t.source, a), e[a++] = 0, t.ignoreCase && (e[a++] = 105), t.global && (e[a++] = 115), t.multiline && (e[a++] = 109), e[a++] = 0, a;
}
function Lk(e, r, t, a) {
  e[a++] = es;
  const n = Y.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.pattern.match(eo) != null)
    throw new J("pattern " + t.pattern + " must not contain null bytes");
  a = a + Y.encodeUTF8Into(e, t.pattern, a), e[a++] = 0;
  const i = t.options.split("").sort().join("");
  return a = a + Y.encodeUTF8Into(e, i, a), e[a++] = 0, a;
}
function Mk(e, r, t, a) {
  t === null ? e[a++] = J0 : t[_n] === "MinKey" ? e[a++] = fu : e[a++] = cu;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function Uk(e, r, t, a) {
  e[a++] = ru;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += t.serializeInto(e, a), a;
}
function $k(e, r, t, a) {
  e[a++] = K0;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.length;
  if (a += ye.setInt32LE(e, a, i), e[a++] = q_, i <= 16)
    for (let s = 0; s < i; s++)
      e[a + s] = t[s];
  else
    e.set(t, a);
  return a = a + i, a;
}
function zk(e, r, t, a) {
  e[a++] = ou;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  for (let i = 0; i < 16; i++)
    e[a + i] = t.bytes[i];
  return a + 16;
}
function Wk(e, r, t, a) {
  e[a++] = t[_n] === "Long" ? q0 : su;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.getLowBits(), s = t.getHighBits();
  return a += ye.setInt32LE(e, a, i), a += ye.setInt32LE(e, a, s), a;
}
function Hk(e, r, t, a) {
  t = t.valueOf(), e[a++] = ci;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += ye.setInt32LE(e, a, t), a;
}
function Vk(e, r, t, a) {
  e[a++] = Y0;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += ye.setFloat64LE(e, a, t.value), a;
}
function jk(e, r, t, a) {
  e[a++] = Z0;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.toString(), s = Y.encodeUTF8Into(e, i, a + 4) + 1;
  return ye.setInt32LE(e, a, s), a = a + 4 + s - 1, e[a++] = 0, a;
}
function Gk(e, r, t, a) {
  e[a++] = K0;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.buffer;
  let s = t.position;
  if (t.sub_type === vt.SUBTYPE_BYTE_ARRAY && (s = s + 4), a += ye.setInt32LE(e, a, s), e[a++] = t.sub_type, t.sub_type === vt.SUBTYPE_BYTE_ARRAY && (s = s - 4, a += ye.setInt32LE(e, a, s)), t.sub_type === vt.SUBTYPE_VECTOR && Vr(t), s <= 16)
    for (let o = 0; o < s; o++)
      e[a + o] = i[o];
  else
    e.set(i, a);
  return a = a + t.position, a;
}
function Xk(e, r, t, a) {
  e[a++] = iu;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = Y.encodeUTF8Into(e, t.value, a + 4) + 1;
  return ye.setInt32LE(e, a, i), a = a + 4 + i - 1, e[a++] = 0, a;
}
function Ri(e, r, t, a, n, i) {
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
  if (e instanceof Map || us(e))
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
function xu(e, r, t, a, n, i, s) {
  if (s == null) {
    if (r == null)
      return e[0] = 5, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, 5;
    if (Array.isArray(r))
      throw new J("serialize does not support an array as the root input");
    if (typeof r != "object")
      throw new J("serialize does not support non-object as the root input");
    if ("_bsontype" in r && typeof r._bsontype == "string")
      throw new J("BSON types cannot be serialized as a document");
    if (Qi(r) || qi(r) || mn(r) || X0(r))
      throw new J("date, regexp, typedarray, and arraybuffer cannot be BSON documents");
    s = /* @__PURE__ */ new Set();
  }
  s.add(r);
  let o = Ri(r, a, null, null, t, i), f = a + 4;
  for (; o !== null; ) {
    const c = o;
    let l, u;
    if (c.mapIterator !== null) {
      const d = c.mapIterator.next();
      if (d.done) {
        e[f++] = 0, ye.setInt32LE(e, c.objectSizeIndex, f - c.objectSizeIndex), c.codeSizeIndex !== null && ye.setInt32LE(e, c.codeSizeIndex, f - c.codeSizeIndex), s.delete(c.sourceObject), o = c.prev;
        continue;
      }
      l = d.value[0], u = d.value[1];
    } else if (c.keys !== null) {
      if (c.keyIndex >= c.keys.length) {
        e[f++] = 0, ye.setInt32LE(e, c.objectSizeIndex, f - c.objectSizeIndex), c.codeSizeIndex !== null && ye.setInt32LE(e, c.codeSizeIndex, f - c.codeSizeIndex), s.delete(c.sourceObject), o = c.prev;
        continue;
      }
      l = c.keys[c.keyIndex++], u = c.iterTarget[l];
    } else {
      const d = c.iterTarget;
      if (c.keyIndex >= d.length) {
        e[f++] = 0, ye.setInt32LE(e, c.objectSizeIndex, f - c.objectSizeIndex), c.codeSizeIndex !== null && ye.setInt32LE(e, c.codeSizeIndex, f - c.codeSizeIndex), s.delete(c.sourceObject), o = c.prev;
        continue;
      }
      const m = c.keyIndex++;
      l = String(m), u = d[m];
    }
    if (typeof (u == null ? void 0 : u.toBSON) == "function" && (u = u.toBSON()), !c.isArray && typeof l == "string" && !(l[0] === "$" && Bk.has(l))) {
      if (eo.test(l))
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
      (c.isArray || c.ignoreUndefined === !1) && (f = Df(e, l, u, f));
    else if (u === null)
      f = Df(e, l, u, f);
    else if (h === "string")
      f = Ik(e, l, u, f);
    else if (h === "number")
      f = Ok(e, l, u, f);
    else if (h === "bigint")
      f = Nk(e, l, u, f);
    else if (h === "boolean")
      f = Dk(e, l, u, f);
    else if (h === "object" && u._bsontype == null)
      if (u instanceof Date || Qi(u))
        f = Pk(e, l, u, f);
      else if (u instanceof Uint8Array || mn(u))
        f = $k(e, l, u, f);
      else if (u instanceof RegExp || qi(u))
        f = Rk(e, l, u, f);
      else {
        if (s.has(u))
          throw new J("Cannot convert circular structure to BSON");
        const d = Array.isArray(u);
        e[f++] = d ? Mn : Xn, f += Y.encodeUTF8Into(e, l, f), e[f++] = 0;
        const m = f;
        s.add(u), o = Ri(u, m, null, c, c.checkKeys, c.ignoreUndefined), f += 4;
      }
    else if (h === "object") {
      if (u[hs] !== wi)
        throw new ds();
      const d = u[_n];
      if (d === "ObjectId")
        f = Uk(e, l, u, f);
      else if (d === "Decimal128")
        f = zk(e, l, u, f);
      else if (d === "Long" || d === "Timestamp")
        f = Wk(e, l, u, f);
      else if (d === "Double")
        f = Vk(e, l, u, f);
      else if (d === "Code") {
        const m = u;
        if (m.scope && typeof m.scope == "object") {
          e[f++] = Li, f += Y.encodeUTF8Into(e, l, f), e[f++] = 0;
          const p = f;
          f += 4;
          const x = m.code, v = Y.encodeUTF8Into(e, x, f + 4) + 1;
          ye.setInt32LE(e, f, v), e[f + 4 + v - 1] = 0, f = f + v + 4;
          const y = m.scope;
          if (s.has(y))
            throw new J("Cannot convert circular structure to BSON");
          s.add(y), o = Ri(y, f, p, c, c.checkKeys, c.ignoreUndefined), f += 4;
        } else {
          e[f++] = Z0, f += Y.encodeUTF8Into(e, l, f), e[f++] = 0;
          const p = m.code.toString(), x = Y.encodeUTF8Into(e, p, f + 4) + 1;
          ye.setInt32LE(e, f, x), f = f + 4 + x - 1, e[f++] = 0;
        }
      } else if (d === "Binary")
        f = Gk(e, l, u, f);
      else if (d === "BSONSymbol")
        f = Xk(e, l, u, f);
      else if (d === "DBRef") {
        const m = u, p = Object.assign({ $ref: m.collection, $id: m.oid }, m.db != null ? { $db: m.db } : null, m.fields);
        e[f++] = Xn, f += Y.encodeUTF8Into(e, l, f), e[f++] = 0, s.add(p), o = Ri(p, f, null, c, !1, !0), f += 4;
      } else if (d === "BSONRegExp")
        f = Lk(e, l, u, f);
      else if (d === "Int32")
        f = Hk(e, l, u, f);
      else if (d === "MinKey" || d === "MaxKey")
        f = Mk(e, l, u, f);
      else if (typeof u._bsontype < "u")
        throw new J(`Unrecognized or invalid _bsontype: ${String(u._bsontype)}`);
    } else h === "function" && n && (f = jk(e, l, u, f));
  }
  return f;
}
function Yk(e) {
  return e != null && typeof e == "object" && "_bsontype" in e && typeof e._bsontype == "string";
}
const Kk = {
  $oid: Ua,
  $binary: vt,
  $uuid: vt,
  $symbol: En,
  $numberInt: ma,
  $numberDecimal: Gt,
  $numberDouble: br,
  $numberLong: ve,
  $minKey: Sn,
  $maxKey: kn,
  $regex: Br,
  $regularExpression: Br,
  $timestamp: xn
};
function gu(e, r = {}) {
  if (typeof e == "number") {
    const a = e <= yi && e >= _i, n = e <= Zl && e >= ql;
    if (r.relaxed || r.legacy)
      return e;
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (a)
        return new ma(e);
      if (n)
        return r.useBigInt64 ? BigInt(e) : ve.fromNumber(e);
    }
    return new br(e);
  }
  if (e == null || typeof e != "object")
    return e;
  if (e.$undefined)
    return null;
  const t = Object.keys(e).filter((a) => a.startsWith("$") && e[a] != null);
  for (let a = 0; a < t.length; a++) {
    const n = Kk[t[a]];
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
        throw new r0(`Unrecognized type for EJSON date: ${typeof a}`);
    else if (typeof a == "string")
      n.setTime(Date.parse(a));
    else if (ve.isLong(a))
      n.setTime(a.toNumber());
    else if (typeof a == "number" && r.relaxed)
      n.setTime(a);
    else if (typeof a == "bigint")
      n.setTime(Number(a));
    else
      throw new r0(`Unrecognized type for EJSON date: ${typeof a}`);
    return n;
  }
  if (e.$code != null) {
    const a = Object.assign({}, e);
    return e.$scope && (a.$scope = gu(e.$scope)), pa.fromExtendedJSON(e);
  }
  if (hu(e) || e.$dbPointer) {
    const a = e.$ref ? e : e.$dbPointer;
    if (a instanceof Qr)
      return a;
    const n = Object.keys(a).filter((s) => s.startsWith("$"));
    let i = !0;
    if (n.forEach((s) => {
      ["$ref", "$id", "$db"].indexOf(s) === -1 && (i = !1);
    }), i)
      return Qr.fromExtendedJSON(a);
  }
  return e;
}
function Jk(e, r) {
  return e.map((t, a) => {
    r.seenObjects.push({ propertyName: `index ${a}`, obj: null });
    try {
      return Gr(t, r);
    } finally {
      r.seenObjects.pop();
    }
  });
}
function Pf(e) {
  const r = e.toISOString();
  return e.getUTCMilliseconds() !== 0 ? r : r.slice(0, -5) + "Z";
}
function Gr(e, r) {
  if (e instanceof Map || us(e)) {
    const t = /* @__PURE__ */ Object.create(null);
    for (const [a, n] of e) {
      if (typeof a != "string")
        throw new J("Can only serialize maps with string keys");
      t[a] = n;
    }
    return Gr(t, r);
  }
  if ((typeof e == "object" || typeof e == "function") && e !== null) {
    const t = r.seenObjects.findIndex((a) => a.obj === e);
    if (t !== -1) {
      const a = r.seenObjects.map((l) => l.propertyName), n = a.slice(0, t).map((l) => `${l} -> `).join(""), i = a[t], s = " -> " + a.slice(t + 1, a.length - 1).map((l) => `${l} -> `).join(""), o = a[a.length - 1], f = " ".repeat(n.length + i.length / 2), c = "-".repeat(s.length + (i.length + o.length) / 2 - 1);
      throw new J(`Converting circular structure to EJSON:
    ${n}${i}${s}${o}
    ${f}\\${c}/`);
    }
    r.seenObjects[r.seenObjects.length - 1].obj = e;
  }
  if (Array.isArray(e))
    return Jk(e, r);
  if (e === void 0)
    return r.ignoreUndefined ? void 0 : null;
  if (e instanceof Date || Qi(e)) {
    const t = e.getTime(), a = t > -1 && t < 2534023008e5;
    return r.legacy ? r.relaxed && a ? { $date: e.getTime() } : { $date: Pf(e) } : r.relaxed && a ? { $date: Pf(e) } : { $date: { $numberLong: e.getTime().toString() } };
  }
  if (typeof e == "number" && (!r.relaxed || !isFinite(e))) {
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (e >= _i && e <= yi)
        return { $numberInt: e.toString() };
      if (e >= ql && e <= Zl)
        return { $numberLong: e.toString() };
    }
    return { $numberDouble: Object.is(e, -0) ? "-0.0" : e.toString() };
  }
  if (typeof e == "bigint")
    return r.relaxed ? Number(BigInt.asIntN(64, e)) : { $numberLong: BigInt.asIntN(64, e).toString() };
  if (e instanceof RegExp || qi(e)) {
    let t = e.flags;
    if (t === void 0) {
      const n = e.toString().match(/[gimuy]*$/);
      n && (t = n[0]);
    }
    return new Br(e.source, t).toExtendedJSON(r);
  }
  return e != null && typeof e == "object" ? qk(e, r) : e;
}
const Zk = {
  Binary: (e) => new vt(e.value(), e.sub_type),
  Code: (e) => new pa(e.code, e.scope),
  DBRef: (e) => new Qr(e.collection || e.namespace, e.oid, e.db, e.fields),
  Decimal128: (e) => new Gt(e.bytes),
  Double: (e) => new br(e.value),
  Int32: (e) => new ma(e.value),
  Long: (e) => ve.fromBits(e.low != null ? e.low : e.low_, e.low != null ? e.high : e.high_, e.low != null ? e.unsigned : e.unsigned_),
  MaxKey: () => new kn(),
  MinKey: () => new Sn(),
  ObjectId: (e) => new Ua(e),
  BSONRegExp: (e) => new Br(e.pattern, e.options),
  BSONSymbol: (e) => new En(e.value),
  Timestamp: (e) => xn.fromBits(e.low, e.high)
};
function qk(e, r) {
  if (e == null || typeof e != "object")
    throw new J("not an object instance");
  const t = e._bsontype;
  if (typeof t > "u") {
    const a = {};
    for (const n of Object.keys(e)) {
      r.seenObjects.push({ propertyName: n, obj: null });
      try {
        const i = Gr(e[n], r);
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
    if (e != null && typeof e == "object" && typeof e._bsontype == "string" && e[hs] !== wi)
      throw new ds();
    if (Yk(e)) {
      let a = e;
      if (typeof a.toExtendedJSON != "function") {
        const n = Zk[e._bsontype];
        if (!n)
          throw new J("Unrecognized or invalid _bsontype: " + e._bsontype);
        a = n(a);
      }
      return t === "Code" && a.scope ? a = new pa(a.code, Gr(a.scope, r)) : t === "DBRef" && a.oid && (a = new Qr(Gr(a.collection, r), Gr(a.oid, r), Gr(a.db, r), Gr(a.fields, r))), a.toExtendedJSON(r);
    } else
      throw new J("_bsontype must be a string, but was: " + typeof t);
  }
}
function vu(e, r) {
  const t = {
    useBigInt64: (r == null ? void 0 : r.useBigInt64) ?? !1,
    relaxed: (r == null ? void 0 : r.relaxed) ?? !0,
    legacy: (r == null ? void 0 : r.legacy) ?? !1
  };
  return JSON.parse(e, (a, n) => {
    if (a.indexOf("\0") !== -1)
      throw new J(`BSON Document field names cannot contain null bytes, found: ${JSON.stringify(a)}`);
    return gu(n, t);
  });
}
function wu(e, r, t, a) {
  t != null && typeof t == "object" && (a = t, t = void 0), r != null && typeof r == "object" && !Array.isArray(r) && (a = r, r = void 0);
  const n = Object.assign({ relaxed: !0, legacy: !1 }, a, {
    seenObjects: [{ propertyName: "(root)", obj: null }]
  }), i = Gr(e, n);
  return JSON.stringify(i, r, t);
}
function Qk(e, r) {
  return r = r || {}, JSON.parse(wu(e, r));
}
function eS(e, r) {
  return r = r || {}, vu(JSON.stringify(e), r);
}
const Tn = /* @__PURE__ */ Object.create(null);
Tn.parse = vu;
Tn.stringify = wu;
Tn.serialize = Qk;
Tn.deserialize = eS;
Object.freeze(Tn);
const ft = {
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
function Ls(e, r) {
  try {
    return ye.getNonnegativeInt32LE(e, r);
  } catch (t) {
    throw new jr("BSON size cannot be negative", r, { cause: t });
  }
}
function Ms(e, r) {
  let t = r;
  for (; e[t]; t++)
    ;
  if (t >= e.length - 1)
    throw new jr("Null terminator not found", r);
  return t;
}
function tS(e, r = 0) {
  if (r ?? (r = 0), e.length < 5)
    throw new jr(`Input must be at least 5 bytes, got ${e.length} bytes`, r);
  const t = Ls(e, r);
  if (t > e.length - r)
    throw new jr(`Parsed documentSize (${t} bytes) does not match input length (${e.length} bytes)`, r);
  if (e[r + t - 1] !== 0)
    throw new jr("BSON documents must end in 0x00", r + t);
  const a = [];
  let n = r + 4;
  for (; n <= t + r; ) {
    const i = e[n];
    if (n += 1, i === 0) {
      if (n - r !== t)
        throw new jr("Invalid 0x00 type byte", n);
      break;
    }
    const s = n, o = Ms(e, n) - s;
    n += o + 1;
    let f;
    if (i === ft.double || i === ft.long || i === ft.date || i === ft.timestamp)
      f = 8;
    else if (i === ft.int)
      f = 4;
    else if (i === ft.objectId)
      f = 12;
    else if (i === ft.decimal)
      f = 16;
    else if (i === ft.bool)
      f = 1;
    else if (i === ft.null || i === ft.undefined || i === ft.maxKey || i === ft.minKey)
      f = 0;
    else if (i === ft.regex)
      f = Ms(e, Ms(e, n) + 1) + 1 - n;
    else if (i === ft.object || i === ft.array || i === ft.javascriptWithScope)
      f = Ls(e, n);
    else if (i === ft.string || i === ft.binData || i === ft.dbPointer || i === ft.javascript || i === ft.symbol)
      f = Ls(e, n) + 4, i === ft.binData && (f += 1), i === ft.dbPointer && (f += 12);
    else
      throw new jr(`Invalid 0x${i.toString(16).padStart(2, "0")} type byte`, n);
    if (n + f > r + t - 1)
      throw new jr("value reports length larger than document", n);
    a.push([i, s, o, n, f]), n += f;
  }
  return a;
}
const ki = /* @__PURE__ */ Object.create(null);
ki.parseToElements = tS;
ki.ByteUtils = Y;
ki.NumberUtils = ye;
Object.freeze(ki);
const yu = 1024 * 1024 * 17;
let ca = Y.allocate(yu);
function rS(e) {
  ca.length < e && (ca = Y.allocate(e));
}
function aS(e, r = {}) {
  const t = typeof r.checkKeys == "boolean" ? r.checkKeys : !1, a = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, n = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0, i = typeof r.minInternalBufferSize == "number" ? r.minInternalBufferSize : yu;
  ca.length < i && (ca = Y.allocate(i));
  const s = xu(ca, e, t, 0, a, n, null), o = Y.allocateUnsafe(s);
  return o.set(ca.subarray(0, s), 0), o;
}
function nS(e, r, t = {}) {
  const a = typeof t.checkKeys == "boolean" ? t.checkKeys : !1, n = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, i = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0, s = typeof t.index == "number" ? t.index : 0, o = xu(ca, e, a, 0, n, i, null);
  return r.set(ca.subarray(0, o), s), s + o - 1;
}
function iS(e, r = {}) {
  return mu(Y.toLocalBufferType(e), r);
}
function sS(e, r = {}) {
  r = r || {};
  const t = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, a = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0;
  return Ek(e, t, a);
}
function oS(e, r, t, a, n, i) {
  const s = Object.assign({ allowObjectSmallerThanBufferSize: !0, index: 0 }, i), o = Y.toLocalBufferType(e);
  let f = r;
  for (let c = 0; c < t; c++) {
    const l = ye.getInt32LE(o, f);
    s.index = f, a[n + c] = mu(o, s), f = f + l;
  }
  return f;
}
var gt = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BSONError: J,
  BSONOffsetError: jr,
  BSONRegExp: Br,
  BSONRuntimeError: r0,
  BSONSymbol: En,
  BSONType: Q_,
  BSONValue: lr,
  BSONVersionError: ds,
  Binary: vt,
  ByteUtils: Y,
  Code: pa,
  DBRef: Qr,
  Decimal128: Gt,
  Double: br,
  EJSON: Tn,
  Int32: ma,
  Long: ve,
  MaxKey: kn,
  MinKey: Sn,
  NumberUtils: ye,
  ObjectId: Ua,
  Timestamp: xn,
  UUID: Pt,
  bsonType: _n,
  calculateObjectSize: sS,
  deserialize: iS,
  deserializeStream: oS,
  onDemand: ki,
  serialize: aS,
  serializeWithBufferAndIndex: nS,
  setInternalBufferSize: rS
});
const Ja = 1;
function Za(e) {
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
function qa(e) {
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
class fS {
  constructor(r) {
    he(this, "dataDir");
    he(this, "blueprintPath");
    he(this, "filesPath");
    he(this, "legacyPath");
    he(this, "queuePath");
    he(this, "syncConfigPath");
    he(this, "appSettingsPath");
    he(this, "backupPath");
    this.dataDir = r, this.blueprintPath = be.join(r, "blueprint.bson"), this.filesPath = be.join(r, "files.bson"), this.legacyPath = be.join(r, "filemap-data.bson"), this.queuePath = be.join(r, "sync-queue.bson"), this.syncConfigPath = be.join(r, "sync-config.bson"), this.appSettingsPath = be.join(r, "app-settings.bson"), this.backupPath = be.join(r, "backup.bson");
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
    if (!je(r))
      return {
        filePath: r,
        sizeBytes: 0,
        exists: !1,
        lastModified: null
      };
    const t = await _e.stat(r);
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
    await _e.mkdir(be.dirname(r), { recursive: !0 });
    const a = gt.serialize(t), n = `${r}.tmp`;
    await _e.writeFile(n, a), await _e.rename(n, r);
  }
  async migrateLegacyIfNeeded() {
    if (je(this.legacyPath) && !je(this.blueprintPath) && !je(this.filesPath))
      try {
        const r = await _e.readFile(this.legacyPath);
        if (r.byteLength > 0) {
          const t = gt.deserialize(r), a = Array.isArray(t.locations) ? t.locations.map(Za).filter((i) => i.id) : [], n = Array.isArray(t.files) ? t.files.map(qa).filter((i) => i.id) : [];
          await this.saveBlueprint(a), await this.saveFiles(n);
        }
      } catch (r) {
        console.error("Legacy BSON migration skipped:", r);
      }
  }
  async load() {
    await this.migrateLegacyIfNeeded();
    let r = [];
    if (je(this.blueprintPath)) {
      const a = await _e.readFile(this.blueprintPath);
      if (a.byteLength > 0) {
        const n = gt.deserialize(a);
        Array.isArray(n.locations) && (r = n.locations.map(Za).filter((i) => i.id));
      }
    } else
      await this.saveBlueprint([]);
    let t = [];
    if (je(this.filesPath)) {
      const a = await _e.readFile(this.filesPath);
      if (a.byteLength > 0) {
        const n = gt.deserialize(a);
        Array.isArray(n.files) && (t = n.files.map(qa).filter((i) => i.id));
      }
    } else
      await this.saveFiles([]);
    return {
      version: Ja,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: r,
      files: t
    };
  }
  async saveBlueprint(r) {
    const t = {
      version: Ja,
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
      version: Ja,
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
      version: Ja,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a.locations
    } : {
      version: Ja,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: a.files
    }, i = gt.serialize(n);
    await _e.writeFile(t, i);
  }
  async importFromFile(r, t) {
    const a = await _e.readFile(t), n = gt.deserialize(a);
    if (r === "blueprint") {
      const s = Array.isArray(n.locations) ? n.locations.map(Za).filter((o) => o.id) : [];
      return await this.saveBlueprint(s), { locations: s };
    }
    const i = Array.isArray(n.files) ? n.files.map(qa).filter((s) => s.id) : [];
    return await this.saveFiles(i), { files: i };
  }
  async readRawBson(r) {
    await this.load();
    const t = r === "blueprint" ? this.blueprintPath : this.filesPath;
    return _e.readFile(t);
  }
  async writeRawBson(r, t) {
    const a = gt.deserialize(t);
    if (r === "blueprint") {
      const i = Array.isArray(a.locations) ? a.locations.map(Za).filter((s) => s.id) : [];
      await this.saveBlueprint(i);
      return;
    }
    const n = Array.isArray(a.files) ? a.files.map(qa).filter((i) => i.id) : [];
    await this.saveFiles(n);
  }
  async loadSyncConfig() {
    if (!je(this.syncConfigPath))
      return { role: "standalone", adminIp: "", port: 4747 };
    try {
      const r = await _e.readFile(this.syncConfigPath), t = gt.deserialize(r);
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
    if (!je(this.appSettingsPath))
      return { autoStartOnBoot: !1, runInBackground: !0 };
    try {
      const r = await _e.readFile(this.appSettingsPath), t = gt.deserialize(r);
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
    if (!je(this.backupPath))
      return { destinationPath: "", items: [] };
    try {
      const r = await _e.readFile(this.backupPath);
      if (r.byteLength === 0) return { destinationPath: "", items: [] };
      const t = gt.deserialize(r);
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
    if (!je(this.queuePath)) return [];
    try {
      const r = await _e.readFile(this.queuePath);
      if (r.byteLength === 0) return [];
      const t = gt.deserialize(r);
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
    for (const o of r)
      if (o.type === "upsert_file") {
        const f = qa(o.file), c = n.findIndex((l) => l.id === f.id);
        c >= 0 ? n[c] = f : n.unshift(f), s = !0;
      } else if (o.type === "delete_file")
        n = n.filter((f) => f.id !== o.fileId), s = !0;
      else if (o.type === "replace_files")
        n = o.files.map(qa).filter((f) => f.id), s = !0;
      else if (o.type === "upsert_location") {
        const f = Za(o.location), c = a.findIndex((l) => l.id === f.id);
        c >= 0 ? a[c] = f : a.push(f), i = !0;
      } else if (o.type === "delete_location")
        a = a.filter((f) => f.id !== o.locationId), i = !0;
      else if (o.type === "replace_blueprint")
        a = o.locations.map(Za).filter((f) => f.id), i = !0;
      else if (o.type === "replace_backup" && o.backup) {
        const f = await this.loadBackupData(), c = f.destinationPath || o.backup.destinationPath || "", l = new Map(f.items.map((d) => [d.id, d])), h = (Array.isArray(o.backup.items) ? o.backup.items : []).map((d) => {
          const m = l.get(d.id);
          return m && m.backedUp && !d.backedUp ? m : d;
        });
        await this.saveBackupData({
          destinationPath: c,
          items: h
        });
      }
    return i && await this.saveBlueprint(a), s && await this.saveFiles(n), {
      version: Ja,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a,
      files: n
    };
  }
}
const Us = {
  room: "Room",
  cabinet: "Cupboard / Cabinet",
  shelf: "Shelf / Rack",
  drawer: "Drawer",
  box: "Box / Carton",
  desk: "Desk / Table"
};
function Oa(e, r) {
  return e.localeCompare(r, void 0, { sensitivity: "base", numeric: !0 });
}
function Rf(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
function cS(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e) {
    if (!t.parentId) continue;
    const a = r.get(t.parentId) ?? [];
    a.push(t), r.set(t.parentId, a);
  }
  for (const t of r.values())
    t.sort((a, n) => Oa(a.name, n.name));
  return r;
}
function lS(e, r) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const n = a.locationId ?? "__unassigned__", i = t.get(n) ?? [];
    i.push(a), t.set(n, i);
  }
  for (const a of t.values())
    a.sort((n, i) => {
      if (r === "fileCode") {
        const o = Oa(n.fileCode || "", i.fileCode || "");
        if (o !== 0) return o;
      }
      const s = Oa(n.title || "", i.title || "");
      return s !== 0 ? s : Oa(n.fileCode || "", i.fileCode || "");
    });
  return t;
}
function uS(e, r) {
  if (!e) return null;
  const t = new Map(r.map((i) => [i.id, i])), a = /* @__PURE__ */ new Set();
  let n = t.get(e);
  for (; n && !a.has(n.id); ) {
    if (a.add(n.id), !n.parentId || !t.has(n.parentId))
      return n.id;
    n = t.get(n.parentId);
  }
  return null;
}
function _u(e, r, t) {
  const a = new Map(e.map((v) => [v.id, v])), n = new Set(a.keys()), i = cS(e), s = lS(r, t.sortBy), o = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), f = (v, y) => {
    const g = [];
    let b = 0, _ = 0;
    const k = /* @__PURE__ */ new Set(), S = (R, T, B) => {
      if (k.has(R.id)) return;
      k.add(R.id);
      const P = s.get(R.id) ?? [];
      B || (_ += 1), (P.length > 0 || t.includeEmpty) && g.push({
        location: R,
        relativePath: T,
        isRoomDirect: B,
        files: P
      }), b += P.length;
      const D = i.get(R.id) ?? [];
      for (const W of D) {
        const se = T ? `${T} › ${W.name}` : W.name;
        S(W, se, !1);
      }
    };
    return y ? S(v, "", !0) : S(v, v.name, !1), { blocks: g, totalFiles: b, subLocationCount: _ };
  };
  let c = "Office File Directory", l = "All Rooms & Cupboards (Alphabetical Order)", u = "all-rooms";
  const h = [];
  let d = [];
  if (t.scope === "location" && t.locationId && a.has(t.locationId)) {
    const v = a.get(t.locationId), y = uS(v.id, e), g = y ? a.get(y) : void 0, b = (g == null ? void 0 : g.name) ?? v.name, _ = (g == null ? void 0 : g.id) === v.id, k = [], S = /* @__PURE__ */ new Set();
    let R = v;
    for (; R && !S.has(R.id); )
      S.add(R.id), k.unshift(R), R = R.parentId ? a.get(R.parentId) : void 0;
    const T = k.map((P) => P.name).join(" › "), B = f(v, _);
    h.push({
      room: g ?? v,
      blocks: B.blocks,
      totalFiles: B.totalFiles,
      subLocationCount: B.subLocationCount
    }), c = _ ? `${b} — File Directory` : `${T}`, l = _ ? `Room Directory (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})` : `Scoped Export: ${T} (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`, u = Rf(k.map((P) => P.name).join("-")) || "location";
  } else if (t.scope === "room" && t.roomId && a.has(t.roomId)) {
    const v = a.get(t.roomId), y = f(v, !0);
    h.push({
      room: v,
      blocks: y.blocks,
      totalFiles: y.totalFiles,
      subLocationCount: y.subLocationCount
    }), c = `${v.name} — File Directory`, l = `Room & Cupboards (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`, u = Rf(v.name) || "room";
  } else {
    const v = e.filter((y) => !y.parentId || !n.has(y.parentId)).sort((y, g) => Oa(y.name, g.name));
    for (const y of v) {
      const g = f(y, !0);
      (g.totalFiles > 0 || t.includeEmpty) && h.push({
        room: y,
        blocks: g.blocks,
        totalFiles: g.totalFiles,
        subLocationCount: g.subLocationCount
      });
    }
    if (t.includeUnassigned) {
      const y = [];
      for (const g of r)
        (!g.locationId || !n.has(g.locationId)) && y.push(g);
      y.sort((g, b) => {
        if (t.sortBy === "fileCode") {
          const _ = Oa(g.fileCode || "", b.fileCode || "");
          if (_ !== 0) return _;
        }
        return Oa(g.title || "", b.title || "");
      }), d = y;
    }
    l = `All Rooms & Cupboards (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`;
  }
  const m = h.length, p = h.reduce((v, y) => v + y.subLocationCount, 0), x = h.reduce((v, y) => v + y.totalFiles, 0) + d.length;
  return {
    title: c,
    subtitle: l,
    suggestedFileName: `filemap-${u}-${o}.pdf`,
    sections: h,
    unassignedFiles: d,
    totalRooms: m,
    totalLocations: p,
    totalFiles: x
  };
}
function Me(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Lf(e) {
  const r = (e || "").trim();
  if (!r) return "#";
  const t = r[0].toUpperCase();
  return /^[A-Z]$/.test(t) ? t : "#";
}
function Mf(e) {
  return e.status === "checked_out" ? `<span class="stamp stamp-out">OUT</span>${e.checkedOutTo ? `<div class="out-who">${Me(e.checkedOutTo)}</div>` : ""}` : e.status === "archived" ? '<span class="stamp stamp-arch">ARCH</span>' : '<span class="stamp stamp-in">IN</span>';
}
function Dn(e, r, t = !1, a = "") {
  if (e.length === 0)
    return '<div class="empty-note">No files stored in this location.</div>';
  const n = r.groupByLetter !== !1 && r.sortBy === "title";
  let i = "";
  if (n) {
    const s = /* @__PURE__ */ new Map();
    for (const f of e) {
      const c = Lf(f.title);
      s.set(c, (s.get(c) ?? 0) + 1);
    }
    let o = "";
    e.forEach((f, c) => {
      const l = Lf(f.title);
      if (l !== o) {
        o = l;
        const h = s.get(l) ?? 0;
        i += `
          <tr class="letter-row">
            <td colspan="${t ? 5 : 4}">
              <span class="letter-badge">${Me(l)}</span>
              <span class="letter-meta">${h} ${h === 1 ? "file" : "files"}</span>
            </td>
          </tr>`;
      }
      const u = [
        f.category && f.category !== "General" ? f.category : "",
        f.positionDetail
      ].filter(Boolean).join(" • ");
      i += `
        <tr>
          <td class="col-num">${c + 1}</td>
          <td class="col-title">
            <div class="file-title">${Me(f.title || "Untitled File")}</div>
            ${!t && u ? `<div class="file-sub">${Me(u)}</div>` : ""}
          </td>
          <td class="col-code">${Me(f.fileCode || "—")}</td>
          ${t ? `<td class="col-pos">${Me([a, u].filter(Boolean).join(" — ") || "—")}</td>` : ""}
          <td class="col-status">${Mf(f)}</td>
        </tr>`;
    });
  } else
    e.forEach((s, o) => {
      const f = [
        s.category && s.category !== "General" ? s.category : "",
        s.positionDetail
      ].filter(Boolean).join(" • ");
      i += `
        <tr>
          <td class="col-num">${o + 1}</td>
          <td class="col-title">
            <div class="file-title">${Me(s.title || "Untitled File")}</div>
            ${!t && f ? `<div class="file-sub">${Me(f)}</div>` : ""}
          </td>
          <td class="col-code">${Me(s.fileCode || "—")}</td>
          ${t ? `<td class="col-pos">${Me([a, f].filter(Boolean).join(" — ") || "—")}</td>` : ""}
          <td class="col-status">${Mf(s)}</td>
        </tr>`;
    });
  return `
    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th class="col-title">File Name</th>
          <th class="col-code">File No.</th>
          ${t ? '<th class="col-pos">Shelf / Position</th>' : ""}
          <th class="col-status">Status</th>
        </tr>
      </thead>
      <tbody>${i}</tbody>
    </table>`;
}
function Qa(e) {
  const { eyebrow: r, mainTitle: t, code: a, notes: n, totalFiles: i, sortLabel: s, printedDate: o, sectionCount: f } = e;
  return `
    <div class="door-placard">
      <div class="placard-main">
        <div class="placard-left">
          <div class="placard-eyebrow">${Me(r)}</div>
          <div class="placard-title-row">
            <h1>${Me(t)}</h1>
            ${a ? `<span class="placard-code">${Me(a)}</span>` : ""}
          </div>
          ${n ? `<div class="placard-notes">${Me(n)}</div>` : ""}
        </div>
        <div class="placard-count-box">
          <div class="count-num">${i}</div>
          <div class="count-lbl">${i === 1 ? "FILE" : "FILES"}</div>
        </div>
      </div>
      <div class="placard-meta">
        <span>Sorted: <strong>${Me(s)}</strong></span>
        ${typeof f == "number" && f > 1 ? `<span>Sections: <strong>${f}</strong></span>` : ""}
        <span>Printed: <strong>${Me(o)}</strong></span>
      </div>
    </div>`;
}
function hS(e) {
  const r = [], t = /* @__PURE__ */ new Map();
  for (const a of e) {
    if (a.isRoomDirect) {
      r.push({
        topName: "__room_direct__",
        topBlock: a,
        blocks: [a],
        totalFiles: a.files.length
      });
      continue;
    }
    const n = a.relativePath.split(" › ")[0] || a.location.name, i = t.get(n);
    i !== void 0 ? (r[i].blocks.push(a), r[i].totalFiles += a.files.length) : (t.set(n, r.length), r.push({
      topName: n,
      topBlock: a.relativePath === n ? a : null,
      blocks: [a],
      totalFiles: a.files.length
    }));
  }
  return r;
}
function dS(e, r) {
  var o, f;
  const t = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric"
  }), a = r.sortBy === "fileCode" ? "File No. (A–Z)" : "File Name (A–Z)", n = r.scope === "location", i = !!r.pageBreakPerCupboard && !n;
  let s = "";
  if (n && e.sections.length === 1) {
    const c = e.sections[0], l = c.room.code ? `${c.room.name.toUpperCase()}  •  ${c.room.code.toUpperCase()}` : c.room.name.toUpperCase(), u = c.blocks[0], h = e.title.includes(" › ") ? e.title.split(" › ").slice(1).join(" › ") : e.title.replace(/ — File Directory$/, ""), d = Qa({
      eyebrow: l,
      mainTitle: h,
      code: (u == null ? void 0 : u.location.code) || void 0,
      notes: (u == null ? void 0 : u.location.notes) || void 0,
      totalFiles: c.totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: c.blocks.length
    }), m = c.blocks.length === 0 ? '<div class="empty-page">No files stored in this cupboard / place yet.</div>' : c.blocks.map((p, x) => {
      const v = c.blocks.length > 1 || x > 0, y = Us[p.location.type] ?? p.location.type, g = p.location.code ? `<span class="shelf-code">${Me(p.location.code)}</span>` : "";
      return `
                <div class="shelf-block">
                  ${v ? `<div class="shelf-header">
                           <div class="shelf-header-left">
                             <span class="shelf-name">${Me(p.relativePath)}</span>
                             ${g}
                             <span class="shelf-type">${Me(y)}</span>
                           </div>
                           <span class="shelf-count">${p.files.length} ${p.files.length === 1 ? "FILE" : "FILES"}</span>
                         </div>` : ""}
                  ${Dn(p.files, r, !1)}
                </div>`;
    }).join("");
    s = `<section class="sheet">${d}${m}</section>`;
  } else if (i) {
    let c = 0;
    for (const l of e.sections) {
      const u = l.room.code ? `${l.room.name.toUpperCase()}  •  ${l.room.code.toUpperCase()}` : l.room.name.toUpperCase(), h = hS(l.blocks);
      if (h.length === 0) {
        const d = c > 0 ? " page-break" : "";
        c += 1, s += `
          <section class="sheet${d}">
            ${Qa({
          eyebrow: "FILEMAP ROOM DIRECTORY",
          mainTitle: l.room.name,
          code: l.room.code || void 0,
          notes: l.room.notes || void 0,
          totalFiles: 0,
          sortLabel: a,
          printedDate: t
        })}
            <div class="empty-page">No files stored in this room.</div>
          </section>`;
        continue;
      }
      for (const d of h) {
        const m = c > 0 ? " page-break" : "";
        c += 1;
        const x = d.topName === "__room_direct__" ? `${l.room.name} (General)` : d.topName, v = Qa({
          eyebrow: u,
          mainTitle: x,
          code: ((o = d.topBlock) == null ? void 0 : o.location.code) || void 0,
          notes: ((f = d.topBlock) == null ? void 0 : f.location.notes) || l.room.notes || void 0,
          totalFiles: d.totalFiles,
          sortLabel: a,
          printedDate: t,
          sectionCount: d.blocks.length
        }), y = d.blocks.map((g) => {
          const b = d.blocks.length > 1, _ = Us[g.location.type] ?? g.location.type, k = g.location.code ? `<span class="shelf-code">${Me(g.location.code)}</span>` : "", S = g.relativePath.includes(" › ") ? g.relativePath.split(" › ").slice(1).join(" › ") : g.relativePath;
          return `
              <div class="shelf-block">
                ${b ? `<div class="shelf-header">
                         <div class="shelf-header-left">
                           <span class="shelf-name">${Me(S)}</span>
                           ${k}
                           <span class="shelf-type">${Me(_)}</span>
                         </div>
                         <span class="shelf-count">${g.files.length} ${g.files.length === 1 ? "FILE" : "FILES"}</span>
                       </div>` : ""}
                ${Dn(g.files, r, !1)}
              </div>`;
        }).join("");
        s += `<section class="sheet${m}">${v}${y}</section>`;
      }
    }
    if (e.unassignedFiles.length > 0) {
      const l = c > 0 ? " page-break" : "";
      s += `
        <section class="sheet${l}">
          ${Qa({
        eyebrow: "FILEMAP  •  NOT YET PLACED",
        mainTitle: "Unassigned Files",
        totalFiles: e.unassignedFiles.length,
        sortLabel: a,
        printedDate: t
      })}
          <div class="shelf-block">
            ${Dn(e.unassignedFiles, r, !1)}
          </div>
        </section>`;
    }
  } else {
    const c = r.scope === "room" && e.sections.length === 1 ? Qa({
      eyebrow: "FILEMAP ROOM DIRECTORY",
      mainTitle: e.sections[0].room.name,
      code: e.sections[0].room.code || void 0,
      notes: e.sections[0].room.notes || void 0,
      totalFiles: e.sections[0].totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: e.sections[0].blocks.length
    }) : Qa({
      eyebrow: "FILEMAP  •  OFFICE MASTER FILE INDEX",
      mainTitle: "All Rooms & Cupboards",
      totalFiles: e.totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: e.totalRooms
    }), l = e.sections.map((h, d) => {
      const m = r.pageBreakPerRoom && d > 0 ? " page-break" : "", p = h.room.code ? `<span class="room-code">${Me(h.room.code)}</span>` : "", x = !(r.scope === "room" && e.sections.length === 1), v = h.blocks.length === 0 ? '<div class="empty-note">No files stored in this room.</div>' : h.blocks.map((y) => {
        const g = y.isRoomDirect ? `Directly in ${h.room.name}` : y.relativePath, b = Us[y.location.type] ?? y.location.type, _ = y.location.code ? `<span class="shelf-code">${Me(y.location.code)}</span>` : "";
        return `
                    <div class="shelf-block">
                      <div class="shelf-header">
                        <div class="shelf-header-left">
                          <span class="shelf-name">${Me(g)}</span>
                          ${_}
                          <span class="shelf-type">${Me(b)}</span>
                        </div>
                        <span class="shelf-count">${y.files.length} ${y.files.length === 1 ? "FILE" : "FILES"}</span>
                      </div>
                      ${Dn(y.files, r, !1)}
                    </div>`;
      }).join("");
      return `
          <section class="room-section${m}">
            ${x ? `<div class="room-banner">
                     <div class="room-banner-left">
                       <h2>${Me(h.room.name)} ${p}</h2>
                       ${h.room.notes ? `<div class="room-notes">${Me(h.room.notes)}</div>` : ""}
                     </div>
                     <span class="room-count">${h.totalFiles} ${h.totalFiles === 1 ? "FILE" : "FILES"}</span>
                   </div>` : ""}
            ${v}
          </section>`;
    }).join(""), u = e.unassignedFiles.length > 0 ? `
          <section class="room-section${r.pageBreakPerRoom && e.sections.length > 0 ? " page-break" : ""}">
            <div class="room-banner room-banner-muted">
              <div class="room-banner-left">
                <h2>Unassigned Files (Not Placed)</h2>
              </div>
              <span class="room-count">${e.unassignedFiles.length} ${e.unassignedFiles.length === 1 ? "FILE" : "FILES"}</span>
            </div>
            <div class="shelf-block">
              ${Dn(e.unassignedFiles, r, !1)}
            </div>
          </section>` : "";
    s = `${c}${l}${u}`;
  }
  return s.trim() || (s = '<div class="empty-page">No files match the selected export filter.</div>'), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${Me(e.title)}</title>
  <style>
    @page {
      size: A4;
      margin: 10mm 10mm 14mm 10mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 9.5pt;
      line-height: 1.3;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* High-contrast printable Door Placard header (ideal for pasting on cupboards) */
    .door-placard {
      border: 2pt solid #0f172a;
      border-radius: 6px;
      margin-bottom: 12px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }
    .placard-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 12px 14px;
      background: #ffffff;
    }
    .placard-left {
      min-width: 0;
      flex: 1;
    }
    .placard-eyebrow {
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .placard-title-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .placard-title-row h1 {
      margin: 0;
      font-size: 19pt;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }
    .placard-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 10pt;
      font-weight: 800;
      color: #0f172a;
      border: 1.5pt solid #0f172a;
      border-radius: 4px;
      padding: 2px 8px;
      background: #f1f5f9;
      white-space: nowrap;
    }
    .placard-notes {
      margin-top: 4px;
      font-size: 8.5pt;
      color: #334155;
    }
    .placard-count-box {
      border: 1.5pt solid #0f172a;
      border-radius: 6px;
      padding: 6px 14px;
      text-align: center;
      background: #f8fafc;
      flex-shrink: 0;
      min-width: 68px;
    }
    .count-num {
      font-size: 18pt;
      font-weight: 900;
      line-height: 1;
      color: #0f172a;
    }
    .count-lbl {
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      margin-top: 2px;
    }
    .placard-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      border-top: 1pt solid #0f172a;
      background: #f1f5f9;
      padding: 5px 14px;
      font-size: 8pt;
      color: #1e293b;
    }

    /* Room Banner (when multiple rooms on one sheet) */
    .room-section {
      margin-bottom: 14px;
    }
    .room-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      background: #0f172a;
      color: #ffffff;
      border-radius: 4px;
      padding: 7px 12px;
      margin-bottom: 8px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .room-banner-muted {
      background: #475569;
    }
    .room-banner h2 {
      margin: 0;
      font-size: 12pt;
      font-weight: 800;
      letter-spacing: 0.01em;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .room-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      color: #0f172a;
      background: #ffffff;
      border-radius: 3px;
      padding: 1px 6px;
    }
    .room-notes {
      font-size: 8pt;
      color: #e2e8f0;
      margin-top: 2px;
    }
    .room-count {
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      border: 1pt solid #ffffff;
      border-radius: 4px;
      padding: 2px 8px;
      white-space: nowrap;
    }

    /* Shelf / Cupboard Section */
    .shelf-block {
      margin-bottom: 10px;
      border: 1pt solid #64748b;
      border-radius: 4px;
      overflow: hidden;
    }
    .shelf-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: #e2e8f0;
      border-bottom: 1pt solid #64748b;
      padding: 5px 10px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .shelf-header-left {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .shelf-name {
      font-size: 10pt;
      font-weight: 800;
      color: #0f172a;
    }
    .shelf-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 7.5pt;
      font-weight: 700;
      color: #0f172a;
      background: #ffffff;
      border: 1px solid #475569;
      border-radius: 3px;
      padding: 0 5px;
    }
    .shelf-type {
      font-size: 7pt;
      font-weight: 700;
      color: #334155;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .shelf-count {
      font-size: 7.5pt;
      font-weight: 800;
      color: #0f172a;
      white-space: nowrap;
    }

    /* Crisp Grid Table for B&W & Color Printing */
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead {
      display: table-header-group;
    }
    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    th {
      text-align: left;
      font-size: 7.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      background: #f1f5f9;
      border-bottom: 1.2pt solid #334155;
      border-right: 0.6pt solid #94a3b8;
      padding: 5px 8px;
    }
    th:last-child { border-right: none; }
    td {
      font-size: 9pt;
      padding: 5px 8px;
      border-bottom: 0.7pt solid #94a3b8;
      border-right: 0.6pt solid #cbd5e1;
      vertical-align: middle;
    }
    td:last-child { border-right: none; }
    tbody tr:last-child td {
      border-bottom: none;
    }

    /* Bold A–Z Letter Index Rows */
    tr.letter-row {
      break-after: avoid;
      page-break-after: avoid;
    }
    tr.letter-row td {
      background: #f8fafc;
      border-top: 1pt solid #334155;
      border-bottom: 1pt solid #475569;
      border-right: none;
      padding: 3.5px 8px;
    }
    .letter-badge {
      display: inline-block;
      min-width: 20px;
      text-align: center;
      font-size: 9.5pt;
      font-weight: 900;
      color: #ffffff;
      background: #0f172a;
      border-radius: 3px;
      padding: 1px 6px;
      margin-right: 6px;
    }
    .letter-meta {
      font-size: 7.5pt;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .col-num {
      width: 34px;
      text-align: center;
      font-weight: 700;
      color: #334155;
    }
    .col-title { width: auto; }
    .col-code {
      width: 112px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 8.8pt;
      font-weight: 800;
      color: #0f172a;
      white-space: nowrap;
    }
    .col-pos { width: 135px; font-size: 8.2pt; color: #334155; }
    .col-status { width: 78px; text-align: center; }

    .file-title {
      font-weight: 700;
      color: #0f172a;
    }
    .file-sub {
      font-size: 7.6pt;
      color: #475569;
      margin-top: 1px;
    }

    /* Printer-friendly outlined Status Stamps */
    .stamp {
      display: inline-block;
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      padding: 1px 6px;
      border-radius: 3px;
      border: 1pt solid #0f172a;
    }
    .stamp-in { color: #065f46; border-color: #065f46; background: #ecfdf5; }
    .stamp-out { color: #92400e; border-color: #92400e; background: #fffbeb; }
    .stamp-arch { color: #475569; border-color: #64748b; background: #f1f5f9; }
    .out-who {
      font-size: 6.8pt;
      color: #78350f;
      margin-top: 1px;
      word-break: break-word;
    }

    .empty-note {
      font-size: 8.5pt;
      color: #475569;
      font-style: italic;
      padding: 10px 12px;
    }
    .empty-page {
      text-align: center;
      color: #475569;
      border: 1pt dashed #64748b;
      border-radius: 6px;
      padding: 32px 16px;
      font-size: 9.5pt;
    }
  </style>
</head>
<body>
  ${s}
</body>
</html>`;
}
async function pS(e, r, t, a) {
  const n = _u(e, r, t), i = dS(n, t), s = or.getPath("temp") || i0.tmpdir(), o = be.join(
    s,
    `filemap-pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );
  let f = null;
  try {
    await _e.writeFile(o, i, "utf8"), f = new jt({
      show: !1,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: !0,
        contextIsolation: !0,
        javascript: !1,
        partition: "filemap-pdf-temp"
      }
    }), await f.loadFile(o);
    const c = Me(n.title), l = Me(
      (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    ), u = await f.webContents.printToPDF({
      printBackground: !0,
      pageSize: "A4",
      displayHeaderFooter: !0,
      headerTemplate: "<div></div>",
      footerTemplate: `
        <div style="width:100%;font-size:7.5px;color:#334155;padding:0 10mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #cbd5e1;padding-top:3px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
          <span><strong>${c}</strong></span>
          <span>Printed ${l}</span>
          <span>Page <strong><span class="pageNumber"></span></strong> of <strong><span class="totalPages"></span></strong></span>
        </div>`
    });
    return await _e.writeFile(a, u), { fileCount: n.totalFiles };
  } finally {
    f && !f.isDestroyed() && f.destroy(), await _e.unlink(o).catch(() => {
    });
  }
}
function mS(e) {
  switch (e) {
    case 1:
      return { cols: 1, rows: 1, basePt: 290, titlePt: 34, subPt: 18 };
    case 2:
      return { cols: 1, rows: 2, basePt: 168, titlePt: 24, subPt: 13 };
    case 4:
      return { cols: 2, rows: 2, basePt: 120, titlePt: 17, subPt: 10.5 };
    case 8:
      return { cols: 2, rows: 4, basePt: 68, titlePt: 12.5, subPt: 8.5 };
    case 12:
      return { cols: 3, rows: 4, basePt: 54, titlePt: 10.5, subPt: 7.5 };
  }
}
function xS(e, r) {
  const t = Math.max(1, e.trim().length);
  return t === 1 ? r : t === 2 ? Math.round(r * 0.86) : t === 3 ? Math.round(r * 0.72) : t <= 5 ? Math.round(r * 0.56) : t <= 8 ? Math.round(r * 0.42) : t <= 12 ? Math.round(r * 0.31) : Math.max(16, Math.round(r * 0.24));
}
function gS(e) {
  const r = mS(e.perPage), t = r.cols * r.rows, a = [];
  for (let i = 0; i < e.labels.length; i += t)
    a.push(e.labels.slice(i, i + t));
  const n = a.map((i, s) => {
    const o = [];
    for (let c = 0; c < t; c += 1) {
      const l = i[c];
      if (!l) {
        o.push('<div class="label-slot label-empty"></div>');
        continue;
      }
      const u = (l.mainText || "").trim() || "—", h = xS(u, r.basePt), d = !!(l.title || l.subtitle);
      o.push(`
          <div class="label-slot${e.showCutLines ? " with-cut" : ""}">
            <div class="label-card">
              <div class="label-main">
                <span class="label-letter" style="font-size:${h}pt;">${Me(u)}</span>
              </div>
              ${d ? `<div class="label-footer">
                       ${l.title ? `<div class="label-title" style="font-size:${r.titlePt}pt;">${Me(l.title)}</div>` : ""}
                       ${l.subtitle ? `<div class="label-sub" style="font-size:${r.subPt}pt;">${Me(l.subtitle)}</div>` : ""}
                     </div>` : ""}
            </div>
          </div>`);
    }
    return `<div class="label-page${s > 0 ? " page-break" : ""}" style="grid-template-columns:repeat(${r.cols},1fr);grid-template-rows:repeat(${r.rows},1fr);">${o.join("")}</div>`;
  }).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${Me(e.title || "FileMap Labels")}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .label-page {
      width: 210mm;
      height: 297mm;
      padding: 8mm;
      display: grid;
      gap: ${e.showCutLines ? "4mm" : "6mm"};
      overflow: hidden;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
    .label-slot {
      display: flex;
      padding: ${e.showCutLines ? "2.5mm" : "0"};
      min-width: 0;
      min-height: 0;
    }
    .label-slot.with-cut {
      border: 1pt dashed #94a3b8;
      border-radius: 3mm;
    }
    .label-empty {
      border: none;
    }
    .label-card {
      flex: 1;
      display: flex;
      flex-direction: column;
      border: 3pt solid #0f172a;
      border-radius: 4mm;
      background: #ffffff;
      overflow: hidden;
      min-width: 0;
      min-height: 0;
    }
    .label-main {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4mm;
      min-width: 0;
      min-height: 0;
      text-align: center;
    }
    .label-letter {
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.02em;
      color: #0f172a;
      word-break: break-word;
      max-width: 100%;
    }
    .label-footer {
      border-top: 2pt solid #0f172a;
      background: #f1f5f9;
      padding: 3.5mm 5mm;
      text-align: center;
      flex-shrink: 0;
    }
    .label-title {
      font-weight: 800;
      color: #0f172a;
      line-height: 1.15;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .label-sub {
      font-weight: 700;
      color: #334155;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-top: 1mm;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  ${n}
</body>
</html>`;
}
async function vS(e, r) {
  const t = gS(e), a = or.getPath("temp") || i0.tmpdir(), n = be.join(
    a,
    `filemap-labels-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );
  let i = null;
  try {
    await _e.writeFile(n, t, "utf8"), i = new jt({
      show: !1,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: !0,
        contextIsolation: !0,
        javascript: !1,
        partition: "filemap-pdf-temp"
      }
    }), await i.loadFile(n);
    const s = await i.webContents.printToPDF({
      printBackground: !0,
      pageSize: "A4",
      displayHeaderFooter: !1,
      margins: { top: 0, bottom: 0, left: 0, right: 0 }
    });
    return await _e.writeFile(r, s), { labelCount: e.labels.length };
  } finally {
    i && !i.isDestroyed() && i.destroy(), await _e.unlink(n).catch(() => {
    });
  }
}
function Fr(e) {
  return e.split(/[/\\]+/).filter((r) => r && r !== ".").join("/");
}
function Jt(e, r) {
  const t = be.resolve(e);
  if (!r || !r.trim())
    return t;
  const a = r.split(/[/\\]+/).filter((i) => i && i !== ".");
  if (a.some((i) => i === ".."))
    return null;
  const n = be.resolve(t, ...a);
  return n !== t && !n.startsWith(t + be.sep) ? null : n;
}
async function ku(e, r = "") {
  const t = Fr(r), a = Jt(e, t);
  if (!a || !je(a))
    throw new Error("Folder not found.");
  if (!(await _e.stat(a)).isDirectory())
    throw new Error("Selected path is not a folder.");
  const i = await _e.readdir(a, { withFileTypes: !0 }), s = [];
  for (const o of i) {
    if (!o.isDirectory() && !o.isFile()) continue;
    const f = be.join(a, o.name);
    let c = 0, l = null;
    try {
      const u = await _e.stat(f);
      c = o.isDirectory() ? 0 : u.size, l = u.mtime.toISOString();
    } catch {
    }
    s.push({
      name: o.name,
      relativePath: t ? `${t}/${o.name}` : o.name,
      kind: o.isDirectory() ? "folder" : "file",
      sizeBytes: c,
      modifiedAt: l
    });
  }
  return s.sort((o, f) => o.kind !== f.kind ? o.kind === "folder" ? -1 : 1 : o.name.localeCompare(f.name, void 0, { sensitivity: "base", numeric: !0 })), { entries: s, subPath: t };
}
function wS(e) {
  if (e && typeof e == "object") {
    const r = e;
    if (typeof r.code == "string") return r.code;
    if (r.cause && typeof r.cause.code == "string") return r.cause.code;
  }
  return "";
}
function qt(e) {
  return e instanceof Error ? e.message : String(e ?? "Unknown error");
}
function yS(e) {
  const r = wS(e);
  if ([
    "EBUSY",
    "EAGAIN",
    "EMFILE",
    "ENFILE",
    "ECONNRESET",
    "ETIMEDOUT",
    "EPIPE",
    "ECONNABORTED",
    "ECONNREFUSED",
    "UND_ERR_SOCKET",
    "UND_ERR_CONNECT_TIMEOUT",
    "UND_ERR_HEADERS_TIMEOUT",
    "UND_ERR_BODY_TIMEOUT",
    "ABORT_ERR"
  ].includes(r))
    return !0;
  const t = qt(e).toLowerCase();
  return t.includes("fetch failed") || t.includes("socket hang up") || t.includes("timeout") || t.includes("timed out") || t.includes("terminated") || t.includes("econnreset") || t.includes("ebusy") || t.includes("http 500") || t.includes("http 502") || t.includes("http 503") || t.includes("http 504");
}
function _S(e) {
  return new Promise((r) => setTimeout(r, e));
}
function Fa() {
  return new Promise((e) => setImmediate(e));
}
function it(e, r, t = 14) {
  const a = e.filter((o) => o.name !== r.name), n = [r, ...a];
  if (n.length <= t) return n;
  const i = n.filter((o) => o.status === "active"), s = n.filter((o) => o.status !== "active").slice(0, Math.max(0, t - i.length));
  return [...i, ...s];
}
async function sn(e, r = 3) {
  let t = 0;
  for (; ; )
    try {
      return await e();
    } catch (a) {
      if (t += 1, t >= r || !yS(a))
        throw a;
      await _S(t === 1 ? 300 : t === 2 ? 900 : 2e3);
    }
}
function on(e, r, t) {
  if (t.length === 0) return null;
  const a = t[0];
  return `${r}/${e} completed, ${t.length} failed (first: ${a.name} — ${a.error})`;
}
async function Yn(e, r, t) {
  try {
    const a = await _e.stat(e);
    return a.isFile() ? a.size === r && Math.abs(a.mtimeMs - t) < 2e3 : !1;
  } catch {
    return !1;
  }
}
async function a0(e, r, t) {
  const a = [], n = [], i = [];
  let s = 0, o = 0, f = 0;
  const c = Fr(r), l = async (u, h) => {
    f += 1, f % 50 === 0 && await Fa();
    let d;
    try {
      d = await _e.lstat(u);
    } catch (p) {
      i.push({ path: h || u, error: qt(p) });
      return;
    }
    if (d.isSymbolicLink())
      return;
    if (d.isFile()) {
      a.push({
        fullPath: u,
        relativePath: h,
        sizeBytes: d.size,
        mtimeMs: d.mtimeMs
      }), s += d.size;
      const p = Date.now();
      t && (a.length === 1 || p - o >= 100) && (o = p, t(a.length, h));
      return;
    }
    if (!d.isDirectory()) return;
    let m;
    try {
      m = await _e.readdir(u, { withFileTypes: !0 });
    } catch (p) {
      i.push({ path: h || u, error: qt(p) });
      return;
    }
    if (m.length === 0) {
      h && n.push(h);
      return;
    }
    for (const p of m) {
      if (p.isSymbolicLink()) continue;
      const x = be.join(u, p.name), v = h ? `${h}/${p.name}` : p.name;
      if (p.isDirectory())
        await l(x, v);
      else if (p.isFile()) {
        f += 1, f % 50 === 0 && await Fa();
        try {
          const y = await _e.lstat(x);
          if (y.isSymbolicLink() || !y.isFile()) continue;
          a.push({
            fullPath: x,
            relativePath: v,
            sizeBytes: y.size,
            mtimeMs: y.mtimeMs
          }), s += y.size;
          const g = Date.now();
          t && (a.length === 1 || g - o >= 100) && (o = g, t(a.length, v));
        } catch (y) {
          i.push({ path: v, error: qt(y) });
        }
      }
    }
  };
  return await l(e, c), { files: a, emptyDirs: n, totalBytes: s, scanErrors: i };
}
async function Uf(e, r, t) {
  await new Promise((a, n) => {
    let i = !1, s = 0;
    const o = Hs(e, { highWaterMark: 64 * 1024 }), f = Ws(r), c = (l) => {
      i || (i = !0, l ? (o.destroy(), f.destroy(), n(l)) : a());
    };
    o.on("data", (l) => {
      s += typeof l == "string" ? Buffer.byteLength(l) : l.length, t && t(s);
    }), o.on("error", c), f.on("error", c), f.on("finish", () => c()), o.pipe(f);
  });
}
let $f = 0;
function ts(e) {
  return $f += 1, `${e}.${process.pid}.${$f}.filemap.part`;
}
async function $s(e) {
  const { srcPath: r, destPath: t, itemId: a, itemName: n, mode: i, onProgress: s } = e;
  s({
    itemId: a,
    itemName: n,
    mode: i,
    doneFiles: 0,
    totalFiles: 0,
    percent: 0,
    phase: "scanning",
    currentFile: "Scanning files...",
    failedFiles: 0,
    skippedFiles: 0,
    bytesDone: 0,
    totalBytes: 0
  });
  const o = await _e.stat(r), f = [];
  if (o.isFile()) {
    const k = be.basename(r);
    let S = 0;
    if (s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: 0,
      totalFiles: 1,
      percent: 0,
      phase: "transferring",
      currentFile: k,
      currentFilePercent: 0,
      currentFileBytesDone: 0,
      currentFileTotalBytes: o.size,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: o.size,
      recentFiles: [
        {
          name: k,
          status: "active",
          percent: 0,
          sizeBytes: o.size,
          bytesDone: 0
        }
      ]
    }), await Yn(t, o.size, o.mtimeMs))
      return s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: k,
        currentFilePercent: 100,
        currentFileBytesDone: o.size,
        currentFileTotalBytes: o.size,
        failedFiles: 0,
        skippedFiles: 1,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: k,
            status: "skipped",
            percent: 100,
            sizeBytes: o.size,
            bytesDone: o.size
          }
        ]
      }), {
        ok: !0,
        totalFiles: 1,
        copiedFiles: 0,
        skippedFiles: 1,
        failedFiles: [],
        errorSummary: null
      };
    try {
      return await _e.mkdir(be.dirname(t), { recursive: !0 }), await sn(async () => {
        const T = ts(t);
        try {
          await Uf(r, T, (P) => {
            const D = Date.now();
            if (D - S < 80 && P < o.size) return;
            S = D;
            const W = o.size > 0 ? Math.min(100, Math.round(P / o.size * 100)) : 100;
            s({
              itemId: a,
              itemName: n,
              mode: i,
              doneFiles: 0,
              totalFiles: 1,
              percent: W,
              phase: "transferring",
              currentFile: k,
              currentFilePercent: W,
              currentFileBytesDone: P,
              currentFileTotalBytes: o.size,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: P,
              totalBytes: o.size,
              recentFiles: [
                {
                  name: k,
                  status: "active",
                  percent: W,
                  sizeBytes: o.size,
                  bytesDone: P
                }
              ]
            });
          });
          const B = new Date(o.mtimeMs);
          await _e.utimes(T, B, B).catch(() => {
          }), await _e.rename(T, t);
        } catch (B) {
          throw await _e.unlink(T).catch(() => {
          }), B;
        }
      }, 2), s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: k,
        currentFilePercent: 100,
        currentFileBytesDone: o.size,
        currentFileTotalBytes: o.size,
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: k,
            status: "done",
            percent: 100,
            sizeBytes: o.size,
            bytesDone: o.size
          }
        ]
      }), {
        ok: !0,
        totalFiles: 1,
        copiedFiles: 1,
        skippedFiles: 0,
        failedFiles: [],
        errorSummary: null
      };
    } catch (T) {
      const B = qt(T);
      return f.push({ name: k, error: B }), s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: k,
        currentFilePercent: 0,
        currentFileBytesDone: 0,
        currentFileTotalBytes: o.size,
        failedFiles: 1,
        skippedFiles: 0,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: k,
            status: "failed",
            percent: 0,
            sizeBytes: o.size,
            bytesDone: 0,
            error: B
          }
        ]
      }), {
        ok: !1,
        totalFiles: 1,
        copiedFiles: 0,
        skippedFiles: 0,
        failedFiles: f,
        errorSummary: B
      };
    }
  }
  const c = await a0(r, "", (k, S) => {
    s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: 0,
      totalFiles: k,
      percent: 0,
      phase: "scanning",
      currentFile: S,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0
    });
  });
  for (const k of c.scanErrors)
    f.push({ name: k.path, error: k.error });
  await _e.mkdir(t, { recursive: !0 });
  const l = /* @__PURE__ */ new Set([be.resolve(t)]);
  for (const k of c.emptyDirs) {
    const S = Jt(t, k);
    S && !l.has(S) && (await _e.mkdir(S, { recursive: !0 }).catch(() => {
    }), l.add(S));
  }
  const u = c.files.length, h = c.totalBytes;
  if (u === 0) {
    const k = on(
      c.scanErrors.length,
      0,
      f
    );
    return s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: 0,
      totalFiles: 0,
      percent: 100,
      phase: "transferring",
      currentFile: "",
      failedFiles: f.length,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0
    }), {
      ok: f.length === 0,
      totalFiles: 0,
      copiedFiles: 0,
      skippedFiles: 0,
      failedFiles: f,
      errorSummary: k
    };
  }
  let d = 0, m = 0, p = 0, x = 0, v = 0, y = [];
  const g = (k, S, R, T = !1) => {
    const B = Date.now();
    if (!T && B - v < 80) return;
    v = B;
    const P = R > 0 ? Math.min(100, Math.round(S / R * 100)) : 100, D = Math.min(100, Math.round(d / u * 100));
    s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: d,
      totalFiles: u,
      percent: D,
      phase: "transferring",
      currentFile: k,
      currentFilePercent: P,
      currentFileBytesDone: S,
      currentFileTotalBytes: R,
      failedFiles: f.length,
      skippedFiles: p,
      bytesDone: x,
      totalBytes: h,
      recentFiles: y
    });
  };
  for (const k of c.files) {
    await Fa();
    const S = Jt(t, k.relativePath);
    if (!S) {
      f.push({ name: k.relativePath, error: "Invalid destination path" }), y = it(y, {
        name: k.relativePath,
        status: "failed",
        percent: 0,
        sizeBytes: k.sizeBytes,
        bytesDone: 0,
        error: "Invalid destination path"
      }), d += 1, x += k.sizeBytes, g(k.relativePath, 0, k.sizeBytes, d === u);
      continue;
    }
    if (await Yn(S, k.sizeBytes, k.mtimeMs)) {
      p += 1, y = it(y, {
        name: k.relativePath,
        status: "skipped",
        percent: 100,
        sizeBytes: k.sizeBytes,
        bytesDone: k.sizeBytes
      }), d += 1, x += k.sizeBytes, g(k.relativePath, k.sizeBytes, k.sizeBytes, d === 1 || d === u);
      continue;
    }
    y = it(y, {
      name: k.relativePath,
      status: "active",
      percent: k.sizeBytes === 0 ? 100 : 0,
      sizeBytes: k.sizeBytes,
      bytesDone: 0
    }), g(k.relativePath, 0, k.sizeBytes, d === 0);
    const T = be.dirname(S);
    try {
      l.has(T) || (await _e.mkdir(T, { recursive: !0 }), l.add(T)), await sn(async () => {
        const B = ts(S);
        try {
          await Uf(k.fullPath, B, (D) => {
            const W = k.sizeBytes > 0 ? Math.min(100, Math.round(D / k.sizeBytes * 100)) : 100;
            y = it(y, {
              name: k.relativePath,
              status: "active",
              percent: W,
              sizeBytes: k.sizeBytes,
              bytesDone: D
            }), g(k.relativePath, D, k.sizeBytes, !1);
          });
          const P = new Date(k.mtimeMs);
          await _e.utimes(B, P, P).catch(() => {
          }), await _e.rename(B, S);
        } catch (P) {
          throw await _e.unlink(B).catch(() => {
          }), P;
        }
      }, 2), m += 1, y = it(y, {
        name: k.relativePath,
        status: "done",
        percent: 100,
        sizeBytes: k.sizeBytes,
        bytesDone: k.sizeBytes
      });
    } catch (B) {
      const P = qt(B);
      f.push({ name: k.relativePath, error: P }), y = it(y, {
        name: k.relativePath,
        status: "failed",
        percent: 0,
        sizeBytes: k.sizeBytes,
        bytesDone: 0,
        error: P
      });
    }
    d += 1, x += k.sizeBytes, g(k.relativePath, k.sizeBytes, k.sizeBytes, d === 1 || d === u);
  }
  const b = m + p, _ = on(
    u + c.scanErrors.length,
    b,
    f
  );
  return {
    ok: f.length === 0,
    totalFiles: u,
    copiedFiles: m,
    skippedFiles: p,
    failedFiles: f,
    errorSummary: _
  };
}
function kS() {
  const e = i0.networkInterfaces(), r = [];
  for (const t of Object.keys(e))
    for (const a of e[t] ?? [])
      a.family === "IPv4" && !a.internal && r.push(a.address);
  return r;
}
function _a(e, r) {
  const t = e.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return t ? t.includes(":") ? `http://${t}` : `http://${t}:${r}` : "";
}
class SS {
  constructor(r, t) {
    he(this, "store");
    he(this, "onDataUpdated");
    he(this, "onBackupUpdated");
    he(this, "onBackupProgress");
    he(this, "onStatusChanged");
    he(this, "config", { role: "standalone", adminIp: "", port: 4747 });
    he(this, "server", null);
    he(this, "pollTimer", null);
    he(this, "adminOnline", !1);
    he(this, "lastSyncedAt", null);
    he(this, "lastError", null);
    he(this, "syncing", !1);
    he(this, "uploading", !1);
    he(this, "connectedClients", /* @__PURE__ */ new Map());
    he(this, "watchers", /* @__PURE__ */ new Map());
    he(this, "watchTimers", /* @__PURE__ */ new Map());
    he(this, "uploadCooldownUntil", /* @__PURE__ */ new Map());
    he(this, "lastStatusEmitAt", 0);
    he(this, "emitStatusTimer", null);
    he(this, "progressClearTimer", null);
    this.store = r, this.onDataUpdated = t.onDataUpdated, this.onBackupUpdated = t.onBackupUpdated, this.onBackupProgress = t.onBackupProgress, this.onStatusChanged = t.onStatusChanged;
  }
  emitProgressSafe(r) {
    this.progressClearTimer && (clearTimeout(this.progressClearTimer), this.progressClearTimer = null), this.onBackupProgress(r);
  }
  scheduleClearProgress(r = 1200) {
    this.progressClearTimer && clearTimeout(this.progressClearTimer), this.progressClearTimer = setTimeout(() => {
      this.progressClearTimer = null, this.onBackupProgress(null);
    }, r);
  }
  emitStatusThrottled() {
    const r = Date.now();
    if (r - this.lastStatusEmitAt >= 500) {
      this.lastStatusEmitAt = r, this.emitStatus();
      return;
    }
    this.emitStatusTimer || (this.emitStatusTimer = setTimeout(() => {
      this.emitStatusTimer = null, this.lastStatusEmitAt = Date.now(), this.emitStatus();
    }, Math.max(50, 500 - (r - this.lastStatusEmitAt))));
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
    this.stopPolling(), this.stopWatchers(), this.emitStatusTimer && (clearTimeout(this.emitStatusTimer), this.emitStatusTimer = null), this.progressClearTimer && (clearTimeout(this.progressClearTimer), this.progressClearTimer = null), await this.stopServer();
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
      if (je(t.sourcePath))
        try {
          const a = Gu(t.sourcePath, { recursive: !0 }, () => {
            const n = this.watchTimers.get(t.id);
            n && clearTimeout(n);
            const i = setTimeout(() => {
              this.watchTimers.delete(t.id), !this.uploading && ((this.uploadCooldownUntil.get(t.id) ?? 0) > Date.now() || this.forceUploadItem(t.id));
            }, 1500);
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
      localIps: kS(),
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
    const r = vs.createServer(async (t, a) => {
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
          const i = await this.store.loadBackupData(), s = gt.serialize(i);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": s.byteLength
          }), a.end(s);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/check") {
          this.recordClient(t, "Checking backup files");
          const i = await this.store.loadBackupData();
          if (!i.destinationPath) {
            t.resume(), a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: "Admin has not selected a backup destination folder yet."
              })
            );
            return;
          }
          const s = [];
          for await (const l of t)
            s.push(Buffer.isBuffer(l) ? l : Buffer.from(l));
          const o = JSON.parse(Buffer.concat(s).toString("utf8")), f = Array.isArray(o.files) ? o.files : [], c = [];
          for (let l = 0; l < f.length; l += 1) {
            l > 0 && l % 100 === 0 && await Fa();
            const u = f[l];
            if (!u.relativePath) continue;
            const h = Jt(i.destinationPath, u.relativePath);
            h && typeof u.sizeBytes == "number" && typeof u.mtimeMs == "number" && await Yn(h, u.sizeBytes, u.mtimeMs) && c.push(u.relativePath);
          }
          a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skip: c }));
          return;
        }
        if (t.method === "POST" && n === "/api/backup/upload") {
          t.setTimeout(3e4, () => {
            t.destroy(new Error("Upload request timed out on Admin"));
          }), this.recordClient(t, "Uploading backup file");
          const i = t.headers["x-relative-path"], s = decodeURIComponent(
            Array.isArray(i) ? i[0] : i ?? ""
          ).replace(/^[/\\]+/, ""), o = await this.store.loadBackupData();
          if (!o.destinationPath) {
            t.resume(), a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: "Admin has not selected a backup destination folder yet."
              })
            );
            return;
          }
          const f = s ? Jt(o.destinationPath, s) : null;
          if (!f) {
            t.resume(), a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ error: "Invalid relative file path" }));
            return;
          }
          const c = Array.isArray(t.headers["x-file-size"]) ? t.headers["x-file-size"][0] : t.headers["x-file-size"], l = Array.isArray(t.headers["x-file-mtime"]) ? t.headers["x-file-mtime"][0] : t.headers["x-file-mtime"], u = t.headers["x-skip-if-match"] === "1", h = c !== void 0 ? Number(c) : NaN, d = l !== void 0 ? Number(l) : NaN;
          if (u && Number.isFinite(h) && Number.isFinite(d) && await Yn(f, h, d)) {
            t.resume(), this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skipped: !0, targetPath: f }));
            return;
          }
          await _e.mkdir(be.dirname(f), { recursive: !0 });
          const m = ts(f), p = Ws(m), x = () => {
            p.destroy(new Error("Client aborted upload"));
          };
          t.once("aborted", x);
          try {
            if (await Yu(t, p), t.off("aborted", x), Number.isFinite(d) && d > 0) {
              const v = new Date(d);
              await _e.utimes(m, v, v).catch(() => {
              });
            }
            await sn(() => _e.rename(m, f), 3), this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skipped: !1, targetPath: f }));
          } catch (v) {
            t.off("aborted", x), await _e.unlink(m).catch(() => {
            }), a.headersSent || (a.writeHead(500, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: qt(v)
              })
            ));
          }
          return;
        }
        if (t.method === "GET" && n === "/api/backup/browse") {
          this.recordClient(t, "Browsing backup folder");
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", o = i.searchParams.get("subPath") ?? "", f = await this.store.loadBackupData(), c = f.items.find((h) => h.id === s);
          if (!c || !f.destinationPath) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          const l = c.backupTargetPath && je(c.backupTargetPath) ? c.backupTargetPath : be.join(f.destinationPath, c.name);
          if (!je(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up folder not found on Admin disk" }));
            return;
          }
          if (!Jt(l, o)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid folder path" }));
            return;
          }
          try {
            const h = await ku(l, o);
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
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", o = i.searchParams.get("subPath") ?? "", f = await this.store.loadBackupData(), c = f.items.find((v) => v.id === s);
          if (!c || !f.destinationPath) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          const l = c.backupTargetPath && je(c.backupTargetPath) ? c.backupTargetPath : be.join(f.destinationPath, c.name);
          if (!je(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up files not found on Admin disk" }));
            return;
          }
          const u = Fr(o), h = Jt(l, u);
          if (!h || !je(h)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup subfolder path" }));
            return;
          }
          const d = await a0(h, u), m = d.files.map((v) => Fr(v.relativePath)), p = m.map(
            (v) => v ? be.join(c.name, ...v.split("/")) : c.name
          ), x = d.files.map((v) => ({
            entryPath: Fr(v.relativePath),
            sizeBytes: v.sizeBytes,
            mtimeMs: v.mtimeMs
          }));
          this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              files: p,
              entryPaths: m,
              fileMeta: x,
              emptyDirs: d.emptyDirs,
              totalBytes: d.totalBytes
            })
          );
          return;
        }
        if (t.method === "GET" && n === "/api/backup/file") {
          this.recordClient(t, "Downloading backup file");
          const i = new URL(t.url ?? "/", "http://localhost"), s = i.searchParams.get("itemId") ?? "", o = i.searchParams.get("subPath") ?? "", f = (i.searchParams.get("rel") ?? "").replace(/^[/\\]+/, ""), c = await this.store.loadBackupData();
          if (!c.destinationPath) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Admin backup location not configured" }));
            return;
          }
          let l = null;
          if (s && o) {
            const h = c.items.find((m) => m.id === s);
            if (!h) {
              a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
              return;
            }
            const d = h.backupTargetPath && je(h.backupTargetPath) ? h.backupTargetPath : be.join(c.destinationPath, h.name);
            l = Jt(d, o);
          } else f && (l = Jt(c.destinationPath, f));
          if (!l) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup file request" }));
            return;
          }
          if (!je(l)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "File not found on Admin" }));
            return;
          }
          const u = await _e.stat(l);
          if (!u.isFile()) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Requested path is not a file" }));
            return;
          }
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": u.size,
            "x-file-mtime": String(Math.round(u.mtimeMs))
          }), this.emitStatusThrottled(), Hs(l).on("error", () => {
            a.headersSent ? a.destroy() : (a.writeHead(500, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Failed to read file on Admin" })));
          }).pipe(a);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/mark-done") {
          this.recordClient(t, "Completed backup upload");
          const i = [];
          for await (const h of t)
            i.push(Buffer.isBuffer(h) ? h : Buffer.from(h));
          const s = JSON.parse(Buffer.concat(i).toString("utf8")), o = await this.store.loadBackupData(), f = (/* @__PURE__ */ new Date()).toISOString(), c = o.items.map(
            (h) => h.id === s.itemId ? {
              ...h,
              backedUp: !s.partial,
              lastBackedUpAt: f,
              backupTargetPath: o.destinationPath ? be.join(o.destinationPath, h.name) : h.backupTargetPath,
              lastError: s.lastError ?? null
            } : h
          ), l = { ...o, items: c };
          await this.store.saveBackupData(l), this.onBackupUpdated(l), this.emitStatus();
          const u = gt.serialize(l);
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
          const s = Buffer.concat(i), o = gt.deserialize(s), f = Array.isArray(o.ops) ? o.ops : [], c = await this.store.applySyncOperations(f), l = await this.store.loadBackupData();
          this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.onDataUpdated(c), f.some((h) => h.type === "replace_backup") && this.onBackupUpdated(l), this.emitStatus();
          const u = gt.serialize({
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
    r.keepAliveTimeout = 6e4, r.headersTimeout = 65e3, await new Promise((t) => {
      r.on("error", (a) => {
        this.lastError = a.message, t();
      }), r.listen(this.config.port, "0.0.0.0", () => {
        this.server = r, this.lastError = null, t();
      });
    });
  }
  async fetchSkipSetFromAdmin(r, t) {
    const a = /* @__PURE__ */ new Set(), n = 500;
    for (let i = 0; i < t.length; i += n) {
      const s = t.slice(i, i + n);
      try {
        const o = await fetch(`${r}/api/backup/check`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Connection: "close" },
          body: JSON.stringify({
            files: s.map((c) => ({
              relativePath: c.relativePath,
              sizeBytes: c.sizeBytes,
              mtimeMs: Math.round(c.mtimeMs)
            }))
          }),
          signal: AbortSignal.timeout(3e4)
        });
        if (o.status === 404 || !o.ok) return a;
        const f = await o.json();
        if (Array.isArray(f.skip))
          for (const c of f.skip)
            a.add(c);
      } catch {
        return a;
      }
    }
    return a;
  }
  streamUploadFile(r, t, a, n) {
    return new Promise((i, s) => {
      let o = !1, f = 0;
      const c = new URL(`${r}/api/backup/upload`), l = Hs(a.fullPath, { highWaterMark: 64 * 1024 }), u = (p, x) => {
        o || (o = !0, clearTimeout(d), p ? (l.destroy(), m.destroy(), s(p)) : i(x ?? { ok: !0, skipped: !1 }));
      }, h = () => {
        clearTimeout(d), d = setTimeout(() => {
          u(new Error(`Upload stalled for ${a.relativePath} (no progress for 25s)`));
        }, 25e3);
      };
      let d = setTimeout(() => {
        u(new Error(`Upload stalled for ${a.relativePath} (no progress for 25s)`));
      }, 25e3);
      const m = vs.request(
        {
          hostname: c.hostname,
          port: c.port || 80,
          path: c.pathname,
          method: "POST",
          agent: !1,
          // Fresh socket per file — eliminates stale keep-alive deadlocks
          timeout: 25e3,
          headers: {
            Connection: "close",
            "Content-Type": "application/octet-stream",
            "Content-Length": String(a.sizeBytes),
            "x-item-id": t,
            "x-relative-path": encodeURIComponent(a.relativePath),
            "x-file-size": String(a.sizeBytes),
            "x-file-mtime": String(Math.round(a.mtimeMs)),
            "x-skip-if-match": "0"
          }
        },
        (p) => {
          const x = [];
          p.on("data", (v) => {
            h(), x.push(Buffer.isBuffer(v) ? v : Buffer.from(v));
          }), p.on("end", () => {
            const v = Buffer.concat(x).toString("utf8"), y = p.statusCode ?? 0;
            if (y >= 200 && y < 300) {
              let g = !1;
              try {
                g = !!JSON.parse(v).skipped;
              } catch {
              }
              u(void 0, { ok: !0, skipped: g });
            } else
              u(new Error(v || `HTTP ${y}`));
          }), p.on("error", (v) => u(v)), p.on("aborted", () => u(new Error("Response aborted by Admin")));
        }
      );
      m.on("timeout", () => {
        u(new Error(`Upload timed out for ${a.relativePath}`));
      }), m.on("error", (p) => u(p)), l.on("data", (p) => {
        h(), f += typeof p == "string" ? Buffer.byteLength(p) : p.length, n && n(f);
      }), l.on("error", (p) => u(p)), l.pipe(m);
    });
  }
  async streamDownloadFileToPath(r, t, a, n, i) {
    return a !== void 0 && n !== void 0 && await Yn(t, a, n) ? "skipped" : (await _e.mkdir(be.dirname(t), { recursive: !0 }), await sn(async () => {
      const s = ts(t);
      try {
        const o = await new Promise((f, c) => {
          let l = !1, u = 0, h = a ?? 0;
          const d = new URL(r);
          let m = null;
          const p = (g, b) => {
            l || (l = !0, clearTimeout(v), g ? (y.destroy(), m && m.destroy(), c(g)) : f(b));
          }, x = () => {
            clearTimeout(v), v = setTimeout(() => {
              p(new Error("Download stalled (no data for 25s)"));
            }, 25e3);
          };
          let v = setTimeout(() => {
            p(new Error("Download stalled (no data for 25s)"));
          }, 25e3);
          const y = vs.get(
            {
              hostname: d.hostname,
              port: d.port || 80,
              path: `${d.pathname}${d.search}`,
              agent: !1,
              // Fresh socket per file — no stale keep-alive hangs
              timeout: 25e3,
              headers: { Connection: "close" }
            },
            (g) => {
              const b = g.statusCode ?? 0;
              if (b < 200 || b >= 300) {
                g.resume(), p(new Error(`HTTP ${b}`));
                return;
              }
              const _ = Number(g.headers["content-length"]);
              Number.isFinite(_) && _ >= 0 && (h = _);
              const k = g.headers["x-file-mtime"], S = k ? Number(k) : n;
              m = Ws(s), m.on("error", (R) => p(R)), m.on("finish", () => p(void 0, S)), g.on("data", (R) => {
                x(), u += Buffer.isBuffer(R) ? R.length : Buffer.byteLength(R), i && i(u, h);
              }), g.on("error", (R) => p(R)), g.on("aborted", () => p(new Error("Download aborted by Admin"))), g.pipe(m);
            }
          );
          y.on("timeout", () => p(new Error("Download timed out"))), y.on("error", (g) => p(g));
        });
        if (o && Number.isFinite(o) && o > 0) {
          const f = new Date(o);
          await _e.utimes(s, f, f).catch(() => {
          });
        }
        await sn(() => _e.rename(s, t), 3);
      } catch (o) {
        throw await _e.unlink(s).catch(() => {
        }), o;
      }
    }, 2), "downloaded");
  }
  async uploadSingleItem(r, t) {
    this.emitProgressSafe({
      itemId: r.id,
      itemName: r.name,
      mode: "upload",
      doneFiles: 0,
      totalFiles: 0,
      percent: 0,
      phase: "scanning",
      currentFile: "Scanning files...",
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0,
      recentFiles: []
    });
    const a = await a0(r.sourcePath, r.name, (g, b) => {
      this.emitProgressSafe({
        itemId: r.id,
        itemName: r.name,
        mode: "upload",
        doneFiles: 0,
        totalFiles: g,
        percent: 0,
        phase: "scanning",
        currentFile: b,
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0,
        recentFiles: []
      });
    }), n = a.scanErrors.map((g) => ({
      name: g.path,
      error: g.error
    })), i = a.files.length, s = a.totalBytes;
    if (i === 0) {
      const g = on(
        a.scanErrors.length,
        0,
        n
      );
      if (n.length > 0)
        return { data: null, ok: !1, error: g ?? "No readable files found" };
      const b = await fetch(`${t}/api/backup/mark-done`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Connection: "close" },
        body: JSON.stringify({ itemId: r.id, partial: !1, lastError: null }),
        signal: AbortSignal.timeout(15e3)
      });
      if (b.ok) {
        const _ = Buffer.from(await b.arrayBuffer()), k = gt.deserialize(_);
        return await this.store.saveBackupData(k), this.onBackupUpdated(k), { data: k, ok: !0 };
      }
      return { data: null, ok: !0 };
    }
    this.emitProgressSafe({
      itemId: r.id,
      itemName: r.name,
      mode: "upload",
      doneFiles: 0,
      totalFiles: i,
      percent: 0,
      phase: "checking",
      currentFile: `Checking ${i.toLocaleString()} files with Admin...`,
      failedFiles: n.length,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: s,
      recentFiles: []
    });
    const o = await this.fetchSkipSetFromAdmin(t, a.files);
    let f = 0, c = 0, l = 0, u = 0, h = 0, d = [];
    const m = (g, b, _, k = !1) => {
      const S = Date.now();
      if (!k && S - h < 80) return;
      h = S;
      const R = _ > 0 ? Math.min(100, Math.round(b / _ * 100)) : 100;
      this.emitProgressSafe({
        itemId: r.id,
        itemName: r.name,
        mode: "upload",
        doneFiles: f,
        totalFiles: i,
        percent: Math.min(100, Math.round(f / i * 100)),
        phase: "transferring",
        currentFile: g,
        currentFilePercent: R,
        currentFileBytesDone: b,
        currentFileTotalBytes: _,
        failedFiles: n.length,
        skippedFiles: l,
        bytesDone: u,
        totalBytes: s,
        recentFiles: d
      });
    };
    for (const g of a.files) {
      if (await Fa(), o.has(g.relativePath)) {
        l += 1, d = it(d, {
          name: g.relativePath,
          status: "skipped",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        }), f += 1, u += g.sizeBytes, m(
          g.relativePath,
          g.sizeBytes,
          g.sizeBytes,
          f === 1 || f === i
        );
        continue;
      }
      d = it(d, {
        name: g.relativePath,
        status: "active",
        percent: g.sizeBytes === 0 ? 100 : 0,
        sizeBytes: g.sizeBytes,
        bytesDone: 0
      }), m(g.relativePath, 0, g.sizeBytes, !0);
      try {
        (await sn(
          () => this.streamUploadFile(t, r.id, g, (_) => {
            const k = g.sizeBytes > 0 ? Math.min(100, Math.round(_ / g.sizeBytes * 100)) : 100;
            d = it(d, {
              name: g.relativePath,
              status: "active",
              percent: k,
              sizeBytes: g.sizeBytes,
              bytesDone: _
            }), m(g.relativePath, _, g.sizeBytes, !1);
          }),
          2
        )).skipped ? (l += 1, d = it(d, {
          name: g.relativePath,
          status: "skipped",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        })) : (c += 1, d = it(d, {
          name: g.relativePath,
          status: "done",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        }));
      } catch (b) {
        const _ = qt(b);
        n.push({ name: g.relativePath, error: _ }), d = it(d, {
          name: g.relativePath,
          status: "failed",
          percent: 0,
          sizeBytes: g.sizeBytes,
          bytesDone: 0,
          error: _
        });
      }
      f += 1, u += g.sizeBytes, m(g.relativePath, g.sizeBytes, g.sizeBytes, !0);
    }
    const p = c + l, x = on(
      i + a.scanErrors.length,
      p,
      n
    ), v = n.length > 0;
    this.emitProgressSafe({
      itemId: r.id,
      itemName: r.name,
      mode: "upload",
      doneFiles: i,
      totalFiles: i,
      percent: 100,
      phase: "finalizing",
      currentFile: v ? x ?? "Finished with errors" : "Done",
      currentFilePercent: 100,
      currentFileBytesDone: 0,
      currentFileTotalBytes: 0,
      failedFiles: n.length,
      skippedFiles: l,
      bytesDone: u,
      totalBytes: s,
      recentFiles: d
    });
    let y = null;
    try {
      const g = await fetch(`${t}/api/backup/mark-done`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Connection: "close" },
        body: JSON.stringify({
          itemId: r.id,
          partial: v,
          lastError: x
        }),
        signal: AbortSignal.timeout(15e3)
      });
      if (g.ok) {
        const b = Buffer.from(await g.arrayBuffer());
        y = gt.deserialize(b), await this.store.saveBackupData(y), this.onBackupUpdated(y);
      }
    } catch {
    }
    return v ? (this.uploadCooldownUntil.set(r.id, Date.now() + 3e4), { data: y, ok: !1, error: x ?? "Some files failed to upload" }) : (this.uploadCooldownUntil.delete(r.id), { data: y, ok: !0 });
  }
  async forceUploadItem(r) {
    const t = await this.store.loadBackupData(), a = t.items.find((i) => i.id === r);
    if (!a)
      return { data: t, ok: !1, error: "Backup item not found." };
    if (!je(a.sourcePath))
      return {
        data: t,
        ok: !1,
        error: "Source file or folder not found on this PC."
      };
    const n = _a(this.config.adminIp, this.config.port);
    if (!n)
      return { data: t, ok: !1, error: "Admin IP is not set." };
    if (this.uploading)
      return { data: t, ok: !1, error: "Upload already in progress." };
    this.uploading = !0;
    try {
      const i = await this.uploadSingleItem(a, n);
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = i.ok ? null : i.error ?? null, await this.emitStatus(), {
        data: i.data ?? await this.store.loadBackupData(),
        ok: i.ok,
        error: i.error
      };
    } catch (i) {
      const s = qt(i);
      return this.lastError = s, this.uploadCooldownUntil.set(a.id, Date.now() + 3e4), await this.emitStatus(), { data: t, ok: !1, error: s };
    } finally {
      this.uploading = !1, this.scheduleClearProgress(1200);
    }
  }
  async uploadPendingBackups() {
    if (this.config.role !== "employee" || this.uploading) return;
    const r = _a(this.config.adminIp, this.config.port);
    if (!r) return;
    const t = await this.store.loadBackupData(), a = Date.now(), n = t.items.filter(
      (i) => !i.backedUp && je(i.sourcePath) && (this.uploadCooldownUntil.get(i.id) ?? 0) <= a
    );
    if (n.length !== 0) {
      this.uploading = !0;
      try {
        for (const i of n)
          try {
            const s = await this.uploadSingleItem(i, r);
            s.ok || (this.lastError = s.error ?? "Failed to upload backup", await this.emitStatus());
          } catch (s) {
            this.lastError = qt(s), this.uploadCooldownUntil.set(i.id, Date.now() + 3e4), await this.emitStatus();
          }
      } finally {
        this.uploading = !1, this.scheduleClearProgress(1200);
      }
    }
  }
  async downloadBackupItemFromAdmin(r, t) {
    const a = _a(this.config.adminIp, this.config.port);
    if (!a)
      return { ok: !1, error: "Admin IP is not configured." };
    try {
      this.emitProgressSafe({
        itemId: r.id,
        itemName: r.name,
        mode: "download",
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: "scanning",
        currentFile: "Listing files on Admin...",
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0
      });
      const n = await fetch(
        `${a}/api/backup/files?itemId=${encodeURIComponent(r.id)}`,
        { signal: AbortSignal.timeout(6e4) }
      );
      if (!n.ok) {
        const g = await n.text();
        throw new Error(g || "Could not list backup files on Admin.");
      }
      const i = await n.json(), s = Array.isArray(i.fileMeta) ? i.fileMeta : Array.isArray(i.entryPaths) ? i.entryPaths.map((g) => ({ entryPath: g, sizeBytes: 0, mtimeMs: 0 })) : Array.isArray(i.files) ? i.files.map((g) => ({
        entryPath: Fr(g).split("/").slice(1).join("/"),
        sizeBytes: 0,
        mtimeMs: 0
      })) : [], o = be.join(t, r.name);
      if (r.kind === "folder") {
        await _e.mkdir(o, { recursive: !0 });
        for (const g of i.emptyDirs ?? []) {
          const b = Jt(o, g);
          b && await _e.mkdir(b, { recursive: !0 }).catch(() => {
          });
        }
      }
      if (s.length === 0) {
        if (r.kind === "folder")
          return { ok: !0, savedPath: o };
        throw new Error("No files found in this backup on Admin.");
      }
      const f = s.length, c = typeof i.totalBytes == "number" ? i.totalBytes : s.reduce((g, b) => g + (b.sizeBytes || 0), 0);
      let l = 0, u = 0, h = 0, d = 0, m = 0, p = [];
      const x = [], v = (g, b, _, k = !1) => {
        const S = Date.now();
        if (!k && S - m < 80) return;
        m = S;
        const R = _ > 0 ? Math.min(100, Math.round(b / _ * 100)) : 100;
        this.emitProgressSafe({
          itemId: r.id,
          itemName: r.name,
          mode: "download",
          doneFiles: l,
          totalFiles: f,
          percent: Math.min(100, Math.round(l / f * 100)),
          phase: "transferring",
          currentFile: g,
          currentFilePercent: R,
          currentFileBytesDone: b,
          currentFileTotalBytes: _,
          failedFiles: x.length,
          skippedFiles: h,
          bytesDone: d,
          totalBytes: c,
          recentFiles: p
        });
      };
      for (const g of s) {
        await Fa();
        const b = g.entryPath || r.name, _ = g.sizeBytes || 0, k = r.kind === "file" ? o : Jt(o, g.entryPath);
        if (!k) {
          x.push({ name: b, error: "Invalid output path" }), p = it(p, {
            name: b,
            status: "failed",
            percent: 0,
            sizeBytes: _,
            bytesDone: 0,
            error: "Invalid output path"
          }), l += 1, d += _, v(b, 0, _, !0);
          continue;
        }
        const S = g.entryPath ? `${a}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(g.entryPath)}` : `${a}/api/backup/file?rel=${encodeURIComponent(r.name)}`;
        p = it(p, {
          name: b,
          status: "active",
          percent: _ === 0 ? 100 : 0,
          sizeBytes: _,
          bytesDone: 0
        }), v(b, 0, _, !0);
        try {
          await this.streamDownloadFileToPath(
            S,
            k,
            g.sizeBytes || void 0,
            g.mtimeMs || void 0,
            (T, B) => {
              const P = B || _, D = P > 0 ? Math.min(100, Math.round(T / P * 100)) : 100;
              p = it(p, {
                name: b,
                status: "active",
                percent: D,
                sizeBytes: P,
                bytesDone: T
              }), v(b, T, P, !1);
            }
          ) === "skipped" ? (h += 1, p = it(p, {
            name: b,
            status: "skipped",
            percent: 100,
            sizeBytes: _,
            bytesDone: _
          })) : (u += 1, p = it(p, {
            name: b,
            status: "done",
            percent: 100,
            sizeBytes: _,
            bytesDone: _
          }));
        } catch (R) {
          const T = qt(R);
          x.push({ name: b, error: T }), p = it(p, {
            name: b,
            status: "failed",
            percent: 0,
            sizeBytes: _,
            bytesDone: 0,
            error: T
          });
        }
        l += 1, d += _, v(b, _, _, !0);
      }
      const y = on(
        f,
        u + h,
        x
      );
      return {
        ok: x.length === 0,
        savedPath: o,
        error: y ?? void 0
      };
    } catch (n) {
      return {
        ok: !1,
        error: qt(n)
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }
  async browseBackupFolderFromAdmin(r, t = "") {
    const a = _a(this.config.adminIp, this.config.port);
    if (!a)
      return { ok: !1, error: "Admin IP is not configured." };
    const n = Fr(t);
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
    const i = _a(this.config.adminIp, this.config.port);
    if (!i)
      return { ok: !1, error: "Admin IP is not configured." };
    const s = Fr(t), o = s.split("/").filter(Boolean).pop() ?? r.name;
    try {
      if (a === "file") {
        let T = 0;
        return this.emitProgressSafe({
          itemId: r.id,
          itemName: o,
          mode: "download",
          doneFiles: 0,
          totalFiles: 1,
          percent: 0,
          phase: "transferring",
          currentFile: o,
          currentFilePercent: 0,
          currentFileBytesDone: 0,
          currentFileTotalBytes: 0,
          failedFiles: 0,
          skippedFiles: 0,
          bytesDone: 0,
          totalBytes: 0,
          recentFiles: [
            { name: o, status: "active", percent: 0, sizeBytes: 0, bytesDone: 0 }
          ]
        }), await this.streamDownloadFileToPath(
          `${i}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(s)}`,
          n,
          void 0,
          void 0,
          (B, P) => {
            const D = Date.now();
            if (D - T < 80 && (P === 0 || B < P)) return;
            T = D;
            const W = P > 0 ? Math.min(100, Math.round(B / P * 100)) : 0;
            this.emitProgressSafe({
              itemId: r.id,
              itemName: o,
              mode: "download",
              doneFiles: 0,
              totalFiles: 1,
              percent: W,
              phase: "transferring",
              currentFile: o,
              currentFilePercent: W,
              currentFileBytesDone: B,
              currentFileTotalBytes: P,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: B,
              totalBytes: P,
              recentFiles: [
                {
                  name: o,
                  status: "active",
                  percent: W,
                  sizeBytes: P,
                  bytesDone: B
                }
              ]
            });
          }
        ), this.emitProgressSafe({
          itemId: r.id,
          itemName: o,
          mode: "download",
          doneFiles: 1,
          totalFiles: 1,
          percent: 100,
          phase: "transferring",
          currentFile: o,
          currentFilePercent: 100,
          currentFileBytesDone: 0,
          currentFileTotalBytes: 0,
          failedFiles: 0,
          skippedFiles: 0,
          bytesDone: 0,
          totalBytes: 0,
          recentFiles: [
            { name: o, status: "done", percent: 100, sizeBytes: 0, bytesDone: 0 }
          ]
        }), { ok: !0, savedPath: n };
      }
      this.emitProgressSafe({
        itemId: r.id,
        itemName: o,
        mode: "download",
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: "scanning",
        currentFile: "Listing files on Admin...",
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: 0,
        totalBytes: 0
      });
      const f = await fetch(
        `${i}/api/backup/files?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(s)}`,
        { signal: AbortSignal.timeout(6e4) }
      );
      if (!f.ok) {
        const T = await f.text();
        throw new Error(T || "Could not list folder files on Admin.");
      }
      const c = await f.json(), l = Array.isArray(c.fileMeta) ? c.fileMeta : Array.isArray(c.entryPaths) ? c.entryPaths.map((T) => ({ entryPath: T, sizeBytes: 0, mtimeMs: 0 })) : [], u = s.split("/").filter(Boolean), h = Math.max(0, u.length - 1), d = be.join(n, o);
      await _e.mkdir(d, { recursive: !0 });
      for (const T of c.emptyDirs ?? []) {
        const B = Fr(T).split("/").slice(h), P = Jt(n, B.join("/"));
        P && await _e.mkdir(P, { recursive: !0 }).catch(() => {
        });
      }
      if (l.length === 0)
        return { ok: !0, savedPath: d };
      const m = l.length, p = typeof c.totalBytes == "number" ? c.totalBytes : l.reduce((T, B) => T + (B.sizeBytes || 0), 0);
      let x = 0, v = 0, y = 0, g = 0, b = 0, _ = [];
      const k = [], S = (T, B, P, D = !1) => {
        const W = Date.now();
        if (!D && W - b < 80) return;
        b = W;
        const se = P > 0 ? Math.min(100, Math.round(B / P * 100)) : 100;
        this.emitProgressSafe({
          itemId: r.id,
          itemName: o,
          mode: "download",
          doneFiles: x,
          totalFiles: m,
          percent: Math.min(100, Math.round(x / m * 100)),
          phase: "transferring",
          currentFile: T,
          currentFilePercent: se,
          currentFileBytesDone: B,
          currentFileTotalBytes: P,
          failedFiles: k.length,
          skippedFiles: y,
          bytesDone: g,
          totalBytes: p,
          recentFiles: _
        });
      };
      for (const T of l) {
        await Fa();
        const B = T.sizeBytes || 0, P = Fr(T.entryPath).split("/").slice(h), D = Jt(n, P.join("/"));
        if (!D) {
          k.push({ name: T.entryPath, error: "Invalid output path" }), _ = it(_, {
            name: T.entryPath,
            status: "failed",
            percent: 0,
            sizeBytes: B,
            bytesDone: 0,
            error: "Invalid output path"
          }), x += 1, g += B, S(T.entryPath, 0, B, !0);
          continue;
        }
        _ = it(_, {
          name: T.entryPath,
          status: "active",
          percent: B === 0 ? 100 : 0,
          sizeBytes: B,
          bytesDone: 0
        }), S(T.entryPath, 0, B, !0);
        try {
          await this.streamDownloadFileToPath(
            `${i}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(T.entryPath)}`,
            D,
            T.sizeBytes || void 0,
            T.mtimeMs || void 0,
            (se, z) => {
              const ee = z || B, re = ee > 0 ? Math.min(100, Math.round(se / ee * 100)) : 100;
              _ = it(_, {
                name: T.entryPath,
                status: "active",
                percent: re,
                sizeBytes: ee,
                bytesDone: se
              }), S(T.entryPath, se, ee, !1);
            }
          ) === "skipped" ? (y += 1, _ = it(_, {
            name: T.entryPath,
            status: "skipped",
            percent: 100,
            sizeBytes: B,
            bytesDone: B
          })) : (v += 1, _ = it(_, {
            name: T.entryPath,
            status: "done",
            percent: 100,
            sizeBytes: B,
            bytesDone: B
          }));
        } catch (W) {
          const se = qt(W);
          k.push({ name: T.entryPath, error: se }), _ = it(_, {
            name: T.entryPath,
            status: "failed",
            percent: 0,
            sizeBytes: B,
            bytesDone: 0,
            error: se
          });
        }
        x += 1, g += B, S(T.entryPath, B, B, !0);
      }
      const R = on(
        m,
        v + y,
        k
      );
      return {
        ok: k.length === 0,
        savedPath: d,
        error: R ?? void 0
      };
    } catch (f) {
      return {
        ok: !1,
        error: qt(f)
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }
  async enqueueOperation(r) {
    if (this.config.role !== "employee") return;
    const t = await this.store.loadSyncQueue();
    t.push(r), await this.store.saveSyncQueue(t), await this.emitStatus(), r.type === "replace_backup" ? this.syncNow().then(() => this.uploadPendingBackups()) : this.syncNow();
  }
  async downloadFromAdmin() {
    const r = _a(this.config.adminIp, this.config.port);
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
        const f = Buffer.from(await n.arrayBuffer()), c = gt.deserialize(f), l = {
          destinationPath: typeof c.destinationPath == "string" ? c.destinationPath : "",
          items: Array.isArray(c.items) ? c.items : []
        };
        await this.store.saveBackupData(l), this.onBackupUpdated(l);
      }
      const o = await this.store.load();
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, this.onDataUpdated(o), await this.emitStatus(), { ok: !0, data: o };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Could not reach Admin server";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, error: a };
    }
  }
  async syncNow() {
    if (this.config.role !== "employee")
      return { ok: !0, syncedCount: 0 };
    const r = _a(this.config.adminIp, this.config.port);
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
        if (!this.uploading)
          try {
            const f = await fetch(`${r}/api/bson/backup`, {
              signal: AbortSignal.timeout(4e3)
            });
            if (f.ok) {
              const c = Buffer.from(await f.arrayBuffer()), l = gt.deserialize(c), u = {
                destinationPath: typeof l.destinationPath == "string" ? l.destinationPath : "",
                items: Array.isArray(l.items) ? l.items : []
              };
              await this.store.saveBackupData(u), this.onBackupUpdated(u);
            }
          } catch {
          }
        return this.adminOnline = !0, this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: 0 };
      }
      const a = gt.serialize({ ops: t }), n = await fetch(`${r}/api/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: new Uint8Array(a),
        signal: AbortSignal.timeout(6e3)
      });
      if (!n.ok)
        throw new Error(`Sync failed (${n.status})`);
      const i = Buffer.from(await n.arrayBuffer()), s = gt.deserialize(i);
      return await this.store.saveSyncQueue([]), s.data && (await this.store.saveBlueprint(s.data.locations), await this.store.saveFiles(s.data.files), this.onDataUpdated(s.data)), s.backup && (await this.store.saveBackupData(s.backup), this.onBackupUpdated(s.backup)), this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: t.length, data: s.data };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Admin offline";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, syncedCount: 0, error: a };
    } finally {
      this.syncing = !1;
    }
  }
}
const Su = be.dirname(Xu(import.meta.url));
process.env.APP_ROOT = be.join(Su, "..");
const n0 = process.env.VITE_DEV_SERVER_URL, LS = be.join(process.env.APP_ROOT, "dist-electron"), Eu = be.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = n0 ? be.join(process.env.APP_ROOT, "public") : Eu;
let ge = null, Sa = null, zs = null, Zr = null, Ut = { autoStartOnBoot: !1, runInBackground: !0 }, to = !1, ba = null;
function Mi(e) {
  ba && (clearTimeout(ba), ba = null), ge == null || ge.webContents.send("filemap:backup-progress", e);
}
function en(e = 1200) {
  ba && clearTimeout(ba), ba = setTimeout(() => {
    ba = null, ge == null || ge.webContents.send("filemap:backup-progress", null);
  }, e);
}
function Xe() {
  return zs || (zs = new fS(or.getPath("userData"))), zs;
}
function Qe() {
  return Zr || (Zr = new SS(Xe(), {
    onDataUpdated: (e) => {
      ge == null || ge.webContents.send("filemap:data-updated", e);
    },
    onBackupUpdated: (e) => {
      ge == null || ge.webContents.send("filemap:backup-updated", e);
    },
    onBackupProgress: (e) => {
      Mi(e);
    },
    onStatusChanged: (e) => {
      ge == null || ge.webContents.send("filemap:sync-status-changed", e);
    }
  })), Zr;
}
function ES() {
  Ge.handle("filemap:load", async () => Xe().load()), Ge.handle("filemap:save-blueprint", async (t, a) => {
    const n = await Xe().saveBlueprint(a);
    return await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_blueprint",
      locations: a
    }), n;
  }), Ge.handle("filemap:save-files", async (t, a) => {
    const n = await Xe().saveFiles(a);
    return await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_files",
      files: a
    }), n;
  }), Ge.handle("filemap:sync-status", async () => Qe().getStatus()), Ge.handle("filemap:set-sync-config", async (t, a) => Qe().setConfig(a)), Ge.handle("filemap:download-from-admin", async () => Qe().downloadFromAdmin()), Ge.handle("filemap:sync-now", async () => Qe().syncNow()), Ge.handle("filemap:get-app-settings", async () => Ut), Ge.handle("filemap:set-app-settings", async (t, a) => (Ut = {
    autoStartOnBoot: !!a.autoStartOnBoot,
    runInBackground: !!a.runInBackground
  }, await Xe().saveAppSettings(Ut), ro(Ut.autoStartOnBoot), Tu(), Ut)), Ge.handle("filemap:backup-load", async () => Xe().loadBackupData()), Ge.handle("filemap:backup-select-dest", async () => {
    const t = ge ?? jt.getFocusedWindow(), a = {
      title: "Select Backup Location Folder",
      properties: ["openDirectory", "createDirectory"]
    }, n = t ? await nt.showOpenDialog(t, a) : await nt.showOpenDialog(a), i = await Xe().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const s = { ...i, destinationPath: n.filePaths[0] };
    return await Xe().saveBackupData(s), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: s
    }), s;
  }), Ge.handle("filemap:backup-add-files", async () => {
    const t = ge ?? jt.getFocusedWindow(), a = {
      title: "Select Files to Backup",
      properties: ["openFile", "multiSelections"]
    }, n = t ? await nt.showOpenDialog(t, a) : await nt.showOpenDialog(a), i = await Xe().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const o = (await Qe().getStatus()).role !== "employee" && !!i.destinationPath, f = new Set(i.items.map((h) => h.sourcePath)), c = n.filePaths.filter((h) => !f.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: be.basename(h),
      sourcePath: h,
      kind: "file",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), l = [];
    if (o)
      try {
        for (const h of c)
          l.push(await e(h, i.destinationPath));
      } finally {
        en(1200);
      }
    else
      l.push(...c);
    const u = { ...i, items: [...i.items, ...l] };
    return await Xe().saveBackupData(u), l.length > 0 && (await Qe().refreshBackupWatchers(), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: u
    })), u;
  }), Ge.handle("filemap:backup-add-folders", async () => {
    const t = ge ?? jt.getFocusedWindow(), a = {
      title: "Select Folders to Backup",
      properties: ["openDirectory", "multiSelections"]
    }, n = t ? await nt.showOpenDialog(t, a) : await nt.showOpenDialog(a), i = await Xe().loadBackupData();
    if (n.canceled || n.filePaths.length === 0)
      return i;
    const o = (await Qe().getStatus()).role !== "employee" && !!i.destinationPath, f = new Set(i.items.map((h) => h.sourcePath)), c = n.filePaths.filter((h) => !f.has(h)).map((h) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: be.basename(h),
      sourcePath: h,
      kind: "folder",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), l = [];
    if (o)
      try {
        for (const h of c)
          l.push(await e(h, i.destinationPath));
      } finally {
        en(1200);
      }
    else
      l.push(...c);
    const u = { ...i, items: [...i.items, ...l] };
    return await Xe().saveBackupData(u), l.length > 0 && (await Qe().refreshBackupWatchers(), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: u
    })), u;
  }), Ge.handle("filemap:backup-remove-item", async (t, a) => {
    const n = await Xe().loadBackupData(), i = {
      ...n,
      items: n.items.filter((s) => s.id !== a)
    };
    return await Xe().saveBackupData(i), await Qe().refreshBackupWatchers(), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), i;
  });
  const e = async (t, a) => {
    if (!a)
      return { ...t, backedUp: !1, lastError: "Please select a backup location first." };
    const n = be.join(a, t.name);
    if (!je(t.sourcePath))
      return je(n) ? {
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
      await _e.mkdir(a, { recursive: !0 });
      const i = await $s({
        srcPath: t.sourcePath,
        destPath: n,
        itemId: t.id,
        itemName: t.name,
        mode: "backup",
        onProgress: (o) => Mi(o)
      }), s = i.copiedFiles > 0 || i.skippedFiles > 0 || i.totalFiles === 0;
      return {
        ...t,
        backedUp: i.ok,
        lastBackedUpAt: s ? (/* @__PURE__ */ new Date()).toISOString() : t.lastBackedUpAt,
        backupTargetPath: s ? n : t.backupTargetPath,
        lastError: i.errorSummary
      };
    } catch (i) {
      return {
        ...t,
        backedUp: !1,
        lastError: i instanceof Error ? i.message : "Backup failed"
      };
    }
  };
  Ge.handle("filemap:backup-run-item", async (t, a) => {
    if ((await Qe().getStatus()).role === "employee")
      return Qe().forceUploadItem(a);
    const i = await Xe().loadBackupData();
    let s;
    const o = [];
    try {
      for (const c of i.items) {
        if (c.id !== a) {
          o.push(c);
          continue;
        }
        s = await e(c, i.destinationPath), o.push(s);
      }
    } finally {
      en(1200);
    }
    const f = { ...i, items: o };
    return await Xe().saveBackupData(f), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: f
    }), {
      data: f,
      ok: !!(s != null && s.backedUp),
      error: (s == null ? void 0 : s.lastError) ?? void 0
    };
  }), Ge.handle("filemap:backup-run-all", async () => {
    const t = await Xe().loadBackupData();
    let a = 0, n = 0;
    const i = [];
    try {
      for (const o of t.items) {
        const f = await e(o, t.destinationPath);
        f.backedUp ? a += 1 : n += 1, i.push(f);
      }
    } finally {
      en(1200);
    }
    const s = { ...t, items: i };
    return await Xe().saveBackupData(s), await Qe().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: s
    }), { data: s, successCount: a, failCount: n };
  }), Ge.handle("filemap:backup-download-item", async (t, a) => {
    const n = await Xe().loadBackupData(), i = n.items.find((h) => h.id === a);
    if (!i)
      return { ok: !1, error: "Backup item not found." };
    const s = ge ?? jt.getFocusedWindow(), o = {
      title: `Save "${i.name}" To Folder`,
      properties: ["openDirectory", "createDirectory"]
    }, f = s ? await nt.showOpenDialog(s, o) : await nt.showOpenDialog(o);
    if (f.canceled || f.filePaths.length === 0)
      return { ok: !1, canceled: !0 };
    const c = f.filePaths[0];
    if ((await Qe().getStatus()).role === "employee")
      return Qe().downloadBackupItemFromAdmin(i, c);
    const u = i.backupTargetPath && je(i.backupTargetPath) ? i.backupTargetPath : n.destinationPath && je(be.join(n.destinationPath, i.name)) ? be.join(n.destinationPath, i.name) : i.sourcePath;
    if (!je(u))
      return { ok: !1, error: "Backed up file or folder not found on disk." };
    try {
      const h = be.join(c, i.name), d = await $s({
        srcPath: u,
        destPath: h,
        itemId: i.id,
        itemName: i.name,
        mode: "download",
        onProgress: (m) => Mi(m)
      });
      return {
        ok: d.ok,
        savedPath: h,
        error: d.errorSummary ?? void 0
      };
    } catch (h) {
      return {
        ok: !1,
        error: h instanceof Error ? h.message : "Download failed"
      };
    } finally {
      en(1200);
    }
  });
  const r = (t, a) => {
    if (t.backupTargetPath && je(t.backupTargetPath))
      return { path: t.backupTargetPath, source: "backup" };
    if (a) {
      const n = be.join(a, t.name);
      if (je(n))
        return { path: n, source: "backup" };
    }
    return je(t.sourcePath) ? { path: t.sourcePath, source: "source" } : null;
  };
  Ge.handle("filemap:backup-browse", async (t, a, n = "") => {
    const i = await Xe().loadBackupData(), s = i.items.find((c) => c.id === a);
    if (!s)
      return { ok: !1, error: "Backup item not found." };
    if (s.kind !== "folder")
      return { ok: !1, error: "Only folders can be opened." };
    if ((await Qe().getStatus()).role === "employee")
      return Qe().browseBackupFolderFromAdmin(s, n);
    const f = r(s, i.destinationPath);
    if (!f)
      return { ok: !1, error: "Backed up folder not found on disk." };
    try {
      const c = await ku(f.path, n);
      return {
        ok: !0,
        itemName: s.name,
        subPath: c.subPath,
        entries: c.entries,
        source: f.source
      };
    } catch (c) {
      return {
        ok: !1,
        error: c instanceof Error ? c.message : "Failed to open folder."
      };
    }
  }), Ge.handle(
    "filemap:backup-download-entry",
    async (t, a, n, i) => {
      const s = await Xe().loadBackupData(), o = s.items.find((p) => p.id === a);
      if (!o)
        return { ok: !1, error: "Backup item not found." };
      const f = Fr(n);
      if (!f || f.split("/").some((p) => p === ".."))
        return { ok: !1, error: "Invalid file or folder path." };
      const c = f.split("/").pop() ?? o.name, l = ge ?? jt.getFocusedWindow();
      let u = "";
      if (i === "file") {
        const p = {
          title: `Save "${c}"`,
          defaultPath: c
        }, x = l ? await nt.showSaveDialog(l, p) : await nt.showSaveDialog(p);
        if (x.canceled || !x.filePath)
          return { ok: !1, canceled: !0 };
        u = x.filePath;
      } else {
        const p = {
          title: `Save "${c}" To Folder`,
          properties: ["openDirectory", "createDirectory"]
        }, x = l ? await nt.showOpenDialog(l, p) : await nt.showOpenDialog(p);
        if (x.canceled || x.filePaths.length === 0)
          return { ok: !1, canceled: !0 };
        u = x.filePaths[0];
      }
      if ((await Qe().getStatus()).role === "employee")
        return Qe().downloadBackupEntryFromAdmin(o, f, i, u);
      const d = r(o, s.destinationPath);
      if (!d)
        return { ok: !1, error: "Backed up folder not found on disk." };
      const m = Jt(d.path, f);
      if (!m || !je(m))
        return { ok: !1, error: "Selected file or folder not found on disk." };
      try {
        const p = i === "file" ? u : be.join(u, c), x = await $s({
          srcPath: m,
          destPath: p,
          itemId: o.id,
          itemName: c,
          mode: "download",
          onProgress: (v) => Mi(v)
        });
        return {
          ok: x.ok,
          savedPath: p,
          error: x.errorSummary ?? void 0
        };
      } catch (p) {
        return {
          ok: !1,
          error: p instanceof Error ? p.message : "Download failed"
        };
      } finally {
        en(1200);
      }
    }
  ), Ge.handle("filemap:backup-open-dest", async () => {
    const t = await Xe().loadBackupData();
    t.destinationPath && await gs.openPath(t.destinationPath);
  }), Ge.handle("filemap:storage-info", async () => Xe().getStorageInfo()), Ge.handle("filemap:open-data-folder", async () => {
    const t = Xe().getFilesPath();
    gs.showItemInFolder(t);
  }), Ge.handle("filemap:export-bson", async (t, a) => {
    const n = ge ?? jt.getFocusedWindow(), s = {
      title: `Export ${a === "blueprint" ? "Blueprint" : "Files"} as BSON`,
      defaultPath: `${a === "blueprint" ? "blueprint" : "files"}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.bson`,
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, o = n ? await nt.showSaveDialog(n, s) : await nt.showSaveDialog(s);
    return o.canceled || !o.filePath ? { canceled: !0 } : (await Xe().exportToFile(a, o.filePath), { canceled: !1, target: a, filePath: o.filePath });
  }), Ge.handle("filemap:import-bson", async (t, a) => {
    const n = ge ?? jt.getFocusedWindow(), i = {
      title: `Import ${a === "blueprint" ? "Blueprint" : "Files"} BSON`,
      properties: ["openFile"],
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, s = n ? await nt.showOpenDialog(n, i) : await nt.showOpenDialog(i);
    if (s.canceled || s.filePaths.length === 0)
      return { canceled: !0 };
    const o = await Xe().importFromFile(a, s.filePaths[0]);
    return {
      canceled: !1,
      target: a,
      filePath: s.filePaths[0],
      locations: o.locations,
      files: o.files
    };
  }), Ge.handle("filemap:download-sample-excel", async () => {
    const t = ge ?? jt.getFocusedWindow(), a = {
      title: "Save Sample Excel Template",
      defaultPath: "filemap-sample.xlsx",
      filters: [{ name: "Excel Workbook", extensions: ["xlsx"] }]
    }, n = t ? await nt.showSaveDialog(t, a) : await nt.showSaveDialog(a);
    if (n.canceled || !n.filePath)
      return { canceled: !0 };
    const i = [
      { sno: 1, filename: "GST Returns FY 2025-26", "file number": "FIN-014" },
      { sno: 2, filename: "Vendor Invoices Q3", "file number": "VND-089" },
      { sno: 3, filename: "Employee Offer Letters & NDAs", "file number": "HR-021" }
    ], s = Pi.json_to_sheet(i);
    s["!cols"] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }];
    const o = Pi.book_new();
    Pi.book_append_sheet(o, s, "Files");
    const f = Xl(o, { type: "buffer", bookType: "xlsx" });
    return await _e.writeFile(n.filePath, f), { canceled: !1, filePath: n.filePath };
  }), Ge.handle("filemap:export-pdf", async (t, a) => {
    try {
      const n = await Xe().load(), i = _u(n.locations, n.files, a), s = ge ?? jt.getFocusedWindow(), o = {
        title: "Save File Directory as PDF",
        defaultPath: i.suggestedFileName,
        filters: [{ name: "PDF Document", extensions: ["pdf"] }]
      }, f = s ? await nt.showSaveDialog(s, o) : await nt.showSaveDialog(o);
      if (f.canceled || !f.filePath)
        return { ok: !1, canceled: !0 };
      const { fileCount: c } = await pS(
        n.locations,
        n.files,
        a,
        f.filePath
      );
      return { ok: !0, filePath: f.filePath, fileCount: c };
    } catch (n) {
      return {
        ok: !1,
        error: n instanceof Error ? n.message : "Failed to generate PDF"
      };
    }
  }), Ge.handle("filemap:export-labels-pdf", async (t, a) => {
    try {
      if (!a.labels || a.labels.length === 0)
        return { ok: !1, error: "Please add at least one label to print." };
      const n = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), i = a.suggestedFileName || `filemap-labels-${n}.pdf`, s = ge ?? jt.getFocusedWindow(), o = {
        title: "Save Cupboard / Drawer Labels as PDF",
        defaultPath: i,
        filters: [{ name: "PDF Document", extensions: ["pdf"] }]
      }, f = s ? await nt.showSaveDialog(s, o) : await nt.showSaveDialog(o);
      if (f.canceled || !f.filePath)
        return { ok: !1, canceled: !0 };
      const { labelCount: c } = await vS(a, f.filePath);
      return { ok: !0, filePath: f.filePath, fileCount: c };
    } catch (n) {
      return {
        ok: !1,
        error: n instanceof Error ? n.message : "Failed to generate labels PDF"
      };
    }
  }), Ge.handle("filemap:open-pdf", async (t, a) => {
    a && je(a) && await gs.openPath(a);
  }), Ge.handle("filemap:import-excel", async () => {
    const t = ge ?? jt.getFocusedWindow(), a = {
      title: "Upload Excel / CSV File List",
      properties: ["openFile"],
      filters: [
        { name: "Excel & CSV Files", extensions: ["xlsx", "xls", "csv"] }
      ]
    }, n = t ? await nt.showOpenDialog(t, a) : await nt.showOpenDialog(a);
    if (n.canceled || n.filePaths.length === 0)
      return { canceled: !0 };
    const i = n.filePaths[0];
    try {
      const s = await _e.readFile(i), o = t0(s, { type: "buffer" }), f = o.SheetNames[0];
      if (!f)
        return { canceled: !1, filePath: i, error: "Excel file has no sheets." };
      const c = o.Sheets[f], l = Pi.sheet_to_json(c, {
        defval: ""
      }), u = (d) => d.toLowerCase().replace(/[\s._-]+/g, ""), h = [];
      for (const d of l) {
        const m = Object.entries(d);
        let p = "", x = "", v = "";
        for (const [y, g] of m) {
          const b = u(y), _ = String(g ?? "").trim();
          !p && ["sno", "slno", "srno", "serial", "serialno", "serialnumber"].includes(b) ? p = _ : !v && ["filenumber", "fileno", "filecode", "filenum", "fnum", "fno", "docno", "number", "code", "ref", "refno"].includes(b) ? v = _ : !x && ["filename", "name", "title", "particulars", "subject", "description", "details", "document", "documentname", "file"].includes(b) && (x = _);
        }
        if (!x && m.length >= 2) {
          const y = m.map(([, g]) => String(g ?? "").trim()).filter((g) => g !== p && g !== v);
          !p && !v && m.length >= 3 ? (p = y[0] ?? "", x = y[1] ?? "", v = y[2] ?? "") : y.length > 0 && (x = y[0], !v && y.length > 1 && (v = y[1]));
        }
        (x || v) && h.push({
          sno: p,
          title: x || `File ${v}`,
          fileCode: v.toUpperCase()
        });
      }
      return {
        canceled: !1,
        filePath: i,
        fileName: be.basename(i),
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
function ro(e) {
  try {
    or.setLoginItemSettings({
      openAtLogin: e,
      path: process.execPath,
      args: e ? ["--hidden"] : []
    });
  } catch (r) {
    console.error("Failed to update login item settings:", r);
  }
}
function TS() {
  const r = Buffer.alloc(1024);
  for (let t = 0; t < 16; t++)
    for (let a = 0; a < 16; a++) {
      const n = (t * 16 + a) * 4, i = a === 0 || t === 0 || a === 15 || t === 15, s = a >= 5 && a <= 10 && t >= 5 && t <= 10;
      i ? (r[n] = 55, r[n + 1] = 48, r[n + 2] = 163, r[n + 3] = 255) : s ? (r[n] = 255, r[n + 1] = 255, r[n + 2] = 255, r[n + 3] = 255) : (r[n] = 79, r[n + 1] = 70, r[n + 2] = 229, r[n + 3] = 255);
    }
  return Vu.createFromBitmap(r, { width: 16, height: 16 });
}
function Tu() {
  if (!Sa) return;
  const e = () => {
    ge ? (ge.isMaximized() || ge.maximize(), ge.show(), ge.focus()) : li(!1);
  }, r = ju.buildFromTemplate([
    { label: "Open FileMap", click: e },
    {
      label: "Start on System Boot",
      type: "checkbox",
      checked: Ut.autoStartOnBoot,
      click: async (t) => {
        Ut = { ...Ut, autoStartOnBoot: t.checked }, await Xe().saveAppSettings(Ut), ro(Ut.autoStartOnBoot), ge == null || ge.webContents.send("filemap:app-settings-changed", Ut);
      }
    },
    { type: "separator" },
    {
      label: "Quit FileMap",
      click: () => {
        to = !0, Zr == null || Zr.dispose(), or.quit();
      }
    }
  ]);
  Sa.setContextMenu(r);
}
function FS() {
  if (Sa) return;
  const e = TS();
  Sa = new Hu(e), Sa.setToolTip("FileMap — Office File Locator");
  const r = () => {
    ge ? (ge.isMaximized() || ge.maximize(), ge.show(), ge.focus()) : li(!1);
  };
  Tu(), Sa.on("click", r), Sa.on("double-click", r);
}
function li(e = !1) {
  ge = new jt({
    title: "FileMap — Office File Locator",
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: !0,
    fullscreen: !1,
    show: !1,
    backgroundColor: "#f8fafc",
    icon: be.join(process.env.VITE_PUBLIC, "logomain.png"),
    webPreferences: {
      preload: be.join(Su, "preload.mjs")
    }
  }), ge.setMenuBarVisibility(!1), ge.once("ready-to-show", () => {
    e || (ge == null || ge.maximize(), ge == null || ge.show());
  }), ge.on("close", (r) => {
    !to && Ut.runInBackground && (r.preventDefault(), ge == null || ge.hide());
  }), n0 ? ge.loadURL(n0) : ge.loadFile(be.join(Eu, "index.html"));
}
or.on("before-quit", () => {
  to = !0;
});
or.on("window-all-closed", () => {
  process.platform !== "darwin" && !Ut.runInBackground && (Zr == null || Zr.dispose(), or.quit(), ge = null);
});
or.on("activate", () => {
  jt.getAllWindows().length === 0 ? li(!1) : ge == null || ge.show();
});
const bS = or.requestSingleInstanceLock();
bS ? (or.on("second-instance", () => {
  if (!ge) {
    li(!1);
    return;
  }
  ge.isMinimized() && ge.restore(), ge.isMaximized() || ge.maximize(), ge.show(), ge.focus();
}), or.whenReady().then(async () => {
  ES(), Ut = await Xe().loadAppSettings(), ro(Ut.autoStartOnBoot), await Qe().init(), FS();
  const e = process.argv.includes("--hidden") && Ut.runInBackground;
  li(e);
})) : or.quit();
export {
  LS as MAIN_DIST,
  Eu as RENDERER_DIST,
  n0 as VITE_DEV_SERVER_URL
};
