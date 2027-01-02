var ch = Object.defineProperty;
var fh = (e, r, t) => r in e ? ch(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t;
var oe = (e, r, t) => fh(e, typeof r != "symbol" ? r + "" : r, t);
import { app as tr, BrowserWindow as kt, ipcMain as De, dialog as Ge, shell as Li, Tray as lh, nativeImage as uh, Menu as hh } from "electron";
import ge from "node:fs/promises";
import { existsSync as Ke, createWriteStream as Yn, createReadStream as oi, watch as dh } from "node:fs";
import Ee from "node:path";
import { fileURLToPath as ph } from "node:url";
import ws from "node:os";
import mh from "node:zlib";
import Mi from "node:http";
import { pipeline as xh } from "node:stream/promises";
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var rs = {};
rs.version = "0.18.5";
var nf = 1252, gh = [874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 1e4], v0 = {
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
}, y0 = function(e) {
  gh.indexOf(e) != -1 && (nf = v0[0] = e);
};
function wh() {
  y0(1252);
}
var Br = function(e) {
  y0(e);
};
function _0() {
  Br(1200), wh();
}
function ko(e) {
  for (var r = [], t = 0, a = e.length; t < a; ++t) r[t] = e.charCodeAt(t);
  return r;
}
function vh(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t) + (e.charCodeAt(2 * t + 1) << 8));
  return r.join("");
}
function sf(e) {
  for (var r = [], t = 0; t < e.length >> 1; ++t) r[t] = String.fromCharCode(e.charCodeAt(2 * t + 1) + (e.charCodeAt(2 * t) << 8));
  return r.join("");
}
var Hn = function(e) {
  var r = e.charCodeAt(0), t = e.charCodeAt(1);
  return r == 255 && t == 254 ? vh(e.slice(2)) : r == 254 && t == 255 ? sf(e.slice(2)) : r == 65279 ? e.slice(1) : e;
}, Ui = function(r) {
  return String.fromCharCode(r);
}, So = function(r) {
  return String.fromCharCode(r);
}, ci, ma = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function fi(e) {
  for (var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, o = 0, c = 0, f = 0; f < e.length; )
    t = e.charCodeAt(f++), i = t >> 2, a = e.charCodeAt(f++), s = (t & 3) << 4 | a >> 4, n = e.charCodeAt(f++), o = (a & 15) << 2 | n >> 6, c = n & 63, isNaN(a) ? o = c = 64 : isNaN(n) && (c = 64), r += ma.charAt(i) + ma.charAt(s) + ma.charAt(o) + ma.charAt(c);
  return r;
}
function ur(e) {
  var r = "", t = 0, a = 0, n = 0, i = 0, s = 0, o = 0, c = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var f = 0; f < e.length; )
    i = ma.indexOf(e.charAt(f++)), s = ma.indexOf(e.charAt(f++)), t = i << 2 | s >> 4, r += String.fromCharCode(t), o = ma.indexOf(e.charAt(f++)), a = (s & 15) << 4 | o >> 2, o !== 64 && (r += String.fromCharCode(a)), c = ma.indexOf(e.charAt(f++)), n = (o & 3) << 6 | c, c !== 64 && (r += String.fromCharCode(n));
  return r;
}
var Pe = /* @__PURE__ */ function() {
  return typeof Buffer < "u" && typeof process < "u" && typeof process.versions < "u" && !!process.versions.node;
}(), oa = /* @__PURE__ */ function() {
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
function wa(e) {
  return Pe ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
function Eo(e) {
  return Pe ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
var fr = function(r) {
  return Pe ? oa(r, "binary") : r.split("").map(function(t) {
    return t.charCodeAt(0) & 255;
  });
};
function vs(e) {
  if (typeof ArrayBuffer > "u") return fr(e);
  for (var r = new ArrayBuffer(e.length), t = new Uint8Array(r), a = 0; a != e.length; ++a) t[a] = e.charCodeAt(a) & 255;
  return r;
}
function Ea(e) {
  if (Array.isArray(e)) return e.map(function(a) {
    return String.fromCharCode(a);
  }).join("");
  for (var r = [], t = 0; t < e.length; ++t) r[t] = String.fromCharCode(e[t]);
  return r.join("");
}
function yh(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
function k0(e) {
  if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
  if (e instanceof ArrayBuffer) return k0(new Uint8Array(e));
  for (var r = new Array(e.length), t = 0; t < e.length; ++t) r[t] = e[t];
  return r;
}
var It = Pe ? function(e) {
  return Buffer.concat(e.map(function(r) {
    return Buffer.isBuffer(r) ? r : oa(r);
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
function _h(e) {
  for (var r = [], t = 0, a = e.length + 250, n = wa(e.length + 255), i = 0; i < e.length; ++i) {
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
    t > a && (r.push(n.slice(0, t)), t = 0, n = wa(65535), a = 65530);
  }
  return r.push(n.slice(0, t)), It(r);
}
var Qt = /\u0000/g, Vn = /[\u0001-\u0006]/g;
function mn(e) {
  for (var r = "", t = e.length - 1; t >= 0; ) r += e.charAt(t--);
  return r;
}
function Cr(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
function S0(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut(" ", r - t.length) + t;
}
function as(e, r) {
  var t = "" + e;
  return t.length >= r ? t : t + ut(" ", r - t.length);
}
function kh(e, r) {
  var t = "" + Math.round(e);
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
function Sh(e, r) {
  var t = "" + e;
  return t.length >= r ? t : ut("0", r - t.length) + t;
}
var To = /* @__PURE__ */ Math.pow(2, 32);
function en(e, r) {
  if (e > To || e < -To) return kh(e, r);
  var t = Math.round(e);
  return Sh(t, r);
}
function ns(e, r) {
  return r = r || 0, e.length >= 7 + r && (e.charCodeAt(r) | 32) === 103 && (e.charCodeAt(r + 1) | 32) === 101 && (e.charCodeAt(r + 2) | 32) === 110 && (e.charCodeAt(r + 3) | 32) === 101 && (e.charCodeAt(r + 4) | 32) === 114 && (e.charCodeAt(r + 5) | 32) === 97 && (e.charCodeAt(r + 6) | 32) === 108;
}
var bo = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"]
], Os = [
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
function Eh(e) {
  return e || (e = {}), e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "', e;
}
var be = {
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
}, Fo = {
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
}, Th = {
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
function is(e, r, t) {
  for (var a = e < 0 ? -1 : 1, n = e * a, i = 0, s = 1, o = 0, c = 1, f = 0, l = 0, u = Math.floor(n); f < r && (u = Math.floor(n), o = u * s + i, l = u * f + c, !(n - u < 5e-8)); )
    n = 1 / (n - u), i = s, s = o, c = f, f = l;
  if (l > r && (f > r ? (l = c, o = i) : (l = f, o = s)), !t) return [0, a * o, l];
  var d = Math.floor(a * o / l);
  return [d, a * o - d * l, l];
}
function Da(e, r, t) {
  if (e > 2958465 || e < 0) return null;
  var a = e | 0, n = Math.floor(86400 * (e - a)), i = 0, s = [], o = { D: a, T: n, u: 86400 * (e - a) - n, y: 0, m: 0, d: 0, H: 0, M: 0, S: 0, q: 0 };
  if (Math.abs(o.u) < 1e-6 && (o.u = 0), r && r.date1904 && (a += 1462), o.u > 0.9999 && (o.u = 0, ++n == 86400 && (o.T = n = 0, ++a, ++o.D)), a === 60)
    s = t ? [1317, 10, 29] : [1900, 2, 29], i = 3;
  else if (a === 0)
    s = t ? [1317, 8, 29] : [1900, 1, 0], i = 6;
  else {
    a > 60 && --a;
    var c = new Date(1900, 0, 1);
    c.setDate(c.getDate() + a - 1), s = [c.getFullYear(), c.getMonth() + 1, c.getDate()], i = c.getDay(), a < 60 && (i = (i + 6) % 7), t && (i = Ch(c, s));
  }
  return o.y = s[0], o.m = s[1], o.d = s[2], o.S = n % 60, n = Math.floor(n / 60), o.M = n % 60, n = Math.floor(n / 60), o.H = n, o.q = i, o;
}
var of = /* @__PURE__ */ new Date(1899, 11, 31, 0, 0, 0), bh = /* @__PURE__ */ of.getTime(), Fh = /* @__PURE__ */ new Date(1900, 2, 1, 0, 0, 0);
function cf(e, r) {
  var t = /* @__PURE__ */ e.getTime();
  return r ? t -= 1461 * 24 * 60 * 60 * 1e3 : e >= Fh && (t += 24 * 60 * 60 * 1e3), (t - (bh + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ of.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3);
}
function E0(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function Ah(e) {
  return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function Ih(e) {
  var r = e < 0 ? 12 : 11, t = E0(e.toFixed(12));
  return t.length <= r || (t = e.toPrecision(10), t.length <= r) ? t : e.toExponential(5);
}
function Bh(e) {
  var r = E0(e.toFixed(11));
  return r.length > (e < 0 ? 12 : 11) || r === "0" || r === "-0" ? e.toPrecision(6) : r;
}
function li(e) {
  var r = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E), t;
  return r >= -4 && r <= -1 ? t = e.toPrecision(10 + r) : Math.abs(r) <= 9 ? t = Ih(e) : r === 10 ? t = e.toFixed(10).substr(0, 12) : t = Bh(e), E0(Ah(t.toUpperCase()));
}
function za(e, r) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      return e ? "TRUE" : "FALSE";
    case "number":
      return (e | 0) === e ? e.toString(10) : li(e);
    case "undefined":
      return "";
    case "object":
      if (e == null) return "";
      if (e instanceof Date) return Tr(14, cf(e, r && r.date1904), r);
  }
  throw new Error("unsupported value in General format: " + e);
}
function Ch(e, r) {
  r[0] -= 581;
  var t = e.getDay();
  return e < 60 && (t = (t + 6) % 7), t;
}
function Dh(e, r, t, a) {
  var n = "", i = 0, s = 0, o = t.y, c, f = 0;
  switch (e) {
    case 98:
      o = t.y + 543;
    case 121:
      switch (r.length) {
        case 1:
        case 2:
          c = o % 100, f = 2;
          break;
        default:
          c = o % 1e4, f = 4;
          break;
      }
      break;
    case 109:
      switch (r.length) {
        case 1:
        case 2:
          c = t.m, f = r.length;
          break;
        case 3:
          return Os[t.m - 1][1];
        case 5:
          return Os[t.m - 1][0];
        default:
          return Os[t.m - 1][2];
      }
      break;
    case 100:
      switch (r.length) {
        case 1:
        case 2:
          c = t.d, f = r.length;
          break;
        case 3:
          return bo[t.q][0];
        default:
          return bo[t.q][1];
      }
      break;
    case 104:
      switch (r.length) {
        case 1:
        case 2:
          c = 1 + (t.H + 11) % 12, f = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 72:
      switch (r.length) {
        case 1:
        case 2:
          c = t.H, f = r.length;
          break;
        default:
          throw "bad hour format: " + r;
      }
      break;
    case 77:
      switch (r.length) {
        case 1:
        case 2:
          c = t.M, f = r.length;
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
          c = t.D * 24 + t.H;
          break;
        case "[m]":
        case "[mm]":
          c = (t.D * 24 + t.H) * 60 + t.M;
          break;
        case "[s]":
        case "[ss]":
          c = ((t.D * 24 + t.H) * 60 + t.M) * 60 + Math.round(t.S + t.u);
          break;
        default:
          throw "bad abstime format: " + r;
      }
      f = r.length === 3 ? 1 : 2;
      break;
    case 101:
      c = o, f = 1;
      break;
  }
  var l = f > 0 ? Cr(c, f) : "";
  return l;
}
function xa(e) {
  var r = 3;
  if (e.length <= r) return e;
  for (var t = e.length % r, a = e.substr(0, t); t != e.length; t += r) a += (a.length > 0 ? "," : "") + e.substr(t, r);
  return a;
}
var ff = /%/g;
function Nh(e, r, t) {
  var a = r.replace(ff, ""), n = r.length - a.length;
  return ta(e, a, t * Math.pow(10, 2 * n)) + ut("%", n);
}
function Oh(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return ta(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function lf(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + lf(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), t.indexOf("e") === -1) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      for (t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i); t.substr(0, 2) === "0."; )
        t = t.charAt(0) + t.substr(2, n) + "." + t.substr(2 + n), t = t.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
      t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(o, c, f, l) {
      return c + f + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
var uf = /# (\?+)( ?)\/( ?)(\d+)/;
function Ph(e, r, t) {
  var a = parseInt(e[4], 10), n = Math.round(r * a), i = Math.floor(n / a), s = n - i * a, o = a;
  return t + (i === 0 ? "" : "" + i) + " " + (s === 0 ? ut(" ", e[1].length + 1 + e[4].length) : S0(s, e[1].length) + e[2] + "/" + e[3] + Cr(o, e[4].length));
}
function Rh(e, r, t) {
  return t + (r === 0 ? "" : "" + r) + ut(" ", e[1].length + 2 + e[4].length);
}
var hf = /^#*0*\.([0#]+)/, df = /\).*[0#]/, pf = /\(###\) ###\\?-####/;
function Jt(e) {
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
function Ao(e, r) {
  var t = Math.pow(10, r);
  return "" + Math.round(e * t) / t;
}
function Io(e, r) {
  var t = e - Math.floor(e), a = Math.pow(10, r);
  return r < ("" + Math.round(t * a)).length ? 0 : Math.round(t * a);
}
function Lh(e, r) {
  return r < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, r))).length ? 1 : 0;
}
function Mh(e) {
  return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function gr(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(df)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? gr("n", a, t) : "(" + gr("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return Oh(e, r, t);
  if (r.indexOf("%") !== -1) return Nh(e, r, t);
  if (r.indexOf("E") !== -1) return lf(r, t);
  if (r.charCodeAt(0) === 36) return "$" + gr(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, o, c = Math.abs(t), f = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return f + en(c, r.length);
  if (r.match(/^[#?]+$/))
    return n = en(t, 0), n === "0" && (n = ""), n.length > r.length ? n : Jt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(uf)) return Ph(i, c, f);
  if (r.match(/^#+0+$/)) return f + en(c, r.length - r.indexOf("0"));
  if (i = r.match(hf))
    return n = Ao(t, i[1].length).replace(/^([^\.]+)$/, "$1." + Jt(i[1])).replace(/\.$/, "." + Jt(i[1])).replace(/\.(\d*)$/, function(m, p) {
      return "." + p + ut("0", Jt(
        /*::(*/
        i[1]
      ).length - p.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return f + Ao(c, i[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return f + xa(en(c, 0));
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + gr(e, r, -t) : xa("" + (Math.floor(t) + Lh(t, i[1].length))) + "." + Cr(Io(t, i[1].length), i[1].length);
  if (i = r.match(/^#,#*,#0/)) return gr(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = mn(gr(e, r.replace(/[\\-]/g, ""), t)), s = 0, mn(mn(r.replace(/\\/g, "")).replace(/[0#]/g, function(m) {
      return s < n.length ? n.charAt(s++) : m === "0" ? "0" : "";
    }));
  if (r.match(pf))
    return n = gr(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), o = is(c, Math.pow(10, s) - 1, !1), n = "" + f, l = ta(
      "n",
      /*::String(*/
      i[1],
      o[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = as(o[2], s), l.length < i[4].length && (l = Jt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), o = is(c, Math.pow(10, s) - 1, !0), f + (o[0] || (o[1] ? "" : "0")) + " " + (o[1] ? S0(o[1], s) + i[2] + "/" + i[3] + as(o[2], s) : ut(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = en(t, 0), r.length <= n.length ? n : Jt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0?]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, d = r.length - n.length - u;
    return Jt(r.substr(0, u) + n + r.substr(r.length - d));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return s = Io(t, i[1].length), t < 0 ? "-" + gr(e, r, -t) : xa(Mh(t)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(m) {
      return "00," + (m.length < 3 ? Cr(0, 3 - m.length) : "") + m;
    }) + "." + Cr(s, i[1].length);
  switch (r) {
    case "###,##0.00":
      return gr(e, "#,##0.00", t);
    case "###,###":
    case "##,###":
    case "#,###":
      var h = xa(en(c, 0));
      return h !== "0" ? f + h : "";
    case "###,###.00":
      return gr(e, "###,##0.00", t).replace(/^0\./, ".");
    case "#,###.00":
      return gr(e, "#,##0.00", t).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + r + "|");
}
function Uh(e, r, t) {
  for (var a = r.length - 1; r.charCodeAt(a - 1) === 44; ) --a;
  return ta(e, r.substr(0, a), t / Math.pow(10, 3 * (r.length - a)));
}
function $h(e, r, t) {
  var a = r.replace(ff, ""), n = r.length - a.length;
  return ta(e, a, t * Math.pow(10, 2 * n)) + ut("%", n);
}
function mf(e, r) {
  var t, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (r == 0) return "0.0E+0";
    if (r < 0) return "-" + mf(e, -r);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(r) * Math.LOG10E) % n;
    if (i < 0 && (i += n), t = (r / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), !t.match(/[Ee]/)) {
      var s = Math.floor(Math.log(r) * Math.LOG10E);
      t.indexOf(".") === -1 ? t = t.charAt(0) + "." + t.substr(1) + "E+" + (s - t.length + i) : t += "E+" + (s - i), t = t.replace(/\+-/, "-");
    }
    t = t.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(o, c, f, l) {
      return c + f + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else t = r.toExponential(a);
  return e.match(/E\+00$/) && t.match(/e[+-]\d$/) && (t = t.substr(0, t.length - 1) + "0" + t.charAt(t.length - 1)), e.match(/E\-/) && t.match(/e\+/) && (t = t.replace(/e\+/, "e")), t.replace("e", "E");
}
function Mr(e, r, t) {
  if (e.charCodeAt(0) === 40 && !r.match(df)) {
    var a = r.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return t >= 0 ? Mr("n", a, t) : "(" + Mr("n", a, -t) + ")";
  }
  if (r.charCodeAt(r.length - 1) === 44) return Uh(e, r, t);
  if (r.indexOf("%") !== -1) return $h(e, r, t);
  if (r.indexOf("E") !== -1) return mf(r, t);
  if (r.charCodeAt(0) === 36) return "$" + Mr(e, r.substr(r.charAt(1) == " " ? 2 : 1), t);
  var n, i, s, o, c = Math.abs(t), f = t < 0 ? "-" : "";
  if (r.match(/^00+$/)) return f + Cr(c, r.length);
  if (r.match(/^[#?]+$/))
    return n = "" + t, t === 0 && (n = ""), n.length > r.length ? n : Jt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(uf)) return Rh(i, c, f);
  if (r.match(/^#+0+$/)) return f + Cr(c, r.length - r.indexOf("0"));
  if (i = r.match(hf))
    return n = ("" + t).replace(/^([^\.]+)$/, "$1." + Jt(i[1])).replace(/\.$/, "." + Jt(i[1])), n = n.replace(/\.(\d*)$/, function(m, p) {
      return "." + p + ut("0", Jt(i[1]).length - p.length);
    }), r.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (r = r.replace(/^#+([0.])/, "$1"), i = r.match(/^(0*)\.(#*)$/))
    return f + ("" + c).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = r.match(/^#{1,3},##0(\.?)$/)) return f + xa("" + c);
  if (i = r.match(/^#,##0\.([#0]*0)$/))
    return t < 0 ? "-" + Mr(e, r, -t) : xa("" + t) + "." + ut("0", i[1].length);
  if (i = r.match(/^#,#*,#0/)) return Mr(e, r.replace(/^#,#*,/, ""), t);
  if (i = r.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = mn(Mr(e, r.replace(/[\\-]/g, ""), t)), s = 0, mn(mn(r.replace(/\\/g, "")).replace(/[0#]/g, function(m) {
      return s < n.length ? n.charAt(s++) : m === "0" ? "0" : "";
    }));
  if (r.match(pf))
    return n = Mr(e, "##########", t), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = r.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), o = is(c, Math.pow(10, s) - 1, !1), n = "" + f, l = ta(
      "n",
      /*::String(*/
      i[1],
      o[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = as(o[2], s), l.length < i[4].length && (l = Jt(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = r.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), o = is(c, Math.pow(10, s) - 1, !0), f + (o[0] || (o[1] ? "" : "0")) + " " + (o[1] ? S0(o[1], s) + i[2] + "/" + i[3] + as(o[2], s) : ut(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = r.match(/^[#0?]+$/))
    return n = "" + t, r.length <= n.length ? n : Jt(r.substr(0, r.length - n.length)) + n;
  if (i = r.match(/^([#0]+)\.([#0]+)$/)) {
    n = "" + t.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var u = r.indexOf(".") - s, d = r.length - n.length - u;
    return Jt(r.substr(0, u) + n + r.substr(r.length - d));
  }
  if (i = r.match(/^00,000\.([#0]*0)$/))
    return t < 0 ? "-" + Mr(e, r, -t) : xa("" + t).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(m) {
      return "00," + (m.length < 3 ? Cr(0, 3 - m.length) : "") + m;
    }) + "." + Cr(0, i[1].length);
  switch (r) {
    case "###,###":
    case "##,###":
    case "#,###":
      var h = xa("" + c);
      return h !== "0" ? f + h : "";
    default:
      if (r.match(/\.[0#?]*$/)) return Mr(e, r.slice(0, r.lastIndexOf(".")), t) + Jt(r.slice(r.lastIndexOf(".")));
  }
  throw new Error("unsupported format |" + r + "|");
}
function ta(e, r, t) {
  return (t | 0) === t ? Mr(e, r, t) : gr(e, r, t);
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
var xf = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function En(e) {
  for (var r = 0, t = "", a = ""; r < e.length; )
    switch (t = e.charAt(r)) {
      case "G":
        ns(e, r) && (r += 6), r++;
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
        if (a.match(xf)) return !0;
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
function Wh(e, r, t, a) {
  for (var n = [], i = "", s = 0, o = "", c = "t", f, l, u, d = "H"; s < e.length; )
    switch (o = e.charAt(s)) {
      case "G":
        if (!ns(e, s)) throw new Error("unrecognized character " + o + " in " + e);
        n[n.length] = { t: "G", v: "General" }, s += 7;
        break;
      case '"':
        for (i = ""; (u = e.charCodeAt(++s)) !== 34 && s < e.length; ) i += String.fromCharCode(u);
        n[n.length] = { t: "t", v: i }, ++s;
        break;
      case "\\":
        var h = e.charAt(++s), m = h === "(" || h === ")" ? h : "t";
        n[n.length] = { t: m, v: h }, ++s;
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
          if (f == null && (f = Da(r, t, e.charAt(s + 1) === "2"), f == null))
            return "";
          n[n.length] = { t: "X", v: e.substr(s, 2) }, c = o, s += 2;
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
        if (r < 0 || f == null && (f = Da(r, t), f == null))
          return "";
        for (i = o; ++s < e.length && e.charAt(s).toLowerCase() === o; ) i += o;
        o === "m" && c.toLowerCase() === "h" && (o = "M"), o === "h" && (o = d), n[n.length] = { t: o, v: i }, c = o;
        break;
      case "A":
      case "a":
      case "上":
        var p = { t: o, v: o };
        if (f == null && (f = Da(r, t)), e.substr(s, 3).toUpperCase() === "A/P" ? (f != null && (p.v = f.H >= 12 ? "P" : "A"), p.t = "T", d = "h", s += 3) : e.substr(s, 5).toUpperCase() === "AM/PM" ? (f != null && (p.v = f.H >= 12 ? "PM" : "AM"), p.t = "T", s += 5, d = "h") : e.substr(s, 5).toUpperCase() === "上午/下午" ? (f != null && (p.v = f.H >= 12 ? "下午" : "上午"), p.t = "T", s += 5, d = "h") : (p.t = "t", ++s), f == null && p.t === "T") return "";
        n[n.length] = p, c = o;
        break;
      case "[":
        for (i = o; e.charAt(s++) !== "]" && s < e.length; ) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(xf)) {
          if (f == null && (f = Da(r, t), f == null))
            return "";
          n[n.length] = { t: "Z", v: i.toLowerCase() }, c = i.charAt(1);
        } else i.indexOf("$") > -1 && (i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$", En(e) || (n[n.length] = { t: "t", v: i }));
        break;
      case ".":
        if (f != null) {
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
        n[n.length] = { t: o, v: i }, c = o;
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
  var x = 0, w = 0, v;
  for (s = n.length - 1, c = "t"; s >= 0; --s)
    switch (n[s].t) {
      case "h":
      case "H":
        n[s].t = d, c = "h", x < 1 && (x = 1);
        break;
      case "s":
        (v = n[s].v.match(/\.0+$/)) && (w = Math.max(w, v[0].length - 1)), x < 3 && (x = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        c = n[s].t;
        break;
      case "m":
        c === "s" && (n[s].t = "M", x < 2 && (x = 2));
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
      f.u >= 0.5 && (f.u = 0, ++f.S), f.S >= 60 && (f.S = 0, ++f.M), f.M >= 60 && (f.M = 0, ++f.H);
      break;
    case 2:
      f.u >= 0.5 && (f.u = 0, ++f.S), f.S >= 60 && (f.S = 0, ++f.M);
      break;
  }
  var g = "", y;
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
        n[s].v = Dh(n[s].t.charCodeAt(0), n[s].v, f, w), n[s].t = "t";
        break;
      case "n":
      case "?":
        for (y = s + 1; n[y] != null && ((o = n[y].t) === "?" || o === "D" || (o === " " || o === "t") && n[y + 1] != null && (n[y + 1].t === "?" || n[y + 1].t === "t" && n[y + 1].v === "/") || n[s].t === "(" && (o === " " || o === "n" || o === ")") || o === "t" && (n[y].v === "/" || n[y].v === " " && n[y + 1] != null && n[y + 1].t == "?")); )
          n[s].v += n[y].v, n[y] = { v: "", t: ";" }, ++y;
        g += n[s].v, s = y - 1;
        break;
      case "G":
        n[s].t = "t", n[s].v = za(r, t);
        break;
    }
  var _ = "", S, E;
  if (g.length > 0) {
    g.charCodeAt(0) == 40 ? (S = r < 0 && g.charCodeAt(0) === 45 ? -r : r, E = ta("n", g, S)) : (S = r < 0 && a > 1 ? -r : r, E = ta("n", g, S), S < 0 && n[0] && n[0].t == "t" && (E = E.substr(1), n[0].v = "-" + n[0].v)), y = E.length - 1;
    var R = n.length;
    for (s = 0; s < n.length; ++s) if (n[s] != null && n[s].t != "t" && n[s].v.indexOf(".") > -1) {
      R = s;
      break;
    }
    var F = n.length;
    if (R === n.length && E.indexOf("E") === -1) {
      for (s = n.length - 1; s >= 0; --s)
        n[s] == null || "n?".indexOf(n[s].t) === -1 || (y >= n[s].v.length - 1 ? (y -= n[s].v.length, n[s].v = E.substr(y + 1, n[s].v.length)) : y < 0 ? n[s].v = "" : (n[s].v = E.substr(0, y + 1), y = -1), n[s].t = "t", F = s);
      y >= 0 && F < n.length && (n[F].v = E.substr(0, y + 1) + n[F].v);
    } else if (R !== n.length && E.indexOf("E") === -1) {
      for (y = E.indexOf(".") - 1, s = R; s >= 0; --s)
        if (!(n[s] == null || "n?".indexOf(n[s].t) === -1)) {
          for (l = n[s].v.indexOf(".") > -1 && s === R ? n[s].v.indexOf(".") - 1 : n[s].v.length - 1, _ = n[s].v.substr(l + 1); l >= 0; --l)
            y >= 0 && (n[s].v.charAt(l) === "0" || n[s].v.charAt(l) === "#") && (_ = E.charAt(y--) + _);
          n[s].v = _, n[s].t = "t", F = s;
        }
      for (y >= 0 && F < n.length && (n[F].v = E.substr(0, y + 1) + n[F].v), y = E.indexOf(".") + 1, s = R; s < n.length; ++s)
        if (!(n[s] == null || "n?(".indexOf(n[s].t) === -1 && s !== R)) {
          for (l = n[s].v.indexOf(".") > -1 && s === R ? n[s].v.indexOf(".") + 1 : 0, _ = n[s].v.substr(0, l); l < n[s].v.length; ++l)
            y < E.length && (_ += E.charAt(y++));
          n[s].v = _, n[s].t = "t", F = s;
        }
    }
  }
  for (s = 0; s < n.length; ++s) n[s] != null && "n?".indexOf(n[s].t) > -1 && (S = a > 1 && r < 0 && s > 0 && n[s - 1].v === "-" ? -r : r, n[s].v = ta(n[s].t, n[s].v, S), n[s].t = "t");
  var A = "";
  for (s = 0; s !== n.length; ++s) n[s] != null && (A += n[s].v);
  return A;
}
var Bo = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function Co(e, r) {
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
function Hh(e, r) {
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
    var s = t[0].match(Bo), o = t[1].match(Bo);
    return Co(r, s) ? [a, t[0]] : Co(r, o) ? [a, t[1]] : [a, t[s != null && o != null ? 2 : 1]];
  }
  return [a, i];
}
function Tr(e, r, t) {
  t == null && (t = {});
  var a = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && t.dateNF ? a = t.dateNF : a = e;
      break;
    case "number":
      e == 14 && t.dateNF ? a = t.dateNF : a = (t.table != null ? t.table : be)[e], a == null && (a = t.table && t.table[Fo[e]] || be[Fo[e]]), a == null && (a = Th[e] || "General");
      break;
  }
  if (ns(a, 0)) return za(r, t);
  r instanceof Date && (r = cf(r, t.date1904));
  var n = Hh(a, r);
  if (ns(n[1])) return za(r, t);
  if (r === !0) r = "TRUE";
  else if (r === !1) r = "FALSE";
  else if (r === "" || r == null) return "";
  return Wh(n[1], r, t, n[0]);
}
function ra(e, r) {
  if (typeof r != "number") {
    r = +r || -1;
    for (var t = 0; t < 392; ++t) {
      if (be[t] == null) {
        r < 0 && (r = t);
        continue;
      }
      if (be[t] == e) {
        r = t;
        break;
      }
    }
    r < 0 && (r = 391);
  }
  return be[r] = e, r;
}
function ys(e) {
  for (var r = 0; r != 392; ++r)
    e[r] !== void 0 && ra(e[r], r);
}
function Tn() {
  be = Eh();
}
var Vh = {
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
}, gf = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function jh(e) {
  var r = typeof e == "number" ? be[e] : e;
  return r = r.replace(gf, "(\\d+)"), new RegExp("^" + r + "$");
}
function Gh(e, r, t) {
  var a = -1, n = -1, i = -1, s = -1, o = -1, c = -1;
  (r.match(gf) || []).forEach(function(u, d) {
    var h = parseInt(t[d + 1], 10);
    switch (u.toLowerCase().charAt(0)) {
      case "y":
        a = h;
        break;
      case "d":
        i = h;
        break;
      case "h":
        s = h;
        break;
      case "s":
        c = h;
        break;
      case "m":
        s >= 0 ? o = h : n = h;
        break;
    }
  }), c >= 0 && o == -1 && n >= 0 && (o = n, n = -1);
  var f = ("" + (a >= 0 ? a : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (n >= 1 ? n : 1)).slice(-2) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2);
  f.length == 7 && (f = "0" + f), f.length == 8 && (f = "20" + f);
  var l = ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (o >= 0 ? o : 0)).slice(-2) + ":" + ("00" + (c >= 0 ? c : 0)).slice(-2);
  return s == -1 && o == -1 && c == -1 ? f : a == -1 && n == -1 && i == -1 ? l : f + "T" + l;
}
var Xh = /* @__PURE__ */ function() {
  var e = {};
  e.version = "1.2.0";
  function r() {
    for (var E = 0, R = new Array(256), F = 0; F != 256; ++F)
      E = F, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, E = E & 1 ? -306674912 ^ E >>> 1 : E >>> 1, R[F] = E;
    return typeof Int32Array < "u" ? new Int32Array(R) : R;
  }
  var t = r();
  function a(E) {
    var R = 0, F = 0, A = 0, P = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
    for (A = 0; A != 256; ++A) P[A] = E[A];
    for (A = 0; A != 256; ++A)
      for (F = E[A], R = 256 + A; R < 4096; R += 256) F = P[R] = F >>> 8 ^ E[F & 255];
    var N = [];
    for (A = 1; A != 16; ++A) N[A - 1] = typeof Int32Array < "u" ? P.subarray(A * 256, A * 256 + 256) : P.slice(A * 256, A * 256 + 256);
    return N;
  }
  var n = a(t), i = n[0], s = n[1], o = n[2], c = n[3], f = n[4], l = n[5], u = n[6], d = n[7], h = n[8], m = n[9], p = n[10], x = n[11], w = n[12], v = n[13], g = n[14];
  function y(E, R) {
    for (var F = R ^ -1, A = 0, P = E.length; A < P; ) F = F >>> 8 ^ t[(F ^ E.charCodeAt(A++)) & 255];
    return ~F;
  }
  function _(E, R) {
    for (var F = R ^ -1, A = E.length - 15, P = 0; P < A; ) F = g[E[P++] ^ F & 255] ^ v[E[P++] ^ F >> 8 & 255] ^ w[E[P++] ^ F >> 16 & 255] ^ x[E[P++] ^ F >>> 24] ^ p[E[P++]] ^ m[E[P++]] ^ h[E[P++]] ^ d[E[P++]] ^ u[E[P++]] ^ l[E[P++]] ^ f[E[P++]] ^ c[E[P++]] ^ o[E[P++]] ^ s[E[P++]] ^ i[E[P++]] ^ t[E[P++]];
    for (A += 15; P < A; ) F = F >>> 8 ^ t[(F ^ E[P++]) & 255];
    return ~F;
  }
  function S(E, R) {
    for (var F = R ^ -1, A = 0, P = E.length, N = 0, W = 0; A < P; )
      N = E.charCodeAt(A++), N < 128 ? F = F >>> 8 ^ t[(F ^ N) & 255] : N < 2048 ? (F = F >>> 8 ^ t[(F ^ (192 | N >> 6 & 31)) & 255], F = F >>> 8 ^ t[(F ^ (128 | N & 63)) & 255]) : N >= 55296 && N < 57344 ? (N = (N & 1023) + 64, W = E.charCodeAt(A++) & 1023, F = F >>> 8 ^ t[(F ^ (240 | N >> 8 & 7)) & 255], F = F >>> 8 ^ t[(F ^ (128 | N >> 2 & 63)) & 255], F = F >>> 8 ^ t[(F ^ (128 | W >> 6 & 15 | (N & 3) << 4)) & 255], F = F >>> 8 ^ t[(F ^ (128 | W & 63)) & 255]) : (F = F >>> 8 ^ t[(F ^ (224 | N >> 12 & 15)) & 255], F = F >>> 8 ^ t[(F ^ (128 | N >> 6 & 63)) & 255], F = F >>> 8 ^ t[(F ^ (128 | N & 63)) & 255]);
    return ~F;
  }
  return e.table = t, e.bstr = y, e.buf = _, e.str = S, e;
}(), ye = /* @__PURE__ */ function() {
  var r = {};
  r.version = "1.2.1";
  function t(k, I) {
    for (var T = k.split("/"), b = I.split("/"), B = 0, C = 0, j = Math.min(T.length, b.length); B < j; ++B) {
      if (C = T[B].length - b[B].length) return C;
      if (T[B] != b[B]) return T[B] < b[B] ? -1 : 1;
    }
    return T.length - b.length;
  }
  function a(k) {
    if (k.charAt(k.length - 1) == "/") return k.slice(0, -1).indexOf("/") === -1 ? k : a(k.slice(0, -1));
    var I = k.lastIndexOf("/");
    return I === -1 ? k : k.slice(0, I + 1);
  }
  function n(k) {
    if (k.charAt(k.length - 1) == "/") return n(k.slice(0, -1));
    var I = k.lastIndexOf("/");
    return I === -1 ? k : k.slice(I + 1);
  }
  function i(k, I) {
    typeof I == "string" && (I = new Date(I));
    var T = I.getHours();
    T = T << 6 | I.getMinutes(), T = T << 5 | I.getSeconds() >>> 1, k.write_shift(2, T);
    var b = I.getFullYear() - 1980;
    b = b << 4 | I.getMonth() + 1, b = b << 5 | I.getDate(), k.write_shift(2, b);
  }
  function s(k) {
    var I = k.read_shift(2) & 65535, T = k.read_shift(2) & 65535, b = /* @__PURE__ */ new Date(), B = T & 31;
    T >>>= 5;
    var C = T & 15;
    T >>>= 4, b.setMilliseconds(0), b.setFullYear(T + 1980), b.setMonth(C - 1), b.setDate(B);
    var j = I & 31;
    I >>>= 5;
    var Q = I & 63;
    return I >>>= 6, b.setHours(I), b.setMinutes(Q), b.setSeconds(j << 1), b;
  }
  function o(k) {
    Nt(k, 0);
    for (var I = (
      /*::(*/
      {}
    ), T = 0; k.l <= k.length - 4; ) {
      var b = k.read_shift(2), B = k.read_shift(2), C = k.l + B, j = {};
      switch (b) {
        case 21589:
          T = k.read_shift(1), T & 1 && (j.mtime = k.read_shift(4)), B > 5 && (T & 2 && (j.atime = k.read_shift(4)), T & 4 && (j.ctime = k.read_shift(4))), j.mtime && (j.mt = new Date(j.mtime * 1e3));
          break;
      }
      k.l = C, I[b] = j;
    }
    return I;
  }
  var c;
  function f() {
    return c || (c = {});
  }
  function l(k, I) {
    if (k[0] == 80 && k[1] == 75) return _o(k, I);
    if ((k[0] | 32) == 109 && (k[1] | 32) == 105) return rh(k, I);
    if (k.length < 512) throw new Error("CFB file size " + k.length + " < 512");
    var T = 3, b = 512, B = 0, C = 0, j = 0, Q = 0, V = 0, G = [], X = (
      /*::(*/
      k.slice(0, 512)
    );
    Nt(X, 0);
    var ne = u(X);
    switch (T = ne[0], T) {
      case 3:
        b = 512;
        break;
      case 4:
        b = 4096;
        break;
      case 0:
        if (ne[1] == 0) return _o(k, I);
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + T);
    }
    b !== 512 && (X = /*::(*/
    k.slice(0, b), Nt(
      X,
      28
      /* blob.l */
    ));
    var de = k.slice(0, b);
    d(X, T);
    var we = X.read_shift(4, "i");
    if (T === 3 && we !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + we);
    X.l += 4, j = X.read_shift(4, "i"), X.l += 4, X.chk("00100000", "Mini Stream Cutoff Size: "), Q = X.read_shift(4, "i"), B = X.read_shift(4, "i"), V = X.read_shift(4, "i"), C = X.read_shift(4, "i");
    for (var ce = -1, me = 0; me < 109 && (ce = X.read_shift(4, "i"), !(ce < 0)); ++me)
      G[me] = ce;
    var Be = h(k, b);
    x(V, C, Be, b, G);
    var st = v(Be, j, G, b);
    st[j].name = "!Directory", B > 0 && Q !== W && (st[Q].name = "!MiniFAT"), st[G[0]].name = "!FAT", st.fat_addrs = G, st.ssz = b;
    var ot = {}, Pt = [], Pn = [], Rn = [];
    g(j, st, Be, Pt, B, ot, Pn, Q), m(Pn, Rn, Pt), Pt.shift();
    var Ln = {
      FileIndex: Pn,
      FullPaths: Rn
    };
    return I && I.raw && (Ln.raw = { header: de, sectors: Be }), Ln;
  }
  function u(k) {
    if (k[k.l] == 80 && k[k.l + 1] == 75) return [0, 0];
    k.chk(se, "Header Signature: "), k.l += 16;
    var I = k.read_shift(2, "u");
    return [k.read_shift(2, "u"), I];
  }
  function d(k, I) {
    var T = 9;
    switch (k.l += 2, T = k.read_shift(2)) {
      case 9:
        if (I != 3) throw new Error("Sector Shift: Expected 9 saw " + T);
        break;
      case 12:
        if (I != 4) throw new Error("Sector Shift: Expected 12 saw " + T);
        break;
      default:
        throw new Error("Sector Shift: Expected 9 or 12 saw " + T);
    }
    k.chk("0600", "Mini Sector Shift: "), k.chk("000000000000", "Reserved: ");
  }
  function h(k, I) {
    for (var T = Math.ceil(k.length / I) - 1, b = [], B = 1; B < T; ++B) b[B - 1] = k.slice(B * I, (B + 1) * I);
    return b[T - 1] = k.slice(T * I), b;
  }
  function m(k, I, T) {
    for (var b = 0, B = 0, C = 0, j = 0, Q = 0, V = T.length, G = [], X = []; b < V; ++b)
      G[b] = X[b] = b, I[b] = T[b];
    for (; Q < X.length; ++Q)
      b = X[Q], B = k[b].L, C = k[b].R, j = k[b].C, G[b] === b && (B !== -1 && G[B] !== B && (G[b] = G[B]), C !== -1 && G[C] !== C && (G[b] = G[C])), j !== -1 && (G[j] = b), B !== -1 && b != G[b] && (G[B] = G[b], X.lastIndexOf(B) < Q && X.push(B)), C !== -1 && b != G[b] && (G[C] = G[b], X.lastIndexOf(C) < Q && X.push(C));
    for (b = 1; b < V; ++b) G[b] === b && (C !== -1 && G[C] !== C ? G[b] = G[C] : B !== -1 && G[B] !== B && (G[b] = G[B]));
    for (b = 1; b < V; ++b)
      if (k[b].type !== 0) {
        if (Q = b, Q != G[Q]) do
          Q = G[Q], I[b] = I[Q] + "/" + I[b];
        while (Q !== 0 && G[Q] !== -1 && Q != G[Q]);
        G[b] = -1;
      }
    for (I[0] += "/", b = 1; b < V; ++b)
      k[b].type !== 2 && (I[b] += "/");
  }
  function p(k, I, T) {
    for (var b = k.start, B = k.size, C = [], j = b; T && B > 0 && j >= 0; )
      C.push(I.slice(j * N, j * N + N)), B -= N, j = Ia(T, j * 4);
    return C.length === 0 ? Z(0) : It(C).slice(0, k.size);
  }
  function x(k, I, T, b, B) {
    var C = W;
    if (k === W) {
      if (I !== 0) throw new Error("DIFAT chain shorter than expected");
    } else if (k !== -1) {
      var j = T[k], Q = (b >>> 2) - 1;
      if (!j) return;
      for (var V = 0; V < Q && (C = Ia(j, V * 4)) !== W; ++V)
        B.push(C);
      x(Ia(j, b - 4), I - 1, T, b, B);
    }
  }
  function w(k, I, T, b, B) {
    var C = [], j = [];
    B || (B = []);
    var Q = b - 1, V = 0, G = 0;
    for (V = I; V >= 0; ) {
      B[V] = !0, C[C.length] = V, j.push(k[V]);
      var X = T[Math.floor(V * 4 / b)];
      if (G = V * 4 & Q, b < 4 + G) throw new Error("FAT boundary crossed: " + V + " 4 " + b);
      if (!k[X]) break;
      V = Ia(k[X], G);
    }
    return { nodes: C, data: Ho([j]) };
  }
  function v(k, I, T, b) {
    var B = k.length, C = [], j = [], Q = [], V = [], G = b - 1, X = 0, ne = 0, de = 0, we = 0;
    for (X = 0; X < B; ++X)
      if (Q = [], de = X + I, de >= B && (de -= B), !j[de]) {
        V = [];
        var ce = [];
        for (ne = de; ne >= 0; ) {
          ce[ne] = !0, j[ne] = !0, Q[Q.length] = ne, V.push(k[ne]);
          var me = T[Math.floor(ne * 4 / b)];
          if (we = ne * 4 & G, b < 4 + we) throw new Error("FAT boundary crossed: " + ne + " 4 " + b);
          if (!k[me] || (ne = Ia(k[me], we), ce[ne])) break;
        }
        C[de] = { nodes: Q, data: Ho([V]) };
      }
    return C;
  }
  function g(k, I, T, b, B, C, j, Q) {
    for (var V = 0, G = b.length ? 2 : 0, X = I[k].data, ne = 0, de = 0, we; ne < X.length; ne += 128) {
      var ce = (
        /*::(*/
        X.slice(ne, ne + 128)
      );
      Nt(ce, 64), de = ce.read_shift(2), we = C0(ce, 0, de - G), b.push(we);
      var me = {
        name: we,
        type: ce.read_shift(1),
        color: ce.read_shift(1),
        L: ce.read_shift(4, "i"),
        R: ce.read_shift(4, "i"),
        C: ce.read_shift(4, "i"),
        clsid: ce.read_shift(16),
        state: ce.read_shift(4, "i"),
        start: 0,
        size: 0
      }, Be = ce.read_shift(2) + ce.read_shift(2) + ce.read_shift(2) + ce.read_shift(2);
      Be !== 0 && (me.ct = y(ce, ce.l - 8));
      var st = ce.read_shift(2) + ce.read_shift(2) + ce.read_shift(2) + ce.read_shift(2);
      st !== 0 && (me.mt = y(ce, ce.l - 8)), me.start = ce.read_shift(4, "i"), me.size = ce.read_shift(4, "i"), me.size < 0 && me.start < 0 && (me.size = me.type = 0, me.start = W, me.name = ""), me.type === 5 ? (V = me.start, B > 0 && V !== W && (I[V].name = "!StreamData")) : me.size >= 4096 ? (me.storage = "fat", I[me.start] === void 0 && (I[me.start] = w(T, me.start, I.fat_addrs, I.ssz)), I[me.start].name = me.name, me.content = I[me.start].data.slice(0, me.size)) : (me.storage = "minifat", me.size < 0 ? me.size = 0 : V !== W && me.start !== W && I[V] && (me.content = p(me, I[V].data, (I[Q] || {}).data))), me.content && Nt(me.content, 0), C[we] = me, j.push(me);
    }
  }
  function y(k, I) {
    return new Date((cr(k, I + 4) / 1e7 * Math.pow(2, 32) + cr(k, I) / 1e7 - 11644473600) * 1e3);
  }
  function _(k, I) {
    return f(), l(c.readFileSync(k), I);
  }
  function S(k, I) {
    var T = I && I.type;
    switch (T || Pe && Buffer.isBuffer(k) && (T = "buffer"), T || "base64") {
      case "file":
        return _(k, I);
      case "base64":
        return l(fr(ur(k)), I);
      case "binary":
        return l(fr(k), I);
    }
    return l(
      /*::typeof blob == 'string' ? new Buffer(blob, 'utf-8') : */
      k,
      I
    );
  }
  function E(k, I) {
    var T = I || {}, b = T.root || "Root Entry";
    if (k.FullPaths || (k.FullPaths = []), k.FileIndex || (k.FileIndex = []), k.FullPaths.length !== k.FileIndex.length) throw new Error("inconsistent CFB structure");
    k.FullPaths.length === 0 && (k.FullPaths[0] = b + "/", k.FileIndex[0] = { name: b, type: 5 }), T.CLSID && (k.FileIndex[0].clsid = T.CLSID), R(k);
  }
  function R(k) {
    var I = "Sh33tJ5";
    if (!ye.find(k, "/" + I)) {
      var T = Z(4);
      T[0] = 55, T[1] = T[3] = 50, T[2] = 54, k.FileIndex.push({ name: I, type: 2, content: T, size: 4, L: 69, R: 69, C: 69 }), k.FullPaths.push(k.FullPaths[0] + I), F(k);
    }
  }
  function F(k, I) {
    E(k);
    for (var T = !1, b = !1, B = k.FullPaths.length - 1; B >= 0; --B) {
      var C = k.FileIndex[B];
      switch (C.type) {
        case 0:
          b ? T = !0 : (k.FileIndex.pop(), k.FullPaths.pop());
          break;
        case 1:
        case 2:
        case 5:
          b = !0, isNaN(C.R * C.L * C.C) && (T = !0), C.R > -1 && C.L > -1 && C.R == C.L && (T = !0);
          break;
        default:
          T = !0;
          break;
      }
    }
    if (!(!T && !I)) {
      var j = new Date(1987, 1, 19), Q = 0, V = Object.create ? /* @__PURE__ */ Object.create(null) : {}, G = [];
      for (B = 0; B < k.FullPaths.length; ++B)
        V[k.FullPaths[B]] = !0, k.FileIndex[B].type !== 0 && G.push([k.FullPaths[B], k.FileIndex[B]]);
      for (B = 0; B < G.length; ++B) {
        var X = a(G[B][0]);
        b = V[X], b || (G.push([X, {
          name: n(X).replace("/", ""),
          type: 1,
          clsid: ee,
          ct: j,
          mt: j,
          content: null
        }]), V[X] = !0);
      }
      for (G.sort(function(we, ce) {
        return t(we[0], ce[0]);
      }), k.FullPaths = [], k.FileIndex = [], B = 0; B < G.length; ++B)
        k.FullPaths[B] = G[B][0], k.FileIndex[B] = G[B][1];
      for (B = 0; B < G.length; ++B) {
        var ne = k.FileIndex[B], de = k.FullPaths[B];
        if (ne.name = n(de).replace("/", ""), ne.L = ne.R = ne.C = -(ne.color = 1), ne.size = ne.content ? ne.content.length : 0, ne.start = 0, ne.clsid = ne.clsid || ee, B === 0)
          ne.C = G.length > 1 ? 1 : -1, ne.size = 0, ne.type = 5;
        else if (de.slice(-1) == "/") {
          for (Q = B + 1; Q < G.length && a(k.FullPaths[Q]) != de; ++Q) ;
          for (ne.C = Q >= G.length ? -1 : Q, Q = B + 1; Q < G.length && a(k.FullPaths[Q]) != a(de); ++Q) ;
          ne.R = Q >= G.length ? -1 : Q, ne.type = 1;
        } else
          a(k.FullPaths[B + 1] || "") == a(de) && (ne.R = B + 1), ne.type = 2;
      }
    }
  }
  function A(k, I) {
    var T = I || {};
    if (T.fileType == "mad") return ah(k, T);
    switch (F(k), T.fileType) {
      case "zip":
        return Ju(k, T);
    }
    var b = function(we) {
      for (var ce = 0, me = 0, Be = 0; Be < we.FileIndex.length; ++Be) {
        var st = we.FileIndex[Be];
        if (st.content) {
          var ot = st.content.length;
          ot > 0 && (ot < 4096 ? ce += ot + 63 >> 6 : me += ot + 511 >> 9);
        }
      }
      for (var Pt = we.FullPaths.length + 3 >> 2, Pn = ce + 7 >> 3, Rn = ce + 127 >> 7, Ln = Pn + me + Pt + Rn, Aa = Ln + 127 >> 7, Ns = Aa <= 109 ? 0 : Math.ceil((Aa - 109) / 127); Ln + Aa + Ns + 127 >> 7 > Aa; ) Ns = ++Aa <= 109 ? 0 : Math.ceil((Aa - 109) / 127);
      var Gr = [1, Ns, Aa, Rn, Pt, me, ce, 0];
      return we.FileIndex[0].size = ce << 6, Gr[7] = (we.FileIndex[0].start = Gr[0] + Gr[1] + Gr[2] + Gr[3] + Gr[4] + Gr[5]) + (Gr[6] + 7 >> 3), Gr;
    }(k), B = Z(b[7] << 9), C = 0, j = 0;
    {
      for (C = 0; C < 8; ++C) B.write_shift(1, z[C]);
      for (C = 0; C < 8; ++C) B.write_shift(2, 0);
      for (B.write_shift(2, 62), B.write_shift(2, 3), B.write_shift(2, 65534), B.write_shift(2, 9), B.write_shift(2, 6), C = 0; C < 3; ++C) B.write_shift(2, 0);
      for (B.write_shift(4, 0), B.write_shift(4, b[2]), B.write_shift(4, b[0] + b[1] + b[2] + b[3] - 1), B.write_shift(4, 0), B.write_shift(4, 4096), B.write_shift(4, b[3] ? b[0] + b[1] + b[2] - 1 : W), B.write_shift(4, b[3]), B.write_shift(-4, b[1] ? b[0] - 1 : W), B.write_shift(4, b[1]), C = 0; C < 109; ++C) B.write_shift(-4, C < b[2] ? b[1] + C : -1);
    }
    if (b[1])
      for (j = 0; j < b[1]; ++j) {
        for (; C < 236 + j * 127; ++C) B.write_shift(-4, C < b[2] ? b[1] + C : -1);
        B.write_shift(-4, j === b[1] - 1 ? W : j + 1);
      }
    var Q = function(we) {
      for (j += we; C < j - 1; ++C) B.write_shift(-4, C + 1);
      we && (++C, B.write_shift(-4, W));
    };
    for (j = C = 0, j += b[1]; C < j; ++C) B.write_shift(-4, re.DIFSECT);
    for (j += b[2]; C < j; ++C) B.write_shift(-4, re.FATSECT);
    Q(b[3]), Q(b[4]);
    for (var V = 0, G = 0, X = k.FileIndex[0]; V < k.FileIndex.length; ++V)
      X = k.FileIndex[V], X.content && (G = X.content.length, !(G < 4096) && (X.start = j, Q(G + 511 >> 9)));
    for (Q(b[6] + 7 >> 3); B.l & 511; ) B.write_shift(-4, re.ENDOFCHAIN);
    for (j = C = 0, V = 0; V < k.FileIndex.length; ++V)
      X = k.FileIndex[V], X.content && (G = X.content.length, !(!G || G >= 4096) && (X.start = j, Q(G + 63 >> 6)));
    for (; B.l & 511; ) B.write_shift(-4, re.ENDOFCHAIN);
    for (C = 0; C < b[4] << 2; ++C) {
      var ne = k.FullPaths[C];
      if (!ne || ne.length === 0) {
        for (V = 0; V < 17; ++V) B.write_shift(4, 0);
        for (V = 0; V < 3; ++V) B.write_shift(4, -1);
        for (V = 0; V < 12; ++V) B.write_shift(4, 0);
        continue;
      }
      X = k.FileIndex[C], C === 0 && (X.start = X.size ? X.start - 1 : W);
      var de = C === 0 && T.root || X.name;
      if (G = 2 * (de.length + 1), B.write_shift(64, de, "utf16le"), B.write_shift(2, G), B.write_shift(1, X.type), B.write_shift(1, X.color), B.write_shift(-4, X.L), B.write_shift(-4, X.R), B.write_shift(-4, X.C), X.clsid) B.write_shift(16, X.clsid, "hex");
      else for (V = 0; V < 4; ++V) B.write_shift(4, 0);
      B.write_shift(4, X.state || 0), B.write_shift(4, 0), B.write_shift(4, 0), B.write_shift(4, 0), B.write_shift(4, 0), B.write_shift(4, X.start), B.write_shift(4, X.size), B.write_shift(4, 0);
    }
    for (C = 1; C < k.FileIndex.length; ++C)
      if (X = k.FileIndex[C], X.size >= 4096)
        if (B.l = X.start + 1 << 9, Pe && Buffer.isBuffer(X.content))
          X.content.copy(B, B.l, 0, X.size), B.l += X.size + 511 & -512;
        else {
          for (V = 0; V < X.size; ++V) B.write_shift(1, X.content[V]);
          for (; V & 511; ++V) B.write_shift(1, 0);
        }
    for (C = 1; C < k.FileIndex.length; ++C)
      if (X = k.FileIndex[C], X.size > 0 && X.size < 4096)
        if (Pe && Buffer.isBuffer(X.content))
          X.content.copy(B, B.l, 0, X.size), B.l += X.size + 63 & -64;
        else {
          for (V = 0; V < X.size; ++V) B.write_shift(1, X.content[V]);
          for (; V & 63; ++V) B.write_shift(1, 0);
        }
    if (Pe)
      B.l = B.length;
    else
      for (; B.l < B.length; ) B.write_shift(1, 0);
    return B;
  }
  function P(k, I) {
    var T = k.FullPaths.map(function(V) {
      return V.toUpperCase();
    }), b = T.map(function(V) {
      var G = V.split("/");
      return G[G.length - (V.slice(-1) == "/" ? 2 : 1)];
    }), B = !1;
    I.charCodeAt(0) === 47 ? (B = !0, I = T[0].slice(0, -1) + I) : B = I.indexOf("/") !== -1;
    var C = I.toUpperCase(), j = B === !0 ? T.indexOf(C) : b.indexOf(C);
    if (j !== -1) return k.FileIndex[j];
    var Q = !C.match(Vn);
    for (C = C.replace(Qt, ""), Q && (C = C.replace(Vn, "!")), j = 0; j < T.length; ++j)
      if ((Q ? T[j].replace(Vn, "!") : T[j]).replace(Qt, "") == C || (Q ? b[j].replace(Vn, "!") : b[j]).replace(Qt, "") == C) return k.FileIndex[j];
    return null;
  }
  var N = 64, W = -2, se = "d0cf11e0a1b11ae1", z = [208, 207, 17, 224, 161, 177, 26, 225], ee = "00000000000000000000000000000000", re = {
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
  function Ue(k, I, T) {
    f();
    var b = A(k, T);
    c.writeFileSync(I, b);
  }
  function H(k) {
    for (var I = new Array(k.length), T = 0; T < k.length; ++T) I[T] = String.fromCharCode(k[T]);
    return I.join("");
  }
  function Se(k, I) {
    var T = A(k, I);
    switch (I && I.type || "buffer") {
      case "file":
        return f(), c.writeFileSync(I.filename, T), T;
      case "binary":
        return typeof T == "string" ? T : H(T);
      case "base64":
        return fi(typeof T == "string" ? T : H(T));
      case "buffer":
        if (Pe) return Buffer.isBuffer(T) ? T : oa(T);
      case "array":
        return typeof T == "string" ? fr(T) : T;
    }
    return T;
  }
  var Ie;
  function O(k) {
    try {
      var I = k.InflateRaw, T = new I();
      if (T._processChunk(new Uint8Array([3, 0]), T._finishFlushFlag), T.bytesRead) Ie = k;
      else throw new Error("zlib does not expose bytesRead");
    } catch (b) {
      console.error("cannot use native zlib: " + (b.message || b));
    }
  }
  function U(k, I) {
    if (!Ie) return vo(k, I);
    var T = Ie.InflateRaw, b = new T(), B = b._processChunk(k.slice(k.l), b._finishFlushFlag);
    return k.l += b.bytesRead, B;
  }
  function L(k) {
    return Ie ? Ie.deflateRawSync(k) : Re(k);
  }
  var M = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], q = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], fe = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  function le(k) {
    var I = (k << 1 | k << 11) & 139536 | (k << 5 | k << 15) & 558144;
    return (I >> 16 | I >> 8 | I) & 255;
  }
  for (var ie = typeof Uint8Array < "u", ae = ie ? new Uint8Array(256) : [], Oe = 0; Oe < 256; ++Oe) ae[Oe] = le(Oe);
  function D(k, I) {
    var T = ae[k & 255];
    return I <= 8 ? T >>> 8 - I : (T = T << 8 | ae[k >> 8 & 255], I <= 16 ? T >>> 16 - I : (T = T << 8 | ae[k >> 16 & 255], T >>> 24 - I));
  }
  function tt(k, I) {
    var T = I & 7, b = I >>> 3;
    return (k[b] | (T <= 6 ? 0 : k[b + 1] << 8)) >>> T & 3;
  }
  function We(k, I) {
    var T = I & 7, b = I >>> 3;
    return (k[b] | (T <= 5 ? 0 : k[b + 1] << 8)) >>> T & 7;
  }
  function et(k, I) {
    var T = I & 7, b = I >>> 3;
    return (k[b] | (T <= 4 ? 0 : k[b + 1] << 8)) >>> T & 15;
  }
  function $e(k, I) {
    var T = I & 7, b = I >>> 3;
    return (k[b] | (T <= 3 ? 0 : k[b + 1] << 8)) >>> T & 31;
  }
  function pe(k, I) {
    var T = I & 7, b = I >>> 3;
    return (k[b] | (T <= 1 ? 0 : k[b + 1] << 8)) >>> T & 127;
  }
  function pt(k, I, T) {
    var b = I & 7, B = I >>> 3, C = (1 << T) - 1, j = k[B] >>> b;
    return T < 8 - b || (j |= k[B + 1] << 8 - b, T < 16 - b) || (j |= k[B + 2] << 16 - b, T < 24 - b) || (j |= k[B + 3] << 24 - b), j & C;
  }
  function pr(k, I, T) {
    var b = I & 7, B = I >>> 3;
    return b <= 5 ? k[B] |= (T & 7) << b : (k[B] |= T << b & 255, k[B + 1] = (T & 7) >> 8 - b), I + 3;
  }
  function Pr(k, I, T) {
    var b = I & 7, B = I >>> 3;
    return T = (T & 1) << b, k[B] |= T, I + 1;
  }
  function Vr(k, I, T) {
    var b = I & 7, B = I >>> 3;
    return T <<= b, k[B] |= T & 255, T >>>= 8, k[B + 1] = T, I + 8;
  }
  function Nn(k, I, T) {
    var b = I & 7, B = I >>> 3;
    return T <<= b, k[B] |= T & 255, T >>>= 8, k[B + 1] = T & 255, k[B + 2] = T >>> 8, I + 16;
  }
  function la(k, I) {
    var T = k.length, b = 2 * T > I ? 2 * T : I + 5, B = 0;
    if (T >= I) return k;
    if (Pe) {
      var C = Eo(b);
      if (k.copy) k.copy(C);
      else for (; B < k.length; ++B) C[B] = k[B];
      return C;
    } else if (ie) {
      var j = new Uint8Array(b);
      if (j.set) j.set(k);
      else for (; B < T; ++B) j[B] = k[B];
      return j;
    }
    return k.length = b, k;
  }
  function nr(k) {
    for (var I = new Array(k), T = 0; T < k; ++T) I[T] = 0;
    return I;
  }
  function jr(k, I, T) {
    var b = 1, B = 0, C = 0, j = 0, Q = 0, V = k.length, G = ie ? new Uint16Array(32) : nr(32);
    for (C = 0; C < 32; ++C) G[C] = 0;
    for (C = V; C < T; ++C) k[C] = 0;
    V = k.length;
    var X = ie ? new Uint16Array(V) : nr(V);
    for (C = 0; C < V; ++C)
      G[B = k[C]]++, b < B && (b = B), X[C] = 0;
    for (G[0] = 0, C = 1; C <= b; ++C) G[C + 16] = Q = Q + G[C - 1] << 1;
    for (C = 0; C < V; ++C)
      Q = k[C], Q != 0 && (X[C] = G[Q + 16]++);
    var ne = 0;
    for (C = 0; C < V; ++C)
      if (ne = k[C], ne != 0)
        for (Q = D(X[C], b) >> b - ne, j = (1 << b + 4 - ne) - 1; j >= 0; --j)
          I[Q | j << ne] = ne & 15 | C << 4;
    return b;
  }
  var ua = ie ? new Uint16Array(512) : nr(512), On = ie ? new Uint16Array(32) : nr(32);
  if (!ie) {
    for (var Yt = 0; Yt < 512; ++Yt) ua[Yt] = 0;
    for (Yt = 0; Yt < 32; ++Yt) On[Yt] = 0;
  }
  (function() {
    for (var k = [], I = 0; I < 32; I++) k.push(5);
    jr(k, On, 32);
    var T = [];
    for (I = 0; I <= 143; I++) T.push(8);
    for (; I <= 255; I++) T.push(9);
    for (; I <= 279; I++) T.push(7);
    for (; I <= 287; I++) T.push(8);
    jr(T, ua, 288);
  })();
  var Rr = /* @__PURE__ */ function() {
    for (var I = ie ? new Uint8Array(32768) : [], T = 0, b = 0; T < fe.length - 1; ++T)
      for (; b < fe[T + 1]; ++b) I[b] = T;
    for (; b < 32768; ++b) I[b] = 29;
    var B = ie ? new Uint8Array(259) : [];
    for (T = 0, b = 0; T < q.length - 1; ++T)
      for (; b < q[T + 1]; ++b) B[b] = T;
    function C(Q, V) {
      for (var G = 0; G < Q.length; ) {
        var X = Math.min(65535, Q.length - G), ne = G + X == Q.length;
        for (V.write_shift(1, +ne), V.write_shift(2, X), V.write_shift(2, ~X & 65535); X-- > 0; ) V[V.l++] = Q[G++];
      }
      return V.l;
    }
    function j(Q, V) {
      for (var G = 0, X = 0, ne = ie ? new Uint16Array(32768) : []; X < Q.length; ) {
        var de = (
          /* data.length - boff; */
          Math.min(65535, Q.length - X)
        );
        if (de < 10) {
          for (G = pr(V, G, +(X + de == Q.length)), G & 7 && (G += 8 - (G & 7)), V.l = G / 8 | 0, V.write_shift(2, de), V.write_shift(2, ~de & 65535); de-- > 0; ) V[V.l++] = Q[X++];
          G = V.l * 8;
          continue;
        }
        G = pr(V, G, +(X + de == Q.length) + 2);
        for (var we = 0; de-- > 0; ) {
          var ce = Q[X];
          we = (we << 5 ^ ce) & 32767;
          var me = -1, Be = 0;
          if ((me = ne[we]) && (me |= X & -32768, me > X && (me -= 32768), me < X))
            for (; Q[me + Be] == Q[X + Be] && Be < 250; ) ++Be;
          if (Be > 2) {
            ce = B[Be], ce <= 22 ? G = Vr(V, G, ae[ce + 1] >> 1) - 1 : (Vr(V, G, 3), G += 5, Vr(V, G, ae[ce - 23] >> 5), G += 3);
            var st = ce < 8 ? 0 : ce - 4 >> 2;
            st > 0 && (Nn(V, G, Be - q[ce]), G += st), ce = I[X - me], G = Vr(V, G, ae[ce] >> 3), G -= 3;
            var ot = ce < 4 ? 0 : ce - 2 >> 1;
            ot > 0 && (Nn(V, G, X - me - fe[ce]), G += ot);
            for (var Pt = 0; Pt < Be; ++Pt)
              ne[we] = X & 32767, we = (we << 5 ^ Q[X]) & 32767, ++X;
            de -= Be - 1;
          } else
            ce <= 143 ? ce = ce + 48 : G = Pr(V, G, 1), G = Vr(V, G, ae[ce]), ne[we] = X & 32767, ++X;
        }
        G = Vr(V, G, 0) - 1;
      }
      return V.l = (G + 7) / 8 | 0, V.l;
    }
    return function(V, G) {
      return V.length < 8 ? C(V, G) : j(V, G);
    };
  }();
  function Re(k) {
    var I = Z(50 + Math.floor(k.length * 1.1)), T = Rr(k, I);
    return I.slice(0, T);
  }
  var mt = ie ? new Uint16Array(32768) : nr(32768), mr = ie ? new Uint16Array(32768) : nr(32768), Tt = ie ? new Uint16Array(128) : nr(128), Fa = 1, wo = 1;
  function Xu(k, I) {
    var T = $e(k, I) + 257;
    I += 5;
    var b = $e(k, I) + 1;
    I += 5;
    var B = et(k, I) + 4;
    I += 4;
    for (var C = 0, j = ie ? new Uint8Array(19) : nr(19), Q = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], V = 1, G = ie ? new Uint8Array(8) : nr(8), X = ie ? new Uint8Array(8) : nr(8), ne = j.length, de = 0; de < B; ++de)
      j[M[de]] = C = We(k, I), V < C && (V = C), G[C]++, I += 3;
    var we = 0;
    for (G[0] = 0, de = 1; de <= V; ++de) X[de] = we = we + G[de - 1] << 1;
    for (de = 0; de < ne; ++de) (we = j[de]) != 0 && (Q[de] = X[we]++);
    var ce = 0;
    for (de = 0; de < ne; ++de)
      if (ce = j[de], ce != 0) {
        we = ae[Q[de]] >> 8 - ce;
        for (var me = (1 << 7 - ce) - 1; me >= 0; --me) Tt[we | me << ce] = ce & 7 | de << 3;
      }
    var Be = [];
    for (V = 1; Be.length < T + b; )
      switch (we = Tt[pe(k, I)], I += we & 7, we >>>= 3) {
        case 16:
          for (C = 3 + tt(k, I), I += 2, we = Be[Be.length - 1]; C-- > 0; ) Be.push(we);
          break;
        case 17:
          for (C = 3 + We(k, I), I += 3; C-- > 0; ) Be.push(0);
          break;
        case 18:
          for (C = 11 + pe(k, I), I += 7; C-- > 0; ) Be.push(0);
          break;
        default:
          Be.push(we), V < we && (V = we);
          break;
      }
    var st = Be.slice(0, T), ot = Be.slice(T);
    for (de = T; de < 286; ++de) st[de] = 0;
    for (de = b; de < 30; ++de) ot[de] = 0;
    return Fa = jr(st, mt, 286), wo = jr(ot, mr, 30), I;
  }
  function Yu(k, I) {
    if (k[0] == 3 && !(k[1] & 3))
      return [wa(I), 2];
    for (var T = 0, b = 0, B = Eo(I || 1 << 18), C = 0, j = B.length >>> 0, Q = 0, V = 0; !(b & 1); ) {
      if (b = We(k, T), T += 3, b >>> 1)
        b >> 1 == 1 ? (Q = 9, V = 5) : (T = Xu(k, T), Q = Fa, V = wo);
      else {
        T & 7 && (T += 8 - (T & 7));
        var G = k[T >>> 3] | k[(T >>> 3) + 1] << 8;
        if (T += 32, G > 0)
          for (!I && j < C + G && (B = la(B, C + G), j = B.length); G-- > 0; )
            B[C++] = k[T >>> 3], T += 8;
        continue;
      }
      for (; ; ) {
        !I && j < C + 32767 && (B = la(B, C + 32767), j = B.length);
        var X = pt(k, T, Q), ne = b >>> 1 == 1 ? ua[X] : mt[X];
        if (T += ne & 15, ne >>>= 4, !(ne >>> 8 & 255)) B[C++] = ne;
        else {
          if (ne == 256) break;
          ne -= 257;
          var de = ne < 8 ? 0 : ne - 4 >> 2;
          de > 5 && (de = 0);
          var we = C + q[ne];
          de > 0 && (we += pt(k, T, de), T += de), X = pt(k, T, V), ne = b >>> 1 == 1 ? On[X] : mr[X], T += ne & 15, ne >>>= 4;
          var ce = ne < 4 ? 0 : ne - 2 >> 1, me = fe[ne];
          for (ce > 0 && (me += pt(k, T, ce), T += ce), !I && j < we && (B = la(B, we + 100), j = B.length); C < we; )
            B[C] = B[C - me], ++C;
        }
      }
    }
    return I ? [B, T + 7 >>> 3] : [B.slice(0, C), T + 7 >>> 3];
  }
  function vo(k, I) {
    var T = k.slice(k.l || 0), b = Yu(T, I);
    return k.l += b[1], b[0];
  }
  function yo(k, I) {
    if (k)
      typeof console < "u" && console.error(I);
    else throw new Error(I);
  }
  function _o(k, I) {
    var T = (
      /*::(*/
      k
    );
    Nt(T, 0);
    var b = [], B = [], C = {
      FileIndex: b,
      FullPaths: B
    };
    E(C, { root: I.root });
    for (var j = T.length - 4; (T[j] != 80 || T[j + 1] != 75 || T[j + 2] != 5 || T[j + 3] != 6) && j >= 0; ) --j;
    T.l = j + 4, T.l += 4;
    var Q = T.read_shift(2);
    T.l += 6;
    var V = T.read_shift(4);
    for (T.l = V, j = 0; j < Q; ++j) {
      T.l += 20;
      var G = T.read_shift(4), X = T.read_shift(4), ne = T.read_shift(2), de = T.read_shift(2), we = T.read_shift(2);
      T.l += 8;
      var ce = T.read_shift(4), me = o(
        /*::(*/
        T.slice(T.l + ne, T.l + ne + de)
        /*:: :any)*/
      );
      T.l += ne + de + we;
      var Be = T.l;
      T.l = ce + 4, Ku(T, G, X, C, me), T.l = Be;
    }
    return C;
  }
  function Ku(k, I, T, b, B) {
    k.l += 2;
    var C = k.read_shift(2), j = k.read_shift(2), Q = s(k);
    if (C & 8257) throw new Error("Unsupported ZIP encryption");
    for (var V = k.read_shift(4), G = k.read_shift(4), X = k.read_shift(4), ne = k.read_shift(2), de = k.read_shift(2), we = "", ce = 0; ce < ne; ++ce) we += String.fromCharCode(k[k.l++]);
    if (de) {
      var me = o(
        /*::(*/
        k.slice(k.l, k.l + de)
        /*:: :any)*/
      );
      (me[21589] || {}).mt && (Q = me[21589].mt), ((B || {})[21589] || {}).mt && (Q = B[21589].mt);
    }
    k.l += de;
    var Be = k.slice(k.l, k.l + G);
    switch (j) {
      case 8:
        Be = U(k, X);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + j);
    }
    var st = !1;
    C & 8 && (V = k.read_shift(4), V == 134695760 && (V = k.read_shift(4), st = !0), G = k.read_shift(4), X = k.read_shift(4)), G != I && yo(st, "Bad compressed size: " + I + " != " + G), X != T && yo(st, "Bad uncompressed size: " + T + " != " + X), Ds(b, we, Be, { unsafe: !0, mt: Q });
  }
  function Ju(k, I) {
    var T = I || {}, b = [], B = [], C = Z(1), j = T.compression ? 8 : 0, Q = 0, V = 0, G = 0, X = 0, ne = 0, de = k.FullPaths[0], we = de, ce = k.FileIndex[0], me = [], Be = 0;
    for (V = 1; V < k.FullPaths.length; ++V)
      if (we = k.FullPaths[V].slice(de.length), ce = k.FileIndex[V], !(!ce.size || !ce.content || we == "Sh33tJ5")) {
        var st = X, ot = Z(we.length);
        for (G = 0; G < we.length; ++G) ot.write_shift(1, we.charCodeAt(G) & 127);
        ot = ot.slice(0, ot.l), me[ne] = Xh.buf(
          /*::((*/
          ce.content,
          0
        );
        var Pt = ce.content;
        j == 8 && (Pt = L(Pt)), C = Z(30), C.write_shift(4, 67324752), C.write_shift(2, 20), C.write_shift(2, Q), C.write_shift(2, j), ce.mt ? i(C, ce.mt) : C.write_shift(4, 0), C.write_shift(-4, me[ne]), C.write_shift(4, Pt.length), C.write_shift(
          4,
          /*::(*/
          ce.content.length
        ), C.write_shift(2, ot.length), C.write_shift(2, 0), X += C.length, b.push(C), X += ot.length, b.push(ot), X += Pt.length, b.push(Pt), C = Z(46), C.write_shift(4, 33639248), C.write_shift(2, 0), C.write_shift(2, 20), C.write_shift(2, Q), C.write_shift(2, j), C.write_shift(4, 0), C.write_shift(-4, me[ne]), C.write_shift(4, Pt.length), C.write_shift(
          4,
          /*::(*/
          ce.content.length
        ), C.write_shift(2, ot.length), C.write_shift(2, 0), C.write_shift(2, 0), C.write_shift(2, 0), C.write_shift(2, 0), C.write_shift(4, 0), C.write_shift(4, st), Be += C.l, B.push(C), Be += ot.length, B.push(ot), ++ne;
      }
    return C = Z(22), C.write_shift(4, 101010256), C.write_shift(2, 0), C.write_shift(2, 0), C.write_shift(2, ne), C.write_shift(2, ne), C.write_shift(4, Be), C.write_shift(4, X), C.write_shift(2, 0), It([It(b), It(B), C]);
  }
  var Ri = {
    htm: "text/html",
    xml: "text/xml",
    gif: "image/gif",
    jpg: "image/jpeg",
    png: "image/png",
    mso: "application/x-mso",
    thmx: "application/vnd.ms-officetheme",
    sh33tj5: "application/octet-stream"
  };
  function Zu(k, I) {
    if (k.ctype) return k.ctype;
    var T = k.name || "", b = T.match(/\.([^\.]+)$/);
    return b && Ri[b[1]] || I && (b = (T = I).match(/[\.\\]([^\.\\])+$/), b && Ri[b[1]]) ? Ri[b[1]] : "application/octet-stream";
  }
  function Qu(k) {
    for (var I = fi(k), T = [], b = 0; b < I.length; b += 76) T.push(I.slice(b, b + 76));
    return T.join(`\r
`) + `\r
`;
  }
  function qu(k) {
    var I = k.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(G) {
      var X = G.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (X.length == 1 ? "0" + X : X);
    });
    I = I.replace(/ $/mg, "=20").replace(/\t$/mg, "=09"), I.charAt(0) == `
` && (I = "=0D" + I.slice(1)), I = I.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, `
=0A`).replace(/([^\r\n])\n/mg, "$1=0A");
    for (var T = [], b = I.split(`\r
`), B = 0; B < b.length; ++B) {
      var C = b[B];
      if (C.length == 0) {
        T.push("");
        continue;
      }
      for (var j = 0; j < C.length; ) {
        var Q = 76, V = C.slice(j, j + Q);
        V.charAt(Q - 1) == "=" ? Q-- : V.charAt(Q - 2) == "=" ? Q -= 2 : V.charAt(Q - 3) == "=" && (Q -= 3), V = C.slice(j, j + Q), j += Q, j < C.length && (V += "="), T.push(V);
      }
    }
    return T.join(`\r
`);
  }
  function eh(k) {
    for (var I = [], T = 0; T < k.length; ++T) {
      for (var b = k[T]; T <= k.length && b.charAt(b.length - 1) == "="; ) b = b.slice(0, b.length - 1) + k[++T];
      I.push(b);
    }
    for (var B = 0; B < I.length; ++B) I[B] = I[B].replace(/[=][0-9A-Fa-f]{2}/g, function(C) {
      return String.fromCharCode(parseInt(C.slice(1), 16));
    });
    return fr(I.join(`\r
`));
  }
  function th(k, I, T) {
    for (var b = "", B = "", C = "", j, Q = 0; Q < 10; ++Q) {
      var V = I[Q];
      if (!V || V.match(/^\s*$/)) break;
      var G = V.match(/^(.*?):\s*([^\s].*)$/);
      if (G) switch (G[1].toLowerCase()) {
        case "content-location":
          b = G[2].trim();
          break;
        case "content-type":
          C = G[2].trim();
          break;
        case "content-transfer-encoding":
          B = G[2].trim();
          break;
      }
    }
    switch (++Q, B.toLowerCase()) {
      case "base64":
        j = fr(ur(I.slice(Q).join("")));
        break;
      case "quoted-printable":
        j = eh(I.slice(Q));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + B);
    }
    var X = Ds(k, b.slice(T.length), j, { unsafe: !0 });
    C && (X.ctype = C);
  }
  function rh(k, I) {
    if (H(k.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
    var T = I && I.root || "", b = (Pe && Buffer.isBuffer(k) ? k.toString("binary") : H(k)).split(`\r
`), B = 0, C = "";
    for (B = 0; B < b.length; ++B)
      if (C = b[B], !!/^Content-Location:/i.test(C) && (C = C.slice(C.indexOf("file")), T || (T = C.slice(0, C.lastIndexOf("/") + 1)), C.slice(0, T.length) != T))
        for (; T.length > 0 && (T = T.slice(0, T.length - 1), T = T.slice(0, T.lastIndexOf("/") + 1), C.slice(0, T.length) != T); )
          ;
    var j = (b[1] || "").match(/boundary="(.*?)"/);
    if (!j) throw new Error("MAD cannot find boundary");
    var Q = "--" + (j[1] || ""), V = [], G = [], X = {
      FileIndex: V,
      FullPaths: G
    };
    E(X);
    var ne, de = 0;
    for (B = 0; B < b.length; ++B) {
      var we = b[B];
      we !== Q && we !== Q + "--" || (de++ && th(X, b.slice(ne, B), T), ne = B);
    }
    return X;
  }
  function ah(k, I) {
    var T = I || {}, b = T.boundary || "SheetJS";
    b = "------=" + b;
    for (var B = [
      "MIME-Version: 1.0",
      'Content-Type: multipart/related; boundary="' + b.slice(2) + '"',
      "",
      "",
      ""
    ], C = k.FullPaths[0], j = C, Q = k.FileIndex[0], V = 1; V < k.FullPaths.length; ++V)
      if (j = k.FullPaths[V].slice(C.length), Q = k.FileIndex[V], !(!Q.size || !Q.content || j == "Sh33tJ5")) {
        j = j.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(Be) {
          return "_x" + Be.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(Be) {
          return "_u" + Be.charCodeAt(0).toString(16) + "_";
        });
        for (var G = Q.content, X = Pe && Buffer.isBuffer(G) ? G.toString("binary") : H(G), ne = 0, de = Math.min(1024, X.length), we = 0, ce = 0; ce <= de; ++ce) (we = X.charCodeAt(ce)) >= 32 && we < 128 && ++ne;
        var me = ne >= de * 4 / 5;
        B.push(b), B.push("Content-Location: " + (T.root || "file:///C:/SheetJS/") + j), B.push("Content-Transfer-Encoding: " + (me ? "quoted-printable" : "base64")), B.push("Content-Type: " + Zu(Q, j)), B.push(""), B.push(me ? qu(X) : Qu(X));
      }
    return B.push(b + `--\r
`), B.join(`\r
`);
  }
  function nh(k) {
    var I = {};
    return E(I, k), I;
  }
  function Ds(k, I, T, b) {
    var B = b && b.unsafe;
    B || E(k);
    var C = !B && ye.find(k, I);
    if (!C) {
      var j = k.FullPaths[0];
      I.slice(0, j.length) == j ? j = I : (j.slice(-1) != "/" && (j += "/"), j = (j + I).replace("//", "/")), C = { name: n(I), type: 2 }, k.FileIndex.push(C), k.FullPaths.push(j), B || ye.utils.cfb_gc(k);
    }
    return C.content = T, C.size = T ? T.length : 0, b && (b.CLSID && (C.clsid = b.CLSID), b.mt && (C.mt = b.mt), b.ct && (C.ct = b.ct)), C;
  }
  function ih(k, I) {
    E(k);
    var T = ye.find(k, I);
    if (T) {
      for (var b = 0; b < k.FileIndex.length; ++b) if (k.FileIndex[b] == T)
        return k.FileIndex.splice(b, 1), k.FullPaths.splice(b, 1), !0;
    }
    return !1;
  }
  function sh(k, I, T) {
    E(k);
    var b = ye.find(k, I);
    if (b) {
      for (var B = 0; B < k.FileIndex.length; ++B) if (k.FileIndex[B] == b)
        return k.FileIndex[B].name = n(T), k.FullPaths[B] = T, !0;
    }
    return !1;
  }
  function oh(k) {
    F(k, !0);
  }
  return r.find = P, r.read = S, r.parse = l, r.write = Se, r.writeFile = Ue, r.utils = {
    cfb_new: nh,
    cfb_add: Ds,
    cfb_del: ih,
    cfb_mov: sh,
    cfb_gc: oh,
    ReadShift: Kn,
    CheckField: Uf,
    prep_blob: Nt,
    bconcat: It,
    use_zlib: O,
    _deflateRaw: Re,
    _inflateRaw: vo,
    consts: re
  }, r;
}();
function Yh(e) {
  return typeof e == "string" ? vs(e) : Array.isArray(e) ? yh(e) : e;
}
function Ei(e, r, t) {
  if (typeof Deno < "u") {
    if (t && typeof r == "string") switch (t) {
      case "utf8":
        r = new TextEncoder(t).encode(r);
        break;
      case "binary":
        r = vs(r);
        break;
      default:
        throw new Error("Unsupported encoding " + t);
    }
    return Deno.writeFileSync(e, r);
  }
  var a = t == "utf8" ? $r(r) : r;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(a, e);
  if (typeof Blob < "u") {
    var n = new Blob([Yh(a)], { type: "application/octet-stream" });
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
    return o.open("w"), o.encoding = "binary", Array.isArray(r) && (r = Ea(r)), o.write(r), o.close(), r;
  } catch (c) {
    if (!c.message || !c.message.match(/onstruct/)) throw c;
  }
  throw new Error("cannot save file " + e);
}
function Kh(e) {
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
function Do(e, r) {
  for (var t = [], a = dt(e), n = 0; n !== a.length; ++n) t[e[a[n]][r]] == null && (t[e[a[n]][r]] = a[n]);
  return t;
}
function _s(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = t[a];
  return r;
}
function ks(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a) r[e[t[a]]] = parseInt(t[a], 10);
  return r;
}
function Jh(e) {
  for (var r = [], t = dt(e), a = 0; a !== t.length; ++a)
    r[e[t[a]]] == null && (r[e[t[a]]] = []), r[e[t[a]]].push(t[a]);
  return r;
}
var ss = /* @__PURE__ */ new Date(1899, 11, 30, 0, 0, 0);
function Ft(e, r) {
  var t = /* @__PURE__ */ e.getTime(), a = /* @__PURE__ */ ss.getTime() + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ ss.getTimezoneOffset()) * 6e4;
  return (t - a) / (24 * 60 * 60 * 1e3);
}
var wf = /* @__PURE__ */ new Date(), Zh = /* @__PURE__ */ ss.getTime() + (/* @__PURE__ */ wf.getTimezoneOffset() - /* @__PURE__ */ ss.getTimezoneOffset()) * 6e4, No = /* @__PURE__ */ wf.getTimezoneOffset();
function Ss(e) {
  var r = /* @__PURE__ */ new Date();
  return r.setTime(e * 24 * 60 * 60 * 1e3 + Zh), r.getTimezoneOffset() !== No && r.setTime(r.getTime() + (r.getTimezoneOffset() - No) * 6e4), r;
}
function Qh(e) {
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
var Oo = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), vf = /* @__PURE__ */ isNaN(/* @__PURE__ */ Oo.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : Oo, qh = /* @__PURE__ */ vf.getFullYear() == 2017;
function at(e, r) {
  var t = new Date(e);
  if (qh)
    return r > 0 ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3) : r < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3), t;
  if (e instanceof Date) return e;
  if (vf.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
    var a = t.getFullYear();
    return e.indexOf("" + a) > -1 || t.setFullYear(t.getFullYear() + 100), t;
  }
  var n = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"], i = new Date(+n[0], +n[1] - 1, +n[2], +n[3] || 0, +n[4] || 0, +n[5] || 0);
  return e.indexOf("Z") > -1 && (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)), i;
}
function Wa(e, r) {
  if (Pe && Buffer.isBuffer(e)) {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return $r(e.slice(2).toString("utf16le"));
      if (e[1] == 254 && e[2] == 255) return $r(sf(e.slice(2).toString("binary")));
    }
    return e.toString("binary");
  }
  if (typeof TextDecoder < "u") try {
    if (r) {
      if (e[0] == 255 && e[1] == 254) return $r(new TextDecoder("utf-16le").decode(e.slice(2)));
      if (e[0] == 254 && e[1] == 255) return $r(new TextDecoder("utf-16be").decode(e.slice(2)));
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
function nt(e) {
  if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var r = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = nt(e[t]));
  return r;
}
function ut(e, r) {
  for (var t = ""; t.length < r; ) t += e;
  return t;
}
function Nr(e) {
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
var ed = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function vn(e) {
  var r = new Date(e), t = /* @__PURE__ */ new Date(NaN), a = r.getYear(), n = r.getMonth(), i = r.getDate();
  if (isNaN(i)) return t;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), s.length > 3 && ed.indexOf(s) == -1) return t;
  } else if (s.match(/[a-z]/)) return t;
  return a < 0 || a > 8099 ? t : (n > 0 || i > 1) && a != 101 ? r : e.match(/[^-0-9:,\/\\]/) ? t : r;
}
var td = /* @__PURE__ */ function() {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function(t, a, n) {
    if (e || typeof a == "string") return t.split(a);
    for (var i = t.split(a), s = [i[0]], o = 1; o < i.length; ++o)
      s.push(n), s.push(i[o]);
    return s;
  };
}();
function yf(e) {
  return e ? e.content && e.type ? Wa(e.content, !0) : e.data ? Hn(e.data) : e.asNodeBuffer && Pe ? Hn(e.asNodeBuffer().toString("binary")) : e.asBinary ? Hn(e.asBinary()) : e._data && e._data.getContent ? Hn(Wa(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function _f(e) {
  if (!e) return null;
  if (e.data) return ko(e.data);
  if (e.asNodeBuffer && Pe) return e.asNodeBuffer();
  if (e._data && e._data.getContent) {
    var r = e._data.getContent();
    return typeof r == "string" ? ko(r) : Array.prototype.slice.call(r);
  }
  return e.content && e.type ? e.content : null;
}
function rd(e) {
  return e && e.name.slice(-4) === ".bin" ? _f(e) : yf(e);
}
function _r(e, r) {
  for (var t = e.FullPaths || dt(e.files), a = r.toLowerCase().replace(/[\/]/g, "\\"), n = a.replace(/\\/g, "/"), i = 0; i < t.length; ++i) {
    var s = t[i].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (a == s || n == s) return e.files ? e.files[t[i]] : e.FileIndex[i];
  }
  return null;
}
function T0(e, r) {
  var t = _r(e, r);
  if (t == null) throw new Error("Cannot find file " + r + " in zip");
  return t;
}
function St(e, r, t) {
  if (!t) return rd(T0(e, r));
  if (!r) return null;
  try {
    return St(e, r);
  } catch {
    return null;
  }
}
function lr(e, r, t) {
  if (!t) return yf(T0(e, r));
  if (!r) return null;
  try {
    return lr(e, r);
  } catch {
    return null;
  }
}
function ad(e, r, t) {
  return _f(T0(e, r));
}
function Po(e) {
  for (var r = e.FullPaths || dt(e.files), t = [], a = 0; a < r.length; ++a) r[a].slice(-1) != "/" && t.push(r[a].replace(/^Root Entry[\/]/, ""));
  return t.sort();
}
function Ne(e, r, t) {
  if (e.FullPaths) {
    if (typeof t == "string") {
      var a;
      return Pe ? a = oa(t) : a = _h(t), ye.utils.cfb_add(e, r, a);
    }
    ye.utils.cfb_add(e, r, t);
  } else e.file(r, t);
}
function b0() {
  return ye.utils.cfb_new();
}
function kf(e, r) {
  switch (r.type) {
    case "base64":
      return ye.read(e, { type: "base64" });
    case "binary":
      return ye.read(e, { type: "binary" });
    case "buffer":
    case "array":
      return ye.read(e, { type: "buffer" });
  }
  throw new Error("Unrecognized type " + r.type);
}
function jn(e, r) {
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
`, nd = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, Ro = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, id = /<[^>]*>/g, Xt = /* @__PURE__ */ yt.match(Ro) ? Ro : id, sd = /<\w*:/, od = /<(\/?)\w+:/;
function Ae(e, r, t) {
  for (var a = {}, n = 0, i = 0; n !== e.length && !((i = e.charCodeAt(n)) === 32 || i === 10 || i === 13); ++n) ;
  if (r || (a[0] = e.slice(0, n)), n === e.length) return a;
  var s = e.match(nd), o = 0, c = "", f = 0, l = "", u = "", d = 1;
  if (s) for (f = 0; f != s.length; ++f) {
    for (u = s[f], i = 0; i != u.length && u.charCodeAt(i) !== 61; ++i) ;
    for (l = u.slice(0, i).trim(); u.charCodeAt(i + 1) == 32; ) ++i;
    for (d = (n = u.charCodeAt(i + 1)) == 34 || n == 39 ? 1 : 0, c = u.slice(i + 1 + d, u.length - d), o = 0; o != l.length && l.charCodeAt(o) !== 58; ++o) ;
    if (o === l.length)
      l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), a[l] = c, a[l.toLowerCase()] = c;
    else {
      var h = (o === 5 && l.slice(0, 5) === "xmlns" ? "xmlns" : "") + l.slice(o + 1);
      if (a[h] && l.slice(o - 3, o) == "ext") continue;
      a[h] = c, a[h.toLowerCase()] = c;
    }
  }
  return a;
}
function Wr(e) {
  return e.replace(od, "<$1");
}
var Sf = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&"
}, F0 = /* @__PURE__ */ _s(Sf), Ve = /* @__PURE__ */ function() {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, r = /_x([\da-fA-F]{4})_/ig;
  return function t(a) {
    var n = a + "", i = n.indexOf("<![CDATA[");
    if (i == -1) return n.replace(e, function(o, c) {
      return Sf[o] || String.fromCharCode(parseInt(c, o.indexOf("x") > -1 ? 16 : 10)) || o;
    }).replace(r, function(o, c) {
      return String.fromCharCode(parseInt(c, 16));
    });
    var s = n.indexOf("]]>");
    return t(n.slice(0, i)) + n.slice(i + 9, s) + t(n.slice(s + 3));
  };
}(), A0 = /[&<>'"]/g, cd = /[\u0000-\u0008\u000b-\u001f]/g;
function Qe(e) {
  var r = e + "";
  return r.replace(A0, function(t) {
    return F0[t];
  }).replace(cd, function(t) {
    return "_x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + "_";
  });
}
function Lo(e) {
  return Qe(e).replace(/ /g, "_x0020_");
}
var Ef = /[\u0000-\u001f]/g;
function I0(e) {
  var r = e + "";
  return r.replace(A0, function(t) {
    return F0[t];
  }).replace(/\n/g, "<br/>").replace(Ef, function(t) {
    return "&#x" + ("000" + t.charCodeAt(0).toString(16)).slice(-4) + ";";
  });
}
function fd(e) {
  var r = e + "";
  return r.replace(A0, function(t) {
    return F0[t];
  }).replace(Ef, function(t) {
    return "&#x" + t.charCodeAt(0).toString(16).toUpperCase() + ";";
  });
}
var Mo = /* @__PURE__ */ function() {
  var e = /&#(\d+);/g;
  function r(t, a) {
    return String.fromCharCode(parseInt(a, 10));
  }
  return function(a) {
    return a.replace(e, r);
  };
}();
function ld(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function rt(e) {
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
function Ps(e) {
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
function Uo(e) {
  var r = wa(2 * e.length), t, a, n = 1, i = 0, s = 0, o;
  for (a = 0; a < e.length; a += n)
    n = 1, (o = e.charCodeAt(a)) < 128 ? t = o : o < 224 ? (t = (o & 31) * 64 + (e.charCodeAt(a + 1) & 63), n = 2) : o < 240 ? (t = (o & 15) * 4096 + (e.charCodeAt(a + 1) & 63) * 64 + (e.charCodeAt(a + 2) & 63), n = 3) : (n = 4, t = (o & 7) * 262144 + (e.charCodeAt(a + 1) & 63) * 4096 + (e.charCodeAt(a + 2) & 63) * 64 + (e.charCodeAt(a + 3) & 63), t -= 65536, s = 55296 + (t >>> 10 & 1023), t = 56320 + (t & 1023)), s !== 0 && (r[i++] = s & 255, r[i++] = s >>> 8, s = 0), r[i++] = t % 256, r[i++] = t >>> 8;
  return r.slice(0, i).toString("ucs2");
}
function $o(e) {
  return oa(e, "binary").toString("utf8");
}
var $i = "foo bar bazâð£", qe = Pe && (/* @__PURE__ */ $o($i) == /* @__PURE__ */ Ps($i) && $o || /* @__PURE__ */ Uo($i) == /* @__PURE__ */ Ps($i) && Uo) || Ps, $r = Pe ? function(e) {
  return oa(e, "utf8").toString("binary");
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
}, ui = /* @__PURE__ */ function() {
  var e = {};
  return function(t, a) {
    var n = t + "|" + (a || "");
    return e[n] ? e[n] : e[n] = new RegExp("<(?:\\w+:)?" + t + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + t + ">", a || "");
  };
}(), Tf = /* @__PURE__ */ function() {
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
}(), ud = /* @__PURE__ */ function() {
  var e = {};
  return function(t) {
    return e[t] !== void 0 ? e[t] : e[t] = new RegExp("<(?:vt:)?" + t + ">([\\s\\S]*?)</(?:vt:)?" + t + ">", "g");
  };
}(), hd = /<\/?(?:vt:)?variant>/g, dd = /<(?:vt:)([^>]*)>([\s\S]*)</;
function zo(e, r) {
  var t = Ae(e), a = e.match(ud(t.baseType)) || [], n = [];
  if (a.length != t.size) {
    if (r.WTF) throw new Error("unexpected vector length " + a.length + " != " + t.size);
    return n;
  }
  return a.forEach(function(i) {
    var s = i.replace(hd, "").match(dd);
    s && n.push({ v: qe(s[2]), t: s[1] });
  }), n;
}
var bf = /(^\s|\s$|\n)/;
function Ot(e, r) {
  return "<" + e + (r.match(bf) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e + ">";
}
function hi(e) {
  return dt(e).map(function(r) {
    return " " + r + '="' + e[r] + '"';
  }).join("");
}
function ue(e, r, t) {
  return "<" + e + (t != null ? hi(t) : "") + (r != null ? (r.match(bf) ? ' xml:space="preserve"' : "") + ">" + r + "</" + e : "/") + ">";
}
function n0(e, r) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (t) {
    if (r) throw t;
  }
  return "";
}
function pd(e, r) {
  switch (typeof e) {
    case "string":
      var t = ue("vt:lpwstr", Qe(e));
      return t = t.replace(/&quot;/g, "_x0022_"), t;
    case "number":
      return ue((e | 0) == e ? "vt:i4" : "vt:r8", Qe(String(e)));
    case "boolean":
      return ue("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return ue("vt:filetime", n0(e));
  throw new Error("Unable to serialize " + e);
}
function B0(e) {
  if (Pe && /*::typeof Buffer !== "undefined" && d != null && d instanceof Buffer &&*/
  Buffer.isBuffer(e)) return e.toString("utf8");
  if (typeof e == "string") return e;
  if (typeof Uint8Array < "u" && e instanceof Uint8Array) return qe(Ea(k0(e)));
  throw new Error("Bad input format: expected Buffer or string");
}
var di = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, bt = {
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
}, Ya = [
  "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
  "http://purl.oclc.org/ooxml/spreadsheetml/main",
  "http://schemas.microsoft.com/office/excel/2006/main",
  "http://schemas.microsoft.com/office/excel/2006/2"
], or = {
  o: "urn:schemas-microsoft-com:office:office",
  x: "urn:schemas-microsoft-com:office:excel",
  ss: "urn:schemas-microsoft-com:office:spreadsheet",
  dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
  mv: "http://macVmlSchemaUri",
  v: "urn:schemas-microsoft-com:vml",
  html: "http://www.w3.org/TR/REC-html40"
};
function md(e, r) {
  for (var t = 1 - 2 * (e[r + 7] >>> 7), a = ((e[r + 7] & 127) << 4) + (e[r + 6] >>> 4 & 15), n = e[r + 6] & 15, i = 5; i >= 0; --i) n = n * 256 + e[r + i];
  return a == 2047 ? n == 0 ? t * (1 / 0) : NaN : (a == 0 ? a = -1022 : (a -= 1023, n += Math.pow(2, 52)), t * Math.pow(2, a - 52) * n);
}
function xd(e, r, t) {
  var a = (r < 0 || 1 / r == -1 / 0 ? 1 : 0) << 7, n = 0, i = 0, s = a ? -r : r;
  isFinite(s) ? s == 0 ? n = i = 0 : (n = Math.floor(Math.log(s) / Math.LN2), i = s * Math.pow(2, 52 - n), n <= -1023 && (!isFinite(i) || i < Math.pow(2, 52)) ? n = -1022 : (i -= Math.pow(2, 52), n += 1023)) : (n = 2047, i = isNaN(r) ? 26985 : 0);
  for (var o = 0; o <= 5; ++o, i /= 256) e[t + o] = i & 255;
  e[t + 6] = (n & 15) << 4 | i & 15, e[t + 7] = n >> 4 | a;
}
var Wo = function(e) {
  for (var r = [], t = 10240, a = 0; a < e[0].length; ++a) if (e[0][a]) for (var n = 0, i = e[0][a].length; n < i; n += t) r.push.apply(r, e[0][a].slice(n, n + t));
  return r;
}, Ho = Pe ? function(e) {
  return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(r) {
    return Buffer.isBuffer(r) ? r : oa(r);
  })) : Wo(e);
} : Wo, Vo = function(e, r, t) {
  for (var a = [], n = r; n < t; n += 2) a.push(String.fromCharCode(ea(e, n)));
  return a.join("").replace(Qt, "");
}, C0 = Pe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("utf16le", r, t).replace(Qt, "") : Vo(e, r, t);
} : Vo, jo = function(e, r, t) {
  for (var a = [], n = r; n < r + t; ++n) a.push(("0" + e[n].toString(16)).slice(-2));
  return a.join("");
}, Ff = Pe ? function(e, r, t) {
  return Buffer.isBuffer(e) ? e.toString("hex", r, r + t) : jo(e, r, t);
} : jo, Go = function(e, r, t) {
  for (var a = [], n = r; n < t; n++) a.push(String.fromCharCode(fn(e, n)));
  return a.join("");
}, Ti = Pe ? function(r, t, a) {
  return Buffer.isBuffer(r) ? r.toString("utf8", t, a) : Go(r, t, a);
} : Go, Af = function(e, r) {
  var t = cr(e, r);
  return t > 0 ? Ti(e, r + 4, r + 4 + t - 1) : "";
}, If = Af, Bf = function(e, r) {
  var t = cr(e, r);
  return t > 0 ? Ti(e, r + 4, r + 4 + t - 1) : "";
}, Cf = Bf, Df = function(e, r) {
  var t = 2 * cr(e, r);
  return t > 0 ? Ti(e, r + 4, r + 4 + t - 1) : "";
}, Nf = Df, Of = function(r, t) {
  var a = cr(r, t);
  return a > 0 ? C0(r, t + 4, t + 4 + a) : "";
}, Pf = Of, Rf = function(e, r) {
  var t = cr(e, r);
  return t > 0 ? Ti(e, r + 4, r + 4 + t) : "";
}, Lf = Rf, Mf = function(e, r) {
  return md(e, r);
}, os = Mf, D0 = function(r) {
  return Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
};
Pe && (If = function(r, t) {
  if (!Buffer.isBuffer(r)) return Af(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, Cf = function(r, t) {
  if (!Buffer.isBuffer(r)) return Bf(r, t);
  var a = r.readUInt32LE(t);
  return a > 0 ? r.toString("utf8", t + 4, t + 4 + a - 1) : "";
}, Nf = function(r, t) {
  if (!Buffer.isBuffer(r)) return Df(r, t);
  var a = 2 * r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a - 1);
}, Pf = function(r, t) {
  if (!Buffer.isBuffer(r)) return Of(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf16le", t + 4, t + 4 + a);
}, Lf = function(r, t) {
  if (!Buffer.isBuffer(r)) return Rf(r, t);
  var a = r.readUInt32LE(t);
  return r.toString("utf8", t + 4, t + 4 + a);
}, os = function(r, t) {
  return Buffer.isBuffer(r) ? r.readDoubleLE(t) : Mf(r, t);
}, D0 = function(r) {
  return Buffer.isBuffer(r) || Array.isArray(r) || typeof Uint8Array < "u" && r instanceof Uint8Array;
});
var fn = function(e, r) {
  return e[r];
}, ea = function(e, r) {
  return e[r + 1] * 256 + e[r];
}, gd = function(e, r) {
  var t = e[r + 1] * 256 + e[r];
  return t < 32768 ? t : (65535 - t + 1) * -1;
}, cr = function(e, r) {
  return e[r + 3] * (1 << 24) + (e[r + 2] << 16) + (e[r + 1] << 8) + e[r];
}, Ia = function(e, r) {
  return e[r + 3] << 24 | e[r + 2] << 16 | e[r + 1] << 8 | e[r];
}, wd = function(e, r) {
  return e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3];
};
function Kn(e, r) {
  var t = "", a, n, i = [], s, o, c, f;
  switch (r) {
    case "dbcs":
      if (f = this.l, Pe && Buffer.isBuffer(this)) t = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else for (c = 0; c < e; ++c)
        t += String.fromCharCode(ea(this, f)), f += 2;
      e *= 2;
      break;
    case "utf8":
      t = Ti(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2, t = C0(this, this.l, this.l + e);
      break;
    case "wstr":
      return Kn.call(this, e, "dbcs");
    case "lpstr-ansi":
      t = If(this, this.l), e = 4 + cr(this, this.l);
      break;
    case "lpstr-cp":
      t = Cf(this, this.l), e = 4 + cr(this, this.l);
      break;
    case "lpwstr":
      t = Nf(this, this.l), e = 4 + 2 * cr(this, this.l);
      break;
    case "lpp4":
      e = 4 + cr(this, this.l), t = Pf(this, this.l), e & 2 && (e += 2);
      break;
    case "8lpp4":
      e = 4 + cr(this, this.l), t = Lf(this, this.l), e & 3 && (e += 4 - (e & 3));
      break;
    case "cstr":
      for (e = 0, t = ""; (s = fn(this, this.l + e++)) !== 0; ) i.push(Ui(s));
      t = i.join("");
      break;
    case "_wstr":
      for (e = 0, t = ""; (s = ea(this, this.l + e)) !== 0; )
        i.push(Ui(s)), e += 2;
      e += 2, t = i.join("");
      break;
    case "dbcs-cont":
      for (t = "", f = this.l, c = 0; c < e; ++c) {
        if (this.lens && this.lens.indexOf(f) !== -1)
          return s = fn(this, f), this.l = f + 1, o = Kn.call(this, e - c, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + o;
        i.push(Ui(ea(this, f))), f += 2;
      }
      t = i.join(""), e *= 2;
      break;
    case "cpstr":
    case "sbcs-cont":
      for (t = "", f = this.l, c = 0; c != e; ++c) {
        if (this.lens && this.lens.indexOf(f) !== -1)
          return s = fn(this, f), this.l = f + 1, o = Kn.call(this, e - c, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + o;
        i.push(Ui(fn(this, f))), f += 1;
      }
      t = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return a = fn(this, this.l), this.l++, a;
        case 2:
          return a = (r === "i" ? gd : ea)(this, this.l), this.l += 2, a;
        case 4:
        case -4:
          return r === "i" || !(this[this.l + 3] & 128) ? (a = (e > 0 ? Ia : wd)(this, this.l), this.l += 4, a) : (n = cr(this, this.l), this.l += 4, n);
        case 8:
        case -8:
          if (r === "f")
            return e == 8 ? n = os(this, this.l) : n = os([this[this.l + 7], this[this.l + 6], this[this.l + 5], this[this.l + 4], this[this.l + 3], this[this.l + 2], this[this.l + 1], this[this.l + 0]], 0), this.l += 8, n;
          e = 8;
        case 16:
          t = Ff(this, this.l, e);
          break;
      }
  }
  return this.l += e, t;
}
var vd = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255, e[t + 2] = r >>> 16 & 255, e[t + 3] = r >>> 24 & 255;
}, yd = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >> 8 & 255, e[t + 2] = r >> 16 & 255, e[t + 3] = r >> 24 & 255;
}, _d = function(e, r, t) {
  e[t] = r & 255, e[t + 1] = r >>> 8 & 255;
};
function kd(e, r, t) {
  var a = 0, n = 0;
  if (t === "dbcs") {
    for (n = 0; n != r.length; ++n) _d(this, r.charCodeAt(n), this.l + 2 * n);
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
      a = 4, vd(this, r, this.l);
      break;
    case 8:
      if (a = 8, t === "f") {
        xd(this, r, this.l);
        break;
      }
    case 16:
      break;
    case -4:
      a = 4, yd(this, r, this.l);
      break;
  }
  return this.l += a, this;
}
function Uf(e, r) {
  var t = Ff(this, this.l, e.length >> 1);
  if (t !== e) throw new Error(r + "Expected " + e + " saw " + t);
  this.l += e.length >> 1;
}
function Nt(e, r) {
  e.l = r, e.read_shift = /*::(*/
  Kn, e.chk = Uf, e.write_shift = kd;
}
function Gt(e, r) {
  e.l += r;
}
function Z(e) {
  var r = wa(e);
  return Nt(r, 0), r;
}
function ca(e, r, t) {
  if (e) {
    var a, n, i;
    Nt(e, e.l || 0);
    for (var s = e.length, o = 0, c = 0; e.l < s; ) {
      o = e.read_shift(1), o & 128 && (o = (o & 127) + ((e.read_shift(1) & 127) << 7));
      var f = vi[o] || vi[65535];
      for (a = e.read_shift(1), i = a & 127, n = 1; n < 4 && a & 128; ++n) i += ((a = e.read_shift(1)) & 127) << 7 * n;
      c = e.l + i;
      var l = f.f && f.f(e, i, t);
      if (e.l = c, r(l, f, o)) return;
    }
  }
}
function rr() {
  var e = [], r = Pe ? 256 : 2048, t = function(f) {
    var l = Z(f);
    return Nt(l, 0), l;
  }, a = t(r), n = function() {
    a && (a.length > a.l && (a = a.slice(0, a.l), a.l = a.length), a.length > 0 && e.push(a), a = null);
  }, i = function(f) {
    return a && f < a.length - a.l ? a : (n(), a = t(Math.max(f + 1, r)));
  }, s = function() {
    return n(), It(e);
  }, o = function(f) {
    n(), a = f, a.l == null && (a.l = a.length), i(r);
  };
  return { next: i, push: o, end: s, _bufs: e };
}
function te(e, r, t, a) {
  var n = +r, i;
  if (!isNaN(n)) {
    a || (a = vi[n].p || (t || []).length || 0), i = 1 + (n >= 128 ? 1 : 0) + 1, a >= 128 && ++i, a >= 16384 && ++i, a >= 2097152 && ++i;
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
    a > 0 && D0(t) && e.push(t);
  }
}
function Jn(e, r, t) {
  var a = nt(e);
  if (r.s ? (a.cRel && (a.c += r.s.c), a.rRel && (a.r += r.s.r)) : (a.cRel && (a.c += r.c), a.rRel && (a.r += r.r)), !t || t.biff < 12) {
    for (; a.c >= 256; ) a.c -= 256;
    for (; a.r >= 65536; ) a.r -= 65536;
  }
  return a;
}
function Xo(e, r, t) {
  var a = nt(e);
  return a.s = Jn(a.s, r.s, t), a.e = Jn(a.e, r.s, t), a;
}
function Zn(e, r) {
  if (e.cRel && e.c < 0)
    for (e = nt(e); e.c < 0; ) e.c += r > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = nt(e); e.r < 0; ) e.r += r > 8 ? 1048576 : r > 5 ? 65536 : 16384;
  var t = Fe(e);
  return !e.cRel && e.cRel != null && (t = Td(t)), !e.rRel && e.rRel != null && (t = Sd(t)), t;
}
function Rs(e, r) {
  return e.s.r == 0 && !e.s.rRel && e.e.r == (r.biff >= 12 ? 1048575 : r.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + ft(e.s.c) + ":" + (e.e.cRel ? "" : "$") + ft(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (r.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + vt(e.s.r) + ":" + (e.e.rRel ? "" : "$") + vt(e.e.r) : Zn(e.s, r.biff) + ":" + Zn(e.e, r.biff);
}
function N0(e) {
  return parseInt(Ed(e), 10) - 1;
}
function vt(e) {
  return "" + (e + 1);
}
function Sd(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Ed(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function O0(e) {
  for (var r = bd(e), t = 0, a = 0; a !== r.length; ++a) t = 26 * t + r.charCodeAt(a) - 64;
  return t - 1;
}
function ft(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var r = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) r = String.fromCharCode((e - 1) % 26 + 65) + r;
  return r;
}
function Td(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function bd(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Fd(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function lt(e) {
  for (var r = 0, t = 0, a = 0; a < e.length; ++a) {
    var n = e.charCodeAt(a);
    n >= 48 && n <= 57 ? r = 10 * r + (n - 48) : n >= 65 && n <= 90 && (t = 26 * t + (n - 64));
  }
  return { c: t - 1, r: r - 1 };
}
function Fe(e) {
  for (var r = e.c + 1, t = ""; r; r = (r - 1) / 26 | 0) t = String.fromCharCode((r - 1) % 26 + 65) + t;
  return t + (e.r + 1);
}
function ar(e) {
  var r = e.indexOf(":");
  return r == -1 ? { s: lt(e), e: lt(e) } : { s: lt(e.slice(0, r)), e: lt(e.slice(r + 1)) };
}
function Ce(e, r) {
  return typeof r > "u" || typeof r == "number" ? Ce(e.s, e.e) : (typeof e != "string" && (e = Fe(e)), typeof r != "string" && (r = Fe(r)), e == r ? e : e + ":" + r);
}
function je(e) {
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
function Yo(e, r) {
  var t = e.t == "d" && r instanceof Date;
  if (e.z != null) try {
    return e.w = Tr(e.z, t ? Ft(r) : r);
  } catch {
  }
  try {
    return e.w = Tr((e.XF || {}).numFmtId || (t ? 14 : 0), t ? Ft(r) : r);
  } catch {
    return "" + r;
  }
}
function ia(e, r, t) {
  return e == null || e.t == null || e.t == "z" ? "" : e.w !== void 0 ? e.w : (e.t == "d" && !e.z && t && t.dateNF && (e.z = t.dateNF), e.t == "e" ? fa[e.v] || e.v : r == null ? Yo(e, e.v) : Yo(e, r));
}
function Ta(e, r) {
  var t = r && r.sheet ? r.sheet : "Sheet1", a = {};
  return a[t] = e, { SheetNames: [t], Sheets: a };
}
function $f(e, r, t) {
  var a = t || {}, n = e ? Array.isArray(e) : a.dense, i = e || (n ? [] : {}), s = 0, o = 0;
  if (i && a.origin != null) {
    if (typeof a.origin == "number") s = a.origin;
    else {
      var c = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      s = c.r, o = c.c;
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var f = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var l = je(i["!ref"]);
    f.s.c = l.s.c, f.s.r = l.s.r, f.e.c = Math.max(f.e.c, l.e.c), f.e.r = Math.max(f.e.r, l.e.r), s == -1 && (f.e.r = s = l.e.r + 1);
  }
  for (var u = 0; u != r.length; ++u)
    if (r[u]) {
      if (!Array.isArray(r[u])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var d = 0; d != r[u].length; ++d)
        if (!(typeof r[u][d] > "u")) {
          var h = { v: r[u][d] }, m = s + u, p = o + d;
          if (f.s.r > m && (f.s.r = m), f.s.c > p && (f.s.c = p), f.e.r < m && (f.e.r = m), f.e.c < p && (f.e.c = p), r[u][d] && typeof r[u][d] == "object" && !Array.isArray(r[u][d]) && !(r[u][d] instanceof Date)) h = r[u][d];
          else if (Array.isArray(h.v) && (h.f = r[u][d][1], h.v = h.v[0]), h.v === null)
            if (h.f) h.t = "n";
            else if (a.nullError)
              h.t = "e", h.v = 0;
            else if (a.sheetStubs) h.t = "z";
            else continue;
          else typeof h.v == "number" ? h.t = "n" : typeof h.v == "boolean" ? h.t = "b" : h.v instanceof Date ? (h.z = a.dateNF || be[14], a.cellDates ? (h.t = "d", h.w = Tr(h.z, Ft(h.v))) : (h.t = "n", h.v = Ft(h.v), h.w = Tr(h.z, h.v))) : h.t = "s";
          if (n)
            i[m] || (i[m] = []), i[m][p] && i[m][p].z && (h.z = i[m][p].z), i[m][p] = h;
          else {
            var x = Fe({ c: p, r: m });
            i[x] && i[x].z && (h.z = i[x].z), i[x] = h;
          }
        }
    }
  return f.s.c < 1e7 && (i["!ref"] = Ce(f)), i;
}
function bn(e, r) {
  return $f(null, e, r);
}
function Ad(e) {
  return e.read_shift(4, "i");
}
function Or(e, r) {
  return r || (r = Z(4)), r.write_shift(4, e), r;
}
function jt(e) {
  var r = e.read_shift(4);
  return r === 0 ? "" : e.read_shift(r, "dbcs");
}
function Bt(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(4 + 2 * e.length)), r.write_shift(4, e.length), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
function Id(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function Bd(e, r) {
  return r || (r = Z(4)), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function P0(e, r) {
  var t = e.l, a = e.read_shift(1), n = jt(e), i = [], s = { t: n, h: n };
  if (a & 1) {
    for (var o = e.read_shift(4), c = 0; c != o; ++c) i.push(Id(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return e.l = t + r, s;
}
function Cd(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(15 + 4 * e.t.length)), r.write_shift(1, 0), Bt(e.t, r), t ? r.slice(0, r.l) : r;
}
var Dd = P0;
function Nd(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(23 + 4 * e.t.length)), r.write_shift(1, 1), Bt(e.t, r), r.write_shift(4, 1), Bd({}, r), t ? r.slice(0, r.l) : r;
}
function br(e) {
  var r = e.read_shift(4), t = e.read_shift(2);
  return t += e.read_shift(1) << 16, e.l++, { c: r, iStyleRef: t };
}
function Ka(e, r) {
  return r == null && (r = Z(8)), r.write_shift(-4, e.c), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
function Ja(e) {
  var r = e.read_shift(2);
  return r += e.read_shift(1) << 16, e.l++, { c: -1, iStyleRef: r };
}
function Za(e, r) {
  return r == null && (r = Z(4)), r.write_shift(3, e.iStyleRef || e.s), r.write_shift(1, 0), r;
}
var Od = jt, zf = Bt;
function R0(e) {
  var r = e.read_shift(4);
  return r === 0 || r === 4294967295 ? "" : e.read_shift(r, "dbcs");
}
function cs(e, r) {
  var t = !1;
  return r == null && (t = !0, r = Z(127)), r.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && r.write_shift(0, e, "dbcs"), t ? r.slice(0, r.l) : r;
}
var Pd = jt, i0 = R0, L0 = cs;
function M0(e) {
  var r = e.slice(e.l, e.l + 4), t = r[0] & 1, a = r[0] & 2;
  e.l += 4;
  var n = a === 0 ? os([0, 0, 0, 0, r[0] & 252, r[1], r[2], r[3]], 0) : Ia(r, 0) >> 2;
  return t ? n / 100 : n;
}
function Wf(e, r) {
  r == null && (r = Z(4));
  var t = 0, a = 0, n = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? a = 1 : n == (n | 0) && n >= -536870912 && n < 1 << 29 && (a = 1, t = 1), a) r.write_shift(-4, ((t ? n : e) << 2) + (t + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function Hf(e) {
  var r = { s: {}, e: {} };
  return r.s.r = e.read_shift(4), r.e.r = e.read_shift(4), r.s.c = e.read_shift(4), r.e.c = e.read_shift(4), r;
}
function Rd(e, r) {
  return r || (r = Z(16)), r.write_shift(4, e.s.r), r.write_shift(4, e.e.r), r.write_shift(4, e.s.c), r.write_shift(4, e.e.c), r;
}
var Qa = Hf, Fn = Rd;
function Vt(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function Ha(e, r) {
  return (r || Z(8)).write_shift(8, e, "f");
}
function Ld(e) {
  var r = {}, t = e.read_shift(1), a = t >>> 1, n = e.read_shift(1), i = e.read_shift(2, "i"), s = e.read_shift(1), o = e.read_shift(1), c = e.read_shift(1);
  switch (e.l++, a) {
    case 0:
      r.auto = 1;
      break;
    case 1:
      r.index = n;
      var f = Pa[n];
      f && (r.rgb = mi(f));
      break;
    case 2:
      r.rgb = mi([s, o, c]);
      break;
    case 3:
      r.theme = n;
      break;
  }
  return i != 0 && (r.tint = i > 0 ? i / 32767 : i / 32768), r;
}
function fs(e, r) {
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
function Md(e) {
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
function Ud(e, r) {
  r || (r = Z(2));
  var t = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
  return r.write_shift(1, t), r.write_shift(1, 0), r;
}
function Vf(e, r) {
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
function $d(e) {
  return Vf(e, 1);
}
function zd(e) {
  return Vf(e, 2);
}
var U0 = 2, qt = 3, zi = 11, Ko = 12, ls = 19, Wi = 64, Wd = 65, Hd = 71, Vd = 4108, jd = 4126, At = 80, jf = 81, Gd = [At, jf], s0 = {
  /*::[*/
  1: { n: "CodePage", t: U0 },
  /*::[*/
  2: { n: "Category", t: At },
  /*::[*/
  3: { n: "PresentationFormat", t: At },
  /*::[*/
  4: { n: "ByteCount", t: qt },
  /*::[*/
  5: { n: "LineCount", t: qt },
  /*::[*/
  6: { n: "ParagraphCount", t: qt },
  /*::[*/
  7: { n: "SlideCount", t: qt },
  /*::[*/
  8: { n: "NoteCount", t: qt },
  /*::[*/
  9: { n: "HiddenCount", t: qt },
  /*::[*/
  10: { n: "MultimediaClipCount", t: qt },
  /*::[*/
  11: { n: "ScaleCrop", t: zi },
  /*::[*/
  12: {
    n: "HeadingPairs",
    t: Vd
    /* VT_VECTOR | VT_VARIANT */
  },
  /*::[*/
  13: {
    n: "TitlesOfParts",
    t: jd
    /* VT_VECTOR | VT_LPSTR */
  },
  /*::[*/
  14: { n: "Manager", t: At },
  /*::[*/
  15: { n: "Company", t: At },
  /*::[*/
  16: { n: "LinksUpToDate", t: zi },
  /*::[*/
  17: { n: "CharacterCount", t: qt },
  /*::[*/
  19: { n: "SharedDoc", t: zi },
  /*::[*/
  22: { n: "HyperlinksChanged", t: zi },
  /*::[*/
  23: { n: "AppVersion", t: qt, p: "version" },
  /*::[*/
  24: { n: "DigSig", t: Wd },
  /*::[*/
  26: { n: "ContentType", t: At },
  /*::[*/
  27: { n: "ContentStatus", t: At },
  /*::[*/
  28: { n: "Language", t: At },
  /*::[*/
  29: { n: "Version", t: At },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: ls },
  /*::[*/
  2147483651: { n: "Behavior", t: ls },
  /*::[*/
  1919054434: {}
}, o0 = {
  /*::[*/
  1: { n: "CodePage", t: U0 },
  /*::[*/
  2: { n: "Title", t: At },
  /*::[*/
  3: { n: "Subject", t: At },
  /*::[*/
  4: { n: "Author", t: At },
  /*::[*/
  5: { n: "Keywords", t: At },
  /*::[*/
  6: { n: "Comments", t: At },
  /*::[*/
  7: { n: "Template", t: At },
  /*::[*/
  8: { n: "LastAuthor", t: At },
  /*::[*/
  9: { n: "RevNumber", t: At },
  /*::[*/
  10: { n: "EditTime", t: Wi },
  /*::[*/
  11: { n: "LastPrinted", t: Wi },
  /*::[*/
  12: { n: "CreatedDate", t: Wi },
  /*::[*/
  13: { n: "ModifiedDate", t: Wi },
  /*::[*/
  14: { n: "PageCount", t: qt },
  /*::[*/
  15: { n: "WordCount", t: qt },
  /*::[*/
  16: { n: "CharCount", t: qt },
  /*::[*/
  17: { n: "Thumbnail", t: Hd },
  /*::[*/
  18: { n: "Application", t: At },
  /*::[*/
  19: { n: "DocSecurity", t: qt },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: ls },
  /*::[*/
  2147483651: { n: "Behavior", t: ls },
  /*::[*/
  1919054434: {}
}, Jo = {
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
}, Xd = [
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
function Yd(e) {
  return e.map(function(r) {
    return [r >> 16 & 255, r >> 8 & 255, r & 255];
  });
}
var Kd = /* @__PURE__ */ Yd([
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
]), Pa = /* @__PURE__ */ nt(Kd), fa = {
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
}, Gf = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255
}, c0 = {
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
}, Hi = {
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
function $0() {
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
function Jd(e) {
  var r = $0();
  if (!e || !e.match) return r;
  var t = {};
  if ((e.match(Xt) || []).forEach(function(a) {
    var n = Ae(a);
    switch (n[0].replace(sd, "<")) {
      case "<?xml":
        break;
      case "<Types":
        r.xmlns = n["xmlns" + (n[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        t[n.Extension] = n.ContentType;
        break;
      case "<Override":
        r[c0[n.ContentType]] !== void 0 && r[c0[n.ContentType]].push(n.PartName);
        break;
    }
  }), r.xmlns !== bt.CT) throw new Error("Unknown Namespace: " + r.xmlns);
  return r.calcchain = r.calcchains.length > 0 ? r.calcchains[0] : "", r.sst = r.strs.length > 0 ? r.strs[0] : "", r.style = r.styles.length > 0 ? r.styles[0] : "", r.defaults = t, delete r.calcchains, r;
}
function Xf(e, r) {
  var t = Jh(c0), a = [], n;
  a[a.length] = yt, a[a.length] = ue("Types", null, {
    xmlns: bt.CT,
    "xmlns:xsd": bt.xsd,
    "xmlns:xsi": bt.xsi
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
  ].map(function(c) {
    return ue("Default", null, { Extension: c[0], ContentType: c[1] });
  }));
  var i = function(c) {
    e[c] && e[c].length > 0 && (n = e[c][0], a[a.length] = ue("Override", null, {
      PartName: (n[0] == "/" ? "" : "/") + n,
      ContentType: Hi[c][r.bookType] || Hi[c].xlsx
    }));
  }, s = function(c) {
    (e[c] || []).forEach(function(f) {
      a[a.length] = ue("Override", null, {
        PartName: (f[0] == "/" ? "" : "/") + f,
        ContentType: Hi[c][r.bookType] || Hi[c].xlsx
      });
    });
  }, o = function(c) {
    (e[c] || []).forEach(function(f) {
      a[a.length] = ue("Override", null, {
        PartName: (f[0] == "/" ? "" : "/") + f,
        ContentType: t[c][0]
      });
    });
  };
  return i("workbooks"), s("sheets"), s("charts"), o("themes"), ["strs", "styles"].forEach(i), ["coreprops", "extprops", "custprops"].forEach(o), o("vba"), o("comments"), o("threadedcomments"), o("drawings"), s("metadata"), o("people"), a.length > 2 && (a[a.length] = "</Types>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var Me = {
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
function pi(e) {
  var r = e.lastIndexOf("/");
  return e.slice(0, r + 1) + "_rels/" + e.slice(r + 1) + ".rels";
}
function Qn(e, r) {
  var t = { "!id": {} };
  if (!e) return t;
  r.charAt(0) !== "/" && (r = "/" + r);
  var a = {};
  return (e.match(Xt) || []).forEach(function(n) {
    var i = Ae(n);
    if (i[0] === "<Relationship") {
      var s = {};
      s.Type = i.Type, s.Target = i.Target, s.Id = i.Id, i.TargetMode && (s.TargetMode = i.TargetMode);
      var o = i.TargetMode === "External" ? i.Target : jn(i.Target, r);
      t[o] = s, a[i.Id] = s;
    }
  }), t["!id"] = a, t;
}
function xn(e) {
  var r = [yt, ue("Relationships", null, {
    //'xmlns:ns0': XMLNS.RELS,
    xmlns: bt.RELS
  })];
  return dt(e["!id"]).forEach(function(t) {
    r[r.length] = ue("Relationship", null, e["!id"][t]);
  }), r.length > 2 && (r[r.length] = "</Relationships>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function Ze(e, r, t, a, n, i) {
  if (n || (n = {}), e["!id"] || (e["!id"] = {}), e["!idx"] || (e["!idx"] = 1), r < 0) for (r = e["!idx"]; e["!id"]["rId" + r]; ++r)
    ;
  if (e["!idx"] = r + 1, n.Id = "rId" + r, n.Type = a, n.Target = t, [Me.HLINK, Me.XPATH, Me.XMISS].indexOf(n.Type) > -1 && (n.TargetMode = "External"), e["!id"][n.Id]) throw new Error("Cannot rewrite rId " + r);
  return e["!id"][n.Id] = n, e[("/" + n.Target).replace("//", "/")] = n, r;
}
var Zd = "application/vnd.oasis.opendocument.spreadsheet";
function Qd(e, r) {
  for (var t = B0(e), a, n; a = di.exec(t); ) switch (a[3]) {
    case "manifest":
      break;
    case "file-entry":
      if (n = Ae(a[0], !1), n.path == "/" && n.type !== Zd) throw new Error("This OpenDocument is not a spreadsheet");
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
function qd(e) {
  var r = [yt];
  r.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), r.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
  for (var t = 0; t < e.length; ++t) r.push('  <manifest:file-entry manifest:full-path="' + e[t][0] + '" manifest:media-type="' + e[t][1] + `"/>
`);
  return r.push("</manifest:manifest>"), r.join("");
}
function Zo(e, r, t) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (t || "odf") + "#" + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function e1(e, r) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + r + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function t1(e) {
  var r = [yt];
  r.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var t = 0; t != e.length; ++t)
    r.push(Zo(e[t][0], e[t][1])), r.push(e1("", e[t][0]));
  return r.push(Zo("", "Document", "pkg")), r.push("</rdf:RDF>"), r.join("");
}
function Yf() {
  return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + rs.version + "</meta:generator></office:meta></office:document-meta>";
}
var Er = [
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
], r1 = /* @__PURE__ */ function() {
  for (var e = new Array(Er.length), r = 0; r < Er.length; ++r) {
    var t = Er[r], a = "(?:" + t[0].slice(0, t[0].indexOf(":")) + ":)" + t[0].slice(t[0].indexOf(":") + 1);
    e[r] = new RegExp("<" + a + "[^>]*>([\\s\\S]*?)</" + a + ">");
  }
  return e;
}();
function Kf(e) {
  var r = {};
  e = qe(e);
  for (var t = 0; t < Er.length; ++t) {
    var a = Er[t], n = e.match(r1[t]);
    n != null && n.length > 0 && (r[a[1]] = Ve(n[1])), a[2] === "date" && r[a[1]] && (r[a[1]] = at(r[a[1]]));
  }
  return r;
}
function Ls(e, r, t, a, n) {
  n[e] != null || r == null || r === "" || (n[e] = r, r = Qe(r), a[a.length] = t ? ue(e, r, t) : Ot(e, r));
}
function Jf(e, r) {
  var t = r || {}, a = [yt, ue("cp:coreProperties", null, {
    //'xmlns': XMLNS.CORE_PROPS,
    "xmlns:cp": bt.CORE_PROPS,
    "xmlns:dc": bt.dc,
    "xmlns:dcterms": bt.dcterms,
    "xmlns:dcmitype": bt.dcmitype,
    "xmlns:xsi": bt.xsi
  })], n = {};
  if (!e && !t.Props) return a.join("");
  e && (e.CreatedDate != null && Ls("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : n0(e.CreatedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n), e.ModifiedDate != null && Ls("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : n0(e.ModifiedDate, t.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n));
  for (var i = 0; i != Er.length; ++i) {
    var s = Er[i], o = t.Props && t.Props[s[1]] != null ? t.Props[s[1]] : e ? e[s[1]] : null;
    o === !0 ? o = "1" : o === !1 ? o = "0" : typeof o == "number" && (o = String(o)), o != null && Ls(s[0], o, null, a, n);
  }
  return a.length > 2 && (a[a.length] = "</cp:coreProperties>", a[1] = a[1].replace("/>", ">")), a.join("");
}
var Ra = [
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
], Zf = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames"
];
function Qf(e, r, t, a) {
  var n = [];
  if (typeof e == "string") n = zo(e, a);
  else for (var i = 0; i < e.length; ++i) n = n.concat(e[i].map(function(l) {
    return { v: l };
  }));
  var s = typeof r == "string" ? zo(r, a).map(function(l) {
    return l.v;
  }) : r, o = 0, c = 0;
  if (s.length > 0) for (var f = 0; f !== n.length; f += 2) {
    switch (c = +n[f + 1].v, n[f].v) {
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
        t.Worksheets = c, t.SheetNames = s.slice(o, o + c);
        break;
      case "Named Ranges":
      case "Rangos con nombre":
      case "名前付き一覧":
      case "Benannte Bereiche":
      case "Navngivne områder":
        t.NamedRanges = c, t.DefinedNames = s.slice(o, o + c);
        break;
      case "Charts":
      case "Diagramme":
        t.Chartsheets = c, t.ChartNames = s.slice(o, o + c);
        break;
    }
    o += c;
  }
}
function a1(e, r, t) {
  var a = {};
  return r || (r = {}), e = qe(e), Ra.forEach(function(n) {
    var i = (e.match(ui(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        i && (r[n[1]] = Ve(i));
        break;
      case "bool":
        r[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"));
        s && s.length > 0 && (a[n[1]] = s[1]);
        break;
    }
  }), a.HeadingPairs && a.TitlesOfParts && Qf(a.HeadingPairs, a.TitlesOfParts, r, t), r;
}
function qf(e) {
  var r = [], t = ue;
  return e || (e = {}), e.Application = "SheetJS", r[r.length] = yt, r[r.length] = ue("Properties", null, {
    xmlns: bt.EXT_PROPS,
    "xmlns:vt": bt.vt
  }), Ra.forEach(function(a) {
    if (e[a[1]] !== void 0) {
      var n;
      switch (a[2]) {
        case "string":
          n = Qe(String(e[a[1]]));
          break;
        case "bool":
          n = e[a[1]] ? "true" : "false";
          break;
      }
      n !== void 0 && (r[r.length] = t(a[0], n));
    }
  }), r[r.length] = t("HeadingPairs", t("vt:vector", t("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + t("vt:variant", t("vt:i4", String(e.Worksheets))), { size: 2, baseType: "variant" })), r[r.length] = t("TitlesOfParts", t("vt:vector", e.SheetNames.map(function(a) {
    return "<vt:lpstr>" + Qe(a) + "</vt:lpstr>";
  }).join(""), { size: e.Worksheets, baseType: "lpstr" })), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var n1 = /<[^>]+>[^<]*/g;
function i1(e, r) {
  var t = {}, a = "", n = e.match(n1);
  if (n) for (var i = 0; i != n.length; ++i) {
    var s = n[i], o = Ae(s);
    switch (o[0]) {
      case "<?xml":
        break;
      case "<Properties":
        break;
      case "<property":
        a = Ve(o.name);
        break;
      case "</property>":
        a = null;
        break;
      default:
        if (s.indexOf("<vt:") === 0) {
          var c = s.split(">"), f = c[0].slice(4), l = c[1];
          switch (f) {
            case "lpstr":
            case "bstr":
            case "lpwstr":
              t[a] = Ve(l);
              break;
            case "bool":
              t[a] = rt(l);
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
              t[a] = at(l);
              break;
            case "cy":
            case "error":
              t[a] = Ve(l);
              break;
            default:
              if (f.slice(-1) == "/") break;
              r.WTF && typeof console < "u" && console.warn("Unexpected", s, f, c);
          }
        } else if (s.slice(0, 2) !== "</") {
          if (r.WTF) throw new Error(s);
        }
    }
  }
  return t;
}
function el(e) {
  var r = [yt, ue("Properties", null, {
    xmlns: bt.CUST_PROPS,
    "xmlns:vt": bt.vt
  })];
  if (!e) return r.join("");
  var t = 1;
  return dt(e).forEach(function(n) {
    ++t, r[r.length] = ue("property", pd(e[n]), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: t,
      name: Qe(n)
    });
  }), r.length > 2 && (r[r.length] = "</Properties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var f0 = {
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
}, Ms;
function s1(e, r, t) {
  Ms || (Ms = _s(f0)), r = Ms[r] || r, e[r] = t;
}
function o1(e, r) {
  var t = [];
  return dt(f0).map(function(a) {
    for (var n = 0; n < Er.length; ++n) if (Er[n][1] == a) return Er[n];
    for (n = 0; n < Ra.length; ++n) if (Ra[n][1] == a) return Ra[n];
    throw a;
  }).forEach(function(a) {
    if (e[a[1]] != null) {
      var n = r && r.Props && r.Props[a[1]] != null ? r.Props[a[1]] : e[a[1]];
      switch (a[2]) {
        case "date":
          n = new Date(n).toISOString().replace(/\.\d*Z/, "Z");
          break;
      }
      typeof n == "number" ? n = String(n) : n === !0 || n === !1 ? n = n ? "1" : "0" : n instanceof Date && (n = new Date(n).toISOString().replace(/\.\d*Z/, "")), t.push(Ot(f0[a[1]] || a[1], n));
    }
  }), ue("DocumentProperties", t.join(""), { xmlns: or.o });
}
function c1(e, r) {
  var t = ["Worksheets", "SheetNames"], a = "CustomDocumentProperties", n = [];
  return e && dt(e).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      for (var s = 0; s < Er.length; ++s) if (i == Er[s][1]) return;
      for (s = 0; s < Ra.length; ++s) if (i == Ra[s][1]) return;
      for (s = 0; s < t.length; ++s) if (i == t[s]) return;
      var o = e[i], c = "string";
      typeof o == "number" ? (c = "float", o = String(o)) : o === !0 || o === !1 ? (c = "boolean", o = o ? "1" : "0") : o = String(o), n.push(ue(Lo(i), o, { "dt:dt": c }));
    }
  }), r && dt(r).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(r, i) && !(e && Object.prototype.hasOwnProperty.call(e, i))) {
      var s = r[i], o = "string";
      typeof s == "number" ? (o = "float", s = String(s)) : s === !0 || s === !1 ? (o = "boolean", s = s ? "1" : "0") : s instanceof Date ? (o = "dateTime.tz", s = s.toISOString()) : s = String(s), n.push(ue(Lo(i), s, { "dt:dt": o }));
    }
  }), "<" + a + ' xmlns="' + or.o + '">' + n.join("") + "</" + a + ">";
}
function z0(e) {
  var r = e.read_shift(4), t = e.read_shift(4);
  return new Date((t / 1e7 * Math.pow(2, 32) + r / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
}
function f1(e) {
  var r = typeof e == "string" ? new Date(Date.parse(e)) : e, t = r.getTime() / 1e3 + 11644473600, a = t % Math.pow(2, 32), n = (t - a) / Math.pow(2, 32);
  a *= 1e7, n *= 1e7;
  var i = a / Math.pow(2, 32) | 0;
  i > 0 && (a = a % Math.pow(2, 32), n += i);
  var s = Z(8);
  return s.write_shift(4, a), s.write_shift(4, n), s;
}
function tl(e, r, t) {
  var a = e.l, n = e.read_shift(0, "lpstr-cp");
  if (t) for (; e.l - a & 3; ) ++e.l;
  return n;
}
function rl(e, r, t) {
  var a = e.read_shift(0, "lpwstr");
  return a;
}
function al(e, r, t) {
  return r === 31 ? rl(e) : tl(e, r, t);
}
function l0(e, r, t) {
  return al(e, r, t === !1 ? 0 : 4);
}
function l1(e, r) {
  if (!r) throw new Error("VtUnalignedString must have positive length");
  return al(e, r, 0);
}
function u1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) {
    var n = e.l;
    t[a] = e.read_shift(0, "lpwstr").replace(Qt, ""), e.l - n & 2 && (e.l += 2);
  }
  return t;
}
function h1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a != r; ++a) t[a] = e.read_shift(0, "lpstr-cp").replace(Qt, "");
  return t;
}
function d1(e) {
  var r = e.l, t = us(e, jf);
  e[e.l] == 0 && e[e.l + 1] == 0 && e.l - r & 2 && (e.l += 2);
  var a = us(e, qt);
  return [t, a];
}
function p1(e) {
  for (var r = e.read_shift(4), t = [], a = 0; a < r / 2; ++a) t.push(d1(e));
  return t;
}
function Qo(e, r) {
  for (var t = e.read_shift(4), a = {}, n = 0; n != t; ++n) {
    var i = e.read_shift(4), s = e.read_shift(4);
    a[i] = e.read_shift(s, r === 1200 ? "utf16le" : "utf8").replace(Qt, "").replace(Vn, "!"), r === 1200 && s % 2 && (e.l += 2);
  }
  return e.l & 3 && (e.l = e.l >> 3 << 2), a;
}
function nl(e) {
  var r = e.read_shift(4), t = e.slice(e.l, e.l + r);
  return e.l += r, (r & 3) > 0 && (e.l += 4 - (r & 3) & 3), t;
}
function m1(e) {
  var r = {};
  return r.Size = e.read_shift(4), e.l += r.Size + 3 - (r.Size - 1) % 4, r;
}
function us(e, r, t) {
  var a = e.read_shift(2), n, i = t || {};
  if (e.l += 2, r !== Ko && a !== r && Gd.indexOf(r) === -1 && !((r & 65534) == 4126 && (a & 65534) == 4126))
    throw new Error("Expected type " + r + " saw " + a);
  switch (r === Ko ? a : r) {
    case 2:
      return n = e.read_shift(2, "i"), i.raw || (e.l += 2), n;
    case 3:
      return n = e.read_shift(4, "i"), n;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      return n = e.read_shift(4), n;
    case 30:
      return tl(e, a, 4).replace(Qt, "");
    case 31:
      return rl(e);
    case 64:
      return z0(e);
    case 65:
      return nl(e);
    case 71:
      return m1(e);
    case 80:
      return l0(e, a, !i.raw).replace(Qt, "");
    case 81:
      return l1(
        e,
        a
        /*, 4*/
      ).replace(Qt, "");
    case 4108:
      return p1(e);
    case 4126:
    case 4127:
      return a == 4127 ? u1(e) : h1(e);
    default:
      throw new Error("TypedPropertyValue unrecognized type " + r + " " + a);
  }
}
function qo(e, r) {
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
      a = f1(r);
      break;
    case 31:
    case 80:
      for (a = Z(4 + 2 * (r.length + 1) + (r.length % 2 ? 0 : 2)), a.write_shift(4, r.length + 1), a.write_shift(0, r, "dbcs"); a.l != a.length; ) a.write_shift(1, 0);
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + r);
  }
  return It([t, a]);
}
function ec(e, r) {
  var t = e.l, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0, o = 0, c = -1, f = {};
  for (s = 0; s != n; ++s) {
    var l = e.read_shift(4), u = e.read_shift(4);
    i[s] = [l, u + t];
  }
  i.sort(function(v, g) {
    return v[1] - g[1];
  });
  var d = {};
  for (s = 0; s != n; ++s) {
    if (e.l !== i[s][1]) {
      var h = !0;
      if (s > 0 && r) switch (r[i[s - 1][0]].t) {
        case 2:
          e.l + 2 === i[s][1] && (e.l += 2, h = !1);
          break;
        case 80:
          e.l <= i[s][1] && (e.l = i[s][1], h = !1);
          break;
        case 4108:
          e.l <= i[s][1] && (e.l = i[s][1], h = !1);
          break;
      }
      if ((!r || s == 0) && e.l <= i[s][1] && (h = !1, e.l = i[s][1]), h) throw new Error("Read Error: Expected address " + i[s][1] + " at " + e.l + " :" + s);
    }
    if (r) {
      var m = r[i[s][0]];
      if (d[m.n] = us(e, m.t, { raw: !0 }), m.p === "version" && (d[m.n] = String(d[m.n] >> 16) + "." + ("0000" + String(d[m.n] & 65535)).slice(-4)), m.n == "CodePage") switch (d[m.n]) {
        case 0:
          d[m.n] = 1252;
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
          Br(o = d[m.n] >>> 0 & 65535);
          break;
        default:
          throw new Error("Unsupported CodePage: " + d[m.n]);
      }
    } else if (i[s][0] === 1) {
      if (o = d.CodePage = us(e, U0), Br(o), c !== -1) {
        var p = e.l;
        e.l = i[c][1], f = Qo(e, o), e.l = p;
      }
    } else if (i[s][0] === 0) {
      if (o === 0) {
        c = s, e.l = i[s + 1][1];
        continue;
      }
      f = Qo(e, o);
    } else {
      var x = f[i[s][0]], w;
      switch (e[e.l]) {
        case 65:
          e.l += 4, w = nl(e);
          break;
        case 30:
          e.l += 4, w = l0(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4, w = l0(e, e[e.l - 4]).replace(/\u0000+$/, "");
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
          e.l += 4, w = xt(e, 4);
          break;
        case 64:
          e.l += 4, w = at(z0(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      d[x] = w;
    }
  }
  return e.l = t + a, d;
}
var il = ["CodePage", "Thumbnail", "_PID_LINKBASE", "_PID_HLINKS", "SystemIdentifier", "FMTID"];
function x1(e) {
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
function tc(e, r, t) {
  var a = Z(8), n = [], i = [], s = 8, o = 0, c = Z(8), f = Z(8);
  if (c.write_shift(4, 2), c.write_shift(4, 1200), f.write_shift(4, 1), i.push(c), n.push(f), s += 8 + c.length, !r) {
    f = Z(8), f.write_shift(4, 0), n.unshift(f);
    var l = [Z(4)];
    for (l[0].write_shift(4, e.length), o = 0; o < e.length; ++o) {
      var u = e[o][0];
      for (c = Z(8 + 2 * (u.length + 1) + (u.length % 2 ? 0 : 2)), c.write_shift(4, o + 2), c.write_shift(4, u.length + 1), c.write_shift(0, u, "dbcs"); c.l != c.length; ) c.write_shift(1, 0);
      l.push(c);
    }
    c = It(l), i.unshift(c), s += 8 + c.length;
  }
  for (o = 0; o < e.length; ++o)
    if (!(r && !r[e[o][0]]) && !(il.indexOf(e[o][0]) > -1 || Zf.indexOf(e[o][0]) > -1) && e[o][1] != null) {
      var d = e[o][1], h = 0;
      if (r) {
        h = +r[e[o][0]];
        var m = t[h];
        if (m.p == "version" && typeof d == "string") {
          var p = d.split(".");
          d = (+p[0] << 16) + (+p[1] || 0);
        }
        c = qo(m.t, d);
      } else {
        var x = x1(d);
        x == -1 && (x = 31, d = String(d)), c = qo(x, d);
      }
      i.push(c), f = Z(8), f.write_shift(4, r ? h : 2 + o), n.push(f), s += 8 + c.length;
    }
  var w = 8 * (i.length + 1);
  for (o = 0; o < i.length; ++o)
    n[o].write_shift(4, w), w += i[o].length;
  return a.write_shift(4, s), a.write_shift(4, i.length), It([a].concat(n).concat(i));
}
function rc(e, r, t) {
  var a = e.content;
  if (!a) return {};
  Nt(a, 0);
  var n, i, s, o, c = 0;
  a.chk("feff", "Byte Order: "), a.read_shift(2);
  var f = a.read_shift(4), l = a.read_shift(16);
  if (l !== ye.utils.consts.HEADER_CLSID && l !== t) throw new Error("Bad PropertySet CLSID " + l);
  if (n = a.read_shift(4), n !== 1 && n !== 2) throw new Error("Unrecognized #Sets: " + n);
  if (i = a.read_shift(16), o = a.read_shift(4), n === 1 && o !== a.l) throw new Error("Length mismatch: " + o + " !== " + a.l);
  n === 2 && (s = a.read_shift(16), c = a.read_shift(4));
  var u = ec(a, r), d = { SystemIdentifier: f };
  for (var h in u) d[h] = u[h];
  if (d.FMTID = i, n === 1) return d;
  if (c - a.l == 2 && (a.l += 2), a.l !== c) throw new Error("Length mismatch 2: " + a.l + " !== " + c);
  var m;
  try {
    m = ec(a, null);
  } catch {
  }
  for (h in m) d[h] = m[h];
  return d.FMTID = [i, s], d;
}
function ac(e, r, t, a, n, i) {
  var s = Z(n ? 68 : 48), o = [s];
  s.write_shift(2, 65534), s.write_shift(2, 0), s.write_shift(4, 842412599), s.write_shift(16, ye.utils.consts.HEADER_CLSID, "hex"), s.write_shift(4, n ? 2 : 1), s.write_shift(16, r, "hex"), s.write_shift(4, n ? 68 : 48);
  var c = tc(e, t, a);
  if (o.push(c), n) {
    var f = tc(n, null, null);
    s.write_shift(16, i, "hex"), s.write_shift(4, 68 + c.length), o.push(f);
  }
  return It(o);
}
function ha(e, r) {
  return e.read_shift(r), null;
}
function g1(e, r) {
  r || (r = Z(e));
  for (var t = 0; t < e; ++t) r.write_shift(1, 0);
  return r;
}
function w1(e, r, t) {
  for (var a = [], n = e.l + r; e.l < n; ) a.push(t(e, n - e.l));
  if (n !== e.l) throw new Error("Slurp error");
  return a;
}
function xt(e, r) {
  return e.read_shift(r) === 1;
}
function Zt(e, r) {
  return r || (r = Z(2)), r.write_shift(2, +!!e), r;
}
function Et(e) {
  return e.read_shift(2, "u");
}
function Sr(e, r) {
  return r || (r = Z(2)), r.write_shift(2, e), r;
}
function sl(e, r) {
  return w1(e, r, Et);
}
function v1(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return t === 1 ? r : r === 1;
}
function ol(e, r, t) {
  return t || (t = Z(2)), t.write_shift(1, r == "e" ? +e : +!!e), t.write_shift(1, r == "e" ? 1 : 0), t;
}
function bi(e, r, t) {
  var a = e.read_shift(t && t.biff >= 12 ? 2 : 1), n = "sbcs-cont";
  if (t && t.biff >= 8, !t || t.biff == 8) {
    var i = e.read_shift(1);
    i && (n = "dbcs-cont");
  } else t.biff == 12 && (n = "wstr");
  t.biff >= 2 && t.biff <= 5 && (n = "cpstr");
  var s = a ? e.read_shift(a, n) : "";
  return s;
}
function y1(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = t & 4, n = t & 8, i = 1 + (t & 1), s = 0, o, c = {};
  n && (s = e.read_shift(2)), a && (o = e.read_shift(4));
  var f = i == 2 ? "dbcs-cont" : "sbcs-cont", l = r === 0 ? "" : e.read_shift(r, f);
  return n && (e.l += 4 * s), a && (e.l += o), c.t = l, n || (c.raw = "<t>" + c.t + "</t>", c.r = c.t), c;
}
function _1(e) {
  var r = e.t || "", t = Z(3);
  t.write_shift(2, r.length), t.write_shift(1, 1);
  var a = Z(2 * r.length);
  a.write_shift(2 * r.length, r, "utf16le");
  var n = [t, a];
  return It(n);
}
function Va(e, r, t) {
  var a;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return e.read_shift(r, "cpstr");
    if (t.biff >= 12) return e.read_shift(r, "dbcs-cont");
  }
  var n = e.read_shift(1);
  return n === 0 ? a = e.read_shift(r, "sbcs-cont") : a = e.read_shift(r, "dbcs-cont"), a;
}
function Fi(e, r, t) {
  var a = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return a === 0 ? (e.l++, "") : Va(e, a, t);
}
function qa(e, r, t) {
  if (t.biff > 5) return Fi(e, r, t);
  var a = e.read_shift(1);
  return a === 0 ? (e.l++, "") : e.read_shift(a, t.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function cl(e, r, t) {
  return t || (t = Z(3 + 2 * e.length)), t.write_shift(2, e.length), t.write_shift(1, 1), t.write_shift(31, e, "utf16le"), t;
}
function k1(e) {
  var r = e.read_shift(1);
  e.l++;
  var t = e.read_shift(2);
  return e.l += 2, [r, t];
}
function S1(e) {
  var r = e.read_shift(4), t = e.l, a = !1;
  r > 24 && (e.l += r - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (a = !0), e.l = t);
  var n = e.read_shift((a ? r - 24 : r) >> 1, "utf16le").replace(Qt, "");
  return a && (e.l += 24), n;
}
function E1(e) {
  for (var r = e.read_shift(2), t = ""; r-- > 0; ) t += "../";
  var a = e.read_shift(0, "lpstr-ansi");
  if (e.l += 2, e.read_shift(2) != 57005) throw new Error("Bad FileMoniker");
  var n = e.read_shift(4);
  if (n === 0) return t + a.replace(/\\/g, "/");
  var i = e.read_shift(4);
  if (e.read_shift(2) != 3) throw new Error("Bad FileMoniker");
  var s = e.read_shift(i >> 1, "utf16le").replace(Qt, "");
  return t + s;
}
function T1(e, r) {
  var t = e.read_shift(16);
  switch (t) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return S1(e);
    case "0303000000000000c000000000000046":
      return E1(e);
    default:
      throw new Error("Unsupported Moniker " + t);
  }
}
function Vi(e) {
  var r = e.read_shift(4), t = r > 0 ? e.read_shift(r, "utf16le").replace(Qt, "") : "";
  return t;
}
function nc(e, r) {
  r || (r = Z(6 + e.length * 2)), r.write_shift(4, 1 + e.length);
  for (var t = 0; t < e.length; ++t) r.write_shift(2, e.charCodeAt(t));
  return r.write_shift(2, 0), r;
}
function b1(e, r) {
  var t = e.l + r, a = e.read_shift(4);
  if (a !== 2) throw new Error("Unrecognized streamVersion: " + a);
  var n = e.read_shift(2);
  e.l += 2;
  var i, s, o, c, f = "", l, u;
  n & 16 && (i = Vi(e, t - e.l)), n & 128 && (s = Vi(e, t - e.l)), (n & 257) === 257 && (o = Vi(e, t - e.l)), (n & 257) === 1 && (c = T1(e, t - e.l)), n & 8 && (f = Vi(e, t - e.l)), n & 32 && (l = e.read_shift(16)), n & 64 && (u = z0(
    e
    /*, 8*/
  )), e.l = t;
  var d = s || o || c || "";
  d && f && (d += "#" + f), d || (d = "#" + f), n & 2 && d.charAt(0) == "/" && d.charAt(1) != "/" && (d = "file://" + d);
  var h = { Target: d };
  return l && (h.guid = l), u && (h.time = u), i && (h.Tooltip = i), h;
}
function F1(e) {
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
    a = a.slice(1), nc(a, r);
  else if (i & 2) {
    for (s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    var o = n > -1 ? a.slice(0, n) : a;
    for (r.write_shift(4, 2 * (o.length + 1)), t = 0; t < o.length; ++t) r.write_shift(2, o.charCodeAt(t));
    r.write_shift(2, 0), i & 8 && nc(n > -1 ? a.slice(n + 1) : "", r);
  } else {
    for (s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), t = 0; t < s.length; ++t) r.write_shift(1, parseInt(s[t], 16));
    for (var c = 0; a.slice(c * 3, c * 3 + 3) == "../" || a.slice(c * 3, c * 3 + 3) == "..\\"; ) ++c;
    for (r.write_shift(2, c), r.write_shift(4, a.length - 3 * c + 1), t = 0; t < a.length - 3 * c; ++t) r.write_shift(1, a.charCodeAt(t + 3 * c) & 255);
    for (r.write_shift(1, 0), r.write_shift(2, 65535), r.write_shift(2, 57005), t = 0; t < 6; ++t) r.write_shift(4, 0);
  }
  return r.slice(0, r.l);
}
function fl(e) {
  var r = e.read_shift(1), t = e.read_shift(1), a = e.read_shift(1), n = e.read_shift(1);
  return [r, t, a, n];
}
function ll(e, r) {
  var t = fl(e);
  return t[3] = 0, t;
}
function Hr(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return { r, c: t, ixfe: a };
}
function ja(e, r, t, a) {
  return a || (a = Z(6)), a.write_shift(2, e), a.write_shift(2, r), a.write_shift(2, t || 0), a;
}
function A1(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return e.l += 8, { type: r, flags: t };
}
function I1(e, r, t) {
  return r === 0 ? "" : qa(e, r, t);
}
function B1(e, r, t) {
  var a = t.biff > 8 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a, "i"), s = e.read_shift(a, "i");
  return [n, i, s];
}
function ul(e) {
  var r = e.read_shift(2), t = M0(e);
  return [r, t];
}
function C1(e, r, t) {
  e.l += 4, r -= 4;
  var a = e.l + r, n = bi(e, r, t), i = e.read_shift(2);
  if (a -= e.l, i !== a) throw new Error("Malformed AddinUdf: padding = " + a + " != " + i);
  return e.l += i, n;
}
function Es(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
function hl(e, r) {
  return r || (r = Z(8)), r.write_shift(2, e.s.r), r.write_shift(2, e.e.r), r.write_shift(2, e.s.c), r.write_shift(2, e.e.c), r;
}
function dl(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { c: a, r }, e: { c: n, r: t } };
}
var D1 = dl;
function pl(e) {
  e.l += 4;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2);
  return e.l += 12, [t, r, a];
}
function N1(e) {
  var r = {};
  return e.l += 4, e.l += 16, r.fSharedNote = e.read_shift(2), e.l += 4, r;
}
function O1(e) {
  var r = {};
  return e.l += 4, e.cf = e.read_shift(2), r;
}
function Rt(e) {
  e.l += 2, e.l += e.read_shift(2);
}
var P1 = {
  /*::[*/
  0: Rt,
  /* FtEnd */
  /*::[*/
  4: Rt,
  /* FtMacro */
  /*::[*/
  5: Rt,
  /* FtButton */
  /*::[*/
  6: Rt,
  /* FtGmo */
  /*::[*/
  7: O1,
  /* FtCf */
  /*::[*/
  8: Rt,
  /* FtPioGrbit */
  /*::[*/
  9: Rt,
  /* FtPictFmla */
  /*::[*/
  10: Rt,
  /* FtCbls */
  /*::[*/
  11: Rt,
  /* FtRbo */
  /*::[*/
  12: Rt,
  /* FtSbs */
  /*::[*/
  13: N1,
  /* FtNts */
  /*::[*/
  14: Rt,
  /* FtSbsFmla */
  /*::[*/
  15: Rt,
  /* FtGboData */
  /*::[*/
  16: Rt,
  /* FtEdoData */
  /*::[*/
  17: Rt,
  /* FtRboData */
  /*::[*/
  18: Rt,
  /* FtCblsData */
  /*::[*/
  19: Rt,
  /* FtLbsData */
  /*::[*/
  20: Rt,
  /* FtCblsFmla */
  /*::[*/
  21: pl
};
function R1(e, r) {
  for (var t = e.l + r, a = []; e.l < t; ) {
    var n = e.read_shift(2);
    e.l -= 2;
    try {
      a.push(P1[n](e, t - e.l));
    } catch {
      return e.l = t, a;
    }
  }
  return e.l != t && (e.l = t), a;
}
function ji(e, r) {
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
function W0(e, r, t) {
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
function L1(e, r) {
  return r === 0 || e.read_shift(2), 1200;
}
function M1(e, r, t) {
  if (t.enc)
    return e.l += r, "";
  var a = e.l, n = qa(e, 0, t);
  return e.read_shift(r + a - e.l), n;
}
function U1(e, r) {
  var t = !r || r.biff == 8, a = Z(t ? 112 : 54);
  for (a.write_shift(r.biff == 8 ? 2 : 1, 7), t && a.write_shift(1, 0), a.write_shift(4, 859007059), a.write_shift(4, 5458548 | (t ? 0 : 536870912)); a.l < a.length; ) a.write_shift(1, t ? 0 : 32);
  return a;
}
function $1(e, r, t) {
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
  var s = bi(e, 0, t);
  return s.length === 0 && (s = "Sheet1"), { pos: a, hs: n, dt: i, name: s };
}
function W1(e, r) {
  var t = !r || r.biff >= 8 ? 2 : 1, a = Z(8 + t * e.name.length);
  a.write_shift(4, e.pos), a.write_shift(1, e.hs || 0), a.write_shift(1, e.dt), a.write_shift(1, e.name.length), r.biff >= 8 && a.write_shift(1, 1), a.write_shift(t * e.name.length, e.name, r.biff < 8 ? "sbcs" : "utf16le");
  var n = a.slice(0, a.l);
  return n.l = a.l, n;
}
function H1(e, r) {
  for (var t = e.l + r, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0; s != n && e.l < t; ++s)
    i.push(y1(e));
  return i.Count = a, i.Unique = n, i;
}
function V1(e, r) {
  var t = Z(8);
  t.write_shift(4, e.Count), t.write_shift(4, e.Unique);
  for (var a = [], n = 0; n < e.length; ++n) a[n] = _1(e[n]);
  var i = It([t].concat(a));
  return i.parts = [t.length].concat(a.map(function(s) {
    return s.length;
  })), i;
}
function j1(e, r) {
  var t = {};
  return t.dsst = e.read_shift(2), e.l += r - 2, t;
}
function G1(e) {
  var r = {};
  r.r = e.read_shift(2), r.c = e.read_shift(2), r.cnt = e.read_shift(2) - r.c;
  var t = e.read_shift(2);
  e.l += 4;
  var a = e.read_shift(1);
  return e.l += 3, a & 7 && (r.level = a & 7), a & 32 && (r.hidden = !0), a & 64 && (r.hpt = t / 20), r;
}
function X1(e) {
  var r = A1(e);
  if (r.type != 2211) throw new Error("Invalid Future Record " + r.type);
  var t = e.read_shift(4);
  return t !== 0;
}
function Y1(e) {
  return e.read_shift(2), e.read_shift(4);
}
function ic(e, r, t) {
  var a = 0;
  t && t.biff == 2 || (a = e.read_shift(2));
  var n = e.read_shift(2);
  t && t.biff == 2 && (a = 1 - (n >> 15), n &= 32767);
  var i = { Unsynced: a & 1, DyZero: (a & 2) >> 1, ExAsc: (a & 4) >> 2, ExDsc: (a & 8) >> 3 };
  return [i, n];
}
function K1(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), o = e.read_shift(2), c = e.read_shift(2), f = e.read_shift(2);
  return {
    Pos: [r, t],
    Dim: [a, n],
    Flags: i,
    CurTab: s,
    FirstTab: o,
    Selected: c,
    TabRatio: f
  };
}
function J1() {
  var e = Z(18);
  return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function Z1(e, r, t) {
  if (t && t.biff >= 2 && t.biff < 5) return {};
  var a = e.read_shift(2);
  return { RTL: a & 64 };
}
function Q1(e) {
  var r = Z(18), t = 1718;
  return e && e.RTL && (t |= 64), r.write_shift(2, t), r.write_shift(4, 0), r.write_shift(4, 64), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
function q1() {
}
function ep(e, r, t) {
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
  return a.name = bi(e, 0, t), a;
}
function tp(e, r) {
  var t = e.name || "Arial", a = r && r.biff == 5, n = a ? 15 + t.length : 16 + 2 * t.length, i = Z(n);
  return i.write_shift(2, e.sz * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, t.length), a || i.write_shift(1, 1), i.write_shift((a ? 1 : 2) * t.length, t, a ? "sbcs" : "utf16le"), i;
}
function rp(e) {
  var r = Hr(e);
  return r.isst = e.read_shift(4), r;
}
function ap(e, r, t, a) {
  var n = Z(10);
  return ja(e, r, a, n), n.write_shift(4, t), n;
}
function np(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = e.l + r, n = Hr(e);
  t.biff == 2 && e.l++;
  var i = Fi(e, a - e.l, t);
  return n.val = i, n;
}
function ip(e, r, t, a, n) {
  var i = !n || n.biff == 8, s = Z(8 + +i + (1 + i) * t.length);
  return ja(e, r, a, s), s.write_shift(2, t.length), i && s.write_shift(1, 1), s.write_shift((1 + i) * t.length, t, i ? "utf16le" : "sbcs"), s;
}
function sp(e, r, t) {
  var a = e.read_shift(2), n = qa(e, 0, t);
  return [a, n];
}
function op(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 3 + r.length : 5 + 2 * r.length)), a.write_shift(2, e), a.write_shift(n ? 1 : 2, r.length), n || a.write_shift(1, 1), a.write_shift((n ? 1 : 2) * r.length, r, n ? "sbcs" : "utf16le");
  var i = a.length > a.l ? a.slice(0, a.l) : a;
  return i.l == null && (i.l = i.length), i;
}
var cp = qa;
function sc(e, r, t) {
  var a = e.l + r, n = t.biff == 8 || !t.biff ? 4 : 2, i = e.read_shift(n), s = e.read_shift(n), o = e.read_shift(2), c = e.read_shift(2);
  return e.l = a, { s: { r: i, c: o }, e: { r: s, c } };
}
function fp(e, r) {
  var t = r.biff == 8 || !r.biff ? 4 : 2, a = Z(2 * t + 6);
  return a.write_shift(t, e.s.r), a.write_shift(t, e.e.r + 1), a.write_shift(2, e.s.c), a.write_shift(2, e.e.c + 1), a.write_shift(2, 0), a;
}
function lp(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = ul(e);
  return { r, c: t, ixfe: a[0], rknum: a[1] };
}
function up(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(ul(e));
  if (e.l !== t) throw new Error("MulRK read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulRK length mismatch");
  return { r: a, c: n, C: s, rkrec: i };
}
function hp(e, r) {
  for (var t = e.l + r - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < t; ) i.push(e.read_shift(2));
  if (e.l !== t) throw new Error("MulBlank read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulBlank length mismatch");
  return { r: a, c: n, C: s, ixfe: i };
}
function dp(e, r, t, a) {
  var n = {}, i = e.read_shift(4), s = e.read_shift(4), o = e.read_shift(4), c = e.read_shift(2);
  return n.patternType = Xd[o >> 26], a.cellStyles && (n.alc = i & 7, n.fWrap = i >> 3 & 1, n.alcV = i >> 4 & 7, n.fJustLast = i >> 7 & 1, n.trot = i >> 8 & 255, n.cIndent = i >> 16 & 15, n.fShrinkToFit = i >> 20 & 1, n.iReadOrder = i >> 22 & 2, n.fAtrNum = i >> 26 & 1, n.fAtrFnt = i >> 27 & 1, n.fAtrAlc = i >> 28 & 1, n.fAtrBdr = i >> 29 & 1, n.fAtrPat = i >> 30 & 1, n.fAtrProt = i >> 31 & 1, n.dgLeft = s & 15, n.dgRight = s >> 4 & 15, n.dgTop = s >> 8 & 15, n.dgBottom = s >> 12 & 15, n.icvLeft = s >> 16 & 127, n.icvRight = s >> 23 & 127, n.grbitDiag = s >> 30 & 3, n.icvTop = o & 127, n.icvBottom = o >> 7 & 127, n.icvDiag = o >> 14 & 127, n.dgDiag = o >> 21 & 15, n.icvFore = c & 127, n.icvBack = c >> 7 & 127, n.fsxButton = c >> 14 & 1), n;
}
function pp(e, r, t) {
  var a = {};
  return a.ifnt = e.read_shift(2), a.numFmtId = e.read_shift(2), a.flags = e.read_shift(2), a.fStyle = a.flags >> 2 & 1, r -= 6, a.data = dp(e, r, a.fStyle, t), a;
}
function oc(e, r, t, a) {
  var n = t && t.biff == 5;
  a || (a = Z(n ? 16 : 20)), a.write_shift(2, 0), e.style ? (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, 65524)) : (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, r << 4));
  var i = 0;
  return e.numFmtId > 0 && n && (i |= 1024), a.write_shift(4, i), a.write_shift(4, 0), n || a.write_shift(4, 0), a.write_shift(2, 0), a;
}
function mp(e) {
  e.l += 4;
  var r = [e.read_shift(2), e.read_shift(2)];
  if (r[0] !== 0 && r[0]--, r[1] !== 0 && r[1]--, r[0] > 7 || r[1] > 7) throw new Error("Bad Gutters: " + r.join("|"));
  return r;
}
function xp(e) {
  var r = Z(8);
  return r.write_shift(4, 0), r.write_shift(2, 0), r.write_shift(2, 0), r;
}
function cc(e, r, t) {
  var a = Hr(e);
  (t.biff == 2 || r == 9) && ++e.l;
  var n = v1(e);
  return a.val = n, a.t = n === !0 || n === !1 ? "b" : "e", a;
}
function gp(e, r, t, a, n, i) {
  var s = Z(8);
  return ja(e, r, a, s), ol(t, i, s), s;
}
function wp(e, r, t) {
  t.biffguess && t.biff == 2 && (t.biff = 5);
  var a = Hr(e), n = Vt(e);
  return a.val = n, a;
}
function vp(e, r, t, a) {
  var n = Z(14);
  return ja(e, r, a, n), Ha(t, n), n;
}
var fc = I1;
function yp(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(2);
  if (t.sbcch = i, i == 1025 || i == 14849) return [i, n];
  if (i < 1 || i > 255) throw new Error("Unexpected SupBook type: " + i);
  for (var s = Va(e, i), o = []; a > e.l; ) o.push(Fi(e));
  return [i, n, s, o];
}
function lc(e, r, t) {
  var a = e.read_shift(2), n, i = {
    fBuiltIn: a & 1,
    fWantAdvise: a >>> 1 & 1,
    fWantPict: a >>> 2 & 1,
    fOle: a >>> 3 & 1,
    fOleLink: a >>> 4 & 1,
    cf: a >>> 5 & 1023,
    fIcon: a >>> 15 & 1
  };
  return t.sbcch === 14849 && (n = C1(e, r - 2, t)), i.body = n || e.read_shift(r - 2), typeof n == "string" && (i.Name = n), i;
}
var _p = [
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
function uc(e, r, t) {
  var a = e.l + r, n = e.read_shift(2), i = e.read_shift(1), s = e.read_shift(1), o = e.read_shift(t && t.biff == 2 ? 1 : 2), c = 0;
  (!t || t.biff >= 5) && (t.biff != 5 && (e.l += 2), c = e.read_shift(2), t.biff == 5 && (e.l += 2), e.l += 4);
  var f = Va(e, s, t);
  n & 32 && (f = _p[f.charCodeAt(0)]);
  var l = a - e.l;
  t && t.biff == 2 && --l;
  var u = a == e.l || o === 0 || !(l > 0) ? [] : R2(e, l, t, o);
  return {
    chKey: i,
    Name: f,
    itab: c,
    rgce: u
  };
}
function ml(e, r, t) {
  if (t.biff < 8) return kp(e, r, t);
  for (var a = [], n = e.l + r, i = e.read_shift(t.biff > 8 ? 4 : 2); i-- !== 0; ) a.push(B1(e, t.biff > 8 ? 12 : 6, t));
  if (e.l != n) throw new Error("Bad ExternSheet: " + e.l + " != " + n);
  return a;
}
function kp(e, r, t) {
  e[e.l + 1] == 3 && e[e.l]++;
  var a = bi(e, r, t);
  return a.charCodeAt(0) == 3 ? a.slice(1) : a;
}
function Sp(e, r, t) {
  if (t.biff < 8) {
    e.l += r;
    return;
  }
  var a = e.read_shift(2), n = e.read_shift(2), i = Va(e, a, t), s = Va(e, n, t);
  return [i, s];
}
function Ep(e, r, t) {
  var a = dl(e);
  e.l++;
  var n = e.read_shift(1);
  return r -= 8, [L2(e, r, t), n, a];
}
function hc(e, r, t) {
  var a = D1(e);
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
  return [a, O2(e, r, t)];
}
function Tp(e) {
  var r = e.read_shift(4) !== 0, t = e.read_shift(4) !== 0, a = e.read_shift(4);
  return [r, t, a];
}
function bp(e, r, t) {
  if (!(t.biff < 8)) {
    var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), o = qa(e, 0, t);
    return t.biff < 8 && e.read_shift(1), [{ r: a, c: n }, o, s, i];
  }
}
function Fp(e, r, t) {
  return bp(e, r, t);
}
function Ap(e, r) {
  for (var t = [], a = e.read_shift(2); a--; ) t.push(Es(e));
  return t;
}
function Ip(e) {
  var r = Z(2 + e.length * 8);
  r.write_shift(2, e.length);
  for (var t = 0; t < e.length; ++t) hl(e[t], r);
  return r;
}
function Bp(e, r, t) {
  if (t && t.biff < 8) return Dp(e, r, t);
  var a = pl(e), n = R1(e, r - 22, a[1]);
  return { cmo: a, ft: n };
}
var Cp = {
  8: function(e, r) {
    var t = e.l + r;
    e.l += 10;
    var a = e.read_shift(2);
    e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
    var n = e.read_shift(1);
    return e.l += n, e.l = t, { fmt: a };
  }
};
function Dp(e, r, t) {
  e.l += 4;
  var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2);
  e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, r -= 36;
  var s = [];
  return s.push((Cp[a] || Gt)(e, r, t)), { cmo: [n, a, i], ft: s };
}
function Np(e, r, t) {
  var a = e.l, n = "";
  try {
    e.l += 4;
    var i = (t.lastobj || { cmo: [0, 0] }).cmo[1], s;
    [0, 5, 7, 11, 12, 14].indexOf(i) == -1 ? e.l += 6 : s = k1(e, 6, t);
    var o = e.read_shift(2);
    e.read_shift(2), Et(e, 2);
    var c = e.read_shift(2);
    e.l += c;
    for (var f = 1; f < e.lens.length - 1; ++f) {
      if (e.l - a != e.lens[f]) throw new Error("TxO: bad continue record");
      var l = e[e.l], u = Va(e, e.lens[f + 1] - e.lens[f] - 1);
      if (n += u, n.length >= (l ? o : 2 * o)) break;
    }
    if (n.length !== o && n.length !== o * 2)
      throw new Error("cchText: " + o + " != " + n.length);
    return e.l = a + r, { t: n };
  } catch {
    return e.l = a + r, { t: n };
  }
}
function Op(e, r) {
  var t = Es(e);
  e.l += 16;
  var a = b1(e, r - 24);
  return [t, a];
}
function Pp(e) {
  var r = Z(24), t = lt(e[0]);
  r.write_shift(2, t.r), r.write_shift(2, t.r), r.write_shift(2, t.c), r.write_shift(2, t.c);
  for (var a = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < 16; ++n) r.write_shift(1, parseInt(a[n], 16));
  return It([r, F1(e[1])]);
}
function Rp(e, r) {
  e.read_shift(2);
  var t = Es(e), a = e.read_shift((r - 10) / 2, "dbcs-cont");
  return a = a.replace(Qt, ""), [t, a];
}
function Lp(e) {
  var r = e[1].Tooltip, t = Z(10 + 2 * (r.length + 1));
  t.write_shift(2, 2048);
  var a = lt(e[0]);
  t.write_shift(2, a.r), t.write_shift(2, a.r), t.write_shift(2, a.c), t.write_shift(2, a.c);
  for (var n = 0; n < r.length; ++n) t.write_shift(2, r.charCodeAt(n));
  return t.write_shift(2, 0), t;
}
function Mp(e) {
  var r = [0, 0], t;
  return t = e.read_shift(2), r[0] = Jo[t] || t, t = e.read_shift(2), r[1] = Jo[t] || t, r;
}
function Up(e) {
  return e || (e = Z(4)), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function $p(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(ll(e));
  return t;
}
function zp(e) {
  for (var r = e.read_shift(2), t = []; r-- > 0; ) t.push(ll(e));
  return t;
}
function Wp(e) {
  e.l += 2;
  var r = { cxfs: 0, crc: 0 };
  return r.cxfs = e.read_shift(2), r.crc = e.read_shift(4), r;
}
function xl(e, r, t) {
  if (!t.cellStyles) return Gt(e, r);
  var a = t && t.biff >= 12 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a), s = e.read_shift(a), o = e.read_shift(a), c = e.read_shift(2);
  a == 2 && (e.l += 2);
  var f = { s: n, e: i, w: s, ixfe: o, flags: c };
  return (t.biff >= 5 || !t.biff) && (f.level = c >> 8 & 7), f;
}
function Hp(e, r) {
  var t = Z(12);
  t.write_shift(2, r), t.write_shift(2, r), t.write_shift(2, e.width * 256), t.write_shift(2, 0);
  var a = 0;
  return e.hidden && (a |= 1), t.write_shift(1, a), a = e.level || 0, t.write_shift(1, a), t.write_shift(2, 0), t;
}
function Vp(e, r) {
  var t = {};
  return r < 32 || (e.l += 16, t.header = Vt(e), t.footer = Vt(e), e.l += 2), t;
}
function jp(e, r, t) {
  var a = { area: !1 };
  if (t.biff != 5)
    return e.l += r, a;
  var n = e.read_shift(1);
  return e.l += 3, n & 16 && (a.area = !0), a;
}
function Gp(e) {
  for (var r = Z(2 * e), t = 0; t < e; ++t) r.write_shift(2, t + 1);
  return r;
}
var Xp = Hr, Yp = sl, Kp = Fi;
function Jp(e) {
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = { fmt: r, env: t, len: a, data: e.slice(e.l, e.l + a) };
  return e.l += a, n;
}
function Zp(e, r, t) {
  t.biffguess && t.biff == 5 && (t.biff = 2);
  var a = Hr(e);
  ++e.l;
  var n = qa(e, r - 7, t);
  return a.t = "str", a.val = n, a;
}
function Qp(e) {
  var r = Hr(e);
  ++e.l;
  var t = Vt(e);
  return r.t = "n", r.val = t, r;
}
function qp(e, r, t) {
  var a = Z(15);
  return Ci(a, e, r), a.write_shift(8, t, "f"), a;
}
function em(e) {
  var r = Hr(e);
  ++e.l;
  var t = e.read_shift(2);
  return r.t = "n", r.val = t, r;
}
function tm(e, r, t) {
  var a = Z(9);
  return Ci(a, e, r), a.write_shift(2, t), a;
}
function rm(e) {
  var r = e.read_shift(1);
  return r === 0 ? (e.l++, "") : e.read_shift(r, "sbcs-cont");
}
function am(e, r) {
  e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += r - 13;
}
function nm(e, r, t) {
  var a = e.l + r, n = Hr(e), i = e.read_shift(2), s = Va(e, i, t);
  return e.l = a, n.t = "str", n.val = s, n;
}
var im = [2, 3, 48, 49, 131, 139, 140, 245], u0 = /* @__PURE__ */ function() {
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
  }, r = _s({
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
  function t(o, c) {
    var f = [], l = wa(1);
    switch (c.type) {
      case "base64":
        l = fr(ur(o));
        break;
      case "binary":
        l = fr(o);
        break;
      case "buffer":
      case "array":
        l = o;
        break;
    }
    Nt(l, 0);
    var u = l.read_shift(1), d = !!(u & 136), h = !1, m = !1;
    switch (u) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        h = !0, d = !0;
        break;
      case 49:
        h = !0, d = !0;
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
    var w = l.read_shift(2), v = c.codepage || 1252;
    u != 2 && (l.l += 16, l.read_shift(1), l[l.l] !== 0 && (v = e[l[l.l]]), l.l += 1, l.l += 2), m && (l.l += 36);
    for (var g = [], y = {}, _ = Math.min(l.length, u == 2 ? 521 : x - 10 - (h ? 264 : 0)), S = m ? 32 : 11; l.l < _ && l[l.l] != 13; )
      switch (y = {}, y.name = ci.utils.decode(v, l.slice(l.l, l.l + S)).replace(/[\u0000\r\n].*$/g, ""), l.l += S, y.type = String.fromCharCode(l.read_shift(1)), u != 2 && !m && (y.offset = l.read_shift(4)), y.len = l.read_shift(1), u == 2 && (y.offset = l.read_shift(2)), y.dec = l.read_shift(1), y.name.length && g.push(y), u != 2 && (l.l += m ? 13 : 14), y.type) {
        case "B":
          (!h || y.len != 8) && c.WTF && console.log("Skipping " + y.name + ":" + y.type);
          break;
        case "G":
        case "P":
          c.WTF && console.log("Skipping " + y.name + ":" + y.type);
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
          throw new Error("Unknown Field Type: " + y.type);
      }
    if (l[l.l] !== 13 && (l.l = x - 1), l.read_shift(1) !== 13) throw new Error("DBF Terminator not found " + l.l + " " + l[l.l]);
    l.l = x;
    var E = 0, R = 0;
    for (f[0] = [], R = 0; R != g.length; ++R) f[0][R] = g[R].name;
    for (; p-- > 0; ) {
      if (l[l.l] === 42) {
        l.l += w;
        continue;
      }
      for (++l.l, f[++E] = [], R = 0, R = 0; R != g.length; ++R) {
        var F = l.slice(l.l, l.l + g[R].len);
        l.l += g[R].len, Nt(F, 0);
        var A = ci.utils.decode(v, F);
        switch (g[R].type) {
          case "C":
            A.trim().length && (f[E][R] = A.replace(/\s+$/, ""));
            break;
          case "D":
            A.length === 8 ? f[E][R] = new Date(+A.slice(0, 4), +A.slice(4, 6) - 1, +A.slice(6, 8)) : f[E][R] = A;
            break;
          case "F":
            f[E][R] = parseFloat(A.trim());
            break;
          case "+":
          case "I":
            f[E][R] = m ? F.read_shift(-4, "i") ^ 2147483648 : F.read_shift(4, "i");
            break;
          case "L":
            switch (A.trim().toUpperCase()) {
              case "Y":
              case "T":
                f[E][R] = !0;
                break;
              case "N":
              case "F":
                f[E][R] = !1;
                break;
              case "":
              case "?":
                break;
              default:
                throw new Error("DBF Unrecognized L:|" + A + "|");
            }
            break;
          case "M":
            if (!d) throw new Error("DBF Unexpected MEMO for type " + u.toString(16));
            f[E][R] = "##MEMO##" + (m ? parseInt(A.trim(), 10) : F.read_shift(4));
            break;
          case "N":
            A = A.replace(/\u0000/g, "").trim(), A && A != "." && (f[E][R] = +A || 0);
            break;
          case "@":
            f[E][R] = new Date(F.read_shift(-8, "f") - 621356832e5);
            break;
          case "T":
            f[E][R] = new Date((F.read_shift(4) - 2440588) * 864e5 + F.read_shift(4));
            break;
          case "Y":
            f[E][R] = F.read_shift(4, "i") / 1e4 + F.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
            break;
          case "O":
            f[E][R] = -F.read_shift(-8, "f");
            break;
          case "B":
            if (h && g[R].len == 8) {
              f[E][R] = F.read_shift(8, "f");
              break;
            }
          case "G":
          case "P":
            F.l += g[R].len;
            break;
          case "0":
            if (g[R].name === "_NullFlags") break;
          default:
            throw new Error("DBF Unsupported data type " + g[R].type);
        }
      }
    }
    if (u != 2 && l.l < l.length && l[l.l++] != 26) throw new Error("DBF EOF Marker missing " + (l.l - 1) + " of " + l.length + " " + l[l.l - 1].toString(16));
    return c && c.sheetRows && (f = f.slice(0, c.sheetRows)), c.DBF = g, f;
  }
  function a(o, c) {
    var f = c || {};
    f.dateNF || (f.dateNF = "yyyymmdd");
    var l = bn(t(o, f), f);
    return l["!cols"] = f.DBF.map(function(u) {
      return {
        wch: u.len,
        DBF: u
      };
    }), delete f.DBF, l;
  }
  function n(o, c) {
    try {
      return Ta(a(o, c), c);
    } catch (f) {
      if (c && c.WTF) throw f;
    }
    return { SheetNames: [], Sheets: {} };
  }
  var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
  function s(o, c) {
    var f = c || {};
    if (+f.codepage >= 0 && Br(+f.codepage), f.type == "string") throw new Error("Cannot write DBF to JS string");
    var l = rr(), u = ps(o, { header: 1, raw: !0, cellDates: !0 }), d = u[0], h = u.slice(1), m = o["!cols"] || [], p = 0, x = 0, w = 0, v = 1;
    for (p = 0; p < d.length; ++p) {
      if (((m[p] || {}).DBF || {}).name) {
        d[p] = m[p].DBF.name, ++w;
        continue;
      }
      if (d[p] != null) {
        if (++w, typeof d[p] == "number" && (d[p] = d[p].toString(10)), typeof d[p] != "string") throw new Error("DBF Invalid column name " + d[p] + " |" + typeof d[p] + "|");
        if (d.indexOf(d[p]) !== p) {
          for (x = 0; x < 1024; ++x)
            if (d.indexOf(d[p] + "_" + x) == -1) {
              d[p] += "_" + x;
              break;
            }
        }
      }
    }
    var g = je(o["!ref"]), y = [], _ = [], S = [];
    for (p = 0; p <= g.e.c - g.s.c; ++p) {
      var E = "", R = "", F = 0, A = [];
      for (x = 0; x < h.length; ++x)
        h[x][p] != null && A.push(h[x][p]);
      if (A.length == 0 || d[p] == null) {
        y[p] = "?";
        continue;
      }
      for (x = 0; x < A.length; ++x) {
        switch (typeof A[x]) {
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
            R = A[x] instanceof Date ? "D" : "C";
            break;
          default:
            R = "C";
        }
        F = Math.max(F, String(A[x]).length), E = E && E != R ? "C" : R;
      }
      F > 250 && (F = 250), R = ((m[p] || {}).DBF || {}).type, R == "C" && m[p].DBF.len > F && (F = m[p].DBF.len), E == "B" && R == "N" && (E = "N", S[p] = m[p].DBF.dec, F = m[p].DBF.len), _[p] = E == "C" || R == "N" ? F : i[E] || 0, v += _[p], y[p] = E;
    }
    var P = l.next(32);
    for (P.write_shift(4, 318902576), P.write_shift(4, h.length), P.write_shift(2, 296 + 32 * w), P.write_shift(2, v), p = 0; p < 4; ++p) P.write_shift(4, 0);
    for (P.write_shift(4, 0 | (+r[
      /*::String(*/
      nf
      /*::)*/
    ] || 3) << 8), p = 0, x = 0; p < d.length; ++p)
      if (d[p] != null) {
        var N = l.next(32), W = (d[p].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        N.write_shift(1, W, "sbcs"), N.write_shift(1, y[p] == "?" ? "C" : y[p], "sbcs"), N.write_shift(4, x), N.write_shift(1, _[p] || i[y[p]] || 0), N.write_shift(1, S[p] || 0), N.write_shift(1, 2), N.write_shift(4, 0), N.write_shift(1, 0), N.write_shift(4, 0), N.write_shift(4, 0), x += _[p] || i[y[p]] || 0;
      }
    var se = l.next(264);
    for (se.write_shift(4, 13), p = 0; p < 65; ++p) se.write_shift(4, 0);
    for (p = 0; p < h.length; ++p) {
      var z = l.next(v);
      for (z.write_shift(1, 0), x = 0; x < d.length; ++x)
        if (d[x] != null)
          switch (y[x]) {
            case "L":
              z.write_shift(1, h[p][x] == null ? 63 : h[p][x] ? 84 : 70);
              break;
            case "B":
              z.write_shift(8, h[p][x] || 0, "f");
              break;
            case "N":
              var ee = "0";
              for (typeof h[p][x] == "number" && (ee = h[p][x].toFixed(S[x] || 0)), w = 0; w < _[x] - ee.length; ++w) z.write_shift(1, 32);
              z.write_shift(1, ee, "sbcs");
              break;
            case "D":
              h[p][x] ? (z.write_shift(4, ("0000" + h[p][x].getFullYear()).slice(-4), "sbcs"), z.write_shift(2, ("00" + (h[p][x].getMonth() + 1)).slice(-2), "sbcs"), z.write_shift(2, ("00" + h[p][x].getDate()).slice(-2), "sbcs")) : z.write_shift(8, "00000000", "sbcs");
              break;
            case "C":
              var re = String(h[p][x] != null ? h[p][x] : "").slice(0, _[x]);
              for (z.write_shift(1, re, "sbcs"), w = 0; w < _[x] - re.length; ++w) z.write_shift(1, 32);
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
}(), gl = /* @__PURE__ */ function() {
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
  }, r = new RegExp("\x1BN(" + dt(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), t = function(d, h) {
    var m = e[h];
    return typeof m == "number" ? So(m) : m;
  }, a = function(d, h, m) {
    var p = h.charCodeAt(0) - 32 << 4 | m.charCodeAt(0) - 48;
    return p == 59 ? d : So(p);
  };
  e["|"] = 254;
  function n(d, h) {
    switch (h.type) {
      case "base64":
        return i(ur(d), h);
      case "binary":
        return i(d, h);
      case "buffer":
        return i(Pe && Buffer.isBuffer(d) ? d.toString("binary") : Ea(d), h);
      case "array":
        return i(Wa(d), h);
    }
    throw new Error("Unrecognized type " + h.type);
  }
  function i(d, h) {
    var m = d.split(/[\n\r]+/), p = -1, x = -1, w = 0, v = 0, g = [], y = [], _ = null, S = {}, E = [], R = [], F = [], A = 0, P;
    for (+h.codepage >= 0 && Br(+h.codepage); w !== m.length; ++w) {
      A = 0;
      var N = m[w].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, a).replace(r, t), W = N.replace(/;;/g, "\0").split(";").map(function(M) {
        return M.replace(/\u0000/g, ";");
      }), se = W[0], z;
      if (N.length > 0) switch (se) {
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
          W[1].charAt(0) == "P" && y.push(N.slice(3).replace(/;;/g, ";"));
          break;
        case "C":
          var ee = !1, re = !1, Ue = !1, H = !1, Se = -1, Ie = -1;
          for (v = 1; v < W.length; ++v) switch (W[v].charAt(0)) {
            case "A":
              break;
            case "X":
              x = parseInt(W[v].slice(1)) - 1, re = !0;
              break;
            case "Y":
              for (p = parseInt(W[v].slice(1)) - 1, re || (x = 0), P = g.length; P <= p; ++P) g[P] = [];
              break;
            case "K":
              z = W[v].slice(1), z.charAt(0) === '"' ? z = z.slice(1, z.length - 1) : z === "TRUE" ? z = !0 : z === "FALSE" ? z = !1 : isNaN(Nr(z)) ? isNaN(vn(z).getDate()) || (z = at(z)) : (z = Nr(z), _ !== null && En(_) && (z = Ss(z))), ee = !0;
              break;
            case "E":
              H = !0;
              var O = gn(W[v].slice(1), { r: p, c: x });
              g[p][x] = [g[p][x], O];
              break;
            case "S":
              Ue = !0, g[p][x] = [g[p][x], "S5S"];
              break;
            case "G":
              break;
            case "R":
              Se = parseInt(W[v].slice(1)) - 1;
              break;
            case "C":
              Ie = parseInt(W[v].slice(1)) - 1;
              break;
            default:
              if (h && h.WTF) throw new Error("SYLK bad record " + N);
          }
          if (ee && (g[p][x] && g[p][x].length == 2 ? g[p][x][0] = z : g[p][x] = z, _ = null), Ue) {
            if (H) throw new Error("SYLK shared formula cannot have own formula");
            var U = Se > -1 && g[Se][Ie];
            if (!U || !U[1]) throw new Error("SYLK shared formula cannot find base");
            g[p][x][1] = Pl(U[1], { r: p - Se, c: x - Ie });
          }
          break;
        case "F":
          var L = 0;
          for (v = 1; v < W.length; ++v) switch (W[v].charAt(0)) {
            case "X":
              x = parseInt(W[v].slice(1)) - 1, ++L;
              break;
            case "Y":
              for (p = parseInt(W[v].slice(1)) - 1, P = g.length; P <= p; ++P) g[P] = [];
              break;
            case "M":
              A = parseInt(W[v].slice(1)) / 20;
              break;
            case "F":
              break;
            case "G":
              break;
            case "P":
              _ = y[parseInt(W[v].slice(1))];
              break;
            case "S":
              break;
            case "D":
              break;
            case "N":
              break;
            case "W":
              for (F = W[v].slice(1).split(" "), P = parseInt(F[0], 10); P <= parseInt(F[1], 10); ++P)
                A = parseInt(F[2], 10), R[P - 1] = A === 0 ? { hidden: !0 } : { wch: A }, va(R[P - 1]);
              break;
            case "C":
              x = parseInt(W[v].slice(1)) - 1, R[x] || (R[x] = {});
              break;
            case "R":
              p = parseInt(W[v].slice(1)) - 1, E[p] || (E[p] = {}), A > 0 ? (E[p].hpt = A, E[p].hpx = _n(A)) : A === 0 && (E[p].hidden = !0);
              break;
            default:
              if (h && h.WTF) throw new Error("SYLK bad record " + N);
          }
          L < 1 && (_ = null);
          break;
        default:
          if (h && h.WTF) throw new Error("SYLK bad record " + N);
      }
    }
    return E.length > 0 && (S["!rows"] = E), R.length > 0 && (S["!cols"] = R), h && h.sheetRows && (g = g.slice(0, h.sheetRows)), [g, S];
  }
  function s(d, h) {
    var m = n(d, h), p = m[0], x = m[1], w = bn(p, h);
    return dt(x).forEach(function(v) {
      w[v] = x[v];
    }), w;
  }
  function o(d, h) {
    return Ta(s(d, h), h);
  }
  function c(d, h, m, p) {
    var x = "C;Y" + (m + 1) + ";X" + (p + 1) + ";K";
    switch (d.t) {
      case "n":
        x += d.v || 0, d.f && !d.F && (x += ";E" + Y0(d.f, { r: m, c: p }));
        break;
      case "b":
        x += d.v ? "TRUE" : "FALSE";
        break;
      case "e":
        x += d.w || d.v;
        break;
      case "d":
        x += '"' + (d.w || d.v) + '"';
        break;
      case "s":
        x += '"' + d.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
        break;
    }
    return x;
  }
  function f(d, h) {
    h.forEach(function(m, p) {
      var x = "F;W" + (p + 1) + " " + (p + 1) + " ";
      m.hidden ? x += "0" : (typeof m.width == "number" && !m.wpx && (m.wpx = xi(m.width)), typeof m.wpx == "number" && !m.wch && (m.wch = gi(m.wpx)), typeof m.wch == "number" && (x += Math.round(m.wch))), x.charAt(x.length - 1) != " " && d.push(x);
    });
  }
  function l(d, h) {
    h.forEach(function(m, p) {
      var x = "F;";
      m.hidden ? x += "M0;" : m.hpt ? x += "M" + 20 * m.hpt + ";" : m.hpx && (x += "M" + 20 * wi(m.hpx) + ";"), x.length > 2 && d.push(x + "R" + (p + 1));
    });
  }
  function u(d, h) {
    var m = ["ID;PWXL;N;E"], p = [], x = je(d["!ref"]), w, v = Array.isArray(d), g = `\r
`;
    m.push("P;PGeneral"), m.push("F;P0;DG0G8;M255"), d["!cols"] && f(m, d["!cols"]), d["!rows"] && l(m, d["!rows"]), m.push("B;Y" + (x.e.r - x.s.r + 1) + ";X" + (x.e.c - x.s.c + 1) + ";D" + [x.s.c, x.s.r, x.e.c, x.e.r].join(" "));
    for (var y = x.s.r; y <= x.e.r; ++y)
      for (var _ = x.s.c; _ <= x.e.c; ++_) {
        var S = Fe({ r: y, c: _ });
        w = v ? (d[y] || [])[_] : d[S], !(!w || w.v == null && (!w.f || w.F)) && p.push(c(w, d, y, _));
      }
    return m.join(g) + g + p.join(g) + g + "E" + g;
  }
  return {
    to_workbook: o,
    to_sheet: s,
    from_sheet: u
  };
}(), wl = /* @__PURE__ */ function() {
  function e(i, s) {
    switch (s.type) {
      case "base64":
        return r(ur(i), s);
      case "binary":
        return r(i, s);
      case "buffer":
        return r(Pe && Buffer.isBuffer(i) ? i.toString("binary") : Ea(i), s);
      case "array":
        return r(Wa(i), s);
    }
    throw new Error("Unrecognized type " + s.type);
  }
  function r(i, s) {
    for (var o = i.split(`
`), c = -1, f = -1, l = 0, u = []; l !== o.length; ++l) {
      if (o[l].trim() === "BOT") {
        u[++c] = [], f = 0;
        continue;
      }
      if (!(c < 0)) {
        var d = o[l].trim().split(","), h = d[0], m = d[1];
        ++l;
        for (var p = o[l] || ""; (p.match(/["]/g) || []).length & 1 && l < o.length - 1; ) p += `
` + o[++l];
        switch (p = p.trim(), +h) {
          case -1:
            if (p === "BOT") {
              u[++c] = [], f = 0;
              continue;
            } else if (p !== "EOD") throw new Error("Unrecognized DIF special command " + p);
            break;
          case 0:
            p === "TRUE" ? u[c][f] = !0 : p === "FALSE" ? u[c][f] = !1 : isNaN(Nr(m)) ? isNaN(vn(m).getDate()) ? u[c][f] = m : u[c][f] = at(m) : u[c][f] = Nr(m), ++f;
            break;
          case 1:
            p = p.slice(1, p.length - 1), p = p.replace(/""/g, '"'), p && p.match(/^=".*"$/) && (p = p.slice(2, -1)), u[c][f++] = p !== "" ? p : null;
            break;
        }
        if (p === "EOD") break;
      }
    }
    return s && s.sheetRows && (u = u.slice(0, s.sheetRows)), u;
  }
  function t(i, s) {
    return bn(e(i, s), s);
  }
  function a(i, s) {
    return Ta(t(i, s), s);
  }
  var n = /* @__PURE__ */ function() {
    var i = function(c, f, l, u, d) {
      c.push(f), c.push(l + "," + u), c.push('"' + d.replace(/"/g, '""') + '"');
    }, s = function(c, f, l, u) {
      c.push(f + "," + l), c.push(f == 1 ? '"' + u.replace(/"/g, '""') + '"' : u);
    };
    return function(c) {
      var f = [], l = je(c["!ref"]), u, d = Array.isArray(c);
      i(f, "TABLE", 0, 1, "sheetjs"), i(f, "VECTORS", 0, l.e.r - l.s.r + 1, ""), i(f, "TUPLES", 0, l.e.c - l.s.c + 1, ""), i(f, "DATA", 0, 0, "");
      for (var h = l.s.r; h <= l.e.r; ++h) {
        s(f, -1, 0, "BOT");
        for (var m = l.s.c; m <= l.e.c; ++m) {
          var p = Fe({ r: h, c: m });
          if (u = d ? (c[h] || [])[m] : c[p], !u) {
            s(f, 1, 0, "");
            continue;
          }
          switch (u.t) {
            case "n":
              var x = u.w;
              !x && u.v != null && (x = u.v), x == null ? u.f && !u.F ? s(f, 1, 0, "=" + u.f) : s(f, 1, 0, "") : s(f, 0, x, "V");
              break;
            case "b":
              s(f, 0, u.v ? 1 : 0, u.v ? "TRUE" : "FALSE");
              break;
            case "s":
              s(f, 1, 0, isNaN(u.v) ? u.v : '="' + u.v + '"');
              break;
            case "d":
              u.w || (u.w = Tr(u.z || be[14], Ft(at(u.v)))), s(f, 0, u.w, "V");
              break;
            default:
              s(f, 1, 0, "");
          }
        }
      }
      s(f, -1, 0, "EOD");
      var w = `\r
`, v = f.join(w);
      return v;
    };
  }();
  return {
    to_workbook: a,
    to_sheet: t,
    from_sheet: n
  };
}(), vl = /* @__PURE__ */ function() {
  function e(u) {
    return u.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
  }
  function r(u) {
    return u.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function t(u, d) {
    for (var h = u.split(`
`), m = -1, p = -1, x = 0, w = []; x !== h.length; ++x) {
      var v = h[x].trim().split(":");
      if (v[0] === "cell") {
        var g = lt(v[1]);
        if (w.length <= g.r) for (m = w.length; m <= g.r; ++m) w[m] || (w[m] = []);
        switch (m = g.r, p = g.c, v[2]) {
          case "t":
            w[m][p] = e(v[3]);
            break;
          case "v":
            w[m][p] = +v[3];
            break;
          case "vtf":
            var y = v[v.length - 1];
          case "vtc":
            switch (v[3]) {
              case "nl":
                w[m][p] = !!+v[4];
                break;
              default:
                w[m][p] = +v[4];
                break;
            }
            v[2] == "vtf" && (w[m][p] = [w[m][p], y]);
        }
      }
    }
    return d && d.sheetRows && (w = w.slice(0, d.sheetRows)), w;
  }
  function a(u, d) {
    return bn(t(u, d), d);
  }
  function n(u, d) {
    return Ta(a(u, d), d);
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
`), c = "--SocialCalcSpreadsheetControlSave--";
  function f(u) {
    if (!u || !u["!ref"]) return "";
    for (var d = [], h = [], m, p = "", x = ar(u["!ref"]), w = Array.isArray(u), v = x.s.r; v <= x.e.r; ++v)
      for (var g = x.s.c; g <= x.e.c; ++g)
        if (p = Fe({ r: v, c: g }), m = w ? (u[v] || [])[g] : u[p], !(!m || m.v == null || m.t === "z")) {
          switch (h = ["cell", p, "t"], m.t) {
            case "s":
            case "str":
              h.push(r(m.v));
              break;
            case "n":
              m.f ? (h[2] = "vtf", h[3] = "n", h[4] = m.v, h[5] = r(m.f)) : (h[2] = "v", h[3] = m.v);
              break;
            case "b":
              h[2] = "vt" + (m.f ? "f" : "c"), h[3] = "nl", h[4] = m.v ? "1" : "0", h[5] = r(m.f || (m.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var y = Ft(at(m.v));
              h[2] = "vtc", h[3] = "nd", h[4] = "" + y, h[5] = m.w || Tr(m.z || be[14], y);
              break;
            case "e":
              continue;
          }
          d.push(h.join(":"));
        }
    return d.push("sheet:c:" + (x.e.c - x.s.c + 1) + ":r:" + (x.e.r - x.s.r + 1) + ":tvf:1"), d.push("valueformat:1:text-wiki"), d.join(`
`);
  }
  function l(u) {
    return [i, s, o, s, f(u), c].join(`
`);
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: l
  };
}(), yn = /* @__PURE__ */ function() {
  function e(l, u, d, h, m) {
    m.raw ? u[d][h] = l : l === "" || (l === "TRUE" ? u[d][h] = !0 : l === "FALSE" ? u[d][h] = !1 : isNaN(Nr(l)) ? isNaN(vn(l).getDate()) ? u[d][h] = l : u[d][h] = at(l) : u[d][h] = Nr(l));
  }
  function r(l, u) {
    var d = u || {}, h = [];
    if (!l || l.length === 0) return h;
    for (var m = l.split(/[\r\n]/), p = m.length - 1; p >= 0 && m[p].length === 0; ) --p;
    for (var x = 10, w = 0, v = 0; v <= p; ++v)
      w = m[v].indexOf(" "), w == -1 ? w = m[v].length : w++, x = Math.max(x, w);
    for (v = 0; v <= p; ++v) {
      h[v] = [];
      var g = 0;
      for (e(m[v].slice(0, x).trim(), h, v, g, d), g = 1; g <= (m[v].length - x) / 10 + 1; ++g)
        e(m[v].slice(x + (g - 1) * 10, x + g * 10).trim(), h, v, g, d);
    }
    return d.sheetRows && (h = h.slice(0, d.sheetRows)), h;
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
    for (var u = {}, d = !1, h = 0, m = 0; h < l.length; ++h)
      (m = l.charCodeAt(h)) == 34 ? d = !d : !d && m in t && (u[m] = (u[m] || 0) + 1);
    m = [];
    for (h in u) Object.prototype.hasOwnProperty.call(u, h) && m.push([u[h], h]);
    if (!m.length) {
      u = a;
      for (h in u) Object.prototype.hasOwnProperty.call(u, h) && m.push([u[h], h]);
    }
    return m.sort(function(p, x) {
      return p[0] - x[0] || a[p[1]] - a[x[1]];
    }), t[m.pop()[1]] || 44;
  }
  function i(l, u) {
    var d = u || {}, h = "", m = d.dense ? [] : {}, p = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    l.slice(0, 4) == "sep=" ? l.charCodeAt(5) == 13 && l.charCodeAt(6) == 10 ? (h = l.charAt(4), l = l.slice(7)) : l.charCodeAt(5) == 13 || l.charCodeAt(5) == 10 ? (h = l.charAt(4), l = l.slice(6)) : h = n(l.slice(0, 1024)) : d && d.FS ? h = d.FS : h = n(l.slice(0, 1024));
    var x = 0, w = 0, v = 0, g = 0, y = 0, _ = h.charCodeAt(0), S = !1, E = 0, R = l.charCodeAt(0);
    l = l.replace(/\r\n/mg, `
`);
    var F = d.dateNF != null ? jh(d.dateNF) : null;
    function A() {
      var P = l.slice(g, y), N = {};
      if (P.charAt(0) == '"' && P.charAt(P.length - 1) == '"' && (P = P.slice(1, -1).replace(/""/g, '"')), P.length === 0) N.t = "z";
      else if (d.raw)
        N.t = "s", N.v = P;
      else if (P.trim().length === 0)
        N.t = "s", N.v = P;
      else if (P.charCodeAt(0) == 61)
        P.charCodeAt(1) == 34 && P.charCodeAt(P.length - 1) == 34 ? (N.t = "s", N.v = P.slice(2, -1).replace(/""/g, '"')) : yg(P) ? (N.t = "n", N.f = P.slice(1)) : (N.t = "s", N.v = P);
      else if (P == "TRUE")
        N.t = "b", N.v = !0;
      else if (P == "FALSE")
        N.t = "b", N.v = !1;
      else if (!isNaN(v = Nr(P)))
        N.t = "n", d.cellText !== !1 && (N.w = P), N.v = v;
      else if (!isNaN(vn(P).getDate()) || F && P.match(F)) {
        N.z = d.dateNF || be[14];
        var W = 0;
        F && P.match(F) && (P = Gh(P, d.dateNF, P.match(F) || []), W = 1), d.cellDates ? (N.t = "d", N.v = at(P, W)) : (N.t = "n", N.v = Ft(at(P, W))), d.cellText !== !1 && (N.w = Tr(N.z, N.v instanceof Date ? Ft(N.v) : N.v)), d.cellNF || delete N.z;
      } else
        N.t = "s", N.v = P;
      if (N.t == "z" || (d.dense ? (m[x] || (m[x] = []), m[x][w] = N) : m[Fe({ c: w, r: x })] = N), g = y + 1, R = l.charCodeAt(g), p.e.c < w && (p.e.c = w), p.e.r < x && (p.e.r = x), E == _) ++w;
      else if (w = 0, ++x, d.sheetRows && d.sheetRows <= x) return !0;
    }
    e: for (; y < l.length; ++y) switch (E = l.charCodeAt(y)) {
      case 34:
        R === 34 && (S = !S);
        break;
      case _:
      case 10:
      case 13:
        if (!S && A()) break e;
        break;
    }
    return y - g > 0 && A(), m["!ref"] = Ce(p), m;
  }
  function s(l, u) {
    return !(u && u.PRN) || u.FS || l.slice(0, 4) == "sep=" || l.indexOf("	") >= 0 || l.indexOf(",") >= 0 || l.indexOf(";") >= 0 ? i(l, u) : bn(r(l, u), u);
  }
  function o(l, u) {
    var d = "", h = u.type == "string" ? [0, 0, 0, 0] : ro(l, u);
    switch (u.type) {
      case "base64":
        d = ur(l);
        break;
      case "binary":
        d = l;
        break;
      case "buffer":
        u.codepage == 65001 ? d = l.toString("utf8") : u.codepage && typeof ci < "u" || (d = Pe && Buffer.isBuffer(l) ? l.toString("binary") : Ea(l));
        break;
      case "array":
        d = Wa(l);
        break;
      case "string":
        d = l;
        break;
      default:
        throw new Error("Unrecognized type " + u.type);
    }
    return h[0] == 239 && h[1] == 187 && h[2] == 191 ? d = qe(d.slice(3)) : u.type != "string" && u.type != "buffer" && u.codepage == 65001 ? d = qe(d) : u.type == "binary" && typeof ci < "u", d.slice(0, 19) == "socialcalc:version:" ? vl.to_sheet(u.type == "string" ? d : qe(d), u) : s(d, u);
  }
  function c(l, u) {
    return Ta(o(l, u), u);
  }
  function f(l) {
    for (var u = [], d = je(l["!ref"]), h, m = Array.isArray(l), p = d.s.r; p <= d.e.r; ++p) {
      for (var x = [], w = d.s.c; w <= d.e.c; ++w) {
        var v = Fe({ r: p, c: w });
        if (h = m ? (l[p] || [])[w] : l[v], !h || h.v == null) {
          x.push("          ");
          continue;
        }
        for (var g = (h.w || (ia(h), h.w) || "").slice(0, 10); g.length < 10; ) g += " ";
        x.push(g + (w === 0 ? " " : ""));
      }
      u.push(x.join(""));
    }
    return u.join(`
`);
  }
  return {
    to_workbook: c,
    to_sheet: o,
    from_sheet: f
  };
}();
function sm(e, r) {
  var t = r || {}, a = !!t.WTF;
  t.WTF = !0;
  try {
    var n = gl.to_workbook(e, t);
    return t.WTF = a, n;
  } catch (i) {
    if (t.WTF = a, !i.message.match(/SYLK bad record ID/) && a) throw i;
    return yn.to_workbook(e, r);
  }
}
var La = /* @__PURE__ */ function() {
  function e(O, U, L) {
    if (O) {
      Nt(O, O.l || 0);
      for (var M = L.Enum || Se; O.l < O.length; ) {
        var q = O.read_shift(2), fe = M[q] || M[65535], le = O.read_shift(2), ie = O.l + le, ae = fe.f && fe.f(O, le, L);
        if (O.l = ie, U(ae, fe, q)) return;
      }
    }
  }
  function r(O, U) {
    switch (U.type) {
      case "base64":
        return t(fr(ur(O)), U);
      case "binary":
        return t(fr(O), U);
      case "buffer":
      case "array":
        return t(O, U);
    }
    throw "Unsupported type " + U.type;
  }
  function t(O, U) {
    if (!O) return O;
    var L = U || {}, M = L.dense ? [] : {}, q = "Sheet1", fe = "", le = 0, ie = {}, ae = [], Oe = [], D = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, tt = L.sheetRows || 0;
    if (O[2] == 0 && (O[3] == 8 || O[3] == 9) && O.length >= 16 && O[14] == 5 && O[15] === 108)
      throw new Error("Unsupported Works 3 for Mac file");
    if (O[2] == 2)
      L.Enum = Se, e(O, function(pe, pt, pr) {
        switch (pr) {
          case 0:
            L.vers = pe, pe >= 4096 && (L.qpro = !0);
            break;
          case 6:
            D = pe;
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
            pr == 14 && (pe[2] & 112) == 112 && (pe[2] & 15) > 1 && (pe[2] & 15) < 15 && (pe[1].z = L.dateNF || be[14], L.cellDates && (pe[1].t = "d", pe[1].v = Ss(pe[1].v))), L.qpro && pe[3] > le && (M["!ref"] = Ce(D), ie[q] = M, ae.push(q), M = L.dense ? [] : {}, D = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, le = pe[3], q = fe || "Sheet" + (le + 1), fe = "");
            var Pr = L.dense ? (M[pe[0].r] || [])[pe[0].c] : M[Fe(pe[0])];
            if (Pr) {
              Pr.t = pe[1].t, Pr.v = pe[1].v, pe[1].z != null && (Pr.z = pe[1].z), pe[1].f != null && (Pr.f = pe[1].f);
              break;
            }
            L.dense ? (M[pe[0].r] || (M[pe[0].r] = []), M[pe[0].r][pe[0].c] = pe[1]) : M[Fe(pe[0])] = pe[1];
            break;
        }
      }, L);
    else if (O[2] == 26 || O[2] == 14)
      L.Enum = Ie, O[2] == 14 && (L.qpro = !0, O.l = 0), e(O, function(pe, pt, pr) {
        switch (pr) {
          case 204:
            q = pe;
            break;
          case 22:
            pe[1].v = pe[1].v.slice(1);
          case 23:
          case 24:
          case 25:
          case 37:
          case 39:
          case 40:
            if (pe[3] > le && (M["!ref"] = Ce(D), ie[q] = M, ae.push(q), M = L.dense ? [] : {}, D = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, le = pe[3], q = "Sheet" + (le + 1)), tt > 0 && pe[0].r >= tt) break;
            L.dense ? (M[pe[0].r] || (M[pe[0].r] = []), M[pe[0].r][pe[0].c] = pe[1]) : M[Fe(pe[0])] = pe[1], D.e.c < pe[0].c && (D.e.c = pe[0].c), D.e.r < pe[0].r && (D.e.r = pe[0].r);
            break;
          case 27:
            pe[14e3] && (Oe[pe[14e3][0]] = pe[14e3][1]);
            break;
          case 1537:
            Oe[pe[0]] = pe[1], pe[0] == le && (q = pe[1]);
            break;
        }
      }, L);
    else throw new Error("Unrecognized LOTUS BOF " + O[2]);
    if (M["!ref"] = Ce(D), ie[fe || q] = M, ae.push(fe || q), !Oe.length) return { SheetNames: ae, Sheets: ie };
    for (var We = {}, et = [], $e = 0; $e < Oe.length; ++$e) ie[ae[$e]] ? (et.push(Oe[$e] || ae[$e]), We[Oe[$e]] = ie[Oe[$e]] || ie[ae[$e]]) : (et.push(Oe[$e]), We[Oe[$e]] = { "!ref": "A1" });
    return { SheetNames: et, Sheets: We };
  }
  function a(O, U) {
    var L = U || {};
    if (+L.codepage >= 0 && Br(+L.codepage), L.type == "string") throw new Error("Cannot write WK1 to JS string");
    var M = rr(), q = je(O["!ref"]), fe = Array.isArray(O), le = [];
    he(M, 0, i(1030)), he(M, 6, c(q));
    for (var ie = Math.min(q.e.r, 8191), ae = q.s.r; ae <= ie; ++ae)
      for (var Oe = vt(ae), D = q.s.c; D <= q.e.c; ++D) {
        ae === q.s.r && (le[D] = ft(D));
        var tt = le[D] + Oe, We = fe ? (O[ae] || [])[D] : O[tt];
        if (!(!We || We.t == "z"))
          if (We.t == "n")
            (We.v | 0) == We.v && We.v >= -32768 && We.v <= 32767 ? he(M, 13, h(ae, D, We.v)) : he(M, 14, p(ae, D, We.v));
          else {
            var et = ia(We);
            he(M, 15, u(ae, D, et.slice(0, 239)));
          }
      }
    return he(M, 1), M.end();
  }
  function n(O, U) {
    var L = U || {};
    if (+L.codepage >= 0 && Br(+L.codepage), L.type == "string") throw new Error("Cannot write WK3 to JS string");
    var M = rr();
    he(M, 0, s(O));
    for (var q = 0, fe = 0; q < O.SheetNames.length; ++q) (O.Sheets[O.SheetNames[q]] || {})["!ref"] && he(M, 27, H(O.SheetNames[q], fe++));
    var le = 0;
    for (q = 0; q < O.SheetNames.length; ++q) {
      var ie = O.Sheets[O.SheetNames[q]];
      if (!(!ie || !ie["!ref"])) {
        for (var ae = je(ie["!ref"]), Oe = Array.isArray(ie), D = [], tt = Math.min(ae.e.r, 8191), We = ae.s.r; We <= tt; ++We)
          for (var et = vt(We), $e = ae.s.c; $e <= ae.e.c; ++$e) {
            We === ae.s.r && (D[$e] = ft($e));
            var pe = D[$e] + et, pt = Oe ? (ie[We] || [])[$e] : ie[pe];
            if (!(!pt || pt.t == "z"))
              if (pt.t == "n")
                he(M, 23, A(We, $e, le, pt.v));
              else {
                var pr = ia(pt);
                he(M, 22, E(We, $e, le, pr.slice(0, 239)));
              }
          }
        ++le;
      }
    }
    return he(M, 1), M.end();
  }
  function i(O) {
    var U = Z(2);
    return U.write_shift(2, O), U;
  }
  function s(O) {
    var U = Z(26);
    U.write_shift(2, 4096), U.write_shift(2, 4), U.write_shift(4, 0);
    for (var L = 0, M = 0, q = 0, fe = 0; fe < O.SheetNames.length; ++fe) {
      var le = O.SheetNames[fe], ie = O.Sheets[le];
      if (!(!ie || !ie["!ref"])) {
        ++q;
        var ae = ar(ie["!ref"]);
        L < ae.e.r && (L = ae.e.r), M < ae.e.c && (M = ae.e.c);
      }
    }
    return L > 8191 && (L = 8191), U.write_shift(2, L), U.write_shift(1, q), U.write_shift(1, M), U.write_shift(2, 0), U.write_shift(2, 0), U.write_shift(1, 1), U.write_shift(1, 2), U.write_shift(4, 0), U.write_shift(4, 0), U;
  }
  function o(O, U, L) {
    var M = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    return U == 8 && L.qpro ? (M.s.c = O.read_shift(1), O.l++, M.s.r = O.read_shift(2), M.e.c = O.read_shift(1), O.l++, M.e.r = O.read_shift(2), M) : (M.s.c = O.read_shift(2), M.s.r = O.read_shift(2), U == 12 && L.qpro && (O.l += 2), M.e.c = O.read_shift(2), M.e.r = O.read_shift(2), U == 12 && L.qpro && (O.l += 2), M.s.c == 65535 && (M.s.c = M.e.c = M.s.r = M.e.r = 0), M);
  }
  function c(O) {
    var U = Z(8);
    return U.write_shift(2, O.s.c), U.write_shift(2, O.s.r), U.write_shift(2, O.e.c), U.write_shift(2, O.e.r), U;
  }
  function f(O, U, L) {
    var M = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
    return L.qpro && L.vers != 20768 ? (M[0].c = O.read_shift(1), M[3] = O.read_shift(1), M[0].r = O.read_shift(2), O.l += 2) : (M[2] = O.read_shift(1), M[0].c = O.read_shift(2), M[0].r = O.read_shift(2)), M;
  }
  function l(O, U, L) {
    var M = O.l + U, q = f(O, U, L);
    if (q[1].t = "s", L.vers == 20768) {
      O.l++;
      var fe = O.read_shift(1);
      return q[1].v = O.read_shift(fe, "utf8"), q;
    }
    return L.qpro && O.l++, q[1].v = O.read_shift(M - O.l, "cstr"), q;
  }
  function u(O, U, L) {
    var M = Z(7 + L.length);
    M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, O), M.write_shift(1, 39);
    for (var q = 0; q < M.length; ++q) {
      var fe = L.charCodeAt(q);
      M.write_shift(1, fe >= 128 ? 95 : fe);
    }
    return M.write_shift(1, 0), M;
  }
  function d(O, U, L) {
    var M = f(O, U, L);
    return M[1].v = O.read_shift(2, "i"), M;
  }
  function h(O, U, L) {
    var M = Z(7);
    return M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, O), M.write_shift(2, L, "i"), M;
  }
  function m(O, U, L) {
    var M = f(O, U, L);
    return M[1].v = O.read_shift(8, "f"), M;
  }
  function p(O, U, L) {
    var M = Z(13);
    return M.write_shift(1, 255), M.write_shift(2, U), M.write_shift(2, O), M.write_shift(8, L, "f"), M;
  }
  function x(O, U, L) {
    var M = O.l + U, q = f(O, U, L);
    if (q[1].v = O.read_shift(8, "f"), L.qpro) O.l = M;
    else {
      var fe = O.read_shift(2);
      y(O.slice(O.l, O.l + fe), q), O.l += fe;
    }
    return q;
  }
  function w(O, U, L) {
    var M = U & 32768;
    return U &= -32769, U = (M ? O : 0) + (U >= 8192 ? U - 16384 : U), (M ? "" : "$") + (L ? ft(U) : vt(U));
  }
  var v = {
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
  function y(O, U) {
    Nt(O, 0);
    for (var L = [], M = 0, q = "", fe = "", le = "", ie = ""; O.l < O.length; ) {
      var ae = O[O.l++];
      switch (ae) {
        case 0:
          L.push(O.read_shift(8, "f"));
          break;
        case 1:
          fe = w(U[0].c, O.read_shift(2), !0), q = w(U[0].r, O.read_shift(2), !1), L.push(fe + q);
          break;
        case 2:
          {
            var Oe = w(U[0].c, O.read_shift(2), !0), D = w(U[0].r, O.read_shift(2), !1);
            fe = w(U[0].c, O.read_shift(2), !0), q = w(U[0].r, O.read_shift(2), !1), L.push(Oe + D + ":" + fe + q);
          }
          break;
        case 3:
          if (O.l < O.length) {
            console.error("WK1 premature formula end");
            return;
          }
          break;
        case 4:
          L.push("(" + L.pop() + ")");
          break;
        case 5:
          L.push(O.read_shift(2));
          break;
        case 6:
          {
            for (var tt = ""; ae = O[O.l++]; ) tt += String.fromCharCode(ae);
            L.push('"' + tt.replace(/"/g, '""') + '"');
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
          ie = L.pop(), le = L.pop(), L.push(["AND", "OR"][ae - 20] + "(" + le + "," + ie + ")");
          break;
        default:
          if (ae < 32 && g[ae])
            ie = L.pop(), le = L.pop(), L.push(le + g[ae] + ie);
          else if (v[ae]) {
            if (M = v[ae][1], M == 69 && (M = O[O.l++]), M > L.length) {
              console.error("WK1 bad formula parse 0x" + ae.toString(16) + ":|" + L.join("|") + "|");
              return;
            }
            var We = L.slice(-M);
            L.length -= M, L.push(v[ae][0] + "(" + We.join(",") + ")");
          } else return ae <= 7 ? console.error("WK1 invalid opcode " + ae.toString(16)) : ae <= 24 ? console.error("WK1 unsupported op " + ae.toString(16)) : ae <= 30 ? console.error("WK1 invalid opcode " + ae.toString(16)) : ae <= 115 ? console.error("WK1 unsupported function opcode " + ae.toString(16)) : console.error("WK1 unrecognized opcode " + ae.toString(16));
      }
    }
    L.length == 1 ? U[1].f = "" + L[0] : console.error("WK1 bad formula parse |" + L.join("|") + "|");
  }
  function _(O) {
    var U = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
    return U[0].r = O.read_shift(2), U[3] = O[O.l++], U[0].c = O[O.l++], U;
  }
  function S(O, U) {
    var L = _(O);
    return L[1].t = "s", L[1].v = O.read_shift(U - 4, "cstr"), L;
  }
  function E(O, U, L, M) {
    var q = Z(6 + M.length);
    q.write_shift(2, O), q.write_shift(1, L), q.write_shift(1, U), q.write_shift(1, 39);
    for (var fe = 0; fe < M.length; ++fe) {
      var le = M.charCodeAt(fe);
      q.write_shift(1, le >= 128 ? 95 : le);
    }
    return q.write_shift(1, 0), q;
  }
  function R(O, U) {
    var L = _(O);
    L[1].v = O.read_shift(2);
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
  function F(O, U) {
    var L = _(O), M = O.read_shift(4), q = O.read_shift(4), fe = O.read_shift(2);
    if (fe == 65535)
      return M === 0 && q === 3221225472 ? (L[1].t = "e", L[1].v = 15) : M === 0 && q === 3489660928 ? (L[1].t = "e", L[1].v = 42) : L[1].v = 0, L;
    var le = fe & 32768;
    return fe = (fe & 32767) - 16446, L[1].v = (1 - le * 2) * (q * Math.pow(2, fe + 32) + M * Math.pow(2, fe)), L;
  }
  function A(O, U, L, M) {
    var q = Z(14);
    if (q.write_shift(2, O), q.write_shift(1, L), q.write_shift(1, U), M == 0)
      return q.write_shift(4, 0), q.write_shift(4, 0), q.write_shift(2, 65535), q;
    var fe = 0, le = 0, ie = 0, ae = 0;
    return M < 0 && (fe = 1, M = -M), le = Math.log2(M) | 0, M /= Math.pow(2, le - 31), ae = M >>> 0, ae & 2147483648 || (M /= 2, ++le, ae = M >>> 0), M -= ae, ae |= 2147483648, ae >>>= 0, M *= Math.pow(2, 32), ie = M >>> 0, q.write_shift(4, ie), q.write_shift(4, ae), le += 16383 + (fe ? 32768 : 0), q.write_shift(2, le), q;
  }
  function P(O, U) {
    var L = F(O);
    return O.l += U - 14, L;
  }
  function N(O, U) {
    var L = _(O), M = O.read_shift(4);
    return L[1].v = M >> 6, L;
  }
  function W(O, U) {
    var L = _(O), M = O.read_shift(8, "f");
    return L[1].v = M, L;
  }
  function se(O, U) {
    var L = W(O);
    return O.l += U - 10, L;
  }
  function z(O, U) {
    return O[O.l + U - 1] == 0 ? O.read_shift(U, "cstr") : "";
  }
  function ee(O, U) {
    var L = O[O.l++];
    L > U - 1 && (L = U - 1);
    for (var M = ""; M.length < L; ) M += String.fromCharCode(O[O.l++]);
    return M;
  }
  function re(O, U, L) {
    if (!(!L.qpro || U < 21)) {
      var M = O.read_shift(1);
      O.l += 17, O.l += 1, O.l += 2;
      var q = O.read_shift(U - 21, "cstr");
      return [M, q];
    }
  }
  function Ue(O, U) {
    for (var L = {}, M = O.l + U; O.l < M; ) {
      var q = O.read_shift(2);
      if (q == 14e3) {
        for (L[q] = [0, ""], L[q][0] = O.read_shift(2); O[O.l]; )
          L[q][1] += String.fromCharCode(O[O.l]), O.l++;
        O.l++;
      }
    }
    return L;
  }
  function H(O, U) {
    var L = Z(5 + O.length);
    L.write_shift(2, 14e3), L.write_shift(2, U);
    for (var M = 0; M < O.length; ++M) {
      var q = O.charCodeAt(M);
      L[L.l++] = q > 127 ? 95 : q;
    }
    return L[L.l++] = 0, L;
  }
  var Se = {
    /*::[*/
    0: { n: "BOF", f: Et },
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
    13: { n: "INTEGER", f: d },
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
  }, Ie = {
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
    22: { n: "LABEL16", f: S },
    /*::[*/
    23: { n: "NUMBER17", f: F },
    /*::[*/
    24: { n: "NUMBER18", f: R },
    /*::[*/
    25: { n: "FORMULA19", f: P },
    /*::[*/
    26: { n: "FORMULA1A" },
    /*::[*/
    27: { n: "XFORMAT", f: Ue },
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
    37: { n: "NUMBER25", f: N },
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
function om(e) {
  var r = {}, t = e.match(Xt), a = 0, n = !1;
  if (t) for (; a != t.length; ++a) {
    var i = Ae(t[a]);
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
        r.cp = v0[parseInt(i.val, 10)];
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
var cm = /* @__PURE__ */ function() {
  var e = ui("t"), r = ui("rPr");
  function t(i) {
    var s = i.match(e);
    if (!s) return { t: "s", v: "" };
    var o = { t: "s", v: Ve(s[1]) }, c = i.match(r);
    return c && (o.s = om(c[1])), o;
  }
  var a = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
  return function(s) {
    return s.replace(a, "").split(n).map(t).filter(function(o) {
      return o.v;
    });
  };
}(), fm = /* @__PURE__ */ function() {
  var r = /(\r\n|\n)/g;
  function t(n, i, s) {
    var o = [];
    n.u && o.push("text-decoration: underline;"), n.uval && o.push("text-underline-style:" + n.uval + ";"), n.sz && o.push("font-size:" + n.sz + "pt;"), n.outline && o.push("text-effect: outline;"), n.shadow && o.push("text-shadow: auto;"), i.push('<span style="' + o.join("") + '">'), n.b && (i.push("<b>"), s.push("</b>")), n.i && (i.push("<i>"), s.push("</i>")), n.strike && (i.push("<s>"), s.push("</s>"));
    var c = n.valign || "";
    return c == "superscript" || c == "super" ? c = "sup" : c == "subscript" && (c = "sub"), c != "" && (i.push("<" + c + ">"), s.push("</" + c + ">")), s.push("</span>"), n;
  }
  function a(n) {
    var i = [[], n.v, []];
    return n.v ? (n.s && t(n.s, i[0], i[2]), i[0].join("") + i[1].replace(r, "<br/>") + i[2].join("")) : "";
  }
  return function(i) {
    return i.map(a).join("");
  };
}(), lm = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, um = /<(?:\w+:)?r>/, hm = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function H0(e, r) {
  var t = r ? r.cellHTML : !0, a = {};
  return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (a.t = Ve(qe(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), a.r = qe(e), t && (a.h = I0(a.t))) : (
    /*y = */
    e.match(um) && (a.r = qe(e), a.t = Ve(qe((e.replace(hm, "").match(lm) || []).join("").replace(Xt, ""))), t && (a.h = fm(cm(a.r))))
  ), a) : { t: "" };
}
var dm = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, pm = /<(?:\w+:)?(?:si|sstItem)>/g, mm = /<\/(?:\w+:)?(?:si|sstItem)>/;
function xm(e, r) {
  var t = [], a = "";
  if (!e) return t;
  var n = e.match(dm);
  if (n) {
    a = n[2].replace(pm, "").split(mm);
    for (var i = 0; i != a.length; ++i) {
      var s = H0(a[i].trim(), r);
      s != null && (t[t.length] = s);
    }
    n = Ae(n[1]), t.Count = n.count, t.Unique = n.uniqueCount;
  }
  return t;
}
var gm = /^\s|\s$|[\t\n\r]/;
function yl(e, r) {
  if (!r.bookSST) return "";
  var t = [yt];
  t[t.length] = ue("sst", null, {
    xmlns: Ya[0],
    count: e.Count,
    uniqueCount: e.Unique
  });
  for (var a = 0; a != e.length; ++a)
    if (e[a] != null) {
      var n = e[a], i = "<si>";
      n.r ? i += n.r : (i += "<t", n.t || (n.t = ""), n.t.match(gm) && (i += ' xml:space="preserve"'), i += ">" + Qe(n.t) + "</t>"), i += "</si>", t[t.length] = i;
    }
  return t.length > 2 && (t[t.length] = "</sst>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function wm(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function vm(e, r) {
  var t = [], a = !1;
  return ca(e, function(i, s, o) {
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
function ym(e, r) {
  return r || (r = Z(8)), r.write_shift(4, e.Count), r.write_shift(4, e.Unique), r;
}
var _m = Cd;
function km(e) {
  var r = rr();
  te(r, 159, ym(e));
  for (var t = 0; t < e.length; ++t) te(r, 19, _m(e[t]));
  return te(
    r,
    160
    /* BrtEndSst */
  ), r.end();
}
function _l(e) {
  for (var r = [], t = e.split(""), a = 0; a < t.length; ++a) r[a] = t[a].charCodeAt(0);
  return r;
}
function aa(e, r) {
  var t = {};
  return t.Major = e.read_shift(2), t.Minor = e.read_shift(2), r >= 4 && (e.l += r - 4), t;
}
function Sm(e) {
  var r = {};
  return r.id = e.read_shift(0, "lpp4"), r.R = aa(e, 4), r.U = aa(e, 4), r.W = aa(e, 4), r;
}
function Em(e) {
  for (var r = e.read_shift(4), t = e.l + r - 4, a = {}, n = e.read_shift(4), i = []; n-- > 0; ) i.push({ t: e.read_shift(4), v: e.read_shift(0, "lpp4") });
  if (a.name = e.read_shift(0, "lpp4"), a.comps = i, e.l != t) throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + t);
  return a;
}
function Tm(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(Em(e));
  return r;
}
function bm(e) {
  var r = [];
  e.l += 4;
  for (var t = e.read_shift(4); t-- > 0; ) r.push(e.read_shift(0, "lpp4"));
  return r;
}
function Fm(e) {
  var r = {};
  return e.read_shift(4), e.l += 4, r.id = e.read_shift(0, "lpp4"), r.name = e.read_shift(0, "lpp4"), r.R = aa(e, 4), r.U = aa(e, 4), r.W = aa(e, 4), r;
}
function Am(e) {
  var r = Fm(e);
  if (r.ename = e.read_shift(0, "8lpp4"), r.blksz = e.read_shift(4), r.cmode = e.read_shift(4), e.read_shift(4) != 4) throw new Error("Bad !Primary record");
  return r;
}
function kl(e, r) {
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
function Sl(e, r) {
  var t = {}, a = e.l + r;
  return e.l += 4, t.Salt = e.slice(e.l, e.l + 16), e.l += 16, t.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), t.VerifierHash = e.slice(e.l, a), e.l = a, t;
}
function Im(e) {
  var r = aa(e);
  switch (r.Minor) {
    case 2:
      return [r.Minor, Bm(e)];
    case 3:
      return [r.Minor, Cm()];
    case 4:
      return [r.Minor, Dm(e)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + r.Minor);
}
function Bm(e) {
  var r = e.read_shift(4);
  if ((r & 63) != 36) throw new Error("EncryptionInfo mismatch");
  var t = e.read_shift(4), a = kl(e, t), n = Sl(e, e.length - e.l);
  return { t: "Std", h: a, v: n };
}
function Cm() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function Dm(e) {
  var r = ["saltSize", "blockSize", "keyBits", "hashSize", "cipherAlgorithm", "cipherChaining", "hashAlgorithm", "saltValue"];
  e.l += 4;
  var t = e.read_shift(e.length - e.l, "utf8"), a = {};
  return t.replace(Xt, function(i) {
    var s = Ae(i);
    switch (Wr(s[0])) {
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
function Nm(e, r) {
  var t = {}, a = t.EncryptionVersionInfo = aa(e, 4);
  if (r -= 4, a.Minor != 2) throw new Error("unrecognized minor version code: " + a.Minor);
  if (a.Major > 4 || a.Major < 2) throw new Error("unrecognized major version code: " + a.Major);
  t.Flags = e.read_shift(4), r -= 4;
  var n = e.read_shift(4);
  return r -= 4, t.EncryptionHeader = kl(e, n), r -= n, t.EncryptionVerifier = Sl(e, r), t;
}
function Om(e) {
  var r = {}, t = r.EncryptionVersionInfo = aa(e, 4);
  if (t.Major != 1 || t.Minor != 1) throw "unrecognized version code " + t.Major + " : " + t.Minor;
  return r.Salt = e.read_shift(16), r.EncryptedVerifier = e.read_shift(16), r.EncryptedVerifierHash = e.read_shift(16), r;
}
function V0(e) {
  var r = 0, t, a = _l(e), n = a.length + 1, i, s, o, c, f;
  for (t = wa(n), t[0] = a.length, i = 1; i != n; ++i) t[i] = a[i - 1];
  for (i = n - 1; i >= 0; --i)
    s = t[i], o = r & 16384 ? 1 : 0, c = r << 1 & 32767, f = o | c, r = f ^ s;
  return r ^ 52811;
}
var El = /* @__PURE__ */ function() {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0], r = [57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287, 34041, 10252, 43370, 20163], t = [44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267, 50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885, 1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821, 43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791, 40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592, 63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697, 3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388, 60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251, 34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516, 33032, 4657, 9314, 18628], a = function(s) {
    return (s / 2 | s * 128) & 255;
  }, n = function(s, o) {
    return a(s ^ o);
  }, i = function(s) {
    for (var o = r[s.length - 1], c = 104, f = s.length - 1; f >= 0; --f)
      for (var l = s[f], u = 0; u != 7; ++u)
        l & 64 && (o ^= t[c]), l *= 2, --c;
    return o;
  };
  return function(s) {
    for (var o = _l(s), c = i(o), f = o.length, l = wa(16), u = 0; u != 16; ++u) l[u] = 0;
    var d, h, m;
    for ((f & 1) === 1 && (d = c >> 8, l[f] = n(e[0], d), --f, d = c & 255, h = o[o.length - 1], l[f] = n(h, d)); f > 0; )
      --f, d = c >> 8, l[f] = n(o[f], d), --f, d = c & 255, l[f] = n(o[f], d);
    for (f = 15, m = 15 - o.length; m > 0; )
      d = c >> 8, l[f] = n(e[m], d), --f, --m, d = c & 255, l[f] = n(o[f], d), --f, --m;
    return l;
  };
}(), Pm = function(e, r, t, a, n) {
  n || (n = r), a || (a = El(e));
  var i, s;
  for (i = 0; i != r.length; ++i)
    s = r[i], s ^= a[t], s = (s >> 5 | s << 3) & 255, n[i] = s, ++t;
  return [n, t, a];
}, Rm = function(e) {
  var r = 0, t = El(e);
  return function(a) {
    var n = Pm("", a, r, t);
    return r = n[1], n[0];
  };
};
function Lm(e, r, t, a) {
  var n = { key: Et(e), verificationBytes: Et(e) };
  return t.password && (n.verifier = V0(t.password)), a.valid = n.verificationBytes === n.verifier, a.valid && (a.insitu = Rm(t.password)), n;
}
function Mm(e, r, t) {
  var a = t || {};
  return a.Info = e.read_shift(2), e.l -= 2, a.Info === 1 ? a.Data = Om(e) : a.Data = Nm(e, r), a;
}
function Um(e, r, t) {
  var a = { Type: t.biff >= 8 ? e.read_shift(2) : 0 };
  return a.Type ? Mm(e, r - 2, a) : Lm(e, t.biff >= 8 ? r : r - 2, t, a), a;
}
var Tl = /* @__PURE__ */ function() {
  function e(n, i) {
    switch (i.type) {
      case "base64":
        return r(ur(n), i);
      case "binary":
        return r(n, i);
      case "buffer":
        return r(Pe && Buffer.isBuffer(n) ? n.toString("binary") : Ea(n), i);
      case "array":
        return r(Wa(n), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function r(n, i) {
    var s = i || {}, o = s.dense ? [] : {}, c = n.match(/\\trowd.*?\\row\b/g);
    if (!c.length) throw new Error("RTF missing table");
    var f = { s: { c: 0, r: 0 }, e: { c: 0, r: c.length - 1 } };
    return c.forEach(function(l, u) {
      Array.isArray(o) && (o[u] = []);
      for (var d = /\\\w+\b/g, h = 0, m, p = -1; m = d.exec(l); ) {
        switch (m[0]) {
          case "\\cell":
            var x = l.slice(h, d.lastIndex - m[0].length);
            if (x[0] == " " && (x = x.slice(1)), ++p, x.length) {
              var w = { v: x, t: "s" };
              Array.isArray(o) ? o[u][p] = w : o[Fe({ r: u, c: p })] = w;
            }
            break;
        }
        h = d.lastIndex;
      }
      p > f.e.c && (f.e.c = p);
    }), o["!ref"] = Ce(f), o;
  }
  function t(n, i) {
    return Ta(e(n, i), i);
  }
  function a(n) {
    for (var i = ["{\\rtf1\\ansi"], s = je(n["!ref"]), o, c = Array.isArray(n), f = s.s.r; f <= s.e.r; ++f) {
      i.push("\\trowd\\trautofit1");
      for (var l = s.s.c; l <= s.e.c; ++l) i.push("\\cellx" + (l + 1));
      for (i.push("\\pard\\intbl"), l = s.s.c; l <= s.e.c; ++l) {
        var u = Fe({ r: f, c: l });
        o = c ? (n[f] || [])[l] : n[u], !(!o || o.v == null && (!o.f || o.F)) && (i.push(" " + (o.w || (ia(o), o.w))), i.push("\\cell"));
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
function $m(e) {
  var r = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [parseInt(r.slice(0, 2), 16), parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16)];
}
function mi(e) {
  for (var r = 0, t = 1; r != 3; ++r) t = t * 256 + (e[r] > 255 ? 255 : e[r] < 0 ? 0 : e[r]);
  return t.toString(16).toUpperCase().slice(1);
}
function zm(e) {
  var r = e[0] / 255, t = e[1] / 255, a = e[2] / 255, n = Math.max(r, t, a), i = Math.min(r, t, a), s = n - i;
  if (s === 0) return [0, 0, r];
  var o = 0, c = 0, f = n + i;
  switch (c = s / (f > 1 ? 2 - f : f), n) {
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
  return [o / 6, c, f / 2];
}
function Wm(e) {
  var r = e[0], t = e[1], a = e[2], n = t * 2 * (a < 0.5 ? a : 1 - a), i = a - n / 2, s = [i, i, i], o = 6 * r, c;
  if (t !== 0) switch (o | 0) {
    case 0:
    case 6:
      c = n * o, s[0] += n, s[1] += c;
      break;
    case 1:
      c = n * (2 - o), s[0] += c, s[1] += n;
      break;
    case 2:
      c = n * (o - 2), s[1] += n, s[2] += c;
      break;
    case 3:
      c = n * (4 - o), s[1] += c, s[2] += n;
      break;
    case 4:
      c = n * (o - 4), s[2] += n, s[0] += c;
      break;
    case 5:
      c = n * (6 - o), s[2] += c, s[0] += n;
      break;
  }
  for (var f = 0; f != 3; ++f) s[f] = Math.round(s[f] * 255);
  return s;
}
function hs(e, r) {
  if (r === 0) return e;
  var t = zm($m(e));
  return r < 0 ? t[2] = t[2] * (1 + r) : t[2] = 1 - (1 - t[2]) * (1 - r), mi(Wm(t));
}
var bl = 6, Hm = 15, Vm = 1, Wt = bl;
function xi(e) {
  return Math.floor((e + Math.round(128 / Wt) / 256) * Wt);
}
function gi(e) {
  return Math.floor((e - 5) / Wt * 100 + 0.5) / 100;
}
function ds(e) {
  return Math.round((e * Wt + 5) / Wt * 256) / 256;
}
function Us(e) {
  return ds(gi(xi(e)));
}
function j0(e) {
  var r = Math.abs(e - Us(e)), t = Wt;
  if (r > 5e-3) for (Wt = Vm; Wt < Hm; ++Wt) Math.abs(e - Us(e)) <= r && (r = Math.abs(e - Us(e)), t = Wt);
  Wt = t;
}
function va(e) {
  e.width ? (e.wpx = xi(e.width), e.wch = gi(e.wpx), e.MDW = Wt) : e.wpx ? (e.wch = gi(e.wpx), e.width = ds(e.wch), e.MDW = Wt) : typeof e.wch == "number" && (e.width = ds(e.wch), e.wpx = xi(e.width), e.MDW = Wt), e.customWidth && delete e.customWidth;
}
var jm = 96, Fl = jm;
function wi(e) {
  return e * 96 / Fl;
}
function _n(e) {
  return e * Fl / 96;
}
var Gm = {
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
function Xm(e, r, t, a) {
  r.Borders = [];
  var n = {}, i = !1;
  (e[0].match(Xt) || []).forEach(function(s) {
    var o = Ae(s);
    switch (Wr(o[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        n = /*::(*/
        {}, o.diagonalUp && (n.diagonalUp = rt(o.diagonalUp)), o.diagonalDown && (n.diagonalDown = rt(o.diagonalDown)), r.Borders.push(n);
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
function Ym(e, r, t, a) {
  r.Fills = [];
  var n = {}, i = !1;
  (e[0].match(Xt) || []).forEach(function(s) {
    var o = Ae(s);
    switch (Wr(o[0])) {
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
function Km(e, r, t, a) {
  r.Fonts = [];
  var n = {}, i = !1;
  (e[0].match(Xt) || []).forEach(function(s) {
    var o = Ae(s);
    switch (Wr(o[0])) {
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
        o.val && (n.name = qe(o.val));
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        n.bold = o.val ? rt(o.val) : 1;
        break;
      case "<b/>":
        n.bold = 1;
        break;
      case "<i":
        n.italic = o.val ? rt(o.val) : 1;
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
        n.strike = o.val ? rt(o.val) : 1;
        break;
      case "<strike/>":
        n.strike = 1;
        break;
      case "<outline":
        n.outline = o.val ? rt(o.val) : 1;
        break;
      case "<outline/>":
        n.outline = 1;
        break;
      case "<shadow":
        n.shadow = o.val ? rt(o.val) : 1;
        break;
      case "<shadow/>":
        n.shadow = 1;
        break;
      case "<condense":
        n.condense = o.val ? rt(o.val) : 1;
        break;
      case "<condense/>":
        n.condense = 1;
        break;
      case "<extend":
        n.extend = o.val ? rt(o.val) : 1;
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
        o.codepage = v0[parseInt(o.val, 10)];
        break;
      case "<color":
        if (n.color || (n.color = {}), o.auto && (n.color.auto = rt(o.auto)), o.rgb) n.color.rgb = o.rgb.slice(-6);
        else if (o.indexed) {
          n.color.index = parseInt(o.indexed, 10);
          var c = Pa[n.color.index];
          n.color.index == 81 && (c = Pa[1]), c || (c = Pa[1]), n.color.rgb = c[0].toString(16) + c[1].toString(16) + c[2].toString(16);
        } else o.theme && (n.color.theme = parseInt(o.theme, 10), o.tint && (n.color.tint = parseFloat(o.tint)), o.theme && t.themeElements && t.themeElements.clrScheme && (n.color.rgb = hs(t.themeElements.clrScheme[n.color.theme].rgb, n.color.tint || 0)));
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
function Jm(e, r, t) {
  r.NumberFmt = [];
  for (var a = dt(be), n = 0; n < a.length; ++n) r.NumberFmt[a[n]] = be[a[n]];
  var i = e[0].match(Xt);
  if (i)
    for (n = 0; n < i.length; ++n) {
      var s = Ae(i[n]);
      switch (Wr(s[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var o = Ve(qe(s.formatCode)), c = parseInt(s.numFmtId, 10);
            if (r.NumberFmt[c] = o, c > 0) {
              if (c > 392) {
                for (c = 392; c > 60 && r.NumberFmt[c] != null; --c) ;
                r.NumberFmt[c] = o;
              }
              ra(o, c);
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
function Zm(e) {
  var r = ["<numFmts>"];
  return [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(t) {
    for (var a = t[0]; a <= t[1]; ++a) e[a] != null && (r[r.length] = ue("numFmt", null, { numFmtId: a, formatCode: Qe(e[a]) }));
  }), r.length === 1 ? "" : (r[r.length] = "</numFmts>", r[0] = ue("numFmts", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var Gi = ["numFmtId", "fillId", "fontId", "borderId", "xfId"], Xi = ["applyAlignment", "applyBorder", "applyFill", "applyFont", "applyNumberFormat", "applyProtection", "pivotButton", "quotePrefix"];
function Qm(e, r, t) {
  r.CellXf = [];
  var a, n = !1;
  (e[0].match(Xt) || []).forEach(function(i) {
    var s = Ae(i), o = 0;
    switch (Wr(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        for (a = s, delete a[0], o = 0; o < Gi.length; ++o) a[Gi[o]] && (a[Gi[o]] = parseInt(a[Gi[o]], 10));
        for (o = 0; o < Xi.length; ++o) a[Xi[o]] && (a[Xi[o]] = rt(a[Xi[o]]));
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
        var c = {};
        s.vertical && (c.vertical = s.vertical), s.horizontal && (c.horizontal = s.horizontal), s.textRotation != null && (c.textRotation = s.textRotation), s.indent && (c.indent = s.indent), s.wrapText && (c.wrapText = rt(s.wrapText)), a.alignment = c;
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
function qm(e) {
  var r = [];
  return r[r.length] = ue("cellXfs", null), e.forEach(function(t) {
    r[r.length] = ue("xf", null, t);
  }), r[r.length] = "</cellXfs>", r.length === 2 ? "" : (r[0] = ue("cellXfs", null, { count: r.length - 2 }).replace("/>", ">"), r.join(""));
}
var ex = /* @__PURE__ */ function() {
  var r = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, t = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, a = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, n = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function(o, c, f) {
    var l = {};
    if (!o) return l;
    o = o.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
    var u;
    return (u = o.match(r)) && Jm(u, l, f), (u = o.match(n)) && Km(u, l, c, f), (u = o.match(a)) && Ym(u, l, c, f), (u = o.match(i)) && Xm(u, l, c, f), (u = o.match(t)) && Qm(u, l, f), l;
  };
}();
function Al(e, r) {
  var t = [yt, ue("styleSheet", null, {
    xmlns: Ya[0],
    "xmlns:vt": bt.vt
  })], a;
  return e.SSF && (a = Zm(e.SSF)) != null && (t[t.length] = a), t[t.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', t[t.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', t[t.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', t[t.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (a = qm(r.cellXfs)) && (t[t.length] = a), t[t.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', t[t.length] = '<dxfs count="0"/>', t[t.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', t.length > 2 && (t[t.length] = "</styleSheet>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function tx(e, r) {
  var t = e.read_shift(2), a = jt(e);
  return [t, a];
}
function rx(e, r, t) {
  t || (t = Z(6 + 4 * r.length)), t.write_shift(2, e), Bt(r, t);
  var a = t.length > t.l ? t.slice(0, t.l) : t;
  return t.l == null && (t.l = t.length), a;
}
function ax(e, r, t) {
  var a = {};
  a.sz = e.read_shift(2) / 20;
  var n = Md(e);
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
  var c = e.read_shift(1);
  switch (c > 0 && (a.charset = c), e.l++, a.color = Ld(e), e.read_shift(1)) {
    case 1:
      a.scheme = "major";
      break;
    case 2:
      a.scheme = "minor";
      break;
  }
  return a.name = jt(e), a;
}
function nx(e, r) {
  r || (r = Z(25 + 4 * 32)), r.write_shift(2, e.sz * 20), Ud(e, r), r.write_shift(2, e.bold ? 700 : 400);
  var t = 0;
  e.vertAlign == "superscript" ? t = 1 : e.vertAlign == "subscript" && (t = 2), r.write_shift(2, t), r.write_shift(1, e.underline || 0), r.write_shift(1, e.family || 0), r.write_shift(1, e.charset || 0), r.write_shift(1, 0), fs(e.color, r);
  var a = 0;
  return a = 2, r.write_shift(1, a), Bt(e.name, r), r.length > r.l ? r.slice(0, r.l) : r;
}
var ix = [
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
], $s, sx = Gt;
function dc(e, r) {
  r || (r = Z(4 * 3 + 8 * 7 + 16 * 1)), $s || ($s = _s(ix));
  var t = $s[e.patternType];
  t == null && (t = 40), r.write_shift(4, t);
  var a = 0;
  if (t != 40)
    for (fs({ auto: 1 }, r), fs({ auto: 1 }, r); a < 12; ++a) r.write_shift(4, 0);
  else {
    for (; a < 4; ++a) r.write_shift(4, 0);
    for (; a < 12; ++a) r.write_shift(4, 0);
  }
  return r.length > r.l ? r.slice(0, r.l) : r;
}
function ox(e, r) {
  var t = e.l + r, a = e.read_shift(2), n = e.read_shift(2);
  return e.l = t, { ixfe: a, numFmtId: n };
}
function Il(e, r, t) {
  t || (t = Z(16)), t.write_shift(2, r || 0), t.write_shift(2, e.numFmtId || 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
  var a = 0;
  return t.write_shift(1, a), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(1, 0), t;
}
function Mn(e, r) {
  return r || (r = Z(10)), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var cx = Gt;
function fx(e, r) {
  return r || (r = Z(51)), r.write_shift(1, 0), Mn(null, r), Mn(null, r), Mn(null, r), Mn(null, r), Mn(null, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function lx(e, r) {
  return r || (r = Z(12 + 4 * 10)), r.write_shift(4, e.xfId), r.write_shift(2, 1), r.write_shift(1, 0), r.write_shift(1, 0), cs(e.name || "", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function ux(e, r, t) {
  var a = Z(2052);
  return a.write_shift(4, e), cs(r, a), cs(t, a), a.length > a.l ? a.slice(0, a.l) : a;
}
function hx(e, r, t) {
  var a = {};
  a.NumberFmt = [];
  for (var n in be) a.NumberFmt[n] = be[n];
  a.CellXf = [], a.Fonts = [];
  var i = [], s = !1;
  return ca(e, function(c, f, l) {
    switch (l) {
      case 44:
        a.NumberFmt[c[0]] = c[1], ra(c[1], c[0]);
        break;
      case 43:
        a.Fonts.push(c), c.color.theme != null && r && r.themeElements && r.themeElements.clrScheme && (c.color.rgb = hs(r.themeElements.clrScheme[c.color.theme].rgb, c.color.tint || 0));
        break;
      case 1025:
        break;
      case 45:
        break;
      case 46:
        break;
      case 47:
        i[i.length - 1] == 617 && a.CellXf.push(c);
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
        if (f.T > 0) i.push(l);
        else if (f.T < 0) i.pop();
        else if (!s || t.WTF && i[i.length - 1] != 37) throw new Error("Unexpected record 0x" + l.toString(16));
    }
  }), a;
}
function dx(e, r) {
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
      for (var n = a[0]; n <= a[1]; ++n) r[n] != null && te(e, 44, rx(n, r[n]));
    }), te(
      e,
      616
      /* BrtEndFmts */
    ));
  }
}
function px(e) {
  var r = 1;
  te(e, 611, Or(r)), te(e, 43, nx({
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
function mx(e) {
  var r = 2;
  te(e, 603, Or(r)), te(e, 45, dc({ patternType: "none" })), te(e, 45, dc({ patternType: "gray125" })), te(
    e,
    604
    /* BrtEndFills */
  );
}
function xx(e) {
  var r = 1;
  te(e, 613, Or(r)), te(e, 46, fx()), te(
    e,
    614
    /* BrtEndBorders */
  );
}
function gx(e) {
  var r = 1;
  te(e, 626, Or(r)), te(e, 47, Il({
    numFmtId: 0
  }, 65535)), te(
    e,
    627
    /* BrtEndCellStyleXFs */
  );
}
function wx(e, r) {
  te(e, 617, Or(r.length)), r.forEach(function(t) {
    te(e, 47, Il(t, 0));
  }), te(
    e,
    618
    /* BrtEndCellXFs */
  );
}
function vx(e) {
  var r = 1;
  te(e, 619, Or(r)), te(e, 48, lx({
    xfId: 0,
    name: "Normal"
  })), te(
    e,
    620
    /* BrtEndStyles */
  );
}
function yx(e) {
  var r = 0;
  te(e, 505, Or(r)), te(
    e,
    506
    /* BrtEndDXFs */
  );
}
function _x(e) {
  var r = 0;
  te(e, 508, ux(r, "TableStyleMedium9", "PivotStyleMedium4")), te(
    e,
    509
    /* BrtEndTableStyles */
  );
}
function kx(e, r) {
  var t = rr();
  return te(
    t,
    278
    /* BrtBeginStyleSheet */
  ), dx(t, e.SSF), px(t), mx(t), xx(t), gx(t), wx(t, r.cellXfs), vx(t), yx(t), _x(t), te(
    t,
    279
    /* BrtEndStyleSheet */
  ), t.end();
}
var Sx = [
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
function Ex(e, r, t) {
  r.themeElements.clrScheme = [];
  var a = {};
  (e[0].match(Xt) || []).forEach(function(n) {
    var i = Ae(n);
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
        i[0].charAt(1) === "/" ? (r.themeElements.clrScheme[Sx.indexOf(i[0])] = a, a = {}) : a.name = i[0].slice(3, i[0].length - 1);
        break;
      default:
        if (t && t.WTF) throw new Error("Unrecognized " + i[0] + " in clrScheme");
    }
  });
}
function Tx() {
}
function bx() {
}
var Fx = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, Ax = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, Ix = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function Bx(e, r, t) {
  r.themeElements = {};
  var a;
  [
    /* clrScheme CT_ColorScheme */
    ["clrScheme", Fx, Ex],
    /* fontScheme CT_FontScheme */
    ["fontScheme", Ax, Tx],
    /* fmtScheme CT_StyleMatrix */
    ["fmtScheme", Ix, bx]
  ].forEach(function(n) {
    if (!(a = e.match(n[1]))) throw new Error(n[0] + " not found in themeElements");
    n[2](a, r, t);
  });
}
var Cx = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function Bl(e, r) {
  (!e || e.length === 0) && (e = G0());
  var t, a = {};
  if (!(t = e.match(Cx))) throw new Error("themeElements not found in theme");
  return Bx(t[0], a, r), a.raw = e, a;
}
function G0(e, r) {
  if (r && r.themeXLSX) return r.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var t = [yt];
  return t[t.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', t[t.length] = "<a:themeElements>", t[t.length] = '<a:clrScheme name="Office">', t[t.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', t[t.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', t[t.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', t[t.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', t[t.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', t[t.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', t[t.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', t[t.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', t[t.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', t[t.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', t[t.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', t[t.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', t[t.length] = "</a:clrScheme>", t[t.length] = '<a:fontScheme name="Office">', t[t.length] = "<a:majorFont>", t[t.length] = '<a:latin typeface="Cambria"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Times New Roman"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:majorFont>", t[t.length] = "<a:minorFont>", t[t.length] = '<a:latin typeface="Calibri"/>', t[t.length] = '<a:ea typeface=""/>', t[t.length] = '<a:cs typeface=""/>', t[t.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', t[t.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', t[t.length] = '<a:font script="Hans" typeface="宋体"/>', t[t.length] = '<a:font script="Hant" typeface="新細明體"/>', t[t.length] = '<a:font script="Arab" typeface="Arial"/>', t[t.length] = '<a:font script="Hebr" typeface="Arial"/>', t[t.length] = '<a:font script="Thai" typeface="Tahoma"/>', t[t.length] = '<a:font script="Ethi" typeface="Nyala"/>', t[t.length] = '<a:font script="Beng" typeface="Vrinda"/>', t[t.length] = '<a:font script="Gujr" typeface="Shruti"/>', t[t.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', t[t.length] = '<a:font script="Knda" typeface="Tunga"/>', t[t.length] = '<a:font script="Guru" typeface="Raavi"/>', t[t.length] = '<a:font script="Cans" typeface="Euphemia"/>', t[t.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', t[t.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', t[t.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', t[t.length] = '<a:font script="Thaa" typeface="MV Boli"/>', t[t.length] = '<a:font script="Deva" typeface="Mangal"/>', t[t.length] = '<a:font script="Telu" typeface="Gautami"/>', t[t.length] = '<a:font script="Taml" typeface="Latha"/>', t[t.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', t[t.length] = '<a:font script="Orya" typeface="Kalinga"/>', t[t.length] = '<a:font script="Mlym" typeface="Kartika"/>', t[t.length] = '<a:font script="Laoo" typeface="DokChampa"/>', t[t.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', t[t.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', t[t.length] = '<a:font script="Viet" typeface="Arial"/>', t[t.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', t[t.length] = '<a:font script="Geor" typeface="Sylfaen"/>', t[t.length] = "</a:minorFont>", t[t.length] = "</a:fontScheme>", t[t.length] = '<a:fmtScheme name="Office">', t[t.length] = "<a:fillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="1"/>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:lin ang="16200000" scaled="0"/>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:fillStyleLst>", t[t.length] = "<a:lnStyleLst>", t[t.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', t[t.length] = "</a:lnStyleLst>", t[t.length] = "<a:effectStyleLst>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = "</a:effectStyle>", t[t.length] = "<a:effectStyle>", t[t.length] = "<a:effectLst>", t[t.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', t[t.length] = "</a:effectLst>", t[t.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', t[t.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', t[t.length] = "</a:effectStyle>", t[t.length] = "</a:effectStyleLst>", t[t.length] = "<a:bgFillStyleLst>", t[t.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = '<a:gradFill rotWithShape="1">', t[t.length] = "<a:gsLst>", t[t.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', t[t.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', t[t.length] = "</a:gsLst>", t[t.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', t[t.length] = "</a:gradFill>", t[t.length] = "</a:bgFillStyleLst>", t[t.length] = "</a:fmtScheme>", t[t.length] = "</a:themeElements>", t[t.length] = "<a:objectDefaults>", t[t.length] = "<a:spDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', t[t.length] = "</a:spDef>", t[t.length] = "<a:lnDef>", t[t.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', t[t.length] = "</a:lnDef>", t[t.length] = "</a:objectDefaults>", t[t.length] = "<a:extraClrSchemeLst/>", t[t.length] = "</a:theme>", t.join("");
}
function Dx(e, r, t) {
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
      s = kf(i, { type: "array" });
    } catch {
      return;
    }
    var o = lr(s, "theme/theme/theme1.xml", !0);
    if (o)
      return Bl(o, t);
  }
}
function Nx(e) {
  return e.read_shift(4);
}
function Ox(e) {
  var r = {};
  switch (r.xclrType = e.read_shift(2), r.nTintShade = e.read_shift(2), r.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      r.xclrValue = Px(e, 4);
      break;
    case 2:
      r.xclrValue = fl(e);
      break;
    case 3:
      r.xclrValue = Nx(e);
      break;
    case 4:
      e.l += 4;
      break;
  }
  return e.l += 8, r;
}
function Px(e, r) {
  return Gt(e, r);
}
function Rx(e, r) {
  return Gt(e, r);
}
function Lx(e) {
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
      a[1] = Ox(e);
      break;
    case 6:
      a[1] = Rx(e, t);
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
function Mx(e, r) {
  var t = e.l + r;
  e.l += 2;
  var a = e.read_shift(2);
  e.l += 2;
  for (var n = e.read_shift(2), i = []; n-- > 0; ) i.push(Lx(e, t - e.l));
  return { ixfe: a, ext: i };
}
function Ux(e, r) {
  r.forEach(function(t) {
    switch (t[0]) {
    }
  });
}
function $x(e, r) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: jt(e)
  };
}
function zx(e) {
  var r = Z(12 + 2 * e.name.length);
  return r.write_shift(4, e.flags), r.write_shift(4, e.version), Bt(e.name, r), r.slice(0, r.l);
}
function Wx(e) {
  for (var r = [], t = e.read_shift(4); t-- > 0; )
    r.push([e.read_shift(4), e.read_shift(4)]);
  return r;
}
function Hx(e) {
  var r = Z(4 + 8 * e.length);
  r.write_shift(4, e.length);
  for (var t = 0; t < e.length; ++t)
    r.write_shift(4, e[t][0]), r.write_shift(4, e[t][1]);
  return r;
}
function Vx(e, r) {
  var t = Z(8 + 2 * r.length);
  return t.write_shift(4, e), Bt(r, t), t.slice(0, t.l);
}
function jx(e) {
  return e.l += 4, e.read_shift(4) != 0;
}
function Gx(e, r) {
  var t = Z(8);
  return t.write_shift(4, e), t.write_shift(4, 1), t;
}
function Xx(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] }, n = t || {}, i = [], s = !1, o = 2;
  return ca(e, function(c, f, l) {
    switch (l) {
      case 335:
        a.Types.push({ name: c.name });
        break;
      case 51:
        c.forEach(function(u) {
          o == 1 ? a.Cell.push({ type: a.Types[u[0] - 1].name, index: u[1] }) : o == 0 && a.Value.push({ type: a.Types[u[0] - 1].name, index: u[1] });
        });
        break;
      case 337:
        o = c ? 1 : 0;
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
        if (!f.T) {
          if (!s || n.WTF && i[i.length - 1] != 35)
            throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }), a;
}
function Yx() {
  var e = rr();
  return te(e, 332), te(e, 334, Or(1)), te(e, 335, zx({
    name: "XLDAPR",
    version: 12e4,
    flags: 3496657072
  })), te(e, 336), te(e, 339, Vx(1, "XLDAPR")), te(e, 52), te(e, 35, Or(514)), te(e, 4096, Or(0)), te(e, 4097, Sr(1)), te(e, 36), te(e, 53), te(e, 340), te(e, 337, Gx(1)), te(e, 51, Hx([[1, 0]])), te(e, 338), te(e, 333), e.end();
}
function Kx(e, r, t) {
  var a = { Types: [], Cell: [], Value: [] };
  if (!e)
    return a;
  var n = !1, i = 2, s;
  return e.replace(Xt, function(o) {
    var c = Ae(o);
    switch (Wr(c[0])) {
      case "<?xml":
        break;
      case "<metadata":
      case "</metadata>":
        break;
      case "<metadataTypes":
      case "</metadataTypes>":
        break;
      case "<metadataType":
        a.Types.push({ name: c.name });
        break;
      case "</metadataType>":
        break;
      case "<futureMetadata":
        for (var f = 0; f < a.Types.length; ++f)
          a.Types[f].name == c.name && (s = a.Types[f]);
        break;
      case "</futureMetadata>":
        break;
      case "<bk>":
        break;
      case "</bk>":
        break;
      case "<rc":
        i == 1 ? a.Cell.push({ type: a.Types[c.t - 1].name, index: +c.v }) : i == 0 && a.Value.push({ type: a.Types[c.t - 1].name, index: +c.v });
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
        s.offsets || (s.offsets = []), s.offsets.push(+c.i);
        break;
      default:
        if (!n && t.WTF)
          throw new Error("unrecognized " + c[0] + " in metadata");
    }
    return o;
  }), a;
}
function Cl() {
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
function Jx(e) {
  var r = [];
  if (!e) return r;
  var t = 1;
  return (e.match(Xt) || []).forEach(function(a) {
    var n = Ae(a);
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
function Zx(e) {
  var r = {};
  r.i = e.read_shift(4);
  var t = {};
  t.r = e.read_shift(4), t.c = e.read_shift(4), r.r = Fe(t);
  var a = e.read_shift(1);
  return a & 2 && (r.l = "1"), a & 8 && (r.a = "1"), r;
}
function Qx(e, r, t) {
  var a = [];
  return ca(e, function(i, s, o) {
    switch (o) {
      case 63:
        a.push(i);
        break;
      default:
        if (!s.T) throw new Error("Unexpected record 0x" + o.toString(16));
    }
  }), a;
}
function qx(e, r, t, a) {
  if (!e) return e;
  var n = a || {}, i = !1;
  ca(e, function(o, c, f) {
    switch (f) {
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
        if (!c.T) {
          if (!i || n.WTF) throw new Error("Unexpected record 0x" + f.toString(16));
        }
    }
  }, n);
}
function eg(e, r) {
  if (!e) return "??";
  var t = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return r["!id"][t].Target;
}
var un = 1024;
function Dl(e, r) {
  for (var t = [21600, 21600], a = ["m0,0l0", t[1], t[0], t[1], t[0], "0xe"].join(","), n = [
    ue("xml", null, { "xmlns:v": or.v, "xmlns:o": or.o, "xmlns:x": or.x, "xmlns:mv": or.mv }).replace(/\/>/, ">"),
    ue("o:shapelayout", ue("o:idmap", null, { "v:ext": "edit", data: e }), { "v:ext": "edit" }),
    ue("v:shapetype", [
      ue("v:stroke", null, { joinstyle: "miter" }),
      ue("v:path", null, { gradientshapeok: "t", "o:connecttype": "rect" })
    ].join(""), { id: "_x0000_t202", "o:spt": 202, coordsize: t.join(","), path: a })
  ]; un < e * 1e3; ) un += 1e3;
  return r.forEach(function(i) {
    var s = lt(i[0]), o = (
      /*::(*/
      { color2: "#BEFF82", type: "gradient" }
    );
    o.type == "gradient" && (o.angle = "-180");
    var c = o.type == "gradient" ? ue("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" }) : null, f = ue("v:fill", c, o), l = { on: "t", obscured: "t" };
    ++un, n = n.concat([
      "<v:shape" + hi({
        id: "_x0000_s" + un,
        type: "#_x0000_t202",
        style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (i[1].hidden ? ";visibility:hidden" : ""),
        fillcolor: "#ECFAD4",
        strokecolor: "#edeaa1"
      }) + ">",
      f,
      ue("v:shadow", null, l),
      ue("v:path", null, { "o:connecttype": "none" }),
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
function pc(e, r, t, a) {
  var n = Array.isArray(e), i;
  r.forEach(function(s) {
    var o = lt(s.ref);
    if (n ? (e[o.r] || (e[o.r] = []), i = e[o.r][o.c]) : i = e[s.ref], !i) {
      i = { t: "z" }, n ? e[o.r][o.c] = i : e[s.ref] = i;
      var c = je(e["!ref"] || "BDWGO1000001:A1");
      c.s.r > o.r && (c.s.r = o.r), c.e.r < o.r && (c.e.r = o.r), c.s.c > o.c && (c.s.c = o.c), c.e.c < o.c && (c.e.c = o.c);
      var f = Ce(c);
      f !== e["!ref"] && (e["!ref"] = f);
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
function tg(e, r) {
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
        var c = Ae(o[0]), f = { author: c.authorId && t[c.authorId] || "sheetjsghost", ref: c.ref, guid: c.guid }, l = lt(c.ref);
        if (!(r.sheetRows && r.sheetRows <= l.r)) {
          var u = s.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), d = !!u && !!u[1] && H0(u[1]) || { r: "", t: "", h: "" };
          f.r = d.r, d.r == "<t></t>" && (d.t = d.h = ""), f.t = (d.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), r.cellHTML && (f.h = d.h), a.push(f);
        }
      }
    }
  }), a;
}
function Nl(e) {
  var r = [yt, ue("comments", null, { xmlns: Ya[0] })], t = [];
  return r.push("<authors>"), e.forEach(function(a) {
    a[1].forEach(function(n) {
      var i = Qe(n.a);
      t.indexOf(i) == -1 && (t.push(i), r.push("<author>" + i + "</author>")), n.T && n.ID && t.indexOf("tc=" + n.ID) == -1 && (t.push("tc=" + n.ID), r.push("<author>tc=" + n.ID + "</author>"));
    });
  }), t.length == 0 && (t.push("SheetJ5"), r.push("<author>SheetJ5</author>")), r.push("</authors>"), r.push("<commentList>"), e.forEach(function(a) {
    var n = 0, i = [];
    if (a[1][0] && a[1][0].T && a[1][0].ID ? n = t.indexOf("tc=" + a[1][0].ID) : a[1].forEach(function(c) {
      c.a && (n = t.indexOf(Qe(c.a))), i.push(c.t || "");
    }), r.push('<comment ref="' + a[0] + '" authorId="' + n + '"><text>'), i.length <= 1) r.push(Ot("t", Qe(i[0] || "")));
    else {
      for (var s = `Comment:
    ` + i[0] + `
`, o = 1; o < i.length; ++o) s += `Reply:
    ` + i[o] + `
`;
      r.push(Ot("t", Qe(s)));
    }
    r.push("</text></comment>");
  }), r.push("</commentList>"), r.length > 2 && (r[r.length] = "</comments>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function rg(e, r) {
  var t = [], a = !1, n = {}, i = 0;
  return e.replace(Xt, function(o, c) {
    var f = Ae(o);
    switch (Wr(f[0])) {
      case "<?xml":
        break;
      case "<ThreadedComments":
        break;
      case "</ThreadedComments>":
        break;
      case "<threadedComment":
        n = { author: f.personId, guid: f.id, ref: f.ref, T: 1 };
        break;
      case "</threadedComment>":
        n.t != null && t.push(n);
        break;
      case "<text>":
      case "<text":
        i = c + o.length;
        break;
      case "</text>":
        n.t = e.slice(i, c).replace(/\r\n/g, `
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
        if (!a && r.WTF) throw new Error("unrecognized " + f[0] + " in threaded comments");
    }
    return o;
  }), t;
}
function ag(e, r, t) {
  var a = [yt, ue("ThreadedComments", null, { xmlns: bt.TCMNT }).replace(/[\/]>/, ">")];
  return e.forEach(function(n) {
    var i = "";
    (n[1] || []).forEach(function(s, o) {
      if (!s.T) {
        delete s.ID;
        return;
      }
      s.a && r.indexOf(s.a) == -1 && r.push(s.a);
      var c = {
        ref: n[0],
        id: "{54EE7951-7262-4200-6969-" + ("000000000000" + t.tcid++).slice(-12) + "}"
      };
      o == 0 ? i = c.id : c.parentId = i, s.ID = c.id, s.a && (c.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + r.indexOf(s.a)).slice(-12) + "}"), a.push(ue("threadedComment", Ot("text", s.t || ""), c));
    });
  }), a.push("</ThreadedComments>"), a.join("");
}
function ng(e, r) {
  var t = [], a = !1;
  return e.replace(Xt, function(i) {
    var s = Ae(i);
    switch (Wr(s[0])) {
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
function ig(e) {
  var r = [yt, ue("personList", null, {
    xmlns: bt.TCMNT,
    "xmlns:x": Ya[0]
  }).replace(/[\/]>/, ">")];
  return e.forEach(function(t, a) {
    r.push(ue("person", null, {
      displayName: t,
      id: "{54EE7950-7262-4200-6969-" + ("000000000000" + a).slice(-12) + "}",
      userId: t,
      providerId: "None"
    }));
  }), r.push("</personList>"), r.join("");
}
function sg(e) {
  var r = {};
  r.iauthor = e.read_shift(4);
  var t = Qa(e);
  return r.rfx = t.s, r.ref = Fe(t.s), e.l += 16, r;
}
function og(e, r) {
  return r == null && (r = Z(36)), r.write_shift(4, e[1].iauthor), Fn(e[0], r), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r;
}
var cg = jt;
function fg(e) {
  return Bt(e.slice(0, 54));
}
function lg(e, r) {
  var t = [], a = [], n = {}, i = !1;
  return ca(e, function(o, c, f) {
    switch (f) {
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
        if (!c.T) {
          if (!i || r.WTF) throw new Error("Unexpected record 0x" + f.toString(16));
        }
    }
  }), t;
}
function ug(e) {
  var r = rr(), t = [];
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
      t.indexOf(n.a) > -1 || (t.push(n.a.slice(0, 54)), te(r, 632, fg(n.a)));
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
      te(r, 635, og([i, n])), n.t && n.t.length > 0 && te(r, 637, Nd(n)), te(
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
var hg = "application/vnd.ms-office.vbaProject";
function dg(e) {
  var r = ye.utils.cfb_new({ root: "R" });
  return e.FullPaths.forEach(function(t, a) {
    if (!(t.slice(-1) === "/" || !t.match(/_VBA_PROJECT_CUR/))) {
      var n = t.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      ye.utils.cfb_add(r, n, e.FileIndex[a].content);
    }
  }), ye.write(r);
}
function pg(e, r) {
  r.FullPaths.forEach(function(t, a) {
    if (a != 0) {
      var n = t.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      n.slice(-1) !== "/" && ye.utils.cfb_add(e, n, r.FileIndex[a].content);
    }
  });
}
var Ol = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function mg() {
  return { "!type": "dialog" };
}
function xg() {
  return { "!type": "dialog" };
}
function gg() {
  return { "!type": "macro" };
}
function wg() {
  return { "!type": "macro" };
}
var gn = /* @__PURE__ */ function() {
  var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, r = { r: 0, c: 0 };
  function t(a, n, i, s) {
    var o = !1, c = !1;
    i.length == 0 ? c = !0 : i.charAt(0) == "[" && (c = !0, i = i.slice(1, -1)), s.length == 0 ? o = !0 : s.charAt(0) == "[" && (o = !0, s = s.slice(1, -1));
    var f = i.length > 0 ? parseInt(i, 10) | 0 : 0, l = s.length > 0 ? parseInt(s, 10) | 0 : 0;
    return o ? l += r.c : --l, c ? f += r.r : --f, n + (o ? "" : "$") + ft(l) + (c ? "" : "$") + vt(f);
  }
  return function(n, i) {
    return r = i, n.replace(e, t);
  };
}(), X0 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, Y0 = /* @__PURE__ */ function() {
  return function(r, t) {
    return r.replace(X0, function(a, n, i, s, o, c) {
      var f = O0(s) - (i ? 0 : t.c), l = N0(c) - (o ? 0 : t.r), u = l == 0 ? "" : o ? l + 1 : "[" + l + "]", d = f == 0 ? "" : i ? f + 1 : "[" + f + "]";
      return n + "R" + u + "C" + d;
    });
  };
}();
function Pl(e, r) {
  return e.replace(X0, function(t, a, n, i, s, o) {
    return a + (n == "$" ? n + i : ft(O0(i) + r.c)) + (s == "$" ? s + o : vt(N0(o) + r.r));
  });
}
function vg(e, r, t) {
  var a = ar(r), n = a.s, i = lt(t), s = { r: i.r - n.r, c: i.c - n.c };
  return Pl(e, s);
}
function yg(e) {
  return e.length != 1;
}
function mc(e) {
  return e.replace(/_xlfn\./g, "");
}
function _t(e) {
  e.l += 1;
}
function ya(e, r) {
  var t = e.read_shift(2);
  return [t & 16383, t >> 14 & 1, t >> 15 & 1];
}
function Rl(e, r, t) {
  var a = 2;
  if (t) {
    if (t.biff >= 2 && t.biff <= 5) return Ll(e);
    t.biff == 12 && (a = 4);
  }
  var n = e.read_shift(a), i = e.read_shift(a), s = ya(e), o = ya(e);
  return { s: { r: n, c: s[0], cRel: s[1], rRel: s[2] }, e: { r: i, c: o[0], cRel: o[1], rRel: o[2] } };
}
function Ll(e) {
  var r = ya(e), t = ya(e), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { r: r[0], c: a, cRel: r[1], rRel: r[2] }, e: { r: t[0], c: n, cRel: t[1], rRel: t[2] } };
}
function _g(e, r, t) {
  if (t.biff < 8) return Ll(e);
  var a = e.read_shift(t.biff == 12 ? 4 : 2), n = e.read_shift(t.biff == 12 ? 4 : 2), i = ya(e), s = ya(e);
  return { s: { r: a, c: i[0], cRel: i[1], rRel: i[2] }, e: { r: n, c: s[0], cRel: s[1], rRel: s[2] } };
}
function Ml(e, r, t) {
  if (t && t.biff >= 2 && t.biff <= 5) return kg(e);
  var a = e.read_shift(t && t.biff == 12 ? 4 : 2), n = ya(e);
  return { r: a, c: n[0], cRel: n[1], rRel: n[2] };
}
function kg(e) {
  var r = ya(e), t = e.read_shift(1);
  return { r: r[0], c: t, cRel: r[1], rRel: r[2] };
}
function Sg(e) {
  var r = e.read_shift(2), t = e.read_shift(2);
  return { r, c: t & 255, fQuoted: !!(t & 16384), cRel: t >> 15, rRel: t >> 15 };
}
function Eg(e, r, t) {
  var a = t && t.biff ? t.biff : 8;
  if (a >= 2 && a <= 5) return Tg(e);
  var n = e.read_shift(a >= 12 ? 4 : 2), i = e.read_shift(2), s = (i & 16384) >> 14, o = (i & 32768) >> 15;
  if (i &= 16383, o == 1) for (; n > 524287; ) n -= 1048576;
  if (s == 1) for (; i > 8191; ) i = i - 16384;
  return { r: n, c: i, cRel: s, rRel: o };
}
function Tg(e) {
  var r = e.read_shift(2), t = e.read_shift(1), a = (r & 32768) >> 15, n = (r & 16384) >> 14;
  return r &= 16383, a == 1 && r >= 8192 && (r = r - 16384), n == 1 && t >= 128 && (t = t - 256), { r, c: t, cRel: n, rRel: a };
}
function bg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = Rl(e, t.biff >= 2 && t.biff <= 5 ? 6 : 8, t);
  return [a, n];
}
function Fg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2, "i"), i = 8;
  if (t) switch (t.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  var s = Rl(e, i, t);
  return [a, n, s];
}
function Ag(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t && t.biff > 8 ? 12 : t.biff < 8 ? 6 : 8, [a];
}
function Ig(e, r, t) {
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
  var a = (e[e.l++] & 96) >> 5, n = _g(e, r - 1, t);
  return [a, n];
}
function Cg(e, r, t) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += t.biff == 2 ? 6 : t.biff == 12 ? 14 : 7, [a];
}
function xc(e) {
  var r = e[e.l + 1] & 1, t = 1;
  return e.l += 4, [r, t];
}
function Dg(e, r, t) {
  e.l += 2;
  for (var a = e.read_shift(t && t.biff == 2 ? 1 : 2), n = [], i = 0; i <= a; ++i) n.push(e.read_shift(t && t.biff == 2 ? 1 : 2));
  return n;
}
function Ng(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function Og(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(t && t.biff == 2 ? 1 : 2)];
}
function Pg(e) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [r, e.read_shift(2)];
}
function Rg(e, r, t) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += t && t.biff == 2 ? 3 : 4, [a];
}
function Ul(e) {
  var r = e.read_shift(1), t = e.read_shift(1);
  return [r, t];
}
function Lg(e) {
  return e.read_shift(2), Ul(e);
}
function Mg(e) {
  return e.read_shift(2), Ul(e);
}
function Ug(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Ml(e, 0, t);
  return [a, n];
}
function $g(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Eg(e, 0, t);
  return [a, n];
}
function zg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(2);
  t && t.biff == 5 && (e.l += 12);
  var i = Ml(e, 0, t);
  return [a, n, i];
}
function Wg(e, r, t) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(t && t.biff <= 3 ? 1 : 2);
  return [j2[n], Wl[n], a];
}
function Hg(e, r, t) {
  var a = e[e.l++], n = e.read_shift(1), i = t && t.biff <= 3 ? [a == 88 ? -1 : 0, e.read_shift(1)] : Vg(e);
  return [n, (i[0] === 0 ? Wl : V2)[i[1]]];
}
function Vg(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function jg(e, r, t) {
  e.l += t && t.biff == 2 ? 3 : 4;
}
function Gg(e, r, t) {
  if (e.l++, t && t.biff == 12) return [e.read_shift(4, "i"), 0];
  var a = e.read_shift(2), n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function Xg(e) {
  return e.l++, fa[e.read_shift(1)];
}
function Yg(e) {
  return e.l++, e.read_shift(2);
}
function Kg(e) {
  return e.l++, e.read_shift(1) !== 0;
}
function Jg(e) {
  return e.l++, Vt(e);
}
function Zg(e, r, t) {
  return e.l++, bi(e, r - 1, t);
}
function Qg(e, r) {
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
      t[1] = fa[e[e.l]], e.l += r == 12 ? 4 : 8;
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      t[1] = Vt(e);
      break;
    case 2:
      t[1] = qa(e, 0, { biff: r > 0 && r < 8 ? 2 : r });
      break;
    default:
      throw new Error("Bad SerAr: " + t[0]);
  }
  return t;
}
function qg(e, r, t) {
  for (var a = e.read_shift(t.biff == 12 ? 4 : 2), n = [], i = 0; i != a; ++i) n.push((t.biff == 12 ? Qa : Es)(e));
  return n;
}
function e2(e, r, t) {
  var a = 0, n = 0;
  t.biff == 12 ? (a = e.read_shift(4), n = e.read_shift(4)) : (n = 1 + e.read_shift(1), a = 1 + e.read_shift(2)), t.biff >= 2 && t.biff < 8 && (--a, --n == 0 && (n = 256));
  for (var i = 0, s = []; i != a && (s[i] = []); ++i)
    for (var o = 0; o != n; ++o) s[i][o] = Qg(e, t.biff);
  return s;
}
function t2(e, r, t) {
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
function r2(e, r, t) {
  if (t.biff == 5) return a2(e);
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2), i = e.read_shift(4);
  return [a, n, i];
}
function a2(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2, "i");
  e.l += 8;
  var a = e.read_shift(2);
  return e.l += 12, [r, t, a];
}
function n2(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  e.l += t && t.biff == 2 ? 3 : 4;
  var n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function i2(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(t && t.biff == 2 ? 1 : 2);
  return [a, n];
}
function s2(e, r, t) {
  var a = e.read_shift(1) >>> 5 & 3;
  return e.l += 4, t.biff < 8 && e.l--, t.biff == 12 && (e.l += 2), [a];
}
function o2(e, r, t) {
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
var c2 = Gt, f2 = Gt, l2 = Gt;
function Ai(e, r, t) {
  return e.l += 2, [Sg(e)];
}
function K0(e) {
  return e.l += 6, [];
}
var u2 = Ai, h2 = K0, d2 = K0, p2 = Ai;
function $l(e) {
  return e.l += 2, [Et(e), e.read_shift(2) & 1];
}
var m2 = Ai, x2 = $l, g2 = K0, w2 = Ai, v2 = Ai, y2 = [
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
function _2(e) {
  e.l += 2;
  var r = e.read_shift(2), t = e.read_shift(2), a = e.read_shift(4), n = e.read_shift(2), i = e.read_shift(2), s = y2[t >> 2 & 31];
  return { ixti: r, coltype: t & 3, rt: s, idx: a, c: n, C: i };
}
function k2(e) {
  return e.l += 2, [e.read_shift(4)];
}
function S2(e, r, t) {
  return e.l += 5, e.l += 2, e.l += t.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function E2(e, r, t) {
  return e.l += t.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function T2(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function b2(e) {
  var r = e.read_shift(1) >>> 5 & 3, t = e.read_shift(2);
  return [r, t];
}
function F2(e) {
  return e.l += 4, [0, 0];
}
var gc = {
  /*::[*/
  1: { n: "PtgExp", f: Gg },
  /*::[*/
  2: { n: "PtgTbl", f: l2 },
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
  23: { n: "PtgStr", f: Zg },
  /*::[*/
  26: { n: "PtgSheet", f: S2 },
  /*::[*/
  27: { n: "PtgEndSheet", f: E2 },
  /*::[*/
  28: { n: "PtgErr", f: Xg },
  /*::[*/
  29: { n: "PtgBool", f: Kg },
  /*::[*/
  30: { n: "PtgInt", f: Yg },
  /*::[*/
  31: { n: "PtgNum", f: Jg },
  /*::[*/
  32: { n: "PtgArray", f: Cg },
  /*::[*/
  33: { n: "PtgFunc", f: Wg },
  /*::[*/
  34: { n: "PtgFuncVar", f: Hg },
  /*::[*/
  35: { n: "PtgName", f: t2 },
  /*::[*/
  36: { n: "PtgRef", f: Ug },
  /*::[*/
  37: { n: "PtgArea", f: bg },
  /*::[*/
  38: { n: "PtgMemArea", f: n2 },
  /*::[*/
  39: { n: "PtgMemErr", f: c2 },
  /*::[*/
  40: { n: "PtgMemNoMem", f: f2 },
  /*::[*/
  41: { n: "PtgMemFunc", f: i2 },
  /*::[*/
  42: { n: "PtgRefErr", f: s2 },
  /*::[*/
  43: { n: "PtgAreaErr", f: Ag },
  /*::[*/
  44: { n: "PtgRefN", f: $g },
  /*::[*/
  45: { n: "PtgAreaN", f: Bg },
  /*::[*/
  46: { n: "PtgMemAreaN", f: T2 },
  /*::[*/
  47: { n: "PtgMemNoMemN", f: b2 },
  /*::[*/
  57: { n: "PtgNameX", f: r2 },
  /*::[*/
  58: { n: "PtgRef3d", f: zg },
  /*::[*/
  59: { n: "PtgArea3d", f: Fg },
  /*::[*/
  60: { n: "PtgRefErr3d", f: o2 },
  /*::[*/
  61: { n: "PtgAreaErr3d", f: Ig },
  /*::[*/
  255: {}
}, A2 = {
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
}, I2 = {
  /*::[*/
  1: { n: "PtgElfLel", f: $l },
  /*::[*/
  2: { n: "PtgElfRw", f: w2 },
  /*::[*/
  3: { n: "PtgElfCol", f: u2 },
  /*::[*/
  6: { n: "PtgElfRwV", f: v2 },
  /*::[*/
  7: { n: "PtgElfColV", f: p2 },
  /*::[*/
  10: { n: "PtgElfRadical", f: m2 },
  /*::[*/
  11: { n: "PtgElfRadicalS", f: g2 },
  /*::[*/
  13: { n: "PtgElfColS", f: h2 },
  /*::[*/
  15: { n: "PtgElfColSV", f: d2 },
  /*::[*/
  16: { n: "PtgElfRadicalLel", f: x2 },
  /*::[*/
  25: { n: "PtgList", f: _2 },
  /*::[*/
  29: { n: "PtgSxName", f: k2 },
  /*::[*/
  255: {}
}, B2 = {
  /*::[*/
  0: { n: "PtgAttrNoop", f: F2 },
  /*::[*/
  1: { n: "PtgAttrSemi", f: Rg },
  /*::[*/
  2: { n: "PtgAttrIf", f: Og },
  /*::[*/
  4: { n: "PtgAttrChoose", f: Dg },
  /*::[*/
  8: { n: "PtgAttrGoto", f: Ng },
  /*::[*/
  16: { n: "PtgAttrSum", f: jg },
  /*::[*/
  32: { n: "PtgAttrBaxcel", f: xc },
  /*::[*/
  33: { n: "PtgAttrBaxcel", f: xc },
  /*::[*/
  64: { n: "PtgAttrSpace", f: Lg },
  /*::[*/
  65: { n: "PtgAttrSpaceSemi", f: Mg },
  /*::[*/
  128: { n: "PtgAttrIfError", f: Pg },
  /*::[*/
  255: {}
};
function Ii(e, r, t, a) {
  if (a.biff < 8) return Gt(e, r);
  for (var n = e.l + r, i = [], s = 0; s !== t.length; ++s)
    switch (t[s][0]) {
      case "PtgArray":
        t[s][1] = e2(e, 0, a), i.push(t[s][1]);
        break;
      case "PtgMemArea":
        t[s][2] = qg(e, t[s][1], a), i.push(t[s][2]);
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
  return r = n - e.l, r !== 0 && i.push(Gt(e, r)), i;
}
function Bi(e, r, t) {
  for (var a = e.l + r, n, i, s = []; a != e.l; )
    r = a - e.l, i = e[e.l], n = gc[i] || gc[A2[i]], (i === 24 || i === 25) && (n = (i === 24 ? I2 : B2)[e[e.l + 1]]), !n || !n.f ? Gt(e, r) : s.push([n.n, n.f(e, r, t)]);
  return s;
}
function C2(e) {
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
var D2 = {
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
function N2(e, r) {
  if (!e && !(r && r.biff <= 5 && r.biff >= 2)) throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function zl(e, r, t) {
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
function wc(e, r, t) {
  var a = zl(e, r, t);
  return a == "#REF" ? a : N2(a, t);
}
function zt(e, r, t, a, n) {
  var i = n && n.biff || 8, s = (
    /*range != null ? range :*/
    { s: { c: 0, r: 0 } }
  ), o = [], c, f, l, u = 0, d = 0, h, m = "";
  if (!e[0] || !e[0][0]) return "";
  for (var p = -1, x = "", w = 0, v = e[0].length; w < v; ++w) {
    var g = e[0][w];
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
        if (c = o.pop(), f = o.pop(), p >= 0) {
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
          f = f + x, p = -1;
        }
        o.push(f + D2[g[0]] + c);
        break;
      case "PtgIsect":
        c = o.pop(), f = o.pop(), o.push(f + " " + c);
        break;
      case "PtgUnion":
        c = o.pop(), f = o.pop(), o.push(f + "," + c);
        break;
      case "PtgRange":
        c = o.pop(), f = o.pop(), o.push(f + ":" + c);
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
        l = Jn(g[1][1], s, n), o.push(Zn(l, i));
        break;
      case "PtgRefN":
        l = t ? Jn(g[1][1], t, n) : g[1][1], o.push(Zn(l, i));
        break;
      case "PtgRef3d":
        u = /*::Number(*/
        g[1][1], l = Jn(g[1][2], s, n), m = wc(a, u, n), o.push(m + "!" + Zn(l, i));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var y = g[1][0], _ = g[1][1];
        y || (y = 0), y &= 127;
        var S = y == 0 ? [] : o.slice(-y);
        o.length -= y, _ === "User" && (_ = S.shift()), o.push(_ + "(" + S.join(",") + ")");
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
        h = Xo(g[1][1], t ? { s: t } : s, n), o.push(Rs(h, n));
        break;
      case "PtgArea":
        h = Xo(g[1][1], s, n), o.push(Rs(h, n));
        break;
      case "PtgArea3d":
        u = /*::Number(*/
        g[1][1], h = g[1][2], m = wc(a, u, n), o.push(m + "!" + Rs(h, n));
        break;
      case "PtgAttrSum":
        o.push("SUM(" + o.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        d = g[1][2];
        var E = (a.names || [])[d - 1] || (a[0] || [])[d], R = E ? E.Name : "SH33TJSNAME" + String(d);
        R && R.slice(0, 6) == "_xlfn." && !n.xlfn && (R = R.slice(6)), o.push(R);
        break;
      case "PtgNameX":
        var F = g[1][1];
        d = g[1][2];
        var A;
        if (n.biff <= 5)
          F < 0 && (F = -F), a[F] && (A = a[F][d]);
        else {
          var P = "";
          if (((a[F] || [])[0] || [])[0] == 14849 || (((a[F] || [])[0] || [])[0] == 1025 ? a[F][d] && a[F][d].itab > 0 && (P = a.SheetNames[a[F][d].itab - 1] + "!") : P = a.SheetNames[d - 1] + "!"), a[F] && a[F][d]) P += a[F][d].Name;
          else if (a[0] && a[0][d]) P += a[0][d].Name;
          else {
            var N = (zl(a, F, n) || "").split(";;");
            N[d - 1] ? P = N[d - 1] : P += "SH33TJSERRX";
          }
          o.push(P);
          break;
        }
        A || (A = { Name: "SH33TJSERRY" }), o.push(A.Name);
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
        if (a.sharedf[Fe(l)]) {
          var ee = a.sharedf[Fe(l)];
          o.push(zt(ee, s, z, a, n));
        } else {
          var re = !1;
          for (c = 0; c != a.arrayf.length; ++c)
            if (f = a.arrayf[c], !(l.c < f[0].s.c || l.c > f[0].e.c) && !(l.r < f[0].s.r || l.r > f[0].e.r)) {
              o.push(zt(f[1], s, z, a, n)), re = !0;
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
        o.push("{" + C2(
          /*::(*/
          g[1]
          /*:: :any)*/
        ) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        p = w;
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
    var Ue = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (n.biff != 3 && p >= 0 && Ue.indexOf(e[0][w][0]) == -1) {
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
function O2(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Gt(e, r - 2)];
  var o = Bi(e, s, t);
  return r !== s + n && (i = Ii(e, r - s - n, o, t)), e.l = a, [o, i];
}
function P2(e, r, t) {
  var a = e.l + r, n = t.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Gt(e, r - 2)];
  var o = Bi(e, s, t);
  return r !== s + n && (i = Ii(e, r - s - n, o, t)), e.l = a, [o, i];
}
function R2(e, r, t, a) {
  var n = e.l + r, i = Bi(e, a, t), s;
  return n !== e.l && (s = Ii(e, n - e.l, i, t)), [i, s];
}
function L2(e, r, t) {
  var a = e.l + r, n, i = e.read_shift(2), s = Bi(e, i, t);
  return i == 65535 ? [[], Gt(e, r - 2)] : (r !== i + 2 && (n = Ii(e, a - i - 2, s, t)), [s, n]);
}
function M2(e) {
  var r;
  if (ea(e, e.l + 6) !== 65535) return [Vt(e), "n"];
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
function U2(e) {
  if (e == null) {
    var r = Z(8);
    return r.write_shift(1, 3), r.write_shift(1, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 65535), r;
  } else if (typeof e == "number") return Ha(e);
  return Ha(0);
}
function zs(e, r, t) {
  var a = e.l + r, n = Hr(e);
  t.biff == 2 && ++e.l;
  var i = M2(e), s = e.read_shift(1);
  t.biff != 2 && (e.read_shift(1), t.biff >= 5 && e.read_shift(4));
  var o = P2(e, a - e.l, t);
  return { cell: n, val: i[0], formula: o, shared: s >> 3 & 1, tt: i[1] };
}
function $2(e, r, t, a, n) {
  var i = ja(r, t, n), s = U2(e.v), o = Z(6), c = 33;
  o.write_shift(2, c), o.write_shift(4, 0);
  for (var f = Z(e.bf.length), l = 0; l < e.bf.length; ++l) f[l] = e.bf[l];
  var u = It([i, s, o, f]);
  return u;
}
function Ts(e, r, t) {
  var a = e.read_shift(4), n = Bi(e, a, t), i = e.read_shift(4), s = i > 0 ? Ii(e, i, n, t) : null;
  return [n, s];
}
var z2 = Ts, bs = Ts, W2 = Ts, H2 = Ts, V2 = {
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
}, Wl = {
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
}, j2 = {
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
function vc(e) {
  return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(r, t) {
    return t.replace(/\./g, "");
  }), e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function G2(e) {
  var r = "of:=" + e.replace(X0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return r.replace(/;/g, "|").replace(/,/g, ";");
}
function Ws(e) {
  var r = e.split(":"), t = r[0].split(".")[0];
  return [t, r[0].split(".")[1] + (r.length > 1 ? ":" + (r[1].split(".")[1] || r[1].split(".")[0]) : "")];
}
function X2(e) {
  return e.replace(/\./, "!");
}
var qn = {}, wn = {}, ei = typeof Map < "u";
function J0(e, r, t) {
  var a = 0, n = e.length;
  if (t) {
    if (ei ? t.has(r) : Object.prototype.hasOwnProperty.call(t, r)) {
      for (var i = ei ? t.get(r) : t[r]; a < i.length; ++a)
        if (e[i[a]].t === r)
          return e.Count++, i[a];
    }
  } else for (; a < n; ++a)
    if (e[a].t === r)
      return e.Count++, a;
  return e[n] = { t: r }, e.Count++, e.Unique++, t && (ei ? (t.has(r) || t.set(r, []), t.get(r).push(n)) : (Object.prototype.hasOwnProperty.call(t, r) || (t[r] = []), t[r].push(n))), n;
}
function Fs(e, r) {
  var t = { min: e + 1, max: e + 1 }, a = -1;
  return r.MDW && (Wt = r.MDW), r.width != null ? t.customWidth = 1 : r.wpx != null ? a = gi(r.wpx) : r.wch != null && (a = r.wch), a > -1 ? (t.width = ds(a), t.customWidth = 1) : r.width != null && (t.width = r.width), r.hidden && (t.hidden = !0), r.level != null && (t.outlineLevel = t.level = r.level), t;
}
function Ma(e, r) {
  if (e) {
    var t = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    r == "xlml" && (t = [1, 1, 1, 1, 0.5, 0.5]), e.left == null && (e.left = t[0]), e.right == null && (e.right = t[1]), e.top == null && (e.top = t[2]), e.bottom == null && (e.bottom = t[3]), e.header == null && (e.header = t[4]), e.footer == null && (e.footer = t[5]);
  }
}
function ba(e, r, t) {
  var a = t.revssf[r.z != null ? r.z : "General"], n = 60, i = e.length;
  if (a == null && t.ssf) {
    for (; n < 392; ++n) if (t.ssf[n] == null) {
      ra(r.z, n), t.ssf[n] = r.z, t.revssf[r.z] = a = n;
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
function Hl(e, r, t, a, n, i) {
  try {
    a.cellNF && (e.z = be[r]);
  } catch (o) {
    if (a.WTF) throw o;
  }
  if (!(e.t === "z" && !a.cellStyles)) {
    if (e.t === "d" && typeof e.v == "string" && (e.v = at(e.v)), (!a || a.cellText !== !1) && e.t !== "z") try {
      if (be[r] == null && ra(Vh[r] || "General", r), e.t === "e") e.w = e.w || fa[e.v];
      else if (r === 0)
        if (e.t === "n")
          (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = li(e.v);
        else if (e.t === "d") {
          var s = Ft(e.v);
          (s | 0) === s ? e.w = s.toString(10) : e.w = li(s);
        } else {
          if (e.v === void 0) return "";
          e.w = za(e.v, wn);
        }
      else e.t === "d" ? e.w = Tr(r, Ft(e.v), wn) : e.w = Tr(r, e.v, wn);
    } catch (o) {
      if (a.WTF) throw o;
    }
    if (a.cellStyles && t != null)
      try {
        e.s = i.Fills[t], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = hs(n.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), a.WTF && (e.s.fgColor.raw_rgb = n.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = hs(n.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), a.WTF && (e.s.bgColor.raw_rgb = n.themeElements.clrScheme[e.s.bgColor.theme].rgb));
      } catch (o) {
        if (a.WTF && i.Fills) throw o;
      }
  }
}
function Y2(e, r, t) {
  if (e && e["!ref"]) {
    var a = je(e["!ref"]);
    if (a.e.c < a.s.c || a.e.r < a.s.r) throw new Error("Bad range (" + t + "): " + e["!ref"]);
  }
}
function K2(e, r) {
  var t = je(r);
  t.s.r <= t.e.r && t.s.c <= t.e.c && t.s.r >= 0 && t.s.c >= 0 && (e["!ref"] = Ce(t));
}
var J2 = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, Z2 = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, Q2 = /<(?:\w:)?hyperlink [^>]*>/mg, q2 = /"(\w*:\w*)"/, ew = /<(?:\w:)?col\b[^>]*[\/]?>/g, tw = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, rw = /<(?:\w:)?pageMargins[^>]*\/>/g, Vl = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, aw = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, nw = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function iw(e, r, t, a, n, i, s) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var o = r.dense ? [] : {}, c = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, f = "", l = "", u = e.match(Z2);
  u ? (f = e.slice(0, u.index), l = e.slice(u.index + u[0].length)) : f = l = e;
  var d = f.match(Vl);
  d ? Z0(d[0], o, n, t) : (d = f.match(aw)) && ow(d[0], d[1] || "", o, n, t);
  var h = (f.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
  if (h > 0) {
    var m = f.slice(h, h + 50).match(q2);
    m && K2(o, m[1]);
  }
  var p = f.match(nw);
  p && p[1] && yw(p[1], n);
  var x = [];
  if (r.cellStyles) {
    var w = f.match(ew);
    w && mw(x, w);
  }
  u && Sw(u[1], o, r, c, i, s);
  var v = l.match(tw);
  v && (o["!autofilter"] = gw(v[0]));
  var g = [], y = l.match(J2);
  if (y) for (h = 0; h != y.length; ++h)
    g[h] = je(y[h].slice(y[h].indexOf('"') + 1));
  var _ = l.match(Q2);
  _ && hw(o, _, a);
  var S = l.match(rw);
  if (S && (o["!margins"] = dw(Ae(S[0]))), !o["!ref"] && c.e.c >= c.s.c && c.e.r >= c.s.r && (o["!ref"] = Ce(c)), r.sheetRows > 0 && o["!ref"]) {
    var E = je(o["!ref"]);
    r.sheetRows <= +E.e.r && (E.e.r = r.sheetRows - 1, E.e.r > c.e.r && (E.e.r = c.e.r), E.e.r < E.s.r && (E.s.r = E.e.r), E.e.c > c.e.c && (E.e.c = c.e.c), E.e.c < E.s.c && (E.s.c = E.e.c), o["!fullref"] = o["!ref"], o["!ref"] = Ce(E));
  }
  return x.length > 0 && (o["!cols"] = x), g.length > 0 && (o["!merges"] = g), o;
}
function sw(e) {
  if (e.length === 0) return "";
  for (var r = '<mergeCells count="' + e.length + '">', t = 0; t != e.length; ++t) r += '<mergeCell ref="' + Ce(e[t]) + '"/>';
  return r + "</mergeCells>";
}
function Z0(e, r, t, a) {
  var n = Ae(e);
  t.Sheets[a] || (t.Sheets[a] = {}), n.codeName && (t.Sheets[a].CodeName = Ve(qe(n.codeName)));
}
function ow(e, r, t, a, n) {
  Z0(e.slice(0, e.indexOf(">")), t, a, n);
}
function cw(e, r, t, a, n) {
  var i = !1, s = {}, o = null;
  if (a.bookType !== "xlsx" && r.vbaraw) {
    var c = r.SheetNames[t];
    try {
      r.Workbook && (c = r.Workbook.Sheets[t].CodeName || c);
    } catch {
    }
    i = !0, s.codeName = $r(Qe(c));
  }
  if (e && e["!outline"]) {
    var f = { summaryBelow: 1, summaryRight: 1 };
    e["!outline"].above && (f.summaryBelow = 0), e["!outline"].left && (f.summaryRight = 0), o = (o || "") + ue("outlinePr", null, f);
  }
  !i && !o || (n[n.length] = ue("sheetPr", o, s));
}
var fw = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"], lw = [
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
function uw(e) {
  var r = { sheet: 1 };
  return fw.forEach(function(t) {
    e[t] != null && e[t] && (r[t] = "1");
  }), lw.forEach(function(t) {
    e[t] != null && !e[t] && (r[t] = "0");
  }), e.password && (r.password = V0(e.password).toString(16).toUpperCase()), ue("sheetProtection", null, r);
}
function hw(e, r, t) {
  for (var a = Array.isArray(e), n = 0; n != r.length; ++n) {
    var i = Ae(qe(r[n]), !0);
    if (!i.ref) return;
    var s = ((t || {})["!id"] || [])[i.id];
    s ? (i.Target = s.Target, i.location && (i.Target += "#" + Ve(i.location))) : (i.Target = "#" + Ve(i.location), s = { Target: i.Target, TargetMode: "Internal" }), i.Rel = s, i.tooltip && (i.Tooltip = i.tooltip, delete i.tooltip);
    for (var o = je(i.ref), c = o.s.r; c <= o.e.r; ++c) for (var f = o.s.c; f <= o.e.c; ++f) {
      var l = Fe({ c: f, r: c });
      a ? (e[c] || (e[c] = []), e[c][f] || (e[c][f] = { t: "z", v: void 0 }), e[c][f].l = i) : (e[l] || (e[l] = { t: "z", v: void 0 }), e[l].l = i);
    }
  }
}
function dw(e) {
  var r = {};
  return ["left", "right", "top", "bottom", "header", "footer"].forEach(function(t) {
    e[t] && (r[t] = parseFloat(e[t]));
  }), r;
}
function pw(e) {
  return Ma(e), ue("pageMargins", null, e);
}
function mw(e, r) {
  for (var t = !1, a = 0; a != r.length; ++a) {
    var n = Ae(r[a], !0);
    n.hidden && (n.hidden = rt(n.hidden));
    var i = parseInt(n.min, 10) - 1, s = parseInt(n.max, 10) - 1;
    for (n.outlineLevel && (n.level = +n.outlineLevel || 0), delete n.min, delete n.max, n.width = +n.width, !t && n.width && (t = !0, j0(n.width)), va(n); i <= s; ) e[i++] = nt(n);
  }
}
function xw(e, r) {
  for (var t = ["<cols>"], a, n = 0; n != r.length; ++n)
    (a = r[n]) && (t[t.length] = ue("col", null, Fs(n, a)));
  return t[t.length] = "</cols>", t.join("");
}
function gw(e) {
  var r = { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
  return r;
}
function ww(e, r, t, a) {
  var n = typeof e.ref == "string" ? e.ref : Ce(e.ref);
  t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
  var i = t.Workbook.Names, s = ar(n);
  s.s.r == s.e.r && (s.e.r = ar(r["!ref"]).e.r, n = Ce(s));
  for (var o = 0; o < i.length; ++o) {
    var c = i[o];
    if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == a) {
      c.Ref = "'" + t.SheetNames[a] + "'!" + n;
      break;
    }
  }
  return o == i.length && i.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + n }), ue("autoFilter", null, { ref: n });
}
var vw = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function yw(e, r) {
  r.Views || (r.Views = [{}]), (e.match(vw) || []).forEach(function(t, a) {
    var n = Ae(t);
    r.Views[a] || (r.Views[a] = {}), +n.zoomScale && (r.Views[a].zoom = +n.zoomScale), rt(n.rightToLeft) && (r.Views[a].RTL = !0);
  });
}
function _w(e, r, t, a) {
  var n = { workbookViewId: "0" };
  return (((a || {}).Workbook || {}).Views || [])[0] && (n.rightToLeft = a.Workbook.Views[0].RTL ? "1" : "0"), ue("sheetViews", ue("sheetView", null, n), {});
}
function kw(e, r, t, a) {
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
      n = fa[e.v];
      break;
    case "d":
      a && a.cellDates ? n = at(e.v, -1).toISOString() : (e = nt(e), e.t = "n", n = "" + (e.v = Ft(at(e.v)))), typeof e.z > "u" && (e.z = be[14]);
      break;
    default:
      n = e.v;
      break;
  }
  var o = Ot("v", Qe(n)), c = { r }, f = ba(a.cellXfs, e, a);
  switch (f !== 0 && (c.s = f), e.t) {
    case "n":
      break;
    case "d":
      c.t = "d";
      break;
    case "b":
      c.t = "b";
      break;
    case "e":
      c.t = "e";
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
        o = Ot("v", "" + J0(a.Strings, e.v, a.revStrings)), c.t = "s";
        break;
      }
      c.t = "str";
      break;
  }
  if (e.t != i && (e.t = i, e.v = s), typeof e.f == "string" && e.f) {
    var l = e.F && e.F.slice(0, r.length) == r ? { t: "array", ref: e.F } : null;
    o = ue("f", Qe(e.f), l) + (e.v != null ? o : "");
  }
  return e.l && t["!links"].push([r, e.l]), e.D && (c.cm = 1), ue("c", o, c);
}
var Sw = /* @__PURE__ */ function() {
  var e = /<(?:\w+:)?c[ \/>]/, r = /<\/(?:\w+:)?row>/, t = /r=["']([^"']*)["']/, a = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, n = /ref=["']([^"']*)["']/, i = ui("v"), s = ui("f");
  return function(c, f, l, u, d, h) {
    for (var m = 0, p = "", x = [], w = [], v = 0, g = 0, y = 0, _ = "", S, E, R = 0, F = 0, A, P, N = 0, W = 0, se = Array.isArray(h.CellXf), z, ee = [], re = [], Ue = Array.isArray(f), H = [], Se = {}, Ie = !1, O = !!l.sheetStubs, U = c.split(r), L = 0, M = U.length; L != M; ++L) {
      p = U[L].trim();
      var q = p.length;
      if (q !== 0) {
        var fe = 0;
        e: for (m = 0; m < q; ++m) switch (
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
              if (E = Ae(p.slice(fe, m), !0), R = E.r != null ? parseInt(E.r, 10) : R + 1, F = -1, l.sheetRows && l.sheetRows < R) continue;
              Se = {}, Ie = !1, E.ht && (Ie = !0, Se.hpt = parseFloat(E.ht), Se.hpx = _n(Se.hpt)), E.hidden == "1" && (Ie = !0, Se.hidden = !0), E.outlineLevel != null && (Ie = !0, Se.level = +E.outlineLevel), Ie && (H[R - 1] = Se);
            }
            break;
          case "<":
            fe = m;
            break;
        }
        if (fe >= m) break;
        if (E = Ae(p.slice(fe, m), !0), R = E.r != null ? parseInt(E.r, 10) : R + 1, F = -1, !(l.sheetRows && l.sheetRows < R)) {
          u.s.r > R - 1 && (u.s.r = R - 1), u.e.r < R - 1 && (u.e.r = R - 1), l && l.cellStyles && (Se = {}, Ie = !1, E.ht && (Ie = !0, Se.hpt = parseFloat(E.ht), Se.hpx = _n(Se.hpt)), E.hidden == "1" && (Ie = !0, Se.hidden = !0), E.outlineLevel != null && (Ie = !0, Se.level = +E.outlineLevel), Ie && (H[R - 1] = Se)), x = p.slice(m).split(e);
          for (var le = 0; le != x.length && x[le].trim().charAt(0) == "<"; ++le) ;
          for (x = x.slice(le), m = 0; m != x.length; ++m)
            if (p = x[m].trim(), p.length !== 0) {
              if (w = p.match(t), v = m, g = 0, y = 0, p = "<c " + (p.slice(0, 1) == "<" ? ">" : "") + p, w != null && w.length === 2) {
                for (v = 0, _ = w[1], g = 0; g != _.length && !((y = _.charCodeAt(g) - 64) < 1 || y > 26); ++g)
                  v = 26 * v + y;
                --v, F = v;
              } else ++F;
              for (g = 0; g != p.length && p.charCodeAt(g) !== 62; ++g) ;
              if (++g, E = Ae(p.slice(0, g), !0), E.r || (E.r = Fe({ r: R - 1, c: F })), _ = p.slice(g), S = { t: "" }, (w = _.match(i)) != null && /*::cref != null && */
              w[1] !== "" && (S.v = Ve(w[1])), l.cellFormula) {
                if ((w = _.match(s)) != null && /*::cref != null && */
                w[1] !== "") {
                  if (S.f = Ve(qe(w[1])).replace(/\r\n/g, `
`), l.xlfn || (S.f = mc(S.f)), /*::cref != null && cref[0] != null && */
                  w[0].indexOf('t="array"') > -1)
                    S.F = (_.match(n) || [])[1], S.F.indexOf(":") > -1 && ee.push([je(S.F), S.F]);
                  else if (
                    /*::cref != null && cref[0] != null && */
                    w[0].indexOf('t="shared"') > -1
                  ) {
                    P = Ae(w[0]);
                    var ie = Ve(qe(w[1]));
                    l.xlfn || (ie = mc(ie)), re[parseInt(P.si, 10)] = [P, ie, E.r];
                  }
                } else (w = _.match(/<f[^>]*\/>/)) && (P = Ae(w[0]), re[P.si] && (S.f = vg(re[P.si][1], re[P.si][2], E.r)));
                var ae = lt(E.r);
                for (g = 0; g < ee.length; ++g)
                  ae.r >= ee[g][0].s.r && ae.r <= ee[g][0].e.r && ae.c >= ee[g][0].s.c && ae.c <= ee[g][0].e.c && (S.F = ee[g][1]);
              }
              if (E.t == null && S.v === void 0)
                if (S.f || S.F)
                  S.v = 0, S.t = "n";
                else if (O) S.t = "z";
                else continue;
              else S.t = E.t || "n";
              switch (u.s.c > F && (u.s.c = F), u.e.c < F && (u.e.c = F), S.t) {
                case "n":
                  if (S.v == "" || S.v == null) {
                    if (!O) continue;
                    S.t = "z";
                  } else S.v = parseFloat(S.v);
                  break;
                case "s":
                  if (typeof S.v > "u") {
                    if (!O) continue;
                    S.t = "z";
                  } else
                    A = qn[parseInt(S.v, 10)], S.v = A.t, S.r = A.r, l.cellHTML && (S.h = A.h);
                  break;
                case "str":
                  S.t = "s", S.v = S.v != null ? qe(S.v) : "", l.cellHTML && (S.h = I0(S.v));
                  break;
                case "inlineStr":
                  w = _.match(a), S.t = "s", w != null && (A = H0(w[1])) ? (S.v = A.t, l.cellHTML && (S.h = A.h)) : S.v = "";
                  break;
                case "b":
                  S.v = rt(S.v);
                  break;
                case "d":
                  l.cellDates ? S.v = at(S.v, 1) : (S.v = Ft(at(S.v, 1)), S.t = "n");
                  break;
                case "e":
                  (!l || l.cellText !== !1) && (S.w = S.v), S.v = Gf[S.v];
                  break;
              }
              if (N = W = 0, z = null, se && E.s !== void 0 && (z = h.CellXf[E.s], z != null && (z.numFmtId != null && (N = z.numFmtId), l.cellStyles && z.fillId != null && (W = z.fillId))), Hl(S, N, W, l, d, h), l.cellDates && se && S.t == "n" && En(be[N]) && (S.t = "d", S.v = Ss(S.v)), E.cm && l.xlmeta) {
                var Oe = (l.xlmeta.Cell || [])[+E.cm - 1];
                Oe && Oe.type == "XLDAPR" && (S.D = !0);
              }
              if (Ue) {
                var D = lt(E.r);
                f[D.r] || (f[D.r] = []), f[D.r][D.c] = S;
              } else f[E.r] = S;
            }
        }
      }
    }
    H.length > 0 && (f["!rows"] = H);
  };
}();
function Ew(e, r, t, a) {
  var n = [], i = [], s = je(e["!ref"]), o = "", c, f = "", l = [], u = 0, d = 0, h = e["!rows"], m = Array.isArray(e), p = { r: f }, x, w = -1;
  for (d = s.s.c; d <= s.e.c; ++d) l[d] = ft(d);
  for (u = s.s.r; u <= s.e.r; ++u) {
    for (i = [], f = vt(u), d = s.s.c; d <= s.e.c; ++d) {
      c = l[d] + f;
      var v = m ? (e[u] || [])[d] : e[c];
      v !== void 0 && (o = kw(v, c, e, r)) != null && i.push(o);
    }
    (i.length > 0 || h && h[u]) && (p = { r: f }, h && h[u] && (x = h[u], x.hidden && (p.hidden = 1), w = -1, x.hpx ? w = wi(x.hpx) : x.hpt && (w = x.hpt), w > -1 && (p.ht = w, p.customHeight = 1), x.level && (p.outlineLevel = x.level)), n[n.length] = ue("row", i.join(""), p));
  }
  if (h) for (; u < h.length; ++u)
    h && h[u] && (p = { r: u + 1 }, x = h[u], x.hidden && (p.hidden = 1), w = -1, x.hpx ? w = wi(x.hpx) : x.hpt && (w = x.hpt), w > -1 && (p.ht = w, p.customHeight = 1), x.level && (p.outlineLevel = x.level), n[n.length] = ue("row", "", p));
  return n.join("");
}
function jl(e, r, t, a) {
  var n = [yt, ue("worksheet", null, {
    xmlns: Ya[0],
    "xmlns:r": bt.r
  })], i = t.SheetNames[e], s = 0, o = "", c = t.Sheets[i];
  c == null && (c = {});
  var f = c["!ref"] || "A1", l = je(f);
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + f + " exceeds format limit A1:XFD1048576");
    l.e.c = Math.min(l.e.c, 16383), l.e.r = Math.min(l.e.c, 1048575), f = Ce(l);
  }
  a || (a = {}), c["!comments"] = [];
  var u = [];
  cw(c, t, e, r, n), n[n.length] = ue("dimension", null, { ref: f }), n[n.length] = _w(c, r, e, t), r.sheetFormat && (n[n.length] = ue("sheetFormatPr", null, {
    defaultRowHeight: r.sheetFormat.defaultRowHeight || "16",
    baseColWidth: r.sheetFormat.baseColWidth || "10",
    outlineLevelRow: r.sheetFormat.outlineLevelRow || "7"
  })), c["!cols"] != null && c["!cols"].length > 0 && (n[n.length] = xw(c, c["!cols"])), n[s = n.length] = "<sheetData/>", c["!links"] = [], c["!ref"] != null && (o = Ew(c, r), o.length > 0 && (n[n.length] = o)), n.length > s + 1 && (n[n.length] = "</sheetData>", n[s] = n[s].replace("/>", ">")), c["!protect"] && (n[n.length] = uw(c["!protect"])), c["!autofilter"] != null && (n[n.length] = ww(c["!autofilter"], c, t, e)), c["!merges"] != null && c["!merges"].length > 0 && (n[n.length] = sw(c["!merges"]));
  var d = -1, h, m = -1;
  return (
    /*::(*/
    c["!links"].length > 0 && (n[n.length] = "<hyperlinks>", c["!links"].forEach(function(p) {
      p[1].Target && (h = { ref: p[0] }, p[1].Target.charAt(0) != "#" && (m = Ze(a, -1, Qe(p[1].Target).replace(/#.*$/, ""), Me.HLINK), h["r:id"] = "rId" + m), (d = p[1].Target.indexOf("#")) > -1 && (h.location = Qe(p[1].Target.slice(d + 1))), p[1].Tooltip && (h.tooltip = Qe(p[1].Tooltip)), n[n.length] = ue("hyperlink", null, h));
    }), n[n.length] = "</hyperlinks>"), delete c["!links"], c["!margins"] != null && (n[n.length] = pw(c["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && (n[n.length] = Ot("ignoredErrors", ue("ignoredError", null, { numberStoredAsText: 1, sqref: f }))), u.length > 0 && (m = Ze(a, -1, "../drawings/drawing" + (e + 1) + ".xml", Me.DRAW), n[n.length] = ue("drawing", null, { "r:id": "rId" + m }), c["!drawing"] = u), c["!comments"].length > 0 && (m = Ze(a, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Me.VML), n[n.length] = ue("legacyDrawing", null, { "r:id": "rId" + m }), c["!legacy"] = m), n.length > 1 && (n[n.length] = "</worksheet>", n[1] = n[1].replace("/>", ">")), n.join("")
  );
}
function Tw(e, r) {
  var t = {}, a = e.l + r;
  t.r = e.read_shift(4), e.l += 4;
  var n = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return e.l = a, i & 7 && (t.level = i & 7), i & 16 && (t.hidden = !0), i & 32 && (t.hpt = n / 20), t;
}
function bw(e, r, t) {
  var a = Z(145), n = (t["!rows"] || [])[e] || {};
  a.write_shift(4, e), a.write_shift(4, 0);
  var i = 320;
  n.hpx ? i = wi(n.hpx) * 20 : n.hpt && (i = n.hpt * 20), a.write_shift(2, i), a.write_shift(1, 0);
  var s = 0;
  n.level && (s |= n.level), n.hidden && (s |= 16), (n.hpx || n.hpt) && (s |= 32), a.write_shift(1, s), a.write_shift(1, 0);
  var o = 0, c = a.l;
  a.l += 4;
  for (var f = { r: e, c: 0 }, l = 0; l < 16; ++l)
    if (!(r.s.c > l + 1 << 10 || r.e.c < l << 10)) {
      for (var u = -1, d = -1, h = l << 10; h < l + 1 << 10; ++h) {
        f.c = h;
        var m = Array.isArray(t) ? (t[f.r] || [])[f.c] : t[Fe(f)];
        m && (u < 0 && (u = h), d = h);
      }
      u < 0 || (++o, a.write_shift(4, u), a.write_shift(4, d));
    }
  var p = a.l;
  return a.l = c, a.write_shift(4, o), a.l = p, a.length > a.l ? a.slice(0, a.l) : a;
}
function Fw(e, r, t, a) {
  var n = bw(a, t, r);
  (n.length > 17 || (r["!rows"] || [])[a]) && te(e, 0, n);
}
var Aw = Qa, Iw = Fn;
function Bw() {
}
function Cw(e, r) {
  var t = {}, a = e[e.l];
  return ++e.l, t.above = !(a & 64), t.left = !(a & 128), e.l += 18, t.name = Od(e), t;
}
function Dw(e, r, t) {
  t == null && (t = Z(84 + 4 * e.length));
  var a = 192;
  r && (r.above && (a &= -65), r.left && (a &= -129)), t.write_shift(1, a);
  for (var n = 1; n < 3; ++n) t.write_shift(1, 0);
  return fs({ auto: 1 }, t), t.write_shift(-4, -1), t.write_shift(-4, -1), zf(e, t), t.slice(0, t.l);
}
function Nw(e) {
  var r = br(e);
  return [r];
}
function Ow(e, r, t) {
  return t == null && (t = Z(8)), Ka(r, t);
}
function Pw(e) {
  var r = Ja(e);
  return [r];
}
function Rw(e, r, t) {
  return t == null && (t = Z(4)), Za(r, t);
}
function Lw(e) {
  var r = br(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function Mw(e, r, t) {
  return t == null && (t = Z(9)), Ka(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function Uw(e) {
  var r = Ja(e), t = e.read_shift(1);
  return [r, t, "b"];
}
function $w(e, r, t) {
  return t == null && (t = Z(5)), Za(r, t), t.write_shift(1, e.v ? 1 : 0), t;
}
function zw(e) {
  var r = br(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function Ww(e, r, t) {
  return t == null && (t = Z(9)), Ka(r, t), t.write_shift(1, e.v), t;
}
function Hw(e) {
  var r = Ja(e), t = e.read_shift(1);
  return [r, t, "e"];
}
function Vw(e, r, t) {
  return t == null && (t = Z(8)), Za(r, t), t.write_shift(1, e.v), t.write_shift(2, 0), t.write_shift(1, 0), t;
}
function jw(e) {
  var r = br(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function Gw(e, r, t) {
  return t == null && (t = Z(12)), Ka(r, t), t.write_shift(4, r.v), t;
}
function Xw(e) {
  var r = Ja(e), t = e.read_shift(4);
  return [r, t, "s"];
}
function Yw(e, r, t) {
  return t == null && (t = Z(8)), Za(r, t), t.write_shift(4, r.v), t;
}
function Kw(e) {
  var r = br(e), t = Vt(e);
  return [r, t, "n"];
}
function Jw(e, r, t) {
  return t == null && (t = Z(16)), Ka(r, t), Ha(e.v, t), t;
}
function Gl(e) {
  var r = Ja(e), t = Vt(e);
  return [r, t, "n"];
}
function Zw(e, r, t) {
  return t == null && (t = Z(12)), Za(r, t), Ha(e.v, t), t;
}
function Qw(e) {
  var r = br(e), t = M0(e);
  return [r, t, "n"];
}
function qw(e, r, t) {
  return t == null && (t = Z(12)), Ka(r, t), Wf(e.v, t), t;
}
function ev(e) {
  var r = Ja(e), t = M0(e);
  return [r, t, "n"];
}
function tv(e, r, t) {
  return t == null && (t = Z(8)), Za(r, t), Wf(e.v, t), t;
}
function rv(e) {
  var r = br(e), t = P0(e);
  return [r, t, "is"];
}
function av(e) {
  var r = br(e), t = jt(e);
  return [r, t, "str"];
}
function nv(e, r, t) {
  return t == null && (t = Z(12 + 4 * e.v.length)), Ka(r, t), Bt(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function iv(e) {
  var r = Ja(e), t = jt(e);
  return [r, t, "str"];
}
function sv(e, r, t) {
  return t == null && (t = Z(8 + 4 * e.v.length)), Za(r, t), Bt(e.v, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function ov(e, r, t) {
  var a = e.l + r, n = br(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "b"];
  if (t.cellFormula) {
    e.l += 2;
    var o = bs(e, a - e.l, t);
    s[3] = zt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function cv(e, r, t) {
  var a = e.l + r, n = br(e);
  n.r = t["!row"];
  var i = e.read_shift(1), s = [n, i, "e"];
  if (t.cellFormula) {
    e.l += 2;
    var o = bs(e, a - e.l, t);
    s[3] = zt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function fv(e, r, t) {
  var a = e.l + r, n = br(e);
  n.r = t["!row"];
  var i = Vt(e), s = [n, i, "n"];
  if (t.cellFormula) {
    e.l += 2;
    var o = bs(e, a - e.l, t);
    s[3] = zt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
function lv(e, r, t) {
  var a = e.l + r, n = br(e);
  n.r = t["!row"];
  var i = jt(e), s = [n, i, "str"];
  if (t.cellFormula) {
    e.l += 2;
    var o = bs(e, a - e.l, t);
    s[3] = zt(o, null, n, t.supbooks, t);
  } else e.l = a;
  return s;
}
var uv = Qa, hv = Fn;
function dv(e, r) {
  return r == null && (r = Z(4)), r.write_shift(4, e), r;
}
function pv(e, r) {
  var t = e.l + r, a = Qa(e), n = R0(e), i = jt(e), s = jt(e), o = jt(e);
  e.l = t;
  var c = { rfx: a, relId: n, loc: i, display: o };
  return s && (c.Tooltip = s), c;
}
function mv(e, r) {
  var t = Z(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  Fn({ s: lt(e[0]), e: lt(e[0]) }, t), L0("rId" + r, t);
  var a = e[1].Target.indexOf("#"), n = a == -1 ? "" : e[1].Target.slice(a + 1);
  return Bt(n || "", t), Bt(e[1].Tooltip || "", t), Bt("", t), t.slice(0, t.l);
}
function xv() {
}
function gv(e, r, t) {
  var a = e.l + r, n = Hf(e), i = e.read_shift(1), s = [n];
  if (s[2] = i, t.cellFormula) {
    var o = z2(e, a - e.l, t);
    s[1] = o;
  } else e.l = a;
  return s;
}
function wv(e, r, t) {
  var a = e.l + r, n = Qa(e), i = [n];
  if (t.cellFormula) {
    var s = H2(e, a - e.l, t);
    i[1] = s, e.l = a;
  } else e.l = a;
  return i;
}
function vv(e, r, t) {
  t == null && (t = Z(18));
  var a = Fs(e, r);
  t.write_shift(-4, e), t.write_shift(-4, e), t.write_shift(4, (a.width || 10) * 256), t.write_shift(
    4,
    0
    /*ixfe*/
  );
  var n = 0;
  return r.hidden && (n |= 1), typeof a.width == "number" && (n |= 2), r.level && (n |= r.level << 8), t.write_shift(2, n), t;
}
var Xl = ["left", "right", "top", "bottom", "header", "footer"];
function yv(e) {
  var r = {};
  return Xl.forEach(function(t) {
    r[t] = Vt(e);
  }), r;
}
function _v(e, r) {
  return r == null && (r = Z(6 * 8)), Ma(e), Xl.forEach(function(t) {
    Ha(e[t], r);
  }), r;
}
function kv(e) {
  var r = e.read_shift(2);
  return e.l += 28, { RTL: r & 32 };
}
function Sv(e, r, t) {
  t == null && (t = Z(30));
  var a = 924;
  return (((r || {}).Views || [])[0] || {}).RTL && (a |= 32), t.write_shift(2, a), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 100), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(4, 0), t;
}
function Ev(e) {
  var r = Z(24);
  return r.write_shift(4, 4), r.write_shift(4, 1), Fn(e, r), r;
}
function Tv(e, r) {
  return r == null && (r = Z(16 * 4 + 2)), r.write_shift(2, e.password ? V0(e.password) : 0), r.write_shift(4, 1), [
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
function bv() {
}
function Fv() {
}
function Av(e, r, t, a, n, i, s) {
  if (!e) return e;
  var o = r || {};
  a || (a = { "!id": {} });
  var c = o.dense ? [] : {}, f, l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, u = !1, d = !1, h, m, p, x, w, v, g, y, _, S = [];
  o.biff = 12, o["!row"] = 0;
  var E = 0, R = !1, F = [], A = {}, P = o.supbooks || /*::(*/
  n.supbooks || [[]];
  if (P.sharedf = A, P.arrayf = F, P.SheetNames = n.SheetNames || n.Sheets.map(function(Ue) {
    return Ue.name;
  }), !o.supbooks && (o.supbooks = P, n.Names))
    for (var N = 0; N < n.Names.length; ++N) P[0][N + 1] = n.Names[N];
  var W = [], se = [], z = !1;
  vi[16] = { n: "BrtShortReal", f: Gl };
  var ee;
  if (ca(e, function(H, Se, Ie) {
    if (!d)
      switch (Ie) {
        case 148:
          f = H;
          break;
        case 0:
          h = H, o.sheetRows && o.sheetRows <= h.r && (d = !0), y = vt(x = h.r), o["!row"] = h.r, (H.hidden || H.hpt || H.level != null) && (H.hpt && (H.hpx = _n(H.hpt)), se[H.r] = H);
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
              g = qn[H[1]], m.v = g.t, m.r = g.r;
              break;
            case "b":
              m.v = !!H[1];
              break;
            case "e":
              m.v = H[1], o.cellText !== !1 && (m.w = fa[m.v]);
              break;
            case "str":
              m.t = "s", m.v = H[1];
              break;
            case "is":
              m.t = "s", m.v = H[1].t;
              break;
          }
          if ((p = s.CellXf[H[0].iStyleRef]) && Hl(m, p.numFmtId, null, o, i, s), w = H[0].c == -1 ? w + 1 : H[0].c, o.dense ? (c[x] || (c[x] = []), c[x][w] = m) : c[ft(w) + y] = m, o.cellFormula) {
            for (R = !1, E = 0; E < F.length; ++E) {
              var O = F[E];
              h.r >= O[0].s.r && h.r <= O[0].e.r && w >= O[0].s.c && w <= O[0].e.c && (m.F = Ce(O[0]), R = !0);
            }
            !R && H.length > 3 && (m.f = H[3]);
          }
          if (l.s.r > h.r && (l.s.r = h.r), l.s.c > w && (l.s.c = w), l.e.r < h.r && (l.e.r = h.r), l.e.c < w && (l.e.c = w), o.cellDates && p && m.t == "n" && En(be[p.numFmtId])) {
            var U = Da(m.v);
            U && (m.t = "d", m.v = new Date(U.y, U.m - 1, U.d, U.H, U.M, U.S, U.u));
          }
          ee && (ee.type == "XLDAPR" && (m.D = !0), ee = void 0);
          break;
        case 1:
        case 12:
          if (!o.sheetStubs || u) break;
          m = { t: "z", v: void 0 }, w = H[0].c == -1 ? w + 1 : H[0].c, o.dense ? (c[x] || (c[x] = []), c[x][w] = m) : c[ft(w) + y] = m, l.s.r > h.r && (l.s.r = h.r), l.s.c > w && (l.s.c = w), l.e.r < h.r && (l.e.r = h.r), l.e.c < w && (l.e.c = w), ee && (ee.type == "XLDAPR" && (m.D = !0), ee = void 0);
          break;
        case 176:
          S.push(H);
          break;
        case 49:
          ee = ((o.xlmeta || {}).Cell || [])[H - 1];
          break;
        case 494:
          var L = a["!id"][H.relId];
          for (L ? (H.Target = L.Target, H.loc && (H.Target += "#" + H.loc), H.Rel = L) : H.relId == "" && (H.Target = "#" + H.loc), x = H.rfx.s.r; x <= H.rfx.e.r; ++x) for (w = H.rfx.s.c; w <= H.rfx.e.c; ++w)
            o.dense ? (c[x] || (c[x] = []), c[x][w] || (c[x][w] = { t: "z", v: void 0 }), c[x][w].l = H) : (v = Fe({ c: w, r: x }), c[v] || (c[v] = { t: "z", v: void 0 }), c[v].l = H);
          break;
        case 426:
          if (!o.cellFormula) break;
          F.push(H), _ = o.dense ? c[x][w] : c[ft(w) + y], _.f = zt(H[1], l, { r: h.r, c: w }, P, o), _.F = Ce(H[0]);
          break;
        case 427:
          if (!o.cellFormula) break;
          A[Fe(H[0].s)] = H[1], _ = o.dense ? c[x][w] : c[ft(w) + y], _.f = zt(H[1], l, { r: h.r, c: w }, P, o);
          break;
        case 60:
          if (!o.cellStyles) break;
          for (; H.e >= H.s; )
            W[H.e--] = { width: H.w / 256, hidden: !!(H.flags & 1), level: H.level }, z || (z = !0, j0(H.w / 256)), va(W[H.e + 1]);
          break;
        case 161:
          c["!autofilter"] = { ref: Ce(H) };
          break;
        case 476:
          c["!margins"] = H;
          break;
        case 147:
          n.Sheets[t] || (n.Sheets[t] = {}), H.name && (n.Sheets[t].CodeName = H.name), (H.above || H.left) && (c["!outline"] = { above: H.above, left: H.left });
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
          if (!Se.T) {
            if (!u || o.WTF) throw new Error("Unexpected record 0x" + Ie.toString(16));
          }
      }
  }, o), delete o.supbooks, delete o["!row"], !c["!ref"] && (l.s.r < 2e6 || f && (f.e.r > 0 || f.e.c > 0 || f.s.r > 0 || f.s.c > 0)) && (c["!ref"] = Ce(f || l)), o.sheetRows && c["!ref"]) {
    var re = je(c["!ref"]);
    o.sheetRows <= +re.e.r && (re.e.r = o.sheetRows - 1, re.e.r > l.e.r && (re.e.r = l.e.r), re.e.r < re.s.r && (re.s.r = re.e.r), re.e.c > l.e.c && (re.e.c = l.e.c), re.e.c < re.s.c && (re.s.c = re.e.c), c["!fullref"] = c["!ref"], c["!ref"] = Ce(re));
  }
  return S.length > 0 && (c["!merges"] = S), W.length > 0 && (c["!cols"] = W), se.length > 0 && (c["!rows"] = se), c;
}
function Iv(e, r, t, a, n, i, s) {
  if (r.v === void 0) return !1;
  var o = "";
  switch (r.t) {
    case "b":
      o = r.v ? "1" : "0";
      break;
    case "d":
      r = nt(r), r.z = r.z || be[14], r.v = Ft(at(r.v)), r.t = "n";
      break;
    case "n":
    case "e":
      o = "" + r.v;
      break;
    default:
      o = r.v;
      break;
  }
  var c = { r: t, c: a };
  switch (c.s = ba(n.cellXfs, r, n), r.l && i["!links"].push([Fe(c), r.l]), r.c && i["!comments"].push([Fe(c), r.c]), r.t) {
    case "s":
    case "str":
      return n.bookSST ? (o = J0(n.Strings, r.v, n.revStrings), c.t = "s", c.v = o, s ? te(e, 18, Yw(r, c)) : te(e, 7, Gw(r, c))) : (c.t = "str", s ? te(e, 17, sv(r, c)) : te(e, 6, nv(r, c))), !0;
    case "n":
      return r.v == (r.v | 0) && r.v > -1e3 && r.v < 1e3 ? s ? te(e, 13, tv(r, c)) : te(e, 2, qw(r, c)) : s ? te(e, 16, Zw(r, c)) : te(e, 5, Jw(r, c)), !0;
    case "b":
      return c.t = "b", s ? te(e, 15, $w(r, c)) : te(e, 4, Mw(r, c)), !0;
    case "e":
      return c.t = "e", s ? te(e, 14, Vw(r, c)) : te(e, 3, Ww(r, c)), !0;
  }
  return s ? te(e, 12, Rw(r, c)) : te(e, 1, Ow(r, c)), !0;
}
function Bv(e, r, t, a) {
  var n = je(r["!ref"] || "A1"), i, s = "", o = [];
  te(
    e,
    145
    /* BrtBeginSheetData */
  );
  var c = Array.isArray(r), f = n.e.r;
  r["!rows"] && (f = Math.max(n.e.r, r["!rows"].length - 1));
  for (var l = n.s.r; l <= f; ++l) {
    s = vt(l), Fw(e, r, n, l);
    var u = !1;
    if (l <= n.e.r) for (var d = n.s.c; d <= n.e.c; ++d) {
      l === n.s.r && (o[d] = ft(d)), i = o[d] + s;
      var h = c ? (r[l] || [])[d] : r[i];
      if (!h) {
        u = !1;
        continue;
      }
      u = Iv(e, h, l, d, a, r, u);
    }
  }
  te(
    e,
    146
    /* BrtEndSheetData */
  );
}
function Cv(e, r) {
  !r || !r["!merges"] || (te(e, 177, dv(r["!merges"].length)), r["!merges"].forEach(function(t) {
    te(e, 176, hv(t));
  }), te(
    e,
    178
    /* BrtEndMergeCells */
  ));
}
function Dv(e, r) {
  !r || !r["!cols"] || (te(
    e,
    390
    /* BrtBeginColInfos */
  ), r["!cols"].forEach(function(t, a) {
    t && te(e, 60, vv(a, t));
  }), te(
    e,
    391
    /* BrtEndColInfos */
  ));
}
function Nv(e, r) {
  !r || !r["!ref"] || (te(
    e,
    648
    /* BrtBeginCellIgnoreECs */
  ), te(e, 649, Ev(je(r["!ref"]))), te(
    e,
    650
    /* BrtEndCellIgnoreECs */
  ));
}
function Ov(e, r, t) {
  r["!links"].forEach(function(a) {
    if (a[1].Target) {
      var n = Ze(t, -1, a[1].Target.replace(/#.*$/, ""), Me.HLINK);
      te(e, 494, mv(a, n));
    }
  }), delete r["!links"];
}
function Pv(e, r, t, a) {
  if (r["!comments"].length > 0) {
    var n = Ze(a, -1, "../drawings/vmlDrawing" + (t + 1) + ".vml", Me.VML);
    te(e, 551, L0("rId" + n)), r["!legacy"] = n;
  }
}
function Rv(e, r, t, a) {
  if (r["!autofilter"]) {
    var n = r["!autofilter"], i = typeof n.ref == "string" ? n.ref : Ce(n.ref);
    t.Workbook || (t.Workbook = { Sheets: [] }), t.Workbook.Names || (t.Workbook.Names = []);
    var s = t.Workbook.Names, o = ar(i);
    o.s.r == o.e.r && (o.e.r = ar(r["!ref"]).e.r, i = Ce(o));
    for (var c = 0; c < s.length; ++c) {
      var f = s[c];
      if (f.Name == "_xlnm._FilterDatabase" && f.Sheet == a) {
        f.Ref = "'" + t.SheetNames[a] + "'!" + i;
        break;
      }
    }
    c == s.length && s.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + t.SheetNames[a] + "'!" + i }), te(e, 161, Fn(je(i))), te(
      e,
      162
      /* BrtEndAFilter */
    );
  }
}
function Lv(e, r, t) {
  te(
    e,
    133
    /* BrtBeginWsViews */
  ), te(e, 137, Sv(r, t)), te(
    e,
    138
    /* BrtEndWsView */
  ), te(
    e,
    134
    /* BrtEndWsViews */
  );
}
function Mv(e, r) {
  r["!protect"] && te(e, 535, Tv(r["!protect"]));
}
function Uv(e, r, t, a) {
  var n = rr(), i = t.SheetNames[e], s = t.Sheets[i] || {}, o = i;
  try {
    t && t.Workbook && (o = t.Workbook.Sheets[e].CodeName || o);
  } catch {
  }
  var c = je(s["!ref"] || "A1");
  if (c.e.c > 16383 || c.e.r > 1048575) {
    if (r.WTF) throw new Error("Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
    c.e.c = Math.min(c.e.c, 16383), c.e.r = Math.min(c.e.c, 1048575);
  }
  return s["!links"] = [], s["!comments"] = [], te(
    n,
    129
    /* BrtBeginSheet */
  ), (t.vbaraw || s["!outline"]) && te(n, 147, Dw(o, s["!outline"])), te(n, 148, Iw(c)), Lv(n, s, t.Workbook), Dv(n, s), Bv(n, s, e, r), Mv(n, s), Rv(n, s, t, e), Cv(n, s), Ov(n, s, a), s["!margins"] && te(n, 476, _v(s["!margins"])), (!r || r.ignoreEC || r.ignoreEC == null) && Nv(n, s), Pv(n, s, e, a), te(
    n,
    130
    /* BrtEndSheet */
  ), n.end();
}
function $v(e) {
  var r = [], t = e.match(/^<c:numCache>/), a;
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(i) {
    var s = i.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    s && (r[+s[1]] = t ? +s[2] : s[2]);
  });
  var n = Ve((e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1]);
  return (e.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(i) {
    a = i.replace(/<.*?>/g, "");
  }), [r, n, a];
}
function zv(e, r, t, a, n, i) {
  var s = i || { "!type": "chart" };
  if (!e) return i;
  var o = 0, c = 0, f = "A", l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } };
  return (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(u) {
    var d = $v(u);
    l.s.r = l.s.c = 0, l.e.c = o, f = ft(o), d[0].forEach(function(h, m) {
      s[f + vt(m)] = { t: "n", v: h, z: d[1] }, c = m;
    }), l.e.r < c && (l.e.r = c), ++o;
  }), o > 0 && (s["!ref"] = Ce(l)), s;
}
function Wv(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s, o = e.match(Vl);
  return o && Z0(o[0], i, n, t), (s = e.match(/drawing r:id="(.*?)"/)) && (i["!rel"] = s[1]), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
function Hv(e, r) {
  e.l += 10;
  var t = jt(e);
  return { name: t };
}
function Vv(e, r, t, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s = !1;
  return ca(e, function(c, f, l) {
    switch (l) {
      case 550:
        i["!rel"] = c;
        break;
      case 651:
        n.Sheets[t] || (n.Sheets[t] = {}), c.name && (n.Sheets[t].CodeName = c.name);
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
        if (!(f.T > 0)) {
          if (!(f.T < 0)) {
            if (!s || r.WTF) throw new Error("Unexpected record 0x" + l.toString(16));
          }
        }
    }
  }, r), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
var Q0 = [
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
], jv = [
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
], Gv = [
  //['state', 'visible']
], Xv = [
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
function yc(e, r) {
  for (var t = 0; t != e.length; ++t)
    for (var a = e[t], n = 0; n != r.length; ++n) {
      var i = r[n];
      if (a[i[0]] == null) a[i[0]] = i[1];
      else switch (i[2]) {
        case "bool":
          typeof a[i[0]] == "string" && (a[i[0]] = rt(a[i[0]]));
          break;
        case "int":
          typeof a[i[0]] == "string" && (a[i[0]] = parseInt(a[i[0]], 10));
          break;
      }
    }
}
function _c(e, r) {
  for (var t = 0; t != r.length; ++t) {
    var a = r[t];
    if (e[a[0]] == null) e[a[0]] = a[1];
    else switch (a[2]) {
      case "bool":
        typeof e[a[0]] == "string" && (e[a[0]] = rt(e[a[0]]));
        break;
      case "int":
        typeof e[a[0]] == "string" && (e[a[0]] = parseInt(e[a[0]], 10));
        break;
    }
  }
}
function Yl(e) {
  _c(e.WBProps, Q0), _c(e.CalcPr, Xv), yc(e.WBView, jv), yc(e.Sheets, Gv), wn.date1904 = rt(e.WBProps.date1904);
}
function Yv(e) {
  return !e.Workbook || !e.Workbook.WBProps ? "false" : rt(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var Kv = /* @__PURE__ */ "][*?/\\".split("");
function Kl(e, r) {
  if (e.length > 31)
    throw new Error("Sheet names cannot exceed 31 chars");
  var t = !0;
  return Kv.forEach(function(a) {
    if (e.indexOf(a) != -1)
      throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
  }), t;
}
function Jv(e, r, t) {
  e.forEach(function(a, n) {
    Kl(a);
    for (var i = 0; i < n; ++i) if (a == e[i]) throw new Error("Duplicate Sheet Name: " + a);
    if (t) {
      var s = r && r[n] && r[n].CodeName || a;
      if (s.charCodeAt(0) == 95 && s.length > 22) throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function Zv(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var r = e.Workbook && e.Workbook.Sheets || [];
  Jv(e.SheetNames, r, !!e.vbaraw);
  for (var t = 0; t < e.SheetNames.length; ++t) Y2(e.Sheets[e.SheetNames[t]], e.SheetNames[t], t);
}
var Qv = /<\w+:workbook/;
function qv(e, r) {
  if (!e) throw new Error("Could not find file");
  var t = (
    /*::(*/
    { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, Names: [], xmlns: "" }
  ), a = !1, n = "xmlns", i = {}, s = 0;
  if (e.replace(Xt, function(c, f) {
    var l = Ae(c);
    switch (Wr(l[0])) {
      case "<?xml":
        break;
      case "<workbook":
        c.match(Qv) && (n = "xmlns" + c.match(/<(\w+):/)[1]), t.xmlns = l[n];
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
        Q0.forEach(function(u) {
          if (l[u[0]] != null)
            switch (u[2]) {
              case "bool":
                t.WBProps[u[0]] = rt(l[u[0]]);
                break;
              case "int":
                t.WBProps[u[0]] = parseInt(l[u[0]], 10);
                break;
              default:
                t.WBProps[u[0]] = l[u[0]];
            }
        }), l.codeName && (t.WBProps.CodeName = qe(l.codeName));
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
        delete l.state, l.name = Ve(qe(l.name)), delete l[0], t.Sheets.push(l);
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
        i = {}, i.Name = qe(l.name), l.comment && (i.Comment = l.comment), l.localSheetId && (i.Sheet = +l.localSheetId), rt(l.hidden || "0") && (i.Hidden = !0), s = f + c.length;
        break;
      case "</definedName>":
        i.Ref = Ve(qe(e.slice(s, f))), t.Names.push(i);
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
    return c;
  }), Ya.indexOf(t.xmlns) === -1) throw new Error("Unknown Namespace: " + t.xmlns);
  return Yl(t), t;
}
function Jl(e) {
  var r = [yt];
  r[r.length] = ue("workbook", null, {
    xmlns: Ya[0],
    //'xmlns:mx': XMLNS.mx,
    //'xmlns:s': XMLNS_main[0],
    "xmlns:r": bt.r
  });
  var t = e.Workbook && (e.Workbook.Names || []).length > 0, a = { codeName: "ThisWorkbook" };
  e.Workbook && e.Workbook.WBProps && (Q0.forEach(function(o) {
    e.Workbook.WBProps[o[0]] != null && e.Workbook.WBProps[o[0]] != o[1] && (a[o[0]] = e.Workbook.WBProps[o[0]]);
  }), e.Workbook.WBProps.CodeName && (a.codeName = e.Workbook.WBProps.CodeName, delete a.CodeName)), r[r.length] = ue("workbookPr", null, a);
  var n = e.Workbook && e.Workbook.Sheets || [], i = 0;
  if (n && n[0] && n[0].Hidden) {
    for (r[r.length] = "<bookViews>", i = 0; i != e.SheetNames.length && !(!n[i] || !n[i].Hidden); ++i)
      ;
    i == e.SheetNames.length && (i = 0), r[r.length] = '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>', r[r.length] = "</bookViews>";
  }
  for (r[r.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: Qe(e.SheetNames[i].slice(0, 31)) };
    if (s.sheetId = "" + (i + 1), s["r:id"] = "rId" + (i + 1), n[i]) switch (n[i].Hidden) {
      case 1:
        s.state = "hidden";
        break;
      case 2:
        s.state = "veryHidden";
        break;
    }
    r[r.length] = ue("sheet", null, s);
  }
  return r[r.length] = "</sheets>", t && (r[r.length] = "<definedNames>", e.Workbook && e.Workbook.Names && e.Workbook.Names.forEach(function(o) {
    var c = { name: o.Name };
    o.Comment && (c.comment = o.Comment), o.Sheet != null && (c.localSheetId = "" + o.Sheet), o.Hidden && (c.hidden = "1"), o.Ref && (r[r.length] = ue("definedName", Qe(o.Ref), c));
  }), r[r.length] = "</definedNames>"), r.length > 2 && (r[r.length] = "</workbook>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function ey(e, r) {
  var t = {};
  return t.Hidden = e.read_shift(4), t.iTabID = e.read_shift(4), t.strRelID = i0(e), t.name = jt(e), t;
}
function ty(e, r) {
  return r || (r = Z(127)), r.write_shift(4, e.Hidden), r.write_shift(4, e.iTabID), L0(e.strRelID, r), Bt(e.name.slice(0, 31), r), r.length > r.l ? r.slice(0, r.l) : r;
}
function ry(e, r) {
  var t = {}, a = e.read_shift(4);
  t.defaultThemeVersion = e.read_shift(4);
  var n = r > 8 ? jt(e) : "";
  return n.length > 0 && (t.CodeName = n), t.autoCompressPictures = !!(a & 65536), t.backupFile = !!(a & 64), t.checkCompatibility = !!(a & 4096), t.date1904 = !!(a & 1), t.filterPrivacy = !!(a & 8), t.hidePivotFieldList = !!(a & 1024), t.promptedSolutions = !!(a & 16), t.publishItems = !!(a & 2048), t.refreshAllConnections = !!(a & 262144), t.saveExternalLinkValues = !!(a & 128), t.showBorderUnselectedTables = !!(a & 4), t.showInkAnnotation = !!(a & 32), t.showObjects = ["all", "placeholders", "none"][a >> 13 & 3], t.showPivotChartFilter = !!(a & 32768), t.updateLinks = ["userSet", "never", "always"][a >> 8 & 3], t;
}
function ay(e, r) {
  r || (r = Z(72));
  var t = 0;
  return e && e.filterPrivacy && (t |= 8), r.write_shift(4, t), r.write_shift(4, 0), zf(e && e.CodeName || "ThisWorkbook", r), r.slice(0, r.l);
}
function ny(e, r) {
  var t = {};
  return e.read_shift(4), t.ArchID = e.read_shift(4), e.l += r - 8, t;
}
function iy(e, r, t) {
  var a = e.l + r;
  e.l += 4, e.l += 1;
  var n = e.read_shift(4), i = Pd(e), s = W2(e, 0, t), o = R0(e);
  e.l = a;
  var c = { Name: i, Ptg: s };
  return n < 268435455 && (c.Sheet = n), o && (c.Comment = o), c;
}
function sy(e, r) {
  var t = { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, xmlns: "" }, a = [], n = !1;
  r || (r = {}), r.biff = 12;
  var i = [], s = [[]];
  return s.SheetNames = [], s.XTI = [], vi[16] = { n: "BrtFRTArchID$", f: ny }, ca(e, function(c, f, l) {
    switch (l) {
      case 156:
        s.SheetNames.push(c.name), t.Sheets.push(c);
        break;
      case 153:
        t.WBProps = c;
        break;
      case 39:
        c.Sheet != null && (r.SID = c.Sheet), c.Ref = zt(c.Ptg, null, null, s, r), delete r.SID, delete c.Ptg, i.push(c);
        break;
      case 1036:
        break;
      case 357:
      case 358:
      case 355:
      case 667:
        s[0].length ? s.push([l, c]) : s[0] = [l, c], s[s.length - 1].XTI = [];
        break;
      case 362:
        s.length === 0 && (s[0] = [], s[0].XTI = []), s[s.length - 1].XTI = s[s.length - 1].XTI.concat(c), s.XTI = s.XTI.concat(c);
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
        if (!f.T) {
          if (!n || r.WTF && a[a.length - 1] != 37 && a[a.length - 1] != 35) throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }, r), Yl(t), t.Names = i, t.supbooks = s, t;
}
function oy(e, r) {
  te(
    e,
    143
    /* BrtBeginBundleShs */
  );
  for (var t = 0; t != r.SheetNames.length; ++t) {
    var a = r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[t] && r.Workbook.Sheets[t].Hidden || 0, n = { Hidden: a, iTabID: t + 1, strRelID: "rId" + (t + 1), name: r.SheetNames[t] };
    te(e, 156, ty(n));
  }
  te(
    e,
    144
    /* BrtEndBundleShs */
  );
}
function cy(e, r) {
  r || (r = Z(127));
  for (var t = 0; t != 4; ++t) r.write_shift(4, 0);
  return Bt("SheetJS", r), Bt(rs.version, r), Bt(rs.version, r), Bt("7262", r), r.length > r.l ? r.slice(0, r.l) : r;
}
function fy(e, r) {
  r || (r = Z(29)), r.write_shift(-4, 0), r.write_shift(-4, 460), r.write_shift(4, 28800), r.write_shift(4, 17600), r.write_shift(4, 500), r.write_shift(4, e), r.write_shift(4, e);
  var t = 120;
  return r.write_shift(1, t), r.length > r.l ? r.slice(0, r.l) : r;
}
function ly(e, r) {
  if (!(!r.Workbook || !r.Workbook.Sheets)) {
    for (var t = r.Workbook.Sheets, a = 0, n = -1, i = -1; a < t.length; ++a)
      !t[a] || !t[a].Hidden && n == -1 ? n = a : t[a].Hidden == 1 && i == -1 && (i = a);
    i > n || (te(
      e,
      135
      /* BrtBeginBookViews */
    ), te(e, 158, fy(n)), te(
      e,
      136
      /* BrtEndBookViews */
    ));
  }
}
function uy(e, r) {
  var t = rr();
  return te(
    t,
    131
    /* BrtBeginBook */
  ), te(t, 128, cy()), te(t, 153, ay(e.Workbook && e.Workbook.WBProps || null)), ly(t, e), oy(t, e), te(
    t,
    132
    /* BrtEndBook */
  ), t.end();
}
function hy(e, r, t) {
  return r.slice(-4) === ".bin" ? sy(e, t) : qv(e, t);
}
function dy(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? Av(e, a, t, n, i, s, o) : iw(e, a, t, n, i, s, o);
}
function py(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? Vv(e, a, t, n, i) : Wv(e, a, t, n, i);
}
function my(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? gg() : wg();
}
function xy(e, r, t, a, n, i, s, o) {
  return r.slice(-4) === ".bin" ? mg() : xg();
}
function gy(e, r, t, a) {
  return r.slice(-4) === ".bin" ? hx(e, t, a) : ex(e, t, a);
}
function wy(e, r, t) {
  return Bl(e, t);
}
function vy(e, r, t) {
  return r.slice(-4) === ".bin" ? vm(e, t) : xm(e, t);
}
function yy(e, r, t) {
  return r.slice(-4) === ".bin" ? lg(e, t) : tg(e, t);
}
function _y(e, r, t) {
  return r.slice(-4) === ".bin" ? Qx(e) : Jx(e);
}
function ky(e, r, t, a) {
  return t.slice(-4) === ".bin" ? qx(e, r, t, a) : void 0;
}
function Sy(e, r, t) {
  return r.slice(-4) === ".bin" ? Xx(e, r, t) : Kx(e, r, t);
}
function Ey(e, r, t) {
  return (r.slice(-4) === ".bin" ? uy : Jl)(e);
}
function Ty(e, r, t, a, n) {
  return (r.slice(-4) === ".bin" ? Uv : jl)(e, t, a, n);
}
function by(e, r, t) {
  return (r.slice(-4) === ".bin" ? kx : Al)(e, t);
}
function Fy(e, r, t) {
  return (r.slice(-4) === ".bin" ? km : yl)(e, t);
}
function Ay(e, r, t) {
  return (r.slice(-4) === ".bin" ? ug : Nl)(e);
}
function Iy(e) {
  return (e.slice(-4) === ".bin" ? Yx : Cl)();
}
var Zl = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, Ql = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function Fr(e, r) {
  var t = e.split(/\s+/), a = [];
  if (a[0] = t[0], t.length === 1) return a;
  var n = e.match(Zl), i, s, o, c;
  if (n) for (c = 0; c != n.length; ++c)
    i = n[c].match(Ql), (s = i[1].indexOf(":")) === -1 ? a[i[1]] = i[2].slice(1, i[2].length - 1) : (i[1].slice(0, 6) === "xmlns:" ? o = "xmlns" + i[1].slice(6) : o = i[1].slice(s + 1), a[o] = i[2].slice(1, i[2].length - 1));
  return a;
}
function By(e) {
  var r = e.split(/\s+/), t = {};
  if (r.length === 1) return t;
  var a = e.match(Zl), n, i, s, o;
  if (a) for (o = 0; o != a.length; ++o)
    n = a[o].match(Ql), (i = n[1].indexOf(":")) === -1 ? t[n[1]] = n[2].slice(1, n[2].length - 1) : (n[1].slice(0, 6) === "xmlns:" ? s = "xmlns" + n[1].slice(6) : s = n[1].slice(i + 1), t[s] = n[2].slice(1, n[2].length - 1));
  return t;
}
var ti;
function Cy(e, r) {
  var t = ti[e] || Ve(e);
  return t === "General" ? za(r) : Tr(t, r);
}
function Dy(e, r, t, a) {
  var n = a;
  switch ((t[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      n = rt(a);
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
      n = at(a);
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
  e[Ve(r)] = n;
}
function Ny(e, r, t) {
  if (e.t !== "z") {
    if (!t || t.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || fa[e.v] : r === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = li(e.v) : e.w = za(e.v) : e.w = Cy(r || "General", e.v);
    } catch (i) {
      if (t.WTF) throw i;
    }
    try {
      var a = ti[r] || r || "General";
      if (t.cellNF && (e.z = a), t.cellDates && e.t == "n" && En(a)) {
        var n = Da(e.v);
        n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
      }
    } catch (i) {
      if (t.WTF) throw i;
    }
  }
}
function Oy(e, r, t) {
  if (t.cellStyles && r.Interior) {
    var a = r.Interior;
    a.Pattern && (a.patternType = Gm[a.Pattern] || a.Pattern);
  }
  e[r.ID] = r;
}
function Py(e, r, t, a, n, i, s, o, c, f) {
  var l = "General", u = a.StyleID, d = {};
  f = f || {};
  var h = [], m = 0;
  for (u === void 0 && o && (u = o.StyleID), u === void 0 && s && (u = s.StyleID); i[u] !== void 0 && (i[u].nf && (l = i[u].nf), i[u].Interior && h.push(i[u].Interior), !!i[u].Parent); )
    u = i[u].Parent;
  switch (t.Type) {
    case "Boolean":
      a.t = "b", a.v = rt(e);
      break;
    case "String":
      a.t = "s", a.r = Mo(Ve(e)), a.v = e.indexOf("<") > -1 ? Ve(r || e).replace(/<.*?>/g, "") : a.r;
      break;
    case "DateTime":
      e.slice(-1) != "Z" && (e += "Z"), a.v = (at(e) - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1e3), a.v !== a.v ? a.v = Ve(e) : a.v < 60 && (a.v = a.v - 1), (!l || l == "General") && (l = "yyyy-mm-dd");
    case "Number":
      a.v === void 0 && (a.v = +e), a.t || (a.t = "n");
      break;
    case "Error":
      a.t = "e", a.v = Gf[e], f.cellText !== !1 && (a.w = e);
      break;
    default:
      e == "" && r == "" ? a.t = "z" : (a.t = "s", a.v = Mo(r || e));
      break;
  }
  if (Ny(a, l, f), f.cellFormula !== !1)
    if (a.Formula) {
      var p = Ve(a.Formula);
      p.charCodeAt(0) == 61 && (p = p.slice(1)), a.f = gn(p, n), delete a.Formula, a.ArrayRange == "RC" ? a.F = gn("RC:RC", n) : a.ArrayRange && (a.F = gn(a.ArrayRange, n), c.push([je(a.F), a.F]));
    } else
      for (m = 0; m < c.length; ++m)
        n.r >= c[m][0].s.r && n.r <= c[m][0].e.r && n.c >= c[m][0].s.c && n.c <= c[m][0].e.c && (a.F = c[m][1]);
  f.cellStyles && (h.forEach(function(x) {
    !d.patternType && x.patternType && (d.patternType = x.patternType);
  }), a.s = d), a.StyleID !== void 0 && (a.ixfe = a.StyleID);
}
function Ry(e) {
  e.t = e.v || "", e.t = e.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), e.v = e.w = e.ixfe = void 0;
}
function Hs(e, r) {
  var t = r || {};
  Tn();
  var a = Hn(B0(e));
  (t.type == "binary" || t.type == "array" || t.type == "base64") && (a = qe(a));
  var n = a.slice(0, 1024).toLowerCase(), i = !1;
  if (n = n.replace(/".*?"/g, ""), (n.indexOf(">") & 1023) > Math.min(n.indexOf(",") & 1023, n.indexOf(";") & 1023)) {
    var s = nt(t);
    return s.type = "string", yn.to_workbook(a, s);
  }
  if (n.indexOf("<?xml") == -1 && ["html", "table", "head", "meta", "script", "style", "div"].forEach(function(pt) {
    n.indexOf("<" + pt) >= 0 && (i = !0);
  }), i) return __(a, t);
  ti = {
    "General Number": "General",
    "General Date": be[22],
    "Long Date": "dddd, mmmm dd, yyyy",
    "Medium Date": be[15],
    "Short Date": be[14],
    "Long Time": be[19],
    "Medium Time": be[18],
    "Short Time": be[20],
    Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    Fixed: be[2],
    Standard: be[4],
    Percent: be[10],
    Scientific: be[11],
    "Yes/No": '"Yes";"Yes";"No";@',
    "True/False": '"True";"True";"False";@',
    "On/Off": '"Yes";"Yes";"No";@'
  };
  var o, c = [], f, l = {}, u = [], d = t.dense ? [] : {}, h = "", m = {}, p = {}, x = Fr('<Data ss:Type="String">'), w = 0, v = 0, g = 0, y = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, _ = {}, S = {}, E = "", R = 0, F = [], A = {}, P = {}, N = 0, W = [], se = [], z = {}, ee = [], re, Ue = !1, H = [], Se = [], Ie = {}, O = 0, U = 0, L = { Sheets: [], WBProps: { date1904: !1 } }, M = {};
  di.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "");
  for (var q = ""; o = di.exec(a); ) switch (o[3] = (q = o[3]).toLowerCase()) {
    case "data":
      if (q == "data") {
        if (o[1] === "/") {
          if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
        } else o[0].charAt(o[0].length - 2) !== "/" && c.push([o[3], !0]);
        break;
      }
      if (c[c.length - 1][1]) break;
      o[1] === "/" ? Py(a.slice(w, o.index), E, x, c[c.length - 1][0] == /*"Comment"*/
      "comment" ? z : m, { c: v, r: g }, _, ee[v], p, H, t) : (E = "", x = Fr(o[0]), w = o.index + o[0].length);
      break;
    case "cell":
      if (o[1] === "/")
        if (se.length > 0 && (m.c = se), (!t.sheetRows || t.sheetRows > g) && m.v !== void 0 && (t.dense ? (d[g] || (d[g] = []), d[g][v] = m) : d[ft(v) + vt(g)] = m), m.HRef && (m.l = { Target: Ve(m.HRef) }, m.HRefScreenTip && (m.l.Tooltip = m.HRefScreenTip), delete m.HRef, delete m.HRefScreenTip), (m.MergeAcross || m.MergeDown) && (O = v + (parseInt(m.MergeAcross, 10) | 0), U = g + (parseInt(m.MergeDown, 10) | 0), F.push({ s: { c: v, r: g }, e: { c: O, r: U } })), !t.sheetStubs)
          m.MergeAcross ? v = O + 1 : ++v;
        else if (m.MergeAcross || m.MergeDown) {
          for (var fe = v; fe <= O; ++fe)
            for (var le = g; le <= U; ++le)
              (fe > v || le > g) && (t.dense ? (d[le] || (d[le] = []), d[le][fe] = { t: "z" }) : d[ft(fe) + vt(le)] = { t: "z" });
          v = O + 1;
        } else ++v;
      else
        m = By(o[0]), m.Index && (v = +m.Index - 1), v < y.s.c && (y.s.c = v), v > y.e.c && (y.e.c = v), o[0].slice(-2) === "/>" && ++v, se = [];
      break;
    case "row":
      o[1] === "/" || o[0].slice(-2) === "/>" ? (g < y.s.r && (y.s.r = g), g > y.e.r && (y.e.r = g), o[0].slice(-2) === "/>" && (p = Fr(o[0]), p.Index && (g = +p.Index - 1)), v = 0, ++g) : (p = Fr(o[0]), p.Index && (g = +p.Index - 1), Ie = {}, (p.AutoFitHeight == "0" || p.Height) && (Ie.hpx = parseInt(p.Height, 10), Ie.hpt = wi(Ie.hpx), Se[g] = Ie), p.Hidden == "1" && (Ie.hidden = !0, Se[g] = Ie));
      break;
    case "worksheet":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
        u.push(h), y.s.r <= y.e.r && y.s.c <= y.e.c && (d["!ref"] = Ce(y), t.sheetRows && t.sheetRows <= y.e.r && (d["!fullref"] = d["!ref"], y.e.r = t.sheetRows - 1, d["!ref"] = Ce(y))), F.length && (d["!merges"] = F), ee.length > 0 && (d["!cols"] = ee), Se.length > 0 && (d["!rows"] = Se), l[h] = d;
      } else
        y = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, g = v = 0, c.push([o[3], !1]), f = Fr(o[0]), h = Ve(f.Name), d = t.dense ? [] : {}, F = [], H = [], Se = [], M = { name: h, Hidden: 0 }, L.Sheets.push(M);
      break;
    case "table":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
      } else {
        if (o[0].slice(-2) == "/>") break;
        c.push([o[3], !1]), ee = [], Ue = !1;
      }
      break;
    case "style":
      o[1] === "/" ? Oy(_, S, t) : S = Fr(o[0]);
      break;
    case "numberformat":
      S.nf = Ve(Fr(o[0]).Format || "General"), ti[S.nf] && (S.nf = ti[S.nf]);
      for (var ie = 0; ie != 392 && be[ie] != S.nf; ++ie) ;
      if (ie == 392) {
        for (ie = 57; ie != 392; ++ie) if (be[ie] == null) {
          ra(S.nf, ie);
          break;
        }
      }
      break;
    case "column":
      if (c[c.length - 1][0] !== /*'Table'*/
      "table") break;
      if (re = Fr(o[0]), re.Hidden && (re.hidden = !0, delete re.Hidden), re.Width && (re.wpx = parseInt(re.Width, 10)), !Ue && re.wpx > 10) {
        Ue = !0, Wt = bl;
        for (var ae = 0; ae < ee.length; ++ae) ee[ae] && va(ee[ae]);
      }
      Ue && va(re), ee[re.Index - 1 || ee.length] = re;
      for (var Oe = 0; Oe < +re.Span; ++Oe) ee[ee.length] = nt(re);
      break;
    case "namedrange":
      if (o[1] === "/") break;
      L.Names || (L.Names = []);
      var D = Ae(o[0]), tt = {
        Name: D.Name,
        Ref: gn(D.RefersTo.slice(1), { r: 0, c: 0 })
      };
      L.Sheets.length > 0 && (tt.Sheet = L.Sheets.length - 1), L.Names.push(tt);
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
      o[1] === "/" ? E += a.slice(R, o.index) : R = o.index + o[0].length;
      break;
    case "interior":
      if (!t.cellStyles) break;
      S.Interior = Fr(o[0]);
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
      o[1] === "/" ? s1(A, q, a.slice(N, o.index)) : N = o.index + o[0].length;
      break;
    case "paragraphs":
      break;
    case "styles":
    case "workbook":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
      } else c.push([o[3], !1]);
      break;
    case "comment":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
        Ry(z), se.push(z);
      } else
        c.push([o[3], !1]), f = Fr(o[0]), z = { a: f.Author };
      break;
    case "autofilter":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
      } else if (o[0].charAt(o[0].length - 2) !== "/") {
        var We = Fr(o[0]);
        d["!autofilter"] = { ref: gn(We.Range).replace(/\$/g, "") }, c.push([o[3], !0]);
      }
      break;
    case "name":
      break;
    case "datavalidation":
      if (o[1] === "/") {
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
      } else
        o[0].charAt(o[0].length - 2) !== "/" && c.push([o[3], !0]);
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
        if ((f = c.pop())[0] !== o[3]) throw new Error("Bad state: " + f.join("|"));
      } else o[0].charAt(o[0].length - 2) !== "/" && c.push([o[3], !0]);
      break;
    case "null":
      break;
    default:
      if (c.length == 0 && o[3] == "document" || c.length == 0 && o[3] == "uof") return bc(a, t);
      var et = !0;
      switch (c[c.length - 1][0]) {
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
          }
          break;
        case "worksheetoptions":
          switch (o[3]) {
            case "visible":
              if (o[0].slice(-2) !== "/>") if (o[1] === "/") switch (a.slice(N, o.index)) {
                case "SheetHidden":
                  M.Hidden = 1;
                  break;
                case "SheetVeryHidden":
                  M.Hidden = 2;
                  break;
              }
              else N = o.index + o[0].length;
              break;
            case "header":
              d["!margins"] || Ma(d["!margins"] = {}, "xlml"), isNaN(+Ae(o[0]).Margin) || (d["!margins"].header = +Ae(o[0]).Margin);
              break;
            case "footer":
              d["!margins"] || Ma(d["!margins"] = {}, "xlml"), isNaN(+Ae(o[0]).Margin) || (d["!margins"].footer = +Ae(o[0]).Margin);
              break;
            case "pagemargins":
              var $e = Ae(o[0]);
              d["!margins"] || Ma(d["!margins"] = {}, "xlml"), isNaN(+$e.Top) || (d["!margins"].top = +$e.Top), isNaN(+$e.Left) || (d["!margins"].left = +$e.Left), isNaN(+$e.Right) || (d["!margins"].right = +$e.Right), isNaN(+$e.Bottom) || (d["!margins"].bottom = +$e.Bottom);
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
              d["!outline"] || (d["!outline"] = {}), d["!outline"].above = !0;
              break;
            case "tabcolorindex":
              break;
            case "donotdisplayheadings":
              break;
            case "showpagelayoutzoom":
              break;
            case "nosummarycolumnsrightdetail":
              d["!outline"] || (d["!outline"] = {}), d["!outline"].left = !0;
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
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
              et = !1;
          }
          break;
        case "smarttags":
          break;
        default:
          et = !1;
          break;
      }
      if (et || o[3].match(/!\[CDATA/)) break;
      if (!c[c.length - 1][1]) throw "Unrecognized tag: " + o[3] + "|" + c.join("|");
      if (c[c.length - 1][0] === /*'CustomDocumentProperties'*/
      "customdocumentproperties") {
        if (o[0].slice(-2) === "/>") break;
        o[1] === "/" ? Dy(P, q, W, a.slice(N, o.index)) : (W = o, N = o.index + o[0].length);
        break;
      }
      if (t.WTF) throw "Unrecognized tag: " + o[3] + "|" + c.join("|");
  }
  var pe = {};
  return !t.bookSheets && !t.bookProps && (pe.Sheets = l), pe.SheetNames = u, pe.Workbook = L, pe.SSF = nt(be), pe.Props = A, pe.Custprops = P, pe;
}
function h0(e, r) {
  switch (eo(r = r || {}), r.type || "base64") {
    case "base64":
      return Hs(ur(e), r);
    case "binary":
    case "buffer":
    case "file":
      return Hs(e, r);
    case "array":
      return Hs(Ea(e), r);
  }
}
function Ly(e, r) {
  var t = [];
  return e.Props && t.push(o1(e.Props, r)), e.Custprops && t.push(c1(e.Props, e.Custprops)), t.join("");
}
function My() {
  return "";
}
function Uy(e, r) {
  var t = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return r.cellXfs.forEach(function(a, n) {
    var i = [];
    i.push(ue("NumberFormat", null, { "ss:Format": Qe(be[a.numFmtId]) }));
    var s = (
      /*::(*/
      { "ss:ID": "s" + (21 + n) }
    );
    t.push(ue("Style", i.join(""), s));
  }), ue("Styles", t.join(""));
}
function ql(e) {
  return ue("NamedRange", null, { "ss:Name": e.Name, "ss:RefersTo": "=" + Y0(e.Ref, { r: 0, c: 0 }) });
}
function $y(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var r = e.Workbook.Names, t = [], a = 0; a < r.length; ++a) {
    var n = r[a];
    n.Sheet == null && (n.Name.match(/^_xlfn\./) || t.push(ql(n)));
  }
  return ue("Names", t.join(""));
}
function zy(e, r, t, a) {
  if (!e || !((a || {}).Workbook || {}).Names) return "";
  for (var n = a.Workbook.Names, i = [], s = 0; s < n.length; ++s) {
    var o = n[s];
    o.Sheet == t && (o.Name.match(/^_xlfn\./) || i.push(ql(o)));
  }
  return i.join("");
}
function Wy(e, r, t, a) {
  if (!e) return "";
  var n = [];
  if (e["!margins"] && (n.push("<PageSetup>"), e["!margins"].header && n.push(ue("Header", null, { "x:Margin": e["!margins"].header })), e["!margins"].footer && n.push(ue("Footer", null, { "x:Margin": e["!margins"].footer })), n.push(ue("PageMargins", null, {
    "x:Bottom": e["!margins"].bottom || "0.75",
    "x:Left": e["!margins"].left || "0.7",
    "x:Right": e["!margins"].right || "0.7",
    "x:Top": e["!margins"].top || "0.75"
  })), n.push("</PageSetup>")), a && a.Workbook && a.Workbook.Sheets && a.Workbook.Sheets[t])
    if (a.Workbook.Sheets[t].Hidden) n.push(ue("Visible", a.Workbook.Sheets[t].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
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
  })), n.length == 0 ? "" : ue("WorksheetOptions", n.join(""), { xmlns: or.x });
}
function Hy(e) {
  return e.map(function(r) {
    var t = ld(r.t || ""), a = ue("ss:Data", t, { xmlns: "http://www.w3.org/TR/REC-html40" });
    return ue("Comment", a, { "ss:Author": r.a });
  }).join("");
}
function Vy(e, r, t, a, n, i, s) {
  if (!e || e.v == null && e.f == null) return "";
  var o = {};
  if (e.f && (o["ss:Formula"] = "=" + Qe(Y0(e.f, s))), e.F && e.F.slice(0, r.length) == r) {
    var c = lt(e.F.slice(r.length + 1));
    o["ss:ArrayRange"] = "RC:R" + (c.r == s.r ? "" : "[" + (c.r - s.r) + "]") + "C" + (c.c == s.c ? "" : "[" + (c.c - s.c) + "]");
  }
  if (e.l && e.l.Target && (o["ss:HRef"] = Qe(e.l.Target), e.l.Tooltip && (o["x:HRefScreenTip"] = Qe(e.l.Tooltip))), t["!merges"])
    for (var f = t["!merges"], l = 0; l != f.length; ++l)
      f[l].s.c != s.c || f[l].s.r != s.r || (f[l].e.c > f[l].s.c && (o["ss:MergeAcross"] = f[l].e.c - f[l].s.c), f[l].e.r > f[l].s.r && (o["ss:MergeDown"] = f[l].e.r - f[l].s.r));
  var u = "", d = "";
  switch (e.t) {
    case "z":
      if (!a.sheetStubs) return "";
      break;
    case "n":
      u = "Number", d = String(e.v);
      break;
    case "b":
      u = "Boolean", d = e.v ? "1" : "0";
      break;
    case "e":
      u = "Error", d = fa[e.v];
      break;
    case "d":
      u = "DateTime", d = new Date(e.v).toISOString(), e.z == null && (e.z = e.z || be[14]);
      break;
    case "s":
      u = "String", d = fd(e.v || "");
      break;
  }
  var h = ba(a.cellXfs, e, a);
  o["ss:StyleID"] = "s" + (21 + h), o["ss:Index"] = s.c + 1;
  var m = e.v != null ? d : "", p = e.t == "z" ? "" : '<Data ss:Type="' + u + '">' + m + "</Data>";
  return (e.c || []).length > 0 && (p += Hy(e.c)), ue("Cell", p, o);
}
function jy(e, r) {
  var t = '<Row ss:Index="' + (e + 1) + '"';
  return r && (r.hpt && !r.hpx && (r.hpx = _n(r.hpt)), r.hpx && (t += ' ss:AutoFitHeight="0" ss:Height="' + r.hpx + '"'), r.hidden && (t += ' ss:Hidden="1"')), t + ">";
}
function Gy(e, r, t, a) {
  if (!e["!ref"]) return "";
  var n = je(e["!ref"]), i = e["!merges"] || [], s = 0, o = [];
  e["!cols"] && e["!cols"].forEach(function(x, w) {
    va(x);
    var v = !!x.width, g = Fs(w, x), y = { "ss:Index": w + 1 };
    v && (y["ss:Width"] = xi(g.width)), x.hidden && (y["ss:Hidden"] = "1"), o.push(ue("Column", null, y));
  });
  for (var c = Array.isArray(e), f = n.s.r; f <= n.e.r; ++f) {
    for (var l = [jy(f, (e["!rows"] || [])[f])], u = n.s.c; u <= n.e.c; ++u) {
      var d = !1;
      for (s = 0; s != i.length; ++s)
        if (!(i[s].s.c > u) && !(i[s].s.r > f) && !(i[s].e.c < u) && !(i[s].e.r < f)) {
          (i[s].s.c != u || i[s].s.r != f) && (d = !0);
          break;
        }
      if (!d) {
        var h = { r: f, c: u }, m = Fe(h), p = c ? (e[f] || [])[u] : e[m];
        l.push(Vy(p, m, e, r, t, a, h));
      }
    }
    l.push("</Row>"), l.length > 2 && o.push(l.join(""));
  }
  return o.join("");
}
function Xy(e, r, t) {
  var a = [], n = t.SheetNames[e], i = t.Sheets[n], s = i ? zy(i, r, e, t) : "";
  return s.length > 0 && a.push("<Names>" + s + "</Names>"), s = i ? Gy(i, r, e, t) : "", s.length > 0 && a.push("<Table>" + s + "</Table>"), a.push(Wy(i, r, e, t)), a.join("");
}
function Yy(e, r) {
  r || (r = {}), e.SSF || (e.SSF = nt(be)), e.SSF && (Tn(), ys(e.SSF), r.revssf = ks(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF, r.cellXfs = [], ba(r.cellXfs, {}, { revssf: { General: 0 } }));
  var t = [];
  t.push(Ly(e, r)), t.push(My()), t.push(""), t.push("");
  for (var a = 0; a < e.SheetNames.length; ++a)
    t.push(ue("Worksheet", Xy(a, r, e), { "ss:Name": Qe(e.SheetNames[a]) }));
  return t[2] = Uy(e, r), t[3] = $y(e), yt + ue("Workbook", t.join(""), {
    xmlns: or.ss,
    "xmlns:o": or.o,
    "xmlns:x": or.x,
    "xmlns:ss": or.ss,
    "xmlns:dt": or.dt,
    "xmlns:html": or.html
  });
}
function Ky(e) {
  var r = {}, t = e.content;
  if (t.l = 28, r.AnsiUserType = t.read_shift(0, "lpstr-ansi"), r.AnsiClipboardFormat = $d(t), t.length - t.l <= 4) return r;
  var a = t.read_shift(4);
  if (a == 0 || a > 40 || (t.l -= 4, r.Reserved1 = t.read_shift(0, "lpstr-ansi"), t.length - t.l <= 4) || (a = t.read_shift(4), a !== 1907505652) || (r.UnicodeClipboardFormat = zd(t), a = t.read_shift(4), a == 0 || a > 40)) return r;
  t.l -= 4, r.Reserved2 = t.read_shift(0, "lpwstr");
}
var Jy = [60, 1084, 2066, 2165, 2175];
function Zy(e, r, t, a, n) {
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
  for (var c = ea(t, t.l), f = d0[c], l = 0; f != null && Jy.indexOf(c) > -1; )
    i = ea(t, t.l + 2), l = t.l + 4, c == 2066 ? l += 4 : (c == 2165 || c == 2175) && (l += 12), o = t.slice(l, t.l + 4 + i), s.push(o), t.l += 4 + i, f = d0[c = ea(t, t.l)];
  var u = It(s);
  Nt(u, 0);
  var d = 0;
  u.lens = [];
  for (var h = 0; h < s.length; ++h)
    u.lens.push(d), d += s[h].length;
  if (u.length < a) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + u.length + " < " + a;
  return r.f(u, u.length, n);
}
function Lr(e, r, t) {
  if (e.t !== "z" && e.XF) {
    var a = 0;
    try {
      a = e.z || e.XF.numFmtId || 0, r.cellNF && (e.z = be[a]);
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (!r || r.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || fa[e.v] : a === 0 || a == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = li(e.v) : e.w = za(e.v) : e.w = Tr(a, e.v, { date1904: !!t, dateNF: r && r.dateNF });
    } catch (i) {
      if (r.WTF) throw i;
    }
    if (r.cellDates && a && e.t == "n" && En(be[a] || String(a))) {
      var n = Da(e.v);
      n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
    }
  }
}
function Yi(e, r, t) {
  return { v: e, ixfe: r, t };
}
function Qy(e, r) {
  var t = { opts: {} }, a = {}, n = r.dense ? [] : {}, i = {}, s = {}, o = null, c = [], f = "", l = {}, u, d = "", h, m, p, x, w = {}, v = [], g, y, _ = [], S = [], E = { Sheets: [], WBProps: { date1904: !1 }, Views: [{}] }, R = {}, F = function(Re) {
    return Re < 8 ? Pa[Re] : Re < 64 && S[Re - 8] || Pa[Re];
  }, A = function(Re, mt, mr) {
    var Tt = mt.XF.data;
    if (!(!Tt || !Tt.patternType || !mr || !mr.cellStyles)) {
      mt.s = {}, mt.s.patternType = Tt.patternType;
      var Fa;
      (Fa = mi(F(Tt.icvFore))) && (mt.s.fgColor = { rgb: Fa }), (Fa = mi(F(Tt.icvBack))) && (mt.s.bgColor = { rgb: Fa });
    }
  }, P = function(Re, mt, mr) {
    if (!(Ie > 1) && !(mr.sheetRows && Re.r >= mr.sheetRows)) {
      if (mr.cellStyles && mt.XF && mt.XF.data && A(Re, mt, mr), delete mt.ixfe, delete mt.XF, u = Re, d = Fe(Re), (!s || !s.s || !s.e) && (s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }), Re.r < s.s.r && (s.s.r = Re.r), Re.c < s.s.c && (s.s.c = Re.c), Re.r + 1 > s.e.r && (s.e.r = Re.r + 1), Re.c + 1 > s.e.c && (s.e.c = Re.c + 1), mr.cellFormula && mt.f) {
        for (var Tt = 0; Tt < v.length; ++Tt)
          if (!(v[Tt][0].s.c > Re.c || v[Tt][0].s.r > Re.r) && !(v[Tt][0].e.c < Re.c || v[Tt][0].e.r < Re.r)) {
            mt.F = Ce(v[Tt][0]), (v[Tt][0].s.c != Re.c || v[Tt][0].s.r != Re.r) && delete mt.f, mt.f && (mt.f = "" + zt(v[Tt][1], s, Re, H, N));
            break;
          }
      }
      mr.dense ? (n[Re.r] || (n[Re.r] = []), n[Re.r][Re.c] = mt) : n[d] = mt;
    }
  }, N = {
    enc: !1,
    // encrypted
    sbcch: 0,
    // cch in the preceding SupBook
    snames: [],
    // sheetnames
    sharedf: w,
    // shared formulae by address
    arrayf: v,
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
  r.password && (N.password = r.password);
  var W, se = [], z = [], ee = [], re = [], Ue = !1, H = [];
  H.SheetNames = N.snames, H.sharedf = N.sharedf, H.arrayf = N.arrayf, H.names = [], H.XTI = [];
  var Se = 0, Ie = 0, O = 0, U = [], L = [], M;
  N.codepage = 1200, Br(1200);
  for (var q = !1; e.l < e.length - 1; ) {
    var fe = e.l, le = e.read_shift(2);
    if (le === 0 && Se === 10) break;
    var ie = e.l === e.length ? 0 : e.read_shift(2), ae = d0[le];
    if (ae && ae.f) {
      if (r.bookSheets && Se === 133 && le !== 133)
        break;
      if (Se = le, ae.r === 2 || ae.r == 12) {
        var Oe = e.read_shift(2);
        if (ie -= 2, !N.enc && Oe !== le && ((Oe & 255) << 8 | Oe >> 8) !== le) throw new Error("rt mismatch: " + Oe + "!=" + le);
        ae.r == 12 && (e.l += 10, ie -= 10);
      }
      var D = {};
      if (le === 10 ? D = /*::(*/
      ae.f(e, ie, N) : D = /*::(*/
      Zy(le, ae, e, ie, N), Ie == 0 && [9, 521, 1033, 2057].indexOf(Se) === -1) continue;
      switch (le) {
        case 34:
          t.opts.Date1904 = E.WBProps.date1904 = D;
          break;
        case 134:
          t.opts.WriteProtect = !0;
          break;
        case 47:
          if (N.enc || (e.l = 0), N.enc = D, !r.password) throw new Error("File is password-protected");
          if (D.valid == null) throw new Error("Encryption scheme unsupported");
          if (!D.valid) throw new Error("Password is incorrect");
          break;
        case 92:
          N.lastuser = D;
          break;
        case 66:
          var tt = Number(D);
          switch (tt) {
            case 21010:
              tt = 1200;
              break;
            case 32768:
              tt = 1e4;
              break;
            case 32769:
              tt = 1252;
              break;
          }
          Br(N.codepage = tt), q = !0;
          break;
        case 317:
          N.rrtabid = D;
          break;
        case 25:
          N.winlocked = D;
          break;
        case 439:
          t.opts.RefreshAll = D;
          break;
        case 12:
          t.opts.CalcCount = D;
          break;
        case 16:
          t.opts.CalcDelta = D;
          break;
        case 17:
          t.opts.CalcIter = D;
          break;
        case 13:
          t.opts.CalcMode = D;
          break;
        case 14:
          t.opts.CalcPrecision = D;
          break;
        case 95:
          t.opts.CalcSaveRecalc = D;
          break;
        case 15:
          N.CalcRefMode = D;
          break;
        case 2211:
          t.opts.FullCalc = D;
          break;
        case 129:
          D.fDialog && (n["!type"] = "dialog"), D.fBelow || ((n["!outline"] || (n["!outline"] = {})).above = !0), D.fRight || ((n["!outline"] || (n["!outline"] = {})).left = !0);
          break;
        case 224:
          _.push(D);
          break;
        case 430:
          H.push([D]), H[H.length - 1].XTI = [];
          break;
        case 35:
        case 547:
          H[H.length - 1].push(D);
          break;
        case 24:
        case 536:
          M = {
            Name: D.Name,
            Ref: zt(D.rgce, s, null, H, N)
          }, D.itab > 0 && (M.Sheet = D.itab - 1), H.names.push(M), H[0] || (H[0] = [], H[0].XTI = []), H[H.length - 1].push(D), D.Name == "_xlnm._FilterDatabase" && D.itab > 0 && D.rgce && D.rgce[0] && D.rgce[0][0] && D.rgce[0][0][0] == "PtgArea3d" && (L[D.itab - 1] = { ref: Ce(D.rgce[0][0][1][2]) });
          break;
        case 22:
          N.ExternCount = D;
          break;
        case 23:
          H.length == 0 && (H[0] = [], H[0].XTI = []), H[H.length - 1].XTI = H[H.length - 1].XTI.concat(D), H.XTI = H.XTI.concat(D);
          break;
        case 2196:
          if (N.biff < 8) break;
          M != null && (M.Comment = D[1]);
          break;
        case 18:
          n["!protect"] = D;
          break;
        case 19:
          D !== 0 && N.WTF && console.error("Password verifier: " + D);
          break;
        case 133:
          i[D.pos] = D, N.snames.push(D.name);
          break;
        case 10:
          {
            if (--Ie) break;
            if (s.e) {
              if (s.e.r > 0 && s.e.c > 0) {
                if (s.e.r--, s.e.c--, n["!ref"] = Ce(s), r.sheetRows && r.sheetRows <= s.e.r) {
                  var We = s.e.r;
                  s.e.r = r.sheetRows - 1, n["!fullref"] = n["!ref"], n["!ref"] = Ce(s), s.e.r = We;
                }
                s.e.r++, s.e.c++;
              }
              se.length > 0 && (n["!merges"] = se), z.length > 0 && (n["!objects"] = z), ee.length > 0 && (n["!cols"] = ee), re.length > 0 && (n["!rows"] = re), E.Sheets.push(R);
            }
            f === "" ? l = n : a[f] = n, n = r.dense ? [] : {};
          }
          break;
        case 9:
        case 521:
        case 1033:
        case 2057:
          {
            if (N.biff === 8 && (N.biff = {
              /*::[*/
              9: 2,
              /*::[*/
              521: 3,
              /*::[*/
              1033: 4
            }[le] || {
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
            }[D.BIFFVer] || 8), N.biffguess = D.BIFFVer == 0, D.BIFFVer == 0 && D.dt == 4096 && (N.biff = 5, q = !0, Br(N.codepage = 28591)), N.biff == 8 && D.BIFFVer == 0 && D.dt == 16 && (N.biff = 2), Ie++) break;
            if (n = r.dense ? [] : {}, N.biff < 8 && !q && (q = !0, Br(N.codepage = r.codepage || 1252)), N.biff < 5 || D.BIFFVer == 0 && D.dt == 4096) {
              f === "" && (f = "Sheet1"), s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
              var et = { pos: e.l - ie, name: f };
              i[et.pos] = et, N.snames.push(f);
            } else f = (i[fe] || { name: "" }).name;
            D.dt == 32 && (n["!type"] = "chart"), D.dt == 64 && (n["!type"] = "macro"), se = [], z = [], N.arrayf = v = [], ee = [], re = [], Ue = !1, R = { Hidden: (i[fe] || { hs: 0 }).hs, name: f };
          }
          break;
        case 515:
        case 3:
        case 2:
          n["!type"] == "chart" && (r.dense ? (n[D.r] || [])[D.c] : n[Fe({ c: D.c, r: D.r })]) && ++D.c, g = { ixfe: D.ixfe, XF: _[D.ixfe] || {}, v: D.val, t: "n" }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r);
          break;
        case 5:
        case 517:
          g = { ixfe: D.ixfe, XF: _[D.ixfe], v: D.val, t: D.t }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r);
          break;
        case 638:
          g = { ixfe: D.ixfe, XF: _[D.ixfe], v: D.rknum, t: "n" }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r);
          break;
        case 189:
          for (var $e = D.c; $e <= D.C; ++$e) {
            var pe = D.rkrec[$e - D.c][0];
            g = { ixfe: pe, XF: _[pe], v: D.rkrec[$e - D.c][1], t: "n" }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: $e, r: D.r }, g, r);
          }
          break;
        case 6:
        case 518:
        case 1030:
          {
            if (D.val == "String") {
              o = D;
              break;
            }
            if (g = Yi(D.val, D.cell.ixfe, D.tt), g.XF = _[g.ixfe], r.cellFormula) {
              var pt = D.formula;
              if (pt && pt[0] && pt[0][0] && pt[0][0][0] == "PtgExp") {
                var pr = pt[0][0][1][0], Pr = pt[0][0][1][1], Vr = Fe({ r: pr, c: Pr });
                w[Vr] ? g.f = "" + zt(D.formula, s, D.cell, H, N) : g.F = ((r.dense ? (n[pr] || [])[Pr] : n[Vr]) || {}).F;
              } else g.f = "" + zt(D.formula, s, D.cell, H, N);
            }
            O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P(D.cell, g, r), o = D;
          }
          break;
        case 7:
        case 519:
          if (o)
            o.val = D, g = Yi(D, o.cell.ixfe, "s"), g.XF = _[g.ixfe], r.cellFormula && (g.f = "" + zt(o.formula, s, o.cell, H, N)), O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P(o.cell, g, r), o = null;
          else throw new Error("String record expects Formula");
          break;
        case 33:
        case 545:
          {
            v.push(D);
            var Nn = Fe(D[0].s);
            if (h = r.dense ? (n[D[0].s.r] || [])[D[0].s.c] : n[Nn], r.cellFormula && h) {
              if (!o || !Nn || !h) break;
              h.f = "" + zt(D[1], s, D[0], H, N), h.F = Ce(D[0]);
            }
          }
          break;
        case 1212:
          {
            if (!r.cellFormula) break;
            if (d) {
              if (!o) break;
              w[Fe(o.cell)] = D[0], h = r.dense ? (n[o.cell.r] || [])[o.cell.c] : n[Fe(o.cell)], (h || {}).f = "" + zt(D[0], s, u, H, N);
            }
          }
          break;
        case 253:
          g = Yi(c[D.isst].t, D.ixfe, "s"), c[D.isst].h && (g.h = c[D.isst].h), g.XF = _[g.ixfe], O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r);
          break;
        case 513:
          r.sheetStubs && (g = { ixfe: D.ixfe, XF: _[D.ixfe], t: "z" }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r));
          break;
        case 190:
          if (r.sheetStubs)
            for (var la = D.c; la <= D.C; ++la) {
              var nr = D.ixfe[la - D.c];
              g = { ixfe: nr, XF: _[nr], t: "z" }, O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: la, r: D.r }, g, r);
            }
          break;
        case 214:
        case 516:
        case 4:
          g = Yi(D.val, D.ixfe, "s"), g.XF = _[g.ixfe], O > 0 && (g.z = U[g.ixfe >> 8 & 63]), Lr(g, r, t.opts.Date1904), P({ c: D.c, r: D.r }, g, r);
          break;
        case 0:
        case 512:
          Ie === 1 && (s = D);
          break;
        case 252:
          c = D;
          break;
        case 1054:
          if (N.biff == 4) {
            U[O++] = D[1];
            for (var jr = 0; jr < O + 163 && be[jr] != D[1]; ++jr) ;
            jr >= 163 && ra(D[1], O + 163);
          } else ra(D[1], D[0]);
          break;
        case 30:
          {
            U[O++] = D;
            for (var ua = 0; ua < O + 163 && be[ua] != D; ++ua) ;
            ua >= 163 && ra(D, O + 163);
          }
          break;
        case 229:
          se = se.concat(D);
          break;
        case 93:
          z[D.cmo[0]] = N.lastobj = D;
          break;
        case 438:
          N.lastobj.TxO = D;
          break;
        case 127:
          N.lastobj.ImData = D;
          break;
        case 440:
          for (x = D[0].s.r; x <= D[0].e.r; ++x)
            for (p = D[0].s.c; p <= D[0].e.c; ++p)
              h = r.dense ? (n[x] || [])[p] : n[Fe({ c: p, r: x })], h && (h.l = D[1]);
          break;
        case 2048:
          for (x = D[0].s.r; x <= D[0].e.r; ++x)
            for (p = D[0].s.c; p <= D[0].e.c; ++p)
              h = r.dense ? (n[x] || [])[p] : n[Fe({ c: p, r: x })], h && h.l && (h.l.Tooltip = D[1]);
          break;
        case 28:
          {
            if (N.biff <= 5 && N.biff >= 2) break;
            h = r.dense ? (n[D[0].r] || [])[D[0].c] : n[Fe(D[0])];
            var On = z[D[2]];
            h || (r.dense ? (n[D[0].r] || (n[D[0].r] = []), h = n[D[0].r][D[0].c] = { t: "z" }) : h = n[Fe(D[0])] = { t: "z" }, s.e.r = Math.max(s.e.r, D[0].r), s.s.r = Math.min(s.s.r, D[0].r), s.e.c = Math.max(s.e.c, D[0].c), s.s.c = Math.min(s.s.c, D[0].c)), h.c || (h.c = []), m = { a: D[1], t: On.TxO.t }, h.c.push(m);
          }
          break;
        case 2173:
          Ux(_[D.ixfe], D.ext);
          break;
        case 125:
          {
            if (!N.cellStyles) break;
            for (; D.e >= D.s; )
              ee[D.e--] = { width: D.w / 256, level: D.level || 0, hidden: !!(D.flags & 1) }, Ue || (Ue = !0, j0(D.w / 256)), va(ee[D.e + 1]);
          }
          break;
        case 520:
          {
            var Yt = {};
            D.level != null && (re[D.r] = Yt, Yt.level = D.level), D.hidden && (re[D.r] = Yt, Yt.hidden = !0), D.hpt && (re[D.r] = Yt, Yt.hpt = D.hpt, Yt.hpx = _n(D.hpt));
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          n["!margins"] || Ma(n["!margins"] = {}), n["!margins"][{ 38: "left", 39: "right", 40: "top", 41: "bottom" }[le]] = D;
          break;
        case 161:
          n["!margins"] || Ma(n["!margins"] = {}), n["!margins"].header = D.header, n["!margins"].footer = D.footer;
          break;
        case 574:
          D.RTL && (E.Views[0].RTL = !0);
          break;
        case 146:
          S = D;
          break;
        case 2198:
          W = D;
          break;
        case 140:
          y = D;
          break;
        case 442:
          f ? R.CodeName = D || R.name : E.WBProps.CodeName = D || "ThisWorkbook";
          break;
      }
    } else
      ae || console.error("Missing Info for XLS Record 0x" + le.toString(16)), e.l += ie;
  }
  return t.SheetNames = dt(i).sort(function(Rr, Re) {
    return Number(Rr) - Number(Re);
  }).map(function(Rr) {
    return i[Rr].name;
  }), r.bookSheets || (t.Sheets = a), !t.SheetNames.length && l["!ref"] ? (t.SheetNames.push("Sheet1"), t.Sheets && (t.Sheets.Sheet1 = l)) : t.Preamble = l, t.Sheets && L.forEach(function(Rr, Re) {
    t.Sheets[t.SheetNames[Re]]["!autofilter"] = Rr;
  }), t.Strings = c, t.SSF = nt(be), N.enc && (t.Encryption = N.enc), W && (t.Themes = W), t.Metadata = {}, y !== void 0 && (t.Metadata.Country = y), H.names.length > 0 && (E.Names = H.names), t.Workbook = E, t;
}
var ri = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function qy(e, r, t) {
  var a = ye.find(e, "/!DocumentSummaryInformation");
  if (a && a.size > 0) try {
    var n = rc(a, s0, ri.DSI);
    for (var i in n) r[i] = n[i];
  } catch (f) {
    if (t.WTF) throw f;
  }
  var s = ye.find(e, "/!SummaryInformation");
  if (s && s.size > 0) try {
    var o = rc(s, o0, ri.SI);
    for (var c in o) r[c] == null && (r[c] = o[c]);
  } catch (f) {
    if (t.WTF) throw f;
  }
  r.HeadingPairs && r.TitlesOfParts && (Qf(r.HeadingPairs, r.TitlesOfParts, r, t), delete r.HeadingPairs, delete r.TitlesOfParts);
}
function e_(e, r) {
  var t = [], a = [], n = [], i = 0, s, o = Do(s0, "n"), c = Do(o0, "n");
  if (e.Props)
    for (s = dt(e.Props), i = 0; i < s.length; ++i) (Object.prototype.hasOwnProperty.call(o, s[i]) ? t : Object.prototype.hasOwnProperty.call(c, s[i]) ? a : n).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = dt(e.Custprops), i = 0; i < s.length; ++i) Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) || (Object.prototype.hasOwnProperty.call(o, s[i]) ? t : Object.prototype.hasOwnProperty.call(c, s[i]) ? a : n).push([s[i], e.Custprops[s[i]]]);
  var f = [];
  for (i = 0; i < n.length; ++i)
    il.indexOf(n[i][0]) > -1 || Zf.indexOf(n[i][0]) > -1 || n[i][1] != null && f.push(n[i]);
  a.length && ye.utils.cfb_add(r, "/SummaryInformation", ac(a, ri.SI, c, o0)), (t.length || f.length) && ye.utils.cfb_add(r, "/DocumentSummaryInformation", ac(t, ri.DSI, o, s0, f.length ? f : null, ri.UDI));
}
function eu(e, r) {
  r || (r = {}), eo(r), _0(), r.codepage && y0(r.codepage);
  var t, a;
  if (e.FullPaths) {
    if (ye.find(e, "/encryption")) throw new Error("File is password-protected");
    t = ye.find(e, "!CompObj"), a = ye.find(e, "/Workbook") || ye.find(e, "/Book");
  } else {
    switch (r.type) {
      case "base64":
        e = fr(ur(e));
        break;
      case "binary":
        e = fr(e);
        break;
      case "buffer":
        break;
      case "array":
        Array.isArray(e) || (e = Array.prototype.slice.call(e));
        break;
    }
    Nt(e, 0), a = { content: e };
  }
  var n, i;
  if (t && Ky(t), r.bookProps && !r.bookSheets) n = {};
  else {
    var s = Pe ? "buffer" : "array";
    if (a && a.content) n = Qy(a.content, r);
    else if ((i = ye.find(e, "PerfectOffice_MAIN")) && i.content) n = La.to_workbook(i.content, (r.type = s, r));
    else if ((i = ye.find(e, "NativeContent_MAIN")) && i.content) n = La.to_workbook(i.content, (r.type = s, r));
    else throw (i = ye.find(e, "MN0")) && i.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
    r.bookVBA && e.FullPaths && ye.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (n.vbaraw = dg(e));
  }
  var o = {};
  return e.FullPaths && qy(
    /*::((*/
    e,
    o,
    r
  ), n.Props = n.Custprops = o, r.bookFiles && (n.cfb = e), n;
}
function t_(e, r) {
  var t = r || {}, a = ye.utils.cfb_new({ root: "R" }), n = "/Workbook";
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
  return ye.utils.cfb_add(a, n, tu(e, t)), t.biff == 8 && (e.Props || e.Custprops) && e_(e, a), t.biff == 8 && e.vbaraw && pg(a, ye.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), a;
}
var vi = {
  /*::[*/
  0: {
    /* n:"BrtRowHdr", */
    f: Tw
  },
  /*::[*/
  1: {
    /* n:"BrtCellBlank", */
    f: Nw
  },
  /*::[*/
  2: {
    /* n:"BrtCellRk", */
    f: Qw
  },
  /*::[*/
  3: {
    /* n:"BrtCellError", */
    f: zw
  },
  /*::[*/
  4: {
    /* n:"BrtCellBool", */
    f: Lw
  },
  /*::[*/
  5: {
    /* n:"BrtCellReal", */
    f: Kw
  },
  /*::[*/
  6: {
    /* n:"BrtCellSt", */
    f: av
  },
  /*::[*/
  7: {
    /* n:"BrtCellIsst", */
    f: jw
  },
  /*::[*/
  8: {
    /* n:"BrtFmlaString", */
    f: lv
  },
  /*::[*/
  9: {
    /* n:"BrtFmlaNum", */
    f: fv
  },
  /*::[*/
  10: {
    /* n:"BrtFmlaBool", */
    f: ov
  },
  /*::[*/
  11: {
    /* n:"BrtFmlaError", */
    f: cv
  },
  /*::[*/
  12: {
    /* n:"BrtShortBlank", */
    f: Pw
  },
  /*::[*/
  13: {
    /* n:"BrtShortRk", */
    f: ev
  },
  /*::[*/
  14: {
    /* n:"BrtShortError", */
    f: Hw
  },
  /*::[*/
  15: {
    /* n:"BrtShortBool", */
    f: Uw
  },
  /*::[*/
  16: {
    /* n:"BrtShortReal", */
    f: Gl
  },
  /*::[*/
  17: {
    /* n:"BrtShortSt", */
    f: iv
  },
  /*::[*/
  18: {
    /* n:"BrtShortIsst", */
    f: Xw
  },
  /*::[*/
  19: {
    /* n:"BrtSSTItem", */
    f: P0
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
    f: iy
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
    f: ax
  },
  /*::[*/
  44: {
    /* n:"BrtFmt", */
    f: tx
  },
  /*::[*/
  45: {
    /* n:"BrtFill", */
    f: sx
  },
  /*::[*/
  46: {
    /* n:"BrtBorder", */
    f: cx
  },
  /*::[*/
  47: {
    /* n:"BrtXF", */
    f: ox
  },
  /*::[*/
  48: {
    /* n:"BrtStyle" */
  },
  /*::[*/
  49: {
    /* n:"BrtCellMeta", */
    f: Ad
  },
  /*::[*/
  50: {
    /* n:"BrtValueMeta" */
  },
  /*::[*/
  51: {
    /* n:"BrtMdb" */
    f: Wx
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
    f: xl
  },
  /*::[*/
  62: {
    /* n:"BrtCellRString", */
    f: rv
  },
  /*::[*/
  63: {
    /* n:"BrtCalcChainItem$", */
    f: Zx
  },
  /*::[*/
  64: {
    /* n:"BrtDVal", */
    f: bv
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
    f: Gt,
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
    f: Cw
  },
  /*::[*/
  148: {
    /* n:"BrtWsDim", */
    f: Aw,
    p: 16
  },
  /*::[*/
  151: {
    /* n:"BrtPane", */
    f: xv
  },
  /*::[*/
  152: {
    /* n:"BrtSel" */
  },
  /*::[*/
  153: {
    /* n:"BrtWbProp", */
    f: ry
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
    f: ey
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
    f: wm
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
    f: Qa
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
    f: uv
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
    f: $x
  },
  /*::[*/
  336: {
    /* n:"BrtEndEsmdtinfo", */
    T: -1
  },
  /*::[*/
  337: {
    /* n:"BrtBeginEsmdb", */
    f: jx,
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
    f: i0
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
    f: ml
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
    f: gv
  },
  /*::[*/
  427: {
    /* n:"BrtShrFmla", */
    f: wv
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
    f: yv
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
    f: Bw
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
    f: pv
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
    f: i0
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
    f: cg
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
    f: sg
  },
  /*::[*/
  636: {
    /* n:"BrtEndComment", */
    T: -1
  },
  /*::[*/
  637: {
    /* n:"BrtCommentText", */
    f: Dd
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
    f: Hv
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
    f: Fv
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
}, d0 = {
  /* [MS-XLS] 2.3 Record Enumeration 2021-08-17 */
  /*::[*/
  6: {
    /* n:"Formula", */
    f: zs
  },
  /*::[*/
  10: {
    /* n:"EOF", */
    f: ha
  },
  /*::[*/
  12: {
    /* n:"CalcCount", */
    f: Et
  },
  //
  /*::[*/
  13: {
    /* n:"CalcMode", */
    f: Et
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
    f: Vt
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
    f: Et
  },
  /*::[*/
  20: {
    /* n:"Header", */
    f: fc
  },
  /*::[*/
  21: {
    /* n:"Footer", */
    f: fc
  },
  /*::[*/
  23: {
    /* n:"ExternSheet", */
    f: ml
  },
  /*::[*/
  24: {
    /* n:"Lbl", */
    f: uc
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
    f: Fp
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
    f: lc
  },
  /*::[*/
  38: {
    /* n:"LeftMargin", */
    f: Vt
  },
  // *
  /*::[*/
  39: {
    /* n:"RightMargin", */
    f: Vt
  },
  // *
  /*::[*/
  40: {
    /* n:"TopMargin", */
    f: Vt
  },
  // *
  /*::[*/
  41: {
    /* n:"BottomMargin", */
    f: Vt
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
    f: Um
  },
  /*::[*/
  49: {
    /* n:"Font", */
    f: ep
  },
  /*::[*/
  51: {
    /* n:"PrintSize", */
    f: Et
  },
  /*::[*/
  60: {
    /* n:"Continue", */
  },
  /*::[*/
  61: {
    /* n:"Window1", */
    f: K1
  },
  /*::[*/
  64: {
    /* n:"Backup", */
    f: xt
  },
  /*::[*/
  65: {
    /* n:"Pane", */
    f: q1
  },
  /*::[*/
  66: {
    /* n:"CodePage", */
    f: Et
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
    f: Et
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
    f: M1
  },
  /*::[*/
  93: {
    /* n:"Obj", */
    f: Bp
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
    f: xl
  },
  /*::[*/
  128: {
    /* n:"Guts", */
    f: mp
  },
  /*::[*/
  129: {
    /* n:"WsBool", */
    f: $1
  },
  /*::[*/
  130: {
    /* n:"GridSet", */
    f: Et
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
    f: z1
  },
  /*::[*/
  134: {
    /* n:"WriteProtect", */
  },
  /*::[*/
  140: {
    /* n:"Country", */
    f: Mp
  },
  /*::[*/
  141: {
    /* n:"HideObj", */
    f: Et
  },
  /*::[*/
  144: {
    /* n:"Sort", */
  },
  /*::[*/
  146: {
    /* n:"Palette", */
    f: zp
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
    f: Et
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
    f: Yp
  },
  /*::[*/
  161: {
    /* n:"Setup", */
    f: Vp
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
    f: up
  },
  /*::[*/
  190: {
    /* n:"MulBlank", */
    f: hp
  },
  /*::[*/
  193: {
    /* n:"Mms", */
    f: ha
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
    f: Et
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
    f: pp
  },
  /*::[*/
  225: {
    /* n:"InterfaceHdr", */
    f: L1
  },
  /*::[*/
  226: {
    /* n:"InterfaceEnd", */
    f: ha
  },
  /*::[*/
  227: {
    /* n:"SXVS", */
  },
  /*::[*/
  229: {
    /* n:"MergeCells", */
    f: Ap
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
    f: H1
  },
  /*::[*/
  253: {
    /* n:"LabelSst", */
    f: rp
  },
  /*::[*/
  255: {
    /* n:"ExtSST", */
    f: j1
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
    f: sl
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
    f: ha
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
    f: yp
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
    f: Np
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
    f: Op
  },
  /*::[*/
  441: {
    /* n:"Lel", */
  },
  /*::[*/
  442: {
    /* n:"CodeName", */
    f: Fi
  },
  /*::[*/
  443: {
    /* n:"SXFDBType", */
  },
  /*::[*/
  444: {
    /* n:"Prot4RevPass", */
    f: Et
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
    f: ha
  },
  /*::[*/
  449: {
    /* n:"RecalcId", */
    f: Y1,
    r: 2
  },
  /*::[*/
  450: {
    /* n:"EntExU2", */
    f: ha
  },
  /*::[*/
  512: {
    /* n:"Dimensions", */
    f: sc
  },
  /*::[*/
  513: {
    /* n:"Blank", */
    f: Xp
  },
  /*::[*/
  515: {
    /* n:"Number", */
    f: wp
  },
  /*::[*/
  516: {
    /* n:"Label", */
    f: np
  },
  /*::[*/
  517: {
    /* n:"BoolErr", */
    f: cc
  },
  /*::[*/
  519: {
    /* n:"String", */
    f: Kp
  },
  /*::[*/
  520: {
    /* n:"Row", */
    f: G1
  },
  /*::[*/
  523: {
    /* n:"Index", */
  },
  /*::[*/
  545: {
    /* n:"Array", */
    f: hc
  },
  /*::[*/
  549: {
    /* n:"DefaultRowHeight", */
    f: ic
  },
  /*::[*/
  566: {
    /* n:"Table", */
  },
  /*::[*/
  574: {
    /* n:"Window2", */
    f: Z1
  },
  /*::[*/
  638: {
    /* n:"RK", */
    f: lp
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
    f: sp
  },
  /*::[*/
  1084: {
    /* n:"ContinueBigName", */
  },
  /*::[*/
  1212: {
    /* n:"ShrFmla", */
    f: Ep
  },
  /*::[*/
  2048: {
    /* n:"HLinkTooltip", */
    f: Rp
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
    f: ji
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
    f: ha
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
    f: Wp,
    r: 12
  },
  /*::[*/
  2173: {
    /* n:"XFExt", */
    f: Mx,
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
    f: Sp,
    r: 12
  },
  /*::[*/
  2197: {
    /* n:"SortData", */
  },
  /*::[*/
  2198: {
    /* n:"Theme", */
    f: Dx,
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
    f: Tp,
    r: 12
  },
  /*::[*/
  2203: {
    /* n:"CompressPictures", */
    f: ha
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
    f: X1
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
    f: Et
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
    f: jp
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
    f: $p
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
    f: sc
  },
  /*::[*/
  1: {
    /* n:"BIFF2BLANK", */
  },
  /*::[*/
  2: {
    /* n:"BIFF2INT", */
    f: em
  },
  /*::[*/
  3: {
    /* n:"BIFF2NUM", */
    f: Qp
  },
  /*::[*/
  4: {
    /* n:"BIFF2STR", */
    f: Zp
  },
  /*::[*/
  5: {
    /* n:"BoolErr", */
    f: cc
  },
  /*::[*/
  7: {
    /* n:"String", */
    f: rm
  },
  /*::[*/
  8: {
    /* n:"BIFF2ROW", */
  },
  /*::[*/
  9: {
    /* n:"BOF", */
    f: ji
  },
  /*::[*/
  11: {
    /* n:"Index", */
  },
  /*::[*/
  22: {
    /* n:"ExternCount", */
    f: Et
  },
  /*::[*/
  30: {
    /* n:"BIFF2FORMAT", */
    f: cp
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
    f: hc
  },
  /*::[*/
  36: {
    /* n:"COLWIDTH", */
  },
  /*::[*/
  37: {
    /* n:"DefaultRowHeight", */
    f: ic
  },
  // 0x2c ??
  // 0x2d ??
  // 0x2e ??
  // 0x30 FONTCOUNT: number of fonts
  /*::[*/
  50: {
    /* n:"BIFF2FONTXTRA", */
    f: am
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
    f: Et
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
    f: Jp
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
    f: nm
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
    f: zs
  },
  /*::[*/
  521: {
    /* n:"BOF", */
    f: ji
  },
  /*::[*/
  536: {
    /* n:"Lbl", */
    f: uc
  },
  /*::[*/
  547: {
    /* n:"ExternName", */
    f: lc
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
    f: zs
  },
  /*::[*/
  1033: {
    /* n:"BOF", */
    f: ji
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
function he(e, r, t, a) {
  var n = r;
  if (!isNaN(n)) {
    var i = a || (t || []).length || 0, s = e.next(4);
    s.write_shift(2, n), s.write_shift(2, i), /*:: len != null &&*/
    i > 0 && D0(t) && e.push(t);
  }
}
function r_(e, r, t, a) {
  var n = (t || []).length || 0;
  if (n <= 8224) return he(e, r, t, n);
  var i = r;
  if (!isNaN(i)) {
    for (var s = t.parts || [], o = 0, c = 0, f = 0; f + (s[o] || 8224) <= 8224; )
      f += s[o] || 8224, o++;
    var l = e.next(4);
    for (l.write_shift(2, i), l.write_shift(2, f), e.push(t.slice(c, c + f)), c += f; c < n; ) {
      for (l = e.next(4), l.write_shift(2, 60), f = 0; f + (s[o] || 8224) <= 8224; )
        f += s[o] || 8224, o++;
      l.write_shift(2, f), e.push(t.slice(c, c + f)), c += f;
    }
  }
}
function Ci(e, r, t) {
  return e || (e = Z(7)), e.write_shift(2, r), e.write_shift(2, t), e.write_shift(2, 0), e.write_shift(1, 0), e;
}
function a_(e, r, t, a) {
  var n = Z(9);
  return Ci(n, e, r), ol(t, a || "b", n), n;
}
function n_(e, r, t) {
  var a = Z(8 + 2 * t.length);
  return Ci(a, e, r), a.write_shift(1, t.length), a.write_shift(t.length, t, "sbcs"), a.l < a.length ? a.slice(0, a.l) : a;
}
function i_(e, r, t, a) {
  if (r.v != null) switch (r.t) {
    case "d":
    case "n":
      var n = r.t == "d" ? Ft(at(r.v)) : r.v;
      n == (n | 0) && n >= 0 && n < 65536 ? he(e, 2, tm(t, a, n)) : he(e, 3, qp(t, a, n));
      return;
    case "b":
    case "e":
      he(e, 5, a_(t, a, r.v, r.t));
      return;
    case "s":
    case "str":
      he(e, 4, n_(t, a, (r.v || "").slice(0, 255)));
      return;
  }
  he(e, 1, Ci(null, t, a));
}
function s_(e, r, t, a) {
  var n = Array.isArray(r), i = je(r["!ref"] || "A1"), s, o = "", c = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (a.WTF) throw new Error("Range " + (r["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    i.e.c = Math.min(i.e.c, 255), i.e.r = Math.min(i.e.c, 16383), s = Ce(i);
  }
  for (var f = i.s.r; f <= i.e.r; ++f) {
    o = vt(f);
    for (var l = i.s.c; l <= i.e.c; ++l) {
      f === i.s.r && (c[l] = ft(l)), s = c[l] + o;
      var u = n ? (r[f] || [])[l] : r[s];
      u && i_(e, u, f, l);
    }
  }
}
function o_(e, r) {
  for (var t = r || {}, a = rr(), n = 0, i = 0; i < e.SheetNames.length; ++i) e.SheetNames[i] == t.sheet && (n = i);
  if (n == 0 && t.sheet && e.SheetNames[0] != t.sheet) throw new Error("Sheet not found: " + t.sheet);
  return he(a, t.biff == 4 ? 1033 : t.biff == 3 ? 521 : 9, W0(e, 16, t)), s_(a, e.Sheets[e.SheetNames[n]], n, t), he(a, 10), a.end();
}
function c_(e, r, t) {
  he(e, 49, tp({
    sz: 12,
    name: "Arial"
  }, t));
}
function f_(e, r, t) {
  r && [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(a) {
    for (var n = a[0]; n <= a[1]; ++n) r[n] != null && he(e, 1054, op(n, r[n], t));
  });
}
function l_(e, r) {
  var t = Z(19);
  t.write_shift(4, 2151), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 1), t.write_shift(4, 0), he(e, 2151, t), t = Z(39), t.write_shift(4, 2152), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(2, 3), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(2, 1), t.write_shift(4, 4), t.write_shift(2, 0), hl(je(r["!ref"] || "A1"), t), t.write_shift(4, 4), he(e, 2152, t);
}
function u_(e, r) {
  for (var t = 0; t < 16; ++t) he(e, 224, oc({ numFmtId: 0, style: !0 }, 0, r));
  r.cellXfs.forEach(function(a) {
    he(e, 224, oc(a, 0, r));
  });
}
function h_(e, r) {
  for (var t = 0; t < r["!links"].length; ++t) {
    var a = r["!links"][t];
    he(e, 440, Pp(a)), a[1].Tooltip && he(e, 2048, Lp(a));
  }
  delete r["!links"];
}
function d_(e, r) {
  if (r) {
    var t = 0;
    r.forEach(function(a, n) {
      ++t <= 256 && a && he(e, 125, Hp(Fs(n, a), n));
    });
  }
}
function p_(e, r, t, a, n) {
  var i = 16 + ba(n.cellXfs, r, n);
  if (r.v == null && !r.bf) {
    he(e, 513, ja(t, a, i));
    return;
  }
  if (r.bf) he(e, 6, $2(r, t, a, n, i));
  else switch (r.t) {
    case "d":
    case "n":
      var s = r.t == "d" ? Ft(at(r.v)) : r.v;
      he(e, 515, vp(t, a, s, i));
      break;
    case "b":
    case "e":
      he(e, 517, gp(t, a, r.v, i, n, r.t));
      break;
    case "s":
    case "str":
      if (n.bookSST) {
        var o = J0(n.Strings, r.v, n.revStrings);
        he(e, 253, ap(t, a, o, i));
      } else he(e, 516, ip(t, a, (r.v || "").slice(0, 255), i, n));
      break;
    default:
      he(e, 513, ja(t, a, i));
  }
}
function m_(e, r, t) {
  var a = rr(), n = t.SheetNames[e], i = t.Sheets[n] || {}, s = (t || {}).Workbook || {}, o = (s.Sheets || [])[e] || {}, c = Array.isArray(i), f = r.biff == 8, l, u = "", d = [], h = je(i["!ref"] || "A1"), m = f ? 65536 : 16384;
  if (h.e.c > 255 || h.e.r >= m) {
    if (r.WTF) throw new Error("Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    h.e.c = Math.min(h.e.c, 255), h.e.r = Math.min(h.e.c, m - 1);
  }
  he(a, 2057, W0(t, 16, r)), he(a, 13, Sr(1)), he(a, 12, Sr(100)), he(a, 15, Zt(!0)), he(a, 17, Zt(!1)), he(a, 16, Ha(1e-3)), he(a, 95, Zt(!0)), he(a, 42, Zt(!1)), he(a, 43, Zt(!1)), he(a, 130, Sr(1)), he(a, 128, xp()), he(a, 131, Zt(!1)), he(a, 132, Zt(!1)), f && d_(a, i["!cols"]), he(a, 512, fp(h, r)), f && (i["!links"] = []);
  for (var p = h.s.r; p <= h.e.r; ++p) {
    u = vt(p);
    for (var x = h.s.c; x <= h.e.c; ++x) {
      p === h.s.r && (d[x] = ft(x)), l = d[x] + u;
      var w = c ? (i[p] || [])[x] : i[l];
      w && (p_(a, w, p, x, r), f && w.l && i["!links"].push([l, w.l]));
    }
  }
  var v = o.CodeName || o.name || n;
  return f && he(a, 574, Q1((s.Views || [])[0])), f && (i["!merges"] || []).length && he(a, 229, Ip(i["!merges"])), f && h_(a, i), he(a, 442, cl(v)), f && l_(a, i), he(
    a,
    10
    /* EOF */
  ), a.end();
}
function x_(e, r, t) {
  var a = rr(), n = (e || {}).Workbook || {}, i = n.Sheets || [], s = (
    /*::((*/
    n.WBProps || {
      /*::CodeName:"ThisWorkbook"*/
    }
  ), o = t.biff == 8, c = t.biff == 5;
  if (he(a, 2057, W0(e, 5, t)), t.bookType == "xla" && he(
    a,
    135
    /* Addin */
  ), he(a, 225, o ? Sr(1200) : null), he(a, 193, g1(2)), c && he(
    a,
    191
    /* ToolbarHdr */
  ), c && he(
    a,
    192
    /* ToolbarEnd */
  ), he(
    a,
    226
    /* InterfaceEnd */
  ), he(a, 92, U1("SheetJS", t)), he(a, 66, Sr(o ? 1200 : 1252)), o && he(a, 353, Sr(0)), o && he(
    a,
    448
    /* Excel9File */
  ), he(a, 317, Gp(e.SheetNames.length)), o && e.vbaraw && he(
    a,
    211
    /* ObProj */
  ), o && e.vbaraw) {
    var f = s.CodeName || "ThisWorkbook";
    he(a, 442, cl(f));
  }
  he(a, 156, Sr(17)), he(a, 25, Zt(!1)), he(a, 18, Zt(!1)), he(a, 19, Sr(0)), o && he(a, 431, Zt(!1)), o && he(a, 444, Sr(0)), he(a, 61, J1()), he(a, 64, Zt(!1)), he(a, 141, Sr(0)), he(a, 34, Zt(Yv(e) == "true")), he(a, 14, Zt(!0)), o && he(a, 439, Zt(!1)), he(a, 218, Sr(0)), c_(a, e, t), f_(a, e.SSF, t), u_(a, t), o && he(a, 352, Zt(!1));
  var l = a.end(), u = rr();
  o && he(u, 140, Up()), o && t.Strings && r_(u, 252, V1(t.Strings)), he(
    u,
    10
    /* EOF */
  );
  var d = u.end(), h = rr(), m = 0, p = 0;
  for (p = 0; p < e.SheetNames.length; ++p) m += (o ? 12 : 11) + (o ? 2 : 1) * e.SheetNames[p].length;
  var x = l.length + m + d.length;
  for (p = 0; p < e.SheetNames.length; ++p) {
    var w = i[p] || {};
    he(h, 133, W1({ pos: x, hs: w.Hidden || 0, dt: 0, name: e.SheetNames[p] }, t)), x += r[p].length;
  }
  var v = h.end();
  if (m != v.length) throw new Error("BS8 " + m + " != " + v.length);
  var g = [];
  return l.length && g.push(l), v.length && g.push(v), d.length && g.push(d), It(g);
}
function g_(e, r) {
  var t = r || {}, a = [];
  e && !e.SSF && (e.SSF = nt(be)), e && e.SSF && (Tn(), ys(e.SSF), t.revssf = ks(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, to(t), t.cellXfs = [], ba(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {});
  for (var n = 0; n < e.SheetNames.length; ++n) a[a.length] = m_(n, t, e);
  return a.unshift(x_(e, a, t)), It(a);
}
function tu(e, r) {
  for (var t = 0; t <= e.SheetNames.length; ++t) {
    var a = e.Sheets[e.SheetNames[t]];
    if (!(!a || !a["!ref"])) {
      var n = ar(a["!ref"]);
      n.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[t] + "' extends beyond column IV (255).  Data may be lost.");
    }
  }
  var i = r || {};
  switch (i.biff || 2) {
    case 8:
    case 5:
      return g_(e, r);
    case 4:
    case 3:
    case 2:
      return o_(e, r);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function kc(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var n = e.match(/<table/i);
  if (!n) throw new Error("Invalid HTML: could not find <table>");
  var i = e.match(/<\/table/i), s = n.index, o = i && i.index || e.length, c = td(e.slice(s, o), /(:?<tr[^>]*>)/i, "<tr>"), f = -1, l = 0, u = 0, d = 0, h = { s: { r: 1e7, c: 1e7 }, e: { r: 0, c: 0 } }, m = [];
  for (s = 0; s < c.length; ++s) {
    var p = c[s].trim(), x = p.slice(0, 3).toLowerCase();
    if (x == "<tr") {
      if (++f, t.sheetRows && t.sheetRows <= f) {
        --f;
        break;
      }
      l = 0;
      continue;
    }
    if (!(x != "<td" && x != "<th")) {
      var w = p.split(/<\/t[dh]>/i);
      for (o = 0; o < w.length; ++o) {
        var v = w[o].trim();
        if (v.match(/<t[dh]/i)) {
          for (var g = v, y = 0; g.charAt(0) == "<" && (y = g.indexOf(">")) > -1; ) g = g.slice(y + 1);
          for (var _ = 0; _ < m.length; ++_) {
            var S = m[_];
            S.s.c == l && S.s.r < f && f <= S.e.r && (l = S.e.c + 1, _ = -1);
          }
          var E = Ae(v.slice(0, v.indexOf(">")));
          d = E.colspan ? +E.colspan : 1, ((u = +E.rowspan) > 1 || d > 1) && m.push({ s: { r: f, c: l }, e: { r: f + (u || 1) - 1, c: l + d - 1 } });
          var R = E.t || E["data-t"] || "";
          if (!g.length) {
            l += d;
            continue;
          }
          if (g = Tf(g), h.s.r > f && (h.s.r = f), h.e.r < f && (h.e.r = f), h.s.c > l && (h.s.c = l), h.e.c < l && (h.e.c = l), !g.length) {
            l += d;
            continue;
          }
          var F = { t: "s", v: g };
          t.raw || !g.trim().length || R == "s" || (g === "TRUE" ? F = { t: "b", v: !0 } : g === "FALSE" ? F = { t: "b", v: !1 } : isNaN(Nr(g)) ? isNaN(vn(g).getDate()) || (F = { t: "d", v: at(g) }, t.cellDates || (F = { t: "n", v: Ft(F.v) }), F.z = t.dateNF || be[14]) : F = { t: "n", v: Nr(g) }), t.dense ? (a[f] || (a[f] = []), a[f][l] = F) : a[Fe({ r: f, c: l })] = F, l += d;
        }
      }
    }
  }
  return a["!ref"] = Ce(h), m.length && (a["!merges"] = m), a;
}
function w_(e, r, t, a) {
  for (var n = e["!merges"] || [], i = [], s = r.s.c; s <= r.e.c; ++s) {
    for (var o = 0, c = 0, f = 0; f < n.length; ++f)
      if (!(n[f].s.r > t || n[f].s.c > s) && !(n[f].e.r < t || n[f].e.c < s)) {
        if (n[f].s.r < t || n[f].s.c < s) {
          o = -1;
          break;
        }
        o = n[f].e.r - n[f].s.r + 1, c = n[f].e.c - n[f].s.c + 1;
        break;
      }
    if (!(o < 0)) {
      var l = Fe({ r: t, c: s }), u = a.dense ? (e[t] || [])[s] : e[l], d = u && u.v != null && (u.h || I0(u.w || (ia(u), u.w) || "")) || "", h = {};
      o > 1 && (h.rowspan = o), c > 1 && (h.colspan = c), a.editable ? d = '<span contenteditable="true">' + d + "</span>" : u && (h["data-t"] = u && u.t || "z", u.v != null && (h["data-v"] = u.v), u.z != null && (h["data-z"] = u.z), u.l && (u.l.Target || "#").charAt(0) != "#" && (d = '<a href="' + u.l.Target + '">' + d + "</a>")), h.id = (a.id || "sjs") + "-" + l, i.push(ue("td", d, h));
    }
  }
  var m = "<tr>";
  return m + i.join("") + "</tr>";
}
var v_ = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', y_ = "</body></html>";
function __(e, r) {
  var t = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!t || t.length == 0) throw new Error("Invalid HTML: could not find <table>");
  if (t.length == 1) return Ta(kc(t[0], r), r);
  var a = no();
  return t.forEach(function(n, i) {
    io(a, kc(n, r), "Sheet" + (i + 1));
  }), a;
}
function k_(e, r, t) {
  var a = [];
  return a.join("") + "<table" + (t && t.id ? ' id="' + t.id + '"' : "") + ">";
}
function ru(e, r) {
  var t = r || {}, a = t.header != null ? t.header : v_, n = t.footer != null ? t.footer : y_, i = [a], s = ar(e["!ref"]);
  t.dense = Array.isArray(e), i.push(k_(e, s, t));
  for (var o = s.s.r; o <= s.e.r; ++o) i.push(w_(e, s, o, t));
  return i.push("</table>" + n), i.join("");
}
function au(e, r, t) {
  var a = t || {}, n = 0, i = 0;
  if (a.origin != null)
    if (typeof a.origin == "number") n = a.origin;
    else {
      var s = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      n = s.r, i = s.c;
    }
  var o = r.getElementsByTagName("tr"), c = Math.min(a.sheetRows || 1e7, o.length), f = { s: { r: 0, c: 0 }, e: { r: n, c: i } };
  if (e["!ref"]) {
    var l = ar(e["!ref"]);
    f.s.r = Math.min(f.s.r, l.s.r), f.s.c = Math.min(f.s.c, l.s.c), f.e.r = Math.max(f.e.r, l.e.r), f.e.c = Math.max(f.e.c, l.e.c), n == -1 && (f.e.r = n = l.e.r + 1);
  }
  var u = [], d = 0, h = e["!rows"] || (e["!rows"] = []), m = 0, p = 0, x = 0, w = 0, v = 0, g = 0;
  for (e["!cols"] || (e["!cols"] = []); m < o.length && p < c; ++m) {
    var y = o[m];
    if (Sc(y)) {
      if (a.display) continue;
      h[p] = { hidden: !0 };
    }
    var _ = y.children;
    for (x = w = 0; x < _.length; ++x) {
      var S = _[x];
      if (!(a.display && Sc(S))) {
        var E = S.hasAttribute("data-v") ? S.getAttribute("data-v") : S.hasAttribute("v") ? S.getAttribute("v") : Tf(S.innerHTML), R = S.getAttribute("data-z") || S.getAttribute("z");
        for (d = 0; d < u.length; ++d) {
          var F = u[d];
          F.s.c == w + i && F.s.r < p + n && p + n <= F.e.r && (w = F.e.c + 1 - i, d = -1);
        }
        g = +S.getAttribute("colspan") || 1, ((v = +S.getAttribute("rowspan") || 1) > 1 || g > 1) && u.push({ s: { r: p + n, c: w + i }, e: { r: p + n + (v || 1) - 1, c: w + i + (g || 1) - 1 } });
        var A = { t: "s", v: E }, P = S.getAttribute("data-t") || S.getAttribute("t") || "";
        E != null && (E.length == 0 ? A.t = P || "z" : a.raw || E.trim().length == 0 || P == "s" || (E === "TRUE" ? A = { t: "b", v: !0 } : E === "FALSE" ? A = { t: "b", v: !1 } : isNaN(Nr(E)) ? isNaN(vn(E).getDate()) || (A = { t: "d", v: at(E) }, a.cellDates || (A = { t: "n", v: Ft(A.v) }), A.z = a.dateNF || be[14]) : A = { t: "n", v: Nr(E) })), A.z === void 0 && R != null && (A.z = R);
        var N = "", W = S.getElementsByTagName("A");
        if (W && W.length) for (var se = 0; se < W.length && !(W[se].hasAttribute("href") && (N = W[se].getAttribute("href"), N.charAt(0) != "#")); ++se) ;
        N && N.charAt(0) != "#" && (A.l = { Target: N }), a.dense ? (e[p + n] || (e[p + n] = []), e[p + n][w + i] = A) : e[Fe({ c: w + i, r: p + n })] = A, f.e.c < w + i && (f.e.c = w + i), w += g;
      }
    }
    ++p;
  }
  return u.length && (e["!merges"] = (e["!merges"] || []).concat(u)), f.e.r = Math.max(f.e.r, p - 1 + n), e["!ref"] = Ce(f), p >= c && (e["!fullref"] = Ce((f.e.r = o.length - m + p - 1 + n, f))), e;
}
function nu(e, r) {
  var t = r || {}, a = t.dense ? [] : {};
  return au(a, e, r);
}
function S_(e, r) {
  return Ta(nu(e, r), r);
}
function Sc(e) {
  var r = "", t = E_(e);
  return t && (r = t(e).getPropertyValue("display")), r || (r = e.style && e.style.display), r === "none";
}
function E_(e) {
  return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function T_(e) {
  var r = e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(a, n) {
    return Array(parseInt(n, 10) + 1).join(" ");
  }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), t = Ve(r.replace(/<[^>]*>/g, ""));
  return [t];
}
var Ec = {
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
function iu(e, r) {
  var t = r || {}, a = B0(e), n = [], i, s, o = { name: "" }, c = "", f = 0, l, u, d = {}, h = [], m = t.dense ? [] : {}, p, x, w = { value: "" }, v = "", g = 0, y = [], _ = -1, S = -1, E = { s: { r: 1e6, c: 1e7 }, e: { r: 0, c: 0 } }, R = 0, F = {}, A = [], P = {}, N = 0, W = 0, se = [], z = 1, ee = 1, re = [], Ue = { Names: [] }, H = {}, Se = ["", ""], Ie = [], O = {}, U = "", L = 0, M = !1, q = !1, fe = 0;
  for (di.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); p = di.exec(a); ) switch (p[3] = p[3].replace(/_.*$/, "")) {
    case "table":
    case "工作表":
      p[1] === "/" ? (E.e.c >= E.s.c && E.e.r >= E.s.r ? m["!ref"] = Ce(E) : m["!ref"] = "A1:A1", t.sheetRows > 0 && t.sheetRows <= E.e.r && (m["!fullref"] = m["!ref"], E.e.r = t.sheetRows - 1, m["!ref"] = Ce(E)), A.length && (m["!merges"] = A), se.length && (m["!rows"] = se), l.name = l.名称 || l.name, typeof JSON < "u" && JSON.stringify(l), h.push(l.name), d[l.name] = m, q = !1) : p[0].charAt(p[0].length - 2) !== "/" && (l = Ae(p[0], !1), _ = S = -1, E.s.r = E.s.c = 1e7, E.e.r = E.e.c = 0, m = t.dense ? [] : {}, A = [], se = [], q = !0);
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
      if (u = Ae(p[0], !1), u.行号 ? _ = u.行号 - 1 : _ == -1 && (_ = 0), z = +u["number-rows-repeated"] || 1, z < 10) for (fe = 0; fe < z; ++fe) R > 0 && (se[_ + fe] = { level: R });
      S = -1;
      break;
    case "covered-table-cell":
      p[1] !== "/" && ++S, t.sheetStubs && (t.dense ? (m[_] || (m[_] = []), m[_][S] = { t: "z" }) : m[Fe({ r: _, c: S })] = { t: "z" }), v = "", y = [];
      break;
    case "table-cell":
    case "数据":
      if (p[0].charAt(p[0].length - 2) === "/")
        ++S, w = Ae(p[0], !1), ee = parseInt(w["number-columns-repeated"] || "1", 10), x = {
          t: "z",
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, w.formula && t.cellFormula != !1 && (x.f = vc(Ve(w.formula))), (w.数据类型 || w["value-type"]) == "string" && (x.t = "s", x.v = Ve(w["string-value"] || ""), t.dense ? (m[_] || (m[_] = []), m[_][S] = x) : m[Fe({ r: _, c: S })] = x), S += ee - 1;
      else if (p[1] !== "/") {
        ++S, v = "", g = 0, y = [], ee = 1;
        var le = z ? _ + z - 1 : _;
        if (S > E.e.c && (E.e.c = S), S < E.s.c && (E.s.c = S), _ < E.s.r && (E.s.r = _), le > E.e.r && (E.e.r = le), w = Ae(p[0], !1), Ie = [], O = {}, x = {
          t: w.数据类型 || w["value-type"],
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, t.cellFormula)
          if (w.formula && (w.formula = Ve(w.formula)), w["number-matrix-columns-spanned"] && w["number-matrix-rows-spanned"] && (N = parseInt(w["number-matrix-rows-spanned"], 10) || 0, W = parseInt(w["number-matrix-columns-spanned"], 10) || 0, P = { s: { r: _, c: S }, e: { r: _ + N - 1, c: S + W - 1 } }, x.F = Ce(P), re.push([P, x.F])), w.formula) x.f = vc(w.formula);
          else for (fe = 0; fe < re.length; ++fe)
            _ >= re[fe][0].s.r && _ <= re[fe][0].e.r && S >= re[fe][0].s.c && S <= re[fe][0].e.c && (x.F = re[fe][1]);
        switch ((w["number-columns-spanned"] || w["number-rows-spanned"]) && (N = parseInt(w["number-rows-spanned"], 10) || 0, W = parseInt(w["number-columns-spanned"], 10) || 0, P = { s: { r: _, c: S }, e: { r: _ + N - 1, c: S + W - 1 } }, A.push(P)), w["number-columns-repeated"] && (ee = parseInt(w["number-columns-repeated"], 10)), x.t) {
          case "boolean":
            x.t = "b", x.v = rt(w["boolean-value"]);
            break;
          case "float":
            x.t = "n", x.v = parseFloat(w.value);
            break;
          case "percentage":
            x.t = "n", x.v = parseFloat(w.value);
            break;
          case "currency":
            x.t = "n", x.v = parseFloat(w.value);
            break;
          case "date":
            x.t = "d", x.v = at(w["date-value"]), t.cellDates || (x.t = "n", x.v = Ft(x.v)), x.z = "m/d/yy";
            break;
          case "time":
            x.t = "n", x.v = Qh(w["time-value"]) / 86400, t.cellDates && (x.t = "d", x.v = Ss(x.v)), x.z = "HH:MM:SS";
            break;
          case "number":
            x.t = "n", x.v = parseFloat(w.数据数值);
            break;
          default:
            if (x.t === "string" || x.t === "text" || !x.t)
              x.t = "s", w["string-value"] != null && (v = Ve(w["string-value"]), y = []);
            else throw new Error("Unsupported value type " + x.t);
        }
      } else {
        if (M = !1, x.t === "s" && (x.v = v || "", y.length && (x.R = y), M = g == 0), H.Target && (x.l = H), Ie.length > 0 && (x.c = Ie, Ie = []), v && t.cellText !== !1 && (x.w = v), M && (x.t = "z", delete x.v), (!M || t.sheetStubs) && !(t.sheetRows && t.sheetRows <= _))
          for (var ie = 0; ie < z; ++ie) {
            if (ee = parseInt(w["number-columns-repeated"] || "1", 10), t.dense)
              for (m[_ + ie] || (m[_ + ie] = []), m[_ + ie][S] = ie == 0 ? x : nt(x); --ee > 0; ) m[_ + ie][S + ee] = nt(x);
            else
              for (m[Fe({ r: _ + ie, c: S })] = x; --ee > 0; ) m[Fe({ r: _ + ie, c: S + ee })] = nt(x);
            E.e.c <= S && (E.e.c = S);
          }
        ee = parseInt(w["number-columns-repeated"] || "1", 10), S += ee - 1, ee = 0, x = {
          /*:: t:"", v:null, z:null, w:"",c:[]*/
        }, v = "", y = [];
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
        O.t = v, y.length && (O.R = y), O.a = U, Ie.push(O);
      } else p[0].charAt(p[0].length - 2) !== "/" && n.push([p[3], !1]);
      U = "", L = 0, v = "", g = 0, y = [];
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
      v = "", g = 0, y = [];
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
        if (F[o.name] = c, (i = n.pop())[0] !== p[3]) throw "Bad state: " + i;
      } else p[0].charAt(p[0].length - 2) !== "/" && (c = "", o = Ae(p[0], !1), n.push([p[3], !0]));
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
          s = Ae(p[0], !1), c += Ec[p[3]][s.style === "long" ? 1 : 0];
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
          s = Ae(p[0], !1), c += Ec[p[3]][s.style === "long" ? 1 : 0];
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
          c += a.slice(f, p.index);
          break;
      }
      else f = p.index + p[0].length;
      break;
    case "named-range":
      s = Ae(p[0], !1), Se = Ws(s["cell-range-address"]);
      var ae = { Name: s.name, Ref: Se[0] + "!" + Se[1] };
      q && (ae.Sheet = h.length), Ue.Names.push(ae);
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
      if (p[1] === "/" && (!w || !w["string-value"])) {
        var Oe = T_(a.slice(g, p.index));
        v = (v.length > 0 ? v + `
` : "") + Oe[0];
      } else
        Ae(p[0], !1), g = p.index + p[0].length;
      break;
    case "s":
      break;
    case "database-range":
      if (p[1] === "/") break;
      try {
        Se = Ws(Ae(p[0])["target-range-address"]), d[Se[0]]["!autofilter"] = { ref: Se[1] };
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
        if (H = Ae(p[0], !1), !H.href) break;
        H.Target = Ve(H.href), delete H.href, H.Target.charAt(0) == "#" && H.Target.indexOf(".") > -1 ? (Se = Ws(H.Target.slice(1)), H.Target = "#" + Se[0] + "!" + Se[1]) : H.Target.match(/^\.\.[\\\/]/) && (H.Target = H.Target.slice(3));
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
  var D = {
    Sheets: d,
    SheetNames: h,
    Workbook: Ue
  };
  return t.bookSheets && delete /*::(*/
  D.Sheets, D;
}
function Tc(e, r) {
  r = r || {}, _r(e, "META-INF/manifest.xml") && Qd(St(e, "META-INF/manifest.xml"), r);
  var t = lr(e, "content.xml");
  if (!t) throw new Error("Missing content.xml in ODS / UOF file");
  var a = iu(qe(t), r);
  return _r(e, "meta.xml") && (a.Props = Kf(St(e, "meta.xml"))), a;
}
function bc(e, r) {
  return iu(e, r);
}
var b_ = /* @__PURE__ */ function() {
  var e = [
    "<office:master-styles>",
    '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
    "<style:header/>",
    '<style:header-left style:display="false"/>',
    "<style:footer/>",
    '<style:footer-left style:display="false"/>',
    "</style:master-page>",
    "</office:master-styles>"
  ].join(""), r = "<office:document-styles " + hi({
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
}(), Fc = /* @__PURE__ */ function() {
  var e = function(i) {
    return Qe(i).replace(/  +/g, function(s) {
      return '<text:s text:c="' + s.length + '"/>';
    }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
  }, r = `          <table:table-cell />
`, t = `          <table:covered-table-cell/>
`, a = function(i, s, o) {
    var c = [];
    c.push('      <table:table table:name="' + Qe(s.SheetNames[o]) + `" table:style-name="ta1">
`);
    var f = 0, l = 0, u = ar(i["!ref"] || "A1"), d = i["!merges"] || [], h = 0, m = Array.isArray(i);
    if (i["!cols"])
      for (l = 0; l <= u.e.c; ++l) c.push("        <table:table-column" + (i["!cols"][l] ? ' table:style-name="co' + i["!cols"][l].ods + '"' : "") + `></table:table-column>
`);
    var p = "", x = i["!rows"] || [];
    for (f = 0; f < u.s.r; ++f)
      p = x[f] ? ' table:style-name="ro' + x[f].ods + '"' : "", c.push("        <table:table-row" + p + `></table:table-row>
`);
    for (; f <= u.e.r; ++f) {
      for (p = x[f] ? ' table:style-name="ro' + x[f].ods + '"' : "", c.push("        <table:table-row" + p + `>
`), l = 0; l < u.s.c; ++l) c.push(r);
      for (; l <= u.e.c; ++l) {
        var w = !1, v = {}, g = "";
        for (h = 0; h != d.length; ++h)
          if (!(d[h].s.c > l) && !(d[h].s.r > f) && !(d[h].e.c < l) && !(d[h].e.r < f)) {
            (d[h].s.c != l || d[h].s.r != f) && (w = !0), v["table:number-columns-spanned"] = d[h].e.c - d[h].s.c + 1, v["table:number-rows-spanned"] = d[h].e.r - d[h].s.r + 1;
            break;
          }
        if (w) {
          c.push(t);
          continue;
        }
        var y = Fe({ r: f, c: l }), _ = m ? (i[f] || [])[l] : i[y];
        if (_ && _.f && (v["table:formula"] = Qe(G2(_.f)), _.F && _.F.slice(0, y.length) == y)) {
          var S = ar(_.F);
          v["table:number-matrix-columns-spanned"] = S.e.c - S.s.c + 1, v["table:number-matrix-rows-spanned"] = S.e.r - S.s.r + 1;
        }
        if (!_) {
          c.push(r);
          continue;
        }
        switch (_.t) {
          case "b":
            g = _.v ? "TRUE" : "FALSE", v["office:value-type"] = "boolean", v["office:boolean-value"] = _.v ? "true" : "false";
            break;
          case "n":
            g = _.w || String(_.v || 0), v["office:value-type"] = "float", v["office:value"] = _.v || 0;
            break;
          case "s":
          case "str":
            g = _.v == null ? "" : _.v, v["office:value-type"] = "string";
            break;
          case "d":
            g = _.w || at(_.v).toISOString(), v["office:value-type"] = "date", v["office:date-value"] = at(_.v).toISOString(), v["table:style-name"] = "ce1";
            break;
          default:
            c.push(r);
            continue;
        }
        var E = e(g);
        if (_.l && _.l.Target) {
          var R = _.l.Target;
          R = R.charAt(0) == "#" ? "#" + X2(R.slice(1)) : R, R.charAt(0) != "#" && !R.match(/^\w+:/) && (R = "../" + R), E = ue("text:a", E, { "xlink:href": R.replace(/&/g, "&amp;") });
        }
        c.push("          " + ue("table:table-cell", ue("text:p", E, {}), v) + `
`);
      }
      c.push(`        </table:table-row>
`);
    }
    return c.push(`      </table:table>
`), c.join("");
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
    s.SheetNames.map(function(f) {
      return s.Sheets[f];
    }).forEach(function(f) {
      if (f && f["!cols"]) {
        for (var l = 0; l < f["!cols"].length; ++l) if (f["!cols"][l]) {
          var u = f["!cols"][l];
          if (u.width == null && u.wpx == null && u.wch == null) continue;
          va(u), u.ods = o;
          var d = f["!cols"][l].wpx + "px";
          i.push('  <style:style style:name="co' + o + `" style:family="table-column">
`), i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + d + `"/>
`), i.push(`  </style:style>
`), ++o;
        }
      }
    });
    var c = 0;
    s.SheetNames.map(function(f) {
      return s.Sheets[f];
    }).forEach(function(f) {
      if (f && f["!rows"]) {
        for (var l = 0; l < f["!rows"].length; ++l) if (f["!rows"][l]) {
          f["!rows"][l].ods = c;
          var u = f["!rows"][l].hpx + "px";
          i.push('  <style:style style:name="ro' + c + `" style:family="table-row">
`), i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + u + `"/>
`), i.push(`  </style:style>
`), ++c;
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
    var c = [yt], f = hi({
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
    }), l = hi({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
    });
    o.bookType == "fods" ? (c.push("<office:document" + f + l + `>
`), c.push(Yf().replace(/office:document-meta/g, "office:meta"))) : c.push("<office:document-content" + f + `>
`), n(c, s), c.push(`  <office:body>
`), c.push(`    <office:spreadsheet>
`);
    for (var u = 0; u != s.SheetNames.length; ++u) c.push(a(s.Sheets[s.SheetNames[u]], s, u));
    return c.push(`    </office:spreadsheet>
`), c.push(`  </office:body>
`), o.bookType == "fods" ? c.push("</office:document>") : c.push("</office:document-content>"), c.join("");
  };
}();
function su(e, r) {
  if (r.bookType == "fods") return Fc(e, r);
  var t = b0(), a = "", n = [], i = [];
  return a = "mimetype", Ne(t, a, "application/vnd.oasis.opendocument.spreadsheet"), a = "content.xml", Ne(t, a, Fc(e, r)), n.push([a, "text/xml"]), i.push([a, "ContentFile"]), a = "styles.xml", Ne(t, a, b_()), n.push([a, "text/xml"]), i.push([a, "StylesFile"]), a = "meta.xml", Ne(t, a, yt + Yf(
    /*::wb, opts*/
  )), n.push([a, "text/xml"]), i.push([a, "MetadataFile"]), a = "manifest.rdf", Ne(t, a, t1(
    i
    /*, opts*/
  )), n.push([a, "application/rdf+xml"]), a = "META-INF/manifest.xml", Ne(t, a, qd(
    n
    /*, opts*/
  )), t;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function Ga(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function p0(e) {
  return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : qe(Ea(e));
}
function F_(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : fr($r(e));
}
function A_(e, r) {
  e:
    for (var t = 0; t <= e.length - r.length; ++t) {
      for (var a = 0; a < r.length; ++a)
        if (e[t + a] != r[a])
          continue e;
      return !0;
    }
  return !1;
}
function _a(e) {
  var r = e.reduce(function(n, i) {
    return n + i.length;
  }, 0), t = new Uint8Array(r), a = 0;
  return e.forEach(function(n) {
    t.set(n, a), a += n.length;
  }), t;
}
function Ac(e) {
  return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function I_(e, r) {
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
function yi(e, r) {
  var t = r ? r[0] : 0, a = e[t] & 127;
  e:
    if (e[t++] >= 128 && (a |= (e[t] & 127) << 7, e[t++] < 128 || (a |= (e[t] & 127) << 14, e[t++] < 128) || (a |= (e[t] & 127) << 21, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 28), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 35), ++t, e[t++] < 128) || (a += (e[t] & 127) * Math.pow(2, 42), ++t, e[t++] < 128)))
      break e;
  return r && (r[0] = t), a;
}
function Je(e) {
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
function Ye(e) {
  for (var r = [], t = [0]; t[0] < e.length; ) {
    var a = t[0], n = yi(e, t), i = n & 7;
    n = Math.floor(n / 8);
    var s = 0, o;
    if (n == 0)
      break;
    switch (i) {
      case 0:
        {
          for (var c = t[0]; e[t[0]++] >= 128; )
            ;
          o = e.slice(c, t[0]);
        }
        break;
      case 5:
        s = 4, o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 1:
        s = 8, o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 2:
        s = yi(e, t), o = e.slice(t[0], t[0] + s), t[0] += s;
        break;
      case 3:
      case 4:
      default:
        throw new Error("PB Type ".concat(i, " for Field ").concat(n, " at offset ").concat(a));
    }
    var f = { data: o, type: i };
    r[n] == null ? r[n] = [f] : r[n].push(f);
  }
  return r;
}
function Ct(e) {
  var r = [];
  return e.forEach(function(t, a) {
    t.forEach(function(n) {
      n.data && (r.push(Je(a * 8 + n.type)), n.type == 2 && r.push(Je(n.data.length)), r.push(n.data));
    });
  }), _a(r);
}
function q0(e, r) {
  return (e == null ? void 0 : e.map(function(t) {
    return r(t.data);
  })) || [];
}
function wr(e) {
  for (var r, t = [], a = [0]; a[0] < e.length; ) {
    var n = yi(e, a), i = Ye(e.slice(a[0], a[0] + n));
    a[0] += n;
    var s = {
      id: ht(i[1][0].data),
      messages: []
    };
    i[2].forEach(function(o) {
      var c = Ye(o.data), f = ht(c[3][0].data);
      s.messages.push({
        meta: c,
        data: e.slice(a[0], a[0] + f)
      }), a[0] += f;
    }), (r = i[3]) != null && r[0] && (s.merge = ht(i[3][0].data) >>> 0 > 0), t.push(s);
  }
  return t;
}
function tn(e) {
  var r = [];
  return e.forEach(function(t) {
    var a = [];
    a[1] = [{ data: Je(t.id), type: 0 }], a[2] = [], t.merge != null && (a[3] = [{ data: Je(+!!t.merge), type: 0 }]);
    var n = [];
    t.messages.forEach(function(s) {
      n.push(s.data), s.meta[3] = [{ type: 0, data: Je(s.data.length) }], a[2].push({ data: Ct(s.meta), type: 2 });
    });
    var i = Ct(a);
    r.push(Je(i.length)), r.push(i), n.forEach(function(s) {
      return r.push(s);
    });
  }), _a(r);
}
function C_(e, r) {
  if (e != 0)
    throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var t = [0], a = yi(r, t), n = []; t[0] < r.length; ) {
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
      var c = 0, f = 0;
      if (i == 1 ? (f = (r[t[0]] >> 2 & 7) + 4, c = (r[t[0]++] & 224) << 3, c |= r[t[0]++]) : (f = (r[t[0]++] >> 2) + 1, i == 2 ? (c = r[t[0]] | r[t[0] + 1] << 8, t[0] += 2) : (c = (r[t[0]] | r[t[0] + 1] << 8 | r[t[0] + 2] << 16 | r[t[0] + 3] << 24) >>> 0, t[0] += 4)), n = [_a(n)], c == 0)
        throw new Error("Invalid offset 0");
      if (c > n[0].length)
        throw new Error("Invalid offset beyond length");
      if (f >= c)
        for (n.push(n[0].slice(-c)), f -= c; f >= n[n.length - 1].length; )
          n.push(n[n.length - 1]), f -= n[n.length - 1].length;
      n.push(n[0].slice(-c, -c + f));
    }
  }
  var l = _a(n);
  if (l.length != a)
    throw new Error("Unexpected length: ".concat(l.length, " != ").concat(a));
  return l;
}
function vr(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = e[t++], n = e[t] | e[t + 1] << 8 | e[t + 2] << 16;
    t += 3, r.push(C_(a, e.slice(t, t + n))), t += n;
  }
  if (t !== e.length)
    throw new Error("data is not a valid framed stream!");
  return _a(r);
}
function rn(e) {
  for (var r = [], t = 0; t < e.length; ) {
    var a = Math.min(e.length - t, 268435455), n = new Uint8Array(4);
    r.push(n);
    var i = Je(a), s = i.length;
    r.push(i), a <= 60 ? (s++, r.push(new Uint8Array([a - 1 << 2]))) : a <= 256 ? (s += 2, r.push(new Uint8Array([240, a - 1 & 255]))) : a <= 65536 ? (s += 3, r.push(new Uint8Array([244, a - 1 & 255, a - 1 >> 8 & 255]))) : a <= 16777216 ? (s += 4, r.push(new Uint8Array([248, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255]))) : a <= 4294967296 && (s += 5, r.push(new Uint8Array([252, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255, a - 1 >>> 24 & 255]))), r.push(e.slice(t, t + a)), s += a, n[0] = 0, n[1] = s & 255, n[2] = s >> 8 & 255, n[3] = s >> 16 & 255, t += a;
  }
  return _a(r);
}
function D_(e, r, t, a) {
  var n = Ga(e), i = n.getUint32(4, !0), s = (a > 1 ? 12 : 8) + Ac(i & (a > 1 ? 3470 : 398)) * 4, o = -1, c = -1, f = NaN, l = new Date(2001, 0, 1);
  i & 512 && (o = n.getUint32(s, !0), s += 4), s += Ac(i & (a > 1 ? 12288 : 4096)) * 4, i & 16 && (c = n.getUint32(s, !0), s += 4), i & 32 && (f = n.getFloat64(s, !0), s += 8), i & 64 && (l.setTime(l.getTime() + n.getFloat64(s, !0) * 1e3), s += 8);
  var u;
  switch (e[2]) {
    case 0:
      break;
    case 2:
      u = { t: "n", v: f };
      break;
    case 3:
      u = { t: "s", v: r[c] };
      break;
    case 5:
      u = { t: "d", v: l };
      break;
    case 6:
      u = { t: "b", v: f > 0 };
      break;
    case 7:
      u = { t: "n", v: f / 86400 };
      break;
    case 8:
      u = { t: "e", v: 0 };
      break;
    case 9:
      if (o > -1)
        u = { t: "s", v: t[o] };
      else if (c > -1)
        u = { t: "s", v: r[c] };
      else if (!isNaN(f))
        u = { t: "n", v: f };
      else
        throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
  }
  return u;
}
function N_(e, r, t) {
  var a = Ga(e), n = a.getUint32(8, !0), i = 12, s = -1, o = -1, c = NaN, f = NaN, l = new Date(2001, 0, 1);
  n & 1 && (c = I_(e, i), i += 16), n & 2 && (f = a.getFloat64(i, !0), i += 8), n & 4 && (l.setTime(l.getTime() + a.getFloat64(i, !0) * 1e3), i += 8), n & 8 && (o = a.getUint32(i, !0), i += 4), n & 16 && (s = a.getUint32(i, !0), i += 4);
  var u;
  switch (e[1]) {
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
      u = { t: "b", v: f > 0 };
      break;
    case 7:
      u = { t: "n", v: f / 86400 };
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
      u = { t: "n", v: c };
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
  }
  return u;
}
function Vs(e, r) {
  var t = new Uint8Array(32), a = Ga(t), n = 12, i = 0;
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
function js(e, r) {
  var t = new Uint8Array(32), a = Ga(t), n = 12, i = 0;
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
function O_(e, r, t) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return D_(e, r, t, e[0]);
    case 5:
      return N_(e, r, t);
    default:
      throw new Error("Unsupported payload version ".concat(e[0]));
  }
}
function $t(e) {
  var r = Ye(e);
  return yi(r[1][0].data);
}
function Ic(e, r) {
  var t = Ye(r.data), a = ht(t[1][0].data), n = t[3], i = [];
  return (n || []).forEach(function(s) {
    var o = Ye(s.data), c = ht(o[1][0].data) >>> 0;
    switch (a) {
      case 1:
        i[c] = p0(o[3][0].data);
        break;
      case 8:
        {
          var f = e[$t(o[9][0].data)][0], l = Ye(f.data), u = e[$t(l[1][0].data)][0], d = ht(u.meta[1][0].data);
          if (d != 2001)
            throw new Error("2000 unexpected reference to ".concat(d));
          var h = Ye(u.data);
          i[c] = h[3].map(function(m) {
            return p0(m.data);
          }).join("");
        }
        break;
    }
  }), i;
}
function P_(e, r) {
  var t, a, n, i, s, o, c, f, l, u, d, h, m, p, x = Ye(e), w = ht(x[1][0].data) >>> 0, v = ht(x[2][0].data) >>> 0, g = ((a = (t = x[8]) == null ? void 0 : t[0]) == null ? void 0 : a.data) && ht(x[8][0].data) > 0 || !1, y, _;
  if ((i = (n = x[7]) == null ? void 0 : n[0]) != null && i.data && r != 0)
    y = (o = (s = x[7]) == null ? void 0 : s[0]) == null ? void 0 : o.data, _ = (f = (c = x[6]) == null ? void 0 : c[0]) == null ? void 0 : f.data;
  else if ((u = (l = x[4]) == null ? void 0 : l[0]) != null && u.data && r != 1)
    y = (h = (d = x[4]) == null ? void 0 : d[0]) == null ? void 0 : h.data, _ = (p = (m = x[3]) == null ? void 0 : m[0]) == null ? void 0 : p.data;
  else
    throw "NUMBERS Tile missing ".concat(r, " cell storage");
  for (var S = g ? 4 : 1, E = Ga(y), R = [], F = 0; F < y.length / 2; ++F) {
    var A = E.getUint16(F * 2, !0);
    A < 65535 && R.push([F, A]);
  }
  if (R.length != v)
    throw "Expected ".concat(v, " cells, found ").concat(R.length);
  var P = [];
  for (F = 0; F < R.length - 1; ++F)
    P[R[F][0]] = _.subarray(R[F][1] * S, R[F + 1][1] * S);
  return R.length >= 1 && (P[R[R.length - 1][0]] = _.subarray(R[R.length - 1][1] * S)), { R: w, cells: P };
}
function R_(e, r) {
  var t, a = Ye(r.data), n = (t = a == null ? void 0 : a[7]) != null && t[0] ? ht(a[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, i = q0(a[5], function(s) {
    return P_(s, n);
  });
  return {
    nrows: ht(a[4][0].data) >>> 0,
    data: i.reduce(function(s, o) {
      return s[o.R] || (s[o.R] = []), o.cells.forEach(function(c, f) {
        if (s[o.R][f])
          throw new Error("Duplicate cell r=".concat(o.R, " c=").concat(f));
        s[o.R][f] = c;
      }), s;
    }, [])
  };
}
function L_(e, r, t) {
  var a, n = Ye(r.data), i = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
  if (i.e.r = (ht(n[6][0].data) >>> 0) - 1, i.e.r < 0)
    throw new Error("Invalid row varint ".concat(n[6][0].data));
  if (i.e.c = (ht(n[7][0].data) >>> 0) - 1, i.e.c < 0)
    throw new Error("Invalid col varint ".concat(n[7][0].data));
  t["!ref"] = Ce(i);
  var s = Ye(n[4][0].data), o = Ic(e, e[$t(s[4][0].data)][0]), c = (a = s[17]) != null && a[0] ? Ic(e, e[$t(s[17][0].data)][0]) : [], f = Ye(s[3][0].data), l = 0;
  f[1].forEach(function(u) {
    var d = Ye(u.data), h = e[$t(d[2][0].data)][0], m = ht(h.meta[1][0].data);
    if (m != 6002)
      throw new Error("6001 unexpected reference to ".concat(m));
    var p = R_(e, h);
    p.data.forEach(function(x, w) {
      x.forEach(function(v, g) {
        var y = Fe({ r: l + w, c: g }), _ = O_(v, o, c);
        _ && (t[y] = _);
      });
    }), l += p.nrows;
  });
}
function M_(e, r) {
  var t = Ye(r.data), a = { "!ref": "A1" }, n = e[$t(t[2][0].data)], i = ht(n[0].meta[1][0].data);
  if (i != 6001)
    throw new Error("6000 unexpected reference to ".concat(i));
  return L_(e, n[0], a), a;
}
function U_(e, r) {
  var t, a = Ye(r.data), n = {
    name: (t = a[1]) != null && t[0] ? p0(a[1][0].data) : "",
    sheets: []
  }, i = q0(a[2], $t);
  return i.forEach(function(s) {
    e[s].forEach(function(o) {
      var c = ht(o.meta[1][0].data);
      c == 6e3 && n.sheets.push(M_(e, o));
    });
  }), n;
}
function $_(e, r) {
  var t = no(), a = Ye(r.data), n = q0(a[1], $t);
  if (n.forEach(function(i) {
    e[i].forEach(function(s) {
      var o = ht(s.meta[1][0].data);
      if (o == 2) {
        var c = U_(e, s);
        c.sheets.forEach(function(f, l) {
          io(t, f, l == 0 ? c.name : c.name + "_" + l, !0);
        });
      }
    });
  }), t.SheetNames.length == 0)
    throw new Error("Empty NUMBERS file");
  return t;
}
function Gs(e) {
  var r, t, a, n, i = {}, s = [];
  if (e.FullPaths.forEach(function(c) {
    if (c.match(/\.iwpv2/))
      throw new Error("Unsupported password protection");
  }), e.FileIndex.forEach(function(c) {
    if (c.name.match(/\.iwa$/)) {
      var f;
      try {
        f = vr(c.content);
      } catch (u) {
        return console.log("?? " + c.content.length + " " + (u.message || u));
      }
      var l;
      try {
        l = wr(f);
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
  if (o || s.forEach(function(c) {
    i[c].forEach(function(f) {
      var l = ht(f.meta[1][0].data) >>> 0;
      if (l == 1)
        if (!o)
          o = f;
        else
          throw new Error("Document has multiple roots");
    });
  }), !o)
    throw new Error("Cannot find Document root");
  return $_(i, o);
}
function z_(e, r, t) {
  var a, n, i, s;
  if (!((a = e[6]) != null && a[0]) || !((n = e[7]) != null && n[0]))
    throw "Mutation only works on post-BNC storages!";
  var o = ((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) && ht(e[8][0].data) > 0 || !1;
  if (o)
    throw "Math only works with normal offsets";
  for (var c = 0, f = Ga(e[7][0].data), l = 0, u = [], d = Ga(e[4][0].data), h = 0, m = [], p = 0; p < r.length; ++p) {
    if (r[p] == null) {
      f.setUint16(p * 2, 65535, !0), d.setUint16(p * 2, 65535);
      continue;
    }
    f.setUint16(p * 2, l, !0), d.setUint16(p * 2, h, !0);
    var x, w;
    switch (typeof r[p]) {
      case "string":
        x = Vs({ t: "s", v: r[p] }, t), w = js({ t: "s", v: r[p] }, t);
        break;
      case "number":
        x = Vs({ t: "n", v: r[p] }, t), w = js({ t: "n", v: r[p] }, t);
        break;
      case "boolean":
        x = Vs({ t: "b", v: r[p] }, t), w = js({ t: "b", v: r[p] }, t);
        break;
      default:
        throw new Error("Unsupported value " + r[p]);
    }
    u.push(x), l += x.length, m.push(w), h += w.length, ++c;
  }
  for (e[2][0].data = Je(c); p < e[7][0].data.length / 2; ++p)
    f.setUint16(p * 2, 65535, !0), d.setUint16(p * 2, 65535, !0);
  return e[6][0].data = _a(u), e[3][0].data = _a(m), c;
}
function W_(e, r) {
  if (!r || !r.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var t = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
  var a = ar(t["!ref"]);
  a.s.r = a.s.c = 0;
  var n = !1;
  a.e.c > 9 && (n = !0, a.e.c = 9), a.e.r > 49 && (n = !0, a.e.r = 49), n && console.error("The Numbers writer is currently limited to ".concat(Ce(a)));
  var i = ps(t, { range: a, header: 1 }), s = ["~Sh33tJ5~"];
  i.forEach(function(U) {
    return U.forEach(function(L) {
      typeof L == "string" && s.push(L);
    });
  });
  var o = {}, c = [], f = ye.read(r.numbers, { type: "base64" });
  f.FileIndex.map(function(U, L) {
    return [U, f.FullPaths[L]];
  }).forEach(function(U) {
    var L = U[0], M = U[1];
    if (L.type == 2 && L.name.match(/\.iwa/)) {
      var q = L.content, fe = vr(q), le = wr(fe);
      le.forEach(function(ie) {
        c.push(ie.id), o[ie.id] = { deps: [], location: M, type: ht(ie.messages[0].meta[1][0].data) };
      });
    }
  }), c.sort(function(U, L) {
    return U - L;
  });
  var l = c.filter(function(U) {
    return U > 1;
  }).map(function(U) {
    return [U, Je(U)];
  });
  f.FileIndex.map(function(U, L) {
    return [U, f.FullPaths[L]];
  }).forEach(function(U) {
    var L = U[0];
    if (U[1], !!L.name.match(/\.iwa/)) {
      var M = wr(vr(L.content));
      M.forEach(function(q) {
        q.messages.forEach(function(fe) {
          l.forEach(function(le) {
            q.messages.some(function(ie) {
              return ht(ie.meta[1][0].data) != 11006 && A_(ie.data, le[1]);
            }) && o[le[0]].deps.push(q.id);
          });
        });
      });
    }
  });
  for (var u = ye.find(f, o[1].location), d = wr(vr(u.content)), h, m = 0; m < d.length; ++m) {
    var p = d[m];
    p.id == 1 && (h = p);
  }
  var x = $t(Ye(h.messages[0].data)[1][0].data);
  for (u = ye.find(f, o[x].location), d = wr(vr(u.content)), m = 0; m < d.length; ++m)
    p = d[m], p.id == x && (h = p);
  for (x = $t(Ye(h.messages[0].data)[2][0].data), u = ye.find(f, o[x].location), d = wr(vr(u.content)), m = 0; m < d.length; ++m)
    p = d[m], p.id == x && (h = p);
  for (x = $t(Ye(h.messages[0].data)[2][0].data), u = ye.find(f, o[x].location), d = wr(vr(u.content)), m = 0; m < d.length; ++m)
    p = d[m], p.id == x && (h = p);
  var w = Ye(h.messages[0].data);
  {
    w[6][0].data = Je(a.e.r + 1), w[7][0].data = Je(a.e.c + 1);
    var v = $t(w[46][0].data), g = ye.find(f, o[v].location), y = wr(vr(g.content));
    {
      for (var _ = 0; _ < y.length && y[_].id != v; ++_)
        ;
      if (y[_].id != v)
        throw "Bad ColumnRowUIDMapArchive";
      var S = Ye(y[_].messages[0].data);
      S[1] = [], S[2] = [], S[3] = [];
      for (var E = 0; E <= a.e.c; ++E) {
        var R = [];
        R[1] = R[2] = [{ type: 0, data: Je(E + 420690) }], S[1].push({ type: 2, data: Ct(R) }), S[2].push({ type: 0, data: Je(E) }), S[3].push({ type: 0, data: Je(E) });
      }
      S[4] = [], S[5] = [], S[6] = [];
      for (var F = 0; F <= a.e.r; ++F)
        R = [], R[1] = R[2] = [{ type: 0, data: Je(F + 726270) }], S[4].push({ type: 2, data: Ct(R) }), S[5].push({ type: 0, data: Je(F) }), S[6].push({ type: 0, data: Je(F) });
      y[_].messages[0].data = Ct(S);
    }
    g.content = rn(tn(y)), g.size = g.content.length, delete w[46];
    var A = Ye(w[4][0].data);
    {
      A[7][0].data = Je(a.e.r + 1);
      var P = Ye(A[1][0].data), N = $t(P[2][0].data);
      g = ye.find(f, o[N].location), y = wr(vr(g.content));
      {
        if (y[0].id != N)
          throw "Bad HeaderStorageBucket";
        var W = Ye(y[0].messages[0].data);
        for (F = 0; F < i.length; ++F) {
          var se = Ye(W[2][0].data);
          se[1][0].data = Je(F), se[4][0].data = Je(i[F].length), W[2][F] = { type: W[2][0].type, data: Ct(se) };
        }
        y[0].messages[0].data = Ct(W);
      }
      g.content = rn(tn(y)), g.size = g.content.length;
      var z = $t(A[2][0].data);
      g = ye.find(f, o[z].location), y = wr(vr(g.content));
      {
        if (y[0].id != z)
          throw "Bad HeaderStorageBucket";
        for (W = Ye(y[0].messages[0].data), E = 0; E <= a.e.c; ++E)
          se = Ye(W[2][0].data), se[1][0].data = Je(E), se[4][0].data = Je(a.e.r + 1), W[2][E] = { type: W[2][0].type, data: Ct(se) };
        y[0].messages[0].data = Ct(W);
      }
      g.content = rn(tn(y)), g.size = g.content.length;
      var ee = $t(A[4][0].data);
      (function() {
        for (var U = ye.find(f, o[ee].location), L = wr(vr(U.content)), M, q = 0; q < L.length; ++q) {
          var fe = L[q];
          fe.id == ee && (M = fe);
        }
        var le = Ye(M.messages[0].data);
        {
          le[3] = [];
          var ie = [];
          s.forEach(function(D, tt) {
            ie[1] = [{ type: 0, data: Je(tt) }], ie[2] = [{ type: 0, data: Je(1) }], ie[3] = [{ type: 2, data: F_(D) }], le[3].push({ type: 2, data: Ct(ie) });
          });
        }
        M.messages[0].data = Ct(le);
        var ae = tn(L), Oe = rn(ae);
        U.content = Oe, U.size = U.content.length;
      })();
      var re = Ye(A[3][0].data);
      {
        var Ue = re[1][0];
        delete re[2];
        var H = Ye(Ue.data);
        {
          var Se = $t(H[2][0].data);
          (function() {
            for (var U = ye.find(f, o[Se].location), L = wr(vr(U.content)), M, q = 0; q < L.length; ++q) {
              var fe = L[q];
              fe.id == Se && (M = fe);
            }
            var le = Ye(M.messages[0].data);
            {
              delete le[6], delete re[7];
              var ie = new Uint8Array(le[5][0].data);
              le[5] = [];
              for (var ae = 0, Oe = 0; Oe <= a.e.r; ++Oe) {
                var D = Ye(ie);
                ae += z_(D, i[Oe], s), D[1][0].data = Je(Oe), le[5].push({ data: Ct(D), type: 2 });
              }
              le[1] = [{ type: 0, data: Je(a.e.c + 1) }], le[2] = [{ type: 0, data: Je(a.e.r + 1) }], le[3] = [{ type: 0, data: Je(ae) }], le[4] = [{ type: 0, data: Je(a.e.r + 1) }];
            }
            M.messages[0].data = Ct(le);
            var tt = tn(L), We = rn(tt);
            U.content = We, U.size = U.content.length;
          })();
        }
        Ue.data = Ct(H);
      }
      A[3][0].data = Ct(re);
    }
    w[4][0].data = Ct(A);
  }
  h.messages[0].data = Ct(w);
  var Ie = tn(d), O = rn(Ie);
  return u.content = O, u.size = u.content.length, f;
}
function ou(e) {
  return function(t) {
    for (var a = 0; a != e.length; ++a) {
      var n = e[a];
      t[n[0]] === void 0 && (t[n[0]] = n[1]), n[2] === "n" && (t[n[0]] = Number(t[n[0]]));
    }
  };
}
function eo(e) {
  ou([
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
function to(e) {
  ou([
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
function H_(e) {
  return Me.WS.indexOf(e) > -1 ? "sheet" : e == Me.CS ? "chart" : e == Me.DS ? "dialog" : e == Me.MS ? "macro" : e && e.length ? e : "sheet";
}
function V_(e, r) {
  if (!e) return 0;
  try {
    e = r.map(function(a) {
      return a.id || (a.id = a.strRelID), [a.name, e["!id"][a.id].Target, H_(e["!id"][a.id].Type)];
    });
  } catch {
    return null;
  }
  return !e || e.length === 0 ? null : e;
}
function j_(e, r, t, a, n, i, s, o, c, f, l, u) {
  try {
    i[a] = Qn(lr(e, t, !0), r);
    var d = St(e, r), h;
    switch (o) {
      case "sheet":
        h = dy(d, r, n, c, i[a], f, l, u);
        break;
      case "chart":
        if (h = py(d, r, n, c, i[a], f, l, u), !h || !h["!drawel"]) break;
        var m = jn(h["!drawel"].Target, r), p = pi(m), x = eg(lr(e, m, !0), Qn(lr(e, p, !0), m)), w = jn(x, m), v = pi(w);
        h = zv(lr(e, w, !0), w, c, Qn(lr(e, v, !0), w), f, h);
        break;
      case "macro":
        h = my(d, r, n, c, i[a], f, l, u);
        break;
      case "dialog":
        h = xy(d, r, n, c, i[a], f, l, u);
        break;
      default:
        throw new Error("Unrecognized sheet type " + o);
    }
    s[a] = h;
    var g = [];
    i && i[a] && dt(i[a]).forEach(function(y) {
      var _ = "";
      if (i[a][y].Type == Me.CMNT) {
        _ = jn(i[a][y].Target, r);
        var S = yy(St(e, _, !0), _, c);
        if (!S || !S.length) return;
        pc(h, S, !1);
      }
      i[a][y].Type == Me.TCMNT && (_ = jn(i[a][y].Target, r), g = g.concat(rg(St(e, _, !0), c)));
    }), g && g.length && pc(h, g, !0, c.people || []);
  } catch (y) {
    if (c.WTF) throw y;
  }
}
function xr(e) {
  return e.charAt(0) == "/" ? e.slice(1) : e;
}
function G_(e, r) {
  if (Tn(), r = r || {}, eo(r), _r(e, "META-INF/manifest.xml") || _r(e, "objectdata.xml")) return Tc(e, r);
  if (_r(e, "Index/Document.iwa")) {
    if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
    if (typeof Gs < "u") {
      if (e.FileIndex) return Gs(e);
      var t = ye.utils.cfb_new();
      return Po(e).forEach(function(se) {
        Ne(t, se, ad(e, se));
      }), Gs(t);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!_r(e, "[Content_Types].xml"))
    throw _r(e, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : _r(e, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
  var a = Po(e), n = Jd(lr(e, "[Content_Types].xml")), i = !1, s, o;
  if (n.workbooks.length === 0 && (o = "xl/workbook.xml", St(e, o, !0) && n.workbooks.push(o)), n.workbooks.length === 0) {
    if (o = "xl/workbook.bin", !St(e, o, !0)) throw new Error("Could not find workbook");
    n.workbooks.push(o), i = !0;
  }
  n.workbooks[0].slice(-3) == "bin" && (i = !0);
  var c = {}, f = {};
  if (!r.bookSheets && !r.bookProps) {
    if (qn = [], n.sst) try {
      qn = vy(St(e, xr(n.sst)), n.sst, r);
    } catch (se) {
      if (r.WTF) throw se;
    }
    r.cellStyles && n.themes.length && (c = wy(lr(e, n.themes[0].replace(/^\//, ""), !0) || "", n.themes[0], r)), n.style && (f = gy(St(e, xr(n.style)), n.style, c, r));
  }
  n.links.map(function(se) {
    try {
      var z = Qn(lr(e, pi(xr(se))), se);
      return ky(St(e, xr(se)), z, se, r);
    } catch {
    }
  });
  var l = hy(St(e, xr(n.workbooks[0])), n.workbooks[0], r), u = {}, d = "";
  n.coreprops.length && (d = St(e, xr(n.coreprops[0]), !0), d && (u = Kf(d)), n.extprops.length !== 0 && (d = St(e, xr(n.extprops[0]), !0), d && a1(d, u, r)));
  var h = {};
  (!r.bookSheets || r.bookProps) && n.custprops.length !== 0 && (d = lr(e, xr(n.custprops[0]), !0), d && (h = i1(d, r)));
  var m = {};
  if ((r.bookSheets || r.bookProps) && (l.Sheets ? s = l.Sheets.map(function(z) {
    return z.name;
  }) : u.Worksheets && u.SheetNames.length > 0 && (s = u.SheetNames), r.bookProps && (m.Props = u, m.Custprops = h), r.bookSheets && typeof s < "u" && (m.SheetNames = s), r.bookSheets ? m.SheetNames : r.bookProps))
    return m;
  s = {};
  var p = {};
  r.bookDeps && n.calcchain && (p = _y(St(e, xr(n.calcchain)), n.calcchain));
  var x = 0, w = {}, v, g;
  {
    var y = l.Sheets;
    u.Worksheets = y.length, u.SheetNames = [];
    for (var _ = 0; _ != y.length; ++_)
      u.SheetNames[_] = y[_].name;
  }
  var S = i ? "bin" : "xml", E = n.workbooks[0].lastIndexOf("/"), R = (n.workbooks[0].slice(0, E + 1) + "_rels/" + n.workbooks[0].slice(E + 1) + ".rels").replace(/^\//, "");
  _r(e, R) || (R = "xl/_rels/workbook." + S + ".rels");
  var F = Qn(lr(e, R, !0), R.replace(/_rels.*/, "s5s"));
  (n.metadata || []).length >= 1 && (r.xlmeta = Sy(St(e, xr(n.metadata[0])), n.metadata[0], r)), (n.people || []).length >= 1 && (r.people = ng(St(e, xr(n.people[0])), r)), F && (F = V_(F, l.Sheets));
  var A = St(e, "xl/worksheets/sheet.xml", !0) ? 1 : 0;
  e: for (x = 0; x != u.Worksheets; ++x) {
    var P = "sheet";
    if (F && F[x] ? (v = "xl/" + F[x][1].replace(/[\/]?xl\//, ""), _r(e, v) || (v = F[x][1]), _r(e, v) || (v = R.replace(/_rels\/.*$/, "") + F[x][1]), P = F[x][2]) : (v = "xl/worksheets/sheet" + (x + 1 - A) + "." + S, v = v.replace(/sheet0\./, "sheet.")), g = v.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), r && r.sheets != null) switch (typeof r.sheets) {
      case "number":
        if (x != r.sheets) continue e;
        break;
      case "string":
        if (u.SheetNames[x].toLowerCase() != r.sheets.toLowerCase()) continue e;
        break;
      default:
        if (Array.isArray && Array.isArray(r.sheets)) {
          for (var N = !1, W = 0; W != r.sheets.length; ++W)
            typeof r.sheets[W] == "number" && r.sheets[W] == x && (N = 1), typeof r.sheets[W] == "string" && r.sheets[W].toLowerCase() == u.SheetNames[x].toLowerCase() && (N = 1);
          if (!N) continue e;
        }
    }
    j_(e, v, g, u.SheetNames[x], x, w, s, P, r, l, c, f);
  }
  return m = {
    Directory: n,
    Workbook: l,
    Props: u,
    Custprops: h,
    Deps: p,
    Sheets: s,
    SheetNames: u.SheetNames,
    Strings: qn,
    Styles: f,
    Themes: c,
    SSF: nt(be)
  }, r && r.bookFiles && (e.files ? (m.keys = a, m.files = e.files) : (m.keys = [], m.files = {}, e.FullPaths.forEach(function(se, z) {
    se = se.replace(/^Root Entry[\/]/, ""), m.keys.push(se), m.files[se] = e.FileIndex[z];
  }))), r && r.bookVBA && (n.vba.length > 0 ? m.vbaraw = St(e, xr(n.vba[0]), !0) : n.defaults && n.defaults.bin === hg && (m.vbaraw = St(e, "xl/vbaProject.bin", !0))), m;
}
function X_(e, r) {
  var t = r || {}, a = "Workbook", n = ye.find(e, a);
  try {
    if (a = "/!DataSpaces/Version", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    if (Sm(n.content), a = "/!DataSpaces/DataSpaceMap", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var i = Tm(n.content);
    if (i.length !== 1 || i[0].comps.length !== 1 || i[0].comps[0].t !== 0 || i[0].name !== "StrongEncryptionDataSpace" || i[0].comps[0].v !== "EncryptedPackage")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var s = bm(n.content);
    if (s.length != 1 || s[0] != "StrongEncryptionTransform")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    Am(n.content);
  } catch {
  }
  if (a = "/EncryptionInfo", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  var o = Im(n.content);
  if (a = "/EncryptedPackage", n = ye.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  if (o[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(o[1], n.content, t.password || "", t);
  if (o[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(o[1], n.content, t.password || "", t);
  throw new Error("File is password-protected");
}
function Y_(e, r) {
  return r.bookType == "ods" ? su(e, r) : r.bookType == "numbers" ? W_(e, r) : r.bookType == "xlsb" ? K_(e, r) : J_(e, r);
}
function K_(e, r) {
  un = 1024, e && !e.SSF && (e.SSF = nt(be)), e && e.SSF && (Tn(), ys(e.SSF), r.revssf = ks(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, ei ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = r.bookType == "xlsb" ? "bin" : "xml", a = Ol.indexOf(r.bookType) > -1, n = $0();
  to(r = r || {});
  var i = b0(), s = "", o = 0;
  if (r.cellXfs = [], ba(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Ne(i, s, Jf(e.Props, r)), n.coreprops.push(s), Ze(r.rels, 2, s, Me.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var c = [], f = 0; f < e.SheetNames.length; ++f)
      (e.Workbook.Sheets[f] || {}).Hidden != 2 && c.push(e.SheetNames[f]);
    e.Props.SheetNames = c;
  }
  for (e.Props.Worksheets = e.Props.SheetNames.length, Ne(i, s, qf(e.Props)), n.extprops.push(s), Ze(r.rels, 3, s, Me.EXT_PROPS), e.Custprops !== e.Props && dt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Ne(i, s, el(e.Custprops)), n.custprops.push(s), Ze(r.rels, 4, s, Me.CUST_PROPS)), o = 1; o <= e.SheetNames.length; ++o) {
    var l = { "!id": {} }, u = e.Sheets[e.SheetNames[o - 1]], d = (u || {})["!type"] || "sheet";
    switch (d) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + o + "." + t, Ne(i, s, Ty(o - 1, s, r, e, l)), n.sheets.push(s), Ze(r.wbrels, -1, "worksheets/sheet" + o + "." + t, Me.WS[0]);
    }
    if (u) {
      var h = u["!comments"], m = !1, p = "";
      h && h.length > 0 && (p = "xl/comments" + o + "." + t, Ne(i, p, Ay(h, p)), n.comments.push(p), Ze(l, -1, "../comments" + o + "." + t, Me.CMNT), m = !0), u["!legacy"] && m && Ne(i, "xl/drawings/vmlDrawing" + o + ".vml", Dl(o, u["!comments"])), delete u["!comments"], delete u["!legacy"];
    }
    l["!id"].rId1 && Ne(i, pi(s), xn(l));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Ne(i, s, Fy(r.Strings, s, r)), n.strs.push(s), Ze(r.wbrels, -1, "sharedStrings." + t, Me.SST)), s = "xl/workbook." + t, Ne(i, s, Ey(e, s)), n.workbooks.push(s), Ze(r.rels, 1, s, Me.WB), s = "xl/theme/theme1.xml", Ne(i, s, G0(e.Themes, r)), n.themes.push(s), Ze(r.wbrels, -1, "theme/theme1.xml", Me.THEME), s = "xl/styles." + t, Ne(i, s, by(e, s, r)), n.styles.push(s), Ze(r.wbrels, -1, "styles." + t, Me.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Ne(i, s, e.vbaraw), n.vba.push(s), Ze(r.wbrels, -1, "vbaProject.bin", Me.VBA)), s = "xl/metadata." + t, Ne(i, s, Iy(s)), n.metadata.push(s), Ze(r.wbrels, -1, "metadata." + t, Me.XLMETA), Ne(i, "[Content_Types].xml", Xf(n, r)), Ne(i, "_rels/.rels", xn(r.rels)), Ne(i, "xl/_rels/workbook." + t + ".rels", xn(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function J_(e, r) {
  un = 1024, e && !e.SSF && (e.SSF = nt(be)), e && e.SSF && (Tn(), ys(e.SSF), r.revssf = ks(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.rels = {}, r.wbrels = {}, r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, ei ? r.revStrings = /* @__PURE__ */ new Map() : (r.revStrings = {}, r.revStrings.foo = [], delete r.revStrings.foo);
  var t = "xml", a = Ol.indexOf(r.bookType) > -1, n = $0();
  to(r = r || {});
  var i = b0(), s = "", o = 0;
  if (r.cellXfs = [], ba(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", Ne(i, s, Jf(e.Props, r)), n.coreprops.push(s), Ze(r.rels, 2, s, Me.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var c = [], f = 0; f < e.SheetNames.length; ++f)
      (e.Workbook.Sheets[f] || {}).Hidden != 2 && c.push(e.SheetNames[f]);
    e.Props.SheetNames = c;
  }
  e.Props.Worksheets = e.Props.SheetNames.length, Ne(i, s, qf(e.Props)), n.extprops.push(s), Ze(r.rels, 3, s, Me.EXT_PROPS), e.Custprops !== e.Props && dt(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", Ne(i, s, el(e.Custprops)), n.custprops.push(s), Ze(r.rels, 4, s, Me.CUST_PROPS));
  var l = ["SheetJ5"];
  for (r.tcid = 0, o = 1; o <= e.SheetNames.length; ++o) {
    var u = { "!id": {} }, d = e.Sheets[e.SheetNames[o - 1]], h = (d || {})["!type"] || "sheet";
    switch (h) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + o + "." + t, Ne(i, s, jl(o - 1, r, e, u)), n.sheets.push(s), Ze(r.wbrels, -1, "worksheets/sheet" + o + "." + t, Me.WS[0]);
    }
    if (d) {
      var m = d["!comments"], p = !1, x = "";
      if (m && m.length > 0) {
        var w = !1;
        m.forEach(function(v) {
          v[1].forEach(function(g) {
            g.T == !0 && (w = !0);
          });
        }), w && (x = "xl/threadedComments/threadedComment" + o + "." + t, Ne(i, x, ag(m, l, r)), n.threadedcomments.push(x), Ze(u, -1, "../threadedComments/threadedComment" + o + "." + t, Me.TCMNT)), x = "xl/comments" + o + "." + t, Ne(i, x, Nl(m)), n.comments.push(x), Ze(u, -1, "../comments" + o + "." + t, Me.CMNT), p = !0;
      }
      d["!legacy"] && p && Ne(i, "xl/drawings/vmlDrawing" + o + ".vml", Dl(o, d["!comments"])), delete d["!comments"], delete d["!legacy"];
    }
    u["!id"].rId1 && Ne(i, pi(s), xn(u));
  }
  return r.Strings != null && r.Strings.length > 0 && (s = "xl/sharedStrings." + t, Ne(i, s, yl(r.Strings, r)), n.strs.push(s), Ze(r.wbrels, -1, "sharedStrings." + t, Me.SST)), s = "xl/workbook." + t, Ne(i, s, Jl(e)), n.workbooks.push(s), Ze(r.rels, 1, s, Me.WB), s = "xl/theme/theme1.xml", Ne(i, s, G0(e.Themes, r)), n.themes.push(s), Ze(r.wbrels, -1, "theme/theme1.xml", Me.THEME), s = "xl/styles." + t, Ne(i, s, Al(e, r)), n.styles.push(s), Ze(r.wbrels, -1, "styles." + t, Me.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", Ne(i, s, e.vbaraw), n.vba.push(s), Ze(r.wbrels, -1, "vbaProject.bin", Me.VBA)), s = "xl/metadata." + t, Ne(i, s, Cl()), n.metadata.push(s), Ze(r.wbrels, -1, "metadata." + t, Me.XLMETA), l.length > 1 && (s = "xl/persons/person.xml", Ne(i, s, ig(l)), n.people.push(s), Ze(r.wbrels, -1, "persons/person.xml", Me.PEOPLE)), Ne(i, "[Content_Types].xml", Xf(n, r)), Ne(i, "_rels/.rels", xn(r.rels)), Ne(i, "xl/_rels/workbook." + t + ".rels", xn(r.wbrels)), delete r.revssf, delete r.ssf, i;
}
function ro(e, r) {
  var t = "";
  switch ((r || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      t = ur(e.slice(0, 12));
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
function Z_(e, r) {
  return ye.find(e, "EncryptedPackage") ? X_(e, r) : eu(e, r);
}
function Q_(e, r) {
  var t, a = e, n = r || {};
  return n.type || (n.type = Pe && Buffer.isBuffer(e) ? "buffer" : "base64"), t = kf(a, n), G_(t, n);
}
function cu(e, r) {
  var t = 0;
  e: for (; t < e.length; ) switch (e.charCodeAt(t)) {
    case 10:
    case 13:
    case 32:
      ++t;
      break;
    case 60:
      return h0(e.slice(t), r);
    default:
      break e;
  }
  return yn.to_workbook(e, r);
}
function q_(e, r) {
  var t = "", a = ro(e, r);
  switch (r.type) {
    case "base64":
      t = ur(e);
      break;
    case "binary":
      t = e;
      break;
    case "buffer":
      t = e.toString("binary");
      break;
    case "array":
      t = Wa(e);
      break;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return a[0] == 239 && a[1] == 187 && a[2] == 191 && (t = qe(t)), r.type = "binary", cu(t, r);
}
function ek(e, r) {
  var t = e;
  return r.type == "base64" && (t = ur(t)), t = ci.utils.decode(1200, t.slice(2), "str"), r.type = "binary", cu(t, r);
}
function tk(e) {
  return e.match(/[^\x00-\x7F]/) ? $r(e) : e;
}
function Xs(e, r, t, a) {
  return a ? (t.type = "string", yn.to_workbook(e, t)) : yn.to_workbook(r, t);
}
function m0(e, r) {
  _0();
  var t = r || {};
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return m0(new Uint8Array(e), (t = nt(t), t.type = "array", t));
  typeof Uint8Array < "u" && e instanceof Uint8Array && !t.type && (t.type = typeof Deno < "u" ? "buffer" : "array");
  var a = e, n = [0, 0, 0, 0], i = !1;
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), wn = {}, t.dateNF && (wn.dateNF = t.dateNF), t.type || (t.type = Pe && Buffer.isBuffer(e) ? "buffer" : "base64"), t.type == "file" && (t.type = Pe ? "buffer" : "binary", a = Kh(e), typeof Uint8Array < "u" && !Pe && (t.type = "array")), t.type == "string" && (i = !0, t.type = "binary", t.codepage = 65001, a = tk(e)), t.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
    var s = new ArrayBuffer(3), o = new Uint8Array(s);
    if (o.foo = "bar", !o.foo)
      return t = nt(t), t.type = "array", m0(k0(a), t);
  }
  switch ((n = ro(a, t))[0]) {
    case 208:
      if (n[1] === 207 && n[2] === 17 && n[3] === 224 && n[4] === 161 && n[5] === 177 && n[6] === 26 && n[7] === 225) return Z_(ye.read(a, t), t);
      break;
    case 9:
      if (n[1] <= 8) return eu(a, t);
      break;
    case 60:
      return h0(a, t);
    case 73:
      if (n[1] === 73 && n[2] === 42 && n[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
      if (n[1] === 68) return sm(a, t);
      break;
    case 84:
      if (n[1] === 65 && n[2] === 66 && n[3] === 76) return wl.to_workbook(a, t);
      break;
    case 80:
      return n[1] === 75 && n[2] < 9 && n[3] < 9 ? Q_(a, t) : Xs(e, a, t, i);
    case 239:
      return n[3] === 60 ? h0(a, t) : Xs(e, a, t, i);
    case 255:
      if (n[1] === 254)
        return ek(a, t);
      if (n[1] === 0 && n[2] === 2 && n[3] === 0) return La.to_workbook(a, t);
      break;
    case 0:
      if (n[1] === 0 && (n[2] >= 2 && n[3] === 0 || n[2] === 0 && (n[3] === 8 || n[3] === 9)))
        return La.to_workbook(a, t);
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return u0.to_workbook(a, t);
    case 123:
      if (n[1] === 92 && n[2] === 114 && n[3] === 116) return Tl.to_workbook(a, t);
      break;
    case 10:
    case 13:
    case 32:
      return q_(a, t);
    case 137:
      if (n[1] === 80 && n[2] === 78 && n[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
      break;
  }
  return im.indexOf(n[0]) > -1 && n[2] <= 12 && n[3] <= 31 ? u0.to_workbook(a, t) : Xs(e, a, t, i);
}
function fu(e, r) {
  switch (r.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      r.type = "";
      break;
    case "file":
      return Ei(r.file, ye.write(e, { type: Pe ? "buffer" : "" }));
    case "string":
      throw new Error("'string' output type invalid for '" + r.bookType + "' files");
    default:
      throw new Error("Unrecognized type " + r.type);
  }
  return ye.write(e, r);
}
function rk(e, r) {
  var t = nt(r || {}), a = Y_(e, t);
  return ak(a, t);
}
function ak(e, r) {
  var t = {}, a = Pe ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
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
  var n = e.FullPaths ? ye.write(e, { fileType: "zip", type: (
    /*::(*/
    { nodebuffer: "buffer", string: "binary" }[t.type] || t.type
  ), compression: !!r.compression }) : e.generate(t);
  if (typeof Deno < "u" && typeof n == "string") {
    if (r.type == "binary" || r.type == "base64") return n;
    n = new Uint8Array(vs(n));
  }
  return r.password && typeof encrypt_agile < "u" ? fu(encrypt_agile(n, r.password), r) : r.type === "file" ? Ei(r.file, n) : r.type == "string" ? qe(
    /*::(*/
    n
    /*:: :any)*/
  ) : n;
}
function nk(e, r) {
  var t = r || {}, a = t_(e, t);
  return fu(a, t);
}
function Ur(e, r, t) {
  t || (t = "");
  var a = t + e;
  switch (r.type) {
    case "base64":
      return fi($r(a));
    case "binary":
      return $r(a);
    case "string":
      return e;
    case "file":
      return Ei(r.file, a, "utf8");
    case "buffer":
      return Pe ? oa(a, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(a) : Ur(a, { type: "binary" }).split("").map(function(n) {
        return n.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function ik(e, r) {
  switch (r.type) {
    case "base64":
      return fi(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return Ei(r.file, e, "binary");
    case "buffer":
      return Pe ? oa(e, "binary") : e.split("").map(function(t) {
        return t.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + r.type);
}
function Ki(e, r) {
  switch (r.type) {
    case "string":
    case "base64":
    case "binary":
      for (var t = "", a = 0; a < e.length; ++a) t += String.fromCharCode(e[a]);
      return r.type == "base64" ? fi(t) : r.type == "string" ? qe(t) : t;
    case "file":
      return Ei(r.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + r.type);
  }
}
function lu(e, r) {
  _0(), Zv(e);
  var t = nt(r || {});
  if (t.cellStyles && (t.cellNF = !0, t.sheetStubs = !0), t.type == "array") {
    t.type = "binary";
    var a = lu(e, t);
    return t.type = "array", vs(a);
  }
  var n = 0;
  if (t.sheet && (typeof t.sheet == "number" ? n = t.sheet : n = e.SheetNames.indexOf(t.sheet), !e.SheetNames[n]))
    throw new Error("Sheet not found: " + t.sheet + " : " + typeof t.sheet);
  switch (t.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Ur(Yy(e, t), t);
    case "slk":
    case "sylk":
      return Ur(gl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "htm":
    case "html":
      return Ur(ru(e.Sheets[e.SheetNames[n]], t), t);
    case "txt":
      return ik(uu(e.Sheets[e.SheetNames[n]], t), t);
    case "csv":
      return Ur(ao(e.Sheets[e.SheetNames[n]], t), t, "\uFEFF");
    case "dif":
      return Ur(wl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "dbf":
      return Ki(u0.from_sheet(e.Sheets[e.SheetNames[n]], t), t);
    case "prn":
      return Ur(yn.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "rtf":
      return Ur(Tl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "eth":
      return Ur(vl.from_sheet(e.Sheets[e.SheetNames[n]]), t);
    case "fods":
      return Ur(su(e, t), t);
    case "wk1":
      return Ki(La.sheet_to_wk1(e.Sheets[e.SheetNames[n]], t), t);
    case "wk3":
      return Ki(La.book_to_wk3(e, t), t);
    case "biff2":
      t.biff || (t.biff = 2);
    case "biff3":
      t.biff || (t.biff = 3);
    case "biff4":
      return t.biff || (t.biff = 4), Ki(tu(e, t), t);
    case "biff5":
      t.biff || (t.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return t.biff || (t.biff = 8), nk(e, t);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return rk(e, t);
    default:
      throw new Error("Unrecognized bookType |" + t.bookType + "|");
  }
}
function sk(e, r, t, a, n, i, s, o) {
  var c = vt(t), f = o.defval, l = o.raw || !Object.prototype.hasOwnProperty.call(o, "raw"), u = !0, d = n === 1 ? [] : {};
  if (n !== 1)
    if (Object.defineProperty) try {
      Object.defineProperty(d, "__rowNum__", { value: t, enumerable: !1 });
    } catch {
      d.__rowNum__ = t;
    }
    else d.__rowNum__ = t;
  if (!s || e[t]) for (var h = r.s.c; h <= r.e.c; ++h) {
    var m = s ? e[t][h] : e[a[h] + c];
    if (m === void 0 || m.t === void 0) {
      if (f === void 0) continue;
      i[h] != null && (d[i[h]] = f);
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
    if (i[h] != null) {
      if (p == null)
        if (m.t == "e" && p === null) d[i[h]] = null;
        else if (f !== void 0) d[i[h]] = f;
        else if (l && p === null) d[i[h]] = null;
        else continue;
      else
        d[i[h]] = l && (m.t !== "n" || m.t === "n" && o.rawNumbers !== !1) ? p : ia(m, p, o);
      p != null && (u = !1);
    }
  }
  return { row: d, isempty: u };
}
function ps(e, r) {
  if (e == null || e["!ref"] == null) return [];
  var t = { t: "n", v: 0 }, a = 0, n = 1, i = [], s = 0, o = "", c = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, f = r || {}, l = f.range != null ? f.range : e["!ref"];
  switch (f.header === 1 ? a = 1 : f.header === "A" ? a = 2 : Array.isArray(f.header) ? a = 3 : f.header == null && (a = 0), typeof l) {
    case "string":
      c = je(l);
      break;
    case "number":
      c = je(e["!ref"]), c.s.r = l;
      break;
    default:
      c = l;
  }
  a > 0 && (n = 0);
  var u = vt(c.s.r), d = [], h = [], m = 0, p = 0, x = Array.isArray(e), w = c.s.r, v = 0, g = {};
  x && !e[w] && (e[w] = []);
  var y = f.skipHidden && e["!cols"] || [], _ = f.skipHidden && e["!rows"] || [];
  for (v = c.s.c; v <= c.e.c; ++v)
    if (!(y[v] || {}).hidden)
      switch (d[v] = ft(v), t = x ? e[w][v] : e[d[v] + u], a) {
        case 1:
          i[v] = v - c.s.c;
          break;
        case 2:
          i[v] = d[v];
          break;
        case 3:
          i[v] = f.header[v - c.s.c];
          break;
        default:
          if (t == null && (t = { w: "__EMPTY", t: "s" }), o = s = ia(t, null, f), p = g[s] || 0, !p) g[s] = 1;
          else {
            do
              o = s + "_" + p++;
            while (g[o]);
            g[s] = p, g[o] = 1;
          }
          i[v] = o;
      }
  for (w = c.s.r + n; w <= c.e.r; ++w)
    if (!(_[w] || {}).hidden) {
      var S = sk(e, c, w, d, a, i, x, f);
      (S.isempty === !1 || (a === 1 ? f.blankrows !== !1 : f.blankrows)) && (h[m++] = S.row);
    }
  return h.length = m, h;
}
var Bc = /"/g;
function ok(e, r, t, a, n, i, s, o) {
  for (var c = !0, f = [], l = "", u = vt(t), d = r.s.c; d <= r.e.c; ++d)
    if (a[d]) {
      var h = o.dense ? (e[t] || [])[d] : e[a[d] + u];
      if (h == null) l = "";
      else if (h.v != null) {
        c = !1, l = "" + (o.rawNumbers && h.t == "n" ? h.v : ia(h, null, o));
        for (var m = 0, p = 0; m !== l.length; ++m) if ((p = l.charCodeAt(m)) === n || p === i || p === 34 || o.forceQuotes) {
          l = '"' + l.replace(Bc, '""') + '"';
          break;
        }
        l == "ID" && (l = '"ID"');
      } else h.f != null && !h.F ? (c = !1, l = "=" + h.f, l.indexOf(",") >= 0 && (l = '"' + l.replace(Bc, '""') + '"')) : l = "";
      f.push(l);
    }
  return o.blankrows === !1 && c ? null : f.join(s);
}
function ao(e, r) {
  var t = [], a = r ?? {};
  if (e == null || e["!ref"] == null) return "";
  var n = je(e["!ref"]), i = a.FS !== void 0 ? a.FS : ",", s = i.charCodeAt(0), o = a.RS !== void 0 ? a.RS : `
`, c = o.charCodeAt(0), f = new RegExp((i == "|" ? "\\|" : i) + "+$"), l = "", u = [];
  a.dense = Array.isArray(e);
  for (var d = a.skipHidden && e["!cols"] || [], h = a.skipHidden && e["!rows"] || [], m = n.s.c; m <= n.e.c; ++m) (d[m] || {}).hidden || (u[m] = ft(m));
  for (var p = 0, x = n.s.r; x <= n.e.r; ++x)
    (h[x] || {}).hidden || (l = ok(e, n, x, u, s, c, i, a), l != null && (a.strip && (l = l.replace(f, "")), (l || a.blankrows !== !1) && t.push((p++ ? o : "") + l)));
  return delete a.dense, t.join("");
}
function uu(e, r) {
  r || (r = {}), r.FS = "	", r.RS = `
`;
  var t = ao(e, r);
  return t;
}
function ck(e) {
  var r = "", t, a = "";
  if (e == null || e["!ref"] == null) return [];
  var n = je(e["!ref"]), i = "", s = [], o, c = [], f = Array.isArray(e);
  for (o = n.s.c; o <= n.e.c; ++o) s[o] = ft(o);
  for (var l = n.s.r; l <= n.e.r; ++l)
    for (i = vt(l), o = n.s.c; o <= n.e.c; ++o)
      if (r = s[o] + i, t = f ? (e[l] || [])[o] : e[r], a = "", t !== void 0) {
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
        c[c.length] = r + "=" + a;
      }
  return c;
}
function hu(e, r, t) {
  var a = t || {}, n = +!a.skipHeader, i = e || {}, s = 0, o = 0;
  if (i && a.origin != null)
    if (typeof a.origin == "number") s = a.origin;
    else {
      var c = typeof a.origin == "string" ? lt(a.origin) : a.origin;
      s = c.r, o = c.c;
    }
  var f, l = { s: { c: 0, r: 0 }, e: { c: o, r: s + r.length - 1 + n } };
  if (i["!ref"]) {
    var u = je(i["!ref"]);
    l.e.c = Math.max(l.e.c, u.e.c), l.e.r = Math.max(l.e.r, u.e.r), s == -1 && (s = u.e.r + 1, l.e.r = s + r.length - 1 + n);
  } else
    s == -1 && (s = 0, l.e.r = r.length - 1 + n);
  var d = a.header || [], h = 0;
  r.forEach(function(p, x) {
    dt(p).forEach(function(w) {
      (h = d.indexOf(w)) == -1 && (d[h = d.length] = w);
      var v = p[w], g = "z", y = "", _ = Fe({ c: o + h, r: s + x + n });
      f = _i(i, _), v && typeof v == "object" && !(v instanceof Date) ? i[_] = v : (typeof v == "number" ? g = "n" : typeof v == "boolean" ? g = "b" : typeof v == "string" ? g = "s" : v instanceof Date ? (g = "d", a.cellDates || (g = "n", v = Ft(v)), y = a.dateNF || be[14]) : v === null && a.nullError && (g = "e", v = 0), f ? (f.t = g, f.v = v, delete f.w, delete f.R, y && (f.z = y)) : i[_] = f = { t: g, v }, y && (f.z = y));
    });
  }), l.e.c = Math.max(l.e.c, o + d.length - 1);
  var m = vt(s);
  if (n) for (h = 0; h < d.length; ++h) i[ft(h + o) + m] = { t: "s", v: d[h] };
  return i["!ref"] = Ce(l), i;
}
function fk(e, r) {
  return hu(null, e, r);
}
function _i(e, r, t) {
  if (typeof r == "string") {
    if (Array.isArray(e)) {
      var a = lt(r);
      return e[a.r] || (e[a.r] = []), e[a.r][a.c] || (e[a.r][a.c] = { t: "z" });
    }
    return e[r] || (e[r] = { t: "z" });
  }
  return typeof r != "number" ? _i(e, Fe(r)) : _i(e, Fe({ r, c: t || 0 }));
}
function lk(e, r) {
  if (typeof r == "number") {
    if (r >= 0 && e.SheetNames.length > r) return r;
    throw new Error("Cannot find sheet # " + r);
  } else if (typeof r == "string") {
    var t = e.SheetNames.indexOf(r);
    if (t > -1) return t;
    throw new Error("Cannot find sheet name |" + r + "|");
  } else throw new Error("Cannot find sheet |" + r + "|");
}
function no() {
  return { SheetNames: [], Sheets: {} };
}
function io(e, r, t, a) {
  var n = 1;
  if (!t) for (; n <= 65535 && e.SheetNames.indexOf(t = "Sheet" + n) != -1; ++n, t = void 0) ;
  if (!t || e.SheetNames.length >= 65535) throw new Error("Too many worksheets");
  if (a && e.SheetNames.indexOf(t) >= 0) {
    var i = t.match(/(^.*?)(\d+)$/);
    n = i && +i[2] || 0;
    var s = i && i[1] || t;
    for (++n; n <= 65535 && e.SheetNames.indexOf(t = s + n) != -1; ++n) ;
  }
  if (Kl(t), e.SheetNames.indexOf(t) >= 0) throw new Error("Worksheet with name |" + t + "| already exists!");
  return e.SheetNames.push(t), e.Sheets[t] = r, t;
}
function uk(e, r, t) {
  e.Workbook || (e.Workbook = {}), e.Workbook.Sheets || (e.Workbook.Sheets = []);
  var a = lk(e, r);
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
function hk(e, r) {
  return e.z = r, e;
}
function du(e, r, t) {
  return r ? (e.l = { Target: r }, t && (e.l.Tooltip = t)) : delete e.l, e;
}
function dk(e, r, t) {
  return du(e, "#" + r, t);
}
function pk(e, r, t) {
  e.c || (e.c = []), e.c.push({ t: r, a: t || "SheetJS" });
}
function mk(e, r, t, a) {
  for (var n = typeof r != "string" ? r : je(r), i = typeof r == "string" ? r : Ce(r), s = n.s.r; s <= n.e.r; ++s) for (var o = n.s.c; o <= n.e.c; ++o) {
    var c = _i(e, s, o);
    c.t = "n", c.F = i, delete c.v, s == n.s.r && o == n.s.c && (c.f = t, a && (c.D = !0));
  }
  return e;
}
var Ji = {
  encode_col: ft,
  encode_row: vt,
  encode_cell: Fe,
  encode_range: Ce,
  decode_col: O0,
  decode_row: N0,
  split_cell: Fd,
  decode_cell: lt,
  decode_range: ar,
  format_cell: ia,
  sheet_add_aoa: $f,
  sheet_add_json: hu,
  sheet_add_dom: au,
  aoa_to_sheet: bn,
  json_to_sheet: fk,
  table_to_sheet: nu,
  table_to_book: S_,
  sheet_to_csv: ao,
  sheet_to_txt: uu,
  sheet_to_json: ps,
  sheet_to_html: ru,
  sheet_to_formulae: ck,
  sheet_to_row_object_array: ps,
  sheet_get_cell: _i,
  book_new: no,
  book_append_sheet: io,
  book_set_sheet_visibility: uk,
  cell_set_number_format: hk,
  cell_set_hyperlink: du,
  cell_set_internal_link: dk,
  cell_add_comment: pk,
  sheet_set_array_formula: mk,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2
  }
};
const xk = (() => {
  const e = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
  return (r) => e.call(r);
})();
function kn(e) {
  return xk(e) === "Uint8Array";
}
function so(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && (e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer");
}
function ms(e) {
  return e instanceof RegExp || Object.prototype.toString.call(e) === "[object RegExp]";
}
function As(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && e[Symbol.toStringTag] === "Map";
}
function xs(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function hr(e, r) {
  return JSON.stringify(e, (t, a) => typeof a == "bigint" ? { $numberLong: `${a}` } : As(a) ? Object.fromEntries(a) : a);
}
function gk(e) {
  if (e != null && typeof e == "object" && "stylize" in e && typeof e.stylize == "function")
    return e.stylize;
}
const Di = 7, Is = Symbol.for("@@mdb.bson.version"), Ni = 2147483647, Oi = -2147483648, pu = Math.pow(2, 63) - 1, mu = -Math.pow(2, 63), xu = Math.pow(2, 53), gu = -Math.pow(2, 53), oo = 1, wu = 2, ai = 3, Gn = 4, co = 5, wk = 6, vu = 7, yu = 8, _u = 9, fo = 10, gs = 11, vk = 12, lo = 13, ku = 14, qi = 15, ki = 16, Su = 17, uo = 18, Eu = 19, Tu = 255, bu = 127, yk = 0, ho = 4, _k = Object.freeze({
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
class Bs extends J {
  get name() {
    return "BSONVersionError";
  }
  constructor() {
    super(`Unsupported BSON version, bson types must be from bson ${Di}.x.x`);
  }
}
class x0 extends J {
  get name() {
    return "BSONRuntimeError";
  }
  constructor(r) {
    super(r);
  }
}
class Qr extends J {
  constructor(t, a, n) {
    super(`${t}. offset: ${a}`, n);
    oe(this, "offset");
    this.offset = a;
  }
  get name() {
    return "BSONOffsetError";
  }
}
let Cc, Dc;
function Fu(e, r, t, a) {
  if (a) {
    Cc ?? (Cc = new TextDecoder("utf8", { fatal: !0 }));
    try {
      return Cc.decode(e.subarray(r, t));
    } catch (n) {
      throw new J("Invalid UTF-8 string in BSON document", { cause: n });
    }
  }
  return Dc ?? (Dc = new TextDecoder("utf8", { fatal: !1 })), Dc.decode(e.subarray(r, t));
}
function Au(e, r, t) {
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
function kk(e, r, t) {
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
function Sk(e) {
  return kr.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
function Ek(e) {
  return crypto.getRandomValues(kr.allocate(e));
}
const Tk = (() => {
  const { crypto: e } = globalThis;
  return e != null && typeof e.getRandomValues == "function" ? Ek : Sk;
})(), kr = {
  isUint8Array: kn,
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
    return kr.toLocalBufferType(e).compare(r);
  },
  concat(e) {
    return Buffer.concat(e);
  },
  copy(e, r, t, a, n) {
    return kr.toLocalBufferType(e).copy(r, t ?? 0, a ?? 0, n ?? e.length);
  },
  equals(e, r) {
    return kr.toLocalBufferType(e).equals(r);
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
    return kr.toLocalBufferType(e).toString("base64");
  },
  fromISO88591(e) {
    return Buffer.from(e, "binary");
  },
  toISO88591(e) {
    return kr.toLocalBufferType(e).toString("binary");
  },
  fromHex(e) {
    return Buffer.from(e, "hex");
  },
  toHex(e) {
    return kr.toLocalBufferType(e).toString("hex");
  },
  toUTF8(e, r, t, a) {
    const n = t - r <= 20 ? Au(e, r, t) : null;
    if (n != null)
      return n;
    const i = kr.toLocalBufferType(e).toString("utf8", r, t);
    if (a) {
      for (let s = 0; s < i.length; s++)
        if (i.charCodeAt(s) === 65533) {
          Fu(e, r, t, !0);
          break;
        }
    }
    return i;
  },
  utf8ByteLength(e) {
    return Buffer.byteLength(e, "utf8");
  },
  encodeUTF8Into(e, r, t) {
    const a = kk(e, r, t);
    return a ?? kr.toLocalBufferType(e).write(r, t, void 0, "utf8");
  },
  randomBytes: Tk,
  swap32(e) {
    return kr.toLocalBufferType(e).swap32();
  }
};
function bk() {
  const { navigator: e } = globalThis;
  return typeof e == "object" && e.product === "ReactNative";
}
function Fk(e) {
  if (e < 0)
    throw new RangeError(`The argument 'byteLength' is invalid. Received ${e}`);
  return Na.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
const Ak = (() => {
  var r;
  const { crypto: e } = globalThis;
  if (e != null && typeof e.getRandomValues == "function")
    return (t) => e.getRandomValues(Na.allocate(t));
  if (bk()) {
    const { console: t } = globalThis;
    (r = t == null ? void 0 : t.warn) == null || r.call(t, "BSON: For React Native please polyfill crypto.getRandomValues, e.g. using: https://www.npmjs.com/package/react-native-get-random-values.");
  }
  return Fk;
})(), Nc = /(\d|[a-f])/i, Na = {
  isUint8Array: kn,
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
    return Na.allocate(e);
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
      return Na.allocate(0);
    let r = 0;
    for (const n of e)
      r += n.length;
    const t = Na.allocate(r);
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
    return btoa(Na.toISO88591(e));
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
      if (!Nc.test(n) || !Nc.test(i))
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
    const n = t - r <= 20 ? Au(e, r, t) : null;
    return n ?? Fu(e, r, t, a);
  },
  utf8ByteLength(e) {
    return new TextEncoder().encode(e).byteLength;
  },
  encodeUTF8Into(e, r, t) {
    const a = new TextEncoder().encode(r);
    return e.set(a, t), a.byteLength;
  },
  randomBytes: Ak,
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
var af;
const Ik = typeof Buffer == "function" && ((af = Buffer.prototype) == null ? void 0 : af._isBuffer) !== !0, Y = Ik ? kr : Na, An = Symbol.for("@@mdb.bson.type");
class dr {
  get [An]() {
    return this._bsontype;
  }
  get [Is]() {
    return Di;
  }
  [Symbol.for("nodejs.util.inspect.custom")](r, t, a) {
    return this.inspect(r, t, a);
  }
}
const hn = new Float64Array(1), He = new Uint8Array(hn.buffer, 0, 8);
hn[0] = -1;
const Ys = He[7] === 0, _e = {
  isBigEndian: Ys,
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
  getFloat64LE: Ys ? (e, r) => (He[7] = e[r], He[6] = e[r + 1], He[5] = e[r + 2], He[4] = e[r + 3], He[3] = e[r + 4], He[2] = e[r + 5], He[1] = e[r + 6], He[0] = e[r + 7], hn[0]) : (e, r) => (He[0] = e[r], He[1] = e[r + 1], He[2] = e[r + 2], He[3] = e[r + 3], He[4] = e[r + 4], He[5] = e[r + 5], He[6] = e[r + 6], He[7] = e[r + 7], hn[0]),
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
  setFloat64LE: Ys ? (e, r, t) => (hn[0] = t, e[r] = He[7], e[r + 1] = He[6], e[r + 2] = He[5], e[r + 3] = He[4], e[r + 4] = He[3], e[r + 5] = He[2], e[r + 6] = He[1], e[r + 7] = He[0], 8) : (e, r, t) => (hn[0] = t, e[r] = He[0], e[r + 1] = He[1], e[r + 2] = He[2], e[r + 3] = He[3], e[r + 4] = He[4], e[r + 5] = He[5], e[r + 6] = He[6], e[r + 7] = He[7], 8)
}, Le = class Le extends dr {
  constructor(t, a) {
    super();
    oe(this, "buffer");
    oe(this, "sub_type");
    oe(this, "position");
    if (t != null && typeof t == "string" && !ArrayBuffer.isView(t) && !so(t) && !Array.isArray(t))
      throw new J("Binary can only be constructed from Uint8Array or number[]");
    this.sub_type = (a ?? Le.BSON_BINARY_SUBTYPE_DEFAULT) & 255, t == null ? (this.buffer = Y.allocate(Le.BUFFER_SIZE), this.position = 0) : (this.buffer = Array.isArray(t) ? Y.fromNumberArray(t) : Y.toLocalBufferType(t), this.position = this.buffer.byteLength);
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
      const n = Y.allocate(Le.BUFFER_SIZE + this.buffer.length);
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
    t = t || {}, this.sub_type === Le.SUBTYPE_VECTOR && Zr(this);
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
    if (this.sub_type === Le.SUBTYPE_UUID)
      return new Mt(this.buffer.subarray(0, this.position));
    throw new J(`Binary sub_type "${this.sub_type}" (${typeof this.sub_type}) is not supported for converting to UUID. Only 0x${Le.SUBTYPE_UUID.toString(16).padStart(2, "0")} is currently supported.`);
  }
  static createFromHexString(t, a) {
    return new Le(Y.fromHex(t), a);
  }
  static createFromBase64(t, a) {
    return new Le(Y.fromBase64(t), a);
  }
  static fromExtendedJSON(t, a) {
    a = a || {};
    let n, i;
    if ("$binary" in t ? a.legacy && typeof t.$binary == "string" && "$type" in t ? (i = t.$type ? parseInt(t.$type, 16) : 0, n = Y.fromBase64(t.$binary)) : typeof t.$binary != "string" && (i = t.$binary.subType ? parseInt(t.$binary.subType, 16) : 0, n = Y.fromBase64(t.$binary.base64)) : "$uuid" in t && (i = 4, n = Mt.bytesFromString(t.$uuid)), !n)
      throw new J(`Unexpected Binary Extended JSON format ${JSON.stringify(t)}`);
    return i === ho ? new Mt(n) : new Le(n, i);
  }
  inspect(t, a, n) {
    n ?? (n = hr);
    const i = Y.toBase64(this.buffer.subarray(0, this.position)), s = n(i, a), o = n(this.sub_type, a);
    return `Binary.createFromBase64(${s}, ${o})`;
  }
  toInt8Array() {
    if (this.sub_type !== Le.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Le.VECTOR_TYPE.Int8)
      throw new J("Binary datatype field is not Int8");
    return Zr(this), new Int8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toFloat32Array() {
    if (this.sub_type !== Le.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Le.VECTOR_TYPE.Float32)
      throw new J("Binary datatype field is not Float32");
    Zr(this);
    const t = new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
    return _e.isBigEndian && Y.swap32(t), new Float32Array(t.buffer);
  }
  toPackedBits() {
    if (this.sub_type !== Le.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Le.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    return Zr(this), new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toBits() {
    if (this.sub_type !== Le.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Le.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    Zr(this);
    const a = (this.length() - 2) * 8 - this.buffer[1], n = new Int8Array(a);
    for (let i = 0; i < n.length; i++) {
      const s = i / 8 | 0, o = this.buffer[s + 2], c = 7 - i % 8, f = o >> c & 1;
      n[i] = f;
    }
    return n;
  }
  static fromInt8Array(t) {
    const a = Y.allocate(t.byteLength + 2);
    a[0] = Le.VECTOR_TYPE.Int8, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2);
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Zr(i), i;
  }
  static fromFloat32Array(t) {
    const a = Y.allocate(t.byteLength + 2);
    a[0] = Le.VECTOR_TYPE.Float32, a[1] = 0;
    const n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    a.set(n, 2), _e.isBigEndian && Y.swap32(new Uint8Array(a.buffer, 2));
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Zr(i), i;
  }
  static fromPackedBits(t, a = 0) {
    const n = Y.allocate(t.byteLength + 2);
    n[0] = Le.VECTOR_TYPE.PackedBit, n[1] = a, n.set(t, 2);
    const i = new this(n, this.SUBTYPE_VECTOR);
    return Zr(i), i;
  }
  static fromBits(t) {
    const a = t.length + 7 >>> 3, n = new Uint8Array(a + 2);
    n[0] = Le.VECTOR_TYPE.PackedBit;
    const i = t.length % 8;
    n[1] = i === 0 ? 0 : 8 - i;
    for (let s = 0; s < t.length; s++) {
      const o = s >>> 3, c = t[s];
      if (c !== 0 && c !== 1)
        throw new J(`Invalid bit value at ${s}: must be 0 or 1, found ${t[s]}`);
      if (c === 0)
        continue;
      const f = 7 - s % 8;
      n[o + 2] |= c << f;
    }
    return new this(n, Le.SUBTYPE_VECTOR);
  }
};
oe(Le, "BSON_BINARY_SUBTYPE_DEFAULT", 0), oe(Le, "BUFFER_SIZE", 256), oe(Le, "SUBTYPE_DEFAULT", 0), oe(Le, "SUBTYPE_FUNCTION", 1), oe(Le, "SUBTYPE_BYTE_ARRAY", 2), oe(Le, "SUBTYPE_UUID_OLD", 3), oe(Le, "SUBTYPE_UUID", 4), oe(Le, "SUBTYPE_MD5", 5), oe(Le, "SUBTYPE_ENCRYPTED", 6), oe(Le, "SUBTYPE_COLUMN", 7), oe(Le, "SUBTYPE_SENSITIVE", 8), oe(Le, "SUBTYPE_VECTOR", 9), oe(Le, "SUBTYPE_USER_DEFINED", 128), oe(Le, "VECTOR_TYPE", Object.freeze({
  Int8: 3,
  Float32: 39,
  PackedBit: 16
}));
let wt = Le;
function Zr(e) {
  if (e.sub_type !== wt.SUBTYPE_VECTOR)
    return;
  const r = e.position, t = e.buffer[0], a = e.buffer[1];
  if ((t === wt.VECTOR_TYPE.Float32 || t === wt.VECTOR_TYPE.Int8) && a !== 0)
    throw new J("Invalid Vector: padding must be zero for int8 and float32 vectors");
  if (t === wt.VECTOR_TYPE.Float32 && r !== 0 && r - 2 !== 0 && (r - 2) % 4 !== 0)
    throw new J("Invalid Vector: Float32 vector must contain a multiple of 4 bytes");
  if (t === wt.VECTOR_TYPE.PackedBit && a !== 0 && r === 2)
    throw new J("Invalid Vector: padding must be zero for packed bit vectors that are empty");
  if (t === wt.VECTOR_TYPE.PackedBit && a > 7)
    throw new J(`Invalid Vector: padding must be a value between 0 and 7. found: ${a}`);
}
const Ks = 16, Bk = /^[0-9A-F]{32}$/i, Ck = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
class Mt extends wt {
  constructor(r) {
    let t;
    if (r == null)
      t = Mt.generate();
    else if (r instanceof Mt)
      t = Y.toLocalBufferType(new Uint8Array(r.buffer));
    else if (ArrayBuffer.isView(r) && r.byteLength === Ks)
      t = Y.toLocalBufferType(r);
    else if (typeof r == "string")
      t = Mt.bytesFromString(r);
    else
      throw new J("Argument passed in UUID constructor must be a UUID, a 16 byte Buffer or a 32/36 character hex string (dashes excluded/included, format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).");
    super(t, ho);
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
    if (r instanceof Mt)
      return Y.equals(r.id, this.id);
    try {
      return Y.equals(new Mt(r).id, this.id);
    } catch {
      return !1;
    }
  }
  toBinary() {
    return new wt(this.id, wt.SUBTYPE_UUID);
  }
  static generate() {
    const r = Y.randomBytes(Ks);
    return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, r;
  }
  static isValid(r) {
    return r ? typeof r == "string" ? Mt.isValidUUIDString(r) : kn(r) ? r.byteLength === Ks : r._bsontype === "Binary" && r.sub_type === this.SUBTYPE_UUID && r.buffer.byteLength === 16 : !1;
  }
  static createFromHexString(r) {
    const t = Mt.bytesFromString(r);
    return new Mt(t);
  }
  static createFromBase64(r) {
    return new Mt(Y.fromBase64(r));
  }
  static bytesFromString(r) {
    if (!Mt.isValidUUIDString(r))
      throw new J("UUID string representation must be 32 hex digits or canonical hyphenated representation");
    return Y.fromHex(r.replace(/-/g, ""));
  }
  static isValidUUIDString(r) {
    return Bk.test(r) || Ck.test(r);
  }
  inspect(r, t, a) {
    return a ?? (a = hr), `new UUID(${a(this.toHexString(), t)})`;
  }
}
class ka extends dr {
  constructor(t, a) {
    super();
    oe(this, "code");
    oe(this, "scope");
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
    return new ka(t.$code, t.$scope);
  }
  inspect(t, a, n) {
    n ?? (n = hr);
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
function Iu(e) {
  return e != null && typeof e == "object" && "$id" in e && e.$id != null && "$ref" in e && typeof e.$ref == "string" && (!("$db" in e) || "$db" in e && typeof e.$db == "string");
}
class sa extends dr {
  constructor(t, a, n, i) {
    super();
    oe(this, "collection");
    oe(this, "oid");
    oe(this, "db");
    oe(this, "fields");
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
    return delete a.$ref, delete a.$id, delete a.$db, new sa(t.$ref, t.$id, t.$db, a);
  }
  inspect(t, a, n) {
    n ?? (n = hr);
    const i = [
      n(this.namespace, a),
      n(this.oid, a),
      ...this.db ? [n(this.db, a)] : [],
      ...Object.keys(this.fields).length > 0 ? [n(this.fields, a)] : []
    ];
    return i[1] = n === hr ? `new ObjectId(${i[1]})` : i[1], `new DBRef(${i.join(", ")})`;
  }
}
function Bu(e) {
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
function Dk(e, r) {
  r = r ?? 10;
  const t = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, r);
  return new RegExp(`[^-+${t}]`, "i").test(e) ? !1 : e;
}
let yr;
try {
  yr = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
} catch {
}
const Oc = 65536, Nk = 1 << 24, dn = Oc * Oc, Cu = dn * dn, Pc = Cu / 2, Rc = {}, Lc = {}, Ok = 20, Pk = /^(\+?0|(\+|-)?[1-9][0-9]*)$/, K = class K extends dr {
  constructor(t = 0, a, n) {
    super();
    oe(this, "high");
    oe(this, "low");
    oe(this, "unsigned");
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
    return a ? (t >>>= 0, (s = 0 <= t && t < 256) && (i = Lc[t], i) ? i : (n = K.fromBits(t, (t | 0) < 0 ? -1 : 0, !0), s && (Lc[t] = n), n)) : (t |= 0, (s = -128 <= t && t < 128) && (i = Rc[t], i) ? i : (n = K.fromBits(t, t < 0 ? -1 : 0, !1), s && (Rc[t] = n), n));
  }
  static fromNumber(t, a) {
    if (isNaN(t))
      return a ? K.UZERO : K.ZERO;
    if (a) {
      if (t < 0)
        return K.UZERO;
      if (t >= Cu)
        return K.MAX_UNSIGNED_VALUE;
    } else {
      if (t <= -Pc)
        return K.MIN_VALUE;
      if (t + 1 >= Pc)
        return K.MAX_VALUE;
    }
    return t < 0 ? K.fromNumber(-t, a).neg() : K.fromBits(t % dn | 0, t / dn | 0, a);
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
    for (let c = 0; c < t.length; c += 8) {
      const f = Math.min(8, t.length - c), l = parseInt(t.substring(c, c + f), n);
      if (f < 8) {
        const u = K.fromNumber(Math.pow(n, f));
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
    if (!Dk(t, n))
      throw new J(`Input: '${t}' contains invalid characters for radix: ${n}`);
    const s = Bu(t), o = K._fromString(s, i, n);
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
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, o = t.high >>> 16, c = t.high & 65535, f = t.low >>> 16, l = t.low & 65535;
    let u = 0, d = 0, h = 0, m = 0;
    return m += s + l, h += m >>> 16, m &= 65535, h += i + f, d += h >>> 16, h &= 65535, d += n + c, u += d >>> 16, d &= 65535, u += a + o, u &= 65535, K.fromBits(h << 16 | m, u << 16 | d, this.unsigned);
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
    if (yr) {
      if (!this.unsigned && this.high === -2147483648 && t.low === -1 && t.high === -1)
        return this;
      const s = (this.unsigned ? yr.div_u : yr.div_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(s, yr.get_high(), this.unsigned);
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
      let c = K.fromNumber(a), f = c.mul(t);
      for (; f.isNegative() || f.gt(n); )
        a -= o, c = K.fromNumber(a, this.unsigned), f = c.mul(t);
      c.isZero() && (c = K.ONE), i = i.add(c), n = n.sub(f);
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
    if (K.isLong(t) || (t = K.fromValue(t)), yr) {
      const a = (this.unsigned ? yr.rem_u : yr.rem_s)(this.low, this.high, t.low, t.high);
      return K.fromBits(a, yr.get_high(), this.unsigned);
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
    if (K.isLong(t) || (t = K.fromValue(t)), yr) {
      const p = yr.mul(this.low, this.high, t.low, t.high);
      return K.fromBits(p, yr.get_high(), this.unsigned);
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
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, o = t.high >>> 16, c = t.high & 65535, f = t.low >>> 16, l = t.low & 65535;
    let u = 0, d = 0, h = 0, m = 0;
    return m += s * l, h += m >>> 16, m &= 65535, h += i * l, d += h >>> 16, h &= 65535, h += s * f, d += h >>> 16, h &= 65535, d += n * l, u += d >>> 16, d &= 65535, d += i * f, u += d >>> 16, d &= 65535, d += s * c, u += d >>> 16, d &= 65535, u += a * l + n * f + i * c + s * o, u &= 65535, K.fromBits(h << 16 | m, u << 16 | d, this.unsigned);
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
    return this.unsigned ? (this.high >>> 0) * dn + (this.low >>> 0) : this.high * dn + (this.low >>> 0);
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
        const s = K.fromNumber(t), o = this.div(s), c = o.mul(s).sub(this);
        return o.toString(t) + c.toInt().toString(t);
      } else
        return "-" + this.neg().toString(t);
    const a = K.fromNumber(Math.pow(t, 6), this.unsigned);
    let n = this, i = "";
    for (; ; ) {
      const s = n.div(a);
      let c = (n.sub(s.mul(a)).toInt() >>> 0).toString(t);
      if (n = s, n.isZero())
        return c + i;
      for (; c.length < 6; )
        c = "0" + c;
      i = "" + c + i;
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
    if (t.$numberLong.length > Ok)
      throw new J("$numberLong string is too long");
    if (!Pk.test(t.$numberLong))
      throw new J(`$numberLong string "${t.$numberLong}" is in an invalid format`);
    if (n) {
      const o = BigInt(t.$numberLong);
      return BigInt.asIntN(64, o);
    }
    const s = K.fromString(t.$numberLong);
    return i ? s.toNumber() : s;
  }
  inspect(t, a, n) {
    n ?? (n = hr);
    const i = n(this.toString(), a), s = this.unsigned ? `, ${n(this.unsigned, a)}` : "";
    return `new Long(${i}${s})`;
  }
};
oe(K, "TWO_PWR_24", K.fromInt(Nk)), oe(K, "MAX_UNSIGNED_VALUE", K.fromBits(-1, -1, !0)), oe(K, "ZERO", K.fromInt(0)), oe(K, "UZERO", K.fromInt(0, !0)), oe(K, "ONE", K.fromInt(1)), oe(K, "UONE", K.fromInt(1, !0)), oe(K, "NEG_ONE", K.fromInt(-1)), oe(K, "MAX_VALUE", K.fromBits(-1, 2147483647, !1)), oe(K, "MIN_VALUE", K.fromBits(0, -2147483648, !1));
let ve = K;
const Rk = /^(\+|-)?(\d+|(\d*\.\d*))?(E|e)?([-+])?(\d+)?$/, Lk = /^(\+|-)?(Infinity|inf)$/i, Mk = /^(\+|-)?NaN$/i, an = 6111, Un = -6176, Mc = 6176, Uc = 34, Js = Y.fromNumberArray([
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
].reverse()), $c = Y.fromNumberArray([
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
].reverse()), zc = Y.fromNumberArray([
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
].reverse()), Uk = /^([-+])?(\d+)?$/, $k = 31, Wc = 16383, zk = 30, Wk = 31;
function Hc(e) {
  return !isNaN(parseInt(e, 10));
}
function Hk(e) {
  const r = ve.fromNumber(1e9);
  let t = ve.fromNumber(0);
  if (!e.parts[0] && !e.parts[1] && !e.parts[2] && !e.parts[3])
    return { quotient: e, rem: t };
  for (let a = 0; a <= 3; a++)
    t = t.shiftLeft(32), t = t.add(new ve(e.parts[a], 0)), e.parts[a] = t.div(r).low, t = t.modulo(r);
  return { quotient: e, rem: t };
}
function Vk(e, r) {
  if (!e && !r)
    return { high: ve.fromNumber(0), low: ve.fromNumber(0) };
  const t = e.shiftRightUnsigned(32), a = new ve(e.getLowBits(), 0), n = r.shiftRightUnsigned(32), i = new ve(r.getLowBits(), 0);
  let s = t.multiply(n), o = t.multiply(i);
  const c = a.multiply(n);
  let f = a.multiply(i);
  return s = s.add(o.shiftRightUnsigned(32)), o = new ve(o.getLowBits(), 0).add(c).add(f.shiftRightUnsigned(32)), s = s.add(o.shiftRightUnsigned(32)), f = o.shiftLeft(32).add(new ve(f.getLowBits(), 0)), { high: s, low: f };
}
function jk(e, r) {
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
function Ar(e, r) {
  throw new J(`"${e}" is not a valid Decimal128 string - ${r}`);
}
class Kt extends dr {
  constructor(t) {
    super();
    oe(this, "bytes");
    if (typeof t == "string")
      this.bytes = Kt.fromString(t).bytes;
    else if (t instanceof Uint8Array || kn(t)) {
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
    return Kt._fromString(t, { allowRounding: !1 });
  }
  static fromStringWithRounding(t) {
    return Kt._fromString(t, { allowRounding: !0 });
  }
  static _fromString(t, a) {
    let n = !1, i = !1, s = !1, o = !1, c = 0, f = 0, l = 0, u = 0, d = 0;
    const h = [0];
    let m = 0, p = 0, x = 0, w = 0, v = new ve(0, 0), g = new ve(0, 0), y = 0, _ = 0;
    if (t.length >= 7e3)
      throw new J("" + t + " not a valid Decimal128 string");
    const S = t.match(Rk), E = t.match(Lk), R = t.match(Mk);
    if (!S && !E && !R || t.length === 0)
      throw new J("" + t + " not a valid Decimal128 string");
    if (S) {
      const N = S[2], W = S[4], se = S[5], z = S[6];
      W && z === void 0 && Ar(t, "missing exponent power"), W && N === void 0 && Ar(t, "missing exponent base"), W === void 0 && (se || z) && Ar(t, "missing e before exponent");
    }
    if ((t[_] === "+" || t[_] === "-") && (i = !0, n = t[_++] === "-"), !Hc(t[_]) && t[_] !== ".") {
      if (t[_] === "i" || t[_] === "I")
        return new Kt(n ? $c : zc);
      if (t[_] === "N")
        return new Kt(Js);
    }
    for (; Hc(t[_]) || t[_] === "."; ) {
      if (t[_] === ".") {
        s && Ar(t, "contains multiple periods"), s = !0, _ = _ + 1;
        continue;
      }
      m < Uc && (t[_] !== "0" || o) && (o || (d = f), o = !0, h[p++] = parseInt(t[_], 10), m = m + 1), o && (l = l + 1), s && (u = u + 1), f = f + 1, _ = _ + 1;
    }
    if (s && !f)
      throw new J("" + t + " not a valid Decimal128 string");
    if (t[_] === "e" || t[_] === "E") {
      const N = t.substr(++_).match(Uk);
      if (!N || !N[2])
        return new Kt(Js);
      w = parseInt(N[0], 10), _ = _ + N[0].length;
    }
    if (t[_])
      return new Kt(Js);
    if (!m)
      h[0] = 0, l = 1, m = 1, c = 0;
    else if (x = m - 1, c = l, c !== 1)
      for (; t[d + c - 1 + Number(i) + Number(s)] === "0"; )
        c = c - 1;
    for (w <= u && u > w + 16384 ? w = Un : w = w - u; w > an; ) {
      if (x = x + 1, x >= Uc) {
        if (c === 0) {
          w = an;
          break;
        }
        Ar(t, "overflow");
      }
      w = w - 1;
    }
    if (a.allowRounding) {
      for (; w < Un || m < l; ) {
        if (x === 0 && c < m) {
          w = Un, c = 0;
          break;
        }
        if (m < l ? l = l - 1 : x = x - 1, w < an)
          w = w + 1;
        else {
          if (h.join("").match(/^0+$/)) {
            w = an;
            break;
          }
          Ar(t, "overflow");
        }
      }
      if (x + 1 < c) {
        let N = f;
        s && (d = d + 1, N = N + 1), i && (d = d + 1, N = N + 1);
        const W = parseInt(t[d + x + 1], 10);
        let se = 0;
        if (W >= 5 && (se = 1, W === 5)) {
          se = h[x] % 2 === 1 ? 1 : 0;
          for (let z = d + x + 2; z < N; z++)
            if (parseInt(t[z], 10)) {
              se = 1;
              break;
            }
        }
        if (se) {
          let z = x;
          for (; z >= 0 && ++h[z] > 9; z--)
            if (h[z] = 0, z === 0)
              if (w < an)
                w = w + 1, h[z] = 1;
              else
                return new Kt(n ? $c : zc);
        }
      }
    } else {
      for (; w < Un || m < l; ) {
        if (x === 0) {
          if (c === 0) {
            w = Un;
            break;
          }
          Ar(t, "exponent underflow");
        }
        m < l ? (t[l - 1 + Number(i) + Number(s)] !== "0" && c !== 0 && Ar(t, "inexact rounding"), l = l - 1) : (h[x] !== 0 && Ar(t, "inexact rounding"), x = x - 1), w < an ? w = w + 1 : Ar(t, "overflow");
      }
      x + 1 < c && (s && (d = d + 1), i && (d = d + 1), parseInt(t[d + x + 1], 10) !== 0 && Ar(t, "inexact rounding"));
    }
    if (v = ve.fromNumber(0), g = ve.fromNumber(0), c === 0)
      v = ve.fromNumber(0), g = ve.fromNumber(0);
    else if (x < 17) {
      let N = 0;
      for (g = ve.fromNumber(h[N++]), v = new ve(0, 0); N <= x; N++)
        g = g.multiply(ve.fromNumber(10)), g = g.add(ve.fromNumber(h[N]));
    } else {
      let N = 0;
      for (v = ve.fromNumber(h[N++]); N <= x - 17; N++)
        v = v.multiply(ve.fromNumber(10)), v = v.add(ve.fromNumber(h[N]));
      for (g = ve.fromNumber(h[N++]); N <= x; N++)
        g = g.multiply(ve.fromNumber(10)), g = g.add(ve.fromNumber(h[N]));
    }
    const F = Vk(v, ve.fromString("100000000000000000"));
    F.low = F.low.add(g), jk(F.low, g) && (F.high = F.high.add(ve.fromNumber(1))), y = w + Mc;
    const A = { low: ve.fromNumber(0), high: ve.fromNumber(0) };
    F.high.shiftRightUnsigned(49).and(ve.fromNumber(1)).equals(ve.fromNumber(1)) ? (A.high = A.high.or(ve.fromNumber(3).shiftLeft(61)), A.high = A.high.or(ve.fromNumber(y).and(ve.fromNumber(16383).shiftLeft(47))), A.high = A.high.or(F.high.and(ve.fromNumber(140737488355327)))) : (A.high = A.high.or(ve.fromNumber(y & 16383).shiftLeft(49)), A.high = A.high.or(F.high.and(ve.fromNumber(562949953421311)))), A.low = F.low, n && (A.high = A.high.or(ve.fromString("9223372036854775808")));
    const P = Y.allocateUnsafe(16);
    return _ = 0, P[_++] = A.low.low & 255, P[_++] = A.low.low >> 8 & 255, P[_++] = A.low.low >> 16 & 255, P[_++] = A.low.low >> 24 & 255, P[_++] = A.low.high & 255, P[_++] = A.low.high >> 8 & 255, P[_++] = A.low.high >> 16 & 255, P[_++] = A.low.high >> 24 & 255, P[_++] = A.high.low & 255, P[_++] = A.high.low >> 8 & 255, P[_++] = A.high.low >> 16 & 255, P[_++] = A.high.low >> 24 & 255, P[_++] = A.high.high & 255, P[_++] = A.high.high >> 8 & 255, P[_++] = A.high.high >> 16 & 255, P[_++] = A.high.high >> 24 & 255, new Kt(P);
  }
  toString() {
    let t, a = 0;
    const n = new Array(36);
    for (let _ = 0; _ < n.length; _++)
      n[_] = 0;
    let i = 0, s = !1, o, c = { parts: [0, 0, 0, 0] }, f, l;
    const u = [];
    i = 0;
    const d = this.bytes, h = d[i++] | d[i++] << 8 | d[i++] << 16 | d[i++] << 24, m = d[i++] | d[i++] << 8 | d[i++] << 16 | d[i++] << 24, p = d[i++] | d[i++] << 8 | d[i++] << 16 | d[i++] << 24, x = d[i++] | d[i++] << 8 | d[i++] << 16 | d[i++] << 24;
    i = 0, {
      low: new ve(h, m),
      high: new ve(p, x)
    }.high.lessThan(ve.ZERO) && u.push("-");
    const v = x >> 26 & $k;
    if (v >> 3 === 3) {
      if (v === zk)
        return u.join("") + "Infinity";
      if (v === Wk)
        return "NaN";
      t = x >> 15 & Wc, o = 8 + (x >> 14 & 1);
    } else
      o = x >> 14 & 7, t = x >> 17 & Wc;
    const g = t - Mc;
    if (c.parts[0] = (x & 16383) + ((o & 15) << 14), c.parts[1] = p, c.parts[2] = m, c.parts[3] = h, c.parts[0] === 0 && c.parts[1] === 0 && c.parts[2] === 0 && c.parts[3] === 0)
      s = !0;
    else
      for (l = 3; l >= 0; l--) {
        let _ = 0;
        const S = Hk(c);
        if (c = S.quotient, _ = S.rem.low, !!_)
          for (f = 8; f >= 0; f--)
            n[l * 9 + f] = _ % 10, _ = Math.floor(_ / 10);
      }
    if (s)
      a = 1, n[i] = 0;
    else
      for (a = 36; !n[i]; )
        a = a - 1, i = i + 1;
    const y = a - 1 + g;
    if (y >= 34 || y <= -7 || g > 0) {
      if (a > 34)
        return u.push("0"), g > 0 ? u.push(`E+${g}`) : g < 0 && u.push(`E${g}`), u.join("");
      u.push(`${n[i++]}`), a = a - 1, a && u.push(".");
      for (let _ = 0; _ < a; _++)
        u.push(`${n[i++]}`);
      u.push("E"), y > 0 ? u.push(`+${y}`) : u.push(`${y}`);
    } else if (g >= 0)
      for (let _ = 0; _ < a; _++)
        u.push(`${n[i++]}`);
    else {
      let _ = a + g;
      if (_ > 0)
        for (let S = 0; S < _; S++)
          u.push(`${n[i++]}`);
      else
        u.push("0");
      for (u.push("."); _++ < 0; )
        u.push("0");
      for (let S = 0; S < a - Math.max(_ - 1, 0); S++)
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
    return Kt.fromString(t.$numberDecimal);
  }
  inspect(t, a, n) {
    return n ?? (n = hr), `new Decimal128(${n(this.toString(), a)})`;
  }
}
class Ir extends dr {
  constructor(t) {
    super();
    oe(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t;
  }
  get _bsontype() {
    return "Double";
  }
  static fromString(t) {
    const a = Number(t);
    if (t === "NaN")
      return new Ir(NaN);
    if (t === "Infinity")
      return new Ir(1 / 0);
    if (t === "-Infinity")
      return new Ir(-1 / 0);
    if (!Number.isFinite(a))
      throw new J(`Input: ${t} is not representable as a Double`);
    if (t.trim() !== t)
      throw new J(`Input: '${t}' contains whitespace`);
    if (t === "")
      throw new J("Input is an empty string");
    if (/[^-0-9.+eE]/.test(t))
      throw new J(`Input: '${t}' is not in decimal or exponential notation`);
    return new Ir(a);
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
    return a && a.relaxed ? n : new Ir(n);
  }
  inspect(t, a, n) {
    return n ?? (n = hr), `new Double(${n(this.value, a)})`;
  }
}
class Sa extends dr {
  constructor(t) {
    super();
    oe(this, "value");
    t instanceof Number && (t = t.valueOf()), this.value = +t | 0;
  }
  get _bsontype() {
    return "Int32";
  }
  static fromString(t) {
    const a = Bu(t), n = Number(t);
    if (Ni < n)
      throw new J(`Input: '${t}' is larger than the maximum value for Int32`);
    if (Oi > n)
      throw new J(`Input: '${t}' is smaller than the minimum value for Int32`);
    if (Number.isSafeInteger(n)) {
      if (n.toString() !== a)
        throw new J(`Input: '${t}' is not a valid Int32 string`);
    } else throw new J(`Input: '${t}' is not a safe integer`);
    return new Sa(n);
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
    return a && a.relaxed ? parseInt(t.$numberInt, 10) : new Sa(t.$numberInt);
  }
  inspect(t, a, n) {
    return n ?? (n = hr), `new Int32(${n(this.value, a)})`;
  }
}
class In extends dr {
  get _bsontype() {
    return "MaxKey";
  }
  toExtendedJSON() {
    return { $maxKey: 1 };
  }
  static fromExtendedJSON() {
    return new In();
  }
  inspect() {
    return "new MaxKey()";
  }
}
class Bn extends dr {
  get _bsontype() {
    return "MinKey";
  }
  toExtendedJSON() {
    return { $minKey: 1 };
  }
  static fromExtendedJSON() {
    return new Bn();
  }
  inspect() {
    return "new MinKey()";
  }
}
const $n = /* @__PURE__ */ new WeakMap(), ir = [];
for (let e = 0; e < 256; e++)
  ir.push(e.toString(16).padStart(2, "0"));
const Cs = new Int8Array(103);
for (let e = 48; e <= 57; e++)
  Cs[e] = e - 48;
for (let e = 65; e <= 70; e++)
  Cs[e] = e - 55;
for (let e = 97; e <= 102; e++)
  Cs[e] = e - 87;
var i, s, o, c;
const Xe = class Xe extends dr {
  constructor(t, a) {
    super();
    oe(this, "i0");
    oe(this, "i1");
    oe(this, "i2");
    oe(this, "i3");
    if (typeof a == "number") {
      this.setFromBytes(t, a);
      return;
    }
    let n;
    if (typeof t == "object" && t && "id" in t) {
      if (Xe.is(t) && typeof t.i0 == "number" && typeof t.i1 == "number" && typeof t.i2 == "number" && typeof t.i3 == "number") {
        this.i0 = t.i0, this.i1 = t.i1, this.i2 = t.i2, this.i3 = t.i3;
        return;
      }
      if (typeof t.id != "string" && !ArrayBuffer.isView(t.id))
        throw new J("Argument passed in must have an id that is of type string or Buffer");
      "toHexString" in t && typeof t.toHexString == "function" ? n = Y.fromHex(t.toHexString()) : n = t.id;
    } else
      n = t;
    if (n == null) {
      const i = Math.floor(Date.now() / 1e3), s = Xe.getInc(), o = Xe.PROCESS_UNIQUE ?? (Xe.PROCESS_UNIQUE = Y.randomBytes(5));
      this.i0 = i >>> 8 & 16777215, this.i1 = (i & 255) << 16 | o[0] << 8 | o[1], this.i2 = o[2] << 16 | o[3] << 8 | o[4], this.i3 = s & 16777215;
    } else if (ArrayBuffer.isView(n) && n.byteLength === 12)
      this.setFromBytes(n instanceof Uint8Array ? n : Y.toLocalBufferType(n));
    else if (typeof n == "string")
      if (Xe.validateHexString(n))
        this.setFromHex(n), Xe.cacheHexString && $n.set(this, n);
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
    const a = Cs;
    this.i0 = a[t.charCodeAt(0)] << 20 | a[t.charCodeAt(1)] << 16 | a[t.charCodeAt(2)] << 12 | a[t.charCodeAt(3)] << 8 | a[t.charCodeAt(4)] << 4 | a[t.charCodeAt(5)], this.i1 = a[t.charCodeAt(6)] << 20 | a[t.charCodeAt(7)] << 16 | a[t.charCodeAt(8)] << 12 | a[t.charCodeAt(9)] << 8 | a[t.charCodeAt(10)] << 4 | a[t.charCodeAt(11)], this.i2 = a[t.charCodeAt(12)] << 20 | a[t.charCodeAt(13)] << 16 | a[t.charCodeAt(14)] << 12 | a[t.charCodeAt(15)] << 8 | a[t.charCodeAt(16)] << 4 | a[t.charCodeAt(17)], this.i3 = a[t.charCodeAt(18)] << 20 | a[t.charCodeAt(19)] << 16 | a[t.charCodeAt(20)] << 12 | a[t.charCodeAt(21)] << 8 | a[t.charCodeAt(22)] << 4 | a[t.charCodeAt(23)];
  }
  get id() {
    const t = Y.allocateUnsafe(12);
    return t[0] = this.i0 >>> 16 & 255, t[1] = this.i0 >>> 8 & 255, t[2] = this.i0 & 255, t[3] = this.i1 >>> 16 & 255, t[4] = this.i1 >>> 8 & 255, t[5] = this.i1 & 255, t[6] = this.i2 >>> 16 & 255, t[7] = this.i2 >>> 8 & 255, t[8] = this.i2 & 255, t[9] = this.i3 >>> 16 & 255, t[10] = this.i3 >>> 8 & 255, t[11] = this.i3 & 255, t;
  }
  set id(t) {
    const a = t instanceof Uint8Array ? t : Y.toLocalBufferType(t);
    this.setFromBytes(a), Xe.cacheHexString && $n.set(this, Y.toHex(a));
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
    if (Xe.cacheHexString) {
      const o = $n.get(this);
      if (o)
        return o;
    }
    const t = this.i0, a = this.i1, n = this.i2, i = this.i3, s = ir[t >>> 16 & 255] + ir[t >>> 8 & 255] + ir[t & 255] + ir[a >>> 16 & 255] + ir[a >>> 8 & 255] + ir[a & 255] + ir[n >>> 16 & 255] + ir[n >>> 8 & 255] + ir[n & 255] + ir[i >>> 16 & 255] + ir[i >>> 8 & 255] + ir[i & 255];
    return Xe.cacheHexString && $n.set(this, s), s;
  }
  static getInc() {
    return Xe.index = (Xe.index + 1) % 16777216;
  }
  static generate(t) {
    typeof t != "number" && (t = Math.floor(Date.now() / 1e3));
    const a = Xe.getInc(), n = Y.allocateUnsafe(12);
    _e.setInt32BE(n, 0, t);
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
    if (Xe.is(t) && typeof t.i0 == "number" && typeof t.i1 == "number" && typeof t.i2 == "number" && typeof t.i3 == "number")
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
    return new Xe();
  }
  serializeInto(t, a) {
    return t[a] = this.i0 >>> 16 & 255, t[a + 1] = this.i0 >>> 8 & 255, t[a + 2] = this.i0 & 255, t[a + 3] = this.i1 >>> 16 & 255, t[a + 4] = this.i1 >>> 8 & 255, t[a + 5] = this.i1 & 255, t[a + 6] = this.i2 >>> 16 & 255, t[a + 7] = this.i2 >>> 8 & 255, t[a + 8] = this.i2 & 255, t[a + 9] = this.i3 >>> 16 & 255, t[a + 10] = this.i3 >>> 8 & 255, t[a + 11] = this.i3 & 255, 12;
  }
  static createFromTime(t) {
    const a = Y.allocate(12);
    for (let n = 11; n >= 4; n--)
      a[n] = 0;
    return _e.setInt32BE(a, 0, t), new Xe(a);
  }
  static createFromHexString(t) {
    if ((t == null ? void 0 : t.length) !== 24)
      throw new J("hex string must be 24 characters");
    return new Xe(Y.fromHex(t));
  }
  static createFromBase64(t) {
    if ((t == null ? void 0 : t.length) !== 16)
      throw new J("base64 string must be 16 characters");
    return new Xe(Y.fromBase64(t));
  }
  static isValid(t) {
    if (t == null)
      return !1;
    if (typeof t == "string")
      return Xe.validateHexString(t);
    try {
      return new Xe(t), !0;
    } catch {
      return !1;
    }
  }
  toExtendedJSON() {
    return this.toHexString ? { $oid: this.toHexString() } : { $oid: this.toString("hex") };
  }
  static fromExtendedJSON(t) {
    return new Xe(t.$oid);
  }
  isCached() {
    return Xe.cacheHexString && $n.has(this);
  }
  inspect(t, a, n) {
    return n ?? (n = hr), `new ObjectId(${n(this.toHexString(), a)})`;
  }
};
oe(Xe, "index", 0), oe(Xe, "PROCESS_UNIQUE", null), oe(Xe, "resetState", () => {
  Xe.index = Math.floor(Math.random() * 16777216), Xe.PROCESS_UNIQUE = null;
}), (() => {
  Xe.resetState();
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
  a && ((c = n == null ? void 0 : n.addDeserializeCallback) == null || c.call(n, Xe.resetState));
})(), oe(Xe, "cacheHexString");
let Xa = Xe;
function Gk(e, r, t) {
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
    const { object: o, ignoreUndefined: c } = s;
    n.add(o), s.exit = !0, a.push(s), i += 5;
    const f = Array.isArray(o), l = !f && (o instanceof Map || As(o));
    let u = o;
    if (!f && !l && typeof (o == null ? void 0 : o.toBSON) == "function" && (u = o.toBSON()), f) {
      const d = u;
      for (let h = 0; h < d.length; h++)
        i += Zs(h.toString(), d[h], r, !0, c, a, n);
    } else if (l)
      for (const [d, h] of u)
        i += Zs(d, h, r, !1, c, a, n);
    else
      for (const d of Object.keys(u))
        i += Zs(d, u[d], r, !1, c, a, n);
  }
  return i;
}
function Zs(e, r, t = !1, a = !1, n = !1, i, s) {
  switch (typeof (r == null ? void 0 : r.toBSON) == "function" && (r = r.toBSON()), typeof r) {
    case "string":
      return 1 + Y.utf8ByteLength(e) + 1 + 4 + Y.utf8ByteLength(r) + 1;
    case "number":
      return Math.floor(r) === r && r >= gu && r <= xu && !Object.is(r, -0) && r >= Oi && r <= Ni ? Y.utf8ByteLength(e) + 1 + 5 : Y.utf8ByteLength(e) + 1 + 9;
    case "undefined":
      return a || !n ? Y.utf8ByteLength(e) + 1 + 1 : 0;
    case "boolean":
      return Y.utf8ByteLength(e) + 1 + 2;
    case "object":
      if (r != null && typeof r._bsontype == "string" && r[Is] !== Di)
        throw new Bs();
      if (r == null || r._bsontype === "MinKey" || r._bsontype === "MaxKey")
        return Y.utf8ByteLength(e) + 1 + 1;
      if (r._bsontype === "ObjectId")
        return Y.utf8ByteLength(e) + 1 + 13;
      if (r instanceof Date || xs(r))
        return Y.utf8ByteLength(e) + 1 + 9;
      if (ArrayBuffer.isView(r) || r instanceof ArrayBuffer || so(r))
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
        return o.sub_type === wt.SUBTYPE_BYTE_ARRAY ? Y.utf8ByteLength(e) + 1 + (o.position + 1 + 4 + 1 + 4) : Y.utf8ByteLength(e) + 1 + (o.position + 1 + 4 + 1);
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
          if (r instanceof RegExp || ms(r))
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
function Xk(e) {
  return e.split("").sort().join("");
}
class Dr extends dr {
  constructor(t, a) {
    super();
    oe(this, "pattern");
    oe(this, "options");
    if (this.pattern = t, this.options = Xk(a ?? ""), this.pattern.indexOf("\0") !== -1)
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
        return new Dr(t.$regex, Dr.parseOptions(t.$options));
    if ("$regularExpression" in t)
      return new Dr(t.$regularExpression.pattern, Dr.parseOptions(t.$regularExpression.options));
    throw new J(`Unexpected BSONRegExp EJSON object form: ${JSON.stringify(t)}`);
  }
  inspect(t, a, n) {
    const i = gk(a) ?? ((c) => c);
    n ?? (n = hr);
    const s = i(n(this.pattern), "regexp"), o = i(n(this.options), "regexp");
    return `new BSONRegExp(${s}, ${o})`;
  }
}
class Cn extends dr {
  constructor(t) {
    super();
    oe(this, "value");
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
    return new Cn(t.$symbol);
  }
  inspect(t, a, n) {
    return n ?? (n = hr), `new BSONSymbol(${n(this.value, a)})`;
  }
}
const Yk = ve, da = class da extends Yk {
  get _bsontype() {
    return "Timestamp";
  }
  get [An]() {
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
    return new da(ve.fromInt(r, !0));
  }
  static fromNumber(r) {
    return new da(ve.fromNumber(r, !0));
  }
  static fromBits(r, t) {
    return new da({ i: r, t });
  }
  static fromString(r, t) {
    return new da(ve.fromString(r, !0, t));
  }
  toExtendedJSON() {
    return { $timestamp: { t: this.t, i: this.i } };
  }
  static fromExtendedJSON(r) {
    const t = ve.isLong(r.$timestamp.i) ? r.$timestamp.i.getLowBitsUnsigned() : r.$timestamp.i, a = ve.isLong(r.$timestamp.t) ? r.$timestamp.t.getLowBitsUnsigned() : r.$timestamp.t;
    return new da({ t: a, i: t });
  }
  inspect(r, t, a) {
    a ?? (a = hr);
    const n = a(this.t, t), i = a(this.i, t);
    return `new Timestamp({ t: ${n}, i: ${i} })`;
  }
};
oe(da, "MAX_VALUE", ve.MAX_UNSIGNED_VALUE);
let Sn = da;
const Kk = ve.fromNumber(xu), Jk = ve.fromNumber(gu);
function Du(e, r, t) {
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
  return Zk(e, a, r, t);
}
const Vc = /^\$ref$|^\$id$|^\$db$/;
function jc(e, r, t) {
  r === "__proto__" ? Object.defineProperty(e, r, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[r] = t;
}
function Gc(e) {
  if (Iu(e)) {
    const { $ref: r, $id: t, $db: a, ...n } = e;
    return new sa(r, t, a, n);
  }
  return e;
}
function Zk(e, r, t, a = !1) {
  t = { ...t };
  const n = t.fieldsAsRaw == null ? null : t.fieldsAsRaw, i = t.raw == null ? !1 : t.raw, s = typeof t.bsonRegExp == "boolean" ? t.bsonRegExp : !1, o = t.promoteBuffers ?? !1, c = t.promoteLongs ?? !0, f = t.promoteValues ?? !0, l = t.useBigInt64 ?? !1;
  if (l && !f)
    throw new J("Must either request bigint or Long for int64 deserialization");
  if (l && !c)
    throw new J("Must either request bigint or Long for int64 deserialization");
  const u = t.validation == null ? { utf8: !0 } : t.validation;
  let d = !0, h, m;
  const p = u.utf8;
  if (typeof p == "boolean")
    h = p;
  else {
    d = !1;
    const F = Object.keys(p).map(function(A) {
      return p[A];
    });
    if (F.length === 0)
      throw new J("UTF-8 validation setting cannot be empty");
    if (typeof F[0] != "boolean")
      throw new J("Invalid UTF-8 validation option, must specify boolean values");
    if (h = F[0], !F.every((A) => A === h))
      throw new J("Invalid UTF-8 validation option - keys must be all true or all false");
  }
  if (!d) {
    m = /* @__PURE__ */ new Set();
    for (const F of Object.keys(p))
      m.add(F);
  }
  const x = r;
  if (e.length < 5)
    throw new J("corrupt bson message < 5 bytes long");
  const w = _e.getInt32LE(e, r);
  if (r += 4, w < 5 || w > e.length)
    throw new J("corrupt bson message");
  const v = a ? [] : {};
  let g = 0, y = a ? !1 : null, _ = null, S = v, E = a;
  for (; ; ) {
    const F = e[r++];
    if (F === 0)
      if (_)
        if (r === _.lastIndex) {
          const z = _;
          _ = z.prev, _ === null ? (S = v, E = a) : (S = _.holdingDocument, E = _.isArray);
          let ee = z.holdingDocument;
          switch (z.elementType) {
            case ai:
              z.isPossibleDBRef && (ee = Gc(ee));
              break;
            case Gn:
              break;
            case qi:
              ee = new ka(z.functionString, z.holdingDocument);
              break;
            default:
              throw new J("Unexpected element type in frame stack");
          }
          jc(S, z.propertyName, ee);
          continue;
        } else
          throw _.elementType === Gn ? new J("corrupted array bson") : new J("Bad BSON Document: object not properly terminated");
      else
        break;
    let A = r;
    for (; e[A] !== 0 && A < e.length; )
      A++;
    if (A >= e.byteLength)
      throw new J("Bad BSON Document: illegal CString");
    const P = E ? _ !== null ? _.arrayIndex++ : g++ : Y.toUTF8(e, r, A, !1);
    let N;
    _ !== null ? N = _.validationSetting : d || m != null && m.has(P) ? N = h : N = !h, _ !== null ? _.isPossibleDBRef !== !1 && typeof P == "string" && P[0] === "$" && (_.isPossibleDBRef = Vc.test(P)) : y !== !1 && P[0] === "$" && (y = Vc.test(P));
    let W, se = !1;
    if (r = A + 1, F === wu) {
      const z = _e.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      W = Y.toUTF8(e, r, r + z - 1, N), r = r + z;
    } else if (F === vu)
      W = new Xa(e, r), r = r + 12;
    else if (F === ki && f === !1)
      W = new Sa(_e.getInt32LE(e, r)), r += 4;
    else if (F === ki)
      W = _e.getInt32LE(e, r), r += 4;
    else if (F === oo)
      W = _e.getFloat64LE(e, r), r += 8, f === !1 && (W = new Ir(W));
    else if (F === _u) {
      const z = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
      r += 8, W = new Date(new ve(z, ee).toNumber());
    } else if (F === yu) {
      if (e[r] !== 0 && e[r] !== 1)
        throw new J("illegal boolean type value");
      W = e[r++] === 1;
    } else if (F === ai) {
      const z = _e.getInt32LE(e, r);
      if (z < 5 || z > e.length - r)
        throw new J("bad embedded document length in bson");
      if (i || ((_ == null ? void 0 : _.raw) ?? !1))
        W = e.subarray(r, r + z), r = r + z;
      else {
        se = !0;
        const ee = {
          holdingDocument: {},
          elementType: ai,
          propertyName: P,
          functionString: null,
          lastIndex: r + z,
          isArray: !1,
          arrayIndex: 0,
          raw: !1,
          isPossibleDBRef: null,
          validationSetting: N,
          prev: _
        };
        _ = ee, S = ee.holdingDocument, E = !1, r = r + 4;
      }
    } else if (F === Gn) {
      const z = _e.getInt32LE(e, r);
      if (z < 5 || z > e.length - r)
        throw new J("bad embedded array length in bson");
      const ee = r + z, re = !!(n && n[P]) || ((_ == null ? void 0 : _.raw) ?? !1);
      se = !0;
      const Ue = {
        holdingDocument: [],
        elementType: Gn,
        propertyName: P,
        functionString: null,
        lastIndex: ee,
        isArray: !0,
        arrayIndex: 0,
        raw: re,
        isPossibleDBRef: !1,
        validationSetting: N,
        prev: _
      };
      _ = Ue, S = Ue.holdingDocument, E = !0, r = r + 4;
    } else if (F === wk)
      W = void 0;
    else if (F === fo)
      W = null;
    else if (F === uo)
      if (l)
        W = _e.getBigInt64LE(e, r), r += 8;
      else {
        const z = _e.getInt32LE(e, r), ee = _e.getInt32LE(e, r + 4);
        r += 8;
        const re = new ve(z, ee);
        c && f === !0 ? W = re.lessThanOrEqual(Kk) && re.greaterThanOrEqual(Jk) ? re.toNumber() : re : W = re;
      }
    else if (F === Eu) {
      const z = Y.allocateUnsafe(16);
      for (let ee = 0; ee < 16; ee++)
        z[ee] = e[r + ee];
      r = r + 16, W = new Kt(z);
    } else if (F === co) {
      let z = _e.getInt32LE(e, r);
      r += 4;
      const ee = z, re = e[r++];
      if (z < 0)
        throw new J("Negative binary type element size found");
      if (z > e.byteLength)
        throw new J("Binary type size larger than document size");
      if (re === wt.SUBTYPE_BYTE_ARRAY) {
        if (z = _e.getInt32LE(e, r), r += 4, z < 0)
          throw new J("Negative binary type element size found for subtype 0x02");
        if (z > ee - 4)
          throw new J("Binary type with subtype 0x02 contains too long binary size");
        if (z < ee - 4)
          throw new J("Binary type with subtype 0x02 contains too short binary size");
      }
      o && f ? W = Y.toLocalBufferType(e.subarray(r, r + z)) : (W = new wt(e.subarray(r, r + z), re), re === ho && Mt.isValid(W) && (W = W.toUUID())), r = r + z;
    } else if (F === gs && s === !1) {
      for (A = r; e[A] !== 0 && A < e.length; )
        A++;
      if (A >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const z = Y.toUTF8(e, r, A, !1);
      for (r = A + 1, A = r; e[A] !== 0 && A < e.length; )
        A++;
      if (A >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = Y.toUTF8(e, r, A, !1);
      r = A + 1;
      const re = new Array(ee.length);
      for (A = 0; A < ee.length; A++)
        switch (ee[A]) {
          case "m":
            re[A] = "m";
            break;
          case "s":
            re[A] = "g";
            break;
          case "i":
            re[A] = "i";
            break;
        }
      W = new RegExp(z, re.join(""));
    } else if (F === gs && s === !0) {
      for (A = r; e[A] !== 0 && A < e.length; )
        A++;
      if (A >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const z = Y.toUTF8(e, r, A, !1);
      for (r = A + 1, A = r; e[A] !== 0 && A < e.length; )
        A++;
      if (A >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = Y.toUTF8(e, r, A, !1);
      r = A + 1, W = new Dr(z, ee);
    } else if (F === ku) {
      const z = _e.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, N);
      W = f ? ee : new Cn(ee), r = r + z;
    } else if (F === Su)
      W = new Sn({
        i: _e.getUint32LE(e, r),
        t: _e.getUint32LE(e, r + 4)
      }), r += 8;
    else if (F === Tu)
      W = new Bn();
    else if (F === bu)
      W = new In();
    else if (F === lo) {
      const z = _e.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, N);
      W = new ka(ee), r = r + z;
    } else if (F === qi) {
      const z = _e.getInt32LE(e, r);
      if (r += 4, z < 13)
        throw new J("code_w_scope total size shorter minimum expected length");
      const ee = _e.getInt32LE(e, r);
      if (r += 4, ee <= 0 || ee > e.length - r || e[r + ee - 1] !== 0)
        throw new J("bad string length in bson");
      const re = Y.toUTF8(e, r, r + ee - 1, N);
      r = r + ee;
      const Ue = r, H = _e.getInt32LE(e, r);
      if (H < 5 || H > e.length - r)
        throw new J("bad scope document size in code_w_scope");
      if (z < 8 + H + ee)
        throw new J("code_w_scope total size is too short, truncating scope");
      if (z > 8 + H + ee)
        throw new J("code_w_scope total size is too long, clips outer document");
      se = !0;
      const Se = {
        holdingDocument: {},
        elementType: qi,
        propertyName: P,
        functionString: re,
        lastIndex: Ue + H,
        isArray: !1,
        arrayIndex: 0,
        raw: !1,
        isPossibleDBRef: null,
        validationSetting: N,
        prev: _
      };
      _ = Se, S = Se.holdingDocument, E = !1, r = r + 4;
    } else if (F === vk) {
      const z = _e.getInt32LE(e, r);
      if (r += 4, z <= 0 || z > e.length - r || e[r + z - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = Y.toUTF8(e, r, r + z - 1, N);
      r = r + z;
      const re = Y.allocateUnsafe(12);
      for (let H = 0; H < 12; H++)
        re[H] = e[r + H];
      const Ue = new Xa(re);
      r = r + 12, W = new sa(ee, Ue);
    } else
      throw new J(`Detected unknown BSON type ${F.toString(16)} for fieldname "${P}"`);
    se || jc(S, P, W);
  }
  if (_ !== null)
    throw new J("corrupted bson, more objects expected based on the current document size");
  const R = v;
  if (w !== r - x)
    throw a ? new J("corrupt array bson") : new J("corrupt object bson");
  return y ? Gc(R) : R;
}
const po = /\x00/, Qk = /* @__PURE__ */ new Set(["$db", "$ref", "$id", "$clusterTime"]);
function qk(e, r, t, a) {
  e[a++] = wu;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n + 1, e[a - 1] = 0;
  const i = Y.encodeUTF8Into(e, t, a + 4);
  return _e.setInt32LE(e, a, i + 1), a = a + 4 + i, e[a++] = 0, a;
}
function eS(e, r, t, a) {
  const i = !Object.is(t, -0) && Number.isSafeInteger(t) && t <= Ni && t >= Oi ? ki : oo;
  e[a++] = i;
  const s = Y.encodeUTF8Into(e, r, a);
  return a = a + s, e[a++] = 0, i === ki ? a += _e.setInt32LE(e, a, t) : a += _e.setFloat64LE(e, a, t), a;
}
function tS(e, r, t, a) {
  e[a++] = uo;
  const n = Y.encodeUTF8Into(e, r, a);
  return a += n, e[a++] = 0, a += _e.setBigInt64LE(e, a, t), a;
}
function Xc(e, r, t, a) {
  e[a++] = fo;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function rS(e, r, t, a) {
  e[a++] = yu;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, e[a++] = t ? 1 : 0, a;
}
function aS(e, r, t, a) {
  e[a++] = _u;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = ve.fromNumber(t.getTime()), s = i.getLowBits(), o = i.getHighBits();
  return a += _e.setInt32LE(e, a, s), a += _e.setInt32LE(e, a, o), a;
}
function nS(e, r, t, a) {
  e[a++] = gs;
  const n = Y.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.source && t.source.match(po) != null)
    throw new J("value " + t.source + " must not contain null bytes");
  return a = a + Y.encodeUTF8Into(e, t.source, a), e[a++] = 0, t.ignoreCase && (e[a++] = 105), t.global && (e[a++] = 115), t.multiline && (e[a++] = 109), e[a++] = 0, a;
}
function iS(e, r, t, a) {
  e[a++] = gs;
  const n = Y.encodeUTF8Into(e, r, a);
  if (a = a + n, e[a++] = 0, t.pattern.match(po) != null)
    throw new J("pattern " + t.pattern + " must not contain null bytes");
  a = a + Y.encodeUTF8Into(e, t.pattern, a), e[a++] = 0;
  const i = t.options.split("").sort().join("");
  return a = a + Y.encodeUTF8Into(e, i, a), e[a++] = 0, a;
}
function sS(e, r, t, a) {
  t === null ? e[a++] = fo : t[An] === "MinKey" ? e[a++] = Tu : e[a++] = bu;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a;
}
function oS(e, r, t, a) {
  e[a++] = vu;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += t.serializeInto(e, a), a;
}
function cS(e, r, t, a) {
  e[a++] = co;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.length;
  if (a += _e.setInt32LE(e, a, i), e[a++] = yk, i <= 16)
    for (let s = 0; s < i; s++)
      e[a + s] = t[s];
  else
    e.set(t, a);
  return a = a + i, a;
}
function fS(e, r, t, a) {
  e[a++] = Eu;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  for (let i = 0; i < 16; i++)
    e[a + i] = t.bytes[i];
  return a + 16;
}
function lS(e, r, t, a) {
  e[a++] = t[An] === "Long" ? uo : Su;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.getLowBits(), s = t.getHighBits();
  return a += _e.setInt32LE(e, a, i), a += _e.setInt32LE(e, a, s), a;
}
function uS(e, r, t, a) {
  t = t.valueOf(), e[a++] = ki;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setInt32LE(e, a, t), a;
}
function hS(e, r, t, a) {
  e[a++] = oo;
  const n = Y.encodeUTF8Into(e, r, a);
  return a = a + n, e[a++] = 0, a += _e.setFloat64LE(e, a, t.value), a;
}
function dS(e, r, t, a) {
  e[a++] = lo;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.toString(), s = Y.encodeUTF8Into(e, i, a + 4) + 1;
  return _e.setInt32LE(e, a, s), a = a + 4 + s - 1, e[a++] = 0, a;
}
function pS(e, r, t, a) {
  e[a++] = co;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = t.buffer;
  let s = t.position;
  if (t.sub_type === wt.SUBTYPE_BYTE_ARRAY && (s = s + 4), a += _e.setInt32LE(e, a, s), e[a++] = t.sub_type, t.sub_type === wt.SUBTYPE_BYTE_ARRAY && (s = s - 4, a += _e.setInt32LE(e, a, s)), t.sub_type === wt.SUBTYPE_VECTOR && Zr(t), s <= 16)
    for (let o = 0; o < s; o++)
      e[a + o] = i[o];
  else
    e.set(i, a);
  return a = a + t.position, a;
}
function mS(e, r, t, a) {
  e[a++] = ku;
  const n = Y.encodeUTF8Into(e, r, a);
  a = a + n, e[a++] = 0;
  const i = Y.encodeUTF8Into(e, t.value, a + 4) + 1;
  return _e.setInt32LE(e, a, i), a = a + 4 + i - 1, e[a++] = 0, a;
}
function Zi(e, r, t, a, n, i) {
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
  if (e instanceof Map || As(e))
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
function Nu(e, r, t, a, n, i, s) {
  if (s == null) {
    if (r == null)
      return e[0] = 5, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, 5;
    if (Array.isArray(r))
      throw new J("serialize does not support an array as the root input");
    if (typeof r != "object")
      throw new J("serialize does not support non-object as the root input");
    if ("_bsontype" in r && typeof r._bsontype == "string")
      throw new J("BSON types cannot be serialized as a document");
    if (xs(r) || ms(r) || kn(r) || so(r))
      throw new J("date, regexp, typedarray, and arraybuffer cannot be BSON documents");
    s = /* @__PURE__ */ new Set();
  }
  s.add(r);
  let o = Zi(r, a, null, null, t, i), c = a + 4;
  for (; o !== null; ) {
    const f = o;
    let l, u;
    if (f.mapIterator !== null) {
      const h = f.mapIterator.next();
      if (h.done) {
        e[c++] = 0, _e.setInt32LE(e, f.objectSizeIndex, c - f.objectSizeIndex), f.codeSizeIndex !== null && _e.setInt32LE(e, f.codeSizeIndex, c - f.codeSizeIndex), s.delete(f.sourceObject), o = f.prev;
        continue;
      }
      l = h.value[0], u = h.value[1];
    } else if (f.keys !== null) {
      if (f.keyIndex >= f.keys.length) {
        e[c++] = 0, _e.setInt32LE(e, f.objectSizeIndex, c - f.objectSizeIndex), f.codeSizeIndex !== null && _e.setInt32LE(e, f.codeSizeIndex, c - f.codeSizeIndex), s.delete(f.sourceObject), o = f.prev;
        continue;
      }
      l = f.keys[f.keyIndex++], u = f.iterTarget[l];
    } else {
      const h = f.iterTarget;
      if (f.keyIndex >= h.length) {
        e[c++] = 0, _e.setInt32LE(e, f.objectSizeIndex, c - f.objectSizeIndex), f.codeSizeIndex !== null && _e.setInt32LE(e, f.codeSizeIndex, c - f.codeSizeIndex), s.delete(f.sourceObject), o = f.prev;
        continue;
      }
      const m = f.keyIndex++;
      l = String(m), u = h[m];
    }
    if (typeof (u == null ? void 0 : u.toBSON) == "function" && (u = u.toBSON()), !f.isArray && typeof l == "string" && !(l[0] === "$" && Qk.has(l))) {
      if (po.test(l))
        throw new J("key " + l + " must not contain null bytes");
      if (f.checkKeys) {
        if (l[0] === "$")
          throw new J("key " + l + " must not start with '$'");
        if (l.includes("."))
          throw new J("key " + l + " must not contain '.'");
      }
    }
    const d = typeof u;
    if (u === void 0)
      (f.isArray || f.ignoreUndefined === !1) && (c = Xc(e, l, u, c));
    else if (u === null)
      c = Xc(e, l, u, c);
    else if (d === "string")
      c = qk(e, l, u, c);
    else if (d === "number")
      c = eS(e, l, u, c);
    else if (d === "bigint")
      c = tS(e, l, u, c);
    else if (d === "boolean")
      c = rS(e, l, u, c);
    else if (d === "object" && u._bsontype == null)
      if (u instanceof Date || xs(u))
        c = aS(e, l, u, c);
      else if (u instanceof Uint8Array || kn(u))
        c = cS(e, l, u, c);
      else if (u instanceof RegExp || ms(u))
        c = nS(e, l, u, c);
      else {
        if (s.has(u))
          throw new J("Cannot convert circular structure to BSON");
        const h = Array.isArray(u);
        e[c++] = h ? Gn : ai, c += Y.encodeUTF8Into(e, l, c), e[c++] = 0;
        const m = c;
        s.add(u), o = Zi(u, m, null, f, f.checkKeys, f.ignoreUndefined), c += 4;
      }
    else if (d === "object") {
      if (u[Is] !== Di)
        throw new Bs();
      const h = u[An];
      if (h === "ObjectId")
        c = oS(e, l, u, c);
      else if (h === "Decimal128")
        c = fS(e, l, u, c);
      else if (h === "Long" || h === "Timestamp")
        c = lS(e, l, u, c);
      else if (h === "Double")
        c = hS(e, l, u, c);
      else if (h === "Code") {
        const m = u;
        if (m.scope && typeof m.scope == "object") {
          e[c++] = qi, c += Y.encodeUTF8Into(e, l, c), e[c++] = 0;
          const p = c;
          c += 4;
          const x = m.code, w = Y.encodeUTF8Into(e, x, c + 4) + 1;
          _e.setInt32LE(e, c, w), e[c + 4 + w - 1] = 0, c = c + w + 4;
          const v = m.scope;
          if (s.has(v))
            throw new J("Cannot convert circular structure to BSON");
          s.add(v), o = Zi(v, c, p, f, f.checkKeys, f.ignoreUndefined), c += 4;
        } else {
          e[c++] = lo, c += Y.encodeUTF8Into(e, l, c), e[c++] = 0;
          const p = m.code.toString(), x = Y.encodeUTF8Into(e, p, c + 4) + 1;
          _e.setInt32LE(e, c, x), c = c + 4 + x - 1, e[c++] = 0;
        }
      } else if (h === "Binary")
        c = pS(e, l, u, c);
      else if (h === "BSONSymbol")
        c = mS(e, l, u, c);
      else if (h === "DBRef") {
        const m = u, p = Object.assign({ $ref: m.collection, $id: m.oid }, m.db != null ? { $db: m.db } : null, m.fields);
        e[c++] = ai, c += Y.encodeUTF8Into(e, l, c), e[c++] = 0, s.add(p), o = Zi(p, c, null, f, !1, !0), c += 4;
      } else if (h === "BSONRegExp")
        c = iS(e, l, u, c);
      else if (h === "Int32")
        c = uS(e, l, u, c);
      else if (h === "MinKey" || h === "MaxKey")
        c = sS(e, l, u, c);
      else if (typeof u._bsontype < "u")
        throw new J(`Unrecognized or invalid _bsontype: ${String(u._bsontype)}`);
    } else d === "function" && n && (c = dS(e, l, u, c));
  }
  return c;
}
function xS(e) {
  return e != null && typeof e == "object" && "_bsontype" in e && typeof e._bsontype == "string";
}
const gS = {
  $oid: Xa,
  $binary: wt,
  $uuid: wt,
  $symbol: Cn,
  $numberInt: Sa,
  $numberDecimal: Kt,
  $numberDouble: Ir,
  $numberLong: ve,
  $minKey: Bn,
  $maxKey: In,
  $regex: Dr,
  $regularExpression: Dr,
  $timestamp: Sn
};
function Ou(e, r = {}) {
  if (typeof e == "number") {
    const a = e <= Ni && e >= Oi, n = e <= pu && e >= mu;
    if (r.relaxed || r.legacy)
      return e;
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (a)
        return new Sa(e);
      if (n)
        return r.useBigInt64 ? BigInt(e) : ve.fromNumber(e);
    }
    return new Ir(e);
  }
  if (e == null || typeof e != "object")
    return e;
  if (e.$undefined)
    return null;
  const t = Object.keys(e).filter((a) => a.startsWith("$") && e[a] != null);
  for (let a = 0; a < t.length; a++) {
    const n = gS[t[a]];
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
        throw new x0(`Unrecognized type for EJSON date: ${typeof a}`);
    else if (typeof a == "string")
      n.setTime(Date.parse(a));
    else if (ve.isLong(a))
      n.setTime(a.toNumber());
    else if (typeof a == "number" && r.relaxed)
      n.setTime(a);
    else if (typeof a == "bigint")
      n.setTime(Number(a));
    else
      throw new x0(`Unrecognized type for EJSON date: ${typeof a}`);
    return n;
  }
  if (e.$code != null) {
    const a = Object.assign({}, e);
    return e.$scope && (a.$scope = Ou(e.$scope)), ka.fromExtendedJSON(e);
  }
  if (Iu(e) || e.$dbPointer) {
    const a = e.$ref ? e : e.$dbPointer;
    if (a instanceof sa)
      return a;
    const n = Object.keys(a).filter((s) => s.startsWith("$"));
    let i = !0;
    if (n.forEach((s) => {
      ["$ref", "$id", "$db"].indexOf(s) === -1 && (i = !1);
    }), i)
      return sa.fromExtendedJSON(a);
  }
  return e;
}
function wS(e, r) {
  return e.map((t, a) => {
    r.seenObjects.push({ propertyName: `index ${a}`, obj: null });
    try {
      return qr(t, r);
    } finally {
      r.seenObjects.pop();
    }
  });
}
function Yc(e) {
  const r = e.toISOString();
  return e.getUTCMilliseconds() !== 0 ? r : r.slice(0, -5) + "Z";
}
function qr(e, r) {
  if (e instanceof Map || As(e)) {
    const t = /* @__PURE__ */ Object.create(null);
    for (const [a, n] of e) {
      if (typeof a != "string")
        throw new J("Can only serialize maps with string keys");
      t[a] = n;
    }
    return qr(t, r);
  }
  if ((typeof e == "object" || typeof e == "function") && e !== null) {
    const t = r.seenObjects.findIndex((a) => a.obj === e);
    if (t !== -1) {
      const a = r.seenObjects.map((l) => l.propertyName), n = a.slice(0, t).map((l) => `${l} -> `).join(""), i = a[t], s = " -> " + a.slice(t + 1, a.length - 1).map((l) => `${l} -> `).join(""), o = a[a.length - 1], c = " ".repeat(n.length + i.length / 2), f = "-".repeat(s.length + (i.length + o.length) / 2 - 1);
      throw new J(`Converting circular structure to EJSON:
    ${n}${i}${s}${o}
    ${c}\\${f}/`);
    }
    r.seenObjects[r.seenObjects.length - 1].obj = e;
  }
  if (Array.isArray(e))
    return wS(e, r);
  if (e === void 0)
    return r.ignoreUndefined ? void 0 : null;
  if (e instanceof Date || xs(e)) {
    const t = e.getTime(), a = t > -1 && t < 2534023008e5;
    return r.legacy ? r.relaxed && a ? { $date: e.getTime() } : { $date: Yc(e) } : r.relaxed && a ? { $date: Yc(e) } : { $date: { $numberLong: e.getTime().toString() } };
  }
  if (typeof e == "number" && (!r.relaxed || !isFinite(e))) {
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (e >= Oi && e <= Ni)
        return { $numberInt: e.toString() };
      if (e >= mu && e <= pu)
        return { $numberLong: e.toString() };
    }
    return { $numberDouble: Object.is(e, -0) ? "-0.0" : e.toString() };
  }
  if (typeof e == "bigint")
    return r.relaxed ? Number(BigInt.asIntN(64, e)) : { $numberLong: BigInt.asIntN(64, e).toString() };
  if (e instanceof RegExp || ms(e)) {
    let t = e.flags;
    if (t === void 0) {
      const n = e.toString().match(/[gimuy]*$/);
      n && (t = n[0]);
    }
    return new Dr(e.source, t).toExtendedJSON(r);
  }
  return e != null && typeof e == "object" ? yS(e, r) : e;
}
const vS = {
  Binary: (e) => new wt(e.value(), e.sub_type),
  Code: (e) => new ka(e.code, e.scope),
  DBRef: (e) => new sa(e.collection || e.namespace, e.oid, e.db, e.fields),
  Decimal128: (e) => new Kt(e.bytes),
  Double: (e) => new Ir(e.value),
  Int32: (e) => new Sa(e.value),
  Long: (e) => ve.fromBits(e.low != null ? e.low : e.low_, e.low != null ? e.high : e.high_, e.low != null ? e.unsigned : e.unsigned_),
  MaxKey: () => new In(),
  MinKey: () => new Bn(),
  ObjectId: (e) => new Xa(e),
  BSONRegExp: (e) => new Dr(e.pattern, e.options),
  BSONSymbol: (e) => new Cn(e.value),
  Timestamp: (e) => Sn.fromBits(e.low, e.high)
};
function yS(e, r) {
  if (e == null || typeof e != "object")
    throw new J("not an object instance");
  const t = e._bsontype;
  if (typeof t > "u") {
    const a = {};
    for (const n of Object.keys(e)) {
      r.seenObjects.push({ propertyName: n, obj: null });
      try {
        const i = qr(e[n], r);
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
    if (e != null && typeof e == "object" && typeof e._bsontype == "string" && e[Is] !== Di)
      throw new Bs();
    if (xS(e)) {
      let a = e;
      if (typeof a.toExtendedJSON != "function") {
        const n = vS[e._bsontype];
        if (!n)
          throw new J("Unrecognized or invalid _bsontype: " + e._bsontype);
        a = n(a);
      }
      return t === "Code" && a.scope ? a = new ka(a.code, qr(a.scope, r)) : t === "DBRef" && a.oid && (a = new sa(qr(a.collection, r), qr(a.oid, r), qr(a.db, r), qr(a.fields, r))), a.toExtendedJSON(r);
    } else
      throw new J("_bsontype must be a string, but was: " + typeof t);
  }
}
function Pu(e, r) {
  const t = {
    useBigInt64: (r == null ? void 0 : r.useBigInt64) ?? !1,
    relaxed: (r == null ? void 0 : r.relaxed) ?? !0,
    legacy: (r == null ? void 0 : r.legacy) ?? !1
  };
  return JSON.parse(e, (a, n) => {
    if (a.indexOf("\0") !== -1)
      throw new J(`BSON Document field names cannot contain null bytes, found: ${JSON.stringify(a)}`);
    return Ou(n, t);
  });
}
function Ru(e, r, t, a) {
  t != null && typeof t == "object" && (a = t, t = void 0), r != null && typeof r == "object" && !Array.isArray(r) && (a = r, r = void 0);
  const n = Object.assign({ relaxed: !0, legacy: !1 }, a, {
    seenObjects: [{ propertyName: "(root)", obj: null }]
  }), i = qr(e, n);
  return JSON.stringify(i, r, t);
}
function _S(e, r) {
  return r = r || {}, JSON.parse(Ru(e, r));
}
function kS(e, r) {
  return r = r || {}, Pu(JSON.stringify(e), r);
}
const Dn = /* @__PURE__ */ Object.create(null);
Dn.parse = Pu;
Dn.stringify = Ru;
Dn.serialize = _S;
Dn.deserialize = kS;
Object.freeze(Dn);
const ct = {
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
function Qs(e, r) {
  try {
    return _e.getNonnegativeInt32LE(e, r);
  } catch (t) {
    throw new Qr("BSON size cannot be negative", r, { cause: t });
  }
}
function qs(e, r) {
  let t = r;
  for (; e[t]; t++)
    ;
  if (t >= e.length - 1)
    throw new Qr("Null terminator not found", r);
  return t;
}
function SS(e, r = 0) {
  if (r ?? (r = 0), e.length < 5)
    throw new Qr(`Input must be at least 5 bytes, got ${e.length} bytes`, r);
  const t = Qs(e, r);
  if (t > e.length - r)
    throw new Qr(`Parsed documentSize (${t} bytes) does not match input length (${e.length} bytes)`, r);
  if (e[r + t - 1] !== 0)
    throw new Qr("BSON documents must end in 0x00", r + t);
  const a = [];
  let n = r + 4;
  for (; n <= t + r; ) {
    const i = e[n];
    if (n += 1, i === 0) {
      if (n - r !== t)
        throw new Qr("Invalid 0x00 type byte", n);
      break;
    }
    const s = n, o = qs(e, n) - s;
    n += o + 1;
    let c;
    if (i === ct.double || i === ct.long || i === ct.date || i === ct.timestamp)
      c = 8;
    else if (i === ct.int)
      c = 4;
    else if (i === ct.objectId)
      c = 12;
    else if (i === ct.decimal)
      c = 16;
    else if (i === ct.bool)
      c = 1;
    else if (i === ct.null || i === ct.undefined || i === ct.maxKey || i === ct.minKey)
      c = 0;
    else if (i === ct.regex)
      c = qs(e, qs(e, n) + 1) + 1 - n;
    else if (i === ct.object || i === ct.array || i === ct.javascriptWithScope)
      c = Qs(e, n);
    else if (i === ct.string || i === ct.binData || i === ct.dbPointer || i === ct.javascript || i === ct.symbol)
      c = Qs(e, n) + 4, i === ct.binData && (c += 1), i === ct.dbPointer && (c += 12);
    else
      throw new Qr(`Invalid 0x${i.toString(16).padStart(2, "0")} type byte`, n);
    if (n + c > r + t - 1)
      throw new Qr("value reports length larger than document", n);
    a.push([i, s, o, n, c]), n += c;
  }
  return a;
}
const Pi = /* @__PURE__ */ Object.create(null);
Pi.parseToElements = SS;
Pi.ByteUtils = Y;
Pi.NumberUtils = _e;
Object.freeze(Pi);
const Lu = 1024 * 1024 * 17;
let ga = Y.allocate(Lu);
function ES(e) {
  ga.length < e && (ga = Y.allocate(e));
}
function TS(e, r = {}) {
  const t = typeof r.checkKeys == "boolean" ? r.checkKeys : !1, a = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, n = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0, i = typeof r.minInternalBufferSize == "number" ? r.minInternalBufferSize : Lu;
  ga.length < i && (ga = Y.allocate(i));
  const s = Nu(ga, e, t, 0, a, n, null), o = Y.allocateUnsafe(s);
  return o.set(ga.subarray(0, s), 0), o;
}
function bS(e, r, t = {}) {
  const a = typeof t.checkKeys == "boolean" ? t.checkKeys : !1, n = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, i = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0, s = typeof t.index == "number" ? t.index : 0, o = Nu(ga, e, a, 0, n, i, null);
  return r.set(ga.subarray(0, o), s), s + o - 1;
}
function FS(e, r = {}) {
  return Du(Y.toLocalBufferType(e), r);
}
function AS(e, r = {}) {
  r = r || {};
  const t = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, a = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0;
  return Gk(e, t, a);
}
function IS(e, r, t, a, n, i) {
  const s = Object.assign({ allowObjectSmallerThanBufferSize: !0, index: 0 }, i), o = Y.toLocalBufferType(e);
  let c = r;
  for (let f = 0; f < t; f++) {
    const l = _e.getInt32LE(o, c);
    s.index = c, a[n + f] = Du(o, s), c = c + l;
  }
  return c;
}
var gt = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BSONError: J,
  BSONOffsetError: Qr,
  BSONRegExp: Dr,
  BSONRuntimeError: x0,
  BSONSymbol: Cn,
  BSONType: _k,
  BSONValue: dr,
  BSONVersionError: Bs,
  Binary: wt,
  ByteUtils: Y,
  Code: ka,
  DBRef: sa,
  Decimal128: Kt,
  Double: Ir,
  EJSON: Dn,
  Int32: Sa,
  Long: ve,
  MaxKey: In,
  MinKey: Bn,
  NumberUtils: _e,
  ObjectId: Xa,
  Timestamp: Sn,
  UUID: Mt,
  bsonType: An,
  calculateObjectSize: AS,
  deserialize: FS,
  deserializeStream: IS,
  onDemand: Pi,
  serialize: TS,
  serializeWithBufferAndIndex: bS,
  setInternalBufferSize: ES
});
function er(e) {
  const t = (Array.isArray(e.destinations) ? e.destinations : []).filter((n) => n && typeof n.id == "string" && n.id.trim()).map((n) => {
    var i, s;
    return {
      id: n.id,
      name: (n.name || "Backup Location").trim(),
      path: typeof n.path == "string" ? n.path : "",
      assignedTo: ((i = n.assignedTo) == null ? void 0 : i.trim()) || void 0,
      assignedIp: ((s = n.assignedIp) == null ? void 0 : s.trim()) || void 0,
      isDefault: !!n.isDefault
    };
  });
  if (t.length === 0)
    return e.destinationPath && e.destinationPath.trim() ? [
      {
        id: "dest_default",
        name: "Default Location",
        path: e.destinationPath.trim(),
        isDefault: !0
      }
    ] : [];
  const a = t.findIndex((n) => n.isDefault);
  return t.map((n, i) => ({
    ...n,
    isDefault: a >= 0 ? i === a : i === 0
  }));
}
function ni(e) {
  const r = er(e), t = r.find((a) => a.isDefault) ?? r[0];
  return {
    destinationPath: (t == null ? void 0 : t.path) || e.destinationPath || "",
    destinations: r,
    items: Array.isArray(e.items) ? e.items : []
  };
}
function sr(e, r) {
  var a;
  const t = er(e);
  if (t.length === 0) return null;
  if (r != null && r.destinationId) {
    const n = t.find((i) => i.id === r.destinationId);
    if (n) return n;
  }
  if ((a = r == null ? void 0 : r.item) != null && a.destinationId) {
    const n = t.find((i) => {
      var s;
      return i.id === ((s = r.item) == null ? void 0 : s.destinationId);
    });
    if (n) return n;
  }
  if (r != null && r.clientIp) {
    const n = r.clientIp.replace(/^::ffff:/, "").trim();
    if (n) {
      const i = t.find(
        (s) => s.assignedIp && s.assignedIp.replace(/^::ffff:/, "").trim() === n
      );
      if (i) return i;
    }
  }
  return t.find((n) => n.isDefault) ?? t[0];
}
const nn = 1;
function sn(e) {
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
function on(e) {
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
class BS {
  constructor(r) {
    oe(this, "dataDir");
    oe(this, "blueprintPath");
    oe(this, "filesPath");
    oe(this, "legacyPath");
    oe(this, "queuePath");
    oe(this, "syncConfigPath");
    oe(this, "appSettingsPath");
    oe(this, "backupPath");
    oe(this, "deviceIdPath");
    oe(this, "cachedDeviceId", null);
    oe(this, "writeCounter", 0);
    oe(this, "backupMutex", Promise.resolve());
    oe(this, "syncMutex", Promise.resolve());
    this.dataDir = r, this.blueprintPath = Ee.join(r, "blueprint.bson"), this.filesPath = Ee.join(r, "files.bson"), this.legacyPath = Ee.join(r, "filemap-data.bson"), this.queuePath = Ee.join(r, "sync-queue.bson"), this.syncConfigPath = Ee.join(r, "sync-config.bson"), this.appSettingsPath = Ee.join(r, "app-settings.bson"), this.backupPath = Ee.join(r, "backup.bson"), this.deviceIdPath = Ee.join(r, "device-id.txt");
  }
  async getDeviceId() {
    if (this.cachedDeviceId) return this.cachedDeviceId;
    try {
      if (Ke(this.deviceIdPath)) {
        const t = (await ge.readFile(this.deviceIdPath, "utf8")).trim();
        if (t)
          return this.cachedDeviceId = t, t;
      }
    } catch {
    }
    const r = `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    try {
      await ge.mkdir(this.dataDir, { recursive: !0 }), await ge.writeFile(this.deviceIdPath, r, "utf8");
    } catch {
    }
    return this.cachedDeviceId = r, r;
  }
  runWithBackupLock(r) {
    const t = this.backupMutex.then(r, r);
    return this.backupMutex = t.then(
      () => {
      },
      () => {
      }
    ), t;
  }
  runWithSyncLock(r) {
    const t = this.syncMutex.then(r, r);
    return this.syncMutex = t.then(
      () => {
      },
      () => {
      }
    ), t;
  }
  async mutateBackupData(r) {
    return this.runWithBackupLock(async () => {
      const t = await this.loadBackupDataUnlocked(), a = ni(r(t));
      return await this.writeAtomicBson(
        this.backupPath,
        a
      ), a;
    });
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
    if (!Ke(r))
      return {
        filePath: r,
        sizeBytes: 0,
        exists: !1,
        lastModified: null
      };
    const t = await ge.stat(r);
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
    await ge.mkdir(Ee.dirname(r), { recursive: !0 });
    const a = gt.serialize(t);
    this.writeCounter += 1;
    const n = `${r}.${process.pid}.${this.writeCounter}.tmp`;
    await ge.writeFile(n, a);
    let i = 0;
    for (; ; )
      try {
        await ge.rename(n, r);
        return;
      } catch (s) {
        i += 1;
        const o = s && typeof s == "object" && "code" in s ? String(s.code) : "";
        if (i >= 4 || o !== "EPERM" && o !== "EBUSY" && o !== "EACCES")
          throw await ge.unlink(n).catch(() => {
          }), s;
        await new Promise((c) => setTimeout(c, 50 * i));
      }
  }
  async migrateLegacyIfNeeded() {
    if (Ke(this.legacyPath) && !Ke(this.blueprintPath) && !Ke(this.filesPath))
      try {
        const r = await ge.readFile(this.legacyPath);
        if (r.byteLength > 0) {
          const t = gt.deserialize(r), a = Array.isArray(t.locations) ? t.locations.map(sn).filter((i) => i.id) : [], n = Array.isArray(t.files) ? t.files.map(on).filter((i) => i.id) : [];
          await this.saveBlueprint(a), await this.saveFiles(n);
        }
      } catch (r) {
        console.error("Legacy BSON migration skipped:", r);
      }
  }
  async load() {
    await this.migrateLegacyIfNeeded();
    let r = [];
    if (Ke(this.blueprintPath)) {
      const a = await ge.readFile(this.blueprintPath);
      if (a.byteLength > 0) {
        const n = gt.deserialize(a);
        Array.isArray(n.locations) && (r = n.locations.map(sn).filter((i) => i.id));
      }
    } else
      await this.saveBlueprint([]);
    let t = [];
    if (Ke(this.filesPath)) {
      const a = await ge.readFile(this.filesPath);
      if (a.byteLength > 0) {
        const n = gt.deserialize(a);
        Array.isArray(n.files) && (t = n.files.map(on).filter((i) => i.id));
      }
    } else
      await this.saveFiles([]);
    return {
      version: nn,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: r,
      files: t
    };
  }
  async saveBlueprint(r) {
    const t = {
      version: nn,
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
      version: nn,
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
      version: nn,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a.locations
    } : {
      version: nn,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: a.files
    }, i = gt.serialize(n);
    await ge.writeFile(t, i);
  }
  async importFromFile(r, t) {
    const a = await ge.readFile(t), n = gt.deserialize(a);
    if (r === "blueprint") {
      const s = Array.isArray(n.locations) ? n.locations.map(sn).filter((o) => o.id) : [];
      return await this.saveBlueprint(s), { locations: s };
    }
    const i = Array.isArray(n.files) ? n.files.map(on).filter((s) => s.id) : [];
    return await this.saveFiles(i), { files: i };
  }
  async readRawBson(r) {
    await this.load();
    const t = r === "blueprint" ? this.blueprintPath : this.filesPath;
    return ge.readFile(t);
  }
  async writeRawBson(r, t) {
    const a = gt.deserialize(t);
    if (r === "blueprint") {
      const i = Array.isArray(a.locations) ? a.locations.map(sn).filter((s) => s.id) : [];
      await this.saveBlueprint(i);
      return;
    }
    const n = Array.isArray(a.files) ? a.files.map(on).filter((i) => i.id) : [];
    await this.saveFiles(n);
  }
  async loadSyncConfig() {
    if (!Ke(this.syncConfigPath))
      return { role: "standalone", adminIp: "", port: 4747 };
    try {
      const r = await ge.readFile(this.syncConfigPath), t = gt.deserialize(r);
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
    if (!Ke(this.appSettingsPath))
      return { autoStartOnBoot: !1, runInBackground: !0 };
    try {
      const r = await ge.readFile(this.appSettingsPath), t = gt.deserialize(r);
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
  async loadBackupDataUnlocked() {
    if (!Ke(this.backupPath))
      return { destinationPath: "", destinations: [], items: [] };
    try {
      const r = await ge.readFile(this.backupPath);
      if (r.byteLength === 0) return { destinationPath: "", destinations: [], items: [] };
      const t = gt.deserialize(r);
      return ni({
        destinationPath: typeof t.destinationPath == "string" ? t.destinationPath : "",
        destinations: Array.isArray(t.destinations) ? t.destinations : void 0,
        items: Array.isArray(t.items) ? t.items : []
      });
    } catch {
      return { destinationPath: "", destinations: [], items: [] };
    }
  }
  async loadBackupData() {
    return this.runWithBackupLock(() => this.loadBackupDataUnlocked());
  }
  async saveBackupData(r) {
    await this.runWithBackupLock(async () => {
      const t = ni(r);
      await this.writeAtomicBson(
        this.backupPath,
        t
      );
    });
  }
  async loadSyncQueue() {
    if (!Ke(this.queuePath)) return [];
    try {
      const r = await ge.readFile(this.queuePath);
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
    return this.runWithSyncLock(async () => {
      var o;
      const t = await this.load();
      let a = [...t.locations], n = [...t.files], i = !1, s = !1;
      for (const c of r)
        if (c.type === "upsert_file") {
          const f = on(c.file), l = n.findIndex((u) => u.id === f.id);
          l >= 0 ? n[l] = f : n.unshift(f), s = !0;
        } else if (c.type === "delete_file")
          n = n.filter((f) => f.id !== c.fileId), s = !0;
        else if (c.type === "replace_files")
          n = c.files.map(on).filter((f) => f.id), s = !0;
        else if (c.type === "upsert_location") {
          const f = sn(c.location), l = a.findIndex((u) => u.id === f.id);
          l >= 0 ? a[l] = f : a.push(f), i = !0;
        } else c.type === "delete_location" ? (a = a.filter((f) => f.id !== c.locationId), i = !0) : c.type === "replace_blueprint" ? (a = c.locations.map(sn).filter((f) => f.id), i = !0) : c.type === "upsert_backup_item" && ((o = c.item) != null && o.id) ? await this.mutateBackupData((f) => {
          const l = er(f), u = new Set(l.map((w) => w.id)), d = f.items.findIndex((w) => w.id === c.item.id), h = d >= 0 ? f.items[d] : void 0, m = c.item.destinationId && u.has(c.item.destinationId) ? c.item.destinationId : h != null && h.destinationId && u.has(h.destinationId) ? h.destinationId : null, p = h && h.backedUp && !c.item.backedUp ? { ...h, destinationId: m } : { ...c.item, destinationId: m }, x = [...f.items];
          return d >= 0 ? x[d] = p : x.push(p), { ...f, destinations: l, items: x };
        }) : c.type === "delete_backup_item" && c.itemId ? await this.mutateBackupData((f) => ({
          ...f,
          items: f.items.filter((l) => l.id !== c.itemId)
        })) : c.type === "replace_backup" && c.backup && await this.mutateBackupData((f) => {
          var p;
          const l = er(f), u = new Set(l.map((x) => x.id)), d = ((p = l.find((x) => x.isDefault)) == null ? void 0 : p.path) || f.destinationPath || c.backup.destinationPath || "", h = new Map(f.items.map((x) => [x.id, x])), m = Array.isArray(c.backup.items) ? c.backup.items : [];
          for (const x of m) {
            if (!(x != null && x.id)) continue;
            const w = h.get(x.id), v = x.destinationId && u.has(x.destinationId) ? x.destinationId : w != null && w.destinationId && u.has(w.destinationId) ? w.destinationId : null;
            w && w.backedUp && !x.backedUp ? h.set(x.id, { ...w, destinationId: v }) : h.set(x.id, { ...x, destinationId: v });
          }
          return {
            destinationPath: d,
            destinations: l,
            items: Array.from(h.values())
          };
        });
      return i && await this.saveBlueprint(a), s && await this.saveFiles(n), {
        version: nn,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        locations: a,
        files: n
      };
    });
  }
}
function es(e) {
  const r = e instanceof Date ? e : new Date(e);
  if (Number.isNaN(r.getTime())) return "unknown";
  const t = r.getFullYear(), a = String(r.getMonth() + 1).padStart(2, "0");
  return `${t}-${a}`;
}
function e0(e) {
  if (!e || e === "unknown") return "Unknown Date";
  const [r, t] = e.split("-"), a = Number(r), n = Number(t);
  return !Number.isFinite(a) || !Number.isFinite(n) || n < 1 || n > 12 ? e : new Date(a, n - 1, 1).toLocaleDateString(void 0, { month: "long", year: "numeric" });
}
function CS(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
}
function mo(e, r, t) {
  const a = /* @__PURE__ */ new Date(), n = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime(), i = 24 * 60 * 60 * 1e3;
  let s = e;
  r.itemId && r.itemId !== "all" && (s = s.filter((g) => g.itemId === r.itemId));
  let o = "All Time", c = "all";
  if (r.period === "today")
    s = s.filter((g) => new Date(g.modifiedAt).getTime() >= n), o = "Updated Today", c = "today";
  else if (r.period === "7d") {
    const g = n - 6 * i;
    s = s.filter((y) => new Date(y.modifiedAt).getTime() >= g), o = "Last 7 Days", c = "last-7-days";
  } else if (r.period === "30d") {
    const g = n - 29 * i;
    s = s.filter((y) => new Date(y.modifiedAt).getTime() >= g), o = "Last 30 Days", c = "last-30-days";
  } else r.period === "month" && r.selectedMonth && (s = s.filter(
    (g) => (g.monthKey || es(g.modifiedAt)) === r.selectedMonth
  ), o = e0(r.selectedMonth), c = r.selectedMonth);
  const f = [...s].sort((g, y) => {
    const _ = new Date(y.modifiedAt).getTime() - new Date(g.modifiedAt).getTime();
    return _ !== 0 ? _ : g.fileName.localeCompare(y.fileName, void 0, {
      sensitivity: "base",
      numeric: !0
    });
  }), l = /* @__PURE__ */ new Map();
  for (const g of f) {
    const y = g.monthKey || es(g.modifiedAt), _ = l.get(y) ?? [];
    _.push(g), l.set(y, _);
  }
  const u = Array.from(l.entries()).sort(([g], [y]) => y.localeCompare(g)).map(([g, y]) => ({
    monthKey: g,
    label: e0(g),
    files: y,
    totalBytes: y.reduce((_, S) => _ + S.sizeBytes, 0)
  })), d = f.reduce((g, y) => g + y.sizeBytes, 0), h = es(a) + "-" + String(a.getDate()).padStart(2, "0"), m = t ? ` — ${t}` : "", p = t ? `-${CS(t)}` : "", x = r.groupBy === "month" ? r.period === "month" && r.selectedMonth ? `Backup Files — ${e0(r.selectedMonth)}${m}` : `Backup Files — Month Wise${m}` : `Backup Files — Recently Updated${m}`, w = `${r.groupBy === "month" ? "Grouped by Month" : "Sorted by Latest Updated"} • Period: ${o}`, v = r.groupBy === "month" ? `filemap-backup-month-${c}${p}-${h}.pdf` : `filemap-backup-updated-${c}${p}-${h}.pdf`;
  return {
    title: x,
    subtitle: w,
    suggestedFileName: v,
    filteredFiles: f,
    monthGroups: u,
    totalFiles: f.length,
    totalBytes: d,
    monthCount: u.length
  };
}
const t0 = {
  room: "Room",
  cabinet: "Cupboard / Cabinet",
  shelf: "Shelf / Rack",
  drawer: "Drawer",
  box: "Box / Carton",
  desk: "Desk / Table"
};
function Ua(e, r) {
  return e.localeCompare(r, void 0, { sensitivity: "base", numeric: !0 });
}
function Kc(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
function DS(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e) {
    if (!t.parentId) continue;
    const a = r.get(t.parentId) ?? [];
    a.push(t), r.set(t.parentId, a);
  }
  for (const t of r.values())
    t.sort((a, n) => Ua(a.name, n.name));
  return r;
}
function NS(e, r) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const n = a.locationId ?? "__unassigned__", i = t.get(n) ?? [];
    i.push(a), t.set(n, i);
  }
  for (const a of t.values())
    a.sort((n, i) => {
      if (r === "fileCode") {
        const o = Ua(n.fileCode || "", i.fileCode || "");
        if (o !== 0) return o;
      }
      const s = Ua(n.title || "", i.title || "");
      return s !== 0 ? s : Ua(n.fileCode || "", i.fileCode || "");
    });
  return t;
}
function OS(e, r) {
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
function Mu(e, r, t) {
  const a = new Map(e.map((w) => [w.id, w])), n = new Set(a.keys()), i = DS(e), s = NS(r, t.sortBy), o = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), c = (w, v) => {
    const g = [];
    let y = 0, _ = 0;
    const S = /* @__PURE__ */ new Set(), E = (R, F, A) => {
      if (S.has(R.id)) return;
      S.add(R.id);
      const P = s.get(R.id) ?? [];
      A || (_ += 1), (P.length > 0 || t.includeEmpty) && g.push({
        location: R,
        relativePath: F,
        isRoomDirect: A,
        files: P
      }), y += P.length;
      const N = i.get(R.id) ?? [];
      for (const W of N) {
        const se = F ? `${F} › ${W.name}` : W.name;
        E(W, se, !1);
      }
    };
    return v ? E(w, "", !0) : E(w, w.name, !1), { blocks: g, totalFiles: y, subLocationCount: _ };
  };
  let f = "Office File Directory", l = "All Rooms & Cupboards (Alphabetical Order)", u = "all-rooms";
  const d = [];
  let h = [];
  if (t.scope === "location" && t.locationId && a.has(t.locationId)) {
    const w = a.get(t.locationId), v = OS(w.id, e), g = v ? a.get(v) : void 0, y = (g == null ? void 0 : g.name) ?? w.name, _ = (g == null ? void 0 : g.id) === w.id, S = [], E = /* @__PURE__ */ new Set();
    let R = w;
    for (; R && !E.has(R.id); )
      E.add(R.id), S.unshift(R), R = R.parentId ? a.get(R.parentId) : void 0;
    const F = S.map((P) => P.name).join(" › "), A = c(w, _);
    d.push({
      room: g ?? w,
      blocks: A.blocks,
      totalFiles: A.totalFiles,
      subLocationCount: A.subLocationCount
    }), f = _ ? `${y} — File Directory` : `${F}`, l = _ ? `Room Directory (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})` : `Scoped Export: ${F} (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`, u = Kc(S.map((P) => P.name).join("-")) || "location";
  } else if (t.scope === "room" && t.roomId && a.has(t.roomId)) {
    const w = a.get(t.roomId), v = c(w, !0);
    d.push({
      room: w,
      blocks: v.blocks,
      totalFiles: v.totalFiles,
      subLocationCount: v.subLocationCount
    }), f = `${w.name} — File Directory`, l = `Room & Cupboards (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`, u = Kc(w.name) || "room";
  } else {
    const w = e.filter((v) => !v.parentId || !n.has(v.parentId)).sort((v, g) => Ua(v.name, g.name));
    for (const v of w) {
      const g = c(v, !0);
      (g.totalFiles > 0 || t.includeEmpty) && d.push({
        room: v,
        blocks: g.blocks,
        totalFiles: g.totalFiles,
        subLocationCount: g.subLocationCount
      });
    }
    if (t.includeUnassigned) {
      const v = [];
      for (const g of r)
        (!g.locationId || !n.has(g.locationId)) && v.push(g);
      v.sort((g, y) => {
        if (t.sortBy === "fileCode") {
          const _ = Ua(g.fileCode || "", y.fileCode || "");
          if (_ !== 0) return _;
        }
        return Ua(g.title || "", y.title || "");
      }), h = v;
    }
    l = `All Rooms & Cupboards (Alphabetical by ${t.sortBy === "fileCode" ? "File Number" : "File Name"})`;
  }
  const m = d.length, p = d.reduce((w, v) => w + v.subLocationCount, 0), x = d.reduce((w, v) => w + v.totalFiles, 0) + h.length;
  return {
    title: f,
    subtitle: l,
    suggestedFileName: `filemap-${u}-${o}.pdf`,
    sections: d,
    unassignedFiles: h,
    totalRooms: m,
    totalLocations: p,
    totalFiles: x
  };
}
function ts(e) {
  if (e === 0) return "0 B";
  const r = ["B", "KB", "MB", "GB"], t = Math.min(Math.floor(Math.log(e) / Math.log(1024)), r.length - 1);
  return `${(e / Math.pow(1024, t)).toFixed(t === 0 ? 0 : 1)} ${r[t]}`;
}
function ke(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Jc(e) {
  const r = (e || "").trim();
  if (!r) return "#";
  const t = r[0].toUpperCase();
  return /^[A-Z]$/.test(t) ? t : "#";
}
function Zc(e) {
  return e.status === "checked_out" ? `<span class="stamp stamp-out">OUT</span>${e.checkedOutTo ? `<div class="out-who">${ke(e.checkedOutTo)}</div>` : ""}` : e.status === "archived" ? '<span class="stamp stamp-arch">ARCH</span>' : '<span class="stamp stamp-in">IN</span>';
}
function zn(e, r, t = !1, a = "") {
  if (e.length === 0)
    return '<div class="empty-note">No files stored in this location.</div>';
  const n = r.groupByLetter !== !1 && r.sortBy === "title";
  let i = "";
  if (n) {
    const s = /* @__PURE__ */ new Map();
    for (const c of e) {
      const f = Jc(c.title);
      s.set(f, (s.get(f) ?? 0) + 1);
    }
    let o = "";
    e.forEach((c, f) => {
      const l = Jc(c.title);
      if (l !== o) {
        o = l;
        const d = s.get(l) ?? 0;
        i += `
          <tr class="letter-row">
            <td colspan="${t ? 5 : 4}">
              <span class="letter-badge">${ke(l)}</span>
              <span class="letter-meta">${d} ${d === 1 ? "file" : "files"}</span>
            </td>
          </tr>`;
      }
      const u = [
        c.category && c.category !== "General" ? c.category : "",
        c.positionDetail
      ].filter(Boolean).join(" • ");
      i += `
        <tr>
          <td class="col-num">${f + 1}</td>
          <td class="col-title">
            <div class="file-title">${ke(c.title || "Untitled File")}</div>
            ${!t && u ? `<div class="file-sub">${ke(u)}</div>` : ""}
          </td>
          <td class="col-code">${ke(c.fileCode || "—")}</td>
          ${t ? `<td class="col-pos">${ke([a, u].filter(Boolean).join(" — ") || "—")}</td>` : ""}
          <td class="col-status">${Zc(c)}</td>
        </tr>`;
    });
  } else
    e.forEach((s, o) => {
      const c = [
        s.category && s.category !== "General" ? s.category : "",
        s.positionDetail
      ].filter(Boolean).join(" • ");
      i += `
        <tr>
          <td class="col-num">${o + 1}</td>
          <td class="col-title">
            <div class="file-title">${ke(s.title || "Untitled File")}</div>
            ${!t && c ? `<div class="file-sub">${ke(c)}</div>` : ""}
          </td>
          <td class="col-code">${ke(s.fileCode || "—")}</td>
          ${t ? `<td class="col-pos">${ke([a, c].filter(Boolean).join(" — ") || "—")}</td>` : ""}
          <td class="col-status">${Zc(s)}</td>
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
function cn(e) {
  const { eyebrow: r, mainTitle: t, code: a, notes: n, totalFiles: i, sortLabel: s, printedDate: o, sectionCount: c } = e;
  return `
    <div class="door-placard">
      <div class="placard-main">
        <div class="placard-left">
          <div class="placard-eyebrow">${ke(r)}</div>
          <div class="placard-title-row">
            <h1>${ke(t)}</h1>
            ${a ? `<span class="placard-code">${ke(a)}</span>` : ""}
          </div>
          ${n ? `<div class="placard-notes">${ke(n)}</div>` : ""}
        </div>
        <div class="placard-count-box">
          <div class="count-num">${i}</div>
          <div class="count-lbl">${i === 1 ? "FILE" : "FILES"}</div>
        </div>
      </div>
      <div class="placard-meta">
        <span>Sorted: <strong>${ke(s)}</strong></span>
        ${typeof c == "number" && c > 1 ? `<span>Sections: <strong>${c}</strong></span>` : ""}
        <span>Printed: <strong>${ke(o)}</strong></span>
      </div>
    </div>`;
}
function PS(e) {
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
function RS(e, r) {
  var o, c;
  const t = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric"
  }), a = r.sortBy === "fileCode" ? "File No. (A–Z)" : "File Name (A–Z)", n = r.scope === "location", i = !!r.pageBreakPerCupboard && !n;
  let s = "";
  if (n && e.sections.length === 1) {
    const f = e.sections[0], l = f.room.code ? `${f.room.name.toUpperCase()}  •  ${f.room.code.toUpperCase()}` : f.room.name.toUpperCase(), u = f.blocks[0], d = e.title.includes(" › ") ? e.title.split(" › ").slice(1).join(" › ") : e.title.replace(/ — File Directory$/, ""), h = cn({
      eyebrow: l,
      mainTitle: d,
      code: (u == null ? void 0 : u.location.code) || void 0,
      notes: (u == null ? void 0 : u.location.notes) || void 0,
      totalFiles: f.totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: f.blocks.length
    }), m = f.blocks.length === 0 ? '<div class="empty-page">No files stored in this cupboard / place yet.</div>' : f.blocks.map((p, x) => {
      const w = f.blocks.length > 1 || x > 0, v = t0[p.location.type] ?? p.location.type, g = p.location.code ? `<span class="shelf-code">${ke(p.location.code)}</span>` : "";
      return `
                <div class="shelf-block">
                  ${w ? `<div class="shelf-header">
                           <div class="shelf-header-left">
                             <span class="shelf-name">${ke(p.relativePath)}</span>
                             ${g}
                             <span class="shelf-type">${ke(v)}</span>
                           </div>
                           <span class="shelf-count">${p.files.length} ${p.files.length === 1 ? "FILE" : "FILES"}</span>
                         </div>` : ""}
                  ${zn(p.files, r, !1)}
                </div>`;
    }).join("");
    s = `<section class="sheet">${h}${m}</section>`;
  } else if (i) {
    let f = 0;
    for (const l of e.sections) {
      const u = l.room.code ? `${l.room.name.toUpperCase()}  •  ${l.room.code.toUpperCase()}` : l.room.name.toUpperCase(), d = PS(l.blocks);
      if (d.length === 0) {
        const h = f > 0 ? " page-break" : "";
        f += 1, s += `
          <section class="sheet${h}">
            ${cn({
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
      for (const h of d) {
        const m = f > 0 ? " page-break" : "";
        f += 1;
        const x = h.topName === "__room_direct__" ? `${l.room.name} (General)` : h.topName, w = cn({
          eyebrow: u,
          mainTitle: x,
          code: ((o = h.topBlock) == null ? void 0 : o.location.code) || void 0,
          notes: ((c = h.topBlock) == null ? void 0 : c.location.notes) || l.room.notes || void 0,
          totalFiles: h.totalFiles,
          sortLabel: a,
          printedDate: t,
          sectionCount: h.blocks.length
        }), v = h.blocks.map((g) => {
          const y = h.blocks.length > 1, _ = t0[g.location.type] ?? g.location.type, S = g.location.code ? `<span class="shelf-code">${ke(g.location.code)}</span>` : "", E = g.relativePath.includes(" › ") ? g.relativePath.split(" › ").slice(1).join(" › ") : g.relativePath;
          return `
              <div class="shelf-block">
                ${y ? `<div class="shelf-header">
                         <div class="shelf-header-left">
                           <span class="shelf-name">${ke(E)}</span>
                           ${S}
                           <span class="shelf-type">${ke(_)}</span>
                         </div>
                         <span class="shelf-count">${g.files.length} ${g.files.length === 1 ? "FILE" : "FILES"}</span>
                       </div>` : ""}
                ${zn(g.files, r, !1)}
              </div>`;
        }).join("");
        s += `<section class="sheet${m}">${w}${v}</section>`;
      }
    }
    if (e.unassignedFiles.length > 0) {
      const l = f > 0 ? " page-break" : "";
      s += `
        <section class="sheet${l}">
          ${cn({
        eyebrow: "FILEMAP  •  NOT YET PLACED",
        mainTitle: "Unassigned Files",
        totalFiles: e.unassignedFiles.length,
        sortLabel: a,
        printedDate: t
      })}
          <div class="shelf-block">
            ${zn(e.unassignedFiles, r, !1)}
          </div>
        </section>`;
    }
  } else {
    const f = r.scope === "room" && e.sections.length === 1 ? cn({
      eyebrow: "FILEMAP ROOM DIRECTORY",
      mainTitle: e.sections[0].room.name,
      code: e.sections[0].room.code || void 0,
      notes: e.sections[0].room.notes || void 0,
      totalFiles: e.sections[0].totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: e.sections[0].blocks.length
    }) : cn({
      eyebrow: "FILEMAP  •  OFFICE MASTER FILE INDEX",
      mainTitle: "All Rooms & Cupboards",
      totalFiles: e.totalFiles,
      sortLabel: a,
      printedDate: t,
      sectionCount: e.totalRooms
    }), l = e.sections.map((d, h) => {
      const m = r.pageBreakPerRoom && h > 0 ? " page-break" : "", p = d.room.code ? `<span class="room-code">${ke(d.room.code)}</span>` : "", x = !(r.scope === "room" && e.sections.length === 1), w = d.blocks.length === 0 ? '<div class="empty-note">No files stored in this room.</div>' : d.blocks.map((v) => {
        const g = v.isRoomDirect ? `Directly in ${d.room.name}` : v.relativePath, y = t0[v.location.type] ?? v.location.type, _ = v.location.code ? `<span class="shelf-code">${ke(v.location.code)}</span>` : "";
        return `
                    <div class="shelf-block">
                      <div class="shelf-header">
                        <div class="shelf-header-left">
                          <span class="shelf-name">${ke(g)}</span>
                          ${_}
                          <span class="shelf-type">${ke(y)}</span>
                        </div>
                        <span class="shelf-count">${v.files.length} ${v.files.length === 1 ? "FILE" : "FILES"}</span>
                      </div>
                      ${zn(v.files, r, !1)}
                    </div>`;
      }).join("");
      return `
          <section class="room-section${m}">
            ${x ? `<div class="room-banner">
                     <div class="room-banner-left">
                       <h2>${ke(d.room.name)} ${p}</h2>
                       ${d.room.notes ? `<div class="room-notes">${ke(d.room.notes)}</div>` : ""}
                     </div>
                     <span class="room-count">${d.totalFiles} ${d.totalFiles === 1 ? "FILE" : "FILES"}</span>
                   </div>` : ""}
            ${w}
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
              ${zn(e.unassignedFiles, r, !1)}
            </div>
          </section>` : "";
    s = `${f}${l}${u}`;
  }
  return s.trim() || (s = '<div class="empty-page">No files match the selected export filter.</div>'), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${ke(e.title)}</title>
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
async function LS(e, r, t, a) {
  const n = Mu(e, r, t), i = RS(n, t), s = tr.getPath("temp") || ws.tmpdir(), o = Ee.join(
    s,
    `filemap-pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );
  let c = null;
  try {
    await ge.writeFile(o, i, "utf8"), c = new kt({
      show: !1,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: !0,
        contextIsolation: !0,
        javascript: !1,
        partition: "filemap-pdf-temp"
      }
    }), await c.loadFile(o);
    const f = ke(n.title), l = ke(
      (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    ), u = await c.webContents.printToPDF({
      printBackground: !0,
      pageSize: "A4",
      displayHeaderFooter: !0,
      headerTemplate: "<div></div>",
      footerTemplate: `
        <div style="width:100%;font-size:7.5px;color:#334155;padding:0 10mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #cbd5e1;padding-top:3px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
          <span><strong>${f}</strong></span>
          <span>Printed ${l}</span>
          <span>Page <strong><span class="pageNumber"></span></strong> of <strong><span class="totalPages"></span></strong></span>
        </div>`
    });
    return await ge.writeFile(a, u), { fileCount: n.totalFiles };
  } finally {
    c && !c.isDestroyed() && c.destroy(), await ge.unlink(o).catch(() => {
    });
  }
}
function MS(e) {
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
function US(e, r) {
  const t = Math.max(1, e.trim().length);
  return t === 1 ? r : t === 2 ? Math.round(r * 0.86) : t === 3 ? Math.round(r * 0.72) : t <= 5 ? Math.round(r * 0.56) : t <= 8 ? Math.round(r * 0.42) : t <= 12 ? Math.round(r * 0.31) : Math.max(16, Math.round(r * 0.24));
}
function $S(e) {
  const r = MS(e.perPage), t = r.cols * r.rows, a = [];
  for (let i = 0; i < e.labels.length; i += t)
    a.push(e.labels.slice(i, i + t));
  const n = a.map((i, s) => {
    const o = [];
    for (let f = 0; f < t; f += 1) {
      const l = i[f];
      if (!l) {
        o.push('<div class="label-slot label-empty"></div>');
        continue;
      }
      const u = (l.mainText || "").trim() || "—", d = US(u, r.basePt), h = !!(l.title || l.subtitle);
      o.push(`
          <div class="label-slot${e.showCutLines ? " with-cut" : ""}">
            <div class="label-card">
              <div class="label-main">
                <span class="label-letter" style="font-size:${d}pt;">${ke(u)}</span>
              </div>
              ${h ? `<div class="label-footer">
                       ${l.title ? `<div class="label-title" style="font-size:${r.titlePt}pt;">${ke(l.title)}</div>` : ""}
                       ${l.subtitle ? `<div class="label-sub" style="font-size:${r.subPt}pt;">${ke(l.subtitle)}</div>` : ""}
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
  <title>${ke(e.title || "FileMap Labels")}</title>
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
async function zS(e, r) {
  const t = $S(e), a = tr.getPath("temp") || ws.tmpdir(), n = Ee.join(
    a,
    `filemap-labels-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );
  let i = null;
  try {
    await ge.writeFile(n, t, "utf8"), i = new kt({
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
    return await ge.writeFile(r, s), { labelCount: e.labels.length };
  } finally {
    i && !i.isDestroyed() && i.destroy(), await ge.unlink(n).catch(() => {
    });
  }
}
function Uu(e) {
  if (!e) return "—";
  const r = new Date(e);
  return Number.isNaN(r.getTime()) ? "—" : r.toLocaleString(void 0, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function Qc(e) {
  return e.length === 0 ? '<div class="empty-note">No files found for this selection.</div>' : `
    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th class="col-title">File Name</th>
          <th class="col-item">Backup Item</th>
          <th class="col-size">Size</th>
          <th class="col-date">Last Updated</th>
        </tr>
      </thead>
      <tbody>${e.map((t, a) => {
    const n = t.relativePath.includes("/") ? t.relativePath.slice(0, t.relativePath.lastIndexOf("/")) : "";
    return `
        <tr>
          <td class="col-num">${a + 1}</td>
          <td class="col-title">
            <div class="file-title">${ke(t.fileName)}</div>
            ${n ? `<div class="file-sub">${ke(n)}</div>` : ""}
          </td>
          <td class="col-item">${ke(t.itemName)}</td>
          <td class="col-size">${ke(ts(t.sizeBytes))}</td>
          <td class="col-date">${ke(Uu(t.modifiedAt))}</td>
        </tr>`;
  }).join("")}</tbody>
    </table>`;
}
function WS(e, r, t) {
  var f;
  const a = t.itemId && t.itemId !== "all" ? (f = e.items.find((l) => l.id === t.itemId)) == null ? void 0 : f.name : void 0, n = mo(r, t, a), i = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric"
  }), s = t.itemId && t.itemId !== "all" ? e.items.filter((l) => l.id === t.itemId) : e.items, o = t.includeSummaryTable && s.length > 0 ? `
        <div class="section-block">
          <div class="section-banner section-banner-muted">
            <span>BACKUP ITEMS SUMMARY</span>
            <span class="banner-count">${s.length} ${s.length === 1 ? "ITEM" : "ITEMS"}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th class="col-num">#</th>
                <th class="col-title">File / Folder</th>
                <th class="col-kind">Type</th>
                <th class="col-status">Status</th>
                <th class="col-date">Last Backup</th>
              </tr>
            </thead>
            <tbody>
              ${s.map((l, u) => {
    const d = l.backedUp ? '<span class="stamp stamp-ok">BACKED UP</span>' : l.lastError ? '<span class="stamp stamp-fail">FAILED</span>' : '<span class="stamp stamp-pend">PENDING</span>';
    return `
                    <tr>
                      <td class="col-num">${u + 1}</td>
                      <td class="col-title">
                        <div class="file-title">${ke(l.name)}</div>
                        ${l.lastError ? `<div class="file-sub">${ke(l.lastError)}</div>` : ""}
                      </td>
                      <td class="col-kind">${ke(l.kind === "folder" ? "Folder" : "File")}</td>
                      <td class="col-status">${d}</td>
                      <td class="col-date">${ke(Uu(l.lastBackedUpAt))}</td>
                    </tr>`;
  }).join("")}
            </tbody>
          </table>
        </div>` : "";
  let c = "";
  return n.totalFiles === 0 ? c = '<div class="empty-page">No backup files match the selected month / filter.</div>' : t.groupBy === "month" ? c = n.monthGroups.map(
    (l) => `
          <div class="section-block">
            <div class="section-banner">
              <span>${ke(l.label.toUpperCase())}</span>
              <span class="banner-count">${l.files.length} ${l.files.length === 1 ? "FILE" : "FILES"} • ${ke(ts(l.totalBytes))}</span>
            </div>
            ${Qc(l.files)}
          </div>`
  ).join("") : c = `
      <div class="section-block">
        <div class="section-banner">
          <span>FILES BY LAST UPDATED</span>
          <span class="banner-count">${n.totalFiles} ${n.totalFiles === 1 ? "FILE" : "FILES"} • ${ke(ts(n.totalBytes))}</span>
        </div>
        ${Qc(n.filteredFiles)}
      </div>`, `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${ke(n.title)}</title>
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
      font-size: 9pt;
      line-height: 1.3;
    }
    .report-placard {
      border: 2pt solid #0f172a;
      border-radius: 6px;
      margin-bottom: 12px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .placard-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 12px 14px;
    }
    .placard-eyebrow {
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .placard-main h1 {
      margin: 0;
      font-size: 17pt;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.02em;
    }
    .placard-sub {
      margin-top: 3px;
      font-size: 8.5pt;
      color: #334155;
    }
    .count-box {
      border: 1.5pt solid #0f172a;
      border-radius: 6px;
      padding: 6px 14px;
      text-align: center;
      background: #f8fafc;
      flex-shrink: 0;
      min-width: 72px;
    }
    .count-num {
      font-size: 17pt;
      font-weight: 900;
      line-height: 1;
    }
    .count-lbl {
      font-size: 6.8pt;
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
    .section-block {
      margin-bottom: 12px;
      border: 1pt solid #64748b;
      border-radius: 4px;
      overflow: hidden;
    }
    .section-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: #0f172a;
      color: #ffffff;
      padding: 6px 10px;
      font-size: 9.5pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      break-after: avoid;
      page-break-after: avoid;
    }
    .section-banner-muted {
      background: #334155;
    }
    .banner-count {
      font-size: 7.5pt;
      font-weight: 800;
      border: 0.8pt solid #ffffff;
      border-radius: 4px;
      padding: 1px 7px;
      white-space: nowrap;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead { display: table-header-group; }
    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    th {
      text-align: left;
      font-size: 7.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      background: #f1f5f9;
      border-bottom: 1.2pt solid #334155;
      border-right: 0.6pt solid #94a3b8;
      padding: 4.5px 7px;
    }
    th:last-child { border-right: none; }
    td {
      font-size: 8.5pt;
      padding: 4.5px 7px;
      border-bottom: 0.6pt solid #94a3b8;
      border-right: 0.6pt solid #cbd5e1;
      vertical-align: middle;
    }
    td:last-child { border-right: none; }
    tbody tr:last-child td { border-bottom: none; }
    .col-num { width: 32px; text-align: center; font-weight: 700; color: #334155; }
    .col-title { width: auto; word-break: break-word; }
    .col-item { width: 120px; color: #1e293b; font-weight: 600; word-break: break-word; }
    .col-size { width: 68px; text-align: right; white-space: nowrap; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 8pt; }
    .col-date { width: 122px; white-space: nowrap; font-size: 8pt; color: #334155; }
    .col-kind { width: 62px; text-align: center; font-size: 8pt; }
    .col-status { width: 82px; text-align: center; }
    .file-title { font-weight: 700; color: #0f172a; }
    .file-sub { font-size: 7.3pt; color: #475569; margin-top: 1px; }
    .stamp {
      display: inline-block;
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      padding: 1px 6px;
      border-radius: 3px;
      border: 1pt solid #0f172a;
      white-space: nowrap;
    }
    .stamp-ok { color: #065f46; border-color: #065f46; background: #ecfdf5; }
    .stamp-fail { color: #991b1b; border-color: #991b1b; background: #fef2f2; }
    .stamp-pend { color: #475569; border-color: #64748b; background: #f1f5f9; }
    .empty-note { padding: 10px 12px; font-style: italic; color: #475569; }
    .empty-page {
      text-align: center;
      color: #475569;
      border: 1pt dashed #64748b;
      border-radius: 6px;
      padding: 32px 16px;
    }
  </style>
</head>
<body>
  <div class="report-placard">
    <div class="placard-main">
      <div>
        <div class="placard-eyebrow">FILEMAP  •  BACKUP FILES REPORT</div>
        <h1>${ke(n.title)}</h1>
        <div class="placard-sub">${ke(n.subtitle)}</div>
      </div>
      <div class="count-box">
        <div class="count-num">${n.totalFiles}</div>
        <div class="count-lbl">${n.totalFiles === 1 ? "FILE" : "FILES"}</div>
      </div>
    </div>
    <div class="placard-meta">
      <span>Total Size: <strong>${ke(ts(n.totalBytes))}</strong></span>
      <span>Months: <strong>${n.monthCount}</strong></span>
      <span>Printed: <strong>${ke(i)}</strong></span>
    </div>
  </div>

  ${o}
  ${c}
</body>
</html>`;
}
async function HS(e, r, t, a) {
  var l;
  const n = t.itemId && t.itemId !== "all" ? (l = e.items.find((u) => u.id === t.itemId)) == null ? void 0 : l.name : void 0, i = mo(r, t, n), s = WS(e, r, t), o = tr.getPath("temp") || ws.tmpdir(), c = Ee.join(
    o,
    `filemap-backup-pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );
  let f = null;
  try {
    await ge.writeFile(c, s, "utf8"), f = new kt({
      show: !1,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: !0,
        contextIsolation: !0,
        javascript: !1,
        partition: "filemap-pdf-temp"
      }
    }), await f.loadFile(c);
    const u = ke(i.title), d = ke(
      (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    ), h = await f.webContents.printToPDF({
      printBackground: !0,
      pageSize: "A4",
      displayHeaderFooter: !0,
      headerTemplate: "<div></div>",
      footerTemplate: `
        <div style="width:100%;font-size:7.5px;color:#334155;padding:0 10mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #cbd5e1;padding-top:3px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
          <span><strong>${u}</strong></span>
          <span>Printed ${d}</span>
          <span>Page <strong><span class="pageNumber"></span></strong> of <strong><span class="totalPages"></span></strong></span>
        </div>`
    });
    return await ge.writeFile(a, h), { fileCount: i.totalFiles };
  } finally {
    f && !f.isDestroyed() && f.destroy(), await ge.unlink(c).catch(() => {
    });
  }
}
const $u = new Uint32Array(256);
for (let e = 0; e < 256; e += 1) {
  let r = e;
  for (let t = 0; t < 8; t += 1)
    r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
  $u[e] = r >>> 0;
}
function qc(e, r) {
  let t = e ^ 4294967295;
  for (let a = 0; a < r.length; a += 1)
    t = $u[(t ^ r[a]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function ef(e) {
  const r = new Date(Number.isFinite(e) && e > 0 ? e : Date.now()), t = Math.min(2107, Math.max(1980, r.getFullYear())), a = r.getMonth() + 1, n = r.getDate(), i = r.getHours(), s = r.getMinutes(), o = Math.floor(r.getSeconds() / 2), c = i << 11 | s << 5 | o, f = t - 1980 << 9 | a << 5 | n;
  return { dosTime: c, dosDate: f };
}
const VS = /* @__PURE__ */ new Set([
  ".zip",
  ".rar",
  ".7z",
  ".gz",
  ".bz2",
  ".xz",
  ".tar",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".mp4",
  ".mkv",
  ".avi",
  ".mov",
  ".mp3",
  ".wav",
  ".flac",
  ".aac",
  ".pdf",
  ".docx",
  ".xlsx",
  ".pptx",
  ".epub",
  ".apk"
]);
function jS(e, r) {
  if (r < 64) return !0;
  const t = Ee.extname(e).toLowerCase();
  return VS.has(t);
}
function GS(e) {
  return e.replace(/\\/g, "/").replace(/^\/+/, "").split("/").filter((r) => r && r !== "." && r !== "..").join("/");
}
async function XS(e, r) {
  if (e.destroyed)
    throw new Error("ZIP output stream closed");
  await new Promise((t, a) => {
    const n = (o) => {
      e.off("drain", i), a(o);
    }, i = () => {
      e.off("error", n), t();
    };
    e.once("error", n), e.write(r) ? (e.off("error", n), t()) : e.once("drain", i);
  });
}
class zu {
  constructor(r) {
    oe(this, "out");
    oe(this, "offset", 0);
    oe(this, "records", []);
    oe(this, "usedNames", /* @__PURE__ */ new Set());
    this.out = r;
  }
  uniqueName(r, t = !1) {
    let a = GS(r);
    a || (a = t ? "folder" : "file");
    const n = t ? "/" : "";
    let i = `${a}${n}`;
    if (!this.usedNames.has(i))
      return this.usedNames.add(i), i;
    const s = t ? "" : Ee.posix.extname(a), o = t ? a : a.slice(0, a.length - s.length);
    let c = 2;
    for (; this.usedNames.has(`${o} (${c})${s}${n}`); )
      c += 1;
    return i = `${o} (${c})${s}${n}`, this.usedNames.add(i), i;
  }
  async emit(r) {
    await XS(this.out, r), this.offset += r.length;
  }
  async addEmptyDir(r, t = Date.now()) {
    const a = this.uniqueName(r, !0), n = Buffer.from(a, "utf8"), { dosTime: i, dosDate: s } = ef(t), o = this.offset, c = Buffer.alloc(30);
    c.writeUInt32LE(67324752, 0), c.writeUInt16LE(20, 4), c.writeUInt16LE(2048, 6), c.writeUInt16LE(0, 8), c.writeUInt16LE(i, 10), c.writeUInt16LE(s, 12), c.writeUInt32LE(0, 14), c.writeUInt32LE(0, 18), c.writeUInt32LE(0, 22), c.writeUInt16LE(n.length, 26), c.writeUInt16LE(0, 28), await this.emit(c), await this.emit(n), this.records.push({
      nameBuf: n,
      method: 0,
      dosTime: i,
      dosDate: s,
      crc32: 0,
      compSize: 0,
      uncompSize: 0,
      offset: o,
      externalAttr: 16
      // DOS directory attribute
    });
  }
  async addFile(r, t, a, n, i) {
    const s = this.uniqueName(r, !1), o = Buffer.from(s, "utf8"), { dosTime: c, dosDate: f } = ef(a), l = jS(s, n), u = l ? 0 : 8, d = this.offset, h = Buffer.alloc(30);
    h.writeUInt32LE(67324752, 0), h.writeUInt16LE(20, 4), h.writeUInt16LE(2056, 6), h.writeUInt16LE(u, 8), h.writeUInt16LE(c, 10), h.writeUInt16LE(f, 12), h.writeUInt32LE(0, 14), h.writeUInt32LE(0, 18), h.writeUInt32LE(0, 22), h.writeUInt16LE(o.length, 26), h.writeUInt16LE(0, 28), await this.emit(h), await this.emit(o);
    let m = 0, p = 0, x = 0;
    if (l) {
      const v = oi(t, { highWaterMark: 65536 });
      for await (const g of v) {
        const y = Buffer.isBuffer(g) ? g : Buffer.from(g);
        m = qc(m, y), p += y.length, x += y.length, await this.emit(y), i && i(p);
      }
    } else {
      const v = mh.createDeflateRaw({ level: 6 }), g = oi(t, { highWaterMark: 64 * 1024 });
      g.on("data", (y) => {
        const _ = Buffer.isBuffer(y) ? y : Buffer.from(y);
        m = qc(m, _), p += _.length, i && i(p);
      }), g.on("error", (y) => {
        v.destroy(y);
      }), g.pipe(v);
      try {
        for await (const y of v) {
          const _ = Buffer.isBuffer(y) ? y : Buffer.from(y);
          x += _.length, await this.emit(_);
        }
      } catch (y) {
        throw g.destroy(), v.destroy(), y;
      }
    }
    const w = Buffer.alloc(16);
    w.writeUInt32LE(134695760, 0), w.writeUInt32LE(m >>> 0, 4), w.writeUInt32LE(x >>> 0, 8), w.writeUInt32LE(p >>> 0, 12), await this.emit(w), this.records.push({
      nameBuf: o,
      method: u,
      dosTime: c,
      dosDate: f,
      crc32: m >>> 0,
      compSize: x >>> 0,
      uncompSize: p >>> 0,
      offset: d,
      externalAttr: 32
      // archive bit for regular file
    });
  }
  async finalize() {
    const r = this.offset;
    for (const n of this.records) {
      const i = Buffer.alloc(46);
      i.writeUInt32LE(33639248, 0), i.writeUInt16LE(20, 4), i.writeUInt16LE(20, 6), i.writeUInt16LE(2056, 8), i.writeUInt16LE(n.method, 10), i.writeUInt16LE(n.dosTime, 12), i.writeUInt16LE(n.dosDate, 14), i.writeUInt32LE(n.crc32, 16), i.writeUInt32LE(n.compSize, 20), i.writeUInt32LE(n.uncompSize, 24), i.writeUInt16LE(n.nameBuf.length, 28), i.writeUInt16LE(0, 30), i.writeUInt16LE(0, 32), i.writeUInt16LE(0, 34), i.writeUInt16LE(0, 36), i.writeUInt32LE(n.externalAttr, 38), i.writeUInt32LE(n.offset >>> 0, 42), await this.emit(i), await this.emit(n.nameBuf);
    }
    const t = this.offset - r, a = Buffer.alloc(22);
    a.writeUInt32LE(101010256, 0), a.writeUInt16LE(0, 4), a.writeUInt16LE(0, 6), a.writeUInt16LE(Math.min(65535, this.records.length), 8), a.writeUInt16LE(Math.min(65535, this.records.length), 10), a.writeUInt32LE(t >>> 0, 12), a.writeUInt32LE(r >>> 0, 16), a.writeUInt16LE(0, 20), await this.emit(a);
  }
}
function Qi(e, r, t = 14) {
  const a = e.filter((o) => o.name !== r.name), n = [r, ...a];
  if (n.length <= t) return n;
  const i = n.filter((o) => o.status === "active"), s = n.filter((o) => o.status !== "active").slice(0, Math.max(0, t - i.length));
  return [...i, ...s];
}
async function YS(e) {
  const { files: r, emptyDirs: t = [], outputPath: a, itemId: n, itemName: i, onProgress: s } = e;
  await ge.mkdir(Ee.dirname(a), { recursive: !0 });
  const o = `${a}.${process.pid}.${Date.now()}.part`, c = Yn(o), f = new zu(c), l = r.length, u = r.reduce((g, y) => g + y.sizeBytes, 0);
  let d = 0, h = 0, m = 0, p = 0, x = [];
  const w = [], v = (g, y, _, S = !1) => {
    if (!s) return;
    const E = Date.now();
    if (!S && E - p < 80) return;
    p = E;
    const R = _ > 0 ? Math.min(100, Math.round(y / _ * 100)) : 100, F = l > 0 ? Math.min(100, Math.round(d / l * 100)) : 100;
    s({
      itemId: n,
      itemName: i,
      mode: "download",
      doneFiles: d,
      totalFiles: l,
      percent: F,
      phase: "transferring",
      currentFile: g,
      currentFilePercent: R,
      currentFileBytesDone: y,
      currentFileTotalBytes: _,
      failedFiles: w.length,
      skippedFiles: 0,
      bytesDone: m,
      totalBytes: u,
      recentFiles: x
    });
  };
  try {
    for (const y of t)
      await f.addEmptyDir(y);
    for (const y of r) {
      await new Promise((_) => setImmediate(_)), x = Qi(x, {
        name: y.entryName,
        status: "active",
        percent: y.sizeBytes === 0 ? 100 : 0,
        sizeBytes: y.sizeBytes,
        bytesDone: 0
      }), v(y.entryName, 0, y.sizeBytes, d === 0);
      try {
        await f.addFile(
          y.entryName,
          y.fullPath,
          y.mtimeMs,
          y.sizeBytes,
          (_) => {
            const S = y.sizeBytes > 0 ? Math.min(100, Math.round(_ / y.sizeBytes * 100)) : 100;
            x = Qi(x, {
              name: y.entryName,
              status: "active",
              percent: S,
              sizeBytes: y.sizeBytes,
              bytesDone: _
            }), v(y.entryName, _, y.sizeBytes, !1);
          }
        ), h += 1, x = Qi(x, {
          name: y.entryName,
          status: "done",
          percent: 100,
          sizeBytes: y.sizeBytes,
          bytesDone: y.sizeBytes
        });
      } catch (_) {
        const S = _ instanceof Error ? _.message : "Failed reading file";
        w.push({ name: y.entryName, error: S }), x = Qi(x, {
          name: y.entryName,
          status: "failed",
          percent: 0,
          sizeBytes: y.sizeBytes,
          bytesDone: 0,
          error: S
        });
      }
      d += 1, m += y.sizeBytes, v(y.entryName, y.sizeBytes, y.sizeBytes, d === l);
    }
    await f.finalize(), await new Promise((y, _) => {
      c.once("finish", y), c.once("error", _), c.end();
    }), await ge.rename(o, a);
    const g = w.length > 0 ? `${h}/${l} packed, ${w.length} failed (first: ${w[0].name} — ${w[0].error})` : null;
    return {
      ok: w.length === 0,
      fileCount: h,
      failedCount: w.length,
      errorSummary: g
    };
  } catch (g) {
    throw c.destroy(), await ge.unlink(o).catch(() => {
    }), g;
  }
}
function Dt(e) {
  return e.split(/[/\\]+/).filter((r) => r && r !== ".").join("/");
}
function Lt(e, r) {
  const t = Ee.resolve(e);
  if (!r || !r.trim())
    return t;
  const a = r.split(/[/\\]+/).filter((i) => i && i !== ".");
  if (a.some((i) => i === ".."))
    return null;
  const n = Ee.resolve(t, ...a);
  return n !== t && !n.startsWith(t + Ee.sep) ? null : n;
}
async function Wu(e, r = "") {
  const t = Dt(r), a = Lt(e, t);
  if (!a || !Ke(a))
    throw new Error("Folder not found.");
  if (!(await ge.stat(a)).isDirectory())
    throw new Error("Selected path is not a folder.");
  const i = await ge.readdir(a, { withFileTypes: !0 }), s = [];
  for (const o of i) {
    if (!o.isDirectory() && !o.isFile()) continue;
    const c = Ee.join(a, o.name);
    let f = 0, l = null;
    try {
      const u = await ge.stat(c);
      f = o.isDirectory() ? 0 : u.size, l = u.mtime.toISOString();
    } catch {
    }
    s.push({
      name: o.name,
      relativePath: t ? `${t}/${o.name}` : o.name,
      kind: o.isDirectory() ? "folder" : "file",
      sizeBytes: f,
      modifiedAt: l
    });
  }
  return s.sort((o, c) => o.kind !== c.kind ? o.kind === "folder" ? -1 : 1 : o.name.localeCompare(c.name, void 0, { sensitivity: "base", numeric: !0 })), { entries: s, subPath: t };
}
function KS(e) {
  if (e && typeof e == "object") {
    const r = e;
    if (typeof r.code == "string") return r.code;
    if (r.cause && typeof r.cause.code == "string") return r.cause.code;
  }
  return "";
}
function Ut(e) {
  return e instanceof Error ? e.message : String(e ?? "Unknown error");
}
function JS(e) {
  const r = KS(e);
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
  const t = Ut(e).toLowerCase();
  return t.includes("fetch failed") || t.includes("socket hang up") || t.includes("timeout") || t.includes("timed out") || t.includes("terminated") || t.includes("econnreset") || t.includes("ebusy") || t.includes("http 500") || t.includes("http 502") || t.includes("http 503") || t.includes("http 504");
}
function ZS(e) {
  return new Promise((r) => setTimeout(r, e));
}
function pa() {
  return new Promise((e) => setImmediate(e));
}
function it(e, r, t = 14) {
  const a = e.filter((o) => o.name !== r.name), n = [r, ...a];
  if (n.length <= t) return n;
  const i = n.filter((o) => o.status === "active"), s = n.filter((o) => o.status !== "active").slice(0, Math.max(0, t - i.length));
  return [...i, ...s];
}
async function Ba(e, r = 3) {
  let t = 0;
  for (; ; )
    try {
      return await e();
    } catch (a) {
      if (t += 1, t >= r || !JS(a))
        throw a;
      await ZS(t === 1 ? 300 : t === 2 ? 900 : 2e3);
    }
}
function pn(e, r, t) {
  if (t.length === 0) return null;
  const a = t[0];
  return `${r}/${e} completed, ${t.length} failed (first: ${a.name} — ${a.error})`;
}
async function ii(e, r, t) {
  try {
    const a = await ge.stat(e);
    return a.isFile() ? a.size === r && Math.abs(a.mtimeMs - t) < 2e3 : !1;
  } catch {
    return !1;
  }
}
async function $a(e, r, t) {
  const a = [], n = [], i = [];
  let s = 0, o = 0, c = 0;
  const f = Dt(r), l = async (u, d) => {
    c += 1, c % 50 === 0 && await pa();
    let h;
    try {
      h = await ge.lstat(u);
    } catch (p) {
      i.push({ path: d || u, error: Ut(p) });
      return;
    }
    if (h.isSymbolicLink())
      return;
    if (h.isFile()) {
      a.push({
        fullPath: u,
        relativePath: d,
        sizeBytes: h.size,
        mtimeMs: h.mtimeMs
      }), s += h.size;
      const p = Date.now();
      t && (a.length === 1 || p - o >= 100) && (o = p, t(a.length, d));
      return;
    }
    if (!h.isDirectory()) return;
    let m;
    try {
      m = await ge.readdir(u, { withFileTypes: !0 });
    } catch (p) {
      i.push({ path: d || u, error: Ut(p) });
      return;
    }
    if (m.length === 0) {
      d && n.push(d);
      return;
    }
    for (const p of m) {
      if (p.isSymbolicLink()) continue;
      const x = Ee.join(u, p.name), w = d ? `${d}/${p.name}` : p.name;
      if (p.isDirectory())
        await l(x, w);
      else if (p.isFile()) {
        c += 1, c % 50 === 0 && await pa();
        try {
          const v = await ge.lstat(x);
          if (v.isSymbolicLink() || !v.isFile()) continue;
          a.push({
            fullPath: x,
            relativePath: w,
            sizeBytes: v.size,
            mtimeMs: v.mtimeMs
          }), s += v.size;
          const g = Date.now();
          t && (a.length === 1 || g - o >= 100) && (o = g, t(a.length, w));
        } catch (v) {
          i.push({ path: w, error: Ut(v) });
        }
      }
    }
  };
  return await l(e, f), { files: a, emptyDirs: n, totalBytes: s, scanErrors: i };
}
function zr(e, r, t) {
  if (r.backupTargetPath && Ke(r.backupTargetPath))
    return { path: r.backupTargetPath, source: "backup" };
  const a = sr(e, {
    item: r,
    clientIp: t == null ? void 0 : t.clientIp
  });
  if (a != null && a.path) {
    const n = Ee.join(a.path, r.name);
    if (Ke(n))
      return { path: n, source: "backup" };
  }
  for (const n of er(e)) {
    if (!n.path) continue;
    const i = Ee.join(n.path, r.name);
    if (Ke(i))
      return { path: i, source: "backup" };
  }
  if (e.destinationPath) {
    const n = Ee.join(e.destinationPath, r.name);
    if (Ke(n))
      return { path: n, source: "backup" };
  }
  return !(t != null && t.backupOnly) && Ke(r.sourcePath) ? { path: r.sourcePath, source: "source" } : null;
}
async function g0(e, r) {
  const t = [];
  for (const a of e.items) {
    const n = zr(e, a, {
      backupOnly: r == null ? void 0 : r.backupOnly
    });
    if (!n) continue;
    const i = await $a(n.path, "");
    for (const s of i.files) {
      const o = Dt(s.relativePath) || a.name, c = o.split("/").pop() || a.name, f = new Date(s.mtimeMs).toISOString();
      t.push({
        itemId: a.id,
        itemName: a.name,
        itemKind: a.kind,
        relativePath: o,
        fileName: c,
        sizeBytes: s.sizeBytes,
        modifiedAt: f,
        monthKey: es(s.mtimeMs),
        lastBackedUpAt: a.lastBackedUpAt,
        source: n.source
      });
    }
  }
  return t;
}
async function Hu(e, r, t) {
  const a = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), n = (m) => m.replace(/[<>:"/\\|?*]+/g, "-").trim().slice(0, 60), i = [], s = [];
  if (r.mode === "entry" && r.itemId && r.subPath) {
    const m = e.items.find((y) => y.id === r.itemId);
    if (!m) throw new Error("Backup item not found.");
    const p = zr(e, m, { backupOnly: t == null ? void 0 : t.backupOnly });
    if (!p) throw new Error("Backed up folder not found on disk.");
    const x = Dt(r.subPath), w = Lt(p.path, x);
    if (!w || !Ke(w))
      throw new Error("Selected file or folder not found on disk.");
    const v = x.split("/").filter(Boolean).pop() || m.name, g = await $a(w, v);
    for (const y of g.files)
      i.push({
        entryName: Dt(y.relativePath) || v,
        fullPath: y.fullPath,
        sizeBytes: y.sizeBytes,
        mtimeMs: y.mtimeMs
      });
    return s.push(...g.emptyDirs), {
      files: i,
      emptyDirs: s,
      label: v,
      suggestedFileName: `${n(v) || "backup"}.zip`
    };
  }
  if (r.mode === "item" && r.itemId) {
    const m = e.items.find((w) => w.id === r.itemId);
    if (!m) throw new Error("Backup item not found.");
    const p = zr(e, m, { backupOnly: t == null ? void 0 : t.backupOnly });
    if (!p) throw new Error("Backed up item not found on disk.");
    const x = await $a(p.path, m.name);
    for (const w of x.files)
      i.push({
        entryName: Dt(w.relativePath) || m.name,
        fullPath: w.fullPath,
        sizeBytes: w.sizeBytes,
        mtimeMs: w.mtimeMs
      });
    return s.push(...x.emptyDirs), {
      files: i,
      emptyDirs: s,
      label: m.name,
      suggestedFileName: `${n(m.name) || "backup"}.zip`
    };
  }
  const o = er(e), c = o.find((m) => m.isDefault) ?? o[0], f = r.destinationId && r.destinationId !== "all" ? o.find((m) => m.id === r.destinationId) : null, l = f ? e.items.filter((m) => (m.destinationId || (c == null ? void 0 : c.id) || "") === f.id) : e.items, u = !f && o.length > 1;
  for (const m of l) {
    const p = zr(e, m, { backupOnly: t == null ? void 0 : t.backupOnly });
    if (!p) continue;
    const x = sr(e, { item: m }), w = u && x ? `${x.name}/${m.name}` : m.name, v = await $a(p.path, w);
    for (const g of v.files)
      i.push({
        entryName: Dt(g.relativePath) || w,
        fullPath: g.fullPath,
        sizeBytes: g.sizeBytes,
        mtimeMs: g.mtimeMs
      });
    s.push(...v.emptyDirs);
  }
  const d = f ? `${f.name} Backups` : "All Backups", h = f ? `filemap-${n(f.name).toLowerCase()}-backups-${a}.zip` : `filemap-all-backups-${a}.zip`;
  return { files: i, emptyDirs: s, label: d, suggestedFileName: h };
}
async function tf(e, r, t) {
  await new Promise((a, n) => {
    let i = !1, s = 0;
    const o = oi(e, { highWaterMark: 64 * 1024 }), c = Yn(r), f = (l) => {
      i || (i = !0, l ? (o.destroy(), c.destroy(), n(l)) : a());
    };
    o.on("data", (l) => {
      s += typeof l == "string" ? Buffer.byteLength(l) : l.length, t && t(s);
    }), o.on("error", f), c.on("error", f), c.on("finish", () => f()), o.pipe(c);
  });
}
let rf = 0;
function si(e) {
  return rf += 1, `${e}.${process.pid}.${rf}.filemap.part`;
}
async function r0(e) {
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
  const o = await ge.stat(r), c = [];
  if (o.isFile()) {
    const S = Ee.basename(r);
    let E = 0;
    if (s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: 0,
      totalFiles: 1,
      percent: 0,
      phase: "transferring",
      currentFile: S,
      currentFilePercent: 0,
      currentFileBytesDone: 0,
      currentFileTotalBytes: o.size,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: o.size,
      recentFiles: [
        {
          name: S,
          status: "active",
          percent: 0,
          sizeBytes: o.size,
          bytesDone: 0
        }
      ]
    }), await ii(t, o.size, o.mtimeMs))
      return s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: S,
        currentFilePercent: 100,
        currentFileBytesDone: o.size,
        currentFileTotalBytes: o.size,
        failedFiles: 0,
        skippedFiles: 1,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: S,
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
      return await ge.mkdir(Ee.dirname(t), { recursive: !0 }), await Ba(async () => {
        const F = si(t);
        try {
          await tf(r, F, (P) => {
            const N = Date.now();
            if (N - E < 80 && P < o.size) return;
            E = N;
            const W = o.size > 0 ? Math.min(100, Math.round(P / o.size * 100)) : 100;
            s({
              itemId: a,
              itemName: n,
              mode: i,
              doneFiles: 0,
              totalFiles: 1,
              percent: W,
              phase: "transferring",
              currentFile: S,
              currentFilePercent: W,
              currentFileBytesDone: P,
              currentFileTotalBytes: o.size,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: P,
              totalBytes: o.size,
              recentFiles: [
                {
                  name: S,
                  status: "active",
                  percent: W,
                  sizeBytes: o.size,
                  bytesDone: P
                }
              ]
            });
          });
          const A = new Date(o.mtimeMs);
          await ge.utimes(F, A, A).catch(() => {
          }), await ge.rename(F, t);
        } catch (A) {
          throw await ge.unlink(F).catch(() => {
          }), A;
        }
      }, 2), s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: S,
        currentFilePercent: 100,
        currentFileBytesDone: o.size,
        currentFileTotalBytes: o.size,
        failedFiles: 0,
        skippedFiles: 0,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: S,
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
    } catch (F) {
      const A = Ut(F);
      return c.push({ name: S, error: A }), s({
        itemId: a,
        itemName: n,
        mode: i,
        doneFiles: 1,
        totalFiles: 1,
        percent: 100,
        phase: "transferring",
        currentFile: S,
        currentFilePercent: 0,
        currentFileBytesDone: 0,
        currentFileTotalBytes: o.size,
        failedFiles: 1,
        skippedFiles: 0,
        bytesDone: o.size,
        totalBytes: o.size,
        recentFiles: [
          {
            name: S,
            status: "failed",
            percent: 0,
            sizeBytes: o.size,
            bytesDone: 0,
            error: A
          }
        ]
      }), {
        ok: !1,
        totalFiles: 1,
        copiedFiles: 0,
        skippedFiles: 0,
        failedFiles: c,
        errorSummary: A
      };
    }
  }
  const f = await $a(r, "", (S, E) => {
    s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: 0,
      totalFiles: S,
      percent: 0,
      phase: "scanning",
      currentFile: E,
      failedFiles: 0,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0
    });
  });
  for (const S of f.scanErrors)
    c.push({ name: S.path, error: S.error });
  await ge.mkdir(t, { recursive: !0 });
  const l = /* @__PURE__ */ new Set([Ee.resolve(t)]);
  for (const S of f.emptyDirs) {
    const E = Lt(t, S);
    E && !l.has(E) && (await ge.mkdir(E, { recursive: !0 }).catch(() => {
    }), l.add(E));
  }
  const u = f.files.length, d = f.totalBytes;
  if (u === 0) {
    const S = pn(
      f.scanErrors.length,
      0,
      c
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
      failedFiles: c.length,
      skippedFiles: 0,
      bytesDone: 0,
      totalBytes: 0
    }), {
      ok: c.length === 0,
      totalFiles: 0,
      copiedFiles: 0,
      skippedFiles: 0,
      failedFiles: c,
      errorSummary: S
    };
  }
  let h = 0, m = 0, p = 0, x = 0, w = 0, v = [];
  const g = (S, E, R, F = !1) => {
    const A = Date.now();
    if (!F && A - w < 80) return;
    w = A;
    const P = R > 0 ? Math.min(100, Math.round(E / R * 100)) : 100, N = Math.min(100, Math.round(h / u * 100));
    s({
      itemId: a,
      itemName: n,
      mode: i,
      doneFiles: h,
      totalFiles: u,
      percent: N,
      phase: "transferring",
      currentFile: S,
      currentFilePercent: P,
      currentFileBytesDone: E,
      currentFileTotalBytes: R,
      failedFiles: c.length,
      skippedFiles: p,
      bytesDone: x,
      totalBytes: d,
      recentFiles: v
    });
  };
  for (const S of f.files) {
    await pa();
    const E = Lt(t, S.relativePath);
    if (!E) {
      c.push({ name: S.relativePath, error: "Invalid destination path" }), v = it(v, {
        name: S.relativePath,
        status: "failed",
        percent: 0,
        sizeBytes: S.sizeBytes,
        bytesDone: 0,
        error: "Invalid destination path"
      }), h += 1, x += S.sizeBytes, g(S.relativePath, 0, S.sizeBytes, h === u);
      continue;
    }
    if (await ii(E, S.sizeBytes, S.mtimeMs)) {
      p += 1, v = it(v, {
        name: S.relativePath,
        status: "skipped",
        percent: 100,
        sizeBytes: S.sizeBytes,
        bytesDone: S.sizeBytes
      }), h += 1, x += S.sizeBytes, g(S.relativePath, S.sizeBytes, S.sizeBytes, h === 1 || h === u);
      continue;
    }
    v = it(v, {
      name: S.relativePath,
      status: "active",
      percent: S.sizeBytes === 0 ? 100 : 0,
      sizeBytes: S.sizeBytes,
      bytesDone: 0
    }), g(S.relativePath, 0, S.sizeBytes, h === 0);
    const F = Ee.dirname(E);
    try {
      l.has(F) || (await ge.mkdir(F, { recursive: !0 }), l.add(F)), await Ba(async () => {
        const A = si(E);
        try {
          await tf(S.fullPath, A, (N) => {
            const W = S.sizeBytes > 0 ? Math.min(100, Math.round(N / S.sizeBytes * 100)) : 100;
            v = it(v, {
              name: S.relativePath,
              status: "active",
              percent: W,
              sizeBytes: S.sizeBytes,
              bytesDone: N
            }), g(S.relativePath, N, S.sizeBytes, !1);
          });
          const P = new Date(S.mtimeMs);
          await ge.utimes(A, P, P).catch(() => {
          }), await ge.rename(A, E);
        } catch (P) {
          throw await ge.unlink(A).catch(() => {
          }), P;
        }
      }, 2), m += 1, v = it(v, {
        name: S.relativePath,
        status: "done",
        percent: 100,
        sizeBytes: S.sizeBytes,
        bytesDone: S.sizeBytes
      });
    } catch (A) {
      const P = Ut(A);
      c.push({ name: S.relativePath, error: P }), v = it(v, {
        name: S.relativePath,
        status: "failed",
        percent: 0,
        sizeBytes: S.sizeBytes,
        bytesDone: 0,
        error: P
      });
    }
    h += 1, x += S.sizeBytes, g(S.relativePath, S.sizeBytes, S.sizeBytes, h === 1 || h === u);
  }
  const y = m + p, _ = pn(
    u + f.scanErrors.length,
    y,
    c
  );
  return {
    ok: c.length === 0,
    totalFiles: u,
    copiedFiles: m,
    skippedFiles: p,
    failedFiles: c,
    errorSummary: _
  };
}
function QS() {
  const e = ws.networkInterfaces(), r = [];
  for (const t of Object.keys(e))
    for (const a of e[t] ?? [])
      a.family === "IPv4" && !a.internal && r.push(a.address);
  return r;
}
function Xr(e) {
  return (e.socket.remoteAddress ?? "").replace(/^::ffff:/, "").trim();
}
function Yr(e) {
  const r = e.headers["x-device-id"], t = (Array.isArray(r) ? r[0] : r ?? "").trim();
  if (t) return t;
  try {
    return (new URL(e.url ?? "/", "http://localhost").searchParams.get("deviceId") ?? "").trim() || null;
  } catch {
    return null;
  }
}
function Xn(e, r, t, a) {
  if (!t) return !0;
  if (e.ownerDeviceId)
    return e.ownerDeviceId === t;
  if (a) {
    const n = a.replace(/^::ffff:/, "").trim(), i = sr(r, { item: e });
    if (i != null && i.assignedIp && i.assignedIp.replace(/^::ffff:/, "").trim() === n)
      return !0;
  }
  return !1;
}
function Wn(e, r, t) {
  return r ? {
    ...e,
    items: e.items.filter(
      (a) => Xn(a, e, r, t)
    )
  } : e;
}
function Kr(e, r) {
  const t = e.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return t ? t.includes(":") ? `http://${t}` : `http://${t}:${r}` : "";
}
class qS {
  constructor(r, t) {
    oe(this, "store");
    oe(this, "onDataUpdated");
    oe(this, "onBackupUpdated");
    oe(this, "onBackupProgress");
    oe(this, "onStatusChanged");
    oe(this, "config", { role: "standalone", adminIp: "", port: 4747 });
    oe(this, "server", null);
    oe(this, "pollTimer", null);
    oe(this, "adminOnline", !1);
    oe(this, "lastSyncedAt", null);
    oe(this, "lastError", null);
    oe(this, "syncing", !1);
    oe(this, "uploading", !1);
    oe(this, "connectedClients", /* @__PURE__ */ new Map());
    oe(this, "watchers", /* @__PURE__ */ new Map());
    oe(this, "watchTimers", /* @__PURE__ */ new Map());
    oe(this, "uploadCooldownUntil", /* @__PURE__ */ new Map());
    oe(this, "pendingRetryByItemId", /* @__PURE__ */ new Map());
    oe(this, "lastStatusEmitAt", 0);
    oe(this, "emitStatusTimer", null);
    oe(this, "progressClearTimer", null);
    this.store = r, this.onDataUpdated = t.onDataUpdated, this.onBackupUpdated = t.onBackupUpdated, this.onBackupProgress = t.onBackupProgress, this.onStatusChanged = t.onStatusChanged;
  }
  requestRemoteRetry(r) {
    this.pendingRetryByItemId.set(r.id, {
      itemId: r.id,
      ownerDeviceId: r.ownerDeviceId,
      ownerIp: r.ownerIp,
      requestedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  clearRemoteRetry(r) {
    this.pendingRetryByItemId.delete(r);
  }
  consumePendingRetriesForClient(r, t) {
    if (this.pendingRetryByItemId.size === 0) return [];
    const a = [];
    for (const [n, i] of this.pendingRetryByItemId.entries()) {
      const s = !!(r && i.ownerDeviceId && i.ownerDeviceId === r), o = !!(!i.ownerDeviceId && t && i.ownerIp && i.ownerIp === t);
      (s || o || !i.ownerDeviceId && !i.ownerIp) && a.push(n);
    }
    for (const n of a)
      this.pendingRetryByItemId.delete(n);
    return a;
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
      if (Ke(t.sourcePath))
        try {
          const a = dh(t.sourcePath, { recursive: !0 }, () => {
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
      localIps: QS(),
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
    const r = Mi.createServer(async (t, a) => {
      const n = (t.url ?? "/").split("?")[0];
      try {
        if (t.method === "GET" && n === "/api/ping") {
          this.recordClient(t, "Ping");
          const i = Yr(t), s = Xr(t), o = this.consumePendingRetriesForClient(i, s);
          this.emitStatus(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              role: "admin",
              timestamp: (/* @__PURE__ */ new Date()).toISOString(),
              retryItemIds: o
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
          const i = Yr(t), s = Xr(t), o = await this.store.loadBackupData(), c = Wn(o, i, s), f = gt.serialize(c);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": f.byteLength
          }), a.end(f);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/check") {
          this.recordClient(t, "Checking backup files");
          const i = (t.socket.remoteAddress ?? "").replace(/^::ffff:/, ""), s = await this.store.loadBackupData(), o = [];
          for await (const h of t)
            o.push(Buffer.isBuffer(h) ? h : Buffer.from(h));
          const c = JSON.parse(Buffer.concat(o).toString("utf8")), f = c.itemId ? s.items.find((h) => h.id === c.itemId) : null, l = sr(s, {
            item: f,
            destinationId: c.destinationId,
            clientIp: i
          });
          if (!(l != null && l.path)) {
            a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: "Admin has not selected a backup destination folder yet."
              })
            );
            return;
          }
          const u = Array.isArray(c.files) ? c.files : [], d = [];
          for (let h = 0; h < u.length; h += 1) {
            h > 0 && h % 100 === 0 && await pa();
            const m = u[h];
            if (!m.relativePath) continue;
            const p = Lt(l.path, m.relativePath);
            p && typeof m.sizeBytes == "number" && typeof m.mtimeMs == "number" && await ii(p, m.sizeBytes, m.mtimeMs) && d.push(m.relativePath);
          }
          a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skip: d }));
          return;
        }
        if (t.method === "POST" && n === "/api/backup/upload") {
          t.setTimeout(6e4, () => {
            t.destroy(new Error("Upload request timed out on Admin"));
          }), this.recordClient(t, "Uploading backup file");
          const i = (t.socket.remoteAddress ?? "").replace(/^::ffff:/, ""), s = t.headers["x-relative-path"], o = decodeURIComponent(
            Array.isArray(s) ? s[0] : s ?? ""
          ).replace(/^[/\\]+/, ""), c = Array.isArray(t.headers["x-item-id"]) ? t.headers["x-item-id"][0] : t.headers["x-item-id"], f = Array.isArray(t.headers["x-destination-id"]) ? t.headers["x-destination-id"][0] : t.headers["x-destination-id"], l = await this.store.loadBackupData(), u = c ? l.items.find((S) => S.id === c) : null, d = sr(l, {
            item: u,
            destinationId: f || null,
            clientIp: i
          });
          if (!(d != null && d.path)) {
            t.resume(), a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: "Admin has not selected a backup destination folder yet."
              })
            );
            return;
          }
          const h = o ? Lt(d.path, o) : null;
          if (!h) {
            t.resume(), a.writeHead(400, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ error: "Invalid relative file path" }));
            return;
          }
          const m = Array.isArray(t.headers["x-file-size"]) ? t.headers["x-file-size"][0] : t.headers["x-file-size"], p = Array.isArray(t.headers["x-file-mtime"]) ? t.headers["x-file-mtime"][0] : t.headers["x-file-mtime"], x = t.headers["x-skip-if-match"] === "1", w = m !== void 0 ? Number(m) : NaN, v = p !== void 0 ? Number(p) : NaN;
          if (x && Number.isFinite(w) && Number.isFinite(v) && await ii(h, w, v)) {
            t.resume(), this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skipped: !0, targetPath: h }));
            return;
          }
          await ge.mkdir(Ee.dirname(h), { recursive: !0 });
          const g = si(h), y = Yn(g), _ = () => {
            y.destroy(new Error("Client aborted upload"));
          };
          t.once("aborted", _);
          try {
            if (await xh(t, y), t.off("aborted", _), Number.isFinite(v) && v > 0) {
              const S = new Date(v);
              await ge.utimes(g, S, S).catch(() => {
              });
            }
            await Ba(() => ge.rename(g, h), 3), this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, skipped: !1, targetPath: h }));
          } catch (S) {
            t.off("aborted", _), await ge.unlink(g).catch(() => {
            }), a.headersSent || (a.writeHead(500, { "Content-Type": "application/json", Connection: "close" }), a.end(
              JSON.stringify({
                error: Ut(S)
              })
            ));
          }
          return;
        }
        if (t.method === "GET" && n === "/api/backup/report-files") {
          this.recordClient(t, "Generating backup report");
          const i = Yr(t), s = Xr(t), o = await this.store.loadBackupData(), c = Wn(o, i, s), f = await g0(c, { backupOnly: !0 });
          this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ ok: !0, files: f }));
          return;
        }
        if (t.method === "GET" && n === "/api/backup/zip") {
          this.recordClient(t, "Downloading backup ZIP");
          const i = Yr(t), s = Xr(t), o = new URL(t.url ?? "/", "http://localhost"), c = o.searchParams.get("mode"), f = c === "item" || c === "entry" ? c : "all", l = o.searchParams.get("itemId") ?? void 0, u = o.searchParams.get("subPath") ?? void 0, d = o.searchParams.get("destinationId") ?? void 0, h = await this.store.loadBackupData(), m = Wn(h, i, s);
          if (l && !m.items.some((w) => w.id === l)) {
            a.writeHead(403, { "Content-Type": "application/json", Connection: "close" }), a.end(JSON.stringify({ error: "Access denied to this backup item" }));
            return;
          }
          const p = await Hu(
            m,
            { mode: f, itemId: l, subPath: u, destinationId: d },
            { backupOnly: !0 }
          );
          a.writeHead(200, {
            "Content-Type": "application/zip",
            Connection: "close",
            "Content-Disposition": `attachment; filename="${p.suggestedFileName.replace(/"/g, "")}"`,
            "x-zip-file-count": String(p.files.length)
          }), this.emitStatusThrottled();
          const x = new zu(a);
          for (const w of p.emptyDirs)
            await x.addEmptyDir(w);
          for (const w of p.files) {
            if (a.destroyed) break;
            await pa();
            try {
              await x.addFile(w.entryName, w.fullPath, w.mtimeMs, w.sizeBytes);
            } catch {
            }
          }
          a.destroyed || (await x.finalize(), a.end());
          return;
        }
        if (t.method === "GET" && n === "/api/backup/browse") {
          this.recordClient(t, "Browsing backup folder");
          const i = Yr(t), s = Xr(t), o = new URL(t.url ?? "/", "http://localhost"), c = o.searchParams.get("itemId") ?? "", f = o.searchParams.get("subPath") ?? "", l = await this.store.loadBackupData(), u = l.items.find((p) => p.id === c);
          if (!u) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          if (!Xn(u, l, i, s)) {
            a.writeHead(403, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Access denied to this backup folder" }));
            return;
          }
          const d = zr(l, u, { backupOnly: !0 });
          if (!d) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up folder not found on Admin disk" }));
            return;
          }
          const h = d.path;
          if (!Lt(h, f)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid folder path" }));
            return;
          }
          try {
            const p = await Wu(h, f);
            a.writeHead(200, { "Content-Type": "application/json" }), a.end(
              JSON.stringify({
                ok: !0,
                itemName: u.name,
                subPath: p.subPath,
                entries: p.entries,
                source: "backup"
              })
            );
          } catch (p) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(
              JSON.stringify({
                error: p instanceof Error ? p.message : "Could not open folder"
              })
            );
          }
          return;
        }
        if (t.method === "GET" && n === "/api/backup/files") {
          this.recordClient(t, "Listing backup files");
          const i = Yr(t), s = Xr(t), o = new URL(t.url ?? "/", "http://localhost"), c = o.searchParams.get("itemId") ?? "", f = o.searchParams.get("subPath") ?? "", l = await this.store.loadBackupData(), u = l.items.find((y) => y.id === c);
          if (!u) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
            return;
          }
          if (!Xn(u, l, i, s)) {
            a.writeHead(403, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Access denied to this backup item" }));
            return;
          }
          const d = zr(l, u, { backupOnly: !0 });
          if (!d) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up files not found on Admin disk" }));
            return;
          }
          const h = d.path, m = Dt(f), p = Lt(h, m);
          if (!p || !Ke(p)) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup subfolder path" }));
            return;
          }
          const x = await $a(p, m), w = x.files.map((y) => Dt(y.relativePath)), v = w.map(
            (y) => y ? Ee.join(u.name, ...y.split("/")) : u.name
          ), g = x.files.map((y) => ({
            entryPath: Dt(y.relativePath),
            sizeBytes: y.sizeBytes,
            mtimeMs: y.mtimeMs
          }));
          this.emitStatusThrottled(), a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              files: v,
              entryPaths: w,
              fileMeta: g,
              emptyDirs: x.emptyDirs,
              totalBytes: x.totalBytes
            })
          );
          return;
        }
        if (t.method === "GET" && n === "/api/backup/file") {
          this.recordClient(t, "Downloading backup file");
          const i = Yr(t), s = Xr(t), o = new URL(t.url ?? "/", "http://localhost"), c = o.searchParams.get("itemId") ?? "", f = o.searchParams.get("subPath") ?? "", l = (o.searchParams.get("rel") ?? "").replace(/^[/\\]+/, ""), u = await this.store.loadBackupData();
          let d = null;
          if (c && f) {
            const m = u.items.find((x) => x.id === c);
            if (!m) {
              a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backup item not found on Admin" }));
              return;
            }
            if (!Xn(m, u, i, s)) {
              a.writeHead(403, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Access denied to this backup file" }));
              return;
            }
            const p = zr(u, m, { backupOnly: !0 });
            if (!p) {
              a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Backed up file not found on Admin disk" }));
              return;
            }
            d = Lt(p.path, f);
          } else if (l) {
            for (const m of er(u)) {
              if (!m.path) continue;
              const p = Lt(m.path, l);
              if (p && Ke(p)) {
                d = p;
                break;
              }
            }
            !d && u.destinationPath && (d = Lt(u.destinationPath, l));
          }
          if (!d) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Invalid backup file request" }));
            return;
          }
          if (!Ke(d)) {
            a.writeHead(404, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "File not found on Admin" }));
            return;
          }
          const h = await ge.stat(d);
          if (!h.isFile()) {
            a.writeHead(400, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Requested path is not a file" }));
            return;
          }
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": h.size,
            "x-file-mtime": String(Math.round(h.mtimeMs))
          }), this.emitStatusThrottled(), oi(d).on("error", () => {
            a.headersSent ? a.destroy() : (a.writeHead(500, { "Content-Type": "application/json" }), a.end(JSON.stringify({ error: "Failed to read file on Admin" })));
          }).pipe(a);
          return;
        }
        if (t.method === "POST" && n === "/api/backup/mark-done") {
          this.recordClient(t, "Completed backup upload");
          const i = Yr(t), s = Xr(t), o = [];
          for await (const h of t)
            o.push(Buffer.isBuffer(h) ? h : Buffer.from(h));
          const c = JSON.parse(Buffer.concat(o).toString("utf8")), f = (/* @__PURE__ */ new Date()).toISOString();
          c.itemId && this.clearRemoteRetry(c.itemId);
          const l = await this.store.mutateBackupData((h) => {
            const m = h.items.map((p) => {
              if (p.id !== c.itemId) return p;
              const x = sr(h, {
                item: p,
                destinationId: c.destinationId,
                clientIp: s
              });
              return {
                ...p,
                destinationId: (x == null ? void 0 : x.id) ?? p.destinationId ?? null,
                ownerDeviceId: p.ownerDeviceId || i || void 0,
                ownerIp: s || p.ownerIp,
                lastAttemptAt: f,
                retryRequestedAt: null,
                backedUp: !c.partial,
                lastBackedUpAt: f,
                backupTargetPath: x != null && x.path ? Ee.join(x.path, p.name) : p.backupTargetPath,
                lastError: c.lastError ?? null
              };
            });
            return { ...h, items: m };
          });
          this.onBackupUpdated(l), this.emitStatus();
          const u = Wn(l, i, s), d = gt.serialize(u);
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": d.byteLength
          }), a.end(d);
          return;
        }
        if (t.method === "POST" && n === "/api/sync") {
          this.recordClient(t, "Synced changes");
          const i = Yr(t), s = Xr(t), o = [];
          for await (const x of t)
            o.push(Buffer.isBuffer(x) ? x : Buffer.from(x));
          const c = Buffer.concat(o), f = gt.deserialize(c), l = Array.isArray(f.ops) ? f.ops : [];
          let u = l;
          if (i) {
            const x = await this.store.loadBackupData();
            u = l.map((w) => w.type === "upsert_backup_item" && w.item ? {
              ...w,
              item: {
                ...w.item,
                ownerDeviceId: w.item.ownerDeviceId || i,
                ownerIp: s || w.item.ownerIp
              }
            } : w.type === "replace_backup" && w.backup ? {
              ...w,
              backup: {
                ...w.backup,
                items: (w.backup.items ?? []).map((v) => ({
                  ...v,
                  ownerDeviceId: v.ownerDeviceId || i,
                  ownerIp: s || v.ownerIp
                }))
              }
            } : w).filter((w) => {
              if (w.type === "delete_backup_item") {
                const v = x.items.find((g) => g.id === w.itemId);
                return !v || Xn(v, x, i, s);
              }
              return !0;
            });
          }
          const d = await this.store.applySyncOperations(u), h = await this.store.loadBackupData();
          this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.onDataUpdated(d), u.some(
            (x) => x.type === "replace_backup" || x.type === "upsert_backup_item" || x.type === "delete_backup_item"
          ) && this.onBackupUpdated(h), this.emitStatus();
          const m = Wn(h, i, s), p = gt.serialize({
            ok: !0,
            data: d,
            backup: m
          });
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": p.byteLength
          }), a.end(p);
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
  async fetchSkipSetFromAdmin(r, t, a) {
    const n = /* @__PURE__ */ new Set(), i = 500;
    for (let s = 0; s < a.length; s += i) {
      const o = a.slice(s, s + i);
      try {
        const c = await fetch(`${r}/api/backup/check`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Connection: "close" },
          body: JSON.stringify({
            itemId: t.id,
            destinationId: t.destinationId ?? void 0,
            files: o.map((l) => ({
              relativePath: l.relativePath,
              sizeBytes: l.sizeBytes,
              mtimeMs: Math.round(l.mtimeMs)
            }))
          }),
          signal: AbortSignal.timeout(3e4)
        });
        if (c.status === 404 || !c.ok) return n;
        const f = await c.json();
        if (Array.isArray(f.skip))
          for (const l of f.skip)
            n.add(l);
      } catch {
        return n;
      }
    }
    return n;
  }
  streamUploadFile(r, t, a, n) {
    return new Promise((i, s) => {
      let o = !1, c = 0;
      const f = new URL(`${r}/api/backup/upload`), l = oi(a.fullPath, { highWaterMark: 64 * 1024 }), u = (p, x) => {
        o || (o = !0, clearTimeout(h), p ? (l.destroy(), m.destroy(), s(p)) : i(x ?? { ok: !0, skipped: !1 }));
      }, d = () => {
        clearTimeout(h), h = setTimeout(() => {
          u(new Error(`Upload stalled for ${a.relativePath} (no progress for 25s)`));
        }, 25e3);
      };
      let h = setTimeout(() => {
        u(new Error(`Upload stalled for ${a.relativePath} (no progress for 25s)`));
      }, 25e3);
      const m = Mi.request(
        {
          hostname: f.hostname,
          port: f.port || 80,
          path: f.pathname,
          method: "POST",
          agent: !1,
          // Fresh socket per file — eliminates stale keep-alive deadlocks
          timeout: 25e3,
          headers: {
            Connection: "close",
            "Content-Type": "application/octet-stream",
            "Content-Length": String(a.sizeBytes),
            "x-item-id": t.id,
            "x-destination-id": t.destinationId ?? "",
            "x-relative-path": encodeURIComponent(a.relativePath),
            "x-file-size": String(a.sizeBytes),
            "x-file-mtime": String(Math.round(a.mtimeMs)),
            "x-skip-if-match": "0"
          }
        },
        (p) => {
          const x = [];
          p.on("data", (w) => {
            d(), x.push(Buffer.isBuffer(w) ? w : Buffer.from(w));
          }), p.on("end", () => {
            const w = Buffer.concat(x).toString("utf8"), v = p.statusCode ?? 0;
            if (v >= 200 && v < 300) {
              let g = !1;
              try {
                g = !!JSON.parse(w).skipped;
              } catch {
              }
              u(void 0, { ok: !0, skipped: g });
            } else
              u(new Error(w || `HTTP ${v}`));
          }), p.on("error", (w) => u(w)), p.on("aborted", () => u(new Error("Response aborted by Admin")));
        }
      );
      m.on("timeout", () => {
        u(new Error(`Upload timed out for ${a.relativePath}`));
      }), m.on("error", (p) => u(p)), l.on("data", (p) => {
        d(), c += typeof p == "string" ? Buffer.byteLength(p) : p.length, n && n(c);
      }), l.on("error", (p) => u(p)), l.pipe(m);
    });
  }
  async streamDownloadFileToPath(r, t, a, n, i) {
    if (a !== void 0 && n !== void 0 && await ii(t, a, n))
      return "skipped";
    const s = await this.store.getDeviceId();
    return await ge.mkdir(Ee.dirname(t), { recursive: !0 }), await Ba(async () => {
      const o = si(t);
      try {
        const c = await new Promise((f, l) => {
          let u = !1, d = 0, h = a ?? 0;
          const m = new URL(r);
          let p = null;
          const x = (y, _) => {
            u || (u = !0, clearTimeout(v), y ? (g.destroy(), p && p.destroy(), l(y)) : f(_));
          }, w = () => {
            clearTimeout(v), v = setTimeout(() => {
              x(new Error("Download stalled (no data for 25s)"));
            }, 25e3);
          };
          let v = setTimeout(() => {
            x(new Error("Download stalled (no data for 25s)"));
          }, 25e3);
          const g = Mi.get(
            {
              hostname: m.hostname,
              port: m.port || 80,
              path: `${m.pathname}${m.search}`,
              agent: !1,
              // Fresh socket per file — no stale keep-alive hangs
              timeout: 25e3,
              headers: {
                Connection: "close",
                "x-device-id": s
              }
            },
            (y) => {
              const _ = y.statusCode ?? 0;
              if (_ < 200 || _ >= 300) {
                y.resume(), x(new Error(`HTTP ${_}`));
                return;
              }
              const S = Number(y.headers["content-length"]);
              Number.isFinite(S) && S >= 0 && (h = S);
              const E = y.headers["x-file-mtime"], R = E ? Number(E) : n;
              p = Yn(o), p.on("error", (F) => x(F)), p.on("finish", () => x(void 0, R)), y.on("data", (F) => {
                w(), d += Buffer.isBuffer(F) ? F.length : Buffer.byteLength(F), i && i(d, h);
              }), y.on("error", (F) => x(F)), y.on("aborted", () => x(new Error("Download aborted by Admin"))), y.pipe(p);
            }
          );
          g.on("timeout", () => x(new Error("Download timed out"))), g.on("error", (y) => x(y));
        });
        if (c && Number.isFinite(c) && c > 0) {
          const f = new Date(c);
          await ge.utimes(o, f, f).catch(() => {
          });
        }
        await Ba(() => ge.rename(o, t), 3);
      } catch (c) {
        throw await ge.unlink(o).catch(() => {
        }), c;
      }
    }, 2), "downloaded";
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
    const a = await $a(r.sourcePath, r.name, (g, y) => {
      this.emitProgressSafe({
        itemId: r.id,
        itemName: r.name,
        mode: "upload",
        doneFiles: 0,
        totalFiles: g,
        percent: 0,
        phase: "scanning",
        currentFile: y,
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
      const g = pn(
        a.scanErrors.length,
        0,
        n
      );
      if (n.length > 0)
        return { data: null, ok: !1, error: g ?? "No readable files found" };
      const y = await fetch(`${t}/api/backup/mark-done`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Connection: "close" },
        body: JSON.stringify({ itemId: r.id, partial: !1, lastError: null }),
        signal: AbortSignal.timeout(15e3)
      });
      if (y.ok) {
        const _ = Buffer.from(await y.arrayBuffer()), S = gt.deserialize(_);
        return await this.store.saveBackupData(S), this.onBackupUpdated(S), { data: S, ok: !0 };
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
    const o = await this.fetchSkipSetFromAdmin(t, r, a.files);
    let c = 0, f = 0, l = 0, u = 0, d = 0, h = [];
    const m = (g, y, _, S = !1) => {
      const E = Date.now();
      if (!S && E - d < 80) return;
      d = E;
      const R = _ > 0 ? Math.min(100, Math.round(y / _ * 100)) : 100;
      this.emitProgressSafe({
        itemId: r.id,
        itemName: r.name,
        mode: "upload",
        doneFiles: c,
        totalFiles: i,
        percent: Math.min(100, Math.round(c / i * 100)),
        phase: "transferring",
        currentFile: g,
        currentFilePercent: R,
        currentFileBytesDone: y,
        currentFileTotalBytes: _,
        failedFiles: n.length,
        skippedFiles: l,
        bytesDone: u,
        totalBytes: s,
        recentFiles: h
      });
    };
    for (const g of a.files) {
      if (await pa(), o.has(g.relativePath)) {
        l += 1, h = it(h, {
          name: g.relativePath,
          status: "skipped",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        }), c += 1, u += g.sizeBytes, m(
          g.relativePath,
          g.sizeBytes,
          g.sizeBytes,
          c === 1 || c === i
        );
        continue;
      }
      h = it(h, {
        name: g.relativePath,
        status: "active",
        percent: g.sizeBytes === 0 ? 100 : 0,
        sizeBytes: g.sizeBytes,
        bytesDone: 0
      }), m(g.relativePath, 0, g.sizeBytes, !0);
      try {
        (await Ba(
          () => this.streamUploadFile(t, r, g, (_) => {
            const S = g.sizeBytes > 0 ? Math.min(100, Math.round(_ / g.sizeBytes * 100)) : 100;
            h = it(h, {
              name: g.relativePath,
              status: "active",
              percent: S,
              sizeBytes: g.sizeBytes,
              bytesDone: _
            }), m(g.relativePath, _, g.sizeBytes, !1);
          }),
          2
        )).skipped ? (l += 1, h = it(h, {
          name: g.relativePath,
          status: "skipped",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        })) : (f += 1, h = it(h, {
          name: g.relativePath,
          status: "done",
          percent: 100,
          sizeBytes: g.sizeBytes,
          bytesDone: g.sizeBytes
        }));
      } catch (y) {
        const _ = Ut(y);
        n.push({ name: g.relativePath, error: _ }), h = it(h, {
          name: g.relativePath,
          status: "failed",
          percent: 0,
          sizeBytes: g.sizeBytes,
          bytesDone: 0,
          error: _
        });
      }
      c += 1, u += g.sizeBytes, m(g.relativePath, g.sizeBytes, g.sizeBytes, !0);
    }
    const p = f + l, x = pn(
      i + a.scanErrors.length,
      p,
      n
    ), w = n.length > 0;
    this.emitProgressSafe({
      itemId: r.id,
      itemName: r.name,
      mode: "upload",
      doneFiles: i,
      totalFiles: i,
      percent: 100,
      phase: "finalizing",
      currentFile: w ? x ?? "Finished with errors" : "Done",
      currentFilePercent: 100,
      currentFileBytesDone: 0,
      currentFileTotalBytes: 0,
      failedFiles: n.length,
      skippedFiles: l,
      bytesDone: u,
      totalBytes: s,
      recentFiles: h
    });
    let v = null;
    try {
      const g = await this.store.getDeviceId(), y = await fetch(`${t}/api/backup/mark-done`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Connection: "close",
          "x-device-id": g
        },
        body: JSON.stringify({
          itemId: r.id,
          destinationId: r.destinationId ?? null,
          partial: w,
          lastError: x
        }),
        signal: AbortSignal.timeout(15e3)
      });
      if (y.ok) {
        const _ = Buffer.from(await y.arrayBuffer());
        v = gt.deserialize(_), await this.store.saveBackupData(v), this.onBackupUpdated(v);
      }
    } catch {
    }
    return w ? (this.uploadCooldownUntil.set(r.id, Date.now() + 3e4), { data: v, ok: !1, error: x ?? "Some files failed to upload" }) : (this.uploadCooldownUntil.delete(r.id), { data: v, ok: !0 });
  }
  async forceUploadItem(r) {
    const t = await this.store.loadBackupData(), a = t.items.find((i) => i.id === r);
    if (!a)
      return { data: t, ok: !1, error: "Backup item not found." };
    if (!Ke(a.sourcePath))
      return {
        data: t,
        ok: !1,
        error: "Source file or folder not found on this PC."
      };
    const n = Kr(this.config.adminIp, this.config.port);
    if (!n)
      return { data: t, ok: !1, error: "Admin IP is not set." };
    if (this.uploading)
      return { data: t, ok: !1, error: "Upload already in progress." };
    this.uploadCooldownUntil.delete(r), this.uploading = !0;
    try {
      const i = await this.uploadSingleItem(a, n);
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = i.ok ? null : i.error ?? null, await this.emitStatus(), {
        data: i.data ?? await this.store.loadBackupData(),
        ok: i.ok,
        error: i.error
      };
    } catch (i) {
      const s = Ut(i);
      return this.lastError = s, this.uploadCooldownUntil.set(a.id, Date.now() + 3e4), await this.emitStatus(), { data: t, ok: !1, error: s };
    } finally {
      this.uploading = !1, this.scheduleClearProgress(1200);
    }
  }
  async uploadPendingBackups(r) {
    if (this.config.role !== "employee" || this.uploading) return;
    const t = Kr(this.config.adminIp, this.config.port);
    if (!t) return;
    const a = new Set(r ?? []);
    for (const c of a)
      this.uploadCooldownUntil.delete(c);
    const n = await this.store.getDeviceId(), i = await this.store.loadBackupData(), s = Date.now(), o = i.items.filter(
      (c) => (a.has(c.id) || !c.backedUp) && (!c.ownerDeviceId || c.ownerDeviceId === n) && Ke(c.sourcePath) && (a.has(c.id) || (this.uploadCooldownUntil.get(c.id) ?? 0) <= s)
    );
    if (o.length !== 0) {
      this.uploading = !0;
      try {
        for (const c of o)
          try {
            const f = await this.uploadSingleItem(c, t);
            f.ok || (this.lastError = f.error ?? "Failed to upload backup", await this.emitStatus());
          } catch (f) {
            this.lastError = Ut(f), this.uploadCooldownUntil.set(c.id, Date.now() + 3e4), await this.emitStatus();
          }
      } finally {
        this.uploading = !1, this.scheduleClearProgress(1200);
      }
    }
  }
  async retryAllPendingBackups() {
    this.uploadCooldownUntil.clear();
    const r = await this.store.getDeviceId(), t = await this.store.loadBackupData(), a = t.items.filter(
      (n) => !n.backedUp && (!n.ownerDeviceId || n.ownerDeviceId === r) && Ke(n.sourcePath)
    );
    return a.length > 0 && !this.uploading && this.uploadPendingBackups(a.map((n) => n.id)), {
      data: t,
      startedCount: a.length,
      remoteQueuedCount: 0
    };
  }
  async downloadBackupItemFromAdmin(r, t) {
    const a = Kr(this.config.adminIp, this.config.port);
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
      const n = await this.store.getDeviceId(), i = await fetch(
        `${a}/api/backup/files?itemId=${encodeURIComponent(r.id)}&deviceId=${encodeURIComponent(n)}`,
        {
          headers: { "x-device-id": n },
          signal: AbortSignal.timeout(6e4)
        }
      );
      if (!i.ok) {
        const y = await i.text();
        throw new Error(y || "Could not list backup files on Admin.");
      }
      const s = await i.json(), o = Array.isArray(s.fileMeta) ? s.fileMeta : Array.isArray(s.entryPaths) ? s.entryPaths.map((y) => ({ entryPath: y, sizeBytes: 0, mtimeMs: 0 })) : Array.isArray(s.files) ? s.files.map((y) => ({
        entryPath: Dt(y).split("/").slice(1).join("/"),
        sizeBytes: 0,
        mtimeMs: 0
      })) : [], c = Ee.join(t, r.name);
      if (r.kind === "folder") {
        await ge.mkdir(c, { recursive: !0 });
        for (const y of s.emptyDirs ?? []) {
          const _ = Lt(c, y);
          _ && await ge.mkdir(_, { recursive: !0 }).catch(() => {
          });
        }
      }
      if (o.length === 0) {
        if (r.kind === "folder")
          return { ok: !0, savedPath: c };
        throw new Error("No files found in this backup on Admin.");
      }
      const f = o.length, l = typeof s.totalBytes == "number" ? s.totalBytes : o.reduce((y, _) => y + (_.sizeBytes || 0), 0);
      let u = 0, d = 0, h = 0, m = 0, p = 0, x = [];
      const w = [], v = (y, _, S, E = !1) => {
        const R = Date.now();
        if (!E && R - p < 80) return;
        p = R;
        const F = S > 0 ? Math.min(100, Math.round(_ / S * 100)) : 100;
        this.emitProgressSafe({
          itemId: r.id,
          itemName: r.name,
          mode: "download",
          doneFiles: u,
          totalFiles: f,
          percent: Math.min(100, Math.round(u / f * 100)),
          phase: "transferring",
          currentFile: y,
          currentFilePercent: F,
          currentFileBytesDone: _,
          currentFileTotalBytes: S,
          failedFiles: w.length,
          skippedFiles: h,
          bytesDone: m,
          totalBytes: l,
          recentFiles: x
        });
      };
      for (const y of o) {
        await pa();
        const _ = y.entryPath || r.name, S = y.sizeBytes || 0, E = r.kind === "file" ? c : Lt(c, y.entryPath);
        if (!E) {
          w.push({ name: _, error: "Invalid output path" }), x = it(x, {
            name: _,
            status: "failed",
            percent: 0,
            sizeBytes: S,
            bytesDone: 0,
            error: "Invalid output path"
          }), u += 1, m += S, v(_, 0, S, !0);
          continue;
        }
        const R = y.entryPath ? `${a}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(y.entryPath)}` : `${a}/api/backup/file?rel=${encodeURIComponent(r.name)}`;
        x = it(x, {
          name: _,
          status: "active",
          percent: S === 0 ? 100 : 0,
          sizeBytes: S,
          bytesDone: 0
        }), v(_, 0, S, !0);
        try {
          await this.streamDownloadFileToPath(
            R,
            E,
            y.sizeBytes || void 0,
            y.mtimeMs || void 0,
            (A, P) => {
              const N = P || S, W = N > 0 ? Math.min(100, Math.round(A / N * 100)) : 100;
              x = it(x, {
                name: _,
                status: "active",
                percent: W,
                sizeBytes: N,
                bytesDone: A
              }), v(_, A, N, !1);
            }
          ) === "skipped" ? (h += 1, x = it(x, {
            name: _,
            status: "skipped",
            percent: 100,
            sizeBytes: S,
            bytesDone: S
          })) : (d += 1, x = it(x, {
            name: _,
            status: "done",
            percent: 100,
            sizeBytes: S,
            bytesDone: S
          }));
        } catch (F) {
          const A = Ut(F);
          w.push({ name: _, error: A }), x = it(x, {
            name: _,
            status: "failed",
            percent: 0,
            sizeBytes: S,
            bytesDone: 0,
            error: A
          });
        }
        u += 1, m += S, v(_, S, S, !0);
      }
      const g = pn(
        f,
        d + h,
        w
      );
      return {
        ok: w.length === 0,
        savedPath: c,
        error: g ?? void 0
      };
    } catch (n) {
      return {
        ok: !1,
        error: Ut(n)
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }
  async downloadBackupZipFromAdmin(r, t, a) {
    const n = Kr(this.config.adminIp, this.config.port);
    if (!n)
      return { ok: !1, error: "Admin IP is not configured." };
    const i = await this.store.getDeviceId(), s = new URLSearchParams();
    s.set("mode", r.mode), s.set("deviceId", i), r.itemId && s.set("itemId", r.itemId), r.subPath && s.set("subPath", r.subPath), r.destinationId && s.set("destinationId", r.destinationId);
    const o = si(t);
    try {
      await ge.mkdir(Ee.dirname(t), { recursive: !0 }), this.emitProgressSafe({
        itemId: r.itemId || "__zip__",
        itemName: `${a}.zip`,
        mode: "download",
        doneFiles: 0,
        totalFiles: 1,
        percent: 0,
        phase: "scanning",
        currentFile: "Preparing ZIP on Admin...",
        currentFilePercent: 0,
        currentFileBytesDone: 0,
        currentFileTotalBytes: 0,
        bytesDone: 0,
        totalBytes: 0
      });
      const c = await new Promise((f, l) => {
        let u = !1, d = 0, h = 0;
        const m = new URL(`${n}/api/backup/zip?${s.toString()}`);
        let p = null;
        const x = (y, _ = 0) => {
          u || (u = !0, clearTimeout(v), y ? (g.destroy(), p && p.destroy(), l(y)) : f(_));
        }, w = () => {
          clearTimeout(v), v = setTimeout(() => {
            x(new Error("ZIP download stalled (no data for 45s)"));
          }, 45e3);
        };
        let v = setTimeout(() => {
          x(new Error("ZIP download stalled (no data for 45s)"));
        }, 45e3);
        const g = Mi.get(
          {
            hostname: m.hostname,
            port: m.port || 80,
            path: `${m.pathname}${m.search}`,
            agent: !1,
            timeout: 45e3,
            headers: {
              Connection: "close",
              "x-device-id": i
            }
          },
          (y) => {
            const _ = y.statusCode ?? 0;
            if (_ < 200 || _ >= 300) {
              y.resume(), x(
                new Error(
                  _ === 404 ? "Please update & restart the Admin app to enable ZIP downloads." : `ZIP download failed (HTTP ${_})`
                )
              );
              return;
            }
            const S = Number(y.headers["x-zip-file-count"] ?? 0);
            p = Yn(o), p.on("error", (E) => x(E)), p.on("finish", () => x(void 0, Number.isFinite(S) ? S : 0)), y.on("data", (E) => {
              w(), d += Buffer.isBuffer(E) ? E.length : Buffer.byteLength(E);
              const R = Date.now();
              R - h >= 100 && (h = R, this.emitProgressSafe({
                itemId: r.itemId || "__zip__",
                itemName: `${a}.zip`,
                mode: "download",
                doneFiles: 0,
                totalFiles: S || 1,
                percent: 50,
                phase: "transferring",
                currentFile: `Receiving ZIP (${(d / (1024 * 1024)).toFixed(1)} MB)...`,
                currentFilePercent: 50,
                currentFileBytesDone: d,
                currentFileTotalBytes: 0,
                bytesDone: d,
                totalBytes: 0
              }));
            }), y.on("error", (E) => x(E)), y.on("aborted", () => x(new Error("ZIP download aborted by Admin"))), y.pipe(p);
          }
        );
        g.on("timeout", () => x(new Error("ZIP download timed out"))), g.on("error", (y) => x(y));
      });
      return await ge.mkdir(Ee.dirname(t), { recursive: !0 }), await Ba(() => ge.rename(o, t), 3), this.emitProgressSafe({
        itemId: r.itemId || "__zip__",
        itemName: `${a}.zip`,
        mode: "download",
        doneFiles: c || 1,
        totalFiles: c || 1,
        percent: 100,
        phase: "finalizing",
        currentFile: "ZIP saved",
        currentFilePercent: 100,
        bytesDone: 0,
        totalBytes: 0
      }), { ok: !0, savedPath: t, fileCount: c };
    } catch (c) {
      return await ge.unlink(o).catch(() => {
      }), { ok: !1, error: Ut(c) };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }
  async getBackupReportFilesFromAdmin() {
    const r = Kr(this.config.adminIp, this.config.port);
    if (!r)
      return { ok: !1, error: "Admin IP is not configured." };
    try {
      const t = await this.store.getDeviceId(), a = await fetch(
        `${r}/api/backup/report-files?deviceId=${encodeURIComponent(t)}`,
        {
          headers: { "x-device-id": t },
          signal: AbortSignal.timeout(6e4)
        }
      );
      if (!a.ok)
        return {
          ok: !1,
          error: a.status === 404 ? "Please update & restart the Admin app to generate backup PDF reports." : `Failed to load backup files from Admin (${a.status})`
        };
      const n = await a.json();
      return {
        ok: !0,
        files: Array.isArray(n.files) ? n.files : []
      };
    } catch (t) {
      return {
        ok: !1,
        error: Ut(t)
      };
    }
  }
  async browseBackupFolderFromAdmin(r, t = "") {
    const a = Kr(this.config.adminIp, this.config.port);
    if (!a)
      return { ok: !1, error: "Admin IP is not configured." };
    const n = Dt(t);
    try {
      const i = await this.store.getDeviceId(), s = await fetch(
        `${a}/api/backup/browse?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(n)}&deviceId=${encodeURIComponent(i)}`,
        {
          headers: { "x-device-id": i },
          signal: AbortSignal.timeout(1e4)
        }
      ), o = await s.json();
      return !s.ok || !o.ok ? {
        ok: !1,
        error: o.error ?? `Failed to browse folder (${s.status})`
      } : {
        ok: !0,
        itemName: o.itemName ?? r.name,
        subPath: o.subPath ?? n,
        entries: Array.isArray(o.entries) ? o.entries : [],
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
    const i = Kr(this.config.adminIp, this.config.port);
    if (!i)
      return { ok: !1, error: "Admin IP is not configured." };
    const s = Dt(t), o = s.split("/").filter(Boolean).pop() ?? r.name;
    try {
      if (a === "file") {
        let A = 0;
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
          (P, N) => {
            const W = Date.now();
            if (W - A < 80 && (N === 0 || P < N)) return;
            A = W;
            const se = N > 0 ? Math.min(100, Math.round(P / N * 100)) : 0;
            this.emitProgressSafe({
              itemId: r.id,
              itemName: o,
              mode: "download",
              doneFiles: 0,
              totalFiles: 1,
              percent: se,
              phase: "transferring",
              currentFile: o,
              currentFilePercent: se,
              currentFileBytesDone: P,
              currentFileTotalBytes: N,
              failedFiles: 0,
              skippedFiles: 0,
              bytesDone: P,
              totalBytes: N,
              recentFiles: [
                {
                  name: o,
                  status: "active",
                  percent: se,
                  sizeBytes: N,
                  bytesDone: P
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
      const c = await this.store.getDeviceId(), f = await fetch(
        `${i}/api/backup/files?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(s)}&deviceId=${encodeURIComponent(c)}`,
        {
          headers: { "x-device-id": c },
          signal: AbortSignal.timeout(6e4)
        }
      );
      if (!f.ok) {
        const A = await f.text();
        throw new Error(A || "Could not list folder files on Admin.");
      }
      const l = await f.json(), u = Array.isArray(l.fileMeta) ? l.fileMeta : Array.isArray(l.entryPaths) ? l.entryPaths.map((A) => ({ entryPath: A, sizeBytes: 0, mtimeMs: 0 })) : [], d = s.split("/").filter(Boolean), h = Math.max(0, d.length - 1), m = Ee.join(n, o);
      await ge.mkdir(m, { recursive: !0 });
      for (const A of l.emptyDirs ?? []) {
        const P = Dt(A).split("/").slice(h), N = Lt(n, P.join("/"));
        N && await ge.mkdir(N, { recursive: !0 }).catch(() => {
        });
      }
      if (u.length === 0)
        return { ok: !0, savedPath: m };
      const p = u.length, x = typeof l.totalBytes == "number" ? l.totalBytes : u.reduce((A, P) => A + (P.sizeBytes || 0), 0);
      let w = 0, v = 0, g = 0, y = 0, _ = 0, S = [];
      const E = [], R = (A, P, N, W = !1) => {
        const se = Date.now();
        if (!W && se - _ < 80) return;
        _ = se;
        const z = N > 0 ? Math.min(100, Math.round(P / N * 100)) : 100;
        this.emitProgressSafe({
          itemId: r.id,
          itemName: o,
          mode: "download",
          doneFiles: w,
          totalFiles: p,
          percent: Math.min(100, Math.round(w / p * 100)),
          phase: "transferring",
          currentFile: A,
          currentFilePercent: z,
          currentFileBytesDone: P,
          currentFileTotalBytes: N,
          failedFiles: E.length,
          skippedFiles: g,
          bytesDone: y,
          totalBytes: x,
          recentFiles: S
        });
      };
      for (const A of u) {
        await pa();
        const P = A.sizeBytes || 0, N = Dt(A.entryPath).split("/").slice(h), W = Lt(n, N.join("/"));
        if (!W) {
          E.push({ name: A.entryPath, error: "Invalid output path" }), S = it(S, {
            name: A.entryPath,
            status: "failed",
            percent: 0,
            sizeBytes: P,
            bytesDone: 0,
            error: "Invalid output path"
          }), w += 1, y += P, R(A.entryPath, 0, P, !0);
          continue;
        }
        S = it(S, {
          name: A.entryPath,
          status: "active",
          percent: P === 0 ? 100 : 0,
          sizeBytes: P,
          bytesDone: 0
        }), R(A.entryPath, 0, P, !0);
        try {
          await this.streamDownloadFileToPath(
            `${i}/api/backup/file?itemId=${encodeURIComponent(r.id)}&subPath=${encodeURIComponent(A.entryPath)}`,
            W,
            A.sizeBytes || void 0,
            A.mtimeMs || void 0,
            (z, ee) => {
              const re = ee || P, Ue = re > 0 ? Math.min(100, Math.round(z / re * 100)) : 100;
              S = it(S, {
                name: A.entryPath,
                status: "active",
                percent: Ue,
                sizeBytes: re,
                bytesDone: z
              }), R(A.entryPath, z, re, !1);
            }
          ) === "skipped" ? (g += 1, S = it(S, {
            name: A.entryPath,
            status: "skipped",
            percent: 100,
            sizeBytes: P,
            bytesDone: P
          })) : (v += 1, S = it(S, {
            name: A.entryPath,
            status: "done",
            percent: 100,
            sizeBytes: P,
            bytesDone: P
          }));
        } catch (se) {
          const z = Ut(se);
          E.push({ name: A.entryPath, error: z }), S = it(S, {
            name: A.entryPath,
            status: "failed",
            percent: 0,
            sizeBytes: P,
            bytesDone: 0,
            error: z
          });
        }
        w += 1, y += P, R(A.entryPath, P, P, !0);
      }
      const F = pn(
        p,
        v + g,
        E
      );
      return {
        ok: E.length === 0,
        savedPath: m,
        error: F ?? void 0
      };
    } catch (c) {
      return {
        ok: !1,
        error: Ut(c)
      };
    } finally {
      this.scheduleClearProgress(1200);
    }
  }
  async enqueueOperation(r) {
    if (this.config.role !== "employee") return;
    const t = await this.store.loadSyncQueue();
    t.push(r), await this.store.saveSyncQueue(t), await this.emitStatus(), r.type === "replace_backup" || r.type === "upsert_backup_item" ? this.syncNow().then(() => this.uploadPendingBackups()) : this.syncNow();
  }
  async downloadFromAdmin() {
    const r = Kr(this.config.adminIp, this.config.port);
    if (!r)
      return { ok: !1, error: "Please enter the Admin IP address first." };
    try {
      const t = await this.store.getDeviceId(), [a, n, i] = await Promise.all([
        fetch(`${r}/api/bson/blueprint`, { signal: AbortSignal.timeout(5e3) }),
        fetch(`${r}/api/bson/files`, { signal: AbortSignal.timeout(5e3) }),
        fetch(`${r}/api/bson/backup?deviceId=${encodeURIComponent(t)}`, {
          headers: { "x-device-id": t },
          signal: AbortSignal.timeout(1e4)
        })
      ]);
      if (!a.ok || !n.ok)
        throw new Error("Admin server returned an error.");
      const s = Buffer.from(await a.arrayBuffer()), o = Buffer.from(await n.arrayBuffer());
      if (await this.store.writeRawBson("blueprint", s), await this.store.writeRawBson("files", o), i.ok) {
        const f = Buffer.from(await i.arrayBuffer()), l = gt.deserialize(f), u = ni({
          destinationPath: typeof l.destinationPath == "string" ? l.destinationPath : "",
          destinations: Array.isArray(l.destinations) ? l.destinations : void 0,
          items: Array.isArray(l.items) ? l.items : []
        });
        await this.store.saveBackupData(u), this.onBackupUpdated(u);
      }
      const c = await this.store.load();
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, this.onDataUpdated(c), await this.emitStatus(), { ok: !0, data: c };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Could not reach Admin server";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, error: a };
    }
  }
  async syncNow() {
    if (this.config.role !== "employee")
      return { ok: !0, syncedCount: 0 };
    const r = Kr(this.config.adminIp, this.config.port);
    if (!r)
      return { ok: !1, syncedCount: 0, error: "Admin IP is not set." };
    if (this.syncing)
      return { ok: !1, syncedCount: 0 };
    this.syncing = !0;
    try {
      const t = await this.store.getDeviceId(), a = await this.store.loadSyncQueue();
      if (a.length === 0) {
        const u = await fetch(
          `${r}/api/ping?deviceId=${encodeURIComponent(t)}`,
          {
            headers: { "x-device-id": t },
            signal: AbortSignal.timeout(8e3)
          }
        );
        if (!u.ok) throw new Error("Admin server unreachable");
        let d = [];
        try {
          const h = await u.json();
          Array.isArray(h.retryItemIds) && (d = h.retryItemIds.filter((m) => typeof m == "string"));
        } catch {
        }
        if (!this.uploading)
          try {
            const h = await fetch(
              `${r}/api/bson/backup?deviceId=${encodeURIComponent(t)}`,
              {
                headers: { "x-device-id": t },
                signal: AbortSignal.timeout(1e4)
              }
            );
            if (h.ok) {
              const m = Buffer.from(await h.arrayBuffer()), p = gt.deserialize(m), x = ni({
                destinationPath: typeof p.destinationPath == "string" ? p.destinationPath : "",
                destinations: Array.isArray(p.destinations) ? p.destinations : void 0,
                items: Array.isArray(p.items) ? p.items : []
              }), w = await this.store.loadSyncQueue();
              !this.uploading && w.length === 0 && (await this.store.saveBackupData(x), this.onBackupUpdated(x));
            }
          } catch {
          }
        return this.adminOnline = !0, this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(d.length > 0 ? d : void 0), { ok: !0, syncedCount: 0 };
      }
      const n = new Set(a.map((u) => u.id)), i = gt.serialize({ ops: a }), s = await fetch(`${r}/api/sync`, {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "x-device-id": t
        },
        body: new Uint8Array(i),
        signal: AbortSignal.timeout(15e3)
      });
      if (!s.ok)
        throw new Error(`Sync failed (${s.status})`);
      const o = Buffer.from(await s.arrayBuffer()), c = gt.deserialize(o), l = (await this.store.loadSyncQueue()).filter((u) => !n.has(u.id));
      return await this.store.saveSyncQueue(l), c.data && (await this.store.saveBlueprint(c.data.locations), await this.store.saveFiles(c.data.files), this.onDataUpdated(c.data)), c.backup && l.length === 0 && (await this.store.saveBackupData(c.backup), this.onBackupUpdated(c.backup)), this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), await this.uploadPendingBackups(), { ok: !0, syncedCount: a.length, data: c.data };
    } catch (t) {
      const a = t instanceof Error ? t.message : "Admin offline";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, syncedCount: 0, error: a };
    } finally {
      this.syncing = !1;
    }
  }
}
const Vu = Ee.dirname(ph(import.meta.url));
process.env.APP_ROOT = Ee.join(Vu, "..");
const w0 = process.env.VITE_DEV_SERVER_URL, pE = Ee.join(process.env.APP_ROOT, "dist-electron"), ju = Ee.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = w0 ? Ee.join(process.env.APP_ROOT, "public") : ju;
let xe = null, Ca = null, a0 = null, na = null, Ht = { autoStartOnBoot: !1, runInBackground: !0 }, xo = !1, Oa = null;
function ln(e) {
  Oa && (clearTimeout(Oa), Oa = null), xe == null || xe.webContents.send("filemap:backup-progress", e);
}
function Jr(e = 1200) {
  Oa && clearTimeout(Oa), Oa = setTimeout(() => {
    Oa = null, xe == null || xe.webContents.send("filemap:backup-progress", null);
  }, e);
}
function Te() {
  return a0 || (a0 = new BS(tr.getPath("userData"))), a0;
}
function ze() {
  return na || (na = new qS(Te(), {
    onDataUpdated: (e) => {
      xe == null || xe.webContents.send("filemap:data-updated", e);
    },
    onBackupUpdated: (e) => {
      xe == null || xe.webContents.send("filemap:backup-updated", e);
    },
    onBackupProgress: (e) => {
      ln(e);
    },
    onStatusChanged: (e) => {
      xe == null || xe.webContents.send("filemap:sync-status-changed", e);
    }
  })), na;
}
function eE() {
  De.handle("filemap:load", async () => Te().load()), De.handle("filemap:save-blueprint", async (r, t) => {
    const a = await Te().saveBlueprint(t);
    return await ze().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_blueprint",
      locations: t
    }), a;
  }), De.handle("filemap:save-files", async (r, t) => {
    const a = await Te().saveFiles(t);
    return await ze().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_files",
      files: t
    }), a;
  }), De.handle("filemap:sync-status", async () => ze().getStatus()), De.handle("filemap:set-sync-config", async (r, t) => ze().setConfig(t)), De.handle("filemap:download-from-admin", async () => ze().downloadFromAdmin()), De.handle("filemap:sync-now", async () => ze().syncNow()), De.handle("filemap:get-app-settings", async () => Ht), De.handle("filemap:get-device-id", async () => Te().getDeviceId()), De.handle("filemap:set-app-settings", async (r, t) => (Ht = {
    autoStartOnBoot: !!t.autoStartOnBoot,
    runInBackground: !!t.runInBackground
  }, await Te().saveAppSettings(Ht), go(Ht.autoStartOnBoot), Gu(), Ht)), De.handle("filemap:backup-load", async () => Te().loadBackupData()), De.handle("filemap:backup-select-dest", async () => {
    const r = xe ?? kt.getFocusedWindow(), t = {
      title: "Select Backup Location Folder",
      properties: ["openDirectory", "createDirectory"]
    }, a = r ? await Ge.showOpenDialog(r, t) : await Ge.showOpenDialog(t), n = await Te().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const i = a.filePaths[0], s = er(n);
    let o;
    if (s.length === 0)
      o = [
        {
          id: `dest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          name: Ee.basename(i) || "Default Location",
          path: i,
          isDefault: !0
        }
      ];
    else {
      const f = s.findIndex((u) => u.isDefault), l = f >= 0 ? f : 0;
      o = s.map(
        (u, d) => d === l ? { ...u, path: i } : u
      );
    }
    const c = { ...n, destinationPath: i, destinations: o };
    return await Te().saveBackupData(c), c;
  }), De.handle(
    "filemap:backup-add-dest",
    async (r, t) => {
      var m, p, x, w, v;
      const a = xe ?? kt.getFocusedWindow(), n = {
        title: `Select Folder for "${((m = t.name) == null ? void 0 : m.trim()) || "New Backup Location"}"`,
        properties: ["openDirectory", "createDirectory"]
      }, i = a ? await Ge.showOpenDialog(a, n) : await Ge.showOpenDialog(n), s = await Te().loadBackupData();
      if (i.canceled || i.filePaths.length === 0)
        return { data: s, canceled: !0 };
      const o = i.filePaths[0], c = er(s), f = c.length === 0 || !!t.isDefault, l = {
        id: `dest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name: ((p = t.name) == null ? void 0 : p.trim()) || Ee.basename(o) || "Backup Location",
        path: o,
        assignedTo: ((x = t.assignedTo) == null ? void 0 : x.trim()) || void 0,
        assignedIp: ((w = t.assignedIp) == null ? void 0 : w.trim()) || void 0,
        isDefault: f
      }, u = f ? [...c.map((g) => ({ ...g, isDefault: !1 })), l] : [...c, l], d = ((v = u.find((g) => g.isDefault)) == null ? void 0 : v.path) || o, h = { ...s, destinationPath: d, destinations: u };
      return await Te().saveBackupData(h), { data: h, added: l };
    }
  ), De.handle("filemap:backup-update-dest", async (r, t) => {
    var c;
    const a = await Te().loadBackupData(), i = er(a).map((f) => {
      var l, u;
      return f.id === t.id ? {
        ...f,
        name: t.name.trim() || f.name,
        assignedTo: ((l = t.assignedTo) == null ? void 0 : l.trim()) || void 0,
        assignedIp: ((u = t.assignedIp) == null ? void 0 : u.trim()) || void 0,
        isDefault: t.isDefault ? !0 : f.isDefault
      } : t.isDefault ? { ...f, isDefault: !1 } : f;
    }), s = ((c = i.find((f) => f.isDefault)) == null ? void 0 : c.path) || "", o = { ...a, destinationPath: s, destinations: i };
    return await Te().saveBackupData(o), o;
  }), De.handle("filemap:backup-change-dest-path", async (r, t) => {
    var h;
    const a = await Te().loadBackupData(), n = er(a), i = n.find((m) => m.id === t);
    if (!i) return a;
    const s = xe ?? kt.getFocusedWindow(), o = {
      title: `Choose New Folder for "${i.name}"`,
      properties: ["openDirectory", "createDirectory"]
    }, c = s ? await Ge.showOpenDialog(s, o) : await Ge.showOpenDialog(o);
    if (c.canceled || c.filePaths.length === 0)
      return a;
    const f = c.filePaths[0], l = n.map(
      (m) => m.id === t ? { ...m, path: f } : m
    ), u = ((h = l.find((m) => m.isDefault)) == null ? void 0 : h.path) || "", d = { ...a, destinationPath: u, destinations: l };
    return await Te().saveBackupData(d), d;
  }), De.handle("filemap:backup-remove-dest", async (r, t) => {
    var f;
    const a = await Te().loadBackupData(), n = er(a).filter((l) => l.id !== t), i = n.length > 0 && !n.some((l) => l.isDefault) ? n.map((l, u) => ({ ...l, isDefault: u === 0 })) : n, s = ((f = i.find((l) => l.isDefault)) == null ? void 0 : f.path) || "", o = a.items.map(
      (l) => l.destinationId === t ? { ...l, destinationId: null } : l
    ), c = { ...a, destinationPath: s, destinations: i, items: o };
    return await Te().saveBackupData(c), c;
  }), De.handle("filemap:backup-set-default-dest", async (r, t) => {
    var o;
    const a = await Te().loadBackupData(), n = er(a).map((c) => ({
      ...c,
      isDefault: c.id === t
    })), i = ((o = n.find((c) => c.isDefault)) == null ? void 0 : o.path) || "", s = { ...a, destinationPath: i, destinations: n };
    return await Te().saveBackupData(s), s;
  }), De.handle(
    "filemap:backup-assign-item-dest",
    async (r, t, a) => {
      let n;
      const i = await Te().mutateBackupData((s) => ({
        ...s,
        items: s.items.map((o) => o.id !== t ? o : (n = { ...o, destinationId: a || null }, n))
      }));
      return n && await ze().enqueueOperation({
        id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        type: "upsert_backup_item",
        item: n
      }), i;
    }
  ), De.handle("filemap:backup-add-files", async (r, t) => {
    var x;
    const a = xe ?? kt.getFocusedWindow(), n = {
      title: "Select Files to Backup",
      properties: ["openFile", "multiSelections"]
    }, i = a ? await Ge.showOpenDialog(a, n) : await Ge.showOpenDialog(n), s = await Te().loadBackupData();
    if (i.canceled || i.filePaths.length === 0)
      return s;
    const o = await ze().getStatus(), c = await Te().getDeviceId(), f = ((x = o.localIps) == null ? void 0 : x[0]) || void 0, l = sr(s, { destinationId: t }), u = o.role !== "employee" && !!(l != null && l.path), d = new Set(s.items.map((w) => w.sourcePath)), h = i.filePaths.filter((w) => !d.has(w)).map((w) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Ee.basename(w),
      sourcePath: w,
      kind: "file",
      destinationId: (l == null ? void 0 : l.id) ?? null,
      ownerDeviceId: c,
      ownerIp: f,
      lastAttemptAt: (/* @__PURE__ */ new Date()).toISOString(),
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), m = [];
    if (u && (l != null && l.path))
      try {
        for (const w of h)
          m.push(await e(w, l.path));
      } finally {
        Jr(1200);
      }
    else
      m.push(...h);
    const p = await Te().mutateBackupData((w) => {
      const v = new Set(w.items.map((g) => g.id));
      return {
        ...w,
        items: [...w.items, ...m.filter((g) => !v.has(g.id))]
      };
    });
    if (m.length > 0) {
      await ze().refreshBackupWatchers();
      for (const w of m)
        await ze().enqueueOperation({
          id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          type: "upsert_backup_item",
          item: w
        });
    }
    return p;
  }), De.handle("filemap:backup-add-folders", async (r, t) => {
    var x;
    const a = xe ?? kt.getFocusedWindow(), n = {
      title: "Select Folders to Backup",
      properties: ["openDirectory", "multiSelections"]
    }, i = a ? await Ge.showOpenDialog(a, n) : await Ge.showOpenDialog(n), s = await Te().loadBackupData();
    if (i.canceled || i.filePaths.length === 0)
      return s;
    const o = await ze().getStatus(), c = await Te().getDeviceId(), f = ((x = o.localIps) == null ? void 0 : x[0]) || void 0, l = sr(s, { destinationId: t }), u = o.role !== "employee" && !!(l != null && l.path), d = new Set(s.items.map((w) => w.sourcePath)), h = i.filePaths.filter((w) => !d.has(w)).map((w) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: Ee.basename(w),
      sourcePath: w,
      kind: "folder",
      destinationId: (l == null ? void 0 : l.id) ?? null,
      ownerDeviceId: c,
      ownerIp: f,
      lastAttemptAt: (/* @__PURE__ */ new Date()).toISOString(),
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), m = [];
    if (u && (l != null && l.path))
      try {
        for (const w of h)
          m.push(await e(w, l.path));
      } finally {
        Jr(1200);
      }
    else
      m.push(...h);
    const p = await Te().mutateBackupData((w) => {
      const v = new Set(w.items.map((g) => g.id));
      return {
        ...w,
        items: [...w.items, ...m.filter((g) => !v.has(g.id))]
      };
    });
    if (m.length > 0) {
      await ze().refreshBackupWatchers();
      for (const w of m)
        await ze().enqueueOperation({
          id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          type: "upsert_backup_item",
          item: w
        });
    }
    return p;
  }), De.handle("filemap:backup-remove-item", async (r, t) => {
    const a = await Te().mutateBackupData((n) => ({
      ...n,
      items: n.items.filter((i) => i.id !== t)
    }));
    return await ze().refreshBackupWatchers(), await ze().enqueueOperation({
      id: `op_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "delete_backup_item",
      itemId: t
    }), a;
  });
  const e = async (r, t) => {
    if (!t)
      return { ...r, backedUp: !1, lastError: "Please select a backup location first." };
    const a = Ee.join(t, r.name);
    if (!Ke(r.sourcePath))
      return Ke(a) ? {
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
      await ge.mkdir(t, { recursive: !0 });
      const n = await r0({
        srcPath: r.sourcePath,
        destPath: a,
        itemId: r.id,
        itemName: r.name,
        mode: "backup",
        onProgress: (o) => ln(o)
      }), i = n.copiedFiles > 0 || n.skippedFiles > 0 || n.totalFiles === 0, s = (/* @__PURE__ */ new Date()).toISOString();
      return {
        ...r,
        backedUp: n.ok,
        lastAttemptAt: s,
        retryRequestedAt: null,
        lastBackedUpAt: i ? s : r.lastBackedUpAt,
        backupTargetPath: i ? a : r.backupTargetPath,
        lastError: n.errorSummary
      };
    } catch (n) {
      return {
        ...r,
        backedUp: !1,
        lastError: n instanceof Error ? n.message : "Backup failed"
      };
    }
  };
  De.handle("filemap:backup-run-item", async (r, t) => {
    if ((await ze().getStatus()).role === "employee")
      return ze().forceUploadItem(t);
    const n = await Te().loadBackupData(), i = n.items.find((c) => c.id === t);
    let s;
    if (i)
      try {
        const c = sr(n, { item: i });
        s = { ...await e(i, (c == null ? void 0 : c.path) || ""), destinationId: (c == null ? void 0 : c.id) ?? i.destinationId ?? null };
      } finally {
        Jr(1200);
      }
    return {
      data: s ? await Te().mutateBackupData((c) => ({
        ...c,
        items: c.items.map((f) => f.id === t ? s : f)
      })) : n,
      ok: !!(s != null && s.backedUp),
      error: (s == null ? void 0 : s.lastError) ?? void 0
    };
  }), De.handle("filemap:backup-run-all", async () => {
    const r = await Te().loadBackupData();
    let t = 0, a = 0;
    const n = /* @__PURE__ */ new Map();
    try {
      for (const s of r.items) {
        const o = sr(r, { item: s }), f = { ...await e(s, (o == null ? void 0 : o.path) || ""), destinationId: (o == null ? void 0 : o.id) ?? s.destinationId ?? null };
        f.backedUp ? t += 1 : a += 1, n.set(s.id, f);
      }
    } finally {
      Jr(1200);
    }
    return { data: await Te().mutateBackupData((s) => ({
      ...s,
      items: s.items.map((o) => n.get(o.id) ?? o)
    })), successCount: t, failCount: a };
  }), De.handle("filemap:backup-restart-item", async (r, t) => {
    if ((await ze().getStatus()).role === "employee")
      return ze().forceUploadItem(t);
    const n = await Te().loadBackupData(), i = n.items.find((c) => c.id === t);
    if (!i)
      return { data: n, ok: !1, error: "Backup item not found." };
    if (Ke(i.sourcePath)) {
      const c = sr(n, { item: i });
      let f;
      try {
        f = { ...await e(i, (c == null ? void 0 : c.path) || ""), destinationId: (c == null ? void 0 : c.id) ?? i.destinationId ?? null };
      } finally {
        Jr(1200);
      }
      return {
        data: await Te().mutateBackupData((u) => ({
          ...u,
          items: u.items.map((d) => d.id === t ? f : d)
        })),
        ok: f.backedUp,
        error: f.lastError ?? void 0
      };
    }
    const s = (/* @__PURE__ */ new Date()).toISOString();
    return ze().requestRemoteRetry(i), { data: await Te().mutateBackupData((c) => ({
      ...c,
      items: c.items.map(
        (f) => f.id === t ? {
          ...f,
          retryRequestedAt: s,
          lastAttemptAt: s,
          lastError: "Restart requested by Admin — waiting for Employee PC to resume..."
        } : f
      )
    })), ok: !0, remoteQueued: !0 };
  }), De.handle("filemap:backup-restart-all-pending", async () => {
    if ((await ze().getStatus()).role === "employee")
      return ze().retryAllPendingBackups();
    const t = await Te().loadBackupData(), a = t.items.filter((f) => !f.backedUp || !!f.lastError);
    let n = 0, i = 0;
    const s = /* @__PURE__ */ new Map(), o = (/* @__PURE__ */ new Date()).toISOString();
    try {
      for (const f of a)
        if (Ke(f.sourcePath)) {
          const l = sr(t, { item: f }), u = await e(f, (l == null ? void 0 : l.path) || "");
          s.set(f.id, {
            ...u,
            destinationId: (l == null ? void 0 : l.id) ?? f.destinationId ?? null
          }), n += 1;
        } else
          ze().requestRemoteRetry(f), s.set(f.id, {
            ...f,
            retryRequestedAt: o,
            lastAttemptAt: o,
            lastError: "Restart requested by Admin — waiting for Employee PC to resume..."
          }), i += 1;
    } finally {
      Jr(1200);
    }
    return { data: await Te().mutateBackupData((f) => ({
      ...f,
      items: f.items.map((l) => s.get(l.id) ?? l)
    })), startedCount: n, remoteQueuedCount: i };
  }), De.handle("filemap:backup-download-item", async (r, t) => {
    const a = await Te().loadBackupData(), n = a.items.find((d) => d.id === t);
    if (!n)
      return { ok: !1, error: "Backup item not found." };
    const i = xe ?? kt.getFocusedWindow(), s = {
      title: `Save "${n.name}" To Folder`,
      properties: ["openDirectory", "createDirectory"]
    }, o = i ? await Ge.showOpenDialog(i, s) : await Ge.showOpenDialog(s);
    if (o.canceled || o.filePaths.length === 0)
      return { ok: !1, canceled: !0 };
    const c = o.filePaths[0];
    if ((await ze().getStatus()).role === "employee")
      return ze().downloadBackupItemFromAdmin(n, c);
    const l = zr(a, n);
    if (!l)
      return { ok: !1, error: "Backed up file or folder not found on disk." };
    const u = l.path;
    try {
      const d = Ee.join(c, n.name), h = await r0({
        srcPath: u,
        destPath: d,
        itemId: n.id,
        itemName: n.name,
        mode: "download",
        onProgress: (m) => ln(m)
      });
      return {
        ok: h.ok,
        savedPath: d,
        error: h.errorSummary ?? void 0
      };
    } catch (d) {
      return {
        ok: !1,
        error: d instanceof Error ? d.message : "Download failed"
      };
    } finally {
      Jr(1200);
    }
  }), De.handle("filemap:backup-browse", async (r, t, a = "") => {
    const n = await Te().loadBackupData(), i = n.items.find((c) => c.id === t);
    if (!i)
      return { ok: !1, error: "Backup item not found." };
    if (i.kind !== "folder")
      return { ok: !1, error: "Only folders can be opened." };
    if ((await ze().getStatus()).role === "employee")
      return ze().browseBackupFolderFromAdmin(i, a);
    const o = zr(n, i);
    if (!o)
      return { ok: !1, error: "Backed up folder not found on disk." };
    try {
      const c = await Wu(o.path, a);
      return {
        ok: !0,
        itemName: i.name,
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
  }), De.handle(
    "filemap:backup-download-entry",
    async (r, t, a, n) => {
      const i = await Te().loadBackupData(), s = i.items.find((m) => m.id === t);
      if (!s)
        return { ok: !1, error: "Backup item not found." };
      const o = Dt(a);
      if (!o || o.split("/").some((m) => m === ".."))
        return { ok: !1, error: "Invalid file or folder path." };
      const c = o.split("/").pop() ?? s.name, f = xe ?? kt.getFocusedWindow();
      let l = "";
      if (n === "file") {
        const m = {
          title: `Save "${c}"`,
          defaultPath: c
        }, p = f ? await Ge.showSaveDialog(f, m) : await Ge.showSaveDialog(m);
        if (p.canceled || !p.filePath)
          return { ok: !1, canceled: !0 };
        l = p.filePath;
      } else {
        const m = {
          title: `Save "${c}" To Folder`,
          properties: ["openDirectory", "createDirectory"]
        }, p = f ? await Ge.showOpenDialog(f, m) : await Ge.showOpenDialog(m);
        if (p.canceled || p.filePaths.length === 0)
          return { ok: !1, canceled: !0 };
        l = p.filePaths[0];
      }
      if ((await ze().getStatus()).role === "employee")
        return ze().downloadBackupEntryFromAdmin(s, o, n, l);
      const d = zr(i, s);
      if (!d)
        return { ok: !1, error: "Backed up folder not found on disk." };
      const h = Lt(d.path, o);
      if (!h || !Ke(h))
        return { ok: !1, error: "Selected file or folder not found on disk." };
      try {
        const m = n === "file" ? l : Ee.join(l, c), p = await r0({
          srcPath: h,
          destPath: m,
          itemId: s.id,
          itemName: c,
          mode: "download",
          onProgress: (x) => ln(x)
        });
        return {
          ok: p.ok,
          savedPath: m,
          error: p.errorSummary ?? void 0
        };
      } catch (m) {
        return {
          ok: !1,
          error: m instanceof Error ? m.message : "Download failed"
        };
      } finally {
        Jr(1200);
      }
    }
  ), De.handle("filemap:backup-download-zip", async (r, t) => {
    const a = await Te().loadBackupData(), n = await ze().getStatus(), i = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), s = (d) => d.replace(/[<>:"/\\|?*]+/g, "-").trim().slice(0, 60);
    let o = `filemap-all-backups-${i}.zip`, c = "All Backups";
    if (t.mode === "entry" && t.itemId && t.subPath) {
      const d = Dt(t.subPath).split("/").filter(Boolean).pop() || "folder";
      o = `${s(d) || "folder"}.zip`, c = d;
    } else if (t.mode === "item" && t.itemId) {
      const d = a.items.find((h) => h.id === t.itemId);
      if (!d) return { ok: !1, error: "Backup item not found." };
      o = `${s(d.name) || "backup"}.zip`, c = d.name;
    } else if (t.destinationId && t.destinationId !== "all") {
      const d = er(a).find((h) => h.id === t.destinationId);
      d && (o = `filemap-${s(d.name).toLowerCase()}-backups-${i}.zip`, c = `${d.name} Backups`);
    }
    const f = xe ?? kt.getFocusedWindow(), l = {
      title: `Save "${c}" as ZIP`,
      defaultPath: o,
      filters: [{ name: "ZIP Archive", extensions: ["zip"] }]
    }, u = f ? await Ge.showSaveDialog(f, l) : await Ge.showSaveDialog(l);
    if (u.canceled || !u.filePath)
      return { ok: !1, canceled: !0 };
    if (n.role === "employee")
      return ze().downloadBackupZipFromAdmin(t, u.filePath, c);
    try {
      ln({
        itemId: t.itemId || "__zip__",
        itemName: o,
        mode: "download",
        doneFiles: 0,
        totalFiles: 0,
        percent: 0,
        phase: "scanning",
        currentFile: "Collecting files for ZIP..."
      });
      const d = await Hu(a, t);
      if (d.files.length === 0 && d.emptyDirs.length === 0)
        return { ok: !1, error: "No backed up files found to include in ZIP." };
      const h = await YS({
        files: d.files,
        emptyDirs: d.emptyDirs,
        outputPath: u.filePath,
        itemId: t.itemId || "__zip__",
        itemName: o,
        onProgress: (m) => ln(m)
      });
      return {
        ok: h.ok,
        savedPath: u.filePath,
        fileCount: h.fileCount,
        error: h.errorSummary ?? void 0
      };
    } catch (d) {
      return {
        ok: !1,
        error: d instanceof Error ? d.message : "Failed to create ZIP file"
      };
    } finally {
      Jr(1200);
    }
  }), De.handle("filemap:backup-open-dest", async (r, t) => {
    const a = await Te().loadBackupData(), n = sr(a, { destinationId: t });
    n != null && n.path ? await Li.openPath(n.path) : a.destinationPath && await Li.openPath(a.destinationPath);
  }), De.handle("filemap:backup-report-files", async () => {
    if ((await ze().getStatus()).role === "employee")
      return ze().getBackupReportFilesFromAdmin();
    try {
      const t = await Te().loadBackupData();
      return { ok: !0, files: await g0(t) };
    } catch (t) {
      return {
        ok: !1,
        error: t instanceof Error ? t.message : "Failed to scan backup files"
      };
    }
  }), De.handle("filemap:backup-export-pdf", async (r, t) => {
    var a;
    try {
      const n = await Te().loadBackupData(), i = await ze().getStatus();
      let s = [];
      if (i.role === "employee") {
        const h = await ze().getBackupReportFilesFromAdmin();
        if (!h.ok)
          return { ok: !1, error: h.error ?? "Could not load backup files from Admin" };
        s = h.files ?? [];
      } else
        s = await g0(n);
      const o = t.itemId && t.itemId !== "all" ? (a = n.items.find((h) => h.id === t.itemId)) == null ? void 0 : a.name : void 0, c = mo(s, t, o), f = xe ?? kt.getFocusedWindow(), l = {
        title: "Save Backup Files Report as PDF",
        defaultPath: c.suggestedFileName,
        filters: [{ name: "PDF Document", extensions: ["pdf"] }]
      }, u = f ? await Ge.showSaveDialog(f, l) : await Ge.showSaveDialog(l);
      if (u.canceled || !u.filePath)
        return { ok: !1, canceled: !0 };
      const { fileCount: d } = await HS(
        n,
        s,
        t,
        u.filePath
      );
      return { ok: !0, filePath: u.filePath, fileCount: d };
    } catch (n) {
      return {
        ok: !1,
        error: n instanceof Error ? n.message : "Failed to generate backup PDF"
      };
    }
  }), De.handle("filemap:storage-info", async () => Te().getStorageInfo()), De.handle("filemap:open-data-folder", async () => {
    const r = Te().getFilesPath();
    Li.showItemInFolder(r);
  }), De.handle("filemap:export-bson", async (r, t) => {
    const a = xe ?? kt.getFocusedWindow(), i = {
      title: `Export ${t === "blueprint" ? "Blueprint" : "Files"} as BSON`,
      defaultPath: `${t === "blueprint" ? "blueprint" : "files"}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.bson`,
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, s = a ? await Ge.showSaveDialog(a, i) : await Ge.showSaveDialog(i);
    return s.canceled || !s.filePath ? { canceled: !0 } : (await Te().exportToFile(t, s.filePath), { canceled: !1, target: t, filePath: s.filePath });
  }), De.handle("filemap:import-bson", async (r, t) => {
    const a = xe ?? kt.getFocusedWindow(), n = {
      title: `Import ${t === "blueprint" ? "Blueprint" : "Files"} BSON`,
      properties: ["openFile"],
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, i = a ? await Ge.showOpenDialog(a, n) : await Ge.showOpenDialog(n);
    if (i.canceled || i.filePaths.length === 0)
      return { canceled: !0 };
    const s = await Te().importFromFile(t, i.filePaths[0]);
    return {
      canceled: !1,
      target: t,
      filePath: i.filePaths[0],
      locations: s.locations,
      files: s.files
    };
  }), De.handle("filemap:download-sample-excel", async () => {
    const r = xe ?? kt.getFocusedWindow(), t = {
      title: "Save Sample Excel Template",
      defaultPath: "filemap-sample.xlsx",
      filters: [{ name: "Excel Workbook", extensions: ["xlsx"] }]
    }, a = r ? await Ge.showSaveDialog(r, t) : await Ge.showSaveDialog(t);
    if (a.canceled || !a.filePath)
      return { canceled: !0 };
    const n = [
      { sno: 1, filename: "GST Returns FY 2025-26", "file number": "FIN-014" },
      { sno: 2, filename: "Vendor Invoices Q3", "file number": "VND-089" },
      { sno: 3, filename: "Employee Offer Letters & NDAs", "file number": "HR-021" }
    ], i = Ji.json_to_sheet(n);
    i["!cols"] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }];
    const s = Ji.book_new();
    Ji.book_append_sheet(s, i, "Files");
    const o = lu(s, { type: "buffer", bookType: "xlsx" });
    return await ge.writeFile(a.filePath, o), { canceled: !1, filePath: a.filePath };
  }), De.handle("filemap:export-pdf", async (r, t) => {
    try {
      const a = await Te().load(), n = Mu(a.locations, a.files, t), i = xe ?? kt.getFocusedWindow(), s = {
        title: "Save File Directory as PDF",
        defaultPath: n.suggestedFileName,
        filters: [{ name: "PDF Document", extensions: ["pdf"] }]
      }, o = i ? await Ge.showSaveDialog(i, s) : await Ge.showSaveDialog(s);
      if (o.canceled || !o.filePath)
        return { ok: !1, canceled: !0 };
      const { fileCount: c } = await LS(
        a.locations,
        a.files,
        t,
        o.filePath
      );
      return { ok: !0, filePath: o.filePath, fileCount: c };
    } catch (a) {
      return {
        ok: !1,
        error: a instanceof Error ? a.message : "Failed to generate PDF"
      };
    }
  }), De.handle("filemap:export-labels-pdf", async (r, t) => {
    try {
      if (!t.labels || t.labels.length === 0)
        return { ok: !1, error: "Please add at least one label to print." };
      const a = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), n = t.suggestedFileName || `filemap-labels-${a}.pdf`, i = xe ?? kt.getFocusedWindow(), s = {
        title: "Save Cupboard / Drawer Labels as PDF",
        defaultPath: n,
        filters: [{ name: "PDF Document", extensions: ["pdf"] }]
      }, o = i ? await Ge.showSaveDialog(i, s) : await Ge.showSaveDialog(s);
      if (o.canceled || !o.filePath)
        return { ok: !1, canceled: !0 };
      const { labelCount: c } = await zS(t, o.filePath);
      return { ok: !0, filePath: o.filePath, fileCount: c };
    } catch (a) {
      return {
        ok: !1,
        error: a instanceof Error ? a.message : "Failed to generate labels PDF"
      };
    }
  }), De.handle("filemap:open-pdf", async (r, t) => {
    t && Ke(t) && await Li.openPath(t);
  }), De.handle("filemap:import-excel", async () => {
    const r = xe ?? kt.getFocusedWindow(), t = {
      title: "Upload Excel / CSV File List",
      properties: ["openFile"],
      filters: [
        { name: "Excel & CSV Files", extensions: ["xlsx", "xls", "csv"] }
      ]
    }, a = r ? await Ge.showOpenDialog(r, t) : await Ge.showOpenDialog(t);
    if (a.canceled || a.filePaths.length === 0)
      return { canceled: !0 };
    const n = a.filePaths[0];
    try {
      const i = await ge.readFile(n), s = m0(i, { type: "buffer" }), o = s.SheetNames[0];
      if (!o)
        return { canceled: !1, filePath: n, error: "Excel file has no sheets." };
      const c = s.Sheets[o], f = Ji.sheet_to_json(c, {
        defval: ""
      }), l = (d) => d.toLowerCase().replace(/[\s._-]+/g, ""), u = [];
      for (const d of f) {
        const h = Object.entries(d);
        let m = "", p = "", x = "";
        for (const [w, v] of h) {
          const g = l(w), y = String(v ?? "").trim();
          !m && ["sno", "slno", "srno", "serial", "serialno", "serialnumber"].includes(g) ? m = y : !x && ["filenumber", "fileno", "filecode", "filenum", "fnum", "fno", "docno", "number", "code", "ref", "refno"].includes(g) ? x = y : !p && ["filename", "name", "title", "particulars", "subject", "description", "details", "document", "documentname", "file"].includes(g) && (p = y);
        }
        if (!p && h.length >= 2) {
          const w = h.map(([, v]) => String(v ?? "").trim()).filter((v) => v !== m && v !== x);
          !m && !x && h.length >= 3 ? (m = w[0] ?? "", p = w[1] ?? "", x = w[2] ?? "") : w.length > 0 && (p = w[0], !x && w.length > 1 && (x = w[1]));
        }
        (p || x) && u.push({
          sno: m,
          title: p || `File ${x}`,
          fileCode: x.toUpperCase()
        });
      }
      return {
        canceled: !1,
        filePath: n,
        fileName: Ee.basename(n),
        rows: u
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
function go(e) {
  try {
    tr.setLoginItemSettings({
      openAtLogin: e,
      path: process.execPath,
      args: e ? ["--hidden"] : []
    });
  } catch (r) {
    console.error("Failed to update login item settings:", r);
  }
}
function tE() {
  const r = Buffer.alloc(1024);
  for (let t = 0; t < 16; t++)
    for (let a = 0; a < 16; a++) {
      const n = (t * 16 + a) * 4, i = a === 0 || t === 0 || a === 15 || t === 15, s = a >= 5 && a <= 10 && t >= 5 && t <= 10;
      i ? (r[n] = 55, r[n + 1] = 48, r[n + 2] = 163, r[n + 3] = 255) : s ? (r[n] = 255, r[n + 1] = 255, r[n + 2] = 255, r[n + 3] = 255) : (r[n] = 79, r[n + 1] = 70, r[n + 2] = 229, r[n + 3] = 255);
    }
  return uh.createFromBitmap(r, { width: 16, height: 16 });
}
function Gu() {
  if (!Ca) return;
  const e = () => {
    xe ? (xe.isMaximized() || xe.maximize(), xe.show(), xe.focus()) : Si(!1);
  }, r = hh.buildFromTemplate([
    { label: "Open FileMap", click: e },
    {
      label: "Start on System Boot",
      type: "checkbox",
      checked: Ht.autoStartOnBoot,
      click: async (t) => {
        Ht = { ...Ht, autoStartOnBoot: t.checked }, await Te().saveAppSettings(Ht), go(Ht.autoStartOnBoot), xe == null || xe.webContents.send("filemap:app-settings-changed", Ht);
      }
    },
    { type: "separator" },
    {
      label: "Quit FileMap",
      click: () => {
        xo = !0, na == null || na.dispose(), tr.quit();
      }
    }
  ]);
  Ca.setContextMenu(r);
}
function rE() {
  if (Ca) return;
  const e = tE();
  Ca = new lh(e), Ca.setToolTip("FileMap — Office File Locator");
  const r = () => {
    xe ? (xe.isMaximized() || xe.maximize(), xe.show(), xe.focus()) : Si(!1);
  };
  Gu(), Ca.on("click", r), Ca.on("double-click", r);
}
function Si(e = !1) {
  xe = new kt({
    title: "FileMap — Office File Locator",
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: !0,
    fullscreen: !1,
    show: !1,
    backgroundColor: "#f8fafc",
    icon: Ee.join(process.env.VITE_PUBLIC, "logomain.png"),
    webPreferences: {
      preload: Ee.join(Vu, "preload.mjs")
    }
  }), xe.setMenuBarVisibility(!1), xe.once("ready-to-show", () => {
    e || (xe == null || xe.maximize(), xe == null || xe.show());
  }), xe.on("close", (r) => {
    !xo && Ht.runInBackground && (r.preventDefault(), xe == null || xe.hide());
  }), w0 ? xe.loadURL(w0) : xe.loadFile(Ee.join(ju, "index.html"));
}
tr.on("before-quit", () => {
  xo = !0;
});
tr.on("window-all-closed", () => {
  process.platform !== "darwin" && !Ht.runInBackground && (na == null || na.dispose(), tr.quit(), xe = null);
});
tr.on("activate", () => {
  kt.getAllWindows().length === 0 ? Si(!1) : xe == null || xe.show();
});
const aE = tr.requestSingleInstanceLock();
aE ? (tr.on("second-instance", () => {
  if (!xe) {
    Si(!1);
    return;
  }
  xe.isMinimized() && xe.restore(), xe.isMaximized() || xe.maximize(), xe.show(), xe.focus();
}), tr.whenReady().then(async () => {
  eE(), Ht = await Te().loadAppSettings(), go(Ht.autoStartOnBoot), await ze().init(), rE();
  const e = process.argv.includes("--hidden") && Ht.runInBackground;
  Si(e);
})) : tr.quit();
export {
  pE as MAIN_DIST,
  ju as RENDERER_DIST,
  w0 as VITE_DEV_SERVER_URL
};
