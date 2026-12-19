var hh = Object.defineProperty;
var uh = (e, t, r) => t in e ? hh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var pe = (e, t, r) => uh(e, typeof t != "symbol" ? t + "" : t, r);
import { app as na, BrowserWindow as Mt, ipcMain as er, dialog as zr, shell as L0, Tray as xh, nativeImage as dh, Menu as ph } from "electron";
import _r from "node:fs/promises";
import gr from "node:path";
import { fileURLToPath as gh } from "node:url";
import { existsSync as Ft } from "node:fs";
import mh from "node:http";
import vh from "node:os";
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var Ei = {};
Ei.version = "0.18.5";
var xc = 1252, wh = [874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 1e4], Rs = {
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
  wh.indexOf(e) != -1 && (xc = Rs[0] = e);
};
function _h() {
  Ls(1252);
}
var _t = function(e) {
  Ls(e);
};
function Ps() {
  _t(1200), _h();
}
function P0(e) {
  for (var t = [], r = 0, a = e.length; r < a; ++r) t[r] = e.charCodeAt(r);
  return t;
}
function yh(e) {
  for (var t = [], r = 0; r < e.length >> 1; ++r) t[r] = String.fromCharCode(e.charCodeAt(2 * r) + (e.charCodeAt(2 * r + 1) << 8));
  return t.join("");
}
function dc(e) {
  for (var t = [], r = 0; r < e.length >> 1; ++r) t[r] = String.fromCharCode(e.charCodeAt(2 * r + 1) + (e.charCodeAt(2 * r) << 8));
  return t.join("");
}
var yn = function(e) {
  var t = e.charCodeAt(0), r = e.charCodeAt(1);
  return t == 255 && r == 254 ? yh(e.slice(2)) : t == 254 && r == 255 ? dc(e.slice(2)) : t == 65279 ? e.slice(1) : e;
}, ci = function(t) {
  return String.fromCharCode(t);
}, M0 = function(t) {
  return String.fromCharCode(t);
}, Dn, ra = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function Rn(e) {
  for (var t = "", r = 0, a = 0, n = 0, i = 0, s = 0, f = 0, c = 0, o = 0; o < e.length; )
    r = e.charCodeAt(o++), i = r >> 2, a = e.charCodeAt(o++), s = (r & 3) << 4 | a >> 4, n = e.charCodeAt(o++), f = (a & 15) << 2 | n >> 6, c = n & 63, isNaN(a) ? f = c = 64 : isNaN(n) && (c = 64), t += ra.charAt(i) + ra.charAt(s) + ra.charAt(f) + ra.charAt(c);
  return t;
}
function rt(e) {
  var t = "", r = 0, a = 0, n = 0, i = 0, s = 0, f = 0, c = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var o = 0; o < e.length; )
    i = ra.indexOf(e.charAt(o++)), s = ra.indexOf(e.charAt(o++)), r = i << 2 | s >> 4, t += String.fromCharCode(r), f = ra.indexOf(e.charAt(o++)), a = (s & 15) << 4 | f >> 2, f !== 64 && (t += String.fromCharCode(a)), c = ra.indexOf(e.charAt(o++)), n = (f & 3) << 6 | c, c !== 64 && (t += String.fromCharCode(n));
  return t;
}
var Oe = /* @__PURE__ */ function() {
  return typeof Buffer < "u" && typeof process < "u" && typeof process.versions < "u" && !!process.versions.node;
}(), Yt = /* @__PURE__ */ function() {
  if (typeof Buffer < "u") {
    var e = !Buffer.from;
    if (!e) try {
      Buffer.from("foo", "utf8");
    } catch {
      e = !0;
    }
    return e ? function(t, r) {
      return r ? new Buffer(t, r) : new Buffer(t);
    } : Buffer.from.bind(Buffer);
  }
  return function() {
  };
}();
function ia(e) {
  return Oe ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
function U0(e) {
  return Oe ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : new Array(e);
}
var Qr = function(t) {
  return Oe ? Yt(t, "binary") : t.split("").map(function(r) {
    return r.charCodeAt(0) & 255;
  });
};
function Mi(e) {
  if (typeof ArrayBuffer > "u") return Qr(e);
  for (var t = new ArrayBuffer(e.length), r = new Uint8Array(t), a = 0; a != e.length; ++a) r[a] = e.charCodeAt(a) & 255;
  return t;
}
function ha(e) {
  if (Array.isArray(e)) return e.map(function(a) {
    return String.fromCharCode(a);
  }).join("");
  for (var t = [], r = 0; r < e.length; ++r) t[r] = String.fromCharCode(e[r]);
  return t.join("");
}
function Eh(e) {
  if (typeof Uint8Array > "u") throw new Error("Unsupported");
  return new Uint8Array(e);
}
function Ms(e) {
  if (typeof ArrayBuffer > "u") throw new Error("Unsupported");
  if (e instanceof ArrayBuffer) return Ms(new Uint8Array(e));
  for (var t = new Array(e.length), r = 0; r < e.length; ++r) t[r] = e[r];
  return t;
}
var Er = Oe ? function(e) {
  return Buffer.concat(e.map(function(t) {
    return Buffer.isBuffer(t) ? t : Yt(t);
  }));
} : function(e) {
  if (typeof Uint8Array < "u") {
    var t = 0, r = 0;
    for (t = 0; t < e.length; ++t) r += e[t].length;
    var a = new Uint8Array(r), n = 0;
    for (t = 0, r = 0; t < e.length; r += n, ++t)
      if (n = e[t].length, e[t] instanceof Uint8Array) a.set(e[t], r);
      else {
        if (typeof e[t] == "string")
          throw "wtf";
        a.set(new Uint8Array(e[t]), r);
      }
    return a;
  }
  return [].concat.apply([], e.map(function(i) {
    return Array.isArray(i) ? i : [].slice.call(i);
  }));
};
function Sh(e) {
  for (var t = [], r = 0, a = e.length + 250, n = ia(e.length + 255), i = 0; i < e.length; ++i) {
    var s = e.charCodeAt(i);
    if (s < 128) n[r++] = s;
    else if (s < 2048)
      n[r++] = 192 | s >> 6 & 31, n[r++] = 128 | s & 63;
    else if (s >= 55296 && s < 57344) {
      s = (s & 1023) + 64;
      var f = e.charCodeAt(++i) & 1023;
      n[r++] = 240 | s >> 8 & 7, n[r++] = 128 | s >> 2 & 63, n[r++] = 128 | f >> 6 & 15 | (s & 3) << 4, n[r++] = 128 | f & 63;
    } else
      n[r++] = 224 | s >> 12 & 15, n[r++] = 128 | s >> 6 & 63, n[r++] = 128 | s & 63;
    r > a && (t.push(n.slice(0, r)), r = 0, n = ia(65535), a = 65530);
  }
  return t.push(n.slice(0, r)), Er(t);
}
var $r = /\u0000/g, En = /[\u0001-\u0006]/g;
function Ya(e) {
  for (var t = "", r = e.length - 1; r >= 0; ) t += e.charAt(r--);
  return t;
}
function yt(e, t) {
  var r = "" + e;
  return r.length >= t ? r : nr("0", t - r.length) + r;
}
function Us(e, t) {
  var r = "" + e;
  return r.length >= t ? r : nr(" ", t - r.length) + r;
}
function Si(e, t) {
  var r = "" + e;
  return r.length >= t ? r : r + nr(" ", t - r.length);
}
function Th(e, t) {
  var r = "" + Math.round(e);
  return r.length >= t ? r : nr("0", t - r.length) + r;
}
function kh(e, t) {
  var r = "" + e;
  return r.length >= t ? r : nr("0", t - r.length) + r;
}
var W0 = /* @__PURE__ */ Math.pow(2, 32);
function Pa(e, t) {
  if (e > W0 || e < -W0) return Th(e, t);
  var r = Math.round(e);
  return kh(r, t);
}
function Ti(e, t) {
  return t = t || 0, e.length >= 7 + t && (e.charCodeAt(t) | 32) === 103 && (e.charCodeAt(t + 1) | 32) === 101 && (e.charCodeAt(t + 2) | 32) === 110 && (e.charCodeAt(t + 3) | 32) === 101 && (e.charCodeAt(t + 4) | 32) === 114 && (e.charCodeAt(t + 5) | 32) === 97 && (e.charCodeAt(t + 6) | 32) === 108;
}
var H0 = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"]
], es = [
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
function Ah(e) {
  return e || (e = {}), e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "', e;
}
var ye = {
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
}, Fh = {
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
function ki(e, t, r) {
  for (var a = e < 0 ? -1 : 1, n = e * a, i = 0, s = 1, f = 0, c = 1, o = 0, l = 0, h = Math.floor(n); o < t && (h = Math.floor(n), f = h * s + i, l = h * o + c, !(n - h < 5e-8)); )
    n = 1 / (n - h), i = s, s = f, c = o, o = l;
  if (l > t && (o > t ? (l = c, f = i) : (l = o, f = s)), !r) return [0, a * f, l];
  var u = Math.floor(a * f / l);
  return [u, a * f - u * l, l];
}
function va(e, t, r) {
  if (e > 2958465 || e < 0) return null;
  var a = e | 0, n = Math.floor(86400 * (e - a)), i = 0, s = [], f = { D: a, T: n, u: 86400 * (e - a) - n, y: 0, m: 0, d: 0, H: 0, M: 0, S: 0, q: 0 };
  if (Math.abs(f.u) < 1e-6 && (f.u = 0), t && t.date1904 && (a += 1462), f.u > 0.9999 && (f.u = 0, ++n == 86400 && (f.T = n = 0, ++a, ++f.D)), a === 60)
    s = r ? [1317, 10, 29] : [1900, 2, 29], i = 3;
  else if (a === 0)
    s = r ? [1317, 8, 29] : [1900, 1, 0], i = 6;
  else {
    a > 60 && --a;
    var c = new Date(1900, 0, 1);
    c.setDate(c.getDate() + a - 1), s = [c.getFullYear(), c.getMonth() + 1, c.getDate()], i = c.getDay(), a < 60 && (i = (i + 6) % 7), r && (i = Bh(c, s));
  }
  return f.y = s[0], f.m = s[1], f.d = s[2], f.S = n % 60, n = Math.floor(n / 60), f.M = n % 60, n = Math.floor(n / 60), f.H = n, f.q = i, f;
}
var pc = /* @__PURE__ */ new Date(1899, 11, 31, 0, 0, 0), bh = /* @__PURE__ */ pc.getTime(), Ch = /* @__PURE__ */ new Date(1900, 2, 1, 0, 0, 0);
function gc(e, t) {
  var r = /* @__PURE__ */ e.getTime();
  return t ? r -= 1461 * 24 * 60 * 60 * 1e3 : e >= Ch && (r += 24 * 60 * 60 * 1e3), (r - (bh + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ pc.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3);
}
function Ws(e) {
  return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function Oh(e) {
  return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function Ih(e) {
  var t = e < 0 ? 12 : 11, r = Ws(e.toFixed(12));
  return r.length <= t || (r = e.toPrecision(10), r.length <= t) ? r : e.toExponential(5);
}
function Nh(e) {
  var t = Ws(e.toFixed(11));
  return t.length > (e < 0 ? 12 : 11) || t === "0" || t === "-0" ? e.toPrecision(6) : t;
}
function Ln(e) {
  var t = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E), r;
  return t >= -4 && t <= -1 ? r = e.toPrecision(10 + t) : Math.abs(t) <= 9 ? r = Ih(e) : t === 10 ? r = e.toFixed(10).substr(0, 12) : r = Nh(e), Ws(Oh(r.toUpperCase()));
}
function Ta(e, t) {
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
      if (e instanceof Date) return pt(14, gc(e, t && t.date1904), t);
  }
  throw new Error("unsupported value in General format: " + e);
}
function Bh(e, t) {
  t[0] -= 581;
  var r = e.getDay();
  return e < 60 && (r = (r + 6) % 7), r;
}
function Dh(e, t, r, a) {
  var n = "", i = 0, s = 0, f = r.y, c, o = 0;
  switch (e) {
    case 98:
      f = r.y + 543;
    case 121:
      switch (t.length) {
        case 1:
        case 2:
          c = f % 100, o = 2;
          break;
        default:
          c = f % 1e4, o = 4;
          break;
      }
      break;
    case 109:
      switch (t.length) {
        case 1:
        case 2:
          c = r.m, o = t.length;
          break;
        case 3:
          return es[r.m - 1][1];
        case 5:
          return es[r.m - 1][0];
        default:
          return es[r.m - 1][2];
      }
      break;
    case 100:
      switch (t.length) {
        case 1:
        case 2:
          c = r.d, o = t.length;
          break;
        case 3:
          return H0[r.q][0];
        default:
          return H0[r.q][1];
      }
      break;
    case 104:
      switch (t.length) {
        case 1:
        case 2:
          c = 1 + (r.H + 11) % 12, o = t.length;
          break;
        default:
          throw "bad hour format: " + t;
      }
      break;
    case 72:
      switch (t.length) {
        case 1:
        case 2:
          c = r.H, o = t.length;
          break;
        default:
          throw "bad hour format: " + t;
      }
      break;
    case 77:
      switch (t.length) {
        case 1:
        case 2:
          c = r.M, o = t.length;
          break;
        default:
          throw "bad minute format: " + t;
      }
      break;
    case 115:
      if (t != "s" && t != "ss" && t != ".0" && t != ".00" && t != ".000") throw "bad second format: " + t;
      return r.u === 0 && (t == "s" || t == "ss") ? yt(r.S, t.length) : (a >= 2 ? s = a === 3 ? 1e3 : 100 : s = a === 1 ? 10 : 1, i = Math.round(s * (r.S + r.u)), i >= 60 * s && (i = 0), t === "s" ? i === 0 ? "0" : "" + i / s : (n = yt(i, 2 + a), t === "ss" ? n.substr(0, 2) : "." + n.substr(2, t.length - 1)));
    case 90:
      switch (t) {
        case "[h]":
        case "[hh]":
          c = r.D * 24 + r.H;
          break;
        case "[m]":
        case "[mm]":
          c = (r.D * 24 + r.H) * 60 + r.M;
          break;
        case "[s]":
        case "[ss]":
          c = ((r.D * 24 + r.H) * 60 + r.M) * 60 + Math.round(r.S + r.u);
          break;
        default:
          throw "bad abstime format: " + t;
      }
      o = t.length === 3 ? 1 : 2;
      break;
    case 101:
      c = f, o = 1;
      break;
  }
  var l = o > 0 ? yt(c, o) : "";
  return l;
}
function ta(e) {
  var t = 3;
  if (e.length <= t) return e;
  for (var r = e.length % t, a = e.substr(0, r); r != e.length; r += t) a += (a.length > 0 ? "," : "") + e.substr(r, t);
  return a;
}
var mc = /%/g;
function Rh(e, t, r) {
  var a = t.replace(mc, ""), n = t.length - a.length;
  return Vt(e, a, r * Math.pow(10, 2 * n)) + nr("%", n);
}
function Lh(e, t, r) {
  for (var a = t.length - 1; t.charCodeAt(a - 1) === 44; ) --a;
  return Vt(e, t.substr(0, a), r / Math.pow(10, 3 * (t.length - a)));
}
function vc(e, t) {
  var r, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (t == 0) return "0.0E+0";
    if (t < 0) return "-" + vc(e, -t);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(t) * Math.LOG10E) % n;
    if (i < 0 && (i += n), r = (t / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), r.indexOf("e") === -1) {
      var s = Math.floor(Math.log(t) * Math.LOG10E);
      for (r.indexOf(".") === -1 ? r = r.charAt(0) + "." + r.substr(1) + "E+" + (s - r.length + i) : r += "E+" + (s - i); r.substr(0, 2) === "0."; )
        r = r.charAt(0) + r.substr(2, n) + "." + r.substr(2 + n), r = r.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
      r = r.replace(/\+-/, "-");
    }
    r = r.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(f, c, o, l) {
      return c + o + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else r = t.toExponential(a);
  return e.match(/E\+00$/) && r.match(/e[+-]\d$/) && (r = r.substr(0, r.length - 1) + "0" + r.charAt(r.length - 1)), e.match(/E\-/) && r.match(/e\+/) && (r = r.replace(/e\+/, "e")), r.replace("e", "E");
}
var wc = /# (\?+)( ?)\/( ?)(\d+)/;
function Ph(e, t, r) {
  var a = parseInt(e[4], 10), n = Math.round(t * a), i = Math.floor(n / a), s = n - i * a, f = a;
  return r + (i === 0 ? "" : "" + i) + " " + (s === 0 ? nr(" ", e[1].length + 1 + e[4].length) : Us(s, e[1].length) + e[2] + "/" + e[3] + yt(f, e[4].length));
}
function Mh(e, t, r) {
  return r + (t === 0 ? "" : "" + t) + nr(" ", e[1].length + 2 + e[4].length);
}
var _c = /^#*0*\.([0#]+)/, yc = /\).*[0#]/, Ec = /\(###\) ###\\?-####/;
function Hr(e) {
  for (var t = "", r, a = 0; a != e.length; ++a) switch (r = e.charCodeAt(a)) {
    case 35:
      break;
    case 63:
      t += " ";
      break;
    case 48:
      t += "0";
      break;
    default:
      t += String.fromCharCode(r);
  }
  return t;
}
function $0(e, t) {
  var r = Math.pow(10, t);
  return "" + Math.round(e * r) / r;
}
function z0(e, t) {
  var r = e - Math.floor(e), a = Math.pow(10, t);
  return t < ("" + Math.round(r * a)).length ? 0 : Math.round(r * a);
}
function Uh(e, t) {
  return t < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, t))).length ? 1 : 0;
}
function Wh(e) {
  return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function ft(e, t, r) {
  if (e.charCodeAt(0) === 40 && !t.match(yc)) {
    var a = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return r >= 0 ? ft("n", a, r) : "(" + ft("n", a, -r) + ")";
  }
  if (t.charCodeAt(t.length - 1) === 44) return Lh(e, t, r);
  if (t.indexOf("%") !== -1) return Rh(e, t, r);
  if (t.indexOf("E") !== -1) return vc(t, r);
  if (t.charCodeAt(0) === 36) return "$" + ft(e, t.substr(t.charAt(1) == " " ? 2 : 1), r);
  var n, i, s, f, c = Math.abs(r), o = r < 0 ? "-" : "";
  if (t.match(/^00+$/)) return o + Pa(c, t.length);
  if (t.match(/^[#?]+$/))
    return n = Pa(r, 0), n === "0" && (n = ""), n.length > t.length ? n : Hr(t.substr(0, t.length - n.length)) + n;
  if (i = t.match(wc)) return Ph(i, c, o);
  if (t.match(/^#+0+$/)) return o + Pa(c, t.length - t.indexOf("0"));
  if (i = t.match(_c))
    return n = $0(r, i[1].length).replace(/^([^\.]+)$/, "$1." + Hr(i[1])).replace(/\.$/, "." + Hr(i[1])).replace(/\.(\d*)$/, function(p, d) {
      return "." + d + nr("0", Hr(
        /*::(*/
        i[1]
      ).length - d.length);
    }), t.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (t = t.replace(/^#+([0.])/, "$1"), i = t.match(/^(0*)\.(#*)$/))
    return o + $0(c, i[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = t.match(/^#{1,3},##0(\.?)$/)) return o + ta(Pa(c, 0));
  if (i = t.match(/^#,##0\.([#0]*0)$/))
    return r < 0 ? "-" + ft(e, t, -r) : ta("" + (Math.floor(r) + Uh(r, i[1].length))) + "." + yt(z0(r, i[1].length), i[1].length);
  if (i = t.match(/^#,#*,#0/)) return ft(e, t.replace(/^#,#*,/, ""), r);
  if (i = t.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Ya(ft(e, t.replace(/[\\-]/g, ""), r)), s = 0, Ya(Ya(t.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (t.match(Ec))
    return n = ft(e, "##########", r), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = ki(c, Math.pow(10, s) - 1, !1), n = "" + o, l = Vt(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Si(f[2], s), l.length < i[4].length && (l = Hr(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = ki(c, Math.pow(10, s) - 1, !0), o + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Us(f[1], s) + i[2] + "/" + i[3] + Si(f[2], s) : nr(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = t.match(/^[#0?]+$/))
    return n = Pa(r, 0), t.length <= n.length ? n : Hr(t.substr(0, t.length - n.length)) + n;
  if (i = t.match(/^([#0?]+)\.([#0]+)$/)) {
    n = "" + r.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var h = t.indexOf(".") - s, u = t.length - n.length - h;
    return Hr(t.substr(0, h) + n + t.substr(t.length - u));
  }
  if (i = t.match(/^00,000\.([#0]*0)$/))
    return s = z0(r, i[1].length), r < 0 ? "-" + ft(e, t, -r) : ta(Wh(r)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? yt(0, 3 - p.length) : "") + p;
    }) + "." + yt(s, i[1].length);
  switch (t) {
    case "###,##0.00":
      return ft(e, "#,##0.00", r);
    case "###,###":
    case "##,###":
    case "#,###":
      var x = ta(Pa(c, 0));
      return x !== "0" ? o + x : "";
    case "###,###.00":
      return ft(e, "###,##0.00", r).replace(/^0\./, ".");
    case "#,###.00":
      return ft(e, "#,##0.00", r).replace(/^0\./, ".");
  }
  throw new Error("unsupported format |" + t + "|");
}
function Hh(e, t, r) {
  for (var a = t.length - 1; t.charCodeAt(a - 1) === 44; ) --a;
  return Vt(e, t.substr(0, a), r / Math.pow(10, 3 * (t.length - a)));
}
function Vh(e, t, r) {
  var a = t.replace(mc, ""), n = t.length - a.length;
  return Vt(e, a, r * Math.pow(10, 2 * n)) + nr("%", n);
}
function Sc(e, t) {
  var r, a = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (t == 0) return "0.0E+0";
    if (t < 0) return "-" + Sc(e, -t);
    var n = e.indexOf(".");
    n === -1 && (n = e.indexOf("E"));
    var i = Math.floor(Math.log(t) * Math.LOG10E) % n;
    if (i < 0 && (i += n), r = (t / Math.pow(10, i)).toPrecision(a + 1 + (n + i) % n), !r.match(/[Ee]/)) {
      var s = Math.floor(Math.log(t) * Math.LOG10E);
      r.indexOf(".") === -1 ? r = r.charAt(0) + "." + r.substr(1) + "E+" + (s - r.length + i) : r += "E+" + (s - i), r = r.replace(/\+-/, "-");
    }
    r = r.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(f, c, o, l) {
      return c + o + l.substr(0, (n + i) % n) + "." + l.substr(i) + "E";
    });
  } else r = t.toExponential(a);
  return e.match(/E\+00$/) && r.match(/e[+-]\d$/) && (r = r.substr(0, r.length - 1) + "0" + r.charAt(r.length - 1)), e.match(/E\-/) && r.match(/e\+/) && (r = r.replace(/e\+/, "e")), r.replace("e", "E");
}
function Ct(e, t, r) {
  if (e.charCodeAt(0) === 40 && !t.match(yc)) {
    var a = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    return r >= 0 ? Ct("n", a, r) : "(" + Ct("n", a, -r) + ")";
  }
  if (t.charCodeAt(t.length - 1) === 44) return Hh(e, t, r);
  if (t.indexOf("%") !== -1) return Vh(e, t, r);
  if (t.indexOf("E") !== -1) return Sc(t, r);
  if (t.charCodeAt(0) === 36) return "$" + Ct(e, t.substr(t.charAt(1) == " " ? 2 : 1), r);
  var n, i, s, f, c = Math.abs(r), o = r < 0 ? "-" : "";
  if (t.match(/^00+$/)) return o + yt(c, t.length);
  if (t.match(/^[#?]+$/))
    return n = "" + r, r === 0 && (n = ""), n.length > t.length ? n : Hr(t.substr(0, t.length - n.length)) + n;
  if (i = t.match(wc)) return Mh(i, c, o);
  if (t.match(/^#+0+$/)) return o + yt(c, t.length - t.indexOf("0"));
  if (i = t.match(_c))
    return n = ("" + r).replace(/^([^\.]+)$/, "$1." + Hr(i[1])).replace(/\.$/, "." + Hr(i[1])), n = n.replace(/\.(\d*)$/, function(p, d) {
      return "." + d + nr("0", Hr(i[1]).length - d.length);
    }), t.indexOf("0.") !== -1 ? n : n.replace(/^0\./, ".");
  if (t = t.replace(/^#+([0.])/, "$1"), i = t.match(/^(0*)\.(#*)$/))
    return o + ("" + c).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, i[1].length ? "0." : ".");
  if (i = t.match(/^#{1,3},##0(\.?)$/)) return o + ta("" + c);
  if (i = t.match(/^#,##0\.([#0]*0)$/))
    return r < 0 ? "-" + Ct(e, t, -r) : ta("" + r) + "." + nr("0", i[1].length);
  if (i = t.match(/^#,#*,#0/)) return Ct(e, t.replace(/^#,#*,/, ""), r);
  if (i = t.match(/^([0#]+)(\\?-([0#]+))+$/))
    return n = Ya(Ct(e, t.replace(/[\\-]/g, ""), r)), s = 0, Ya(Ya(t.replace(/\\/g, "")).replace(/[0#]/g, function(p) {
      return s < n.length ? n.charAt(s++) : p === "0" ? "0" : "";
    }));
  if (t.match(Ec))
    return n = Ct(e, "##########", r), "(" + n.substr(0, 3) + ") " + n.substr(3, 3) + "-" + n.substr(6);
  var l = "";
  if (i = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(
      /*::String(*/
      i[4].length,
      7
    ), f = ki(c, Math.pow(10, s) - 1, !1), n = "" + o, l = Vt(
      "n",
      /*::String(*/
      i[1],
      f[1]
    ), l.charAt(l.length - 1) == " " && (l = l.substr(0, l.length - 1) + "0"), n += l + /*::String(*/
    i[2] + "/" + /*::String(*/
    i[3], l = Si(f[2], s), l.length < i[4].length && (l = Hr(i[4].substr(i[4].length - l.length)) + l), n += l, n;
  if (i = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
    return s = Math.min(Math.max(i[1].length, i[4].length), 7), f = ki(c, Math.pow(10, s) - 1, !0), o + (f[0] || (f[1] ? "" : "0")) + " " + (f[1] ? Us(f[1], s) + i[2] + "/" + i[3] + Si(f[2], s) : nr(" ", 2 * s + 1 + i[2].length + i[3].length));
  if (i = t.match(/^[#0?]+$/))
    return n = "" + r, t.length <= n.length ? n : Hr(t.substr(0, t.length - n.length)) + n;
  if (i = t.match(/^([#0]+)\.([#0]+)$/)) {
    n = "" + r.toFixed(Math.min(i[2].length, 10)).replace(/([^0])0+$/, "$1"), s = n.indexOf(".");
    var h = t.indexOf(".") - s, u = t.length - n.length - h;
    return Hr(t.substr(0, h) + n + t.substr(t.length - u));
  }
  if (i = t.match(/^00,000\.([#0]*0)$/))
    return r < 0 ? "-" + Ct(e, t, -r) : ta("" + r).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(p) {
      return "00," + (p.length < 3 ? yt(0, 3 - p.length) : "") + p;
    }) + "." + yt(0, i[1].length);
  switch (t) {
    case "###,###":
    case "##,###":
    case "#,###":
      var x = ta("" + c);
      return x !== "0" ? o + x : "";
    default:
      if (t.match(/\.[0#?]*$/)) return Ct(e, t.slice(0, t.lastIndexOf(".")), r) + Hr(t.slice(t.lastIndexOf(".")));
  }
  throw new Error("unsupported format |" + t + "|");
}
function Vt(e, t, r) {
  return (r | 0) === r ? Ct(e, t, r) : ft(e, t, r);
}
function $h(e) {
  for (var t = [], r = !1, a = 0, n = 0; a < e.length; ++a) switch (
    /*cc=*/
    e.charCodeAt(a)
  ) {
    case 34:
      r = !r;
      break;
    case 95:
    case 42:
    case 92:
      ++a;
      break;
    case 59:
      t[t.length] = e.substr(n, a - n), n = a + 1;
  }
  if (t[t.length] = e.substr(n), r === !0) throw new Error("Format |" + e + "| unterminated string ");
  return t;
}
var Tc = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function an(e) {
  for (var t = 0, r = "", a = ""; t < e.length; )
    switch (r = e.charAt(t)) {
      case "G":
        Ti(e, t) && (t += 6), t++;
        break;
      case '"':
        for (
          ;
          /*cc=*/
          e.charCodeAt(++t) !== 34 && t < e.length;
        )
          ;
        ++t;
        break;
      case "\\":
        t += 2;
        break;
      case "_":
        t += 2;
        break;
      case "@":
        ++t;
        break;
      case "B":
      case "b":
        if (e.charAt(t + 1) === "1" || e.charAt(t + 1) === "2") return !0;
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
        if (e.substr(t, 3).toUpperCase() === "A/P" || e.substr(t, 5).toUpperCase() === "AM/PM" || e.substr(t, 5).toUpperCase() === "上午/下午") return !0;
        ++t;
        break;
      case "[":
        for (a = r; e.charAt(t++) !== "]" && t < e.length; ) a += e.charAt(t);
        if (a.match(Tc)) return !0;
        break;
      case ".":
      case "0":
      case "#":
        for (; t < e.length && ("0#?.,E+-%".indexOf(r = e.charAt(++t)) > -1 || r == "\\" && e.charAt(t + 1) == "-" && "0#".indexOf(e.charAt(t + 2)) > -1); )
          ;
        break;
      case "?":
        for (; e.charAt(++t) === r; )
          ;
        break;
      case "*":
        ++t, (e.charAt(t) == " " || e.charAt(t) == "*") && ++t;
        break;
      case "(":
      case ")":
        ++t;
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
        for (; t < e.length && "0123456789".indexOf(e.charAt(++t)) > -1; )
          ;
        break;
      case " ":
        ++t;
        break;
      default:
        ++t;
        break;
    }
  return !1;
}
function zh(e, t, r, a) {
  for (var n = [], i = "", s = 0, f = "", c = "t", o, l, h, u = "H"; s < e.length; )
    switch (f = e.charAt(s)) {
      case "G":
        if (!Ti(e, s)) throw new Error("unrecognized character " + f + " in " + e);
        n[n.length] = { t: "G", v: "General" }, s += 7;
        break;
      case '"':
        for (i = ""; (h = e.charCodeAt(++s)) !== 34 && s < e.length; ) i += String.fromCharCode(h);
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
        n[n.length] = { t: "T", v: t }, ++s;
        break;
      case "B":
      case "b":
        if (e.charAt(s + 1) === "1" || e.charAt(s + 1) === "2") {
          if (o == null && (o = va(t, r, e.charAt(s + 1) === "2"), o == null))
            return "";
          n[n.length] = { t: "X", v: e.substr(s, 2) }, c = f, s += 2;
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
        if (t < 0 || o == null && (o = va(t, r), o == null))
          return "";
        for (i = f; ++s < e.length && e.charAt(s).toLowerCase() === f; ) i += f;
        f === "m" && c.toLowerCase() === "h" && (f = "M"), f === "h" && (f = u), n[n.length] = { t: f, v: i }, c = f;
        break;
      case "A":
      case "a":
      case "上":
        var d = { t: f, v: f };
        if (o == null && (o = va(t, r)), e.substr(s, 3).toUpperCase() === "A/P" ? (o != null && (d.v = o.H >= 12 ? "P" : "A"), d.t = "T", u = "h", s += 3) : e.substr(s, 5).toUpperCase() === "AM/PM" ? (o != null && (d.v = o.H >= 12 ? "PM" : "AM"), d.t = "T", s += 5, u = "h") : e.substr(s, 5).toUpperCase() === "上午/下午" ? (o != null && (d.v = o.H >= 12 ? "下午" : "上午"), d.t = "T", s += 5, u = "h") : (d.t = "t", ++s), o == null && d.t === "T") return "";
        n[n.length] = d, c = f;
        break;
      case "[":
        for (i = f; e.charAt(s++) !== "]" && s < e.length; ) i += e.charAt(s);
        if (i.slice(-1) !== "]") throw 'unterminated "[" block: |' + i + "|";
        if (i.match(Tc)) {
          if (o == null && (o = va(t, r), o == null))
            return "";
          n[n.length] = { t: "Z", v: i.toLowerCase() }, c = i.charAt(1);
        } else i.indexOf("$") > -1 && (i = (i.match(/\$([^-\[\]]*)/) || [])[1] || "$", an(e) || (n[n.length] = { t: "t", v: i }));
        break;
      case ".":
        if (o != null) {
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
        n[n.length] = { t: f, v: i }, c = f;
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
  for (s = n.length - 1, c = "t"; s >= 0; --s)
    switch (n[s].t) {
      case "h":
      case "H":
        n[s].t = u, c = "h", g < 1 && (g = 1);
        break;
      case "s":
        (E = n[s].v.match(/\.0+$/)) && (w = Math.max(w, E[0].length - 1)), g < 3 && (g = 3);
      case "d":
      case "y":
      case "M":
      case "e":
        c = n[s].t;
        break;
      case "m":
        c === "s" && (n[s].t = "M", g < 2 && (g = 2));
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
      o.u >= 0.5 && (o.u = 0, ++o.S), o.S >= 60 && (o.S = 0, ++o.M), o.M >= 60 && (o.M = 0, ++o.H);
      break;
    case 2:
      o.u >= 0.5 && (o.u = 0, ++o.S), o.S >= 60 && (o.S = 0, ++o.M);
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
        n[s].v = Dh(n[s].t.charCodeAt(0), n[s].v, o, w), n[s].t = "t";
        break;
      case "n":
      case "?":
        for (N = s + 1; n[N] != null && ((f = n[N].t) === "?" || f === "D" || (f === " " || f === "t") && n[N + 1] != null && (n[N + 1].t === "?" || n[N + 1].t === "t" && n[N + 1].v === "/") || n[s].t === "(" && (f === " " || f === "n" || f === ")") || f === "t" && (n[N].v === "/" || n[N].v === " " && n[N + 1] != null && n[N + 1].t == "?")); )
          n[s].v += n[N].v, n[N] = { v: "", t: ";" }, ++N;
        v += n[s].v, s = N - 1;
        break;
      case "G":
        n[s].t = "t", n[s].v = Ta(t, r);
        break;
    }
  var S = "", I, k;
  if (v.length > 0) {
    v.charCodeAt(0) == 40 ? (I = t < 0 && v.charCodeAt(0) === 45 ? -t : t, k = Vt("n", v, I)) : (I = t < 0 && a > 1 ? -t : t, k = Vt("n", v, I), I < 0 && n[0] && n[0].t == "t" && (k = k.substr(1), n[0].v = "-" + n[0].v)), N = k.length - 1;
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
  for (s = 0; s < n.length; ++s) n[s] != null && "n?".indexOf(n[s].t) > -1 && (I = a > 1 && t < 0 && s > 0 && n[s - 1].v === "-" ? -t : t, n[s].v = Vt(n[s].t, n[s].v, I), n[s].t = "t");
  var D = "";
  for (s = 0; s !== n.length; ++s) n[s] != null && (D += n[s].v);
  return D;
}
var G0 = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function j0(e, t) {
  if (t == null) return !1;
  var r = parseFloat(t[2]);
  switch (t[1]) {
    case "=":
      if (e == r) return !0;
      break;
    case ">":
      if (e > r) return !0;
      break;
    case "<":
      if (e < r) return !0;
      break;
    case "<>":
      if (e != r) return !0;
      break;
    case ">=":
      if (e >= r) return !0;
      break;
    case "<=":
      if (e <= r) return !0;
      break;
  }
  return !1;
}
function Gh(e, t) {
  var r = $h(e), a = r.length, n = r[a - 1].indexOf("@");
  if (a < 4 && n > -1 && --a, r.length > 4) throw new Error("cannot find right format for |" + r.join("|") + "|");
  if (typeof t != "number") return [4, r.length === 4 || n > -1 ? r[r.length - 1] : "@"];
  switch (r.length) {
    case 1:
      r = n > -1 ? ["General", "General", "General", r[0]] : [r[0], r[0], r[0], "@"];
      break;
    case 2:
      r = n > -1 ? [r[0], r[0], r[0], r[1]] : [r[0], r[1], r[0], "@"];
      break;
    case 3:
      r = n > -1 ? [r[0], r[1], r[0], r[2]] : [r[0], r[1], r[2], "@"];
      break;
  }
  var i = t > 0 ? r[0] : t < 0 ? r[1] : r[2];
  if (r[0].indexOf("[") === -1 && r[1].indexOf("[") === -1) return [a, i];
  if (r[0].match(/\[[=<>]/) != null || r[1].match(/\[[=<>]/) != null) {
    var s = r[0].match(G0), f = r[1].match(G0);
    return j0(t, s) ? [a, r[0]] : j0(t, f) ? [a, r[1]] : [a, r[s != null && f != null ? 2 : 1]];
  }
  return [a, i];
}
function pt(e, t, r) {
  r == null && (r = {});
  var a = "";
  switch (typeof e) {
    case "string":
      e == "m/d/yy" && r.dateNF ? a = r.dateNF : a = e;
      break;
    case "number":
      e == 14 && r.dateNF ? a = r.dateNF : a = (r.table != null ? r.table : ye)[e], a == null && (a = r.table && r.table[V0[e]] || ye[V0[e]]), a == null && (a = Fh[e] || "General");
      break;
  }
  if (Ti(a, 0)) return Ta(t, r);
  t instanceof Date && (t = gc(t, r.date1904));
  var n = Gh(a, t);
  if (Ti(n[1])) return Ta(t, r);
  if (t === !0) t = "TRUE";
  else if (t === !1) t = "FALSE";
  else if (t === "" || t == null) return "";
  return zh(n[1], t, r, n[0]);
}
function $t(e, t) {
  if (typeof t != "number") {
    t = +t || -1;
    for (var r = 0; r < 392; ++r) {
      if (ye[r] == null) {
        t < 0 && (t = r);
        continue;
      }
      if (ye[r] == e) {
        t = r;
        break;
      }
    }
    t < 0 && (t = 391);
  }
  return ye[t] = e, t;
}
function Ui(e) {
  for (var t = 0; t != 392; ++t)
    e[t] !== void 0 && $t(e[t], t);
}
function nn() {
  ye = Ah();
}
var jh = {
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
}, kc = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function Xh(e) {
  var t = typeof e == "number" ? ye[e] : e;
  return t = t.replace(kc, "(\\d+)"), new RegExp("^" + t + "$");
}
function Yh(e, t, r) {
  var a = -1, n = -1, i = -1, s = -1, f = -1, c = -1;
  (t.match(kc) || []).forEach(function(h, u) {
    var x = parseInt(r[u + 1], 10);
    switch (h.toLowerCase().charAt(0)) {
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
        c = x;
        break;
      case "m":
        s >= 0 ? f = x : n = x;
        break;
    }
  }), c >= 0 && f == -1 && n >= 0 && (f = n, n = -1);
  var o = ("" + (a >= 0 ? a : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (n >= 1 ? n : 1)).slice(-2) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2);
  o.length == 7 && (o = "0" + o), o.length == 8 && (o = "20" + o);
  var l = ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (f >= 0 ? f : 0)).slice(-2) + ":" + ("00" + (c >= 0 ? c : 0)).slice(-2);
  return s == -1 && f == -1 && c == -1 ? o : a == -1 && n == -1 && i == -1 ? l : o + "T" + l;
}
var Kh = /* @__PURE__ */ function() {
  var e = {};
  e.version = "1.2.0";
  function t() {
    for (var k = 0, U = new Array(256), C = 0; C != 256; ++C)
      k = C, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, k = k & 1 ? -306674912 ^ k >>> 1 : k >>> 1, U[C] = k;
    return typeof Int32Array < "u" ? new Int32Array(U) : U;
  }
  var r = t();
  function a(k) {
    var U = 0, C = 0, D = 0, M = typeof Int32Array < "u" ? new Int32Array(4096) : new Array(4096);
    for (D = 0; D != 256; ++D) M[D] = k[D];
    for (D = 0; D != 256; ++D)
      for (C = k[D], U = 256 + D; U < 4096; U += 256) C = M[U] = C >>> 8 ^ k[C & 255];
    var B = [];
    for (D = 1; D != 16; ++D) B[D - 1] = typeof Int32Array < "u" ? M.subarray(D * 256, D * 256 + 256) : M.slice(D * 256, D * 256 + 256);
    return B;
  }
  var n = a(r), i = n[0], s = n[1], f = n[2], c = n[3], o = n[4], l = n[5], h = n[6], u = n[7], x = n[8], p = n[9], d = n[10], g = n[11], w = n[12], E = n[13], v = n[14];
  function N(k, U) {
    for (var C = U ^ -1, D = 0, M = k.length; D < M; ) C = C >>> 8 ^ r[(C ^ k.charCodeAt(D++)) & 255];
    return ~C;
  }
  function S(k, U) {
    for (var C = U ^ -1, D = k.length - 15, M = 0; M < D; ) C = v[k[M++] ^ C & 255] ^ E[k[M++] ^ C >> 8 & 255] ^ w[k[M++] ^ C >> 16 & 255] ^ g[k[M++] ^ C >>> 24] ^ d[k[M++]] ^ p[k[M++]] ^ x[k[M++]] ^ u[k[M++]] ^ h[k[M++]] ^ l[k[M++]] ^ o[k[M++]] ^ c[k[M++]] ^ f[k[M++]] ^ s[k[M++]] ^ i[k[M++]] ^ r[k[M++]];
    for (D += 15; M < D; ) C = C >>> 8 ^ r[(C ^ k[M++]) & 255];
    return ~C;
  }
  function I(k, U) {
    for (var C = U ^ -1, D = 0, M = k.length, B = 0, Y = 0; D < M; )
      B = k.charCodeAt(D++), B < 128 ? C = C >>> 8 ^ r[(C ^ B) & 255] : B < 2048 ? (C = C >>> 8 ^ r[(C ^ (192 | B >> 6 & 31)) & 255], C = C >>> 8 ^ r[(C ^ (128 | B & 63)) & 255]) : B >= 55296 && B < 57344 ? (B = (B & 1023) + 64, Y = k.charCodeAt(D++) & 1023, C = C >>> 8 ^ r[(C ^ (240 | B >> 8 & 7)) & 255], C = C >>> 8 ^ r[(C ^ (128 | B >> 2 & 63)) & 255], C = C >>> 8 ^ r[(C ^ (128 | Y >> 6 & 15 | (B & 3) << 4)) & 255], C = C >>> 8 ^ r[(C ^ (128 | Y & 63)) & 255]) : (C = C >>> 8 ^ r[(C ^ (224 | B >> 12 & 15)) & 255], C = C >>> 8 ^ r[(C ^ (128 | B >> 6 & 63)) & 255], C = C >>> 8 ^ r[(C ^ (128 | B & 63)) & 255]);
    return ~C;
  }
  return e.table = r, e.bstr = N, e.buf = S, e.str = I, e;
}(), ve = /* @__PURE__ */ function() {
  var t = {};
  t.version = "1.2.1";
  function r(m, T) {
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
    var Z = T & 63;
    return T >>>= 6, y.setHours(T), y.setMinutes(Z), y.setSeconds(z << 1), y;
  }
  function f(m) {
    kr(m, 0);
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
  var c;
  function o() {
    return c || (c = {});
  }
  function l(m, T) {
    if (m[0] == 80 && m[1] == 75) return R0(m, T);
    if ((m[0] | 32) == 109 && (m[1] | 32) == 105) return ih(m, T);
    if (m.length < 512) throw new Error("CFB file size " + m.length + " < 512");
    var _ = 3, y = 512, A = 0, F = 0, z = 0, Z = 0, V = 0, G = [], j = (
      /*::(*/
      m.slice(0, 512)
    );
    kr(j, 0);
    var ne = h(j);
    switch (_ = ne[0], _) {
      case 3:
        y = 512;
        break;
      case 4:
        y = 4096;
        break;
      case 0:
        if (ne[1] == 0) return R0(m, T);
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + _);
    }
    y !== 512 && (j = /*::(*/
    m.slice(0, y), kr(
      j,
      28
      /* blob.l */
    ));
    var ue = m.slice(0, y);
    u(j, _);
    var ge = j.read_shift(4, "i");
    if (_ === 3 && ge !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + ge);
    j.l += 4, z = j.read_shift(4, "i"), j.l += 4, j.chk("00100000", "Mini Stream Cutoff Size: "), Z = j.read_shift(4, "i"), A = j.read_shift(4, "i"), V = j.read_shift(4, "i"), F = j.read_shift(4, "i");
    for (var se = -1, de = 0; de < 109 && (se = j.read_shift(4, "i"), !(se < 0)); ++de)
      G[de] = se;
    var Ae = x(m, y);
    g(V, F, Ae, y, G);
    var Ze = E(Ae, z, G, y);
    Ze[z].name = "!Directory", A > 0 && Z !== Y && (Ze[Z].name = "!MiniFAT"), Ze[G[0]].name = "!FAT", Ze.fat_addrs = G, Ze.ssz = y;
    var Qe = {}, Fr = [], pn = [], gn = [];
    v(z, Ze, Ae, Fr, A, Qe, pn, Z), p(pn, gn, Fr), Fr.shift();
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
  function x(m, T) {
    for (var _ = Math.ceil(m.length / T) - 1, y = [], A = 1; A < _; ++A) y[A - 1] = m.slice(A * T, (A + 1) * T);
    return y[_ - 1] = m.slice(_ * T), y;
  }
  function p(m, T, _) {
    for (var y = 0, A = 0, F = 0, z = 0, Z = 0, V = _.length, G = [], j = []; y < V; ++y)
      G[y] = j[y] = y, T[y] = _[y];
    for (; Z < j.length; ++Z)
      y = j[Z], A = m[y].L, F = m[y].R, z = m[y].C, G[y] === y && (A !== -1 && G[A] !== A && (G[y] = G[A]), F !== -1 && G[F] !== F && (G[y] = G[F])), z !== -1 && (G[z] = y), A !== -1 && y != G[y] && (G[A] = G[y], j.lastIndexOf(A) < Z && j.push(A)), F !== -1 && y != G[y] && (G[F] = G[y], j.lastIndexOf(F) < Z && j.push(F));
    for (y = 1; y < V; ++y) G[y] === y && (F !== -1 && G[F] !== F ? G[y] = G[F] : A !== -1 && G[A] !== A && (G[y] = G[A]));
    for (y = 1; y < V; ++y)
      if (m[y].type !== 0) {
        if (Z = y, Z != G[Z]) do
          Z = G[Z], T[y] = T[Z] + "/" + T[y];
        while (Z !== 0 && G[Z] !== -1 && Z != G[Z]);
        G[y] = -1;
      }
    for (T[0] += "/", y = 1; y < V; ++y)
      m[y].type !== 2 && (T[y] += "/");
  }
  function d(m, T, _) {
    for (var y = m.start, A = m.size, F = [], z = y; _ && A > 0 && z >= 0; )
      F.push(T.slice(z * B, z * B + B)), A -= B, z = ga(_, z * 4);
    return F.length === 0 ? q(0) : Er(F).slice(0, m.size);
  }
  function g(m, T, _, y, A) {
    var F = Y;
    if (m === Y) {
      if (T !== 0) throw new Error("DIFAT chain shorter than expected");
    } else if (m !== -1) {
      var z = _[m], Z = (y >>> 2) - 1;
      if (!z) return;
      for (var V = 0; V < Z && (F = ga(z, V * 4)) !== Y; ++V)
        A.push(F);
      g(ga(z, y - 4), T - 1, _, y, A);
    }
  }
  function w(m, T, _, y, A) {
    var F = [], z = [];
    A || (A = []);
    var Z = y - 1, V = 0, G = 0;
    for (V = T; V >= 0; ) {
      A[V] = !0, F[F.length] = V, z.push(m[V]);
      var j = _[Math.floor(V * 4 / y)];
      if (G = V * 4 & Z, y < 4 + G) throw new Error("FAT boundary crossed: " + V + " 4 " + y);
      if (!m[j]) break;
      V = ga(m[j], G);
    }
    return { nodes: F, data: nf([z]) };
  }
  function E(m, T, _, y) {
    var A = m.length, F = [], z = [], Z = [], V = [], G = y - 1, j = 0, ne = 0, ue = 0, ge = 0;
    for (j = 0; j < A; ++j)
      if (Z = [], ue = j + T, ue >= A && (ue -= A), !z[ue]) {
        V = [];
        var se = [];
        for (ne = ue; ne >= 0; ) {
          se[ne] = !0, z[ne] = !0, Z[Z.length] = ne, V.push(m[ne]);
          var de = _[Math.floor(ne * 4 / y)];
          if (ge = ne * 4 & G, y < 4 + ge) throw new Error("FAT boundary crossed: " + ne + " 4 " + y);
          if (!m[de] || (ne = ga(m[de], ge), se[ne])) break;
        }
        F[ue] = { nodes: Z, data: nf([V]) };
      }
    return F;
  }
  function v(m, T, _, y, A, F, z, Z) {
    for (var V = 0, G = y.length ? 2 : 0, j = T[m].data, ne = 0, ue = 0, ge; ne < j.length; ne += 128) {
      var se = (
        /*::(*/
        j.slice(ne, ne + 128)
      );
      kr(se, 64), ue = se.read_shift(2), ge = Xs(se, 0, ue - G), y.push(ge);
      var de = {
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
      Ae !== 0 && (de.ct = N(se, se.l - 8));
      var Ze = se.read_shift(2) + se.read_shift(2) + se.read_shift(2) + se.read_shift(2);
      Ze !== 0 && (de.mt = N(se, se.l - 8)), de.start = se.read_shift(4, "i"), de.size = se.read_shift(4, "i"), de.size < 0 && de.start < 0 && (de.size = de.type = 0, de.start = Y, de.name = ""), de.type === 5 ? (V = de.start, A > 0 && V !== Y && (T[V].name = "!StreamData")) : de.size >= 4096 ? (de.storage = "fat", T[de.start] === void 0 && (T[de.start] = w(_, de.start, T.fat_addrs, T.ssz)), T[de.start].name = de.name, de.content = T[de.start].data.slice(0, de.size)) : (de.storage = "minifat", de.size < 0 ? de.size = 0 : V !== Y && de.start !== Y && T[V] && (de.content = d(de, T[V].data, (T[Z] || {}).data))), de.content && kr(de.content, 0), F[ge] = de, z.push(de);
    }
  }
  function N(m, T) {
    return new Date((Zr(m, T + 4) / 1e7 * Math.pow(2, 32) + Zr(m, T) / 1e7 - 11644473600) * 1e3);
  }
  function S(m, T) {
    return o(), l(c.readFileSync(m), T);
  }
  function I(m, T) {
    var _ = T && T.type;
    switch (_ || Oe && Buffer.isBuffer(m) && (_ = "buffer"), _ || "base64") {
      case "file":
        return S(m, T);
      case "base64":
        return l(Qr(rt(m)), T);
      case "binary":
        return l(Qr(m), T);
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
    if (!ve.find(m, "/" + T)) {
      var _ = q(4);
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
      var z = new Date(1987, 1, 19), Z = 0, V = Object.create ? /* @__PURE__ */ Object.create(null) : {}, G = [];
      for (A = 0; A < m.FullPaths.length; ++A)
        V[m.FullPaths[A]] = !0, m.FileIndex[A].type !== 0 && G.push([m.FullPaths[A], m.FileIndex[A]]);
      for (A = 0; A < G.length; ++A) {
        var j = a(G[A][0]);
        y = V[j], y || (G.push([j, {
          name: n(j).replace("/", ""),
          type: 1,
          clsid: ee,
          ct: z,
          mt: z,
          content: null
        }]), V[j] = !0);
      }
      for (G.sort(function(ge, se) {
        return r(ge[0], se[0]);
      }), m.FullPaths = [], m.FileIndex = [], A = 0; A < G.length; ++A)
        m.FullPaths[A] = G[A][0], m.FileIndex[A] = G[A][1];
      for (A = 0; A < G.length; ++A) {
        var ne = m.FileIndex[A], ue = m.FullPaths[A];
        if (ne.name = n(ue).replace("/", ""), ne.L = ne.R = ne.C = -(ne.color = 1), ne.size = ne.content ? ne.content.length : 0, ne.start = 0, ne.clsid = ne.clsid || ee, A === 0)
          ne.C = G.length > 1 ? 1 : -1, ne.size = 0, ne.type = 5;
        else if (ue.slice(-1) == "/") {
          for (Z = A + 1; Z < G.length && a(m.FullPaths[Z]) != ue; ++Z) ;
          for (ne.C = Z >= G.length ? -1 : Z, Z = A + 1; Z < G.length && a(m.FullPaths[Z]) != a(ue); ++Z) ;
          ne.R = Z >= G.length ? -1 : Z, ne.type = 1;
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
      for (var se = 0, de = 0, Ae = 0; Ae < ge.FileIndex.length; ++Ae) {
        var Ze = ge.FileIndex[Ae];
        if (Ze.content) {
          var Qe = Ze.content.length;
          Qe > 0 && (Qe < 4096 ? se += Qe + 63 >> 6 : de += Qe + 511 >> 9);
        }
      }
      for (var Fr = ge.FullPaths.length + 3 >> 2, pn = se + 7 >> 3, gn = se + 127 >> 7, mn = pn + de + Fr + gn, pa = mn + 127 >> 7, Qi = pa <= 109 ? 0 : Math.ceil((pa - 109) / 127); mn + pa + Qi + 127 >> 7 > pa; ) Qi = ++pa <= 109 ? 0 : Math.ceil((pa - 109) / 127);
      var Lt = [1, Qi, pa, gn, Fr, de, se, 0];
      return ge.FileIndex[0].size = se << 6, Lt[7] = (ge.FileIndex[0].start = Lt[0] + Lt[1] + Lt[2] + Lt[3] + Lt[4] + Lt[5]) + (Lt[6] + 7 >> 3), Lt;
    }(m), A = q(y[7] << 9), F = 0, z = 0;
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
    var Z = function(ge) {
      for (z += ge; F < z - 1; ++F) A.write_shift(-4, F + 1);
      ge && (++F, A.write_shift(-4, Y));
    };
    for (z = F = 0, z += y[1]; F < z; ++F) A.write_shift(-4, ae.DIFSECT);
    for (z += y[2]; F < z; ++F) A.write_shift(-4, ae.FATSECT);
    Z(y[3]), Z(y[4]);
    for (var V = 0, G = 0, j = m.FileIndex[0]; V < m.FileIndex.length; ++V)
      j = m.FileIndex[V], j.content && (G = j.content.length, !(G < 4096) && (j.start = z, Z(G + 511 >> 9)));
    for (Z(y[6] + 7 >> 3); A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (z = F = 0, V = 0; V < m.FileIndex.length; ++V)
      j = m.FileIndex[V], j.content && (G = j.content.length, !(!G || G >= 4096) && (j.start = z, Z(G + 63 >> 6)));
    for (; A.l & 511; ) A.write_shift(-4, ae.ENDOFCHAIN);
    for (F = 0; F < y[4] << 2; ++F) {
      var ne = m.FullPaths[F];
      if (!ne || ne.length === 0) {
        for (V = 0; V < 17; ++V) A.write_shift(4, 0);
        for (V = 0; V < 3; ++V) A.write_shift(4, -1);
        for (V = 0; V < 12; ++V) A.write_shift(4, 0);
        continue;
      }
      j = m.FileIndex[F], F === 0 && (j.start = j.size ? j.start - 1 : Y);
      var ue = F === 0 && _.root || j.name;
      if (G = 2 * (ue.length + 1), A.write_shift(64, ue, "utf16le"), A.write_shift(2, G), A.write_shift(1, j.type), A.write_shift(1, j.color), A.write_shift(-4, j.L), A.write_shift(-4, j.R), A.write_shift(-4, j.C), j.clsid) A.write_shift(16, j.clsid, "hex");
      else for (V = 0; V < 4; ++V) A.write_shift(4, 0);
      A.write_shift(4, j.state || 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, 0), A.write_shift(4, j.start), A.write_shift(4, j.size), A.write_shift(4, 0);
    }
    for (F = 1; F < m.FileIndex.length; ++F)
      if (j = m.FileIndex[F], j.size >= 4096)
        if (A.l = j.start + 1 << 9, Oe && Buffer.isBuffer(j.content))
          j.content.copy(A, A.l, 0, j.size), A.l += j.size + 511 & -512;
        else {
          for (V = 0; V < j.size; ++V) A.write_shift(1, j.content[V]);
          for (; V & 511; ++V) A.write_shift(1, 0);
        }
    for (F = 1; F < m.FileIndex.length; ++F)
      if (j = m.FileIndex[F], j.size > 0 && j.size < 4096)
        if (Oe && Buffer.isBuffer(j.content))
          j.content.copy(A, A.l, 0, j.size), A.l += j.size + 63 & -64;
        else {
          for (V = 0; V < j.size; ++V) A.write_shift(1, j.content[V]);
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
      var G = V.split("/");
      return G[G.length - (V.slice(-1) == "/" ? 2 : 1)];
    }), A = !1;
    T.charCodeAt(0) === 47 ? (A = !0, T = _[0].slice(0, -1) + T) : A = T.indexOf("/") !== -1;
    var F = T.toUpperCase(), z = A === !0 ? _.indexOf(F) : y.indexOf(F);
    if (z !== -1) return m.FileIndex[z];
    var Z = !F.match(En);
    for (F = F.replace($r, ""), Z && (F = F.replace(En, "!")), z = 0; z < _.length; ++z)
      if ((Z ? _[z].replace(En, "!") : _[z]).replace($r, "") == F || (Z ? y[z].replace(En, "!") : y[z]).replace($r, "") == F) return m.FileIndex[z];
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
    o();
    var y = D(m, _);
    c.writeFileSync(T, y);
  }
  function H(m) {
    for (var T = new Array(m.length), _ = 0; _ < m.length; ++_) T[_] = String.fromCharCode(m[_]);
    return T.join("");
  }
  function _e(m, T) {
    var _ = D(m, T);
    switch (T && T.type || "buffer") {
      case "file":
        return o(), c.writeFileSync(T.filename, _), _;
      case "binary":
        return typeof _ == "string" ? _ : H(_);
      case "base64":
        return Rn(typeof _ == "string" ? _ : H(_));
      case "buffer":
        if (Oe) return Buffer.isBuffer(_) ? _ : Yt(_);
      case "array":
        return typeof _ == "string" ? Qr(_) : _;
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
  function P(m, T) {
    if (!ke) return B0(m, T);
    var _ = ke.InflateRaw, y = new _(), A = y._processChunk(m.slice(m.l), y._finishFlushFlag);
    return m.l += y.bytesRead, A;
  }
  function R(m) {
    return ke ? ke.deflateRawSync(m) : Ie(m);
  }
  var L = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], Q = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], fe = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  function ce(m) {
    var T = (m << 1 | m << 11) & 139536 | (m << 5 | m << 15) & 558144;
    return (T >> 16 | T >> 8 | T) & 255;
  }
  for (var ie = typeof Uint8Array < "u", te = ie ? new Uint8Array(256) : [], Ce = 0; Ce < 256; ++Ce) te[Ce] = ce(Ce);
  function b(m, T) {
    var _ = te[m & 255];
    return T <= 8 ? _ >>> 8 - T : (_ = _ << 8 | te[m >> 8 & 255], T <= 16 ? _ >>> 16 - T : (_ = _ << 8 | te[m >> 16 & 255], _ >>> 24 - T));
  }
  function Xe(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 6 ? 0 : m[y + 1] << 8)) >>> _ & 3;
  }
  function Le(m, T) {
    var _ = T & 7, y = T >>> 3;
    return (m[y] | (_ <= 5 ? 0 : m[y + 1] << 8)) >>> _ & 7;
  }
  function je(m, T) {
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
  function fr(m, T, _) {
    var y = T & 7, A = T >>> 3, F = (1 << _) - 1, z = m[A] >>> y;
    return _ < 8 - y || (z |= m[A + 1] << 8 - y, _ < 16 - y) || (z |= m[A + 2] << 16 - y, _ < 24 - y) || (z |= m[A + 3] << 24 - y), z & F;
  }
  function nt(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return y <= 5 ? m[A] |= (_ & 7) << y : (m[A] |= _ << y & 255, m[A + 1] = (_ & 7) >> 8 - y), T + 3;
  }
  function kt(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ = (_ & 1) << y, m[A] |= _, T + 1;
  }
  function Dt(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ <<= y, m[A] |= _ & 255, _ >>>= 8, m[A + 1] = _, T + 8;
  }
  function xn(m, T, _) {
    var y = T & 7, A = T >>> 3;
    return _ <<= y, m[A] |= _ & 255, _ >>>= 8, m[A + 1] = _ & 255, m[A + 2] = _ >>> 8, T + 16;
  }
  function qt(m, T) {
    var _ = m.length, y = 2 * _ > T ? 2 * _ : T + 5, A = 0;
    if (_ >= T) return m;
    if (Oe) {
      var F = U0(y);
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
  function Yr(m) {
    for (var T = new Array(m), _ = 0; _ < m; ++_) T[_] = 0;
    return T;
  }
  function Rt(m, T, _) {
    var y = 1, A = 0, F = 0, z = 0, Z = 0, V = m.length, G = ie ? new Uint16Array(32) : Yr(32);
    for (F = 0; F < 32; ++F) G[F] = 0;
    for (F = V; F < _; ++F) m[F] = 0;
    V = m.length;
    var j = ie ? new Uint16Array(V) : Yr(V);
    for (F = 0; F < V; ++F)
      G[A = m[F]]++, y < A && (y = A), j[F] = 0;
    for (G[0] = 0, F = 1; F <= y; ++F) G[F + 16] = Z = Z + G[F - 1] << 1;
    for (F = 0; F < V; ++F)
      Z = m[F], Z != 0 && (j[F] = G[Z + 16]++);
    var ne = 0;
    for (F = 0; F < V; ++F)
      if (ne = m[F], ne != 0)
        for (Z = b(j[F], y) >> y - ne, z = (1 << y + 4 - ne) - 1; z >= 0; --z)
          T[Z | z << ne] = ne & 15 | F << 4;
    return y;
  }
  var Zt = ie ? new Uint16Array(512) : Yr(512), dn = ie ? new Uint16Array(32) : Yr(32);
  if (!ie) {
    for (var Mr = 0; Mr < 512; ++Mr) Zt[Mr] = 0;
    for (Mr = 0; Mr < 32; ++Mr) dn[Mr] = 0;
  }
  (function() {
    for (var m = [], T = 0; T < 32; T++) m.push(5);
    Rt(m, dn, 32);
    var _ = [];
    for (T = 0; T <= 143; T++) _.push(8);
    for (; T <= 255; T++) _.push(9);
    for (; T <= 279; T++) _.push(7);
    for (; T <= 287; T++) _.push(8);
    Rt(_, Zt, 288);
  })();
  var At = /* @__PURE__ */ function() {
    for (var T = ie ? new Uint8Array(32768) : [], _ = 0, y = 0; _ < fe.length - 1; ++_)
      for (; y < fe[_ + 1]; ++y) T[y] = _;
    for (; y < 32768; ++y) T[y] = 29;
    var A = ie ? new Uint8Array(259) : [];
    for (_ = 0, y = 0; _ < Q.length - 1; ++_)
      for (; y < Q[_ + 1]; ++y) A[y] = _;
    function F(Z, V) {
      for (var G = 0; G < Z.length; ) {
        var j = Math.min(65535, Z.length - G), ne = G + j == Z.length;
        for (V.write_shift(1, +ne), V.write_shift(2, j), V.write_shift(2, ~j & 65535); j-- > 0; ) V[V.l++] = Z[G++];
      }
      return V.l;
    }
    function z(Z, V) {
      for (var G = 0, j = 0, ne = ie ? new Uint16Array(32768) : []; j < Z.length; ) {
        var ue = (
          /* data.length - boff; */
          Math.min(65535, Z.length - j)
        );
        if (ue < 10) {
          for (G = nt(V, G, +(j + ue == Z.length)), G & 7 && (G += 8 - (G & 7)), V.l = G / 8 | 0, V.write_shift(2, ue), V.write_shift(2, ~ue & 65535); ue-- > 0; ) V[V.l++] = Z[j++];
          G = V.l * 8;
          continue;
        }
        G = nt(V, G, +(j + ue == Z.length) + 2);
        for (var ge = 0; ue-- > 0; ) {
          var se = Z[j];
          ge = (ge << 5 ^ se) & 32767;
          var de = -1, Ae = 0;
          if ((de = ne[ge]) && (de |= j & -32768, de > j && (de -= 32768), de < j))
            for (; Z[de + Ae] == Z[j + Ae] && Ae < 250; ) ++Ae;
          if (Ae > 2) {
            se = A[Ae], se <= 22 ? G = Dt(V, G, te[se + 1] >> 1) - 1 : (Dt(V, G, 3), G += 5, Dt(V, G, te[se - 23] >> 5), G += 3);
            var Ze = se < 8 ? 0 : se - 4 >> 2;
            Ze > 0 && (xn(V, G, Ae - Q[se]), G += Ze), se = T[j - de], G = Dt(V, G, te[se] >> 3), G -= 3;
            var Qe = se < 4 ? 0 : se - 2 >> 1;
            Qe > 0 && (xn(V, G, j - de - fe[se]), G += Qe);
            for (var Fr = 0; Fr < Ae; ++Fr)
              ne[ge] = j & 32767, ge = (ge << 5 ^ Z[j]) & 32767, ++j;
            ue -= Ae - 1;
          } else
            se <= 143 ? se = se + 48 : G = kt(V, G, 1), G = Dt(V, G, te[se]), ne[ge] = j & 32767, ++j;
        }
        G = Dt(V, G, 0) - 1;
      }
      return V.l = (G + 7) / 8 | 0, V.l;
    }
    return function(V, G) {
      return V.length < 8 ? F(V, G) : z(V, G);
    };
  }();
  function Ie(m) {
    var T = q(50 + Math.floor(m.length * 1.1)), _ = At(m, T);
    return T.slice(0, _);
  }
  var cr = ie ? new Uint16Array(32768) : Yr(32768), it = ie ? new Uint16Array(32768) : Yr(32768), mr = ie ? new Uint16Array(128) : Yr(128), da = 1, N0 = 1;
  function Jl(m, T) {
    var _ = De(m, T) + 257;
    T += 5;
    var y = De(m, T) + 1;
    T += 5;
    var A = je(m, T) + 4;
    T += 4;
    for (var F = 0, z = ie ? new Uint8Array(19) : Yr(19), Z = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], V = 1, G = ie ? new Uint8Array(8) : Yr(8), j = ie ? new Uint8Array(8) : Yr(8), ne = z.length, ue = 0; ue < A; ++ue)
      z[L[ue]] = F = Le(m, T), V < F && (V = F), G[F]++, T += 3;
    var ge = 0;
    for (G[0] = 0, ue = 1; ue <= V; ++ue) j[ue] = ge = ge + G[ue - 1] << 1;
    for (ue = 0; ue < ne; ++ue) (ge = z[ue]) != 0 && (Z[ue] = j[ge]++);
    var se = 0;
    for (ue = 0; ue < ne; ++ue)
      if (se = z[ue], se != 0) {
        ge = te[Z[ue]] >> 8 - se;
        for (var de = (1 << 7 - se) - 1; de >= 0; --de) mr[ge | de << se] = se & 7 | ue << 3;
      }
    var Ae = [];
    for (V = 1; Ae.length < _ + y; )
      switch (ge = mr[xe(m, T)], T += ge & 7, ge >>>= 3) {
        case 16:
          for (F = 3 + Xe(m, T), T += 2, ge = Ae[Ae.length - 1]; F-- > 0; ) Ae.push(ge);
          break;
        case 17:
          for (F = 3 + Le(m, T), T += 3; F-- > 0; ) Ae.push(0);
          break;
        case 18:
          for (F = 11 + xe(m, T), T += 7; F-- > 0; ) Ae.push(0);
          break;
        default:
          Ae.push(ge), V < ge && (V = ge);
          break;
      }
    var Ze = Ae.slice(0, _), Qe = Ae.slice(_);
    for (ue = _; ue < 286; ++ue) Ze[ue] = 0;
    for (ue = y; ue < 30; ++ue) Qe[ue] = 0;
    return da = Rt(Ze, cr, 286), N0 = Rt(Qe, it, 30), T;
  }
  function ql(m, T) {
    if (m[0] == 3 && !(m[1] & 3))
      return [ia(T), 2];
    for (var _ = 0, y = 0, A = U0(T || 1 << 18), F = 0, z = A.length >>> 0, Z = 0, V = 0; !(y & 1); ) {
      if (y = Le(m, _), _ += 3, y >>> 1)
        y >> 1 == 1 ? (Z = 9, V = 5) : (_ = Jl(m, _), Z = da, V = N0);
      else {
        _ & 7 && (_ += 8 - (_ & 7));
        var G = m[_ >>> 3] | m[(_ >>> 3) + 1] << 8;
        if (_ += 32, G > 0)
          for (!T && z < F + G && (A = qt(A, F + G), z = A.length); G-- > 0; )
            A[F++] = m[_ >>> 3], _ += 8;
        continue;
      }
      for (; ; ) {
        !T && z < F + 32767 && (A = qt(A, F + 32767), z = A.length);
        var j = fr(m, _, Z), ne = y >>> 1 == 1 ? Zt[j] : cr[j];
        if (_ += ne & 15, ne >>>= 4, !(ne >>> 8 & 255)) A[F++] = ne;
        else {
          if (ne == 256) break;
          ne -= 257;
          var ue = ne < 8 ? 0 : ne - 4 >> 2;
          ue > 5 && (ue = 0);
          var ge = F + Q[ne];
          ue > 0 && (ge += fr(m, _, ue), _ += ue), j = fr(m, _, V), ne = y >>> 1 == 1 ? dn[j] : it[j], _ += ne & 15, ne >>>= 4;
          var se = ne < 4 ? 0 : ne - 2 >> 1, de = fe[ne];
          for (se > 0 && (de += fr(m, _, se), _ += se), !T && z < ge && (A = qt(A, ge + 100), z = A.length); F < ge; )
            A[F] = A[F - de], ++F;
        }
      }
    }
    return T ? [A, _ + 7 >>> 3] : [A.slice(0, F), _ + 7 >>> 3];
  }
  function B0(m, T) {
    var _ = m.slice(m.l || 0), y = ql(_, T);
    return m.l += y[1], y[0];
  }
  function D0(m, T) {
    if (m)
      typeof console < "u" && console.error(T);
    else throw new Error(T);
  }
  function R0(m, T) {
    var _ = (
      /*::(*/
      m
    );
    kr(_, 0);
    var y = [], A = [], F = {
      FileIndex: y,
      FullPaths: A
    };
    k(F, { root: T.root });
    for (var z = _.length - 4; (_[z] != 80 || _[z + 1] != 75 || _[z + 2] != 5 || _[z + 3] != 6) && z >= 0; ) --z;
    _.l = z + 4, _.l += 4;
    var Z = _.read_shift(2);
    _.l += 6;
    var V = _.read_shift(4);
    for (_.l = V, z = 0; z < Z; ++z) {
      _.l += 20;
      var G = _.read_shift(4), j = _.read_shift(4), ne = _.read_shift(2), ue = _.read_shift(2), ge = _.read_shift(2);
      _.l += 8;
      var se = _.read_shift(4), de = f(
        /*::(*/
        _.slice(_.l + ne, _.l + ne + ue)
        /*:: :any)*/
      );
      _.l += ne + ue + ge;
      var Ae = _.l;
      _.l = se + 4, Zl(_, G, j, F, de), _.l = Ae;
    }
    return F;
  }
  function Zl(m, T, _, y, A) {
    m.l += 2;
    var F = m.read_shift(2), z = m.read_shift(2), Z = s(m);
    if (F & 8257) throw new Error("Unsupported ZIP encryption");
    for (var V = m.read_shift(4), G = m.read_shift(4), j = m.read_shift(4), ne = m.read_shift(2), ue = m.read_shift(2), ge = "", se = 0; se < ne; ++se) ge += String.fromCharCode(m[m.l++]);
    if (ue) {
      var de = f(
        /*::(*/
        m.slice(m.l, m.l + ue)
        /*:: :any)*/
      );
      (de[21589] || {}).mt && (Z = de[21589].mt), ((A || {})[21589] || {}).mt && (Z = A[21589].mt);
    }
    m.l += ue;
    var Ae = m.slice(m.l, m.l + G);
    switch (z) {
      case 8:
        Ae = P(m, j);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + z);
    }
    var Ze = !1;
    F & 8 && (V = m.read_shift(4), V == 134695760 && (V = m.read_shift(4), Ze = !0), G = m.read_shift(4), j = m.read_shift(4)), G != T && D0(Ze, "Bad compressed size: " + T + " != " + G), j != _ && D0(Ze, "Bad uncompressed size: " + _ + " != " + j), Zi(y, ge, Ae, { unsafe: !0, mt: Z });
  }
  function Ql(m, T) {
    var _ = T || {}, y = [], A = [], F = q(1), z = _.compression ? 8 : 0, Z = 0, V = 0, G = 0, j = 0, ne = 0, ue = m.FullPaths[0], ge = ue, se = m.FileIndex[0], de = [], Ae = 0;
    for (V = 1; V < m.FullPaths.length; ++V)
      if (ge = m.FullPaths[V].slice(ue.length), se = m.FileIndex[V], !(!se.size || !se.content || ge == "Sh33tJ5")) {
        var Ze = j, Qe = q(ge.length);
        for (G = 0; G < ge.length; ++G) Qe.write_shift(1, ge.charCodeAt(G) & 127);
        Qe = Qe.slice(0, Qe.l), de[ne] = Kh.buf(
          /*::((*/
          se.content,
          0
        );
        var Fr = se.content;
        z == 8 && (Fr = R(Fr)), F = q(30), F.write_shift(4, 67324752), F.write_shift(2, 20), F.write_shift(2, Z), F.write_shift(2, z), se.mt ? i(F, se.mt) : F.write_shift(4, 0), F.write_shift(-4, de[ne]), F.write_shift(4, Fr.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, Qe.length), F.write_shift(2, 0), j += F.length, y.push(F), j += Qe.length, y.push(Qe), j += Fr.length, y.push(Fr), F = q(46), F.write_shift(4, 33639248), F.write_shift(2, 0), F.write_shift(2, 20), F.write_shift(2, Z), F.write_shift(2, z), F.write_shift(4, 0), F.write_shift(-4, de[ne]), F.write_shift(4, Fr.length), F.write_shift(
          4,
          /*::(*/
          se.content.length
        ), F.write_shift(2, Qe.length), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(4, 0), F.write_shift(4, Ze), Ae += F.l, A.push(F), Ae += Qe.length, A.push(Qe), ++ne;
      }
    return F = q(22), F.write_shift(4, 101010256), F.write_shift(2, 0), F.write_shift(2, 0), F.write_shift(2, ne), F.write_shift(2, ne), F.write_shift(4, Ae), F.write_shift(4, j), F.write_shift(2, 0), Er([Er(y), Er(A), F]);
  }
  var fi = {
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
    return y && fi[y[1]] || T && (y = (_ = T).match(/[\.\\]([^\.\\])+$/), y && fi[y[1]]) ? fi[y[1]] : "application/octet-stream";
  }
  function rh(m) {
    for (var T = Rn(m), _ = [], y = 0; y < T.length; y += 76) _.push(T.slice(y, y + 76));
    return _.join(`\r
`) + `\r
`;
  }
  function th(m) {
    var T = m.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(G) {
      var j = G.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (j.length == 1 ? "0" + j : j);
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
        var Z = 76, V = F.slice(z, z + Z);
        V.charAt(Z - 1) == "=" ? Z-- : V.charAt(Z - 2) == "=" ? Z -= 2 : V.charAt(Z - 3) == "=" && (Z -= 3), V = F.slice(z, z + Z), z += Z, z < F.length && (V += "="), _.push(V);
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
    return Qr(T.join(`\r
`));
  }
  function nh(m, T, _) {
    for (var y = "", A = "", F = "", z, Z = 0; Z < 10; ++Z) {
      var V = T[Z];
      if (!V || V.match(/^\s*$/)) break;
      var G = V.match(/^(.*?):\s*([^\s].*)$/);
      if (G) switch (G[1].toLowerCase()) {
        case "content-location":
          y = G[2].trim();
          break;
        case "content-type":
          F = G[2].trim();
          break;
        case "content-transfer-encoding":
          A = G[2].trim();
          break;
      }
    }
    switch (++Z, A.toLowerCase()) {
      case "base64":
        z = Qr(rt(T.slice(Z).join("")));
        break;
      case "quoted-printable":
        z = ah(T.slice(Z));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + A);
    }
    var j = Zi(m, y.slice(_.length), z, { unsafe: !0 });
    F && (j.ctype = F);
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
    var Z = "--" + (z[1] || ""), V = [], G = [], j = {
      FileIndex: V,
      FullPaths: G
    };
    k(j);
    var ne, ue = 0;
    for (A = 0; A < y.length; ++A) {
      var ge = y[A];
      ge !== Z && ge !== Z + "--" || (ue++ && nh(j, y.slice(ne, A), _), ne = A);
    }
    return j;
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
    ], F = m.FullPaths[0], z = F, Z = m.FileIndex[0], V = 1; V < m.FullPaths.length; ++V)
      if (z = m.FullPaths[V].slice(F.length), Z = m.FileIndex[V], !(!Z.size || !Z.content || z == "Sh33tJ5")) {
        z = z.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(Ae) {
          return "_x" + Ae.charCodeAt(0).toString(16) + "_";
        }).replace(/[\u0080-\uFFFF]/g, function(Ae) {
          return "_u" + Ae.charCodeAt(0).toString(16) + "_";
        });
        for (var G = Z.content, j = Oe && Buffer.isBuffer(G) ? G.toString("binary") : H(G), ne = 0, ue = Math.min(1024, j.length), ge = 0, se = 0; se <= ue; ++se) (ge = j.charCodeAt(se)) >= 32 && ge < 128 && ++ne;
        var de = ne >= ue * 4 / 5;
        A.push(y), A.push("Content-Location: " + (_.root || "file:///C:/SheetJS/") + z), A.push("Content-Transfer-Encoding: " + (de ? "quoted-printable" : "base64")), A.push("Content-Type: " + eh(Z, z)), A.push(""), A.push(de ? th(j) : rh(j));
      }
    return A.push(y + `--\r
`), A.join(`\r
`);
  }
  function fh(m) {
    var T = {};
    return k(T, m), T;
  }
  function Zi(m, T, _, y) {
    var A = y && y.unsafe;
    A || k(m);
    var F = !A && ve.find(m, T);
    if (!F) {
      var z = m.FullPaths[0];
      T.slice(0, z.length) == z ? z = T : (z.slice(-1) != "/" && (z += "/"), z = (z + T).replace("//", "/")), F = { name: n(T), type: 2 }, m.FileIndex.push(F), m.FullPaths.push(z), A || ve.utils.cfb_gc(m);
    }
    return F.content = _, F.size = _ ? _.length : 0, y && (y.CLSID && (F.clsid = y.CLSID), y.mt && (F.mt = y.mt), y.ct && (F.ct = y.ct)), F;
  }
  function ch(m, T) {
    k(m);
    var _ = ve.find(m, T);
    if (_) {
      for (var y = 0; y < m.FileIndex.length; ++y) if (m.FileIndex[y] == _)
        return m.FileIndex.splice(y, 1), m.FullPaths.splice(y, 1), !0;
    }
    return !1;
  }
  function oh(m, T, _) {
    k(m);
    var y = ve.find(m, T);
    if (y) {
      for (var A = 0; A < m.FileIndex.length; ++A) if (m.FileIndex[A] == y)
        return m.FileIndex[A].name = n(_), m.FullPaths[A] = _, !0;
    }
    return !1;
  }
  function lh(m) {
    C(m, !0);
  }
  return t.find = M, t.read = I, t.parse = l, t.write = _e, t.writeFile = Re, t.utils = {
    cfb_new: fh,
    cfb_add: Zi,
    cfb_del: ch,
    cfb_mov: oh,
    cfb_gc: lh,
    ReadShift: kn,
    CheckField: Xc,
    prep_blob: kr,
    bconcat: Er,
    use_zlib: O,
    _deflateRaw: Ie,
    _inflateRaw: B0,
    consts: ae
  }, t;
}();
function Jh(e) {
  return typeof e == "string" ? Mi(e) : Array.isArray(e) ? Eh(e) : e;
}
function Kn(e, t, r) {
  if (typeof Deno < "u") {
    if (r && typeof t == "string") switch (r) {
      case "utf8":
        t = new TextEncoder(r).encode(t);
        break;
      case "binary":
        t = Mi(t);
        break;
      default:
        throw new Error("Unsupported encoding " + r);
    }
    return Deno.writeFileSync(e, t);
  }
  var a = r == "utf8" ? It(t) : t;
  if (typeof IE_SaveFile < "u") return IE_SaveFile(a, e);
  if (typeof Blob < "u") {
    var n = new Blob([Jh(a)], { type: "application/octet-stream" });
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
    return f.open("w"), f.encoding = "binary", Array.isArray(t) && (t = ha(t)), f.write(t), f.close(), t;
  } catch (c) {
    if (!c.message || !c.message.match(/onstruct/)) throw c;
  }
  throw new Error("cannot save file " + e);
}
function qh(e) {
  if (typeof Deno < "u") return Deno.readFileSync(e);
  if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
    var t = File(e);
    t.open("r"), t.encoding = "binary";
    var r = t.read();
    return t.close(), r;
  } catch (a) {
    if (!a.message || !a.message.match(/onstruct/)) throw a;
  }
  throw new Error("Cannot access file " + e);
}
function sr(e) {
  for (var t = Object.keys(e), r = [], a = 0; a < t.length; ++a) Object.prototype.hasOwnProperty.call(e, t[a]) && r.push(t[a]);
  return r;
}
function X0(e, t) {
  for (var r = [], a = sr(e), n = 0; n !== a.length; ++n) r[e[a[n]][t]] == null && (r[e[a[n]][t]] = a[n]);
  return r;
}
function Wi(e) {
  for (var t = [], r = sr(e), a = 0; a !== r.length; ++a) t[e[r[a]]] = r[a];
  return t;
}
function Hi(e) {
  for (var t = [], r = sr(e), a = 0; a !== r.length; ++a) t[e[r[a]]] = parseInt(r[a], 10);
  return t;
}
function Zh(e) {
  for (var t = [], r = sr(e), a = 0; a !== r.length; ++a)
    t[e[r[a]]] == null && (t[e[r[a]]] = []), t[e[r[a]]].push(r[a]);
  return t;
}
var Ai = /* @__PURE__ */ new Date(1899, 11, 30, 0, 0, 0);
function wr(e, t) {
  var r = /* @__PURE__ */ e.getTime(), a = /* @__PURE__ */ Ai.getTime() + (/* @__PURE__ */ e.getTimezoneOffset() - /* @__PURE__ */ Ai.getTimezoneOffset()) * 6e4;
  return (r - a) / (24 * 60 * 60 * 1e3);
}
var Ac = /* @__PURE__ */ new Date(), Qh = /* @__PURE__ */ Ai.getTime() + (/* @__PURE__ */ Ac.getTimezoneOffset() - /* @__PURE__ */ Ai.getTimezoneOffset()) * 6e4, Y0 = /* @__PURE__ */ Ac.getTimezoneOffset();
function Vi(e) {
  var t = /* @__PURE__ */ new Date();
  return t.setTime(e * 24 * 60 * 60 * 1e3 + Qh), t.getTimezoneOffset() !== Y0 && t.setTime(t.getTime() + (t.getTimezoneOffset() - Y0) * 6e4), t;
}
function eu(e) {
  var t = 0, r = 0, a = !1, n = e.match(/P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/);
  if (!n) throw new Error("|" + e + "| is not an ISO8601 Duration");
  for (var i = 1; i != n.length; ++i)
    if (n[i]) {
      switch (r = 1, i > 3 && (a = !0), n[i].slice(n[i].length - 1)) {
        case "Y":
          throw new Error("Unsupported ISO Duration Field: " + n[i].slice(n[i].length - 1));
        case "D":
          r *= 24;
        case "H":
          r *= 60;
        case "M":
          if (a) r *= 60;
          else throw new Error("Unsupported ISO Duration Field: M");
      }
      t += r * parseInt(n[i], 10);
    }
  return t;
}
var K0 = /* @__PURE__ */ new Date("2017-02-19T19:06:09.000Z"), Fc = /* @__PURE__ */ isNaN(/* @__PURE__ */ K0.getFullYear()) ? /* @__PURE__ */ new Date("2/19/17") : K0, ru = /* @__PURE__ */ Fc.getFullYear() == 2017;
function Je(e, t) {
  var r = new Date(e);
  if (ru)
    return t > 0 ? r.setTime(r.getTime() + r.getTimezoneOffset() * 60 * 1e3) : t < 0 && r.setTime(r.getTime() - r.getTimezoneOffset() * 60 * 1e3), r;
  if (e instanceof Date) return e;
  if (Fc.getFullYear() == 1917 && !isNaN(r.getFullYear())) {
    var a = r.getFullYear();
    return e.indexOf("" + a) > -1 || r.setFullYear(r.getFullYear() + 100), r;
  }
  var n = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"], i = new Date(+n[0], +n[1] - 1, +n[2], +n[3] || 0, +n[4] || 0, +n[5] || 0);
  return e.indexOf("Z") > -1 && (i = new Date(i.getTime() - i.getTimezoneOffset() * 60 * 1e3)), i;
}
function ka(e, t) {
  if (Oe && Buffer.isBuffer(e)) {
    if (t) {
      if (e[0] == 255 && e[1] == 254) return It(e.slice(2).toString("utf16le"));
      if (e[1] == 254 && e[2] == 255) return It(dc(e.slice(2).toString("binary")));
    }
    return e.toString("binary");
  }
  if (typeof TextDecoder < "u") try {
    if (t) {
      if (e[0] == 255 && e[1] == 254) return It(new TextDecoder("utf-16le").decode(e.slice(2)));
      if (e[0] == 254 && e[1] == 255) return It(new TextDecoder("utf-16be").decode(e.slice(2)));
    }
    var r = {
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
      return r[i] || i;
    });
  } catch {
  }
  for (var a = [], n = 0; n != e.length; ++n) a.push(String.fromCharCode(e[n]));
  return a.join("");
}
function qe(e) {
  if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
  if (typeof e != "object" || e == null) return e;
  if (e instanceof Date) return new Date(e.getTime());
  var t = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = qe(e[r]));
  return t;
}
function nr(e, t) {
  for (var r = ""; r.length < t; ) r += e;
  return r;
}
function St(e) {
  var t = Number(e);
  if (!isNaN(t)) return isFinite(t) ? t : NaN;
  if (!/\d/.test(e)) return t;
  var r = 1, a = e.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function() {
    return r *= 100, "";
  });
  return !isNaN(t = Number(a)) || (a = a.replace(/[(](.*)[)]/, function(n, i) {
    return r = -r, i;
  }), !isNaN(t = Number(a))) ? t / r : t;
}
var tu = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function Za(e) {
  var t = new Date(e), r = /* @__PURE__ */ new Date(NaN), a = t.getYear(), n = t.getMonth(), i = t.getDate();
  if (isNaN(i)) return r;
  var s = e.toLowerCase();
  if (s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    if (s = s.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), s.length > 3 && tu.indexOf(s) == -1) return r;
  } else if (s.match(/[a-z]/)) return r;
  return a < 0 || a > 8099 ? r : (n > 0 || i > 1) && a != 101 ? t : e.match(/[^-0-9:,\/\\]/) ? r : t;
}
var au = /* @__PURE__ */ function() {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function(r, a, n) {
    if (e || typeof a == "string") return r.split(a);
    for (var i = r.split(a), s = [i[0]], f = 1; f < i.length; ++f)
      s.push(n), s.push(i[f]);
    return s;
  };
}();
function bc(e) {
  return e ? e.content && e.type ? ka(e.content, !0) : e.data ? yn(e.data) : e.asNodeBuffer && Oe ? yn(e.asNodeBuffer().toString("binary")) : e.asBinary ? yn(e.asBinary()) : e._data && e._data.getContent ? yn(ka(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function Cc(e) {
  if (!e) return null;
  if (e.data) return P0(e.data);
  if (e.asNodeBuffer && Oe) return e.asNodeBuffer();
  if (e._data && e._data.getContent) {
    var t = e._data.getContent();
    return typeof t == "string" ? P0(t) : Array.prototype.slice.call(t);
  }
  return e.content && e.type ? e.content : null;
}
function nu(e) {
  return e && e.name.slice(-4) === ".bin" ? Cc(e) : bc(e);
}
function ht(e, t) {
  for (var r = e.FullPaths || sr(e.files), a = t.toLowerCase().replace(/[\/]/g, "\\"), n = a.replace(/\\/g, "/"), i = 0; i < r.length; ++i) {
    var s = r[i].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (a == s || n == s) return e.files ? e.files[r[i]] : e.FileIndex[i];
  }
  return null;
}
function Hs(e, t) {
  var r = ht(e, t);
  if (r == null) throw new Error("Cannot find file " + t + " in zip");
  return r;
}
function dr(e, t, r) {
  if (!r) return nu(Hs(e, t));
  if (!t) return null;
  try {
    return dr(e, t);
  } catch {
    return null;
  }
}
function et(e, t, r) {
  if (!r) return bc(Hs(e, t));
  if (!t) return null;
  try {
    return et(e, t);
  } catch {
    return null;
  }
}
function iu(e, t, r) {
  return Cc(Hs(e, t));
}
function J0(e) {
  for (var t = e.FullPaths || sr(e.files), r = [], a = 0; a < t.length; ++a) t[a].slice(-1) != "/" && r.push(t[a].replace(/^Root Entry[\/]/, ""));
  return r.sort();
}
function be(e, t, r) {
  if (e.FullPaths) {
    if (typeof r == "string") {
      var a;
      return Oe ? a = Yt(r) : a = Sh(r), ve.utils.cfb_add(e, t, a);
    }
    ve.utils.cfb_add(e, t, r);
  } else e.file(t, r);
}
function Vs() {
  return ve.utils.cfb_new();
}
function Oc(e, t) {
  switch (t.type) {
    case "base64":
      return ve.read(e, { type: "base64" });
    case "binary":
      return ve.read(e, { type: "binary" });
    case "buffer":
    case "array":
      return ve.read(e, { type: "buffer" });
  }
  throw new Error("Unrecognized type " + t.type);
}
function Sn(e, t) {
  if (e.charAt(0) == "/") return e.slice(1);
  var r = t.split("/");
  t.slice(-1) != "/" && r.pop();
  for (var a = e.split("/"); a.length !== 0; ) {
    var n = a.shift();
    n === ".." ? r.pop() : n !== "." && r.push(n);
  }
  return r.join("/");
}
var ur = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r
`, su = /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, q0 = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/mg, fu = /<[^>]*>/g, Pr = /* @__PURE__ */ ur.match(q0) ? q0 : fu, cu = /<\w*:/, ou = /<(\/?)\w+:/;
function Te(e, t, r) {
  for (var a = {}, n = 0, i = 0; n !== e.length && !((i = e.charCodeAt(n)) === 32 || i === 10 || i === 13); ++n) ;
  if (t || (a[0] = e.slice(0, n)), n === e.length) return a;
  var s = e.match(su), f = 0, c = "", o = 0, l = "", h = "", u = 1;
  if (s) for (o = 0; o != s.length; ++o) {
    for (h = s[o], i = 0; i != h.length && h.charCodeAt(i) !== 61; ++i) ;
    for (l = h.slice(0, i).trim(); h.charCodeAt(i + 1) == 32; ) ++i;
    for (u = (n = h.charCodeAt(i + 1)) == 34 || n == 39 ? 1 : 0, c = h.slice(i + 1 + u, h.length - u), f = 0; f != l.length && l.charCodeAt(f) !== 58; ++f) ;
    if (f === l.length)
      l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), a[l] = c, a[l.toLowerCase()] = c;
    else {
      var x = (f === 5 && l.slice(0, 5) === "xmlns" ? "xmlns" : "") + l.slice(f + 1);
      if (a[x] && l.slice(f - 3, f) == "ext") continue;
      a[x] = c, a[x.toLowerCase()] = c;
    }
  }
  return a;
}
function Nt(e) {
  return e.replace(ou, "<$1");
}
var Ic = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&"
}, $s = /* @__PURE__ */ Wi(Ic), Me = /* @__PURE__ */ function() {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/ig, t = /_x([\da-fA-F]{4})_/ig;
  return function r(a) {
    var n = a + "", i = n.indexOf("<![CDATA[");
    if (i == -1) return n.replace(e, function(f, c) {
      return Ic[f] || String.fromCharCode(parseInt(c, f.indexOf("x") > -1 ? 16 : 10)) || f;
    }).replace(t, function(f, c) {
      return String.fromCharCode(parseInt(c, 16));
    });
    var s = n.indexOf("]]>");
    return r(n.slice(0, i)) + n.slice(i + 9, s) + r(n.slice(s + 3));
  };
}(), zs = /[&<>'"]/g, lu = /[\u0000-\u0008\u000b-\u001f]/g;
function ze(e) {
  var t = e + "";
  return t.replace(zs, function(r) {
    return $s[r];
  }).replace(lu, function(r) {
    return "_x" + ("000" + r.charCodeAt(0).toString(16)).slice(-4) + "_";
  });
}
function Z0(e) {
  return ze(e).replace(/ /g, "_x0020_");
}
var Nc = /[\u0000-\u001f]/g;
function Gs(e) {
  var t = e + "";
  return t.replace(zs, function(r) {
    return $s[r];
  }).replace(/\n/g, "<br/>").replace(Nc, function(r) {
    return "&#x" + ("000" + r.charCodeAt(0).toString(16)).slice(-4) + ";";
  });
}
function hu(e) {
  var t = e + "";
  return t.replace(zs, function(r) {
    return $s[r];
  }).replace(Nc, function(r) {
    return "&#x" + r.charCodeAt(0).toString(16).toUpperCase() + ";";
  });
}
var Q0 = /* @__PURE__ */ function() {
  var e = /&#(\d+);/g;
  function t(r, a) {
    return String.fromCharCode(parseInt(a, 10));
  }
  return function(a) {
    return a.replace(e, t);
  };
}();
function uu(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function Ke(e) {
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
  for (var t = "", r = 0, a = 0, n = 0, i = 0, s = 0, f = 0; r < e.length; ) {
    if (a = e.charCodeAt(r++), a < 128) {
      t += String.fromCharCode(a);
      continue;
    }
    if (n = e.charCodeAt(r++), a > 191 && a < 224) {
      s = (a & 31) << 6, s |= n & 63, t += String.fromCharCode(s);
      continue;
    }
    if (i = e.charCodeAt(r++), a < 240) {
      t += String.fromCharCode((a & 15) << 12 | (n & 63) << 6 | i & 63);
      continue;
    }
    s = e.charCodeAt(r++), f = ((a & 7) << 18 | (n & 63) << 12 | (i & 63) << 6 | s & 63) - 65536, t += String.fromCharCode(55296 + (f >>> 10 & 1023)), t += String.fromCharCode(56320 + (f & 1023));
  }
  return t;
}
function ef(e) {
  var t = ia(2 * e.length), r, a, n = 1, i = 0, s = 0, f;
  for (a = 0; a < e.length; a += n)
    n = 1, (f = e.charCodeAt(a)) < 128 ? r = f : f < 224 ? (r = (f & 31) * 64 + (e.charCodeAt(a + 1) & 63), n = 2) : f < 240 ? (r = (f & 15) * 4096 + (e.charCodeAt(a + 1) & 63) * 64 + (e.charCodeAt(a + 2) & 63), n = 3) : (n = 4, r = (f & 7) * 262144 + (e.charCodeAt(a + 1) & 63) * 4096 + (e.charCodeAt(a + 2) & 63) * 64 + (e.charCodeAt(a + 3) & 63), r -= 65536, s = 55296 + (r >>> 10 & 1023), r = 56320 + (r & 1023)), s !== 0 && (t[i++] = s & 255, t[i++] = s >>> 8, s = 0), t[i++] = r % 256, t[i++] = r >>> 8;
  return t.slice(0, i).toString("ucs2");
}
function rf(e) {
  return Yt(e, "binary").toString("utf8");
}
var oi = "foo bar bazâð£", Ge = Oe && (/* @__PURE__ */ rf(oi) == /* @__PURE__ */ rs(oi) && rf || /* @__PURE__ */ ef(oi) == /* @__PURE__ */ rs(oi) && ef) || rs, It = Oe ? function(e) {
  return Yt(e, "utf8").toString("binary");
} : function(e) {
  for (var t = [], r = 0, a = 0, n = 0; r < e.length; )
    switch (a = e.charCodeAt(r++), !0) {
      case a < 128:
        t.push(String.fromCharCode(a));
        break;
      case a < 2048:
        t.push(String.fromCharCode(192 + (a >> 6))), t.push(String.fromCharCode(128 + (a & 63)));
        break;
      case (a >= 55296 && a < 57344):
        a -= 55296, n = e.charCodeAt(r++) - 56320 + (a << 10), t.push(String.fromCharCode(240 + (n >> 18 & 7))), t.push(String.fromCharCode(144 + (n >> 12 & 63))), t.push(String.fromCharCode(128 + (n >> 6 & 63))), t.push(String.fromCharCode(128 + (n & 63)));
        break;
      default:
        t.push(String.fromCharCode(224 + (a >> 12))), t.push(String.fromCharCode(128 + (a >> 6 & 63))), t.push(String.fromCharCode(128 + (a & 63)));
    }
  return t.join("");
}, Pn = /* @__PURE__ */ function() {
  var e = {};
  return function(r, a) {
    var n = r + "|" + (a || "");
    return e[n] ? e[n] : e[n] = new RegExp("<(?:\\w+:)?" + r + '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' + r + ">", a || "");
  };
}(), Bc = /* @__PURE__ */ function() {
  var e = [
    ["nbsp", " "],
    ["middot", "·"],
    ["quot", '"'],
    ["apos", "'"],
    ["gt", ">"],
    ["lt", "<"],
    ["amp", "&"]
  ].map(function(t) {
    return [new RegExp("&" + t[0] + ";", "ig"), t[1]];
  });
  return function(r) {
    for (var a = r.replace(/^[\t\n\r ]+/, "").replace(/[\t\n\r ]+$/, "").replace(/>\s+/g, ">").replace(/\s+</g, "<").replace(/[\t\n\r ]+/g, " ").replace(/<\s*[bB][rR]\s*\/?>/g, `
`).replace(/<[^>]*>/g, ""), n = 0; n < e.length; ++n) a = a.replace(e[n][0], e[n][1]);
    return a;
  };
}(), xu = /* @__PURE__ */ function() {
  var e = {};
  return function(r) {
    return e[r] !== void 0 ? e[r] : e[r] = new RegExp("<(?:vt:)?" + r + ">([\\s\\S]*?)</(?:vt:)?" + r + ">", "g");
  };
}(), du = /<\/?(?:vt:)?variant>/g, pu = /<(?:vt:)([^>]*)>([\s\S]*)</;
function tf(e, t) {
  var r = Te(e), a = e.match(xu(r.baseType)) || [], n = [];
  if (a.length != r.size) {
    if (t.WTF) throw new Error("unexpected vector length " + a.length + " != " + r.size);
    return n;
  }
  return a.forEach(function(i) {
    var s = i.replace(du, "").match(pu);
    s && n.push({ v: Ge(s[2]), t: s[1] });
  }), n;
}
var Dc = /(^\s|\s$|\n)/;
function Ar(e, t) {
  return "<" + e + (t.match(Dc) ? ' xml:space="preserve"' : "") + ">" + t + "</" + e + ">";
}
function Mn(e) {
  return sr(e).map(function(t) {
    return " " + t + '="' + e[t] + '"';
  }).join("");
}
function oe(e, t, r) {
  return "<" + e + (r != null ? Mn(r) : "") + (t != null ? (t.match(Dc) ? ' xml:space="preserve"' : "") + ">" + t + "</" + e : "/") + ">";
}
function ys(e, t) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (r) {
    if (t) throw r;
  }
  return "";
}
function gu(e, t) {
  switch (typeof e) {
    case "string":
      var r = oe("vt:lpwstr", ze(e));
      return r = r.replace(/&quot;/g, "_x0022_"), r;
    case "number":
      return oe((e | 0) == e ? "vt:i4" : "vt:r8", ze(String(e)));
    case "boolean":
      return oe("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) return oe("vt:filetime", ys(e));
  throw new Error("Unable to serialize " + e);
}
function js(e) {
  if (Oe && /*::typeof Buffer !== "undefined" && d != null && d instanceof Buffer &&*/
  Buffer.isBuffer(e)) return e.toString("utf8");
  if (typeof e == "string") return e;
  if (typeof Uint8Array < "u" && e instanceof Uint8Array) return Ge(ha(Ms(e)));
  throw new Error("Bad input format: expected Buffer or string");
}
var Un = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/mg, vr = {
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
], qr = {
  o: "urn:schemas-microsoft-com:office:office",
  x: "urn:schemas-microsoft-com:office:excel",
  ss: "urn:schemas-microsoft-com:office:spreadsheet",
  dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
  mv: "http://macVmlSchemaUri",
  v: "urn:schemas-microsoft-com:vml",
  html: "http://www.w3.org/TR/REC-html40"
};
function mu(e, t) {
  for (var r = 1 - 2 * (e[t + 7] >>> 7), a = ((e[t + 7] & 127) << 4) + (e[t + 6] >>> 4 & 15), n = e[t + 6] & 15, i = 5; i >= 0; --i) n = n * 256 + e[t + i];
  return a == 2047 ? n == 0 ? r * (1 / 0) : NaN : (a == 0 ? a = -1022 : (a -= 1023, n += Math.pow(2, 52)), r * Math.pow(2, a - 52) * n);
}
function vu(e, t, r) {
  var a = (t < 0 || 1 / t == -1 / 0 ? 1 : 0) << 7, n = 0, i = 0, s = a ? -t : t;
  isFinite(s) ? s == 0 ? n = i = 0 : (n = Math.floor(Math.log(s) / Math.LN2), i = s * Math.pow(2, 52 - n), n <= -1023 && (!isFinite(i) || i < Math.pow(2, 52)) ? n = -1022 : (i -= Math.pow(2, 52), n += 1023)) : (n = 2047, i = isNaN(t) ? 26985 : 0);
  for (var f = 0; f <= 5; ++f, i /= 256) e[r + f] = i & 255;
  e[r + 6] = (n & 15) << 4 | i & 15, e[r + 7] = n >> 4 | a;
}
var af = function(e) {
  for (var t = [], r = 10240, a = 0; a < e[0].length; ++a) if (e[0][a]) for (var n = 0, i = e[0][a].length; n < i; n += r) t.push.apply(t, e[0][a].slice(n, n + r));
  return t;
}, nf = Oe ? function(e) {
  return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(t) {
    return Buffer.isBuffer(t) ? t : Yt(t);
  })) : af(e);
} : af, sf = function(e, t, r) {
  for (var a = [], n = t; n < r; n += 2) a.push(String.fromCharCode(Ht(e, n)));
  return a.join("").replace($r, "");
}, Xs = Oe ? function(e, t, r) {
  return Buffer.isBuffer(e) ? e.toString("utf16le", t, r).replace($r, "") : sf(e, t, r);
} : sf, ff = function(e, t, r) {
  for (var a = [], n = t; n < t + r; ++n) a.push(("0" + e[n].toString(16)).slice(-2));
  return a.join("");
}, Rc = Oe ? function(e, t, r) {
  return Buffer.isBuffer(e) ? e.toString("hex", t, t + r) : ff(e, t, r);
} : ff, cf = function(e, t, r) {
  for (var a = [], n = t; n < r; n++) a.push(String.fromCharCode(za(e, n)));
  return a.join("");
}, Jn = Oe ? function(t, r, a) {
  return Buffer.isBuffer(t) ? t.toString("utf8", r, a) : cf(t, r, a);
} : cf, Lc = function(e, t) {
  var r = Zr(e, t);
  return r > 0 ? Jn(e, t + 4, t + 4 + r - 1) : "";
}, Pc = Lc, Mc = function(e, t) {
  var r = Zr(e, t);
  return r > 0 ? Jn(e, t + 4, t + 4 + r - 1) : "";
}, Uc = Mc, Wc = function(e, t) {
  var r = 2 * Zr(e, t);
  return r > 0 ? Jn(e, t + 4, t + 4 + r - 1) : "";
}, Hc = Wc, Vc = function(t, r) {
  var a = Zr(t, r);
  return a > 0 ? Xs(t, r + 4, r + 4 + a) : "";
}, $c = Vc, zc = function(e, t) {
  var r = Zr(e, t);
  return r > 0 ? Jn(e, t + 4, t + 4 + r) : "";
}, Gc = zc, jc = function(e, t) {
  return mu(e, t);
}, Fi = jc, Ys = function(t) {
  return Array.isArray(t) || typeof Uint8Array < "u" && t instanceof Uint8Array;
};
Oe && (Pc = function(t, r) {
  if (!Buffer.isBuffer(t)) return Lc(t, r);
  var a = t.readUInt32LE(r);
  return a > 0 ? t.toString("utf8", r + 4, r + 4 + a - 1) : "";
}, Uc = function(t, r) {
  if (!Buffer.isBuffer(t)) return Mc(t, r);
  var a = t.readUInt32LE(r);
  return a > 0 ? t.toString("utf8", r + 4, r + 4 + a - 1) : "";
}, Hc = function(t, r) {
  if (!Buffer.isBuffer(t)) return Wc(t, r);
  var a = 2 * t.readUInt32LE(r);
  return t.toString("utf16le", r + 4, r + 4 + a - 1);
}, $c = function(t, r) {
  if (!Buffer.isBuffer(t)) return Vc(t, r);
  var a = t.readUInt32LE(r);
  return t.toString("utf16le", r + 4, r + 4 + a);
}, Gc = function(t, r) {
  if (!Buffer.isBuffer(t)) return zc(t, r);
  var a = t.readUInt32LE(r);
  return t.toString("utf8", r + 4, r + 4 + a);
}, Fi = function(t, r) {
  return Buffer.isBuffer(t) ? t.readDoubleLE(r) : jc(t, r);
}, Ys = function(t) {
  return Buffer.isBuffer(t) || Array.isArray(t) || typeof Uint8Array < "u" && t instanceof Uint8Array;
});
var za = function(e, t) {
  return e[t];
}, Ht = function(e, t) {
  return e[t + 1] * 256 + e[t];
}, wu = function(e, t) {
  var r = e[t + 1] * 256 + e[t];
  return r < 32768 ? r : (65535 - r + 1) * -1;
}, Zr = function(e, t) {
  return e[t + 3] * (1 << 24) + (e[t + 2] << 16) + (e[t + 1] << 8) + e[t];
}, ga = function(e, t) {
  return e[t + 3] << 24 | e[t + 2] << 16 | e[t + 1] << 8 | e[t];
}, _u = function(e, t) {
  return e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
};
function kn(e, t) {
  var r = "", a, n, i = [], s, f, c, o;
  switch (t) {
    case "dbcs":
      if (o = this.l, Oe && Buffer.isBuffer(this)) r = this.slice(this.l, this.l + 2 * e).toString("utf16le");
      else for (c = 0; c < e; ++c)
        r += String.fromCharCode(Ht(this, o)), o += 2;
      e *= 2;
      break;
    case "utf8":
      r = Jn(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2, r = Xs(this, this.l, this.l + e);
      break;
    case "wstr":
      return kn.call(this, e, "dbcs");
    case "lpstr-ansi":
      r = Pc(this, this.l), e = 4 + Zr(this, this.l);
      break;
    case "lpstr-cp":
      r = Uc(this, this.l), e = 4 + Zr(this, this.l);
      break;
    case "lpwstr":
      r = Hc(this, this.l), e = 4 + 2 * Zr(this, this.l);
      break;
    case "lpp4":
      e = 4 + Zr(this, this.l), r = $c(this, this.l), e & 2 && (e += 2);
      break;
    case "8lpp4":
      e = 4 + Zr(this, this.l), r = Gc(this, this.l), e & 3 && (e += 4 - (e & 3));
      break;
    case "cstr":
      for (e = 0, r = ""; (s = za(this, this.l + e++)) !== 0; ) i.push(ci(s));
      r = i.join("");
      break;
    case "_wstr":
      for (e = 0, r = ""; (s = Ht(this, this.l + e)) !== 0; )
        i.push(ci(s)), e += 2;
      e += 2, r = i.join("");
      break;
    case "dbcs-cont":
      for (r = "", o = this.l, c = 0; c < e; ++c) {
        if (this.lens && this.lens.indexOf(o) !== -1)
          return s = za(this, o), this.l = o + 1, f = kn.call(this, e - c, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ci(Ht(this, o))), o += 2;
      }
      r = i.join(""), e *= 2;
      break;
    case "cpstr":
    case "sbcs-cont":
      for (r = "", o = this.l, c = 0; c != e; ++c) {
        if (this.lens && this.lens.indexOf(o) !== -1)
          return s = za(this, o), this.l = o + 1, f = kn.call(this, e - c, s ? "dbcs-cont" : "sbcs-cont"), i.join("") + f;
        i.push(ci(za(this, o))), o += 1;
      }
      r = i.join("");
      break;
    default:
      switch (e) {
        case 1:
          return a = za(this, this.l), this.l++, a;
        case 2:
          return a = (t === "i" ? wu : Ht)(this, this.l), this.l += 2, a;
        case 4:
        case -4:
          return t === "i" || !(this[this.l + 3] & 128) ? (a = (e > 0 ? ga : _u)(this, this.l), this.l += 4, a) : (n = Zr(this, this.l), this.l += 4, n);
        case 8:
        case -8:
          if (t === "f")
            return e == 8 ? n = Fi(this, this.l) : n = Fi([this[this.l + 7], this[this.l + 6], this[this.l + 5], this[this.l + 4], this[this.l + 3], this[this.l + 2], this[this.l + 1], this[this.l + 0]], 0), this.l += 8, n;
          e = 8;
        case 16:
          r = Rc(this, this.l, e);
          break;
      }
  }
  return this.l += e, r;
}
var yu = function(e, t, r) {
  e[r] = t & 255, e[r + 1] = t >>> 8 & 255, e[r + 2] = t >>> 16 & 255, e[r + 3] = t >>> 24 & 255;
}, Eu = function(e, t, r) {
  e[r] = t & 255, e[r + 1] = t >> 8 & 255, e[r + 2] = t >> 16 & 255, e[r + 3] = t >> 24 & 255;
}, Su = function(e, t, r) {
  e[r] = t & 255, e[r + 1] = t >>> 8 & 255;
};
function Tu(e, t, r) {
  var a = 0, n = 0;
  if (r === "dbcs") {
    for (n = 0; n != t.length; ++n) Su(this, t.charCodeAt(n), this.l + 2 * n);
    a = 2 * t.length;
  } else if (r === "sbcs") {
    for (t = t.replace(/[^\x00-\x7F]/g, "_"), n = 0; n != t.length; ++n) this[this.l + n] = t.charCodeAt(n) & 255;
    a = t.length;
  } else if (r === "hex") {
    for (; n < e; ++n)
      this[this.l++] = parseInt(t.slice(2 * n, 2 * n + 2), 16) || 0;
    return this;
  } else if (r === "utf16le") {
    var i = Math.min(this.l + e, this.length);
    for (n = 0; n < Math.min(t.length, e); ++n) {
      var s = t.charCodeAt(n);
      this[this.l++] = s & 255, this[this.l++] = s >> 8;
    }
    for (; this.l < i; ) this[this.l++] = 0;
    return this;
  } else switch (e) {
    case 1:
      a = 1, this[this.l] = t & 255;
      break;
    case 2:
      a = 2, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255;
      break;
    case 3:
      a = 3, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255, t >>>= 8, this[this.l + 2] = t & 255;
      break;
    case 4:
      a = 4, yu(this, t, this.l);
      break;
    case 8:
      if (a = 8, r === "f") {
        vu(this, t, this.l);
        break;
      }
    case 16:
      break;
    case -4:
      a = 4, Eu(this, t, this.l);
      break;
  }
  return this.l += a, this;
}
function Xc(e, t) {
  var r = Rc(this, this.l, e.length >> 1);
  if (r !== e) throw new Error(t + "Expected " + e + " saw " + r);
  this.l += e.length >> 1;
}
function kr(e, t) {
  e.l = t, e.read_shift = /*::(*/
  kn, e.chk = Xc, e.write_shift = Tu;
}
function Lr(e, t) {
  e.l += t;
}
function q(e) {
  var t = ia(e);
  return kr(t, 0), t;
}
function Kt(e, t, r) {
  if (e) {
    var a, n, i;
    kr(e, e.l || 0);
    for (var s = e.length, f = 0, c = 0; e.l < s; ) {
      f = e.read_shift(1), f & 128 && (f = (f & 127) + ((e.read_shift(1) & 127) << 7));
      var o = Gn[f] || Gn[65535];
      for (a = e.read_shift(1), i = a & 127, n = 1; n < 4 && a & 128; ++n) i += ((a = e.read_shift(1)) & 127) << 7 * n;
      c = e.l + i;
      var l = o.f && o.f(e, i, r);
      if (e.l = c, t(l, o, f)) return;
    }
  }
}
function jr() {
  var e = [], t = Oe ? 256 : 2048, r = function(o) {
    var l = q(o);
    return kr(l, 0), l;
  }, a = r(t), n = function() {
    a && (a.length > a.l && (a = a.slice(0, a.l), a.l = a.length), a.length > 0 && e.push(a), a = null);
  }, i = function(o) {
    return a && o < a.length - a.l ? a : (n(), a = r(Math.max(o + 1, t)));
  }, s = function() {
    return n(), Er(e);
  }, f = function(o) {
    n(), a = o, a.l == null && (a.l = a.length), i(t);
  };
  return { next: i, push: f, end: s, _bufs: e };
}
function re(e, t, r, a) {
  var n = +t, i;
  if (!isNaN(n)) {
    a || (a = Gn[n].p || (r || []).length || 0), i = 1 + (n >= 128 ? 1 : 0) + 1, a >= 128 && ++i, a >= 16384 && ++i, a >= 2097152 && ++i;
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
    a > 0 && Ys(r) && e.push(r);
  }
}
function An(e, t, r) {
  var a = qe(e);
  if (t.s ? (a.cRel && (a.c += t.s.c), a.rRel && (a.r += t.s.r)) : (a.cRel && (a.c += t.c), a.rRel && (a.r += t.r)), !r || r.biff < 12) {
    for (; a.c >= 256; ) a.c -= 256;
    for (; a.r >= 65536; ) a.r -= 65536;
  }
  return a;
}
function of(e, t, r) {
  var a = qe(e);
  return a.s = An(a.s, t.s, r), a.e = An(a.e, t.s, r), a;
}
function Fn(e, t) {
  if (e.cRel && e.c < 0)
    for (e = qe(e); e.c < 0; ) e.c += t > 8 ? 16384 : 256;
  if (e.rRel && e.r < 0)
    for (e = qe(e); e.r < 0; ) e.r += t > 8 ? 1048576 : t > 5 ? 65536 : 16384;
  var r = Ee(e);
  return !e.cRel && e.cRel != null && (r = Fu(r)), !e.rRel && e.rRel != null && (r = ku(r)), r;
}
function ts(e, t) {
  return e.s.r == 0 && !e.s.rRel && e.e.r == (t.biff >= 12 ? 1048575 : t.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + tr(e.s.c) + ":" + (e.e.cRel ? "" : "$") + tr(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (t.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + hr(e.s.r) + ":" + (e.e.rRel ? "" : "$") + hr(e.e.r) : Fn(e.s, t.biff) + ":" + Fn(e.e, t.biff);
}
function Ks(e) {
  return parseInt(Au(e), 10) - 1;
}
function hr(e) {
  return "" + (e + 1);
}
function ku(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Au(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function Js(e) {
  for (var t = bu(e), r = 0, a = 0; a !== t.length; ++a) r = 26 * r + t.charCodeAt(a) - 64;
  return r - 1;
}
function tr(e) {
  if (e < 0) throw new Error("invalid column " + e);
  var t = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) t = String.fromCharCode((e - 1) % 26 + 65) + t;
  return t;
}
function Fu(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function bu(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Cu(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function ar(e) {
  for (var t = 0, r = 0, a = 0; a < e.length; ++a) {
    var n = e.charCodeAt(a);
    n >= 48 && n <= 57 ? t = 10 * t + (n - 48) : n >= 65 && n <= 90 && (r = 26 * r + (n - 64));
  }
  return { c: r - 1, r: t - 1 };
}
function Ee(e) {
  for (var t = e.c + 1, r = ""; t; t = (t - 1) / 26 | 0) r = String.fromCharCode((t - 1) % 26 + 65) + r;
  return r + (e.r + 1);
}
function Xr(e) {
  var t = e.indexOf(":");
  return t == -1 ? { s: ar(e), e: ar(e) } : { s: ar(e.slice(0, t)), e: ar(e.slice(t + 1)) };
}
function Fe(e, t) {
  return typeof t > "u" || typeof t == "number" ? Fe(e.s, e.e) : (typeof e != "string" && (e = Ee(e)), typeof t != "string" && (t = Ee(t)), e == t ? e : e + ":" + t);
}
function Ue(e) {
  var t = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } }, r = 0, a = 0, n = 0, i = e.length;
  for (r = 0; a < i && !((n = e.charCodeAt(a) - 64) < 1 || n > 26); ++a)
    r = 26 * r + n;
  for (t.s.c = --r, r = 0; a < i && !((n = e.charCodeAt(a) - 48) < 0 || n > 9); ++a)
    r = 10 * r + n;
  if (t.s.r = --r, a === i || n != 10)
    return t.e.c = t.s.c, t.e.r = t.s.r, t;
  for (++a, r = 0; a != i && !((n = e.charCodeAt(a) - 64) < 1 || n > 26); ++a)
    r = 26 * r + n;
  for (t.e.c = --r, r = 0; a != i && !((n = e.charCodeAt(a) - 48) < 0 || n > 9); ++a)
    r = 10 * r + n;
  return t.e.r = --r, t;
}
function lf(e, t) {
  var r = e.t == "d" && t instanceof Date;
  if (e.z != null) try {
    return e.w = pt(e.z, r ? wr(t) : t);
  } catch {
  }
  try {
    return e.w = pt((e.XF || {}).numFmtId || (r ? 14 : 0), r ? wr(t) : t);
  } catch {
    return "" + t;
  }
}
function jt(e, t, r) {
  return e == null || e.t == null || e.t == "z" ? "" : e.w !== void 0 ? e.w : (e.t == "d" && !e.z && r && r.dateNF && (e.z = r.dateNF), e.t == "e" ? Jt[e.v] || e.v : t == null ? lf(e, e.v) : lf(e, t));
}
function ua(e, t) {
  var r = t && t.sheet ? t.sheet : "Sheet1", a = {};
  return a[r] = e, { SheetNames: [r], Sheets: a };
}
function Yc(e, t, r) {
  var a = r || {}, n = e ? Array.isArray(e) : a.dense, i = e || (n ? [] : {}), s = 0, f = 0;
  if (i && a.origin != null) {
    if (typeof a.origin == "number") s = a.origin;
    else {
      var c = typeof a.origin == "string" ? ar(a.origin) : a.origin;
      s = c.r, f = c.c;
    }
    i["!ref"] || (i["!ref"] = "A1:A1");
  }
  var o = { s: { c: 1e7, r: 1e7 }, e: { c: 0, r: 0 } };
  if (i["!ref"]) {
    var l = Ue(i["!ref"]);
    o.s.c = l.s.c, o.s.r = l.s.r, o.e.c = Math.max(o.e.c, l.e.c), o.e.r = Math.max(o.e.r, l.e.r), s == -1 && (o.e.r = s = l.e.r + 1);
  }
  for (var h = 0; h != t.length; ++h)
    if (t[h]) {
      if (!Array.isArray(t[h])) throw new Error("aoa_to_sheet expects an array of arrays");
      for (var u = 0; u != t[h].length; ++u)
        if (!(typeof t[h][u] > "u")) {
          var x = { v: t[h][u] }, p = s + h, d = f + u;
          if (o.s.r > p && (o.s.r = p), o.s.c > d && (o.s.c = d), o.e.r < p && (o.e.r = p), o.e.c < d && (o.e.c = d), t[h][u] && typeof t[h][u] == "object" && !Array.isArray(t[h][u]) && !(t[h][u] instanceof Date)) x = t[h][u];
          else if (Array.isArray(x.v) && (x.f = t[h][u][1], x.v = x.v[0]), x.v === null)
            if (x.f) x.t = "n";
            else if (a.nullError)
              x.t = "e", x.v = 0;
            else if (a.sheetStubs) x.t = "z";
            else continue;
          else typeof x.v == "number" ? x.t = "n" : typeof x.v == "boolean" ? x.t = "b" : x.v instanceof Date ? (x.z = a.dateNF || ye[14], a.cellDates ? (x.t = "d", x.w = pt(x.z, wr(x.v))) : (x.t = "n", x.v = wr(x.v), x.w = pt(x.z, x.v))) : x.t = "s";
          if (n)
            i[p] || (i[p] = []), i[p][d] && i[p][d].z && (x.z = i[p][d].z), i[p][d] = x;
          else {
            var g = Ee({ c: d, r: p });
            i[g] && i[g].z && (x.z = i[g].z), i[g] = x;
          }
        }
    }
  return o.s.c < 1e7 && (i["!ref"] = Fe(o)), i;
}
function sn(e, t) {
  return Yc(null, e, t);
}
function Ou(e) {
  return e.read_shift(4, "i");
}
function Tt(e, t) {
  return t || (t = q(4)), t.write_shift(4, e), t;
}
function Rr(e) {
  var t = e.read_shift(4);
  return t === 0 ? "" : e.read_shift(t, "dbcs");
}
function Sr(e, t) {
  var r = !1;
  return t == null && (r = !0, t = q(4 + 2 * e.length)), t.write_shift(4, e.length), e.length > 0 && t.write_shift(0, e, "dbcs"), r ? t.slice(0, t.l) : t;
}
function Iu(e) {
  return { ich: e.read_shift(2), ifnt: e.read_shift(2) };
}
function Nu(e, t) {
  return t || (t = q(4)), t.write_shift(2, 0), t.write_shift(2, 0), t;
}
function qs(e, t) {
  var r = e.l, a = e.read_shift(1), n = Rr(e), i = [], s = { t: n, h: n };
  if (a & 1) {
    for (var f = e.read_shift(4), c = 0; c != f; ++c) i.push(Iu(e));
    s.r = i;
  } else s.r = [{ ich: 0, ifnt: 0 }];
  return e.l = r + t, s;
}
function Bu(e, t) {
  var r = !1;
  return t == null && (r = !0, t = q(15 + 4 * e.t.length)), t.write_shift(1, 0), Sr(e.t, t), r ? t.slice(0, t.l) : t;
}
var Du = qs;
function Ru(e, t) {
  var r = !1;
  return t == null && (r = !0, t = q(23 + 4 * e.t.length)), t.write_shift(1, 1), Sr(e.t, t), t.write_shift(4, 1), Nu({}, t), r ? t.slice(0, t.l) : t;
}
function gt(e) {
  var t = e.read_shift(4), r = e.read_shift(2);
  return r += e.read_shift(1) << 16, e.l++, { c: t, iStyleRef: r };
}
function Na(e, t) {
  return t == null && (t = q(8)), t.write_shift(-4, e.c), t.write_shift(3, e.iStyleRef || e.s), t.write_shift(1, 0), t;
}
function Ba(e) {
  var t = e.read_shift(2);
  return t += e.read_shift(1) << 16, e.l++, { c: -1, iStyleRef: t };
}
function Da(e, t) {
  return t == null && (t = q(4)), t.write_shift(3, e.iStyleRef || e.s), t.write_shift(1, 0), t;
}
var Lu = Rr, Kc = Sr;
function Zs(e) {
  var t = e.read_shift(4);
  return t === 0 || t === 4294967295 ? "" : e.read_shift(t, "dbcs");
}
function bi(e, t) {
  var r = !1;
  return t == null && (r = !0, t = q(127)), t.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && t.write_shift(0, e, "dbcs"), r ? t.slice(0, t.l) : t;
}
var Pu = Rr, Es = Zs, Qs = bi;
function e0(e) {
  var t = e.slice(e.l, e.l + 4), r = t[0] & 1, a = t[0] & 2;
  e.l += 4;
  var n = a === 0 ? Fi([0, 0, 0, 0, t[0] & 252, t[1], t[2], t[3]], 0) : ga(t, 0) >> 2;
  return r ? n / 100 : n;
}
function Jc(e, t) {
  t == null && (t = q(4));
  var r = 0, a = 0, n = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? a = 1 : n == (n | 0) && n >= -536870912 && n < 1 << 29 && (a = 1, r = 1), a) t.write_shift(-4, ((r ? n : e) << 2) + (r + 2));
  else throw new Error("unsupported RkNumber " + e);
}
function qc(e) {
  var t = { s: {}, e: {} };
  return t.s.r = e.read_shift(4), t.e.r = e.read_shift(4), t.s.c = e.read_shift(4), t.e.c = e.read_shift(4), t;
}
function Mu(e, t) {
  return t || (t = q(16)), t.write_shift(4, e.s.r), t.write_shift(4, e.e.r), t.write_shift(4, e.s.c), t.write_shift(4, e.e.c), t;
}
var Ra = qc, fn = Mu;
function Dr(e) {
  if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
  return e.read_shift(8, "f");
}
function Aa(e, t) {
  return (t || q(8)).write_shift(8, e, "f");
}
function Uu(e) {
  var t = {}, r = e.read_shift(1), a = r >>> 1, n = e.read_shift(1), i = e.read_shift(2, "i"), s = e.read_shift(1), f = e.read_shift(1), c = e.read_shift(1);
  switch (e.l++, a) {
    case 0:
      t.auto = 1;
      break;
    case 1:
      t.index = n;
      var o = _a[n];
      o && (t.rgb = Hn(o));
      break;
    case 2:
      t.rgb = Hn([s, f, c]);
      break;
    case 3:
      t.theme = n;
      break;
  }
  return i != 0 && (t.tint = i > 0 ? i / 32767 : i / 32768), t;
}
function Ci(e, t) {
  if (t || (t = q(8)), !e || e.auto)
    return t.write_shift(4, 0), t.write_shift(4, 0), t;
  e.index != null ? (t.write_shift(1, 2), t.write_shift(1, e.index)) : e.theme != null ? (t.write_shift(1, 6), t.write_shift(1, e.theme)) : (t.write_shift(1, 5), t.write_shift(1, 0));
  var r = e.tint || 0;
  if (r > 0 ? r *= 32767 : r < 0 && (r *= 32768), t.write_shift(2, r), !e.rgb || e.theme != null)
    t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
  else {
    var a = e.rgb || "FFFFFF";
    typeof a == "number" && (a = ("000000" + a.toString(16)).slice(-6)), t.write_shift(1, parseInt(a.slice(0, 2), 16)), t.write_shift(1, parseInt(a.slice(2, 4), 16)), t.write_shift(1, parseInt(a.slice(4, 6), 16)), t.write_shift(1, 255);
  }
  return t;
}
function Wu(e) {
  var t = e.read_shift(1);
  e.l++;
  var r = {
    fBold: t & 1,
    fItalic: t & 2,
    fUnderline: t & 4,
    fStrikeout: t & 8,
    fOutline: t & 16,
    fShadow: t & 32,
    fCondense: t & 64,
    fExtend: t & 128
  };
  return r;
}
function Hu(e, t) {
  t || (t = q(2));
  var r = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
  return t.write_shift(1, r), t.write_shift(1, 0), t;
}
function Zc(e, t) {
  var r = { 2: "BITMAP", 3: "METAFILEPICT", 8: "DIB", 14: "ENHMETAFILE" }, a = e.read_shift(4);
  switch (a) {
    case 0:
      return "";
    case 4294967295:
    case 4294967294:
      return r[e.read_shift(4)] || "";
  }
  if (a > 400) throw new Error("Unsupported Clipboard: " + a.toString(16));
  return e.l -= 4, e.read_shift(0, t == 1 ? "lpstr" : "lpwstr");
}
function Vu(e) {
  return Zc(e, 1);
}
function $u(e) {
  return Zc(e, 2);
}
var r0 = 2, Gr = 3, li = 11, hf = 12, Oi = 19, hi = 64, zu = 65, Gu = 71, ju = 4108, Xu = 4126, yr = 80, Qc = 81, Yu = [yr, Qc], Ss = {
  /*::[*/
  1: { n: "CodePage", t: r0 },
  /*::[*/
  2: { n: "Category", t: yr },
  /*::[*/
  3: { n: "PresentationFormat", t: yr },
  /*::[*/
  4: { n: "ByteCount", t: Gr },
  /*::[*/
  5: { n: "LineCount", t: Gr },
  /*::[*/
  6: { n: "ParagraphCount", t: Gr },
  /*::[*/
  7: { n: "SlideCount", t: Gr },
  /*::[*/
  8: { n: "NoteCount", t: Gr },
  /*::[*/
  9: { n: "HiddenCount", t: Gr },
  /*::[*/
  10: { n: "MultimediaClipCount", t: Gr },
  /*::[*/
  11: { n: "ScaleCrop", t: li },
  /*::[*/
  12: {
    n: "HeadingPairs",
    t: ju
    /* VT_VECTOR | VT_VARIANT */
  },
  /*::[*/
  13: {
    n: "TitlesOfParts",
    t: Xu
    /* VT_VECTOR | VT_LPSTR */
  },
  /*::[*/
  14: { n: "Manager", t: yr },
  /*::[*/
  15: { n: "Company", t: yr },
  /*::[*/
  16: { n: "LinksUpToDate", t: li },
  /*::[*/
  17: { n: "CharacterCount", t: Gr },
  /*::[*/
  19: { n: "SharedDoc", t: li },
  /*::[*/
  22: { n: "HyperlinksChanged", t: li },
  /*::[*/
  23: { n: "AppVersion", t: Gr, p: "version" },
  /*::[*/
  24: { n: "DigSig", t: zu },
  /*::[*/
  26: { n: "ContentType", t: yr },
  /*::[*/
  27: { n: "ContentStatus", t: yr },
  /*::[*/
  28: { n: "Language", t: yr },
  /*::[*/
  29: { n: "Version", t: yr },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Oi },
  /*::[*/
  2147483651: { n: "Behavior", t: Oi },
  /*::[*/
  1919054434: {}
}, Ts = {
  /*::[*/
  1: { n: "CodePage", t: r0 },
  /*::[*/
  2: { n: "Title", t: yr },
  /*::[*/
  3: { n: "Subject", t: yr },
  /*::[*/
  4: { n: "Author", t: yr },
  /*::[*/
  5: { n: "Keywords", t: yr },
  /*::[*/
  6: { n: "Comments", t: yr },
  /*::[*/
  7: { n: "Template", t: yr },
  /*::[*/
  8: { n: "LastAuthor", t: yr },
  /*::[*/
  9: { n: "RevNumber", t: yr },
  /*::[*/
  10: { n: "EditTime", t: hi },
  /*::[*/
  11: { n: "LastPrinted", t: hi },
  /*::[*/
  12: { n: "CreatedDate", t: hi },
  /*::[*/
  13: { n: "ModifiedDate", t: hi },
  /*::[*/
  14: { n: "PageCount", t: Gr },
  /*::[*/
  15: { n: "WordCount", t: Gr },
  /*::[*/
  16: { n: "CharCount", t: Gr },
  /*::[*/
  17: { n: "Thumbnail", t: Gu },
  /*::[*/
  18: { n: "Application", t: yr },
  /*::[*/
  19: { n: "DocSecurity", t: Gr },
  /*::[*/
  255: {},
  /* [MS-OLEPS] 2.18 */
  /*::[*/
  2147483648: { n: "Locale", t: Oi },
  /*::[*/
  2147483651: { n: "Behavior", t: Oi },
  /*::[*/
  1919054434: {}
}, uf = {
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
}, Ku = [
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
function Ju(e) {
  return e.map(function(t) {
    return [t >> 16 & 255, t >> 8 & 255, t & 255];
  });
}
var qu = /* @__PURE__ */ Ju([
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
]), _a = /* @__PURE__ */ qe(qu), Jt = {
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
}, eo = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255
}, ks = {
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
}, ui = {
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
function t0() {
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
function Zu(e) {
  var t = t0();
  if (!e || !e.match) return t;
  var r = {};
  if ((e.match(Pr) || []).forEach(function(a) {
    var n = Te(a);
    switch (n[0].replace(cu, "<")) {
      case "<?xml":
        break;
      case "<Types":
        t.xmlns = n["xmlns" + (n[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        r[n.Extension] = n.ContentType;
        break;
      case "<Override":
        t[ks[n.ContentType]] !== void 0 && t[ks[n.ContentType]].push(n.PartName);
        break;
    }
  }), t.xmlns !== vr.CT) throw new Error("Unknown Namespace: " + t.xmlns);
  return t.calcchain = t.calcchains.length > 0 ? t.calcchains[0] : "", t.sst = t.strs.length > 0 ? t.strs[0] : "", t.style = t.styles.length > 0 ? t.styles[0] : "", t.defaults = r, delete t.calcchains, t;
}
function ro(e, t) {
  var r = Zh(ks), a = [], n;
  a[a.length] = ur, a[a.length] = oe("Types", null, {
    xmlns: vr.CT,
    "xmlns:xsd": vr.xsd,
    "xmlns:xsi": vr.xsi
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
    return oe("Default", null, { Extension: c[0], ContentType: c[1] });
  }));
  var i = function(c) {
    e[c] && e[c].length > 0 && (n = e[c][0], a[a.length] = oe("Override", null, {
      PartName: (n[0] == "/" ? "" : "/") + n,
      ContentType: ui[c][t.bookType] || ui[c].xlsx
    }));
  }, s = function(c) {
    (e[c] || []).forEach(function(o) {
      a[a.length] = oe("Override", null, {
        PartName: (o[0] == "/" ? "" : "/") + o,
        ContentType: ui[c][t.bookType] || ui[c].xlsx
      });
    });
  }, f = function(c) {
    (e[c] || []).forEach(function(o) {
      a[a.length] = oe("Override", null, {
        PartName: (o[0] == "/" ? "" : "/") + o,
        ContentType: r[c][0]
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
function Wn(e) {
  var t = e.lastIndexOf("/");
  return e.slice(0, t + 1) + "_rels/" + e.slice(t + 1) + ".rels";
}
function bn(e, t) {
  var r = { "!id": {} };
  if (!e) return r;
  t.charAt(0) !== "/" && (t = "/" + t);
  var a = {};
  return (e.match(Pr) || []).forEach(function(n) {
    var i = Te(n);
    if (i[0] === "<Relationship") {
      var s = {};
      s.Type = i.Type, s.Target = i.Target, s.Id = i.Id, i.TargetMode && (s.TargetMode = i.TargetMode);
      var f = i.TargetMode === "External" ? i.Target : Sn(i.Target, t);
      r[f] = s, a[i.Id] = s;
    }
  }), r["!id"] = a, r;
}
function Ka(e) {
  var t = [ur, oe("Relationships", null, {
    //'xmlns:ns0': XMLNS.RELS,
    xmlns: vr.RELS
  })];
  return sr(e["!id"]).forEach(function(r) {
    t[t.length] = oe("Relationship", null, e["!id"][r]);
  }), t.length > 2 && (t[t.length] = "</Relationships>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function $e(e, t, r, a, n, i) {
  if (n || (n = {}), e["!id"] || (e["!id"] = {}), e["!idx"] || (e["!idx"] = 1), t < 0) for (t = e["!idx"]; e["!id"]["rId" + t]; ++t)
    ;
  if (e["!idx"] = t + 1, n.Id = "rId" + t, n.Type = a, n.Target = r, [Be.HLINK, Be.XPATH, Be.XMISS].indexOf(n.Type) > -1 && (n.TargetMode = "External"), e["!id"][n.Id]) throw new Error("Cannot rewrite rId " + t);
  return e["!id"][n.Id] = n, e[("/" + n.Target).replace("//", "/")] = n, t;
}
var Qu = "application/vnd.oasis.opendocument.spreadsheet";
function e1(e, t) {
  for (var r = js(e), a, n; a = Un.exec(r); ) switch (a[3]) {
    case "manifest":
      break;
    case "file-entry":
      if (n = Te(a[0], !1), n.path == "/" && n.type !== Qu) throw new Error("This OpenDocument is not a spreadsheet");
      break;
    case "encryption-data":
    case "algorithm":
    case "start-key-generation":
    case "key-derivation":
      throw new Error("Unsupported ODS Encryption");
    default:
      if (t && t.WTF) throw a;
  }
}
function r1(e) {
  var t = [ur];
  t.push(`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
`), t.push(`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
`);
  for (var r = 0; r < e.length; ++r) t.push('  <manifest:file-entry manifest:full-path="' + e[r][0] + '" manifest:media-type="' + e[r][1] + `"/>
`);
  return t.push("</manifest:manifest>"), t.join("");
}
function xf(e, t, r) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' + (r || "odf") + "#" + t + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function t1(e, t) {
  return [
    '  <rdf:Description rdf:about="' + e + `">
`,
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' + t + `"/>
`,
    `  </rdf:Description>
`
  ].join("");
}
function a1(e) {
  var t = [ur];
  t.push(`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
`);
  for (var r = 0; r != e.length; ++r)
    t.push(xf(e[r][0], e[r][1])), t.push(t1("", e[r][0]));
  return t.push(xf("", "Document", "pkg")), t.push("</rdf:RDF>"), t.join("");
}
function to() {
  return '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' + Ei.version + "</meta:generator></office:meta></office:document-meta>";
}
var dt = [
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
], n1 = /* @__PURE__ */ function() {
  for (var e = new Array(dt.length), t = 0; t < dt.length; ++t) {
    var r = dt[t], a = "(?:" + r[0].slice(0, r[0].indexOf(":")) + ":)" + r[0].slice(r[0].indexOf(":") + 1);
    e[t] = new RegExp("<" + a + "[^>]*>([\\s\\S]*?)</" + a + ">");
  }
  return e;
}();
function ao(e) {
  var t = {};
  e = Ge(e);
  for (var r = 0; r < dt.length; ++r) {
    var a = dt[r], n = e.match(n1[r]);
    n != null && n.length > 0 && (t[a[1]] = Me(n[1])), a[2] === "date" && t[a[1]] && (t[a[1]] = Je(t[a[1]]));
  }
  return t;
}
function as(e, t, r, a, n) {
  n[e] != null || t == null || t === "" || (n[e] = t, t = ze(t), a[a.length] = r ? oe(e, t, r) : Ar(e, t));
}
function no(e, t) {
  var r = t || {}, a = [ur, oe("cp:coreProperties", null, {
    //'xmlns': XMLNS.CORE_PROPS,
    "xmlns:cp": vr.CORE_PROPS,
    "xmlns:dc": vr.dc,
    "xmlns:dcterms": vr.dcterms,
    "xmlns:dcmitype": vr.dcmitype,
    "xmlns:xsi": vr.xsi
  })], n = {};
  if (!e && !r.Props) return a.join("");
  e && (e.CreatedDate != null && as("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : ys(e.CreatedDate, r.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n), e.ModifiedDate != null && as("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : ys(e.ModifiedDate, r.WTF), { "xsi:type": "dcterms:W3CDTF" }, a, n));
  for (var i = 0; i != dt.length; ++i) {
    var s = dt[i], f = r.Props && r.Props[s[1]] != null ? r.Props[s[1]] : e ? e[s[1]] : null;
    f === !0 ? f = "1" : f === !1 ? f = "0" : typeof f == "number" && (f = String(f)), f != null && as(s[0], f, null, a, n);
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
], io = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames"
];
function so(e, t, r, a) {
  var n = [];
  if (typeof e == "string") n = tf(e, a);
  else for (var i = 0; i < e.length; ++i) n = n.concat(e[i].map(function(l) {
    return { v: l };
  }));
  var s = typeof t == "string" ? tf(t, a).map(function(l) {
    return l.v;
  }) : t, f = 0, c = 0;
  if (s.length > 0) for (var o = 0; o !== n.length; o += 2) {
    switch (c = +n[o + 1].v, n[o].v) {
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
        r.Worksheets = c, r.SheetNames = s.slice(f, f + c);
        break;
      case "Named Ranges":
      case "Rangos con nombre":
      case "名前付き一覧":
      case "Benannte Bereiche":
      case "Navngivne områder":
        r.NamedRanges = c, r.DefinedNames = s.slice(f, f + c);
        break;
      case "Charts":
      case "Diagramme":
        r.Chartsheets = c, r.ChartNames = s.slice(f, f + c);
        break;
    }
    f += c;
  }
}
function i1(e, t, r) {
  var a = {};
  return t || (t = {}), e = Ge(e), ya.forEach(function(n) {
    var i = (e.match(Pn(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        i && (t[n[1]] = Me(i));
        break;
      case "bool":
        t[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"));
        s && s.length > 0 && (a[n[1]] = s[1]);
        break;
    }
  }), a.HeadingPairs && a.TitlesOfParts && so(a.HeadingPairs, a.TitlesOfParts, t, r), t;
}
function fo(e) {
  var t = [], r = oe;
  return e || (e = {}), e.Application = "SheetJS", t[t.length] = ur, t[t.length] = oe("Properties", null, {
    xmlns: vr.EXT_PROPS,
    "xmlns:vt": vr.vt
  }), ya.forEach(function(a) {
    if (e[a[1]] !== void 0) {
      var n;
      switch (a[2]) {
        case "string":
          n = ze(String(e[a[1]]));
          break;
        case "bool":
          n = e[a[1]] ? "true" : "false";
          break;
      }
      n !== void 0 && (t[t.length] = r(a[0], n));
    }
  }), t[t.length] = r("HeadingPairs", r("vt:vector", r("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + r("vt:variant", r("vt:i4", String(e.Worksheets))), { size: 2, baseType: "variant" })), t[t.length] = r("TitlesOfParts", r("vt:vector", e.SheetNames.map(function(a) {
    return "<vt:lpstr>" + ze(a) + "</vt:lpstr>";
  }).join(""), { size: e.Worksheets, baseType: "lpstr" })), t.length > 2 && (t[t.length] = "</Properties>", t[1] = t[1].replace("/>", ">")), t.join("");
}
var s1 = /<[^>]+>[^<]*/g;
function f1(e, t) {
  var r = {}, a = "", n = e.match(s1);
  if (n) for (var i = 0; i != n.length; ++i) {
    var s = n[i], f = Te(s);
    switch (f[0]) {
      case "<?xml":
        break;
      case "<Properties":
        break;
      case "<property":
        a = Me(f.name);
        break;
      case "</property>":
        a = null;
        break;
      default:
        if (s.indexOf("<vt:") === 0) {
          var c = s.split(">"), o = c[0].slice(4), l = c[1];
          switch (o) {
            case "lpstr":
            case "bstr":
            case "lpwstr":
              r[a] = Me(l);
              break;
            case "bool":
              r[a] = Ke(l);
              break;
            case "i1":
            case "i2":
            case "i4":
            case "i8":
            case "int":
            case "uint":
              r[a] = parseInt(l, 10);
              break;
            case "r4":
            case "r8":
            case "decimal":
              r[a] = parseFloat(l);
              break;
            case "filetime":
            case "date":
              r[a] = Je(l);
              break;
            case "cy":
            case "error":
              r[a] = Me(l);
              break;
            default:
              if (o.slice(-1) == "/") break;
              t.WTF && typeof console < "u" && console.warn("Unexpected", s, o, c);
          }
        } else if (s.slice(0, 2) !== "</") {
          if (t.WTF) throw new Error(s);
        }
    }
  }
  return r;
}
function co(e) {
  var t = [ur, oe("Properties", null, {
    xmlns: vr.CUST_PROPS,
    "xmlns:vt": vr.vt
  })];
  if (!e) return t.join("");
  var r = 1;
  return sr(e).forEach(function(n) {
    ++r, t[t.length] = oe("property", gu(e[n]), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: r,
      name: ze(n)
    });
  }), t.length > 2 && (t[t.length] = "</Properties>", t[1] = t[1].replace("/>", ">")), t.join("");
}
var As = {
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
}, ns;
function c1(e, t, r) {
  ns || (ns = Wi(As)), t = ns[t] || t, e[t] = r;
}
function o1(e, t) {
  var r = [];
  return sr(As).map(function(a) {
    for (var n = 0; n < dt.length; ++n) if (dt[n][1] == a) return dt[n];
    for (n = 0; n < ya.length; ++n) if (ya[n][1] == a) return ya[n];
    throw a;
  }).forEach(function(a) {
    if (e[a[1]] != null) {
      var n = t && t.Props && t.Props[a[1]] != null ? t.Props[a[1]] : e[a[1]];
      switch (a[2]) {
        case "date":
          n = new Date(n).toISOString().replace(/\.\d*Z/, "Z");
          break;
      }
      typeof n == "number" ? n = String(n) : n === !0 || n === !1 ? n = n ? "1" : "0" : n instanceof Date && (n = new Date(n).toISOString().replace(/\.\d*Z/, "")), r.push(Ar(As[a[1]] || a[1], n));
    }
  }), oe("DocumentProperties", r.join(""), { xmlns: qr.o });
}
function l1(e, t) {
  var r = ["Worksheets", "SheetNames"], a = "CustomDocumentProperties", n = [];
  return e && sr(e).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      for (var s = 0; s < dt.length; ++s) if (i == dt[s][1]) return;
      for (s = 0; s < ya.length; ++s) if (i == ya[s][1]) return;
      for (s = 0; s < r.length; ++s) if (i == r[s]) return;
      var f = e[i], c = "string";
      typeof f == "number" ? (c = "float", f = String(f)) : f === !0 || f === !1 ? (c = "boolean", f = f ? "1" : "0") : f = String(f), n.push(oe(Z0(i), f, { "dt:dt": c }));
    }
  }), t && sr(t).forEach(function(i) {
    if (Object.prototype.hasOwnProperty.call(t, i) && !(e && Object.prototype.hasOwnProperty.call(e, i))) {
      var s = t[i], f = "string";
      typeof s == "number" ? (f = "float", s = String(s)) : s === !0 || s === !1 ? (f = "boolean", s = s ? "1" : "0") : s instanceof Date ? (f = "dateTime.tz", s = s.toISOString()) : s = String(s), n.push(oe(Z0(i), s, { "dt:dt": f }));
    }
  }), "<" + a + ' xmlns="' + qr.o + '">' + n.join("") + "</" + a + ">";
}
function a0(e) {
  var t = e.read_shift(4), r = e.read_shift(4);
  return new Date((r / 1e7 * Math.pow(2, 32) + t / 1e7 - 11644473600) * 1e3).toISOString().replace(/\.000/, "");
}
function h1(e) {
  var t = typeof e == "string" ? new Date(Date.parse(e)) : e, r = t.getTime() / 1e3 + 11644473600, a = r % Math.pow(2, 32), n = (r - a) / Math.pow(2, 32);
  a *= 1e7, n *= 1e7;
  var i = a / Math.pow(2, 32) | 0;
  i > 0 && (a = a % Math.pow(2, 32), n += i);
  var s = q(8);
  return s.write_shift(4, a), s.write_shift(4, n), s;
}
function oo(e, t, r) {
  var a = e.l, n = e.read_shift(0, "lpstr-cp");
  if (r) for (; e.l - a & 3; ) ++e.l;
  return n;
}
function lo(e, t, r) {
  var a = e.read_shift(0, "lpwstr");
  return a;
}
function ho(e, t, r) {
  return t === 31 ? lo(e) : oo(e, t, r);
}
function Fs(e, t, r) {
  return ho(e, t, r === !1 ? 0 : 4);
}
function u1(e, t) {
  if (!t) throw new Error("VtUnalignedString must have positive length");
  return ho(e, t, 0);
}
function x1(e) {
  for (var t = e.read_shift(4), r = [], a = 0; a != t; ++a) {
    var n = e.l;
    r[a] = e.read_shift(0, "lpwstr").replace($r, ""), e.l - n & 2 && (e.l += 2);
  }
  return r;
}
function d1(e) {
  for (var t = e.read_shift(4), r = [], a = 0; a != t; ++a) r[a] = e.read_shift(0, "lpstr-cp").replace($r, "");
  return r;
}
function p1(e) {
  var t = e.l, r = Ii(e, Qc);
  e[e.l] == 0 && e[e.l + 1] == 0 && e.l - t & 2 && (e.l += 2);
  var a = Ii(e, Gr);
  return [r, a];
}
function g1(e) {
  for (var t = e.read_shift(4), r = [], a = 0; a < t / 2; ++a) r.push(p1(e));
  return r;
}
function df(e, t) {
  for (var r = e.read_shift(4), a = {}, n = 0; n != r; ++n) {
    var i = e.read_shift(4), s = e.read_shift(4);
    a[i] = e.read_shift(s, t === 1200 ? "utf16le" : "utf8").replace($r, "").replace(En, "!"), t === 1200 && s % 2 && (e.l += 2);
  }
  return e.l & 3 && (e.l = e.l >> 3 << 2), a;
}
function uo(e) {
  var t = e.read_shift(4), r = e.slice(e.l, e.l + t);
  return e.l += t, (t & 3) > 0 && (e.l += 4 - (t & 3) & 3), r;
}
function m1(e) {
  var t = {};
  return t.Size = e.read_shift(4), e.l += t.Size + 3 - (t.Size - 1) % 4, t;
}
function Ii(e, t, r) {
  var a = e.read_shift(2), n, i = r || {};
  if (e.l += 2, t !== hf && a !== t && Yu.indexOf(t) === -1 && !((t & 65534) == 4126 && (a & 65534) == 4126))
    throw new Error("Expected type " + t + " saw " + a);
  switch (t === hf ? a : t) {
    case 2:
      return n = e.read_shift(2, "i"), i.raw || (e.l += 2), n;
    case 3:
      return n = e.read_shift(4, "i"), n;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      return n = e.read_shift(4), n;
    case 30:
      return oo(e, a, 4).replace($r, "");
    case 31:
      return lo(e);
    case 64:
      return a0(e);
    case 65:
      return uo(e);
    case 71:
      return m1(e);
    case 80:
      return Fs(e, a, !i.raw).replace($r, "");
    case 81:
      return u1(
        e,
        a
        /*, 4*/
      ).replace($r, "");
    case 4108:
      return g1(e);
    case 4126:
    case 4127:
      return a == 4127 ? x1(e) : d1(e);
    default:
      throw new Error("TypedPropertyValue unrecognized type " + t + " " + a);
  }
}
function pf(e, t) {
  var r = q(4), a = q(4);
  switch (r.write_shift(4, e == 80 ? 31 : e), e) {
    case 3:
      a.write_shift(-4, t);
      break;
    case 5:
      a = q(8), a.write_shift(8, t, "f");
      break;
    case 11:
      a.write_shift(4, t ? 1 : 0);
      break;
    case 64:
      a = h1(t);
      break;
    case 31:
    case 80:
      for (a = q(4 + 2 * (t.length + 1) + (t.length % 2 ? 0 : 2)), a.write_shift(4, t.length + 1), a.write_shift(0, t, "dbcs"); a.l != a.length; ) a.write_shift(1, 0);
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + t);
  }
  return Er([r, a]);
}
function gf(e, t) {
  var r = e.l, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0, f = 0, c = -1, o = {};
  for (s = 0; s != n; ++s) {
    var l = e.read_shift(4), h = e.read_shift(4);
    i[s] = [l, h + r];
  }
  i.sort(function(E, v) {
    return E[1] - v[1];
  });
  var u = {};
  for (s = 0; s != n; ++s) {
    if (e.l !== i[s][1]) {
      var x = !0;
      if (s > 0 && t) switch (t[i[s - 1][0]].t) {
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
      if ((!t || s == 0) && e.l <= i[s][1] && (x = !1, e.l = i[s][1]), x) throw new Error("Read Error: Expected address " + i[s][1] + " at " + e.l + " :" + s);
    }
    if (t) {
      var p = t[i[s][0]];
      if (u[p.n] = Ii(e, p.t, { raw: !0 }), p.p === "version" && (u[p.n] = String(u[p.n] >> 16) + "." + ("0000" + String(u[p.n] & 65535)).slice(-4)), p.n == "CodePage") switch (u[p.n]) {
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
          _t(f = u[p.n] >>> 0 & 65535);
          break;
        default:
          throw new Error("Unsupported CodePage: " + u[p.n]);
      }
    } else if (i[s][0] === 1) {
      if (f = u.CodePage = Ii(e, r0), _t(f), c !== -1) {
        var d = e.l;
        e.l = i[c][1], o = df(e, f), e.l = d;
      }
    } else if (i[s][0] === 0) {
      if (f === 0) {
        c = s, e.l = i[s + 1][1];
        continue;
      }
      o = df(e, f);
    } else {
      var g = o[i[s][0]], w;
      switch (e[e.l]) {
        case 65:
          e.l += 4, w = uo(e);
          break;
        case 30:
          e.l += 4, w = Fs(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4, w = Fs(e, e[e.l - 4]).replace(/\u0000+$/, "");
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
          e.l += 4, w = or(e, 4);
          break;
        case 64:
          e.l += 4, w = Je(a0(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      u[g] = w;
    }
  }
  return e.l = r + a, u;
}
var xo = ["CodePage", "Thumbnail", "_PID_LINKBASE", "_PID_HLINKS", "SystemIdentifier", "FMTID"];
function v1(e) {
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
function mf(e, t, r) {
  var a = q(8), n = [], i = [], s = 8, f = 0, c = q(8), o = q(8);
  if (c.write_shift(4, 2), c.write_shift(4, 1200), o.write_shift(4, 1), i.push(c), n.push(o), s += 8 + c.length, !t) {
    o = q(8), o.write_shift(4, 0), n.unshift(o);
    var l = [q(4)];
    for (l[0].write_shift(4, e.length), f = 0; f < e.length; ++f) {
      var h = e[f][0];
      for (c = q(8 + 2 * (h.length + 1) + (h.length % 2 ? 0 : 2)), c.write_shift(4, f + 2), c.write_shift(4, h.length + 1), c.write_shift(0, h, "dbcs"); c.l != c.length; ) c.write_shift(1, 0);
      l.push(c);
    }
    c = Er(l), i.unshift(c), s += 8 + c.length;
  }
  for (f = 0; f < e.length; ++f)
    if (!(t && !t[e[f][0]]) && !(xo.indexOf(e[f][0]) > -1 || io.indexOf(e[f][0]) > -1) && e[f][1] != null) {
      var u = e[f][1], x = 0;
      if (t) {
        x = +t[e[f][0]];
        var p = r[x];
        if (p.p == "version" && typeof u == "string") {
          var d = u.split(".");
          u = (+d[0] << 16) + (+d[1] || 0);
        }
        c = pf(p.t, u);
      } else {
        var g = v1(u);
        g == -1 && (g = 31, u = String(u)), c = pf(g, u);
      }
      i.push(c), o = q(8), o.write_shift(4, t ? x : 2 + f), n.push(o), s += 8 + c.length;
    }
  var w = 8 * (i.length + 1);
  for (f = 0; f < i.length; ++f)
    n[f].write_shift(4, w), w += i[f].length;
  return a.write_shift(4, s), a.write_shift(4, i.length), Er([a].concat(n).concat(i));
}
function vf(e, t, r) {
  var a = e.content;
  if (!a) return {};
  kr(a, 0);
  var n, i, s, f, c = 0;
  a.chk("feff", "Byte Order: "), a.read_shift(2);
  var o = a.read_shift(4), l = a.read_shift(16);
  if (l !== ve.utils.consts.HEADER_CLSID && l !== r) throw new Error("Bad PropertySet CLSID " + l);
  if (n = a.read_shift(4), n !== 1 && n !== 2) throw new Error("Unrecognized #Sets: " + n);
  if (i = a.read_shift(16), f = a.read_shift(4), n === 1 && f !== a.l) throw new Error("Length mismatch: " + f + " !== " + a.l);
  n === 2 && (s = a.read_shift(16), c = a.read_shift(4));
  var h = gf(a, t), u = { SystemIdentifier: o };
  for (var x in h) u[x] = h[x];
  if (u.FMTID = i, n === 1) return u;
  if (c - a.l == 2 && (a.l += 2), a.l !== c) throw new Error("Length mismatch 2: " + a.l + " !== " + c);
  var p;
  try {
    p = gf(a, null);
  } catch {
  }
  for (x in p) u[x] = p[x];
  return u.FMTID = [i, s], u;
}
function wf(e, t, r, a, n, i) {
  var s = q(n ? 68 : 48), f = [s];
  s.write_shift(2, 65534), s.write_shift(2, 0), s.write_shift(4, 842412599), s.write_shift(16, ve.utils.consts.HEADER_CLSID, "hex"), s.write_shift(4, n ? 2 : 1), s.write_shift(16, t, "hex"), s.write_shift(4, n ? 68 : 48);
  var c = mf(e, r, a);
  if (f.push(c), n) {
    var o = mf(n, null, null);
    s.write_shift(16, i, "hex"), s.write_shift(4, 68 + c.length), f.push(o);
  }
  return Er(f);
}
function Qt(e, t) {
  return e.read_shift(t), null;
}
function w1(e, t) {
  t || (t = q(e));
  for (var r = 0; r < e; ++r) t.write_shift(1, 0);
  return t;
}
function _1(e, t, r) {
  for (var a = [], n = e.l + t; e.l < n; ) a.push(r(e, n - e.l));
  if (n !== e.l) throw new Error("Slurp error");
  return a;
}
function or(e, t) {
  return e.read_shift(t) === 1;
}
function Vr(e, t) {
  return t || (t = q(2)), t.write_shift(2, +!!e), t;
}
function pr(e) {
  return e.read_shift(2, "u");
}
function xt(e, t) {
  return t || (t = q(2)), t.write_shift(2, e), t;
}
function po(e, t) {
  return _1(e, t, pr);
}
function y1(e) {
  var t = e.read_shift(1), r = e.read_shift(1);
  return r === 1 ? t : t === 1;
}
function go(e, t, r) {
  return r || (r = q(2)), r.write_shift(1, t == "e" ? +e : +!!e), r.write_shift(1, t == "e" ? 1 : 0), r;
}
function qn(e, t, r) {
  var a = e.read_shift(r && r.biff >= 12 ? 2 : 1), n = "sbcs-cont";
  if (r && r.biff >= 8, !r || r.biff == 8) {
    var i = e.read_shift(1);
    i && (n = "dbcs-cont");
  } else r.biff == 12 && (n = "wstr");
  r.biff >= 2 && r.biff <= 5 && (n = "cpstr");
  var s = a ? e.read_shift(a, n) : "";
  return s;
}
function E1(e) {
  var t = e.read_shift(2), r = e.read_shift(1), a = r & 4, n = r & 8, i = 1 + (r & 1), s = 0, f, c = {};
  n && (s = e.read_shift(2)), a && (f = e.read_shift(4));
  var o = i == 2 ? "dbcs-cont" : "sbcs-cont", l = t === 0 ? "" : e.read_shift(t, o);
  return n && (e.l += 4 * s), a && (e.l += f), c.t = l, n || (c.raw = "<t>" + c.t + "</t>", c.r = c.t), c;
}
function S1(e) {
  var t = e.t || "", r = q(3);
  r.write_shift(2, t.length), r.write_shift(1, 1);
  var a = q(2 * t.length);
  a.write_shift(2 * t.length, t, "utf16le");
  var n = [r, a];
  return Er(n);
}
function Fa(e, t, r) {
  var a;
  if (r) {
    if (r.biff >= 2 && r.biff <= 5) return e.read_shift(t, "cpstr");
    if (r.biff >= 12) return e.read_shift(t, "dbcs-cont");
  }
  var n = e.read_shift(1);
  return n === 0 ? a = e.read_shift(t, "sbcs-cont") : a = e.read_shift(t, "dbcs-cont"), a;
}
function Zn(e, t, r) {
  var a = e.read_shift(r && r.biff == 2 ? 1 : 2);
  return a === 0 ? (e.l++, "") : Fa(e, a, r);
}
function La(e, t, r) {
  if (r.biff > 5) return Zn(e, t, r);
  var a = e.read_shift(1);
  return a === 0 ? (e.l++, "") : e.read_shift(a, r.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function mo(e, t, r) {
  return r || (r = q(3 + 2 * e.length)), r.write_shift(2, e.length), r.write_shift(1, 1), r.write_shift(31, e, "utf16le"), r;
}
function T1(e) {
  var t = e.read_shift(1);
  e.l++;
  var r = e.read_shift(2);
  return e.l += 2, [t, r];
}
function k1(e) {
  var t = e.read_shift(4), r = e.l, a = !1;
  t > 24 && (e.l += t - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (a = !0), e.l = r);
  var n = e.read_shift((a ? t - 24 : t) >> 1, "utf16le").replace($r, "");
  return a && (e.l += 24), n;
}
function A1(e) {
  for (var t = e.read_shift(2), r = ""; t-- > 0; ) r += "../";
  var a = e.read_shift(0, "lpstr-ansi");
  if (e.l += 2, e.read_shift(2) != 57005) throw new Error("Bad FileMoniker");
  var n = e.read_shift(4);
  if (n === 0) return r + a.replace(/\\/g, "/");
  var i = e.read_shift(4);
  if (e.read_shift(2) != 3) throw new Error("Bad FileMoniker");
  var s = e.read_shift(i >> 1, "utf16le").replace($r, "");
  return r + s;
}
function F1(e, t) {
  var r = e.read_shift(16);
  switch (r) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return k1(e);
    case "0303000000000000c000000000000046":
      return A1(e);
    default:
      throw new Error("Unsupported Moniker " + r);
  }
}
function xi(e) {
  var t = e.read_shift(4), r = t > 0 ? e.read_shift(t, "utf16le").replace($r, "") : "";
  return r;
}
function _f(e, t) {
  t || (t = q(6 + e.length * 2)), t.write_shift(4, 1 + e.length);
  for (var r = 0; r < e.length; ++r) t.write_shift(2, e.charCodeAt(r));
  return t.write_shift(2, 0), t;
}
function b1(e, t) {
  var r = e.l + t, a = e.read_shift(4);
  if (a !== 2) throw new Error("Unrecognized streamVersion: " + a);
  var n = e.read_shift(2);
  e.l += 2;
  var i, s, f, c, o = "", l, h;
  n & 16 && (i = xi(e, r - e.l)), n & 128 && (s = xi(e, r - e.l)), (n & 257) === 257 && (f = xi(e, r - e.l)), (n & 257) === 1 && (c = F1(e, r - e.l)), n & 8 && (o = xi(e, r - e.l)), n & 32 && (l = e.read_shift(16)), n & 64 && (h = a0(
    e
    /*, 8*/
  )), e.l = r;
  var u = s || f || c || "";
  u && o && (u += "#" + o), u || (u = "#" + o), n & 2 && u.charAt(0) == "/" && u.charAt(1) != "/" && (u = "file://" + u);
  var x = { Target: u };
  return l && (x.guid = l), h && (x.time = h), i && (x.Tooltip = i), x;
}
function C1(e) {
  var t = q(512), r = 0, a = e.Target;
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
  t.write_shift(4, 2), t.write_shift(4, i);
  var s = [8, 6815827, 6619237, 4849780, 83];
  for (r = 0; r < s.length; ++r) t.write_shift(4, s[r]);
  if (i == 28)
    a = a.slice(1), _f(a, t);
  else if (i & 2) {
    for (s = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), r = 0; r < s.length; ++r) t.write_shift(1, parseInt(s[r], 16));
    var f = n > -1 ? a.slice(0, n) : a;
    for (t.write_shift(4, 2 * (f.length + 1)), r = 0; r < f.length; ++r) t.write_shift(2, f.charCodeAt(r));
    t.write_shift(2, 0), i & 8 && _f(n > -1 ? a.slice(n + 1) : "", t);
  } else {
    for (s = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), r = 0; r < s.length; ++r) t.write_shift(1, parseInt(s[r], 16));
    for (var c = 0; a.slice(c * 3, c * 3 + 3) == "../" || a.slice(c * 3, c * 3 + 3) == "..\\"; ) ++c;
    for (t.write_shift(2, c), t.write_shift(4, a.length - 3 * c + 1), r = 0; r < a.length - 3 * c; ++r) t.write_shift(1, a.charCodeAt(r + 3 * c) & 255);
    for (t.write_shift(1, 0), t.write_shift(2, 65535), t.write_shift(2, 57005), r = 0; r < 6; ++r) t.write_shift(4, 0);
  }
  return t.slice(0, t.l);
}
function vo(e) {
  var t = e.read_shift(1), r = e.read_shift(1), a = e.read_shift(1), n = e.read_shift(1);
  return [t, r, a, n];
}
function wo(e, t) {
  var r = vo(e);
  return r[3] = 0, r;
}
function Bt(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(2);
  return { r: t, c: r, ixfe: a };
}
function ba(e, t, r, a) {
  return a || (a = q(6)), a.write_shift(2, e), a.write_shift(2, t), a.write_shift(2, r || 0), a;
}
function O1(e) {
  var t = e.read_shift(2), r = e.read_shift(2);
  return e.l += 8, { type: t, flags: r };
}
function I1(e, t, r) {
  return t === 0 ? "" : La(e, t, r);
}
function N1(e, t, r) {
  var a = r.biff > 8 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a, "i"), s = e.read_shift(a, "i");
  return [n, i, s];
}
function _o(e) {
  var t = e.read_shift(2), r = e0(e);
  return [t, r];
}
function B1(e, t, r) {
  e.l += 4, t -= 4;
  var a = e.l + t, n = qn(e, t, r), i = e.read_shift(2);
  if (a -= e.l, i !== a) throw new Error("Malformed AddinUdf: padding = " + a + " != " + i);
  return e.l += i, n;
}
function $i(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2);
  return { s: { c: a, r: t }, e: { c: n, r } };
}
function yo(e, t) {
  return t || (t = q(8)), t.write_shift(2, e.s.r), t.write_shift(2, e.e.r), t.write_shift(2, e.s.c), t.write_shift(2, e.e.c), t;
}
function Eo(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { c: a, r: t }, e: { c: n, r } };
}
var D1 = Eo;
function So(e) {
  e.l += 4;
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(2);
  return e.l += 12, [r, t, a];
}
function R1(e) {
  var t = {};
  return e.l += 4, e.l += 16, t.fSharedNote = e.read_shift(2), e.l += 4, t;
}
function L1(e) {
  var t = {};
  return e.l += 4, e.cf = e.read_shift(2), t;
}
function br(e) {
  e.l += 2, e.l += e.read_shift(2);
}
var P1 = {
  /*::[*/
  0: br,
  /* FtEnd */
  /*::[*/
  4: br,
  /* FtMacro */
  /*::[*/
  5: br,
  /* FtButton */
  /*::[*/
  6: br,
  /* FtGmo */
  /*::[*/
  7: L1,
  /* FtCf */
  /*::[*/
  8: br,
  /* FtPioGrbit */
  /*::[*/
  9: br,
  /* FtPictFmla */
  /*::[*/
  10: br,
  /* FtCbls */
  /*::[*/
  11: br,
  /* FtRbo */
  /*::[*/
  12: br,
  /* FtSbs */
  /*::[*/
  13: R1,
  /* FtNts */
  /*::[*/
  14: br,
  /* FtSbsFmla */
  /*::[*/
  15: br,
  /* FtGboData */
  /*::[*/
  16: br,
  /* FtEdoData */
  /*::[*/
  17: br,
  /* FtRboData */
  /*::[*/
  18: br,
  /* FtCblsData */
  /*::[*/
  19: br,
  /* FtLbsData */
  /*::[*/
  20: br,
  /* FtCblsFmla */
  /*::[*/
  21: So
};
function M1(e, t) {
  for (var r = e.l + t, a = []; e.l < r; ) {
    var n = e.read_shift(2);
    e.l -= 2;
    try {
      a.push(P1[n](e, r - e.l));
    } catch {
      return e.l = r, a;
    }
  }
  return e.l != r && (e.l = r), a;
}
function di(e, t) {
  var r = { BIFFVer: 0, dt: 0 };
  switch (r.BIFFVer = e.read_shift(2), t -= 2, t >= 2 && (r.dt = e.read_shift(2), e.l -= 2), r.BIFFVer) {
    case 1536:
    case 1280:
    case 1024:
    case 768:
    case 512:
    case 2:
    case 7:
      break;
    default:
      if (t > 6) throw new Error("Unexpected BIFF Ver " + r.BIFFVer);
  }
  return e.read_shift(t), r;
}
function n0(e, t, r) {
  var a = 1536, n = 16;
  switch (r.bookType) {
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
  var i = q(n);
  return i.write_shift(2, a), i.write_shift(2, t), n > 4 && i.write_shift(2, 29282), n > 6 && i.write_shift(2, 1997), n > 8 && (i.write_shift(2, 49161), i.write_shift(2, 1), i.write_shift(2, 1798), i.write_shift(2, 0)), i;
}
function U1(e, t) {
  return t === 0 || e.read_shift(2), 1200;
}
function W1(e, t, r) {
  if (r.enc)
    return e.l += t, "";
  var a = e.l, n = La(e, 0, r);
  return e.read_shift(t + a - e.l), n;
}
function H1(e, t) {
  var r = !t || t.biff == 8, a = q(r ? 112 : 54);
  for (a.write_shift(t.biff == 8 ? 2 : 1, 7), r && a.write_shift(1, 0), a.write_shift(4, 859007059), a.write_shift(4, 5458548 | (r ? 0 : 536870912)); a.l < a.length; ) a.write_shift(1, r ? 0 : 32);
  return a;
}
function V1(e, t, r) {
  var a = r && r.biff == 8 || t == 2 ? e.read_shift(2) : (e.l += t, 0);
  return { fDialog: a & 16, fBelow: a & 64, fRight: a & 128 };
}
function $1(e, t, r) {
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
  var s = qn(e, 0, r);
  return s.length === 0 && (s = "Sheet1"), { pos: a, hs: n, dt: i, name: s };
}
function z1(e, t) {
  var r = !t || t.biff >= 8 ? 2 : 1, a = q(8 + r * e.name.length);
  a.write_shift(4, e.pos), a.write_shift(1, e.hs || 0), a.write_shift(1, e.dt), a.write_shift(1, e.name.length), t.biff >= 8 && a.write_shift(1, 1), a.write_shift(r * e.name.length, e.name, t.biff < 8 ? "sbcs" : "utf16le");
  var n = a.slice(0, a.l);
  return n.l = a.l, n;
}
function G1(e, t) {
  for (var r = e.l + t, a = e.read_shift(4), n = e.read_shift(4), i = [], s = 0; s != n && e.l < r; ++s)
    i.push(E1(e));
  return i.Count = a, i.Unique = n, i;
}
function j1(e, t) {
  var r = q(8);
  r.write_shift(4, e.Count), r.write_shift(4, e.Unique);
  for (var a = [], n = 0; n < e.length; ++n) a[n] = S1(e[n]);
  var i = Er([r].concat(a));
  return i.parts = [r.length].concat(a.map(function(s) {
    return s.length;
  })), i;
}
function X1(e, t) {
  var r = {};
  return r.dsst = e.read_shift(2), e.l += t - 2, r;
}
function Y1(e) {
  var t = {};
  t.r = e.read_shift(2), t.c = e.read_shift(2), t.cnt = e.read_shift(2) - t.c;
  var r = e.read_shift(2);
  e.l += 4;
  var a = e.read_shift(1);
  return e.l += 3, a & 7 && (t.level = a & 7), a & 32 && (t.hidden = !0), a & 64 && (t.hpt = r / 20), t;
}
function K1(e) {
  var t = O1(e);
  if (t.type != 2211) throw new Error("Invalid Future Record " + t.type);
  var r = e.read_shift(4);
  return r !== 0;
}
function J1(e) {
  return e.read_shift(2), e.read_shift(4);
}
function yf(e, t, r) {
  var a = 0;
  r && r.biff == 2 || (a = e.read_shift(2));
  var n = e.read_shift(2);
  r && r.biff == 2 && (a = 1 - (n >> 15), n &= 32767);
  var i = { Unsynced: a & 1, DyZero: (a & 2) >> 1, ExAsc: (a & 4) >> 2, ExDsc: (a & 8) >> 3 };
  return [i, n];
}
function q1(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), f = e.read_shift(2), c = e.read_shift(2), o = e.read_shift(2);
  return {
    Pos: [t, r],
    Dim: [a, n],
    Flags: i,
    CurTab: s,
    FirstTab: f,
    Selected: c,
    TabRatio: o
  };
}
function Z1() {
  var e = q(18);
  return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function Q1(e, t, r) {
  if (r && r.biff >= 2 && r.biff < 5) return {};
  var a = e.read_shift(2);
  return { RTL: a & 64 };
}
function ex(e) {
  var t = q(18), r = 1718;
  return e && e.RTL && (r |= 64), t.write_shift(2, r), t.write_shift(4, 0), t.write_shift(4, 64), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
function rx() {
}
function tx(e, t, r) {
  var a = {
    dyHeight: e.read_shift(2),
    fl: e.read_shift(2)
  };
  switch (r && r.biff || 8) {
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
  return a.name = qn(e, 0, r), a;
}
function ax(e, t) {
  var r = e.name || "Arial", a = t && t.biff == 5, n = a ? 15 + r.length : 16 + 2 * r.length, i = q(n);
  return i.write_shift(2, e.sz * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, r.length), a || i.write_shift(1, 1), i.write_shift((a ? 1 : 2) * r.length, r, a ? "sbcs" : "utf16le"), i;
}
function nx(e) {
  var t = Bt(e);
  return t.isst = e.read_shift(4), t;
}
function ix(e, t, r, a) {
  var n = q(10);
  return ba(e, t, a, n), n.write_shift(4, r), n;
}
function sx(e, t, r) {
  r.biffguess && r.biff == 2 && (r.biff = 5);
  var a = e.l + t, n = Bt(e);
  r.biff == 2 && e.l++;
  var i = Zn(e, a - e.l, r);
  return n.val = i, n;
}
function fx(e, t, r, a, n) {
  var i = !n || n.biff == 8, s = q(8 + +i + (1 + i) * r.length);
  return ba(e, t, a, s), s.write_shift(2, r.length), i && s.write_shift(1, 1), s.write_shift((1 + i) * r.length, r, i ? "utf16le" : "sbcs"), s;
}
function cx(e, t, r) {
  var a = e.read_shift(2), n = La(e, 0, r);
  return [a, n];
}
function ox(e, t, r, a) {
  var n = r && r.biff == 5;
  a || (a = q(n ? 3 + t.length : 5 + 2 * t.length)), a.write_shift(2, e), a.write_shift(n ? 1 : 2, t.length), n || a.write_shift(1, 1), a.write_shift((n ? 1 : 2) * t.length, t, n ? "sbcs" : "utf16le");
  var i = a.length > a.l ? a.slice(0, a.l) : a;
  return i.l == null && (i.l = i.length), i;
}
var lx = La;
function Ef(e, t, r) {
  var a = e.l + t, n = r.biff == 8 || !r.biff ? 4 : 2, i = e.read_shift(n), s = e.read_shift(n), f = e.read_shift(2), c = e.read_shift(2);
  return e.l = a, { s: { r: i, c: f }, e: { r: s, c } };
}
function hx(e, t) {
  var r = t.biff == 8 || !t.biff ? 4 : 2, a = q(2 * r + 6);
  return a.write_shift(r, e.s.r), a.write_shift(r, e.e.r + 1), a.write_shift(2, e.s.c), a.write_shift(2, e.e.c + 1), a.write_shift(2, 0), a;
}
function ux(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = _o(e);
  return { r: t, c: r, ixfe: a[0], rknum: a[1] };
}
function xx(e, t) {
  for (var r = e.l + t - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < r; ) i.push(_o(e));
  if (e.l !== r) throw new Error("MulRK read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulRK length mismatch");
  return { r: a, c: n, C: s, rkrec: i };
}
function dx(e, t) {
  for (var r = e.l + t - 2, a = e.read_shift(2), n = e.read_shift(2), i = []; e.l < r; ) i.push(e.read_shift(2));
  if (e.l !== r) throw new Error("MulBlank read error");
  var s = e.read_shift(2);
  if (i.length != s - n + 1) throw new Error("MulBlank length mismatch");
  return { r: a, c: n, C: s, ixfe: i };
}
function px(e, t, r, a) {
  var n = {}, i = e.read_shift(4), s = e.read_shift(4), f = e.read_shift(4), c = e.read_shift(2);
  return n.patternType = Ku[f >> 26], a.cellStyles && (n.alc = i & 7, n.fWrap = i >> 3 & 1, n.alcV = i >> 4 & 7, n.fJustLast = i >> 7 & 1, n.trot = i >> 8 & 255, n.cIndent = i >> 16 & 15, n.fShrinkToFit = i >> 20 & 1, n.iReadOrder = i >> 22 & 2, n.fAtrNum = i >> 26 & 1, n.fAtrFnt = i >> 27 & 1, n.fAtrAlc = i >> 28 & 1, n.fAtrBdr = i >> 29 & 1, n.fAtrPat = i >> 30 & 1, n.fAtrProt = i >> 31 & 1, n.dgLeft = s & 15, n.dgRight = s >> 4 & 15, n.dgTop = s >> 8 & 15, n.dgBottom = s >> 12 & 15, n.icvLeft = s >> 16 & 127, n.icvRight = s >> 23 & 127, n.grbitDiag = s >> 30 & 3, n.icvTop = f & 127, n.icvBottom = f >> 7 & 127, n.icvDiag = f >> 14 & 127, n.dgDiag = f >> 21 & 15, n.icvFore = c & 127, n.icvBack = c >> 7 & 127, n.fsxButton = c >> 14 & 1), n;
}
function gx(e, t, r) {
  var a = {};
  return a.ifnt = e.read_shift(2), a.numFmtId = e.read_shift(2), a.flags = e.read_shift(2), a.fStyle = a.flags >> 2 & 1, t -= 6, a.data = px(e, t, a.fStyle, r), a;
}
function Sf(e, t, r, a) {
  var n = r && r.biff == 5;
  a || (a = q(n ? 16 : 20)), a.write_shift(2, 0), e.style ? (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, 65524)) : (a.write_shift(2, e.numFmtId || 0), a.write_shift(2, t << 4));
  var i = 0;
  return e.numFmtId > 0 && n && (i |= 1024), a.write_shift(4, i), a.write_shift(4, 0), n || a.write_shift(4, 0), a.write_shift(2, 0), a;
}
function mx(e) {
  e.l += 4;
  var t = [e.read_shift(2), e.read_shift(2)];
  if (t[0] !== 0 && t[0]--, t[1] !== 0 && t[1]--, t[0] > 7 || t[1] > 7) throw new Error("Bad Gutters: " + t.join("|"));
  return t;
}
function vx(e) {
  var t = q(8);
  return t.write_shift(4, 0), t.write_shift(2, 0), t.write_shift(2, 0), t;
}
function Tf(e, t, r) {
  var a = Bt(e);
  (r.biff == 2 || t == 9) && ++e.l;
  var n = y1(e);
  return a.val = n, a.t = n === !0 || n === !1 ? "b" : "e", a;
}
function wx(e, t, r, a, n, i) {
  var s = q(8);
  return ba(e, t, a, s), go(r, i, s), s;
}
function _x(e, t, r) {
  r.biffguess && r.biff == 2 && (r.biff = 5);
  var a = Bt(e), n = Dr(e);
  return a.val = n, a;
}
function yx(e, t, r, a) {
  var n = q(14);
  return ba(e, t, a, n), Aa(r, n), n;
}
var kf = I1;
function Ex(e, t, r) {
  var a = e.l + t, n = e.read_shift(2), i = e.read_shift(2);
  if (r.sbcch = i, i == 1025 || i == 14849) return [i, n];
  if (i < 1 || i > 255) throw new Error("Unexpected SupBook type: " + i);
  for (var s = Fa(e, i), f = []; a > e.l; ) f.push(Zn(e));
  return [i, n, s, f];
}
function Af(e, t, r) {
  var a = e.read_shift(2), n, i = {
    fBuiltIn: a & 1,
    fWantAdvise: a >>> 1 & 1,
    fWantPict: a >>> 2 & 1,
    fOle: a >>> 3 & 1,
    fOleLink: a >>> 4 & 1,
    cf: a >>> 5 & 1023,
    fIcon: a >>> 15 & 1
  };
  return r.sbcch === 14849 && (n = B1(e, t - 2, r)), i.body = n || e.read_shift(t - 2), typeof n == "string" && (i.Name = n), i;
}
var Sx = [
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
function Ff(e, t, r) {
  var a = e.l + t, n = e.read_shift(2), i = e.read_shift(1), s = e.read_shift(1), f = e.read_shift(r && r.biff == 2 ? 1 : 2), c = 0;
  (!r || r.biff >= 5) && (r.biff != 5 && (e.l += 2), c = e.read_shift(2), r.biff == 5 && (e.l += 2), e.l += 4);
  var o = Fa(e, s, r);
  n & 32 && (o = Sx[o.charCodeAt(0)]);
  var l = a - e.l;
  r && r.biff == 2 && --l;
  var h = a == e.l || f === 0 || !(l > 0) ? [] : Mm(e, l, r, f);
  return {
    chKey: i,
    Name: o,
    itab: c,
    rgce: h
  };
}
function To(e, t, r) {
  if (r.biff < 8) return Tx(e, t, r);
  for (var a = [], n = e.l + t, i = e.read_shift(r.biff > 8 ? 4 : 2); i-- !== 0; ) a.push(N1(e, r.biff > 8 ? 12 : 6, r));
  if (e.l != n) throw new Error("Bad ExternSheet: " + e.l + " != " + n);
  return a;
}
function Tx(e, t, r) {
  e[e.l + 1] == 3 && e[e.l]++;
  var a = qn(e, t, r);
  return a.charCodeAt(0) == 3 ? a.slice(1) : a;
}
function kx(e, t, r) {
  if (r.biff < 8) {
    e.l += t;
    return;
  }
  var a = e.read_shift(2), n = e.read_shift(2), i = Fa(e, a, r), s = Fa(e, n, r);
  return [i, s];
}
function Ax(e, t, r) {
  var a = Eo(e);
  e.l++;
  var n = e.read_shift(1);
  return t -= 8, [Um(e, t, r), n, a];
}
function bf(e, t, r) {
  var a = D1(e);
  switch (r.biff) {
    case 2:
      e.l++, t -= 7;
      break;
    case 3:
    case 4:
      e.l += 2, t -= 8;
      break;
    default:
      e.l += 6, t -= 12;
  }
  return [a, Lm(e, t, r)];
}
function Fx(e) {
  var t = e.read_shift(4) !== 0, r = e.read_shift(4) !== 0, a = e.read_shift(4);
  return [t, r, a];
}
function bx(e, t, r) {
  if (!(r.biff < 8)) {
    var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2), s = e.read_shift(2), f = La(e, 0, r);
    return r.biff < 8 && e.read_shift(1), [{ r: a, c: n }, f, s, i];
  }
}
function Cx(e, t, r) {
  return bx(e, t, r);
}
function Ox(e, t) {
  for (var r = [], a = e.read_shift(2); a--; ) r.push($i(e));
  return r;
}
function Ix(e) {
  var t = q(2 + e.length * 8);
  t.write_shift(2, e.length);
  for (var r = 0; r < e.length; ++r) yo(e[r], t);
  return t;
}
function Nx(e, t, r) {
  if (r && r.biff < 8) return Dx(e, t, r);
  var a = So(e), n = M1(e, t - 22, a[1]);
  return { cmo: a, ft: n };
}
var Bx = {
  8: function(e, t) {
    var r = e.l + t;
    e.l += 10;
    var a = e.read_shift(2);
    e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
    var n = e.read_shift(1);
    return e.l += n, e.l = r, { fmt: a };
  }
};
function Dx(e, t, r) {
  e.l += 4;
  var a = e.read_shift(2), n = e.read_shift(2), i = e.read_shift(2);
  e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, t -= 36;
  var s = [];
  return s.push((Bx[a] || Lr)(e, t, r)), { cmo: [n, a, i], ft: s };
}
function Rx(e, t, r) {
  var a = e.l, n = "";
  try {
    e.l += 4;
    var i = (r.lastobj || { cmo: [0, 0] }).cmo[1], s;
    [0, 5, 7, 11, 12, 14].indexOf(i) == -1 ? e.l += 6 : s = T1(e, 6, r);
    var f = e.read_shift(2);
    e.read_shift(2), pr(e, 2);
    var c = e.read_shift(2);
    e.l += c;
    for (var o = 1; o < e.lens.length - 1; ++o) {
      if (e.l - a != e.lens[o]) throw new Error("TxO: bad continue record");
      var l = e[e.l], h = Fa(e, e.lens[o + 1] - e.lens[o] - 1);
      if (n += h, n.length >= (l ? f : 2 * f)) break;
    }
    if (n.length !== f && n.length !== f * 2)
      throw new Error("cchText: " + f + " != " + n.length);
    return e.l = a + t, { t: n };
  } catch {
    return e.l = a + t, { t: n };
  }
}
function Lx(e, t) {
  var r = $i(e);
  e.l += 16;
  var a = b1(e, t - 24);
  return [r, a];
}
function Px(e) {
  var t = q(24), r = ar(e[0]);
  t.write_shift(2, r.r), t.write_shift(2, r.r), t.write_shift(2, r.c), t.write_shift(2, r.c);
  for (var a = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < 16; ++n) t.write_shift(1, parseInt(a[n], 16));
  return Er([t, C1(e[1])]);
}
function Mx(e, t) {
  e.read_shift(2);
  var r = $i(e), a = e.read_shift((t - 10) / 2, "dbcs-cont");
  return a = a.replace($r, ""), [r, a];
}
function Ux(e) {
  var t = e[1].Tooltip, r = q(10 + 2 * (t.length + 1));
  r.write_shift(2, 2048);
  var a = ar(e[0]);
  r.write_shift(2, a.r), r.write_shift(2, a.r), r.write_shift(2, a.c), r.write_shift(2, a.c);
  for (var n = 0; n < t.length; ++n) r.write_shift(2, t.charCodeAt(n));
  return r.write_shift(2, 0), r;
}
function Wx(e) {
  var t = [0, 0], r;
  return r = e.read_shift(2), t[0] = uf[r] || r, r = e.read_shift(2), t[1] = uf[r] || r, t;
}
function Hx(e) {
  return e || (e = q(4)), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function Vx(e) {
  for (var t = e.read_shift(2), r = []; t-- > 0; ) r.push(wo(e));
  return r;
}
function $x(e) {
  for (var t = e.read_shift(2), r = []; t-- > 0; ) r.push(wo(e));
  return r;
}
function zx(e) {
  e.l += 2;
  var t = { cxfs: 0, crc: 0 };
  return t.cxfs = e.read_shift(2), t.crc = e.read_shift(4), t;
}
function ko(e, t, r) {
  if (!r.cellStyles) return Lr(e, t);
  var a = r && r.biff >= 12 ? 4 : 2, n = e.read_shift(a), i = e.read_shift(a), s = e.read_shift(a), f = e.read_shift(a), c = e.read_shift(2);
  a == 2 && (e.l += 2);
  var o = { s: n, e: i, w: s, ixfe: f, flags: c };
  return (r.biff >= 5 || !r.biff) && (o.level = c >> 8 & 7), o;
}
function Gx(e, t) {
  var r = q(12);
  r.write_shift(2, t), r.write_shift(2, t), r.write_shift(2, e.width * 256), r.write_shift(2, 0);
  var a = 0;
  return e.hidden && (a |= 1), r.write_shift(1, a), a = e.level || 0, r.write_shift(1, a), r.write_shift(2, 0), r;
}
function jx(e, t) {
  var r = {};
  return t < 32 || (e.l += 16, r.header = Dr(e), r.footer = Dr(e), e.l += 2), r;
}
function Xx(e, t, r) {
  var a = { area: !1 };
  if (r.biff != 5)
    return e.l += t, a;
  var n = e.read_shift(1);
  return e.l += 3, n & 16 && (a.area = !0), a;
}
function Yx(e) {
  for (var t = q(2 * e), r = 0; r < e; ++r) t.write_shift(2, r + 1);
  return t;
}
var Kx = Bt, Jx = po, qx = Zn;
function Zx(e) {
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(4), n = { fmt: t, env: r, len: a, data: e.slice(e.l, e.l + a) };
  return e.l += a, n;
}
function Qx(e, t, r) {
  r.biffguess && r.biff == 5 && (r.biff = 2);
  var a = Bt(e);
  ++e.l;
  var n = La(e, t - 7, r);
  return a.t = "str", a.val = n, a;
}
function ed(e) {
  var t = Bt(e);
  ++e.l;
  var r = Dr(e);
  return t.t = "n", t.val = r, t;
}
function rd(e, t, r) {
  var a = q(15);
  return ti(a, e, t), a.write_shift(8, r, "f"), a;
}
function td(e) {
  var t = Bt(e);
  ++e.l;
  var r = e.read_shift(2);
  return t.t = "n", t.val = r, t;
}
function ad(e, t, r) {
  var a = q(9);
  return ti(a, e, t), a.write_shift(2, r), a;
}
function nd(e) {
  var t = e.read_shift(1);
  return t === 0 ? (e.l++, "") : e.read_shift(t, "sbcs-cont");
}
function id(e, t) {
  e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += t - 13;
}
function sd(e, t, r) {
  var a = e.l + t, n = Bt(e), i = e.read_shift(2), s = Fa(e, i, r);
  return e.l = a, n.t = "str", n.val = s, n;
}
var fd = [2, 3, 48, 49, 131, 139, 140, 245], bs = /* @__PURE__ */ function() {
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
  }, t = Wi({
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
  function r(f, c) {
    var o = [], l = ia(1);
    switch (c.type) {
      case "base64":
        l = Qr(rt(f));
        break;
      case "binary":
        l = Qr(f);
        break;
      case "buffer":
      case "array":
        l = f;
        break;
    }
    kr(l, 0);
    var h = l.read_shift(1), u = !!(h & 136), x = !1, p = !1;
    switch (h) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        x = !0, u = !0;
        break;
      case 49:
        x = !0, u = !0;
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
    var d = 0, g = 521;
    h == 2 && (d = l.read_shift(2)), l.l += 3, h != 2 && (d = l.read_shift(4)), d > 1048576 && (d = 1e6), h != 2 && (g = l.read_shift(2));
    var w = l.read_shift(2), E = c.codepage || 1252;
    h != 2 && (l.l += 16, l.read_shift(1), l[l.l] !== 0 && (E = e[l[l.l]]), l.l += 1, l.l += 2), p && (l.l += 36);
    for (var v = [], N = {}, S = Math.min(l.length, h == 2 ? 521 : g - 10 - (x ? 264 : 0)), I = p ? 32 : 11; l.l < S && l[l.l] != 13; )
      switch (N = {}, N.name = Dn.utils.decode(E, l.slice(l.l, l.l + I)).replace(/[\u0000\r\n].*$/g, ""), l.l += I, N.type = String.fromCharCode(l.read_shift(1)), h != 2 && !p && (N.offset = l.read_shift(4)), N.len = l.read_shift(1), h == 2 && (N.offset = l.read_shift(2)), N.dec = l.read_shift(1), N.name.length && v.push(N), h != 2 && (l.l += p ? 13 : 14), N.type) {
        case "B":
          (!x || N.len != 8) && c.WTF && console.log("Skipping " + N.name + ":" + N.type);
          break;
        case "G":
        case "P":
          c.WTF && console.log("Skipping " + N.name + ":" + N.type);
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
    for (o[0] = [], U = 0; U != v.length; ++U) o[0][U] = v[U].name;
    for (; d-- > 0; ) {
      if (l[l.l] === 42) {
        l.l += w;
        continue;
      }
      for (++l.l, o[++k] = [], U = 0, U = 0; U != v.length; ++U) {
        var C = l.slice(l.l, l.l + v[U].len);
        l.l += v[U].len, kr(C, 0);
        var D = Dn.utils.decode(E, C);
        switch (v[U].type) {
          case "C":
            D.trim().length && (o[k][U] = D.replace(/\s+$/, ""));
            break;
          case "D":
            D.length === 8 ? o[k][U] = new Date(+D.slice(0, 4), +D.slice(4, 6) - 1, +D.slice(6, 8)) : o[k][U] = D;
            break;
          case "F":
            o[k][U] = parseFloat(D.trim());
            break;
          case "+":
          case "I":
            o[k][U] = p ? C.read_shift(-4, "i") ^ 2147483648 : C.read_shift(4, "i");
            break;
          case "L":
            switch (D.trim().toUpperCase()) {
              case "Y":
              case "T":
                o[k][U] = !0;
                break;
              case "N":
              case "F":
                o[k][U] = !1;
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
            o[k][U] = "##MEMO##" + (p ? parseInt(D.trim(), 10) : C.read_shift(4));
            break;
          case "N":
            D = D.replace(/\u0000/g, "").trim(), D && D != "." && (o[k][U] = +D || 0);
            break;
          case "@":
            o[k][U] = new Date(C.read_shift(-8, "f") - 621356832e5);
            break;
          case "T":
            o[k][U] = new Date((C.read_shift(4) - 2440588) * 864e5 + C.read_shift(4));
            break;
          case "Y":
            o[k][U] = C.read_shift(4, "i") / 1e4 + C.read_shift(4, "i") / 1e4 * Math.pow(2, 32);
            break;
          case "O":
            o[k][U] = -C.read_shift(-8, "f");
            break;
          case "B":
            if (x && v[U].len == 8) {
              o[k][U] = C.read_shift(8, "f");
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
    return c && c.sheetRows && (o = o.slice(0, c.sheetRows)), c.DBF = v, o;
  }
  function a(f, c) {
    var o = c || {};
    o.dateNF || (o.dateNF = "yyyymmdd");
    var l = sn(r(f, o), o);
    return l["!cols"] = o.DBF.map(function(h) {
      return {
        wch: h.len,
        DBF: h
      };
    }), delete o.DBF, l;
  }
  function n(f, c) {
    try {
      return ua(a(f, c), c);
    } catch (o) {
      if (c && c.WTF) throw o;
    }
    return { SheetNames: [], Sheets: {} };
  }
  var i = { B: 8, C: 250, L: 1, D: 8, "?": 0, "": 0 };
  function s(f, c) {
    var o = c || {};
    if (+o.codepage >= 0 && _t(+o.codepage), o.type == "string") throw new Error("Cannot write DBF to JS string");
    var l = jr(), h = Di(f, { header: 1, raw: !0, cellDates: !0 }), u = h[0], x = h.slice(1), p = f["!cols"] || [], d = 0, g = 0, w = 0, E = 1;
    for (d = 0; d < u.length; ++d) {
      if (((p[d] || {}).DBF || {}).name) {
        u[d] = p[d].DBF.name, ++w;
        continue;
      }
      if (u[d] != null) {
        if (++w, typeof u[d] == "number" && (u[d] = u[d].toString(10)), typeof u[d] != "string") throw new Error("DBF Invalid column name " + u[d] + " |" + typeof u[d] + "|");
        if (u.indexOf(u[d]) !== d) {
          for (g = 0; g < 1024; ++g)
            if (u.indexOf(u[d] + "_" + g) == -1) {
              u[d] += "_" + g;
              break;
            }
        }
      }
    }
    var v = Ue(f["!ref"]), N = [], S = [], I = [];
    for (d = 0; d <= v.e.c - v.s.c; ++d) {
      var k = "", U = "", C = 0, D = [];
      for (g = 0; g < x.length; ++g)
        x[g][d] != null && D.push(x[g][d]);
      if (D.length == 0 || u[d] == null) {
        N[d] = "?";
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
      C > 250 && (C = 250), U = ((p[d] || {}).DBF || {}).type, U == "C" && p[d].DBF.len > C && (C = p[d].DBF.len), k == "B" && U == "N" && (k = "N", I[d] = p[d].DBF.dec, C = p[d].DBF.len), S[d] = k == "C" || U == "N" ? C : i[k] || 0, E += S[d], N[d] = k;
    }
    var M = l.next(32);
    for (M.write_shift(4, 318902576), M.write_shift(4, x.length), M.write_shift(2, 296 + 32 * w), M.write_shift(2, E), d = 0; d < 4; ++d) M.write_shift(4, 0);
    for (M.write_shift(4, 0 | (+t[
      /*::String(*/
      xc
      /*::)*/
    ] || 3) << 8), d = 0, g = 0; d < u.length; ++d)
      if (u[d] != null) {
        var B = l.next(32), Y = (u[d].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        B.write_shift(1, Y, "sbcs"), B.write_shift(1, N[d] == "?" ? "C" : N[d], "sbcs"), B.write_shift(4, g), B.write_shift(1, S[d] || i[N[d]] || 0), B.write_shift(1, I[d] || 0), B.write_shift(1, 2), B.write_shift(4, 0), B.write_shift(1, 0), B.write_shift(4, 0), B.write_shift(4, 0), g += S[d] || i[N[d]] || 0;
      }
    var he = l.next(264);
    for (he.write_shift(4, 13), d = 0; d < 65; ++d) he.write_shift(4, 0);
    for (d = 0; d < x.length; ++d) {
      var W = l.next(E);
      for (W.write_shift(1, 0), g = 0; g < u.length; ++g)
        if (u[g] != null)
          switch (N[g]) {
            case "L":
              W.write_shift(1, x[d][g] == null ? 63 : x[d][g] ? 84 : 70);
              break;
            case "B":
              W.write_shift(8, x[d][g] || 0, "f");
              break;
            case "N":
              var ee = "0";
              for (typeof x[d][g] == "number" && (ee = x[d][g].toFixed(I[g] || 0)), w = 0; w < S[g] - ee.length; ++w) W.write_shift(1, 32);
              W.write_shift(1, ee, "sbcs");
              break;
            case "D":
              x[d][g] ? (W.write_shift(4, ("0000" + x[d][g].getFullYear()).slice(-4), "sbcs"), W.write_shift(2, ("00" + (x[d][g].getMonth() + 1)).slice(-2), "sbcs"), W.write_shift(2, ("00" + x[d][g].getDate()).slice(-2), "sbcs")) : W.write_shift(8, "00000000", "sbcs");
              break;
            case "C":
              var ae = String(x[d][g] != null ? x[d][g] : "").slice(0, S[g]);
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
}(), Ao = /* @__PURE__ */ function() {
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
  }, t = new RegExp("\x1BN(" + sr(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm"), r = function(u, x) {
    var p = e[x];
    return typeof p == "number" ? M0(p) : p;
  }, a = function(u, x, p) {
    var d = x.charCodeAt(0) - 32 << 4 | p.charCodeAt(0) - 48;
    return d == 59 ? u : M0(d);
  };
  e["|"] = 254;
  function n(u, x) {
    switch (x.type) {
      case "base64":
        return i(rt(u), x);
      case "binary":
        return i(u, x);
      case "buffer":
        return i(Oe && Buffer.isBuffer(u) ? u.toString("binary") : ha(u), x);
      case "array":
        return i(ka(u), x);
    }
    throw new Error("Unrecognized type " + x.type);
  }
  function i(u, x) {
    var p = u.split(/[\n\r]+/), d = -1, g = -1, w = 0, E = 0, v = [], N = [], S = null, I = {}, k = [], U = [], C = [], D = 0, M;
    for (+x.codepage >= 0 && _t(+x.codepage); w !== p.length; ++w) {
      D = 0;
      var B = p[w].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, a).replace(t, r), Y = B.replace(/;;/g, "\0").split(";").map(function(L) {
        return L.replace(/\u0000/g, ";");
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
          var ee = !1, ae = !1, Re = !1, H = !1, _e = -1, ke = -1;
          for (E = 1; E < Y.length; ++E) switch (Y[E].charAt(0)) {
            case "A":
              break;
            case "X":
              g = parseInt(Y[E].slice(1)) - 1, ae = !0;
              break;
            case "Y":
              for (d = parseInt(Y[E].slice(1)) - 1, ae || (g = 0), M = v.length; M <= d; ++M) v[M] = [];
              break;
            case "K":
              W = Y[E].slice(1), W.charAt(0) === '"' ? W = W.slice(1, W.length - 1) : W === "TRUE" ? W = !0 : W === "FALSE" ? W = !1 : isNaN(St(W)) ? isNaN(Za(W).getDate()) || (W = Je(W)) : (W = St(W), S !== null && an(S) && (W = Vi(W))), ee = !0;
              break;
            case "E":
              H = !0;
              var O = Ja(Y[E].slice(1), { r: d, c: g });
              v[d][g] = [v[d][g], O];
              break;
            case "S":
              Re = !0, v[d][g] = [v[d][g], "S5S"];
              break;
            case "G":
              break;
            case "R":
              _e = parseInt(Y[E].slice(1)) - 1;
              break;
            case "C":
              ke = parseInt(Y[E].slice(1)) - 1;
              break;
            default:
              if (x && x.WTF) throw new Error("SYLK bad record " + B);
          }
          if (ee && (v[d][g] && v[d][g].length == 2 ? v[d][g][0] = W : v[d][g] = W, S = null), Re) {
            if (H) throw new Error("SYLK shared formula cannot have own formula");
            var P = _e > -1 && v[_e][ke];
            if (!P || !P[1]) throw new Error("SYLK shared formula cannot find base");
            v[d][g][1] = zo(P[1], { r: d - _e, c: g - ke });
          }
          break;
        case "F":
          var R = 0;
          for (E = 1; E < Y.length; ++E) switch (Y[E].charAt(0)) {
            case "X":
              g = parseInt(Y[E].slice(1)) - 1, ++R;
              break;
            case "Y":
              for (d = parseInt(Y[E].slice(1)) - 1, M = v.length; M <= d; ++M) v[M] = [];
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
              d = parseInt(Y[E].slice(1)) - 1, k[d] || (k[d] = {}), D > 0 ? (k[d].hpt = D, k[d].hpx = en(D)) : D === 0 && (k[d].hidden = !0);
              break;
            default:
              if (x && x.WTF) throw new Error("SYLK bad record " + B);
          }
          R < 1 && (S = null);
          break;
        default:
          if (x && x.WTF) throw new Error("SYLK bad record " + B);
      }
    }
    return k.length > 0 && (I["!rows"] = k), U.length > 0 && (I["!cols"] = U), x && x.sheetRows && (v = v.slice(0, x.sheetRows)), [v, I];
  }
  function s(u, x) {
    var p = n(u, x), d = p[0], g = p[1], w = sn(d, x);
    return sr(g).forEach(function(E) {
      w[E] = g[E];
    }), w;
  }
  function f(u, x) {
    return ua(s(u, x), x);
  }
  function c(u, x, p, d) {
    var g = "C;Y" + (p + 1) + ";X" + (d + 1) + ";K";
    switch (u.t) {
      case "n":
        g += u.v || 0, u.f && !u.F && (g += ";E" + l0(u.f, { r: p, c: d }));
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
  function o(u, x) {
    x.forEach(function(p, d) {
      var g = "F;W" + (d + 1) + " " + (d + 1) + " ";
      p.hidden ? g += "0" : (typeof p.width == "number" && !p.wpx && (p.wpx = Vn(p.width)), typeof p.wpx == "number" && !p.wch && (p.wch = $n(p.wpx)), typeof p.wch == "number" && (g += Math.round(p.wch))), g.charAt(g.length - 1) != " " && u.push(g);
    });
  }
  function l(u, x) {
    x.forEach(function(p, d) {
      var g = "F;";
      p.hidden ? g += "M0;" : p.hpt ? g += "M" + 20 * p.hpt + ";" : p.hpx && (g += "M" + 20 * zn(p.hpx) + ";"), g.length > 2 && u.push(g + "R" + (d + 1));
    });
  }
  function h(u, x) {
    var p = ["ID;PWXL;N;E"], d = [], g = Ue(u["!ref"]), w, E = Array.isArray(u), v = `\r
`;
    p.push("P;PGeneral"), p.push("F;P0;DG0G8;M255"), u["!cols"] && o(p, u["!cols"]), u["!rows"] && l(p, u["!rows"]), p.push("B;Y" + (g.e.r - g.s.r + 1) + ";X" + (g.e.c - g.s.c + 1) + ";D" + [g.s.c, g.s.r, g.e.c, g.e.r].join(" "));
    for (var N = g.s.r; N <= g.e.r; ++N)
      for (var S = g.s.c; S <= g.e.c; ++S) {
        var I = Ee({ r: N, c: S });
        w = E ? (u[N] || [])[S] : u[I], !(!w || w.v == null && (!w.f || w.F)) && d.push(c(w, u, N, S));
      }
    return p.join(v) + v + d.join(v) + v + "E" + v;
  }
  return {
    to_workbook: f,
    to_sheet: s,
    from_sheet: h
  };
}(), Fo = /* @__PURE__ */ function() {
  function e(i, s) {
    switch (s.type) {
      case "base64":
        return t(rt(i), s);
      case "binary":
        return t(i, s);
      case "buffer":
        return t(Oe && Buffer.isBuffer(i) ? i.toString("binary") : ha(i), s);
      case "array":
        return t(ka(i), s);
    }
    throw new Error("Unrecognized type " + s.type);
  }
  function t(i, s) {
    for (var f = i.split(`
`), c = -1, o = -1, l = 0, h = []; l !== f.length; ++l) {
      if (f[l].trim() === "BOT") {
        h[++c] = [], o = 0;
        continue;
      }
      if (!(c < 0)) {
        var u = f[l].trim().split(","), x = u[0], p = u[1];
        ++l;
        for (var d = f[l] || ""; (d.match(/["]/g) || []).length & 1 && l < f.length - 1; ) d += `
` + f[++l];
        switch (d = d.trim(), +x) {
          case -1:
            if (d === "BOT") {
              h[++c] = [], o = 0;
              continue;
            } else if (d !== "EOD") throw new Error("Unrecognized DIF special command " + d);
            break;
          case 0:
            d === "TRUE" ? h[c][o] = !0 : d === "FALSE" ? h[c][o] = !1 : isNaN(St(p)) ? isNaN(Za(p).getDate()) ? h[c][o] = p : h[c][o] = Je(p) : h[c][o] = St(p), ++o;
            break;
          case 1:
            d = d.slice(1, d.length - 1), d = d.replace(/""/g, '"'), d && d.match(/^=".*"$/) && (d = d.slice(2, -1)), h[c][o++] = d !== "" ? d : null;
            break;
        }
        if (d === "EOD") break;
      }
    }
    return s && s.sheetRows && (h = h.slice(0, s.sheetRows)), h;
  }
  function r(i, s) {
    return sn(e(i, s), s);
  }
  function a(i, s) {
    return ua(r(i, s), s);
  }
  var n = /* @__PURE__ */ function() {
    var i = function(c, o, l, h, u) {
      c.push(o), c.push(l + "," + h), c.push('"' + u.replace(/"/g, '""') + '"');
    }, s = function(c, o, l, h) {
      c.push(o + "," + l), c.push(o == 1 ? '"' + h.replace(/"/g, '""') + '"' : h);
    };
    return function(c) {
      var o = [], l = Ue(c["!ref"]), h, u = Array.isArray(c);
      i(o, "TABLE", 0, 1, "sheetjs"), i(o, "VECTORS", 0, l.e.r - l.s.r + 1, ""), i(o, "TUPLES", 0, l.e.c - l.s.c + 1, ""), i(o, "DATA", 0, 0, "");
      for (var x = l.s.r; x <= l.e.r; ++x) {
        s(o, -1, 0, "BOT");
        for (var p = l.s.c; p <= l.e.c; ++p) {
          var d = Ee({ r: x, c: p });
          if (h = u ? (c[x] || [])[p] : c[d], !h) {
            s(o, 1, 0, "");
            continue;
          }
          switch (h.t) {
            case "n":
              var g = h.w;
              !g && h.v != null && (g = h.v), g == null ? h.f && !h.F ? s(o, 1, 0, "=" + h.f) : s(o, 1, 0, "") : s(o, 0, g, "V");
              break;
            case "b":
              s(o, 0, h.v ? 1 : 0, h.v ? "TRUE" : "FALSE");
              break;
            case "s":
              s(o, 1, 0, isNaN(h.v) ? h.v : '="' + h.v + '"');
              break;
            case "d":
              h.w || (h.w = pt(h.z || ye[14], wr(Je(h.v)))), s(o, 0, h.w, "V");
              break;
            default:
              s(o, 1, 0, "");
          }
        }
      }
      s(o, -1, 0, "EOD");
      var w = `\r
`, E = o.join(w);
      return E;
    };
  }();
  return {
    to_workbook: a,
    to_sheet: r,
    from_sheet: n
  };
}(), bo = /* @__PURE__ */ function() {
  function e(h) {
    return h.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, `
`);
  }
  function t(h) {
    return h.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function r(h, u) {
    for (var x = h.split(`
`), p = -1, d = -1, g = 0, w = []; g !== x.length; ++g) {
      var E = x[g].trim().split(":");
      if (E[0] === "cell") {
        var v = ar(E[1]);
        if (w.length <= v.r) for (p = w.length; p <= v.r; ++p) w[p] || (w[p] = []);
        switch (p = v.r, d = v.c, E[2]) {
          case "t":
            w[p][d] = e(E[3]);
            break;
          case "v":
            w[p][d] = +E[3];
            break;
          case "vtf":
            var N = E[E.length - 1];
          case "vtc":
            switch (E[3]) {
              case "nl":
                w[p][d] = !!+E[4];
                break;
              default:
                w[p][d] = +E[4];
                break;
            }
            E[2] == "vtf" && (w[p][d] = [w[p][d], N]);
        }
      }
    }
    return u && u.sheetRows && (w = w.slice(0, u.sheetRows)), w;
  }
  function a(h, u) {
    return sn(r(h, u), u);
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
`), c = "--SocialCalcSpreadsheetControlSave--";
  function o(h) {
    if (!h || !h["!ref"]) return "";
    for (var u = [], x = [], p, d = "", g = Xr(h["!ref"]), w = Array.isArray(h), E = g.s.r; E <= g.e.r; ++E)
      for (var v = g.s.c; v <= g.e.c; ++v)
        if (d = Ee({ r: E, c: v }), p = w ? (h[E] || [])[v] : h[d], !(!p || p.v == null || p.t === "z")) {
          switch (x = ["cell", d, "t"], p.t) {
            case "s":
            case "str":
              x.push(t(p.v));
              break;
            case "n":
              p.f ? (x[2] = "vtf", x[3] = "n", x[4] = p.v, x[5] = t(p.f)) : (x[2] = "v", x[3] = p.v);
              break;
            case "b":
              x[2] = "vt" + (p.f ? "f" : "c"), x[3] = "nl", x[4] = p.v ? "1" : "0", x[5] = t(p.f || (p.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var N = wr(Je(p.v));
              x[2] = "vtc", x[3] = "nd", x[4] = "" + N, x[5] = p.w || pt(p.z || ye[14], N);
              break;
            case "e":
              continue;
          }
          u.push(x.join(":"));
        }
    return u.push("sheet:c:" + (g.e.c - g.s.c + 1) + ":r:" + (g.e.r - g.s.r + 1) + ":tvf:1"), u.push("valueformat:1:text-wiki"), u.join(`
`);
  }
  function l(h) {
    return [i, s, f, s, o(h), c].join(`
`);
  }
  return {
    to_workbook: n,
    to_sheet: a,
    from_sheet: l
  };
}(), Qa = /* @__PURE__ */ function() {
  function e(l, h, u, x, p) {
    p.raw ? h[u][x] = l : l === "" || (l === "TRUE" ? h[u][x] = !0 : l === "FALSE" ? h[u][x] = !1 : isNaN(St(l)) ? isNaN(Za(l).getDate()) ? h[u][x] = l : h[u][x] = Je(l) : h[u][x] = St(l));
  }
  function t(l, h) {
    var u = h || {}, x = [];
    if (!l || l.length === 0) return x;
    for (var p = l.split(/[\r\n]/), d = p.length - 1; d >= 0 && p[d].length === 0; ) --d;
    for (var g = 10, w = 0, E = 0; E <= d; ++E)
      w = p[E].indexOf(" "), w == -1 ? w = p[E].length : w++, g = Math.max(g, w);
    for (E = 0; E <= d; ++E) {
      x[E] = [];
      var v = 0;
      for (e(p[E].slice(0, g).trim(), x, E, v, u), v = 1; v <= (p[E].length - g) / 10 + 1; ++v)
        e(p[E].slice(g + (v - 1) * 10, g + v * 10).trim(), x, E, v, u);
    }
    return u.sheetRows && (x = x.slice(0, u.sheetRows)), x;
  }
  var r = {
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
    for (var h = {}, u = !1, x = 0, p = 0; x < l.length; ++x)
      (p = l.charCodeAt(x)) == 34 ? u = !u : !u && p in r && (h[p] = (h[p] || 0) + 1);
    p = [];
    for (x in h) Object.prototype.hasOwnProperty.call(h, x) && p.push([h[x], x]);
    if (!p.length) {
      h = a;
      for (x in h) Object.prototype.hasOwnProperty.call(h, x) && p.push([h[x], x]);
    }
    return p.sort(function(d, g) {
      return d[0] - g[0] || a[d[1]] - a[g[1]];
    }), r[p.pop()[1]] || 44;
  }
  function i(l, h) {
    var u = h || {}, x = "", p = u.dense ? [] : {}, d = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    l.slice(0, 4) == "sep=" ? l.charCodeAt(5) == 13 && l.charCodeAt(6) == 10 ? (x = l.charAt(4), l = l.slice(7)) : l.charCodeAt(5) == 13 || l.charCodeAt(5) == 10 ? (x = l.charAt(4), l = l.slice(6)) : x = n(l.slice(0, 1024)) : u && u.FS ? x = u.FS : x = n(l.slice(0, 1024));
    var g = 0, w = 0, E = 0, v = 0, N = 0, S = x.charCodeAt(0), I = !1, k = 0, U = l.charCodeAt(0);
    l = l.replace(/\r\n/mg, `
`);
    var C = u.dateNF != null ? Xh(u.dateNF) : null;
    function D() {
      var M = l.slice(v, N), B = {};
      if (M.charAt(0) == '"' && M.charAt(M.length - 1) == '"' && (M = M.slice(1, -1).replace(/""/g, '"')), M.length === 0) B.t = "z";
      else if (u.raw)
        B.t = "s", B.v = M;
      else if (M.trim().length === 0)
        B.t = "s", B.v = M;
      else if (M.charCodeAt(0) == 61)
        M.charCodeAt(1) == 34 && M.charCodeAt(M.length - 1) == 34 ? (B.t = "s", B.v = M.slice(2, -1).replace(/""/g, '"')) : Eg(M) ? (B.t = "n", B.f = M.slice(1)) : (B.t = "s", B.v = M);
      else if (M == "TRUE")
        B.t = "b", B.v = !0;
      else if (M == "FALSE")
        B.t = "b", B.v = !1;
      else if (!isNaN(E = St(M)))
        B.t = "n", u.cellText !== !1 && (B.w = M), B.v = E;
      else if (!isNaN(Za(M).getDate()) || C && M.match(C)) {
        B.z = u.dateNF || ye[14];
        var Y = 0;
        C && M.match(C) && (M = Yh(M, u.dateNF, M.match(C) || []), Y = 1), u.cellDates ? (B.t = "d", B.v = Je(M, Y)) : (B.t = "n", B.v = wr(Je(M, Y))), u.cellText !== !1 && (B.w = pt(B.z, B.v instanceof Date ? wr(B.v) : B.v)), u.cellNF || delete B.z;
      } else
        B.t = "s", B.v = M;
      if (B.t == "z" || (u.dense ? (p[g] || (p[g] = []), p[g][w] = B) : p[Ee({ c: w, r: g })] = B), v = N + 1, U = l.charCodeAt(v), d.e.c < w && (d.e.c = w), d.e.r < g && (d.e.r = g), k == S) ++w;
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
    return N - v > 0 && D(), p["!ref"] = Fe(d), p;
  }
  function s(l, h) {
    return !(h && h.PRN) || h.FS || l.slice(0, 4) == "sep=" || l.indexOf("	") >= 0 || l.indexOf(",") >= 0 || l.indexOf(";") >= 0 ? i(l, h) : sn(t(l, h), h);
  }
  function f(l, h) {
    var u = "", x = h.type == "string" ? [0, 0, 0, 0] : v0(l, h);
    switch (h.type) {
      case "base64":
        u = rt(l);
        break;
      case "binary":
        u = l;
        break;
      case "buffer":
        h.codepage == 65001 ? u = l.toString("utf8") : h.codepage && typeof Dn < "u" || (u = Oe && Buffer.isBuffer(l) ? l.toString("binary") : ha(l));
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
    return x[0] == 239 && x[1] == 187 && x[2] == 191 ? u = Ge(u.slice(3)) : h.type != "string" && h.type != "buffer" && h.codepage == 65001 ? u = Ge(u) : h.type == "binary" && typeof Dn < "u", u.slice(0, 19) == "socialcalc:version:" ? bo.to_sheet(h.type == "string" ? u : Ge(u), h) : s(u, h);
  }
  function c(l, h) {
    return ua(f(l, h), h);
  }
  function o(l) {
    for (var h = [], u = Ue(l["!ref"]), x, p = Array.isArray(l), d = u.s.r; d <= u.e.r; ++d) {
      for (var g = [], w = u.s.c; w <= u.e.c; ++w) {
        var E = Ee({ r: d, c: w });
        if (x = p ? (l[d] || [])[w] : l[E], !x || x.v == null) {
          g.push("          ");
          continue;
        }
        for (var v = (x.w || (jt(x), x.w) || "").slice(0, 10); v.length < 10; ) v += " ";
        g.push(v + (w === 0 ? " " : ""));
      }
      h.push(g.join(""));
    }
    return h.join(`
`);
  }
  return {
    to_workbook: c,
    to_sheet: f,
    from_sheet: o
  };
}();
function cd(e, t) {
  var r = t || {}, a = !!r.WTF;
  r.WTF = !0;
  try {
    var n = Ao.to_workbook(e, r);
    return r.WTF = a, n;
  } catch (i) {
    if (r.WTF = a, !i.message.match(/SYLK bad record ID/) && a) throw i;
    return Qa.to_workbook(e, t);
  }
}
var Ea = /* @__PURE__ */ function() {
  function e(O, P, R) {
    if (O) {
      kr(O, O.l || 0);
      for (var L = R.Enum || _e; O.l < O.length; ) {
        var Q = O.read_shift(2), fe = L[Q] || L[65535], ce = O.read_shift(2), ie = O.l + ce, te = fe.f && fe.f(O, ce, R);
        if (O.l = ie, P(te, fe, Q)) return;
      }
    }
  }
  function t(O, P) {
    switch (P.type) {
      case "base64":
        return r(Qr(rt(O)), P);
      case "binary":
        return r(Qr(O), P);
      case "buffer":
      case "array":
        return r(O, P);
    }
    throw "Unsupported type " + P.type;
  }
  function r(O, P) {
    if (!O) return O;
    var R = P || {}, L = R.dense ? [] : {}, Q = "Sheet1", fe = "", ce = 0, ie = {}, te = [], Ce = [], b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, Xe = R.sheetRows || 0;
    if (O[2] == 0 && (O[3] == 8 || O[3] == 9) && O.length >= 16 && O[14] == 5 && O[15] === 108)
      throw new Error("Unsupported Works 3 for Mac file");
    if (O[2] == 2)
      R.Enum = _e, e(O, function(xe, fr, nt) {
        switch (nt) {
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
            nt == 14 && (xe[2] & 112) == 112 && (xe[2] & 15) > 1 && (xe[2] & 15) < 15 && (xe[1].z = R.dateNF || ye[14], R.cellDates && (xe[1].t = "d", xe[1].v = Vi(xe[1].v))), R.qpro && xe[3] > ce && (L["!ref"] = Fe(b), ie[Q] = L, te.push(Q), L = R.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, ce = xe[3], Q = fe || "Sheet" + (ce + 1), fe = "");
            var kt = R.dense ? (L[xe[0].r] || [])[xe[0].c] : L[Ee(xe[0])];
            if (kt) {
              kt.t = xe[1].t, kt.v = xe[1].v, xe[1].z != null && (kt.z = xe[1].z), xe[1].f != null && (kt.f = xe[1].f);
              break;
            }
            R.dense ? (L[xe[0].r] || (L[xe[0].r] = []), L[xe[0].r][xe[0].c] = xe[1]) : L[Ee(xe[0])] = xe[1];
            break;
        }
      }, R);
    else if (O[2] == 26 || O[2] == 14)
      R.Enum = ke, O[2] == 14 && (R.qpro = !0, O.l = 0), e(O, function(xe, fr, nt) {
        switch (nt) {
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
            if (xe[3] > ce && (L["!ref"] = Fe(b), ie[Q] = L, te.push(Q), L = R.dense ? [] : {}, b = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, ce = xe[3], Q = "Sheet" + (ce + 1)), Xe > 0 && xe[0].r >= Xe) break;
            R.dense ? (L[xe[0].r] || (L[xe[0].r] = []), L[xe[0].r][xe[0].c] = xe[1]) : L[Ee(xe[0])] = xe[1], b.e.c < xe[0].c && (b.e.c = xe[0].c), b.e.r < xe[0].r && (b.e.r = xe[0].r);
            break;
          case 27:
            xe[14e3] && (Ce[xe[14e3][0]] = xe[14e3][1]);
            break;
          case 1537:
            Ce[xe[0]] = xe[1], xe[0] == ce && (Q = xe[1]);
            break;
        }
      }, R);
    else throw new Error("Unrecognized LOTUS BOF " + O[2]);
    if (L["!ref"] = Fe(b), ie[fe || Q] = L, te.push(fe || Q), !Ce.length) return { SheetNames: te, Sheets: ie };
    for (var Le = {}, je = [], De = 0; De < Ce.length; ++De) ie[te[De]] ? (je.push(Ce[De] || te[De]), Le[Ce[De]] = ie[Ce[De]] || ie[te[De]]) : (je.push(Ce[De]), Le[Ce[De]] = { "!ref": "A1" });
    return { SheetNames: je, Sheets: Le };
  }
  function a(O, P) {
    var R = P || {};
    if (+R.codepage >= 0 && _t(+R.codepage), R.type == "string") throw new Error("Cannot write WK1 to JS string");
    var L = jr(), Q = Ue(O["!ref"]), fe = Array.isArray(O), ce = [];
    le(L, 0, i(1030)), le(L, 6, c(Q));
    for (var ie = Math.min(Q.e.r, 8191), te = Q.s.r; te <= ie; ++te)
      for (var Ce = hr(te), b = Q.s.c; b <= Q.e.c; ++b) {
        te === Q.s.r && (ce[b] = tr(b));
        var Xe = ce[b] + Ce, Le = fe ? (O[te] || [])[b] : O[Xe];
        if (!(!Le || Le.t == "z"))
          if (Le.t == "n")
            (Le.v | 0) == Le.v && Le.v >= -32768 && Le.v <= 32767 ? le(L, 13, x(te, b, Le.v)) : le(L, 14, d(te, b, Le.v));
          else {
            var je = jt(Le);
            le(L, 15, h(te, b, je.slice(0, 239)));
          }
      }
    return le(L, 1), L.end();
  }
  function n(O, P) {
    var R = P || {};
    if (+R.codepage >= 0 && _t(+R.codepage), R.type == "string") throw new Error("Cannot write WK3 to JS string");
    var L = jr();
    le(L, 0, s(O));
    for (var Q = 0, fe = 0; Q < O.SheetNames.length; ++Q) (O.Sheets[O.SheetNames[Q]] || {})["!ref"] && le(L, 27, H(O.SheetNames[Q], fe++));
    var ce = 0;
    for (Q = 0; Q < O.SheetNames.length; ++Q) {
      var ie = O.Sheets[O.SheetNames[Q]];
      if (!(!ie || !ie["!ref"])) {
        for (var te = Ue(ie["!ref"]), Ce = Array.isArray(ie), b = [], Xe = Math.min(te.e.r, 8191), Le = te.s.r; Le <= Xe; ++Le)
          for (var je = hr(Le), De = te.s.c; De <= te.e.c; ++De) {
            Le === te.s.r && (b[De] = tr(De));
            var xe = b[De] + je, fr = Ce ? (ie[Le] || [])[De] : ie[xe];
            if (!(!fr || fr.t == "z"))
              if (fr.t == "n")
                le(L, 23, D(Le, De, ce, fr.v));
              else {
                var nt = jt(fr);
                le(L, 22, k(Le, De, ce, nt.slice(0, 239)));
              }
          }
        ++ce;
      }
    }
    return le(L, 1), L.end();
  }
  function i(O) {
    var P = q(2);
    return P.write_shift(2, O), P;
  }
  function s(O) {
    var P = q(26);
    P.write_shift(2, 4096), P.write_shift(2, 4), P.write_shift(4, 0);
    for (var R = 0, L = 0, Q = 0, fe = 0; fe < O.SheetNames.length; ++fe) {
      var ce = O.SheetNames[fe], ie = O.Sheets[ce];
      if (!(!ie || !ie["!ref"])) {
        ++Q;
        var te = Xr(ie["!ref"]);
        R < te.e.r && (R = te.e.r), L < te.e.c && (L = te.e.c);
      }
    }
    return R > 8191 && (R = 8191), P.write_shift(2, R), P.write_shift(1, Q), P.write_shift(1, L), P.write_shift(2, 0), P.write_shift(2, 0), P.write_shift(1, 1), P.write_shift(1, 2), P.write_shift(4, 0), P.write_shift(4, 0), P;
  }
  function f(O, P, R) {
    var L = { s: { c: 0, r: 0 }, e: { c: 0, r: 0 } };
    return P == 8 && R.qpro ? (L.s.c = O.read_shift(1), O.l++, L.s.r = O.read_shift(2), L.e.c = O.read_shift(1), O.l++, L.e.r = O.read_shift(2), L) : (L.s.c = O.read_shift(2), L.s.r = O.read_shift(2), P == 12 && R.qpro && (O.l += 2), L.e.c = O.read_shift(2), L.e.r = O.read_shift(2), P == 12 && R.qpro && (O.l += 2), L.s.c == 65535 && (L.s.c = L.e.c = L.s.r = L.e.r = 0), L);
  }
  function c(O) {
    var P = q(8);
    return P.write_shift(2, O.s.c), P.write_shift(2, O.s.r), P.write_shift(2, O.e.c), P.write_shift(2, O.e.r), P;
  }
  function o(O, P, R) {
    var L = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0, 0];
    return R.qpro && R.vers != 20768 ? (L[0].c = O.read_shift(1), L[3] = O.read_shift(1), L[0].r = O.read_shift(2), O.l += 2) : (L[2] = O.read_shift(1), L[0].c = O.read_shift(2), L[0].r = O.read_shift(2)), L;
  }
  function l(O, P, R) {
    var L = O.l + P, Q = o(O, P, R);
    if (Q[1].t = "s", R.vers == 20768) {
      O.l++;
      var fe = O.read_shift(1);
      return Q[1].v = O.read_shift(fe, "utf8"), Q;
    }
    return R.qpro && O.l++, Q[1].v = O.read_shift(L - O.l, "cstr"), Q;
  }
  function h(O, P, R) {
    var L = q(7 + R.length);
    L.write_shift(1, 255), L.write_shift(2, P), L.write_shift(2, O), L.write_shift(1, 39);
    for (var Q = 0; Q < L.length; ++Q) {
      var fe = R.charCodeAt(Q);
      L.write_shift(1, fe >= 128 ? 95 : fe);
    }
    return L.write_shift(1, 0), L;
  }
  function u(O, P, R) {
    var L = o(O, P, R);
    return L[1].v = O.read_shift(2, "i"), L;
  }
  function x(O, P, R) {
    var L = q(7);
    return L.write_shift(1, 255), L.write_shift(2, P), L.write_shift(2, O), L.write_shift(2, R, "i"), L;
  }
  function p(O, P, R) {
    var L = o(O, P, R);
    return L[1].v = O.read_shift(8, "f"), L;
  }
  function d(O, P, R) {
    var L = q(13);
    return L.write_shift(1, 255), L.write_shift(2, P), L.write_shift(2, O), L.write_shift(8, R, "f"), L;
  }
  function g(O, P, R) {
    var L = O.l + P, Q = o(O, P, R);
    if (Q[1].v = O.read_shift(8, "f"), R.qpro) O.l = L;
    else {
      var fe = O.read_shift(2);
      N(O.slice(O.l, O.l + fe), Q), O.l += fe;
    }
    return Q;
  }
  function w(O, P, R) {
    var L = P & 32768;
    return P &= -32769, P = (L ? O : 0) + (P >= 8192 ? P - 16384 : P), (L ? "" : "$") + (R ? tr(P) : hr(P));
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
  function N(O, P) {
    kr(O, 0);
    for (var R = [], L = 0, Q = "", fe = "", ce = "", ie = ""; O.l < O.length; ) {
      var te = O[O.l++];
      switch (te) {
        case 0:
          R.push(O.read_shift(8, "f"));
          break;
        case 1:
          fe = w(P[0].c, O.read_shift(2), !0), Q = w(P[0].r, O.read_shift(2), !1), R.push(fe + Q);
          break;
        case 2:
          {
            var Ce = w(P[0].c, O.read_shift(2), !0), b = w(P[0].r, O.read_shift(2), !1);
            fe = w(P[0].c, O.read_shift(2), !0), Q = w(P[0].r, O.read_shift(2), !1), R.push(Ce + b + ":" + fe + Q);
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
            for (var Xe = ""; te = O[O.l++]; ) Xe += String.fromCharCode(te);
            R.push('"' + Xe.replace(/"/g, '""') + '"');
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
          ie = R.pop(), ce = R.pop(), R.push(["AND", "OR"][te - 20] + "(" + ce + "," + ie + ")");
          break;
        default:
          if (te < 32 && v[te])
            ie = R.pop(), ce = R.pop(), R.push(ce + v[te] + ie);
          else if (E[te]) {
            if (L = E[te][1], L == 69 && (L = O[O.l++]), L > R.length) {
              console.error("WK1 bad formula parse 0x" + te.toString(16) + ":|" + R.join("|") + "|");
              return;
            }
            var Le = R.slice(-L);
            R.length -= L, R.push(E[te][0] + "(" + Le.join(",") + ")");
          } else return te <= 7 ? console.error("WK1 invalid opcode " + te.toString(16)) : te <= 24 ? console.error("WK1 unsupported op " + te.toString(16)) : te <= 30 ? console.error("WK1 invalid opcode " + te.toString(16)) : te <= 115 ? console.error("WK1 unsupported function opcode " + te.toString(16)) : console.error("WK1 unrecognized opcode " + te.toString(16));
      }
    }
    R.length == 1 ? P[1].f = "" + R[0] : console.error("WK1 bad formula parse |" + R.join("|") + "|");
  }
  function S(O) {
    var P = [{ c: 0, r: 0 }, { t: "n", v: 0 }, 0];
    return P[0].r = O.read_shift(2), P[3] = O[O.l++], P[0].c = O[O.l++], P;
  }
  function I(O, P) {
    var R = S(O);
    return R[1].t = "s", R[1].v = O.read_shift(P - 4, "cstr"), R;
  }
  function k(O, P, R, L) {
    var Q = q(6 + L.length);
    Q.write_shift(2, O), Q.write_shift(1, R), Q.write_shift(1, P), Q.write_shift(1, 39);
    for (var fe = 0; fe < L.length; ++fe) {
      var ce = L.charCodeAt(fe);
      Q.write_shift(1, ce >= 128 ? 95 : ce);
    }
    return Q.write_shift(1, 0), Q;
  }
  function U(O, P) {
    var R = S(O);
    R[1].v = O.read_shift(2);
    var L = R[1].v >> 1;
    if (R[1].v & 1)
      switch (L & 7) {
        case 0:
          L = (L >> 3) * 5e3;
          break;
        case 1:
          L = (L >> 3) * 500;
          break;
        case 2:
          L = (L >> 3) / 20;
          break;
        case 3:
          L = (L >> 3) / 200;
          break;
        case 4:
          L = (L >> 3) / 2e3;
          break;
        case 5:
          L = (L >> 3) / 2e4;
          break;
        case 6:
          L = (L >> 3) / 16;
          break;
        case 7:
          L = (L >> 3) / 64;
          break;
      }
    return R[1].v = L, R;
  }
  function C(O, P) {
    var R = S(O), L = O.read_shift(4), Q = O.read_shift(4), fe = O.read_shift(2);
    if (fe == 65535)
      return L === 0 && Q === 3221225472 ? (R[1].t = "e", R[1].v = 15) : L === 0 && Q === 3489660928 ? (R[1].t = "e", R[1].v = 42) : R[1].v = 0, R;
    var ce = fe & 32768;
    return fe = (fe & 32767) - 16446, R[1].v = (1 - ce * 2) * (Q * Math.pow(2, fe + 32) + L * Math.pow(2, fe)), R;
  }
  function D(O, P, R, L) {
    var Q = q(14);
    if (Q.write_shift(2, O), Q.write_shift(1, R), Q.write_shift(1, P), L == 0)
      return Q.write_shift(4, 0), Q.write_shift(4, 0), Q.write_shift(2, 65535), Q;
    var fe = 0, ce = 0, ie = 0, te = 0;
    return L < 0 && (fe = 1, L = -L), ce = Math.log2(L) | 0, L /= Math.pow(2, ce - 31), te = L >>> 0, te & 2147483648 || (L /= 2, ++ce, te = L >>> 0), L -= te, te |= 2147483648, te >>>= 0, L *= Math.pow(2, 32), ie = L >>> 0, Q.write_shift(4, ie), Q.write_shift(4, te), ce += 16383 + (fe ? 32768 : 0), Q.write_shift(2, ce), Q;
  }
  function M(O, P) {
    var R = C(O);
    return O.l += P - 14, R;
  }
  function B(O, P) {
    var R = S(O), L = O.read_shift(4);
    return R[1].v = L >> 6, R;
  }
  function Y(O, P) {
    var R = S(O), L = O.read_shift(8, "f");
    return R[1].v = L, R;
  }
  function he(O, P) {
    var R = Y(O);
    return O.l += P - 10, R;
  }
  function W(O, P) {
    return O[O.l + P - 1] == 0 ? O.read_shift(P, "cstr") : "";
  }
  function ee(O, P) {
    var R = O[O.l++];
    R > P - 1 && (R = P - 1);
    for (var L = ""; L.length < R; ) L += String.fromCharCode(O[O.l++]);
    return L;
  }
  function ae(O, P, R) {
    if (!(!R.qpro || P < 21)) {
      var L = O.read_shift(1);
      O.l += 17, O.l += 1, O.l += 2;
      var Q = O.read_shift(P - 21, "cstr");
      return [L, Q];
    }
  }
  function Re(O, P) {
    for (var R = {}, L = O.l + P; O.l < L; ) {
      var Q = O.read_shift(2);
      if (Q == 14e3) {
        for (R[Q] = [0, ""], R[Q][0] = O.read_shift(2); O[O.l]; )
          R[Q][1] += String.fromCharCode(O[O.l]), O.l++;
        O.l++;
      }
    }
    return R;
  }
  function H(O, P) {
    var R = q(5 + O.length);
    R.write_shift(2, 14e3), R.write_shift(2, P);
    for (var L = 0; L < O.length; ++L) {
      var Q = O.charCodeAt(L);
      R[R.l++] = Q > 127 ? 95 : Q;
    }
    return R[R.l++] = 0, R;
  }
  var _e = {
    /*::[*/
    0: { n: "BOF", f: pr },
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
    to_workbook: t
  };
}();
function od(e) {
  var t = {}, r = e.match(Pr), a = 0, n = !1;
  if (r) for (; a != r.length; ++a) {
    var i = Te(r[a]);
    switch (i[0].replace(/\w*:/g, "")) {
      case "<condense":
        break;
      case "<extend":
        break;
      case "<shadow":
        if (!i.val) break;
      case "<shadow>":
      case "<shadow/>":
        t.shadow = 1;
        break;
      case "</shadow>":
        break;
      case "<charset":
        if (i.val == "1") break;
        t.cp = Rs[parseInt(i.val, 10)];
        break;
      case "<outline":
        if (!i.val) break;
      case "<outline>":
      case "<outline/>":
        t.outline = 1;
        break;
      case "</outline>":
        break;
      case "<rFont":
        t.name = i.val;
        break;
      case "<sz":
        t.sz = i.val;
        break;
      case "<strike":
        if (!i.val) break;
      case "<strike>":
      case "<strike/>":
        t.strike = 1;
        break;
      case "</strike>":
        break;
      case "<u":
        if (!i.val) break;
        switch (i.val) {
          case "double":
            t.uval = "double";
            break;
          case "singleAccounting":
            t.uval = "single-accounting";
            break;
          case "doubleAccounting":
            t.uval = "double-accounting";
            break;
        }
      case "<u>":
      case "<u/>":
        t.u = 1;
        break;
      case "</u>":
        break;
      case "<b":
        if (i.val == "0") break;
      case "<b>":
      case "<b/>":
        t.b = 1;
        break;
      case "</b>":
        break;
      case "<i":
        if (i.val == "0") break;
      case "<i>":
      case "<i/>":
        t.i = 1;
        break;
      case "</i>":
        break;
      case "<color":
        i.rgb && (t.color = i.rgb.slice(2, 8));
        break;
      case "<color>":
      case "<color/>":
      case "</color>":
        break;
      case "<family":
        t.family = i.val;
        break;
      case "<family>":
      case "<family/>":
      case "</family>":
        break;
      case "<vertAlign":
        t.valign = i.val;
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
  return t;
}
var ld = /* @__PURE__ */ function() {
  var e = Pn("t"), t = Pn("rPr");
  function r(i) {
    var s = i.match(e);
    if (!s) return { t: "s", v: "" };
    var f = { t: "s", v: Me(s[1]) }, c = i.match(t);
    return c && (f.s = od(c[1])), f;
  }
  var a = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
  return function(s) {
    return s.replace(a, "").split(n).map(r).filter(function(f) {
      return f.v;
    });
  };
}(), hd = /* @__PURE__ */ function() {
  var t = /(\r\n|\n)/g;
  function r(n, i, s) {
    var f = [];
    n.u && f.push("text-decoration: underline;"), n.uval && f.push("text-underline-style:" + n.uval + ";"), n.sz && f.push("font-size:" + n.sz + "pt;"), n.outline && f.push("text-effect: outline;"), n.shadow && f.push("text-shadow: auto;"), i.push('<span style="' + f.join("") + '">'), n.b && (i.push("<b>"), s.push("</b>")), n.i && (i.push("<i>"), s.push("</i>")), n.strike && (i.push("<s>"), s.push("</s>"));
    var c = n.valign || "";
    return c == "superscript" || c == "super" ? c = "sup" : c == "subscript" && (c = "sub"), c != "" && (i.push("<" + c + ">"), s.push("</" + c + ">")), s.push("</span>"), n;
  }
  function a(n) {
    var i = [[], n.v, []];
    return n.v ? (n.s && r(n.s, i[0], i[2]), i[0].join("") + i[1].replace(t, "<br/>") + i[2].join("")) : "";
  }
  return function(i) {
    return i.map(a).join("");
  };
}(), ud = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g, xd = /<(?:\w+:)?r>/, dd = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function i0(e, t) {
  var r = t ? t.cellHTML : !0, a = {};
  return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (a.t = Me(Ge(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || "")), a.r = Ge(e), r && (a.h = Gs(a.t))) : (
    /*y = */
    e.match(xd) && (a.r = Ge(e), a.t = Me(Ge((e.replace(dd, "").match(ud) || []).join("").replace(Pr, ""))), r && (a.h = hd(ld(a.r))))
  ), a) : { t: "" };
}
var pd = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/, gd = /<(?:\w+:)?(?:si|sstItem)>/g, md = /<\/(?:\w+:)?(?:si|sstItem)>/;
function vd(e, t) {
  var r = [], a = "";
  if (!e) return r;
  var n = e.match(pd);
  if (n) {
    a = n[2].replace(gd, "").split(md);
    for (var i = 0; i != a.length; ++i) {
      var s = i0(a[i].trim(), t);
      s != null && (r[r.length] = s);
    }
    n = Te(n[1]), r.Count = n.count, r.Unique = n.uniqueCount;
  }
  return r;
}
var wd = /^\s|\s$|[\t\n\r]/;
function Co(e, t) {
  if (!t.bookSST) return "";
  var r = [ur];
  r[r.length] = oe("sst", null, {
    xmlns: Ia[0],
    count: e.Count,
    uniqueCount: e.Unique
  });
  for (var a = 0; a != e.length; ++a)
    if (e[a] != null) {
      var n = e[a], i = "<si>";
      n.r ? i += n.r : (i += "<t", n.t || (n.t = ""), n.t.match(wd) && (i += ' xml:space="preserve"'), i += ">" + ze(n.t) + "</t>"), i += "</si>", r[r.length] = i;
    }
  return r.length > 2 && (r[r.length] = "</sst>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function _d(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function yd(e, t) {
  var r = [], a = !1;
  return Kt(e, function(i, s, f) {
    switch (f) {
      case 159:
        r.Count = i[0], r.Unique = i[1];
        break;
      case 19:
        r.push(i);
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
        if (s.T, !a || t.WTF) throw new Error("Unexpected record 0x" + f.toString(16));
    }
  }), r;
}
function Ed(e, t) {
  return t || (t = q(8)), t.write_shift(4, e.Count), t.write_shift(4, e.Unique), t;
}
var Sd = Bu;
function Td(e) {
  var t = jr();
  re(t, 159, Ed(e));
  for (var r = 0; r < e.length; ++r) re(t, 19, Sd(e[r]));
  return re(
    t,
    160
    /* BrtEndSst */
  ), t.end();
}
function Oo(e) {
  for (var t = [], r = e.split(""), a = 0; a < r.length; ++a) t[a] = r[a].charCodeAt(0);
  return t;
}
function zt(e, t) {
  var r = {};
  return r.Major = e.read_shift(2), r.Minor = e.read_shift(2), t >= 4 && (e.l += t - 4), r;
}
function kd(e) {
  var t = {};
  return t.id = e.read_shift(0, "lpp4"), t.R = zt(e, 4), t.U = zt(e, 4), t.W = zt(e, 4), t;
}
function Ad(e) {
  for (var t = e.read_shift(4), r = e.l + t - 4, a = {}, n = e.read_shift(4), i = []; n-- > 0; ) i.push({ t: e.read_shift(4), v: e.read_shift(0, "lpp4") });
  if (a.name = e.read_shift(0, "lpp4"), a.comps = i, e.l != r) throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + r);
  return a;
}
function Fd(e) {
  var t = [];
  e.l += 4;
  for (var r = e.read_shift(4); r-- > 0; ) t.push(Ad(e));
  return t;
}
function bd(e) {
  var t = [];
  e.l += 4;
  for (var r = e.read_shift(4); r-- > 0; ) t.push(e.read_shift(0, "lpp4"));
  return t;
}
function Cd(e) {
  var t = {};
  return e.read_shift(4), e.l += 4, t.id = e.read_shift(0, "lpp4"), t.name = e.read_shift(0, "lpp4"), t.R = zt(e, 4), t.U = zt(e, 4), t.W = zt(e, 4), t;
}
function Od(e) {
  var t = Cd(e);
  if (t.ename = e.read_shift(0, "8lpp4"), t.blksz = e.read_shift(4), t.cmode = e.read_shift(4), e.read_shift(4) != 4) throw new Error("Bad !Primary record");
  return t;
}
function Io(e, t) {
  var r = e.l + t, a = {};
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
  return a.AlgIDHash = e.read_shift(4), a.KeySize = e.read_shift(4), a.ProviderType = e.read_shift(4), e.l += 8, a.CSPName = e.read_shift(r - e.l >> 1, "utf16le"), e.l = r, a;
}
function No(e, t) {
  var r = {}, a = e.l + t;
  return e.l += 4, r.Salt = e.slice(e.l, e.l + 16), e.l += 16, r.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), r.VerifierHash = e.slice(e.l, a), e.l = a, r;
}
function Id(e) {
  var t = zt(e);
  switch (t.Minor) {
    case 2:
      return [t.Minor, Nd(e)];
    case 3:
      return [t.Minor, Bd()];
    case 4:
      return [t.Minor, Dd(e)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + t.Minor);
}
function Nd(e) {
  var t = e.read_shift(4);
  if ((t & 63) != 36) throw new Error("EncryptionInfo mismatch");
  var r = e.read_shift(4), a = Io(e, r), n = No(e, e.length - e.l);
  return { t: "Std", h: a, v: n };
}
function Bd() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function Dd(e) {
  var t = ["saltSize", "blockSize", "keyBits", "hashSize", "cipherAlgorithm", "cipherChaining", "hashAlgorithm", "saltValue"];
  e.l += 4;
  var r = e.read_shift(e.length - e.l, "utf8"), a = {};
  return r.replace(Pr, function(i) {
    var s = Te(i);
    switch (Nt(s[0])) {
      case "<?xml":
        break;
      case "<encryption":
      case "</encryption>":
        break;
      case "<keyData":
        t.forEach(function(f) {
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
function Rd(e, t) {
  var r = {}, a = r.EncryptionVersionInfo = zt(e, 4);
  if (t -= 4, a.Minor != 2) throw new Error("unrecognized minor version code: " + a.Minor);
  if (a.Major > 4 || a.Major < 2) throw new Error("unrecognized major version code: " + a.Major);
  r.Flags = e.read_shift(4), t -= 4;
  var n = e.read_shift(4);
  return t -= 4, r.EncryptionHeader = Io(e, n), t -= n, r.EncryptionVerifier = No(e, t), r;
}
function Ld(e) {
  var t = {}, r = t.EncryptionVersionInfo = zt(e, 4);
  if (r.Major != 1 || r.Minor != 1) throw "unrecognized version code " + r.Major + " : " + r.Minor;
  return t.Salt = e.read_shift(16), t.EncryptedVerifier = e.read_shift(16), t.EncryptedVerifierHash = e.read_shift(16), t;
}
function s0(e) {
  var t = 0, r, a = Oo(e), n = a.length + 1, i, s, f, c, o;
  for (r = ia(n), r[0] = a.length, i = 1; i != n; ++i) r[i] = a[i - 1];
  for (i = n - 1; i >= 0; --i)
    s = r[i], f = t & 16384 ? 1 : 0, c = t << 1 & 32767, o = f | c, t = o ^ s;
  return t ^ 52811;
}
var Bo = /* @__PURE__ */ function() {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0], t = [57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287, 34041, 10252, 43370, 20163], r = [44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267, 50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885, 1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821, 43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791, 40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592, 63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697, 3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388, 60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251, 34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516, 33032, 4657, 9314, 18628], a = function(s) {
    return (s / 2 | s * 128) & 255;
  }, n = function(s, f) {
    return a(s ^ f);
  }, i = function(s) {
    for (var f = t[s.length - 1], c = 104, o = s.length - 1; o >= 0; --o)
      for (var l = s[o], h = 0; h != 7; ++h)
        l & 64 && (f ^= r[c]), l *= 2, --c;
    return f;
  };
  return function(s) {
    for (var f = Oo(s), c = i(f), o = f.length, l = ia(16), h = 0; h != 16; ++h) l[h] = 0;
    var u, x, p;
    for ((o & 1) === 1 && (u = c >> 8, l[o] = n(e[0], u), --o, u = c & 255, x = f[f.length - 1], l[o] = n(x, u)); o > 0; )
      --o, u = c >> 8, l[o] = n(f[o], u), --o, u = c & 255, l[o] = n(f[o], u);
    for (o = 15, p = 15 - f.length; p > 0; )
      u = c >> 8, l[o] = n(e[p], u), --o, --p, u = c & 255, l[o] = n(f[o], u), --o, --p;
    return l;
  };
}(), Pd = function(e, t, r, a, n) {
  n || (n = t), a || (a = Bo(e));
  var i, s;
  for (i = 0; i != t.length; ++i)
    s = t[i], s ^= a[r], s = (s >> 5 | s << 3) & 255, n[i] = s, ++r;
  return [n, r, a];
}, Md = function(e) {
  var t = 0, r = Bo(e);
  return function(a) {
    var n = Pd("", a, t, r);
    return t = n[1], n[0];
  };
};
function Ud(e, t, r, a) {
  var n = { key: pr(e), verificationBytes: pr(e) };
  return r.password && (n.verifier = s0(r.password)), a.valid = n.verificationBytes === n.verifier, a.valid && (a.insitu = Md(r.password)), n;
}
function Wd(e, t, r) {
  var a = r || {};
  return a.Info = e.read_shift(2), e.l -= 2, a.Info === 1 ? a.Data = Ld(e) : a.Data = Rd(e, t), a;
}
function Hd(e, t, r) {
  var a = { Type: r.biff >= 8 ? e.read_shift(2) : 0 };
  return a.Type ? Wd(e, t - 2, a) : Ud(e, r.biff >= 8 ? t : t - 2, r, a), a;
}
var Do = /* @__PURE__ */ function() {
  function e(n, i) {
    switch (i.type) {
      case "base64":
        return t(rt(n), i);
      case "binary":
        return t(n, i);
      case "buffer":
        return t(Oe && Buffer.isBuffer(n) ? n.toString("binary") : ha(n), i);
      case "array":
        return t(ka(n), i);
    }
    throw new Error("Unrecognized type " + i.type);
  }
  function t(n, i) {
    var s = i || {}, f = s.dense ? [] : {}, c = n.match(/\\trowd.*?\\row\b/g);
    if (!c.length) throw new Error("RTF missing table");
    var o = { s: { c: 0, r: 0 }, e: { c: 0, r: c.length - 1 } };
    return c.forEach(function(l, h) {
      Array.isArray(f) && (f[h] = []);
      for (var u = /\\\w+\b/g, x = 0, p, d = -1; p = u.exec(l); ) {
        switch (p[0]) {
          case "\\cell":
            var g = l.slice(x, u.lastIndex - p[0].length);
            if (g[0] == " " && (g = g.slice(1)), ++d, g.length) {
              var w = { v: g, t: "s" };
              Array.isArray(f) ? f[h][d] = w : f[Ee({ r: h, c: d })] = w;
            }
            break;
        }
        x = u.lastIndex;
      }
      d > o.e.c && (o.e.c = d);
    }), f["!ref"] = Fe(o), f;
  }
  function r(n, i) {
    return ua(e(n, i), i);
  }
  function a(n) {
    for (var i = ["{\\rtf1\\ansi"], s = Ue(n["!ref"]), f, c = Array.isArray(n), o = s.s.r; o <= s.e.r; ++o) {
      i.push("\\trowd\\trautofit1");
      for (var l = s.s.c; l <= s.e.c; ++l) i.push("\\cellx" + (l + 1));
      for (i.push("\\pard\\intbl"), l = s.s.c; l <= s.e.c; ++l) {
        var h = Ee({ r: o, c: l });
        f = c ? (n[o] || [])[l] : n[h], !(!f || f.v == null && (!f.f || f.F)) && (i.push(" " + (f.w || (jt(f), f.w))), i.push("\\cell"));
      }
      i.push("\\pard\\intbl\\row");
    }
    return i.join("") + "}";
  }
  return {
    to_workbook: r,
    to_sheet: e,
    from_sheet: a
  };
}();
function Vd(e) {
  var t = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)];
}
function Hn(e) {
  for (var t = 0, r = 1; t != 3; ++t) r = r * 256 + (e[t] > 255 ? 255 : e[t] < 0 ? 0 : e[t]);
  return r.toString(16).toUpperCase().slice(1);
}
function $d(e) {
  var t = e[0] / 255, r = e[1] / 255, a = e[2] / 255, n = Math.max(t, r, a), i = Math.min(t, r, a), s = n - i;
  if (s === 0) return [0, 0, t];
  var f = 0, c = 0, o = n + i;
  switch (c = s / (o > 1 ? 2 - o : o), n) {
    case t:
      f = ((r - a) / s + 6) % 6;
      break;
    case r:
      f = (a - t) / s + 2;
      break;
    case a:
      f = (t - r) / s + 4;
      break;
  }
  return [f / 6, c, o / 2];
}
function zd(e) {
  var t = e[0], r = e[1], a = e[2], n = r * 2 * (a < 0.5 ? a : 1 - a), i = a - n / 2, s = [i, i, i], f = 6 * t, c;
  if (r !== 0) switch (f | 0) {
    case 0:
    case 6:
      c = n * f, s[0] += n, s[1] += c;
      break;
    case 1:
      c = n * (2 - f), s[0] += c, s[1] += n;
      break;
    case 2:
      c = n * (f - 2), s[1] += n, s[2] += c;
      break;
    case 3:
      c = n * (4 - f), s[1] += c, s[2] += n;
      break;
    case 4:
      c = n * (f - 4), s[2] += n, s[0] += c;
      break;
    case 5:
      c = n * (6 - f), s[2] += c, s[0] += n;
      break;
  }
  for (var o = 0; o != 3; ++o) s[o] = Math.round(s[o] * 255);
  return s;
}
function Ni(e, t) {
  if (t === 0) return e;
  var r = $d(Vd(e));
  return t < 0 ? r[2] = r[2] * (1 + t) : r[2] = 1 - (1 - r[2]) * (1 - t), Hn(zd(r));
}
var Ro = 6, Gd = 15, jd = 1, Nr = Ro;
function Vn(e) {
  return Math.floor((e + Math.round(128 / Nr) / 256) * Nr);
}
function $n(e) {
  return Math.floor((e - 5) / Nr * 100 + 0.5) / 100;
}
function Bi(e) {
  return Math.round((e * Nr + 5) / Nr * 256) / 256;
}
function is(e) {
  return Bi($n(Vn(e)));
}
function f0(e) {
  var t = Math.abs(e - is(e)), r = Nr;
  if (t > 5e-3) for (Nr = jd; Nr < Gd; ++Nr) Math.abs(e - is(e)) <= t && (t = Math.abs(e - is(e)), r = Nr);
  Nr = r;
}
function sa(e) {
  e.width ? (e.wpx = Vn(e.width), e.wch = $n(e.wpx), e.MDW = Nr) : e.wpx ? (e.wch = $n(e.wpx), e.width = Bi(e.wch), e.MDW = Nr) : typeof e.wch == "number" && (e.width = Bi(e.wch), e.wpx = Vn(e.width), e.MDW = Nr), e.customWidth && delete e.customWidth;
}
var Xd = 96, Lo = Xd;
function zn(e) {
  return e * 96 / Lo;
}
function en(e) {
  return e * Lo / 96;
}
var Yd = {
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
function Kd(e, t, r, a) {
  t.Borders = [];
  var n = {}, i = !1;
  (e[0].match(Pr) || []).forEach(function(s) {
    var f = Te(s);
    switch (Nt(f[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        n = /*::(*/
        {}, f.diagonalUp && (n.diagonalUp = Ke(f.diagonalUp)), f.diagonalDown && (n.diagonalDown = Ke(f.diagonalDown)), t.Borders.push(n);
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
function Jd(e, t, r, a) {
  t.Fills = [];
  var n = {}, i = !1;
  (e[0].match(Pr) || []).forEach(function(s) {
    var f = Te(s);
    switch (Nt(f[0])) {
      case "<fills":
      case "<fills>":
      case "</fills>":
        break;
      case "<fill>":
      case "<fill":
      case "<fill/>":
        n = {}, t.Fills.push(n);
        break;
      case "</fill>":
        break;
      case "<gradientFill>":
        break;
      case "<gradientFill":
      case "</gradientFill>":
        t.Fills.push(n), n = {};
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
function qd(e, t, r, a) {
  t.Fonts = [];
  var n = {}, i = !1;
  (e[0].match(Pr) || []).forEach(function(s) {
    var f = Te(s);
    switch (Nt(f[0])) {
      case "<fonts":
      case "<fonts>":
      case "</fonts>":
        break;
      case "<font":
      case "<font>":
        break;
      case "</font>":
      case "<font/>":
        t.Fonts.push(n), n = {};
        break;
      case "<name":
        f.val && (n.name = Ge(f.val));
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        n.bold = f.val ? Ke(f.val) : 1;
        break;
      case "<b/>":
        n.bold = 1;
        break;
      case "<i":
        n.italic = f.val ? Ke(f.val) : 1;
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
        n.strike = f.val ? Ke(f.val) : 1;
        break;
      case "<strike/>":
        n.strike = 1;
        break;
      case "<outline":
        n.outline = f.val ? Ke(f.val) : 1;
        break;
      case "<outline/>":
        n.outline = 1;
        break;
      case "<shadow":
        n.shadow = f.val ? Ke(f.val) : 1;
        break;
      case "<shadow/>":
        n.shadow = 1;
        break;
      case "<condense":
        n.condense = f.val ? Ke(f.val) : 1;
        break;
      case "<condense/>":
        n.condense = 1;
        break;
      case "<extend":
        n.extend = f.val ? Ke(f.val) : 1;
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
        f.codepage = Rs[parseInt(f.val, 10)];
        break;
      case "<color":
        if (n.color || (n.color = {}), f.auto && (n.color.auto = Ke(f.auto)), f.rgb) n.color.rgb = f.rgb.slice(-6);
        else if (f.indexed) {
          n.color.index = parseInt(f.indexed, 10);
          var c = _a[n.color.index];
          n.color.index == 81 && (c = _a[1]), c || (c = _a[1]), n.color.rgb = c[0].toString(16) + c[1].toString(16) + c[2].toString(16);
        } else f.theme && (n.color.theme = parseInt(f.theme, 10), f.tint && (n.color.tint = parseFloat(f.tint)), f.theme && r.themeElements && r.themeElements.clrScheme && (n.color.rgb = Ni(r.themeElements.clrScheme[n.color.theme].rgb, n.color.tint || 0)));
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
function Zd(e, t, r) {
  t.NumberFmt = [];
  for (var a = sr(ye), n = 0; n < a.length; ++n) t.NumberFmt[a[n]] = ye[a[n]];
  var i = e[0].match(Pr);
  if (i)
    for (n = 0; n < i.length; ++n) {
      var s = Te(i[n]);
      switch (Nt(s[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          {
            var f = Me(Ge(s.formatCode)), c = parseInt(s.numFmtId, 10);
            if (t.NumberFmt[c] = f, c > 0) {
              if (c > 392) {
                for (c = 392; c > 60 && t.NumberFmt[c] != null; --c) ;
                t.NumberFmt[c] = f;
              }
              $t(f, c);
            }
          }
          break;
        case "</numFmt>":
          break;
        default:
          if (r.WTF) throw new Error("unrecognized " + s[0] + " in numFmts");
      }
    }
}
function Qd(e) {
  var t = ["<numFmts>"];
  return [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(r) {
    for (var a = r[0]; a <= r[1]; ++a) e[a] != null && (t[t.length] = oe("numFmt", null, { numFmtId: a, formatCode: ze(e[a]) }));
  }), t.length === 1 ? "" : (t[t.length] = "</numFmts>", t[0] = oe("numFmts", null, { count: t.length - 2 }).replace("/>", ">"), t.join(""));
}
var pi = ["numFmtId", "fillId", "fontId", "borderId", "xfId"], gi = ["applyAlignment", "applyBorder", "applyFill", "applyFont", "applyNumberFormat", "applyProtection", "pivotButton", "quotePrefix"];
function ep(e, t, r) {
  t.CellXf = [];
  var a, n = !1;
  (e[0].match(Pr) || []).forEach(function(i) {
    var s = Te(i), f = 0;
    switch (Nt(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        for (a = s, delete a[0], f = 0; f < pi.length; ++f) a[pi[f]] && (a[pi[f]] = parseInt(a[pi[f]], 10));
        for (f = 0; f < gi.length; ++f) a[gi[f]] && (a[gi[f]] = Ke(a[gi[f]]));
        if (t.NumberFmt && a.numFmtId > 392) {
          for (f = 392; f > 60; --f) if (t.NumberFmt[a.numFmtId] == t.NumberFmt[f]) {
            a.numFmtId = f;
            break;
          }
        }
        t.CellXf.push(a);
        break;
      case "</xf>":
        break;
      case "<alignment":
      case "<alignment/>":
        var c = {};
        s.vertical && (c.vertical = s.vertical), s.horizontal && (c.horizontal = s.horizontal), s.textRotation != null && (c.textRotation = s.textRotation), s.indent && (c.indent = s.indent), s.wrapText && (c.wrapText = Ke(s.wrapText)), a.alignment = c;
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
        if (r && r.WTF && !n)
          throw new Error("unrecognized " + s[0] + " in cellXfs");
    }
  });
}
function rp(e) {
  var t = [];
  return t[t.length] = oe("cellXfs", null), e.forEach(function(r) {
    t[t.length] = oe("xf", null, r);
  }), t[t.length] = "</cellXfs>", t.length === 2 ? "" : (t[0] = oe("cellXfs", null, { count: t.length - 2 }).replace("/>", ">"), t.join(""));
}
var tp = /* @__PURE__ */ function() {
  var t = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/, r = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/, a = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/, n = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/, i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function(f, c, o) {
    var l = {};
    if (!f) return l;
    f = f.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
    var h;
    return (h = f.match(t)) && Zd(h, l, o), (h = f.match(n)) && qd(h, l, c, o), (h = f.match(a)) && Jd(h, l, c, o), (h = f.match(i)) && Kd(h, l, c, o), (h = f.match(r)) && ep(h, l, o), l;
  };
}();
function Po(e, t) {
  var r = [ur, oe("styleSheet", null, {
    xmlns: Ia[0],
    "xmlns:vt": vr.vt
  })], a;
  return e.SSF && (a = Qd(e.SSF)) != null && (r[r.length] = a), r[r.length] = '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>', r[r.length] = '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>', r[r.length] = '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>', r[r.length] = '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>', (a = rp(t.cellXfs)) && (r[r.length] = a), r[r.length] = '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>', r[r.length] = '<dxfs count="0"/>', r[r.length] = '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>', r.length > 2 && (r[r.length] = "</styleSheet>", r[1] = r[1].replace("/>", ">")), r.join("");
}
function ap(e, t) {
  var r = e.read_shift(2), a = Rr(e);
  return [r, a];
}
function np(e, t, r) {
  r || (r = q(6 + 4 * t.length)), r.write_shift(2, e), Sr(t, r);
  var a = r.length > r.l ? r.slice(0, r.l) : r;
  return r.l == null && (r.l = r.length), a;
}
function ip(e, t, r) {
  var a = {};
  a.sz = e.read_shift(2) / 20;
  var n = Wu(e);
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
  var c = e.read_shift(1);
  switch (c > 0 && (a.charset = c), e.l++, a.color = Uu(e), e.read_shift(1)) {
    case 1:
      a.scheme = "major";
      break;
    case 2:
      a.scheme = "minor";
      break;
  }
  return a.name = Rr(e), a;
}
function sp(e, t) {
  t || (t = q(25 + 4 * 32)), t.write_shift(2, e.sz * 20), Hu(e, t), t.write_shift(2, e.bold ? 700 : 400);
  var r = 0;
  e.vertAlign == "superscript" ? r = 1 : e.vertAlign == "subscript" && (r = 2), t.write_shift(2, r), t.write_shift(1, e.underline || 0), t.write_shift(1, e.family || 0), t.write_shift(1, e.charset || 0), t.write_shift(1, 0), Ci(e.color, t);
  var a = 0;
  return a = 2, t.write_shift(1, a), Sr(e.name, t), t.length > t.l ? t.slice(0, t.l) : t;
}
var fp = [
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
], ss, cp = Lr;
function Cf(e, t) {
  t || (t = q(4 * 3 + 8 * 7 + 16 * 1)), ss || (ss = Wi(fp));
  var r = ss[e.patternType];
  r == null && (r = 40), t.write_shift(4, r);
  var a = 0;
  if (r != 40)
    for (Ci({ auto: 1 }, t), Ci({ auto: 1 }, t); a < 12; ++a) t.write_shift(4, 0);
  else {
    for (; a < 4; ++a) t.write_shift(4, 0);
    for (; a < 12; ++a) t.write_shift(4, 0);
  }
  return t.length > t.l ? t.slice(0, t.l) : t;
}
function op(e, t) {
  var r = e.l + t, a = e.read_shift(2), n = e.read_shift(2);
  return e.l = r, { ixfe: a, numFmtId: n };
}
function Mo(e, t, r) {
  r || (r = q(16)), r.write_shift(2, t || 0), r.write_shift(2, e.numFmtId || 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(1, 0), r.write_shift(1, 0);
  var a = 0;
  return r.write_shift(1, a), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(1, 0), r;
}
function vn(e, t) {
  return t || (t = q(10)), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
var lp = Lr;
function hp(e, t) {
  return t || (t = q(51)), t.write_shift(1, 0), vn(null, t), vn(null, t), vn(null, t), vn(null, t), vn(null, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function up(e, t) {
  return t || (t = q(12 + 4 * 10)), t.write_shift(4, e.xfId), t.write_shift(2, 1), t.write_shift(1, 0), t.write_shift(1, 0), bi(e.name || "", t), t.length > t.l ? t.slice(0, t.l) : t;
}
function xp(e, t, r) {
  var a = q(2052);
  return a.write_shift(4, e), bi(t, a), bi(r, a), a.length > a.l ? a.slice(0, a.l) : a;
}
function dp(e, t, r) {
  var a = {};
  a.NumberFmt = [];
  for (var n in ye) a.NumberFmt[n] = ye[n];
  a.CellXf = [], a.Fonts = [];
  var i = [], s = !1;
  return Kt(e, function(c, o, l) {
    switch (l) {
      case 44:
        a.NumberFmt[c[0]] = c[1], $t(c[1], c[0]);
        break;
      case 43:
        a.Fonts.push(c), c.color.theme != null && t && t.themeElements && t.themeElements.clrScheme && (c.color.rgb = Ni(t.themeElements.clrScheme[c.color.theme].rgb, c.color.tint || 0));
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
        if (o.T > 0) i.push(l);
        else if (o.T < 0) i.pop();
        else if (!s || r.WTF && i[i.length - 1] != 37) throw new Error("Unexpected record 0x" + l.toString(16));
    }
  }), a;
}
function pp(e, t) {
  if (t) {
    var r = 0;
    [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) t[n] != null && ++r;
    }), r != 0 && (re(e, 615, Tt(r)), [[5, 8], [23, 26], [41, 44], [
      /*63*/
      50,
      /*66],[164,*/
      392
    ]].forEach(function(a) {
      for (var n = a[0]; n <= a[1]; ++n) t[n] != null && re(e, 44, np(n, t[n]));
    }), re(
      e,
      616
      /* BrtEndFmts */
    ));
  }
}
function gp(e) {
  var t = 1;
  re(e, 611, Tt(t)), re(e, 43, sp({
    sz: 12,
    color: { theme: 1 },
    name: "Calibri",
    family: 2
  })), re(
    e,
    612
    /* BrtEndFonts */
  );
}
function mp(e) {
  var t = 2;
  re(e, 603, Tt(t)), re(e, 45, Cf({ patternType: "none" })), re(e, 45, Cf({ patternType: "gray125" })), re(
    e,
    604
    /* BrtEndFills */
  );
}
function vp(e) {
  var t = 1;
  re(e, 613, Tt(t)), re(e, 46, hp()), re(
    e,
    614
    /* BrtEndBorders */
  );
}
function wp(e) {
  var t = 1;
  re(e, 626, Tt(t)), re(e, 47, Mo({
    numFmtId: 0
  }, 65535)), re(
    e,
    627
    /* BrtEndCellStyleXFs */
  );
}
function _p(e, t) {
  re(e, 617, Tt(t.length)), t.forEach(function(r) {
    re(e, 47, Mo(r, 0));
  }), re(
    e,
    618
    /* BrtEndCellXFs */
  );
}
function yp(e) {
  var t = 1;
  re(e, 619, Tt(t)), re(e, 48, up({
    xfId: 0,
    name: "Normal"
  })), re(
    e,
    620
    /* BrtEndStyles */
  );
}
function Ep(e) {
  var t = 0;
  re(e, 505, Tt(t)), re(
    e,
    506
    /* BrtEndDXFs */
  );
}
function Sp(e) {
  var t = 0;
  re(e, 508, xp(t, "TableStyleMedium9", "PivotStyleMedium4")), re(
    e,
    509
    /* BrtEndTableStyles */
  );
}
function Tp(e, t) {
  var r = jr();
  return re(
    r,
    278
    /* BrtBeginStyleSheet */
  ), pp(r, e.SSF), gp(r), mp(r), vp(r), wp(r), _p(r, t.cellXfs), yp(r), Ep(r), Sp(r), re(
    r,
    279
    /* BrtEndStyleSheet */
  ), r.end();
}
var kp = [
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
function Ap(e, t, r) {
  t.themeElements.clrScheme = [];
  var a = {};
  (e[0].match(Pr) || []).forEach(function(n) {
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
        i[0].charAt(1) === "/" ? (t.themeElements.clrScheme[kp.indexOf(i[0])] = a, a = {}) : a.name = i[0].slice(3, i[0].length - 1);
        break;
      default:
        if (r && r.WTF) throw new Error("Unrecognized " + i[0] + " in clrScheme");
    }
  });
}
function Fp() {
}
function bp() {
}
var Cp = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/, Op = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/, Ip = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function Np(e, t, r) {
  t.themeElements = {};
  var a;
  [
    /* clrScheme CT_ColorScheme */
    ["clrScheme", Cp, Ap],
    /* fontScheme CT_FontScheme */
    ["fontScheme", Op, Fp],
    /* fmtScheme CT_StyleMatrix */
    ["fmtScheme", Ip, bp]
  ].forEach(function(n) {
    if (!(a = e.match(n[1]))) throw new Error(n[0] + " not found in themeElements");
    n[2](a, t, r);
  });
}
var Bp = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function Uo(e, t) {
  (!e || e.length === 0) && (e = c0());
  var r, a = {};
  if (!(r = e.match(Bp))) throw new Error("themeElements not found in theme");
  return Np(r[0], a, t), a.raw = e, a;
}
function c0(e, t) {
  if (t && t.themeXLSX) return t.themeXLSX;
  if (e && typeof e.raw == "string") return e.raw;
  var r = [ur];
  return r[r.length] = '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">', r[r.length] = "<a:themeElements>", r[r.length] = '<a:clrScheme name="Office">', r[r.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>', r[r.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>', r[r.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>', r[r.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>', r[r.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>', r[r.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>', r[r.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>', r[r.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>', r[r.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>', r[r.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>', r[r.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>', r[r.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>', r[r.length] = "</a:clrScheme>", r[r.length] = '<a:fontScheme name="Office">', r[r.length] = "<a:majorFont>", r[r.length] = '<a:latin typeface="Cambria"/>', r[r.length] = '<a:ea typeface=""/>', r[r.length] = '<a:cs typeface=""/>', r[r.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', r[r.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', r[r.length] = '<a:font script="Hans" typeface="宋体"/>', r[r.length] = '<a:font script="Hant" typeface="新細明體"/>', r[r.length] = '<a:font script="Arab" typeface="Times New Roman"/>', r[r.length] = '<a:font script="Hebr" typeface="Times New Roman"/>', r[r.length] = '<a:font script="Thai" typeface="Tahoma"/>', r[r.length] = '<a:font script="Ethi" typeface="Nyala"/>', r[r.length] = '<a:font script="Beng" typeface="Vrinda"/>', r[r.length] = '<a:font script="Gujr" typeface="Shruti"/>', r[r.length] = '<a:font script="Khmr" typeface="MoolBoran"/>', r[r.length] = '<a:font script="Knda" typeface="Tunga"/>', r[r.length] = '<a:font script="Guru" typeface="Raavi"/>', r[r.length] = '<a:font script="Cans" typeface="Euphemia"/>', r[r.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', r[r.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', r[r.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', r[r.length] = '<a:font script="Thaa" typeface="MV Boli"/>', r[r.length] = '<a:font script="Deva" typeface="Mangal"/>', r[r.length] = '<a:font script="Telu" typeface="Gautami"/>', r[r.length] = '<a:font script="Taml" typeface="Latha"/>', r[r.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', r[r.length] = '<a:font script="Orya" typeface="Kalinga"/>', r[r.length] = '<a:font script="Mlym" typeface="Kartika"/>', r[r.length] = '<a:font script="Laoo" typeface="DokChampa"/>', r[r.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', r[r.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', r[r.length] = '<a:font script="Viet" typeface="Times New Roman"/>', r[r.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', r[r.length] = '<a:font script="Geor" typeface="Sylfaen"/>', r[r.length] = "</a:majorFont>", r[r.length] = "<a:minorFont>", r[r.length] = '<a:latin typeface="Calibri"/>', r[r.length] = '<a:ea typeface=""/>', r[r.length] = '<a:cs typeface=""/>', r[r.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>', r[r.length] = '<a:font script="Hang" typeface="맑은 고딕"/>', r[r.length] = '<a:font script="Hans" typeface="宋体"/>', r[r.length] = '<a:font script="Hant" typeface="新細明體"/>', r[r.length] = '<a:font script="Arab" typeface="Arial"/>', r[r.length] = '<a:font script="Hebr" typeface="Arial"/>', r[r.length] = '<a:font script="Thai" typeface="Tahoma"/>', r[r.length] = '<a:font script="Ethi" typeface="Nyala"/>', r[r.length] = '<a:font script="Beng" typeface="Vrinda"/>', r[r.length] = '<a:font script="Gujr" typeface="Shruti"/>', r[r.length] = '<a:font script="Khmr" typeface="DaunPenh"/>', r[r.length] = '<a:font script="Knda" typeface="Tunga"/>', r[r.length] = '<a:font script="Guru" typeface="Raavi"/>', r[r.length] = '<a:font script="Cans" typeface="Euphemia"/>', r[r.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>', r[r.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>', r[r.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>', r[r.length] = '<a:font script="Thaa" typeface="MV Boli"/>', r[r.length] = '<a:font script="Deva" typeface="Mangal"/>', r[r.length] = '<a:font script="Telu" typeface="Gautami"/>', r[r.length] = '<a:font script="Taml" typeface="Latha"/>', r[r.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>', r[r.length] = '<a:font script="Orya" typeface="Kalinga"/>', r[r.length] = '<a:font script="Mlym" typeface="Kartika"/>', r[r.length] = '<a:font script="Laoo" typeface="DokChampa"/>', r[r.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>', r[r.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>', r[r.length] = '<a:font script="Viet" typeface="Arial"/>', r[r.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>', r[r.length] = '<a:font script="Geor" typeface="Sylfaen"/>', r[r.length] = "</a:minorFont>", r[r.length] = "</a:fontScheme>", r[r.length] = '<a:fmtScheme name="Office">', r[r.length] = "<a:fillStyleLst>", r[r.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', r[r.length] = '<a:gradFill rotWithShape="1">', r[r.length] = "<a:gsLst>", r[r.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', r[r.length] = "</a:gsLst>", r[r.length] = '<a:lin ang="16200000" scaled="1"/>', r[r.length] = "</a:gradFill>", r[r.length] = '<a:gradFill rotWithShape="1">', r[r.length] = "<a:gsLst>", r[r.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', r[r.length] = "</a:gsLst>", r[r.length] = '<a:lin ang="16200000" scaled="0"/>', r[r.length] = "</a:gradFill>", r[r.length] = "</a:fillStyleLst>", r[r.length] = "<a:lnStyleLst>", r[r.length] = '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>', r[r.length] = '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', r[r.length] = '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>', r[r.length] = "</a:lnStyleLst>", r[r.length] = "<a:effectStyleLst>", r[r.length] = "<a:effectStyle>", r[r.length] = "<a:effectLst>", r[r.length] = '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>', r[r.length] = "</a:effectLst>", r[r.length] = "</a:effectStyle>", r[r.length] = "<a:effectStyle>", r[r.length] = "<a:effectLst>", r[r.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', r[r.length] = "</a:effectLst>", r[r.length] = "</a:effectStyle>", r[r.length] = "<a:effectStyle>", r[r.length] = "<a:effectLst>", r[r.length] = '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>', r[r.length] = "</a:effectLst>", r[r.length] = '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>', r[r.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>', r[r.length] = "</a:effectStyle>", r[r.length] = "</a:effectStyleLst>", r[r.length] = "<a:bgFillStyleLst>", r[r.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', r[r.length] = '<a:gradFill rotWithShape="1">', r[r.length] = "<a:gsLst>", r[r.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>', r[r.length] = "</a:gsLst>", r[r.length] = '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>', r[r.length] = "</a:gradFill>", r[r.length] = '<a:gradFill rotWithShape="1">', r[r.length] = "<a:gsLst>", r[r.length] = '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>', r[r.length] = '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>', r[r.length] = "</a:gsLst>", r[r.length] = '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>', r[r.length] = "</a:gradFill>", r[r.length] = "</a:bgFillStyleLst>", r[r.length] = "</a:fmtScheme>", r[r.length] = "</a:themeElements>", r[r.length] = "<a:objectDefaults>", r[r.length] = "<a:spDef>", r[r.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>', r[r.length] = "</a:spDef>", r[r.length] = "<a:lnDef>", r[r.length] = '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>', r[r.length] = "</a:lnDef>", r[r.length] = "</a:objectDefaults>", r[r.length] = "<a:extraClrSchemeLst/>", r[r.length] = "</a:theme>", r.join("");
}
function Dp(e, t, r) {
  var a = e.l + t, n = e.read_shift(4);
  if (n !== 124226) {
    if (!r.cellStyles) {
      e.l = a;
      return;
    }
    var i = e.slice(e.l);
    e.l = a;
    var s;
    try {
      s = Oc(i, { type: "array" });
    } catch {
      return;
    }
    var f = et(s, "theme/theme/theme1.xml", !0);
    if (f)
      return Uo(f, r);
  }
}
function Rp(e) {
  return e.read_shift(4);
}
function Lp(e) {
  var t = {};
  switch (t.xclrType = e.read_shift(2), t.nTintShade = e.read_shift(2), t.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      t.xclrValue = Pp(e, 4);
      break;
    case 2:
      t.xclrValue = vo(e);
      break;
    case 3:
      t.xclrValue = Rp(e);
      break;
    case 4:
      e.l += 4;
      break;
  }
  return e.l += 8, t;
}
function Pp(e, t) {
  return Lr(e, t);
}
function Mp(e, t) {
  return Lr(e, t);
}
function Up(e) {
  var t = e.read_shift(2), r = e.read_shift(2) - 4, a = [t];
  switch (t) {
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
      a[1] = Mp(e, r);
      break;
    case 14:
    case 15:
      a[1] = e.read_shift(r === 1 ? 1 : 2);
      break;
    default:
      throw new Error("Unrecognized ExtProp type: " + t + " " + r);
  }
  return a;
}
function Wp(e, t) {
  var r = e.l + t;
  e.l += 2;
  var a = e.read_shift(2);
  e.l += 2;
  for (var n = e.read_shift(2), i = []; n-- > 0; ) i.push(Up(e, r - e.l));
  return { ixfe: a, ext: i };
}
function Hp(e, t) {
  t.forEach(function(r) {
    switch (r[0]) {
    }
  });
}
function Vp(e, t) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: Rr(e)
  };
}
function $p(e) {
  var t = q(12 + 2 * e.name.length);
  return t.write_shift(4, e.flags), t.write_shift(4, e.version), Sr(e.name, t), t.slice(0, t.l);
}
function zp(e) {
  for (var t = [], r = e.read_shift(4); r-- > 0; )
    t.push([e.read_shift(4), e.read_shift(4)]);
  return t;
}
function Gp(e) {
  var t = q(4 + 8 * e.length);
  t.write_shift(4, e.length);
  for (var r = 0; r < e.length; ++r)
    t.write_shift(4, e[r][0]), t.write_shift(4, e[r][1]);
  return t;
}
function jp(e, t) {
  var r = q(8 + 2 * t.length);
  return r.write_shift(4, e), Sr(t, r), r.slice(0, r.l);
}
function Xp(e) {
  return e.l += 4, e.read_shift(4) != 0;
}
function Yp(e, t) {
  var r = q(8);
  return r.write_shift(4, e), r.write_shift(4, 1), r;
}
function Kp(e, t, r) {
  var a = { Types: [], Cell: [], Value: [] }, n = r || {}, i = [], s = !1, f = 2;
  return Kt(e, function(c, o, l) {
    switch (l) {
      case 335:
        a.Types.push({ name: c.name });
        break;
      case 51:
        c.forEach(function(h) {
          f == 1 ? a.Cell.push({ type: a.Types[h[0] - 1].name, index: h[1] }) : f == 0 && a.Value.push({ type: a.Types[h[0] - 1].name, index: h[1] });
        });
        break;
      case 337:
        f = c ? 1 : 0;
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
        if (!o.T) {
          if (!s || n.WTF && i[i.length - 1] != 35)
            throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }), a;
}
function Jp() {
  var e = jr();
  return re(e, 332), re(e, 334, Tt(1)), re(e, 335, $p({
    name: "XLDAPR",
    version: 12e4,
    flags: 3496657072
  })), re(e, 336), re(e, 339, jp(1, "XLDAPR")), re(e, 52), re(e, 35, Tt(514)), re(e, 4096, Tt(0)), re(e, 4097, xt(1)), re(e, 36), re(e, 53), re(e, 340), re(e, 337, Yp(1)), re(e, 51, Gp([[1, 0]])), re(e, 338), re(e, 333), e.end();
}
function qp(e, t, r) {
  var a = { Types: [], Cell: [], Value: [] };
  if (!e)
    return a;
  var n = !1, i = 2, s;
  return e.replace(Pr, function(f) {
    var c = Te(f);
    switch (Nt(c[0])) {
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
        for (var o = 0; o < a.Types.length; ++o)
          a.Types[o].name == c.name && (s = a.Types[o]);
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
        if (!n && r.WTF)
          throw new Error("unrecognized " + c[0] + " in metadata");
    }
    return f;
  }), a;
}
function Wo() {
  var e = [ur];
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
function Zp(e) {
  var t = [];
  if (!e) return t;
  var r = 1;
  return (e.match(Pr) || []).forEach(function(a) {
    var n = Te(a);
    switch (n[0]) {
      case "<?xml":
        break;
      case "<calcChain":
      case "<calcChain>":
      case "</calcChain>":
        break;
      case "<c":
        delete n[0], n.i ? r = n.i : n.i = r, t.push(n);
        break;
    }
  }), t;
}
function Qp(e) {
  var t = {};
  t.i = e.read_shift(4);
  var r = {};
  r.r = e.read_shift(4), r.c = e.read_shift(4), t.r = Ee(r);
  var a = e.read_shift(1);
  return a & 2 && (t.l = "1"), a & 8 && (t.a = "1"), t;
}
function eg(e, t, r) {
  var a = [];
  return Kt(e, function(i, s, f) {
    switch (f) {
      case 63:
        a.push(i);
        break;
      default:
        if (!s.T) throw new Error("Unexpected record 0x" + f.toString(16));
    }
  }), a;
}
function rg(e, t, r, a) {
  if (!e) return e;
  var n = a || {}, i = !1;
  Kt(e, function(f, c, o) {
    switch (o) {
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
          if (!i || n.WTF) throw new Error("Unexpected record 0x" + o.toString(16));
        }
    }
  }, n);
}
function tg(e, t) {
  if (!e) return "??";
  var r = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return t["!id"][r].Target;
}
var Ga = 1024;
function Ho(e, t) {
  for (var r = [21600, 21600], a = ["m0,0l0", r[1], r[0], r[1], r[0], "0xe"].join(","), n = [
    oe("xml", null, { "xmlns:v": qr.v, "xmlns:o": qr.o, "xmlns:x": qr.x, "xmlns:mv": qr.mv }).replace(/\/>/, ">"),
    oe("o:shapelayout", oe("o:idmap", null, { "v:ext": "edit", data: e }), { "v:ext": "edit" }),
    oe("v:shapetype", [
      oe("v:stroke", null, { joinstyle: "miter" }),
      oe("v:path", null, { gradientshapeok: "t", "o:connecttype": "rect" })
    ].join(""), { id: "_x0000_t202", "o:spt": 202, coordsize: r.join(","), path: a })
  ]; Ga < e * 1e3; ) Ga += 1e3;
  return t.forEach(function(i) {
    var s = ar(i[0]), f = (
      /*::(*/
      { color2: "#BEFF82", type: "gradient" }
    );
    f.type == "gradient" && (f.angle = "-180");
    var c = f.type == "gradient" ? oe("o:fill", null, { type: "gradientUnscaled", "v:ext": "view" }) : null, o = oe("v:fill", c, f), l = { on: "t", obscured: "t" };
    ++Ga, n = n.concat([
      "<v:shape" + Mn({
        id: "_x0000_s" + Ga,
        type: "#_x0000_t202",
        style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (i[1].hidden ? ";visibility:hidden" : ""),
        fillcolor: "#ECFAD4",
        strokecolor: "#edeaa1"
      }) + ">",
      o,
      oe("v:shadow", null, l),
      oe("v:path", null, { "o:connecttype": "none" }),
      '<v:textbox><div style="text-align:left"></div></v:textbox>',
      '<x:ClientData ObjectType="Note">',
      "<x:MoveWithCells/>",
      "<x:SizeWithCells/>",
      /* Part 4 19.4.2.3 Anchor (Anchor) */
      Ar("x:Anchor", [s.c + 1, 0, s.r + 1, 0, s.c + 3, 20, s.r + 5, 20].join(",")),
      Ar("x:AutoFill", "False"),
      Ar("x:Row", String(s.r)),
      Ar("x:Column", String(s.c)),
      i[1].hidden ? "" : "<x:Visible/>",
      "</x:ClientData>",
      "</v:shape>"
    ]);
  }), n.push("</xml>"), n.join("");
}
function Of(e, t, r, a) {
  var n = Array.isArray(e), i;
  t.forEach(function(s) {
    var f = ar(s.ref);
    if (n ? (e[f.r] || (e[f.r] = []), i = e[f.r][f.c]) : i = e[s.ref], !i) {
      i = { t: "z" }, n ? e[f.r][f.c] = i : e[s.ref] = i;
      var c = Ue(e["!ref"] || "BDWGO1000001:A1");
      c.s.r > f.r && (c.s.r = f.r), c.e.r < f.r && (c.e.r = f.r), c.s.c > f.c && (c.s.c = f.c), c.e.c < f.c && (c.e.c = f.c);
      var o = Fe(c);
      o !== e["!ref"] && (e["!ref"] = o);
    }
    i.c || (i.c = []);
    var l = { a: s.author, t: s.t, r: s.r, T: r };
    s.h && (l.h = s.h);
    for (var h = i.c.length - 1; h >= 0; --h) {
      if (!r && i.c[h].T) return;
      r && !i.c[h].T && i.c.splice(h, 1);
    }
    if (r && a) {
      for (h = 0; h < a.length; ++h)
        if (l.a == a[h].id) {
          l.a = a[h].name || l.a;
          break;
        }
    }
    i.c.push(l);
  });
}
function ag(e, t) {
  if (e.match(/<(?:\w+:)?comments *\/>/)) return [];
  var r = [], a = [], n = e.match(/<(?:\w+:)?authors>([\s\S]*)<\/(?:\w+:)?authors>/);
  n && n[1] && n[1].split(/<\/\w*:?author>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var f = s.match(/<(?:\w+:)?author[^>]*>(.*)/);
      f && r.push(f[1]);
    }
  });
  var i = e.match(/<(?:\w+:)?commentList>([\s\S]*)<\/(?:\w+:)?commentList>/);
  return i && i[1] && i[1].split(/<\/\w*:?comment>/).forEach(function(s) {
    if (!(s === "" || s.trim() === "")) {
      var f = s.match(/<(?:\w+:)?comment[^>]*>/);
      if (f) {
        var c = Te(f[0]), o = { author: c.authorId && r[c.authorId] || "sheetjsghost", ref: c.ref, guid: c.guid }, l = ar(c.ref);
        if (!(t.sheetRows && t.sheetRows <= l.r)) {
          var h = s.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/), u = !!h && !!h[1] && i0(h[1]) || { r: "", t: "", h: "" };
          o.r = u.r, u.r == "<t></t>" && (u.t = u.h = ""), o.t = (u.t || "").replace(/\r\n/g, `
`).replace(/\r/g, `
`), t.cellHTML && (o.h = u.h), a.push(o);
        }
      }
    }
  }), a;
}
function Vo(e) {
  var t = [ur, oe("comments", null, { xmlns: Ia[0] })], r = [];
  return t.push("<authors>"), e.forEach(function(a) {
    a[1].forEach(function(n) {
      var i = ze(n.a);
      r.indexOf(i) == -1 && (r.push(i), t.push("<author>" + i + "</author>")), n.T && n.ID && r.indexOf("tc=" + n.ID) == -1 && (r.push("tc=" + n.ID), t.push("<author>tc=" + n.ID + "</author>"));
    });
  }), r.length == 0 && (r.push("SheetJ5"), t.push("<author>SheetJ5</author>")), t.push("</authors>"), t.push("<commentList>"), e.forEach(function(a) {
    var n = 0, i = [];
    if (a[1][0] && a[1][0].T && a[1][0].ID ? n = r.indexOf("tc=" + a[1][0].ID) : a[1].forEach(function(c) {
      c.a && (n = r.indexOf(ze(c.a))), i.push(c.t || "");
    }), t.push('<comment ref="' + a[0] + '" authorId="' + n + '"><text>'), i.length <= 1) t.push(Ar("t", ze(i[0] || "")));
    else {
      for (var s = `Comment:
    ` + i[0] + `
`, f = 1; f < i.length; ++f) s += `Reply:
    ` + i[f] + `
`;
      t.push(Ar("t", ze(s)));
    }
    t.push("</text></comment>");
  }), t.push("</commentList>"), t.length > 2 && (t[t.length] = "</comments>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function ng(e, t) {
  var r = [], a = !1, n = {}, i = 0;
  return e.replace(Pr, function(f, c) {
    var o = Te(f);
    switch (Nt(o[0])) {
      case "<?xml":
        break;
      case "<ThreadedComments":
        break;
      case "</ThreadedComments>":
        break;
      case "<threadedComment":
        n = { author: o.personId, guid: o.id, ref: o.ref, T: 1 };
        break;
      case "</threadedComment>":
        n.t != null && r.push(n);
        break;
      case "<text>":
      case "<text":
        i = c + f.length;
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
        if (!a && t.WTF) throw new Error("unrecognized " + o[0] + " in threaded comments");
    }
    return f;
  }), r;
}
function ig(e, t, r) {
  var a = [ur, oe("ThreadedComments", null, { xmlns: vr.TCMNT }).replace(/[\/]>/, ">")];
  return e.forEach(function(n) {
    var i = "";
    (n[1] || []).forEach(function(s, f) {
      if (!s.T) {
        delete s.ID;
        return;
      }
      s.a && t.indexOf(s.a) == -1 && t.push(s.a);
      var c = {
        ref: n[0],
        id: "{54EE7951-7262-4200-6969-" + ("000000000000" + r.tcid++).slice(-12) + "}"
      };
      f == 0 ? i = c.id : c.parentId = i, s.ID = c.id, s.a && (c.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + t.indexOf(s.a)).slice(-12) + "}"), a.push(oe("threadedComment", Ar("text", s.t || ""), c));
    });
  }), a.push("</ThreadedComments>"), a.join("");
}
function sg(e, t) {
  var r = [], a = !1;
  return e.replace(Pr, function(i) {
    var s = Te(i);
    switch (Nt(s[0])) {
      case "<?xml":
        break;
      case "<personList":
        break;
      case "</personList>":
        break;
      case "<person":
        r.push({ name: s.displayname, id: s.id });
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
        if (!a && t.WTF) throw new Error("unrecognized " + s[0] + " in threaded comments");
    }
    return i;
  }), r;
}
function fg(e) {
  var t = [ur, oe("personList", null, {
    xmlns: vr.TCMNT,
    "xmlns:x": Ia[0]
  }).replace(/[\/]>/, ">")];
  return e.forEach(function(r, a) {
    t.push(oe("person", null, {
      displayName: r,
      id: "{54EE7950-7262-4200-6969-" + ("000000000000" + a).slice(-12) + "}",
      userId: r,
      providerId: "None"
    }));
  }), t.push("</personList>"), t.join("");
}
function cg(e) {
  var t = {};
  t.iauthor = e.read_shift(4);
  var r = Ra(e);
  return t.rfx = r.s, t.ref = Ee(r.s), e.l += 16, t;
}
function og(e, t) {
  return t == null && (t = q(36)), t.write_shift(4, e[1].iauthor), fn(e[0], t), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
var lg = Rr;
function hg(e) {
  return Sr(e.slice(0, 54));
}
function ug(e, t) {
  var r = [], a = [], n = {}, i = !1;
  return Kt(e, function(f, c, o) {
    switch (o) {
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
        if (n.author = a[n.iauthor], delete n.iauthor, t.sheetRows && n.rfx && t.sheetRows <= n.rfx.r) break;
        n.t || (n.t = ""), delete n.rfx, r.push(n);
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
          if (!i || t.WTF) throw new Error("Unexpected record 0x" + o.toString(16));
        }
    }
  }), r;
}
function xg(e) {
  var t = jr(), r = [];
  return re(
    t,
    628
    /* BrtBeginComments */
  ), re(
    t,
    630
    /* BrtBeginCommentAuthors */
  ), e.forEach(function(a) {
    a[1].forEach(function(n) {
      r.indexOf(n.a) > -1 || (r.push(n.a.slice(0, 54)), re(t, 632, hg(n.a)));
    });
  }), re(
    t,
    631
    /* BrtEndCommentAuthors */
  ), re(
    t,
    633
    /* BrtBeginCommentList */
  ), e.forEach(function(a) {
    a[1].forEach(function(n) {
      n.iauthor = r.indexOf(n.a);
      var i = { s: ar(a[0]), e: ar(a[0]) };
      re(t, 635, og([i, n])), n.t && n.t.length > 0 && re(t, 637, Ru(n)), re(
        t,
        636
        /* BrtEndComment */
      ), delete n.iauthor;
    });
  }), re(
    t,
    634
    /* BrtEndCommentList */
  ), re(
    t,
    629
    /* BrtEndComments */
  ), t.end();
}
var dg = "application/vnd.ms-office.vbaProject";
function pg(e) {
  var t = ve.utils.cfb_new({ root: "R" });
  return e.FullPaths.forEach(function(r, a) {
    if (!(r.slice(-1) === "/" || !r.match(/_VBA_PROJECT_CUR/))) {
      var n = r.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      ve.utils.cfb_add(t, n, e.FileIndex[a].content);
    }
  }), ve.write(t);
}
function gg(e, t) {
  t.FullPaths.forEach(function(r, a) {
    if (a != 0) {
      var n = r.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      n.slice(-1) !== "/" && ve.utils.cfb_add(e, n, t.FileIndex[a].content);
    }
  });
}
var $o = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function mg() {
  return { "!type": "dialog" };
}
function vg() {
  return { "!type": "dialog" };
}
function wg() {
  return { "!type": "macro" };
}
function _g() {
  return { "!type": "macro" };
}
var Ja = /* @__PURE__ */ function() {
  var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, t = { r: 0, c: 0 };
  function r(a, n, i, s) {
    var f = !1, c = !1;
    i.length == 0 ? c = !0 : i.charAt(0) == "[" && (c = !0, i = i.slice(1, -1)), s.length == 0 ? f = !0 : s.charAt(0) == "[" && (f = !0, s = s.slice(1, -1));
    var o = i.length > 0 ? parseInt(i, 10) | 0 : 0, l = s.length > 0 ? parseInt(s, 10) | 0 : 0;
    return f ? l += t.c : --l, c ? o += t.r : --o, n + (f ? "" : "$") + tr(l) + (c ? "" : "$") + hr(o);
  }
  return function(n, i) {
    return t = i, n.replace(e, r);
  };
}(), o0 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g, l0 = /* @__PURE__ */ function() {
  return function(t, r) {
    return t.replace(o0, function(a, n, i, s, f, c) {
      var o = Js(s) - (i ? 0 : r.c), l = Ks(c) - (f ? 0 : r.r), h = l == 0 ? "" : f ? l + 1 : "[" + l + "]", u = o == 0 ? "" : i ? o + 1 : "[" + o + "]";
      return n + "R" + h + "C" + u;
    });
  };
}();
function zo(e, t) {
  return e.replace(o0, function(r, a, n, i, s, f) {
    return a + (n == "$" ? n + i : tr(Js(i) + t.c)) + (s == "$" ? s + f : hr(Ks(f) + t.r));
  });
}
function yg(e, t, r) {
  var a = Xr(t), n = a.s, i = ar(r), s = { r: i.r - n.r, c: i.c - n.c };
  return zo(e, s);
}
function Eg(e) {
  return e.length != 1;
}
function If(e) {
  return e.replace(/_xlfn\./g, "");
}
function xr(e) {
  e.l += 1;
}
function fa(e, t) {
  var r = e.read_shift(2);
  return [r & 16383, r >> 14 & 1, r >> 15 & 1];
}
function Go(e, t, r) {
  var a = 2;
  if (r) {
    if (r.biff >= 2 && r.biff <= 5) return jo(e);
    r.biff == 12 && (a = 4);
  }
  var n = e.read_shift(a), i = e.read_shift(a), s = fa(e), f = fa(e);
  return { s: { r: n, c: s[0], cRel: s[1], rRel: s[2] }, e: { r: i, c: f[0], cRel: f[1], rRel: f[2] } };
}
function jo(e) {
  var t = fa(e), r = fa(e), a = e.read_shift(1), n = e.read_shift(1);
  return { s: { r: t[0], c: a, cRel: t[1], rRel: t[2] }, e: { r: r[0], c: n, cRel: r[1], rRel: r[2] } };
}
function Sg(e, t, r) {
  if (r.biff < 8) return jo(e);
  var a = e.read_shift(r.biff == 12 ? 4 : 2), n = e.read_shift(r.biff == 12 ? 4 : 2), i = fa(e), s = fa(e);
  return { s: { r: a, c: i[0], cRel: i[1], rRel: i[2] }, e: { r: n, c: s[0], cRel: s[1], rRel: s[2] } };
}
function Xo(e, t, r) {
  if (r && r.biff >= 2 && r.biff <= 5) return Tg(e);
  var a = e.read_shift(r && r.biff == 12 ? 4 : 2), n = fa(e);
  return { r: a, c: n[0], cRel: n[1], rRel: n[2] };
}
function Tg(e) {
  var t = fa(e), r = e.read_shift(1);
  return { r: t[0], c: r, cRel: t[1], rRel: t[2] };
}
function kg(e) {
  var t = e.read_shift(2), r = e.read_shift(2);
  return { r: t, c: r & 255, fQuoted: !!(r & 16384), cRel: r >> 15, rRel: r >> 15 };
}
function Ag(e, t, r) {
  var a = r && r.biff ? r.biff : 8;
  if (a >= 2 && a <= 5) return Fg(e);
  var n = e.read_shift(a >= 12 ? 4 : 2), i = e.read_shift(2), s = (i & 16384) >> 14, f = (i & 32768) >> 15;
  if (i &= 16383, f == 1) for (; n > 524287; ) n -= 1048576;
  if (s == 1) for (; i > 8191; ) i = i - 16384;
  return { r: n, c: i, cRel: s, rRel: f };
}
function Fg(e) {
  var t = e.read_shift(2), r = e.read_shift(1), a = (t & 32768) >> 15, n = (t & 16384) >> 14;
  return t &= 16383, a == 1 && t >= 8192 && (t = t - 16384), n == 1 && r >= 128 && (r = r - 256), { r: t, c: r, cRel: n, rRel: a };
}
function bg(e, t, r) {
  var a = (e[e.l++] & 96) >> 5, n = Go(e, r.biff >= 2 && r.biff <= 5 ? 6 : 8, r);
  return [a, n];
}
function Cg(e, t, r) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2, "i"), i = 8;
  if (r) switch (r.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  var s = Go(e, i, r);
  return [a, n, s];
}
function Og(e, t, r) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += r && r.biff > 8 ? 12 : r.biff < 8 ? 6 : 8, [a];
}
function Ig(e, t, r) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2), i = 8;
  if (r) switch (r.biff) {
    case 5:
      e.l += 12, i = 6;
      break;
    case 12:
      i = 12;
      break;
  }
  return e.l += i, [a, n];
}
function Ng(e, t, r) {
  var a = (e[e.l++] & 96) >> 5, n = Sg(e, t - 1, r);
  return [a, n];
}
function Bg(e, t, r) {
  var a = (e[e.l++] & 96) >> 5;
  return e.l += r.biff == 2 ? 6 : r.biff == 12 ? 14 : 7, [a];
}
function Nf(e) {
  var t = e[e.l + 1] & 1, r = 1;
  return e.l += 4, [t, r];
}
function Dg(e, t, r) {
  e.l += 2;
  for (var a = e.read_shift(r && r.biff == 2 ? 1 : 2), n = [], i = 0; i <= a; ++i) n.push(e.read_shift(r && r.biff == 2 ? 1 : 2));
  return n;
}
function Rg(e, t, r) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(r && r.biff == 2 ? 1 : 2)];
}
function Lg(e, t, r) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [a, e.read_shift(r && r.biff == 2 ? 1 : 2)];
}
function Pg(e) {
  var t = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += 2, [t, e.read_shift(2)];
}
function Mg(e, t, r) {
  var a = e[e.l + 1] & 255 ? 1 : 0;
  return e.l += r && r.biff == 2 ? 3 : 4, [a];
}
function Yo(e) {
  var t = e.read_shift(1), r = e.read_shift(1);
  return [t, r];
}
function Ug(e) {
  return e.read_shift(2), Yo(e);
}
function Wg(e) {
  return e.read_shift(2), Yo(e);
}
function Hg(e, t, r) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Xo(e, 0, r);
  return [a, n];
}
function Vg(e, t, r) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = Ag(e, 0, r);
  return [a, n];
}
function $g(e, t, r) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(2);
  r && r.biff == 5 && (e.l += 12);
  var i = Xo(e, 0, r);
  return [a, n, i];
}
function zg(e, t, r) {
  var a = (e[e.l] & 96) >> 5;
  e.l += 1;
  var n = e.read_shift(r && r.biff <= 3 ? 1 : 2);
  return [Xm[n], qo[n], a];
}
function Gg(e, t, r) {
  var a = e[e.l++], n = e.read_shift(1), i = r && r.biff <= 3 ? [a == 88 ? -1 : 0, e.read_shift(1)] : jg(e);
  return [n, (i[0] === 0 ? qo : jm)[i[1]]];
}
function jg(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function Xg(e, t, r) {
  e.l += r && r.biff == 2 ? 3 : 4;
}
function Yg(e, t, r) {
  if (e.l++, r && r.biff == 12) return [e.read_shift(4, "i"), 0];
  var a = e.read_shift(2), n = e.read_shift(r && r.biff == 2 ? 1 : 2);
  return [a, n];
}
function Kg(e) {
  return e.l++, Jt[e.read_shift(1)];
}
function Jg(e) {
  return e.l++, e.read_shift(2);
}
function qg(e) {
  return e.l++, e.read_shift(1) !== 0;
}
function Zg(e) {
  return e.l++, Dr(e);
}
function Qg(e, t, r) {
  return e.l++, qn(e, t - 1, r);
}
function em(e, t) {
  var r = [e.read_shift(1)];
  if (t == 12) switch (r[0]) {
    case 2:
      r[0] = 4;
      break;
    case 4:
      r[0] = 16;
      break;
    case 0:
      r[0] = 1;
      break;
    case 1:
      r[0] = 2;
      break;
  }
  switch (r[0]) {
    case 4:
      r[1] = or(e, 1) ? "TRUE" : "FALSE", t != 12 && (e.l += 7);
      break;
    case 37:
    case 16:
      r[1] = Jt[e[e.l]], e.l += t == 12 ? 4 : 8;
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      r[1] = Dr(e);
      break;
    case 2:
      r[1] = La(e, 0, { biff: t > 0 && t < 8 ? 2 : t });
      break;
    default:
      throw new Error("Bad SerAr: " + r[0]);
  }
  return r;
}
function rm(e, t, r) {
  for (var a = e.read_shift(r.biff == 12 ? 4 : 2), n = [], i = 0; i != a; ++i) n.push((r.biff == 12 ? Ra : $i)(e));
  return n;
}
function tm(e, t, r) {
  var a = 0, n = 0;
  r.biff == 12 ? (a = e.read_shift(4), n = e.read_shift(4)) : (n = 1 + e.read_shift(1), a = 1 + e.read_shift(2)), r.biff >= 2 && r.biff < 8 && (--a, --n == 0 && (n = 256));
  for (var i = 0, s = []; i != a && (s[i] = []); ++i)
    for (var f = 0; f != n; ++f) s[i][f] = em(e, r.biff);
  return s;
}
function am(e, t, r) {
  var a = e.read_shift(1) >>> 5 & 3, n = !r || r.biff >= 8 ? 4 : 2, i = e.read_shift(n);
  switch (r.biff) {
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
function nm(e, t, r) {
  if (r.biff == 5) return im(e);
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2), i = e.read_shift(4);
  return [a, n, i];
}
function im(e) {
  var t = e.read_shift(1) >>> 5 & 3, r = e.read_shift(2, "i");
  e.l += 8;
  var a = e.read_shift(2);
  return e.l += 12, [t, r, a];
}
function sm(e, t, r) {
  var a = e.read_shift(1) >>> 5 & 3;
  e.l += r && r.biff == 2 ? 3 : 4;
  var n = e.read_shift(r && r.biff == 2 ? 1 : 2);
  return [a, n];
}
function fm(e, t, r) {
  var a = e.read_shift(1) >>> 5 & 3, n = e.read_shift(r && r.biff == 2 ? 1 : 2);
  return [a, n];
}
function cm(e, t, r) {
  var a = e.read_shift(1) >>> 5 & 3;
  return e.l += 4, r.biff < 8 && e.l--, r.biff == 12 && (e.l += 2), [a];
}
function om(e, t, r) {
  var a = (e[e.l++] & 96) >> 5, n = e.read_shift(2), i = 4;
  if (r) switch (r.biff) {
    case 5:
      i = 15;
      break;
    case 12:
      i = 6;
      break;
  }
  return e.l += i, [a, n];
}
var lm = Lr, hm = Lr, um = Lr;
function Qn(e, t, r) {
  return e.l += 2, [kg(e)];
}
function h0(e) {
  return e.l += 6, [];
}
var xm = Qn, dm = h0, pm = h0, gm = Qn;
function Ko(e) {
  return e.l += 2, [pr(e), e.read_shift(2) & 1];
}
var mm = Qn, vm = Ko, wm = h0, _m = Qn, ym = Qn, Em = [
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
function Sm(e) {
  e.l += 2;
  var t = e.read_shift(2), r = e.read_shift(2), a = e.read_shift(4), n = e.read_shift(2), i = e.read_shift(2), s = Em[r >> 2 & 31];
  return { ixti: t, coltype: r & 3, rt: s, idx: a, c: n, C: i };
}
function Tm(e) {
  return e.l += 2, [e.read_shift(4)];
}
function km(e, t, r) {
  return e.l += 5, e.l += 2, e.l += r.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function Am(e, t, r) {
  return e.l += r.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function Fm(e) {
  var t = e.read_shift(1) >>> 5 & 3, r = e.read_shift(2);
  return [t, r];
}
function bm(e) {
  var t = e.read_shift(1) >>> 5 & 3, r = e.read_shift(2);
  return [t, r];
}
function Cm(e) {
  return e.l += 4, [0, 0];
}
var Bf = {
  /*::[*/
  1: { n: "PtgExp", f: Yg },
  /*::[*/
  2: { n: "PtgTbl", f: um },
  /*::[*/
  3: { n: "PtgAdd", f: xr },
  /*::[*/
  4: { n: "PtgSub", f: xr },
  /*::[*/
  5: { n: "PtgMul", f: xr },
  /*::[*/
  6: { n: "PtgDiv", f: xr },
  /*::[*/
  7: { n: "PtgPower", f: xr },
  /*::[*/
  8: { n: "PtgConcat", f: xr },
  /*::[*/
  9: { n: "PtgLt", f: xr },
  /*::[*/
  10: { n: "PtgLe", f: xr },
  /*::[*/
  11: { n: "PtgEq", f: xr },
  /*::[*/
  12: { n: "PtgGe", f: xr },
  /*::[*/
  13: { n: "PtgGt", f: xr },
  /*::[*/
  14: { n: "PtgNe", f: xr },
  /*::[*/
  15: { n: "PtgIsect", f: xr },
  /*::[*/
  16: { n: "PtgUnion", f: xr },
  /*::[*/
  17: { n: "PtgRange", f: xr },
  /*::[*/
  18: { n: "PtgUplus", f: xr },
  /*::[*/
  19: { n: "PtgUminus", f: xr },
  /*::[*/
  20: { n: "PtgPercent", f: xr },
  /*::[*/
  21: { n: "PtgParen", f: xr },
  /*::[*/
  22: { n: "PtgMissArg", f: xr },
  /*::[*/
  23: { n: "PtgStr", f: Qg },
  /*::[*/
  26: { n: "PtgSheet", f: km },
  /*::[*/
  27: { n: "PtgEndSheet", f: Am },
  /*::[*/
  28: { n: "PtgErr", f: Kg },
  /*::[*/
  29: { n: "PtgBool", f: qg },
  /*::[*/
  30: { n: "PtgInt", f: Jg },
  /*::[*/
  31: { n: "PtgNum", f: Zg },
  /*::[*/
  32: { n: "PtgArray", f: Bg },
  /*::[*/
  33: { n: "PtgFunc", f: zg },
  /*::[*/
  34: { n: "PtgFuncVar", f: Gg },
  /*::[*/
  35: { n: "PtgName", f: am },
  /*::[*/
  36: { n: "PtgRef", f: Hg },
  /*::[*/
  37: { n: "PtgArea", f: bg },
  /*::[*/
  38: { n: "PtgMemArea", f: sm },
  /*::[*/
  39: { n: "PtgMemErr", f: lm },
  /*::[*/
  40: { n: "PtgMemNoMem", f: hm },
  /*::[*/
  41: { n: "PtgMemFunc", f: fm },
  /*::[*/
  42: { n: "PtgRefErr", f: cm },
  /*::[*/
  43: { n: "PtgAreaErr", f: Og },
  /*::[*/
  44: { n: "PtgRefN", f: Vg },
  /*::[*/
  45: { n: "PtgAreaN", f: Ng },
  /*::[*/
  46: { n: "PtgMemAreaN", f: Fm },
  /*::[*/
  47: { n: "PtgMemNoMemN", f: bm },
  /*::[*/
  57: { n: "PtgNameX", f: nm },
  /*::[*/
  58: { n: "PtgRef3d", f: $g },
  /*::[*/
  59: { n: "PtgArea3d", f: Cg },
  /*::[*/
  60: { n: "PtgRefErr3d", f: om },
  /*::[*/
  61: { n: "PtgAreaErr3d", f: Ig },
  /*::[*/
  255: {}
}, Om = {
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
}, Im = {
  /*::[*/
  1: { n: "PtgElfLel", f: Ko },
  /*::[*/
  2: { n: "PtgElfRw", f: _m },
  /*::[*/
  3: { n: "PtgElfCol", f: xm },
  /*::[*/
  6: { n: "PtgElfRwV", f: ym },
  /*::[*/
  7: { n: "PtgElfColV", f: gm },
  /*::[*/
  10: { n: "PtgElfRadical", f: mm },
  /*::[*/
  11: { n: "PtgElfRadicalS", f: wm },
  /*::[*/
  13: { n: "PtgElfColS", f: dm },
  /*::[*/
  15: { n: "PtgElfColSV", f: pm },
  /*::[*/
  16: { n: "PtgElfRadicalLel", f: vm },
  /*::[*/
  25: { n: "PtgList", f: Sm },
  /*::[*/
  29: { n: "PtgSxName", f: Tm },
  /*::[*/
  255: {}
}, Nm = {
  /*::[*/
  0: { n: "PtgAttrNoop", f: Cm },
  /*::[*/
  1: { n: "PtgAttrSemi", f: Mg },
  /*::[*/
  2: { n: "PtgAttrIf", f: Lg },
  /*::[*/
  4: { n: "PtgAttrChoose", f: Dg },
  /*::[*/
  8: { n: "PtgAttrGoto", f: Rg },
  /*::[*/
  16: { n: "PtgAttrSum", f: Xg },
  /*::[*/
  32: { n: "PtgAttrBaxcel", f: Nf },
  /*::[*/
  33: { n: "PtgAttrBaxcel", f: Nf },
  /*::[*/
  64: { n: "PtgAttrSpace", f: Ug },
  /*::[*/
  65: { n: "PtgAttrSpaceSemi", f: Wg },
  /*::[*/
  128: { n: "PtgAttrIfError", f: Pg },
  /*::[*/
  255: {}
};
function ei(e, t, r, a) {
  if (a.biff < 8) return Lr(e, t);
  for (var n = e.l + t, i = [], s = 0; s !== r.length; ++s)
    switch (r[s][0]) {
      case "PtgArray":
        r[s][1] = tm(e, 0, a), i.push(r[s][1]);
        break;
      case "PtgMemArea":
        r[s][2] = rm(e, r[s][1], a), i.push(r[s][2]);
        break;
      case "PtgExp":
        a && a.biff == 12 && (r[s][1][1] = e.read_shift(4), i.push(r[s][1]));
        break;
      case "PtgList":
      case "PtgElfRadicalS":
      case "PtgElfColS":
      case "PtgElfColSV":
        throw "Unsupported " + r[s][0];
    }
  return t = n - e.l, t !== 0 && i.push(Lr(e, t)), i;
}
function ri(e, t, r) {
  for (var a = e.l + t, n, i, s = []; a != e.l; )
    t = a - e.l, i = e[e.l], n = Bf[i] || Bf[Om[i]], (i === 24 || i === 25) && (n = (i === 24 ? Im : Nm)[e[e.l + 1]]), !n || !n.f ? Lr(e, t) : s.push([n.n, n.f(e, t, r)]);
  return s;
}
function Bm(e) {
  for (var t = [], r = 0; r < e.length; ++r) {
    for (var a = e[r], n = [], i = 0; i < a.length; ++i) {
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
    t.push(n.join(","));
  }
  return t.join(";");
}
var Dm = {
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
function Rm(e, t) {
  if (!e && !(t && t.biff <= 5 && t.biff >= 2)) throw new Error("empty sheet name");
  return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e + "'" : e;
}
function Jo(e, t, r) {
  if (!e) return "SH33TJSERR0";
  if (r.biff > 8 && (!e.XTI || !e.XTI[t])) return e.SheetNames[t];
  if (!e.XTI) return "SH33TJSERR6";
  var a = e.XTI[t];
  if (r.biff < 8)
    return t > 1e4 && (t -= 65536), t < 0 && (t = -t), t == 0 ? "" : e.XTI[t - 1];
  if (!a) return "SH33TJSERR1";
  var n = "";
  if (r.biff > 8) switch (e[a[0]][0]) {
    case 357:
      return n = a[1] == -1 ? "#REF" : e.SheetNames[a[1]], a[1] == a[2] ? n : n + ":" + e.SheetNames[a[2]];
    case 358:
      return r.SID != null ? e.SheetNames[r.SID] : "SH33TJSSAME" + e[a[0]][0];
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
function Df(e, t, r) {
  var a = Jo(e, t, r);
  return a == "#REF" ? a : Rm(a, r);
}
function Ir(e, t, r, a, n) {
  var i = n && n.biff || 8, s = (
    /*range != null ? range :*/
    { s: { c: 0, r: 0 } }
  ), f = [], c, o, l, h = 0, u = 0, x, p = "";
  if (!e[0] || !e[0][0]) return "";
  for (var d = -1, g = "", w = 0, E = e[0].length; w < E; ++w) {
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
        if (c = f.pop(), o = f.pop(), d >= 0) {
          switch (e[0][d][1][0]) {
            case 0:
              g = nr(" ", e[0][d][1][1]);
              break;
            case 1:
              g = nr("\r", e[0][d][1][1]);
              break;
            default:
              if (g = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][d][1][0]);
          }
          o = o + g, d = -1;
        }
        f.push(o + Dm[v[0]] + c);
        break;
      case "PtgIsect":
        c = f.pop(), o = f.pop(), f.push(o + " " + c);
        break;
      case "PtgUnion":
        c = f.pop(), o = f.pop(), f.push(o + "," + c);
        break;
      case "PtgRange":
        c = f.pop(), o = f.pop(), f.push(o + ":" + c);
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
        l = An(v[1][1], s, n), f.push(Fn(l, i));
        break;
      case "PtgRefN":
        l = r ? An(v[1][1], r, n) : v[1][1], f.push(Fn(l, i));
        break;
      case "PtgRef3d":
        h = /*::Number(*/
        v[1][1], l = An(v[1][2], s, n), p = Df(a, h, n), f.push(p + "!" + Fn(l, i));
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
        x = of(v[1][1], r ? { s: r } : s, n), f.push(ts(x, n));
        break;
      case "PtgArea":
        x = of(v[1][1], s, n), f.push(ts(x, n));
        break;
      case "PtgArea3d":
        h = /*::Number(*/
        v[1][1], x = v[1][2], p = Df(a, h, n), f.push(p + "!" + ts(x, n));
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
            var B = (Jo(a, C, n) || "").split(";;");
            B[u - 1] ? M = B[u - 1] : M += "SH33TJSERRX";
          }
          f.push(M);
          break;
        }
        D || (D = { Name: "SH33TJSERRY" }), f.push(D.Name);
        break;
      case "PtgParen":
        var Y = "(", he = ")";
        if (d >= 0) {
          switch (g = "", e[0][d][1][0]) {
            case 2:
              Y = nr(" ", e[0][d][1][1]) + Y;
              break;
            case 3:
              Y = nr("\r", e[0][d][1][1]) + Y;
              break;
            case 4:
              he = nr(" ", e[0][d][1][1]) + he;
              break;
            case 5:
              he = nr("\r", e[0][d][1][1]) + he;
              break;
            default:
              if (n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + e[0][d][1][0]);
          }
          d = -1;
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
        var W = { c: r.c, r: r.r };
        if (a.sharedf[Ee(l)]) {
          var ee = a.sharedf[Ee(l)];
          f.push(Ir(ee, s, W, a, n));
        } else {
          var ae = !1;
          for (c = 0; c != a.arrayf.length; ++c)
            if (o = a.arrayf[c], !(l.c < o[0].s.c || l.c > o[0].e.c) && !(l.r < o[0].s.r || l.r > o[0].e.r)) {
              f.push(Ir(o[1], s, W, a, n)), ae = !0;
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
        f.push("{" + Bm(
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
    var Re = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (n.biff != 3 && d >= 0 && Re.indexOf(e[0][w][0]) == -1) {
      v = e[0][d];
      var H = !0;
      switch (v[1][0]) {
        case 4:
          H = !1;
        case 0:
          g = nr(" ", v[1][1]);
          break;
        case 5:
          H = !1;
        case 1:
          g = nr("\r", v[1][1]);
          break;
        default:
          if (g = "", n.WTF) throw new Error("Unexpected PtgAttrSpaceType " + v[1][0]);
      }
      f.push((H ? g : "") + f.pop() + (H ? "" : g)), d = -1;
    }
  }
  if (f.length > 1 && n.WTF) throw new Error("bad formula stack");
  return f[0];
}
function Lm(e, t, r) {
  var a = e.l + t, n = r.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Lr(e, t - 2)];
  var f = ri(e, s, r);
  return t !== s + n && (i = ei(e, t - s - n, f, r)), e.l = a, [f, i];
}
function Pm(e, t, r) {
  var a = e.l + t, n = r.biff == 2 ? 1 : 2, i, s = e.read_shift(n);
  if (s == 65535) return [[], Lr(e, t - 2)];
  var f = ri(e, s, r);
  return t !== s + n && (i = ei(e, t - s - n, f, r)), e.l = a, [f, i];
}
function Mm(e, t, r, a) {
  var n = e.l + t, i = ri(e, a, r), s;
  return n !== e.l && (s = ei(e, n - e.l, i, r)), [i, s];
}
function Um(e, t, r) {
  var a = e.l + t, n, i = e.read_shift(2), s = ri(e, i, r);
  return i == 65535 ? [[], Lr(e, t - 2)] : (t !== i + 2 && (n = ei(e, a - i - 2, s, r)), [s, n]);
}
function Wm(e) {
  var t;
  if (Ht(e, e.l + 6) !== 65535) return [Dr(e), "n"];
  switch (e[e.l]) {
    case 0:
      return e.l += 8, ["String", "s"];
    case 1:
      return t = e[e.l + 2] === 1, e.l += 8, [t, "b"];
    case 2:
      return t = e[e.l + 2], e.l += 8, [t, "e"];
    case 3:
      return e.l += 8, ["", "s"];
  }
  return [];
}
function Hm(e) {
  if (e == null) {
    var t = q(8);
    return t.write_shift(1, 3), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 65535), t;
  } else if (typeof e == "number") return Aa(e);
  return Aa(0);
}
function fs(e, t, r) {
  var a = e.l + t, n = Bt(e);
  r.biff == 2 && ++e.l;
  var i = Wm(e), s = e.read_shift(1);
  r.biff != 2 && (e.read_shift(1), r.biff >= 5 && e.read_shift(4));
  var f = Pm(e, a - e.l, r);
  return { cell: n, val: i[0], formula: f, shared: s >> 3 & 1, tt: i[1] };
}
function Vm(e, t, r, a, n) {
  var i = ba(t, r, n), s = Hm(e.v), f = q(6), c = 33;
  f.write_shift(2, c), f.write_shift(4, 0);
  for (var o = q(e.bf.length), l = 0; l < e.bf.length; ++l) o[l] = e.bf[l];
  var h = Er([i, s, f, o]);
  return h;
}
function zi(e, t, r) {
  var a = e.read_shift(4), n = ri(e, a, r), i = e.read_shift(4), s = i > 0 ? ei(e, i, n, r) : null;
  return [n, s];
}
var $m = zi, Gi = zi, zm = zi, Gm = zi, jm = {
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
}, qo = {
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
}, Xm = {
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
function Rf(e) {
  return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(t, r) {
    return r.replace(/\./g, "");
  }), e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1"), e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function Ym(e) {
  var t = "of:=" + e.replace(o0, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return t.replace(/;/g, "|").replace(/,/g, ";");
}
function cs(e) {
  var t = e.split(":"), r = t[0].split(".")[0];
  return [r, t[0].split(".")[1] + (t.length > 1 ? ":" + (t[1].split(".")[1] || t[1].split(".")[0]) : "")];
}
function Km(e) {
  return e.replace(/\./, "!");
}
var Cn = {}, qa = {}, On = typeof Map < "u";
function u0(e, t, r) {
  var a = 0, n = e.length;
  if (r) {
    if (On ? r.has(t) : Object.prototype.hasOwnProperty.call(r, t)) {
      for (var i = On ? r.get(t) : r[t]; a < i.length; ++a)
        if (e[i[a]].t === t)
          return e.Count++, i[a];
    }
  } else for (; a < n; ++a)
    if (e[a].t === t)
      return e.Count++, a;
  return e[n] = { t }, e.Count++, e.Unique++, r && (On ? (r.has(t) || r.set(t, []), r.get(t).push(n)) : (Object.prototype.hasOwnProperty.call(r, t) || (r[t] = []), r[t].push(n))), n;
}
function ji(e, t) {
  var r = { min: e + 1, max: e + 1 }, a = -1;
  return t.MDW && (Nr = t.MDW), t.width != null ? r.customWidth = 1 : t.wpx != null ? a = $n(t.wpx) : t.wch != null && (a = t.wch), a > -1 ? (r.width = Bi(a), r.customWidth = 1) : t.width != null && (r.width = t.width), t.hidden && (r.hidden = !0), t.level != null && (r.outlineLevel = r.level = t.level), r;
}
function Sa(e, t) {
  if (e) {
    var r = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    t == "xlml" && (r = [1, 1, 1, 1, 0.5, 0.5]), e.left == null && (e.left = r[0]), e.right == null && (e.right = r[1]), e.top == null && (e.top = r[2]), e.bottom == null && (e.bottom = r[3]), e.header == null && (e.header = r[4]), e.footer == null && (e.footer = r[5]);
  }
}
function xa(e, t, r) {
  var a = r.revssf[t.z != null ? t.z : "General"], n = 60, i = e.length;
  if (a == null && r.ssf) {
    for (; n < 392; ++n) if (r.ssf[n] == null) {
      $t(t.z, n), r.ssf[n] = t.z, r.revssf[t.z] = a = n;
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
function Zo(e, t, r, a, n, i) {
  try {
    a.cellNF && (e.z = ye[t]);
  } catch (f) {
    if (a.WTF) throw f;
  }
  if (!(e.t === "z" && !a.cellStyles)) {
    if (e.t === "d" && typeof e.v == "string" && (e.v = Je(e.v)), (!a || a.cellText !== !1) && e.t !== "z") try {
      if (ye[t] == null && $t(jh[t] || "General", t), e.t === "e") e.w = e.w || Jt[e.v];
      else if (t === 0)
        if (e.t === "n")
          (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v);
        else if (e.t === "d") {
          var s = wr(e.v);
          (s | 0) === s ? e.w = s.toString(10) : e.w = Ln(s);
        } else {
          if (e.v === void 0) return "";
          e.w = Ta(e.v, qa);
        }
      else e.t === "d" ? e.w = pt(t, wr(e.v), qa) : e.w = pt(t, e.v, qa);
    } catch (f) {
      if (a.WTF) throw f;
    }
    if (a.cellStyles && r != null)
      try {
        e.s = i.Fills[r], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = Ni(n.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), a.WTF && (e.s.fgColor.raw_rgb = n.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = Ni(n.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), a.WTF && (e.s.bgColor.raw_rgb = n.themeElements.clrScheme[e.s.bgColor.theme].rgb));
      } catch (f) {
        if (a.WTF && i.Fills) throw f;
      }
  }
}
function Jm(e, t, r) {
  if (e && e["!ref"]) {
    var a = Ue(e["!ref"]);
    if (a.e.c < a.s.c || a.e.r < a.s.r) throw new Error("Bad range (" + r + "): " + e["!ref"]);
  }
}
function qm(e, t) {
  var r = Ue(t);
  r.s.r <= r.e.r && r.s.c <= r.e.c && r.s.r >= 0 && r.s.c >= 0 && (e["!ref"] = Fe(r));
}
var Zm = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g, Qm = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/, e2 = /<(?:\w:)?hyperlink [^>]*>/mg, r2 = /"(\w*:\w*)"/, t2 = /<(?:\w:)?col\b[^>]*[\/]?>/g, a2 = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g, n2 = /<(?:\w:)?pageMargins[^>]*\/>/g, Qo = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/, i2 = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/, s2 = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function f2(e, t, r, a, n, i, s) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var f = t.dense ? [] : {}, c = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, o = "", l = "", h = e.match(Qm);
  h ? (o = e.slice(0, h.index), l = e.slice(h.index + h[0].length)) : o = l = e;
  var u = o.match(Qo);
  u ? x0(u[0], f, n, r) : (u = o.match(i2)) && o2(u[0], u[1] || "", f, n, r);
  var x = (o.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
  if (x > 0) {
    var p = o.slice(x, x + 50).match(r2);
    p && qm(f, p[1]);
  }
  var d = o.match(s2);
  d && d[1] && E2(d[1], n);
  var g = [];
  if (t.cellStyles) {
    var w = o.match(t2);
    w && m2(g, w);
  }
  h && k2(h[1], f, t, c, i, s);
  var E = l.match(a2);
  E && (f["!autofilter"] = w2(E[0]));
  var v = [], N = l.match(Zm);
  if (N) for (x = 0; x != N.length; ++x)
    v[x] = Ue(N[x].slice(N[x].indexOf('"') + 1));
  var S = l.match(e2);
  S && d2(f, S, a);
  var I = l.match(n2);
  if (I && (f["!margins"] = p2(Te(I[0]))), !f["!ref"] && c.e.c >= c.s.c && c.e.r >= c.s.r && (f["!ref"] = Fe(c)), t.sheetRows > 0 && f["!ref"]) {
    var k = Ue(f["!ref"]);
    t.sheetRows <= +k.e.r && (k.e.r = t.sheetRows - 1, k.e.r > c.e.r && (k.e.r = c.e.r), k.e.r < k.s.r && (k.s.r = k.e.r), k.e.c > c.e.c && (k.e.c = c.e.c), k.e.c < k.s.c && (k.s.c = k.e.c), f["!fullref"] = f["!ref"], f["!ref"] = Fe(k));
  }
  return g.length > 0 && (f["!cols"] = g), v.length > 0 && (f["!merges"] = v), f;
}
function c2(e) {
  if (e.length === 0) return "";
  for (var t = '<mergeCells count="' + e.length + '">', r = 0; r != e.length; ++r) t += '<mergeCell ref="' + Fe(e[r]) + '"/>';
  return t + "</mergeCells>";
}
function x0(e, t, r, a) {
  var n = Te(e);
  r.Sheets[a] || (r.Sheets[a] = {}), n.codeName && (r.Sheets[a].CodeName = Me(Ge(n.codeName)));
}
function o2(e, t, r, a, n) {
  x0(e.slice(0, e.indexOf(">")), r, a, n);
}
function l2(e, t, r, a, n) {
  var i = !1, s = {}, f = null;
  if (a.bookType !== "xlsx" && t.vbaraw) {
    var c = t.SheetNames[r];
    try {
      t.Workbook && (c = t.Workbook.Sheets[r].CodeName || c);
    } catch {
    }
    i = !0, s.codeName = It(ze(c));
  }
  if (e && e["!outline"]) {
    var o = { summaryBelow: 1, summaryRight: 1 };
    e["!outline"].above && (o.summaryBelow = 0), e["!outline"].left && (o.summaryRight = 0), f = (f || "") + oe("outlinePr", null, o);
  }
  !i && !f || (n[n.length] = oe("sheetPr", f, s));
}
var h2 = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"], u2 = [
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
  var t = { sheet: 1 };
  return h2.forEach(function(r) {
    e[r] != null && e[r] && (t[r] = "1");
  }), u2.forEach(function(r) {
    e[r] != null && !e[r] && (t[r] = "0");
  }), e.password && (t.password = s0(e.password).toString(16).toUpperCase()), oe("sheetProtection", null, t);
}
function d2(e, t, r) {
  for (var a = Array.isArray(e), n = 0; n != t.length; ++n) {
    var i = Te(Ge(t[n]), !0);
    if (!i.ref) return;
    var s = ((r || {})["!id"] || [])[i.id];
    s ? (i.Target = s.Target, i.location && (i.Target += "#" + Me(i.location))) : (i.Target = "#" + Me(i.location), s = { Target: i.Target, TargetMode: "Internal" }), i.Rel = s, i.tooltip && (i.Tooltip = i.tooltip, delete i.tooltip);
    for (var f = Ue(i.ref), c = f.s.r; c <= f.e.r; ++c) for (var o = f.s.c; o <= f.e.c; ++o) {
      var l = Ee({ c: o, r: c });
      a ? (e[c] || (e[c] = []), e[c][o] || (e[c][o] = { t: "z", v: void 0 }), e[c][o].l = i) : (e[l] || (e[l] = { t: "z", v: void 0 }), e[l].l = i);
    }
  }
}
function p2(e) {
  var t = {};
  return ["left", "right", "top", "bottom", "header", "footer"].forEach(function(r) {
    e[r] && (t[r] = parseFloat(e[r]));
  }), t;
}
function g2(e) {
  return Sa(e), oe("pageMargins", null, e);
}
function m2(e, t) {
  for (var r = !1, a = 0; a != t.length; ++a) {
    var n = Te(t[a], !0);
    n.hidden && (n.hidden = Ke(n.hidden));
    var i = parseInt(n.min, 10) - 1, s = parseInt(n.max, 10) - 1;
    for (n.outlineLevel && (n.level = +n.outlineLevel || 0), delete n.min, delete n.max, n.width = +n.width, !r && n.width && (r = !0, f0(n.width)), sa(n); i <= s; ) e[i++] = qe(n);
  }
}
function v2(e, t) {
  for (var r = ["<cols>"], a, n = 0; n != t.length; ++n)
    (a = t[n]) && (r[r.length] = oe("col", null, ji(n, a)));
  return r[r.length] = "</cols>", r.join("");
}
function w2(e) {
  var t = { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
  return t;
}
function _2(e, t, r, a) {
  var n = typeof e.ref == "string" ? e.ref : Fe(e.ref);
  r.Workbook || (r.Workbook = { Sheets: [] }), r.Workbook.Names || (r.Workbook.Names = []);
  var i = r.Workbook.Names, s = Xr(n);
  s.s.r == s.e.r && (s.e.r = Xr(t["!ref"]).e.r, n = Fe(s));
  for (var f = 0; f < i.length; ++f) {
    var c = i[f];
    if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == a) {
      c.Ref = "'" + r.SheetNames[a] + "'!" + n;
      break;
    }
  }
  return f == i.length && i.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + r.SheetNames[a] + "'!" + n }), oe("autoFilter", null, { ref: n });
}
var y2 = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function E2(e, t) {
  t.Views || (t.Views = [{}]), (e.match(y2) || []).forEach(function(r, a) {
    var n = Te(r);
    t.Views[a] || (t.Views[a] = {}), +n.zoomScale && (t.Views[a].zoom = +n.zoomScale), Ke(n.rightToLeft) && (t.Views[a].RTL = !0);
  });
}
function S2(e, t, r, a) {
  var n = { workbookViewId: "0" };
  return (((a || {}).Workbook || {}).Views || [])[0] && (n.rightToLeft = a.Workbook.Views[0].RTL ? "1" : "0"), oe("sheetViews", oe("sheetView", null, n), {});
}
function T2(e, t, r, a) {
  if (e.c && r["!comments"].push([t, e.c]), e.v === void 0 && typeof e.f != "string" || e.t === "z" && !e.f) return "";
  var n = "", i = e.t, s = e.v;
  if (e.t !== "z") switch (e.t) {
    case "b":
      n = e.v ? "1" : "0";
      break;
    case "n":
      n = "" + e.v;
      break;
    case "e":
      n = Jt[e.v];
      break;
    case "d":
      a && a.cellDates ? n = Je(e.v, -1).toISOString() : (e = qe(e), e.t = "n", n = "" + (e.v = wr(Je(e.v)))), typeof e.z > "u" && (e.z = ye[14]);
      break;
    default:
      n = e.v;
      break;
  }
  var f = Ar("v", ze(n)), c = { r: t }, o = xa(a.cellXfs, e, a);
  switch (o !== 0 && (c.s = o), e.t) {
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
        f = Ar("v", "" + u0(a.Strings, e.v, a.revStrings)), c.t = "s";
        break;
      }
      c.t = "str";
      break;
  }
  if (e.t != i && (e.t = i, e.v = s), typeof e.f == "string" && e.f) {
    var l = e.F && e.F.slice(0, t.length) == t ? { t: "array", ref: e.F } : null;
    f = oe("f", ze(e.f), l) + (e.v != null ? f : "");
  }
  return e.l && r["!links"].push([t, e.l]), e.D && (c.cm = 1), oe("c", f, c);
}
var k2 = /* @__PURE__ */ function() {
  var e = /<(?:\w+:)?c[ \/>]/, t = /<\/(?:\w+:)?row>/, r = /r=["']([^"']*)["']/, a = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/, n = /ref=["']([^"']*)["']/, i = Pn("v"), s = Pn("f");
  return function(c, o, l, h, u, x) {
    for (var p = 0, d = "", g = [], w = [], E = 0, v = 0, N = 0, S = "", I, k, U = 0, C = 0, D, M, B = 0, Y = 0, he = Array.isArray(x.CellXf), W, ee = [], ae = [], Re = Array.isArray(o), H = [], _e = {}, ke = !1, O = !!l.sheetStubs, P = c.split(t), R = 0, L = P.length; R != L; ++R) {
      d = P[R].trim();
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
              if (k = Te(d.slice(fe, p), !0), U = k.r != null ? parseInt(k.r, 10) : U + 1, C = -1, l.sheetRows && l.sheetRows < U) continue;
              _e = {}, ke = !1, k.ht && (ke = !0, _e.hpt = parseFloat(k.ht), _e.hpx = en(_e.hpt)), k.hidden == "1" && (ke = !0, _e.hidden = !0), k.outlineLevel != null && (ke = !0, _e.level = +k.outlineLevel), ke && (H[U - 1] = _e);
            }
            break;
          case "<":
            fe = p;
            break;
        }
        if (fe >= p) break;
        if (k = Te(d.slice(fe, p), !0), U = k.r != null ? parseInt(k.r, 10) : U + 1, C = -1, !(l.sheetRows && l.sheetRows < U)) {
          h.s.r > U - 1 && (h.s.r = U - 1), h.e.r < U - 1 && (h.e.r = U - 1), l && l.cellStyles && (_e = {}, ke = !1, k.ht && (ke = !0, _e.hpt = parseFloat(k.ht), _e.hpx = en(_e.hpt)), k.hidden == "1" && (ke = !0, _e.hidden = !0), k.outlineLevel != null && (ke = !0, _e.level = +k.outlineLevel), ke && (H[U - 1] = _e)), g = d.slice(p).split(e);
          for (var ce = 0; ce != g.length && g[ce].trim().charAt(0) == "<"; ++ce) ;
          for (g = g.slice(ce), p = 0; p != g.length; ++p)
            if (d = g[p].trim(), d.length !== 0) {
              if (w = d.match(r), E = p, v = 0, N = 0, d = "<c " + (d.slice(0, 1) == "<" ? ">" : "") + d, w != null && w.length === 2) {
                for (E = 0, S = w[1], v = 0; v != S.length && !((N = S.charCodeAt(v) - 64) < 1 || N > 26); ++v)
                  E = 26 * E + N;
                --E, C = E;
              } else ++C;
              for (v = 0; v != d.length && d.charCodeAt(v) !== 62; ++v) ;
              if (++v, k = Te(d.slice(0, v), !0), k.r || (k.r = Ee({ r: U - 1, c: C })), S = d.slice(v), I = { t: "" }, (w = S.match(i)) != null && /*::cref != null && */
              w[1] !== "" && (I.v = Me(w[1])), l.cellFormula) {
                if ((w = S.match(s)) != null && /*::cref != null && */
                w[1] !== "") {
                  if (I.f = Me(Ge(w[1])).replace(/\r\n/g, `
`), l.xlfn || (I.f = If(I.f)), /*::cref != null && cref[0] != null && */
                  w[0].indexOf('t="array"') > -1)
                    I.F = (S.match(n) || [])[1], I.F.indexOf(":") > -1 && ee.push([Ue(I.F), I.F]);
                  else if (
                    /*::cref != null && cref[0] != null && */
                    w[0].indexOf('t="shared"') > -1
                  ) {
                    M = Te(w[0]);
                    var ie = Me(Ge(w[1]));
                    l.xlfn || (ie = If(ie)), ae[parseInt(M.si, 10)] = [M, ie, k.r];
                  }
                } else (w = S.match(/<f[^>]*\/>/)) && (M = Te(w[0]), ae[M.si] && (I.f = yg(ae[M.si][1], ae[M.si][2], k.r)));
                var te = ar(k.r);
                for (v = 0; v < ee.length; ++v)
                  te.r >= ee[v][0].s.r && te.r <= ee[v][0].e.r && te.c >= ee[v][0].s.c && te.c <= ee[v][0].e.c && (I.F = ee[v][1]);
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
                    D = Cn[parseInt(I.v, 10)], I.v = D.t, I.r = D.r, l.cellHTML && (I.h = D.h);
                  break;
                case "str":
                  I.t = "s", I.v = I.v != null ? Ge(I.v) : "", l.cellHTML && (I.h = Gs(I.v));
                  break;
                case "inlineStr":
                  w = S.match(a), I.t = "s", w != null && (D = i0(w[1])) ? (I.v = D.t, l.cellHTML && (I.h = D.h)) : I.v = "";
                  break;
                case "b":
                  I.v = Ke(I.v);
                  break;
                case "d":
                  l.cellDates ? I.v = Je(I.v, 1) : (I.v = wr(Je(I.v, 1)), I.t = "n");
                  break;
                case "e":
                  (!l || l.cellText !== !1) && (I.w = I.v), I.v = eo[I.v];
                  break;
              }
              if (B = Y = 0, W = null, he && k.s !== void 0 && (W = x.CellXf[k.s], W != null && (W.numFmtId != null && (B = W.numFmtId), l.cellStyles && W.fillId != null && (Y = W.fillId))), Zo(I, B, Y, l, u, x), l.cellDates && he && I.t == "n" && an(ye[B]) && (I.t = "d", I.v = Vi(I.v)), k.cm && l.xlmeta) {
                var Ce = (l.xlmeta.Cell || [])[+k.cm - 1];
                Ce && Ce.type == "XLDAPR" && (I.D = !0);
              }
              if (Re) {
                var b = ar(k.r);
                o[b.r] || (o[b.r] = []), o[b.r][b.c] = I;
              } else o[k.r] = I;
            }
        }
      }
    }
    H.length > 0 && (o["!rows"] = H);
  };
}();
function A2(e, t, r, a) {
  var n = [], i = [], s = Ue(e["!ref"]), f = "", c, o = "", l = [], h = 0, u = 0, x = e["!rows"], p = Array.isArray(e), d = { r: o }, g, w = -1;
  for (u = s.s.c; u <= s.e.c; ++u) l[u] = tr(u);
  for (h = s.s.r; h <= s.e.r; ++h) {
    for (i = [], o = hr(h), u = s.s.c; u <= s.e.c; ++u) {
      c = l[u] + o;
      var E = p ? (e[h] || [])[u] : e[c];
      E !== void 0 && (f = T2(E, c, e, t)) != null && i.push(f);
    }
    (i.length > 0 || x && x[h]) && (d = { r: o }, x && x[h] && (g = x[h], g.hidden && (d.hidden = 1), w = -1, g.hpx ? w = zn(g.hpx) : g.hpt && (w = g.hpt), w > -1 && (d.ht = w, d.customHeight = 1), g.level && (d.outlineLevel = g.level)), n[n.length] = oe("row", i.join(""), d));
  }
  if (x) for (; h < x.length; ++h)
    x && x[h] && (d = { r: h + 1 }, g = x[h], g.hidden && (d.hidden = 1), w = -1, g.hpx ? w = zn(g.hpx) : g.hpt && (w = g.hpt), w > -1 && (d.ht = w, d.customHeight = 1), g.level && (d.outlineLevel = g.level), n[n.length] = oe("row", "", d));
  return n.join("");
}
function el(e, t, r, a) {
  var n = [ur, oe("worksheet", null, {
    xmlns: Ia[0],
    "xmlns:r": vr.r
  })], i = r.SheetNames[e], s = 0, f = "", c = r.Sheets[i];
  c == null && (c = {});
  var o = c["!ref"] || "A1", l = Ue(o);
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (t.WTF) throw new Error("Range " + o + " exceeds format limit A1:XFD1048576");
    l.e.c = Math.min(l.e.c, 16383), l.e.r = Math.min(l.e.c, 1048575), o = Fe(l);
  }
  a || (a = {}), c["!comments"] = [];
  var h = [];
  l2(c, r, e, t, n), n[n.length] = oe("dimension", null, { ref: o }), n[n.length] = S2(c, t, e, r), t.sheetFormat && (n[n.length] = oe("sheetFormatPr", null, {
    defaultRowHeight: t.sheetFormat.defaultRowHeight || "16",
    baseColWidth: t.sheetFormat.baseColWidth || "10",
    outlineLevelRow: t.sheetFormat.outlineLevelRow || "7"
  })), c["!cols"] != null && c["!cols"].length > 0 && (n[n.length] = v2(c, c["!cols"])), n[s = n.length] = "<sheetData/>", c["!links"] = [], c["!ref"] != null && (f = A2(c, t), f.length > 0 && (n[n.length] = f)), n.length > s + 1 && (n[n.length] = "</sheetData>", n[s] = n[s].replace("/>", ">")), c["!protect"] && (n[n.length] = x2(c["!protect"])), c["!autofilter"] != null && (n[n.length] = _2(c["!autofilter"], c, r, e)), c["!merges"] != null && c["!merges"].length > 0 && (n[n.length] = c2(c["!merges"]));
  var u = -1, x, p = -1;
  return (
    /*::(*/
    c["!links"].length > 0 && (n[n.length] = "<hyperlinks>", c["!links"].forEach(function(d) {
      d[1].Target && (x = { ref: d[0] }, d[1].Target.charAt(0) != "#" && (p = $e(a, -1, ze(d[1].Target).replace(/#.*$/, ""), Be.HLINK), x["r:id"] = "rId" + p), (u = d[1].Target.indexOf("#")) > -1 && (x.location = ze(d[1].Target.slice(u + 1))), d[1].Tooltip && (x.tooltip = ze(d[1].Tooltip)), n[n.length] = oe("hyperlink", null, x));
    }), n[n.length] = "</hyperlinks>"), delete c["!links"], c["!margins"] != null && (n[n.length] = g2(c["!margins"])), (!t || t.ignoreEC || t.ignoreEC == null) && (n[n.length] = Ar("ignoredErrors", oe("ignoredError", null, { numberStoredAsText: 1, sqref: o }))), h.length > 0 && (p = $e(a, -1, "../drawings/drawing" + (e + 1) + ".xml", Be.DRAW), n[n.length] = oe("drawing", null, { "r:id": "rId" + p }), c["!drawing"] = h), c["!comments"].length > 0 && (p = $e(a, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Be.VML), n[n.length] = oe("legacyDrawing", null, { "r:id": "rId" + p }), c["!legacy"] = p), n.length > 1 && (n[n.length] = "</worksheet>", n[1] = n[1].replace("/>", ">")), n.join("")
  );
}
function F2(e, t) {
  var r = {}, a = e.l + t;
  r.r = e.read_shift(4), e.l += 4;
  var n = e.read_shift(2);
  e.l += 1;
  var i = e.read_shift(1);
  return e.l = a, i & 7 && (r.level = i & 7), i & 16 && (r.hidden = !0), i & 32 && (r.hpt = n / 20), r;
}
function b2(e, t, r) {
  var a = q(145), n = (r["!rows"] || [])[e] || {};
  a.write_shift(4, e), a.write_shift(4, 0);
  var i = 320;
  n.hpx ? i = zn(n.hpx) * 20 : n.hpt && (i = n.hpt * 20), a.write_shift(2, i), a.write_shift(1, 0);
  var s = 0;
  n.level && (s |= n.level), n.hidden && (s |= 16), (n.hpx || n.hpt) && (s |= 32), a.write_shift(1, s), a.write_shift(1, 0);
  var f = 0, c = a.l;
  a.l += 4;
  for (var o = { r: e, c: 0 }, l = 0; l < 16; ++l)
    if (!(t.s.c > l + 1 << 10 || t.e.c < l << 10)) {
      for (var h = -1, u = -1, x = l << 10; x < l + 1 << 10; ++x) {
        o.c = x;
        var p = Array.isArray(r) ? (r[o.r] || [])[o.c] : r[Ee(o)];
        p && (h < 0 && (h = x), u = x);
      }
      h < 0 || (++f, a.write_shift(4, h), a.write_shift(4, u));
    }
  var d = a.l;
  return a.l = c, a.write_shift(4, f), a.l = d, a.length > a.l ? a.slice(0, a.l) : a;
}
function C2(e, t, r, a) {
  var n = b2(a, r, t);
  (n.length > 17 || (t["!rows"] || [])[a]) && re(e, 0, n);
}
var O2 = Ra, I2 = fn;
function N2() {
}
function B2(e, t) {
  var r = {}, a = e[e.l];
  return ++e.l, r.above = !(a & 64), r.left = !(a & 128), e.l += 18, r.name = Lu(e), r;
}
function D2(e, t, r) {
  r == null && (r = q(84 + 4 * e.length));
  var a = 192;
  t && (t.above && (a &= -65), t.left && (a &= -129)), r.write_shift(1, a);
  for (var n = 1; n < 3; ++n) r.write_shift(1, 0);
  return Ci({ auto: 1 }, r), r.write_shift(-4, -1), r.write_shift(-4, -1), Kc(e, r), r.slice(0, r.l);
}
function R2(e) {
  var t = gt(e);
  return [t];
}
function L2(e, t, r) {
  return r == null && (r = q(8)), Na(t, r);
}
function P2(e) {
  var t = Ba(e);
  return [t];
}
function M2(e, t, r) {
  return r == null && (r = q(4)), Da(t, r);
}
function U2(e) {
  var t = gt(e), r = e.read_shift(1);
  return [t, r, "b"];
}
function W2(e, t, r) {
  return r == null && (r = q(9)), Na(t, r), r.write_shift(1, e.v ? 1 : 0), r;
}
function H2(e) {
  var t = Ba(e), r = e.read_shift(1);
  return [t, r, "b"];
}
function V2(e, t, r) {
  return r == null && (r = q(5)), Da(t, r), r.write_shift(1, e.v ? 1 : 0), r;
}
function $2(e) {
  var t = gt(e), r = e.read_shift(1);
  return [t, r, "e"];
}
function z2(e, t, r) {
  return r == null && (r = q(9)), Na(t, r), r.write_shift(1, e.v), r;
}
function G2(e) {
  var t = Ba(e), r = e.read_shift(1);
  return [t, r, "e"];
}
function j2(e, t, r) {
  return r == null && (r = q(8)), Da(t, r), r.write_shift(1, e.v), r.write_shift(2, 0), r.write_shift(1, 0), r;
}
function X2(e) {
  var t = gt(e), r = e.read_shift(4);
  return [t, r, "s"];
}
function Y2(e, t, r) {
  return r == null && (r = q(12)), Na(t, r), r.write_shift(4, t.v), r;
}
function K2(e) {
  var t = Ba(e), r = e.read_shift(4);
  return [t, r, "s"];
}
function J2(e, t, r) {
  return r == null && (r = q(8)), Da(t, r), r.write_shift(4, t.v), r;
}
function q2(e) {
  var t = gt(e), r = Dr(e);
  return [t, r, "n"];
}
function Z2(e, t, r) {
  return r == null && (r = q(16)), Na(t, r), Aa(e.v, r), r;
}
function rl(e) {
  var t = Ba(e), r = Dr(e);
  return [t, r, "n"];
}
function Q2(e, t, r) {
  return r == null && (r = q(12)), Da(t, r), Aa(e.v, r), r;
}
function ev(e) {
  var t = gt(e), r = e0(e);
  return [t, r, "n"];
}
function rv(e, t, r) {
  return r == null && (r = q(12)), Na(t, r), Jc(e.v, r), r;
}
function tv(e) {
  var t = Ba(e), r = e0(e);
  return [t, r, "n"];
}
function av(e, t, r) {
  return r == null && (r = q(8)), Da(t, r), Jc(e.v, r), r;
}
function nv(e) {
  var t = gt(e), r = qs(e);
  return [t, r, "is"];
}
function iv(e) {
  var t = gt(e), r = Rr(e);
  return [t, r, "str"];
}
function sv(e, t, r) {
  return r == null && (r = q(12 + 4 * e.v.length)), Na(t, r), Sr(e.v, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function fv(e) {
  var t = Ba(e), r = Rr(e);
  return [t, r, "str"];
}
function cv(e, t, r) {
  return r == null && (r = q(8 + 4 * e.v.length)), Da(t, r), Sr(e.v, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function ov(e, t, r) {
  var a = e.l + t, n = gt(e);
  n.r = r["!row"];
  var i = e.read_shift(1), s = [n, i, "b"];
  if (r.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, r);
    s[3] = Ir(f, null, n, r.supbooks, r);
  } else e.l = a;
  return s;
}
function lv(e, t, r) {
  var a = e.l + t, n = gt(e);
  n.r = r["!row"];
  var i = e.read_shift(1), s = [n, i, "e"];
  if (r.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, r);
    s[3] = Ir(f, null, n, r.supbooks, r);
  } else e.l = a;
  return s;
}
function hv(e, t, r) {
  var a = e.l + t, n = gt(e);
  n.r = r["!row"];
  var i = Dr(e), s = [n, i, "n"];
  if (r.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, r);
    s[3] = Ir(f, null, n, r.supbooks, r);
  } else e.l = a;
  return s;
}
function uv(e, t, r) {
  var a = e.l + t, n = gt(e);
  n.r = r["!row"];
  var i = Rr(e), s = [n, i, "str"];
  if (r.cellFormula) {
    e.l += 2;
    var f = Gi(e, a - e.l, r);
    s[3] = Ir(f, null, n, r.supbooks, r);
  } else e.l = a;
  return s;
}
var xv = Ra, dv = fn;
function pv(e, t) {
  return t == null && (t = q(4)), t.write_shift(4, e), t;
}
function gv(e, t) {
  var r = e.l + t, a = Ra(e), n = Zs(e), i = Rr(e), s = Rr(e), f = Rr(e);
  e.l = r;
  var c = { rfx: a, relId: n, loc: i, display: f };
  return s && (c.Tooltip = s), c;
}
function mv(e, t) {
  var r = q(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
  fn({ s: ar(e[0]), e: ar(e[0]) }, r), Qs("rId" + t, r);
  var a = e[1].Target.indexOf("#"), n = a == -1 ? "" : e[1].Target.slice(a + 1);
  return Sr(n || "", r), Sr(e[1].Tooltip || "", r), Sr("", r), r.slice(0, r.l);
}
function vv() {
}
function wv(e, t, r) {
  var a = e.l + t, n = qc(e), i = e.read_shift(1), s = [n];
  if (s[2] = i, r.cellFormula) {
    var f = $m(e, a - e.l, r);
    s[1] = f;
  } else e.l = a;
  return s;
}
function _v(e, t, r) {
  var a = e.l + t, n = Ra(e), i = [n];
  if (r.cellFormula) {
    var s = Gm(e, a - e.l, r);
    i[1] = s, e.l = a;
  } else e.l = a;
  return i;
}
function yv(e, t, r) {
  r == null && (r = q(18));
  var a = ji(e, t);
  r.write_shift(-4, e), r.write_shift(-4, e), r.write_shift(4, (a.width || 10) * 256), r.write_shift(
    4,
    0
    /*ixfe*/
  );
  var n = 0;
  return t.hidden && (n |= 1), typeof a.width == "number" && (n |= 2), t.level && (n |= t.level << 8), r.write_shift(2, n), r;
}
var tl = ["left", "right", "top", "bottom", "header", "footer"];
function Ev(e) {
  var t = {};
  return tl.forEach(function(r) {
    t[r] = Dr(e);
  }), t;
}
function Sv(e, t) {
  return t == null && (t = q(6 * 8)), Sa(e), tl.forEach(function(r) {
    Aa(e[r], t);
  }), t;
}
function Tv(e) {
  var t = e.read_shift(2);
  return e.l += 28, { RTL: t & 32 };
}
function kv(e, t, r) {
  r == null && (r = q(30));
  var a = 924;
  return (((t || {}).Views || [])[0] || {}).RTL && (a |= 32), r.write_shift(2, a), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(1, 0), r.write_shift(1, 0), r.write_shift(2, 0), r.write_shift(2, 100), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(2, 0), r.write_shift(4, 0), r;
}
function Av(e) {
  var t = q(24);
  return t.write_shift(4, 4), t.write_shift(4, 1), fn(e, t), t;
}
function Fv(e, t) {
  return t == null && (t = q(16 * 4 + 2)), t.write_shift(2, e.password ? s0(e.password) : 0), t.write_shift(4, 1), [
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
  ].forEach(function(r) {
    r[1] ? t.write_shift(4, e[r[0]] != null && !e[r[0]] ? 1 : 0) : t.write_shift(4, e[r[0]] != null && e[r[0]] ? 0 : 1);
  }), t;
}
function bv() {
}
function Cv() {
}
function Ov(e, t, r, a, n, i, s) {
  if (!e) return e;
  var f = t || {};
  a || (a = { "!id": {} });
  var c = f.dense ? [] : {}, o, l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, h = !1, u = !1, x, p, d, g, w, E, v, N, S, I = [];
  f.biff = 12, f["!row"] = 0;
  var k = 0, U = !1, C = [], D = {}, M = f.supbooks || /*::(*/
  n.supbooks || [[]];
  if (M.sharedf = D, M.arrayf = C, M.SheetNames = n.SheetNames || n.Sheets.map(function(Re) {
    return Re.name;
  }), !f.supbooks && (f.supbooks = M, n.Names))
    for (var B = 0; B < n.Names.length; ++B) M[0][B + 1] = n.Names[B];
  var Y = [], he = [], W = !1;
  Gn[16] = { n: "BrtShortReal", f: rl };
  var ee;
  if (Kt(e, function(H, _e, ke) {
    if (!u)
      switch (ke) {
        case 148:
          o = H;
          break;
        case 0:
          x = H, f.sheetRows && f.sheetRows <= x.r && (u = !0), N = hr(g = x.r), f["!row"] = x.r, (H.hidden || H.hpt || H.level != null) && (H.hpt && (H.hpx = en(H.hpt)), he[H.r] = H);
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
              v = Cn[H[1]], p.v = v.t, p.r = v.r;
              break;
            case "b":
              p.v = !!H[1];
              break;
            case "e":
              p.v = H[1], f.cellText !== !1 && (p.w = Jt[p.v]);
              break;
            case "str":
              p.t = "s", p.v = H[1];
              break;
            case "is":
              p.t = "s", p.v = H[1].t;
              break;
          }
          if ((d = s.CellXf[H[0].iStyleRef]) && Zo(p, d.numFmtId, null, f, i, s), w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (c[g] || (c[g] = []), c[g][w] = p) : c[tr(w) + N] = p, f.cellFormula) {
            for (U = !1, k = 0; k < C.length; ++k) {
              var O = C[k];
              x.r >= O[0].s.r && x.r <= O[0].e.r && w >= O[0].s.c && w <= O[0].e.c && (p.F = Fe(O[0]), U = !0);
            }
            !U && H.length > 3 && (p.f = H[3]);
          }
          if (l.s.r > x.r && (l.s.r = x.r), l.s.c > w && (l.s.c = w), l.e.r < x.r && (l.e.r = x.r), l.e.c < w && (l.e.c = w), f.cellDates && d && p.t == "n" && an(ye[d.numFmtId])) {
            var P = va(p.v);
            P && (p.t = "d", p.v = new Date(P.y, P.m - 1, P.d, P.H, P.M, P.S, P.u));
          }
          ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
          break;
        case 1:
        case 12:
          if (!f.sheetStubs || h) break;
          p = { t: "z", v: void 0 }, w = H[0].c == -1 ? w + 1 : H[0].c, f.dense ? (c[g] || (c[g] = []), c[g][w] = p) : c[tr(w) + N] = p, l.s.r > x.r && (l.s.r = x.r), l.s.c > w && (l.s.c = w), l.e.r < x.r && (l.e.r = x.r), l.e.c < w && (l.e.c = w), ee && (ee.type == "XLDAPR" && (p.D = !0), ee = void 0);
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
            f.dense ? (c[g] || (c[g] = []), c[g][w] || (c[g][w] = { t: "z", v: void 0 }), c[g][w].l = H) : (E = Ee({ c: w, r: g }), c[E] || (c[E] = { t: "z", v: void 0 }), c[E].l = H);
          break;
        case 426:
          if (!f.cellFormula) break;
          C.push(H), S = f.dense ? c[g][w] : c[tr(w) + N], S.f = Ir(H[1], l, { r: x.r, c: w }, M, f), S.F = Fe(H[0]);
          break;
        case 427:
          if (!f.cellFormula) break;
          D[Ee(H[0].s)] = H[1], S = f.dense ? c[g][w] : c[tr(w) + N], S.f = Ir(H[1], l, { r: x.r, c: w }, M, f);
          break;
        case 60:
          if (!f.cellStyles) break;
          for (; H.e >= H.s; )
            Y[H.e--] = { width: H.w / 256, hidden: !!(H.flags & 1), level: H.level }, W || (W = !0, f0(H.w / 256)), sa(Y[H.e + 1]);
          break;
        case 161:
          c["!autofilter"] = { ref: Fe(H) };
          break;
        case 476:
          c["!margins"] = H;
          break;
        case 147:
          n.Sheets[r] || (n.Sheets[r] = {}), H.name && (n.Sheets[r].CodeName = H.name), (H.above || H.left) && (c["!outline"] = { above: H.above, left: H.left });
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
          if (!_e.T) {
            if (!h || f.WTF) throw new Error("Unexpected record 0x" + ke.toString(16));
          }
      }
  }, f), delete f.supbooks, delete f["!row"], !c["!ref"] && (l.s.r < 2e6 || o && (o.e.r > 0 || o.e.c > 0 || o.s.r > 0 || o.s.c > 0)) && (c["!ref"] = Fe(o || l)), f.sheetRows && c["!ref"]) {
    var ae = Ue(c["!ref"]);
    f.sheetRows <= +ae.e.r && (ae.e.r = f.sheetRows - 1, ae.e.r > l.e.r && (ae.e.r = l.e.r), ae.e.r < ae.s.r && (ae.s.r = ae.e.r), ae.e.c > l.e.c && (ae.e.c = l.e.c), ae.e.c < ae.s.c && (ae.s.c = ae.e.c), c["!fullref"] = c["!ref"], c["!ref"] = Fe(ae));
  }
  return I.length > 0 && (c["!merges"] = I), Y.length > 0 && (c["!cols"] = Y), he.length > 0 && (c["!rows"] = he), c;
}
function Iv(e, t, r, a, n, i, s) {
  if (t.v === void 0) return !1;
  var f = "";
  switch (t.t) {
    case "b":
      f = t.v ? "1" : "0";
      break;
    case "d":
      t = qe(t), t.z = t.z || ye[14], t.v = wr(Je(t.v)), t.t = "n";
      break;
    case "n":
    case "e":
      f = "" + t.v;
      break;
    default:
      f = t.v;
      break;
  }
  var c = { r, c: a };
  switch (c.s = xa(n.cellXfs, t, n), t.l && i["!links"].push([Ee(c), t.l]), t.c && i["!comments"].push([Ee(c), t.c]), t.t) {
    case "s":
    case "str":
      return n.bookSST ? (f = u0(n.Strings, t.v, n.revStrings), c.t = "s", c.v = f, s ? re(e, 18, J2(t, c)) : re(e, 7, Y2(t, c))) : (c.t = "str", s ? re(e, 17, cv(t, c)) : re(e, 6, sv(t, c))), !0;
    case "n":
      return t.v == (t.v | 0) && t.v > -1e3 && t.v < 1e3 ? s ? re(e, 13, av(t, c)) : re(e, 2, rv(t, c)) : s ? re(e, 16, Q2(t, c)) : re(e, 5, Z2(t, c)), !0;
    case "b":
      return c.t = "b", s ? re(e, 15, V2(t, c)) : re(e, 4, W2(t, c)), !0;
    case "e":
      return c.t = "e", s ? re(e, 14, j2(t, c)) : re(e, 3, z2(t, c)), !0;
  }
  return s ? re(e, 12, M2(t, c)) : re(e, 1, L2(t, c)), !0;
}
function Nv(e, t, r, a) {
  var n = Ue(t["!ref"] || "A1"), i, s = "", f = [];
  re(
    e,
    145
    /* BrtBeginSheetData */
  );
  var c = Array.isArray(t), o = n.e.r;
  t["!rows"] && (o = Math.max(n.e.r, t["!rows"].length - 1));
  for (var l = n.s.r; l <= o; ++l) {
    s = hr(l), C2(e, t, n, l);
    var h = !1;
    if (l <= n.e.r) for (var u = n.s.c; u <= n.e.c; ++u) {
      l === n.s.r && (f[u] = tr(u)), i = f[u] + s;
      var x = c ? (t[l] || [])[u] : t[i];
      if (!x) {
        h = !1;
        continue;
      }
      h = Iv(e, x, l, u, a, t, h);
    }
  }
  re(
    e,
    146
    /* BrtEndSheetData */
  );
}
function Bv(e, t) {
  !t || !t["!merges"] || (re(e, 177, pv(t["!merges"].length)), t["!merges"].forEach(function(r) {
    re(e, 176, dv(r));
  }), re(
    e,
    178
    /* BrtEndMergeCells */
  ));
}
function Dv(e, t) {
  !t || !t["!cols"] || (re(
    e,
    390
    /* BrtBeginColInfos */
  ), t["!cols"].forEach(function(r, a) {
    r && re(e, 60, yv(a, r));
  }), re(
    e,
    391
    /* BrtEndColInfos */
  ));
}
function Rv(e, t) {
  !t || !t["!ref"] || (re(
    e,
    648
    /* BrtBeginCellIgnoreECs */
  ), re(e, 649, Av(Ue(t["!ref"]))), re(
    e,
    650
    /* BrtEndCellIgnoreECs */
  ));
}
function Lv(e, t, r) {
  t["!links"].forEach(function(a) {
    if (a[1].Target) {
      var n = $e(r, -1, a[1].Target.replace(/#.*$/, ""), Be.HLINK);
      re(e, 494, mv(a, n));
    }
  }), delete t["!links"];
}
function Pv(e, t, r, a) {
  if (t["!comments"].length > 0) {
    var n = $e(a, -1, "../drawings/vmlDrawing" + (r + 1) + ".vml", Be.VML);
    re(e, 551, Qs("rId" + n)), t["!legacy"] = n;
  }
}
function Mv(e, t, r, a) {
  if (t["!autofilter"]) {
    var n = t["!autofilter"], i = typeof n.ref == "string" ? n.ref : Fe(n.ref);
    r.Workbook || (r.Workbook = { Sheets: [] }), r.Workbook.Names || (r.Workbook.Names = []);
    var s = r.Workbook.Names, f = Xr(i);
    f.s.r == f.e.r && (f.e.r = Xr(t["!ref"]).e.r, i = Fe(f));
    for (var c = 0; c < s.length; ++c) {
      var o = s[c];
      if (o.Name == "_xlnm._FilterDatabase" && o.Sheet == a) {
        o.Ref = "'" + r.SheetNames[a] + "'!" + i;
        break;
      }
    }
    c == s.length && s.push({ Name: "_xlnm._FilterDatabase", Sheet: a, Ref: "'" + r.SheetNames[a] + "'!" + i }), re(e, 161, fn(Ue(i))), re(
      e,
      162
      /* BrtEndAFilter */
    );
  }
}
function Uv(e, t, r) {
  re(
    e,
    133
    /* BrtBeginWsViews */
  ), re(e, 137, kv(t, r)), re(
    e,
    138
    /* BrtEndWsView */
  ), re(
    e,
    134
    /* BrtEndWsViews */
  );
}
function Wv(e, t) {
  t["!protect"] && re(e, 535, Fv(t["!protect"]));
}
function Hv(e, t, r, a) {
  var n = jr(), i = r.SheetNames[e], s = r.Sheets[i] || {}, f = i;
  try {
    r && r.Workbook && (f = r.Workbook.Sheets[e].CodeName || f);
  } catch {
  }
  var c = Ue(s["!ref"] || "A1");
  if (c.e.c > 16383 || c.e.r > 1048575) {
    if (t.WTF) throw new Error("Range " + (s["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
    c.e.c = Math.min(c.e.c, 16383), c.e.r = Math.min(c.e.c, 1048575);
  }
  return s["!links"] = [], s["!comments"] = [], re(
    n,
    129
    /* BrtBeginSheet */
  ), (r.vbaraw || s["!outline"]) && re(n, 147, D2(f, s["!outline"])), re(n, 148, I2(c)), Uv(n, s, r.Workbook), Dv(n, s), Nv(n, s, e, t), Wv(n, s), Mv(n, s, r, e), Bv(n, s), Lv(n, s, a), s["!margins"] && re(n, 476, Sv(s["!margins"])), (!t || t.ignoreEC || t.ignoreEC == null) && Rv(n, s), Pv(n, s, e, a), re(
    n,
    130
    /* BrtEndSheet */
  ), n.end();
}
function Vv(e) {
  var t = [], r = e.match(/^<c:numCache>/), a;
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/mg) || []).forEach(function(i) {
    var s = i.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    s && (t[+s[1]] = r ? +s[2] : s[2]);
  });
  var n = Me((e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1]);
  return (e.match(/<c:f>(.*?)<\/c:f>/mg) || []).forEach(function(i) {
    a = i.replace(/<.*?>/g, "");
  }), [t, n, a];
}
function $v(e, t, r, a, n, i) {
  var s = i || { "!type": "chart" };
  if (!e) return i;
  var f = 0, c = 0, o = "A", l = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } };
  return (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function(h) {
    var u = Vv(h);
    l.s.r = l.s.c = 0, l.e.c = f, o = tr(f), u[0].forEach(function(x, p) {
      s[o + hr(p)] = { t: "n", v: x, z: u[1] }, c = p;
    }), l.e.r < c && (l.e.r = c), ++f;
  }), f > 0 && (s["!ref"] = Fe(l)), s;
}
function zv(e, t, r, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s, f = e.match(Qo);
  return f && x0(f[0], i, n, r), (s = e.match(/drawing r:id="(.*?)"/)) && (i["!rel"] = s[1]), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
function Gv(e, t) {
  e.l += 10;
  var r = Rr(e);
  return { name: r };
}
function jv(e, t, r, a, n) {
  if (!e) return e;
  a || (a = { "!id": {} });
  var i = { "!type": "chart", "!drawel": null, "!rel": "" }, s = !1;
  return Kt(e, function(c, o, l) {
    switch (l) {
      case 550:
        i["!rel"] = c;
        break;
      case 651:
        n.Sheets[r] || (n.Sheets[r] = {}), c.name && (n.Sheets[r].CodeName = c.name);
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
        if (!(o.T > 0)) {
          if (!(o.T < 0)) {
            if (!s || t.WTF) throw new Error("Unexpected record 0x" + l.toString(16));
          }
        }
    }
  }, t), a["!id"][i["!rel"]] && (i["!drawel"] = a["!id"][i["!rel"]]), i;
}
var d0 = [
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
], Xv = [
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
], Yv = [
  //['state', 'visible']
], Kv = [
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
function Lf(e, t) {
  for (var r = 0; r != e.length; ++r)
    for (var a = e[r], n = 0; n != t.length; ++n) {
      var i = t[n];
      if (a[i[0]] == null) a[i[0]] = i[1];
      else switch (i[2]) {
        case "bool":
          typeof a[i[0]] == "string" && (a[i[0]] = Ke(a[i[0]]));
          break;
        case "int":
          typeof a[i[0]] == "string" && (a[i[0]] = parseInt(a[i[0]], 10));
          break;
      }
    }
}
function Pf(e, t) {
  for (var r = 0; r != t.length; ++r) {
    var a = t[r];
    if (e[a[0]] == null) e[a[0]] = a[1];
    else switch (a[2]) {
      case "bool":
        typeof e[a[0]] == "string" && (e[a[0]] = Ke(e[a[0]]));
        break;
      case "int":
        typeof e[a[0]] == "string" && (e[a[0]] = parseInt(e[a[0]], 10));
        break;
    }
  }
}
function al(e) {
  Pf(e.WBProps, d0), Pf(e.CalcPr, Kv), Lf(e.WBView, Xv), Lf(e.Sheets, Yv), qa.date1904 = Ke(e.WBProps.date1904);
}
function Jv(e) {
  return !e.Workbook || !e.Workbook.WBProps ? "false" : Ke(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var qv = /* @__PURE__ */ "][*?/\\".split("");
function nl(e, t) {
  if (e.length > 31)
    throw new Error("Sheet names cannot exceed 31 chars");
  var r = !0;
  return qv.forEach(function(a) {
    if (e.indexOf(a) != -1)
      throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
  }), r;
}
function Zv(e, t, r) {
  e.forEach(function(a, n) {
    nl(a);
    for (var i = 0; i < n; ++i) if (a == e[i]) throw new Error("Duplicate Sheet Name: " + a);
    if (r) {
      var s = t && t[n] && t[n].CodeName || a;
      if (s.charCodeAt(0) == 95 && s.length > 22) throw new Error("Bad Code Name: Worksheet" + s);
    }
  });
}
function Qv(e) {
  if (!e || !e.SheetNames || !e.Sheets) throw new Error("Invalid Workbook");
  if (!e.SheetNames.length) throw new Error("Workbook is empty");
  var t = e.Workbook && e.Workbook.Sheets || [];
  Zv(e.SheetNames, t, !!e.vbaraw);
  for (var r = 0; r < e.SheetNames.length; ++r) Jm(e.Sheets[e.SheetNames[r]], e.SheetNames[r], r);
}
var ew = /<\w+:workbook/;
function rw(e, t) {
  if (!e) throw new Error("Could not find file");
  var r = (
    /*::(*/
    { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, Names: [], xmlns: "" }
  ), a = !1, n = "xmlns", i = {}, s = 0;
  if (e.replace(Pr, function(c, o) {
    var l = Te(c);
    switch (Nt(l[0])) {
      case "<?xml":
        break;
      case "<workbook":
        c.match(ew) && (n = "xmlns" + c.match(/<(\w+):/)[1]), r.xmlns = l[n];
        break;
      case "</workbook>":
        break;
      case "<fileVersion":
        delete l[0], r.AppVersion = l;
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
        d0.forEach(function(h) {
          if (l[h[0]] != null)
            switch (h[2]) {
              case "bool":
                r.WBProps[h[0]] = Ke(l[h[0]]);
                break;
              case "int":
                r.WBProps[h[0]] = parseInt(l[h[0]], 10);
                break;
              default:
                r.WBProps[h[0]] = l[h[0]];
            }
        }), l.codeName && (r.WBProps.CodeName = Ge(l.codeName));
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
        delete l[0], r.WBView.push(l);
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
        delete l.state, l.name = Me(Ge(l.name)), delete l[0], r.Sheets.push(l);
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
        i = {}, i.Name = Ge(l.name), l.comment && (i.Comment = l.comment), l.localSheetId && (i.Sheet = +l.localSheetId), Ke(l.hidden || "0") && (i.Hidden = !0), s = o + c.length;
        break;
      case "</definedName>":
        i.Ref = Me(Ge(e.slice(s, o))), r.Names.push(i);
        break;
      case "<definedName/>":
        break;
      case "<calcPr":
        delete l[0], r.CalcPr = l;
        break;
      case "<calcPr/>":
        delete l[0], r.CalcPr = l;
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
        if (!a && t.WTF) throw new Error("unrecognized " + l[0] + " in workbook");
    }
    return c;
  }), Ia.indexOf(r.xmlns) === -1) throw new Error("Unknown Namespace: " + r.xmlns);
  return al(r), r;
}
function il(e) {
  var t = [ur];
  t[t.length] = oe("workbook", null, {
    xmlns: Ia[0],
    //'xmlns:mx': XMLNS.mx,
    //'xmlns:s': XMLNS_main[0],
    "xmlns:r": vr.r
  });
  var r = e.Workbook && (e.Workbook.Names || []).length > 0, a = { codeName: "ThisWorkbook" };
  e.Workbook && e.Workbook.WBProps && (d0.forEach(function(f) {
    e.Workbook.WBProps[f[0]] != null && e.Workbook.WBProps[f[0]] != f[1] && (a[f[0]] = e.Workbook.WBProps[f[0]]);
  }), e.Workbook.WBProps.CodeName && (a.codeName = e.Workbook.WBProps.CodeName, delete a.CodeName)), t[t.length] = oe("workbookPr", null, a);
  var n = e.Workbook && e.Workbook.Sheets || [], i = 0;
  if (n && n[0] && n[0].Hidden) {
    for (t[t.length] = "<bookViews>", i = 0; i != e.SheetNames.length && !(!n[i] || !n[i].Hidden); ++i)
      ;
    i == e.SheetNames.length && (i = 0), t[t.length] = '<workbookView firstSheet="' + i + '" activeTab="' + i + '"/>', t[t.length] = "</bookViews>";
  }
  for (t[t.length] = "<sheets>", i = 0; i != e.SheetNames.length; ++i) {
    var s = { name: ze(e.SheetNames[i].slice(0, 31)) };
    if (s.sheetId = "" + (i + 1), s["r:id"] = "rId" + (i + 1), n[i]) switch (n[i].Hidden) {
      case 1:
        s.state = "hidden";
        break;
      case 2:
        s.state = "veryHidden";
        break;
    }
    t[t.length] = oe("sheet", null, s);
  }
  return t[t.length] = "</sheets>", r && (t[t.length] = "<definedNames>", e.Workbook && e.Workbook.Names && e.Workbook.Names.forEach(function(f) {
    var c = { name: f.Name };
    f.Comment && (c.comment = f.Comment), f.Sheet != null && (c.localSheetId = "" + f.Sheet), f.Hidden && (c.hidden = "1"), f.Ref && (t[t.length] = oe("definedName", ze(f.Ref), c));
  }), t[t.length] = "</definedNames>"), t.length > 2 && (t[t.length] = "</workbook>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function tw(e, t) {
  var r = {};
  return r.Hidden = e.read_shift(4), r.iTabID = e.read_shift(4), r.strRelID = Es(e), r.name = Rr(e), r;
}
function aw(e, t) {
  return t || (t = q(127)), t.write_shift(4, e.Hidden), t.write_shift(4, e.iTabID), Qs(e.strRelID, t), Sr(e.name.slice(0, 31), t), t.length > t.l ? t.slice(0, t.l) : t;
}
function nw(e, t) {
  var r = {}, a = e.read_shift(4);
  r.defaultThemeVersion = e.read_shift(4);
  var n = t > 8 ? Rr(e) : "";
  return n.length > 0 && (r.CodeName = n), r.autoCompressPictures = !!(a & 65536), r.backupFile = !!(a & 64), r.checkCompatibility = !!(a & 4096), r.date1904 = !!(a & 1), r.filterPrivacy = !!(a & 8), r.hidePivotFieldList = !!(a & 1024), r.promptedSolutions = !!(a & 16), r.publishItems = !!(a & 2048), r.refreshAllConnections = !!(a & 262144), r.saveExternalLinkValues = !!(a & 128), r.showBorderUnselectedTables = !!(a & 4), r.showInkAnnotation = !!(a & 32), r.showObjects = ["all", "placeholders", "none"][a >> 13 & 3], r.showPivotChartFilter = !!(a & 32768), r.updateLinks = ["userSet", "never", "always"][a >> 8 & 3], r;
}
function iw(e, t) {
  t || (t = q(72));
  var r = 0;
  return e && e.filterPrivacy && (r |= 8), t.write_shift(4, r), t.write_shift(4, 0), Kc(e && e.CodeName || "ThisWorkbook", t), t.slice(0, t.l);
}
function sw(e, t) {
  var r = {};
  return e.read_shift(4), r.ArchID = e.read_shift(4), e.l += t - 8, r;
}
function fw(e, t, r) {
  var a = e.l + t;
  e.l += 4, e.l += 1;
  var n = e.read_shift(4), i = Pu(e), s = zm(e, 0, r), f = Zs(e);
  e.l = a;
  var c = { Name: i, Ptg: s };
  return n < 268435455 && (c.Sheet = n), f && (c.Comment = f), c;
}
function cw(e, t) {
  var r = { AppVersion: {}, WBProps: {}, WBView: [], Sheets: [], CalcPr: {}, xmlns: "" }, a = [], n = !1;
  t || (t = {}), t.biff = 12;
  var i = [], s = [[]];
  return s.SheetNames = [], s.XTI = [], Gn[16] = { n: "BrtFRTArchID$", f: sw }, Kt(e, function(c, o, l) {
    switch (l) {
      case 156:
        s.SheetNames.push(c.name), r.Sheets.push(c);
        break;
      case 153:
        r.WBProps = c;
        break;
      case 39:
        c.Sheet != null && (t.SID = c.Sheet), c.Ref = Ir(c.Ptg, null, null, s, t), delete t.SID, delete c.Ptg, i.push(c);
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
        if (!o.T) {
          if (!n || t.WTF && a[a.length - 1] != 37 && a[a.length - 1] != 35) throw new Error("Unexpected record 0x" + l.toString(16));
        }
    }
  }, t), al(r), r.Names = i, r.supbooks = s, r;
}
function ow(e, t) {
  re(
    e,
    143
    /* BrtBeginBundleShs */
  );
  for (var r = 0; r != t.SheetNames.length; ++r) {
    var a = t.Workbook && t.Workbook.Sheets && t.Workbook.Sheets[r] && t.Workbook.Sheets[r].Hidden || 0, n = { Hidden: a, iTabID: r + 1, strRelID: "rId" + (r + 1), name: t.SheetNames[r] };
    re(e, 156, aw(n));
  }
  re(
    e,
    144
    /* BrtEndBundleShs */
  );
}
function lw(e, t) {
  t || (t = q(127));
  for (var r = 0; r != 4; ++r) t.write_shift(4, 0);
  return Sr("SheetJS", t), Sr(Ei.version, t), Sr(Ei.version, t), Sr("7262", t), t.length > t.l ? t.slice(0, t.l) : t;
}
function hw(e, t) {
  t || (t = q(29)), t.write_shift(-4, 0), t.write_shift(-4, 460), t.write_shift(4, 28800), t.write_shift(4, 17600), t.write_shift(4, 500), t.write_shift(4, e), t.write_shift(4, e);
  var r = 120;
  return t.write_shift(1, r), t.length > t.l ? t.slice(0, t.l) : t;
}
function uw(e, t) {
  if (!(!t.Workbook || !t.Workbook.Sheets)) {
    for (var r = t.Workbook.Sheets, a = 0, n = -1, i = -1; a < r.length; ++a)
      !r[a] || !r[a].Hidden && n == -1 ? n = a : r[a].Hidden == 1 && i == -1 && (i = a);
    i > n || (re(
      e,
      135
      /* BrtBeginBookViews */
    ), re(e, 158, hw(n)), re(
      e,
      136
      /* BrtEndBookViews */
    ));
  }
}
function xw(e, t) {
  var r = jr();
  return re(
    r,
    131
    /* BrtBeginBook */
  ), re(r, 128, lw()), re(r, 153, iw(e.Workbook && e.Workbook.WBProps || null)), uw(r, e), ow(r, e), re(
    r,
    132
    /* BrtEndBook */
  ), r.end();
}
function dw(e, t, r) {
  return t.slice(-4) === ".bin" ? cw(e, r) : rw(e, r);
}
function pw(e, t, r, a, n, i, s, f) {
  return t.slice(-4) === ".bin" ? Ov(e, a, r, n, i, s, f) : f2(e, a, r, n, i, s, f);
}
function gw(e, t, r, a, n, i, s, f) {
  return t.slice(-4) === ".bin" ? jv(e, a, r, n, i) : zv(e, a, r, n, i);
}
function mw(e, t, r, a, n, i, s, f) {
  return t.slice(-4) === ".bin" ? wg() : _g();
}
function vw(e, t, r, a, n, i, s, f) {
  return t.slice(-4) === ".bin" ? mg() : vg();
}
function ww(e, t, r, a) {
  return t.slice(-4) === ".bin" ? dp(e, r, a) : tp(e, r, a);
}
function _w(e, t, r) {
  return Uo(e, r);
}
function yw(e, t, r) {
  return t.slice(-4) === ".bin" ? yd(e, r) : vd(e, r);
}
function Ew(e, t, r) {
  return t.slice(-4) === ".bin" ? ug(e, r) : ag(e, r);
}
function Sw(e, t, r) {
  return t.slice(-4) === ".bin" ? eg(e) : Zp(e);
}
function Tw(e, t, r, a) {
  return r.slice(-4) === ".bin" ? rg(e, t, r, a) : void 0;
}
function kw(e, t, r) {
  return t.slice(-4) === ".bin" ? Kp(e, t, r) : qp(e, t, r);
}
function Aw(e, t, r) {
  return (t.slice(-4) === ".bin" ? xw : il)(e);
}
function Fw(e, t, r, a, n) {
  return (t.slice(-4) === ".bin" ? Hv : el)(e, r, a, n);
}
function bw(e, t, r) {
  return (t.slice(-4) === ".bin" ? Tp : Po)(e, r);
}
function Cw(e, t, r) {
  return (t.slice(-4) === ".bin" ? Td : Co)(e, r);
}
function Ow(e, t, r) {
  return (t.slice(-4) === ".bin" ? xg : Vo)(e);
}
function Iw(e) {
  return (e.slice(-4) === ".bin" ? Jp : Wo)();
}
var sl = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, fl = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function mt(e, t) {
  var r = e.split(/\s+/), a = [];
  if (a[0] = r[0], r.length === 1) return a;
  var n = e.match(sl), i, s, f, c;
  if (n) for (c = 0; c != n.length; ++c)
    i = n[c].match(fl), (s = i[1].indexOf(":")) === -1 ? a[i[1]] = i[2].slice(1, i[2].length - 1) : (i[1].slice(0, 6) === "xmlns:" ? f = "xmlns" + i[1].slice(6) : f = i[1].slice(s + 1), a[f] = i[2].slice(1, i[2].length - 1));
  return a;
}
function Nw(e) {
  var t = e.split(/\s+/), r = {};
  if (t.length === 1) return r;
  var a = e.match(sl), n, i, s, f;
  if (a) for (f = 0; f != a.length; ++f)
    n = a[f].match(fl), (i = n[1].indexOf(":")) === -1 ? r[n[1]] = n[2].slice(1, n[2].length - 1) : (n[1].slice(0, 6) === "xmlns:" ? s = "xmlns" + n[1].slice(6) : s = n[1].slice(i + 1), r[s] = n[2].slice(1, n[2].length - 1));
  return r;
}
var In;
function Bw(e, t) {
  var r = In[e] || Me(e);
  return r === "General" ? Ta(t) : pt(r, t);
}
function Dw(e, t, r, a) {
  var n = a;
  switch ((r[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      n = Ke(a);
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
      n = Je(a);
      break;
    case "i8":
    case "string":
    case "fixed":
    case "uuid":
    case "bin.base64":
      break;
    default:
      throw new Error("bad custprop:" + r[0]);
  }
  e[Me(t)] = n;
}
function Rw(e, t, r) {
  if (e.t !== "z") {
    if (!r || r.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jt[e.v] : t === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v) : e.w = Ta(e.v) : e.w = Bw(t || "General", e.v);
    } catch (i) {
      if (r.WTF) throw i;
    }
    try {
      var a = In[t] || t || "General";
      if (r.cellNF && (e.z = a), r.cellDates && e.t == "n" && an(a)) {
        var n = va(e.v);
        n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
      }
    } catch (i) {
      if (r.WTF) throw i;
    }
  }
}
function Lw(e, t, r) {
  if (r.cellStyles && t.Interior) {
    var a = t.Interior;
    a.Pattern && (a.patternType = Yd[a.Pattern] || a.Pattern);
  }
  e[t.ID] = t;
}
function Pw(e, t, r, a, n, i, s, f, c, o) {
  var l = "General", h = a.StyleID, u = {};
  o = o || {};
  var x = [], p = 0;
  for (h === void 0 && f && (h = f.StyleID), h === void 0 && s && (h = s.StyleID); i[h] !== void 0 && (i[h].nf && (l = i[h].nf), i[h].Interior && x.push(i[h].Interior), !!i[h].Parent); )
    h = i[h].Parent;
  switch (r.Type) {
    case "Boolean":
      a.t = "b", a.v = Ke(e);
      break;
    case "String":
      a.t = "s", a.r = Q0(Me(e)), a.v = e.indexOf("<") > -1 ? Me(t || e).replace(/<.*?>/g, "") : a.r;
      break;
    case "DateTime":
      e.slice(-1) != "Z" && (e += "Z"), a.v = (Je(e) - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1e3), a.v !== a.v ? a.v = Me(e) : a.v < 60 && (a.v = a.v - 1), (!l || l == "General") && (l = "yyyy-mm-dd");
    case "Number":
      a.v === void 0 && (a.v = +e), a.t || (a.t = "n");
      break;
    case "Error":
      a.t = "e", a.v = eo[e], o.cellText !== !1 && (a.w = e);
      break;
    default:
      e == "" && t == "" ? a.t = "z" : (a.t = "s", a.v = Q0(t || e));
      break;
  }
  if (Rw(a, l, o), o.cellFormula !== !1)
    if (a.Formula) {
      var d = Me(a.Formula);
      d.charCodeAt(0) == 61 && (d = d.slice(1)), a.f = Ja(d, n), delete a.Formula, a.ArrayRange == "RC" ? a.F = Ja("RC:RC", n) : a.ArrayRange && (a.F = Ja(a.ArrayRange, n), c.push([Ue(a.F), a.F]));
    } else
      for (p = 0; p < c.length; ++p)
        n.r >= c[p][0].s.r && n.r <= c[p][0].e.r && n.c >= c[p][0].s.c && n.c <= c[p][0].e.c && (a.F = c[p][1]);
  o.cellStyles && (x.forEach(function(g) {
    !u.patternType && g.patternType && (u.patternType = g.patternType);
  }), a.s = u), a.StyleID !== void 0 && (a.ixfe = a.StyleID);
}
function Mw(e) {
  e.t = e.v || "", e.t = e.t.replace(/\r\n/g, `
`).replace(/\r/g, `
`), e.v = e.w = e.ixfe = void 0;
}
function os(e, t) {
  var r = t || {};
  nn();
  var a = yn(js(e));
  (r.type == "binary" || r.type == "array" || r.type == "base64") && (a = Ge(a));
  var n = a.slice(0, 1024).toLowerCase(), i = !1;
  if (n = n.replace(/".*?"/g, ""), (n.indexOf(">") & 1023) > Math.min(n.indexOf(",") & 1023, n.indexOf(";") & 1023)) {
    var s = qe(r);
    return s.type = "string", Qa.to_workbook(a, s);
  }
  if (n.indexOf("<?xml") == -1 && ["html", "table", "head", "meta", "script", "style", "div"].forEach(function(fr) {
    n.indexOf("<" + fr) >= 0 && (i = !0);
  }), i) return S_(a, r);
  In = {
    "General Number": "General",
    "General Date": ye[22],
    "Long Date": "dddd, mmmm dd, yyyy",
    "Medium Date": ye[15],
    "Short Date": ye[14],
    "Long Time": ye[19],
    "Medium Time": ye[18],
    "Short Time": ye[20],
    Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    Fixed: ye[2],
    Standard: ye[4],
    Percent: ye[10],
    Scientific: ye[11],
    "Yes/No": '"Yes";"Yes";"No";@',
    "True/False": '"True";"True";"False";@',
    "On/Off": '"Yes";"Yes";"No";@'
  };
  var f, c = [], o, l = {}, h = [], u = r.dense ? [] : {}, x = "", p = {}, d = {}, g = mt('<Data ss:Type="String">'), w = 0, E = 0, v = 0, N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, S = {}, I = {}, k = "", U = 0, C = [], D = {}, M = {}, B = 0, Y = [], he = [], W = {}, ee = [], ae, Re = !1, H = [], _e = [], ke = {}, O = 0, P = 0, R = { Sheets: [], WBProps: { date1904: !1 } }, L = {};
  Un.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "");
  for (var Q = ""; f = Un.exec(a); ) switch (f[3] = (Q = f[3]).toLowerCase()) {
    case "data":
      if (Q == "data") {
        if (f[1] === "/") {
          if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
        } else f[0].charAt(f[0].length - 2) !== "/" && c.push([f[3], !0]);
        break;
      }
      if (c[c.length - 1][1]) break;
      f[1] === "/" ? Pw(a.slice(w, f.index), k, g, c[c.length - 1][0] == /*"Comment"*/
      "comment" ? W : p, { c: E, r: v }, S, ee[E], d, H, r) : (k = "", g = mt(f[0]), w = f.index + f[0].length);
      break;
    case "cell":
      if (f[1] === "/")
        if (he.length > 0 && (p.c = he), (!r.sheetRows || r.sheetRows > v) && p.v !== void 0 && (r.dense ? (u[v] || (u[v] = []), u[v][E] = p) : u[tr(E) + hr(v)] = p), p.HRef && (p.l = { Target: Me(p.HRef) }, p.HRefScreenTip && (p.l.Tooltip = p.HRefScreenTip), delete p.HRef, delete p.HRefScreenTip), (p.MergeAcross || p.MergeDown) && (O = E + (parseInt(p.MergeAcross, 10) | 0), P = v + (parseInt(p.MergeDown, 10) | 0), C.push({ s: { c: E, r: v }, e: { c: O, r: P } })), !r.sheetStubs)
          p.MergeAcross ? E = O + 1 : ++E;
        else if (p.MergeAcross || p.MergeDown) {
          for (var fe = E; fe <= O; ++fe)
            for (var ce = v; ce <= P; ++ce)
              (fe > E || ce > v) && (r.dense ? (u[ce] || (u[ce] = []), u[ce][fe] = { t: "z" }) : u[tr(fe) + hr(ce)] = { t: "z" });
          E = O + 1;
        } else ++E;
      else
        p = Nw(f[0]), p.Index && (E = +p.Index - 1), E < N.s.c && (N.s.c = E), E > N.e.c && (N.e.c = E), f[0].slice(-2) === "/>" && ++E, he = [];
      break;
    case "row":
      f[1] === "/" || f[0].slice(-2) === "/>" ? (v < N.s.r && (N.s.r = v), v > N.e.r && (N.e.r = v), f[0].slice(-2) === "/>" && (d = mt(f[0]), d.Index && (v = +d.Index - 1)), E = 0, ++v) : (d = mt(f[0]), d.Index && (v = +d.Index - 1), ke = {}, (d.AutoFitHeight == "0" || d.Height) && (ke.hpx = parseInt(d.Height, 10), ke.hpt = zn(ke.hpx), _e[v] = ke), d.Hidden == "1" && (ke.hidden = !0, _e[v] = ke));
      break;
    case "worksheet":
      if (f[1] === "/") {
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
        h.push(x), N.s.r <= N.e.r && N.s.c <= N.e.c && (u["!ref"] = Fe(N), r.sheetRows && r.sheetRows <= N.e.r && (u["!fullref"] = u["!ref"], N.e.r = r.sheetRows - 1, u["!ref"] = Fe(N))), C.length && (u["!merges"] = C), ee.length > 0 && (u["!cols"] = ee), _e.length > 0 && (u["!rows"] = _e), l[x] = u;
      } else
        N = { s: { r: 2e6, c: 2e6 }, e: { r: 0, c: 0 } }, v = E = 0, c.push([f[3], !1]), o = mt(f[0]), x = Me(o.Name), u = r.dense ? [] : {}, C = [], H = [], _e = [], L = { name: x, Hidden: 0 }, R.Sheets.push(L);
      break;
    case "table":
      if (f[1] === "/") {
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
      } else {
        if (f[0].slice(-2) == "/>") break;
        c.push([f[3], !1]), ee = [], Re = !1;
      }
      break;
    case "style":
      f[1] === "/" ? Lw(S, I, r) : I = mt(f[0]);
      break;
    case "numberformat":
      I.nf = Me(mt(f[0]).Format || "General"), In[I.nf] && (I.nf = In[I.nf]);
      for (var ie = 0; ie != 392 && ye[ie] != I.nf; ++ie) ;
      if (ie == 392) {
        for (ie = 57; ie != 392; ++ie) if (ye[ie] == null) {
          $t(I.nf, ie);
          break;
        }
      }
      break;
    case "column":
      if (c[c.length - 1][0] !== /*'Table'*/
      "table") break;
      if (ae = mt(f[0]), ae.Hidden && (ae.hidden = !0, delete ae.Hidden), ae.Width && (ae.wpx = parseInt(ae.Width, 10)), !Re && ae.wpx > 10) {
        Re = !0, Nr = Ro;
        for (var te = 0; te < ee.length; ++te) ee[te] && sa(ee[te]);
      }
      Re && sa(ae), ee[ae.Index - 1 || ee.length] = ae;
      for (var Ce = 0; Ce < +ae.Span; ++Ce) ee[ee.length] = qe(ae);
      break;
    case "namedrange":
      if (f[1] === "/") break;
      R.Names || (R.Names = []);
      var b = Te(f[0]), Xe = {
        Name: b.Name,
        Ref: Ja(b.RefersTo.slice(1), { r: 0, c: 0 })
      };
      R.Sheets.length > 0 && (Xe.Sheet = R.Sheets.length - 1), R.Names.push(Xe);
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
      if (!r.cellStyles) break;
      I.Interior = mt(f[0]);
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
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
      } else c.push([f[3], !1]);
      break;
    case "comment":
      if (f[1] === "/") {
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
        Mw(W), he.push(W);
      } else
        c.push([f[3], !1]), o = mt(f[0]), W = { a: o.Author };
      break;
    case "autofilter":
      if (f[1] === "/") {
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
      } else if (f[0].charAt(f[0].length - 2) !== "/") {
        var Le = mt(f[0]);
        u["!autofilter"] = { ref: Ja(Le.Range).replace(/\$/g, "") }, c.push([f[3], !0]);
      }
      break;
    case "name":
      break;
    case "datavalidation":
      if (f[1] === "/") {
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
      } else
        f[0].charAt(f[0].length - 2) !== "/" && c.push([f[3], !0]);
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
        if ((o = c.pop())[0] !== f[3]) throw new Error("Bad state: " + o.join("|"));
      } else f[0].charAt(f[0].length - 2) !== "/" && c.push([f[3], !0]);
      break;
    case "null":
      break;
    default:
      if (c.length == 0 && f[3] == "document" || c.length == 0 && f[3] == "uof") return Vf(a, r);
      var je = !0;
      switch (c[c.length - 1][0]) {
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
          }
          break;
        case "worksheetoptions":
          switch (f[3]) {
            case "visible":
              if (f[0].slice(-2) !== "/>") if (f[1] === "/") switch (a.slice(B, f.index)) {
                case "SheetHidden":
                  L.Hidden = 1;
                  break;
                case "SheetVeryHidden":
                  L.Hidden = 2;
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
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
              je = !1;
          }
          break;
        case "smarttags":
          break;
        default:
          je = !1;
          break;
      }
      if (je || f[3].match(/!\[CDATA/)) break;
      if (!c[c.length - 1][1]) throw "Unrecognized tag: " + f[3] + "|" + c.join("|");
      if (c[c.length - 1][0] === /*'CustomDocumentProperties'*/
      "customdocumentproperties") {
        if (f[0].slice(-2) === "/>") break;
        f[1] === "/" ? Dw(M, Q, Y, a.slice(B, f.index)) : (Y = f, B = f.index + f[0].length);
        break;
      }
      if (r.WTF) throw "Unrecognized tag: " + f[3] + "|" + c.join("|");
  }
  var xe = {};
  return !r.bookSheets && !r.bookProps && (xe.Sheets = l), xe.SheetNames = h, xe.Workbook = R, xe.SSF = qe(ye), xe.Props = D, xe.Custprops = M, xe;
}
function Cs(e, t) {
  switch (g0(t = t || {}), t.type || "base64") {
    case "base64":
      return os(rt(e), t);
    case "binary":
    case "buffer":
    case "file":
      return os(e, t);
    case "array":
      return os(ha(e), t);
  }
}
function Uw(e, t) {
  var r = [];
  return e.Props && r.push(o1(e.Props, t)), e.Custprops && r.push(l1(e.Props, e.Custprops)), r.join("");
}
function Ww() {
  return "";
}
function Hw(e, t) {
  var r = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  return t.cellXfs.forEach(function(a, n) {
    var i = [];
    i.push(oe("NumberFormat", null, { "ss:Format": ze(ye[a.numFmtId]) }));
    var s = (
      /*::(*/
      { "ss:ID": "s" + (21 + n) }
    );
    r.push(oe("Style", i.join(""), s));
  }), oe("Styles", r.join(""));
}
function cl(e) {
  return oe("NamedRange", null, { "ss:Name": e.Name, "ss:RefersTo": "=" + l0(e.Ref, { r: 0, c: 0 }) });
}
function Vw(e) {
  if (!((e || {}).Workbook || {}).Names) return "";
  for (var t = e.Workbook.Names, r = [], a = 0; a < t.length; ++a) {
    var n = t[a];
    n.Sheet == null && (n.Name.match(/^_xlfn\./) || r.push(cl(n)));
  }
  return oe("Names", r.join(""));
}
function $w(e, t, r, a) {
  if (!e || !((a || {}).Workbook || {}).Names) return "";
  for (var n = a.Workbook.Names, i = [], s = 0; s < n.length; ++s) {
    var f = n[s];
    f.Sheet == r && (f.Name.match(/^_xlfn\./) || i.push(cl(f)));
  }
  return i.join("");
}
function zw(e, t, r, a) {
  if (!e) return "";
  var n = [];
  if (e["!margins"] && (n.push("<PageSetup>"), e["!margins"].header && n.push(oe("Header", null, { "x:Margin": e["!margins"].header })), e["!margins"].footer && n.push(oe("Footer", null, { "x:Margin": e["!margins"].footer })), n.push(oe("PageMargins", null, {
    "x:Bottom": e["!margins"].bottom || "0.75",
    "x:Left": e["!margins"].left || "0.7",
    "x:Right": e["!margins"].right || "0.7",
    "x:Top": e["!margins"].top || "0.75"
  })), n.push("</PageSetup>")), a && a.Workbook && a.Workbook.Sheets && a.Workbook.Sheets[r])
    if (a.Workbook.Sheets[r].Hidden) n.push(oe("Visible", a.Workbook.Sheets[r].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
    else {
      for (var i = 0; i < r && !(a.Workbook.Sheets[i] && !a.Workbook.Sheets[i].Hidden); ++i) ;
      i == r && n.push("<Selected/>");
    }
  return ((((a || {}).Workbook || {}).Views || [])[0] || {}).RTL && n.push("<DisplayRightToLeft/>"), e["!protect"] && (n.push(Ar("ProtectContents", "True")), e["!protect"].objects && n.push(Ar("ProtectObjects", "True")), e["!protect"].scenarios && n.push(Ar("ProtectScenarios", "True")), e["!protect"].selectLockedCells != null && !e["!protect"].selectLockedCells ? n.push(Ar("EnableSelection", "NoSelection")) : e["!protect"].selectUnlockedCells != null && !e["!protect"].selectUnlockedCells && n.push(Ar("EnableSelection", "UnlockedCells")), [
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
  })), n.length == 0 ? "" : oe("WorksheetOptions", n.join(""), { xmlns: qr.x });
}
function Gw(e) {
  return e.map(function(t) {
    var r = uu(t.t || ""), a = oe("ss:Data", r, { xmlns: "http://www.w3.org/TR/REC-html40" });
    return oe("Comment", a, { "ss:Author": t.a });
  }).join("");
}
function jw(e, t, r, a, n, i, s) {
  if (!e || e.v == null && e.f == null) return "";
  var f = {};
  if (e.f && (f["ss:Formula"] = "=" + ze(l0(e.f, s))), e.F && e.F.slice(0, t.length) == t) {
    var c = ar(e.F.slice(t.length + 1));
    f["ss:ArrayRange"] = "RC:R" + (c.r == s.r ? "" : "[" + (c.r - s.r) + "]") + "C" + (c.c == s.c ? "" : "[" + (c.c - s.c) + "]");
  }
  if (e.l && e.l.Target && (f["ss:HRef"] = ze(e.l.Target), e.l.Tooltip && (f["x:HRefScreenTip"] = ze(e.l.Tooltip))), r["!merges"])
    for (var o = r["!merges"], l = 0; l != o.length; ++l)
      o[l].s.c != s.c || o[l].s.r != s.r || (o[l].e.c > o[l].s.c && (f["ss:MergeAcross"] = o[l].e.c - o[l].s.c), o[l].e.r > o[l].s.r && (f["ss:MergeDown"] = o[l].e.r - o[l].s.r));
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
      h = "Error", u = Jt[e.v];
      break;
    case "d":
      h = "DateTime", u = new Date(e.v).toISOString(), e.z == null && (e.z = e.z || ye[14]);
      break;
    case "s":
      h = "String", u = hu(e.v || "");
      break;
  }
  var x = xa(a.cellXfs, e, a);
  f["ss:StyleID"] = "s" + (21 + x), f["ss:Index"] = s.c + 1;
  var p = e.v != null ? u : "", d = e.t == "z" ? "" : '<Data ss:Type="' + h + '">' + p + "</Data>";
  return (e.c || []).length > 0 && (d += Gw(e.c)), oe("Cell", d, f);
}
function Xw(e, t) {
  var r = '<Row ss:Index="' + (e + 1) + '"';
  return t && (t.hpt && !t.hpx && (t.hpx = en(t.hpt)), t.hpx && (r += ' ss:AutoFitHeight="0" ss:Height="' + t.hpx + '"'), t.hidden && (r += ' ss:Hidden="1"')), r + ">";
}
function Yw(e, t, r, a) {
  if (!e["!ref"]) return "";
  var n = Ue(e["!ref"]), i = e["!merges"] || [], s = 0, f = [];
  e["!cols"] && e["!cols"].forEach(function(g, w) {
    sa(g);
    var E = !!g.width, v = ji(w, g), N = { "ss:Index": w + 1 };
    E && (N["ss:Width"] = Vn(v.width)), g.hidden && (N["ss:Hidden"] = "1"), f.push(oe("Column", null, N));
  });
  for (var c = Array.isArray(e), o = n.s.r; o <= n.e.r; ++o) {
    for (var l = [Xw(o, (e["!rows"] || [])[o])], h = n.s.c; h <= n.e.c; ++h) {
      var u = !1;
      for (s = 0; s != i.length; ++s)
        if (!(i[s].s.c > h) && !(i[s].s.r > o) && !(i[s].e.c < h) && !(i[s].e.r < o)) {
          (i[s].s.c != h || i[s].s.r != o) && (u = !0);
          break;
        }
      if (!u) {
        var x = { r: o, c: h }, p = Ee(x), d = c ? (e[o] || [])[h] : e[p];
        l.push(jw(d, p, e, t, r, a, x));
      }
    }
    l.push("</Row>"), l.length > 2 && f.push(l.join(""));
  }
  return f.join("");
}
function Kw(e, t, r) {
  var a = [], n = r.SheetNames[e], i = r.Sheets[n], s = i ? $w(i, t, e, r) : "";
  return s.length > 0 && a.push("<Names>" + s + "</Names>"), s = i ? Yw(i, t, e, r) : "", s.length > 0 && a.push("<Table>" + s + "</Table>"), a.push(zw(i, t, e, r)), a.join("");
}
function Jw(e, t) {
  t || (t = {}), e.SSF || (e.SSF = qe(ye)), e.SSF && (nn(), Ui(e.SSF), t.revssf = Hi(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF, t.cellXfs = [], xa(t.cellXfs, {}, { revssf: { General: 0 } }));
  var r = [];
  r.push(Uw(e, t)), r.push(Ww()), r.push(""), r.push("");
  for (var a = 0; a < e.SheetNames.length; ++a)
    r.push(oe("Worksheet", Kw(a, t, e), { "ss:Name": ze(e.SheetNames[a]) }));
  return r[2] = Hw(e, t), r[3] = Vw(e), ur + oe("Workbook", r.join(""), {
    xmlns: qr.ss,
    "xmlns:o": qr.o,
    "xmlns:x": qr.x,
    "xmlns:ss": qr.ss,
    "xmlns:dt": qr.dt,
    "xmlns:html": qr.html
  });
}
function qw(e) {
  var t = {}, r = e.content;
  if (r.l = 28, t.AnsiUserType = r.read_shift(0, "lpstr-ansi"), t.AnsiClipboardFormat = Vu(r), r.length - r.l <= 4) return t;
  var a = r.read_shift(4);
  if (a == 0 || a > 40 || (r.l -= 4, t.Reserved1 = r.read_shift(0, "lpstr-ansi"), r.length - r.l <= 4) || (a = r.read_shift(4), a !== 1907505652) || (t.UnicodeClipboardFormat = $u(r), a = r.read_shift(4), a == 0 || a > 40)) return t;
  r.l -= 4, t.Reserved2 = r.read_shift(0, "lpwstr");
}
var Zw = [60, 1084, 2066, 2165, 2175];
function Qw(e, t, r, a, n) {
  var i = a, s = [], f = r.slice(r.l, r.l + i);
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
  s.push(f), r.l += i;
  for (var c = Ht(r, r.l), o = Os[c], l = 0; o != null && Zw.indexOf(c) > -1; )
    i = Ht(r, r.l + 2), l = r.l + 4, c == 2066 ? l += 4 : (c == 2165 || c == 2175) && (l += 12), f = r.slice(l, r.l + 4 + i), s.push(f), r.l += 4 + i, o = Os[c = Ht(r, r.l)];
  var h = Er(s);
  kr(h, 0);
  var u = 0;
  h.lens = [];
  for (var x = 0; x < s.length; ++x)
    h.lens.push(u), u += s[x].length;
  if (h.length < a) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + h.length + " < " + a;
  return t.f(h, h.length, n);
}
function bt(e, t, r) {
  if (e.t !== "z" && e.XF) {
    var a = 0;
    try {
      a = e.z || e.XF.numFmtId || 0, t.cellNF && (e.z = ye[a]);
    } catch (i) {
      if (t.WTF) throw i;
    }
    if (!t || t.cellText !== !1) try {
      e.t === "e" ? e.w = e.w || Jt[e.v] : a === 0 || a == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.w = e.v.toString(10) : e.w = Ln(e.v) : e.w = Ta(e.v) : e.w = pt(a, e.v, { date1904: !!r, dateNF: t && t.dateNF });
    } catch (i) {
      if (t.WTF) throw i;
    }
    if (t.cellDates && a && e.t == "n" && an(ye[a] || String(a))) {
      var n = va(e.v);
      n && (e.t = "d", e.v = new Date(n.y, n.m - 1, n.d, n.H, n.M, n.S, n.u));
    }
  }
}
function mi(e, t, r) {
  return { v: e, ixfe: t, t: r };
}
function e_(e, t) {
  var r = { opts: {} }, a = {}, n = t.dense ? [] : {}, i = {}, s = {}, f = null, c = [], o = "", l = {}, h, u = "", x, p, d, g, w = {}, E = [], v, N, S = [], I = [], k = { Sheets: [], WBProps: { date1904: !1 }, Views: [{}] }, U = {}, C = function(Ie) {
    return Ie < 8 ? _a[Ie] : Ie < 64 && I[Ie - 8] || _a[Ie];
  }, D = function(Ie, cr, it) {
    var mr = cr.XF.data;
    if (!(!mr || !mr.patternType || !it || !it.cellStyles)) {
      cr.s = {}, cr.s.patternType = mr.patternType;
      var da;
      (da = Hn(C(mr.icvFore))) && (cr.s.fgColor = { rgb: da }), (da = Hn(C(mr.icvBack))) && (cr.s.bgColor = { rgb: da });
    }
  }, M = function(Ie, cr, it) {
    if (!(ke > 1) && !(it.sheetRows && Ie.r >= it.sheetRows)) {
      if (it.cellStyles && cr.XF && cr.XF.data && D(Ie, cr, it), delete cr.ixfe, delete cr.XF, h = Ie, u = Ee(Ie), (!s || !s.s || !s.e) && (s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }), Ie.r < s.s.r && (s.s.r = Ie.r), Ie.c < s.s.c && (s.s.c = Ie.c), Ie.r + 1 > s.e.r && (s.e.r = Ie.r + 1), Ie.c + 1 > s.e.c && (s.e.c = Ie.c + 1), it.cellFormula && cr.f) {
        for (var mr = 0; mr < E.length; ++mr)
          if (!(E[mr][0].s.c > Ie.c || E[mr][0].s.r > Ie.r) && !(E[mr][0].e.c < Ie.c || E[mr][0].e.r < Ie.r)) {
            cr.F = Fe(E[mr][0]), (E[mr][0].s.c != Ie.c || E[mr][0].s.r != Ie.r) && delete cr.f, cr.f && (cr.f = "" + Ir(E[mr][1], s, Ie, H, B));
            break;
          }
      }
      it.dense ? (n[Ie.r] || (n[Ie.r] = []), n[Ie.r][Ie.c] = cr) : n[u] = cr;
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
    cellStyles: !!t && !!t.cellStyles,
    WTF: !!t && !!t.wtf
  };
  t.password && (B.password = t.password);
  var Y, he = [], W = [], ee = [], ae = [], Re = !1, H = [];
  H.SheetNames = B.snames, H.sharedf = B.sharedf, H.arrayf = B.arrayf, H.names = [], H.XTI = [];
  var _e = 0, ke = 0, O = 0, P = [], R = [], L;
  B.codepage = 1200, _t(1200);
  for (var Q = !1; e.l < e.length - 1; ) {
    var fe = e.l, ce = e.read_shift(2);
    if (ce === 0 && _e === 10) break;
    var ie = e.l === e.length ? 0 : e.read_shift(2), te = Os[ce];
    if (te && te.f) {
      if (t.bookSheets && _e === 133 && ce !== 133)
        break;
      if (_e = ce, te.r === 2 || te.r == 12) {
        var Ce = e.read_shift(2);
        if (ie -= 2, !B.enc && Ce !== ce && ((Ce & 255) << 8 | Ce >> 8) !== ce) throw new Error("rt mismatch: " + Ce + "!=" + ce);
        te.r == 12 && (e.l += 10, ie -= 10);
      }
      var b = {};
      if (ce === 10 ? b = /*::(*/
      te.f(e, ie, B) : b = /*::(*/
      Qw(ce, te, e, ie, B), ke == 0 && [9, 521, 1033, 2057].indexOf(_e) === -1) continue;
      switch (ce) {
        case 34:
          r.opts.Date1904 = k.WBProps.date1904 = b;
          break;
        case 134:
          r.opts.WriteProtect = !0;
          break;
        case 47:
          if (B.enc || (e.l = 0), B.enc = b, !t.password) throw new Error("File is password-protected");
          if (b.valid == null) throw new Error("Encryption scheme unsupported");
          if (!b.valid) throw new Error("Password is incorrect");
          break;
        case 92:
          B.lastuser = b;
          break;
        case 66:
          var Xe = Number(b);
          switch (Xe) {
            case 21010:
              Xe = 1200;
              break;
            case 32768:
              Xe = 1e4;
              break;
            case 32769:
              Xe = 1252;
              break;
          }
          _t(B.codepage = Xe), Q = !0;
          break;
        case 317:
          B.rrtabid = b;
          break;
        case 25:
          B.winlocked = b;
          break;
        case 439:
          r.opts.RefreshAll = b;
          break;
        case 12:
          r.opts.CalcCount = b;
          break;
        case 16:
          r.opts.CalcDelta = b;
          break;
        case 17:
          r.opts.CalcIter = b;
          break;
        case 13:
          r.opts.CalcMode = b;
          break;
        case 14:
          r.opts.CalcPrecision = b;
          break;
        case 95:
          r.opts.CalcSaveRecalc = b;
          break;
        case 15:
          B.CalcRefMode = b;
          break;
        case 2211:
          r.opts.FullCalc = b;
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
          L = {
            Name: b.Name,
            Ref: Ir(b.rgce, s, null, H, B)
          }, b.itab > 0 && (L.Sheet = b.itab - 1), H.names.push(L), H[0] || (H[0] = [], H[0].XTI = []), H[H.length - 1].push(b), b.Name == "_xlnm._FilterDatabase" && b.itab > 0 && b.rgce && b.rgce[0] && b.rgce[0][0] && b.rgce[0][0][0] == "PtgArea3d" && (R[b.itab - 1] = { ref: Fe(b.rgce[0][0][1][2]) });
          break;
        case 22:
          B.ExternCount = b;
          break;
        case 23:
          H.length == 0 && (H[0] = [], H[0].XTI = []), H[H.length - 1].XTI = H[H.length - 1].XTI.concat(b), H.XTI = H.XTI.concat(b);
          break;
        case 2196:
          if (B.biff < 8) break;
          L != null && (L.Comment = b[1]);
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
                if (s.e.r--, s.e.c--, n["!ref"] = Fe(s), t.sheetRows && t.sheetRows <= s.e.r) {
                  var Le = s.e.r;
                  s.e.r = t.sheetRows - 1, n["!fullref"] = n["!ref"], n["!ref"] = Fe(s), s.e.r = Le;
                }
                s.e.r++, s.e.c++;
              }
              he.length > 0 && (n["!merges"] = he), W.length > 0 && (n["!objects"] = W), ee.length > 0 && (n["!cols"] = ee), ae.length > 0 && (n["!rows"] = ae), k.Sheets.push(U);
            }
            o === "" ? l = n : a[o] = n, n = t.dense ? [] : {};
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
            }[b.BIFFVer] || 8), B.biffguess = b.BIFFVer == 0, b.BIFFVer == 0 && b.dt == 4096 && (B.biff = 5, Q = !0, _t(B.codepage = 28591)), B.biff == 8 && b.BIFFVer == 0 && b.dt == 16 && (B.biff = 2), ke++) break;
            if (n = t.dense ? [] : {}, B.biff < 8 && !Q && (Q = !0, _t(B.codepage = t.codepage || 1252)), B.biff < 5 || b.BIFFVer == 0 && b.dt == 4096) {
              o === "" && (o = "Sheet1"), s = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
              var je = { pos: e.l - ie, name: o };
              i[je.pos] = je, B.snames.push(o);
            } else o = (i[fe] || { name: "" }).name;
            b.dt == 32 && (n["!type"] = "chart"), b.dt == 64 && (n["!type"] = "macro"), he = [], W = [], B.arrayf = E = [], ee = [], ae = [], Re = !1, U = { Hidden: (i[fe] || { hs: 0 }).hs, name: o };
          }
          break;
        case 515:
        case 3:
        case 2:
          n["!type"] == "chart" && (t.dense ? (n[b.r] || [])[b.c] : n[Ee({ c: b.c, r: b.r })]) && ++b.c, v = { ixfe: b.ixfe, XF: S[b.ixfe] || {}, v: b.val, t: "n" }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t);
          break;
        case 5:
        case 517:
          v = { ixfe: b.ixfe, XF: S[b.ixfe], v: b.val, t: b.t }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t);
          break;
        case 638:
          v = { ixfe: b.ixfe, XF: S[b.ixfe], v: b.rknum, t: "n" }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t);
          break;
        case 189:
          for (var De = b.c; De <= b.C; ++De) {
            var xe = b.rkrec[De - b.c][0];
            v = { ixfe: xe, XF: S[xe], v: b.rkrec[De - b.c][1], t: "n" }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: De, r: b.r }, v, t);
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
            if (v = mi(b.val, b.cell.ixfe, b.tt), v.XF = S[v.ixfe], t.cellFormula) {
              var fr = b.formula;
              if (fr && fr[0] && fr[0][0] && fr[0][0][0] == "PtgExp") {
                var nt = fr[0][0][1][0], kt = fr[0][0][1][1], Dt = Ee({ r: nt, c: kt });
                w[Dt] ? v.f = "" + Ir(b.formula, s, b.cell, H, B) : v.F = ((t.dense ? (n[nt] || [])[kt] : n[Dt]) || {}).F;
              } else v.f = "" + Ir(b.formula, s, b.cell, H, B);
            }
            O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M(b.cell, v, t), f = b;
          }
          break;
        case 7:
        case 519:
          if (f)
            f.val = b, v = mi(b, f.cell.ixfe, "s"), v.XF = S[v.ixfe], t.cellFormula && (v.f = "" + Ir(f.formula, s, f.cell, H, B)), O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M(f.cell, v, t), f = null;
          else throw new Error("String record expects Formula");
          break;
        case 33:
        case 545:
          {
            E.push(b);
            var xn = Ee(b[0].s);
            if (x = t.dense ? (n[b[0].s.r] || [])[b[0].s.c] : n[xn], t.cellFormula && x) {
              if (!f || !xn || !x) break;
              x.f = "" + Ir(b[1], s, b[0], H, B), x.F = Fe(b[0]);
            }
          }
          break;
        case 1212:
          {
            if (!t.cellFormula) break;
            if (u) {
              if (!f) break;
              w[Ee(f.cell)] = b[0], x = t.dense ? (n[f.cell.r] || [])[f.cell.c] : n[Ee(f.cell)], (x || {}).f = "" + Ir(b[0], s, h, H, B);
            }
          }
          break;
        case 253:
          v = mi(c[b.isst].t, b.ixfe, "s"), c[b.isst].h && (v.h = c[b.isst].h), v.XF = S[v.ixfe], O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t);
          break;
        case 513:
          t.sheetStubs && (v = { ixfe: b.ixfe, XF: S[b.ixfe], t: "z" }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t));
          break;
        case 190:
          if (t.sheetStubs)
            for (var qt = b.c; qt <= b.C; ++qt) {
              var Yr = b.ixfe[qt - b.c];
              v = { ixfe: Yr, XF: S[Yr], t: "z" }, O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: qt, r: b.r }, v, t);
            }
          break;
        case 214:
        case 516:
        case 4:
          v = mi(b.val, b.ixfe, "s"), v.XF = S[v.ixfe], O > 0 && (v.z = P[v.ixfe >> 8 & 63]), bt(v, t, r.opts.Date1904), M({ c: b.c, r: b.r }, v, t);
          break;
        case 0:
        case 512:
          ke === 1 && (s = b);
          break;
        case 252:
          c = b;
          break;
        case 1054:
          if (B.biff == 4) {
            P[O++] = b[1];
            for (var Rt = 0; Rt < O + 163 && ye[Rt] != b[1]; ++Rt) ;
            Rt >= 163 && $t(b[1], O + 163);
          } else $t(b[1], b[0]);
          break;
        case 30:
          {
            P[O++] = b;
            for (var Zt = 0; Zt < O + 163 && ye[Zt] != b; ++Zt) ;
            Zt >= 163 && $t(b, O + 163);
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
            for (d = b[0].s.c; d <= b[0].e.c; ++d)
              x = t.dense ? (n[g] || [])[d] : n[Ee({ c: d, r: g })], x && (x.l = b[1]);
          break;
        case 2048:
          for (g = b[0].s.r; g <= b[0].e.r; ++g)
            for (d = b[0].s.c; d <= b[0].e.c; ++d)
              x = t.dense ? (n[g] || [])[d] : n[Ee({ c: d, r: g })], x && x.l && (x.l.Tooltip = b[1]);
          break;
        case 28:
          {
            if (B.biff <= 5 && B.biff >= 2) break;
            x = t.dense ? (n[b[0].r] || [])[b[0].c] : n[Ee(b[0])];
            var dn = W[b[2]];
            x || (t.dense ? (n[b[0].r] || (n[b[0].r] = []), x = n[b[0].r][b[0].c] = { t: "z" }) : x = n[Ee(b[0])] = { t: "z" }, s.e.r = Math.max(s.e.r, b[0].r), s.s.r = Math.min(s.s.r, b[0].r), s.e.c = Math.max(s.e.c, b[0].c), s.s.c = Math.min(s.s.c, b[0].c)), x.c || (x.c = []), p = { a: b[1], t: dn.TxO.t }, x.c.push(p);
          }
          break;
        case 2173:
          Hp(S[b.ixfe], b.ext);
          break;
        case 125:
          {
            if (!B.cellStyles) break;
            for (; b.e >= b.s; )
              ee[b.e--] = { width: b.w / 256, level: b.level || 0, hidden: !!(b.flags & 1) }, Re || (Re = !0, f0(b.w / 256)), sa(ee[b.e + 1]);
          }
          break;
        case 520:
          {
            var Mr = {};
            b.level != null && (ae[b.r] = Mr, Mr.level = b.level), b.hidden && (ae[b.r] = Mr, Mr.hidden = !0), b.hpt && (ae[b.r] = Mr, Mr.hpt = b.hpt, Mr.hpx = en(b.hpt));
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          n["!margins"] || Sa(n["!margins"] = {}), n["!margins"][{ 38: "left", 39: "right", 40: "top", 41: "bottom" }[ce]] = b;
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
          o ? U.CodeName = b || U.name : k.WBProps.CodeName = b || "ThisWorkbook";
          break;
      }
    } else
      te || console.error("Missing Info for XLS Record 0x" + ce.toString(16)), e.l += ie;
  }
  return r.SheetNames = sr(i).sort(function(At, Ie) {
    return Number(At) - Number(Ie);
  }).map(function(At) {
    return i[At].name;
  }), t.bookSheets || (r.Sheets = a), !r.SheetNames.length && l["!ref"] ? (r.SheetNames.push("Sheet1"), r.Sheets && (r.Sheets.Sheet1 = l)) : r.Preamble = l, r.Sheets && R.forEach(function(At, Ie) {
    r.Sheets[r.SheetNames[Ie]]["!autofilter"] = At;
  }), r.Strings = c, r.SSF = qe(ye), B.enc && (r.Encryption = B.enc), Y && (r.Themes = Y), r.Metadata = {}, N !== void 0 && (r.Metadata.Country = N), H.names.length > 0 && (k.Names = H.names), r.Workbook = k, r;
}
var Nn = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function r_(e, t, r) {
  var a = ve.find(e, "/!DocumentSummaryInformation");
  if (a && a.size > 0) try {
    var n = vf(a, Ss, Nn.DSI);
    for (var i in n) t[i] = n[i];
  } catch (o) {
    if (r.WTF) throw o;
  }
  var s = ve.find(e, "/!SummaryInformation");
  if (s && s.size > 0) try {
    var f = vf(s, Ts, Nn.SI);
    for (var c in f) t[c] == null && (t[c] = f[c]);
  } catch (o) {
    if (r.WTF) throw o;
  }
  t.HeadingPairs && t.TitlesOfParts && (so(t.HeadingPairs, t.TitlesOfParts, t, r), delete t.HeadingPairs, delete t.TitlesOfParts);
}
function t_(e, t) {
  var r = [], a = [], n = [], i = 0, s, f = X0(Ss, "n"), c = X0(Ts, "n");
  if (e.Props)
    for (s = sr(e.Props), i = 0; i < s.length; ++i) (Object.prototype.hasOwnProperty.call(f, s[i]) ? r : Object.prototype.hasOwnProperty.call(c, s[i]) ? a : n).push([s[i], e.Props[s[i]]]);
  if (e.Custprops)
    for (s = sr(e.Custprops), i = 0; i < s.length; ++i) Object.prototype.hasOwnProperty.call(e.Props || {}, s[i]) || (Object.prototype.hasOwnProperty.call(f, s[i]) ? r : Object.prototype.hasOwnProperty.call(c, s[i]) ? a : n).push([s[i], e.Custprops[s[i]]]);
  var o = [];
  for (i = 0; i < n.length; ++i)
    xo.indexOf(n[i][0]) > -1 || io.indexOf(n[i][0]) > -1 || n[i][1] != null && o.push(n[i]);
  a.length && ve.utils.cfb_add(t, "/SummaryInformation", wf(a, Nn.SI, c, Ts)), (r.length || o.length) && ve.utils.cfb_add(t, "/DocumentSummaryInformation", wf(r, Nn.DSI, f, Ss, o.length ? o : null, Nn.UDI));
}
function ol(e, t) {
  t || (t = {}), g0(t), Ps(), t.codepage && Ls(t.codepage);
  var r, a;
  if (e.FullPaths) {
    if (ve.find(e, "/encryption")) throw new Error("File is password-protected");
    r = ve.find(e, "!CompObj"), a = ve.find(e, "/Workbook") || ve.find(e, "/Book");
  } else {
    switch (t.type) {
      case "base64":
        e = Qr(rt(e));
        break;
      case "binary":
        e = Qr(e);
        break;
      case "buffer":
        break;
      case "array":
        Array.isArray(e) || (e = Array.prototype.slice.call(e));
        break;
    }
    kr(e, 0), a = { content: e };
  }
  var n, i;
  if (r && qw(r), t.bookProps && !t.bookSheets) n = {};
  else {
    var s = Oe ? "buffer" : "array";
    if (a && a.content) n = e_(a.content, t);
    else if ((i = ve.find(e, "PerfectOffice_MAIN")) && i.content) n = Ea.to_workbook(i.content, (t.type = s, t));
    else if ((i = ve.find(e, "NativeContent_MAIN")) && i.content) n = Ea.to_workbook(i.content, (t.type = s, t));
    else throw (i = ve.find(e, "MN0")) && i.content ? new Error("Unsupported Works 4 for Mac file") : new Error("Cannot find Workbook stream");
    t.bookVBA && e.FullPaths && ve.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (n.vbaraw = pg(e));
  }
  var f = {};
  return e.FullPaths && r_(
    /*::((*/
    e,
    f,
    t
  ), n.Props = n.Custprops = f, t.bookFiles && (n.cfb = e), n;
}
function a_(e, t) {
  var r = t || {}, a = ve.utils.cfb_new({ root: "R" }), n = "/Workbook";
  switch (r.bookType || "xls") {
    case "xls":
      r.bookType = "biff8";
    case "xla":
      r.bookType || (r.bookType = "xla");
    case "biff8":
      n = "/Workbook", r.biff = 8;
      break;
    case "biff5":
      n = "/Book", r.biff = 5;
      break;
    default:
      throw new Error("invalid type " + r.bookType + " for XLS CFB");
  }
  return ve.utils.cfb_add(a, n, ll(e, r)), r.biff == 8 && (e.Props || e.Custprops) && t_(e, a), r.biff == 8 && e.vbaraw && gg(a, ve.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), a;
}
var Gn = {
  /*::[*/
  0: {
    /* n:"BrtRowHdr", */
    f: F2
  },
  /*::[*/
  1: {
    /* n:"BrtCellBlank", */
    f: R2
  },
  /*::[*/
  2: {
    /* n:"BrtCellRk", */
    f: ev
  },
  /*::[*/
  3: {
    /* n:"BrtCellError", */
    f: $2
  },
  /*::[*/
  4: {
    /* n:"BrtCellBool", */
    f: U2
  },
  /*::[*/
  5: {
    /* n:"BrtCellReal", */
    f: q2
  },
  /*::[*/
  6: {
    /* n:"BrtCellSt", */
    f: iv
  },
  /*::[*/
  7: {
    /* n:"BrtCellIsst", */
    f: X2
  },
  /*::[*/
  8: {
    /* n:"BrtFmlaString", */
    f: uv
  },
  /*::[*/
  9: {
    /* n:"BrtFmlaNum", */
    f: hv
  },
  /*::[*/
  10: {
    /* n:"BrtFmlaBool", */
    f: ov
  },
  /*::[*/
  11: {
    /* n:"BrtFmlaError", */
    f: lv
  },
  /*::[*/
  12: {
    /* n:"BrtShortBlank", */
    f: P2
  },
  /*::[*/
  13: {
    /* n:"BrtShortRk", */
    f: tv
  },
  /*::[*/
  14: {
    /* n:"BrtShortError", */
    f: G2
  },
  /*::[*/
  15: {
    /* n:"BrtShortBool", */
    f: H2
  },
  /*::[*/
  16: {
    /* n:"BrtShortReal", */
    f: rl
  },
  /*::[*/
  17: {
    /* n:"BrtShortSt", */
    f: fv
  },
  /*::[*/
  18: {
    /* n:"BrtShortIsst", */
    f: K2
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
    f: fw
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
    f: ip
  },
  /*::[*/
  44: {
    /* n:"BrtFmt", */
    f: ap
  },
  /*::[*/
  45: {
    /* n:"BrtFill", */
    f: cp
  },
  /*::[*/
  46: {
    /* n:"BrtBorder", */
    f: lp
  },
  /*::[*/
  47: {
    /* n:"BrtXF", */
    f: op
  },
  /*::[*/
  48: {
    /* n:"BrtStyle" */
  },
  /*::[*/
  49: {
    /* n:"BrtCellMeta", */
    f: Ou
  },
  /*::[*/
  50: {
    /* n:"BrtValueMeta" */
  },
  /*::[*/
  51: {
    /* n:"BrtMdb" */
    f: zp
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
    f: ko
  },
  /*::[*/
  62: {
    /* n:"BrtCellRString", */
    f: nv
  },
  /*::[*/
  63: {
    /* n:"BrtCalcChainItem$", */
    f: Qp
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
    f: Lr,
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
    f: Tv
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
    f: B2
  },
  /*::[*/
  148: {
    /* n:"BrtWsDim", */
    f: O2,
    p: 16
  },
  /*::[*/
  151: {
    /* n:"BrtPane", */
    f: vv
  },
  /*::[*/
  152: {
    /* n:"BrtSel" */
  },
  /*::[*/
  153: {
    /* n:"BrtWbProp", */
    f: nw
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
    f: tw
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
    f: _d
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
    f: Xp,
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
    f: Es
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
    f: To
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
    f: wv
  },
  /*::[*/
  427: {
    /* n:"BrtShrFmla", */
    f: _v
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
    f: Ev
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
    f: N2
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
    f: gv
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
    f: Es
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
    f: lg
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
    f: Du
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
    f: Cv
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
}, Os = {
  /* [MS-XLS] 2.3 Record Enumeration 2021-08-17 */
  /*::[*/
  6: {
    /* n:"Formula", */
    f: fs
  },
  /*::[*/
  10: {
    /* n:"EOF", */
    f: Qt
  },
  /*::[*/
  12: {
    /* n:"CalcCount", */
    f: pr
  },
  //
  /*::[*/
  13: {
    /* n:"CalcMode", */
    f: pr
  },
  //
  /*::[*/
  14: {
    /* n:"CalcPrecision", */
    f: or
  },
  //
  /*::[*/
  15: {
    /* n:"CalcRefMode", */
    f: or
  },
  //
  /*::[*/
  16: {
    /* n:"CalcDelta", */
    f: Dr
  },
  //
  /*::[*/
  17: {
    /* n:"CalcIter", */
    f: or
  },
  //
  /*::[*/
  18: {
    /* n:"Protect", */
    f: or
  },
  /*::[*/
  19: {
    /* n:"Password", */
    f: pr
  },
  /*::[*/
  20: {
    /* n:"Header", */
    f: kf
  },
  /*::[*/
  21: {
    /* n:"Footer", */
    f: kf
  },
  /*::[*/
  23: {
    /* n:"ExternSheet", */
    f: To
  },
  /*::[*/
  24: {
    /* n:"Lbl", */
    f: Ff
  },
  /*::[*/
  25: {
    /* n:"WinProtect", */
    f: or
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
    f: Cx
  },
  /*::[*/
  29: {
    /* n:"Selection", */
  },
  /*::[*/
  34: {
    /* n:"Date1904", */
    f: or
  },
  /*::[*/
  35: {
    /* n:"ExternName", */
    f: Af
  },
  /*::[*/
  38: {
    /* n:"LeftMargin", */
    f: Dr
  },
  // *
  /*::[*/
  39: {
    /* n:"RightMargin", */
    f: Dr
  },
  // *
  /*::[*/
  40: {
    /* n:"TopMargin", */
    f: Dr
  },
  // *
  /*::[*/
  41: {
    /* n:"BottomMargin", */
    f: Dr
  },
  // *
  /*::[*/
  42: {
    /* n:"PrintRowCol", */
    f: or
  },
  /*::[*/
  43: {
    /* n:"PrintGrid", */
    f: or
  },
  /*::[*/
  47: {
    /* n:"FilePass", */
    f: Hd
  },
  /*::[*/
  49: {
    /* n:"Font", */
    f: tx
  },
  /*::[*/
  51: {
    /* n:"PrintSize", */
    f: pr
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
    f: or
  },
  /*::[*/
  65: {
    /* n:"Pane", */
    f: rx
  },
  /*::[*/
  66: {
    /* n:"CodePage", */
    f: pr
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
    f: pr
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
    f: W1
  },
  /*::[*/
  93: {
    /* n:"Obj", */
    f: Nx
  },
  /*::[*/
  94: {
    /* n:"Uncalced", */
  },
  /*::[*/
  95: {
    /* n:"CalcSaveRecalc", */
    f: or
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
    f: or
  },
  /*::[*/
  125: {
    /* n:"ColInfo", */
    f: ko
  },
  /*::[*/
  128: {
    /* n:"Guts", */
    f: mx
  },
  /*::[*/
  129: {
    /* n:"WsBool", */
    f: V1
  },
  /*::[*/
  130: {
    /* n:"GridSet", */
    f: pr
  },
  /*::[*/
  131: {
    /* n:"HCenter", */
    f: or
  },
  /*::[*/
  132: {
    /* n:"VCenter", */
    f: or
  },
  /*::[*/
  133: {
    /* n:"BoundSheet8", */
    f: $1
  },
  /*::[*/
  134: {
    /* n:"WriteProtect", */
  },
  /*::[*/
  140: {
    /* n:"Country", */
    f: Wx
  },
  /*::[*/
  141: {
    /* n:"HideObj", */
    f: pr
  },
  /*::[*/
  144: {
    /* n:"Sort", */
  },
  /*::[*/
  146: {
    /* n:"Palette", */
    f: $x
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
    f: pr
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
    f: Jx
  },
  /*::[*/
  161: {
    /* n:"Setup", */
    f: jx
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
    f: xx
  },
  /*::[*/
  190: {
    /* n:"MulBlank", */
    f: dx
  },
  /*::[*/
  193: {
    /* n:"Mms", */
    f: Qt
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
    f: or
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
    f: pr
  },
  /*::[*/
  220: {
    /* n:"DbOrParamQry", */
  },
  /*::[*/
  221: {
    /* n:"ScenarioProtect", */
    f: or
  },
  /*::[*/
  222: {
    /* n:"OleObjectSize", */
  },
  /*::[*/
  224: {
    /* n:"XF", */
    f: gx
  },
  /*::[*/
  225: {
    /* n:"InterfaceHdr", */
    f: U1
  },
  /*::[*/
  226: {
    /* n:"InterfaceEnd", */
    f: Qt
  },
  /*::[*/
  227: {
    /* n:"SXVS", */
  },
  /*::[*/
  229: {
    /* n:"MergeCells", */
    f: Ox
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
    f: nx
  },
  /*::[*/
  255: {
    /* n:"ExtSST", */
    f: X1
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
    f: po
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
    f: or
  },
  /*::[*/
  353: {
    /* n:"DSF", */
    f: Qt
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
    f: Ex
  },
  /*::[*/
  431: {
    /* n:"Prot4Rev", */
    f: or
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
    f: Rx
  },
  /*::[*/
  439: {
    /* n:"RefreshAll", */
    f: or
  },
  //
  /*::[*/
  440: {
    /* n:"HLink", */
    f: Lx
  },
  /*::[*/
  441: {
    /* n:"Lel", */
  },
  /*::[*/
  442: {
    /* n:"CodeName", */
    f: Zn
  },
  /*::[*/
  443: {
    /* n:"SXFDBType", */
  },
  /*::[*/
  444: {
    /* n:"Prot4RevPass", */
    f: pr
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
    f: Qt
  },
  /*::[*/
  449: {
    /* n:"RecalcId", */
    f: J1,
    r: 2
  },
  /*::[*/
  450: {
    /* n:"EntExU2", */
    f: Qt
  },
  /*::[*/
  512: {
    /* n:"Dimensions", */
    f: Ef
  },
  /*::[*/
  513: {
    /* n:"Blank", */
    f: Kx
  },
  /*::[*/
  515: {
    /* n:"Number", */
    f: _x
  },
  /*::[*/
  516: {
    /* n:"Label", */
    f: sx
  },
  /*::[*/
  517: {
    /* n:"BoolErr", */
    f: Tf
  },
  /*::[*/
  519: {
    /* n:"String", */
    f: qx
  },
  /*::[*/
  520: {
    /* n:"Row", */
    f: Y1
  },
  /*::[*/
  523: {
    /* n:"Index", */
  },
  /*::[*/
  545: {
    /* n:"Array", */
    f: bf
  },
  /*::[*/
  549: {
    /* n:"DefaultRowHeight", */
    f: yf
  },
  /*::[*/
  566: {
    /* n:"Table", */
  },
  /*::[*/
  574: {
    /* n:"Window2", */
    f: Q1
  },
  /*::[*/
  638: {
    /* n:"RK", */
    f: ux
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
    f: cx
  },
  /*::[*/
  1084: {
    /* n:"ContinueBigName", */
  },
  /*::[*/
  1212: {
    /* n:"ShrFmla", */
    f: Ax
  },
  /*::[*/
  2048: {
    /* n:"HLinkTooltip", */
    f: Mx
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
    f: di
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
    f: Qt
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
    f: zx,
    r: 12
  },
  /*::[*/
  2173: {
    /* n:"XFExt", */
    f: Wp,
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
    f: or,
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
    f: kx,
    r: 12
  },
  /*::[*/
  2197: {
    /* n:"SortData", */
  },
  /*::[*/
  2198: {
    /* n:"Theme", */
    f: Dp,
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
    f: Fx,
    r: 12
  },
  /*::[*/
  2203: {
    /* n:"CompressPictures", */
    f: Qt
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
    f: K1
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
    f: pr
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
    f: Xx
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
    f: Vx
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
    f: Ef
  },
  /*::[*/
  1: {
    /* n:"BIFF2BLANK", */
  },
  /*::[*/
  2: {
    /* n:"BIFF2INT", */
    f: td
  },
  /*::[*/
  3: {
    /* n:"BIFF2NUM", */
    f: ed
  },
  /*::[*/
  4: {
    /* n:"BIFF2STR", */
    f: Qx
  },
  /*::[*/
  5: {
    /* n:"BoolErr", */
    f: Tf
  },
  /*::[*/
  7: {
    /* n:"String", */
    f: nd
  },
  /*::[*/
  8: {
    /* n:"BIFF2ROW", */
  },
  /*::[*/
  9: {
    /* n:"BOF", */
    f: di
  },
  /*::[*/
  11: {
    /* n:"Index", */
  },
  /*::[*/
  22: {
    /* n:"ExternCount", */
    f: pr
  },
  /*::[*/
  30: {
    /* n:"BIFF2FORMAT", */
    f: lx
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
    f: bf
  },
  /*::[*/
  36: {
    /* n:"COLWIDTH", */
  },
  /*::[*/
  37: {
    /* n:"DefaultRowHeight", */
    f: yf
  },
  // 0x2c ??
  // 0x2d ??
  // 0x2e ??
  // 0x30 FONTCOUNT: number of fonts
  /*::[*/
  50: {
    /* n:"BIFF2FONTXTRA", */
    f: id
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
    f: pr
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
    f: Zx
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
    f: sd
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
    f: fs
  },
  /*::[*/
  521: {
    /* n:"BOF", */
    f: di
  },
  /*::[*/
  536: {
    /* n:"Lbl", */
    f: Ff
  },
  /*::[*/
  547: {
    /* n:"ExternName", */
    f: Af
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
    f: fs
  },
  /*::[*/
  1033: {
    /* n:"BOF", */
    f: di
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
function le(e, t, r, a) {
  var n = t;
  if (!isNaN(n)) {
    var i = a || (r || []).length || 0, s = e.next(4);
    s.write_shift(2, n), s.write_shift(2, i), /*:: len != null &&*/
    i > 0 && Ys(r) && e.push(r);
  }
}
function n_(e, t, r, a) {
  var n = (r || []).length || 0;
  if (n <= 8224) return le(e, t, r, n);
  var i = t;
  if (!isNaN(i)) {
    for (var s = r.parts || [], f = 0, c = 0, o = 0; o + (s[f] || 8224) <= 8224; )
      o += s[f] || 8224, f++;
    var l = e.next(4);
    for (l.write_shift(2, i), l.write_shift(2, o), e.push(r.slice(c, c + o)), c += o; c < n; ) {
      for (l = e.next(4), l.write_shift(2, 60), o = 0; o + (s[f] || 8224) <= 8224; )
        o += s[f] || 8224, f++;
      l.write_shift(2, o), e.push(r.slice(c, c + o)), c += o;
    }
  }
}
function ti(e, t, r) {
  return e || (e = q(7)), e.write_shift(2, t), e.write_shift(2, r), e.write_shift(2, 0), e.write_shift(1, 0), e;
}
function i_(e, t, r, a) {
  var n = q(9);
  return ti(n, e, t), go(r, a || "b", n), n;
}
function s_(e, t, r) {
  var a = q(8 + 2 * r.length);
  return ti(a, e, t), a.write_shift(1, r.length), a.write_shift(r.length, r, "sbcs"), a.l < a.length ? a.slice(0, a.l) : a;
}
function f_(e, t, r, a) {
  if (t.v != null) switch (t.t) {
    case "d":
    case "n":
      var n = t.t == "d" ? wr(Je(t.v)) : t.v;
      n == (n | 0) && n >= 0 && n < 65536 ? le(e, 2, ad(r, a, n)) : le(e, 3, rd(r, a, n));
      return;
    case "b":
    case "e":
      le(e, 5, i_(r, a, t.v, t.t));
      return;
    case "s":
    case "str":
      le(e, 4, s_(r, a, (t.v || "").slice(0, 255)));
      return;
  }
  le(e, 1, ti(null, r, a));
}
function c_(e, t, r, a) {
  var n = Array.isArray(t), i = Ue(t["!ref"] || "A1"), s, f = "", c = [];
  if (i.e.c > 255 || i.e.r > 16383) {
    if (a.WTF) throw new Error("Range " + (t["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    i.e.c = Math.min(i.e.c, 255), i.e.r = Math.min(i.e.c, 16383), s = Fe(i);
  }
  for (var o = i.s.r; o <= i.e.r; ++o) {
    f = hr(o);
    for (var l = i.s.c; l <= i.e.c; ++l) {
      o === i.s.r && (c[l] = tr(l)), s = c[l] + f;
      var h = n ? (t[o] || [])[l] : t[s];
      h && f_(e, h, o, l);
    }
  }
}
function o_(e, t) {
  for (var r = t || {}, a = jr(), n = 0, i = 0; i < e.SheetNames.length; ++i) e.SheetNames[i] == r.sheet && (n = i);
  if (n == 0 && r.sheet && e.SheetNames[0] != r.sheet) throw new Error("Sheet not found: " + r.sheet);
  return le(a, r.biff == 4 ? 1033 : r.biff == 3 ? 521 : 9, n0(e, 16, r)), c_(a, e.Sheets[e.SheetNames[n]], n, r), le(a, 10), a.end();
}
function l_(e, t, r) {
  le(e, 49, ax({
    sz: 12,
    name: "Arial"
  }, r));
}
function h_(e, t, r) {
  t && [[5, 8], [23, 26], [41, 44], [
    /*63*/
    50,
    /*66],[164,*/
    392
  ]].forEach(function(a) {
    for (var n = a[0]; n <= a[1]; ++n) t[n] != null && le(e, 1054, ox(n, t[n], r));
  });
}
function u_(e, t) {
  var r = q(19);
  r.write_shift(4, 2151), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(2, 3), r.write_shift(1, 1), r.write_shift(4, 0), le(e, 2151, r), r = q(39), r.write_shift(4, 2152), r.write_shift(4, 0), r.write_shift(4, 0), r.write_shift(2, 3), r.write_shift(1, 0), r.write_shift(4, 0), r.write_shift(2, 1), r.write_shift(4, 4), r.write_shift(2, 0), yo(Ue(t["!ref"] || "A1"), r), r.write_shift(4, 4), le(e, 2152, r);
}
function x_(e, t) {
  for (var r = 0; r < 16; ++r) le(e, 224, Sf({ numFmtId: 0, style: !0 }, 0, t));
  t.cellXfs.forEach(function(a) {
    le(e, 224, Sf(a, 0, t));
  });
}
function d_(e, t) {
  for (var r = 0; r < t["!links"].length; ++r) {
    var a = t["!links"][r];
    le(e, 440, Px(a)), a[1].Tooltip && le(e, 2048, Ux(a));
  }
  delete t["!links"];
}
function p_(e, t) {
  if (t) {
    var r = 0;
    t.forEach(function(a, n) {
      ++r <= 256 && a && le(e, 125, Gx(ji(n, a), n));
    });
  }
}
function g_(e, t, r, a, n) {
  var i = 16 + xa(n.cellXfs, t, n);
  if (t.v == null && !t.bf) {
    le(e, 513, ba(r, a, i));
    return;
  }
  if (t.bf) le(e, 6, Vm(t, r, a, n, i));
  else switch (t.t) {
    case "d":
    case "n":
      var s = t.t == "d" ? wr(Je(t.v)) : t.v;
      le(e, 515, yx(r, a, s, i));
      break;
    case "b":
    case "e":
      le(e, 517, wx(r, a, t.v, i, n, t.t));
      break;
    case "s":
    case "str":
      if (n.bookSST) {
        var f = u0(n.Strings, t.v, n.revStrings);
        le(e, 253, ix(r, a, f, i));
      } else le(e, 516, fx(r, a, (t.v || "").slice(0, 255), i, n));
      break;
    default:
      le(e, 513, ba(r, a, i));
  }
}
function m_(e, t, r) {
  var a = jr(), n = r.SheetNames[e], i = r.Sheets[n] || {}, s = (r || {}).Workbook || {}, f = (s.Sheets || [])[e] || {}, c = Array.isArray(i), o = t.biff == 8, l, h = "", u = [], x = Ue(i["!ref"] || "A1"), p = o ? 65536 : 16384;
  if (x.e.c > 255 || x.e.r >= p) {
    if (t.WTF) throw new Error("Range " + (i["!ref"] || "A1") + " exceeds format limit A1:IV16384");
    x.e.c = Math.min(x.e.c, 255), x.e.r = Math.min(x.e.c, p - 1);
  }
  le(a, 2057, n0(r, 16, t)), le(a, 13, xt(1)), le(a, 12, xt(100)), le(a, 15, Vr(!0)), le(a, 17, Vr(!1)), le(a, 16, Aa(1e-3)), le(a, 95, Vr(!0)), le(a, 42, Vr(!1)), le(a, 43, Vr(!1)), le(a, 130, xt(1)), le(a, 128, vx()), le(a, 131, Vr(!1)), le(a, 132, Vr(!1)), o && p_(a, i["!cols"]), le(a, 512, hx(x, t)), o && (i["!links"] = []);
  for (var d = x.s.r; d <= x.e.r; ++d) {
    h = hr(d);
    for (var g = x.s.c; g <= x.e.c; ++g) {
      d === x.s.r && (u[g] = tr(g)), l = u[g] + h;
      var w = c ? (i[d] || [])[g] : i[l];
      w && (g_(a, w, d, g, t), o && w.l && i["!links"].push([l, w.l]));
    }
  }
  var E = f.CodeName || f.name || n;
  return o && le(a, 574, ex((s.Views || [])[0])), o && (i["!merges"] || []).length && le(a, 229, Ix(i["!merges"])), o && d_(a, i), le(a, 442, mo(E)), o && u_(a, i), le(
    a,
    10
    /* EOF */
  ), a.end();
}
function v_(e, t, r) {
  var a = jr(), n = (e || {}).Workbook || {}, i = n.Sheets || [], s = (
    /*::((*/
    n.WBProps || {
      /*::CodeName:"ThisWorkbook"*/
    }
  ), f = r.biff == 8, c = r.biff == 5;
  if (le(a, 2057, n0(e, 5, r)), r.bookType == "xla" && le(
    a,
    135
    /* Addin */
  ), le(a, 225, f ? xt(1200) : null), le(a, 193, w1(2)), c && le(
    a,
    191
    /* ToolbarHdr */
  ), c && le(
    a,
    192
    /* ToolbarEnd */
  ), le(
    a,
    226
    /* InterfaceEnd */
  ), le(a, 92, H1("SheetJS", r)), le(a, 66, xt(f ? 1200 : 1252)), f && le(a, 353, xt(0)), f && le(
    a,
    448
    /* Excel9File */
  ), le(a, 317, Yx(e.SheetNames.length)), f && e.vbaraw && le(
    a,
    211
    /* ObProj */
  ), f && e.vbaraw) {
    var o = s.CodeName || "ThisWorkbook";
    le(a, 442, mo(o));
  }
  le(a, 156, xt(17)), le(a, 25, Vr(!1)), le(a, 18, Vr(!1)), le(a, 19, xt(0)), f && le(a, 431, Vr(!1)), f && le(a, 444, xt(0)), le(a, 61, Z1()), le(a, 64, Vr(!1)), le(a, 141, xt(0)), le(a, 34, Vr(Jv(e) == "true")), le(a, 14, Vr(!0)), f && le(a, 439, Vr(!1)), le(a, 218, xt(0)), l_(a, e, r), h_(a, e.SSF, r), x_(a, r), f && le(a, 352, Vr(!1));
  var l = a.end(), h = jr();
  f && le(h, 140, Hx()), f && r.Strings && n_(h, 252, j1(r.Strings)), le(
    h,
    10
    /* EOF */
  );
  var u = h.end(), x = jr(), p = 0, d = 0;
  for (d = 0; d < e.SheetNames.length; ++d) p += (f ? 12 : 11) + (f ? 2 : 1) * e.SheetNames[d].length;
  var g = l.length + p + u.length;
  for (d = 0; d < e.SheetNames.length; ++d) {
    var w = i[d] || {};
    le(x, 133, z1({ pos: g, hs: w.Hidden || 0, dt: 0, name: e.SheetNames[d] }, r)), g += t[d].length;
  }
  var E = x.end();
  if (p != E.length) throw new Error("BS8 " + p + " != " + E.length);
  var v = [];
  return l.length && v.push(l), E.length && v.push(E), u.length && v.push(u), Er(v);
}
function w_(e, t) {
  var r = t || {}, a = [];
  e && !e.SSF && (e.SSF = qe(ye)), e && e.SSF && (nn(), Ui(e.SSF), r.revssf = Hi(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF), r.Strings = /*::((*/
  [], r.Strings.Count = 0, r.Strings.Unique = 0, m0(r), r.cellXfs = [], xa(r.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {});
  for (var n = 0; n < e.SheetNames.length; ++n) a[a.length] = m_(n, r, e);
  return a.unshift(v_(e, a, r)), Er(a);
}
function ll(e, t) {
  for (var r = 0; r <= e.SheetNames.length; ++r) {
    var a = e.Sheets[e.SheetNames[r]];
    if (!(!a || !a["!ref"])) {
      var n = Xr(a["!ref"]);
      n.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[r] + "' extends beyond column IV (255).  Data may be lost.");
    }
  }
  var i = t || {};
  switch (i.biff || 2) {
    case 8:
    case 5:
      return w_(e, t);
    case 4:
    case 3:
    case 2:
      return o_(e, t);
  }
  throw new Error("invalid type " + i.bookType + " for BIFF");
}
function Mf(e, t) {
  var r = t || {}, a = r.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var n = e.match(/<table/i);
  if (!n) throw new Error("Invalid HTML: could not find <table>");
  var i = e.match(/<\/table/i), s = n.index, f = i && i.index || e.length, c = au(e.slice(s, f), /(:?<tr[^>]*>)/i, "<tr>"), o = -1, l = 0, h = 0, u = 0, x = { s: { r: 1e7, c: 1e7 }, e: { r: 0, c: 0 } }, p = [];
  for (s = 0; s < c.length; ++s) {
    var d = c[s].trim(), g = d.slice(0, 3).toLowerCase();
    if (g == "<tr") {
      if (++o, r.sheetRows && r.sheetRows <= o) {
        --o;
        break;
      }
      l = 0;
      continue;
    }
    if (!(g != "<td" && g != "<th")) {
      var w = d.split(/<\/t[dh]>/i);
      for (f = 0; f < w.length; ++f) {
        var E = w[f].trim();
        if (E.match(/<t[dh]/i)) {
          for (var v = E, N = 0; v.charAt(0) == "<" && (N = v.indexOf(">")) > -1; ) v = v.slice(N + 1);
          for (var S = 0; S < p.length; ++S) {
            var I = p[S];
            I.s.c == l && I.s.r < o && o <= I.e.r && (l = I.e.c + 1, S = -1);
          }
          var k = Te(E.slice(0, E.indexOf(">")));
          u = k.colspan ? +k.colspan : 1, ((h = +k.rowspan) > 1 || u > 1) && p.push({ s: { r: o, c: l }, e: { r: o + (h || 1) - 1, c: l + u - 1 } });
          var U = k.t || k["data-t"] || "";
          if (!v.length) {
            l += u;
            continue;
          }
          if (v = Bc(v), x.s.r > o && (x.s.r = o), x.e.r < o && (x.e.r = o), x.s.c > l && (x.s.c = l), x.e.c < l && (x.e.c = l), !v.length) {
            l += u;
            continue;
          }
          var C = { t: "s", v };
          r.raw || !v.trim().length || U == "s" || (v === "TRUE" ? C = { t: "b", v: !0 } : v === "FALSE" ? C = { t: "b", v: !1 } : isNaN(St(v)) ? isNaN(Za(v).getDate()) || (C = { t: "d", v: Je(v) }, r.cellDates || (C = { t: "n", v: wr(C.v) }), C.z = r.dateNF || ye[14]) : C = { t: "n", v: St(v) }), r.dense ? (a[o] || (a[o] = []), a[o][l] = C) : a[Ee({ r: o, c: l })] = C, l += u;
        }
      }
    }
  }
  return a["!ref"] = Fe(x), p.length && (a["!merges"] = p), a;
}
function __(e, t, r, a) {
  for (var n = e["!merges"] || [], i = [], s = t.s.c; s <= t.e.c; ++s) {
    for (var f = 0, c = 0, o = 0; o < n.length; ++o)
      if (!(n[o].s.r > r || n[o].s.c > s) && !(n[o].e.r < r || n[o].e.c < s)) {
        if (n[o].s.r < r || n[o].s.c < s) {
          f = -1;
          break;
        }
        f = n[o].e.r - n[o].s.r + 1, c = n[o].e.c - n[o].s.c + 1;
        break;
      }
    if (!(f < 0)) {
      var l = Ee({ r, c: s }), h = a.dense ? (e[r] || [])[s] : e[l], u = h && h.v != null && (h.h || Gs(h.w || (jt(h), h.w) || "")) || "", x = {};
      f > 1 && (x.rowspan = f), c > 1 && (x.colspan = c), a.editable ? u = '<span contenteditable="true">' + u + "</span>" : h && (x["data-t"] = h && h.t || "z", h.v != null && (x["data-v"] = h.v), h.z != null && (x["data-z"] = h.z), h.l && (h.l.Target || "#").charAt(0) != "#" && (u = '<a href="' + h.l.Target + '">' + u + "</a>")), x.id = (a.id || "sjs") + "-" + l, i.push(oe("td", u, x));
    }
  }
  var p = "<tr>";
  return p + i.join("") + "</tr>";
}
var y_ = '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>', E_ = "</body></html>";
function S_(e, t) {
  var r = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!r || r.length == 0) throw new Error("Invalid HTML: could not find <table>");
  if (r.length == 1) return ua(Mf(r[0], t), t);
  var a = _0();
  return r.forEach(function(n, i) {
    y0(a, Mf(n, t), "Sheet" + (i + 1));
  }), a;
}
function T_(e, t, r) {
  var a = [];
  return a.join("") + "<table" + (r && r.id ? ' id="' + r.id + '"' : "") + ">";
}
function hl(e, t) {
  var r = t || {}, a = r.header != null ? r.header : y_, n = r.footer != null ? r.footer : E_, i = [a], s = Xr(e["!ref"]);
  r.dense = Array.isArray(e), i.push(T_(e, s, r));
  for (var f = s.s.r; f <= s.e.r; ++f) i.push(__(e, s, f, r));
  return i.push("</table>" + n), i.join("");
}
function ul(e, t, r) {
  var a = r || {}, n = 0, i = 0;
  if (a.origin != null)
    if (typeof a.origin == "number") n = a.origin;
    else {
      var s = typeof a.origin == "string" ? ar(a.origin) : a.origin;
      n = s.r, i = s.c;
    }
  var f = t.getElementsByTagName("tr"), c = Math.min(a.sheetRows || 1e7, f.length), o = { s: { r: 0, c: 0 }, e: { r: n, c: i } };
  if (e["!ref"]) {
    var l = Xr(e["!ref"]);
    o.s.r = Math.min(o.s.r, l.s.r), o.s.c = Math.min(o.s.c, l.s.c), o.e.r = Math.max(o.e.r, l.e.r), o.e.c = Math.max(o.e.c, l.e.c), n == -1 && (o.e.r = n = l.e.r + 1);
  }
  var h = [], u = 0, x = e["!rows"] || (e["!rows"] = []), p = 0, d = 0, g = 0, w = 0, E = 0, v = 0;
  for (e["!cols"] || (e["!cols"] = []); p < f.length && d < c; ++p) {
    var N = f[p];
    if (Uf(N)) {
      if (a.display) continue;
      x[d] = { hidden: !0 };
    }
    var S = N.children;
    for (g = w = 0; g < S.length; ++g) {
      var I = S[g];
      if (!(a.display && Uf(I))) {
        var k = I.hasAttribute("data-v") ? I.getAttribute("data-v") : I.hasAttribute("v") ? I.getAttribute("v") : Bc(I.innerHTML), U = I.getAttribute("data-z") || I.getAttribute("z");
        for (u = 0; u < h.length; ++u) {
          var C = h[u];
          C.s.c == w + i && C.s.r < d + n && d + n <= C.e.r && (w = C.e.c + 1 - i, u = -1);
        }
        v = +I.getAttribute("colspan") || 1, ((E = +I.getAttribute("rowspan") || 1) > 1 || v > 1) && h.push({ s: { r: d + n, c: w + i }, e: { r: d + n + (E || 1) - 1, c: w + i + (v || 1) - 1 } });
        var D = { t: "s", v: k }, M = I.getAttribute("data-t") || I.getAttribute("t") || "";
        k != null && (k.length == 0 ? D.t = M || "z" : a.raw || k.trim().length == 0 || M == "s" || (k === "TRUE" ? D = { t: "b", v: !0 } : k === "FALSE" ? D = { t: "b", v: !1 } : isNaN(St(k)) ? isNaN(Za(k).getDate()) || (D = { t: "d", v: Je(k) }, a.cellDates || (D = { t: "n", v: wr(D.v) }), D.z = a.dateNF || ye[14]) : D = { t: "n", v: St(k) })), D.z === void 0 && U != null && (D.z = U);
        var B = "", Y = I.getElementsByTagName("A");
        if (Y && Y.length) for (var he = 0; he < Y.length && !(Y[he].hasAttribute("href") && (B = Y[he].getAttribute("href"), B.charAt(0) != "#")); ++he) ;
        B && B.charAt(0) != "#" && (D.l = { Target: B }), a.dense ? (e[d + n] || (e[d + n] = []), e[d + n][w + i] = D) : e[Ee({ c: w + i, r: d + n })] = D, o.e.c < w + i && (o.e.c = w + i), w += v;
      }
    }
    ++d;
  }
  return h.length && (e["!merges"] = (e["!merges"] || []).concat(h)), o.e.r = Math.max(o.e.r, d - 1 + n), e["!ref"] = Fe(o), d >= c && (e["!fullref"] = Fe((o.e.r = f.length - p + d - 1 + n, o))), e;
}
function xl(e, t) {
  var r = t || {}, a = r.dense ? [] : {};
  return ul(a, e, t);
}
function k_(e, t) {
  return ua(xl(e, t), t);
}
function Uf(e) {
  var t = "", r = A_(e);
  return r && (t = r(e).getPropertyValue("display")), t || (t = e.style && e.style.display), t === "none";
}
function A_(e) {
  return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function F_(e) {
  var t = e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(a, n) {
    return Array(parseInt(n, 10) + 1).join(" ");
  }).replace(/<text:tab[^>]*\/>/g, "	").replace(/<text:line-break\/>/g, `
`), r = Me(t.replace(/<[^>]*>/g, ""));
  return [r];
}
var Wf = {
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
function dl(e, t) {
  var r = t || {}, a = js(e), n = [], i, s, f = { name: "" }, c = "", o = 0, l, h, u = {}, x = [], p = r.dense ? [] : {}, d, g, w = { value: "" }, E = "", v = 0, N = [], S = -1, I = -1, k = { s: { r: 1e6, c: 1e7 }, e: { r: 0, c: 0 } }, U = 0, C = {}, D = [], M = {}, B = 0, Y = 0, he = [], W = 1, ee = 1, ae = [], Re = { Names: [] }, H = {}, _e = ["", ""], ke = [], O = {}, P = "", R = 0, L = !1, Q = !1, fe = 0;
  for (Un.lastIndex = 0, a = a.replace(/<!--([\s\S]*?)-->/mg, "").replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, ""); d = Un.exec(a); ) switch (d[3] = d[3].replace(/_.*$/, "")) {
    case "table":
    case "工作表":
      d[1] === "/" ? (k.e.c >= k.s.c && k.e.r >= k.s.r ? p["!ref"] = Fe(k) : p["!ref"] = "A1:A1", r.sheetRows > 0 && r.sheetRows <= k.e.r && (p["!fullref"] = p["!ref"], k.e.r = r.sheetRows - 1, p["!ref"] = Fe(k)), D.length && (p["!merges"] = D), he.length && (p["!rows"] = he), l.name = l.名称 || l.name, typeof JSON < "u" && JSON.stringify(l), x.push(l.name), u[l.name] = p, Q = !1) : d[0].charAt(d[0].length - 2) !== "/" && (l = Te(d[0], !1), S = I = -1, k.s.r = k.s.c = 1e7, k.e.r = k.e.c = 0, p = r.dense ? [] : {}, D = [], he = [], Q = !0);
      break;
    case "table-row-group":
      d[1] === "/" ? --U : ++U;
      break;
    case "table-row":
    case "行":
      if (d[1] === "/") {
        S += W, W = 1;
        break;
      }
      if (h = Te(d[0], !1), h.行号 ? S = h.行号 - 1 : S == -1 && (S = 0), W = +h["number-rows-repeated"] || 1, W < 10) for (fe = 0; fe < W; ++fe) U > 0 && (he[S + fe] = { level: U });
      I = -1;
      break;
    case "covered-table-cell":
      d[1] !== "/" && ++I, r.sheetStubs && (r.dense ? (p[S] || (p[S] = []), p[S][I] = { t: "z" }) : p[Ee({ r: S, c: I })] = { t: "z" }), E = "", N = [];
      break;
    case "table-cell":
    case "数据":
      if (d[0].charAt(d[0].length - 2) === "/")
        ++I, w = Te(d[0], !1), ee = parseInt(w["number-columns-repeated"] || "1", 10), g = {
          t: "z",
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, w.formula && r.cellFormula != !1 && (g.f = Rf(Me(w.formula))), (w.数据类型 || w["value-type"]) == "string" && (g.t = "s", g.v = Me(w["string-value"] || ""), r.dense ? (p[S] || (p[S] = []), p[S][I] = g) : p[Ee({ r: S, c: I })] = g), I += ee - 1;
      else if (d[1] !== "/") {
        ++I, E = "", v = 0, N = [], ee = 1;
        var ce = W ? S + W - 1 : S;
        if (I > k.e.c && (k.e.c = I), I < k.s.c && (k.s.c = I), S < k.s.r && (k.s.r = S), ce > k.e.r && (k.e.r = ce), w = Te(d[0], !1), ke = [], O = {}, g = {
          t: w.数据类型 || w["value-type"],
          v: null
          /*:: , z:null, w:"",c:[]*/
        }, r.cellFormula)
          if (w.formula && (w.formula = Me(w.formula)), w["number-matrix-columns-spanned"] && w["number-matrix-rows-spanned"] && (B = parseInt(w["number-matrix-rows-spanned"], 10) || 0, Y = parseInt(w["number-matrix-columns-spanned"], 10) || 0, M = { s: { r: S, c: I }, e: { r: S + B - 1, c: I + Y - 1 } }, g.F = Fe(M), ae.push([M, g.F])), w.formula) g.f = Rf(w.formula);
          else for (fe = 0; fe < ae.length; ++fe)
            S >= ae[fe][0].s.r && S <= ae[fe][0].e.r && I >= ae[fe][0].s.c && I <= ae[fe][0].e.c && (g.F = ae[fe][1]);
        switch ((w["number-columns-spanned"] || w["number-rows-spanned"]) && (B = parseInt(w["number-rows-spanned"], 10) || 0, Y = parseInt(w["number-columns-spanned"], 10) || 0, M = { s: { r: S, c: I }, e: { r: S + B - 1, c: I + Y - 1 } }, D.push(M)), w["number-columns-repeated"] && (ee = parseInt(w["number-columns-repeated"], 10)), g.t) {
          case "boolean":
            g.t = "b", g.v = Ke(w["boolean-value"]);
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
            g.t = "d", g.v = Je(w["date-value"]), r.cellDates || (g.t = "n", g.v = wr(g.v)), g.z = "m/d/yy";
            break;
          case "time":
            g.t = "n", g.v = eu(w["time-value"]) / 86400, r.cellDates && (g.t = "d", g.v = Vi(g.v)), g.z = "HH:MM:SS";
            break;
          case "number":
            g.t = "n", g.v = parseFloat(w.数据数值);
            break;
          default:
            if (g.t === "string" || g.t === "text" || !g.t)
              g.t = "s", w["string-value"] != null && (E = Me(w["string-value"]), N = []);
            else throw new Error("Unsupported value type " + g.t);
        }
      } else {
        if (L = !1, g.t === "s" && (g.v = E || "", N.length && (g.R = N), L = v == 0), H.Target && (g.l = H), ke.length > 0 && (g.c = ke, ke = []), E && r.cellText !== !1 && (g.w = E), L && (g.t = "z", delete g.v), (!L || r.sheetStubs) && !(r.sheetRows && r.sheetRows <= S))
          for (var ie = 0; ie < W; ++ie) {
            if (ee = parseInt(w["number-columns-repeated"] || "1", 10), r.dense)
              for (p[S + ie] || (p[S + ie] = []), p[S + ie][I] = ie == 0 ? g : qe(g); --ee > 0; ) p[S + ie][I + ee] = qe(g);
            else
              for (p[Ee({ r: S + ie, c: I })] = g; --ee > 0; ) p[Ee({ r: S + ie, c: I + ee })] = qe(g);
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
      if (d[1] === "/") {
        if ((i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
      } else d[0].charAt(d[0].length - 2) !== "/" && n.push([d[3], !0]);
      break;
    case "annotation":
      if (d[1] === "/") {
        if ((i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
        O.t = E, N.length && (O.R = N), O.a = P, ke.push(O);
      } else d[0].charAt(d[0].length - 2) !== "/" && n.push([d[3], !1]);
      P = "", R = 0, E = "", v = 0, N = [];
      break;
    case "creator":
      d[1] === "/" ? P = a.slice(R, d.index) : R = d.index + d[0].length;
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
      if (d[1] === "/") {
        if (C[f.name] = c, (i = n.pop())[0] !== d[3]) throw "Bad state: " + i;
      } else d[0].charAt(d[0].length - 2) !== "/" && (c = "", f = Te(d[0], !1), n.push([d[3], !0]));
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
          s = Te(d[0], !1), c += Wf[d[3]][s.style === "long" ? 1 : 0];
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
          s = Te(d[0], !1), c += Wf[d[3]][s.style === "long" ? 1 : 0];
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
          c += a.slice(o, d.index);
          break;
      }
      else o = d.index + d[0].length;
      break;
    case "named-range":
      s = Te(d[0], !1), _e = cs(s["cell-range-address"]);
      var te = { Name: s.name, Ref: _e[0] + "!" + _e[1] };
      Q && (te.Sheet = x.length), Re.Names.push(te);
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
        var Ce = F_(a.slice(v, d.index));
        E = (E.length > 0 ? E + `
` : "") + Ce[0];
      } else
        Te(d[0], !1), v = d.index + d[0].length;
      break;
    case "s":
      break;
    case "database-range":
      if (d[1] === "/") break;
      try {
        _e = cs(Te(d[0])["target-range-address"]), u[_e[0]]["!autofilter"] = { ref: _e[1] };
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
        if (H = Te(d[0], !1), !H.href) break;
        H.Target = Me(H.href), delete H.href, H.Target.charAt(0) == "#" && H.Target.indexOf(".") > -1 ? (_e = cs(H.Target.slice(1)), H.Target = "#" + _e[0] + "!" + _e[1]) : H.Target.match(/^\.\.[\\\/]/) && (H.Target = H.Target.slice(3));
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
          if (r.WTF) throw new Error(d);
      }
  }
  var b = {
    Sheets: u,
    SheetNames: x,
    Workbook: Re
  };
  return r.bookSheets && delete /*::(*/
  b.Sheets, b;
}
function Hf(e, t) {
  t = t || {}, ht(e, "META-INF/manifest.xml") && e1(dr(e, "META-INF/manifest.xml"), t);
  var r = et(e, "content.xml");
  if (!r) throw new Error("Missing content.xml in ODS / UOF file");
  var a = dl(Ge(r), t);
  return ht(e, "meta.xml") && (a.Props = ao(dr(e, "meta.xml"))), a;
}
function Vf(e, t) {
  return dl(e, t);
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
  ].join(""), t = "<office:document-styles " + Mn({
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
    return ur + t;
  };
}(), $f = /* @__PURE__ */ function() {
  var e = function(i) {
    return ze(i).replace(/  +/g, function(s) {
      return '<text:s text:c="' + s.length + '"/>';
    }).replace(/\t/g, "<text:tab/>").replace(/\n/g, "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
  }, t = `          <table:table-cell />
`, r = `          <table:covered-table-cell/>
`, a = function(i, s, f) {
    var c = [];
    c.push('      <table:table table:name="' + ze(s.SheetNames[f]) + `" table:style-name="ta1">
`);
    var o = 0, l = 0, h = Xr(i["!ref"] || "A1"), u = i["!merges"] || [], x = 0, p = Array.isArray(i);
    if (i["!cols"])
      for (l = 0; l <= h.e.c; ++l) c.push("        <table:table-column" + (i["!cols"][l] ? ' table:style-name="co' + i["!cols"][l].ods + '"' : "") + `></table:table-column>
`);
    var d = "", g = i["!rows"] || [];
    for (o = 0; o < h.s.r; ++o)
      d = g[o] ? ' table:style-name="ro' + g[o].ods + '"' : "", c.push("        <table:table-row" + d + `></table:table-row>
`);
    for (; o <= h.e.r; ++o) {
      for (d = g[o] ? ' table:style-name="ro' + g[o].ods + '"' : "", c.push("        <table:table-row" + d + `>
`), l = 0; l < h.s.c; ++l) c.push(t);
      for (; l <= h.e.c; ++l) {
        var w = !1, E = {}, v = "";
        for (x = 0; x != u.length; ++x)
          if (!(u[x].s.c > l) && !(u[x].s.r > o) && !(u[x].e.c < l) && !(u[x].e.r < o)) {
            (u[x].s.c != l || u[x].s.r != o) && (w = !0), E["table:number-columns-spanned"] = u[x].e.c - u[x].s.c + 1, E["table:number-rows-spanned"] = u[x].e.r - u[x].s.r + 1;
            break;
          }
        if (w) {
          c.push(r);
          continue;
        }
        var N = Ee({ r: o, c: l }), S = p ? (i[o] || [])[l] : i[N];
        if (S && S.f && (E["table:formula"] = ze(Ym(S.f)), S.F && S.F.slice(0, N.length) == N)) {
          var I = Xr(S.F);
          E["table:number-matrix-columns-spanned"] = I.e.c - I.s.c + 1, E["table:number-matrix-rows-spanned"] = I.e.r - I.s.r + 1;
        }
        if (!S) {
          c.push(t);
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
            v = S.w || Je(S.v).toISOString(), E["office:value-type"] = "date", E["office:date-value"] = Je(S.v).toISOString(), E["table:style-name"] = "ce1";
            break;
          default:
            c.push(t);
            continue;
        }
        var k = e(v);
        if (S.l && S.l.Target) {
          var U = S.l.Target;
          U = U.charAt(0) == "#" ? "#" + Km(U.slice(1)) : U, U.charAt(0) != "#" && !U.match(/^\w+:/) && (U = "../" + U), k = oe("text:a", k, { "xlink:href": U.replace(/&/g, "&amp;") });
        }
        c.push("          " + oe("table:table-cell", oe("text:p", k, {}), E) + `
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
    var f = 0;
    s.SheetNames.map(function(o) {
      return s.Sheets[o];
    }).forEach(function(o) {
      if (o && o["!cols"]) {
        for (var l = 0; l < o["!cols"].length; ++l) if (o["!cols"][l]) {
          var h = o["!cols"][l];
          if (h.width == null && h.wpx == null && h.wch == null) continue;
          sa(h), h.ods = f;
          var u = o["!cols"][l].wpx + "px";
          i.push('  <style:style style:name="co' + f + `" style:family="table-column">
`), i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="' + u + `"/>
`), i.push(`  </style:style>
`), ++f;
        }
      }
    });
    var c = 0;
    s.SheetNames.map(function(o) {
      return s.Sheets[o];
    }).forEach(function(o) {
      if (o && o["!rows"]) {
        for (var l = 0; l < o["!rows"].length; ++l) if (o["!rows"][l]) {
          o["!rows"][l].ods = c;
          var h = o["!rows"][l].hpx + "px";
          i.push('  <style:style style:name="ro' + c + `" style:family="table-row">
`), i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="' + h + `"/>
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
  return function(s, f) {
    var c = [ur], o = Mn({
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
    }), l = Mn({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
    });
    f.bookType == "fods" ? (c.push("<office:document" + o + l + `>
`), c.push(to().replace(/office:document-meta/g, "office:meta"))) : c.push("<office:document-content" + o + `>
`), n(c, s), c.push(`  <office:body>
`), c.push(`    <office:spreadsheet>
`);
    for (var h = 0; h != s.SheetNames.length; ++h) c.push(a(s.Sheets[s.SheetNames[h]], s, h));
    return c.push(`    </office:spreadsheet>
`), c.push(`  </office:body>
`), f.bookType == "fods" ? c.push("</office:document>") : c.push("</office:document-content>"), c.join("");
  };
}();
function pl(e, t) {
  if (t.bookType == "fods") return $f(e, t);
  var r = Vs(), a = "", n = [], i = [];
  return a = "mimetype", be(r, a, "application/vnd.oasis.opendocument.spreadsheet"), a = "content.xml", be(r, a, $f(e, t)), n.push([a, "text/xml"]), i.push([a, "ContentFile"]), a = "styles.xml", be(r, a, b_()), n.push([a, "text/xml"]), i.push([a, "StylesFile"]), a = "meta.xml", be(r, a, ur + to(
    /*::wb, opts*/
  )), n.push([a, "text/xml"]), i.push([a, "MetadataFile"]), a = "manifest.rdf", be(r, a, a1(
    i
    /*, opts*/
  )), n.push([a, "application/rdf+xml"]), a = "META-INF/manifest.xml", be(r, a, r1(
    n
    /*, opts*/
  )), r;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function Ca(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Is(e) {
  return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : Ge(ha(e));
}
function C_(e) {
  return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : Qr(It(e));
}
function O_(e, t) {
  e:
    for (var r = 0; r <= e.length - t.length; ++r) {
      for (var a = 0; a < t.length; ++a)
        if (e[r + a] != t[a])
          continue e;
      return !0;
    }
  return !1;
}
function ca(e) {
  var t = e.reduce(function(n, i) {
    return n + i.length;
  }, 0), r = new Uint8Array(t), a = 0;
  return e.forEach(function(n) {
    r.set(n, a), a += n.length;
  }), r;
}
function zf(e) {
  return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function I_(e, t) {
  for (var r = (e[t + 15] & 127) << 7 | e[t + 14] >> 1, a = e[t + 14] & 1, n = t + 13; n >= t; --n)
    a = a * 256 + e[n];
  return (e[t + 15] & 128 ? -a : a) * Math.pow(10, r - 6176);
}
function N_(e, t, r) {
  var a = Math.floor(r == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(r))) + 6176 - 20, n = r / Math.pow(10, a - 6176);
  e[t + 15] |= a >> 7, e[t + 14] |= (a & 127) << 1;
  for (var i = 0; n >= 1; ++i, n /= 256)
    e[t + i] = n & 255;
  e[t + 15] |= r >= 0 ? 0 : 128;
}
function jn(e, t) {
  var r = t ? t[0] : 0, a = e[r] & 127;
  e:
    if (e[r++] >= 128 && (a |= (e[r] & 127) << 7, e[r++] < 128 || (a |= (e[r] & 127) << 14, e[r++] < 128) || (a |= (e[r] & 127) << 21, e[r++] < 128) || (a += (e[r] & 127) * Math.pow(2, 28), ++r, e[r++] < 128) || (a += (e[r] & 127) * Math.pow(2, 35), ++r, e[r++] < 128) || (a += (e[r] & 127) * Math.pow(2, 42), ++r, e[r++] < 128)))
      break e;
  return t && (t[0] = r), a;
}
function Ve(e) {
  var t = new Uint8Array(7);
  t[0] = e & 127;
  var r = 1;
  e:
    if (e > 127) {
      if (t[r - 1] |= 128, t[r] = e >> 7 & 127, ++r, e <= 16383 || (t[r - 1] |= 128, t[r] = e >> 14 & 127, ++r, e <= 2097151) || (t[r - 1] |= 128, t[r] = e >> 21 & 127, ++r, e <= 268435455) || (t[r - 1] |= 128, t[r] = e / 256 >>> 21 & 127, ++r, e <= 34359738367) || (t[r - 1] |= 128, t[r] = e / 65536 >>> 21 & 127, ++r, e <= 4398046511103))
        break e;
      t[r - 1] |= 128, t[r] = e / 16777216 >>> 21 & 127, ++r;
    }
  return t.slice(0, r);
}
function ir(e) {
  var t = 0, r = e[t] & 127;
  e:
    if (e[t++] >= 128) {
      if (r |= (e[t] & 127) << 7, e[t++] < 128 || (r |= (e[t] & 127) << 14, e[t++] < 128) || (r |= (e[t] & 127) << 21, e[t++] < 128))
        break e;
      r |= (e[t] & 127) << 28;
    }
  return r;
}
function He(e) {
  for (var t = [], r = [0]; r[0] < e.length; ) {
    var a = r[0], n = jn(e, r), i = n & 7;
    n = Math.floor(n / 8);
    var s = 0, f;
    if (n == 0)
      break;
    switch (i) {
      case 0:
        {
          for (var c = r[0]; e[r[0]++] >= 128; )
            ;
          f = e.slice(c, r[0]);
        }
        break;
      case 5:
        s = 4, f = e.slice(r[0], r[0] + s), r[0] += s;
        break;
      case 1:
        s = 8, f = e.slice(r[0], r[0] + s), r[0] += s;
        break;
      case 2:
        s = jn(e, r), f = e.slice(r[0], r[0] + s), r[0] += s;
        break;
      case 3:
      case 4:
      default:
        throw new Error("PB Type ".concat(i, " for Field ").concat(n, " at offset ").concat(a));
    }
    var o = { data: f, type: i };
    t[n] == null ? t[n] = [o] : t[n].push(o);
  }
  return t;
}
function Tr(e) {
  var t = [];
  return e.forEach(function(r, a) {
    r.forEach(function(n) {
      n.data && (t.push(Ve(a * 8 + n.type)), n.type == 2 && t.push(Ve(n.data.length)), t.push(n.data));
    });
  }), ca(t);
}
function p0(e, t) {
  return (e == null ? void 0 : e.map(function(r) {
    return t(r.data);
  })) || [];
}
function ct(e) {
  for (var t, r = [], a = [0]; a[0] < e.length; ) {
    var n = jn(e, a), i = He(e.slice(a[0], a[0] + n));
    a[0] += n;
    var s = {
      id: ir(i[1][0].data),
      messages: []
    };
    i[2].forEach(function(f) {
      var c = He(f.data), o = ir(c[3][0].data);
      s.messages.push({
        meta: c,
        data: e.slice(a[0], a[0] + o)
      }), a[0] += o;
    }), (t = i[3]) != null && t[0] && (s.merge = ir(i[3][0].data) >>> 0 > 0), r.push(s);
  }
  return r;
}
function Ma(e) {
  var t = [];
  return e.forEach(function(r) {
    var a = [];
    a[1] = [{ data: Ve(r.id), type: 0 }], a[2] = [], r.merge != null && (a[3] = [{ data: Ve(+!!r.merge), type: 0 }]);
    var n = [];
    r.messages.forEach(function(s) {
      n.push(s.data), s.meta[3] = [{ type: 0, data: Ve(s.data.length) }], a[2].push({ data: Tr(s.meta), type: 2 });
    });
    var i = Tr(a);
    t.push(Ve(i.length)), t.push(i), n.forEach(function(s) {
      return t.push(s);
    });
  }), ca(t);
}
function B_(e, t) {
  if (e != 0)
    throw new Error("Unexpected Snappy chunk type ".concat(e));
  for (var r = [0], a = jn(t, r), n = []; r[0] < t.length; ) {
    var i = t[r[0]] & 3;
    if (i == 0) {
      var s = t[r[0]++] >> 2;
      if (s < 60)
        ++s;
      else {
        var f = s - 59;
        s = t[r[0]], f > 1 && (s |= t[r[0] + 1] << 8), f > 2 && (s |= t[r[0] + 2] << 16), f > 3 && (s |= t[r[0] + 3] << 24), s >>>= 0, s++, r[0] += f;
      }
      n.push(t.slice(r[0], r[0] + s)), r[0] += s;
      continue;
    } else {
      var c = 0, o = 0;
      if (i == 1 ? (o = (t[r[0]] >> 2 & 7) + 4, c = (t[r[0]++] & 224) << 3, c |= t[r[0]++]) : (o = (t[r[0]++] >> 2) + 1, i == 2 ? (c = t[r[0]] | t[r[0] + 1] << 8, r[0] += 2) : (c = (t[r[0]] | t[r[0] + 1] << 8 | t[r[0] + 2] << 16 | t[r[0] + 3] << 24) >>> 0, r[0] += 4)), n = [ca(n)], c == 0)
        throw new Error("Invalid offset 0");
      if (c > n[0].length)
        throw new Error("Invalid offset beyond length");
      if (o >= c)
        for (n.push(n[0].slice(-c)), o -= c; o >= n[n.length - 1].length; )
          n.push(n[n.length - 1]), o -= n[n.length - 1].length;
      n.push(n[0].slice(-c, -c + o));
    }
  }
  var l = ca(n);
  if (l.length != a)
    throw new Error("Unexpected length: ".concat(l.length, " != ").concat(a));
  return l;
}
function ot(e) {
  for (var t = [], r = 0; r < e.length; ) {
    var a = e[r++], n = e[r] | e[r + 1] << 8 | e[r + 2] << 16;
    r += 3, t.push(B_(a, e.slice(r, r + n))), r += n;
  }
  if (r !== e.length)
    throw new Error("data is not a valid framed stream!");
  return ca(t);
}
function Ua(e) {
  for (var t = [], r = 0; r < e.length; ) {
    var a = Math.min(e.length - r, 268435455), n = new Uint8Array(4);
    t.push(n);
    var i = Ve(a), s = i.length;
    t.push(i), a <= 60 ? (s++, t.push(new Uint8Array([a - 1 << 2]))) : a <= 256 ? (s += 2, t.push(new Uint8Array([240, a - 1 & 255]))) : a <= 65536 ? (s += 3, t.push(new Uint8Array([244, a - 1 & 255, a - 1 >> 8 & 255]))) : a <= 16777216 ? (s += 4, t.push(new Uint8Array([248, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255]))) : a <= 4294967296 && (s += 5, t.push(new Uint8Array([252, a - 1 & 255, a - 1 >> 8 & 255, a - 1 >> 16 & 255, a - 1 >>> 24 & 255]))), t.push(e.slice(r, r + a)), s += a, n[0] = 0, n[1] = s & 255, n[2] = s >> 8 & 255, n[3] = s >> 16 & 255, r += a;
  }
  return ca(t);
}
function D_(e, t, r, a) {
  var n = Ca(e), i = n.getUint32(4, !0), s = (a > 1 ? 12 : 8) + zf(i & (a > 1 ? 3470 : 398)) * 4, f = -1, c = -1, o = NaN, l = new Date(2001, 0, 1);
  i & 512 && (f = n.getUint32(s, !0), s += 4), s += zf(i & (a > 1 ? 12288 : 4096)) * 4, i & 16 && (c = n.getUint32(s, !0), s += 4), i & 32 && (o = n.getFloat64(s, !0), s += 8), i & 64 && (l.setTime(l.getTime() + n.getFloat64(s, !0) * 1e3), s += 8);
  var h;
  switch (e[2]) {
    case 0:
      break;
    case 2:
      h = { t: "n", v: o };
      break;
    case 3:
      h = { t: "s", v: t[c] };
      break;
    case 5:
      h = { t: "d", v: l };
      break;
    case 6:
      h = { t: "b", v: o > 0 };
      break;
    case 7:
      h = { t: "n", v: o / 86400 };
      break;
    case 8:
      h = { t: "e", v: 0 };
      break;
    case 9:
      if (f > -1)
        h = { t: "s", v: r[f] };
      else if (c > -1)
        h = { t: "s", v: t[c] };
      else if (!isNaN(o))
        h = { t: "n", v: o };
      else
        throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e.slice(0, 4)));
  }
  return h;
}
function R_(e, t, r) {
  var a = Ca(e), n = a.getUint32(8, !0), i = 12, s = -1, f = -1, c = NaN, o = NaN, l = new Date(2001, 0, 1);
  n & 1 && (c = I_(e, i), i += 16), n & 2 && (o = a.getFloat64(i, !0), i += 8), n & 4 && (l.setTime(l.getTime() + a.getFloat64(i, !0) * 1e3), i += 8), n & 8 && (f = a.getUint32(i, !0), i += 4), n & 16 && (s = a.getUint32(i, !0), i += 4);
  var h;
  switch (e[1]) {
    case 0:
      break;
    case 2:
      h = { t: "n", v: c };
      break;
    case 3:
      h = { t: "s", v: t[f] };
      break;
    case 5:
      h = { t: "d", v: l };
      break;
    case 6:
      h = { t: "b", v: o > 0 };
      break;
    case 7:
      h = { t: "n", v: o / 86400 };
      break;
    case 8:
      h = { t: "e", v: 0 };
      break;
    case 9:
      if (s > -1)
        h = { t: "s", v: r[s] };
      else
        throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
      break;
    case 10:
      h = { t: "n", v: c };
      break;
    default:
      throw new Error("Unsupported cell type ".concat(e[1], " : ").concat(n & 31, " : ").concat(e.slice(0, 4)));
  }
  return h;
}
function ls(e, t) {
  var r = new Uint8Array(32), a = Ca(r), n = 12, i = 0;
  switch (r[0] = 5, e.t) {
    case "n":
      r[1] = 2, N_(r, n, e.v), i |= 1, n += 16;
      break;
    case "b":
      r[1] = 6, a.setFloat64(n, e.v ? 1 : 0, !0), i |= 2, n += 8;
      break;
    case "s":
      if (t.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      r[1] = 3, a.setUint32(n, t.indexOf(e.v), !0), i |= 8, n += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return a.setUint32(8, i, !0), r.slice(0, n);
}
function hs(e, t) {
  var r = new Uint8Array(32), a = Ca(r), n = 12, i = 0;
  switch (r[0] = 3, e.t) {
    case "n":
      r[2] = 2, a.setFloat64(n, e.v, !0), i |= 32, n += 8;
      break;
    case "b":
      r[2] = 6, a.setFloat64(n, e.v ? 1 : 0, !0), i |= 32, n += 8;
      break;
    case "s":
      if (t.indexOf(e.v) == -1)
        throw new Error("Value ".concat(e.v, " missing from SST!"));
      r[2] = 3, a.setUint32(n, t.indexOf(e.v), !0), i |= 16, n += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  return a.setUint32(4, i, !0), r.slice(0, n);
}
function L_(e, t, r) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return D_(e, t, r, e[0]);
    case 5:
      return R_(e, t, r);
    default:
      throw new Error("Unsupported payload version ".concat(e[0]));
  }
}
function Or(e) {
  var t = He(e);
  return jn(t[1][0].data);
}
function Gf(e, t) {
  var r = He(t.data), a = ir(r[1][0].data), n = r[3], i = [];
  return (n || []).forEach(function(s) {
    var f = He(s.data), c = ir(f[1][0].data) >>> 0;
    switch (a) {
      case 1:
        i[c] = Is(f[3][0].data);
        break;
      case 8:
        {
          var o = e[Or(f[9][0].data)][0], l = He(o.data), h = e[Or(l[1][0].data)][0], u = ir(h.meta[1][0].data);
          if (u != 2001)
            throw new Error("2000 unexpected reference to ".concat(u));
          var x = He(h.data);
          i[c] = x[3].map(function(p) {
            return Is(p.data);
          }).join("");
        }
        break;
    }
  }), i;
}
function P_(e, t) {
  var r, a, n, i, s, f, c, o, l, h, u, x, p, d, g = He(e), w = ir(g[1][0].data) >>> 0, E = ir(g[2][0].data) >>> 0, v = ((a = (r = g[8]) == null ? void 0 : r[0]) == null ? void 0 : a.data) && ir(g[8][0].data) > 0 || !1, N, S;
  if ((i = (n = g[7]) == null ? void 0 : n[0]) != null && i.data && t != 0)
    N = (f = (s = g[7]) == null ? void 0 : s[0]) == null ? void 0 : f.data, S = (o = (c = g[6]) == null ? void 0 : c[0]) == null ? void 0 : o.data;
  else if ((h = (l = g[4]) == null ? void 0 : l[0]) != null && h.data && t != 1)
    N = (x = (u = g[4]) == null ? void 0 : u[0]) == null ? void 0 : x.data, S = (d = (p = g[3]) == null ? void 0 : p[0]) == null ? void 0 : d.data;
  else
    throw "NUMBERS Tile missing ".concat(t, " cell storage");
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
function M_(e, t) {
  var r, a = He(t.data), n = (r = a == null ? void 0 : a[7]) != null && r[0] ? ir(a[7][0].data) >>> 0 > 0 ? 1 : 0 : -1, i = p0(a[5], function(s) {
    return P_(s, n);
  });
  return {
    nrows: ir(a[4][0].data) >>> 0,
    data: i.reduce(function(s, f) {
      return s[f.R] || (s[f.R] = []), f.cells.forEach(function(c, o) {
        if (s[f.R][o])
          throw new Error("Duplicate cell r=".concat(f.R, " c=").concat(o));
        s[f.R][o] = c;
      }), s;
    }, [])
  };
}
function U_(e, t, r) {
  var a, n = He(t.data), i = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } };
  if (i.e.r = (ir(n[6][0].data) >>> 0) - 1, i.e.r < 0)
    throw new Error("Invalid row varint ".concat(n[6][0].data));
  if (i.e.c = (ir(n[7][0].data) >>> 0) - 1, i.e.c < 0)
    throw new Error("Invalid col varint ".concat(n[7][0].data));
  r["!ref"] = Fe(i);
  var s = He(n[4][0].data), f = Gf(e, e[Or(s[4][0].data)][0]), c = (a = s[17]) != null && a[0] ? Gf(e, e[Or(s[17][0].data)][0]) : [], o = He(s[3][0].data), l = 0;
  o[1].forEach(function(h) {
    var u = He(h.data), x = e[Or(u[2][0].data)][0], p = ir(x.meta[1][0].data);
    if (p != 6002)
      throw new Error("6001 unexpected reference to ".concat(p));
    var d = M_(e, x);
    d.data.forEach(function(g, w) {
      g.forEach(function(E, v) {
        var N = Ee({ r: l + w, c: v }), S = L_(E, f, c);
        S && (r[N] = S);
      });
    }), l += d.nrows;
  });
}
function W_(e, t) {
  var r = He(t.data), a = { "!ref": "A1" }, n = e[Or(r[2][0].data)], i = ir(n[0].meta[1][0].data);
  if (i != 6001)
    throw new Error("6000 unexpected reference to ".concat(i));
  return U_(e, n[0], a), a;
}
function H_(e, t) {
  var r, a = He(t.data), n = {
    name: (r = a[1]) != null && r[0] ? Is(a[1][0].data) : "",
    sheets: []
  }, i = p0(a[2], Or);
  return i.forEach(function(s) {
    e[s].forEach(function(f) {
      var c = ir(f.meta[1][0].data);
      c == 6e3 && n.sheets.push(W_(e, f));
    });
  }), n;
}
function V_(e, t) {
  var r = _0(), a = He(t.data), n = p0(a[1], Or);
  if (n.forEach(function(i) {
    e[i].forEach(function(s) {
      var f = ir(s.meta[1][0].data);
      if (f == 2) {
        var c = H_(e, s);
        c.sheets.forEach(function(o, l) {
          y0(r, o, l == 0 ? c.name : c.name + "_" + l, !0);
        });
      }
    });
  }), r.SheetNames.length == 0)
    throw new Error("Empty NUMBERS file");
  return r;
}
function us(e) {
  var t, r, a, n, i = {}, s = [];
  if (e.FullPaths.forEach(function(c) {
    if (c.match(/\.iwpv2/))
      throw new Error("Unsupported password protection");
  }), e.FileIndex.forEach(function(c) {
    if (c.name.match(/\.iwa$/)) {
      var o;
      try {
        o = ot(c.content);
      } catch (h) {
        return console.log("?? " + c.content.length + " " + (h.message || h));
      }
      var l;
      try {
        l = ct(o);
      } catch (h) {
        return console.log("## " + (h.message || h));
      }
      l.forEach(function(h) {
        i[h.id] = h.messages, s.push(h.id);
      });
    }
  }), !s.length)
    throw new Error("File has no messages");
  var f = ((n = (a = (r = (t = i == null ? void 0 : i[1]) == null ? void 0 : t[0]) == null ? void 0 : r.meta) == null ? void 0 : a[1]) == null ? void 0 : n[0].data) && ir(i[1][0].meta[1][0].data) == 1 && i[1][0];
  if (f || s.forEach(function(c) {
    i[c].forEach(function(o) {
      var l = ir(o.meta[1][0].data) >>> 0;
      if (l == 1)
        if (!f)
          f = o;
        else
          throw new Error("Document has multiple roots");
    });
  }), !f)
    throw new Error("Cannot find Document root");
  return V_(i, f);
}
function $_(e, t, r) {
  var a, n, i, s;
  if (!((a = e[6]) != null && a[0]) || !((n = e[7]) != null && n[0]))
    throw "Mutation only works on post-BNC storages!";
  var f = ((s = (i = e[8]) == null ? void 0 : i[0]) == null ? void 0 : s.data) && ir(e[8][0].data) > 0 || !1;
  if (f)
    throw "Math only works with normal offsets";
  for (var c = 0, o = Ca(e[7][0].data), l = 0, h = [], u = Ca(e[4][0].data), x = 0, p = [], d = 0; d < t.length; ++d) {
    if (t[d] == null) {
      o.setUint16(d * 2, 65535, !0), u.setUint16(d * 2, 65535);
      continue;
    }
    o.setUint16(d * 2, l, !0), u.setUint16(d * 2, x, !0);
    var g, w;
    switch (typeof t[d]) {
      case "string":
        g = ls({ t: "s", v: t[d] }, r), w = hs({ t: "s", v: t[d] }, r);
        break;
      case "number":
        g = ls({ t: "n", v: t[d] }, r), w = hs({ t: "n", v: t[d] }, r);
        break;
      case "boolean":
        g = ls({ t: "b", v: t[d] }, r), w = hs({ t: "b", v: t[d] }, r);
        break;
      default:
        throw new Error("Unsupported value " + t[d]);
    }
    h.push(g), l += g.length, p.push(w), x += w.length, ++c;
  }
  for (e[2][0].data = Ve(c); d < e[7][0].data.length / 2; ++d)
    o.setUint16(d * 2, 65535, !0), u.setUint16(d * 2, 65535, !0);
  return e[6][0].data = ca(h), e[3][0].data = ca(p), c;
}
function z_(e, t) {
  if (!t || !t.numbers)
    throw new Error("Must pass a `numbers` option -- check the README");
  var r = e.Sheets[e.SheetNames[0]];
  e.SheetNames.length > 1 && console.error("The Numbers writer currently writes only the first table");
  var a = Xr(r["!ref"]);
  a.s.r = a.s.c = 0;
  var n = !1;
  a.e.c > 9 && (n = !0, a.e.c = 9), a.e.r > 49 && (n = !0, a.e.r = 49), n && console.error("The Numbers writer is currently limited to ".concat(Fe(a)));
  var i = Di(r, { range: a, header: 1 }), s = ["~Sh33tJ5~"];
  i.forEach(function(P) {
    return P.forEach(function(R) {
      typeof R == "string" && s.push(R);
    });
  });
  var f = {}, c = [], o = ve.read(t.numbers, { type: "base64" });
  o.FileIndex.map(function(P, R) {
    return [P, o.FullPaths[R]];
  }).forEach(function(P) {
    var R = P[0], L = P[1];
    if (R.type == 2 && R.name.match(/\.iwa/)) {
      var Q = R.content, fe = ot(Q), ce = ct(fe);
      ce.forEach(function(ie) {
        c.push(ie.id), f[ie.id] = { deps: [], location: L, type: ir(ie.messages[0].meta[1][0].data) };
      });
    }
  }), c.sort(function(P, R) {
    return P - R;
  });
  var l = c.filter(function(P) {
    return P > 1;
  }).map(function(P) {
    return [P, Ve(P)];
  });
  o.FileIndex.map(function(P, R) {
    return [P, o.FullPaths[R]];
  }).forEach(function(P) {
    var R = P[0];
    if (P[1], !!R.name.match(/\.iwa/)) {
      var L = ct(ot(R.content));
      L.forEach(function(Q) {
        Q.messages.forEach(function(fe) {
          l.forEach(function(ce) {
            Q.messages.some(function(ie) {
              return ir(ie.meta[1][0].data) != 11006 && O_(ie.data, ce[1]);
            }) && f[ce[0]].deps.push(Q.id);
          });
        });
      });
    }
  });
  for (var h = ve.find(o, f[1].location), u = ct(ot(h.content)), x, p = 0; p < u.length; ++p) {
    var d = u[p];
    d.id == 1 && (x = d);
  }
  var g = Or(He(x.messages[0].data)[1][0].data);
  for (h = ve.find(o, f[g].location), u = ct(ot(h.content)), p = 0; p < u.length; ++p)
    d = u[p], d.id == g && (x = d);
  for (g = Or(He(x.messages[0].data)[2][0].data), h = ve.find(o, f[g].location), u = ct(ot(h.content)), p = 0; p < u.length; ++p)
    d = u[p], d.id == g && (x = d);
  for (g = Or(He(x.messages[0].data)[2][0].data), h = ve.find(o, f[g].location), u = ct(ot(h.content)), p = 0; p < u.length; ++p)
    d = u[p], d.id == g && (x = d);
  var w = He(x.messages[0].data);
  {
    w[6][0].data = Ve(a.e.r + 1), w[7][0].data = Ve(a.e.c + 1);
    var E = Or(w[46][0].data), v = ve.find(o, f[E].location), N = ct(ot(v.content));
    {
      for (var S = 0; S < N.length && N[S].id != E; ++S)
        ;
      if (N[S].id != E)
        throw "Bad ColumnRowUIDMapArchive";
      var I = He(N[S].messages[0].data);
      I[1] = [], I[2] = [], I[3] = [];
      for (var k = 0; k <= a.e.c; ++k) {
        var U = [];
        U[1] = U[2] = [{ type: 0, data: Ve(k + 420690) }], I[1].push({ type: 2, data: Tr(U) }), I[2].push({ type: 0, data: Ve(k) }), I[3].push({ type: 0, data: Ve(k) });
      }
      I[4] = [], I[5] = [], I[6] = [];
      for (var C = 0; C <= a.e.r; ++C)
        U = [], U[1] = U[2] = [{ type: 0, data: Ve(C + 726270) }], I[4].push({ type: 2, data: Tr(U) }), I[5].push({ type: 0, data: Ve(C) }), I[6].push({ type: 0, data: Ve(C) });
      N[S].messages[0].data = Tr(I);
    }
    v.content = Ua(Ma(N)), v.size = v.content.length, delete w[46];
    var D = He(w[4][0].data);
    {
      D[7][0].data = Ve(a.e.r + 1);
      var M = He(D[1][0].data), B = Or(M[2][0].data);
      v = ve.find(o, f[B].location), N = ct(ot(v.content));
      {
        if (N[0].id != B)
          throw "Bad HeaderStorageBucket";
        var Y = He(N[0].messages[0].data);
        for (C = 0; C < i.length; ++C) {
          var he = He(Y[2][0].data);
          he[1][0].data = Ve(C), he[4][0].data = Ve(i[C].length), Y[2][C] = { type: Y[2][0].type, data: Tr(he) };
        }
        N[0].messages[0].data = Tr(Y);
      }
      v.content = Ua(Ma(N)), v.size = v.content.length;
      var W = Or(D[2][0].data);
      v = ve.find(o, f[W].location), N = ct(ot(v.content));
      {
        if (N[0].id != W)
          throw "Bad HeaderStorageBucket";
        for (Y = He(N[0].messages[0].data), k = 0; k <= a.e.c; ++k)
          he = He(Y[2][0].data), he[1][0].data = Ve(k), he[4][0].data = Ve(a.e.r + 1), Y[2][k] = { type: Y[2][0].type, data: Tr(he) };
        N[0].messages[0].data = Tr(Y);
      }
      v.content = Ua(Ma(N)), v.size = v.content.length;
      var ee = Or(D[4][0].data);
      (function() {
        for (var P = ve.find(o, f[ee].location), R = ct(ot(P.content)), L, Q = 0; Q < R.length; ++Q) {
          var fe = R[Q];
          fe.id == ee && (L = fe);
        }
        var ce = He(L.messages[0].data);
        {
          ce[3] = [];
          var ie = [];
          s.forEach(function(b, Xe) {
            ie[1] = [{ type: 0, data: Ve(Xe) }], ie[2] = [{ type: 0, data: Ve(1) }], ie[3] = [{ type: 2, data: C_(b) }], ce[3].push({ type: 2, data: Tr(ie) });
          });
        }
        L.messages[0].data = Tr(ce);
        var te = Ma(R), Ce = Ua(te);
        P.content = Ce, P.size = P.content.length;
      })();
      var ae = He(D[3][0].data);
      {
        var Re = ae[1][0];
        delete ae[2];
        var H = He(Re.data);
        {
          var _e = Or(H[2][0].data);
          (function() {
            for (var P = ve.find(o, f[_e].location), R = ct(ot(P.content)), L, Q = 0; Q < R.length; ++Q) {
              var fe = R[Q];
              fe.id == _e && (L = fe);
            }
            var ce = He(L.messages[0].data);
            {
              delete ce[6], delete ae[7];
              var ie = new Uint8Array(ce[5][0].data);
              ce[5] = [];
              for (var te = 0, Ce = 0; Ce <= a.e.r; ++Ce) {
                var b = He(ie);
                te += $_(b, i[Ce], s), b[1][0].data = Ve(Ce), ce[5].push({ data: Tr(b), type: 2 });
              }
              ce[1] = [{ type: 0, data: Ve(a.e.c + 1) }], ce[2] = [{ type: 0, data: Ve(a.e.r + 1) }], ce[3] = [{ type: 0, data: Ve(te) }], ce[4] = [{ type: 0, data: Ve(a.e.r + 1) }];
            }
            L.messages[0].data = Tr(ce);
            var Xe = Ma(R), Le = Ua(Xe);
            P.content = Le, P.size = P.content.length;
          })();
        }
        Re.data = Tr(H);
      }
      D[3][0].data = Tr(ae);
    }
    w[4][0].data = Tr(D);
  }
  x.messages[0].data = Tr(w);
  var ke = Ma(u), O = Ua(ke);
  return h.content = O, h.size = h.content.length, o;
}
function gl(e) {
  return function(r) {
    for (var a = 0; a != e.length; ++a) {
      var n = e[a];
      r[n[0]] === void 0 && (r[n[0]] = n[1]), n[2] === "n" && (r[n[0]] = Number(r[n[0]]));
    }
  };
}
function g0(e) {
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
function m0(e) {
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
function j_(e, t) {
  if (!e) return 0;
  try {
    e = t.map(function(a) {
      return a.id || (a.id = a.strRelID), [a.name, e["!id"][a.id].Target, G_(e["!id"][a.id].Type)];
    });
  } catch {
    return null;
  }
  return !e || e.length === 0 ? null : e;
}
function X_(e, t, r, a, n, i, s, f, c, o, l, h) {
  try {
    i[a] = bn(et(e, r, !0), t);
    var u = dr(e, t), x;
    switch (f) {
      case "sheet":
        x = pw(u, t, n, c, i[a], o, l, h);
        break;
      case "chart":
        if (x = gw(u, t, n, c, i[a], o, l, h), !x || !x["!drawel"]) break;
        var p = Sn(x["!drawel"].Target, t), d = Wn(p), g = tg(et(e, p, !0), bn(et(e, d, !0), p)), w = Sn(g, p), E = Wn(w);
        x = $v(et(e, w, !0), w, c, bn(et(e, E, !0), w), o, x);
        break;
      case "macro":
        x = mw(u, t, n, c, i[a], o, l, h);
        break;
      case "dialog":
        x = vw(u, t, n, c, i[a], o, l, h);
        break;
      default:
        throw new Error("Unrecognized sheet type " + f);
    }
    s[a] = x;
    var v = [];
    i && i[a] && sr(i[a]).forEach(function(N) {
      var S = "";
      if (i[a][N].Type == Be.CMNT) {
        S = Sn(i[a][N].Target, t);
        var I = Ew(dr(e, S, !0), S, c);
        if (!I || !I.length) return;
        Of(x, I, !1);
      }
      i[a][N].Type == Be.TCMNT && (S = Sn(i[a][N].Target, t), v = v.concat(ng(dr(e, S, !0), c)));
    }), v && v.length && Of(x, v, !0, c.people || []);
  } catch (N) {
    if (c.WTF) throw N;
  }
}
function st(e) {
  return e.charAt(0) == "/" ? e.slice(1) : e;
}
function Y_(e, t) {
  if (nn(), t = t || {}, g0(t), ht(e, "META-INF/manifest.xml") || ht(e, "objectdata.xml")) return Hf(e, t);
  if (ht(e, "Index/Document.iwa")) {
    if (typeof Uint8Array > "u") throw new Error("NUMBERS file parsing requires Uint8Array support");
    if (typeof us < "u") {
      if (e.FileIndex) return us(e);
      var r = ve.utils.cfb_new();
      return J0(e).forEach(function(he) {
        be(r, he, iu(e, he));
      }), us(r);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!ht(e, "[Content_Types].xml"))
    throw ht(e, "index.xml.gz") ? new Error("Unsupported NUMBERS 08 file") : ht(e, "index.xml") ? new Error("Unsupported NUMBERS 09 file") : new Error("Unsupported ZIP file");
  var a = J0(e), n = Zu(et(e, "[Content_Types].xml")), i = !1, s, f;
  if (n.workbooks.length === 0 && (f = "xl/workbook.xml", dr(e, f, !0) && n.workbooks.push(f)), n.workbooks.length === 0) {
    if (f = "xl/workbook.bin", !dr(e, f, !0)) throw new Error("Could not find workbook");
    n.workbooks.push(f), i = !0;
  }
  n.workbooks[0].slice(-3) == "bin" && (i = !0);
  var c = {}, o = {};
  if (!t.bookSheets && !t.bookProps) {
    if (Cn = [], n.sst) try {
      Cn = yw(dr(e, st(n.sst)), n.sst, t);
    } catch (he) {
      if (t.WTF) throw he;
    }
    t.cellStyles && n.themes.length && (c = _w(et(e, n.themes[0].replace(/^\//, ""), !0) || "", n.themes[0], t)), n.style && (o = ww(dr(e, st(n.style)), n.style, c, t));
  }
  n.links.map(function(he) {
    try {
      var W = bn(et(e, Wn(st(he))), he);
      return Tw(dr(e, st(he)), W, he, t);
    } catch {
    }
  });
  var l = dw(dr(e, st(n.workbooks[0])), n.workbooks[0], t), h = {}, u = "";
  n.coreprops.length && (u = dr(e, st(n.coreprops[0]), !0), u && (h = ao(u)), n.extprops.length !== 0 && (u = dr(e, st(n.extprops[0]), !0), u && i1(u, h, t)));
  var x = {};
  (!t.bookSheets || t.bookProps) && n.custprops.length !== 0 && (u = et(e, st(n.custprops[0]), !0), u && (x = f1(u, t)));
  var p = {};
  if ((t.bookSheets || t.bookProps) && (l.Sheets ? s = l.Sheets.map(function(W) {
    return W.name;
  }) : h.Worksheets && h.SheetNames.length > 0 && (s = h.SheetNames), t.bookProps && (p.Props = h, p.Custprops = x), t.bookSheets && typeof s < "u" && (p.SheetNames = s), t.bookSheets ? p.SheetNames : t.bookProps))
    return p;
  s = {};
  var d = {};
  t.bookDeps && n.calcchain && (d = Sw(dr(e, st(n.calcchain)), n.calcchain));
  var g = 0, w = {}, E, v;
  {
    var N = l.Sheets;
    h.Worksheets = N.length, h.SheetNames = [];
    for (var S = 0; S != N.length; ++S)
      h.SheetNames[S] = N[S].name;
  }
  var I = i ? "bin" : "xml", k = n.workbooks[0].lastIndexOf("/"), U = (n.workbooks[0].slice(0, k + 1) + "_rels/" + n.workbooks[0].slice(k + 1) + ".rels").replace(/^\//, "");
  ht(e, U) || (U = "xl/_rels/workbook." + I + ".rels");
  var C = bn(et(e, U, !0), U.replace(/_rels.*/, "s5s"));
  (n.metadata || []).length >= 1 && (t.xlmeta = kw(dr(e, st(n.metadata[0])), n.metadata[0], t)), (n.people || []).length >= 1 && (t.people = sg(dr(e, st(n.people[0])), t)), C && (C = j_(C, l.Sheets));
  var D = dr(e, "xl/worksheets/sheet.xml", !0) ? 1 : 0;
  e: for (g = 0; g != h.Worksheets; ++g) {
    var M = "sheet";
    if (C && C[g] ? (E = "xl/" + C[g][1].replace(/[\/]?xl\//, ""), ht(e, E) || (E = C[g][1]), ht(e, E) || (E = U.replace(/_rels\/.*$/, "") + C[g][1]), M = C[g][2]) : (E = "xl/worksheets/sheet" + (g + 1 - D) + "." + I, E = E.replace(/sheet0\./, "sheet.")), v = E.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), t && t.sheets != null) switch (typeof t.sheets) {
      case "number":
        if (g != t.sheets) continue e;
        break;
      case "string":
        if (h.SheetNames[g].toLowerCase() != t.sheets.toLowerCase()) continue e;
        break;
      default:
        if (Array.isArray && Array.isArray(t.sheets)) {
          for (var B = !1, Y = 0; Y != t.sheets.length; ++Y)
            typeof t.sheets[Y] == "number" && t.sheets[Y] == g && (B = 1), typeof t.sheets[Y] == "string" && t.sheets[Y].toLowerCase() == h.SheetNames[g].toLowerCase() && (B = 1);
          if (!B) continue e;
        }
    }
    X_(e, E, v, h.SheetNames[g], g, w, s, M, t, l, c, o);
  }
  return p = {
    Directory: n,
    Workbook: l,
    Props: h,
    Custprops: x,
    Deps: d,
    Sheets: s,
    SheetNames: h.SheetNames,
    Strings: Cn,
    Styles: o,
    Themes: c,
    SSF: qe(ye)
  }, t && t.bookFiles && (e.files ? (p.keys = a, p.files = e.files) : (p.keys = [], p.files = {}, e.FullPaths.forEach(function(he, W) {
    he = he.replace(/^Root Entry[\/]/, ""), p.keys.push(he), p.files[he] = e.FileIndex[W];
  }))), t && t.bookVBA && (n.vba.length > 0 ? p.vbaraw = dr(e, st(n.vba[0]), !0) : n.defaults && n.defaults.bin === dg && (p.vbaraw = dr(e, "xl/vbaProject.bin", !0))), p;
}
function K_(e, t) {
  var r = t || {}, a = "Workbook", n = ve.find(e, a);
  try {
    if (a = "/!DataSpaces/Version", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    if (kd(n.content), a = "/!DataSpaces/DataSpaceMap", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var i = Fd(n.content);
    if (i.length !== 1 || i[0].comps.length !== 1 || i[0].comps[0].t !== 0 || i[0].name !== "StrongEncryptionDataSpace" || i[0].comps[0].v !== "EncryptedPackage")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    var s = bd(n.content);
    if (s.length != 1 || s[0] != "StrongEncryptionTransform")
      throw new Error("ECMA-376 Encrypted file bad " + a);
    if (a = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
    Od(n.content);
  } catch {
  }
  if (a = "/EncryptionInfo", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  var f = Id(n.content);
  if (a = "/EncryptedPackage", n = ve.find(e, a), !n || !n.content) throw new Error("ECMA-376 Encrypted file missing " + a);
  if (f[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(f[1], n.content, r.password || "", r);
  if (f[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(f[1], n.content, r.password || "", r);
  throw new Error("File is password-protected");
}
function J_(e, t) {
  return t.bookType == "ods" ? pl(e, t) : t.bookType == "numbers" ? z_(e, t) : t.bookType == "xlsb" ? q_(e, t) : Z_(e, t);
}
function q_(e, t) {
  Ga = 1024, e && !e.SSF && (e.SSF = qe(ye)), e && e.SSF && (nn(), Ui(e.SSF), t.revssf = Hi(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.rels = {}, t.wbrels = {}, t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, On ? t.revStrings = /* @__PURE__ */ new Map() : (t.revStrings = {}, t.revStrings.foo = [], delete t.revStrings.foo);
  var r = t.bookType == "xlsb" ? "bin" : "xml", a = $o.indexOf(t.bookType) > -1, n = t0();
  m0(t = t || {});
  var i = Vs(), s = "", f = 0;
  if (t.cellXfs = [], xa(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", be(i, s, no(e.Props, t)), n.coreprops.push(s), $e(t.rels, 2, s, Be.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var c = [], o = 0; o < e.SheetNames.length; ++o)
      (e.Workbook.Sheets[o] || {}).Hidden != 2 && c.push(e.SheetNames[o]);
    e.Props.SheetNames = c;
  }
  for (e.Props.Worksheets = e.Props.SheetNames.length, be(i, s, fo(e.Props)), n.extprops.push(s), $e(t.rels, 3, s, Be.EXT_PROPS), e.Custprops !== e.Props && sr(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", be(i, s, co(e.Custprops)), n.custprops.push(s), $e(t.rels, 4, s, Be.CUST_PROPS)), f = 1; f <= e.SheetNames.length; ++f) {
    var l = { "!id": {} }, h = e.Sheets[e.SheetNames[f - 1]], u = (h || {})["!type"] || "sheet";
    switch (u) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + r, be(i, s, Fw(f - 1, s, t, e, l)), n.sheets.push(s), $e(t.wbrels, -1, "worksheets/sheet" + f + "." + r, Be.WS[0]);
    }
    if (h) {
      var x = h["!comments"], p = !1, d = "";
      x && x.length > 0 && (d = "xl/comments" + f + "." + r, be(i, d, Ow(x, d)), n.comments.push(d), $e(l, -1, "../comments" + f + "." + r, Be.CMNT), p = !0), h["!legacy"] && p && be(i, "xl/drawings/vmlDrawing" + f + ".vml", Ho(f, h["!comments"])), delete h["!comments"], delete h["!legacy"];
    }
    l["!id"].rId1 && be(i, Wn(s), Ka(l));
  }
  return t.Strings != null && t.Strings.length > 0 && (s = "xl/sharedStrings." + r, be(i, s, Cw(t.Strings, s, t)), n.strs.push(s), $e(t.wbrels, -1, "sharedStrings." + r, Be.SST)), s = "xl/workbook." + r, be(i, s, Aw(e, s)), n.workbooks.push(s), $e(t.rels, 1, s, Be.WB), s = "xl/theme/theme1.xml", be(i, s, c0(e.Themes, t)), n.themes.push(s), $e(t.wbrels, -1, "theme/theme1.xml", Be.THEME), s = "xl/styles." + r, be(i, s, bw(e, s, t)), n.styles.push(s), $e(t.wbrels, -1, "styles." + r, Be.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", be(i, s, e.vbaraw), n.vba.push(s), $e(t.wbrels, -1, "vbaProject.bin", Be.VBA)), s = "xl/metadata." + r, be(i, s, Iw(s)), n.metadata.push(s), $e(t.wbrels, -1, "metadata." + r, Be.XLMETA), be(i, "[Content_Types].xml", ro(n, t)), be(i, "_rels/.rels", Ka(t.rels)), be(i, "xl/_rels/workbook." + r + ".rels", Ka(t.wbrels)), delete t.revssf, delete t.ssf, i;
}
function Z_(e, t) {
  Ga = 1024, e && !e.SSF && (e.SSF = qe(ye)), e && e.SSF && (nn(), Ui(e.SSF), t.revssf = Hi(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.rels = {}, t.wbrels = {}, t.Strings = /*::((*/
  [], t.Strings.Count = 0, t.Strings.Unique = 0, On ? t.revStrings = /* @__PURE__ */ new Map() : (t.revStrings = {}, t.revStrings.foo = [], delete t.revStrings.foo);
  var r = "xml", a = $o.indexOf(t.bookType) > -1, n = t0();
  m0(t = t || {});
  var i = Vs(), s = "", f = 0;
  if (t.cellXfs = [], xa(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props || (e.Props = {}), s = "docProps/core.xml", be(i, s, no(e.Props, t)), n.coreprops.push(s), $e(t.rels, 2, s, Be.CORE_PROPS), s = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
  else {
    for (var c = [], o = 0; o < e.SheetNames.length; ++o)
      (e.Workbook.Sheets[o] || {}).Hidden != 2 && c.push(e.SheetNames[o]);
    e.Props.SheetNames = c;
  }
  e.Props.Worksheets = e.Props.SheetNames.length, be(i, s, fo(e.Props)), n.extprops.push(s), $e(t.rels, 3, s, Be.EXT_PROPS), e.Custprops !== e.Props && sr(e.Custprops || {}).length > 0 && (s = "docProps/custom.xml", be(i, s, co(e.Custprops)), n.custprops.push(s), $e(t.rels, 4, s, Be.CUST_PROPS));
  var l = ["SheetJ5"];
  for (t.tcid = 0, f = 1; f <= e.SheetNames.length; ++f) {
    var h = { "!id": {} }, u = e.Sheets[e.SheetNames[f - 1]], x = (u || {})["!type"] || "sheet";
    switch (x) {
      case "chart":
      default:
        s = "xl/worksheets/sheet" + f + "." + r, be(i, s, el(f - 1, t, e, h)), n.sheets.push(s), $e(t.wbrels, -1, "worksheets/sheet" + f + "." + r, Be.WS[0]);
    }
    if (u) {
      var p = u["!comments"], d = !1, g = "";
      if (p && p.length > 0) {
        var w = !1;
        p.forEach(function(E) {
          E[1].forEach(function(v) {
            v.T == !0 && (w = !0);
          });
        }), w && (g = "xl/threadedComments/threadedComment" + f + "." + r, be(i, g, ig(p, l, t)), n.threadedcomments.push(g), $e(h, -1, "../threadedComments/threadedComment" + f + "." + r, Be.TCMNT)), g = "xl/comments" + f + "." + r, be(i, g, Vo(p)), n.comments.push(g), $e(h, -1, "../comments" + f + "." + r, Be.CMNT), d = !0;
      }
      u["!legacy"] && d && be(i, "xl/drawings/vmlDrawing" + f + ".vml", Ho(f, u["!comments"])), delete u["!comments"], delete u["!legacy"];
    }
    h["!id"].rId1 && be(i, Wn(s), Ka(h));
  }
  return t.Strings != null && t.Strings.length > 0 && (s = "xl/sharedStrings." + r, be(i, s, Co(t.Strings, t)), n.strs.push(s), $e(t.wbrels, -1, "sharedStrings." + r, Be.SST)), s = "xl/workbook." + r, be(i, s, il(e)), n.workbooks.push(s), $e(t.rels, 1, s, Be.WB), s = "xl/theme/theme1.xml", be(i, s, c0(e.Themes, t)), n.themes.push(s), $e(t.wbrels, -1, "theme/theme1.xml", Be.THEME), s = "xl/styles." + r, be(i, s, Po(e, t)), n.styles.push(s), $e(t.wbrels, -1, "styles." + r, Be.STY), e.vbaraw && a && (s = "xl/vbaProject.bin", be(i, s, e.vbaraw), n.vba.push(s), $e(t.wbrels, -1, "vbaProject.bin", Be.VBA)), s = "xl/metadata." + r, be(i, s, Wo()), n.metadata.push(s), $e(t.wbrels, -1, "metadata." + r, Be.XLMETA), l.length > 1 && (s = "xl/persons/person.xml", be(i, s, fg(l)), n.people.push(s), $e(t.wbrels, -1, "persons/person.xml", Be.PEOPLE)), be(i, "[Content_Types].xml", ro(n, t)), be(i, "_rels/.rels", Ka(t.rels)), be(i, "xl/_rels/workbook." + r + ".rels", Ka(t.wbrels)), delete t.revssf, delete t.ssf, i;
}
function v0(e, t) {
  var r = "";
  switch ((t || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      r = rt(e.slice(0, 12));
      break;
    case "binary":
      r = e;
      break;
    case "array":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    default:
      throw new Error("Unrecognized type " + (t && t.type || "undefined"));
  }
  return [r.charCodeAt(0), r.charCodeAt(1), r.charCodeAt(2), r.charCodeAt(3), r.charCodeAt(4), r.charCodeAt(5), r.charCodeAt(6), r.charCodeAt(7)];
}
function Q_(e, t) {
  return ve.find(e, "EncryptedPackage") ? K_(e, t) : ol(e, t);
}
function ey(e, t) {
  var r, a = e, n = t || {};
  return n.type || (n.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), r = Oc(a, n), Y_(r, n);
}
function ml(e, t) {
  var r = 0;
  e: for (; r < e.length; ) switch (e.charCodeAt(r)) {
    case 10:
    case 13:
    case 32:
      ++r;
      break;
    case 60:
      return Cs(e.slice(r), t);
    default:
      break e;
  }
  return Qa.to_workbook(e, t);
}
function ry(e, t) {
  var r = "", a = v0(e, t);
  switch (t.type) {
    case "base64":
      r = rt(e);
      break;
    case "binary":
      r = e;
      break;
    case "buffer":
      r = e.toString("binary");
      break;
    case "array":
      r = ka(e);
      break;
    default:
      throw new Error("Unrecognized type " + t.type);
  }
  return a[0] == 239 && a[1] == 187 && a[2] == 191 && (r = Ge(r)), t.type = "binary", ml(r, t);
}
function ty(e, t) {
  var r = e;
  return t.type == "base64" && (r = rt(r)), r = Dn.utils.decode(1200, r.slice(2), "str"), t.type = "binary", ml(r, t);
}
function ay(e) {
  return e.match(/[^\x00-\x7F]/) ? It(e) : e;
}
function xs(e, t, r, a) {
  return a ? (r.type = "string", Qa.to_workbook(e, r)) : Qa.to_workbook(t, r);
}
function Ns(e, t) {
  Ps();
  var r = t || {};
  if (typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return Ns(new Uint8Array(e), (r = qe(r), r.type = "array", r));
  typeof Uint8Array < "u" && e instanceof Uint8Array && !r.type && (r.type = typeof Deno < "u" ? "buffer" : "array");
  var a = e, n = [0, 0, 0, 0], i = !1;
  if (r.cellStyles && (r.cellNF = !0, r.sheetStubs = !0), qa = {}, r.dateNF && (qa.dateNF = r.dateNF), r.type || (r.type = Oe && Buffer.isBuffer(e) ? "buffer" : "base64"), r.type == "file" && (r.type = Oe ? "buffer" : "binary", a = qh(e), typeof Uint8Array < "u" && !Oe && (r.type = "array")), r.type == "string" && (i = !0, r.type = "binary", r.codepage = 65001, a = ay(e)), r.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
    var s = new ArrayBuffer(3), f = new Uint8Array(s);
    if (f.foo = "bar", !f.foo)
      return r = qe(r), r.type = "array", Ns(Ms(a), r);
  }
  switch ((n = v0(a, r))[0]) {
    case 208:
      if (n[1] === 207 && n[2] === 17 && n[3] === 224 && n[4] === 161 && n[5] === 177 && n[6] === 26 && n[7] === 225) return Q_(ve.read(a, r), r);
      break;
    case 9:
      if (n[1] <= 8) return ol(a, r);
      break;
    case 60:
      return Cs(a, r);
    case 73:
      if (n[1] === 73 && n[2] === 42 && n[3] === 0) throw new Error("TIFF Image File is not a spreadsheet");
      if (n[1] === 68) return cd(a, r);
      break;
    case 84:
      if (n[1] === 65 && n[2] === 66 && n[3] === 76) return Fo.to_workbook(a, r);
      break;
    case 80:
      return n[1] === 75 && n[2] < 9 && n[3] < 9 ? ey(a, r) : xs(e, a, r, i);
    case 239:
      return n[3] === 60 ? Cs(a, r) : xs(e, a, r, i);
    case 255:
      if (n[1] === 254)
        return ty(a, r);
      if (n[1] === 0 && n[2] === 2 && n[3] === 0) return Ea.to_workbook(a, r);
      break;
    case 0:
      if (n[1] === 0 && (n[2] >= 2 && n[3] === 0 || n[2] === 0 && (n[3] === 8 || n[3] === 9)))
        return Ea.to_workbook(a, r);
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return bs.to_workbook(a, r);
    case 123:
      if (n[1] === 92 && n[2] === 114 && n[3] === 116) return Do.to_workbook(a, r);
      break;
    case 10:
    case 13:
    case 32:
      return ry(a, r);
    case 137:
      if (n[1] === 80 && n[2] === 78 && n[3] === 71) throw new Error("PNG Image File is not a spreadsheet");
      break;
  }
  return fd.indexOf(n[0]) > -1 && n[2] <= 12 && n[3] <= 31 ? bs.to_workbook(a, r) : xs(e, a, r, i);
}
function vl(e, t) {
  switch (t.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      t.type = "";
      break;
    case "file":
      return Kn(t.file, ve.write(e, { type: Oe ? "buffer" : "" }));
    case "string":
      throw new Error("'string' output type invalid for '" + t.bookType + "' files");
    default:
      throw new Error("Unrecognized type " + t.type);
  }
  return ve.write(e, t);
}
function ny(e, t) {
  var r = qe(t || {}), a = J_(e, r);
  return iy(a, r);
}
function iy(e, t) {
  var r = {}, a = Oe ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
  if (t.compression && (r.compression = "DEFLATE"), t.password) r.type = a;
  else switch (t.type) {
    case "base64":
      r.type = "base64";
      break;
    case "binary":
      r.type = "string";
      break;
    case "string":
      throw new Error("'string' output type invalid for '" + t.bookType + "' files");
    case "buffer":
    case "file":
      r.type = a;
      break;
    default:
      throw new Error("Unrecognized type " + t.type);
  }
  var n = e.FullPaths ? ve.write(e, { fileType: "zip", type: (
    /*::(*/
    { nodebuffer: "buffer", string: "binary" }[r.type] || r.type
  ), compression: !!t.compression }) : e.generate(r);
  if (typeof Deno < "u" && typeof n == "string") {
    if (t.type == "binary" || t.type == "base64") return n;
    n = new Uint8Array(Mi(n));
  }
  return t.password && typeof encrypt_agile < "u" ? vl(encrypt_agile(n, t.password), t) : t.type === "file" ? Kn(t.file, n) : t.type == "string" ? Ge(
    /*::(*/
    n
    /*:: :any)*/
  ) : n;
}
function sy(e, t) {
  var r = t || {}, a = a_(e, r);
  return vl(a, r);
}
function Ot(e, t, r) {
  r || (r = "");
  var a = r + e;
  switch (t.type) {
    case "base64":
      return Rn(It(a));
    case "binary":
      return It(a);
    case "string":
      return e;
    case "file":
      return Kn(t.file, a, "utf8");
    case "buffer":
      return Oe ? Yt(a, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(a) : Ot(a, { type: "binary" }).split("").map(function(n) {
        return n.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + t.type);
}
function fy(e, t) {
  switch (t.type) {
    case "base64":
      return Rn(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return Kn(t.file, e, "binary");
    case "buffer":
      return Oe ? Yt(e, "binary") : e.split("").map(function(r) {
        return r.charCodeAt(0);
      });
  }
  throw new Error("Unrecognized type " + t.type);
}
function vi(e, t) {
  switch (t.type) {
    case "string":
    case "base64":
    case "binary":
      for (var r = "", a = 0; a < e.length; ++a) r += String.fromCharCode(e[a]);
      return t.type == "base64" ? Rn(r) : t.type == "string" ? Ge(r) : r;
    case "file":
      return Kn(t.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + t.type);
  }
}
function wl(e, t) {
  Ps(), Qv(e);
  var r = qe(t || {});
  if (r.cellStyles && (r.cellNF = !0, r.sheetStubs = !0), r.type == "array") {
    r.type = "binary";
    var a = wl(e, r);
    return r.type = "array", Mi(a);
  }
  var n = 0;
  if (r.sheet && (typeof r.sheet == "number" ? n = r.sheet : n = e.SheetNames.indexOf(r.sheet), !e.SheetNames[n]))
    throw new Error("Sheet not found: " + r.sheet + " : " + typeof r.sheet);
  switch (r.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return Ot(Jw(e, r), r);
    case "slk":
    case "sylk":
      return Ot(Ao.from_sheet(e.Sheets[e.SheetNames[n]]), r);
    case "htm":
    case "html":
      return Ot(hl(e.Sheets[e.SheetNames[n]], r), r);
    case "txt":
      return fy(_l(e.Sheets[e.SheetNames[n]], r), r);
    case "csv":
      return Ot(w0(e.Sheets[e.SheetNames[n]], r), r, "\uFEFF");
    case "dif":
      return Ot(Fo.from_sheet(e.Sheets[e.SheetNames[n]]), r);
    case "dbf":
      return vi(bs.from_sheet(e.Sheets[e.SheetNames[n]], r), r);
    case "prn":
      return Ot(Qa.from_sheet(e.Sheets[e.SheetNames[n]]), r);
    case "rtf":
      return Ot(Do.from_sheet(e.Sheets[e.SheetNames[n]]), r);
    case "eth":
      return Ot(bo.from_sheet(e.Sheets[e.SheetNames[n]]), r);
    case "fods":
      return Ot(pl(e, r), r);
    case "wk1":
      return vi(Ea.sheet_to_wk1(e.Sheets[e.SheetNames[n]], r), r);
    case "wk3":
      return vi(Ea.book_to_wk3(e, r), r);
    case "biff2":
      r.biff || (r.biff = 2);
    case "biff3":
      r.biff || (r.biff = 3);
    case "biff4":
      return r.biff || (r.biff = 4), vi(ll(e, r), r);
    case "biff5":
      r.biff || (r.biff = 5);
    case "biff8":
    case "xla":
    case "xls":
      return r.biff || (r.biff = 8), sy(e, r);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return ny(e, r);
    default:
      throw new Error("Unrecognized bookType |" + r.bookType + "|");
  }
}
function cy(e, t, r, a, n, i, s, f) {
  var c = hr(r), o = f.defval, l = f.raw || !Object.prototype.hasOwnProperty.call(f, "raw"), h = !0, u = n === 1 ? [] : {};
  if (n !== 1)
    if (Object.defineProperty) try {
      Object.defineProperty(u, "__rowNum__", { value: r, enumerable: !1 });
    } catch {
      u.__rowNum__ = r;
    }
    else u.__rowNum__ = r;
  if (!s || e[r]) for (var x = t.s.c; x <= t.e.c; ++x) {
    var p = s ? e[r][x] : e[a[x] + c];
    if (p === void 0 || p.t === void 0) {
      if (o === void 0) continue;
      i[x] != null && (u[i[x]] = o);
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
        if (p.t == "e" && d === null) u[i[x]] = null;
        else if (o !== void 0) u[i[x]] = o;
        else if (l && d === null) u[i[x]] = null;
        else continue;
      else
        u[i[x]] = l && (p.t !== "n" || p.t === "n" && f.rawNumbers !== !1) ? d : jt(p, d, f);
      d != null && (h = !1);
    }
  }
  return { row: u, isempty: h };
}
function Di(e, t) {
  if (e == null || e["!ref"] == null) return [];
  var r = { t: "n", v: 0 }, a = 0, n = 1, i = [], s = 0, f = "", c = { s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }, o = t || {}, l = o.range != null ? o.range : e["!ref"];
  switch (o.header === 1 ? a = 1 : o.header === "A" ? a = 2 : Array.isArray(o.header) ? a = 3 : o.header == null && (a = 0), typeof l) {
    case "string":
      c = Ue(l);
      break;
    case "number":
      c = Ue(e["!ref"]), c.s.r = l;
      break;
    default:
      c = l;
  }
  a > 0 && (n = 0);
  var h = hr(c.s.r), u = [], x = [], p = 0, d = 0, g = Array.isArray(e), w = c.s.r, E = 0, v = {};
  g && !e[w] && (e[w] = []);
  var N = o.skipHidden && e["!cols"] || [], S = o.skipHidden && e["!rows"] || [];
  for (E = c.s.c; E <= c.e.c; ++E)
    if (!(N[E] || {}).hidden)
      switch (u[E] = tr(E), r = g ? e[w][E] : e[u[E] + h], a) {
        case 1:
          i[E] = E - c.s.c;
          break;
        case 2:
          i[E] = u[E];
          break;
        case 3:
          i[E] = o.header[E - c.s.c];
          break;
        default:
          if (r == null && (r = { w: "__EMPTY", t: "s" }), f = s = jt(r, null, o), d = v[s] || 0, !d) v[s] = 1;
          else {
            do
              f = s + "_" + d++;
            while (v[f]);
            v[s] = d, v[f] = 1;
          }
          i[E] = f;
      }
  for (w = c.s.r + n; w <= c.e.r; ++w)
    if (!(S[w] || {}).hidden) {
      var I = cy(e, c, w, u, a, i, g, o);
      (I.isempty === !1 || (a === 1 ? o.blankrows !== !1 : o.blankrows)) && (x[p++] = I.row);
    }
  return x.length = p, x;
}
var jf = /"/g;
function oy(e, t, r, a, n, i, s, f) {
  for (var c = !0, o = [], l = "", h = hr(r), u = t.s.c; u <= t.e.c; ++u)
    if (a[u]) {
      var x = f.dense ? (e[r] || [])[u] : e[a[u] + h];
      if (x == null) l = "";
      else if (x.v != null) {
        c = !1, l = "" + (f.rawNumbers && x.t == "n" ? x.v : jt(x, null, f));
        for (var p = 0, d = 0; p !== l.length; ++p) if ((d = l.charCodeAt(p)) === n || d === i || d === 34 || f.forceQuotes) {
          l = '"' + l.replace(jf, '""') + '"';
          break;
        }
        l == "ID" && (l = '"ID"');
      } else x.f != null && !x.F ? (c = !1, l = "=" + x.f, l.indexOf(",") >= 0 && (l = '"' + l.replace(jf, '""') + '"')) : l = "";
      o.push(l);
    }
  return f.blankrows === !1 && c ? null : o.join(s);
}
function w0(e, t) {
  var r = [], a = t ?? {};
  if (e == null || e["!ref"] == null) return "";
  var n = Ue(e["!ref"]), i = a.FS !== void 0 ? a.FS : ",", s = i.charCodeAt(0), f = a.RS !== void 0 ? a.RS : `
`, c = f.charCodeAt(0), o = new RegExp((i == "|" ? "\\|" : i) + "+$"), l = "", h = [];
  a.dense = Array.isArray(e);
  for (var u = a.skipHidden && e["!cols"] || [], x = a.skipHidden && e["!rows"] || [], p = n.s.c; p <= n.e.c; ++p) (u[p] || {}).hidden || (h[p] = tr(p));
  for (var d = 0, g = n.s.r; g <= n.e.r; ++g)
    (x[g] || {}).hidden || (l = oy(e, n, g, h, s, c, i, a), l != null && (a.strip && (l = l.replace(o, "")), (l || a.blankrows !== !1) && r.push((d++ ? f : "") + l)));
  return delete a.dense, r.join("");
}
function _l(e, t) {
  t || (t = {}), t.FS = "	", t.RS = `
`;
  var r = w0(e, t);
  return r;
}
function ly(e) {
  var t = "", r, a = "";
  if (e == null || e["!ref"] == null) return [];
  var n = Ue(e["!ref"]), i = "", s = [], f, c = [], o = Array.isArray(e);
  for (f = n.s.c; f <= n.e.c; ++f) s[f] = tr(f);
  for (var l = n.s.r; l <= n.e.r; ++l)
    for (i = hr(l), f = n.s.c; f <= n.e.c; ++f)
      if (t = s[f] + i, r = o ? (e[l] || [])[f] : e[t], a = "", r !== void 0) {
        if (r.F != null) {
          if (t = r.F, !r.f) continue;
          a = r.f, t.indexOf(":") == -1 && (t = t + ":" + t);
        }
        if (r.f != null) a = r.f;
        else {
          if (r.t == "z") continue;
          if (r.t == "n" && r.v != null) a = "" + r.v;
          else if (r.t == "b") a = r.v ? "TRUE" : "FALSE";
          else if (r.w !== void 0) a = "'" + r.w;
          else {
            if (r.v === void 0) continue;
            r.t == "s" ? a = "'" + r.v : a = "" + r.v;
          }
        }
        c[c.length] = t + "=" + a;
      }
  return c;
}
function yl(e, t, r) {
  var a = r || {}, n = +!a.skipHeader, i = e || {}, s = 0, f = 0;
  if (i && a.origin != null)
    if (typeof a.origin == "number") s = a.origin;
    else {
      var c = typeof a.origin == "string" ? ar(a.origin) : a.origin;
      s = c.r, f = c.c;
    }
  var o, l = { s: { c: 0, r: 0 }, e: { c: f, r: s + t.length - 1 + n } };
  if (i["!ref"]) {
    var h = Ue(i["!ref"]);
    l.e.c = Math.max(l.e.c, h.e.c), l.e.r = Math.max(l.e.r, h.e.r), s == -1 && (s = h.e.r + 1, l.e.r = s + t.length - 1 + n);
  } else
    s == -1 && (s = 0, l.e.r = t.length - 1 + n);
  var u = a.header || [], x = 0;
  t.forEach(function(d, g) {
    sr(d).forEach(function(w) {
      (x = u.indexOf(w)) == -1 && (u[x = u.length] = w);
      var E = d[w], v = "z", N = "", S = Ee({ c: f + x, r: s + g + n });
      o = Xn(i, S), E && typeof E == "object" && !(E instanceof Date) ? i[S] = E : (typeof E == "number" ? v = "n" : typeof E == "boolean" ? v = "b" : typeof E == "string" ? v = "s" : E instanceof Date ? (v = "d", a.cellDates || (v = "n", E = wr(E)), N = a.dateNF || ye[14]) : E === null && a.nullError && (v = "e", E = 0), o ? (o.t = v, o.v = E, delete o.w, delete o.R, N && (o.z = N)) : i[S] = o = { t: v, v: E }, N && (o.z = N));
    });
  }), l.e.c = Math.max(l.e.c, f + u.length - 1);
  var p = hr(s);
  if (n) for (x = 0; x < u.length; ++x) i[tr(x + f) + p] = { t: "s", v: u[x] };
  return i["!ref"] = Fe(l), i;
}
function hy(e, t) {
  return yl(null, e, t);
}
function Xn(e, t, r) {
  if (typeof t == "string") {
    if (Array.isArray(e)) {
      var a = ar(t);
      return e[a.r] || (e[a.r] = []), e[a.r][a.c] || (e[a.r][a.c] = { t: "z" });
    }
    return e[t] || (e[t] = { t: "z" });
  }
  return typeof t != "number" ? Xn(e, Ee(t)) : Xn(e, Ee({ r: t, c: r || 0 }));
}
function uy(e, t) {
  if (typeof t == "number") {
    if (t >= 0 && e.SheetNames.length > t) return t;
    throw new Error("Cannot find sheet # " + t);
  } else if (typeof t == "string") {
    var r = e.SheetNames.indexOf(t);
    if (r > -1) return r;
    throw new Error("Cannot find sheet name |" + t + "|");
  } else throw new Error("Cannot find sheet |" + t + "|");
}
function _0() {
  return { SheetNames: [], Sheets: {} };
}
function y0(e, t, r, a) {
  var n = 1;
  if (!r) for (; n <= 65535 && e.SheetNames.indexOf(r = "Sheet" + n) != -1; ++n, r = void 0) ;
  if (!r || e.SheetNames.length >= 65535) throw new Error("Too many worksheets");
  if (a && e.SheetNames.indexOf(r) >= 0) {
    var i = r.match(/(^.*?)(\d+)$/);
    n = i && +i[2] || 0;
    var s = i && i[1] || r;
    for (++n; n <= 65535 && e.SheetNames.indexOf(r = s + n) != -1; ++n) ;
  }
  if (nl(r), e.SheetNames.indexOf(r) >= 0) throw new Error("Worksheet with name |" + r + "| already exists!");
  return e.SheetNames.push(r), e.Sheets[r] = t, r;
}
function xy(e, t, r) {
  e.Workbook || (e.Workbook = {}), e.Workbook.Sheets || (e.Workbook.Sheets = []);
  var a = uy(e, t);
  switch (e.Workbook.Sheets[a] || (e.Workbook.Sheets[a] = {}), r) {
    case 0:
    case 1:
    case 2:
      break;
    default:
      throw new Error("Bad sheet visibility setting " + r);
  }
  e.Workbook.Sheets[a].Hidden = r;
}
function dy(e, t) {
  return e.z = t, e;
}
function El(e, t, r) {
  return t ? (e.l = { Target: t }, r && (e.l.Tooltip = r)) : delete e.l, e;
}
function py(e, t, r) {
  return El(e, "#" + t, r);
}
function gy(e, t, r) {
  e.c || (e.c = []), e.c.push({ t, a: r || "SheetJS" });
}
function my(e, t, r, a) {
  for (var n = typeof t != "string" ? t : Ue(t), i = typeof t == "string" ? t : Fe(t), s = n.s.r; s <= n.e.r; ++s) for (var f = n.s.c; f <= n.e.c; ++f) {
    var c = Xn(e, s, f);
    c.t = "n", c.F = i, delete c.v, s == n.s.r && f == n.s.c && (c.f = r, a && (c.D = !0));
  }
  return e;
}
var wi = {
  encode_col: tr,
  encode_row: hr,
  encode_cell: Ee,
  encode_range: Fe,
  decode_col: Js,
  decode_row: Ks,
  split_cell: Cu,
  decode_cell: ar,
  decode_range: Xr,
  format_cell: jt,
  sheet_add_aoa: Yc,
  sheet_add_json: yl,
  sheet_add_dom: ul,
  aoa_to_sheet: sn,
  json_to_sheet: hy,
  table_to_sheet: xl,
  table_to_book: k_,
  sheet_to_csv: w0,
  sheet_to_txt: _l,
  sheet_to_json: Di,
  sheet_to_html: hl,
  sheet_to_formulae: ly,
  sheet_to_row_object_array: Di,
  sheet_get_cell: Xn,
  book_new: _0,
  book_append_sheet: y0,
  book_set_sheet_visibility: xy,
  cell_set_number_format: dy,
  cell_set_hyperlink: El,
  cell_set_internal_link: py,
  cell_add_comment: gy,
  sheet_set_array_formula: my,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2
  }
};
const vy = (() => {
  const e = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
  return (t) => e.call(t);
})();
function rn(e) {
  return vy(e) === "Uint8Array";
}
function E0(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && (e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer");
}
function Ri(e) {
  return e instanceof RegExp || Object.prototype.toString.call(e) === "[object RegExp]";
}
function Xi(e) {
  return typeof e == "object" && e != null && Symbol.toStringTag in e && e[Symbol.toStringTag] === "Map";
}
function Li(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function tt(e, t) {
  return JSON.stringify(e, (r, a) => typeof a == "bigint" ? { $numberLong: `${a}` } : Xi(a) ? Object.fromEntries(a) : a);
}
function wy(e) {
  if (e != null && typeof e == "object" && "stylize" in e && typeof e.stylize == "function")
    return e.stylize;
}
const ai = 7, Yi = Symbol.for("@@mdb.bson.version"), ni = 2147483647, ii = -2147483648, Sl = Math.pow(2, 63) - 1, Tl = -Math.pow(2, 63), kl = Math.pow(2, 53), Al = -Math.pow(2, 53), S0 = 1, Fl = 2, Bn = 3, Tn = 4, T0 = 5, _y = 6, bl = 7, Cl = 8, Ol = 9, k0 = 10, Pi = 11, yy = 12, A0 = 13, Il = 14, yi = 15, Yn = 16, Nl = 17, F0 = 18, Bl = 19, Dl = 255, Rl = 127, Ey = 0, b0 = 4, Sy = Object.freeze({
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
  constructor(t, r) {
    super(t, r);
  }
  static isBSONError(t) {
    return t != null && typeof t == "object" && "bsonError" in t && t.bsonError === !0 && "name" in t && "message" in t && "stack" in t;
  }
}
class Ki extends J {
  get name() {
    return "BSONVersionError";
  }
  constructor() {
    super(`Unsupported BSON version, bson types must be from bson ${ai}.x.x`);
  }
}
class Bs extends J {
  get name() {
    return "BSONRuntimeError";
  }
  constructor(t) {
    super(t);
  }
}
class Ut extends J {
  constructor(r, a, n) {
    super(`${r}. offset: ${a}`, n);
    pe(this, "offset");
    this.offset = a;
  }
  get name() {
    return "BSONOffsetError";
  }
}
let Xf, Yf;
function Ll(e, t, r, a) {
  if (a) {
    Xf ?? (Xf = new TextDecoder("utf8", { fatal: !0 }));
    try {
      return Xf.decode(e.subarray(t, r));
    } catch (n) {
      throw new J("Invalid UTF-8 string in BSON document", { cause: n });
    }
  }
  return Yf ?? (Yf = new TextDecoder("utf8", { fatal: !1 })), Yf.decode(e.subarray(t, r));
}
function Pl(e, t, r) {
  if (e.length === 0)
    return "";
  const a = r - t;
  if (a === 0)
    return "";
  if (a > 20)
    return null;
  if (a === 1 && e[t] < 128)
    return String.fromCharCode(e[t]);
  if (a === 2 && e[t] < 128 && e[t + 1] < 128)
    return String.fromCharCode(e[t]) + String.fromCharCode(e[t + 1]);
  if (a === 3 && e[t] < 128 && e[t + 1] < 128 && e[t + 2] < 128)
    return String.fromCharCode(e[t]) + String.fromCharCode(e[t + 1]) + String.fromCharCode(e[t + 2]);
  const n = [];
  for (let i = t; i < r; i++) {
    const s = e[i];
    if (s > 127)
      return null;
    n.push(s);
  }
  return String.fromCharCode(...n);
}
function Ty(e, t, r) {
  if (t.length === 0)
    return 0;
  if (t.length > 25 || e.length - r < t.length)
    return null;
  for (let a = 0, n = r; a < t.length; a++, n++) {
    const i = t.charCodeAt(a);
    if (i > 127)
      return null;
    e[n] = i;
  }
  return t.length;
}
function ky(e) {
  return ut.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
function Ay(e) {
  return crypto.getRandomValues(ut.allocate(e));
}
const Fy = (() => {
  const { crypto: e } = globalThis;
  return e != null && typeof e.getRandomValues == "function" ? Ay : ky;
})(), ut = {
  isUint8Array: rn,
  toLocalBufferType(e) {
    if (Buffer.isBuffer(e))
      return e;
    if (ArrayBuffer.isView(e))
      return Buffer.from(e.buffer, e.byteOffset, e.byteLength);
    const t = (e == null ? void 0 : e[Symbol.toStringTag]) ?? Object.prototype.toString.call(e);
    if (t === "ArrayBuffer" || t === "SharedArrayBuffer" || t === "[object ArrayBuffer]" || t === "[object SharedArrayBuffer]")
      return Buffer.from(e);
    throw new J("Cannot create Buffer from the passed potentialBuffer.");
  },
  allocate(e) {
    return Buffer.alloc(e);
  },
  allocateUnsafe(e) {
    return Buffer.allocUnsafe(e);
  },
  compare(e, t) {
    return ut.toLocalBufferType(e).compare(t);
  },
  concat(e) {
    return Buffer.concat(e);
  },
  copy(e, t, r, a, n) {
    return ut.toLocalBufferType(e).copy(t, r ?? 0, a ?? 0, n ?? e.length);
  },
  equals(e, t) {
    return ut.toLocalBufferType(e).equals(t);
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
    return ut.toLocalBufferType(e).toString("base64");
  },
  fromISO88591(e) {
    return Buffer.from(e, "binary");
  },
  toISO88591(e) {
    return ut.toLocalBufferType(e).toString("binary");
  },
  fromHex(e) {
    return Buffer.from(e, "hex");
  },
  toHex(e) {
    return ut.toLocalBufferType(e).toString("hex");
  },
  toUTF8(e, t, r, a) {
    const n = r - t <= 20 ? Pl(e, t, r) : null;
    if (n != null)
      return n;
    const i = ut.toLocalBufferType(e).toString("utf8", t, r);
    if (a) {
      for (let s = 0; s < i.length; s++)
        if (i.charCodeAt(s) === 65533) {
          Ll(e, t, r, !0);
          break;
        }
    }
    return i;
  },
  utf8ByteLength(e) {
    return Buffer.byteLength(e, "utf8");
  },
  encodeUTF8Into(e, t, r) {
    const a = Ty(e, t, r);
    return a ?? ut.toLocalBufferType(e).write(t, r, void 0, "utf8");
  },
  randomBytes: Fy,
  swap32(e) {
    return ut.toLocalBufferType(e).swap32();
  }
};
function by() {
  const { navigator: e } = globalThis;
  return typeof e == "object" && e.product === "ReactNative";
}
function Cy(e) {
  if (e < 0)
    throw new RangeError(`The argument 'byteLength' is invalid. Received ${e}`);
  return wa.fromNumberArray(Array.from({ length: e }, () => Math.floor(Math.random() * 256)));
}
const Oy = (() => {
  var t;
  const { crypto: e } = globalThis;
  if (e != null && typeof e.getRandomValues == "function")
    return (r) => e.getRandomValues(wa.allocate(r));
  if (by()) {
    const { console: r } = globalThis;
    (t = r == null ? void 0 : r.warn) == null || t.call(r, "BSON: For React Native please polyfill crypto.getRandomValues, e.g. using: https://www.npmjs.com/package/react-native-get-random-values.");
  }
  return Cy;
})(), Kf = /(\d|[a-f])/i, wa = {
  isUint8Array: rn,
  toLocalBufferType(e) {
    const t = (e == null ? void 0 : e[Symbol.toStringTag]) ?? Object.prototype.toString.call(e);
    if (t === "Uint8Array")
      return e;
    if (ArrayBuffer.isView(e))
      return new Uint8Array(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength));
    if (t === "ArrayBuffer" || t === "SharedArrayBuffer" || t === "[object ArrayBuffer]" || t === "[object SharedArrayBuffer]")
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
  compare(e, t) {
    if (e === t)
      return 0;
    const r = Math.min(e.length, t.length);
    for (let a = 0; a < r; a++) {
      if (e[a] < t[a])
        return -1;
      if (e[a] > t[a])
        return 1;
    }
    return e.length < t.length ? -1 : e.length > t.length ? 1 : 0;
  },
  concat(e) {
    if (e.length === 0)
      return wa.allocate(0);
    let t = 0;
    for (const n of e)
      t += n.length;
    const r = wa.allocate(t);
    let a = 0;
    for (const n of e)
      r.set(n, a), a += n.length;
    return r;
  },
  copy(e, t, r, a, n) {
    if (n !== void 0 && n < 0)
      throw new RangeError(`The value of "sourceEnd" is out of range. It must be >= 0. Received ${n}`);
    if (n = n ?? e.length, a !== void 0 && (a < 0 || a > n))
      throw new RangeError(`The value of "sourceStart" is out of range. It must be >= 0 and <= ${n}. Received ${a}`);
    if (a = a ?? 0, r !== void 0 && r < 0)
      throw new RangeError(`The value of "targetStart" is out of range. It must be >= 0. Received ${r}`);
    r = r ?? 0;
    const i = e.subarray(a, n), s = Math.min(i.length, t.length - r);
    return s <= 0 ? 0 : (t.set(i.subarray(0, s), r), s);
  },
  equals(e, t) {
    if (e.byteLength !== t.byteLength)
      return !1;
    for (let r = 0; r < e.byteLength; r++)
      if (e[r] !== t[r])
        return !1;
    return !0;
  },
  fromNumberArray(e) {
    return Uint8Array.from(e);
  },
  fromBase64(e) {
    return Uint8Array.from(atob(e), (t) => t.charCodeAt(0));
  },
  fromUTF8(e) {
    return new TextEncoder().encode(e);
  },
  toBase64(e) {
    return btoa(wa.toISO88591(e));
  },
  fromISO88591(e) {
    return Uint8Array.from(e, (t) => t.charCodeAt(0) & 255);
  },
  toISO88591(e) {
    return Array.from(Uint16Array.from(e), (t) => String.fromCharCode(t)).join("");
  },
  fromHex(e) {
    const t = e.length % 2 === 0 ? e : e.slice(0, e.length - 1), r = [];
    for (let a = 0; a < t.length; a += 2) {
      const n = t[a], i = t[a + 1];
      if (!Kf.test(n) || !Kf.test(i))
        break;
      const s = Number.parseInt(`${n}${i}`, 16);
      r.push(s);
    }
    return Uint8Array.from(r);
  },
  toHex(e) {
    return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
  },
  toUTF8(e, t, r, a) {
    const n = r - t <= 20 ? Pl(e, t, r) : null;
    return n ?? Ll(e, t, r, a);
  },
  utf8ByteLength(e) {
    return new TextEncoder().encode(e).byteLength;
  },
  encodeUTF8Into(e, t, r) {
    const a = new TextEncoder().encode(t);
    return e.set(a, r), a.byteLength;
  },
  randomBytes: Oy,
  swap32(e) {
    if (e.length % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let t = 0; t < e.length; t += 4) {
      const r = e[t], a = e[t + 1], n = e[t + 2], i = e[t + 3];
      e[t] = i, e[t + 1] = n, e[t + 2] = a, e[t + 3] = r;
    }
    return e;
  }
};
var uc;
const Iy = typeof Buffer == "function" && ((uc = Buffer.prototype) == null ? void 0 : uc._isBuffer) !== !0, X = Iy ? ut : wa, cn = Symbol.for("@@mdb.bson.type");
class at {
  get [cn]() {
    return this._bsontype;
  }
  get [Yi]() {
    return ai;
  }
  [Symbol.for("nodejs.util.inspect.custom")](t, r, a) {
    return this.inspect(t, r, a);
  }
}
const ja = new Float64Array(1), Pe = new Uint8Array(ja.buffer, 0, 8);
ja[0] = -1;
const ds = Pe[7] === 0, we = {
  isBigEndian: ds,
  getNonnegativeInt32LE(e, t) {
    if (e[t + 3] > 127)
      throw new RangeError(`Size cannot be negative at offset: ${t}`);
    return e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24;
  },
  getInt32LE(e, t) {
    return e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24;
  },
  getUint32LE(e, t) {
    return e[t] + e[t + 1] * 256 + e[t + 2] * 65536 + e[t + 3] * 16777216;
  },
  getUint32BE(e, t) {
    return e[t + 3] + e[t + 2] * 256 + e[t + 1] * 65536 + e[t] * 16777216;
  },
  getBigInt64LE(e, t) {
    const r = BigInt(e[t + 4] + e[t + 5] * 256 + e[t + 6] * 65536 + (e[t + 7] << 24)), a = BigInt(e[t] + e[t + 1] * 256 + e[t + 2] * 65536 + e[t + 3] * 16777216);
    return (r << 32n) + a;
  },
  getFloat64LE: ds ? (e, t) => (Pe[7] = e[t], Pe[6] = e[t + 1], Pe[5] = e[t + 2], Pe[4] = e[t + 3], Pe[3] = e[t + 4], Pe[2] = e[t + 5], Pe[1] = e[t + 6], Pe[0] = e[t + 7], ja[0]) : (e, t) => (Pe[0] = e[t], Pe[1] = e[t + 1], Pe[2] = e[t + 2], Pe[3] = e[t + 3], Pe[4] = e[t + 4], Pe[5] = e[t + 5], Pe[6] = e[t + 6], Pe[7] = e[t + 7], ja[0]),
  setInt32BE(e, t, r) {
    return e[t + 3] = r, r >>>= 8, e[t + 2] = r, r >>>= 8, e[t + 1] = r, r >>>= 8, e[t] = r, 4;
  },
  setInt32LE(e, t, r) {
    return e[t] = r, r >>>= 8, e[t + 1] = r, r >>>= 8, e[t + 2] = r, r >>>= 8, e[t + 3] = r, 4;
  },
  setBigInt64LE(e, t, r) {
    const a = 0xffffffffn;
    let n = Number(r & a);
    e[t] = n, n >>= 8, e[t + 1] = n, n >>= 8, e[t + 2] = n, n >>= 8, e[t + 3] = n;
    let i = Number(r >> 32n & a);
    return e[t + 4] = i, i >>= 8, e[t + 5] = i, i >>= 8, e[t + 6] = i, i >>= 8, e[t + 7] = i, 8;
  },
  setFloat64LE: ds ? (e, t, r) => (ja[0] = r, e[t] = Pe[7], e[t + 1] = Pe[6], e[t + 2] = Pe[5], e[t + 3] = Pe[4], e[t + 4] = Pe[3], e[t + 5] = Pe[2], e[t + 6] = Pe[1], e[t + 7] = Pe[0], 8) : (e, t, r) => (ja[0] = r, e[t] = Pe[0], e[t + 1] = Pe[1], e[t + 2] = Pe[2], e[t + 3] = Pe[3], e[t + 4] = Pe[4], e[t + 5] = Pe[5], e[t + 6] = Pe[6], e[t + 7] = Pe[7], 8)
}, Ne = class Ne extends at {
  constructor(r, a) {
    super();
    pe(this, "buffer");
    pe(this, "sub_type");
    pe(this, "position");
    if (r != null && typeof r == "string" && !ArrayBuffer.isView(r) && !E0(r) && !Array.isArray(r))
      throw new J("Binary can only be constructed from Uint8Array or number[]");
    this.sub_type = (a ?? Ne.BSON_BINARY_SUBTYPE_DEFAULT) & 255, r == null ? (this.buffer = X.allocate(Ne.BUFFER_SIZE), this.position = 0) : (this.buffer = Array.isArray(r) ? X.fromNumberArray(r) : X.toLocalBufferType(r), this.position = this.buffer.byteLength);
  }
  get _bsontype() {
    return "Binary";
  }
  put(r) {
    if (typeof r == "string" && r.length !== 1)
      throw new J("only accepts single character String");
    if (typeof r != "number" && r.length !== 1)
      throw new J("only accepts single character Uint8Array or Array");
    let a;
    if (typeof r == "string" ? a = r.charCodeAt(0) : typeof r == "number" ? a = r : a = r[0], a < 0 || a > 255)
      throw new J("only accepts number in a valid unsigned byte range 0-255");
    if (this.buffer.byteLength > this.position)
      this.buffer[this.position++] = a;
    else {
      const n = X.allocate(Ne.BUFFER_SIZE + this.buffer.length);
      n.set(this.buffer, 0), this.buffer = n, this.buffer[this.position++] = a;
    }
  }
  write(r, a) {
    if (a = typeof a == "number" ? a : this.position, this.buffer.byteLength < a + r.length) {
      const n = X.allocate(this.buffer.byteLength + r.length);
      n.set(this.buffer, 0), this.buffer = n;
    }
    if (ArrayBuffer.isView(r))
      this.buffer.set(X.toLocalBufferType(r), a), this.position = a + r.byteLength > this.position ? a + r.length : this.position;
    else if (typeof r == "string")
      throw new J("input cannot be string");
  }
  read(r, a) {
    a = a && a > 0 ? a : this.position;
    const n = r + a;
    return this.buffer.subarray(r, n > this.position ? this.position : n);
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
  toString(r) {
    return r === "hex" ? X.toHex(this.buffer.subarray(0, this.position)) : r === "base64" ? X.toBase64(this.buffer.subarray(0, this.position)) : r === "utf8" || r === "utf-8" ? X.toUTF8(this.buffer, 0, this.position, !1) : X.toUTF8(this.buffer, 0, this.position, !1);
  }
  toExtendedJSON(r) {
    r = r || {}, this.sub_type === Ne.SUBTYPE_VECTOR && Pt(this);
    const a = X.toBase64(this.buffer), n = Number(this.sub_type).toString(16);
    return r.legacy ? {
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
      return new Cr(this.buffer.subarray(0, this.position));
    throw new J(`Binary sub_type "${this.sub_type}" (${typeof this.sub_type}) is not supported for converting to UUID. Only 0x${Ne.SUBTYPE_UUID.toString(16).padStart(2, "0")} is currently supported.`);
  }
  static createFromHexString(r, a) {
    return new Ne(X.fromHex(r), a);
  }
  static createFromBase64(r, a) {
    return new Ne(X.fromBase64(r), a);
  }
  static fromExtendedJSON(r, a) {
    a = a || {};
    let n, i;
    if ("$binary" in r ? a.legacy && typeof r.$binary == "string" && "$type" in r ? (i = r.$type ? parseInt(r.$type, 16) : 0, n = X.fromBase64(r.$binary)) : typeof r.$binary != "string" && (i = r.$binary.subType ? parseInt(r.$binary.subType, 16) : 0, n = X.fromBase64(r.$binary.base64)) : "$uuid" in r && (i = 4, n = Cr.bytesFromString(r.$uuid)), !n)
      throw new J(`Unexpected Binary Extended JSON format ${JSON.stringify(r)}`);
    return i === b0 ? new Cr(n) : new Ne(n, i);
  }
  inspect(r, a, n) {
    n ?? (n = tt);
    const i = X.toBase64(this.buffer.subarray(0, this.position)), s = n(i, a), f = n(this.sub_type, a);
    return `Binary.createFromBase64(${s}, ${f})`;
  }
  toInt8Array() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.Int8)
      throw new J("Binary datatype field is not Int8");
    return Pt(this), new Int8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toFloat32Array() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.Float32)
      throw new J("Binary datatype field is not Float32");
    Pt(this);
    const r = new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
    return we.isBigEndian && X.swap32(r), new Float32Array(r.buffer);
  }
  toPackedBits() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    return Pt(this), new Uint8Array(this.buffer.buffer.slice(this.buffer.byteOffset + 2, this.buffer.byteOffset + this.position));
  }
  toBits() {
    if (this.sub_type !== Ne.SUBTYPE_VECTOR)
      throw new J("Binary sub_type is not Vector");
    if (this.buffer[0] !== Ne.VECTOR_TYPE.PackedBit)
      throw new J("Binary datatype field is not packed bit");
    Pt(this);
    const a = (this.length() - 2) * 8 - this.buffer[1], n = new Int8Array(a);
    for (let i = 0; i < n.length; i++) {
      const s = i / 8 | 0, f = this.buffer[s + 2], c = 7 - i % 8, o = f >> c & 1;
      n[i] = o;
    }
    return n;
  }
  static fromInt8Array(r) {
    const a = X.allocate(r.byteLength + 2);
    a[0] = Ne.VECTOR_TYPE.Int8, a[1] = 0;
    const n = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
    a.set(n, 2);
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Pt(i), i;
  }
  static fromFloat32Array(r) {
    const a = X.allocate(r.byteLength + 2);
    a[0] = Ne.VECTOR_TYPE.Float32, a[1] = 0;
    const n = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
    a.set(n, 2), we.isBigEndian && X.swap32(new Uint8Array(a.buffer, 2));
    const i = new this(a, this.SUBTYPE_VECTOR);
    return Pt(i), i;
  }
  static fromPackedBits(r, a = 0) {
    const n = X.allocate(r.byteLength + 2);
    n[0] = Ne.VECTOR_TYPE.PackedBit, n[1] = a, n.set(r, 2);
    const i = new this(n, this.SUBTYPE_VECTOR);
    return Pt(i), i;
  }
  static fromBits(r) {
    const a = r.length + 7 >>> 3, n = new Uint8Array(a + 2);
    n[0] = Ne.VECTOR_TYPE.PackedBit;
    const i = r.length % 8;
    n[1] = i === 0 ? 0 : 8 - i;
    for (let s = 0; s < r.length; s++) {
      const f = s >>> 3, c = r[s];
      if (c !== 0 && c !== 1)
        throw new J(`Invalid bit value at ${s}: must be 0 or 1, found ${r[s]}`);
      if (c === 0)
        continue;
      const o = 7 - s % 8;
      n[f + 2] |= c << o;
    }
    return new this(n, Ne.SUBTYPE_VECTOR);
  }
};
pe(Ne, "BSON_BINARY_SUBTYPE_DEFAULT", 0), pe(Ne, "BUFFER_SIZE", 256), pe(Ne, "SUBTYPE_DEFAULT", 0), pe(Ne, "SUBTYPE_FUNCTION", 1), pe(Ne, "SUBTYPE_BYTE_ARRAY", 2), pe(Ne, "SUBTYPE_UUID_OLD", 3), pe(Ne, "SUBTYPE_UUID", 4), pe(Ne, "SUBTYPE_MD5", 5), pe(Ne, "SUBTYPE_ENCRYPTED", 6), pe(Ne, "SUBTYPE_COLUMN", 7), pe(Ne, "SUBTYPE_SENSITIVE", 8), pe(Ne, "SUBTYPE_VECTOR", 9), pe(Ne, "SUBTYPE_USER_DEFINED", 128), pe(Ne, "VECTOR_TYPE", Object.freeze({
  Int8: 3,
  Float32: 39,
  PackedBit: 16
}));
let lr = Ne;
function Pt(e) {
  if (e.sub_type !== lr.SUBTYPE_VECTOR)
    return;
  const t = e.position, r = e.buffer[0], a = e.buffer[1];
  if ((r === lr.VECTOR_TYPE.Float32 || r === lr.VECTOR_TYPE.Int8) && a !== 0)
    throw new J("Invalid Vector: padding must be zero for int8 and float32 vectors");
  if (r === lr.VECTOR_TYPE.Float32 && t !== 0 && t - 2 !== 0 && (t - 2) % 4 !== 0)
    throw new J("Invalid Vector: Float32 vector must contain a multiple of 4 bytes");
  if (r === lr.VECTOR_TYPE.PackedBit && a !== 0 && t === 2)
    throw new J("Invalid Vector: padding must be zero for packed bit vectors that are empty");
  if (r === lr.VECTOR_TYPE.PackedBit && a > 7)
    throw new J(`Invalid Vector: padding must be a value between 0 and 7. found: ${a}`);
}
const ps = 16, Ny = /^[0-9A-F]{32}$/i, By = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
class Cr extends lr {
  constructor(t) {
    let r;
    if (t == null)
      r = Cr.generate();
    else if (t instanceof Cr)
      r = X.toLocalBufferType(new Uint8Array(t.buffer));
    else if (ArrayBuffer.isView(t) && t.byteLength === ps)
      r = X.toLocalBufferType(t);
    else if (typeof t == "string")
      r = Cr.bytesFromString(t);
    else
      throw new J("Argument passed in UUID constructor must be a UUID, a 16 byte Buffer or a 32/36 character hex string (dashes excluded/included, format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).");
    super(r, b0);
  }
  get id() {
    return this.buffer;
  }
  set id(t) {
    this.buffer = t;
  }
  toHexString(t = !0) {
    return t ? [
      X.toHex(this.buffer.subarray(0, 4)),
      X.toHex(this.buffer.subarray(4, 6)),
      X.toHex(this.buffer.subarray(6, 8)),
      X.toHex(this.buffer.subarray(8, 10)),
      X.toHex(this.buffer.subarray(10, 16))
    ].join("-") : X.toHex(this.buffer);
  }
  toString(t) {
    return t === "hex" ? X.toHex(this.id) : t === "base64" ? X.toBase64(this.id) : this.toHexString();
  }
  toJSON() {
    return this.toHexString();
  }
  equals(t) {
    if (!t)
      return !1;
    if (t instanceof Cr)
      return X.equals(t.id, this.id);
    try {
      return X.equals(new Cr(t).id, this.id);
    } catch {
      return !1;
    }
  }
  toBinary() {
    return new lr(this.id, lr.SUBTYPE_UUID);
  }
  static generate() {
    const t = X.randomBytes(ps);
    return t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128, t;
  }
  static isValid(t) {
    return t ? typeof t == "string" ? Cr.isValidUUIDString(t) : rn(t) ? t.byteLength === ps : t._bsontype === "Binary" && t.sub_type === this.SUBTYPE_UUID && t.buffer.byteLength === 16 : !1;
  }
  static createFromHexString(t) {
    const r = Cr.bytesFromString(t);
    return new Cr(r);
  }
  static createFromBase64(t) {
    return new Cr(X.fromBase64(t));
  }
  static bytesFromString(t) {
    if (!Cr.isValidUUIDString(t))
      throw new J("UUID string representation must be 32 hex digits or canonical hyphenated representation");
    return X.fromHex(t.replace(/-/g, ""));
  }
  static isValidUUIDString(t) {
    return Ny.test(t) || By.test(t);
  }
  inspect(t, r, a) {
    return a ?? (a = tt), `new UUID(${a(this.toHexString(), r)})`;
  }
}
class oa extends at {
  constructor(r, a) {
    super();
    pe(this, "code");
    pe(this, "scope");
    this.code = r.toString(), this.scope = a ?? null;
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
  static fromExtendedJSON(r) {
    return new oa(r.$code, r.$scope);
  }
  inspect(r, a, n) {
    n ?? (n = tt);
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
class Xt extends at {
  constructor(r, a, n, i) {
    super();
    pe(this, "collection");
    pe(this, "oid");
    pe(this, "db");
    pe(this, "fields");
    const s = r.split(".");
    s.length === 2 && (n = s.shift(), r = s.shift()), this.collection = r, this.oid = a, this.db = n, this.fields = i || {};
  }
  get _bsontype() {
    return "DBRef";
  }
  get namespace() {
    return this.collection;
  }
  set namespace(r) {
    this.collection = r;
  }
  toJSON() {
    const r = Object.assign({
      $ref: this.collection,
      $id: this.oid
    }, this.fields);
    return this.db != null && (r.$db = this.db), r;
  }
  toExtendedJSON(r) {
    r = r || {};
    let a = {
      $ref: this.collection,
      $id: this.oid
    };
    return r.legacy || (this.db && (a.$db = this.db), a = Object.assign(a, this.fields)), a;
  }
  static fromExtendedJSON(r) {
    const a = Object.assign({}, r);
    return delete a.$ref, delete a.$id, delete a.$db, new Xt(r.$ref, r.$id, r.$db, a);
  }
  inspect(r, a, n) {
    n ?? (n = tt);
    const i = [
      n(this.namespace, a),
      n(this.oid, a),
      ...this.db ? [n(this.db, a)] : [],
      ...Object.keys(this.fields).length > 0 ? [n(this.fields, a)] : []
    ];
    return i[1] = n === tt ? `new ObjectId(${i[1]})` : i[1], `new DBRef(${i.join(", ")})`;
  }
}
function Ul(e) {
  if (e === "")
    return e;
  let t = 0;
  const r = e[t] === "-", a = e[t] === "+";
  (a || r) && (t += 1);
  let n = !1;
  for (; t < e.length && e[t] === "0"; ++t)
    n = !0;
  return n ? `${r ? "-" : ""}${e.length === t ? "0" : e.slice(t)}` : a ? e.slice(1) : e;
}
function Dy(e, t) {
  t = t ?? 10;
  const r = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, t);
  return new RegExp(`[^-+${r}]`, "i").test(e) ? !1 : e;
}
let lt;
try {
  lt = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
} catch {
}
const Jf = 65536, Ry = 1 << 24, Xa = Jf * Jf, Wl = Xa * Xa, qf = Wl / 2, Zf = {}, Qf = {}, Ly = 20, Py = /^(\+?0|(\+|-)?[1-9][0-9]*)$/, K = class K extends at {
  constructor(r = 0, a, n) {
    super();
    pe(this, "high");
    pe(this, "low");
    pe(this, "unsigned");
    const i = typeof a == "boolean" ? a : !!n, s = typeof a == "number" ? a : 0, f = typeof r == "string" ? K.fromString(r, i) : typeof r == "bigint" ? K.fromBigInt(r, i) : { low: r | 0, high: s | 0, unsigned: i };
    this.low = f.low, this.high = f.high, this.unsigned = f.unsigned;
  }
  get _bsontype() {
    return "Long";
  }
  get __isLong__() {
    return !0;
  }
  static fromBits(r, a, n) {
    return new K(r, a, n);
  }
  static fromInt(r, a) {
    let n, i, s;
    return a ? (r >>>= 0, (s = 0 <= r && r < 256) && (i = Qf[r], i) ? i : (n = K.fromBits(r, (r | 0) < 0 ? -1 : 0, !0), s && (Qf[r] = n), n)) : (r |= 0, (s = -128 <= r && r < 128) && (i = Zf[r], i) ? i : (n = K.fromBits(r, r < 0 ? -1 : 0, !1), s && (Zf[r] = n), n));
  }
  static fromNumber(r, a) {
    if (isNaN(r))
      return a ? K.UZERO : K.ZERO;
    if (a) {
      if (r < 0)
        return K.UZERO;
      if (r >= Wl)
        return K.MAX_UNSIGNED_VALUE;
    } else {
      if (r <= -qf)
        return K.MIN_VALUE;
      if (r + 1 >= qf)
        return K.MAX_VALUE;
    }
    return r < 0 ? K.fromNumber(-r, a).neg() : K.fromBits(r % Xa | 0, r / Xa | 0, a);
  }
  static fromBigInt(r, a) {
    const n = 0xffffffffn, i = 32n;
    return new K(Number(r & n), Number(r >> i & n), a);
  }
  static _fromString(r, a, n) {
    if (r.length === 0)
      throw new J("empty string");
    if (n < 2 || 36 < n)
      throw new J("radix");
    let i;
    if ((i = r.indexOf("-")) > 0)
      throw new J("interior hyphen");
    if (i === 0)
      return K._fromString(r.substring(1), a, n).neg();
    const s = K.fromNumber(Math.pow(n, 8));
    let f = K.ZERO;
    for (let c = 0; c < r.length; c += 8) {
      const o = Math.min(8, r.length - c), l = parseInt(r.substring(c, c + o), n);
      if (o < 8) {
        const h = K.fromNumber(Math.pow(n, o));
        f = f.mul(h).add(K.fromNumber(l));
      } else
        f = f.mul(s), f = f.add(K.fromNumber(l));
    }
    return f.unsigned = a, f;
  }
  static fromStringStrict(r, a, n) {
    let i = !1;
    if (typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), r.trim() !== r)
      throw new J(`Input: '${r}' contains leading and/or trailing whitespace`);
    if (!Dy(r, n))
      throw new J(`Input: '${r}' contains invalid characters for radix: ${n}`);
    const s = Ul(r), f = K._fromString(s, i, n);
    if (f.toString(n).toLowerCase() !== s.toLowerCase())
      throw new J(`Input: ${r} is not representable as ${f.unsigned ? "an unsigned" : "a signed"} 64-bit Long ${n != null ? `with radix: ${n}` : ""}`);
    return f;
  }
  static fromString(r, a, n) {
    let i = !1;
    return typeof a == "number" ? (n = a, a = !1) : i = !!a, n ?? (n = 10), r === "NaN" && n < 24 || (r === "Infinity" || r === "+Infinity" || r === "-Infinity") && n < 35 ? K.ZERO : K._fromString(r, i, n);
  }
  static fromBytes(r, a, n) {
    return n ? K.fromBytesLE(r, a) : K.fromBytesBE(r, a);
  }
  static fromBytesLE(r, a) {
    return new K(r[0] | r[1] << 8 | r[2] << 16 | r[3] << 24, r[4] | r[5] << 8 | r[6] << 16 | r[7] << 24, a);
  }
  static fromBytesBE(r, a) {
    return new K(r[4] << 24 | r[5] << 16 | r[6] << 8 | r[7], r[0] << 24 | r[1] << 16 | r[2] << 8 | r[3], a);
  }
  static isLong(r) {
    return r != null && typeof r == "object" && "__isLong__" in r && r.__isLong__ === !0;
  }
  static fromValue(r, a) {
    return typeof r == "number" ? K.fromNumber(r, a) : typeof r == "string" ? K.fromString(r, a) : K.fromBits(r.low, r.high, typeof a == "boolean" ? a : r.unsigned);
  }
  add(r) {
    K.isLong(r) || (r = K.fromValue(r));
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, f = r.high >>> 16, c = r.high & 65535, o = r.low >>> 16, l = r.low & 65535;
    let h = 0, u = 0, x = 0, p = 0;
    return p += s + l, x += p >>> 16, p &= 65535, x += i + o, u += x >>> 16, x &= 65535, u += n + c, h += u >>> 16, u &= 65535, h += a + f, h &= 65535, K.fromBits(x << 16 | p, h << 16 | u, this.unsigned);
  }
  and(r) {
    return K.isLong(r) || (r = K.fromValue(r)), K.fromBits(this.low & r.low, this.high & r.high, this.unsigned);
  }
  compare(r) {
    if (K.isLong(r) || (r = K.fromValue(r)), this.eq(r))
      return 0;
    const a = this.isNegative(), n = r.isNegative();
    return a && !n ? -1 : !a && n ? 1 : this.unsigned ? r.high >>> 0 > this.high >>> 0 || r.high === this.high && r.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(r).isNegative() ? -1 : 1;
  }
  comp(r) {
    return this.compare(r);
  }
  divide(r) {
    if (K.isLong(r) || (r = K.fromValue(r)), r.isZero())
      throw new J("division by zero");
    if (lt) {
      if (!this.unsigned && this.high === -2147483648 && r.low === -1 && r.high === -1)
        return this;
      const s = (this.unsigned ? lt.div_u : lt.div_s)(this.low, this.high, r.low, r.high);
      return K.fromBits(s, lt.get_high(), this.unsigned);
    }
    if (this.isZero())
      return this.unsigned ? K.UZERO : K.ZERO;
    let a, n, i;
    if (this.unsigned) {
      if (r.unsigned || (r = r.toUnsigned()), r.gt(this))
        return K.UZERO;
      if (r.gt(this.shru(1)))
        return K.UONE;
      i = K.UZERO;
    } else {
      if (this.eq(K.MIN_VALUE))
        return r.eq(K.ONE) || r.eq(K.NEG_ONE) ? K.MIN_VALUE : r.eq(K.MIN_VALUE) ? K.ONE : (a = this.shr(1).div(r).shl(1), a.eq(K.ZERO) ? r.isNegative() ? K.ONE : K.NEG_ONE : (n = this.sub(r.mul(a)), i = a.add(n.div(r)), i));
      if (r.eq(K.MIN_VALUE))
        return this.unsigned ? K.UZERO : K.ZERO;
      if (this.isNegative())
        return r.isNegative() ? this.neg().div(r.neg()) : this.neg().div(r).neg();
      if (r.isNegative())
        return this.div(r.neg()).neg();
      i = K.ZERO;
    }
    for (n = this; n.gte(r); ) {
      a = Math.max(1, Math.floor(n.toNumber() / r.toNumber()));
      const s = Math.ceil(Math.log(a) / Math.LN2), f = s <= 48 ? 1 : Math.pow(2, s - 48);
      let c = K.fromNumber(a), o = c.mul(r);
      for (; o.isNegative() || o.gt(n); )
        a -= f, c = K.fromNumber(a, this.unsigned), o = c.mul(r);
      c.isZero() && (c = K.ONE), i = i.add(c), n = n.sub(o);
    }
    return i;
  }
  div(r) {
    return this.divide(r);
  }
  equals(r) {
    return K.isLong(r) || (r = K.fromValue(r)), this.unsigned !== r.unsigned && this.high >>> 31 === 1 && r.high >>> 31 === 1 ? !1 : this.high === r.high && this.low === r.low;
  }
  eq(r) {
    return this.equals(r);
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
    const r = this.high !== 0 ? this.high : this.low;
    let a;
    for (a = 31; a > 0 && !(r & 1 << a); a--)
      ;
    return this.high !== 0 ? a + 33 : a + 1;
  }
  greaterThan(r) {
    return this.comp(r) > 0;
  }
  gt(r) {
    return this.greaterThan(r);
  }
  greaterThanOrEqual(r) {
    return this.comp(r) >= 0;
  }
  gte(r) {
    return this.greaterThanOrEqual(r);
  }
  ge(r) {
    return this.greaterThanOrEqual(r);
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
  lessThan(r) {
    return this.comp(r) < 0;
  }
  lt(r) {
    return this.lessThan(r);
  }
  lessThanOrEqual(r) {
    return this.comp(r) <= 0;
  }
  lte(r) {
    return this.lessThanOrEqual(r);
  }
  modulo(r) {
    if (K.isLong(r) || (r = K.fromValue(r)), lt) {
      const a = (this.unsigned ? lt.rem_u : lt.rem_s)(this.low, this.high, r.low, r.high);
      return K.fromBits(a, lt.get_high(), this.unsigned);
    }
    return this.sub(this.div(r).mul(r));
  }
  mod(r) {
    return this.modulo(r);
  }
  rem(r) {
    return this.modulo(r);
  }
  multiply(r) {
    if (this.isZero())
      return K.ZERO;
    if (K.isLong(r) || (r = K.fromValue(r)), lt) {
      const d = lt.mul(this.low, this.high, r.low, r.high);
      return K.fromBits(d, lt.get_high(), this.unsigned);
    }
    if (r.isZero())
      return K.ZERO;
    if (this.eq(K.MIN_VALUE))
      return r.isOdd() ? K.MIN_VALUE : K.ZERO;
    if (r.eq(K.MIN_VALUE))
      return this.isOdd() ? K.MIN_VALUE : K.ZERO;
    if (this.isNegative())
      return r.isNegative() ? this.neg().mul(r.neg()) : this.neg().mul(r).neg();
    if (r.isNegative())
      return this.mul(r.neg()).neg();
    if (this.lt(K.TWO_PWR_24) && r.lt(K.TWO_PWR_24))
      return K.fromNumber(this.toNumber() * r.toNumber(), this.unsigned);
    const a = this.high >>> 16, n = this.high & 65535, i = this.low >>> 16, s = this.low & 65535, f = r.high >>> 16, c = r.high & 65535, o = r.low >>> 16, l = r.low & 65535;
    let h = 0, u = 0, x = 0, p = 0;
    return p += s * l, x += p >>> 16, p &= 65535, x += i * l, u += x >>> 16, x &= 65535, x += s * o, u += x >>> 16, x &= 65535, u += n * l, h += u >>> 16, u &= 65535, u += i * o, h += u >>> 16, u &= 65535, u += s * c, h += u >>> 16, u &= 65535, h += a * l + n * o + i * c + s * f, h &= 65535, K.fromBits(x << 16 | p, h << 16 | u, this.unsigned);
  }
  mul(r) {
    return this.multiply(r);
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
  notEquals(r) {
    return !this.equals(r);
  }
  neq(r) {
    return this.notEquals(r);
  }
  ne(r) {
    return this.notEquals(r);
  }
  or(r) {
    return K.isLong(r) || (r = K.fromValue(r)), K.fromBits(this.low | r.low, this.high | r.high, this.unsigned);
  }
  shiftLeft(r) {
    return K.isLong(r) && (r = r.toInt()), (r &= 63) === 0 ? this : r < 32 ? K.fromBits(this.low << r, this.high << r | this.low >>> 32 - r, this.unsigned) : K.fromBits(0, this.low << r - 32, this.unsigned);
  }
  shl(r) {
    return this.shiftLeft(r);
  }
  shiftRight(r) {
    return K.isLong(r) && (r = r.toInt()), (r &= 63) === 0 ? this : r < 32 ? K.fromBits(this.low >>> r | this.high << 32 - r, this.high >> r, this.unsigned) : K.fromBits(this.high >> r - 32, this.high >= 0 ? 0 : -1, this.unsigned);
  }
  shr(r) {
    return this.shiftRight(r);
  }
  shiftRightUnsigned(r) {
    if (K.isLong(r) && (r = r.toInt()), r &= 63, r === 0)
      return this;
    {
      const a = this.high;
      if (r < 32) {
        const n = this.low;
        return K.fromBits(n >>> r | a << 32 - r, a >>> r, this.unsigned);
      } else return r === 32 ? K.fromBits(a, 0, this.unsigned) : K.fromBits(a >>> r - 32, 0, this.unsigned);
    }
  }
  shr_u(r) {
    return this.shiftRightUnsigned(r);
  }
  shru(r) {
    return this.shiftRightUnsigned(r);
  }
  subtract(r) {
    return K.isLong(r) || (r = K.fromValue(r)), this.add(r.neg());
  }
  sub(r) {
    return this.subtract(r);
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
  toBytes(r) {
    return r ? this.toBytesLE() : this.toBytesBE();
  }
  toBytesLE() {
    const r = this.high, a = this.low;
    return [
      a & 255,
      a >>> 8 & 255,
      a >>> 16 & 255,
      a >>> 24,
      r & 255,
      r >>> 8 & 255,
      r >>> 16 & 255,
      r >>> 24
    ];
  }
  toBytesBE() {
    const r = this.high, a = this.low;
    return [
      r >>> 24,
      r >>> 16 & 255,
      r >>> 8 & 255,
      r & 255,
      a >>> 24,
      a >>> 16 & 255,
      a >>> 8 & 255,
      a & 255
    ];
  }
  toSigned() {
    return this.unsigned ? K.fromBits(this.low, this.high, !1) : this;
  }
  toString(r) {
    if (r = r || 10, r < 2 || 36 < r)
      throw new J("radix");
    if (this.isZero())
      return "0";
    if (this.isNegative())
      if (this.eq(K.MIN_VALUE)) {
        const s = K.fromNumber(r), f = this.div(s), c = f.mul(s).sub(this);
        return f.toString(r) + c.toInt().toString(r);
      } else
        return "-" + this.neg().toString(r);
    const a = K.fromNumber(Math.pow(r, 6), this.unsigned);
    let n = this, i = "";
    for (; ; ) {
      const s = n.div(a);
      let c = (n.sub(s.mul(a)).toInt() >>> 0).toString(r);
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
  xor(r) {
    return K.isLong(r) || (r = K.fromValue(r)), K.fromBits(this.low ^ r.low, this.high ^ r.high, this.unsigned);
  }
  eqz() {
    return this.isZero();
  }
  le(r) {
    return this.lessThanOrEqual(r);
  }
  toExtendedJSON(r) {
    return r && r.relaxed ? this.toNumber() : { $numberLong: this.toString() };
  }
  static fromExtendedJSON(r, a) {
    const { useBigInt64: n = !1, relaxed: i = !0 } = { ...a };
    if (r.$numberLong.length > Ly)
      throw new J("$numberLong string is too long");
    if (!Py.test(r.$numberLong))
      throw new J(`$numberLong string "${r.$numberLong}" is in an invalid format`);
    if (n) {
      const f = BigInt(r.$numberLong);
      return BigInt.asIntN(64, f);
    }
    const s = K.fromString(r.$numberLong);
    return i ? s.toNumber() : s;
  }
  inspect(r, a, n) {
    n ?? (n = tt);
    const i = n(this.toString(), a), s = this.unsigned ? `, ${n(this.unsigned, a)}` : "";
    return `new Long(${i}${s})`;
  }
};
pe(K, "TWO_PWR_24", K.fromInt(Ry)), pe(K, "MAX_UNSIGNED_VALUE", K.fromBits(-1, -1, !0)), pe(K, "ZERO", K.fromInt(0)), pe(K, "UZERO", K.fromInt(0, !0)), pe(K, "ONE", K.fromInt(1)), pe(K, "UONE", K.fromInt(1, !0)), pe(K, "NEG_ONE", K.fromInt(-1)), pe(K, "MAX_VALUE", K.fromBits(-1, 2147483647, !1)), pe(K, "MIN_VALUE", K.fromBits(0, -2147483648, !1));
let me = K;
const My = /^(\+|-)?(\d+|(\d*\.\d*))?(E|e)?([-+])?(\d+)?$/, Uy = /^(\+|-)?(Infinity|inf)$/i, Wy = /^(\+|-)?NaN$/i, Wa = 6111, wn = -6176, ec = 6176, rc = 34, gs = X.fromNumberArray([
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
].reverse()), tc = X.fromNumberArray([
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
].reverse()), ac = X.fromNumberArray([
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
].reverse()), Hy = /^([-+])?(\d+)?$/, Vy = 31, nc = 16383, $y = 30, zy = 31;
function ic(e) {
  return !isNaN(parseInt(e, 10));
}
function Gy(e) {
  const t = me.fromNumber(1e9);
  let r = me.fromNumber(0);
  if (!e.parts[0] && !e.parts[1] && !e.parts[2] && !e.parts[3])
    return { quotient: e, rem: r };
  for (let a = 0; a <= 3; a++)
    r = r.shiftLeft(32), r = r.add(new me(e.parts[a], 0)), e.parts[a] = r.div(t).low, r = r.modulo(t);
  return { quotient: e, rem: r };
}
function jy(e, t) {
  if (!e && !t)
    return { high: me.fromNumber(0), low: me.fromNumber(0) };
  const r = e.shiftRightUnsigned(32), a = new me(e.getLowBits(), 0), n = t.shiftRightUnsigned(32), i = new me(t.getLowBits(), 0);
  let s = r.multiply(n), f = r.multiply(i);
  const c = a.multiply(n);
  let o = a.multiply(i);
  return s = s.add(f.shiftRightUnsigned(32)), f = new me(f.getLowBits(), 0).add(c).add(o.shiftRightUnsigned(32)), s = s.add(f.shiftRightUnsigned(32)), o = f.shiftLeft(32).add(new me(o.getLowBits(), 0)), { high: s, low: o };
}
function Xy(e, t) {
  const r = e.high >>> 0, a = t.high >>> 0;
  if (r < a)
    return !0;
  if (r === a) {
    const n = e.low >>> 0, i = t.low >>> 0;
    if (n < i)
      return !0;
  }
  return !1;
}
function vt(e, t) {
  throw new J(`"${e}" is not a valid Decimal128 string - ${t}`);
}
class Wr extends at {
  constructor(r) {
    super();
    pe(this, "bytes");
    if (typeof r == "string")
      this.bytes = Wr.fromString(r).bytes;
    else if (r instanceof Uint8Array || rn(r)) {
      if (r.byteLength !== 16)
        throw new J("Decimal128 must take a Buffer of 16 bytes");
      this.bytes = r;
    } else
      throw new J("Decimal128 must take a Buffer or string");
  }
  get _bsontype() {
    return "Decimal128";
  }
  static fromString(r) {
    return Wr._fromString(r, { allowRounding: !1 });
  }
  static fromStringWithRounding(r) {
    return Wr._fromString(r, { allowRounding: !0 });
  }
  static _fromString(r, a) {
    let n = !1, i = !1, s = !1, f = !1, c = 0, o = 0, l = 0, h = 0, u = 0;
    const x = [0];
    let p = 0, d = 0, g = 0, w = 0, E = new me(0, 0), v = new me(0, 0), N = 0, S = 0;
    if (r.length >= 7e3)
      throw new J("" + r + " not a valid Decimal128 string");
    const I = r.match(My), k = r.match(Uy), U = r.match(Wy);
    if (!I && !k && !U || r.length === 0)
      throw new J("" + r + " not a valid Decimal128 string");
    if (I) {
      const B = I[2], Y = I[4], he = I[5], W = I[6];
      Y && W === void 0 && vt(r, "missing exponent power"), Y && B === void 0 && vt(r, "missing exponent base"), Y === void 0 && (he || W) && vt(r, "missing e before exponent");
    }
    if ((r[S] === "+" || r[S] === "-") && (i = !0, n = r[S++] === "-"), !ic(r[S]) && r[S] !== ".") {
      if (r[S] === "i" || r[S] === "I")
        return new Wr(n ? tc : ac);
      if (r[S] === "N")
        return new Wr(gs);
    }
    for (; ic(r[S]) || r[S] === "."; ) {
      if (r[S] === ".") {
        s && vt(r, "contains multiple periods"), s = !0, S = S + 1;
        continue;
      }
      p < rc && (r[S] !== "0" || f) && (f || (u = o), f = !0, x[d++] = parseInt(r[S], 10), p = p + 1), f && (l = l + 1), s && (h = h + 1), o = o + 1, S = S + 1;
    }
    if (s && !o)
      throw new J("" + r + " not a valid Decimal128 string");
    if (r[S] === "e" || r[S] === "E") {
      const B = r.substr(++S).match(Hy);
      if (!B || !B[2])
        return new Wr(gs);
      w = parseInt(B[0], 10), S = S + B[0].length;
    }
    if (r[S])
      return new Wr(gs);
    if (!p)
      x[0] = 0, l = 1, p = 1, c = 0;
    else if (g = p - 1, c = l, c !== 1)
      for (; r[u + c - 1 + Number(i) + Number(s)] === "0"; )
        c = c - 1;
    for (w <= h && h > w + 16384 ? w = wn : w = w - h; w > Wa; ) {
      if (g = g + 1, g >= rc) {
        if (c === 0) {
          w = Wa;
          break;
        }
        vt(r, "overflow");
      }
      w = w - 1;
    }
    if (a.allowRounding) {
      for (; w < wn || p < l; ) {
        if (g === 0 && c < p) {
          w = wn, c = 0;
          break;
        }
        if (p < l ? l = l - 1 : g = g - 1, w < Wa)
          w = w + 1;
        else {
          if (x.join("").match(/^0+$/)) {
            w = Wa;
            break;
          }
          vt(r, "overflow");
        }
      }
      if (g + 1 < c) {
        let B = o;
        s && (u = u + 1, B = B + 1), i && (u = u + 1, B = B + 1);
        const Y = parseInt(r[u + g + 1], 10);
        let he = 0;
        if (Y >= 5 && (he = 1, Y === 5)) {
          he = x[g] % 2 === 1 ? 1 : 0;
          for (let W = u + g + 2; W < B; W++)
            if (parseInt(r[W], 10)) {
              he = 1;
              break;
            }
        }
        if (he) {
          let W = g;
          for (; W >= 0 && ++x[W] > 9; W--)
            if (x[W] = 0, W === 0)
              if (w < Wa)
                w = w + 1, x[W] = 1;
              else
                return new Wr(n ? tc : ac);
        }
      }
    } else {
      for (; w < wn || p < l; ) {
        if (g === 0) {
          if (c === 0) {
            w = wn;
            break;
          }
          vt(r, "exponent underflow");
        }
        p < l ? (r[l - 1 + Number(i) + Number(s)] !== "0" && c !== 0 && vt(r, "inexact rounding"), l = l - 1) : (x[g] !== 0 && vt(r, "inexact rounding"), g = g - 1), w < Wa ? w = w + 1 : vt(r, "overflow");
      }
      g + 1 < c && (s && (u = u + 1), i && (u = u + 1), parseInt(r[u + g + 1], 10) !== 0 && vt(r, "inexact rounding"));
    }
    if (E = me.fromNumber(0), v = me.fromNumber(0), c === 0)
      E = me.fromNumber(0), v = me.fromNumber(0);
    else if (g < 17) {
      let B = 0;
      for (v = me.fromNumber(x[B++]), E = new me(0, 0); B <= g; B++)
        v = v.multiply(me.fromNumber(10)), v = v.add(me.fromNumber(x[B]));
    } else {
      let B = 0;
      for (E = me.fromNumber(x[B++]); B <= g - 17; B++)
        E = E.multiply(me.fromNumber(10)), E = E.add(me.fromNumber(x[B]));
      for (v = me.fromNumber(x[B++]); B <= g; B++)
        v = v.multiply(me.fromNumber(10)), v = v.add(me.fromNumber(x[B]));
    }
    const C = jy(E, me.fromString("100000000000000000"));
    C.low = C.low.add(v), Xy(C.low, v) && (C.high = C.high.add(me.fromNumber(1))), N = w + ec;
    const D = { low: me.fromNumber(0), high: me.fromNumber(0) };
    C.high.shiftRightUnsigned(49).and(me.fromNumber(1)).equals(me.fromNumber(1)) ? (D.high = D.high.or(me.fromNumber(3).shiftLeft(61)), D.high = D.high.or(me.fromNumber(N).and(me.fromNumber(16383).shiftLeft(47))), D.high = D.high.or(C.high.and(me.fromNumber(140737488355327)))) : (D.high = D.high.or(me.fromNumber(N & 16383).shiftLeft(49)), D.high = D.high.or(C.high.and(me.fromNumber(562949953421311)))), D.low = C.low, n && (D.high = D.high.or(me.fromString("9223372036854775808")));
    const M = X.allocateUnsafe(16);
    return S = 0, M[S++] = D.low.low & 255, M[S++] = D.low.low >> 8 & 255, M[S++] = D.low.low >> 16 & 255, M[S++] = D.low.low >> 24 & 255, M[S++] = D.low.high & 255, M[S++] = D.low.high >> 8 & 255, M[S++] = D.low.high >> 16 & 255, M[S++] = D.low.high >> 24 & 255, M[S++] = D.high.low & 255, M[S++] = D.high.low >> 8 & 255, M[S++] = D.high.low >> 16 & 255, M[S++] = D.high.low >> 24 & 255, M[S++] = D.high.high & 255, M[S++] = D.high.high >> 8 & 255, M[S++] = D.high.high >> 16 & 255, M[S++] = D.high.high >> 24 & 255, new Wr(M);
  }
  toString() {
    let r, a = 0;
    const n = new Array(36);
    for (let S = 0; S < n.length; S++)
      n[S] = 0;
    let i = 0, s = !1, f, c = { parts: [0, 0, 0, 0] }, o, l;
    const h = [];
    i = 0;
    const u = this.bytes, x = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, p = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, d = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24, g = u[i++] | u[i++] << 8 | u[i++] << 16 | u[i++] << 24;
    i = 0, {
      low: new me(x, p),
      high: new me(d, g)
    }.high.lessThan(me.ZERO) && h.push("-");
    const E = g >> 26 & Vy;
    if (E >> 3 === 3) {
      if (E === $y)
        return h.join("") + "Infinity";
      if (E === zy)
        return "NaN";
      r = g >> 15 & nc, f = 8 + (g >> 14 & 1);
    } else
      f = g >> 14 & 7, r = g >> 17 & nc;
    const v = r - ec;
    if (c.parts[0] = (g & 16383) + ((f & 15) << 14), c.parts[1] = d, c.parts[2] = p, c.parts[3] = x, c.parts[0] === 0 && c.parts[1] === 0 && c.parts[2] === 0 && c.parts[3] === 0)
      s = !0;
    else
      for (l = 3; l >= 0; l--) {
        let S = 0;
        const I = Gy(c);
        if (c = I.quotient, S = I.rem.low, !!S)
          for (o = 8; o >= 0; o--)
            n[l * 9 + o] = S % 10, S = Math.floor(S / 10);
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
  static fromExtendedJSON(r) {
    return Wr.fromString(r.$numberDecimal);
  }
  inspect(r, a, n) {
    return n ?? (n = tt), `new Decimal128(${n(this.toString(), a)})`;
  }
}
class wt extends at {
  constructor(r) {
    super();
    pe(this, "value");
    r instanceof Number && (r = r.valueOf()), this.value = +r;
  }
  get _bsontype() {
    return "Double";
  }
  static fromString(r) {
    const a = Number(r);
    if (r === "NaN")
      return new wt(NaN);
    if (r === "Infinity")
      return new wt(1 / 0);
    if (r === "-Infinity")
      return new wt(-1 / 0);
    if (!Number.isFinite(a))
      throw new J(`Input: ${r} is not representable as a Double`);
    if (r.trim() !== r)
      throw new J(`Input: '${r}' contains whitespace`);
    if (r === "")
      throw new J("Input is an empty string");
    if (/[^-0-9.+eE]/.test(r))
      throw new J(`Input: '${r}' is not in decimal or exponential notation`);
    return new wt(a);
  }
  valueOf() {
    return this.value;
  }
  toJSON() {
    return this.value;
  }
  toString(r) {
    return this.value.toString(r);
  }
  toExtendedJSON(r) {
    return r && (r.legacy || r.relaxed && isFinite(this.value)) ? this.value : Object.is(Math.sign(this.value), -0) ? { $numberDouble: "-0.0" } : {
      $numberDouble: Number.isInteger(this.value) ? this.value.toFixed(1) : this.value.toString()
    };
  }
  static fromExtendedJSON(r, a) {
    const n = parseFloat(r.$numberDouble);
    return a && a.relaxed ? n : new wt(n);
  }
  inspect(r, a, n) {
    return n ?? (n = tt), `new Double(${n(this.value, a)})`;
  }
}
class la extends at {
  constructor(r) {
    super();
    pe(this, "value");
    r instanceof Number && (r = r.valueOf()), this.value = +r | 0;
  }
  get _bsontype() {
    return "Int32";
  }
  static fromString(r) {
    const a = Ul(r), n = Number(r);
    if (ni < n)
      throw new J(`Input: '${r}' is larger than the maximum value for Int32`);
    if (ii > n)
      throw new J(`Input: '${r}' is smaller than the minimum value for Int32`);
    if (Number.isSafeInteger(n)) {
      if (n.toString() !== a)
        throw new J(`Input: '${r}' is not a valid Int32 string`);
    } else throw new J(`Input: '${r}' is not a safe integer`);
    return new la(n);
  }
  valueOf() {
    return this.value;
  }
  toString(r) {
    return this.value.toString(r);
  }
  toJSON() {
    return this.value;
  }
  toExtendedJSON(r) {
    return r && (r.relaxed || r.legacy) ? this.value : { $numberInt: this.value.toString() };
  }
  static fromExtendedJSON(r, a) {
    return a && a.relaxed ? parseInt(r.$numberInt, 10) : new la(r.$numberInt);
  }
  inspect(r, a, n) {
    return n ?? (n = tt), `new Int32(${n(this.value, a)})`;
  }
}
class on extends at {
  get _bsontype() {
    return "MaxKey";
  }
  toExtendedJSON() {
    return { $maxKey: 1 };
  }
  static fromExtendedJSON() {
    return new on();
  }
  inspect() {
    return "new MaxKey()";
  }
}
class ln extends at {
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
const _n = /* @__PURE__ */ new WeakMap(), Kr = [];
for (let e = 0; e < 256; e++)
  Kr.push(e.toString(16).padStart(2, "0"));
const Ji = new Int8Array(103);
for (let e = 48; e <= 57; e++)
  Ji[e] = e - 48;
for (let e = 65; e <= 70; e++)
  Ji[e] = e - 55;
for (let e = 97; e <= 102; e++)
  Ji[e] = e - 87;
var i, s, f, c;
const We = class We extends at {
  constructor(r, a) {
    super();
    pe(this, "i0");
    pe(this, "i1");
    pe(this, "i2");
    pe(this, "i3");
    if (typeof a == "number") {
      this.setFromBytes(r, a);
      return;
    }
    let n;
    if (typeof r == "object" && r && "id" in r) {
      if (We.is(r) && typeof r.i0 == "number" && typeof r.i1 == "number" && typeof r.i2 == "number" && typeof r.i3 == "number") {
        this.i0 = r.i0, this.i1 = r.i1, this.i2 = r.i2, this.i3 = r.i3;
        return;
      }
      if (typeof r.id != "string" && !ArrayBuffer.isView(r.id))
        throw new J("Argument passed in must have an id that is of type string or Buffer");
      "toHexString" in r && typeof r.toHexString == "function" ? n = X.fromHex(r.toHexString()) : n = r.id;
    } else
      n = r;
    if (n == null) {
      const i = Math.floor(Date.now() / 1e3), s = We.getInc(), f = We.PROCESS_UNIQUE ?? (We.PROCESS_UNIQUE = X.randomBytes(5));
      this.i0 = i >>> 8 & 16777215, this.i1 = (i & 255) << 16 | f[0] << 8 | f[1], this.i2 = f[2] << 16 | f[3] << 8 | f[4], this.i3 = s & 16777215;
    } else if (ArrayBuffer.isView(n) && n.byteLength === 12)
      this.setFromBytes(n instanceof Uint8Array ? n : X.toLocalBufferType(n));
    else if (typeof n == "string")
      if (We.validateHexString(n))
        this.setFromHex(n), We.cacheHexString && _n.set(this, n);
      else
        throw new J("input must be a 24 character hex string, 12 byte Uint8Array, or an integer");
    else
      throw new J("Argument passed in does not match the accepted types");
  }
  get _bsontype() {
    return "ObjectId";
  }
  setFromBytes(r, a = 0) {
    this.i0 = r[a] << 16 | r[a + 1] << 8 | r[a + 2], this.i1 = r[a + 3] << 16 | r[a + 4] << 8 | r[a + 5], this.i2 = r[a + 6] << 16 | r[a + 7] << 8 | r[a + 8], this.i3 = r[a + 9] << 16 | r[a + 10] << 8 | r[a + 11];
  }
  setFromHex(r) {
    const a = Ji;
    this.i0 = a[r.charCodeAt(0)] << 20 | a[r.charCodeAt(1)] << 16 | a[r.charCodeAt(2)] << 12 | a[r.charCodeAt(3)] << 8 | a[r.charCodeAt(4)] << 4 | a[r.charCodeAt(5)], this.i1 = a[r.charCodeAt(6)] << 20 | a[r.charCodeAt(7)] << 16 | a[r.charCodeAt(8)] << 12 | a[r.charCodeAt(9)] << 8 | a[r.charCodeAt(10)] << 4 | a[r.charCodeAt(11)], this.i2 = a[r.charCodeAt(12)] << 20 | a[r.charCodeAt(13)] << 16 | a[r.charCodeAt(14)] << 12 | a[r.charCodeAt(15)] << 8 | a[r.charCodeAt(16)] << 4 | a[r.charCodeAt(17)], this.i3 = a[r.charCodeAt(18)] << 20 | a[r.charCodeAt(19)] << 16 | a[r.charCodeAt(20)] << 12 | a[r.charCodeAt(21)] << 8 | a[r.charCodeAt(22)] << 4 | a[r.charCodeAt(23)];
  }
  get id() {
    const r = X.allocateUnsafe(12);
    return r[0] = this.i0 >>> 16 & 255, r[1] = this.i0 >>> 8 & 255, r[2] = this.i0 & 255, r[3] = this.i1 >>> 16 & 255, r[4] = this.i1 >>> 8 & 255, r[5] = this.i1 & 255, r[6] = this.i2 >>> 16 & 255, r[7] = this.i2 >>> 8 & 255, r[8] = this.i2 & 255, r[9] = this.i3 >>> 16 & 255, r[10] = this.i3 >>> 8 & 255, r[11] = this.i3 & 255, r;
  }
  set id(r) {
    const a = r instanceof Uint8Array ? r : X.toLocalBufferType(r);
    this.setFromBytes(a), We.cacheHexString && _n.set(this, X.toHex(a));
  }
  static validateHexString(r) {
    if ((r == null ? void 0 : r.length) !== 24)
      return !1;
    for (let a = 0; a < 24; a++) {
      const n = r.charCodeAt(a);
      if (!(n >= 48 && n <= 57 || n >= 97 && n <= 102 || n >= 65 && n <= 70))
        return !1;
    }
    return !0;
  }
  toHexString() {
    if (We.cacheHexString) {
      const f = _n.get(this);
      if (f)
        return f;
    }
    const r = this.i0, a = this.i1, n = this.i2, i = this.i3, s = Kr[r >>> 16 & 255] + Kr[r >>> 8 & 255] + Kr[r & 255] + Kr[a >>> 16 & 255] + Kr[a >>> 8 & 255] + Kr[a & 255] + Kr[n >>> 16 & 255] + Kr[n >>> 8 & 255] + Kr[n & 255] + Kr[i >>> 16 & 255] + Kr[i >>> 8 & 255] + Kr[i & 255];
    return We.cacheHexString && _n.set(this, s), s;
  }
  static getInc() {
    return We.index = (We.index + 1) % 16777216;
  }
  static generate(r) {
    typeof r != "number" && (r = Math.floor(Date.now() / 1e3));
    const a = We.getInc(), n = X.allocateUnsafe(12);
    we.setInt32BE(n, 0, r);
    const i = this.PROCESS_UNIQUE ?? (this.PROCESS_UNIQUE = X.randomBytes(5));
    return n[4] = i[0], n[5] = i[1], n[6] = i[2], n[7] = i[3], n[8] = i[4], n[11] = a & 255, n[10] = a >>> 8 & 255, n[9] = a >>> 16 & 255, n;
  }
  toString(r) {
    return r === "base64" ? X.toBase64(this.id) : r === "hex" ? this.toHexString() : this.toHexString();
  }
  toJSON() {
    return this.toHexString();
  }
  static is(r) {
    return r != null && typeof r == "object" && "_bsontype" in r && r._bsontype === "ObjectId";
  }
  equals(r) {
    if (r == null)
      return !1;
    if (We.is(r) && typeof r.i0 == "number" && typeof r.i1 == "number" && typeof r.i2 == "number" && typeof r.i3 == "number")
      return this.i3 === r.i3 && this.i0 === r.i0 && this.i1 === r.i1 && this.i2 === r.i2;
    if (typeof r == "string")
      return r.toLowerCase() === this.toHexString();
    if (typeof r == "object" && typeof r.toHexString == "function") {
      const a = r.toHexString(), n = this.toHexString();
      return typeof a == "string" && a.toLowerCase() === n;
    }
    return !1;
  }
  getTimestamp() {
    const r = /* @__PURE__ */ new Date(), a = this.i0 * 256 + (this.i1 >>> 16);
    return r.setTime(a * 1e3), r;
  }
  static createPk() {
    return new We();
  }
  serializeInto(r, a) {
    return r[a] = this.i0 >>> 16 & 255, r[a + 1] = this.i0 >>> 8 & 255, r[a + 2] = this.i0 & 255, r[a + 3] = this.i1 >>> 16 & 255, r[a + 4] = this.i1 >>> 8 & 255, r[a + 5] = this.i1 & 255, r[a + 6] = this.i2 >>> 16 & 255, r[a + 7] = this.i2 >>> 8 & 255, r[a + 8] = this.i2 & 255, r[a + 9] = this.i3 >>> 16 & 255, r[a + 10] = this.i3 >>> 8 & 255, r[a + 11] = this.i3 & 255, 12;
  }
  static createFromTime(r) {
    const a = X.allocate(12);
    for (let n = 11; n >= 4; n--)
      a[n] = 0;
    return we.setInt32BE(a, 0, r), new We(a);
  }
  static createFromHexString(r) {
    if ((r == null ? void 0 : r.length) !== 24)
      throw new J("hex string must be 24 characters");
    return new We(X.fromHex(r));
  }
  static createFromBase64(r) {
    if ((r == null ? void 0 : r.length) !== 16)
      throw new J("base64 string must be 16 characters");
    return new We(X.fromBase64(r));
  }
  static isValid(r) {
    if (r == null)
      return !1;
    if (typeof r == "string")
      return We.validateHexString(r);
    try {
      return new We(r), !0;
    } catch {
      return !1;
    }
  }
  toExtendedJSON() {
    return this.toHexString ? { $oid: this.toHexString() } : { $oid: this.toString("hex") };
  }
  static fromExtendedJSON(r) {
    return new We(r.$oid);
  }
  isCached() {
    return We.cacheHexString && _n.has(this);
  }
  inspect(r, a, n) {
    return n ?? (n = tt), `new ObjectId(${n(this.toHexString(), a)})`;
  }
};
pe(We, "index", 0), pe(We, "PROCESS_UNIQUE", null), pe(We, "resetState", () => {
  We.index = Math.floor(Math.random() * 16777216), We.PROCESS_UNIQUE = null;
}), (() => {
  We.resetState();
  let r, a = !1;
  try {
    r = ((s = (i = globalThis == null ? void 0 : globalThis.process) == null ? void 0 : i.getBuiltinModule) == null ? void 0 : s.call(i, "v8")) ?? {};
  } catch {
  }
  const n = r == null ? void 0 : r.startupSnapshot;
  try {
    a = (f = n == null ? void 0 : n.isBuildingSnapshot) == null ? void 0 : f.call(n);
  } catch {
  }
  a && ((c = n == null ? void 0 : n.addDeserializeCallback) == null || c.call(n, We.resetState));
})(), pe(We, "cacheHexString");
let Oa = We;
function Yy(e, t, r) {
  const a = [
    { object: e, ignoreUndefined: r ?? !1, exit: !1 }
  ], n = /* @__PURE__ */ new Set();
  let i = 0;
  for (; a.length > 0; ) {
    const s = a.pop();
    if (s.exit) {
      n.delete(s.object);
      continue;
    }
    const { object: f, ignoreUndefined: c } = s;
    n.add(f), s.exit = !0, a.push(s), i += 5;
    const o = Array.isArray(f), l = !o && (f instanceof Map || Xi(f));
    let h = f;
    if (!o && !l && typeof (f == null ? void 0 : f.toBSON) == "function" && (h = f.toBSON()), o) {
      const u = h;
      for (let x = 0; x < u.length; x++)
        i += ms(x.toString(), u[x], t, !0, c, a, n);
    } else if (l)
      for (const [u, x] of h)
        i += ms(u, x, t, !1, c, a, n);
    else
      for (const u of Object.keys(h))
        i += ms(u, h[u], t, !1, c, a, n);
  }
  return i;
}
function ms(e, t, r = !1, a = !1, n = !1, i, s) {
  switch (typeof (t == null ? void 0 : t.toBSON) == "function" && (t = t.toBSON()), typeof t) {
    case "string":
      return 1 + X.utf8ByteLength(e) + 1 + 4 + X.utf8ByteLength(t) + 1;
    case "number":
      return Math.floor(t) === t && t >= Al && t <= kl && !Object.is(t, -0) && t >= ii && t <= ni ? X.utf8ByteLength(e) + 1 + 5 : X.utf8ByteLength(e) + 1 + 9;
    case "undefined":
      return a || !n ? X.utf8ByteLength(e) + 1 + 1 : 0;
    case "boolean":
      return X.utf8ByteLength(e) + 1 + 2;
    case "object":
      if (t != null && typeof t._bsontype == "string" && t[Yi] !== ai)
        throw new Ki();
      if (t == null || t._bsontype === "MinKey" || t._bsontype === "MaxKey")
        return X.utf8ByteLength(e) + 1 + 1;
      if (t._bsontype === "ObjectId")
        return X.utf8ByteLength(e) + 1 + 13;
      if (t instanceof Date || Li(t))
        return X.utf8ByteLength(e) + 1 + 9;
      if (ArrayBuffer.isView(t) || t instanceof ArrayBuffer || E0(t))
        return X.utf8ByteLength(e) + 1 + 6 + t.byteLength;
      if (t._bsontype === "Long" || t._bsontype === "Double" || t._bsontype === "Timestamp")
        return X.utf8ByteLength(e) + 1 + 9;
      if (t._bsontype === "Decimal128")
        return X.utf8ByteLength(e) + 1 + 17;
      if (t._bsontype === "Int32")
        return X.utf8ByteLength(e) + 1 + 5;
      if (t._bsontype === "Code")
        if (t.scope != null && typeof t.scope == "object") {
          if (s.has(t.scope))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: t.scope, ignoreUndefined: n, exit: !1 }), X.utf8ByteLength(e) + 1 + 1 + 4 + 4 + X.utf8ByteLength(t.code.toString()) + 1;
        } else
          return X.utf8ByteLength(e) + 1 + 1 + 4 + X.utf8ByteLength(t.code.toString()) + 1;
      else if (t._bsontype === "Binary") {
        const f = t;
        return f.sub_type === lr.SUBTYPE_BYTE_ARRAY ? X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1 + 4) : X.utf8ByteLength(e) + 1 + (f.position + 1 + 4 + 1);
      } else {
        if (t._bsontype === "BSONSymbol")
          return X.utf8ByteLength(e) + 1 + X.utf8ByteLength(t.value) + 4 + 1 + 1;
        if (t._bsontype === "DBRef") {
          const f = Object.assign({
            $ref: t.collection,
            $id: t.oid
          }, t.fields);
          return t.db != null && (f.$db = t.db), i.push({ object: f, ignoreUndefined: !0, exit: !1 }), X.utf8ByteLength(e) + 1 + 1;
        } else {
          if (t instanceof RegExp || Ri(t))
            return X.utf8ByteLength(e) + 1 + 1 + X.utf8ByteLength(t.source) + 1 + (t.global ? 1 : 0) + (t.ignoreCase ? 1 : 0) + (t.multiline ? 1 : 0) + 1;
          if (t._bsontype === "BSONRegExp")
            return X.utf8ByteLength(e) + 1 + 1 + X.utf8ByteLength(t.pattern) + 1 + X.utf8ByteLength(t.options) + 1;
          if (s.has(t))
            throw new J("Cannot convert circular structure to BSON");
          return i.push({ object: t, ignoreUndefined: n, exit: !1 }), X.utf8ByteLength(e) + 1 + 1;
        }
      }
    case "function":
      return r ? X.utf8ByteLength(e) + 1 + 1 + 4 + X.utf8ByteLength(t.toString()) + 1 : 0;
    case "bigint":
      return X.utf8ByteLength(e) + 1 + 9;
    case "symbol":
      return 0;
    default:
      throw new J(`Unrecognized JS type: ${typeof t}`);
  }
}
function Ky(e) {
  return e.split("").sort().join("");
}
class Et extends at {
  constructor(r, a) {
    super();
    pe(this, "pattern");
    pe(this, "options");
    if (this.pattern = r, this.options = Ky(a ?? ""), this.pattern.indexOf("\0") !== -1)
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
  static parseOptions(r) {
    return r ? r.split("").sort().join("") : "";
  }
  toExtendedJSON(r) {
    return r = r || {}, r.legacy ? { $regex: this.pattern, $options: this.options } : { $regularExpression: { pattern: this.pattern, options: this.options } };
  }
  static fromExtendedJSON(r) {
    if ("$regex" in r)
      if (typeof r.$regex != "string") {
        if (r.$regex._bsontype === "BSONRegExp")
          return r;
      } else
        return new Et(r.$regex, Et.parseOptions(r.$options));
    if ("$regularExpression" in r)
      return new Et(r.$regularExpression.pattern, Et.parseOptions(r.$regularExpression.options));
    throw new J(`Unexpected BSONRegExp EJSON object form: ${JSON.stringify(r)}`);
  }
  inspect(r, a, n) {
    const i = wy(a) ?? ((c) => c);
    n ?? (n = tt);
    const s = i(n(this.pattern), "regexp"), f = i(n(this.options), "regexp");
    return `new BSONRegExp(${s}, ${f})`;
  }
}
class hn extends at {
  constructor(r) {
    super();
    pe(this, "value");
    this.value = r;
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
  static fromExtendedJSON(r) {
    return new hn(r.$symbol);
  }
  inspect(r, a, n) {
    return n ?? (n = tt), `new BSONSymbol(${n(this.value, a)})`;
  }
}
const Jy = me, ea = class ea extends Jy {
  get _bsontype() {
    return "Timestamp";
  }
  get [cn]() {
    return "Timestamp";
  }
  get i() {
    return this.low >>> 0;
  }
  get t() {
    return this.high >>> 0;
  }
  constructor(t) {
    if (t == null)
      super(0, 0, !0);
    else if (typeof t == "bigint")
      super(t, !0);
    else if (me.isLong(t))
      super(t.low, t.high, !0);
    else if (typeof t == "object" && "t" in t && "i" in t) {
      if (typeof t.t != "number" && (typeof t.t != "object" || t.t._bsontype !== "Int32"))
        throw new J("Timestamp constructed from { t, i } must provide t as a number");
      if (typeof t.i != "number" && (typeof t.i != "object" || t.i._bsontype !== "Int32"))
        throw new J("Timestamp constructed from { t, i } must provide i as a number");
      const r = Number(t.t), a = Number(t.i);
      if (r < 0 || Number.isNaN(r))
        throw new J("Timestamp constructed from { t, i } must provide a positive t");
      if (a < 0 || Number.isNaN(a))
        throw new J("Timestamp constructed from { t, i } must provide a positive i");
      if (r > 4294967295)
        throw new J("Timestamp constructed from { t, i } must provide t equal or less than uint32 max");
      if (a > 4294967295)
        throw new J("Timestamp constructed from { t, i } must provide i equal or less than uint32 max");
      super(a, r, !0);
    } else
      throw new J("A Timestamp can only be constructed with: bigint, Long, or { t: number; i: number }");
  }
  toJSON() {
    return {
      $timestamp: this.toString()
    };
  }
  static fromInt(t) {
    return new ea(me.fromInt(t, !0));
  }
  static fromNumber(t) {
    return new ea(me.fromNumber(t, !0));
  }
  static fromBits(t, r) {
    return new ea({ i: t, t: r });
  }
  static fromString(t, r) {
    return new ea(me.fromString(t, !0, r));
  }
  toExtendedJSON() {
    return { $timestamp: { t: this.t, i: this.i } };
  }
  static fromExtendedJSON(t) {
    const r = me.isLong(t.$timestamp.i) ? t.$timestamp.i.getLowBitsUnsigned() : t.$timestamp.i, a = me.isLong(t.$timestamp.t) ? t.$timestamp.t.getLowBitsUnsigned() : t.$timestamp.t;
    return new ea({ t: a, i: r });
  }
  inspect(t, r, a) {
    a ?? (a = tt);
    const n = a(this.t, r), i = a(this.i, r);
    return `new Timestamp({ t: ${n}, i: ${i} })`;
  }
};
pe(ea, "MAX_VALUE", me.MAX_UNSIGNED_VALUE);
let tn = ea;
const qy = me.fromNumber(kl), Zy = me.fromNumber(Al);
function Hl(e, t, r) {
  t = t ?? {};
  const a = t && t.index ? t.index : 0, n = we.getInt32LE(e, a);
  if (n < 5)
    throw new J(`bson size must be >= 5, is ${n}`);
  if (t.allowObjectSmallerThanBufferSize && e.length < n)
    throw new J(`buffer length ${e.length} must be >= bson size ${n}`);
  if (!t.allowObjectSmallerThanBufferSize && e.length !== n)
    throw new J(`buffer length ${e.length} must === bson size ${n}`);
  if (n + a > e.byteLength)
    throw new J(`(bson size ${n} + options.index ${a} must be <= buffer length ${e.byteLength})`);
  if (e[a + n - 1] !== 0)
    throw new J("One object, sized correctly, with a spot for an EOO, but the EOO isn't 0x00");
  return Qy(e, a, t, r);
}
const sc = /^\$ref$|^\$id$|^\$db$/;
function fc(e, t, r) {
  t === "__proto__" ? Object.defineProperty(e, t, {
    value: r,
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = r;
}
function cc(e) {
  if (Ml(e)) {
    const { $ref: t, $id: r, $db: a, ...n } = e;
    return new Xt(t, r, a, n);
  }
  return e;
}
function Qy(e, t, r, a = !1) {
  r = { ...r };
  const n = r.fieldsAsRaw == null ? null : r.fieldsAsRaw, i = r.raw == null ? !1 : r.raw, s = typeof r.bsonRegExp == "boolean" ? r.bsonRegExp : !1, f = r.promoteBuffers ?? !1, c = r.promoteLongs ?? !0, o = r.promoteValues ?? !0, l = r.useBigInt64 ?? !1;
  if (l && !o)
    throw new J("Must either request bigint or Long for int64 deserialization");
  if (l && !c)
    throw new J("Must either request bigint or Long for int64 deserialization");
  const h = r.validation == null ? { utf8: !0 } : r.validation;
  let u = !0, x, p;
  const d = h.utf8;
  if (typeof d == "boolean")
    x = d;
  else {
    u = !1;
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
  if (!u) {
    p = /* @__PURE__ */ new Set();
    for (const C of Object.keys(d))
      p.add(C);
  }
  const g = t;
  if (e.length < 5)
    throw new J("corrupt bson message < 5 bytes long");
  const w = we.getInt32LE(e, t);
  if (t += 4, w < 5 || w > e.length)
    throw new J("corrupt bson message");
  const E = a ? [] : {};
  let v = 0, N = a ? !1 : null, S = null, I = E, k = a;
  for (; ; ) {
    const C = e[t++];
    if (C === 0)
      if (S)
        if (t === S.lastIndex) {
          const W = S;
          S = W.prev, S === null ? (I = E, k = a) : (I = S.holdingDocument, k = S.isArray);
          let ee = W.holdingDocument;
          switch (W.elementType) {
            case Bn:
              W.isPossibleDBRef && (ee = cc(ee));
              break;
            case Tn:
              break;
            case yi:
              ee = new oa(W.functionString, W.holdingDocument);
              break;
            default:
              throw new J("Unexpected element type in frame stack");
          }
          fc(I, W.propertyName, ee);
          continue;
        } else
          throw S.elementType === Tn ? new J("corrupted array bson") : new J("Bad BSON Document: object not properly terminated");
      else
        break;
    let D = t;
    for (; e[D] !== 0 && D < e.length; )
      D++;
    if (D >= e.byteLength)
      throw new J("Bad BSON Document: illegal CString");
    const M = k ? S !== null ? S.arrayIndex++ : v++ : X.toUTF8(e, t, D, !1);
    let B;
    S !== null ? B = S.validationSetting : u || p != null && p.has(M) ? B = x : B = !x, S !== null ? S.isPossibleDBRef !== !1 && typeof M == "string" && M[0] === "$" && (S.isPossibleDBRef = sc.test(M)) : N !== !1 && M[0] === "$" && (N = sc.test(M));
    let Y, he = !1;
    if (t = D + 1, C === Fl) {
      const W = we.getInt32LE(e, t);
      if (t += 4, W <= 0 || W > e.length - t || e[t + W - 1] !== 0)
        throw new J("bad string length in bson");
      Y = X.toUTF8(e, t, t + W - 1, B), t = t + W;
    } else if (C === bl)
      Y = new Oa(e, t), t = t + 12;
    else if (C === Yn && o === !1)
      Y = new la(we.getInt32LE(e, t)), t += 4;
    else if (C === Yn)
      Y = we.getInt32LE(e, t), t += 4;
    else if (C === S0)
      Y = we.getFloat64LE(e, t), t += 8, o === !1 && (Y = new wt(Y));
    else if (C === Ol) {
      const W = we.getInt32LE(e, t), ee = we.getInt32LE(e, t + 4);
      t += 8, Y = new Date(new me(W, ee).toNumber());
    } else if (C === Cl) {
      if (e[t] !== 0 && e[t] !== 1)
        throw new J("illegal boolean type value");
      Y = e[t++] === 1;
    } else if (C === Bn) {
      const W = we.getInt32LE(e, t);
      if (W < 5 || W > e.length - t)
        throw new J("bad embedded document length in bson");
      if (i || ((S == null ? void 0 : S.raw) ?? !1))
        Y = e.subarray(t, t + W), t = t + W;
      else {
        he = !0;
        const ee = {
          holdingDocument: {},
          elementType: Bn,
          propertyName: M,
          functionString: null,
          lastIndex: t + W,
          isArray: !1,
          arrayIndex: 0,
          raw: !1,
          isPossibleDBRef: null,
          validationSetting: B,
          prev: S
        };
        S = ee, I = ee.holdingDocument, k = !1, t = t + 4;
      }
    } else if (C === Tn) {
      const W = we.getInt32LE(e, t);
      if (W < 5 || W > e.length - t)
        throw new J("bad embedded array length in bson");
      const ee = t + W, ae = !!(n && n[M]) || ((S == null ? void 0 : S.raw) ?? !1);
      he = !0;
      const Re = {
        holdingDocument: [],
        elementType: Tn,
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
      S = Re, I = Re.holdingDocument, k = !0, t = t + 4;
    } else if (C === _y)
      Y = void 0;
    else if (C === k0)
      Y = null;
    else if (C === F0)
      if (l)
        Y = we.getBigInt64LE(e, t), t += 8;
      else {
        const W = we.getInt32LE(e, t), ee = we.getInt32LE(e, t + 4);
        t += 8;
        const ae = new me(W, ee);
        c && o === !0 ? Y = ae.lessThanOrEqual(qy) && ae.greaterThanOrEqual(Zy) ? ae.toNumber() : ae : Y = ae;
      }
    else if (C === Bl) {
      const W = X.allocateUnsafe(16);
      for (let ee = 0; ee < 16; ee++)
        W[ee] = e[t + ee];
      t = t + 16, Y = new Wr(W);
    } else if (C === T0) {
      let W = we.getInt32LE(e, t);
      t += 4;
      const ee = W, ae = e[t++];
      if (W < 0)
        throw new J("Negative binary type element size found");
      if (W > e.byteLength)
        throw new J("Binary type size larger than document size");
      if (ae === lr.SUBTYPE_BYTE_ARRAY) {
        if (W = we.getInt32LE(e, t), t += 4, W < 0)
          throw new J("Negative binary type element size found for subtype 0x02");
        if (W > ee - 4)
          throw new J("Binary type with subtype 0x02 contains too long binary size");
        if (W < ee - 4)
          throw new J("Binary type with subtype 0x02 contains too short binary size");
      }
      f && o ? Y = X.toLocalBufferType(e.subarray(t, t + W)) : (Y = new lr(e.subarray(t, t + W), ae), ae === b0 && Cr.isValid(Y) && (Y = Y.toUUID())), t = t + W;
    } else if (C === Pi && s === !1) {
      for (D = t; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const W = X.toUTF8(e, t, D, !1);
      for (t = D + 1, D = t; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = X.toUTF8(e, t, D, !1);
      t = D + 1;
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
    } else if (C === Pi && s === !0) {
      for (D = t; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const W = X.toUTF8(e, t, D, !1);
      for (t = D + 1, D = t; e[D] !== 0 && D < e.length; )
        D++;
      if (D >= e.length)
        throw new J("Bad BSON Document: illegal CString");
      const ee = X.toUTF8(e, t, D, !1);
      t = D + 1, Y = new Et(W, ee);
    } else if (C === Il) {
      const W = we.getInt32LE(e, t);
      if (t += 4, W <= 0 || W > e.length - t || e[t + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, t, t + W - 1, B);
      Y = o ? ee : new hn(ee), t = t + W;
    } else if (C === Nl)
      Y = new tn({
        i: we.getUint32LE(e, t),
        t: we.getUint32LE(e, t + 4)
      }), t += 8;
    else if (C === Dl)
      Y = new ln();
    else if (C === Rl)
      Y = new on();
    else if (C === A0) {
      const W = we.getInt32LE(e, t);
      if (t += 4, W <= 0 || W > e.length - t || e[t + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, t, t + W - 1, B);
      Y = new oa(ee), t = t + W;
    } else if (C === yi) {
      const W = we.getInt32LE(e, t);
      if (t += 4, W < 13)
        throw new J("code_w_scope total size shorter minimum expected length");
      const ee = we.getInt32LE(e, t);
      if (t += 4, ee <= 0 || ee > e.length - t || e[t + ee - 1] !== 0)
        throw new J("bad string length in bson");
      const ae = X.toUTF8(e, t, t + ee - 1, B);
      t = t + ee;
      const Re = t, H = we.getInt32LE(e, t);
      if (H < 5 || H > e.length - t)
        throw new J("bad scope document size in code_w_scope");
      if (W < 8 + H + ee)
        throw new J("code_w_scope total size is too short, truncating scope");
      if (W > 8 + H + ee)
        throw new J("code_w_scope total size is too long, clips outer document");
      he = !0;
      const _e = {
        holdingDocument: {},
        elementType: yi,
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
      S = _e, I = _e.holdingDocument, k = !1, t = t + 4;
    } else if (C === yy) {
      const W = we.getInt32LE(e, t);
      if (t += 4, W <= 0 || W > e.length - t || e[t + W - 1] !== 0)
        throw new J("bad string length in bson");
      const ee = X.toUTF8(e, t, t + W - 1, B);
      t = t + W;
      const ae = X.allocateUnsafe(12);
      for (let H = 0; H < 12; H++)
        ae[H] = e[t + H];
      const Re = new Oa(ae);
      t = t + 12, Y = new Xt(ee, Re);
    } else
      throw new J(`Detected unknown BSON type ${C.toString(16)} for fieldname "${M}"`);
    he || fc(I, M, Y);
  }
  if (S !== null)
    throw new J("corrupted bson, more objects expected based on the current document size");
  const U = E;
  if (w !== t - g)
    throw a ? new J("corrupt array bson") : new J("corrupt object bson");
  return N ? cc(U) : U;
}
const C0 = /\x00/, eE = /* @__PURE__ */ new Set(["$db", "$ref", "$id", "$clusterTime"]);
function rE(e, t, r, a) {
  e[a++] = Fl;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n + 1, e[a - 1] = 0;
  const i = X.encodeUTF8Into(e, r, a + 4);
  return we.setInt32LE(e, a, i + 1), a = a + 4 + i, e[a++] = 0, a;
}
function tE(e, t, r, a) {
  const i = !Object.is(r, -0) && Number.isSafeInteger(r) && r <= ni && r >= ii ? Yn : S0;
  e[a++] = i;
  const s = X.encodeUTF8Into(e, t, a);
  return a = a + s, e[a++] = 0, i === Yn ? a += we.setInt32LE(e, a, r) : a += we.setFloat64LE(e, a, r), a;
}
function aE(e, t, r, a) {
  e[a++] = F0;
  const n = X.encodeUTF8Into(e, t, a);
  return a += n, e[a++] = 0, a += we.setBigInt64LE(e, a, r), a;
}
function oc(e, t, r, a) {
  e[a++] = k0;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, a;
}
function nE(e, t, r, a) {
  e[a++] = Cl;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, e[a++] = r ? 1 : 0, a;
}
function iE(e, t, r, a) {
  e[a++] = Ol;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = me.fromNumber(r.getTime()), s = i.getLowBits(), f = i.getHighBits();
  return a += we.setInt32LE(e, a, s), a += we.setInt32LE(e, a, f), a;
}
function sE(e, t, r, a) {
  e[a++] = Pi;
  const n = X.encodeUTF8Into(e, t, a);
  if (a = a + n, e[a++] = 0, r.source && r.source.match(C0) != null)
    throw new J("value " + r.source + " must not contain null bytes");
  return a = a + X.encodeUTF8Into(e, r.source, a), e[a++] = 0, r.ignoreCase && (e[a++] = 105), r.global && (e[a++] = 115), r.multiline && (e[a++] = 109), e[a++] = 0, a;
}
function fE(e, t, r, a) {
  e[a++] = Pi;
  const n = X.encodeUTF8Into(e, t, a);
  if (a = a + n, e[a++] = 0, r.pattern.match(C0) != null)
    throw new J("pattern " + r.pattern + " must not contain null bytes");
  a = a + X.encodeUTF8Into(e, r.pattern, a), e[a++] = 0;
  const i = r.options.split("").sort().join("");
  return a = a + X.encodeUTF8Into(e, i, a), e[a++] = 0, a;
}
function cE(e, t, r, a) {
  r === null ? e[a++] = k0 : r[cn] === "MinKey" ? e[a++] = Dl : e[a++] = Rl;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, a;
}
function oE(e, t, r, a) {
  e[a++] = bl;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, a += r.serializeInto(e, a), a;
}
function lE(e, t, r, a) {
  e[a++] = T0;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = r.length;
  if (a += we.setInt32LE(e, a, i), e[a++] = Ey, i <= 16)
    for (let s = 0; s < i; s++)
      e[a + s] = r[s];
  else
    e.set(r, a);
  return a = a + i, a;
}
function hE(e, t, r, a) {
  e[a++] = Bl;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  for (let i = 0; i < 16; i++)
    e[a + i] = r.bytes[i];
  return a + 16;
}
function uE(e, t, r, a) {
  e[a++] = r[cn] === "Long" ? F0 : Nl;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = r.getLowBits(), s = r.getHighBits();
  return a += we.setInt32LE(e, a, i), a += we.setInt32LE(e, a, s), a;
}
function xE(e, t, r, a) {
  r = r.valueOf(), e[a++] = Yn;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, a += we.setInt32LE(e, a, r), a;
}
function dE(e, t, r, a) {
  e[a++] = S0;
  const n = X.encodeUTF8Into(e, t, a);
  return a = a + n, e[a++] = 0, a += we.setFloat64LE(e, a, r.value), a;
}
function pE(e, t, r, a) {
  e[a++] = A0;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = r.toString(), s = X.encodeUTF8Into(e, i, a + 4) + 1;
  return we.setInt32LE(e, a, s), a = a + 4 + s - 1, e[a++] = 0, a;
}
function gE(e, t, r, a) {
  e[a++] = T0;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = r.buffer;
  let s = r.position;
  if (r.sub_type === lr.SUBTYPE_BYTE_ARRAY && (s = s + 4), a += we.setInt32LE(e, a, s), e[a++] = r.sub_type, r.sub_type === lr.SUBTYPE_BYTE_ARRAY && (s = s - 4, a += we.setInt32LE(e, a, s)), r.sub_type === lr.SUBTYPE_VECTOR && Pt(r), s <= 16)
    for (let f = 0; f < s; f++)
      e[a + f] = i[f];
  else
    e.set(i, a);
  return a = a + r.position, a;
}
function mE(e, t, r, a) {
  e[a++] = Il;
  const n = X.encodeUTF8Into(e, t, a);
  a = a + n, e[a++] = 0;
  const i = X.encodeUTF8Into(e, r.value, a + 4) + 1;
  return we.setInt32LE(e, a, i), a = a + 4 + i - 1, e[a++] = 0, a;
}
function _i(e, t, r, a, n, i) {
  if (Array.isArray(e))
    return {
      sourceObject: e,
      isArray: !0,
      objectSizeIndex: t,
      codeSizeIndex: r,
      iterTarget: e,
      keys: null,
      keyIndex: 0,
      mapIterator: null,
      prev: a,
      checkKeys: n,
      ignoreUndefined: i
    };
  if (e instanceof Map || Xi(e))
    return {
      sourceObject: e,
      isArray: !1,
      objectSizeIndex: t,
      codeSizeIndex: r,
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
    objectSizeIndex: t,
    codeSizeIndex: r,
    iterTarget: s,
    keys: Object.keys(s),
    keyIndex: 0,
    mapIterator: null,
    prev: a,
    checkKeys: n,
    ignoreUndefined: i
  };
}
function Vl(e, t, r, a, n, i, s) {
  if (s == null) {
    if (t == null)
      return e[0] = 5, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, 5;
    if (Array.isArray(t))
      throw new J("serialize does not support an array as the root input");
    if (typeof t != "object")
      throw new J("serialize does not support non-object as the root input");
    if ("_bsontype" in t && typeof t._bsontype == "string")
      throw new J("BSON types cannot be serialized as a document");
    if (Li(t) || Ri(t) || rn(t) || E0(t))
      throw new J("date, regexp, typedarray, and arraybuffer cannot be BSON documents");
    s = /* @__PURE__ */ new Set();
  }
  s.add(t);
  let f = _i(t, a, null, null, r, i), c = a + 4;
  for (; f !== null; ) {
    const o = f;
    let l, h;
    if (o.mapIterator !== null) {
      const x = o.mapIterator.next();
      if (x.done) {
        e[c++] = 0, we.setInt32LE(e, o.objectSizeIndex, c - o.objectSizeIndex), o.codeSizeIndex !== null && we.setInt32LE(e, o.codeSizeIndex, c - o.codeSizeIndex), s.delete(o.sourceObject), f = o.prev;
        continue;
      }
      l = x.value[0], h = x.value[1];
    } else if (o.keys !== null) {
      if (o.keyIndex >= o.keys.length) {
        e[c++] = 0, we.setInt32LE(e, o.objectSizeIndex, c - o.objectSizeIndex), o.codeSizeIndex !== null && we.setInt32LE(e, o.codeSizeIndex, c - o.codeSizeIndex), s.delete(o.sourceObject), f = o.prev;
        continue;
      }
      l = o.keys[o.keyIndex++], h = o.iterTarget[l];
    } else {
      const x = o.iterTarget;
      if (o.keyIndex >= x.length) {
        e[c++] = 0, we.setInt32LE(e, o.objectSizeIndex, c - o.objectSizeIndex), o.codeSizeIndex !== null && we.setInt32LE(e, o.codeSizeIndex, c - o.codeSizeIndex), s.delete(o.sourceObject), f = o.prev;
        continue;
      }
      const p = o.keyIndex++;
      l = String(p), h = x[p];
    }
    if (typeof (h == null ? void 0 : h.toBSON) == "function" && (h = h.toBSON()), !o.isArray && typeof l == "string" && !(l[0] === "$" && eE.has(l))) {
      if (C0.test(l))
        throw new J("key " + l + " must not contain null bytes");
      if (o.checkKeys) {
        if (l[0] === "$")
          throw new J("key " + l + " must not start with '$'");
        if (l.includes("."))
          throw new J("key " + l + " must not contain '.'");
      }
    }
    const u = typeof h;
    if (h === void 0)
      (o.isArray || o.ignoreUndefined === !1) && (c = oc(e, l, h, c));
    else if (h === null)
      c = oc(e, l, h, c);
    else if (u === "string")
      c = rE(e, l, h, c);
    else if (u === "number")
      c = tE(e, l, h, c);
    else if (u === "bigint")
      c = aE(e, l, h, c);
    else if (u === "boolean")
      c = nE(e, l, h, c);
    else if (u === "object" && h._bsontype == null)
      if (h instanceof Date || Li(h))
        c = iE(e, l, h, c);
      else if (h instanceof Uint8Array || rn(h))
        c = lE(e, l, h, c);
      else if (h instanceof RegExp || Ri(h))
        c = sE(e, l, h, c);
      else {
        if (s.has(h))
          throw new J("Cannot convert circular structure to BSON");
        const x = Array.isArray(h);
        e[c++] = x ? Tn : Bn, c += X.encodeUTF8Into(e, l, c), e[c++] = 0;
        const p = c;
        s.add(h), f = _i(h, p, null, o, o.checkKeys, o.ignoreUndefined), c += 4;
      }
    else if (u === "object") {
      if (h[Yi] !== ai)
        throw new Ki();
      const x = h[cn];
      if (x === "ObjectId")
        c = oE(e, l, h, c);
      else if (x === "Decimal128")
        c = hE(e, l, h, c);
      else if (x === "Long" || x === "Timestamp")
        c = uE(e, l, h, c);
      else if (x === "Double")
        c = dE(e, l, h, c);
      else if (x === "Code") {
        const p = h;
        if (p.scope && typeof p.scope == "object") {
          e[c++] = yi, c += X.encodeUTF8Into(e, l, c), e[c++] = 0;
          const d = c;
          c += 4;
          const g = p.code, w = X.encodeUTF8Into(e, g, c + 4) + 1;
          we.setInt32LE(e, c, w), e[c + 4 + w - 1] = 0, c = c + w + 4;
          const E = p.scope;
          if (s.has(E))
            throw new J("Cannot convert circular structure to BSON");
          s.add(E), f = _i(E, c, d, o, o.checkKeys, o.ignoreUndefined), c += 4;
        } else {
          e[c++] = A0, c += X.encodeUTF8Into(e, l, c), e[c++] = 0;
          const d = p.code.toString(), g = X.encodeUTF8Into(e, d, c + 4) + 1;
          we.setInt32LE(e, c, g), c = c + 4 + g - 1, e[c++] = 0;
        }
      } else if (x === "Binary")
        c = gE(e, l, h, c);
      else if (x === "BSONSymbol")
        c = mE(e, l, h, c);
      else if (x === "DBRef") {
        const p = h, d = Object.assign({ $ref: p.collection, $id: p.oid }, p.db != null ? { $db: p.db } : null, p.fields);
        e[c++] = Bn, c += X.encodeUTF8Into(e, l, c), e[c++] = 0, s.add(d), f = _i(d, c, null, o, !1, !0), c += 4;
      } else if (x === "BSONRegExp")
        c = fE(e, l, h, c);
      else if (x === "Int32")
        c = xE(e, l, h, c);
      else if (x === "MinKey" || x === "MaxKey")
        c = cE(e, l, h, c);
      else if (typeof h._bsontype < "u")
        throw new J(`Unrecognized or invalid _bsontype: ${String(h._bsontype)}`);
    } else u === "function" && n && (c = pE(e, l, h, c));
  }
  return c;
}
function vE(e) {
  return e != null && typeof e == "object" && "_bsontype" in e && typeof e._bsontype == "string";
}
const wE = {
  $oid: Oa,
  $binary: lr,
  $uuid: lr,
  $symbol: hn,
  $numberInt: la,
  $numberDecimal: Wr,
  $numberDouble: wt,
  $numberLong: me,
  $minKey: ln,
  $maxKey: on,
  $regex: Et,
  $regularExpression: Et,
  $timestamp: tn
};
function $l(e, t = {}) {
  if (typeof e == "number") {
    const a = e <= ni && e >= ii, n = e <= Sl && e >= Tl;
    if (t.relaxed || t.legacy)
      return e;
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (a)
        return new la(e);
      if (n)
        return t.useBigInt64 ? BigInt(e) : me.fromNumber(e);
    }
    return new wt(e);
  }
  if (e == null || typeof e != "object")
    return e;
  if (e.$undefined)
    return null;
  const r = Object.keys(e).filter((a) => a.startsWith("$") && e[a] != null);
  for (let a = 0; a < r.length; a++) {
    const n = wE[r[a]];
    if (n)
      return n.fromExtendedJSON(e, t);
  }
  if (e.$date != null) {
    const a = e.$date, n = /* @__PURE__ */ new Date();
    if (t.legacy)
      if (typeof a == "number")
        n.setTime(a);
      else if (typeof a == "string")
        n.setTime(Date.parse(a));
      else if (typeof a == "bigint")
        n.setTime(Number(a));
      else
        throw new Bs(`Unrecognized type for EJSON date: ${typeof a}`);
    else if (typeof a == "string")
      n.setTime(Date.parse(a));
    else if (me.isLong(a))
      n.setTime(a.toNumber());
    else if (typeof a == "number" && t.relaxed)
      n.setTime(a);
    else if (typeof a == "bigint")
      n.setTime(Number(a));
    else
      throw new Bs(`Unrecognized type for EJSON date: ${typeof a}`);
    return n;
  }
  if (e.$code != null) {
    const a = Object.assign({}, e);
    return e.$scope && (a.$scope = $l(e.$scope)), oa.fromExtendedJSON(e);
  }
  if (Ml(e) || e.$dbPointer) {
    const a = e.$ref ? e : e.$dbPointer;
    if (a instanceof Xt)
      return a;
    const n = Object.keys(a).filter((s) => s.startsWith("$"));
    let i = !0;
    if (n.forEach((s) => {
      ["$ref", "$id", "$db"].indexOf(s) === -1 && (i = !1);
    }), i)
      return Xt.fromExtendedJSON(a);
  }
  return e;
}
function _E(e, t) {
  return e.map((r, a) => {
    t.seenObjects.push({ propertyName: `index ${a}`, obj: null });
    try {
      return Wt(r, t);
    } finally {
      t.seenObjects.pop();
    }
  });
}
function lc(e) {
  const t = e.toISOString();
  return e.getUTCMilliseconds() !== 0 ? t : t.slice(0, -5) + "Z";
}
function Wt(e, t) {
  if (e instanceof Map || Xi(e)) {
    const r = /* @__PURE__ */ Object.create(null);
    for (const [a, n] of e) {
      if (typeof a != "string")
        throw new J("Can only serialize maps with string keys");
      r[a] = n;
    }
    return Wt(r, t);
  }
  if ((typeof e == "object" || typeof e == "function") && e !== null) {
    const r = t.seenObjects.findIndex((a) => a.obj === e);
    if (r !== -1) {
      const a = t.seenObjects.map((l) => l.propertyName), n = a.slice(0, r).map((l) => `${l} -> `).join(""), i = a[r], s = " -> " + a.slice(r + 1, a.length - 1).map((l) => `${l} -> `).join(""), f = a[a.length - 1], c = " ".repeat(n.length + i.length / 2), o = "-".repeat(s.length + (i.length + f.length) / 2 - 1);
      throw new J(`Converting circular structure to EJSON:
    ${n}${i}${s}${f}
    ${c}\\${o}/`);
    }
    t.seenObjects[t.seenObjects.length - 1].obj = e;
  }
  if (Array.isArray(e))
    return _E(e, t);
  if (e === void 0)
    return t.ignoreUndefined ? void 0 : null;
  if (e instanceof Date || Li(e)) {
    const r = e.getTime(), a = r > -1 && r < 2534023008e5;
    return t.legacy ? t.relaxed && a ? { $date: e.getTime() } : { $date: lc(e) } : t.relaxed && a ? { $date: lc(e) } : { $date: { $numberLong: e.getTime().toString() } };
  }
  if (typeof e == "number" && (!t.relaxed || !isFinite(e))) {
    if (Number.isInteger(e) && !Object.is(e, -0)) {
      if (e >= ii && e <= ni)
        return { $numberInt: e.toString() };
      if (e >= Tl && e <= Sl)
        return { $numberLong: e.toString() };
    }
    return { $numberDouble: Object.is(e, -0) ? "-0.0" : e.toString() };
  }
  if (typeof e == "bigint")
    return t.relaxed ? Number(BigInt.asIntN(64, e)) : { $numberLong: BigInt.asIntN(64, e).toString() };
  if (e instanceof RegExp || Ri(e)) {
    let r = e.flags;
    if (r === void 0) {
      const n = e.toString().match(/[gimuy]*$/);
      n && (r = n[0]);
    }
    return new Et(e.source, r).toExtendedJSON(t);
  }
  return e != null && typeof e == "object" ? EE(e, t) : e;
}
const yE = {
  Binary: (e) => new lr(e.value(), e.sub_type),
  Code: (e) => new oa(e.code, e.scope),
  DBRef: (e) => new Xt(e.collection || e.namespace, e.oid, e.db, e.fields),
  Decimal128: (e) => new Wr(e.bytes),
  Double: (e) => new wt(e.value),
  Int32: (e) => new la(e.value),
  Long: (e) => me.fromBits(e.low != null ? e.low : e.low_, e.low != null ? e.high : e.high_, e.low != null ? e.unsigned : e.unsigned_),
  MaxKey: () => new on(),
  MinKey: () => new ln(),
  ObjectId: (e) => new Oa(e),
  BSONRegExp: (e) => new Et(e.pattern, e.options),
  BSONSymbol: (e) => new hn(e.value),
  Timestamp: (e) => tn.fromBits(e.low, e.high)
};
function EE(e, t) {
  if (e == null || typeof e != "object")
    throw new J("not an object instance");
  const r = e._bsontype;
  if (typeof r > "u") {
    const a = {};
    for (const n of Object.keys(e)) {
      t.seenObjects.push({ propertyName: n, obj: null });
      try {
        const i = Wt(e[n], t);
        n === "__proto__" ? Object.defineProperty(a, n, {
          value: i,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }) : a[n] = i;
      } finally {
        t.seenObjects.pop();
      }
    }
    return a;
  } else {
    if (e != null && typeof e == "object" && typeof e._bsontype == "string" && e[Yi] !== ai)
      throw new Ki();
    if (vE(e)) {
      let a = e;
      if (typeof a.toExtendedJSON != "function") {
        const n = yE[e._bsontype];
        if (!n)
          throw new J("Unrecognized or invalid _bsontype: " + e._bsontype);
        a = n(a);
      }
      return r === "Code" && a.scope ? a = new oa(a.code, Wt(a.scope, t)) : r === "DBRef" && a.oid && (a = new Xt(Wt(a.collection, t), Wt(a.oid, t), Wt(a.db, t), Wt(a.fields, t))), a.toExtendedJSON(t);
    } else
      throw new J("_bsontype must be a string, but was: " + typeof r);
  }
}
function zl(e, t) {
  const r = {
    useBigInt64: (t == null ? void 0 : t.useBigInt64) ?? !1,
    relaxed: (t == null ? void 0 : t.relaxed) ?? !0,
    legacy: (t == null ? void 0 : t.legacy) ?? !1
  };
  return JSON.parse(e, (a, n) => {
    if (a.indexOf("\0") !== -1)
      throw new J(`BSON Document field names cannot contain null bytes, found: ${JSON.stringify(a)}`);
    return $l(n, r);
  });
}
function Gl(e, t, r, a) {
  r != null && typeof r == "object" && (a = r, r = void 0), t != null && typeof t == "object" && !Array.isArray(t) && (a = t, t = void 0);
  const n = Object.assign({ relaxed: !0, legacy: !1 }, a, {
    seenObjects: [{ propertyName: "(root)", obj: null }]
  }), i = Wt(e, n);
  return JSON.stringify(i, t, r);
}
function SE(e, t) {
  return t = t || {}, JSON.parse(Gl(e, t));
}
function TE(e, t) {
  return t = t || {}, zl(JSON.stringify(e), t);
}
const un = /* @__PURE__ */ Object.create(null);
un.parse = zl;
un.stringify = Gl;
un.serialize = SE;
un.deserialize = TE;
Object.freeze(un);
const rr = {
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
function vs(e, t) {
  try {
    return we.getNonnegativeInt32LE(e, t);
  } catch (r) {
    throw new Ut("BSON size cannot be negative", t, { cause: r });
  }
}
function ws(e, t) {
  let r = t;
  for (; e[r]; r++)
    ;
  if (r >= e.length - 1)
    throw new Ut("Null terminator not found", t);
  return r;
}
function kE(e, t = 0) {
  if (t ?? (t = 0), e.length < 5)
    throw new Ut(`Input must be at least 5 bytes, got ${e.length} bytes`, t);
  const r = vs(e, t);
  if (r > e.length - t)
    throw new Ut(`Parsed documentSize (${r} bytes) does not match input length (${e.length} bytes)`, t);
  if (e[t + r - 1] !== 0)
    throw new Ut("BSON documents must end in 0x00", t + r);
  const a = [];
  let n = t + 4;
  for (; n <= r + t; ) {
    const i = e[n];
    if (n += 1, i === 0) {
      if (n - t !== r)
        throw new Ut("Invalid 0x00 type byte", n);
      break;
    }
    const s = n, f = ws(e, n) - s;
    n += f + 1;
    let c;
    if (i === rr.double || i === rr.long || i === rr.date || i === rr.timestamp)
      c = 8;
    else if (i === rr.int)
      c = 4;
    else if (i === rr.objectId)
      c = 12;
    else if (i === rr.decimal)
      c = 16;
    else if (i === rr.bool)
      c = 1;
    else if (i === rr.null || i === rr.undefined || i === rr.maxKey || i === rr.minKey)
      c = 0;
    else if (i === rr.regex)
      c = ws(e, ws(e, n) + 1) + 1 - n;
    else if (i === rr.object || i === rr.array || i === rr.javascriptWithScope)
      c = vs(e, n);
    else if (i === rr.string || i === rr.binData || i === rr.dbPointer || i === rr.javascript || i === rr.symbol)
      c = vs(e, n) + 4, i === rr.binData && (c += 1), i === rr.dbPointer && (c += 12);
    else
      throw new Ut(`Invalid 0x${i.toString(16).padStart(2, "0")} type byte`, n);
    if (n + c > t + r - 1)
      throw new Ut("value reports length larger than document", n);
    a.push([i, s, f, n, c]), n += c;
  }
  return a;
}
const si = /* @__PURE__ */ Object.create(null);
si.parseToElements = kE;
si.ByteUtils = X;
si.NumberUtils = we;
Object.freeze(si);
const jl = 1024 * 1024 * 17;
let aa = X.allocate(jl);
function AE(e) {
  aa.length < e && (aa = X.allocate(e));
}
function FE(e, t = {}) {
  const r = typeof t.checkKeys == "boolean" ? t.checkKeys : !1, a = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, n = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0, i = typeof t.minInternalBufferSize == "number" ? t.minInternalBufferSize : jl;
  aa.length < i && (aa = X.allocate(i));
  const s = Vl(aa, e, r, 0, a, n, null), f = X.allocateUnsafe(s);
  return f.set(aa.subarray(0, s), 0), f;
}
function bE(e, t, r = {}) {
  const a = typeof r.checkKeys == "boolean" ? r.checkKeys : !1, n = typeof r.serializeFunctions == "boolean" ? r.serializeFunctions : !1, i = typeof r.ignoreUndefined == "boolean" ? r.ignoreUndefined : !0, s = typeof r.index == "number" ? r.index : 0, f = Vl(aa, e, a, 0, n, i, null);
  return t.set(aa.subarray(0, f), s), s + f - 1;
}
function CE(e, t = {}) {
  return Hl(X.toLocalBufferType(e), t);
}
function OE(e, t = {}) {
  t = t || {};
  const r = typeof t.serializeFunctions == "boolean" ? t.serializeFunctions : !1, a = typeof t.ignoreUndefined == "boolean" ? t.ignoreUndefined : !0;
  return Yy(e, r, a);
}
function IE(e, t, r, a, n, i) {
  const s = Object.assign({ allowObjectSmallerThanBufferSize: !0, index: 0 }, i), f = X.toLocalBufferType(e);
  let c = t;
  for (let o = 0; o < r; o++) {
    const l = we.getInt32LE(f, c);
    s.index = c, a[n + o] = Hl(f, s), c = c + l;
  }
  return c;
}
var Ur = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  BSONError: J,
  BSONOffsetError: Ut,
  BSONRegExp: Et,
  BSONRuntimeError: Bs,
  BSONSymbol: hn,
  BSONType: Sy,
  BSONValue: at,
  BSONVersionError: Ki,
  Binary: lr,
  ByteUtils: X,
  Code: oa,
  DBRef: Xt,
  Decimal128: Wr,
  Double: wt,
  EJSON: un,
  Int32: la,
  Long: me,
  MaxKey: on,
  MinKey: ln,
  NumberUtils: we,
  ObjectId: Oa,
  Timestamp: tn,
  UUID: Cr,
  bsonType: cn,
  calculateObjectSize: OE,
  deserialize: CE,
  deserializeStream: IE,
  onDemand: si,
  serialize: FE,
  serializeWithBufferAndIndex: bE,
  setInternalBufferSize: AE
});
const Ha = 1;
function Va(e) {
  const t = (/* @__PURE__ */ new Date()).toISOString(), r = e.blueprint, a = r && typeof r.x == "number" && typeof r.y == "number" && typeof r.w == "number" && typeof r.h == "number" ? { x: r.x, y: r.y, w: r.w, h: r.h } : void 0, n = Array.isArray(e.openings) ? e.openings.filter((i) => !!(i && typeof i == "object")).map((i) => ({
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
    createdAt: String(e.createdAt ?? t),
    updatedAt: String(e.updatedAt ?? t)
  };
}
function $a(e) {
  const t = (/* @__PURE__ */ new Date()).toISOString();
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
    createdAt: String(e.createdAt ?? t),
    updatedAt: String(e.updatedAt ?? t)
  };
}
class NE {
  constructor(t) {
    pe(this, "dataDir");
    pe(this, "blueprintPath");
    pe(this, "filesPath");
    pe(this, "legacyPath");
    pe(this, "queuePath");
    pe(this, "syncConfigPath");
    pe(this, "appSettingsPath");
    pe(this, "backupPath");
    this.dataDir = t, this.blueprintPath = gr.join(t, "blueprint.bson"), this.filesPath = gr.join(t, "files.bson"), this.legacyPath = gr.join(t, "filemap-data.bson"), this.queuePath = gr.join(t, "sync-queue.bson"), this.syncConfigPath = gr.join(t, "sync-config.bson"), this.appSettingsPath = gr.join(t, "app-settings.bson"), this.backupPath = gr.join(t, "backup.bson");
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
  async getSingleFileInfo(t) {
    if (!Ft(t))
      return {
        filePath: t,
        sizeBytes: 0,
        exists: !1,
        lastModified: null
      };
    const r = await _r.stat(t);
    return {
      filePath: t,
      sizeBytes: r.size,
      exists: !0,
      lastModified: r.mtime.toISOString()
    };
  }
  async getStorageInfo() {
    const [t, r] = await Promise.all([
      this.getSingleFileInfo(this.blueprintPath),
      this.getSingleFileInfo(this.filesPath)
    ]);
    return {
      folderPath: this.dataDir,
      blueprint: t,
      files: r
    };
  }
  async writeAtomicBson(t, r) {
    await _r.mkdir(gr.dirname(t), { recursive: !0 });
    const a = Ur.serialize(r), n = `${t}.tmp`;
    await _r.writeFile(n, a), await _r.rename(n, t);
  }
  async migrateLegacyIfNeeded() {
    if (Ft(this.legacyPath) && !Ft(this.blueprintPath) && !Ft(this.filesPath))
      try {
        const t = await _r.readFile(this.legacyPath);
        if (t.byteLength > 0) {
          const r = Ur.deserialize(t), a = Array.isArray(r.locations) ? r.locations.map(Va).filter((i) => i.id) : [], n = Array.isArray(r.files) ? r.files.map($a).filter((i) => i.id) : [];
          await this.saveBlueprint(a), await this.saveFiles(n);
        }
      } catch (t) {
        console.error("Legacy BSON migration skipped:", t);
      }
  }
  async load() {
    await this.migrateLegacyIfNeeded();
    let t = [];
    if (Ft(this.blueprintPath)) {
      const a = await _r.readFile(this.blueprintPath);
      if (a.byteLength > 0) {
        const n = Ur.deserialize(a);
        Array.isArray(n.locations) && (t = n.locations.map(Va).filter((i) => i.id));
      }
    } else
      await this.saveBlueprint([]);
    let r = [];
    if (Ft(this.filesPath)) {
      const a = await _r.readFile(this.filesPath);
      if (a.byteLength > 0) {
        const n = Ur.deserialize(a);
        Array.isArray(n.files) && (r = n.files.map($a).filter((i) => i.id));
      }
    } else
      await this.saveFiles([]);
    return {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: t,
      files: r
    };
  }
  async saveBlueprint(t) {
    const r = {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: t
    };
    return await this.writeAtomicBson(
      this.blueprintPath,
      r
    ), this.getStorageInfo();
  }
  async saveFiles(t) {
    const r = {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: t
    };
    return await this.writeAtomicBson(
      this.filesPath,
      r
    ), this.getStorageInfo();
  }
  async exportToFile(t, r) {
    const a = await this.load(), n = t === "blueprint" ? {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a.locations
    } : {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      files: a.files
    }, i = Ur.serialize(n);
    await _r.writeFile(r, i);
  }
  async importFromFile(t, r) {
    const a = await _r.readFile(r), n = Ur.deserialize(a);
    if (t === "blueprint") {
      const s = Array.isArray(n.locations) ? n.locations.map(Va).filter((f) => f.id) : [];
      return await this.saveBlueprint(s), { locations: s };
    }
    const i = Array.isArray(n.files) ? n.files.map($a).filter((s) => s.id) : [];
    return await this.saveFiles(i), { files: i };
  }
  async readRawBson(t) {
    await this.load();
    const r = t === "blueprint" ? this.blueprintPath : this.filesPath;
    return _r.readFile(r);
  }
  async writeRawBson(t, r) {
    const a = Ur.deserialize(r);
    if (t === "blueprint") {
      const i = Array.isArray(a.locations) ? a.locations.map(Va).filter((s) => s.id) : [];
      await this.saveBlueprint(i);
      return;
    }
    const n = Array.isArray(a.files) ? a.files.map($a).filter((i) => i.id) : [];
    await this.saveFiles(n);
  }
  async loadSyncConfig() {
    if (!Ft(this.syncConfigPath))
      return { role: "standalone", adminIp: "", port: 4747 };
    try {
      const t = await _r.readFile(this.syncConfigPath), r = Ur.deserialize(t);
      return {
        role: r.role === "admin" || r.role === "employee" ? r.role : "standalone",
        adminIp: typeof r.adminIp == "string" ? r.adminIp : "",
        port: typeof r.port == "number" && r.port > 0 ? r.port : 4747
      };
    } catch {
      return { role: "standalone", adminIp: "", port: 4747 };
    }
  }
  async saveSyncConfig(t) {
    await this.writeAtomicBson(
      this.syncConfigPath,
      t
    );
  }
  async loadAppSettings() {
    if (!Ft(this.appSettingsPath))
      return { autoStartOnBoot: !1, runInBackground: !0 };
    try {
      const t = await _r.readFile(this.appSettingsPath), r = Ur.deserialize(t);
      return {
        autoStartOnBoot: !!r.autoStartOnBoot,
        runInBackground: r.runInBackground !== !1
      };
    } catch {
      return { autoStartOnBoot: !1, runInBackground: !0 };
    }
  }
  async saveAppSettings(t) {
    await this.writeAtomicBson(
      this.appSettingsPath,
      t
    );
  }
  async loadBackupData() {
    if (!Ft(this.backupPath))
      return { destinationPath: "", items: [] };
    try {
      const t = await _r.readFile(this.backupPath);
      if (t.byteLength === 0) return { destinationPath: "", items: [] };
      const r = Ur.deserialize(t);
      return {
        destinationPath: typeof r.destinationPath == "string" ? r.destinationPath : "",
        items: Array.isArray(r.items) ? r.items : []
      };
    } catch {
      return { destinationPath: "", items: [] };
    }
  }
  async saveBackupData(t) {
    await this.writeAtomicBson(
      this.backupPath,
      t
    );
  }
  async loadSyncQueue() {
    if (!Ft(this.queuePath)) return [];
    try {
      const t = await _r.readFile(this.queuePath);
      if (t.byteLength === 0) return [];
      const r = Ur.deserialize(t);
      return Array.isArray(r.ops) ? r.ops : [];
    } catch {
      return [];
    }
  }
  async saveSyncQueue(t) {
    await this.writeAtomicBson(this.queuePath, { ops: t });
  }
  async applySyncOperations(t) {
    const r = await this.load();
    let a = [...r.locations], n = [...r.files], i = !1, s = !1;
    for (const f of t)
      if (f.type === "upsert_file") {
        const c = $a(f.file), o = n.findIndex((l) => l.id === c.id);
        o >= 0 ? n[o] = c : n.unshift(c), s = !0;
      } else if (f.type === "delete_file")
        n = n.filter((c) => c.id !== f.fileId), s = !0;
      else if (f.type === "replace_files")
        n = f.files.map($a).filter((c) => c.id), s = !0;
      else if (f.type === "upsert_location") {
        const c = Va(f.location), o = a.findIndex((l) => l.id === c.id);
        o >= 0 ? a[o] = c : a.push(c), i = !0;
      } else f.type === "delete_location" ? (a = a.filter((c) => c.id !== f.locationId), i = !0) : f.type === "replace_blueprint" ? (a = f.locations.map(Va).filter((c) => c.id), i = !0) : f.type === "replace_backup" && f.backup && await this.saveBackupData(f.backup);
    return i && await this.saveBlueprint(a), s && await this.saveFiles(n), {
      version: Ha,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      locations: a,
      files: n
    };
  }
}
function BE() {
  const e = vh.networkInterfaces(), t = [];
  for (const r of Object.keys(e))
    for (const a of e[r] ?? [])
      a.family === "IPv4" && !a.internal && t.push(a.address);
  return t;
}
function hc(e, t) {
  const r = e.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return r ? r.includes(":") ? `http://${r}` : `http://${r}:${t}` : "";
}
class DE {
  constructor(t, r) {
    pe(this, "store");
    pe(this, "onDataUpdated");
    pe(this, "onBackupUpdated");
    pe(this, "onStatusChanged");
    pe(this, "config", { role: "standalone", adminIp: "", port: 4747 });
    pe(this, "server", null);
    pe(this, "pollTimer", null);
    pe(this, "adminOnline", !1);
    pe(this, "lastSyncedAt", null);
    pe(this, "lastError", null);
    pe(this, "syncing", !1);
    this.store = t, this.onDataUpdated = r.onDataUpdated, this.onBackupUpdated = r.onBackupUpdated, this.onStatusChanged = r.onStatusChanged;
  }
  async init() {
    this.config = await this.store.loadSyncConfig(), await this.applyMode();
  }
  async dispose() {
    this.stopPolling(), await this.stopServer();
  }
  async getStatus() {
    var r;
    const t = await this.store.loadSyncQueue();
    return {
      role: this.config.role,
      adminIp: this.config.adminIp,
      port: this.config.port,
      serverRunning: !!((r = this.server) != null && r.listening),
      localIps: BE(),
      adminOnline: this.config.role === "admin" ? !0 : this.adminOnline,
      pendingCount: t.length,
      lastSyncedAt: this.lastSyncedAt,
      lastError: this.lastError
    };
  }
  async setConfig(t) {
    this.config = {
      role: t.role,
      adminIp: t.adminIp.trim(),
      port: t.port > 0 ? t.port : 4747
    }, await this.store.saveSyncConfig(this.config), this.lastError = null, await this.applyMode();
    const r = await this.getStatus();
    return this.onStatusChanged(r), r;
  }
  async emitStatus() {
    this.onStatusChanged(await this.getStatus());
  }
  async applyMode() {
    this.stopPolling(), await this.stopServer(), this.adminOnline = !1, this.config.role === "admin" ? await this.startServer() : this.config.role === "employee" && (this.startPolling(), this.syncNow());
  }
  startPolling() {
    this.stopPolling(), this.pollTimer = setInterval(() => {
      this.config.role === "employee" && this.syncNow();
    }, 8e3);
  }
  stopPolling() {
    this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
  }
  async stopServer() {
    if (!this.server) return;
    const t = this.server;
    this.server = null, await new Promise((r) => {
      t.close(() => r());
    });
  }
  async startServer() {
    const t = mh.createServer(async (r, a) => {
      const n = (r.url ?? "/").split("?")[0];
      try {
        if (r.method === "GET" && n === "/api/ping") {
          a.writeHead(200, { "Content-Type": "application/json" }), a.end(
            JSON.stringify({
              ok: !0,
              role: "admin",
              timestamp: (/* @__PURE__ */ new Date()).toISOString()
            })
          );
          return;
        }
        if (r.method === "GET" && n === "/api/bson/blueprint") {
          const i = await this.store.readRawBson("blueprint");
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": i.byteLength
          }), a.end(i);
          return;
        }
        if (r.method === "GET" && n === "/api/bson/files") {
          const i = await this.store.readRawBson("files");
          a.writeHead(200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": i.byteLength
          }), a.end(i);
          return;
        }
        if (r.method === "POST" && n === "/api/sync") {
          const i = [];
          for await (const u of r)
            i.push(Buffer.isBuffer(u) ? u : Buffer.from(u));
          const s = Buffer.concat(i), f = Ur.deserialize(s), c = Array.isArray(f.ops) ? f.ops : [], o = await this.store.applySyncOperations(c), l = await this.store.loadBackupData();
          this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.onDataUpdated(o), c.some((u) => u.type === "replace_backup") && this.onBackupUpdated(l), this.emitStatus();
          const h = Ur.serialize({
            ok: !0,
            data: o,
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
    await new Promise((r) => {
      t.on("error", (a) => {
        this.lastError = a.message, r();
      }), t.listen(this.config.port, "0.0.0.0", () => {
        this.server = t, this.lastError = null, r();
      });
    });
  }
  async enqueueOperation(t) {
    if (this.config.role !== "employee") return;
    const r = await this.store.loadSyncQueue();
    r.push(t), await this.store.saveSyncQueue(r), await this.emitStatus(), this.syncNow();
  }
  async downloadFromAdmin() {
    const t = hc(this.config.adminIp, this.config.port);
    if (!t)
      return { ok: !1, error: "Please enter the Admin IP address first." };
    try {
      const [r, a] = await Promise.all([
        fetch(`${t}/api/bson/blueprint`, { signal: AbortSignal.timeout(5e3) }),
        fetch(`${t}/api/bson/files`, { signal: AbortSignal.timeout(5e3) })
      ]);
      if (!r.ok || !a.ok)
        throw new Error("Admin server returned an error.");
      const n = Buffer.from(await r.arrayBuffer()), i = Buffer.from(await a.arrayBuffer());
      await this.store.writeRawBson("blueprint", n), await this.store.writeRawBson("files", i);
      const s = await this.store.load();
      return this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, this.onDataUpdated(s), await this.emitStatus(), { ok: !0, data: s };
    } catch (r) {
      const a = r instanceof Error ? r.message : "Could not reach Admin server";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, error: a };
    }
  }
  async syncNow() {
    if (this.config.role !== "employee")
      return { ok: !0, syncedCount: 0 };
    const t = hc(this.config.adminIp, this.config.port);
    if (!t)
      return { ok: !1, syncedCount: 0, error: "Admin IP is not set." };
    if (this.syncing)
      return { ok: !1, syncedCount: 0 };
    this.syncing = !0;
    try {
      const r = await this.store.loadSyncQueue();
      if (r.length === 0) {
        if (!(await fetch(`${t}/api/ping`, {
          signal: AbortSignal.timeout(3500)
        })).ok) throw new Error("Admin server unreachable");
        return this.adminOnline = !0, this.lastError = null, await this.emitStatus(), { ok: !0, syncedCount: 0 };
      }
      const a = Ur.serialize({ ops: r }), n = await fetch(`${t}/api/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: new Uint8Array(a),
        signal: AbortSignal.timeout(6e3)
      });
      if (!n.ok)
        throw new Error(`Sync failed (${n.status})`);
      const i = Buffer.from(await n.arrayBuffer()), s = Ur.deserialize(i);
      return await this.store.saveSyncQueue([]), s.data && (await this.store.saveBlueprint(s.data.locations), await this.store.saveFiles(s.data.files), this.onDataUpdated(s.data)), s.backup && (await this.store.saveBackupData(s.backup), this.onBackupUpdated(s.backup)), this.adminOnline = !0, this.lastSyncedAt = (/* @__PURE__ */ new Date()).toISOString(), this.lastError = null, await this.emitStatus(), { ok: !0, syncedCount: r.length, data: s.data };
    } catch (r) {
      const a = r instanceof Error ? r.message : "Admin offline";
      return this.adminOnline = !1, this.lastError = a, await this.emitStatus(), { ok: !1, syncedCount: 0, error: a };
    } finally {
      this.syncing = !1;
    }
  }
}
const Xl = gr.dirname(gh(import.meta.url));
process.env.APP_ROOT = gr.join(Xl, "..");
const Ds = process.env.VITE_DEV_SERVER_URL, jE = gr.join(process.env.APP_ROOT, "dist-electron"), Yl = gr.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = Ds ? gr.join(process.env.APP_ROOT, "public") : Yl;
let Se = null, ma = null, _s = null, Gt = null, Br = { autoStartOnBoot: !1, runInBackground: !0 }, O0 = !1;
function Ye() {
  return _s || (_s = new NE(na.getPath("userData"))), _s;
}
function Jr() {
  return Gt || (Gt = new DE(Ye(), {
    onDataUpdated: (e) => {
      Se == null || Se.webContents.send("filemap:data-updated", e);
    },
    onBackupUpdated: (e) => {
      Se == null || Se.webContents.send("filemap:backup-updated", e);
    },
    onStatusChanged: (e) => {
      Se == null || Se.webContents.send("filemap:sync-status-changed", e);
    }
  })), Gt;
}
function RE() {
  er.handle("filemap:load", async () => Ye().load()), er.handle("filemap:save-blueprint", async (t, r) => {
    const a = await Ye().saveBlueprint(r);
    return await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_blueprint",
      locations: r
    }), a;
  }), er.handle("filemap:save-files", async (t, r) => {
    const a = await Ye().saveFiles(r);
    return await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_files",
      files: r
    }), a;
  }), er.handle("filemap:sync-status", async () => Jr().getStatus()), er.handle("filemap:set-sync-config", async (t, r) => Jr().setConfig(r)), er.handle("filemap:download-from-admin", async () => Jr().downloadFromAdmin()), er.handle("filemap:sync-now", async () => Jr().syncNow()), er.handle("filemap:get-app-settings", async () => Br), er.handle("filemap:set-app-settings", async (t, r) => (Br = {
    autoStartOnBoot: !!r.autoStartOnBoot,
    runInBackground: !!r.runInBackground
  }, await Ye().saveAppSettings(Br), I0(Br.autoStartOnBoot), Kl(), Br)), er.handle("filemap:backup-load", async () => Ye().loadBackupData()), er.handle("filemap:backup-select-dest", async () => {
    const t = Se ?? Mt.getFocusedWindow(), r = {
      title: "Select Backup Location Folder",
      properties: ["openDirectory", "createDirectory"]
    }, a = t ? await zr.showOpenDialog(t, r) : await zr.showOpenDialog(r), n = await Ye().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const i = { ...n, destinationPath: a.filePaths[0] };
    return await Ye().saveBackupData(i), await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), i;
  }), er.handle("filemap:backup-add-files", async () => {
    const t = Se ?? Mt.getFocusedWindow(), r = {
      title: "Select Files to Backup",
      properties: ["openFile", "multiSelections"]
    }, a = t ? await zr.showOpenDialog(t, r) : await zr.showOpenDialog(r), n = await Ye().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const i = new Set(n.items.map((c) => c.sourcePath)), s = a.filePaths.filter((c) => !i.has(c)).map((c) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: gr.basename(c),
      sourcePath: c,
      kind: "file",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), f = { ...n, items: [...n.items, ...s] };
    return await Ye().saveBackupData(f), s.length > 0 && await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: f
    }), f;
  }), er.handle("filemap:backup-add-folders", async () => {
    const t = Se ?? Mt.getFocusedWindow(), r = {
      title: "Select Folders to Backup",
      properties: ["openDirectory", "multiSelections"]
    }, a = t ? await zr.showOpenDialog(t, r) : await zr.showOpenDialog(r), n = await Ye().loadBackupData();
    if (a.canceled || a.filePaths.length === 0)
      return n;
    const i = new Set(n.items.map((c) => c.sourcePath)), s = a.filePaths.filter((c) => !i.has(c)).map((c) => ({
      id: `bkp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: gr.basename(c),
      sourcePath: c,
      kind: "folder",
      backedUp: !1,
      lastBackedUpAt: null,
      backupTargetPath: null,
      lastError: null
    })), f = { ...n, items: [...n.items, ...s] };
    return await Ye().saveBackupData(f), s.length > 0 && await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: f
    }), f;
  }), er.handle("filemap:backup-remove-item", async (t, r) => {
    const a = await Ye().loadBackupData(), n = {
      ...a,
      items: a.items.filter((i) => i.id !== r)
    };
    return await Ye().saveBackupData(n), await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: n
    }), n;
  });
  const e = async (t, r) => {
    if (!r)
      return { ...t, backedUp: !1, lastError: "Please select a backup location first." };
    try {
      await _r.mkdir(r, { recursive: !0 });
      const a = gr.join(r, t.name);
      return await _r.cp(t.sourcePath, a, { recursive: !0, force: !0 }), {
        ...t,
        backedUp: !0,
        lastBackedUpAt: (/* @__PURE__ */ new Date()).toISOString(),
        backupTargetPath: a,
        lastError: null
      };
    } catch (a) {
      return {
        ...t,
        backedUp: !1,
        lastError: a instanceof Error ? a.message : "Backup failed"
      };
    }
  };
  er.handle("filemap:backup-run-item", async (t, r) => {
    const a = await Ye().loadBackupData();
    let n;
    const i = await Promise.all(
      a.items.map(async (f) => f.id !== r ? f : (n = await e(f, a.destinationPath), n))
    ), s = { ...a, items: i };
    return await Ye().saveBackupData(s), await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: s
    }), {
      data: s,
      ok: !!(n != null && n.backedUp),
      error: (n == null ? void 0 : n.lastError) ?? void 0
    };
  }), er.handle("filemap:backup-run-all", async () => {
    const t = await Ye().loadBackupData();
    let r = 0, a = 0;
    const n = [];
    for (const s of t.items) {
      const f = await e(s, t.destinationPath);
      f.backedUp ? r += 1 : a += 1, n.push(f);
    }
    const i = { ...t, items: n };
    return await Ye().saveBackupData(i), await Jr().enqueueOperation({
      id: `op_${Date.now().toString(36)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: "replace_backup",
      backup: i
    }), { data: i, successCount: r, failCount: a };
  }), er.handle("filemap:backup-open-dest", async () => {
    const t = await Ye().loadBackupData();
    t.destinationPath && await L0.openPath(t.destinationPath);
  }), er.handle("filemap:storage-info", async () => Ye().getStorageInfo()), er.handle("filemap:open-data-folder", async () => {
    const t = Ye().getFilesPath();
    L0.showItemInFolder(t);
  }), er.handle("filemap:export-bson", async (t, r) => {
    const a = Se ?? Mt.getFocusedWindow(), i = {
      title: `Export ${r === "blueprint" ? "Blueprint" : "Files"} as BSON`,
      defaultPath: `${r === "blueprint" ? "blueprint" : "files"}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.bson`,
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, s = a ? await zr.showSaveDialog(a, i) : await zr.showSaveDialog(i);
    return s.canceled || !s.filePath ? { canceled: !0 } : (await Ye().exportToFile(r, s.filePath), { canceled: !1, target: r, filePath: s.filePath });
  }), er.handle("filemap:import-bson", async (t, r) => {
    const a = Se ?? Mt.getFocusedWindow(), n = {
      title: `Import ${r === "blueprint" ? "Blueprint" : "Files"} BSON`,
      properties: ["openFile"],
      filters: [{ name: "BSON Database", extensions: ["bson"] }]
    }, i = a ? await zr.showOpenDialog(a, n) : await zr.showOpenDialog(n);
    if (i.canceled || i.filePaths.length === 0)
      return { canceled: !0 };
    const s = await Ye().importFromFile(r, i.filePaths[0]);
    return {
      canceled: !1,
      target: r,
      filePath: i.filePaths[0],
      locations: s.locations,
      files: s.files
    };
  }), er.handle("filemap:download-sample-excel", async () => {
    const t = Se ?? Mt.getFocusedWindow(), r = {
      title: "Save Sample Excel Template",
      defaultPath: "filemap-sample.xlsx",
      filters: [{ name: "Excel Workbook", extensions: ["xlsx"] }]
    }, a = t ? await zr.showSaveDialog(t, r) : await zr.showSaveDialog(r);
    if (a.canceled || !a.filePath)
      return { canceled: !0 };
    const n = [
      { sno: 1, filename: "GST Returns FY 2025-26", "file number": "FIN-014" },
      { sno: 2, filename: "Vendor Invoices Q3", "file number": "VND-089" },
      { sno: 3, filename: "Employee Offer Letters & NDAs", "file number": "HR-021" }
    ], i = wi.json_to_sheet(n);
    i["!cols"] = [{ wch: 8 }, { wch: 36 }, { wch: 16 }];
    const s = wi.book_new();
    wi.book_append_sheet(s, i, "Files");
    const f = wl(s, { type: "buffer", bookType: "xlsx" });
    return await _r.writeFile(a.filePath, f), { canceled: !1, filePath: a.filePath };
  }), er.handle("filemap:import-excel", async () => {
    const t = Se ?? Mt.getFocusedWindow(), r = {
      title: "Upload Excel / CSV File List",
      properties: ["openFile"],
      filters: [
        { name: "Excel & CSV Files", extensions: ["xlsx", "xls", "csv"] }
      ]
    }, a = t ? await zr.showOpenDialog(t, r) : await zr.showOpenDialog(r);
    if (a.canceled || a.filePaths.length === 0)
      return { canceled: !0 };
    const n = a.filePaths[0];
    try {
      const i = await _r.readFile(n), s = Ns(i, { type: "buffer" }), f = s.SheetNames[0];
      if (!f)
        return { canceled: !1, filePath: n, error: "Excel file has no sheets." };
      const c = s.Sheets[f], o = wi.sheet_to_json(c, {
        defval: ""
      }), l = (u) => u.toLowerCase().replace(/[\s._-]+/g, ""), h = [];
      for (const u of o) {
        const x = Object.entries(u);
        let p = "", d = "", g = "";
        for (const [w, E] of x) {
          const v = l(w), N = String(E ?? "").trim();
          !p && ["sno", "slno", "srno", "serial", "serialno", "serialnumber"].includes(v) ? p = N : !g && ["filenumber", "fileno", "filecode", "filenum", "fnum", "fno", "docno", "number", "code", "ref", "refno"].includes(v) ? g = N : !d && ["filename", "name", "title", "particulars", "subject", "description", "details", "document", "documentname", "file"].includes(v) && (d = N);
        }
        if (!d && x.length >= 2) {
          const w = x.map(([, E]) => String(E ?? "").trim()).filter((E) => E !== p && E !== g);
          !p && !g && x.length >= 3 ? (p = w[0] ?? "", d = w[1] ?? "", g = w[2] ?? "") : w.length > 0 && (d = w[0], !g && w.length > 1 && (g = w[1]));
        }
        (d || g) && h.push({
          sno: p,
          title: d || `File ${g}`,
          fileCode: g.toUpperCase()
        });
      }
      return {
        canceled: !1,
        filePath: n,
        fileName: gr.basename(n),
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
function I0(e) {
  try {
    na.setLoginItemSettings({
      openAtLogin: e,
      path: process.execPath,
      args: e ? ["--hidden"] : []
    });
  } catch (t) {
    console.error("Failed to update login item settings:", t);
  }
}
function LE() {
  const t = Buffer.alloc(1024);
  for (let r = 0; r < 16; r++)
    for (let a = 0; a < 16; a++) {
      const n = (r * 16 + a) * 4, i = a === 0 || r === 0 || a === 15 || r === 15, s = a >= 5 && a <= 10 && r >= 5 && r <= 10;
      i ? (t[n] = 55, t[n + 1] = 48, t[n + 2] = 163, t[n + 3] = 255) : s ? (t[n] = 255, t[n + 1] = 255, t[n + 2] = 255, t[n + 3] = 255) : (t[n] = 79, t[n + 1] = 70, t[n + 2] = 229, t[n + 3] = 255);
    }
  return dh.createFromBitmap(t, { width: 16, height: 16 });
}
function Kl() {
  if (!ma) return;
  const e = () => {
    Se ? (Se.isMaximized() || Se.maximize(), Se.show(), Se.focus()) : qi(!1);
  }, t = ph.buildFromTemplate([
    { label: "Open FileMap", click: e },
    {
      label: "Start on System Boot",
      type: "checkbox",
      checked: Br.autoStartOnBoot,
      click: async (r) => {
        Br = { ...Br, autoStartOnBoot: r.checked }, await Ye().saveAppSettings(Br), I0(Br.autoStartOnBoot), Se == null || Se.webContents.send("filemap:app-settings-changed", Br);
      }
    },
    { type: "separator" },
    {
      label: "Quit FileMap",
      click: () => {
        O0 = !0, Gt == null || Gt.dispose(), na.quit();
      }
    }
  ]);
  ma.setContextMenu(t);
}
function PE() {
  if (ma) return;
  const e = LE();
  ma = new xh(e), ma.setToolTip("FileMap — Office File Locator");
  const t = () => {
    Se ? (Se.isMaximized() || Se.maximize(), Se.show(), Se.focus()) : qi(!1);
  };
  Kl(), ma.on("click", t), ma.on("double-click", t);
}
function qi(e = !1) {
  Se = new Mt({
    title: "FileMap — Office File Locator",
    width: 1240,
    height: 800,
    minWidth: 940,
    minHeight: 620,
    frame: !0,
    fullscreen: !1,
    show: !1,
    backgroundColor: "#f8fafc",
    icon: gr.join(process.env.VITE_PUBLIC, "logomain.png"),
    webPreferences: {
      preload: gr.join(Xl, "preload.mjs")
    }
  }), Se.setMenuBarVisibility(!1), Se.once("ready-to-show", () => {
    e || (Se == null || Se.maximize(), Se == null || Se.show());
  }), Se.on("close", (t) => {
    !O0 && Br.runInBackground && (t.preventDefault(), Se == null || Se.hide());
  }), Ds ? Se.loadURL(Ds) : Se.loadFile(gr.join(Yl, "index.html"));
}
na.on("before-quit", () => {
  O0 = !0;
});
na.on("window-all-closed", () => {
  process.platform !== "darwin" && !Br.runInBackground && (Gt == null || Gt.dispose(), na.quit(), Se = null);
});
na.on("activate", () => {
  Mt.getAllWindows().length === 0 ? qi(!1) : Se == null || Se.show();
});
na.whenReady().then(async () => {
  RE(), Br = await Ye().loadAppSettings(), I0(Br.autoStartOnBoot), await Jr().init(), PE();
  const e = process.argv.includes("--hidden") && Br.runInBackground;
  qi(e);
});
export {
  jE as MAIN_DIST,
  Yl as RENDERER_DIST,
  Ds as VITE_DEV_SERVER_URL
};
