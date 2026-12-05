// ../protocol/src/types.ts
var e = [
	"dark",
	"light",
	"hover",
	"focus",
	"focus-visible",
	"active",
	"before",
	"after",
	"placeholder"
];
function t(e) {
	return e === "dark" || e === "light";
}
function n(e) {
	return e === "before" || e === "after" || e === "placeholder";
}
function r(t) {
	let n = new Set(t);
	return e.filter((e) => n.has(e));
}
function i(e) {
	return e.kind === "token" ? e.name : `@${e.name}`;
}
var a = {
	png: "image/png",
	jpg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	pdf: "application/pdf",
	txt: "text/plain",
	md: "text/markdown",
	csv: "text/csv",
	json: "application/json"
};
function o(e) {
	let t = e.split(".").pop()?.toLowerCase();
	return t === "pdf" ? "pdf" : t === "png" || t === "jpg" || t === "jpeg" || t === "gif" || t === "webp" ? "image" : "text";
}
var s = {
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	pdf: "application/pdf",
	txt: "text/plain",
	log: "text/plain",
	text: "text/plain",
	md: "text/markdown",
	markdown: "text/markdown",
	csv: "text/csv",
	json: "application/json"
};
function c(e, t) {
	let n = t.split(";")[0]?.trim().toLowerCase() ?? "";
	return Object.values(a).includes(n) ? n : s[e.split(".").pop()?.toLowerCase() ?? ""] ?? null;
}
var l = [...new Set(Object.values(a))].join(",") + "," + Object.keys(s).map((e) => `.${e}`).join(",");
function u(e) {
	return [e.target, ...e.others ?? []];
}
// ../protocol/src/format.ts
var d = {
	all: {
		label: "All of them",
		means: "every one gets it: change the component (or the shared code) itself, taking out what you added for this one alone. Copies with no component (plain HTML, repeated by hand): every look-alike on this page, not other pages."
	},
	one: {
		label: "Only this",
		means: "only this one keeps it, changed where this instance is used, with what the component already accepts: classes passed through its `className` (merged the way the project does, `cn`, `twMerge`), or one of its props. If it accepts neither, add the smallest pass-through (accept a `className`), not a variant. Never inline styles. If it's so already, there's nothing more to change."
	},
	variant: {
		label: "New variant",
		means: "add a named option to the component, the way it defines its variants (a `cva` variant, a `variant` or `size` prop, a modifier class), named for its purpose, and use it here in place of the one-off change. Say its name in your notes."
	}
};
function f({ min: e, max: t }) {
	return e !== void 0 && e === t ? `${e}px only` : e !== void 0 && t !== void 0 ? `${e}–${t}px` : e === void 0 ? t === void 0 ? "every width" : `to ${t}px` : `from ${e}px`;
}
// ../protocol/src/bridge.ts
var p = 4757, m = "usepilot@github:envokerid/pilot#npm";
function h(e) {
	let t = e.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
	if (!t) return !1;
	if (t === "localhost" || t === "0.0.0.0" || t === "::1" || t === "::" || /\.(localhost|local|test|internal|lan|home\.arpa|ts\.net)$/.test(t)) return !0;
	let n = /^(\d{1,3})\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/.exec(t);
	if (n) {
		let [e, t] = [Number(n[1]), Number(n[2])];
		return e === 127 || e === 10 || e === 172 && t >= 16 && t <= 31 || e === 192 && t === 168 || e === 169 && t === 254;
	}
	return t.includes(":") ? /^f[cd][0-9a-f]{2}:/.test(t) || /^fe[89ab][0-9a-f]:/.test(t) : !t.includes(".");
}
// ../../node_modules/.pnpm/preact@11.2.0/node_modules/preact/dist/preact.mjs
var g, _, v, y, b, x, S, C, w, T, E, D = Symbol.for("pv"), O = {}, k = [], A = /^m(i|n|o|s|text|space)$/, j = Array.isArray, M = k.slice, N = Object.assign;
function P(e) {
	e && e.parentNode && e.remove();
}
function ee(e, t, n, r, i) {
	var a = {
		type: e,
		props: t,
		key: n,
		ref: r,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: D,
		__v: i || ++_,
		__i: -1,
		__u: 0
	};
	return !i && g.vnode && g.vnode(a), a;
}
function F(e) {
	return e.children;
}
function I(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function te(e, t) {
	if (t == null) return e.__ && te(e.__, e.__i + 1);
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
	return typeof e.type != "function" || e.props.__P ? null : te(e);
}
function ne(e) {
	var t, n = e.__v, r = n.__e, i = [], a = [], o = e.__P;
	o && ((t = N({ constructor: D }, n)).__v = n.__v + 1, g.vnode && g.vnode(t), de(o, t, n, e.__n, o.namespaceURI, 32 & n.__u ? [r] : null, i, r || te(n), 32 & n.__u, a), t.__v = n.__v, t.__.__k[t.__i] = t, me(i, t, a), n.__ = n.__e = null, t.__e != r && L(t));
}
function L(e) {
	if ((e = e.__) && e.__c && !e.props.__P) return e.__e = null, e.__k.some(function(t) {
		return t && (e.__e = t.__e);
	}), L(e);
}
function re(e) {
	(8 & e.__g || (e.__g |= 8, v.push(e), b++)) && y == g.debounceRendering || ((y = g.debounceRendering) || queueMicrotask)(ie);
}
function ie() {
	try {
		for (var e, t = 1; v.length;) v.length > t && v.sort(x), e = v.shift(), t = v.length, 8 & e.__g && ne(e);
	} finally {
		(b = v.length) && (y || queueMicrotask)(ie);
	}
}
function R(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _ = r.__k || k, v = t.length;
	for (c = z(n, t, _, c, v), d = 0; d < v; d++) (p = n.__k[d]) != null && (f = ~p.__i && _[p.__i] || O, p.__i = d, g = de(e, p, f, i, a, o, s, c, l, u), m = p.__e, (f.ref != p.ref || 8 & f.__u) && (f.ref && ge(f.ref, null, p, f), p.ref && u.push(p.ref, p.__c || m, p)), h ||= m, 4 & p.__u ? (c = ae(p, c, e, !f.__v), f.__e && (f.__e = null)) : typeof p.type == "function" && g !== void 0 ? c = g : m && (c = m.nextSibling), p.__u &= -21);
	return n.__e = h, c;
}
function z(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p, m = n.length, h = m, g = 0, _ = 0, v = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = v[a] = ee(null, o) : j(o) ? o = v[a] = ee(F, { children: o }) : o.constructor === D && o.__b ? o = v[a] = ee(o.type, o.props, o.key, o.ref, o.__v) : v[a] = o, c = a + g, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = se(o, n, c, h)) && (h--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? g-- : l == c + 1 ? g++ : l != c && (l > c ? g-- : g++, _ = 1)) : (~l || (i > m ? g-- : i < m && g++), typeof o.type != "function" && (o.__u |= 4))) : v[a] = null;
	if (_) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = v[a]) && 16 & o.__u) {
			for (g = 0, f = u.length; g < f;) u[p = g + f >> 1] < o.__i ? g = p + 1 : f = p;
			u[g] = o.__i, d[a] = g + 1;
		}
		for (g = u.length; a--;) d[a] && (d[a] == g ? g-- : v[a].__u |= 4);
	}
	if (h) for (a = 0; a < m; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = te(s)), _e(s, s));
	return r;
}
function ae(e, t, n, r) {
	var i, a, o, s;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) i[a] && (i[a].__ = e, t = ae(i[a], t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = te(e)) && !t.parentNode && (t = null), o = e.__e, s = t; s && s.nodeType == 8;) s = s.nextSibling;
	for (o != s && (!r && n.moveBefore && o.parentNode ? n.moveBefore(o, t) : n.insertBefore(o, t || null)), t = o; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function oe(e, t) {
	return t ||= [], e != null && typeof e != "boolean" && (j(e) ? e.some(function(e) {
		oe(e, t);
	}) : t.push(e)), t;
}
function se(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function ce(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function le(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || ce(e.style, t);
			if (n) for (t in n) r && n[t] == r[t] || ce(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), typeof r != "function" && (r = null), (e.__e ||= {})[t] = n, n && r || (o = T[t] || (T[t] = ue(t)), (e.__a ||= {})[t] = w, a = t != (t = t.replace(C, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			return;
		} catch {}
		if (typeof n == "function") return;
		n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n);
	}
}
function ue(e) {
	return function(t) {
		var n = this.__e;
		if (n) {
			if (n = n[e], t[S] == null) t[S] = w++;
			else if (t[S] < this.__a[e]) return;
			return n(g.event ? g.event(t) : t);
		}
	};
}
function de(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, _, v, y, b, x, S, C, w, T, E, O, A, M = t.type;
	if (t.constructor !== D) return null;
	128 & n.__u && (c = 32 & n.__u, u = n.__c.__z) && (t.__u |= c, d = a = [], u.nodeType == 8 ? s = fe(u, a) : a.push(u), s = a[0] || s), (u = g.__b) && u(t);
	n: if (typeof M == "function") {
		f = o.length;
		try {
			if (v = t.props, y = (u = M.prototype) && u.render, b = (u = M.contextType) && r[u.__c], x = u ? b ? b.props.value : u.__ : r, (p = n.__c) ? (t.__c = p, 2 & p.__g && (p.__g |= 1)) : (y ? t.__c = p = new M(v, x) : (t.__c = p = new I(v, x), p.constructor = M, p.render = ve), b && b.sub(p), p.state || (p.state = {}), p.__n = r, p.__g |= 8, p.__h = [], p.__k = []), y && (p.__s || (p.__s = p.state), M.getDerivedStateFromProps && (p.__s == p.state && (p.__s = N({}, p.__s)), N(p.__s, M.getDerivedStateFromProps(v, p.__s)))), m = p.props, h = p.state, p.__v = t, n.__c) {
				if (v !== m && y && !M.getDerivedStateFromProps && p.componentWillReceiveProps && p.componentWillReceiveProps(v, x), t.__v == n.__v && !(8 & p.__g) || !(4 & p.__g) && p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(v, p.__s, x)) {
					t.__v != n.__v && (p.props = v, p.state = p.__s, p.__g &= -9), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
						e && (e.__ = t);
					}), k.push.apply(p.__h, p.__k), p.__k = [], p.__h.length && o.push(p), s = te(n);
					break n;
				}
				p.componentWillUpdate && p.componentWillUpdate(v, p.__s, x), y && p.componentDidUpdate && p.__h.push(function() {
					p.componentDidUpdate(m, h, _);
				});
			} else y && !M.getDerivedStateFromProps && p.componentWillMount && p.componentWillMount(), y && p.componentDidMount && p.__h.push(p.componentDidMount);
			p.context = x, p.props = v, p.__P = e, p.__g &= -5, S = g.__r, C = y ? 25 : 0;
			do
				p.__g &= -9, S && S(t), u = p.render(p.props, p.state = p.__s, p.context);
			while (8 & p.__g && ++C < 25);
			y && (k.push.apply(p.__h, p.__k), p.__k = []), p.state = p.__s, p.getChildContext && (r = N({}, r, p.getChildContext())), y && n.__c && p.getSnapshotBeforeUpdate && (_ = p.getSnapshotBeforeUpdate(m, h)), w = u && u.type === F && u.key == null ? u.props.children : u, v.__P && (u = s, i = (e = v.__P).namespaceURI, c = a = null, n.props && n.props.__P != e && (n.__k.some(function(e) {
				e && _e(e, e);
			}), n.__k = null), s = n.__k ? te(n, 0) : null), s = R(e, j(w) ? w : [w], t, n, r, i, a, o, s, c, l), v.__P && (t.__e = null, s = u), t.__u &= -161, d && d.some(P), p.__h.length && o.push(p), 1 & p.__g && (p.__g &= -4);
		} catch (e) {
			if (o.length = f, t.__v = null, c || a) {
				if (e && e.then) {
					if (t.__u |= 128 | c, a) {
						for (~(O = a.indexOf(s || void 0)) || (O = a.length); (A = a[O - 1]) && A.nodeType == 8;) O--;
						for (; O < a.length; O++) if (A = a[O]) {
							if (a[O] = null, T) {
								if (A == E) break;
							} else {
								if (A.nodeType != 8) break;
								A.data.startsWith("$s") && (E = fe(T = A));
							}
						}
					}
					if (!T) {
						for (; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
						T = s;
					}
					(u = fe(T = t.__c.__z || (t.__c.__z = T))) ? (t.__e = T, s = u) : t.__e = s, s &&= s.nextSibling;
				} else a && a.some(P);
			} else t.__e = n.__e;
			t.__k ||= n.__k || [], e && e.then || pe(t), g.__e(e, t, n);
		}
	} else s = t.__e = he(n.__e, t, n, r, i, a, o, c, l, e);
	return (u = g.diffed) && u(t), s;
}
function fe(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function pe(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(pe));
}
function me(e, t, n) {
	for (var r = 0; r < n.length;) ge(n[r++], n[r++], n[r++]);
	g.__c && g.__c(t, e), e.some(function(t) {
		try {
			e = t.__h, t.__h = [], e.some(function(e) {
				e.call(t);
			});
		} catch (e) {
			g.__e(e, t.__v);
		}
	});
}
function he(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, _, v, y = n.props || O, b = t.props, x = t.type;
	if (x == "svg" ? i = "http://www.w3.org/2000/svg" : x == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a) {
		for (u = 0; u < a.length; u++) if ((m = a[u]) && (x ? m.localName == x : m.nodeType == 3)) {
			e = m, a[u] = null;
			break;
		}
	}
	if (!e) {
		if (v = l.ownerDocument || document, !x) return v.createTextNode(b);
		e = v.createElementNS(i, x, b.is ? b : l), s &&= (g.__m && g.__m(t, a), !1), a = null;
	}
	if (x) {
		if (l = x == "template" && e.content || e, a = x == "textarea" && b.defaultValue != null ? null : a && M.call(l.childNodes), !s && a) for (y = {}, u = 0; u < e.attributes.length; u++) y[(m = e.attributes[u]).name] = m.value;
		for (u in y) m = y[u], u == "dangerouslySetInnerHTML" ? f = m : u == "children" || u in b || u == "value" && "defaultValue" in b || u == "checked" && "defaultChecked" in b || le(e, u, null, m, i);
		for (u in b) m = b[u], u == "children" ? p = m : u == "dangerouslySetInnerHTML" ? d = m : u == "value" ? h = m : u == "checked" ? _ = m : s && typeof m != "function" || y[u] === m || le(e, u, m, y[u], i);
		d ? (s || f && (d.__html == f.__html || d.__html == e.innerHTML) || (e.innerHTML = d.__html), t.__k = []) : (f && (e.textContent = ""), (x == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && A.test(x)) && (i = "http://www.w3.org/1999/xhtml"), R(l, j(p) ? p : [p], t, n, r, i, a, o, a ? a[0] : n.__k && te(n, 0), s, c), a && a.some(P)), s && x != "textarea" || (u = "value", x == "progress" && h == null ? e.removeAttribute(u) : h == null || h === e[u] && (x != "progress" || h) || le(e, u, h, y[u], i), u = "checked", _ != null && _ != e[u] && le(e, u, _, y[u], i));
	} else y === b || s && e.data == b || (e.data = b);
	return e;
}
function ge(e, t, n, r) {
	try {
		typeof e == "function" ? t ? t.__x = e(t) || 1 : (r &&= r.__c || r.__e) && (t = r.__x) && (r.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
	} catch (e) {
		g.__e(e, n);
	}
}
function _e(e, t, n) {
	var r, i, a, o;
	if (g.unmount && g.unmount(e), !(r = e.ref) || r.current && r.current != e.__e || ge(r, null, t, e), r = e.__c) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			g.__e(e, t);
		}
		r.__P = r.__n = null;
	}
	if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && _e(r[o], t, typeof e.type != "function" || n && !e.props.__P);
	!n && (r = e.__c) && (r = r.__z) && (i = fe(r, a = [])) && (r == e.__e && a.some(P), P(i), P(r)), n || P(e.__e), e.__e = e.__c = e.__ = null;
}
function ve(e, t, n) {
	return this.constructor(e, n);
}
function ye(e, t) {
	var n, r, i, a;
	g.__ && g.__(e, t), t.nodeType == 9 && (t = t.documentElement), r = (n = e && 32 & e.__u) ? null : t.__k, t.__k = ee(F, { children: [e] }), i = [], a = [], de(t, t.__k, r || O, O, t.namespaceURI, r ? null : t.firstChild ? M.call(t.childNodes) : null, i, r ? r.__e : t.firstChild, n, a), me(i, t.__k, a), t.__k.props.children = null;
}
function be(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__g |= 4, re(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + E++, t.__ = e, t.Provider = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
function xe(e) {
	return e.children;
}
function Se(e, t) {
	return ee(xe, {
		__P: t,
		children: e
	});
}
g = { __e: function(e, t, n, r) {
	for (var i, a, o; t = t.__;) if ((i = t.__c) && !(1 & i.__g)) {
		i.__g |= 4;
		try {
			if ((o = (a = i.constructor) && a.getDerivedStateFromError) && i.setState(a.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
		} catch (t) {
			e = t;
		}
	}
	throw b = 0, e;
} }, _ = 0, I.prototype.setState = function(e, t) {
	var n = this.__s;
	n && n != this.state || (n = this.__s = N({}, this.state)), typeof e == "function" && (e = e(N({}, n), this.props)), e && (N(n, e), this.__v && (t && this.__k.push(t), re(this)));
}, I.prototype.forceUpdate = function(e) {
	this.__v && (this.__g |= 4, e && this.__h.push(e), re(this));
}, I.prototype.render = F, v = [], b = 0, x = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, S = Symbol(), C = /(PointerCapture)$|Capture$/i, w = 0, T = {}, E = 0;
// src/dom/component.ts
var Ce = /* @__PURE__ */ new WeakMap(), we = 1;
function Te(e, t) {
	let n = Ce.get(e) ?? (t ? Ce.get(t) : void 0);
	return n === void 0 && (n = we++), Ce.set(e, n), t && Ce.set(t, n), n;
}
function Ee(e) {
	return e.flatMap((e) => {
		let t = Ee(e.children);
		return e.roots.length && e.name ? [{
			...e,
			children: t
		}] : t;
	});
}
function De(e) {
	if (Ve(e)) return e;
	let t = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT);
	for (let e = 0, n = t.nextNode(); n && e < 5e3; e++, n = t.nextNode()) if (Ve(n)) return n;
	return null;
}
function Oe(e = document.body) {
	try {
		let t = De(e), n = t && Ve(t);
		return !t || !n ? null : Ee(n.tree(t));
	} catch {
		return null;
	}
}
function ke(e) {
	return Ve(e)?.ownersOf(e) ?? [];
}
function Ae(e, t) {
	return Ve(e)?.instancesOf(e, t.type) ?? [];
}
function je(e) {
	try {
		return Ve(e)?.sourceOf(e) ?? null;
	} catch {
		return null;
	}
}
function Me(e) {
	try {
		let t = nt(e);
		if (t) return Re(t);
		let n = ft(e);
		if (n && mt(n.subTree).includes(e)) return pt(n.type) || null;
	} catch {}
	return null;
}
var Ne = /* @__PURE__ */ new Set([
	"children",
	"key",
	"ref",
	"className",
	"class",
	"style",
	"id"
]), Pe = 30;
function Fe(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		if (Object.keys(t).length >= Pe) break;
		Ne.has(n) || n.startsWith("__") || (typeof r == "string" || typeof r == "number" || typeof r == "boolean") && (t[n] = r);
	}
	return t;
}
function Ie(e) {
	try {
		let t = Me(e);
		if (!t) return null;
		let n = nt(e), r = n && Le(n);
		if (r) {
			for (let e = r.return; e && !tt(e); e = e.return) {
				if (!B(e) || rt(e.type) !== t) continue;
				let n = e._debugSource?.fileName ?? dt(e._debugStack?.stack) ?? void 0;
				return {
					component: t,
					props: Fe(e.memoizedProps),
					...n ? { usedIn: n } : {}
				};
			}
			return null;
		}
		let i = ft(e);
		if (!i) return null;
		let a = i.parent?.type?.__file;
		return {
			component: t,
			props: Fe(i.props),
			...a ? { usedIn: a } : {}
		};
	} catch {
		return null;
	}
}
function Le(e) {
	let t = e;
	for (; t.return;) t = t.return;
	let n = t.stateNode?.current;
	return t.tag === Je && n && n !== t && e.alternate ? e.alternate : e;
}
function Re(e) {
	let t = We(e)[0];
	if (t) return t.name;
	let n = null;
	for (let t = e.return; t && !tt(t); t = t.return) {
		if (We(t)[0]) return We(t)[0].name;
		if (B(t) && (n ??= ze(e), !n || Be(t))) return rt(t.type) || null;
	}
	return null;
}
function ze(e) {
	for (let t = e; t; t = t.return) if (We(t).length) return !0;
	return !1;
}
function Be(e) {
	let t = e._debugOwner ?? null;
	for (let e = 0; t && e < 200; e++) {
		if (Ue(t)) return !0;
		t = He(t) ? t._debugOwner ?? null : t.owner ?? null;
	}
	return !1;
}
function Ve(e) {
	return nt(e) ? ut : ft(e) ? gt : null;
}
var He = (e) => typeof e?.tag == "number", Ue = (e) => !!e && typeof e == "object" && typeof e.name == "string" && !He(e) && !e.name.startsWith("__"), We = (e) => Array.isArray(e._debugInfo) ? e._debugInfo.filter(Ue).reverse() : [], Ge = "rsc:", Ke = 0, qe = 1, Je = 3, Ye = 4, Xe = 5, Ze = 11, Qe = 15, $e = 26, et = 27, B = (e) => e.tag === Ke || e.tag === qe || e.tag === Ze || e.tag === Qe, tt = (e) => e.tag === Xe || e.tag === $e || e.tag === et;
function nt(e) {
	for (let t of Object.keys(e)) if (t.startsWith("__reactFiber$") || t.startsWith("__reactInternalInstance$")) return e[t] ?? null;
	return null;
}
function rt(e) {
	let t = e;
	return t?.displayName || t?.name || t?.render?.displayName || t?.render?.name || "";
}
function it(e) {
	let t = nt(e);
	for (; t && t.tag !== Je;) t = t.return;
	let n = t?.stateNode?.current;
	if (!n) return null;
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = [n], s = 0;
	for (; o.length && s++ < 5e4;) {
		let e = o.pop();
		for (let t of We(e)) {
			let n = a.get(t.name) ?? /* @__PURE__ */ new Map();
			a.set(t.name, n), n.set(t, [...n.get(t) ?? [], e]);
		}
		if (B(e)) {
			let t = r.get(e.type);
			t ? t.push(e) : r.set(e.type, [e]);
		} else tt(e) && e.stateNode instanceof Element && i.set(e.stateNode, e);
		e.sibling && o.push(e.sibling), e.child && o.push(e.child);
	}
	return {
		byType: r,
		hostOf: i,
		servers: a
	};
}
function at(e, t) {
	if (!t.servers.size) return !0;
	let n = e._debugOwner ?? null;
	for (let e = 0; n && e < 200; e++) {
		if (Ue(n)) return !0;
		n = He(n) ? n._debugOwner ?? null : n.owner ?? null;
	}
	return !1;
}
var ot = (e) => tt(e) ? e.stateNode instanceof Element ? [e.stateNode] : [] : ct(e), st = (e, t) => ({
	type: Ge + t.name,
	name: t.name,
	roots: (e.servers.get(t.name)?.get(t) ?? []).flatMap(ot)
});
function ct(e) {
	let t = [], n = (e) => {
		for (let r = e?.child ?? null; r; r = r.sibling) tt(r) ? r.stateNode instanceof Element && t.push(r.stateNode) : r.tag !== Ye && n(r);
	};
	return n(e), t;
}
var lt = (e) => ({
	type: e.type,
	name: rt(e.type),
	roots: ct(e)
}), ut = {
	ownersOf(e) {
		let t = it(e), n = t?.hostOf.get(e), r = [];
		if (!t) return r;
		for (let e = n ?? null; e; e = e.return) {
			e !== n && B(e) && at(e, t) && r.push(lt(e));
			for (let n of We(e)) r.push(st(t, n));
		}
		return r;
	},
	instancesOf(e, t) {
		let n = it(e);
		return n ? typeof t == "string" && t.startsWith(Ge) ? [...n.servers.get(t.slice(4))?.keys() ?? []].map((e) => st(n, e)) : (n.byType.get(t) ?? []).map(lt) : [];
	},
	tree(e) {
		let t = it(e), n = nt(e);
		for (; n && n.tag !== Je;) n = n.return;
		let r = n?.stateNode?.current;
		if (!t || !r) return [];
		let i = [], a = /* @__PURE__ */ new Map(), o = 0, s = (e, n, r) => {
			if (!(o++ > 5e4 || r > 1e3)) {
				for (let r of We(e).reverse()) {
					let e = a.get(r);
					e || (e = {
						id: Te(r),
						name: r.name,
						roots: st(t, r).roots,
						children: []
					}, a.set(r, e), n.push(e)), n = e.children;
				}
				if (B(e) && at(e, t)) {
					let t = {
						id: Te(e, e.alternate),
						name: rt(e.type),
						roots: ct(e),
						children: []
					};
					n.push(t), n = t.children;
				}
				for (let t = e.child; t; t = t.sibling) t.tag !== Ye && s(t, n, r + 1);
			}
		};
		return s(r, i, 0), i;
	},
	sourceOf(e) {
		let t = nt(e);
		if (!t) return null;
		let n = t._debugOwner ?? null, r = "";
		if (Ue(n)) r = n.name;
		else {
			let e = He(n) && B(n) ? n : null;
			if (!e) for (e = t.return; e && !B(e); e = e.return);
			r = e ? rt(e.type) : "";
		}
		let i = {};
		r && (i.component = r);
		let a = t._debugSource;
		if (a?.fileName) i.file = a.fileName, a.lineNumber && (i.line = a.lineNumber);
		else {
			let e = dt(t._debugStack?.stack);
			e && (i.file = e);
		}
		return i.component || i.file ? i : null;
	}
};
function dt(e) {
	if (!e) return null;
	for (let t of e.split("\n")) {
		let e = (/\((.*)\)\s*$/.exec(t)?.[1] ?? /\bat (\S+)\s*$/.exec(t)?.[1])?.replace(/(?::\d+){1,2}$/, "");
		if (!e || !/^(?:https?|webpack-internal|file):\/\//.test(e) || /\/node_modules\/|\/\.vite\/deps\/|\/@vite\/|\/@react-refresh|\/_next\/|\/chunks\//.test(e)) continue;
		let n = decodeURIComponent(e.replace(/^webpack-internal:\/\/\/(\([^)]*\)\/)?\.?\/?/, "").replace(/^(?:https?|file):\/\/[^/]*\//, "")).replace(/\?.*$/, "");
		if (/\.(?:[jt]sx?|mjs|vue|svelte)$/.test(n)) return n;
	}
	return null;
}
function ft(e) {
	return (e.__vueParentComponent ?? null) || null;
}
function pt(e) {
	return e?.name || e?.__name || e?.__file?.split("/").pop()?.replace(/\.vue$/, "") || "";
}
function mt(e) {
	return e ? e.component ? mt(e.component.subTree) : typeof e.type == "string" ? e.el instanceof Element ? [e.el] : [] : Array.isArray(e.children) ? e.children.flatMap((e) => e && typeof e == "object" ? mt(e) : []) : [] : [];
}
var ht = (e) => ({
	type: e.type,
	name: pt(e.type),
	roots: mt(e.subTree)
}), gt = {
	ownersOf(e) {
		let t = [];
		for (let n = ft(e); n; n = n.parent) t.push(ht(n));
		return t;
	},
	instancesOf(e, t) {
		let n = ft(e);
		for (; n?.parent;) n = n.parent;
		let r = [], i = 0, a = (e) => {
			if (!e || typeof e != "object" || i++ > 5e4) return;
			let t = e;
			if (t.component) return o(t.component);
			if (Array.isArray(t.children)) for (let e of t.children) a(e);
		}, o = (e) => {
			e.type === t && r.push(ht(e)), a(e.subTree);
		};
		return n && o(n), r;
	},
	tree(e) {
		let t = ft(e);
		for (; t?.parent;) t = t.parent;
		let n = 0, r = (e, t) => {
			if (!e || typeof e != "object" || n++ > 5e4) return;
			let a = e;
			if (a.component) return i(a.component, t);
			if (Array.isArray(a.children)) for (let e of a.children) r(e, t);
		}, i = (e, t) => {
			let n = {
				id: Te(e),
				name: pt(e.type),
				roots: mt(e.subTree),
				children: []
			};
			t.push(n), r(e.subTree, n.children);
		}, a = [];
		return t && i(t, a), a;
	},
	sourceOf(e) {
		let t = ft(e);
		if (!t) return null;
		let n = {}, r = pt(t.type);
		return r && (n.component = r), t.type?.__file && (n.file = t.type.__file), n.component || n.file ? n : null;
	}
}, _t = "text";
function vt(e) {
	return e === 0 ? _t : `${_t}:${e}`;
}
function yt(e) {
	if (e === "text") return 0;
	let t = /^text:(\d+)$/.exec(e);
	return t ? Number(t[1]) : null;
}
var bt = "data-pilot-text", xt = /* @__PURE__ */ new Set([
	"script",
	"style",
	"textarea",
	"select",
	"option",
	"optgroup",
	"title",
	"noscript",
	"template",
	"iframe"
]);
function St(e) {
	let t = [], n = null;
	for (let r of e.childNodes) r.nodeType === Node.TEXT_NODE ? (n || t.push(n = []), n.push(r)) : r.nodeType === Node.ELEMENT_NODE && (n = null);
	return t;
}
var Ct = (e) => e.map((e) => e.data).join("");
function wt(e) {
	return e instanceof HTMLElement && !xt.has(e.localName) && !e.isContentEditable;
}
function Tt(e) {
	if (!wt(e)) return !1;
	let t = St(e);
	return t.length === 1 && e.children.length === 0 && Ct(t[0]).trim() !== "";
}
function Et(e, t) {
	if (!t || t.nodeType !== Node.TEXT_NODE || t.parentNode !== e || !wt(e)) return null;
	let n = St(e), r = n.findIndex((e) => e.includes(t)), i = n[r];
	return i && Ct(i).trim() !== "" ? {
		run: r,
		nodes: i
	} : null;
}
function Dt(e) {
	return e.replace(/[\s ]+/g, " ").trim();
}
var Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new Map(), At = /* @__PURE__ */ new Set(), jt = null, Mt = () => (!jt && typeof MutationObserver < "u" && (jt = new MutationObserver((e) => Nt(() => Ft(e)))), jt);
function Nt(e) {
	e(), jt?.takeRecords();
}
function Pt() {
	let e = jt?.takeRecords();
	e?.length && Nt(() => Ft(e));
}
function Ft(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = [...kt.keys()].find((e) => e === n.target || e.contains(n.target));
		e && !At.has(e) && (n.type === "characterData" && n.target instanceof Text && Ot.set(n.target, n.target.data), t.add(e));
	}
	for (let e of t) for (let [t, n] of kt.get(e) ?? []) It(e, t, n.text);
}
function It(e, t, n) {
	let r = kt.get(e) ?? /* @__PURE__ */ new Map();
	kt.set(e, r);
	let i = r.get(t), a = St(e)[t];
	if (!a && (t !== 0 || e.childNodes.length !== 0)) {
		i && Lt(e, t);
		return;
	}
	let o = a ?? [], s = i && i.nodes.length === o.length && i.nodes.every((e, t) => e === o[t]);
	if (!i || !s) {
		for (let e of o) Ot.has(e) || Ot.set(e, e.data);
		if (!o.length) {
			let t = document.createTextNode("");
			Ot.set(t, ""), e.append(t), o.push(t);
		}
		i = {
			nodes: o,
			text: n
		}, r.set(t, i);
	}
	i.text = n;
	let [c, ...l] = i.nodes;
	c && c.data !== n && (c.data = n);
	for (let e of l) e.data !== "" && (e.data = "");
}
function Lt(e, t) {
	let n = kt.get(e), r = n?.get(t);
	n?.delete(t), n && !n.size && kt.delete(e);
	for (let e of r?.nodes ?? []) {
		let t = Ot.get(e);
		Ot.delete(e), t !== void 0 && e.data !== t && (e.data = t);
	}
}
function Rt() {
	let e = Mt();
	if (e) {
		e.disconnect();
		for (let t of kt.keys()) e.observe(t, {
			characterData: !0,
			childList: !0,
			subtree: !0
		});
	}
}
var zt = {
	render(e) {
		Pt();
		let t = /* @__PURE__ */ new Map();
		for (let { element: n, run: r, text: i } of e) n.isConnected && (t.has(n) || t.set(n, /* @__PURE__ */ new Map()), t.get(n)?.set(r, i));
		Nt(() => {
			for (let [e, n] of [...kt]) if (!At.has(e)) for (let r of [...n.keys()]) t.get(e)?.has(r) || Lt(e, r);
			for (let [e, n] of t) for (let [t, r] of n) if (At.has(e)) {
				let n = kt.get(e)?.get(t);
				n && (n.text = r);
			} else It(e, t, r);
		}), Rt();
	},
	pageText(e, t) {
		return Pt(), (kt.get(e)?.get(t)?.nodes ?? St(e)[t] ?? []).map((e) => Ot.get(e) ?? e.data).join("");
	}
};
function Bt(e) {
	Pt();
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (let e = n.nextNode(); e; e = n.nextNode()) {
		let n = Ot.get(e);
		t += n ?? e.data;
	}
	return t;
}
function Vt(e) {
	return At.add(e), () => {
		Pt(), At.delete(e);
	};
}
// src/dom/target.ts
function Ht(e) {
	return e instanceof HTMLElement || e instanceof SVGElement;
}
var Ut = 2, Wt = 60;
function Gt(e) {
	let t = {
		selector: tn(e),
		at: rn(e),
		path: on(e),
		tag: e.tagName.toLowerCase(),
		classes: [...e.classList]
	};
	e.id && (t.id = e.id);
	let n = sn(e);
	n && (t.text = n);
	let r = je(e);
	r && (t.source = r);
	let i = Xt(e);
	return i && (t.context = i), t;
}
var Kt = 8, qt = 8, Jt = 3, Yt = [
	"href",
	"src",
	"alt",
	"aria-label",
	"title",
	"name",
	"placeholder",
	"for",
	"style"
];
function Xt(e) {
	let t = [], n = [], r = (e) => {
		let n = e.replace(/\s+/g, " ").trim();
		n.length >= 2 && n.length <= 80 && !t.includes(n) && t.length < Kt && t.push(n);
	}, i = (e) => {
		for (let t of [...e.attributes]) {
			if (n.length >= qt) return;
			let e = Yt.includes(t.name) || t.name.startsWith("data-") && !t.name.startsWith("data-pilot"), r = t.value.trim();
			e && r.length >= 2 && r.length <= 80 && !/^(#|\/|true|false|null|undefined|\d+)$/.test(r) && !n.includes(r) && n.push(r);
		}
	}, a = (e, n) => {
		i(e);
		for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r(i.textContent ?? "") : i instanceof Element && n < 4 && t.length < Kt && a(i, n + 1);
	};
	a(e, 0);
	let o = [];
	for (let t = e.parentElement; t && o.length < Jt && t !== e.ownerDocument.body; t = t.parentElement) o.push({
		tag: t.tagName.toLowerCase(),
		...t.id ? { id: t.id } : {},
		classes: [...t.classList].slice(0, 12)
	});
	let s = $t(e, !1), c = $t(e, !0), l = Zt(e);
	if (t.length || n.length || o.length || s || c || l) return {
		...t.length ? { texts: t } : {},
		...n.length ? { attrs: n } : {},
		...o.length ? { parents: o } : {},
		...s ? { before: s } : {},
		...c ? { after: c } : {},
		...l ? { heading: l } : {}
	};
}
function Zt(e) {
	let t = e.ownerDocument.querySelectorAll("h1, h2, h3, h4, h5, h6");
	for (let n = t.length - 1; n >= 0; n--) {
		let r = t[n];
		if (r.contains(e) || !(r.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
		let i = (r.textContent ?? "").replace(/\s+/g, " ").trim();
		return i.length >= 2 && i.length <= 80 ? i : void 0;
	}
}
var Qt = 50;
function $t(e, t) {
	let n = e.ownerDocument;
	if (!n.body?.contains(e)) return;
	let r = n.createTreeWalker(n.body, NodeFilter.SHOW_TEXT);
	if (t) {
		let t = e;
		for (; t && t !== n.body && !t.nextSibling;) t = t.parentNode;
		if (!t || t === n.body || !t.nextSibling || (r.currentNode = t.nextSibling, t.nextSibling.nodeType !== Node.TEXT_NODE && !r.nextNode())) return;
	} else if (r.currentNode = e, !r.previousNode()) return;
	for (let e = 0; e < Qt; e++) {
		let e = r.currentNode, n = e.parentElement, i = (e.textContent ?? "").replace(/\s+/g, " ").trim();
		if (n && !n.closest("script, style, noscript, template") && i.length >= 2 && i.length <= 80) return i;
		if (!(t ? r.nextNode() : r.previousNode())) return;
	}
}
function en(e) {
	let t = e.tagName.toLowerCase();
	if (e.id) return `${t}#${e.id}`;
	let n = e.classList[0];
	return n ? `${t}.${n}` : t;
}
function tn(e) {
	let t = e.ownerDocument, n = e.getRootNode(), r = n instanceof ShadowRoot ? n : t, i = (e) => {
		try {
			return r.querySelectorAll(e).length === 1;
		} catch {
			return !1;
		}
	};
	if (e.id && i(`#${CSS.escape(e.id)}`)) return `#${CSS.escape(e.id)}`;
	let a = [], o = e;
	for (; o && o !== t.documentElement;) {
		let t = o.parentElement;
		if (o !== e && o.id && i(`#${CSS.escape(o.id)}`)) {
			a.unshift(`#${CSS.escape(o.id)}`);
			break;
		}
		a.unshift(nn(o, t));
		let n = a.join(" > ");
		if (i(n)) return n;
		o = t;
	}
	return a.join(" > ");
}
function nn(e, t) {
	let n = e.tagName.toLowerCase() + [...e.classList].slice(0, Ut).map((e) => `.${CSS.escape(e)}`).join("");
	if (t && [...t.children].filter((e) => e.matches(n)).length > 1) {
		let r = [...t.children].filter((t) => t.tagName === e.tagName);
		n += `:nth-of-type(${r.indexOf(e) + 1})`;
	}
	return n;
}
function rn(e) {
	let t = e.ownerDocument, n = [], r = e;
	for (; r && r !== t.body && r !== t.documentElement;) {
		if (r.id && t.querySelectorAll(`#${CSS.escape(r.id)}`).length === 1) return n.unshift(`#${CSS.escape(r.id)}`), n.join(" > ");
		let e = r.tagName.toLowerCase(), i = r.parentElement, a = i ? [...i.children].filter((e) => e.tagName === r?.tagName) : [];
		n.unshift(a.length > 1 ? `${e}:nth-of-type(${a.indexOf(r) + 1})` : e), r = i;
	}
	return ["body", ...n].join(" > ");
}
function an(e, t = document) {
	let n = (e, n = !1) => {
		if (!e) return [];
		try {
			return n ? [...t.querySelectorAll(e)] : [t.querySelector(e)].filter((e) => !!e);
		} catch {
			return [];
		}
	}, r = (t) => t.tagName.toLowerCase() === e.tag, i = e.source?.component, a = (t) => !e.text || sn(t) === e.text, o = (e) => !!i && je(e)?.component === i, s = n(e.at).filter(r)[0], c = n(e.selector, !0).filter(r), l = c.length > 1 && s && c.includes(s) ? s : c[0];
	if (l && a(l)) return l;
	if (s && (a(s) || o(s))) return s;
	let u = n(e.path.split(" > ").map((e) => e.replace(/\..*$/, "")).join(" > "), !0).filter(r).filter((e) => a(e) && (!i || je(e)?.component === i));
	return u.length === 1 ? u[0] : l ?? null;
}
function on(e) {
	let t = [], n = e;
	for (; n && n.tagName !== "HTML" && n.tagName !== "BODY";) t.unshift(en(n)), n = n.parentElement;
	return t.length === 0 ? e.tagName.toLowerCase() : t.slice(-5).join(" > ");
}
function sn(e) {
	let t = Bt(e).replace(/\s+/g, " ").trim();
	if (t) return t.length > Wt ? `${t.slice(0, 59)}…` : t;
}
// src/dom/domTree.ts
var cn = /* @__PURE__ */ new Set([
	"script",
	"style",
	"link",
	"meta",
	"template",
	"noscript",
	"head",
	"title",
	"base",
	"pilot-root"
]), ln = 32;
function un(e) {
	return Array.from(e.children).filter((e) => !cn.has(e.tagName.toLowerCase()));
}
function dn(e) {
	return typeof getComputedStyle == "function" ? ["::before", "::after"].filter((t) => {
		let n = getComputedStyle(e, t).getPropertyValue("content");
		return !!n && n !== "none" && n !== "normal";
	}) : [];
}
function fn(e, t, n = !1) {
	let r = [];
	if (n) {
		let n = un(e).length > 0 || dn(e).length > 0, i = n && t.has(e);
		if (r.push({
			element: e,
			...hn(e),
			depth: 0,
			expandable: n,
			expanded: i
		}), !i) return r;
	}
	let i = (e, n) => {
		let a = dn(e);
		a.includes("::before") && r.push(pn(e, "::before", n));
		for (let a of un(e)) {
			let e = un(a).length > 0 || dn(a).length > 0, o = e && t.has(a);
			r.push({
				element: a,
				...hn(a),
				depth: n,
				expandable: e,
				expanded: o
			}), o && i(a, n + 1);
		}
		a.includes("::after") && r.push(pn(e, "::after", n));
	};
	return i(e, +!!n), r;
}
function pn(e, t, n) {
	return {
		element: e,
		pseudo: t,
		tag: t,
		depth: n,
		expandable: !1,
		expanded: !1
	};
}
var mn = 40;
function hn(e) {
	let t = e.tagName.toLowerCase(), n = e.id ? `#${e.id}` : "";
	for (let { name: t, value: r } of Array.from(e.attributes)) t.startsWith("data-") && !t.startsWith("data-pilot") && (n += r ? `[${t}=${vn(_n(r))}]` : `[${t}]`);
	let r = (t) => e.getAttribute(t)?.trim() || void 0, i = [], a = (e, t) => {
		t && i.push(`${e}="${_n(t)}"`);
	};
	switch (t) {
		case "a":
		case "area":
			a("href", gn(r("href")));
			break;
		case "img":
			a("src", gn(r("src") ?? r("srcset")?.split(/\s+/)[0]));
			break;
		case "video":
		case "audio":
		case "source":
		case "track":
		case "iframe":
		case "embed":
			a("src", gn(r("src") ?? (t === "source" ? r("srcset")?.split(/\s+/)[0] : void 0)));
			break;
		case "object":
			a("data", gn(r("data")));
			break;
		case "input":
			a("type", r("type") ?? "text"), a("name", r("name"));
			break;
		case "select":
		case "textarea":
			a("name", r("name"));
			break;
		case "button":
			a("type", r("type"));
			break;
		case "label":
			a("for", r("for"));
			break;
		case "form": a("action", gn(r("action")));
	}
	a("role", r("role"));
	let o = bn(e);
	return o || a("aria-label", r("aria-label")), {
		tag: t,
		...n && { identifiers: n },
		...i.length && { details: i.join(" ") },
		...o && { text: o }
	};
}
function gn(e) {
	if (e) {
		if (e.startsWith("data:")) return `${e.slice(0, e.indexOf(",") > 0 ? e.indexOf(",") : 20)},…`;
		try {
			let t = new URL(e, location.href);
			if (t.origin === location.origin) return `${t.pathname}${t.search}${t.hash}` || "/";
		} catch {}
		return e;
	}
}
function _n(e) {
	let t = e.replace(/\s+/g, " ").trim();
	return t.length > mn ? `…${t.slice(-39)}` : t;
}
function vn(e) {
	return /^[\w-]+$/.test(e) ? e : `"${e}"`;
}
function yn(e, t) {
	let n = [];
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n.unshift(r);
	return n;
}
function bn(e) {
	let t = "";
	for (let n of Array.from(e.childNodes)) n.nodeType === Node.TEXT_NODE && (t += n.textContent ?? "");
	if (t = t.replace(/\s+/g, " ").trim(), t) return t.length > ln ? `${t.slice(0, 31).trimEnd()}…` : t;
}
function xn(e) {
	return Ht(e.element);
}
// src/checks/widths.ts
var Sn = "pilot-probe", Cn = 375, wn = 1440, Tn = 800, En = 12, Dn = "pilot-root", On = "style[data-pilot-preview]", kn = 768, An = 24, jn = /* @__PURE__ */ "display.position.flex-direction.flex-wrap.grid-template-columns.grid-template-rows.column-gap.row-gap.justify-content.align-items.order.width.height.padding-top.padding-right.padding-bottom.padding-left.margin-top.margin-right.margin-bottom.margin-left.font-size.line-height.font-weight.letter-spacing.text-align.visibility".split(".");
function Mn(e, t) {
	let n = (e) => e >= 320 && e <= 2560, r = (e) => [...new Set(e)].filter(n).sort((e, t) => e - t), i = r([
		Cn,
		wn,
		t,
		...e.flatMap((e) => [e - 1, e])
	]);
	return i.length <= En ? i : r([
		Cn,
		wn,
		t,
		...e
	]).slice(0, En);
}
function Nn() {
	try {
		return window.name === Sn;
	} catch {
		return !1;
	}
}
async function Pn(e, t, n) {
	return (await Gn(e, t, [n], (e) => {
		let r = e.querySelector(t);
		return r ? Un(r, n) : null;
	}))?.results.get(n) ?? null;
}
async function Fn(e, t, n, r, i) {
	let a = null, o = await Gn(e, t, n, (e, n) => {
		if (n === r) {
			let r = e.querySelector(t);
			r && (a = Un(r, n));
		}
		return Rn(e, t, n);
	});
	return In(t, n, r, new Map(o?.results ?? []), i ? Wn(i, a) : void 0, o?.source);
}
function In(e, t, n, r, i, a) {
	let o = new Set(r.get(n)?.problems.map((e) => e.key) ?? []), s = t.map((e) => {
		let t = r.get(e) ?? {
			found: !1,
			problems: [],
			notes: []
		}, i = e === n ? [] : t.problems.filter((e) => !o.has(e.key)).map((e) => e.text);
		return {
			width: e,
			found: t.found,
			size: t.size,
			layout: t.layout,
			issues: i,
			notes: t.notes
		};
	}), c = s.filter((e) => !e.found).length, l = s.reduce((e, t) => e + t.issues.length, 0) + (i?.length ?? 0) + c;
	return {
		selector: e,
		designerWidth: n,
		widths: s,
		...i?.length && { changedAtDesignerWidth: i },
		...a && { source: a },
		problems: l
	};
}
function Ln(e) {
	let t = [];
	for (let n of e.widths) {
		n.found || t.push(`${n.width}px: the element isn't found at this width.`);
		for (let e of n.issues) t.push(`${n.width}px: ${e}`);
	}
	for (let n of e.changedAtDesignerWidth ?? []) t.push(`At the designer's width (${e.designerWidth}px), changed: ${n}`);
	return t;
}
function Rn(e, t, n, r) {
	let i = e.querySelector(t);
	if (!i) return {
		found: !1,
		problems: [],
		notes: []
	};
	let a = e.defaultView, o = (e) => a.getComputedStyle(e), s = [i, ...Array.from(i.querySelectorAll("*")).slice(0, 599)], c = new Map(s.map((e, t) => [e, t])), l = (e) => r ? r(e, c.get(e)) : String(c.get(e)), u = (e) => Hn(e, e === i), d = e.documentElement.clientWidth, f = [], p = [], m = (e) => e.getClientRects().length > 0 && o(e).display !== "contents", h = (e) => ["absolute", "fixed"].includes(o(e).position), g = (t) => {
		for (let n = t.parentElement; n && n !== e.body && n !== e.documentElement; n = n.parentElement) if (o(n).overflowX !== "visible") return n;
		return null;
	}, _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
	for (let e of s) {
		if (!m(e)) continue;
		c.get(e);
		let t = o(e), r = e.getBoundingClientRect(), i = e.parentElement && c.has(e.parentElement) ? e.parentElement : null;
		if ((r.right > d + 1 || r.left < -1) && !g(e) && t.position !== "fixed") {
			if (!i || !_.has(i)) {
				let t = r.right > d + 1, n = Math.round(t ? r.right - d : -r.left);
				f.push({
					key: `viewport:${l(e)}`,
					text: `${u(e)} sticks out of the viewport ${n}px on the ${t ? "right" : "left"} (it's ${Math.round(r.width)}px wide, the viewport ${d}px).`
				});
			}
			_.add(e);
		} else if (i && !h(e) && o(i).overflowX === "visible") {
			let t = i.getBoundingClientRect(), n = Math.round(Math.max(r.right - t.right, t.left - r.left));
			n > 1 && r.width > 0 && !_.has(i) && (v.has(i) || f.push({
				key: `parent:${l(e)}`,
				text: `${u(e)} spills ${n}px out of ${u(i)}.`
			}), v.add(e));
		}
		let a = e.scrollWidth - e.clientWidth;
		if (a > 1 && e.clientWidth > 0) {
			if (t.overflowX === "hidden" || t.overflowX === "clip") {
				let n = t.textOverflow === "ellipsis" ? "cuts its text short (ellipsis)" : `clips ${a}px of its content`;
				f.push({
					key: `clip:${l(e)}`,
					text: `${u(e)} ${n}.`
				});
			} else (t.overflowX === "auto" || t.overflowX === "scroll") && p.push(`${u(e)} scrolls sideways: ${e.scrollWidth}px of content in ${e.clientWidth}px.`);
		}
		if (!h(e)) {
			let t = Array.from(e.children).filter((e) => c.has(e) && m(e) && !h(e)).slice(0, 40);
			for (let e = 0; e < t.length; e++) for (let n = e + 1; n < t.length; n++) {
				let r = t[e], i = t[n], a = r.getBoundingClientRect(), o = i.getBoundingClientRect(), s = Math.min(a.right, o.right) - Math.max(a.left, o.left), c = Math.min(a.bottom, o.bottom) - Math.max(a.top, o.top);
				s > 2 && c > 2 && f.push({
					key: `overlap:${l(r)}:${l(i)}`,
					text: `${u(r)} and ${u(i)} overlap (${Math.round(s)}×${Math.round(c)}px).`
				});
			}
		}
		n < kn && Vn(e) && (r.width < An || r.height < An) && p.push(`${u(e)} is a ${Math.round(r.width)}×${Math.round(r.height)}px tap target (under ${An}px).`);
	}
	e.documentElement.scrollWidth > d + 1 && !f.some((e) => e.key.startsWith("viewport:")) && p.push(`The page scrolls sideways at this width because of other elements, not this one (${e.documentElement.scrollWidth}px wide).`);
	let y = i.getBoundingClientRect();
	return {
		found: !0,
		size: `${Math.round(y.width)}×${Math.round(y.height)}`,
		layout: zn(o(i)),
		problems: f,
		notes: p
	};
}
function zn(e) {
	if (e.display.includes("grid")) {
		let t = e.gridTemplateColumns.split(/\s+(?![^(]*\))/).filter((e) => e && e !== "none").length;
		return t ? `grid, ${t} ${t === 1 ? "column" : "columns"}` : "grid";
	}
	return e.display.includes("flex") ? `flex ${e.flexDirection}${e.flexWrap === "wrap" ? ", wraps" : ""}` : e.display;
}
function Bn(e) {
	let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = [];
	for (let e = t.nextNode(); e && n.join(" ").length < 60; e = t.nextNode()) {
		let t = (e.nodeValue ?? "").replace(/\s+/g, " ").trim();
		t && n.push(t);
	}
	return n.join(" ");
}
function Vn(e) {
	let t = e.tagName.toLowerCase();
	return t === "input" ? e.type !== "hidden" : [
		"a",
		"button",
		"select",
		"textarea",
		"summary"
	].includes(t) || e.getAttribute("role") === "button";
}
function Hn(e, t) {
	let { tag: n, identifiers: r, text: i } = hn(e), a = Array.from(e.classList).slice(0, 3).map((e) => `.${e}`).join(""), o = i ?? Bn(e), s = o ? ` "${o.length > 40 ? `${o.slice(0, 39)}…` : o}"` : "", c = e.parentElement ? Array.from(e.parentElement.children).filter((t) => t.tagName === e.tagName && t.className === e.className) : [], l = c.length > 1 ? ` (${c.indexOf(e) + 1} of ${c.length})` : "";
	return `\`${n}${r ?? ""}${a}\`${s}${l}${t ? " (the element)" : ""}`;
}
function Un(e, t) {
	let n = e.ownerDocument.defaultView;
	return {
		width: t,
		elements: [e, ...Array.from(e.querySelectorAll("*")).slice(0, 599)].map((t) => {
			let r = n.getComputedStyle(t), i = {};
			for (let e of jn) i[e] = r.getPropertyValue(e);
			return {
				label: Hn(t, t === e),
				styles: i
			};
		})
	};
}
function Wn(e, t) {
	if (!t) return ["the element isn't found there anymore."];
	let n = [];
	return e.elements.length === t.elements.length ? (e.elements.forEach((e, r) => {
		let i = t.elements[r];
		if (i) for (let t of jn) e.styles[t] !== i.styles[t] && n.push(`${i.label} ${t}: ${e.styles[t] || "—"} → ${i.styles[t] || "—"}`);
	}), n.slice(0, 20)) : (n.push(`what's inside the element changed: ${e.elements.length} elements before, ${t.elements.length} now.`), n);
}
async function Gn(e, t, n, r) {
	return Kn(e, t, async (e, t, i) => {
		let a = /* @__PURE__ */ new Map();
		for (let i of n) await t(i), a.set(i, r(e, i));
		return {
			source: i,
			results: a
		};
	});
}
async function Kn(e, t, n) {
	for (let r of ["copy", "load"]) {
		let i = qn(wn, r);
		try {
			let a = await (r === "copy" ? Jn(i, t) : Yn(i, e, t));
			if (!a) continue;
			return await n(a, async (e) => {
				i.style.width = `${e}px`, await Qn(r);
			}, r);
		} catch {} finally {
			i.remove();
		}
	}
	return null;
}
function qn(e, t) {
	let n = document.createElement("iframe");
	return n.name = Sn, t === "copy" && n.setAttribute("sandbox", "allow-same-origin"), n.setAttribute("aria-hidden", "true"), n.tabIndex = -1, Object.assign(n.style, {
		position: "fixed",
		top: "0",
		left: "-100000px",
		width: `${e}px`,
		height: `${Tn}px`,
		border: "0",
		visibility: "hidden",
		pointerEvents: "none"
	}), n;
}
async function Jn(e, t) {
	let n = $n(e);
	if (e.srcdoc = Xn(), document.documentElement.append(e), !await er(n, 15e3)) return null;
	let r = e.contentDocument;
	return r?.querySelector(t) ? (await er(r.fonts?.ready ?? Promise.resolve(), 2e3), r) : null;
}
async function Yn(e, t, n) {
	let r = $n(e);
	if (e.src = t, document.documentElement.append(e), !await er(r, 15e3)) return null;
	let i = e.contentDocument;
	if (!i) return null;
	for (let e = 0; e < 40 && !i.querySelector(n); e++) await tr(100);
	return i.querySelector(n) ? (await er(i.fonts?.ready ?? Promise.resolve(), 2e3), i) : null;
}
function Xn(e = document) {
	let t = e.documentElement.cloneNode(!0), n = Array.from(e.querySelectorAll("style")), r = Array.from(t.querySelectorAll("style"));
	n.forEach((e, t) => {
		let n = r[t], i = Zn(e.sheet);
		n && i && !e.textContent?.trim() && (n.textContent = i);
	});
	for (let e of t.querySelectorAll(`script, noscript, ${Dn}, iframe[name="${Sn}"], ${On}`)) e.remove();
	let i = t.querySelector("head") ?? t.insertBefore(e.createElement("head"), t.firstChild), a = (e.adoptedStyleSheets ?? []).map(Zn).filter(Boolean).join("\n");
	if (a) {
		let t = e.createElement("style");
		t.textContent = a, i.append(t);
	}
	if (!i.querySelector("base")) {
		let t = e.createElement("base");
		t.href = e.location?.href ?? "", i.prepend(t);
	}
	return `<!doctype html>${t.outerHTML}`;
}
function Zn(e) {
	try {
		return e ? Array.from(e.cssRules, (e) => e.cssText).join("\n") : "";
	} catch {
		return "";
	}
}
async function Qn(e) {
	await er(new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(e))), 100), e === "load" && await tr(100);
}
function $n(e) {
	return new Promise((t) => e.addEventListener("load", () => t(), { once: !0 }));
}
function er(e, t) {
	return Promise.race([e.then(() => !0), tr(t).then(() => !1)]);
}
function tr(e) {
	return new Promise((t) => setTimeout(t, e));
}
// src/bridge/client.ts
var nr = `http://127.0.0.1:${p}`, rr = 1e4;
async function ir(e = globalThis.fetch) {
	if (typeof e != "function") return null;
	for (let t = 9; t >= 1; t--) try {
		let n = typeof AbortSignal < "u" && "timeout" in AbortSignal ? AbortSignal.timeout(800) : void 0;
		return await e(`http://127.0.0.1:${4747 + t}/`, {
			mode: "no-cors",
			signal: n
		}), t;
	} catch {}
	return null;
}
var ar = [
	2e3,
	3e3,
	5e3
], or = class {
	url;
	handlers;
	EventSourceImpl;
	project;
	state = {
		connected: !1,
		agents: [],
		waiting: 0
	};
	source = null;
	reconnect = null;
	failures = 0;
	probedAt = 0;
	listeners = /* @__PURE__ */ new Set();
	stopped = !1;
	constructor(e, t, n = globalThis.EventSource, r) {
		this.url = e, this.handlers = t, this.EventSourceImpl = n, this.project = r;
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	start() {
		this.stopped = !1, this.open();
	}
	stop() {
		this.stopped = !0, this.source?.close(), this.source = null, this.reconnect && clearTimeout(this.reconnect), this.setState({
			connected: !1,
			agents: [],
			waiting: 0
		});
	}
	async upload(e, t) {
		try {
			let n = await fetch(`${this.url}/attachments`, {
				method: "POST",
				headers: { "content-type": t },
				body: e
			});
			if (!n.ok) return null;
			let { id: r } = await n.json();
			return typeof r == "string" ? r : null;
		} catch {
			return null;
		}
	}
	async components() {
		try {
			let e = await fetch(`${this.url}/components`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: "{}"
			});
			if (!e.ok) return [];
			let { components: t } = await e.json();
			return Array.isArray(t) ? t.filter((e) => typeof e?.name == "string" && typeof e?.file == "string") : [];
		} catch {
			return [];
		}
	}
	async skills() {
		try {
			let e = await fetch(`${this.url}/skills`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: "{}"
			});
			if (!e.ok) return [];
			let { skills: t } = await e.json();
			return Array.isArray(t) ? t.filter((e) => typeof e?.name == "string" && (e.description === void 0 || typeof e.description == "string") && (e.author === void 0 || typeof e.author == "string")).map(({ name: e, description: t }) => ({
				name: e,
				...t ? { description: t } : {}
			})) : [];
		} catch {
			return [];
		}
	}
	async tokens() {
		try {
			let e = await fetch(`${this.url}/tokens`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: "{}"
			});
			if (!e.ok) return [];
			let { tokens: t } = await e.json();
			return Array.isArray(t) ? t.filter((e) => typeof e?.name == "string" && typeof e?.value == "string" && typeof e?.file == "string") : [];
		} catch {
			return [];
		}
	}
	async images() {
		try {
			let e = await fetch(`${this.url}/images`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: "{}"
			});
			if (!e.ok) return [];
			let { images: t } = await e.json();
			return Array.isArray(t) ? t.filter((e) => typeof e?.url == "string" && typeof e?.file == "string") : [];
		} catch {
			return [];
		}
	}
	postJob(e) {
		return this.post("/jobs", e);
	}
	postCheck(e, t) {
		return this.post(`/checks/${encodeURIComponent(e)}`, { check: t });
	}
	cancel(e) {
		return this.post(`/jobs/${encodeURIComponent(e)}/cancel`, {});
	}
	retry(e, t, n, r) {
		return this.post(`/jobs/${encodeURIComponent(e)}/retry`, {
			differences: t,
			issues: n,
			...r?.length ? { unnamed: r } : {}
		});
	}
	answer(e, t) {
		return this.post(`/jobs/${encodeURIComponent(e)}/answer`, { answer: t });
	}
	signIn() {
		return this.post("/setup/sign-in", {});
	}
	quit() {
		return this.post("/quit", {});
	}
	async post(e, t) {
		try {
			return (await fetch(`${this.url}${e}`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(t)
			})).ok;
		} catch {
			return !1;
		}
	}
	open() {
		if (this.stopped || !this.EventSourceImpl) return;
		let e = new this.EventSourceImpl(`${this.url}/events${this.project ? `?project=${encodeURIComponent(this.project)}` : ""}`);
		this.source = e, e.onmessage = (e) => {
			let t;
			try {
				t = JSON.parse(e.data);
			} catch {
				return;
			}
			this.receive(t);
		}, e.onerror = () => {
			if (e.readyState === e.OPEN || this.stopped) return;
			e.close(), this.source === e && (this.source = null);
			let t = this.state.connected;
			this.setState({
				connected: !1,
				agents: [],
				waiting: 0,
				older: this.state.older
			}), this.lookForOlder();
			let n = ar[Math.min(this.failures, ar.length - 1)];
			this.failures = t ? 0 : this.failures + 1, this.reconnect = setTimeout(() => this.open(), t ? 500 : n);
		};
	}
	lookForOlder() {
		this.url !== nr || Date.now() - this.probedAt < rr || (this.probedAt = Date.now(), ir().then((e) => {
			this.stopped || this.state.connected || (e ?? void 0) === this.state.older || this.setState({
				...this.state,
				older: e ?? void 0
			});
		}));
	}
	receive(e) {
		switch (e.type) {
			case "agents": {
				let t = !this.state.connected || this.state.agents.length === 0 && e.agents.length > 0;
				this.failures = 0, this.setState({
					connected: !0,
					agents: e.agents,
					waiting: e.waiting
				}), t && this.handlers.onConnect(), t && e.agents.length > 0 && this.handlers.onAgentsArrived?.();
				break;
			}
			case "launch":
				this.handlers.onLaunch(e.agent);
				break;
			case "job":
				this.handlers.onJob(e.job);
				break;
			case "check":
				this.handlers.onCheck?.(e.requestId, e.jobId);
				break;
			case "quit": this.handlers.onQuit?.();
		}
	}
	setState(e) {
		this.state = e;
		for (let e of this.listeners) e();
	}
};
// src/edits/condition.ts
function sr(e) {
	let t = e.trim();
	if (t.includes("&")) {
		let e = lr(t.replace(/\s+/g, " "));
		if (gr(e)) return {
			words: t,
			selector: e
		};
	}
	if (/^@media\s/i.test(t) || /^\(.*\)$/.test(t)) {
		let e = t.replace(/^@media\s+/i, "");
		if (_r(e)) return {
			words: t,
			media: e
		};
	}
	return { words: t };
}
function cr(e) {
	return e.label ?? e.words;
}
function lr(e) {
	let t = e.lastIndexOf("&"), n = e.slice(t + 1), r = 0, i = n.length;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (t === "(") r++;
		else if (t === ")") r--;
		else if (r === 0 && /[\s>+~]/.test(t)) {
			i = e;
			break;
		}
	}
	let a = n.slice(i).trim();
	return a ? `${e.slice(0, t)}&${n.slice(0, i)}:has(${a})`.trim() : e.trim();
}
function ur(e, t) {
	if (!fr(e)) return !1;
	try {
		return !(e.selector && !t.matches(e.selector.replace(/&/g, ":scope")) || e.media && typeof matchMedia == "function" && !matchMedia(e.media).matches || e.container && !dr(e.container, t));
	} catch {
		return !1;
	}
}
function dr(e, t) {
	let n = t.getRootNode(), r = t.ownerDocument?.defaultView;
	if (typeof CSSStyleSheet > "u" || !r || !("adoptedStyleSheets" in n)) return !1;
	let i = "--pilot-container-probe", a = new CSSStyleSheet();
	try {
		a.replaceSync(`* { ${i}: 0; } @container ${e} { * { ${i}: 1; } }`);
	} catch {
		return !1;
	}
	if (a.cssRules.length < 2) return !1;
	let o = [...n.adoptedStyleSheets];
	n.adoptedStyleSheets = [...o, a];
	try {
		return r.getComputedStyle(t).getPropertyValue(i).trim() === "1";
	} finally {
		n.adoptedStyleSheets = o;
	}
}
function fr(e) {
	return !!(e.selector || e.media || e.container);
}
function V(e) {
	return e ? fr(e) ? `${e.selector ?? ""}|${e.media ?? ""}|${e.container ?? ""}` : `words:${pr(e.words)}` : "";
}
function pr(e) {
	return e.trim().replace(/\s+/g, " ").toLowerCase();
}
function mr(e, t) {
	return V(e) === V(t);
}
function hr(e) {
	return [
		e.media && `@media ${e.media}`,
		e.container && `@container ${e.container}`,
		e.selector
	].filter(Boolean).join(" ");
}
function gr(e) {
	let t = e.replace(/&/g, "a"), n = typeof CSS < "u" && typeof CSS.supports == "function";
	try {
		return document.createDocumentFragment().querySelector(t), !n || CSS.supports(`selector(${t})`);
	} catch {
		return n && t.includes(":has(") && CSS.supports(`selector(${t})`);
	}
}
function _r(e) {
	if (typeof matchMedia != "function") return !0;
	try {
		return matchMedia(e).media !== "not all" || /^not all/.test(e);
	} catch {
		return !1;
	}
}
// src/css/colorSpace.ts
var vr = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), yr = (e, t = 1) => e.endsWith("%") ? Number.parseFloat(e) / 100 * t : Number.parseFloat(e);
function br(e) {
	let t = e.trim().toLowerCase(), n = t.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
	if (n) {
		let e = n[1];
		e.length <= 4 && (e = [...e].map((e) => e + e).join(""));
		let t = (t) => parseInt(e.slice(t, t + 2), 16) / 255;
		return {
			rgb: {
				r: t(0),
				g: t(2),
				b: t(4)
			},
			alpha: e.length === 8 ? t(6) : 1
		};
	}
	let r = t.match(/^([a-z]+)\(\s*([^)]*)\)$/);
	if (!r) return null;
	let [, i, a] = r, [o = "", s] = a.split("/").map((e) => e.trim()), c = o.split(/[\s,]+/).filter(Boolean), l = a.includes(",") ? a.split(",").map((e) => e.trim()) : null, u = (e) => e === void 0 || e === "none" ? 1 : vr(yr(e));
	if (i === "rgb" || i === "rgba") {
		let e = l ?? c;
		if (e.length < 3) return null;
		let [t, n, r] = e.slice(0, 3).map((e) => yr(e, 255) / 255), i = u(s ?? (l ? l[3] : void 0));
		return [
			t,
			n,
			r,
			i
		].some((e) => !Number.isFinite(e)) ? null : {
			rgb: {
				r: vr(t),
				g: vr(n),
				b: vr(r)
			},
			alpha: i
		};
	}
	if (i === "oklch" && c.length >= 3) {
		let [e, t, n] = [
			yr(c[0]),
			yr(c[1], .4),
			c[2] === "none" ? 0 : Number.parseFloat(c[2])
		];
		if ([
			e,
			t,
			n
		].some((e) => !Number.isFinite(e))) return null;
		let r = {
			l: vr(e),
			c: Math.max(0, t),
			h: (n % 360 + 360) % 360
		};
		return {
			rgb: jr(r),
			alpha: u(s),
			oklch: r
		};
	}
	if (i === "oklab" && c.length >= 3) {
		let [e, t, n] = [
			yr(c[0]),
			yr(c[1], .4),
			yr(c[2], .4)
		];
		return [
			e,
			t,
			n
		].some((e) => !Number.isFinite(e)) ? null : {
			rgb: kr(Er(e, t, n)),
			alpha: u(s)
		};
	}
	if (i === "color" && c[0] === "srgb" && c.length >= 4) {
		let [e, t, n] = c.slice(1, 4).map((e) => yr(e));
		return [
			e,
			t,
			n
		].some((e) => !Number.isFinite(e)) ? null : {
			rgb: {
				r: vr(e),
				g: vr(t),
				b: vr(n)
			},
			alpha: u(s)
		};
	}
	return null;
}
function xr(e) {
	let t = br(e);
	if (t) return t;
	if (typeof document > "u") return null;
	let n = document.createElement("canvas").getContext("2d", { willReadFrequently: !0 });
	if (!n || (n.fillStyle = "#010203", n.fillStyle = e, n.fillStyle === "#010203" && e.trim().toLowerCase() !== "#010203")) return null;
	n.clearRect(0, 0, 1, 1), n.fillRect(0, 0, 1, 1);
	let [r = 0, i = 0, a = 0, o = 0] = n.getImageData(0, 0, 1, 1).data;
	return o ? {
		rgb: {
			r: r / 255,
			g: i / 255,
			b: a / 255
		},
		alpha: o / 255
	} : {
		rgb: {
			r: 0,
			g: 0,
			b: 0
		},
		alpha: 0
	};
}
function Sr({ r: e, g: t, b: n }) {
	let r = (e) => Math.round(vr(e) * 255).toString(16).padStart(2, "0");
	return `#${r(e)}${r(t)}${r(n)}`;
}
var Cr = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, wr = (e) => e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055;
function Tr({ r: e, g: t, b: n }) {
	let [r, i, a] = [
		Cr(e),
		Cr(t),
		Cr(n)
	], o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}
function Er(e, t, n) {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return {
		r: wr(4.0767416621 * r - 3.3077115913 * i + .2309699292 * a),
		g: wr(-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a),
		b: wr(-.0041960863 * r - .7034186147 * i + 1.707614701 * a)
	};
}
var Dr = ({ r: e, g: t, b: n }) => [
	e,
	t,
	n
].every((e) => e >= -1e-4 && e <= 1.0001), Or = ({ r: e, g: t, b: n }) => ({
	r: vr(e),
	g: vr(t),
	b: vr(n)
});
function kr(e) {
	return Or(e);
}
function Ar(e) {
	let [t, n, r] = Tr(e), i = Math.hypot(n, r), a = i < 1e-4 ? 0 : (Math.atan2(r, n) * 180 / Math.PI + 360) % 360;
	return {
		l: vr(t),
		c: i,
		h: a
	};
}
function jr({ l: e, c: t, h: n }) {
	let r = (t) => {
		let r = n * Math.PI / 180;
		return Er(e, t * Math.cos(r), t * Math.sin(r));
	}, i = r(t);
	if (Dr(i)) return Or(i);
	let a = 0, o = t;
	for (let e = 0; e < 20; e++) {
		let e = (a + o) / 2;
		Dr(r(e)) ? a = e : o = e;
	}
	return Or(r(a));
}
function Mr({ l: e, c: t, h: n }) {
	let r = n * Math.PI / 180, i = Er(e, t * Math.cos(r), t * Math.sin(r));
	return Dr(i) ? Or(i) : null;
}
function Nr(e, t) {
	if (e <= 0 || e >= 1) return 0;
	let n = 0, r = .4;
	for (let i = 0; i < 18; i++) {
		let i = (n + r) / 2;
		Mr({
			l: e,
			c: i,
			h: t
		}) ? n = i : r = i;
	}
	return n;
}
function Pr({ r: e, g: t, b: n }) {
	let r = Math.max(e, t, n), i = r - Math.min(e, t, n), a = 0;
	return i > 1e-6 && (a = r === e ? (t - n) / i % 6 : r === t ? (n - e) / i + 2 : (e - t) / i + 4, a = (a * 60 + 360) % 360), {
		h: a,
		s: r ? i / r : 0,
		v: r
	};
}
function Fr({ h: e, s: t, v: n }) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * Math.max(0, Math.min(i, 4 - i, 1));
	};
	return {
		r: r(5),
		g: r(3),
		b: r(1)
	};
}
function Ir({ l: e, c: t, h: n }) {
	let r = (e, t) => String(Number(e.toFixed(t)));
	return `oklch(${r(e, 3)} ${r(t, 3)} ${r(n, 1)})`;
}
function Lr(e, t) {
	return Sr(e) === Sr(t);
}
// src/dom/scheme.ts
var Rr = (e) => String.raw`(?:\.${e}(?![\w\\-])|\[data-(?:theme|mode|color-scheme|scheme)=["']?${e}["']?\])`;
function zr(e) {
	for (let t of ["dark", "light"]) {
		let n = Rr(t), r = e.replace(new RegExp(String.raw`:(?:where|is)\(\s*${n}\s*,\s*${n}\s+\*\s*\)`, "g"), "");
		if (r = r.replace(new RegExp(String.raw`(^|[\s(,>+~])(?:html|:root|\*)?${n}(?:\s*>\s*|\s+)`, "g"), "$1"), r !== e) return {
			scheme: t,
			stripped: r.trim() || "*"
		};
	}
	return { stripped: e };
}
var Br = /\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/i;
function Vr(e) {
	return Br.exec(e)?.[1]?.toLowerCase();
}
function Hr(e) {
	return e.replace(new RegExp(Br.source, "gi"), "").replace(/\band\s+and\b/gi, "and").replace(/^\s*and\b|\band\s*$/gi, "").trim();
}
function Ur(e) {
	return e?.find(t);
}
function Wr(e) {
	if (!e) return { selector: "" };
	let t = qr();
	if (t.kind === "media") return {
		selector: "",
		media: `(prefers-color-scheme: ${e})`
	};
	let n = t.tokens[e];
	if (n) return { selector: `:where(${n}, ${n} *)` };
	let r = t.tokens[e === "light" ? "dark" : "light"];
	return { selector: `:not(${r}, ${r} *)` };
}
function Gr(e) {
	let t = qr();
	return t.kind === "class" ? t.tokens[e] ?? null : null;
}
var Kr = null;
function qr() {
	let e = Array.from(document.styleSheets), t = e.map((e) => `${e.href ?? ""}:${Jr(e)?.length ?? -1}`).join("|");
	if (Kr?.signature === t) return Kr.form;
	let n = {}, r = (e) => {
		for (let t of Array.from(e ?? [])) {
			let e = t;
			if (typeof e.selectorText == "string") for (let t of ["dark", "light"]) {
				if (n[t]) continue;
				let r = new RegExp(Rr(t)).exec(e.selectorText)?.[0];
				r && zr(e.selectorText).scheme === t && (n[t] = r);
			}
			e.cssRules?.length && r(e.cssRules);
		}
	};
	for (let t of e) r(Jr(t));
	let i = n.dark || n.light ? {
		kind: "class",
		tokens: n
	} : { kind: "media" };
	return Kr = {
		signature: t,
		form: i
	}, i;
}
function Jr(e) {
	try {
		return e.cssRules;
	} catch {
		return null;
	}
}
// src/checks/a11y.ts
var Yr = 375, Xr = 24;
async function Zr(e, t, n, r, i = []) {
	let a = Gr("dark"), o = Gr("light");
	return Kn(e, t, async (e, s) => {
		if (!e.querySelector(t)) return null;
		let c = [], l = (e) => {
			c.some((t) => t.key === e.key) || c.push(e);
		}, u = () => e.querySelector(t), d = {};
		for (let e of [.../* @__PURE__ */ new Set([
			...n,
			Yr,
			r
		])].sort((e, t) => e - t)) await s(e), d[String(e)] = ei(u());
		await s(r);
		let f = si(u(), "");
		for (let e of f) l(e);
		let p = [];
		if (a && ci(e, a, o)) {
			p.push("light and dark"), await s(r);
			let t = new Set(f.map((e) => e.text));
			for (let e of si(u(), "dark")) t.has(e.text.replace(/^In dark mode, /, "")) || l(e);
			ci(e, o, a), await s(r);
		}
		for (let e of pi(u(), i)) l(e);
		for (let t of vi(u(), e)) l(t);
		for (let t of Si(u(), e)) l(t);
		await s(Yr);
		for (let e of bi(u())) l(e);
		return {
			problems: c,
			tested: `text contrast${p.length ? ` (${p[0]})` : ""}, names of controls, images and fields, visible focus, tap targets on a phone, motion; the layout at ${Object.keys(d).join(", ")}px`,
			boxes: d,
			labels: ti(u())
		};
	});
}
function Qr(e, t, n) {
	let r = [];
	for (let [i, a] of Object.entries(e)) {
		let e = t[i];
		if (e) for (let [t, [o, s, c, l]] of Object.entries(a)) {
			let a = e[t], u = n?.[t] ?? `\`${t}\``;
			if (!a) {
				r.push(`At ${i}px, ${u} isn't there anymore (or moved in the structure).`);
				continue;
			}
			let [d, f, p, m] = a, h = Math.abs(c - p) > 1 || Math.abs(l - m) > 1, g = Math.abs(o - d) > 1 || Math.abs(s - f) > 1;
			h ? r.push(`At ${i}px, ${u} changed size: ${c}×${l} → ${p}×${m}.`) : g && r.push(`At ${i}px, ${u} moved by ${Math.round(d - o)}, ${Math.round(f - s)}px.`);
		}
	}
	return r.slice(0, 12);
}
function $r(e, t) {
	let n = [];
	for (let r = e; r && r !== t; r = r.parentElement) {
		let e = r.parentElement, t = e ? Array.from(e.children).filter((e) => e.tagName === r?.tagName) : [r];
		n.unshift(`${r.tagName.toLowerCase()}:${t.indexOf(r)}`);
	}
	return n.join("/") || ".";
}
function ei(e) {
	let t = {}, n = e.ownerDocument.defaultView;
	for (let r of [e, ...Array.from(e.querySelectorAll("*")).slice(0, 299)]) {
		if (!r.getClientRects().length || n.getComputedStyle(r).display === "contents") continue;
		let i = r.getBoundingClientRect();
		i.width <= 1 && i.height <= 1 || (t[$r(r, e)] = [
			Math.round(i.left),
			Math.round(i.top),
			Math.round(i.width),
			Math.round(i.height)
		]);
	}
	return t;
}
function ti(e) {
	let t = {};
	for (let n of [e, ...Array.from(e.querySelectorAll("*")).slice(0, 299)]) t[$r(n, e)] = Hn(n, n === e);
	return t;
}
function ni({ r: e, g: t, b: n }) {
	let r = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
	return .2126 * r(e) + .7152 * r(t) + .0722 * r(n);
}
function ri(e, t) {
	let [n, r] = [ni(e), ni(t)].sort((e, t) => t - e);
	return (n + .05) / (r + .05);
}
function ii(e, t, n) {
	return {
		r: e.r * t + n.r * (1 - t),
		g: e.g * t + n.g * (1 - t),
		b: e.b * t + n.b * (1 - t)
	};
}
function ai(e) {
	let t = e.ownerDocument.defaultView, n = [];
	for (let r = e; r; r = r.parentElement) {
		let e = t.getComputedStyle(r);
		if (e.backgroundImage !== "none") return null;
		let i = xr(e.backgroundColor);
		if (i && i.alpha > 0 && (n.push(i), i.alpha >= 1)) break;
	}
	let r = {
		r: 1,
		g: 1,
		b: 1
	};
	for (let e of n.reverse()) r = ii(e.rgb, e.alpha, r);
	return r;
}
function oi(e) {
	return [e, ...Array.from(e.querySelectorAll("*")).slice(0, 299)].filter((e) => Array.from(e.childNodes).some((e) => e.nodeType === Node.TEXT_NODE && (e.nodeValue ?? "").trim()));
}
function si(e, t) {
	let n = [], r = e.ownerDocument.defaultView;
	for (let i of oi(e)) {
		let a = r.getComputedStyle(i), o = i.getBoundingClientRect();
		if (!i.getClientRects().length || a.visibility !== "visible" || o.width <= 1 || o.height <= 1) continue;
		let s = xr(a.color), c = ai(i);
		if (!s || !c || s.alpha === 0) continue;
		let l = 1;
		for (let e = i; e; e = e.parentElement) l *= Number.parseFloat(r.getComputedStyle(e).opacity) || 1;
		let u = ii(s.rgb, s.alpha * l, c), d = Number.parseFloat(a.fontSize), f = d >= 24 || d >= 18.66 && Number.parseInt(a.fontWeight, 10) >= 700, p = f ? 3 : 4.5, m = ri(u, c);
		if (m + .005 >= p) continue;
		let h = t ? "In dark mode, " : "";
		n.push({
			key: `contrast:${t}:${$r(i, e)}`,
			text: `${h}${Hn(i, i === e)}'s text has a contrast of ${m.toFixed(1)}:1 (${Sr(u)} on ${Sr(c)}); it needs ${p}:1${f ? " (large text)" : ""}.`
		});
	}
	return n;
}
function ci(e, t, n) {
	let r = e.documentElement, i = (e, t) => {
		if (!e) return !0;
		let n = /^\.([\w-]+)$/.exec(e);
		if (n) return r.classList.toggle(n[1], t), !0;
		let i = /^\[([\w-]+)(?:=["']?([^"'\]]*)["']?)?\]$/.exec(e);
		return i ? (t ? r.setAttribute(i[1], i[2] ?? "") : r.removeAttribute(i[1]), !0) : !1;
	};
	return i(n, !1) && i(t, !0);
}
var li = /* @__PURE__ */ new Set([
	"button",
	"link",
	"checkbox",
	"radio",
	"switch",
	"tab",
	"menuitem",
	"option",
	"combobox",
	"slider",
	"textbox",
	"searchbox"
]);
function ui(e) {
	return [e, ...Array.from(e.querySelectorAll("*"))].filter((e) => {
		let t = e.tagName.toLowerCase();
		return t === "a" ? e.hasAttribute("href") : t === "input" ? e.type !== "hidden" : [
			"button",
			"select",
			"textarea",
			"summary"
		].includes(t) || li.has(e.getAttribute("role") ?? "");
	});
}
function di(e) {
	if (e.getAttribute("aria-hidden") === "true") return "";
	if (e.tagName === "IMG") return e.getAttribute("alt") ?? "";
	let t = e.getAttribute("aria-label");
	if (t?.trim()) return t;
	let n = "";
	for (let t of Array.from(e.childNodes)) t.nodeType === Node.TEXT_NODE ? n += t.nodeValue ?? "" : t.nodeType === Node.ELEMENT_NODE && (n += ` ${di(t)} `);
	return !n.trim() && e.tagName.toLowerCase() === "svg" && (n = e.querySelector("title")?.textContent ?? ""), n;
}
function fi(e) {
	let t = e.ownerDocument, n = e.getAttribute("aria-labelledby");
	if (n) {
		let e = n.split(/\s+/).map((e) => t.getElementById(e)?.textContent ?? "").join(" ");
		if (e.trim()) return e;
	}
	let r = e.getAttribute("aria-label");
	if (r?.trim()) return r;
	let i = e.tagName.toLowerCase();
	if ([
		"input",
		"select",
		"textarea"
	].includes(i)) {
		let t = e;
		if ([
			"button",
			"submit",
			"reset"
		].includes(t.type)) return t.value || (t.type === "submit" ? "Submit" : "");
		if (t.type === "image") return t.alt;
		let n = Array.from(t.labels ?? []).map((e) => e.textContent ?? "").join(" ");
		return n.trim() ? n : e.getAttribute("title") ?? "";
	}
	let a = di(e);
	return a.trim() ? a : e.getAttribute("title") ?? "";
}
function pi(e, t = []) {
	let n = new Set(t.flatMap((t) => mi(e.ownerDocument, t))), r = [];
	for (let t of ui(e)) {
		if (!t.getClientRects().length) continue;
		let n = Hn(t, t === e);
		if (fi(t).trim()) continue;
		let i = t.tagName.toLowerCase(), a = [
			"input",
			"select",
			"textarea"
		].includes(i), o = t.getAttribute("placeholder");
		r.push({
			key: `name:${$r(t, e)}`,
			text: a ? o ? `${n} has only a placeholder ("${o}"), no label: screen readers may not say what it's for, and it's gone once typed in.` : `${n} has no label: screen readers can't say what it's for.` : `${n} has no accessible name: screen readers say just "${i === "a" ? "link" : "button"}".`
		});
	}
	for (let t of [e, ...Array.from(e.querySelectorAll("img"))].filter((e) => e.tagName === "IMG")) {
		if (n.has(t) || t.hasAttribute("alt") || t.getAttribute("aria-hidden") === "true" || ["presentation", "none"].includes(t.getAttribute("role") ?? "")) continue;
		let i = hi(t.getAttribute("src") ?? "");
		r.push({
			key: `alt:${$r(t, e)}`,
			text: `${Hn(t, t === e)}${i ? `, \`${i}\`,` : ""} has no \`alt\`: describe it, or \`alt=""\` if it's decorative.`
		});
	}
	return r;
}
function mi(e, t) {
	try {
		return Array.from(e.querySelectorAll(t));
	} catch {
		return [];
	}
}
function hi(e) {
	if (!e || e.startsWith("data:")) return "";
	let t = (e.split(/[?#]/)[0] ?? "").split("/").pop() ?? "";
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}
function gi(e) {
	let t = [e, ...Array.from(e.querySelectorAll("*"))], n = new Set(ui(e).filter((e) => !e.getAttribute("role") || [
		"a",
		"button",
		"input",
		"select",
		"textarea",
		"summary"
	].includes(e.tagName.toLowerCase())));
	return t.filter((e) => {
		if (e.disabled) return !1;
		let t = e.getAttribute("tabindex");
		return t === null ? n.has(e) : Number.parseInt(t, 10) >= 0;
	});
}
function _i(e, t) {
	let n = !1, r = !1, i = (t) => {
		try {
			return e.matches(t);
		} catch {
			return !1;
		}
	}, a = (e) => /outline(?:-style)?:\s*none|outline:\s*(?:0|0px)(?:;|$)|outline:\s*[^;]*transparent|outline-color:\s*transparent|outline-width:\s*0/.test(e), o = (e) => /box-shadow|--tw-ring|--tw-shadow|border|background|text-decoration|(?:^|;\s*)color:/.test(e) || /outline/.test(e) && !a(e), s = (e, t) => {
		for (let c of Array.from(e)) {
			let e = c, l = e.selectorText && t && e.selectorText.includes("&") ? e.selectorText.replace(/&/g, t) : e.selectorText, u = e.style?.cssText ?? "", d = l ?? t;
			if (d && u) for (let e of d.split(/,(?![^(]*\))/)) {
				let t = /(?<!\\):focus(?:-visible)?(?![\w-])/.test(e);
				i(e.replace(/(?<!\\):focus(?:-visible|-within)?/g, "").trim() || "*") && (!/(?<!\\):focus-within/.test(e) || t) && (a(u) && (n = !0), t && o(u) && (r = !0));
			}
			e.cssRules?.length && s(e.cssRules, l ?? t);
		}
	};
	for (let e of Array.from(t.styleSheets)) try {
		s(e.cssRules);
	} catch {}
	return {
		removed: n,
		shown: r
	};
}
function vi(e, t) {
	let n = [];
	for (let r of gi(e)) {
		if (!r.getClientRects().length) continue;
		let { removed: i, shown: a } = _i(r, t);
		i && !a && n.push({
			key: `focus:${$r(r, e)}`,
			text: `${Hn(r, r === e)} shows no focus style (its outline is removed, nothing replaces it): keyboard users can't see when they're on it.`
		});
	}
	return n;
}
function yi(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView, [r, i, a, o] = [
		t.left,
		t.top,
		t.right,
		t.bottom
	];
	for (let s of ["::before", "::after"]) {
		let c = n.getComputedStyle(e, s);
		if (c.content === "none" || c.content === "normal" || c.position !== "absolute") continue;
		let l = (e) => e.endsWith("px") ? Number.parseFloat(e) : NaN, [u, d, f, p] = [
			l(c.top),
			l(c.right),
			l(c.bottom),
			l(c.left)
		];
		Number.isFinite(p) && (r = Math.min(r, t.left + p)), Number.isFinite(u) && (i = Math.min(i, t.top + u)), Number.isFinite(d) && (a = Math.max(a, t.right - d)), Number.isFinite(f) && (o = Math.max(o, t.bottom - f));
	}
	return new DOMRect(r, i, a - r, o - i);
}
function bi(e) {
	let t = [], n = ui(e).filter((e) => e.getClientRects().length), r = e.ownerDocument.defaultView, i = new Map(n.map((e) => [e, yi(e)]));
	for (let a of n) {
		let o = i.get(a);
		if (o.width >= Xr && o.height >= Xr) continue;
		let s = a.parentElement;
		if (r.getComputedStyle(a).display === "inline" && s && (s.textContent ?? "").trim().length > (a.textContent ?? "").trim().length + 1) continue;
		let c = (e) => ({
			x: e.left + e.width / 2,
			y: e.top + e.height / 2
		}), l = (e) => e.width < Xr || e.height < Xr, u = c(o);
		n.some((e) => {
			if (e === a || e.contains(a) || a.contains(e)) return !1;
			let t = i.get(e);
			if (Math.hypot(Math.max(t.left - u.x, 0, u.x - t.right), Math.max(t.top - u.y, 0, u.y - t.bottom)) < Xr / 2) return !0;
			let n = c(t);
			return l(t) && Math.hypot(n.x - u.x, n.y - u.y) < Xr;
		}) && t.push({
			key: `target:${$r(a, e)}`,
			text: `${Hn(a, a === e)} is a ${Math.round(o.width)}×${Math.round(o.height)}px tap target on a phone, next to others: it needs 24×24px (its hit area, not its look).`
		});
	}
	return t;
}
function xi(e, t) {
	let n = (t) => {
		try {
			return e.matches(t.replace(/(?<!\\)::?(?:before|after|placeholder|marker|selection|backdrop|first-line|first-letter)$/, "") || "*");
		} catch {
			return !1;
		}
	}, r = (e, t, i) => {
		for (let a of Array.from(e)) {
			let e = a, o = t || /prefers-reduced-motion/.test(e.conditionText ?? ""), s = e.selectorText && i && e.selectorText.includes("&") ? e.selectorText.replace(/&/g, i) : e.selectorText ?? i;
			if (o && s && n(s) || e.cssRules?.length && r(e.cssRules, o, s)) return !0;
		}
		return !1;
	};
	for (let e of Array.from(t.styleSheets)) try {
		if (r(e.cssRules, !1)) return !0;
	} catch {}
	return !1;
}
function Si(e, t) {
	let n = [], r = t.defaultView;
	for (let i of [e, ...Array.from(e.querySelectorAll("*")).slice(0, 299)]) {
		let a = r.getComputedStyle(i);
		if (!a.animationName || a.animationName === "none" || xi(i, t)) continue;
		let o = a.animationIterationCount.includes("infinite");
		n.push({
			key: `motion:${$r(i, e)}`,
			text: `${Hn(i, i === e)} animates (\`${a.animationName}\`${o ? ", forever" : ""}) with nothing for people who ask for reduced motion.`
		});
	}
	return n;
}
// src/dom/images.ts
var Ci = /\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)(?:[?#]|$)/i, wi = [];
function Ti(e) {
	wi = e.map(({ url: e, file: t }) => ({
		url: e,
		file: t
	}));
}
function Ei(e, t = location.href) {
	let n;
	try {
		n = new URL(e, t);
	} catch {
		return null;
	}
	return n.protocol !== "http:" && n.protocol !== "https:" ? null : n.origin === new URL(t).origin ? `${n.pathname}${n.search}` : n.href;
}
function Di(e = document) {
	let t = [], n = (n, r) => {
		if (!n) return;
		let i = Ei(n, r ?? e.baseURI);
		i && t.push(i);
	};
	for (let t of e.querySelectorAll("img")) n(t.currentSrc || t.getAttribute("src"));
	let r = e.defaultView?.performance;
	for (let e of r?.getEntriesByType("resource") ?? []) (e.initiatorType === "img" || (e.initiatorType === "css" || e.initiatorType === "link") && Ci.test(e.name)) && n(e.name);
	for (let t of e.styleSheets) {
		let r;
		try {
			r = t.cssRules;
		} catch {
			continue;
		}
		Oi(r, t.href ?? e.baseURI, n);
	}
	return t;
}
function Oi(e, t, n) {
	for (let r of e) if ("cssRules" in r && r.cssRules && Oi(r.cssRules, t, n), r instanceof CSSStyleRule && r.style.cssText.includes("url(")) for (let e of r.style.cssText.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
		let r = e[2];
		Ci.test(r) && n(r, t);
	}
}
function ki(e = document) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of Di(e)) t.has(r) || (t.add(r), n.push({
		url: r,
		...wi.find((e) => e.url === r)
	}));
	for (let e of wi) t.has(e.url) || (t.add(e.url), n.push(e));
	return n;
}
function Ai(e, t) {
	let n = t.trim().replace(/^url\(\s*['"]?/i, "").replace(/['"]?\s*\)?$/, "").toLowerCase();
	if (!n) return [...e];
	let r = (e) => e.url.split(/[?#]/)[0]?.split("/").pop()?.toLowerCase() ?? "", i = e.filter((e) => e.url.toLowerCase().includes(n) || e.file?.toLowerCase().includes(n));
	return [...i.filter((e) => r(e).startsWith(n)), ...i.filter((e) => !r(e).startsWith(n))];
}
// src/dom/attributes.ts
var ji = ["src", "alt"], Mi = "attr:";
function Ni(e) {
	return `${Mi}${e}`;
}
function Pi(e) {
	return e === "\"\"" ? "" : e;
}
function Fi(e, t) {
	let n = Ri(e, t);
	return t === "alt" && n !== null && !n.trim() ? "\"\"" : n;
}
function Ii(e) {
	if (!e.startsWith(Mi)) return null;
	let t = e.slice(5);
	return ji.includes(t) ? t : null;
}
function Li(e) {
	return e.tagName === "IMG";
}
function Ri(e, t) {
	return e.getAttribute(t);
}
function zi(e, t) {
	return e === "src" && t ? {
		property: "content",
		value: `url(${JSON.stringify(t)})`
	} : null;
}
function Bi(e, t) {
	if (t === "alt") {
		let t = e.getAttribute("alt");
		return t === null ? "" : t.trim() ? t.replace(/\s+/g, " ").trim() : "\"\"";
	}
	let n = e, r = n.currentSrc || n.getAttribute("src") || "";
	return Ei(r, e.ownerDocument.baseURI) ?? r;
}
function Vi(e, t, n = location.href) {
	let r = Ei(e, n) ?? e, i = Ei(t, n) ?? t;
	if (r === i) return !0;
	let a = (e) => /^https?:/.test(e) ? new URL(e).pathname : e.split(/[?#]/)[0] ?? e, o = Ui(r);
	if (o.includes(a(i))) return !0;
	let s = (e) => (a(e).split("/").pop() ?? "").toLowerCase(), [c, l] = Hi(s(i)), [u, d] = Hi(s(o));
	return !!c && d === l && (u === c || u.startsWith(`${c}-`) || u.startsWith(`${c}.`));
}
function Hi(e) {
	let t = e.lastIndexOf(".");
	return t > 0 ? [e.slice(0, t), e.slice(t + 1)] : [e, ""];
}
function Ui(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
// src/checks/stress.ts
var Wi = "https://example.com/products/2026/an-unusually-long-product-name-without-any-spaces", Gi = (e, t) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}"><rect width="100%" height="100%" fill="#8a8f98"/></svg>`)}`, Ki = Gi(2400, 300), qi = Gi(300, 2400), Ji = "data:image/png;base64,broken", Yi = 120;
function Xi(e) {
	let t = [], n = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (let e = n.nextNode(); e; e = n.nextNode()) {
		let n = e.parentElement, r = n?.tagName.toLowerCase();
		r !== "script" && r !== "style" && (n?.closest("button, label, summary, option, select, nav, [role=button], [role=tab], [role=menuitem], [role=navigation]") || (e.nodeValue ?? "").trim() && t.push(e));
	}
	return t;
}
function Zi(e) {
	let t = e.trim(), n = Math.min(400, Math.max(t.length * 3, 80)), r = t;
	for (; r.length < n;) r = `${r} ${t}`;
	return r;
}
var Qi = (e) => Array.from(e.querySelectorAll("img")).concat(e.tagName === "IMG" ? [e] : []);
function $i(e) {
	let t = e.ownerDocument.defaultView;
	return [e, ...Array.from(e.querySelectorAll("*"))].filter((e) => /url\(/.test(t.getComputedStyle(e).backgroundImage));
}
function ea(e, t) {
	for (let n of Qi(e)) n.removeAttribute("srcset"), n.removeAttribute("sizes"), n.closest("picture")?.querySelectorAll("source").forEach((e) => e.remove()), n.setAttribute("src", t);
	for (let n of $i(e)) n.style.backgroundImage = `url("${t}")`;
}
var ta = [
	{
		id: "long-text",
		name: "long text",
		short: "long text",
		applies: (e) => Xi(e).length > 0,
		apply: (e) => {
			for (let t of Xi(e)) t.nodeValue = Zi(t.nodeValue ?? "");
		}
	},
	{
		id: "long-word",
		name: "a long word with no spaces (a URL)",
		short: "long words",
		applies: (e) => Xi(e).length > 0,
		apply: (e) => {
			for (let t of Xi(e)) t.nodeValue = `${(t.nodeValue ?? "").trim()} ${Wi}`;
		}
	},
	{
		id: "many-items",
		name: "many more items",
		short: "many items",
		applies: (e) => na(e).length > 0,
		apply: (e) => {
			let t = 0;
			for (let { items: n } of na(e)) {
				let e = n.at(-1), r = Math.min(n.length * 2, Yi - t);
				for (let t = 0; t < r; t++) e.after(n[t % n.length]?.cloneNode(!0));
				if (t += r, t >= Yi) break;
			}
		}
	},
	{
		id: "broken-images",
		name: "images that fail to load",
		short: "broken images",
		applies: (e) => Qi(e).length + $i(e).length > 0,
		apply: (e) => ea(e, Ji)
	},
	{
		id: "wide-images",
		name: "very wide images",
		short: "wide images",
		applies: (e) => Qi(e).length + $i(e).length > 0,
		apply: (e) => ea(e, Ki)
	},
	{
		id: "tall-images",
		name: "very tall images",
		short: "tall images",
		applies: (e) => Qi(e).length + $i(e).length > 0,
		apply: (e) => ea(e, qi)
	}
];
function na(e) {
	let t = [];
	for (let n of [e, ...Array.from(e.querySelectorAll("*"))]) {
		let e = /* @__PURE__ */ new Map();
		for (let t of Array.from(n.children)) {
			let n = `${t.tagName}.${t.className}`;
			e.set(n, [...e.get(n) ?? [], t]);
		}
		let r = [...e.values()].sort((e, t) => t.length - e.length)[0];
		r && r.length >= 2 && t.push({ items: r });
	}
	return t;
}
var ra = 24, ia = 4, aa = 8, oa = .1;
async function sa(e, t, n) {
	return Kn(e, t, async (e, r) => {
		let i = e.querySelector(t);
		if (!i) return null;
		[i, ...Array.from(i.querySelectorAll("*"))].forEach((e, t) => e.setAttribute(ca, String(t)));
		let a = i.cloneNode(!0), o = (e, t) => e.getAttribute(ca) ?? `+${t}`, s = /* @__PURE__ */ new Map();
		for (let i of n) {
			await r(i);
			let n = Rn(e, t, i, o);
			s.set(i, {
				problems: new Set(n.problems.map((e) => e.key)),
				frames: da(e.querySelector(t))
			});
		}
		let c = /* @__PURE__ */ new Map(), l = (e, t, n, r) => {
			let i = `${e.id}|${t}`, a = c.get(i);
			a ? a.widths.push(r) : c.set(i, {
				scenario: e,
				text: n,
				widths: [r]
			});
		}, u = [];
		for (let i of ta) {
			let c = e.querySelector(t);
			if (!i.applies(c)) continue;
			u.push(i);
			let d = a.cloneNode(!0);
			c.replaceWith(d), i.apply(d, e), await pa(d);
			for (let a of n) {
				await r(a);
				let n = s.get(a), c = Rn(e, t, a, o);
				for (let e of c.problems) e.text.includes("(ellipsis)") || n?.problems.has(e.key) || l(i, e.key, e.text, a);
				let u = da(e.querySelector(t));
				for (let [t, r] of u) {
					let o = n?.frames.get(t), s = Hn(ua(e, t) ?? d, !1);
					o && fa(o, r) && l(i, `jump:${t}`, `${s}'s frame changes size (${o.w}×${o.h} → ${r.w}×${r.h}): give it a fixed size or aspect ratio.`, a), r.stretched && !o?.stretched && l(i, `stretch:${t}`, `${s} stretches the image out of shape (object-fit: fill).`, a);
				}
			}
		}
		e.querySelector(t).replaceWith(a.cloneNode(!0));
		let d = [];
		for (let e of ta) {
			let t = [...c.values()].filter((t) => t.scenario === e);
			for (let { text: n, widths: r } of t.slice(0, ia)) d.push(`With ${e.name}, at ${la(r)}: ${n}`);
			t.length > ia && d.push(`With ${e.name}: ${t.length - ia} more like these.`);
		}
		let f = d.slice(0, ra);
		return d.length > ra && f.push(`…and ${d.length - ra} more.`), {
			lines: f,
			count: c.size,
			kinds: u.map((e) => e.short),
			tested: `${u.map((e) => e.name).join(", ")}; at ${la([...n])}`
		};
	});
}
var ca = "data-pilot-stress";
function la(e) {
	let t = [...new Set(e)].sort((e, t) => e - t);
	return t.length === 1 ? `${t[0]}px` : `${t.slice(0, -1).join(", ")} and ${t.at(-1)}px`;
}
function ua(e, t) {
	return e.querySelector(`[${ca}="${t}"]`);
}
function da(e) {
	let t = /* @__PURE__ */ new Map(), n = e.ownerDocument.defaultView, r = (e) => e.getClientRects().length > 0;
	for (let i of Qi(e)) {
		let e = i.getAttribute(ca);
		if (!e || !r(i)) continue;
		let a = i.getBoundingClientRect(), o = n.getComputedStyle(i).objectFit, s = i.naturalWidth && i.naturalHeight ? i.naturalWidth / i.naturalHeight : 0, c = a.height ? a.width / a.height : 0, l = o === "fill" && s > 0 && c > 0 && Math.abs(c - s) / s > .05;
		t.has(e) || t.set(e, {
			w: Math.round(a.width),
			h: Math.round(a.height),
			stretched: l
		});
	}
	for (let n of $i(e)) {
		let e = n.getAttribute(ca);
		if (!e || !r(n) || t.has(e)) continue;
		let i = n.getBoundingClientRect();
		t.set(e, {
			w: Math.round(i.width),
			h: Math.round(i.height),
			stretched: !1
		});
	}
	return t;
}
function fa(e, t) {
	let n = (e, t) => Math.abs(e - t) > aa && Math.abs(e - t) > Math.max(e, t) * oa;
	return n(e.w, t.w) || n(e.h, t.h);
}
async function pa(e) {
	let t = Qi(e).filter((e) => !e.complete);
	t.length && await Promise.race([Promise.all(t.map((e) => new Promise((t) => (e.addEventListener("load", () => t(), { once: !0 }), e.addEventListener("error", () => t(), { once: !0 }))))), new Promise((e) => setTimeout(e, 500))]);
}
// src/dom/added.ts
var ma = 8, ha = 3e3;
function ga(e) {
	let t = [], n = (e, r, i) => {
		for (let a of un(e)) {
			if (t.length >= ha) return;
			let e = r ? `${r}>${a.tagName.toLowerCase()}` : a.tagName.toLowerCase();
			t.push([a, e]), i < ma && n(a, e, i + 1);
		}
	};
	return n(e, "", 1), t;
}
function _a(e) {
	let t = [...new Set(e.map((e) => e.parentElement && e.parentElement !== document.documentElement ? e.parentElement : e))];
	return t.filter((e) => !t.some((t) => t !== e && t.contains(e)));
}
function va(e) {
	let t = _a(e.filter((e) => !!e?.isConnected)), n = /* @__PURE__ */ new WeakSet(), r = [], i = t.map((e) => {
		let t = {}, i = {};
		for (let [r, a] of ga(e)) n.add(r), t[a] = (t[a] ?? 0) + 1, (i[a] ??= []).push(ba(r));
		return r.push(i), t;
	});
	return {
		around: {
			scopes: t.map(Gt),
			counts: i,
			texts: r
		},
		present: n
	};
}
function ya(e, t) {
	let n = [];
	return e.scopes.forEach((r, i) => {
		let a = an(r);
		if (!a) return;
		let o = e.counts[i] ?? {}, s = /* @__PURE__ */ new Map();
		for (let [e, t] of ga(a)) s.set(t, [...s.get(t) ?? [], e]);
		for (let [r, a] of s) {
			let s = a.length - (o[r] ?? 0);
			if (s <= 0) continue;
			let c = t ? a.filter((e) => !t.has(e)) : [], l = e.texts?.[i]?.[r];
			n.push(...c.length === s ? c : l ? xa(l, a, s) : a.slice(-s));
		}
	}), n.filter((e) => !n.some((t) => t !== e && t.contains(e))).sort((e, t) => e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
}
function ba(e) {
	let t = (e.textContent ?? "").replace(/\s+/g, " ").trim(), n = 2166136261;
	for (let e = 0; e < t.length; e++) n = Math.imul(n ^ t.charCodeAt(e), 16777619);
	return (n >>> 0).toString(36);
}
function xa(e, t, n) {
	let r = t.map(ba), i = e.length, a = r.length, o = Array.from({ length: i + 1 }, () => Array(a + 1).fill(-1));
	for (let e = 0; e <= a; e++) o[0][e] = 0;
	for (let t = 1; t <= i; t++) for (let n = t; n <= a; n++) {
		let i = n - 1 >= t ? o[t][n - 1] : -1, a = o[t - 1][n - 1] + +(e[t - 1] === r[n - 1]);
		o[t][n] = Math.max(i, a);
	}
	if (i > a || a - i !== n) return t.slice(-n);
	let s = [];
	for (let n = i, c = a; c > 0; c--) {
		let i = n > 0 ? o[n - 1][c - 1] + +(e[n - 1] === r[c - 1]) : -1;
		n > 0 && o[n][c] === i ? n-- : s.unshift(t[c - 1]);
	}
	return s;
}
// src/dom/similar.ts
var Sa = 8, Ca = 200, wa = ["data-slot", "data-component"];
function Ta(e) {
	return Ea(e).elements;
}
function Ea(e) {
	let t = null;
	try {
		t = Da(e);
	} catch {}
	return t ?? { elements: Ma(e) };
}
function Da(e) {
	for (let t of ke(e).slice(0, Sa)) {
		let n = ka(t, e);
		if (!n) continue;
		let r = Ae(e, t).filter((e) => !Oa(e, t)).map((e) => Aa(e, n)).filter((t) => !!t && t !== e && Ht(t));
		if (r.length) return {
			elements: ja([...new Set(r)]).slice(0, Ca),
			...t.name ? { component: t.name } : {}
		};
	}
	return null;
}
function Oa(e, t) {
	return e.roots.some((e) => t.roots.some((t) => e === t || e.contains(t) || t.contains(e)));
}
function ka(e, t) {
	let n = e.roots.findIndex((e) => e.contains(t));
	if (n < 0) return null;
	let r = e.roots[n], i = [];
	for (let e = t; e !== r; e = e.parentElement) {
		let t = [...e.parentElement.children].filter((t) => t.tagName === e.tagName);
		i.unshift({
			tag: e.tagName,
			index: t.indexOf(e)
		});
	}
	return {
		root: n,
		tag: r.tagName,
		steps: i
	};
}
function Aa(e, t) {
	let n = e.roots[t.root] ?? null;
	if (!n || n.tagName !== t.tag) return null;
	for (let e of t.steps) if (n = [...n.children].filter((t) => t.tagName === e.tag)[e.index] ?? null, !n) return null;
	return n;
}
function ja(e) {
	return e.sort((e, t) => e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
}
function Ma(e) {
	let t = e;
	for (let n = 0; t && t !== document.body && n < Sa; n++, t = t.parentElement) {
		let n = Na(t);
		if (!n.length) continue;
		let r = Pa(t, e), i = n.map((e) => Fa(e, r)).filter((t) => !!t && t !== e && Ht(t));
		if (i.length) return [...new Set(i)].slice(0, Ca);
	}
	return [];
}
function Na(e) {
	let t = za(e), n = wa.find((t) => e.hasAttribute(t)), r;
	if (t.length) {
		let n = Ba(e);
		r = [...document.getElementsByTagName(e.tagName)].filter((e) => {
			let r = za(e);
			return Ra(t, r) || La(t, r) && Ba(e) === n;
		});
	} else if (n) {
		let t = e.getAttribute(n);
		r = [...document.getElementsByTagName(e.tagName)].filter((e) => e.getAttribute(n) === t && !za(e).length);
	} else {
		let t = Ba(e);
		if (!t) return [];
		r = [...e.parentElement?.children ?? []].filter((n) => n.tagName === e.tagName && !za(n).length && Ba(n) === t);
	}
	return r.filter((t) => t !== e && !t.contains(e) && !e.contains(t));
}
function Pa(e, t) {
	let n = [];
	for (let r = t; r && r !== e; r = r.parentElement) {
		let e = r.parentElement, t = za(r), i = [...e.children].filter((e) => Ia(e, r.tagName, t));
		n.unshift({
			tag: r.tagName,
			classes: t,
			index: i.indexOf(r)
		});
	}
	return n;
}
function Fa(e, t) {
	let n = e;
	for (let e of t) {
		if (!n) return null;
		n = [...n.children].filter((t) => Ia(t, e.tag, e.classes))[e.index] ?? null;
	}
	return n;
}
function Ia(e, t, n) {
	return e.tagName === t && (n.length ? La(n, za(e)) : !za(e).length);
}
function La(e, t) {
	let n = new Set(t), r = e.filter((e) => n.has(e)).length;
	if (!r) return !1;
	let i = e.length + t.length - r;
	return i - r <= Math.max(1, Math.floor(i / 5));
}
function Ra(e, t) {
	return e.length === t.length && e.every((e) => t.includes(e));
}
function za(e) {
	return [...e.classList];
}
function Ba(e) {
	return [...e.children].map((e) => e.tagName).join(",");
}
// src/ui/changesLabel.ts
function Va(e) {
	let { styles: t, texts: n, images: r = 0 } = typeof e == "number" ? {
		styles: e,
		texts: 0
	} : e, i = (e, t) => `${e} ${t} ${e === 1 ? "change" : "changes"}`, a = [
		t && i(t, "style"),
		n && i(n, "text"),
		r && i(r, "image")
	].filter((e) => !!e);
	return a.length ? a.length > 2 ? `${a.slice(0, -1).join(", ")} and ${a.at(-1)}` : a.join(" and ") : i(0, "style");
}
function Ha(e) {
	return yt(e) !== null;
}
function Ua(e) {
	let t = e.filter((e) => Ha(e.property)).length, n = e.filter((e) => Ii(e.property)).length;
	return {
		styles: e.length - t - n,
		texts: t,
		...n ? { images: n } : {}
	};
}
// src/dom/breakpoints.ts
var Wa = 16;
function Ga(e = document) {
	let t = /* @__PURE__ */ new Set(), n = [...Array.from(e.styleSheets ?? []), ...Array.from(e.adoptedStyleSheets ?? [])];
	for (let e of n) Xa(e, t, /* @__PURE__ */ new Set());
	return Qa([...t].sort((e, t) => e - t));
}
function Ka(e) {
	let t = [];
	for (let n of e.match(/\([^()]*\)/g) ?? []) if (/(^\(|[\s:<>=(])(min-|max-)?width\b/.test(n) && !/device-width/.test(n)) for (let [, e, r] of n.matchAll(/(\d*\.?\d+)(px|r?em)\b/g)) {
		let n = Number(e) * (r === "px" ? 1 : Wa);
		n > 0 && t.push(Math.round(n));
	}
	return t;
}
function qa(e) {
	let t = e.trim().toLowerCase();
	if (/,|\bor\b|\bnot\b/.test(t)) return null;
	let n = {}, r = (e, t) => Number(e) * (t === "px" ? 1 : Wa), i = (e, t) => n.min = Math.max(n.min ?? 0, Math.ceil(t ? e + .01 : e - .01)), a = (e, t) => n.max = Math.min(n.max ?? Infinity, Math.floor(t ? e - .01 : e + .01)), o = String.raw`(\d*\.?\d+)(px|r?em)`, s = String.raw`\s*`;
	if (!/^[\s]*$/.test(t.replace(/\([^()]*\)/g, " ").replace(/\b(and|only|screen|all)\b/g, " "))) return null;
	for (let e of t.match(/\([^()]*\)/g) ?? []) {
		let t = e.slice(1, -1).trim(), n;
		if (n = RegExp(`^min-width${s}:${s}${o}$`).exec(t)) i(r(n[1], n[2]), !1);
		else if (n = RegExp(`^max-width${s}:${s}${o}$`).exec(t)) a(r(n[1], n[2]), !1);
		else if (n = RegExp(`^width${s}(>=|>|<=|<)${s}${o}$`).exec(t)) {
			let e = r(n[2], n[3]);
			n[1]?.startsWith(">") ? i(e, n[1] === ">") : a(e, n[1] === "<");
		} else if (n = RegExp(`^${o}${s}(<=|<)${s}width${s}(<=|<)${s}${o}$`).exec(t)) i(r(n[1], n[2]), n[3] === "<"), a(r(n[5], n[6]), n[4] === "<");
		else if (n = Ja.exec(t)) {
			if (!Ya(`(${t})`)) return null;
		} else if (!/^prefers-color-scheme\s*:/.test(t)) return null;
	}
	return n.max === Infinity && delete n.max, n;
}
var Ja = /^(any-)?(hover|pointer)\s*:\s*[a-z]+$/;
function Ya(e) {
	try {
		return typeof matchMedia != "function" || matchMedia(e).matches;
	} catch {
		return !1;
	}
}
function Xa(e, t, n) {
	if (n.has(e) || e.disabled) return;
	if (n.add(e), e.media?.mediaText) for (let n of Ka(e.media.mediaText)) t.add(n);
	let r;
	try {
		r = e.cssRules;
	} catch {
		return;
	}
	Za(r, t, n);
}
function Za(e, t, n) {
	for (let r of Array.from(e)) {
		let e = r;
		if (e.media?.mediaText) for (let n of Ka(e.media.mediaText)) t.add(n);
		e.styleSheet && Xa(e.styleSheet, t, n), e.cssRules?.length && Za(e.cssRules, t, n);
	}
}
function Qa(e) {
	return e.filter((t, n) => e[n + 1] !== t + 1);
}
// src/dom/conditionSelectors.ts
var $a = /* @__PURE__ */ new Set([
	"hover",
	"focus",
	"focus-within",
	"focus-visible",
	"active",
	"checked",
	"disabled",
	"enabled",
	"invalid",
	"valid",
	"user-invalid",
	"user-valid",
	"placeholder-shown",
	"target",
	"visited",
	"open",
	"popover-open",
	"empty",
	"indeterminate",
	"autofill"
]), eo = /^\[\s*(?:data-|aria-|open\b|checked\b|selected\b|disabled\b|hidden\b|inert\b)/i;
function to(e) {
	let t = [], n = 0, r = e;
	for (; n < r.length;) {
		let e = r[n];
		if (/[\s>+~]/.test(e)) {
			let e = n;
			for (; e < r.length && /[\s>+~]/.test(r[e]);) e++;
			t.push(r.slice(n, e)), n = e;
			continue;
		}
		let i = n + 1;
		if (e === "[") {
			for (; i < r.length && r[i] !== "]";) i++;
			i++;
		} else if (e === ":") {
			for (r[i] === ":" && i++; i < r.length && /[\w-]/.test(r[i]);) i++;
			if (r[i] === "(") {
				let e = 0;
				for (; i < r.length; i++) if (r[i] === "(") e++;
				else if (r[i] === ")" && --e === 0) {
					i++;
					break;
				}
			}
		} else for (; i < r.length;) {
			let e = r[i];
			if (e === "\\") i += 2;
			else {
				if (/[\s>+~[.:#]/.test(e)) break;
				i++;
			}
		}
		t.push(r.slice(n, i)), n = i;
	}
	return t;
}
var no = (e) => /^[\s>+~]+$/.test(e);
function ro(e) {
	let t = [], n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		a === "(" || a === "[" ? n++ : a === ")" || a === "]" ? n-- : a === "," && n === 0 && (t.push(e.slice(r, i).trim()), r = i + 1);
	}
	return t.push(e.slice(r).trim()), t.filter(Boolean);
}
function io(e) {
	if (e.startsWith("[")) return eo.test(e) ? "" : e;
	let t = /^:(?!:)([\w-]+)(?:\((.*)\))?$/s.exec(e);
	if (!t) return e;
	let [, n, r] = t;
	return r === void 0 ? $a.has(n) ? "" : e : n === "has" ? "" : n === "not" ? ao(r) === r ? e : "" : n === "is" || n === "where" ? `:${n}(${ro(r).map(ao).join(", ")})` : e;
}
function ao(e) {
	let t = [], n = [], r = () => {
		t.push(n.join("") || "*"), n = [];
	};
	for (let i of to(e.trim())) no(i) ? (r(), t.push(/\S/.test(i) ? ` ${i.trim()} ` : " ")) : n.push(i.startsWith("::") ? i : io(i));
	return r(), t.join("");
}
var oo = /:(?:hover|active|focus|focus-visible|focus-within)(?![\w-])/;
function so(e) {
	return oo.test(e);
}
function co(e) {
	return ao(e) !== e.trim();
}
function lo(e) {
	let t = to(fo(e.trim())), n = t.length;
	for (; n > 0 && !no(t[n - 1]);) n--;
	let r = t.slice(0, n).join(""), i = t.slice(n).filter((e) => !e.startsWith("::") && io(e) !== e), a = r && co(r.replace(/[\s>+~]+$/, "")) ? r : "";
	if (!a) {
		let e = i.map((e) => /^:(?:is|where)\((.+?)(\s*[\s>+~]\s*)\*\)$/s.exec(e)).find((e) => e && ro(e[1]).length === 1);
		e && (a = `${e[1]}${/\S/.test(e[2]) ? ` ${e[2].trim()} ` : " "}`, i = i.filter((t) => t !== e[0]));
	}
	return !a && !i.length ? null : `${a}&${i.join("")}`;
}
function uo(e) {
	let t = to(fo(e.trim())), n = t.length;
	for (; n > 0 && !no(t[n - 1]);) n--;
	return t.slice(n).filter((e) => !e.startsWith("::") && io(e) === e).join("") || "*";
}
function fo(e) {
	let t = /^:(?:is|where)\((.*)\)$/s.exec(e);
	if (!t || to(e).length !== 1) return e;
	let n = ro(t[1]);
	return n.length === 1 && to(n[0]).some(no) ? fo(n[0]) : e;
}
function po(e) {
	let t = to(e.trim()), n = t.length;
	for (; n > 0 && !no(t[n - 1]);) n--;
	let r = t.slice(n).flatMap((e) => e.startsWith(":is(") || e.startsWith(":where(") ? to(e.slice(e.indexOf("(") + 1, -1)) : [e]).filter((e) => e.startsWith(".")).map((e) => e.slice(1).replace(/\\(.)/g, "$1"));
	for (let e of r) {
		let t = 0, n = -1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			i === "[" ? t++ : i === "]" ? t-- : i === ":" && t === 0 && (n = r);
		}
		if (n > 0) return e.slice(0, n);
	}
	return null;
}
// src/css/properties.ts
var mo = /* @__PURE__ */ "px.%.em.rem.ch.lh.vw.vh.svw.svh.lvw.lvh.dvw.dvh.vmin.vmax.rlh.ex.cqw.cqh.cqi.cqb.cqmin.cqmax.cm.mm.in.pt.pc".split("."), ho = [
	"inherit",
	"initial",
	"unset",
	"revert",
	"revert-layer"
], go = [
	"auto",
	"fit-content",
	"min-content",
	"max-content",
	"stretch"
], _o = [
	"block",
	"inline-block",
	"inline",
	"flex",
	"inline-flex",
	"grid",
	"inline-grid",
	"contents",
	"none"
], vo = [
	"start",
	"end",
	"center",
	"space-between",
	"space-around",
	"space-evenly"
], yo = [
	"start",
	"center",
	"end",
	"stretch",
	"baseline"
], bo = [
	"start",
	"center",
	"end",
	"stretch"
], xo = [...vo, "stretch"], So = ["auto", ...yo], Co = ["auto", ...bo], wo = [
	"row",
	"row-reverse",
	"column",
	"column-reverse"
], To = [
	"nowrap",
	"wrap",
	"wrap-reverse"
], Eo = [
	"static",
	"relative",
	"absolute",
	"fixed",
	"sticky"
], Do = [
	"normal",
	"italic",
	"oblique"
], Oo = [
	"100",
	"200",
	"300",
	"400",
	"500",
	"600",
	"700",
	"800",
	"900"
], ko = [
	"left",
	"center",
	"right",
	"justify"
], Ao = [
	"add",
	"subtract",
	"intersect",
	"exclude"
], jo = [
	"visible",
	"hidden",
	"collapse"
], Mo = [
	"visible",
	"hidden",
	"clip",
	"scroll",
	"auto"
], No = [
	"cover",
	"fill",
	"contain",
	"scale-down",
	"none"
], Po = [
	"top left",
	"top",
	"top right",
	"left",
	"center",
	"right",
	"bottom left",
	"bottom",
	"bottom right"
], Fo = [
	"auto",
	"cover",
	"contain"
], Io = [
	"repeat",
	"no-repeat",
	"repeat-x",
	"repeat-y",
	"space",
	"round"
], Lo = [
	"border-box",
	"padding-box",
	"content-box",
	"text"
], Ro = ["auto", "isolate"], zo = [
	"disc",
	"circle",
	"square",
	"decimal",
	"lower-alpha",
	"upper-alpha",
	"lower-roman",
	"upper-roman",
	"none"
], Bo = ["outside", "inside"], Vo = [
	"left",
	"right",
	"inline-start",
	"inline-end",
	"none"
], Ho = ["border-box", "content-box"], Uo = [
	"auto",
	"contain",
	"none"
], Wo = [
	"normal",
	"tabular-nums",
	"proportional-nums",
	"lining-nums",
	"oldstyle-nums",
	"slashed-zero",
	"ordinal",
	"diagonal-fractions",
	"stacked-fractions"
], Go = ["clip", "ellipsis"], Ko = [
	"underline",
	"overline",
	"line-through",
	"none"
], qo = [
	"baseline",
	"top",
	"middle",
	"bottom",
	"text-top",
	"text-bottom",
	"sub",
	"super"
], Jo = [
	"uppercase",
	"lowercase",
	"capitalize",
	"none"
], Yo = [
	"solid",
	"double",
	"dotted",
	"dashed",
	"wavy"
], Xo = [
	"solid",
	"dashed",
	"dotted",
	"double",
	"hidden",
	"none"
], Zo = [
	"solid",
	"dashed",
	"dotted",
	"double",
	"none"
], Qo = [
	"wrap",
	"nowrap",
	"balance",
	"pretty"
], $o = [
	"normal",
	"nowrap",
	"pre",
	"pre-line",
	"pre-wrap",
	"break-spaces"
], es = [
	"normal",
	"multiply",
	"screen",
	"overlay",
	"darken",
	"lighten",
	"color-dodge",
	"color-burn",
	"hard-light",
	"soft-light",
	"difference",
	"exclusion",
	"hue",
	"saturation",
	"color",
	"luminosity"
], ts = [
	...es,
	"plus-darker",
	"plus-lighter"
], ns = /* @__PURE__ */ "auto.default.pointer.text.move.grab.grabbing.not-allowed.wait.progress.help.crosshair.zoom-in.zoom-out.copy.alias.context-menu.cell.vertical-text.no-drop.all-scroll.col-resize.row-resize.n-resize.e-resize.s-resize.w-resize.ne-resize.nw-resize.se-resize.sw-resize.ew-resize.ns-resize.nesw-resize.nwse-resize.none".split("."), rs = ["auto", "none"], is = [
	"auto",
	"text",
	"all",
	"none"
], as = ["auto", "none"], os = [
	"auto",
	"scroll-position",
	"contents",
	"transform"
], ss = {
	display: {
		initial: "inline",
		keywords: [..._o],
		negative: !1
	},
	"grid-template-columns": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	"grid-template-rows": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	gap: {
		initial: "normal",
		keywords: ["normal"],
		negative: !1
	},
	"row-gap": {
		initial: "normal",
		keywords: ["normal"],
		negative: !1
	},
	"column-gap": {
		initial: "normal",
		keywords: ["normal"],
		negative: !1
	},
	"justify-content": {
		initial: "normal",
		keywords: ["normal", ...vo],
		negative: !1
	},
	"align-items": {
		initial: "normal",
		keywords: ["normal", ...yo],
		negative: !1
	},
	"justify-items": {
		initial: "legacy",
		keywords: [
			"normal",
			"legacy",
			...bo
		],
		negative: !1
	},
	"align-content": {
		initial: "normal",
		keywords: ["normal", ...xo],
		negative: !1
	},
	"align-self": {
		initial: "auto",
		keywords: ["normal", ...So],
		negative: !1
	},
	"justify-self": {
		initial: "auto",
		keywords: ["normal", ...Co],
		negative: !1
	},
	"flex-direction": {
		initial: "row",
		keywords: [...wo],
		negative: !1
	},
	"flex-wrap": {
		initial: "nowrap",
		keywords: [...To],
		negative: !1
	},
	order: {
		initial: "0",
		keywords: [],
		negative: !0,
		kind: "integer"
	},
	"flex-grow": {
		initial: "0",
		keywords: [],
		negative: !1,
		kind: "number"
	},
	"flex-shrink": {
		initial: "1",
		keywords: [],
		negative: !1,
		kind: "number"
	},
	"flex-basis": {
		initial: "auto",
		keywords: ["content", ...go],
		negative: !1
	},
	"grid-column": {
		initial: "auto",
		keywords: ["auto"],
		negative: !1,
		kind: "grid-span"
	},
	"grid-column-start": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0,
		kind: "grid-line"
	},
	"grid-column-end": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0,
		kind: "grid-line"
	},
	"grid-row": {
		initial: "auto",
		keywords: ["auto"],
		negative: !1,
		kind: "grid-span"
	},
	"grid-row-start": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0,
		kind: "grid-line"
	},
	"grid-row-end": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0,
		kind: "grid-line"
	},
	width: {
		initial: "auto",
		keywords: go,
		negative: !1
	},
	"min-width": {
		initial: "auto",
		keywords: go,
		negative: !1
	},
	"max-width": {
		initial: "none",
		keywords: ["none", ...go.filter((e) => e !== "auto")],
		negative: !1
	},
	height: {
		initial: "auto",
		keywords: go,
		negative: !1
	},
	"min-height": {
		initial: "auto",
		keywords: go,
		negative: !1
	},
	"max-height": {
		initial: "none",
		keywords: ["none", ...go.filter((e) => e !== "auto")],
		negative: !1
	},
	"aspect-ratio": {
		initial: "auto",
		keywords: ["auto"],
		negative: !1,
		kind: "ratio"
	},
	"object-fit": {
		initial: "fill",
		keywords: [...No],
		negative: !1
	},
	"object-position": {
		initial: "50% 50%",
		keywords: [
			"top",
			"right",
			"bottom",
			"left",
			"center"
		],
		negative: !0,
		kind: "position"
	},
	overflow: {
		initial: "visible",
		keywords: [...Mo],
		negative: !1
	},
	isolation: {
		initial: "auto",
		keywords: [...Ro],
		negative: !1
	},
	...cs((e) => `padding-${e}`, {
		initial: "0",
		keywords: [],
		negative: !1
	}),
	...cs((e) => `margin-${e}`, {
		initial: "0",
		keywords: ["auto"],
		negative: !0
	}),
	position: {
		initial: "static",
		keywords: [...Eo],
		negative: !1
	},
	"z-index": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0,
		kind: "integer"
	},
	visibility: {
		initial: "visible",
		keywords: [...jo],
		negative: !1
	},
	"mask-image": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	"background-image": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	"background-size": {
		initial: "auto",
		keywords: [...Fo],
		negative: !1,
		kind: "pair"
	},
	"background-position": {
		initial: "0% 0%",
		keywords: [
			"top",
			"right",
			"bottom",
			"left",
			"center"
		],
		negative: !0,
		kind: "position"
	},
	"background-repeat": {
		initial: "repeat",
		keywords: [...Io],
		negative: !1
	},
	"background-clip": {
		initial: "border-box",
		keywords: [...Lo],
		negative: !1
	},
	"box-shadow": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	filter: {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	rotate: {
		initial: "none",
		keywords: ["none"],
		negative: !0
	},
	translate: {
		initial: "none",
		keywords: ["none"],
		negative: !0
	},
	scale: {
		initial: "none",
		keywords: ["none"],
		negative: !0,
		kind: "scale"
	},
	perspective: {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	"perspective-origin": {
		initial: "50% 50%",
		keywords: [
			"top",
			"right",
			"bottom",
			"left",
			"center"
		],
		negative: !0,
		kind: "position"
	},
	"transform-origin": {
		initial: "50% 50% 0",
		keywords: [
			"top",
			"right",
			"bottom",
			"left",
			"center"
		],
		negative: !0,
		kind: "position"
	},
	"transform-style": {
		initial: "flat",
		keywords: ["flat", "preserve-3d"],
		negative: !1
	},
	"backface-visibility": {
		initial: "visible",
		keywords: ["visible", "hidden"],
		negative: !1
	},
	transition: {
		initial: "all 0s ease 0s",
		keywords: ["none"],
		negative: !1
	},
	"transition-property": {
		initial: "all",
		keywords: ["all", "none"],
		negative: !1
	},
	"transition-duration": {
		initial: "0s",
		keywords: [],
		negative: !1
	},
	"transition-timing-function": {
		initial: "ease",
		keywords: [
			"linear",
			"ease",
			"ease-in",
			"ease-out",
			"ease-in-out",
			"step-start",
			"step-end"
		],
		negative: !1
	},
	"transition-delay": {
		initial: "0s",
		keywords: [],
		negative: !0
	},
	"backdrop-filter": {
		initial: "none",
		keywords: ["none"],
		negative: !1
	},
	"mask-composite": {
		initial: "add",
		keywords: [...Ao],
		negative: !1
	},
	"border-radius": {
		initial: "0",
		keywords: [],
		negative: !1,
		named: { full: "calc(infinity * 1px)" }
	},
	"border-top-left-radius": {
		initial: "0",
		keywords: [],
		negative: !1,
		named: { full: "calc(infinity * 1px)" }
	},
	"border-top-right-radius": {
		initial: "0",
		keywords: [],
		negative: !1,
		named: { full: "calc(infinity * 1px)" }
	},
	"border-bottom-right-radius": {
		initial: "0",
		keywords: [],
		negative: !1,
		named: { full: "calc(infinity * 1px)" }
	},
	"border-bottom-left-radius": {
		initial: "0",
		keywords: [],
		negative: !1,
		named: { full: "calc(infinity * 1px)" }
	},
	opacity: {
		initial: "1",
		keywords: [],
		negative: !1,
		kind: "percent"
	},
	"font-family": {
		initial: "",
		keywords: [],
		negative: !1,
		kind: "font-family"
	},
	"font-size": {
		initial: "medium",
		keywords: [
			"xx-small",
			"x-small",
			"small",
			"medium",
			"large",
			"x-large",
			"xx-large",
			"xxx-large",
			"smaller",
			"larger"
		],
		negative: !1
	},
	"font-style": {
		initial: "normal",
		keywords: [...Do],
		negative: !1
	},
	"font-weight": {
		initial: "normal",
		keywords: [
			"normal",
			"bold",
			"bolder",
			"lighter"
		],
		negative: !1,
		kind: "number"
	},
	"line-height": {
		initial: "normal",
		keywords: ["normal"],
		negative: !1,
		kind: "line-height"
	},
	"letter-spacing": {
		initial: "normal",
		keywords: ["normal"],
		negative: !0,
		step: {
			px: .1,
			em: .01,
			rem: .01
		}
	},
	"text-align": {
		initial: "start",
		keywords: [
			"start",
			"end",
			...ko
		],
		negative: !1
	},
	color: {
		initial: "canvastext",
		keywords: ["currentcolor", "transparent"],
		negative: !1
	},
	"background-color": {
		initial: "transparent",
		keywords: ["currentcolor", "transparent"],
		negative: !1
	},
	float: {
		initial: "none",
		keywords: [...Vo],
		negative: !1
	},
	content: {
		initial: "normal",
		keywords: ["none", "normal"],
		negative: !1,
		kind: "content"
	},
	"list-style-type": {
		initial: "disc",
		keywords: [...zo],
		negative: !1,
		kind: "marker"
	},
	"list-style-position": {
		initial: "outside",
		keywords: [...Bo],
		negative: !1
	},
	"box-sizing": {
		initial: "content-box",
		keywords: [...Ho],
		negative: !1
	},
	"overscroll-behavior": {
		initial: "auto",
		keywords: [...Uo],
		negative: !1
	},
	"font-variant-numeric": {
		initial: "normal",
		keywords: [...Wo],
		negative: !1
	},
	"-webkit-line-clamp": {
		initial: "none",
		keywords: ["none"],
		negative: !1,
		kind: "integer"
	},
	"-webkit-box-orient": {
		initial: "horizontal",
		keywords: ["horizontal", "vertical"],
		negative: !1
	},
	"text-overflow": {
		initial: "clip",
		keywords: [...Go],
		negative: !1
	},
	"text-decoration-line": {
		initial: "none",
		keywords: [...Ko],
		negative: !1
	},
	"text-decoration-color": {
		initial: "currentcolor",
		keywords: ["currentcolor", "transparent"],
		negative: !1
	},
	"text-decoration-style": {
		initial: "solid",
		keywords: [...Yo],
		negative: !1
	},
	"text-decoration-thickness": {
		initial: "auto",
		keywords: ["auto", "from-font"],
		negative: !1
	},
	"border-color": {
		initial: "currentcolor",
		keywords: ["currentcolor", "transparent"],
		negative: !1
	},
	"border-style": {
		initial: "none",
		keywords: [...Xo],
		negative: !1
	},
	"border-width": {
		initial: "medium",
		keywords: [
			"thin",
			"medium",
			"thick"
		],
		negative: !1
	},
	"outline-color": {
		initial: "currentcolor",
		keywords: ["currentcolor", "transparent"],
		negative: !1
	},
	"outline-style": {
		initial: "none",
		keywords: [...Zo],
		negative: !1
	},
	"outline-width": {
		initial: "medium",
		keywords: [
			"thin",
			"medium",
			"thick"
		],
		negative: !1
	},
	"outline-offset": {
		initial: "0",
		keywords: [],
		negative: !0
	},
	"vertical-align": {
		initial: "baseline",
		keywords: [...qo],
		negative: !0
	},
	"text-transform": {
		initial: "none",
		keywords: [...Jo],
		negative: !1
	},
	"text-underline-offset": {
		initial: "auto",
		keywords: ["auto"],
		negative: !0
	},
	"text-wrap": {
		initial: "wrap",
		keywords: [...Qo],
		negative: !1
	},
	"text-indent": {
		initial: "0",
		keywords: [],
		negative: !0
	},
	"white-space": {
		initial: "normal",
		keywords: [...$o],
		negative: !1
	},
	"mix-blend-mode": {
		initial: "normal",
		keywords: [...ts],
		negative: !1
	},
	"background-blend-mode": {
		initial: "normal",
		keywords: [...es],
		negative: !1
	},
	cursor: {
		initial: "auto",
		keywords: [...ns],
		negative: !1
	},
	"pointer-events": {
		initial: "auto",
		keywords: [...rs],
		negative: !1
	},
	"user-select": {
		initial: "auto",
		keywords: [...is],
		negative: !1
	},
	appearance: {
		initial: "none",
		keywords: [...as],
		negative: !1
	},
	"will-change": {
		initial: "auto",
		keywords: [...os],
		negative: !1,
		kind: "idents"
	},
	fill: {
		initial: "black",
		keywords: [
			"none",
			"currentcolor",
			"transparent"
		],
		negative: !1
	},
	stroke: {
		initial: "none",
		keywords: [
			"none",
			"currentcolor",
			"transparent"
		],
		negative: !1
	},
	"stroke-width": {
		initial: "1px",
		keywords: [],
		negative: !1
	},
	...cs((e) => e, {
		initial: "auto",
		keywords: ["auto"],
		negative: !0
	})
};
function cs(e, t) {
	return Object.fromEntries([
		"top",
		"right",
		"bottom",
		"left"
	].map((n) => [e(n), t]));
}
function ls(e) {
	return ss[e] ?? {
		initial: "",
		keywords: [],
		negative: !0
	};
}
// src/css/longhands.ts
var us = /* @__PURE__ */ new Map();
function ds(e) {
	let t = us.get(e);
	if (!t) {
		let n = document.createElement("div").style;
		n.setProperty(e, "initial"), t = Array.from({ length: n.length }, (e, t) => n.item(t)), t.length <= 1 && (t = [e]), us.set(e, t);
	}
	return t;
}
// src/edits/states.ts
var fs = RegExp(`^\\s*(${[...e].sort((e, t) => t.length - e.length).join("|")}):`, "i");
function ps(e, t) {
	let n = null, r = e;
	for (let e = fs.exec(r); e; e = fs.exec(r)) n = ms(n ?? t, e[1].toLowerCase()), r = r.slice(e[0].length);
	return {
		states: n,
		rest: r
	};
}
function ms(e, i) {
	let a = (e) => t(e) ? "scheme" : n(e) ? "pseudo" : e;
	return r([...e.filter((e) => a(e) !== a(i)), i]);
}
function hs(e, t) {
	let n = e ?? [], r = t ?? [];
	return n.length === r.length && n.every((e) => r.includes(e));
}
function gs(e) {
	let r = e ?? [], i = r.filter((e) => !t(e) && !n(e)).map((e) => `:${e}`), a = r.filter(n).map((e) => `::${e}`);
	return [...i, ...a].join("");
}
// src/dom/excluded.ts
var _s = "data-pilot-skip", vs = /* @__PURE__ */ new Map(), ys = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), xs = 1, Ss = (e) => {
	let t = bs.get(e);
	return t || bs.set(e, t = `r${xs++}`), t;
}, Cs = (e) => `:where(:not([${_s}~="${e}"]))`, ws = /:where\(:not\(\[data-pilot-skip~="[^"]*"\]\)\)|:not\(\[data-pilot-skip~="[^"]*"\]\)/g;
function Ts(e) {
	return e.includes("data-pilot-skip") ? e.replace(ws, "") : e;
}
function Es(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = ks(t);
		if (!e) {
			n.push(t);
			continue;
		}
		let i = `${Ss(e)}|${t.id}`, a = r.get(i) ?? {
			rule: e,
			element: t.element,
			id: t.id,
			properties: /* @__PURE__ */ new Set()
		};
		a.properties.add(t.property), r.set(i, a);
	}
	let i = !1;
	for (let [e, n] of vs) {
		let a = r.get(e), o = a && a.element === n.element && Bs([...a.properties], n.properties) && Vs(n.rule) && Vs(n.copy);
		o && !t || o && t && As(n) || (Ns(n), vs.delete(e), i = !0);
	}
	for (let [t, a] of r) {
		if (vs.has(t)) continue;
		let r = Ms(a.rule, a.element, a.id, [...a.properties]);
		if (r) vs.set(t, r), i = !0;
		else for (let t of e) ks(t) === a.rule && t.element === a.element && n.push(t);
	}
	return {
		left: n,
		changed: i
	};
}
function Ds(e, t) {
	let n = js(e);
	if (!n || !bs.get(n)) return null;
	for (let r of vs.values()) if (r.rule === n && r.element === t) return Ls(n, r.copy, e);
	return null;
}
function Os(e, t) {
	let n = js(e);
	return n ? [...vs.values()].filter((e) => e.rule === n && e.element === t).flatMap((e) => e.properties) : [];
}
function ks(e) {
	let t = e.condition ? lu(e.element, e.property, {
		words: "",
		...e.condition
	}, e.states ?? [], e.widths) : e.widths ? Kl(e.element, e.property, e.widths, e.states) : Wl(e.element, e.property, e.states);
	if (!t?.rule || t.source === "inline") return null;
	let n = js(t.rule);
	return n && !Ts(n.selectorText).includes("::") ? n : null;
}
function As(e) {
	return Vs(e.rule) && e.element.isConnected;
}
function js(e) {
	let t = e.parentRule;
	for (; t && t.selectorText === void 0;) t = t.parentRule;
	return t ?? null;
}
function Ms(e, t, n, r) {
	let i = Ss(e), a = ys.get(e) ?? e.selectorText, o = Rs(e);
	if (!o) return null;
	let s = Ps(o, e, a, n, r);
	if (!s) return null;
	ys.has(e) || ys.set(e, a);
	let c = H(a, ",").map((e) => `${e}${Cs(i)}`).join(", ");
	if (e.selectorText !== c) {
		try {
			e.selectorText = c;
		} catch {}
		if (!e.selectorText.includes(i)) return Hs(s), null;
	}
	let l = new Set((t.getAttribute("data-pilot-skip") ?? "").split(/\s+/).filter(Boolean));
	return l.add(i), t.setAttribute(_s, [...l].join(" ")), {
		rule: e,
		token: i,
		element: t,
		id: n,
		properties: r,
		copy: s
	};
}
function Ns(e) {
	Hs(e.copy);
	let { element: t, token: n, rule: r } = e, i = (t.getAttribute("data-pilot-skip") ?? "").split(/\s+/).filter((e) => e && e !== n);
	i.length ? t.setAttribute(_s, i.join(" ")) : t.removeAttribute(_s);
	let a = [...vs.values()].some((t) => t !== e && t.rule === r), o = ys.get(r);
	if (!a && o !== void 0) {
		try {
			Vs(r) && (r.selectorText = o);
		} catch {}
		ys.delete(r);
	}
}
function Ps(e, t, n, r, i) {
	let a = t.cssText, o = a.indexOf("{");
	if (o < 0) return null;
	let s = `:is(${n}):where([data-pilot-edit="${r}"]) ${a.slice(o)}`, c = null;
	try {
		let n = e.insertRule(s, zs(e, t) + 1);
		c = e.cssRules[n] ?? null;
	} catch {
		return null;
	}
	if (!c?.style) return null;
	Fs(c);
	for (let e of Is(c)) for (let t of i) e.removeProperty(t);
	return c;
}
function Fs(e) {
	let t = e.cssRules;
	if (t) for (let n = t.length - 1; n >= 0; n--) {
		let r = t[n];
		r.selectorText?.includes("data-pilot-edit") ? e.deleteRule?.(n) : Fs(r);
	}
}
function Is(e) {
	let t = [];
	e.style && t.push(e.style);
	for (let n of Array.from(e.cssRules ?? [])) {
		let e = n;
		e.selectorText === void 0 && t.push(...Is(e));
	}
	return t;
}
function Ls(e, t, n) {
	if (n === e.style) return t.style;
	let r = [], i = n.parentRule;
	for (; i && i !== e;) {
		let e = i.parentRule;
		if (!e) return null;
		let t = Array.from(e.cssRules).filter((e) => !e.selectorText?.includes("data-pilot-edit"));
		r.unshift(t.indexOf(i)), i = e;
	}
	let a = t;
	for (let e of r) {
		let t = Array.from(a.cssRules ?? [])[e];
		if (!t) return null;
		a = t;
	}
	return a.style ?? null;
}
var Rs = (e) => e.parentRule ?? e.parentStyleSheet, zs = (e, t) => Array.from(e.cssRules).indexOf(t), Bs = (e, t) => e.length === t.length && e.every((e) => t.includes(e));
function Vs(e) {
	let t = e.parentStyleSheet;
	if (!t) return !1;
	let n = t.ownerNode;
	if (n && (!n.isConnected || n.sheet !== t)) return !1;
	let r = Rs(e);
	return !!r && zs(r, e) >= 0;
}
function Hs(e) {
	let t = Rs(e);
	if (!t) return;
	let n = zs(t, e);
	if (!(n < 0)) try {
		t.deleteRule(n);
	} catch {}
}
// src/dom/forced.ts
var Us = /* @__PURE__ */ new Map(), Ws = /* @__PURE__ */ new WeakMap(), Gs = 1, Ks = (e) => {
	let t = Ws.get(e);
	return t === void 0 && Ws.set(e, t = Gs++), t;
};
function qs() {
	return [...new Set([...Us.values()].map((e) => e.element))];
}
function Js(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.element.isConnected) continue;
		let e = V({
			words: "",
			...t.condition
		});
		for (let r of su(t.element)) if (V(r.condition) === e) for (let e of r.rules) {
			let i = Xs(e, t, r.states);
			i && n.set(`${t.id}|${Ks(e.style)}`, {
				element: t.element,
				rule: e,
				states: r.states,
				text: i
			});
		}
	}
	let r = !1;
	for (let [e, t] of Us) {
		let i = n.get(e);
		i && i.element === t.element && i.text === t.text && ac(t.rule) && ac(ic(t.original) ?? t.rule) || (oc(t.rule), Us.delete(e), r = !0);
	}
	for (let [e, t] of n) {
		if (Us.has(e)) continue;
		let n = ic(t.rule.style), i = n && nc(n);
		if (!n || !i) continue;
		let a = sc(i, t.text, rc(i, n) + 1);
		a && (Us.set(e, {
			element: t.element,
			original: t.rule.style,
			...a,
			text: t.text
		}), r = !0);
	}
	return r;
}
function Ys(e, t) {
	for (let n of Us.values()) if (n.original === e && n.element === t && ac(n.rule)) return n.style;
	return null;
}
function Xs(e, t, n) {
	let r = document.createElement("div").style;
	r.cssText = e.style.cssText;
	for (let n of Os(e.style, t.element)) r.removeProperty(n);
	let i = r.cssText.trim();
	if (!i) return null;
	let a = `${Zs(e.selector, t.id, n)} { ${i} }`, o = new Set(tc(t.condition.media ?? ""));
	for (let n of ec(e.style)) if (!(n.kind === "container" && t.condition.container)) {
		if (n.kind === "media") {
			let e = tc(n.condition).filter((e) => !o.has(e));
			if (!e.length) continue;
			a = `@media ${e.join(" and ")} { ${a} }`;
		} else a = `${n.text} { ${a} }`;
	}
	return a;
}
function Zs(e, t, n) {
	let r = `:where([data-pilot-edit="${t}"])`, i = Wr(Ur(n)), a = `${i.media ? "" : i.selector}${gs(n)}`;
	return `${r}${Qs(e, `${r}${a}`)}${a}`;
}
function Qs(e, t) {
	let [n, r, i] = ku(e), [a, o, s] = ku(t);
	return [
		...Array(Math.max(0, n - a)).fill(":not(#pilot-never)"),
		...Array(Math.max(0, r - o)).fill(":not(.pilot-never)"),
		...Array(Math.max(0, i - s)).fill(":not(pilot-never)")
	].join("");
}
function $s(e, t) {
	for (let n of Us.values()) if (n.element === t && ic(n.original) === e && ac(n.rule)) return n.rule;
	return null;
}
function ec(e) {
	let t = [], n = e.parentRule;
	for (; n && n.constructor.name !== "CSSLayerBlockRule";) {
		if (n.selectorText === void 0 && n.constructor.name !== "CSSNestedDeclarations") {
			let e = n.cssText.slice(0, n.cssText.indexOf("{")).trim(), r = e.startsWith("@media") ? "media" : e.startsWith("@container") ? "container" : "other", i = r === "media" ? n.media?.mediaText ?? e.replace(/^@media\s*/, "") : e;
			t.push({
				kind: r,
				condition: i,
				text: e
			});
		}
		n = n.parentRule;
	}
	return t;
}
function tc(e) {
	return e.split(/\s+and\s+(?![^(]*\))/i).map((e) => e.trim()).filter(Boolean);
}
var nc = (e) => e.parentRule ?? e.parentStyleSheet, rc = (e, t) => Array.from(e.cssRules).indexOf(t);
function ic(e) {
	let t = e.parentRule;
	for (; t?.parentRule && t.parentRule.constructor.name !== "CSSLayerBlockRule";) t = t.parentRule;
	return t ?? null;
}
function ac(e) {
	let t = e.parentStyleSheet;
	if (!t) return !1;
	let n = t.ownerNode;
	if (n && (!n.isConnected || n.sheet !== t)) return !1;
	let r = nc(e);
	return !!r && rc(r, e) >= 0;
}
function oc(e) {
	let t = nc(e);
	if (!t) return;
	let n = rc(t, e);
	if (!(n < 0)) try {
		t.deleteRule(n);
	} catch {}
}
function sc(e, t, n) {
	try {
		let r = e.insertRule(t, n), i = e.cssRules[r], a = i;
		for (; i && !i.style && i.cssRules?.length;) i = i.cssRules[0];
		return a && i?.style ? {
			rule: a,
			style: i.style
		} : null;
	} catch {
		return null;
	}
}
// src/dom/anchored.ts
var cc = /* @__PURE__ */ new Map(), lc = (e) => `${e.id}|${e.property}|${e.widths?.min ?? ""}-${e.widths?.max ?? ""}|${e.states?.join(",") ?? ""}|${e.condition ? V({
	words: "",
	...e.condition
}) : ""}|${e.forced ? "forced" : ""}`;
function uc() {
	return [...new Set([...cc.values()].map((e) => e.element))];
}
function dc(e, t) {
	let n = new Set(e.map(lc));
	for (let [e, t] of cc) n.has(e) || (Ic(t.rule), cc.delete(e));
	let r = [], i = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = lc(n), a = cc.get(e), o = !a || t || !Fc(a.rule), s = o ? vc(n) : null;
		if (a && Fc(a.rule) && a.element === n.element && (!o || s && fc(s, n) === a.by)) {
			let e = s ? s.important : a.important;
			(a.text !== n.text || a.important !== e) && (a.style.cssText = wc(n.text, e), a.text = n.text, a.important = e), i.set(a.by, a.rule);
			continue;
		}
		if (a && (Ic(a.rule), cc.delete(e)), !s) {
			r.push(n);
			continue;
		}
		let c = fc(s, n), l = Lc(s, n, i.get(c));
		l ? (i.set(c, l.rule), cc.set(e, {
			element: n.element,
			text: n.text,
			important: s.important,
			by: c,
			...l
		})) : r.push(n);
	}
	return r;
}
var fc = (e, t) => e.kind === "beside" ? hc(e.declared.rule, t) : e.kind === "before" ? mc(e.unit) : e.unit, pc = /* @__PURE__ */ new WeakMap(), mc = (e) => {
	let t = pc.get(e);
	return t || pc.set(e, t = {}), t;
}, hc = (e, t) => (t.forced ? Ys(e, t.element) : null) ?? Ds(e, t.element) ?? e, gc = (e, t) => e.min === t.min && e.max === t.max, _c = (e, t) => (e.min ?? 0) <= (t.max ?? Infinity) && (t.min ?? 0) <= (e.max ?? Infinity);
function vc(e) {
	if (e.condition) return Tc(e) ?? jc(e) ?? yc(e.element, !1);
	let { element: t, property: n, states: r } = e, i = e.widths ?? {}, a = ql(t, n, r).flatMap((e) => {
		let t = e.media ? qa(e.media) : {};
		return t ? [{
			placed: e,
			range: t
		}] : [];
	}), o = a.filter((e) => !Tl(e.placed.declared, n)), s = o.filter((e) => gc(e.range, i)).reduce((e, t) => !e || Ql({
		important: t.placed.declared.important,
		rule: t.placed.match
	}, {
		important: e.placed.declared.important,
		rule: e.placed.match
	}) ? t : e, void 0), c = (r?.length ? [...a, ...ql(t, n).flatMap((e) => e.media ? [] : [{
		placed: e,
		range: {}
	}])] : a).some((e) => e.placed.declared.important && _c(e.range, i));
	if (s) return {
		kind: "beside",
		declared: s.placed.declared,
		...s.placed.media ? { media: s.placed.media } : {},
		important: c
	};
	let l = Ur(r) ? Dc(t, Oc(r ?? [], null), i, c) : null;
	if (l) return l;
	let u = Wl(t, n), d = u && !Tl(u, n) ? u : null, f = d?.rule && d.source !== "inline" ? d.source.selector : o[0] ? xu(o[0].placed.declared.source.selector).stripped : null, p = f && !xc(f) ? bc(t)?.selector ?? f : f;
	if (!p) return yc(t, c);
	let m = o.filter((e) => e.range.min === void 0 && e.range.max === void 0).at(-1), h = m;
	i.min !== void 0 && i.max === void 0 ? h = o.filter((e) => e.range.max === void 0 && e.range.min !== void 0 && e.range.min <= i.min).at(-1) ?? m : i.max !== void 0 && i.min === void 0 ? h = o.filter((e) => e.range.min === void 0 && e.range.max !== void 0 && e.range.max >= i.max).at(-1) ?? m : i.min !== void 0 && i.max !== void 0 && (h = o.filter((e) => (e.range.min !== void 0 || e.range.max !== void 0) && _c(e.range, i)).at(-1) ?? m);
	let g = h?.placed.declared.rule ?? (d?.rule && d.source !== "inline" ? d.rule : null), _ = g && Mc(g);
	return _ ? {
		kind: "after",
		unit: _,
		selector: p,
		important: c
	} : yc(t, c);
}
function yc(e, t) {
	let n = bc(e);
	return n ? {
		...n,
		important: t
	} : null;
}
function bc(e) {
	let t = xc, n = tu(e, void 0, { base: !0 }), r = n.filter((e) => t(e.selector)).reduce((e, t) => !e || Sc(t, e) ? t : e, void 0), i = r && Mc(r.style);
	if (r && i) return {
		kind: "after",
		unit: i,
		selector: xu(r.selector).stripped
	};
	let a = tu(e, {
		states: [],
		mode: "any"
	}, { anyMedia: !0 }).filter((e) => t(e.selector)).map((e) => ({
		rule: e,
		selector: xu(e.selector).stripped
	})), o = su(e).flatMap((e) => e.rules).map((e) => ({
		rule: e,
		selector: uo(xu(e.selector).stripped)
	})).filter((e) => e.selector !== "*"), s = [...a, ...o].reduce((e, t) => !e || Sc(e.rule, t.rule) ? t : e, void 0), c = s && Mc(s.rule.style);
	if (s && c) return {
		kind: "before",
		unit: c,
		selector: s.selector
	};
	let l = n.reduce((e, t) => !e || Sc(t, e) ? t : e, void 0), u = l && Mc(l.style);
	return l && u ? {
		kind: "after",
		unit: u,
		selector: xu(l.selector).stripped
	} : null;
}
function xc(e) {
	return !Dl(e) && /[.#[]/.test(Cc(xu(e).stripped));
}
function Sc(e, t) {
	for (let n = 0; n < Math.max(e.layer.length, t.layer.length); n++) {
		let [r, i] = [e.layer[n] ?? -1, t.layer[n] ?? -1];
		if (r !== i) return r > i;
	}
	return e.order > t.order;
}
function Cc(e) {
	let t = 0, n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i === "(" || i === "[") t++;
		else if (i === ")" || i === "]") t--;
		else if (t === 0 && i === ",") return e.slice(n, r);
		else t === 0 && /[\s>+~]/.test(i) && (n = r + 1);
	}
	return e.slice(n);
}
function wc(e, t) {
	if (!t) return e;
	let n = document.createElement("div").style;
	n.cssText = e;
	for (let e of Array.from(n)) n.setProperty(e, n.getPropertyValue(e), "important");
	return n.cssText.trim();
}
function Tc(e) {
	let t = {
		words: "",
		...e.condition
	}, n = cu(e.element, t, e.states ?? [], e.widths), r = n?.rules[0];
	if (!n || !r) return Ec(e);
	let i = lu(e.element, e.property, t, e.states ?? [], e.widths), a = i?.rule && i.source !== "inline" ? i : {
		value: "",
		important: !1,
		source: { selector: r.selector },
		rule: r.style
	}, o = Zl(a.rule);
	return {
		kind: "beside",
		declared: a,
		...o ? { media: o } : {},
		important: !!i?.important
	};
}
function Ec(e) {
	let t = V({
		words: "",
		...e.condition
	}), n = e.states ?? [], r = e.widths ?? {}, i = su(e.element).filter((e) => V(e.condition) === t && e.states.length === n.length && e.states.every((e) => n.includes(e))).map((e) => ({
		range: e.widths ?? {},
		rules: e.rules
	}));
	if (!i.length) return null;
	let a = bc(e.element)?.selector;
	if (!a) return null;
	let o = (e) => e.flatMap((e) => e.rules).reduce((e, t) => !e || Sc(t, e) ? t : e, void 0), s = i.filter((e) => e.range.min === void 0 && e.range.max === void 0), c = [];
	r.min !== void 0 && r.max === void 0 ? c = i.filter((e) => e.range.max === void 0 && e.range.min !== void 0 && e.range.min <= r.min) : r.max !== void 0 && r.min === void 0 ? c = i.filter((e) => e.range.min === void 0 && e.range.max !== void 0 && e.range.max >= r.max) : r.min !== void 0 && r.max !== void 0 && (c = i.filter((e) => (e.range.min !== void 0 || e.range.max !== void 0) && _c(e.range, r)));
	let l = o(c.length ? c : r.min === void 0 && r.max === void 0 ? [] : s);
	if (r.min !== void 0 || r.max !== void 0) {
		let t = tu(e.element, void 0, { anyMedia: !0 }).filter((e) => {
			let t = Zl(e.style), n = t ? qa(t) : null;
			return !!n && gc(n, r);
		}).reduce((e, t) => !e || Sc(t, e) ? t : e, void 0);
		t && (!l || Sc(t, l)) && (l = t);
	}
	let u = l && Mc(l.style);
	if (u) return {
		kind: "after",
		unit: u,
		selector: a,
		important: !1
	};
	let d = i.flatMap((e) => e.rules).reduce((e, t) => !e || Sc(e, t) ? t : e, void 0), f = d && Mc(d.style);
	return f ? {
		kind: "before",
		unit: f,
		selector: a,
		important: !1
	} : null;
}
function Dc(e, t, n, r) {
	let i = bc(e), a = i && Nc(i.unit);
	if (!i || !a) return null;
	let o = Array.from(a.cssRules).filter((e) => {
		if (!kc(e, t)) return !1;
		let r = e.media ? qa(e.media.mediaText) : null;
		return r && (r.min !== void 0 || r.max !== void 0) ? gc(r, n) : n.min === void 0 && n.max === void 0;
	}).at(-1);
	return o ? {
		kind: "after",
		unit: o,
		selector: i.selector,
		important: r
	} : null;
}
var Oc = (e, t) => ({
	states: [...e].sort().join(","),
	condition: (t ?? "").replace(/\s+/g, " ").trim()
});
function kc(e, t) {
	if (e.selectorText !== void 0) {
		if (e.selectorText.includes("data-pilot-edit")) return !1;
		for (let n of Ac(e.selectorText)) {
			let e = xu(n), r = Oc(e.states, lo(e.stripped));
			if (r.states === t.states && r.condition === t.condition) return !0;
		}
	}
	return Array.from(e.cssRules ?? []).some((e) => kc(e, t));
}
function Ac(e) {
	let t = [], n = 0, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		a === "(" || a === "[" ? n++ : a === ")" || a === "]" ? n-- : a === "," && n === 0 && (t.push(e.slice(r, i)), r = i + 1);
	}
	return t.push(e.slice(r)), t.map((e) => e.trim()).filter(Boolean);
}
function jc(e) {
	let t = e.condition?.selector;
	return t ? Dc(e.element, Oc(e.states ?? [], t), e.widths ?? {}, !1) : null;
}
function Mc(e) {
	let t = e.parentRule;
	for (; t?.parentRule && t.parentRule.constructor.name !== "CSSLayerBlockRule";) t = t.parentRule;
	return t ?? null;
}
var Nc = (e) => e.parentRule ?? e.parentStyleSheet, Pc = (e, t) => Array.from(e.cssRules).indexOf(t);
function Fc(e) {
	let t = e.parentStyleSheet;
	if (!t) return !1;
	let n = t.ownerNode;
	if (n && (!n.isConnected || n.sheet !== t)) return !1;
	let r = Nc(e);
	return !!r && Pc(r, e) >= 0;
}
function Ic(e) {
	let t = Nc(e);
	if (!t) return;
	let n = Pc(t, e);
	if (!(n < 0)) try {
		t.deleteRule(n);
	} catch {}
}
function Lc(e, t, r) {
	let i = {
		...t,
		text: wc(t.text, e.important)
	}, a = `[data-pilot-edit="${i.id}"]`, o = (e) => {
		let t = Wr(Ur(i.states)), n = `:is(${e}):where(${a})`, r = i.forced ? void 0 : i.condition, o = i.forced ? i.condition?.selector : void 0, s = `${r?.selector ? r.selector.replace(/&/g, n) : o ? `${n}${Qs(o.replace(/&/g, n), n)}` : n}${t.selector}${gs(i.states)} { ${i.text} }`, c = r?.container ? `@container ${r.container} { ${s} }` : s, l = r?.media ? Rc(r.media) : "", u = /^[a-z]+$/i.test(l), d = [
			u && l,
			i.widths && Vc(i.widths),
			t.media,
			!u && l
		].filter(Boolean).join(" and ");
		return d ? `@media ${d} { ${c} }` : c;
	}, s = !!i.states?.some(n), c = (e) => s ? zc(e, a, i) : Bc(e, a, i.text);
	if (r) {
		let t = Nc(r);
		return t ? Hc(t, !s && r.selectorText?.startsWith("&") ? `&:where(${a}) { ${i.text} }` : e.kind === "beside" ? c(e) : o(e.selector), Pc(t, r) + 1) : null;
	}
	if (e.kind === "after" || e.kind === "before") {
		let t = e.kind === "after" && i.forced && $s(e.unit, i.element) || e.unit, n = Nc(t);
		return n ? Hc(n, o(e.selector), Pc(n, t) + +(e.kind === "after")) : null;
	}
	let l = hc(e.declared.rule, i), u = l.parentRule;
	if (!u) return null;
	let d = `&:where(${a}) { ${i.text} }`, f = u.selectorText === void 0 ? u.parentRule : u;
	if (!s && f && typeof f.insertRule == "function") {
		let e = Hc(f, d, u === f ? 0 : Pc(f, u) + 1);
		if (e) return e;
	}
	let p = Mc(l), m = p && Nc(p);
	return p && m ? Hc(m, c(e), Pc(m, p) + 1) : null;
}
function Rc(e) {
	let t = e.trim();
	return /^[a-z]+$/i.test(t) || t.startsWith("(") || /^not\s/i.test(t) ? t : `(${t})`;
}
function zc(e, t, n) {
	let r = Wr(Ur(n.states)), i = `:is(${xu(e.declared.source.selector).stripped}):where(${t})${r.selector}${gs(n.states)} { ${n.text} }`;
	return e.media ? `@media ${e.media} { ${i} }` : i;
}
function Bc(e, t, n) {
	let r = `:is(${e.declared.source.selector}):where(${t}) { ${n} }`;
	return e.media ? `@media ${e.media} { ${r} }` : r;
}
function Vc({ min: e, max: t }) {
	return [e !== void 0 && `(min-width: ${e}px)`, t !== void 0 && `(max-width: ${t}px)`].filter(Boolean).join(" and ") || void 0;
}
function Hc(e, t, n) {
	try {
		let r = e.insertRule(t, n), i = e.cssRules[r];
		if (!i) return null;
		let a = i.style ?? i.cssRules?.[0]?.style;
		return a ? {
			rule: i,
			style: a
		} : null;
	} catch {
		return null;
	}
}
// src/dom/preview.ts
var Uc = "data-pilot-preview", Wc = "data-pilot-edit", Gc = "pilot-preview", Kc = /* @__PURE__ */ new WeakMap(), qc = 1, Jc = /* @__PURE__ */ new Set(), Yc = { render(e, t = []) {
	Xc = e, Zc = t, el(e, t, !1);
} }, Xc = [], Zc = [], Qc = (e) => !!(e.condition?.selector || e.condition?.media || e.condition?.container), $c = (e) => !e.removal && e.value !== "revert-layer";
function el(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = [];
	for (let [t, n] of e.entries()) {
		if (!$c(n) || !n.element.isConnected || e.slice(0, t).some((e) => tl(n, e))) continue;
		let r = hl(n.property, n.value);
		r && a.push({
			element: n.element,
			property: n.property,
			text: r,
			id: gl(n.element),
			widths: n.widths,
			states: n.states,
			...n.condition ? { condition: n.condition } : {},
			...n.forced ? { forced: !0 } : {},
			rule: n
		});
	}
	let o = e.filter((e) => e.removal && (!e.condition || Qc(e)) && e.element.isConnected).map((e) => ({
		element: e.element,
		property: e.property,
		id: gl(e.element),
		widths: e.widths,
		states: e.states,
		...e.condition ? { condition: e.condition } : {},
		rule: e
	})), s = Es(o, n), c = new Set(s.left);
	for (let e of o) c.has(e) || i.add(e.element);
	let l = Js(t.filter((e) => e.element.isConnected && (e.condition.selector || e.condition.media || e.condition.container)).map((e) => ({
		...e,
		id: gl(e.element)
	})), n || s.changed);
	for (let e of qs()) i.add(e);
	let u = new Set(dc(a, n || s.changed || l)), d = /* @__PURE__ */ new Set([...a.filter((e) => !u.has(e)).map((e) => e.rule), ...o.filter((e) => !c.has(e)).map((e) => e.rule)]);
	for (let e of d) i.add(e.element);
	cl(d.size > 0 || qs().length > 0);
	let f = (e, t, n, a, o) => {
		let s = e.getRootNode();
		r.has(s) || r.set(s, []);
		let c = Wr(Ur(a)), l = `[${Wc}="${gl(e)}"]`, u = `${o?.selector ? o.selector.replace(/&/g, l) : l}${c.selector}${gs(a)}`, d = o?.media ? nl(o.media) : "", f = /^[a-z]+$/i.test(d), p = [
			f && d,
			n && pl(n),
			c.media,
			!f && d
		].filter(Boolean).join(" and "), m = o?.container ? `@container ${o.container} { ${u} { ${t} } }` : `${u} { ${t} }`;
		r.get(s)?.push(p ? `@media ${p} { ${m} }` : m), i.add(e);
	};
	for (let [t, n] of e.entries()) {
		if (d.has(n)) continue;
		let r = n.removal || n.value === "revert-layer" || e.slice(0, t).some((e) => tl(n, e)) ? ml(n.property, n.value) : hl(n.property, n.value);
		r && f(n.element, r, n.widths, n.states, n.forced ? void 0 : n.condition);
	}
	for (let e of i) e.setAttribute(Wc, String(gl(e))), Jc.add(e);
	for (let e of Jc) i.has(e) || (e.removeAttribute(Wc), Jc.delete(e));
	let p = new Set(r.keys());
	for (let e of _l) p.add(e.getRootNode());
	for (let e of p) {
		let t = r.get(e) ?? [], n = vl(e), i = t.length ? `@layer ${Gc} {\n${t.map((e) => `  ${e}`).join("\n")}\n}\n` : "", a = ul.get(n);
		(a?.text ?? n.textContent) !== i && (a && fl(n, a.lines, t) || (n.textContent = i), ul.set(n, {
			lines: t,
			text: i
		}));
	}
}
function tl(e, t) {
	return t.element === e.element && t.property !== e.property && t.widths?.min === e.widths?.min && t.widths?.max === e.widths?.max && hs(t.states, e.states) && JSON.stringify(t.condition ?? null) === JSON.stringify(e.condition ?? null) && ds(t.property).includes(e.property);
}
function nl(e) {
	let t = e.trim();
	return /^[a-z]+$/i.test(t) || t.startsWith("(") || /^not\s/i.test(t) ? t : `(${t})`;
}
var rl = null, il = null, al = 0;
function ol() {
	al ||= requestAnimationFrame(() => {
		al = 0, el(Xc, Zc, !0);
	});
}
function sl(e) {
	e.target instanceof HTMLLinkElement && ol();
}
function cl(e) {
	if (typeof MutationObserver < "u" && typeof requestAnimationFrame < "u") {
		if (!e) rl?.disconnect(), il?.disconnect(), rl = il = null, document.removeEventListener("load", sl, !0);
		else {
			rl || (rl = new MutationObserver((e) => {
				e.some(ll) && ol();
			}), rl.observe(document.head, {
				childList: !0,
				subtree: !0,
				characterData: !0,
				attributes: !0
			}), document.addEventListener("load", sl, !0)), il?.disconnect(), il = new MutationObserver(ol);
			for (let e of /* @__PURE__ */ new Set([...uc(), ...qs()])) {
				il.observe(e, {
					attributes: !0,
					attributeFilter: ["class"]
				});
				let t = e.getRootNode();
				t instanceof ShadowRoot && rl.observe(t, {
					childList: !0,
					subtree: !0,
					characterData: !0
				});
			}
		}
	}
}
function ll(e) {
	let t = (e) => !!(e instanceof Element ? e : e?.parentElement)?.closest(`[${Uc}]`);
	return t(e.target) ? !1 : e.type !== "childList" || [...e.addedNodes, ...e.removedNodes].some((e) => !t(e));
}
var ul = /* @__PURE__ */ new WeakMap(), dl = /^(.*\{ )([^{}]*)( \}(?: \})?)$/;
function fl(e, t, n) {
	if (t.length !== n.length) return !1;
	let r = e.sheet?.cssRules[0];
	if (!r?.cssRules || r.cssRules.length !== n.length) return !1;
	let i = [];
	for (let e = 0; e < n.length; e++) {
		if (t[e] === n[e]) continue;
		let [a, o] = [t[e]?.match(dl), n[e]?.match(dl)];
		if (!a || !o || a[1] !== o[1] || a[3] !== o[3]) return !1;
		let s = r.cssRules[e];
		if (!s.style && s.cssRules && (s = s.cssRules[0]), !s?.style) return !1;
		i.push({
			rule: s,
			text: o[2]
		});
	}
	for (let { rule: e, text: t } of i) e.style.cssText = t;
	return !0;
}
function pl({ min: e, max: t }) {
	return [e !== void 0 && `(min-width: ${e}px)`, t !== void 0 && `(max-width: ${t}px)`].filter(Boolean).join(" and ") || void 0;
}
function ml(e, t) {
	let n = document.createElement("div").style;
	return n.setProperty(e, t, "important"), n.cssText.trim();
}
function hl(e, t) {
	let n = document.createElement("div").style;
	return n.setProperty(e, t), n.cssText.trim();
}
function gl(e) {
	let t = Kc.get(e);
	return t === void 0 && Kc.set(e, t = qc++), t;
}
var _l = /* @__PURE__ */ new Set();
function vl(e) {
	for (let t of _l) if (t.isConnected && t.getRootNode() === e) return yl(e, t), t;
	let t = document.createElement("style");
	return t.setAttribute(Uc, ""), _l.add(t), yl(e, t), t;
}
function yl(e, t) {
	let n = e.nodeType === Node.DOCUMENT_NODE ? e.head ?? e.documentElement : e;
	n.firstChild !== t && n.prepend(t);
}
function bl(e) {
	let t = e.ownerNode;
	return t instanceof Element && t.hasAttribute("data-pilot-preview");
}
var xl = "pilot-select-cursor";
function Sl(e) {
	let t = e.ownerNode;
	return bl(e) || t instanceof Element && t.id === "pilot-select-cursor";
}
// src/dom/declared.ts
var Cl = /^(?:(?:\*|:(?:where|is)\(\s*\*\s*\))(?:::?(?:before|after)|::(?:placeholder|backdrop|marker|file-selector-button))?|::?(?:before|after)|::(?:placeholder|backdrop|marker|file-selector-button))$/, wl = /^(?:[a-z][a-z0-9]*(?:-[a-z0-9]+)*|:(?:where|is)\(\s*[a-z][a-z0-9]*(?:-[a-z0-9]+)*\s*\))(?:::[a-z-]+)?$/i;
function Tl(e, t) {
	if (!e || e.source === "inline") return !1;
	let n = e.source.selector.trim();
	return Dl(n) ? !0 : wl.test(n) && El(t, e.value);
}
function El(e, t) {
	let n = t.trim().toLowerCase();
	if (ho.includes(n)) return !0;
	let r = ls(e).initial.toLowerCase(), i = (e) => /^[-+]?0*\.?0+(?:[a-z]+|%)?$/.test(e);
	return !!r && (n === r || i(n) && i(r));
}
function Dl(e) {
	return Cl.test(e.trim());
}
var Ol = [
	"top",
	"right",
	"bottom",
	"left"
], kl = {
	top: ["block-start", "block"],
	bottom: ["block-end", "block"],
	left: ["inline-start", "inline"],
	right: ["inline-end", "inline"]
};
function Al(e) {
	if (e === "background-color") return [{ property: e }, {
		property: "background",
		pick: jl
	}];
	if (e in Ml) {
		let t = Ml[e];
		return [t === "position" ? {
			property: e,
			read: Pl
		} : { property: e }, {
			property: "background",
			pick: (e) => Rl(e, t)
		}];
	}
	let t = e.match(/^(padding|margin)-(top|right|bottom|left)$/);
	if (t) {
		let [, n, r] = t, [i, a] = kl[r], o = Ol.indexOf(r), s = r === "top" || r === "left" ? 0 : 1;
		return [
			{ property: e },
			{ property: `${n}-${i}` },
			{
				property: `${n}-${a}`,
				side: {
					of: "pair",
					index: s
				}
			},
			{
				property: n,
				side: {
					of: "box",
					index: o
				}
			}
		];
	}
	if (Ol.includes(e)) {
		let t = e, [n, r] = kl[t];
		return [
			{ property: e },
			{ property: `inset-${n}` },
			{
				property: `inset-${r}`,
				side: {
					of: "pair",
					index: t === "top" || t === "left" ? 0 : 1
				}
			},
			{
				property: "inset",
				side: {
					of: "box",
					index: Ol.indexOf(t)
				}
			}
		];
	}
	if (e === "row-gap" || e === "column-gap") return [{ property: e }, {
		property: "gap",
		side: {
			of: "pair",
			index: e === "row-gap" ? 0 : 1
		}
	}];
	let n = e.match(/^border-(top|bottom)-(left|right)-radius$/);
	if (n) {
		let [, t, r] = n, i = [
			"top-left",
			"top-right",
			"bottom-right",
			"bottom-left"
		].indexOf(`${t}-${r}`);
		return [
			{ property: e },
			{ property: `border-${t === "top" ? "start" : "end"}-${r === "left" ? "start" : "end"}-radius` },
			{
				property: "border-radius",
				side: {
					of: "box",
					index: i
				}
			}
		];
	}
	let r = e.match(/^border-(top|right|bottom|left)-(width|style|color)$/);
	if (r) {
		let t = r[1];
		return [{ property: e }, {
			property: `border-${r[2]}`,
			side: {
				of: "box",
				index: Ol.indexOf(t)
			}
		}];
	}
	return [{ property: e }];
}
function jl(e) {
	let t = H(H(e, ",").at(-1)?.trim() ?? "", " ").filter(Boolean), n = t.filter(zl);
	return n.length === 1 ? n[0] : !n.length && t.length === 1 && /^var\(/.test(t[0]) ? t[0] : null;
}
var Ml = {
	"background-image": "image",
	"background-size": "size",
	"background-position": "position",
	"background-repeat": "repeat"
}, Nl = {
	size: "auto",
	position: "0% 0%",
	repeat: "repeat"
};
function Pl(e) {
	let t = e.getPropertyValue("background-position-x").trim(), n = e.getPropertyValue("background-position-y").trim();
	if (!t || !n) return e.getPropertyValue("background-position");
	let r = H(t, ",").map((e) => e.trim()), i = H(n, ",").map((e) => e.trim());
	return r.length === i.length ? r.map((e, t) => e === "initial" && i[t] === "initial" ? "initial" : `${e} ${i[t]}`).join(", ") : e.getPropertyValue("background-position");
}
var Fl = /^(?:url|(?:repeating-)?(?:linear|radial|conic)-gradient|-webkit-image-set|image-set|cross-fade|element|paint)\(/i, Il = /^(?:repeat-x|repeat-y|repeat|space|round|no-repeat)$/i, Ll = /^(?:left|right|top|bottom|center|-?\d*\.?\d+(?:[a-z]+|%)?|(?:calc|min|max|clamp)\(.*\))$/is;
function Rl(e, t) {
	let n = [];
	for (let r of H(e.trim(), ",")) {
		let e = H(r.trim(), " ").flatMap((e) => e.includes("(") ? [e] : e.split(/(\/)/)).map((e) => e.trim()).filter(Boolean), i = e.find((e) => Fl.test(e) || /^none$/i.test(e));
		if (!i) continue;
		let a = e.filter((e) => e !== i), o = a.indexOf("/"), s = o < 0 ? a : a.slice(0, o), c = o < 0 ? [] : a.slice(o + 1);
		t === "image" ? n.push(i) : t === "position" ? n.push(s.filter((e) => Ll.test(e)).join(" ")) : t === "size" ? n.push(c.filter((e) => /^(?:auto|cover|contain)$/i.test(e) || Ll.test(e)).join(" ")) : n.push(a.filter((e) => Il.test(e)).join(" "));
	}
	return n.some(Boolean) ? t === "image" ? n.join(", ") : n.map((e) => e || Nl[t]).join(", ") : null;
}
function zl(e) {
	if (/^#[\da-f]{3,8}$/i.test(e) || /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\(/i.test(e)) return !0;
	if (!/^[a-z]+$/i.test(e)) return !1;
	try {
		return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("color", e);
	} catch {
		return !1;
	}
}
function Bl(e, t) {
	if (e.includes("/")) return null;
	let n = H(e, " ");
	if (n.length === 1) return n[0];
	if (t.of === "pair") return n.length === 2 ? n[t.index] : null;
	if (n.length > 4) return null;
	let [r, i = r, a = r, o = i] = n;
	return [
		r,
		i,
		a,
		o
	][t.index] ?? null;
}
function Vl(e, t, n) {
	let r = tu(e, n?.length ? {
		states: n,
		mode: "exact"
	} : void 0), i = e.style;
	return Object.fromEntries(t.map((e) => [e, Xl(e, i, r)]));
}
function Hl(e, t, n) {
	return Vl(e, [t], n)[t] ?? null;
}
function Ul(e, t, n) {
	let r = tu(e, n?.length ? {
		states: n,
		mode: "exact"
	} : void 0, { base: !0 }), i = n?.length ? void 0 : e.style;
	return Object.fromEntries(t.map((e) => [e, Xl(e, i, r)]));
}
function Wl(e, t, n) {
	return Ul(e, [t], n)[t] ?? null;
}
function Gl(e, t, n, r) {
	return Object.fromEntries(t.map((t) => {
		let i = null;
		for (let a of ql(e, t, r)) {
			let e = a.media ? qa(a.media) : null;
			e && e.min === n.min && e.max === n.max && (!i || Ql({
				important: a.declared.important,
				rule: a.match
			}, {
				important: i.declared.important,
				rule: i.match
			})) && (i = a);
		}
		return [t, i?.declared ?? null];
	}));
}
function Kl(e, t, n, r) {
	return Gl(e, [t], n, r)[t] ?? null;
}
function ql(e, t, n) {
	let r = tu(e, n?.length ? {
		states: n,
		mode: "exact"
	} : void 0, { anyMedia: !0 }), i = [];
	for (let e of r) {
		let n = Xl(t, void 0, [e]);
		if (!n?.rule || n.source === "inline") continue;
		let r = Zl(n.rule);
		i.push({
			declared: n,
			...r ? { media: r } : {},
			match: e
		});
	}
	return i;
}
function Jl(e, t, n, r) {
	let i = tu(e, r?.length ? {
		states: r,
		mode: "exact"
	} : void 0, { base: !!n.base }).filter((e) => !n.skip?.includes(e.style));
	return Xl(t, n.inline || r?.length ? void 0 : e.style, i);
}
function Yl(e, t, n) {
	return n === "initial" && !RegExp(`(?:^|[;{\\s])${t.replace(/-/g, "\\-")}\\s*:`).test(e.cssText ?? "");
}
function Xl(e, t, n) {
	let r = Al(e), i = (e) => {
		for (let t of r) {
			let n = (t.read ? t.read(e) : e.getPropertyValue(t.property)).trim();
			if (!n) continue;
			let r = t.pick ? t.pick(n) : t.side ? Bl(n, t.side) : n;
			if (r) return {
				value: r,
				important: e.getPropertyPriority(t.property) === "important",
				implicit: Yl(e, t.property, r)
			};
		}
		return null;
	}, a = t ? i(t) : null, o = null;
	for (let e of n) {
		let t = i(e.style);
		t && (!o || Ql({
			...t,
			rule: e
		}, o)) && (o = {
			...t,
			rule: e
		});
	}
	if ((a?.important ? a : o?.important ? o : a ?? o)?.implicit) return null;
	if (a?.important) return {
		...a,
		source: "inline"
	};
	let s = (e) => ({
		value: e.value,
		important: e.important,
		source: { selector: e.rule.selector },
		rule: e.rule.style
	});
	return o?.important ? s(o) : a ? {
		...a,
		source: "inline"
	} : o ? s(o) : null;
}
function Zl(e) {
	let t = [], n = e.parentRule;
	for (; n;) {
		let e = n.media?.mediaText;
		e && "cssRules" in n && t.unshift(e), n = n.parentRule;
	}
	return t.length ? t.join(" and ") : void 0;
}
function Ql(e, t) {
	if (e.important !== t.important) return e.important;
	let n = $l(e.rule.layer, t.rule.layer);
	if (n !== 0) return e.important ? n < 0 : n > 0;
	let r = $l(e.rule.specificity, t.rule.specificity);
	return r === 0 ? e.rule.order > t.rule.order : r > 0;
}
function $l(e, t) {
	for (let n = 0; n < Math.max(e.length, t.length); n++) {
		let r = e[n] ?? Infinity, i = t[n] ?? Infinity;
		if (r !== i) return r < i ? -1 : 1;
	}
	return 0;
}
var eu = null;
function tu(e, t, n = {}) {
	let r = `${iu(e)}|${t ? `${t.mode}:${t.states.join(",")}` : ""}|${n.base ? "base" : ""}|${n.anyMedia ? "any" : ""}`;
	eu || (eu = /* @__PURE__ */ new Map(), queueMicrotask(() => {
		eu = null;
	}));
	let i = eu.get(e);
	i || eu.set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(r);
	if (a) return a;
	let o = fu(e, t, !!n.base, !!n.anyMedia);
	return i.set(r, o), o;
}
var nu = /* @__PURE__ */ new WeakMap(), ru = 0;
function iu(e) {
	let t = [e.className, e.id];
	for (let n of au(e)) {
		let e = nu.get(n);
		e === void 0 && nu.set(n, e = ru++);
		let r = -1;
		try {
			r = n.cssRules.length;
		} catch {}
		t.push(`${e}:${r}`);
	}
	return t.join("|");
}
function au(e) {
	let t = e.getRootNode();
	return [...Array.from(t.styleSheets ?? []), ...Array.from(t.adoptedStyleSheets ?? [])].filter((e) => !Sl(e));
}
var ou = /* @__PURE__ */ new WeakMap();
function su(e) {
	let t = iu(e), n = ou.get(e);
	if (n?.signature === t) return n.found;
	let r = {
		element: e,
		out: [],
		order: 0,
		layers: /* @__PURE__ */ new Map(),
		anonymous: 0,
		media: /* @__PURE__ */ new Map(),
		base: !1,
		anyMedia: !0,
		conditional: {
			found: /* @__PURE__ */ new Map(),
			media: [],
			container: [],
			widths: []
		}
	};
	for (let t of au(e)) pu(r, t, "", null);
	let i = [...r.conditional.found.values()];
	return ou.set(e, {
		signature: t,
		found: i
	}), i;
}
function cu(e, t, n = [], r) {
	let i = V(t), a = (e) => e?.min === r?.min && e?.max === r?.max;
	return su(e).find((e) => V(e.condition) === i && Su(e.states, n) && a(e.widths)) ?? null;
}
function lu(e, t, n, r = [], i) {
	let a = cu(e, n, r, i);
	return a ? Xl(t, void 0, a.rules) : null;
}
function uu(e, t) {
	if (!e || !t) return e;
	let n = e.split(/:(?![^[]*\])/).filter((e) => !/^(?:max-|min-)?(?:sm|md|lg|xl|\d?xl)$|^(?:max|min)-\[[^\]]+\]$/.test(e));
	return n.length ? n.join(":") : e;
}
function du(e, t, n, r) {
	let i = e.order++, a = e.conditional;
	if (!e.scheme) for (let o of n) {
		let n = xu(o), s = lo(n.stripped);
		if (!s && !a.media.length && !a.container.length) continue;
		let c = ao(n.stripped);
		if (!c.replace(/:(?:where|is)\(\s*\*\s*\)|\*|\s/g, "")) continue;
		let l = !1;
		try {
			l = e.element.matches(c);
		} catch {}
		if (!l) continue;
		let u = {
			...s ? { selector: s } : {},
			...a.media.length ? { media: a.media.join(" and ") } : {},
			...a.container.length ? { container: a.container.join(" and ") } : {}
		}, d = a.widths.reduce((e, t) => ({
			...t.min !== void 0 || e?.min !== void 0 ? { min: Math.max(t.min ?? 0, e?.min ?? 0) } : {},
			...t.max !== void 0 || e?.max !== void 0 ? { max: Math.min(t.max ?? Infinity, e?.max ?? Infinity) } : {}
		}), void 0), f = `${n.states.join(",")}|${d?.min ?? ""}-${d?.max ?? ""}|${V({
			words: "",
			...u
		})}`, p = uu(po(o), !!d) ?? hr({
			words: "",
			...u
		}), m = a.found.get(f) ?? {
			condition: {
				words: p,
				label: p,
				...u,
				project: !0
			},
			states: n.states,
			...d ? { widths: d } : {},
			rules: []
		};
		a.found.set(f, m), m.rules.push({
			style: t,
			selector: o,
			specificity: ku(o),
			layer: vu(e, r),
			order: i,
			states: n.states
		});
		return;
	}
}
function fu(e, t, n = !1, r = !1) {
	let i = {
		element: e,
		filter: t,
		out: [],
		order: 0,
		layers: /* @__PURE__ */ new Map(),
		anonymous: 0,
		media: /* @__PURE__ */ new Map(),
		base: n,
		anyMedia: r
	};
	for (let t of au(e)) pu(i, t, "", null);
	return i.out;
}
function pu(e, t, n, r) {
	if (t.disabled || t.media?.mediaText && !wu(e, t.media.mediaText)) return;
	let i;
	try {
		i = t.cssRules;
	} catch {
		return;
	}
	mu(e, i, n, r);
}
function mu(e, t, n, r) {
	for (let i of Array.from(t)) hu(e, i, n, r);
}
function hu(e, t, n, r) {
	let i = t, a = t.constructor?.name ?? "";
	if (typeof i.selectorText == "string" && i.style) {
		if (i.selectorText.includes("[data-pilot-edit")) return;
		let t = Cu(H(i.selectorText.replace(gu, ""), ","), r);
		e.conditional ? du(e, i.style, t, n) : yu(e, i.style, t, n), i.cssRules?.length && mu(e, i.cssRules, n, t);
	} else if (i.style && r && !i.cssRules) e.conditional ? du(e, i.style, r, n) : yu(e, i.style, r, n);
	else if (a === "CSSImportRule" || i.styleSheet !== void 0 && "href" in i) {
		if (i.media?.mediaText && !wu(e, i.media.mediaText)) return;
		let t = i.layerName == null ? n : _u(e, n, i.layerName);
		i.styleSheet && pu(e, i.styleSheet, t, r);
	} else if (a === "CSSLayerStatementRule" || i.nameList && !i.cssRules) for (let t of i.nameList ?? []) _u(e, n, t);
	else if (a === "CSSLayerBlockRule") {
		let t = _u(e, n, i.name ?? "");
		i.cssRules && mu(e, i.cssRules, t, r);
	} else if (a === "CSSMediaRule" || i.media && i.cssRules) {
		let t = i.media?.mediaText ?? "";
		if (e.conditional && i.cssRules) {
			let a = Hr(t), o = e.scheme;
			e.scheme = Vr(t) ?? o;
			let s = a ? qa(a) : null, c = a && !s ? a : "", l = s && (s.min !== void 0 || s.max !== void 0) ? s : null;
			c && e.conditional.media.push(c), l && e.conditional.widths.push(l), mu(e, i.cssRules, n, r), c && e.conditional.media.pop(), l && e.conditional.widths.pop(), e.scheme = o;
			return;
		}
		if (wu(e, Hr(t)) && i.cssRules) {
			let a = e.scheme;
			e.scheme = Vr(t) ?? a, mu(e, i.cssRules, n, r), e.scheme = a;
		}
	} else a === "CSSSupportsRule" ? Eu(i.conditionText ?? "") && i.cssRules && mu(e, i.cssRules, n, r) : a === "CSSScopeRule" ? (!i.start || e.element.closest(i.start)) && i.cssRules && mu(e, i.cssRules, n, r) : e.conditional && a === "CSSContainerRule" && i.cssRules && (e.conditional.container.push(i.conditionText ?? ""), mu(e, i.cssRules, n, r), e.conditional.container.pop());
}
var gu = /:where\(:not\(\[data-pilot-skip~="[^"]*"\]\)\)|:not\(\[data-pilot-skip~="[^"]*"\]\)/g;
function _u(e, t, n) {
	let r = t, i = n ? n.split(".").map((e) => e.trim()) : [`\0anonymous-${e.anonymous++}`];
	for (let t of i) {
		let n = e.layers.get(r) ?? /* @__PURE__ */ new Map();
		e.layers.set(r, n), n.has(t) || n.set(t, n.size), r = r ? `${r}.${t}` : t;
	}
	return r;
}
function vu(e, t) {
	if (!t) return [Infinity];
	let n = [], r = "";
	for (let i of t.split(".")) n.push(e.layers.get(r)?.get(i) ?? 0), r = r ? `${r}.${i}` : i;
	return n.push(Infinity), n;
}
function yu(e, n, i, a) {
	let o = e.order++, s = null, c = /* @__PURE__ */ new Map();
	for (let n of i) {
		let i = xu(n), a = e.scheme && !i.states.some(t) ? r([...i.states, e.scheme]) : i.states, o = e.filter;
		if (!o && a.length || so(i.stripped) || o?.mode === "exact" && !Su(a, o.states)) continue;
		let l = !1;
		try {
			l = e.element.matches(o ? i.stripped : n);
		} catch {}
		if (!l) continue;
		let u = ku(n);
		if (o?.mode === "any") {
			let e = a.join(","), t = c.get(e);
			(!t || $l(u, t.specificity) > 0) && c.set(e, {
				selector: n,
				specificity: u,
				states: a
			});
		} else (!s || $l(u, s.specificity) > 0) && (s = {
			selector: n,
			specificity: u,
			states: a
		});
	}
	for (let t of c.values()) e.out.push({
		style: n,
		selector: t.selector,
		specificity: t.specificity,
		layer: vu(e, a),
		order: o,
		states: t.states
	});
	s && e.out.push({
		style: n,
		selector: s.selector,
		specificity: s.specificity,
		layer: vu(e, a),
		order: o,
		states: s.states
	});
}
var bu = e;
function xu(e) {
	let { scheme: i, stripped: a } = zr(e), o = 0, s = null, c = 0;
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		s ? t === s && (s = null) : t === "\"" || t === "'" ? s = t : t === "(" || t === "[" ? o++ : t === ")" || t === "]" ? o-- : o === 0 && (t === " " || t === ">" || t === "+" || t === "~") && (c = e + 1);
	}
	let l = a.slice(0, c), u = a.slice(c), d = [], f = "";
	o = 0;
	for (let e = 0; e < u.length; e++) {
		let r = u[e];
		if (r === "(" || r === "[" ? o++ : (r === ")" || r === "]") && o--, o === 0 && r === ":") {
			let r = u[e + 1] === ":" ? 2 : 1, i = /^[\w-]+/.exec(u.slice(e + r))?.[0] ?? "", a = u[e + r + i.length];
			if (bu.includes(i) && !t(i) && a !== "(" && (r === 1 || n(i))) {
				d.push(i), e += i.length + r - 1;
				continue;
			}
		}
		f += r;
	}
	return i && d.push(i), {
		states: r(d),
		stripped: `${l}${f || "*"}`
	};
}
function Su(e, t) {
	return e.length === t.length && e.every((e) => t.includes(e));
}
function Cu(e, t) {
	if (!t) return e;
	let n = t.length === 1 ? t[0] : null, r = n && /^[\w-]*(?:[.#][\w-]+)*$/.test(n) ? n : `:is(${t.join(", ")})`;
	return e.map((e) => e.includes("&") ? e.replaceAll("&", r) : `${r} ${e}`);
}
function wu(e, t) {
	let n = t.trim();
	if (e.base) {
		let e = qa(n);
		return !!e && e.min === void 0 && e.max === void 0;
	}
	return e.anyMedia ? !0 : Tu(e, n);
}
function Tu(e, t) {
	let n = t.trim();
	if (!n || n === "all") return !0;
	let r = e.media.get(n);
	if (r === void 0) {
		try {
			r = typeof matchMedia != "function" || matchMedia(n).matches;
		} catch {
			r = !1;
		}
		e.media.set(n, r);
	}
	return r;
}
function Eu(e) {
	try {
		return typeof CSS < "u" && typeof CSS.supports == "function" ? CSS.supports(e) : !0;
	} catch {
		return !1;
	}
}
function H(e, t) {
	let n = [], r = 0, i = "", a = "";
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if (s === "\\") a += s + (e[o + 1] ?? ""), o++;
		else {
			if (i) s === i && (i = "");
			else if (s === "\"" || s === "'") i = s;
			else if (s === "(" || s === "[") r++;
			else if (s === ")" || s === "]") r--;
			else if (r === 0 && (t === "," ? s === "," : /\s/.test(s))) {
				a.trim() && n.push(a.trim()), a = "";
				continue;
			}
			a += s;
		}
	}
	return a.trim() && n.push(a.trim()), n;
}
var Du = [
	"before",
	"after",
	"first-line",
	"first-letter"
], Ou = [
	"is",
	"not",
	"has",
	"matches",
	"-webkit-any",
	"-moz-any"
];
function ku(e) {
	let t = 0, n = 0, r = 0, i = (e) => {
		t += e[0], n += e[1], r += e[2];
	}, a = (e) => H(e, ",").reduce((e, t) => {
		let n = ku(t);
		return $l(n, e) > 0 ? n : e;
	}, [
		0,
		0,
		0
	]), o = 0, s = () => {
		let t = "";
		for (; o < e.length;) {
			let n = e[o];
			if (n === "\\") t += e.slice(o, o + 2), o += 2;
			else if (/[\w-]/.test(n) || n.charCodeAt(0) > 127) t += n, o++;
			else break;
		}
		return t;
	}, c = () => {
		let t = 0, n = o + 1;
		for (; o < e.length; o++) if (e[o] === "(") t++;
		else if (e[o] === ")" && --t === 0) break;
		let r = e.slice(n, o);
		return o++, r;
	};
	for (; o < e.length;) {
		let l = e[o];
		if (l === "#") o++, s(), t++;
		else if (l === ".") o++, s(), n++;
		else if (l === "[") {
			let t = "";
			for (; o < e.length; o++) {
				let n = e[o];
				if (t) n === t && (t = "");
				else if (n === "\"" || n === "'") t = n;
				else if (n === "]") break;
			}
			o++, n++;
		} else if (l === ":") {
			let t = e[o + 1] === ":";
			o += t ? 2 : 1;
			let l = s().toLowerCase(), u = e[o] === "(" ? c() : null;
			t || Du.includes(l) ? r++ : l === "where" || (Ou.includes(l) && u !== null ? i(a(u)) : (l === "nth-child" || l === "nth-last-child") && u && /\sof\s/i.test(u) ? (n++, i(a(u.split(/\sof\s/i)[1] ?? ""))) : n++);
		} else /[a-zA-Z_-]/.test(l) || l.charCodeAt(0) > 127 || l === "\\" ? (s(), r++) : o++;
	}
	return [
		t,
		n,
		r
	];
}
// src/dom/tokens.ts
var Au = "data-pilot-tokens", ju = /^(?::root|html|:host)$/, Mu = 1e3;
function Nu(e = document) {
	let t = /* @__PURE__ */ new Set(), n = [...Array.from(e.styleSheets ?? []), ...Array.from(e.adoptedStyleSheets ?? [])], r = new Set(Array.from(e.querySelectorAll(`style[${Uc}], style[${Au}]`)).flatMap((e) => e.sheet ? [e.sheet] : [])), i = (e) => {
		if (r.has(e) || e.disabled) return;
		r.add(e);
		let t;
		try {
			t = e.cssRules;
		} catch {
			return;
		}
		a(t);
	}, a = (e) => {
		for (let n of Array.from(e)) {
			if (t.size >= Mu) return;
			let e = n;
			if (e.styleSheet && i(e.styleSheet), e.style && e.selectorText && e.selectorText.split(",").some((e) => ju.test(e.trim()))) for (let n = 0; n < e.style.length; n++) {
				let r = e.style.item(n);
				r.startsWith("--") && !r.startsWith("--tw-") && t.add(r);
			}
			e.cssRules?.length && a(e.cssRules);
		}
	};
	for (let e of n) i(e);
	let o = getComputedStyle(e.documentElement);
	return [...t].flatMap((e) => {
		let t = o.getPropertyValue(e).trim();
		return t ? [{
			name: e,
			value: t,
			kind: Pu(e, t)
		}] : [];
	});
}
function Pu(e, t) {
	return /^-?\d*\.?\d+$/.test(t) ? "number" : /^-?\d*\.?\d+(px|rem|em|%|vw|vh|vmin|vmax|ch|ex)$/.test(t) || /^calc\(/.test(t) ? "length" : /^(clamp|min|max)\(/i.test(t) ? /\d(px|rem|em|%|vw|vh|vmin|vmax|ch|ex)\b/i.test(t) ? "length" : "number" : /^#[\da-f]{3,8}$/i.test(t) || /^(rgb|hsl|hwb|lab|lch|oklab|oklch|color)a?\(/i.test(t) ? "color" : /font|family/i.test(e) || /,\s*(sans-serif|serif|monospace|system-ui)\b/.test(t) ? "font" : Iu(t) ? "shadow" : /^(cubic-bezier|linear|steps)\(/i.test(t) || /^(linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end)$/i.test(t) ? "easing" : /^-?\d*\.?\d+(ms|s)$/i.test(t) ? "time" : Lu(t) ? "color" : "other";
}
var Fu = /^(-?\d*\.?\d+([a-z]+|%)?|(calc|var)\(.*\))$/i;
function Iu(e) {
	return H(e, ",").every((e) => {
		let t = H(e.trim(), " ").filter((e) => e && e.toLowerCase() !== "inset"), n = 0, r = 0;
		for (let [e, i] of t.entries()) {
			let a = /^var\(/i.test(i) && e === t.length - 1 && n >= 2;
			Fu.test(i) && !a ? n++ : r++;
		}
		return n >= 2 && n <= 4 && r <= 1;
	});
}
function Lu(e) {
	if (!/^[a-z]+$/i.test(e)) return !1;
	try {
		return typeof CSS < "u" && CSS.supports?.("color", e) === !0 && !/^(inherit|initial|unset|currentcolor|transparent)$/i.test(e);
	} catch {
		return !1;
	}
}
var Ru = [];
function zu(e) {
	return `--${e.replace(/^\$/, "").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "")}`;
}
function Bu(e, t = document) {
	let n = new Set(Nu(t).map((e) => e.name)), r = /* @__PURE__ */ new Set();
	Ru = e.flatMap((e) => {
		let t = zu(e.name);
		return t === "--" || n.has(t) || r.has(t) ? [] : (r.add(t), [{
			name: t,
			value: e.value,
			kind: Pu(e.name, e.value),
			source: {
				name: e.name,
				file: e.file,
				...e.line ? { line: e.line } : {}
			}
		}]);
	});
	let i = t.querySelector(`style[${Au}]`);
	if (!Ru.length) return i?.remove();
	i || (i = t.createElement("style"), i.setAttribute(Au, ""), t.head.append(i));
	let a = `:root { ${Ru.map((e) => `${e.name}: ${e.value};`).join(" ")} }`;
	i.textContent !== a && (i.textContent = a);
}
function Vu() {
	return Ru;
}
function Hu(e = document) {
	let t = Nu(e), n = new Set(t.map((e) => e.name));
	return [...t, ...Ru.filter((e) => !n.has(e.name))];
}
// src/css/values.ts
var Uu = [...mo].sort((e, t) => t.length - e.length).map((e) => e.replace("%", "\\%")).join("|"), Wu = String.raw`\d*\.?\d+`, Gu = (e) => RegExp(`^${e ? "-?" : ""}${Wu}(?:${Uu})$`), Ku = /^(?:min|max|clamp|var|env|fit-content)\(.+\)$/, qu = /^[\d.%a-zA-Z_()+\-*/\s,]+$/, Ju = new RegExp(String.raw`(?<=(?:\d|\))(?:${Uu})?)\s*([+-])\s*(?=[\d.(]|[a-z-]+\()`, "g");
function Yu(e) {
	return /^var\(\s*(--[\w-]+)\s*\)$/.exec(e.trim())?.[1] ?? e;
}
function Xu(e) {
	return e.replace(/(?<![\w-])(?<!var\(\s*)--[\w-]+/g, (e) => `var(${e})`);
}
function Zu(e, t) {
	if (t && ls(t).kind === "content") return ud(e);
	if (t && ls(t).kind === "percent") {
		let t = Qu(e.trim());
		if (t !== null) return String(t);
	}
	if (t && ls(t).kind === "grid-span") {
		let t = e.trim().replace(/\s+/g, " ");
		if (t === "1 / -1") return "full";
		let n = nd(t);
		if (n) return n;
	}
	return Yu(yd(e.trim()) ?? e);
}
function Qu(e) {
	let t = e.match(/^(\d*\.?\d+)%$/);
	return t ? $u(Math.min(100, Number(t[1]))) : /^\d*\.?\d+$/.test(e) ? $u(Math.min(1, Number(e)) * 100) : null;
}
var $u = (e) => Math.round(e * 100) / 100;
function ed(e, t, n = !0) {
	let r = 10 ** Math.min(6, Math.max(2, n ? td(e) : 0, td(t)));
	return Math.round((e + t) * r) / r;
}
function td(e) {
	return (String(Number(Math.abs(e).toFixed(6))).split(".")[1] ?? "").length;
}
function nd(e) {
	let t = e.split("/").map((e) => e.trim());
	if (t.length > 2) return null;
	let n = t.at(-1), r = t.length === 2 ? t[0] : "auto", i = n.match(/^span (\d+)$/);
	return i && /^(?:auto|-?\d+|span \d+)$/.test(r) ? i[1] : null;
}
function rd(e, t) {
	let n = Xu(t), r = id(n.trim().replace(/\s+/g, " "));
	if (!r) return null;
	let i = ls(e), a = i.named?.[r];
	if (a) return ad(e, a);
	if (i.kind === "font-family") return ad(e, od(n, r));
	if (i.kind === "marker") return ad(e, sd(n, r));
	if (i.kind === "content") return ad(e, ld(n, r));
	r = yd(r) ?? r;
	let o = i.keywords.includes(r) || ho.includes(r), s = null;
	return o || Ku.test(r) ? s = r : i.kind && i.kind !== "length" ? s = md(i.kind, i.negative, r) : (/^-?\d*\.?\d+$/.test(r) && (r = `${r}px`), Gu(i.negative).test(r) ? s = r : Sd(r) && (s = `calc(${Cd(r)})`)), ad(e, s);
}
function id(e) {
	return e.split(/(--[A-Za-z0-9_-]+)/).map((e, t) => t % 2 ? e : e.toLowerCase()).join("");
}
function ad(e, t) {
	return !t || typeof CSS < "u" && typeof CSS.supports == "function" && !CSS.supports(e, t) ? null : t;
}
function od(e, t) {
	if (ho.includes(t)) return t;
	let n = e.trim().replace(/\s+/g, " ");
	if (Ku.test(t)) return n;
	let r = dd(n).map((e) => e.trim());
	return r.every((e) => e) ? r.join(", ") : null;
}
function sd(e, t) {
	let n = e.trim();
	return /^-?[a-z][a-z0-9-]*$/.test(t) || Ku.test(t) ? t : /^(["']).*\1$/.test(n) ? n : JSON.stringify(n);
}
var cd = /^[a-z-]+\(/;
function ld(e, t) {
	let n = e.trim();
	return t === "none" || t === "normal" || ho.includes(t) ? t : /^["']/.test(n) || cd.test(t) ? n : JSON.stringify(n);
}
function ud(e) {
	let t = /^(["'])((?:\\.|(?!\1).)*)\1$/.exec(e.trim());
	if (!t) return e.trim();
	let n = t[2].replace(/\\(.)/g, "$1"), r = n.trim().toLowerCase();
	return !n || /^["']/.test(n) || r === "none" || r === "normal" || ho.includes(r) || cd.test(r) ? e.trim() : n;
}
function dd(e) {
	let t = [], n = 0, r = null, i = "";
	for (let a of e) {
		if (r) a === r && (r = null);
		else if (a === "\"" || a === "'") r = a;
		else if (a === "(") n++;
		else if (a === ")") n--;
		else if (a === "," && n === 0) {
			t.push(i), i = "";
			continue;
		}
		i += a;
	}
	return t.push(i), t;
}
var fd = /^(?:var|calc|min|max|clamp|env)\(.*\)$/i;
function pd(e) {
	let t = [], n = 0, r = "";
	for (let i of e.trim()) i === "(" ? n++ : i === ")" && n--, n === 0 && (i === " " || i === "_") ? (r && t.push(r), r = "") : r += i;
	return r && t.push(r), t;
}
function md(e, t, n) {
	let r = /^-?\d+$/.test(n) ? Number(n) : null, i = n.match(/^span ?(\d+)$/);
	switch (e) {
		case "integer": return r === null ? Sd(n) ? `calc(${Cd(n)})` : null : t || r >= 0 ? String(r) : null;
		case "number": {
			let e = /^-?\d*\.?\d+$/.test(n) ? Number(n) : null;
			return e === null ? Sd(n) ? `calc(${Cd(n)})` : null : t || e >= 0 ? String(e) : null;
		}
		case "line-height": return /^\d*\.?\d+$/.test(n) ? String(Number(n)) : Gu(!1).test(n) ? n : Sd(n) ? `calc(${Cd(n)})` : null;
		case "grid-line": return r === null ? i && Number(i[1]) >= 1 ? `span ${Number(i[1])}` : null : r === 0 ? null : String(r);
		case "grid-span": {
			if (n === "full") return "1 / -1";
			let e = r ?? (i ? Number(i[1]) : null);
			return e === null ? /^[\w -]+\/[\w -]+$/.test(n) ? n.replace(/\s*\/\s*/, " / ") : null : e >= 1 ? `span ${e} / span ${e}` : null;
		}
		case "ratio": return gd(n);
		case "idents": {
			let e = n.split(",").map((e) => e.trim());
			return e.every((e) => /^-?[a-z][a-z0-9-]*$/.test(e)) ? e.join(", ") : null;
		}
		case "marker":
		case "content": return null;
		case "scale": return /^-?\d*\.?\d+%?$/.test(n) ? n.replace(/^(-?)0*(\d)/, "$1$2") : null;
		case "position": {
			let e = pd(n);
			if (e.length > 4) return null;
			let r = Gu(t), i = e.map((e) => hd.includes(e) ? e : /^-?\d*\.?\d+$/.test(e) ? `${e}px` : r.test(e) || /^-?\d*\.?\d+%$/.test(e) || fd.test(e) ? e : null);
			return i.every((e) => e !== null) ? i.join(" ") : null;
		}
		case "pair": {
			let e = pd(n);
			if (e.length > 2) return null;
			let r = Gu(t), i = e.map((e) => e === "auto" ? e : /^-?\d*\.?\d+$/.test(e) ? `${e}px` : r.test(e) || /^-?\d*\.?\d+%$/.test(e) || fd.test(e) ? e : null);
			return i.every((e) => e !== null) ? i.join(" ") : null;
		}
		case "percent": {
			let e = n.match(/^(\d*\.?\d+)(%?)$/);
			if (!e) return Sd(n) ? `calc(${Cd(n)})` : null;
			let t = Number(e[1]), r = !e[2] && e[1].includes(".") && t <= 1;
			return `${$u(Math.min(100, r ? t * 100 : t))}%`;
		}
	}
}
var hd = [
	"top",
	"right",
	"bottom",
	"left",
	"center"
];
function gd(e) {
	let t = e.trim().split(/\s*[/:]\s*/);
	if (t.length > 2) return null;
	let [n, r = "1"] = t, i = /^\d*\.?\d+$/;
	return !i.test(n) || !i.test(r) || Number(n) <= 0 || Number(r) <= 0 ? null : `${Number(n)} / ${Number(r)}`;
}
function _d(e, t, n, r) {
	let i = ls(e), a = i.kind === "percent" ? t.trim().toLowerCase() : Zu(t.trim().toLowerCase(), e);
	if (i.kind === "font-family" || /\binfinity\b/.test(a)) return null;
	if (i.kind && i.kind !== "length") return vd(i.kind, i, a, i.kind === "line-height" ? n : Math.round(n), r);
	let o = a.match(/^(-?\d*\.?\d+)([a-z%]*)$/), s, c, l = !!o;
	if (o) {
		if (s = Number(o[1]), c = o[2] || "px", !mo.includes(c)) return null;
	} else if (a === "" || i.keywords.includes(a) || xd(a)) s = Number.parseFloat(r ?? ""), c = "px";
	else return null;
	if (!Number.isFinite(s)) return null;
	let u = ed(s, n, l);
	return i.negative || (u = Math.max(0, u)), `${u}${c}`;
}
function vd(e, t, n, r, i) {
	let a = n === "" || t.keywords.includes(n) || e !== "grid-line" && e !== "grid-span" && xd(n), o = /^-?\d+$/.test(n) ? Number(n) : null;
	switch (e) {
		case "integer": {
			let e = o ?? (a ? Number.parseInt(i ?? "", 10) || 0 : null);
			return e === null ? null : String(t.negative ? e + r : Math.max(0, e + r));
		}
		case "number": {
			let e = /^-?\d*\.?\d+$/.test(n) ? Number(n) : null, o = e ?? (a ? Number.parseFloat(i ?? "") || 0 : null);
			if (o === null) return null;
			let s = ed(o, r, e !== null);
			return String(t.negative ? s : Math.max(0, s));
		}
		case "line-height": {
			let e = n.match(/^\d*\.?\d+$/), t = n.match(/^(\d*\.?\d+)([a-z%]+)$/), o = (e, t, n = !0) => Math.max(0, ed(e, t, n));
			if (e) return String(o(Number(n), r / 10));
			if (t && mo.includes(t[2])) return `${o(Number(t[1]), r)}${t[2]}`;
			if (!a) return null;
			let s = i?.match(/^(\d*\.?\d+)px$/);
			return s ? `${o(Number(s[1]), r, !1)}px` : String(o(1.2, r / 10));
		}
		case "grid-line": {
			let e = n.match(/^span (\d+)$/);
			if (e) return `span ${Math.max(1, Number(e[1]) + r)}`;
			let t = o ?? (a ? 0 : null);
			if (t === null) return null;
			let i = t + r;
			return String(i === 0 ? r > 0 ? 1 : -1 : i);
		}
		case "grid-span": {
			let e = o ?? (n === "" ? 1 : null);
			if (e === null) return null;
			let t = Math.max(1, e + r);
			return n === "" && t === 1 ? null : `span ${t} / span ${t}`;
		}
		case "ratio":
		case "idents":
		case "marker":
		case "content":
		case "position":
		case "pair": return null;
		case "scale": {
			let e = (n || "1").match(/^(-?\d*\.?\d+)(%?)$/);
			if (!e) return null;
			let t = e[2] === "%";
			return `${ed(Number(e[1]), t ? r : r / 100)}${e[2]}`;
		}
		case "percent": {
			let e = n.match(/^(\d*\.?\d+)%?$/), t = a ? Qu(i ?? "") ?? 100 : e ? Number(e[1]) : null;
			return t === null ? null : `${Math.min(100, Math.max(0, Math.round(t + r)))}%`;
		}
	}
}
function yd(e) {
	let t = e.match(/^calc\((.*)\)$/i);
	if (!t) return null;
	let n = t[1], r = 0;
	for (let e of n) if (e === "(") r++;
	else if (e === ")" && --r < 0) return null;
	return r === 0 ? n.trim() : null;
}
function bd(e, t) {
	let n = e.trim(), r = /^--[\w-]+$/.test(n) || /^var\(\s*--[\w-]+\s*\)$/.test(n);
	if (!t || /\binfinity\b/i.test(n) || !(r || /\b(calc|min|max|clamp)\(/i.test(n) || Sd(n))) return null;
	let i = t.trim().replace(/-?\d*\.\d+/g, (e) => String(Math.round(Number(e) * 100) / 100));
	return i && i !== n ? i : null;
}
function xd(e) {
	return /[()]/.test(e) || /^--[\w-]+$/.test(e) || Sd(e);
}
function Sd(e) {
	return qu.test(e) ? /[*/]/.test(e) || /\s[+-]\s/.test(Cd(e)) : !1;
}
function Cd(e) {
	return e.replace(Ju, " $1 ").replace(/\s*([*/])\s*/g, " $1 ").replace(/\s+/g, " ").trim();
}
var wd = [
	"em",
	"rem",
	"lh",
	"rlh",
	"ex",
	"ch",
	"cm",
	"in",
	"pc"
];
function Td(e, t, n) {
	if (ls(e).kind !== "line-height") return 1;
	let r = Zu(t.trim());
	return /^\d*\.?\d+$/.test(r) || (r === "" || r === "normal") && !/px$/.test(n ?? "") ? .1 : 1;
}
function Ed(e, t) {
	return (t ? Dd(t, e) : null) ?? (wd.includes(Od(e)) ? .1 : 1);
}
function Dd(e, t) {
	let n = ls(e).step;
	return n ? n[Od(t) || "px"] ?? null : null;
}
function Od(e) {
	return Zu(e.trim().toLowerCase()).match(/^-?\d*\.?\d+([a-z%]*)$/)?.[1] ?? "";
}
function kd(e) {
	let t = 0, n = "";
	for (let r of e) n ? r === n && (n = "") : r === "\"" || r === "'" ? n = r : r === "(" ? t++ : r === ")" && t > 0 && t--;
	return e + ")".repeat(t);
}
// src/css/colors.ts
var Ad = /^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
function jd(e) {
	let t = e.trim();
	if (!t) return {
		color: "",
		opacity: null
	};
	let n = Id(t);
	if (n) return {
		color: n.slice(0, 7),
		opacity: n.length === 9 ? Math.round(parseInt(n.slice(7), 16) / 255 * 100) : 100
	};
	let r = Ld(t);
	if (r) return {
		color: Rd(r),
		opacity: Math.round(r.a * 100)
	};
	let i = t.match(/^oklch\(\s*([^/)]+?)\s*(?:\/\s*(\d+(?:\.\d+)?)(%?)\s*)?\)$/i);
	if (i) {
		let e = i[2] === void 0 ? 100 : i[3] ? Number(i[2]) : Number(i[2]) * 100;
		return {
			color: `oklch(${i[1]})`,
			opacity: Math.round(e)
		};
	}
	let a = t.match(/^color-mix\(in srgb,\s*(.+?)\s+(\d+(?:\.\d+)?)%,\s*transparent\)$/i);
	return a ? {
		color: a[1],
		opacity: Math.round(Number(a[2]))
	} : {
		color: t,
		opacity: 100
	};
}
function Md(e, t) {
	if (!e) return "";
	let n = t === null ? 100 : Math.min(100, Math.max(0, Math.round(t)));
	if (/^#[0-9a-f]{6}$/i.test(e)) return n >= 100 ? e : `${e}${Math.round(n / 100 * 255).toString(16).padStart(2, "0")}`;
	let r = e.match(/^oklch\(\s*([^/)]+?)\s*\)$/i);
	return r ? n >= 100 ? e : `oklch(${r[1]} / ${n}%)` : n >= 100 ? e : `color-mix(in srgb, ${e} ${n}%, transparent)`;
}
function Nd(e, { hash: t = !1 } = {}) {
	let n = Yu(e.trim());
	return /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(n) ? `${t ? "#" : ""}${n.slice(1).toUpperCase()}` : n;
}
function Pd(e) {
	let t = Xu(e.trim());
	if (!t) return null;
	let n = /^#?([0-9a-f])$/i.exec(t)?.[1];
	return n ? `#${n.toLowerCase().repeat(6)}` : Id(t) || (/^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var|light-dark)\(.+\)$/i.test(t) || /^[a-z]+$/i.test(t) ? typeof CSS < "u" && typeof CSS.supports == "function" ? CSS.supports("color", t) ? t : null : t : null);
}
function Fd(e) {
	let t = e.trim().match(/^(\d+(?:\.\d+)?)%?$/);
	return t ? Math.min(100, Math.max(0, Math.round(Number(t[1])))) : null;
}
function Id(e) {
	let t = e.match(Ad);
	if (!t) return null;
	let n = t[1].toLowerCase();
	return n.length <= 4 && (n = [...n].map((e) => e + e).join("")), `#${n}`;
}
function Ld(e) {
	let t = e.match(/^rgba?\(\s*([^)]+)\)$/i);
	if (!t) return null;
	let n = t[1].split(/\s*[,/]\s*|\s+/).filter(Boolean);
	if (n.length !== 3 && n.length !== 4) return null;
	let [r, i, a] = n.slice(0, 3).map((e) => e.endsWith("%") ? Number.parseFloat(e) / 100 * 255 : Number.parseFloat(e)), o = n[3], s = o === void 0 ? 1 : o.endsWith("%") ? Number.parseFloat(o) / 100 : Number.parseFloat(o);
	return [
		r,
		i,
		a,
		s
	].some((e) => !Number.isFinite(e)) ? null : {
		r,
		g: i,
		b: a,
		a: Math.min(1, Math.max(0, s))
	};
}
function Rd({ r: e, g: t, b: n }) {
	let r = (e) => Math.round(Math.min(255, Math.max(0, e))).toString(16).padStart(2, "0");
	return `#${r(e)}${r(t)}${r(n)}`;
}
// src/dom/equivalents.ts
var zd = 3, Bd = `style[${Uc}], style[data-pilot-tokens]`, Vd = /\b(vw|vh|vmin|vmax|vi|vb|cqw|cqi)\b|clamp\(|min\(|max\(/, Hd = /color$|^fill$|^stroke$|^background$/, Ud = /^(padding|margin|gap|row-gap|column-gap|width|height|min-|max-|inset|top|right|bottom|left|border-radius|border(-\w+)?-width|font-size|letter-spacing|line-height|outline-offset|outline-width|text-indent|translate)/, Wd = [
	[
		"type",
		/^(font-size)$/,
		/(^|-)(text|font|fs|type|size-(xs|sm|md|lg|xl|base))(-|$)/
	],
	[
		"radius",
		/radius$/,
		/(^|-)(radius|rounded|corner)(-|$)/
	],
	[
		"leading",
		/^line-height$/,
		/(^|-)(leading|line-height|lh)(-|$)/
	],
	[
		"tracking",
		/^letter-spacing$/,
		/(^|-)(tracking|letter-spacing|ls)(-|$)/
	],
	[
		"border",
		/^border(-\w+)?-width$|^outline-width$/,
		/(^|-)(border|stroke|outline)(-|$)/
	],
	[
		"space",
		/^(padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left|width|height|min-|max-|text-indent|translate)/,
		/(^|-)(space|spacing|spacer|gap|gutter|inset|pad|padding|margin)(-|$)/
	]
];
function Gd(e, t) {
	let n = e.replace(/^--/, "").toLowerCase(), r = Wd.find(([, , e]) => e.test(n))?.[0];
	return !r || Wd.find(([, e]) => e.test(t))?.[0] === r;
}
function Kd(e) {
	let t = e.querySelector("pilot-root")?.shadowRoot;
	if (!t) return null;
	let n = e.createElement("div");
	return n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;box-sizing:content-box;", t.append(n), {
		element: n,
		remove: () => n.remove()
	};
}
function qd(e, t, n) {
	if (t === "width" && /%/.test(n) || (e.style.setProperty(t, ""), e.style.setProperty(t, n), !e.style.getPropertyValue(t))) return null;
	let r = getComputedStyle(e).getPropertyValue(t).trim();
	return e.style.setProperty(t, ""), r || null;
}
var Jd = (e, t, n) => {
	if (n === "color") {
		let n = jd(e), r = jd(t);
		return n.color.toLowerCase() === r.color.toLowerCase() && n.opacity === r.opacity;
	}
	let r = Number.parseFloat(e), i = Number.parseFloat(t);
	return Number.isFinite(r) && Number.isFinite(i) && Math.abs(r - i) < .01;
};
function Yd(e, t, n = document) {
	if (!t || /var\(/.test(t)) return null;
	let r = Hd.test(e) ? "color" : Ud.test(e) ? "width" : null;
	if (!r || r === "width" && /\s/.test(t.replace(/\([^)]*\)/g, ""))) return null;
	let i = Kd(n);
	if (!i) return null;
	try {
		let a = qd(i.element, r, t);
		if (!a) return null;
		let o = [], s = !1;
		for (let t of Nu(n)) {
			if (o.length >= zd) break;
			if ((r === "color" ? t.kind !== "color" : t.kind === "color" || t.kind === "font") || !Gd(t.name, e)) continue;
			let n = qd(i.element, r, `var(${t.name})`);
			n && Jd(n, a, r) && (o.push(`var(${t.name})`), Vd.test(t.value) && (s = !0));
		}
		let c = Zd(n, e).filter((e) => {
			let t = qd(i.element, r, e.value);
			return !!t && Jd(t, a, r);
		}).map((e) => e.name).slice(0, zd);
		return !o.length && !c.length ? null : {
			tokens: o,
			classes: c,
			...s ? { fluid: s } : {}
		};
	} finally {
		i.remove();
	}
}
function Xd(e) {
	let t = [
		"top",
		"right",
		"bottom",
		"left"
	];
	return /^(padding|margin)$/.test(e) ? t.map((t) => `${e}-${t}`) : /^(padding|margin)-(inline|block)$/.test(e) ? [`${e}-start`, `${e}-end`] : e === "inset" ? t : e === "gap" ? ["row-gap", "column-gap"] : e === "border-radius" ? [
		"border-top-left-radius",
		"border-top-right-radius",
		"border-bottom-right-radius",
		"border-bottom-left-radius"
	] : [];
}
function Zd(e, t) {
	let n = [], r = new Set(Array.from(e.querySelectorAll(Bd)).map((e) => e.sheet)), i = /* @__PURE__ */ new Set(), a = (e) => {
		for (let r of Array.from(e)) {
			let e = r;
			if (e.styleSheet && o(e.styleSheet), !e.media) {
				if (e.style && e.selectorText) {
					let r = Array.from({ length: e.style.length }, (t, n) => e.style?.item(n)).filter((e) => !e.startsWith("--") && !e.startsWith("-webkit-")), a = e.style.getPropertyValue(t).trim();
					if (a && r.length && r.every((e) => e === t || Xd(t).includes(e))) for (let t of e.selectorText.split(",")) {
						let e = t.trim();
						/^\.(?:[\w-]|\\.)+$/.test(e) && !i.has(e) && (i.add(e), n.push({
							name: e.replace(/\\(.)/g, "$1"),
							value: a
						}));
					}
				}
				e.cssRules?.length && a(e.cssRules);
			}
		}
	}, o = (e) => {
		if (!(r.has(e) || e.disabled)) try {
			a(e.cssRules);
		} catch {}
	};
	for (let t of Array.from(e.styleSheets ?? [])) o(t);
	return n;
}
function Qd(e = document) {
	let t = Nu(e), n = Kd(e);
	try {
		return t.map((e) => {
			let t = !/[\s,]/.test(e.value.replace(/\([^()]*(\([^()]*\)[^()]*)*\)/g, "")) && /\d(rem|px|vw|vh|vmin|vmax)\b/.test(e.value) && !/\dem\b/.test(e.value) && !/^-?[\d.]+px$/.test(e.value);
			if (!n || !t || e.kind === "color" || e.kind === "font" || /%/.test(e.value)) return {
				name: e.name,
				value: e.value
			};
			let r = qd(n.element, "width", `var(${e.name})`);
			return r && r !== e.value && /px$/.test(r) ? {
				name: e.name,
				value: e.value,
				now: r
			} : {
				name: e.name,
				value: e.value
			};
		});
	} finally {
		n?.remove();
	}
}
// src/edits/clear.ts
function $d(e, t, n, r, i, a, o) {
	if (o) {
		let s = lu(t, n, o, a ?? [], i);
		return s ? e.apply(t, n, "revert-layer", r, {
			removal: {
				from: s.value,
				source: ef(t, s)
			},
			widths: i,
			states: a,
			condition: o
		}) : e.apply(t, n, "", r, {
			widths: i,
			states: a,
			condition: o
		});
	}
	let s = !i, c = i ? Kl(t, n, i, a) : Wl(t, n, a);
	if (!c || Tl(c, n)) return e.apply(t, n, "", r, {
		widths: i,
		states: a
	});
	let l = c.source === "inline" ? void 0 : c.rule, u = l ? [l] : [], d = [], f = l ? Jl(t, n, {
		inline: !1,
		skip: u,
		base: s
	}, a) : Jl(t, n, {
		inline: !0,
		base: s
	}, a);
	for (; l && f?.rule && f.source !== "inline" && f.value.trim() === c.value.trim() && !u.includes(f.rule);) u.push(f.rule), d.push(f.source.selector), f = Jl(t, n, {
		inline: !1,
		skip: u,
		base: s
	}, a);
	let p = ef(t, c), m = a?.length ? "revert-layer" : "revert";
	e.apply(t, n, f?.value ?? m, r, {
		removal: {
			from: c.value,
			source: p.kind === "rule" && d.length ? {
				...p,
				also: d
			} : p
		},
		widths: i,
		states: a
	});
}
function ef(e, t) {
	if (t.source === "inline") return { kind: "inline" };
	let { selector: n } = t.source, r;
	try {
		r = e.getRootNode().querySelectorAll(n).length;
	} catch {}
	let i = t.rule ? Zl(t.rule) : void 0;
	return {
		kind: "rule",
		selector: n,
		elements: r,
		...i && { media: i }
	};
}
// src/dom/currentStyle.ts
var tf = [
	"font-family",
	"font-size",
	"font-weight",
	"line-height",
	"letter-spacing",
	"color"
], nf = [
	"text-transform",
	"text-align",
	"background-color",
	"border-radius",
	"box-shadow",
	"opacity",
	"gap",
	"row-gap",
	"column-gap",
	"width",
	"height",
	"max-width"
], rf = [
	"top",
	"right",
	"bottom",
	"left"
], af = 120, of = (e) => e.length > af ? `${e.slice(0, 119)}…` : e;
function sf(e) {
	let t = ["padding", "margin"].flatMap((e) => rf.map((t) => `${e}-${t}`)), n = Vl(e, [
		...tf,
		...nf,
		...t
	]), r = getComputedStyle(e), i = [], a = (t, n, a = !1) => {
		let o = r.getPropertyValue(t).trim(), s = n && (n.value.trim() === "inherit" || Tl(n, t)) ? null : n;
		if (s) {
			let n = s.value.trim();
			i.push({
				property: t,
				value: of(n),
				...o && o !== n ? { computed: of(o) } : {},
				source: ef(e, s)
			});
		} else a && o && i.push({
			property: t,
			value: of(o),
			source: { kind: "inherited" }
		});
	};
	for (let e of tf) a(e, n[e] ?? null, !0);
	for (let e of nf) {
		let t = n.gap, r = n[e];
		(e === "row-gap" || e === "column-gap") && t && r && r.value === t.value && cf(r, t) || a(e, r ?? null);
	}
	for (let e of ["padding", "margin"]) {
		let t = rf.map((t) => n[`${e}-${t}`] ?? null), r = t[0];
		r && t.every((e) => e && e.value === r.value && cf(e, r)) ? a(e, {
			...r,
			value: r.value
		}) : rf.forEach((n, r) => a(`${e}-${n}`, t[r] ?? null));
	}
	return i;
}
var cf = (e, t) => e.source === "inline" || t.source === "inline" ? e.source === t.source : e.source.selector === t.source.selector, lf = 150;
function uf(e = document) {
	return Qd(e).slice(0, lf);
}
// src/edits/changeSet.ts
function df(e, t = {}) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.changes({ unsent: t.unsent })) {
		if (t.only && !t.only(r)) continue;
		let { element: i, property: a, value: o, removal: s, widths: c, states: l, condition: u } = r, d = n.get(i);
		d || (d = {
			target: i.isConnected ? Gt(i) : r.target,
			changes: []
		}, n.set(i, d));
		let f = Ii(a);
		if (f) {
			let e = i.isConnected ? Ri(i, f) : r.from ?? null;
			(d.attributes ??= []).push({
				name: f,
				...e === null ? {} : { from: e },
				to: Pi(o)
			});
			continue;
		}
		let p = yt(a);
		if (p !== null) {
			let t = i.isConnected ? e.pageText(i, p) : r.from ?? "";
			(d.texts ??= []).push({
				from: Dt(t),
				to: Dt(o)
			});
			continue;
		}
		let m = s || !i.isConnected ? null : u ? lu(i, a, u, l, c) : c ? Kl(i, a, c, l) : Wl(i, a, l), h = s ? {
			property: a,
			from: s.from,
			to: "",
			removed: !0,
			source: s.source
		} : {
			property: a,
			from: m?.value ?? "",
			to: o,
			...m && { source: ef(i, m) },
			...m?.important && { important: !0 }
		};
		c && (h.widths = c), l?.length && (h.states = l), u && (h.condition = u);
		let g = s ? null : Yd(a, o);
		g && (h.equivalents = g), d.changes.push(h);
	}
	return hf(n), {
		id: t.id ?? `cs_${Date.now().toString(36)}`,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		page: {
			url: location.href,
			title: document.title,
			viewport: {
				width: window.innerWidth,
				height: window.innerHeight
			}
		},
		edits: [...n.values()],
		...pf([...n.values()])
	};
}
function ff() {
	let e = uf();
	return e.length ? { tokens: e } : {};
}
function pf(e) {
	let t = new Set(e.flatMap((e) => e.changes.flatMap((e) => [...e.to.matchAll(/var\(\s*(--[\w-]+)/g)].map((e) => e[1])))), n = Vu().filter((e) => e.source && t.has(e.name)).map((e) => ({
		variable: e.name,
		name: e.source?.name,
		value: e.value,
		file: e.source?.file,
		...e.source?.line ? { line: e.source.line } : {}
	}));
	return n.length ? { fileTokens: n } : {};
}
function mf(e, t, n = {}) {
	let r = [e, ...(n.others ?? []).filter((t) => t !== e)], i = (e) => t === "props" ? {} : { style: sf(e) }, [a, ...o] = r.map((e) => ({
		...Gt(e),
		...gf(e, r),
		...i(e)
	})), s = o.length ? { others: o } : {}, c = Ga(), l = {
		...n.attachments?.length ? { attachments: n.attachments } : {},
		...n.references?.length ? { references: n.references } : {}
	}, u = t === "props" ? Ie(e) : null, d = t === "comment" ? {
		kind: t,
		target: a,
		...s,
		breakpoints: c,
		thread: n.thread ?? []
	} : t === "props" ? {
		kind: t,
		target: a,
		...s,
		breakpoints: c,
		component: u?.component ?? a.source?.component ?? a.tag,
		current: u?.props ?? {},
		...u?.usedIn ? { usedIn: u.usedIn } : {},
		...l
	} : {
		kind: t,
		target: a,
		...s,
		breakpoints: c,
		...l
	};
	return {
		id: n.id ?? `cs_${Date.now().toString(36)}`,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		page: {
			url: location.href,
			title: document.title,
			viewport: {
				width: window.innerWidth,
				height: window.innerHeight
			}
		},
		edits: [],
		request: d,
		...t === "props" ? {} : ff(),
		...n.note?.trim() ? { note: n.note.trim() } : {}
	};
}
function hf(e) {
	let t = [...e.keys()];
	for (let [n, r] of e) n.isConnected && Object.assign(r.target, gf(n, t));
}
function gf(e, t) {
	if (!(e instanceof HTMLElement || e instanceof SVGElement)) return {};
	let n = Ea(e), r = n.elements.filter((e) => !t.includes(e)).length;
	return r ? {
		lookAlikes: r,
		...n.component ? { lookAlikesOf: n.component } : {}
	} : n.elements.length ? { everyCopy: n.component ? { of: n.component } : {} } : {};
}
async function _f(e) {
	try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {
		let t = document.createElement("textarea");
		t.value = e, t.setAttribute("readonly", ""), t.style.cssText = "position:fixed;top:0;left:0;opacity:0", document.body.append(t), t.select();
		let n = document.execCommand("copy");
		return t.remove(), n;
	}
}
// ../../node_modules/.pnpm/preact@11.2.0/node_modules/preact/hooks/dist/hooks.mjs
var vf, yf, bf, xf, Sf = Object.is, Cf = 0, wf = [], Tf = [], Ef = g, Df = Ef.__b, Of = Ef.__r, kf = Ef.diffed, Af = Ef.__c, jf = Ef.unmount, Mf = Ef.__;
function Nf(e, t) {
	Ef.__h && Ef.__h(yf, e, Cf || t), Cf = 0;
	var n = yf.__H || (yf.__H = {
		__: [],
		__h: []
	});
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function U(e) {
	return Cf = 1, Pf(Kf, e);
}
function Pf(e, t, n) {
	var r = Nf(vf++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : Kf(void 0, t), function(e) {
		var t = (r.__N || r.__)[0], n = r.t(t, e);
		Sf(t, n) || (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = yf, !yf.__f)) {
		yf.__f = !0;
		var i = yf.shouldComponentUpdate;
		yf.shouldComponentUpdate = function(e, t, n) {
			var r = this.__H;
			if (!r) return !0;
			var a = !1, o = this.props != e;
			if (r.__.some(function(e) {
				e.__N && (a = !0, Sf(e.__[0], e.__N[0]) || (o = !0));
			}), i) {
				var s = i.call(this, e, t, n);
				return a ? s || o : s;
			}
			return !a || o;
		};
	}
	return r.__;
}
function W(e, t) {
	var n = Nf(vf++, 3);
	!Ef.__s && Gf(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, yf.__H.__h.push(n));
}
function G(e, t) {
	var n = Nf(vf++, 4);
	!Ef.__s && Gf(n.__H, t) && (n.__P = !1, n.__ = e, n.u = t, yf.__h.push(n));
}
function K(e) {
	return Cf = 5, Ff(function() {
		return { current: e };
	}, []);
}
function Ff(e, t) {
	var n = Nf(vf++, 7);
	return Gf(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function If(e, t) {
	return Cf = 8, Ff(function() {
		return e;
	}, t);
}
function Lf(e) {
	var t = yf.context[e.__c], n = Nf(vf++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(yf)), t.props.value) : e.__;
}
function Rf() {
	var e = Nf(vf++, 11);
	if (!e.__) {
		for (var t = yf.__v; !t.__m && t.__;) t = t.__;
		var n = t.__m || (t.__m = [0, 0]);
		e.__ = "P" + n[0] + "-" + n[1]++;
	}
	return e.__;
}
function zf() {
	var e;
	do {
		for (; e = Tf.shift();) try {
			Uf(e);
		} catch (t) {
			Ef.__e(t, { __: (e = e.__P) && e.__v });
		}
		for (; e = wf.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(Uf), t.__h.some(Wf), t.__h = [];
			} catch (n) {
				t.__h = [], Ef.__e(n, e.__v);
			}
		}
	} while (Tf.length);
}
Ef.__b = function(e) {
	yf = null, Df && Df(e);
}, Ef.__ = function(e, t) {
	e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Mf && Mf(e, t);
}, Ef.__r = function(e) {
	Of && Of(e), vf = 0;
	var t = (yf = e.__c).__H;
	t && (bf == yf ? yf.__h = [] : (t.__h.some(Uf), t.__h.some(Wf), vf = 0), t.__h = [], t.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})), bf = yf;
}, Ef.diffed = function(e) {
	kf && kf(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && Hf(wf.push(t)), t.__H.__.some(function(e) {
		e.u && (e.__H = e.u);
	})), bf = yf = null;
}, Ef.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(Uf), e.__h = e.__h.filter(function(e) {
				return !e.__ || Wf(e);
			});
		} catch (t) {
			e.__h = [function() {
				throw t;
			}];
		}
	}), Af && Af(e, t);
}, Ef.unmount = function(e) {
	jf && jf(e);
	var t, n, r = e.__c;
	r && r.__H && (r.__H.__.some(function(r) {
		try {
			if (r.__P && r.__c) {
				if (n === void 0) {
					for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
					n &&= n.__c;
				}
				r.__P = n, Hf(Tf.push(r));
			} else Uf(r);
		} catch (e) {
			t = e;
		}
	}), r.__H = void 0, t && Ef.__e(t, r.__v));
};
var Bf = typeof requestAnimationFrame == "function";
function Vf(e) {
	var t, n = function() {
		clearTimeout(r), Bf && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	Bf && (t = requestAnimationFrame(n));
}
function Hf(e) {
	e != 1 && xf == Ef.requestAnimationFrame || ((xf = Ef.requestAnimationFrame) || Vf)(zf);
}
function Uf(e) {
	var t = yf, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), yf = t;
}
function Wf(e) {
	var t = yf;
	e.__c = e.__(), yf = t;
}
function Gf(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !Sf(t, e[n]);
	});
}
function Kf(e, t) {
	return typeof t == "function" ? t(e) : t;
}
// ../../node_modules/.pnpm/preact@11.2.0/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var qf = Symbol.for("pv"), Jf = 0;
Array.isArray;
function q(e, t, n, r, i, a) {
	t ||= {};
	var o, s, c = t;
	if ("ref" in c && typeof e != "function") for (s in c = {}, t) s == "ref" ? o = t[s] : c[s] = t[s];
	var l = {
		type: e,
		props: c,
		key: n,
		ref: o,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: qf,
		__v: --Jf,
		__i: -1,
		__u: 0
	};
	return (i || a) && (l.__source = i, l.__self = a), g.vnode && g.vnode(l), l;
}
// src/ui/components/Icon/Icon.tsx
var Yf = "M2.5 11.5H9.5C10.6046 11.5 11.5 10.6046 11.5 9.5V2.5C11.5 1.39543 10.6046 0.5 9.5 0.5L2.5 0.5C1.39543 0.5 0.5 1.39543 0.5 2.5V9.5C0.5 10.6046 1.39543 11.5 2.5 11.5Z", Xf = "M0 2.5C0 1.11929 1.11929 0 2.5 0H9.5C10.8807 0 12 1.11929 12 2.5V9.5C12 10.8807 10.8807 12 9.5 12H2.5C1.11929 12 0 10.8807 0 9.5V2.5Z", Zf = "M10.9209 11.5547C11.2911 11.6892 11.5 11.8394 11.5 12C11.5 12.5523 9.03757 13 6 13C2.96243 13 0.5 12.5523 0.5 12C0.5 11.8395 0.708467 11.6891 1.07812 11.5547C1.48196 11.8347 1.97138 12 2.5 12H9.5C10.0283 12 10.5172 11.8344 10.9209 11.5547Z", Qf = "M11.0454 4.58578L7.41421 0.954558C6.63316 0.173509 5.36683 0.17351 4.58579 0.954558L0.954566 4.58578C0.173518 5.36683 0.173518 6.63316 0.954567 7.41421L4.58579 11.0454C5.36683 11.8265 6.63317 11.8265 7.41421 11.0454L11.0454 7.4142C11.8265 6.63316 11.8265 5.36683 11.0454 4.58578Z", $f = (e, t = "var(--plt-color-accent)") => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	}), e.map(({ x: e, y: n, w: r = 2, h: i = 2 }) => /* @__PURE__ */ q("rect", {
		x: e,
		y: n,
		width: r,
		height: i,
		fill: t
	}, `${e},${n},${r},${i}`))] })
}), ep = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q("clipPath", {
			id: "plt-rounded-clip",
			children: /* @__PURE__ */ q("path", { d: Xf })
		}),
		/* @__PURE__ */ q("g", {
			"clip-path": "url(#plt-rounded-clip)",
			fill: "var(--plt-color-accent)",
			children: e
		}),
		/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		})
	] })
}), tp = {
	top: {
		x: 0,
		y: 0,
		w: 12,
		h: 2
	},
	right: {
		x: 10,
		y: 0,
		w: 2,
		h: 12
	},
	bottom: {
		x: 0,
		y: 10,
		w: 12,
		h: 2
	},
	left: {
		x: 0,
		y: 0,
		w: 2,
		h: 12
	}
}, np = {
	top: 0,
	right: 90,
	bottom: 180,
	left: 270
}, rp = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q("g", {
		transform: np[e] ? `rotate(${np[e]} 6 6)` : void 0,
		"stroke-linecap": "round",
		children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M0.5 2.5V9.5C0.5 10.6046 1.39543 11.5 2.5 11.5H9.5C10.6046 11.5 11.5 10.6046 11.5 9.5V2.5",
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M0.5 0.5H11.5",
			stroke: "var(--plt-color-accent)"
		})]
	})
}), ip = "M3 9H9V3H3V9ZM11 9.5L10.9922 9.65332C10.9205 10.3593 10.3593 10.9205 9.65332 10.9922L9.5 11H2.5L2.34668 10.9922C1.64069 10.9205 1.07949 10.3593 1.00781 9.65332L1 9.5V2.5C1 1.67157 1.67157 1 2.5 1H9.5C10.3284 1 11 1.67157 11 2.5V9.5Z", ap = "M1 2.5C1 1.67157 1.67157 1 2.5 1H9.5C10.3284 1 11 1.67157 11 2.5V3H1V2.5Z", op = {
	top: 0,
	right: 90,
	bottom: 180,
	left: 270
}, sp = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	}), /* @__PURE__ */ q("path", {
		d: ap,
		transform: op[e] ? `rotate(${op[e]} 6 6)` : void 0,
		fill: "var(--plt-color-accent)"
	})] })
}), cp = (e, t) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("g", {
		transform: e ? `rotate(${e} 6 6)` : void 0,
		stroke: "var(--plt-color-accent)",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		children: t
	}), /* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	})] })
}), lp = /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", { d: "M2.5 6H9.5" }), /* @__PURE__ */ q("path", { d: "M7.5 4L9.5 6L7.5 8" })] }), up = /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", { d: "M2.52148 9.4763L9.22123 2.77655" }), /* @__PURE__ */ q("path", { d: "M6.62866 2.54285H9.45709V5.37127" })] }), dp = /* @__PURE__ */ q(F, { children: [
	/* @__PURE__ */ q("path", { d: "M2.5 6H9.5" }),
	/* @__PURE__ */ q("path", { d: "M7.5 4L9.5 6L7.5 8" }),
	/* @__PURE__ */ q("path", { d: "M4.5 4L2.5 6L4.5 8" })
] }), fp = "M9 3V9H3V3H9ZM4 8H8V4H4V8Z", pp = (...e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [e.map((e) => {
		let { x: t, y: n, w: r, h: i } = tp[e];
		return /* @__PURE__ */ q("rect", {
			x: t,
			y: n,
			width: r,
			height: i,
			fill: "var(--plt-color-accent)"
		}, e);
	}), /* @__PURE__ */ q("path", {
		d: fp,
		fill: "var(--plt-color-contrast-high)",
		"fill-opacity": "0.2"
	})] })
}), mp = {
	top: {
		x: 5,
		y: 0,
		w: 2,
		h: 6
	},
	right: {
		x: 6,
		y: 5,
		w: 6,
		h: 2
	},
	bottom: {
		x: 5,
		y: 6,
		w: 2,
		h: 6
	},
	left: {
		x: 0,
		y: 5,
		w: 6,
		h: 2
	}
}, hp = (...e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	}), e.map((e) => {
		let { x: t, y: n, w: r, h: i } = mp[e];
		return /* @__PURE__ */ q("rect", {
			x: t,
			y: n,
			width: r,
			height: i,
			fill: "var(--plt-color-accent)"
		}, e);
	})] })
}), gp = {
	all: {
		cells: [
			{
				x: 0,
				y: 0,
				w: 4,
				h: 4
			},
			{
				x: 8,
				y: 0,
				w: 4,
				h: 4
			},
			{
				x: 0,
				y: 8,
				w: 4,
				h: 4
			},
			{
				x: 8,
				y: 8,
				w: 4,
				h: 4
			}
		],
		bars: [{
			x: 5,
			y: 0,
			w: 2,
			h: 12
		}, {
			x: 0,
			y: 5,
			w: 12,
			h: 2
		}]
	},
	row: {
		cells: [{
			x: 0,
			y: 0,
			w: 12,
			h: 4
		}, {
			x: 0,
			y: 8,
			w: 12,
			h: 4
		}],
		bars: [{
			x: 0,
			y: 5,
			w: 12,
			h: 2
		}]
	},
	column: {
		cells: [{
			x: 0,
			y: 0,
			w: 4,
			h: 12
		}, {
			x: 8,
			y: 0,
			w: 4,
			h: 12
		}],
		bars: [{
			x: 5,
			y: 0,
			w: 2,
			h: 12
		}]
	}
}, _p = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [gp[e].cells.map(({ x: e, y: t, w: n, h: r }) => /* @__PURE__ */ q("rect", {
		x: e,
		y: t,
		width: n,
		height: r,
		rx: 1,
		fill: "var(--plt-color-contrast-high)",
		"fill-opacity": "0.2"
	}, `${e},${t}`)), gp[e].bars.map(({ x: e, y: t, w: n, h: r }) => /* @__PURE__ */ q("rect", {
		x: e,
		y: t,
		width: n,
		height: r,
		fill: "var(--plt-color-accent)"
	}, `${e},${t},${n}`))] })
}), vp = "M9.5 0C10.8807 0 12 1.11929 12 2.5V3H11V2.5C11 1.67157 10.3284 1 9.5 1H2.5C1.67157 1 1 1.67157 1 2.5V9.5C1 10.3284 1.67157 11 2.5 11H9.5C10.3284 11 11 10.3284 11 9.5V9H12V9.5C12 10.8807 10.8807 12 9.5 12H2.5C1.11929 12 0 10.8807 0 9.5V2.5C0 1.11929 1.11929 0 2.5 0H9.5Z", yp = (e, t) => ({
	x: e,
	y: t,
	w: 3,
	h: 3
}), bp = (e, t, n) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [e.map(({ x: e, y: t, w: n, h: r }, i) => /* @__PURE__ */ q("rect", {
		x: e,
		y: t,
		width: n,
		height: r,
		fill: "var(--plt-color-accent)",
		opacity: [
			1,
			.66,
			.33
		][i]
	}, i)), /* @__PURE__ */ q("g", {
		opacity: "0.5",
		stroke: "var(--plt-color-contrast-high)",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		children: [/* @__PURE__ */ q("path", { d: t }), /* @__PURE__ */ q("path", { d: n })]
	})] })
}), xp = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	}), /* @__PURE__ */ q("g", {
		stroke: "var(--plt-color-accent)",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		children: [
			/* @__PURE__ */ q("path", { d: "M2.5 3.5H9.5" }),
			/* @__PURE__ */ q("path", { d: `M${e[0]} 6H${e[1]}` }),
			/* @__PURE__ */ q("path", { d: "M2.5 8.5H9.5" })
		]
	})] })
}), Sp = (e) => $f(e.map((e) => ({
	x: e,
	y: 5
}))), Cp = (e, t = 2) => $f(e.map((e) => ({
	x: 5,
	y: e,
	h: t
}))), wp = (e, t, n = 2, r = 4) => $f([{
	x: e,
	y: 3.5,
	w: n
}, {
	x: t,
	y: 6.5,
	w: r
}]), Tp = (e, t = 4, n) => $f([{
	x: 5,
	y: e,
	h: t
}], n), Ep = (e, t = 4, n) => $f([{
	x: e,
	y: 5,
	w: t
}], n), Dp = "var(--plt-color-contrast-low)", Op = (e, t, n = 2, r = 4) => $f([{
	x: 3.5,
	y: e,
	h: n
}, {
	x: 6.5,
	y: t,
	h: r
}]), kp = (e, t) => $f([{
	x: e,
	y: t
}]), Ap = {
	"top-left": "M5 0.5L2.5 0.5C1.39543 0.5 0.5 1.39543 0.5 2.5V5",
	"top-right": "M7 0.5L9.5 0.5C10.6046 0.5 11.5 1.39543 11.5 2.5V5",
	"bottom-right": "M7 11.5L9.5 11.5C10.6046 11.5 11.5 10.6046 11.5 9.5V7",
	"bottom-left": "M5 11.5L2.5 11.5C1.39543 11.5 0.5 10.6046 0.5 9.5V7"
}, jp = (e) => ({
	size: 12,
	body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
		opacity: "0.2",
		d: Yf,
		stroke: "var(--plt-color-contrast-high)"
	}), e.map((e) => /* @__PURE__ */ q("path", {
		d: Ap[e],
		stroke: "var(--plt-color-accent)"
	}, e))] })
}), Mp = (e, t) => ({
	size: 12,
	body: /* @__PURE__ */ q("text", {
		x: "6",
		y: "9.1",
		"text-anchor": "middle",
		style: {
			fill: t,
			fontFamily: "var(--plt-font-main)",
			fontSize: "8.5px",
			fontWeight: 500
		},
		children: e
	})
});
function Np(e) {
	return {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("rect", {
				opacity: "0.2",
				width: "12",
				height: "12",
				rx: "2.5",
				fill: e
			}),
			/* @__PURE__ */ q("rect", {
				opacity: "0.6",
				y: "4",
				width: "8",
				height: "8",
				rx: "2",
				fill: e
			}),
			/* @__PURE__ */ q("rect", {
				y: "8",
				width: "4",
				height: "4",
				rx: "1.25",
				fill: e
			})
		] })
	};
}
var Pp = {
	"chevron-down": {
		size: 8,
		body: /* @__PURE__ */ q("path", {
			d: "M2 3.5L4 5.5L6 3.5",
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})
	},
	check: {
		size: 8,
		body: /* @__PURE__ */ q("path", {
			d: "M1.5 4L3.25 6L6.5 1.5",
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})
	},
	close: {
		size: 8,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			children: [/* @__PURE__ */ q("path", { d: "M7 7L1 1" }), /* @__PURE__ */ q("path", { d: "M1 7L7 1" })]
		})
	},
	"close-small": {
		size: 8,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			children: [/* @__PURE__ */ q("path", { d: "M2 6L6 2" }), /* @__PURE__ */ q("path", { d: "M6 6L2 2" })]
		})
	},
	code: {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			fill: "currentColor",
			children: [/* @__PURE__ */ q("path", { d: "M7.81078 10.1891C7.61878 10.1891 7.42679 10.1161 7.28079 9.96908C6.98779 9.67608 6.98779 9.20108 7.28079 8.90808L10.1898 5.99908L7.28079 3.09008C6.98779 2.79708 6.98779 2.32208 7.28079 2.02908C7.57379 1.73608 8.04879 1.73608 8.34179 2.02908L11.7808 5.46808C12.0738 5.76108 12.0738 6.23608 11.7808 6.52908L8.34179 9.96808C8.19579 10.1141 8.00378 10.1881 7.81178 10.1881L7.81078 10.1891Z" }), /* @__PURE__ */ q("path", { d: "M4.18924 10.1891C3.99724 10.1891 3.80524 10.1161 3.65924 9.96905L0.220238 6.53005C-0.0727617 6.23705 -0.0727617 5.76205 0.220238 5.46905L3.65924 2.03005C3.95224 1.73705 4.42724 1.73705 4.72024 2.03005C5.01324 2.32305 5.01324 2.79805 4.72024 3.09105L1.81124 6.00005L4.72024 8.90905C5.01324 9.20205 5.01324 9.67705 4.72024 9.97005C4.57424 10.1161 4.38224 10.1901 4.19024 10.1901L4.18924 10.1891Z" })]
		})
	},
	similar: {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			fill: "currentColor",
			children: [/* @__PURE__ */ q("path", { d: "M0 4.5C0 2.01479 2.01479 0 4.5 0C5.3911 0 6.21114 0.267354 6.90137 0.704102C7.25124 0.925631 7.35523 1.38929 7.13379 1.73926C6.91227 2.08916 6.44861 2.19313 6.09863 1.97168C5.62893 1.67454 5.08478 1.5 4.5 1.5C2.84321 1.5 1.5 2.84321 1.5 4.5C1.5 5.08465 1.67434 5.63 1.97168 6.09863C2.19307 6.44816 2.08941 6.91088 1.74023 7.13281C1.39048 7.35473 0.926991 7.25112 0.705078 6.90137C0.266472 6.21003 0 5.38929 0 4.5Z" }), /* @__PURE__ */ q("path", { d: "M7.5 3C9.98528 3 12 5.01472 12 7.5C12 9.98528 9.98528 12 7.5 12C5.01472 12 3 9.98528 3 7.5C3 5.01472 5.01472 3 7.5 3ZM7.53906 5C7.12485 5 6.78906 5.33579 6.78906 5.75V6.75H5.78906C5.37502 6.7502 5.03906 7.08591 5.03906 7.5C5.03906 7.91409 5.37502 8.2498 5.78906 8.25H6.78906V9.25C6.78926 9.66404 7.12497 10 7.53906 10C7.95315 10 8.28886 9.66404 8.28906 9.25V8.25H9.28906C9.70328 8.25 10.0391 7.91421 10.0391 7.5C10.0391 7.08579 9.70328 6.75 9.28906 6.75H8.28906V5.75C8.28906 5.33579 7.95328 5 7.53906 5Z" })]
		})
	},
	warning: {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			fill: "currentColor",
			d: "m11.704,7.687L7.915,1.11C7.516.417,6.8.003,6,.003s-1.516.414-1.914,1.107L.296,7.687c-.399.692-.398,1.518,0,2.209s1.115,1.104,1.914,1.104h7.578c.799,0,1.515-.413,1.914-1.104s.4-1.518,0-2.209ZM5.25,3.5c0-.414.336-.75.75-.75s.75.336.75.75v2.75c0,.414-.336.75-.75.75s-.75-.336-.75-.75v-2.75Zm.75,6c-.482,0-.875-.393-.875-.875s.393-.875.875-.875.875.393.875.875-.393.875-.875.875Z"
		})
	},
	responsive: {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				d: "M3.25 4.5C3.66421 4.5 4 4.16421 4 3.75C4 3.33579 3.66421 3 3.25 3C2.83579 3 2.5 3.33579 2.5 3.75C2.5 4.16421 2.83579 4.5 3.25 4.5Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "M5.75 4.5C6.16421 4.5 6.5 4.16421 6.5 3.75C6.5 3.33579 6.16421 3 5.75 3C5.33579 3 5 3.33579 5 3.75C5 4.16421 5.33579 4.5 5.75 4.5Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("g", {
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				children: [
					/* @__PURE__ */ q("path", { d: "M0.75 9.25H11.25" }),
					/* @__PURE__ */ q("path", { d: "M2.5 7.5L0.75 9.25L2.5 11" }),
					/* @__PURE__ */ q("path", { d: "M9.5 7.5L11.25 9.25L9.5 11" }),
					/* @__PURE__ */ q("path", { d: "M11.25 5.5V3.25C11.25 2.14543 10.3546 1.25 9.25 1.25H2.75C1.64543 1.25 0.75 2.14543 0.75 3.25V5.5" })
				]
			})
		] })
	},
	thread: {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: "M1 6V10C1 10.5523 1.44772 11 2 11H6C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6Z",
			fill: "currentColor",
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})
	},
	xmark: {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			children: [/* @__PURE__ */ q("line", {
				x1: "2.25",
				y1: "9.75",
				x2: "9.75",
				y2: "2.25"
			}), /* @__PURE__ */ q("line", {
				x1: "9.75",
				y1: "9.75",
				x2: "2.25",
				y2: "2.25"
			})]
		})
	},
	variable: {
		size: 8,
		body: /* @__PURE__ */ q("path", {
			transform: "scale(0.6666667)",
			d: "M4.82227 0.316291C5.55065 -0.105404 6.44938 -0.105457 7.17773 0.316291L10.377 2.16883C11.0715 2.57118 11.499 3.31343 11.499 4.1161V7.88563C11.499 8.68827 11.0715 9.43057 10.377 9.83289L7.17773 11.6854C6.44941 12.1071 5.55062 12.1071 4.82227 11.6854L1.62305 9.83289C0.928242 9.43064 0.500041 8.68847 0.5 7.88563V4.1161C0.5 3.31323 0.928238 2.57111 1.62305 2.16883L4.82227 0.316291ZM6 4.00086C4.89543 4.00086 4 4.89629 4 6.00086C4.00006 7.10538 4.89547 8.00086 6 8.00086C7.10453 8.00086 7.99994 7.10538 8 6.00086C8 4.89629 7.10457 4.00086 6 4.00086Z",
			fill: "currentColor"
		})
	},
	images: {
		size: 8,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				d: "M2.275 0H1.225C0.548451 0 0 0.548451 0 1.225V2.275C0 2.95155 0.548451 3.5 1.225 3.5H2.275C2.95155 3.5 3.5 2.95155 3.5 2.275V1.225C3.5 0.548451 2.95155 0 2.275 0Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "M2.275 4.5H1.225C0.548451 4.5 0 5.04845 0 5.725V6.775C0 7.45155 0.548451 8 1.225 8H2.275C2.95155 8 3.5 7.45155 3.5 6.775V5.725C3.5 5.04845 2.95155 4.5 2.275 4.5Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "M6.775 0H5.725C5.04845 0 4.5 0.548451 4.5 1.225V2.275C4.5 2.95155 5.04845 3.5 5.725 3.5H6.775C7.45155 3.5 8 2.95155 8 2.275V1.225C8 0.548451 7.45155 0 6.775 0Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "M6.775 4.5H5.725C5.04845 4.5 4.5 5.04845 4.5 5.725V6.775C4.5 7.45155 5.04845 8 5.725 8H6.775C7.45155 8 8 7.45155 8 6.775V5.725C8 5.04845 7.45155 4.5 6.775 4.5Z",
				fill: "currentColor"
			})
		] })
	},
	stop: {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: "M3.75 11C2.23122 11 1 9.76878 1 8.25V3.75C1 2.23122 2.23122 1 3.75 1L8.25 1C9.76878 1 11 2.23122 11 3.75V8.25C11 9.76878 9.76878 11 8.25 11H3.75Z",
			fill: "currentColor"
		})
	},
	attach: {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: "m4.75,3.75v3.75c0,.69.56,1.25,1.25,1.25h0c.69,0,1.25-.56,1.25-1.25V3.25c0-1.381-1.119-2.5-2.5-2.5h0c-1.381,0-2.5,1.119-2.5,2.5v4.25c0,2.071,1.679,3.75,3.75,3.75h0c2.071,0,3.75-1.679,3.75-3.75v-3.75",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})
	},
	"arrow-up": {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			children: [/* @__PURE__ */ q("path", { d: "M6 11V1.25" }), /* @__PURE__ */ q("path", { d: "M9.25 4.25L6 1L2.75 4.25" })]
		})
	},
	"attach-add": {
		size: 18,
		body: /* @__PURE__ */ q("g", {
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			children: [/* @__PURE__ */ q("path", {
				d: "M13.75 1.75V6.75M16.25 4.25H11.25",
				stroke: "var(--plt-color-accent)"
			}), /* @__PURE__ */ q("path", {
				d: "M5.75,5v6.75c0,.828,.672,1.5,1.5,1.5h0c.828,0,1.5-.672,1.5-1.5V4.75c0-1.657-1.343-3-3-3h0c-1.657,0-3,1.343-3,3v7c0,2.485,2.015,4.5,4.5,4.5h0c2.485,0,4.5-2.015,4.5-4.5v-3",
				stroke: "currentColor"
			})]
		})
	},
	solved: {
		size: 8,
		body: /* @__PURE__ */ q("path", {
			d: "M1 4.8203L2.59198 7L7 1",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})
	},
	grip: {
		size: [10, 2],
		body: /* @__PURE__ */ q(F, { children: [
			1,
			5,
			9
		].map((e) => /* @__PURE__ */ q("circle", {
			cx: e,
			cy: 1,
			r: 1,
			fill: "currentColor"
		}, e)) })
	},
	select: {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				d: "m6.75,2h-2c-1.5166,0-2.75,1.2334-2.75,2.75v1.5c0,.4141.3359.75.75.75s.75-.3359.75-.75v-1.5c0-.6895.5605-1.25,1.25-1.25h2c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m11.25,3.5h2c.6895,0,1.25.5605,1.25,1.25v1.5c0,.4141.3359.75.75.75s.75-.3359.75-.75v-1.5c0-1.5166-1.2334-2.75-2.75-2.75h-2c-.4141,0-.75.3359-.75.75s.3359.75.75.75Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m6.75,14.5h-2c-.6895,0-1.25-.5605-1.25-1.25v-1.5c0-.4141-.3359-.75-.75-.75s-.75.3359-.75.75v1.5c0,1.5166,1.2334,2.75,2.75,2.75h2c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m16.2959,10.5693l-6.8545-2.5039q-.001,0-.002-.0005c-.3945-.1431-.8271-.0479-1.125.25s-.3936.7295-.249,1.1265l2.5049,6.8535c.1543.4243.5576.7056,1.0068.7056.0078,0,.0146-.0005.0215-.0005.459-.0093.8604-.3086,1-.7456l.8867-2.7686,2.7715-.8867c.4355-.1406.7344-.543.7432-1.0005.0088-.458-.2734-.8711-.7041-1.0293Z",
				fill: "currentColor"
			})
		] })
	},
	comment: {
		size: 18,
		body: /* @__PURE__ */ q("path", {
			d: "m9.1875,1.502c-1.9824-.0537-3.8535.7026-5.3003,2.1143-1.5171,1.4805-2.3872,3.5483-2.3872,5.6729v4.9609c0,1.2407,1.0078,2.25,2.2471,2.25h4.4766c2.4365,0,4.6426-.8862,6.2129-2.4951,1.377-1.4111,2.1089-3.2554,2.0615-5.1929-.0991-4.0005-3.3101-7.2114-7.3105-7.3101Z",
			fill: "currentColor"
		})
	},
	send: {
		size: 18,
		body: /* @__PURE__ */ q("path", {
			d: "M9,1C4.589,1,1,4.589,1,9s3.589,8,8,8,8-3.589,8-8S13.411,1,9,1Zm3.03,7.78c-.146,.146-.338,.22-.53,.22s-.384-.073-.53-.22l-1.22-1.22v4.689c0,.414-.336,.75-.75,.75s-.75-.336-.75-.75V7.561l-1.22,1.22c-.293,.293-.768,.293-1.061,0s-.293-.768,0-1.061l2.5-2.5c.293-.293,.768-.293,1.061,0l2.5,2.5c.293,.293,.293,.768,0,1.061Z",
			fill: "currentColor"
		})
	},
	busy: {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ q("path", { d: "M7.25 1.25C7.25 1.94036 6.69036 2.5 6 2.5C5.30964 2.5 4.75 1.94036 4.75 1.25C4.75 0.559644 5.30964 0 6 0C6.69036 0 7.25 0.559644 7.25 1.25Z" }),
				/* @__PURE__ */ q("path", {
					opacity: "0.5",
					d: "M7.25 10.75C7.25 11.4404 6.69036 12 6 12C5.30964 12 4.75 11.4404 4.75 10.75C4.75 10.0596 5.30964 9.5 6 9.5C6.69036 9.5 7.25 10.0596 7.25 10.75Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.75",
					d: "M10.75 7.25C10.0596 7.25 9.5 6.69036 9.5 6C9.5 5.30964 10.0596 4.75 10.75 4.75C11.4404 4.75 12 5.30964 12 6C12 6.69036 11.4404 7.25 10.75 7.25Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.25",
					d: "M1.25 7.25C0.559644 7.25 0 6.69036 0 6C0 5.30964 0.559644 4.75 1.25 4.75C1.94036 4.75 2.5 5.30964 2.5 6C2.5 6.69036 1.94036 7.25 1.25 7.25Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.13",
					d: "M3.52519 1.75736C4.01334 2.24551 4.01334 3.03697 3.52519 3.52513C3.03703 4.01328 2.24557 4.01328 1.75742 3.52513C1.26926 3.03697 1.26926 2.24551 1.75742 1.75736C2.24557 1.2692 3.03703 1.2692 3.52519 1.75736Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.63",
					d: "M10.2425 8.47487C10.7306 8.96303 10.7306 9.75449 10.2425 10.2426C9.75432 10.7308 8.96286 10.7308 8.4747 10.2426C7.98655 9.75449 7.98655 8.96303 8.4747 8.47487C8.96286 7.98672 9.75432 7.98672 10.2425 8.47487Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.88",
					d: "M10.2428 3.52512C9.75461 4.01328 8.96316 4.01328 8.475 3.52512C7.98685 3.03697 7.98685 2.24551 8.475 1.75736C8.96316 1.2692 9.75461 1.2692 10.2428 1.75736C10.7309 2.24551 10.7309 3.03697 10.2428 3.52512Z"
				}),
				/* @__PURE__ */ q("path", {
					opacity: "0.38",
					d: "M3.525 10.2426C3.03684 10.7308 2.24539 10.7308 1.75723 10.2426C1.26907 9.75448 1.26907 8.96303 1.75723 8.47487C2.24539 7.98672 3.03684 7.98672 3.525 8.47487C4.01315 8.96303 4.01315 9.75448 3.525 10.2426Z"
				})
			]
		})
	},
	"ai-developer": {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("mask", {
				id: "plt-developer-eyes",
				maskUnits: "userSpaceOnUse",
				x: "0",
				y: "0",
				width: "18",
				height: "18",
				children: [/* @__PURE__ */ q("rect", {
					width: "18",
					height: "18",
					fill: "white"
				}), /* @__PURE__ */ q("g", {
					class: "dev-eyes",
					fill: "black",
					children: [/* @__PURE__ */ q("circle", {
						cx: "7",
						cy: "6",
						r: "1"
					}), /* @__PURE__ */ q("circle", {
						cx: "10.5",
						cy: "6",
						r: "1"
					})]
				})]
			}),
			/* @__PURE__ */ q("path", {
				d: "m13.5,4.5h-.5v-.75c0-1.5166-1.2334-2.75-2.75-2.75h-4.5c-1.5166,0-2.75,1.2334-2.75,2.75v.75h-.5c-.4141,0-.75.3359-.75.75s.3359.75.75.75h.5v.25c0,1.5166,1.2334,2.75,2.75,2.75h4.5c1.5166,0,2.75-1.2334,2.75-2.75v-.25h.5c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75Z",
				fill: "currentColor",
				mask: "url(#plt-developer-eyes)"
			}),
			/* @__PURE__ */ q("path", {
				d: "m1.9521,14.75c-.1426,0-.2861-.0405-.4141-.125-.3452-.2285-.4395-.6943-.2104-1.0396,1.4883-2.2451,3.9824-3.5854,6.6719-3.5854.4141,0,.75.3359.75.75s-.3359.75-.75.75c-2.1855,0-4.2119,1.0894-5.4219,2.9146-.144.2178-.3828.3354-.6255.3354Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				class: "dev-laptop",
				d: "m17.5288,11.5688c-.2319-.3564-.6235-.5688-1.0483-.5688h-5.4058c-.4951,0-.9443.2925-1.1426.7422l-1.6702,3.7578h-2.5124c-.4141,0-.75.3359-.75.75s.3359.75.75.75h9.1748c.4941,0,.9429-.2915,1.1426-.7422l1.5562-3.5005c.1724-.3882.1372-.8325-.0942-1.1885Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("g", {
				fill: "currentColor",
				children: [
					/* @__PURE__ */ q("g", {
						transform: "translate(12.2 2.95) scale(.9)",
						children: /* @__PURE__ */ q("path", {
							class: "dev-spark",
							style: {
								animationDuration: "2.6s",
								animationDelay: "-0.4s"
							},
							d: "M2.342 4.974L3.605 5.395L4.026 6.658C4.094 6.862 4.286 7 4.501 7C4.716 7 4.907 6.862 4.976 6.658L5.397 5.395L6.66 4.974C6.864 4.906 7.002 4.715 7.002 4.5C7.002 4.285 6.864 4.094 6.66 4.026L5.397 3.605L4.976 2.342C4.839 1.934 4.164 1.934 4.027 2.342L3.606 3.605L2.343 4.026C2.139 4.094 2.001 4.285 2.001 4.5C2.001 4.715 2.138 4.906 2.342 4.974Z"
						})
					}),
					/* @__PURE__ */ q("g", {
						transform: "translate(-3.125 5.875) scale(.75)",
						children: /* @__PURE__ */ q("path", {
							class: "dev-spark",
							style: {
								animationDuration: "3.4s",
								animationDelay: "-1.9s"
							},
							d: "M2.342 4.974L3.605 5.395L4.026 6.658C4.094 6.862 4.286 7 4.501 7C4.716 7 4.907 6.862 4.976 6.658L5.397 5.395L6.66 4.974C6.864 4.906 7.002 4.715 7.002 4.5C7.002 4.285 6.864 4.094 6.66 4.026L5.397 3.605L4.976 2.342C4.839 1.934 4.164 1.934 4.027 2.342L3.606 3.605L2.343 4.026C2.139 4.094 2.001 4.285 2.001 4.5C2.001 4.715 2.138 4.906 2.342 4.974Z"
						})
					}),
					/* @__PURE__ */ q("circle", {
						class: "dev-spark",
						style: {
							animationDuration: "1.9s",
							animationDelay: "-1.2s"
						},
						cx: "1.25",
						cy: "1.75",
						r: ".75"
					})
				]
			})
		] })
	},
	loader: {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("circle", {
				cx: "9",
				cy: "2.75",
				r: "1.75",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "15.25",
				cy: "9",
				r: "1.75",
				opacity: ".75",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "9",
				cy: "15.25",
				r: "1.75",
				opacity: ".5",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "2.75",
				cy: "9",
				r: "1.75",
				opacity: ".25",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m13.4194,6.3296c.4482,0,.896-.1704,1.2373-.5117.6821-.6821.6821-1.7925,0-2.4746-.6826-.6826-1.792-.6826-2.4746,0-.6821.6821-.6821,1.7925,0,2.4746.3413.3413.7891.5117,1.2373.5117Z",
				opacity: ".88",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m12.1821,12.1821c-.6821.6821-.6821,1.7925,0,2.4746.3413.3413.7891.5117,1.2373.5117s.896-.1704,1.2373-.5117c.6821-.6821.6821-1.7925,0-2.4746-.6826-.6826-1.792-.6826-2.4746,0Z",
				opacity: ".63",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m3.3433,12.1821c-.6821.6821-.6821,1.7925,0,2.4746.3413.3413.7891.5117,1.2373.5117s.896-.1704,1.2373-.5117c.6821-.6821.6821-1.7925,0-2.4746-.6826-.6826-1.792-.6826-2.4746,0Z",
				opacity: ".38",
				fill: "currentColor"
			}),
			/* @__PURE__ */ q("path", {
				d: "m3.3433,3.3433c-.6821.6821-.6821,1.7925,0,2.4746.3413.3413.7891.5117,1.2373.5117s.896-.1704,1.2373-.5117c.6821-.6821.6821-1.7925,0-2.4746-.6826-.6826-1.792-.6826-2.4746,0Z",
				opacity: ".13",
				fill: "currentColor"
			})
		] })
	},
	hide: {
		size: 18,
		body: /* @__PURE__ */ q("path", {
			d: "M16.6085 7.51709C15.547 5.64359 13.1476 3 9.00008 3C4.85258 3 2.45318 5.64359 1.39218 7.51709C0.865777 8.44579 0.865777 9.55421 1.39168 10.4829C2.45318 12.3564 4.85258 15 9.00008 15C13.1476 15 15.547 12.3564 16.608 10.4829C17.1344 9.55471 17.1344 8.44579 16.6085 7.51709ZM9.00008 12C7.34328 12 6.00008 10.6569 6.00008 9C6.00008 7.3431 7.34328 6 9.00008 6C10.6569 6 12.0001 7.3431 12.0001 9C12.0001 10.6569 10.657 12 9.00008 12Z",
			fill: "currentColor"
		})
	},
	power: {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			d: "M9,16.5c-4.136,0-7.5-3.364-7.5-7.5,0-2.634,1.35-5.028,3.61-6.404,.352-.215,.814-.103,1.03,.25,.216,.354,.104,.815-.251,1.031-1.81,1.102-2.89,3.017-2.89,5.123,0,3.309,2.691,6,6,6s6-2.691,6-6c0-2.106-1.08-4.021-2.89-5.123-.354-.215-.467-.677-.251-1.031,.216-.354,.678-.466,1.03-.25,2.261,1.376,3.61,3.77,3.61,6.404,0,4.136-3.364,7.5-7.5,7.5Z",
			fill: "currentColor"
		}), /* @__PURE__ */ q("path", {
			d: "M9,9c-.414,0-.75-.336-.75-.75V1.75c0-.414,.336-.75,.75-.75s.75,.336,.75,.75v6.5c0,.414-.336,.75-.75,.75Z",
			fill: "currentColor"
		})] })
	},
	copy: {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			d: "M3.5 12.8828V7.75C3.5 5.4067 5.4067 3.5 7.75 3.5H12.8829C12.554 2.3494 11.5048 1.5 10.25 1.5H4.25C2.7334 1.5 1.5 2.7334 1.5 4.25V10.25C1.5 11.5049 2.3494 12.5542 3.5 12.8828Z",
			fill: "currentColor",
			"data-color": "color-2"
		}), /* @__PURE__ */ q("path", {
			d: "M13.75 5H7.75C6.23122 5 5 6.23122 5 7.75V13.75C5 15.2688 6.23122 16.5 7.75 16.5H13.75C15.2688 16.5 16.5 15.2688 16.5 13.75V7.75C16.5 6.23122 15.2688 5 13.75 5Z",
			fill: "currentColor"
		})] })
	},
	copied: {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: "m1.76,7.004l2.25,3L10.24,1.746",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			pathLength: 1
		})
	},
	brush: {
		size: 18,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			d: "m15.835,15.0092l-.6263-4.5093h0s-12.4174.0001-12.4174.0001l-.6262,4.5088c-.0693.501.0811,1.0078.4131,1.3896.333.3823.8135.6016,1.3203.6016h1.3456l.6235-3.5781h.6948l.5374,3.5781h3.8003l.5374-3.5781h.6948l.6235,3.5781h1.3458c.5068,0,.9873-.2192,1.3203-.6016.332-.3818.4824-.8887.4131-1.3892Z",
			fill: "currentColor"
		}), /* @__PURE__ */ q("path", {
			d: "m15.0698,9l-.1196-.8608c-.167-1.208-1.1279-2.1724-2.335-2.3447l-1.6514-.2358.2295-2.395c.0596-.6167-.1455-1.2339-.5625-1.6924-.834-.918-2.4277-.918-3.2617,0-.417.4585-.6221,1.0757-.5625,1.6924l.2295,2.395-1.6504.2358c-1.208.1724-2.1689,1.1367-2.3359,2.3442l-.1196.8613h12.1396Z",
			fill: "currentColor"
		})] })
	},
	"border-solid": {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: "M1 6H11",
			"stroke-linecap": "round",
			stroke: "currentColor"
		})
	},
	"border-dashed": {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			children: [
				/* @__PURE__ */ q("path", { d: "M1 6H3" }),
				/* @__PURE__ */ q("path", { d: "M5 6H7" }),
				/* @__PURE__ */ q("path", { d: "M9 6H11" })
			]
		})
	},
	"border-dotted": {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			fill: "currentColor",
			children: [
				/* @__PURE__ */ q("circle", {
					cx: "1",
					cy: "5.5",
					r: "0.5"
				}),
				/* @__PURE__ */ q("circle", {
					cx: "3",
					cy: "5.5",
					r: "0.5"
				}),
				/* @__PURE__ */ q("circle", {
					cx: "5",
					cy: "5.5",
					r: "0.5"
				}),
				/* @__PURE__ */ q("circle", {
					cx: "7",
					cy: "5.5",
					r: "0.5"
				}),
				/* @__PURE__ */ q("circle", {
					cx: "9",
					cy: "5.5",
					r: "0.5"
				}),
				/* @__PURE__ */ q("circle", {
					cx: "11",
					cy: "5.5",
					r: "0.5"
				})
			]
		})
	},
	"border-double": {
		size: 12,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			children: [/* @__PURE__ */ q("path", { d: "M1 4.5H11" }), /* @__PURE__ */ q("path", { d: "M1 7.5H11" })]
		})
	},
	plus: {
		size: 8,
		body: /* @__PURE__ */ q("g", {
			stroke: "currentColor",
			"stroke-linecap": "round",
			children: [/* @__PURE__ */ q("path", { d: "M4 0.5V7.5" }), /* @__PURE__ */ q("path", { d: "M7.50488 3.99512L0.504883 3.99512" })]
		})
	},
	"mask-custom": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: Yf,
				stroke: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: Xf,
				fill: "url(#plt-mask-custom-fade)"
			}),
			/* @__PURE__ */ q("defs", { children: /* @__PURE__ */ q("linearGradient", {
				id: "plt-mask-custom-fade",
				x1: "6",
				y1: "0",
				x2: "6",
				y2: "12",
				gradientUnits: "userSpaceOnUse",
				children: [/* @__PURE__ */ q("stop", { "stop-color": "var(--plt-color-contrast-high)" }), /* @__PURE__ */ q("stop", {
					offset: "1",
					"stop-color": "var(--plt-color-contrast-high)",
					"stop-opacity": "0"
				})]
			}) })
		] })
	},
	"mask-none": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M2.5 9.5L9.5 2.5",
			stroke: "var(--plt-color-red)",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		})] })
	},
	"bg-image": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: "M9.5 0H2.5C1.11929 0 0 1.11929 0 2.5V9.5C0 10.8807 1.11929 12 2.5 12H9.5C10.8807 12 12 10.8807 12 9.5V2.5C12 1.11929 10.8807 0 9.5 0Z",
				fill: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M11.2676 0.732422C11.72 1.18483 12 1.80964 12 2.5V9.5C12 10.8807 10.8807 12 9.5 12H2.5C1.80964 12 1.18483 11.72 0.732422 11.2676L11.2676 0.732422Z",
				fill: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M3.5 5C4.32843 5 5 4.32843 5 3.5C5 2.67157 4.32843 2 3.5 2C2.67157 2 2 2.67157 2 3.5C2 4.32843 2.67157 5 3.5 5Z",
				fill: "var(--plt-color-accent)"
			})
		] })
	},
	"bg-custom": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: "M9.5 0H2.5C1.11929 0 0 1.11929 0 2.5V9.5C0 10.8807 1.11929 12 2.5 12H9.5C10.8807 12 12 10.8807 12 9.5V2.5C12 1.11929 10.8807 0 9.5 0Z",
				fill: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M11.2676 0.732422C11.72 1.18483 12 1.80964 12 2.5V9.5C12 10.8807 10.8807 12 9.5 12H2.5C1.80964 12 1.18483 11.72 0.732422 11.2676L11.2676 0.732422Z",
				fill: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M3.5 5C4.32843 5 5 4.32843 5 3.5C5 2.67157 4.32843 2 3.5 2C2.67157 2 2 2.67157 2 3.5C2 4.32843 2.67157 5 3.5 5Z",
				fill: "var(--plt-color-contrast-high)"
			})
		] })
	},
	"mask-to-right": cp(0, lp),
	"mask-to-bottom": cp(90, lp),
	"mask-to-left": cp(180, lp),
	"mask-to-top": cp(270, lp),
	"mask-to-top-right": cp(0, up),
	"mask-to-bottom-right": cp(90, up),
	"mask-to-bottom-left": cp(180, up),
	"mask-to-top-left": cp(270, up),
	"mask-left-and-right": cp(0, dp),
	"mask-top-and-bottom": cp(90, dp),
	"padding-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			d: ip,
			fill: "var(--plt-color-accent)"
		}), /* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		})] })
	},
	"padding-top": sp("top"),
	"padding-right": sp("right"),
	"padding-bottom": sp("bottom"),
	"padding-left": sp("left"),
	"border-all": {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			d: Yf,
			stroke: "var(--plt-color-accent)"
		})
	},
	"border-top": rp("top"),
	"border-right": rp("right"),
	"border-bottom": rp("bottom"),
	"border-left": rp("left"),
	"margin-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				d: fp,
				fill: "var(--plt-color-contrast-high)",
				"fill-opacity": "0.2"
			}),
			/* @__PURE__ */ q("mask", {
				id: "plt-margin-all-ring",
				fill: "white",
				children: /* @__PURE__ */ q("path", { d: Xf })
			}),
			/* @__PURE__ */ q("path", {
				d: Xf,
				"stroke-width": "4",
				stroke: "var(--plt-color-accent)",
				mask: "url(#plt-margin-all-ring)"
			})
		] })
	},
	"margin-top": pp("top"),
	"margin-right": pp("right"),
	"margin-bottom": pp("bottom"),
	"margin-left": pp("left"),
	"inset-all": hp("top", "right", "bottom", "left"),
	"inset-top": hp("top"),
	"inset-right": hp("right"),
	"inset-bottom": hp("bottom"),
	"inset-left": hp("left"),
	"gap-all": _p("all"),
	"gap-row": _p("row"),
	"gap-column": _p("column"),
	"flex-row": bp([
		{
			x: 0,
			y: 3,
			w: 2,
			h: 2
		},
		{
			x: 3,
			y: 3,
			w: 2,
			h: 2
		},
		{
			x: 6,
			y: 3,
			w: 2,
			h: 2
		}
	], "M0.5 8H11.5", "M10 6.5L11.5 8L10 9.5"),
	"flex-row-reverse": bp([
		{
			x: 10,
			y: 3,
			w: 2,
			h: 2
		},
		{
			x: 7,
			y: 3,
			w: 2,
			h: 2
		},
		{
			x: 4,
			y: 3,
			w: 2,
			h: 2
		}
	], "M0.5 8H11.5", "M2 6.5L0.5 8L2 9.5"),
	"flex-col": bp([
		{
			x: 0,
			y: 1,
			w: 7,
			h: 2
		},
		{
			x: 0,
			y: 4.5,
			w: 7,
			h: 2
		},
		{
			x: 0,
			y: 8,
			w: 7,
			h: 2
		}
	], "M10 0.5L10 11.5", "M11.5 10L10 11.5L8.5 10"),
	"flex-col-reverse": bp([
		{
			x: 0,
			y: 9,
			w: 7,
			h: 2
		},
		{
			x: 0,
			y: 5.5,
			w: 7,
			h: 2
		},
		{
			x: 0,
			y: 2,
			w: 7,
			h: 2
		}
	], "M10 0.5L10 11.5", "M8.5 2L10 0.5L11.5 2"),
	"flex-nowrap": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [[
			1,
			5,
			9
		].map((e) => /* @__PURE__ */ q("rect", {
			x: e,
			y: 4.5,
			width: 3,
			height: 3,
			fill: "var(--plt-color-accent)"
		}, e)), /* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: vp,
			fill: "var(--plt-color-contrast-high)"
		})] })
	},
	"flex-wrap": $f([
		yp(1, 2.5),
		yp(5, 2.5),
		yp(1, 6.5)
	]),
	"flex-wrap-reverse": $f([
		yp(1, 6.5),
		yp(5, 6.5),
		yp(1, 2.5)
	]),
	"text-transform-uppercase": Mp("AG", "var(--plt-color-accent)"),
	"text-transform-lowercase": Mp("ag", "var(--plt-color-accent)"),
	"text-transform-capitalize": Mp("Ag", "var(--plt-color-accent)"),
	"text-transform-none": Mp("Ag", "var(--plt-color-contrast-low)"),
	"corners-all": jp([
		"top-left",
		"top-right",
		"bottom-right",
		"bottom-left"
	]),
	"corner-top-left": jp(["top-left"]),
	"corner-top-right": jp(["top-right"]),
	"corner-bottom-right": jp(["bottom-right"]),
	"corner-bottom-left": jp(["bottom-left"]),
	"rotate-angle": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("circle", {
			cx: "6",
			cy: "6",
			r: "5.5",
			stroke: "var(--plt-color-contrast-high)",
			"stroke-opacity": "0.2"
		}), /* @__PURE__ */ q("path", {
			d: "M6 4V2.5",
			stroke: "var(--plt-color-accent)",
			"stroke-linecap": "round"
		})] })
	},
	"rotate-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M1 3C1 1.89543 1.89543 1 3 1H9C10.1046 1 11 1.89543 11 3V9C11 10.1046 10.1046 11 9 11H3C1.89543 11 1 10.1046 1 9V3Z",
			fill: "var(--plt-color-accent)"
		}), /* @__PURE__ */ q("path", {
			d: Qf,
			fill: "var(--plt-color-accent)"
		})] })
	},
	"rotate-x": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M8.4605 2C9.08576 2 9.64545 2.38786 9.86499 2.97331L11.74 7.97332C12.1077 8.95394 11.3828 10 10.3355 10H1.6645C0.617191 10 -0.107728 8.95394 0.260007 7.97332L2.13501 2.97331C2.35455 2.38786 2.91423 2 3.5395 2H8.4605Z",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M0.5 5.5H11.5",
			"stroke-linecap": "round",
			stroke: "var(--plt-color-accent)"
		})] })
	},
	"rotate-y": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M2 3.5395C2 2.91424 2.38786 2.35455 2.97331 2.13501L7.97332 0.260008C8.95394 -0.107727 10 0.617192 10 1.6645L10 10.3355C10 11.3828 8.95394 12.1077 7.97332 11.74L2.97332 9.86499C2.38786 9.64545 2 9.08577 2 8.4605L2 3.5395Z",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M5.5 11.5L5.5 0.500001",
			"stroke-linecap": "round",
			stroke: "var(--plt-color-accent)"
		})] })
	},
	"rotate-z": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Qf,
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("circle", {
			cx: "6",
			cy: "6",
			r: "0.75",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"transform-custom": Np("var(--plt-color-contrast-high)"),
	"transform-default": Np("var(--plt-color-accent)"),
	"skew-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			x: "1",
			y: "1",
			width: "10",
			height: "10",
			rx: "1.5",
			fill: "var(--plt-color-accent)"
		}), /* @__PURE__ */ q("path", {
			d: "M2.88141 3.35576C2.95607 3.1318 3.1318 2.95607 3.35576 2.88141L10.577 0.474341C11.1633 0.278901 11.7211 0.836707 11.5257 1.42303L9.11859 8.64424C9.04393 8.8682 8.8682 9.04393 8.64424 9.11859L1.42302 11.5257C0.836704 11.7211 0.278902 11.1633 0.474342 10.577L2.88141 3.35576Z",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"skew-x": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			x: "1",
			y: "1",
			width: "10",
			height: "10",
			rx: "1.5",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M3.74856 1.62861C3.90042 1.24895 4.26813 1 4.67703 1H10.523C11.2304 1 11.7142 1.71453 11.4514 2.37139L8.25144 10.3714C8.09958 10.751 7.73187 11 7.32297 11H1.47703C0.769569 11 0.285811 10.2855 0.548556 9.62861L3.74856 1.62861Z",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"skew-y": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			x: "1",
			y: "1",
			width: "10",
			height: "10",
			rx: "1.5",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M10.3714 8.25144C10.751 8.09958 11 7.73187 11 7.32297L11 1.47703C11 0.769569 10.2855 0.285811 9.62861 0.548557L1.62861 3.74856C1.24895 3.90042 1 4.26813 1 4.67703L1 10.523C1 11.2304 1.71453 11.7142 2.37139 11.4514L10.3714 8.25144Z",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"translate-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			y: "2",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-accent)"
		}), /* @__PURE__ */ q("rect", {
			x: "4",
			y: "2",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"translate-x": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			y: "2",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("rect", {
			x: "4",
			y: "2",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"translate-y": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			x: "2",
			y: "4",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("rect", {
			x: "2",
			width: "8",
			height: "8",
			rx: "1.67",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"translate-z": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			width: "12",
			height: "12",
			rx: "2.5",
			fill: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("rect", {
			x: "3",
			y: "3",
			width: "6",
			height: "6",
			rx: "1.25",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"scale-all": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("rect", {
			opacity: "0.2",
			width: "12",
			height: "12",
			rx: "2.5",
			fill: "var(--plt-color-accent)"
		}), /* @__PURE__ */ q("rect", {
			x: "3",
			y: "3",
			width: "6",
			height: "6",
			rx: "1.25",
			fill: "var(--plt-color-accent)"
		})] })
	},
	"scale-x": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("rect", {
				opacity: "0.2",
				y: "1",
				width: "12",
				height: "10",
				rx: "2",
				fill: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M2.5 6H9.5",
				"stroke-linecap": "round",
				stroke: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M8.25 4.25L10 6L8.25 7.75",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				stroke: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M3.75 4.25L2 6L3.75 7.75",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				stroke: "var(--plt-color-accent)"
			})
		] })
	},
	"scale-y": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("rect", {
				opacity: "0.2",
				x: "1",
				width: "10",
				height: "12",
				rx: "2",
				fill: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M6 2.5V9.5",
				"stroke-linecap": "round",
				stroke: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M4.25 8.25L6 10L7.75 8.25",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				stroke: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M4.25 3.75L6 2L7.75 3.75",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				stroke: "var(--plt-color-accent)"
			})
		] })
	},
	"shadow-outer": {
		size: [12, 13],
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: Zf,
			fill: "var(--plt-color-accent)",
			"fill-opacity": "0.5"
		})] })
	},
	"shadow-outer-ring": {
		size: 14,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M3.5 12.5H10.5C11.6046 12.5 12.5 11.6046 12.5 10.5V3.5C12.5 2.39543 11.6046 1.5 10.5 1.5L3.5 1.5C2.39543 1.5 1.5 2.39543 1.5 3.5V10.5C1.5 11.6046 2.39543 12.5 3.5 12.5Z",
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			opacity: "0.5",
			d: "M3.5 13.5H10.5C12.1569 13.5 13.5 12.1569 13.5 10.5V3.5C13.5 1.84315 12.1569 0.5 10.5 0.5L3.5 0.5C1.84315 0.5 0.5 1.84315 0.5 3.5V10.5C0.5 12.1569 1.84315 13.5 3.5 13.5Z",
			stroke: "var(--plt-color-accent)"
		})] })
	},
	"shadow-inset": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: "M9.5 1H2.5C1.67157 1 1 1.67157 1 2.5V3H11V2.5C11 1.67157 10.3284 1 9.5 1Z",
			fill: "var(--plt-color-accent)",
			"fill-opacity": "0.5"
		})] })
	},
	"shadow-inset-ring": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			opacity: "0.5",
			d: "M2.5 10.5H9.5C10.0523 10.5 10.5 10.0523 10.5 9.5V2.5C10.5 1.94772 10.0523 1.5 9.5 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V9.5C1.5 10.0523 1.94772 10.5 2.5 10.5Z",
			stroke: "var(--plt-color-accent)"
		})] })
	},
	"shadow-custom": {
		size: [12, 13],
		body: /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: Yf,
			stroke: "var(--plt-color-contrast-high)"
		}), /* @__PURE__ */ q("path", {
			d: Zf,
			fill: "var(--plt-color-contrast-high)",
			"fill-opacity": "0.5"
		})] })
	},
	"object-fit-cover": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				d: "M9.71967 2.28033C10.1921 1.80786 11 2.14248 11 2.81066V9.5C11 10.3284 10.3284 11 9.5 11H2.81066C2.14248 11 1.80786 10.1921 2.28033 9.71967L9.71967 2.28033Z",
				fill: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "2.5",
				cy: "2.5",
				r: "1.5",
				fill: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: Yf,
				stroke: "var(--plt-color-contrast-high)"
			})
		] })
	},
	"object-fit-fill": ep(/* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("path", { d: "M12 0V12H0L12 0Z" }), /* @__PURE__ */ q("ellipse", {
		cx: "2.75",
		cy: "1.75",
		rx: "2.5",
		ry: "1.5"
	})] })),
	"object-fit-none": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: Yf,
				stroke: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M6.14645 1.85355C6.46143 1.53857 7 1.76165 7 2.20711V6.5C7 6.77614 6.77614 7 6.5 7H2.20711C1.76165 7 1.53857 6.46143 1.85355 6.14645L6.14645 1.85355Z",
				fill: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "2",
				cy: "2",
				r: "1",
				fill: "var(--plt-color-accent)"
			})
		] })
	},
	"bg-size-custom": {
		size: 12,
		body: /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q("path", {
				opacity: "0.2",
				d: Yf,
				stroke: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M6.14645 1.85355C6.46143 1.53857 7 1.76165 7 2.20711V6.5C7 6.77614 6.77614 7 6.5 7H2.20711C1.76165 7 1.53857 6.46143 1.85355 6.14645L6.14645 1.85355Z",
				fill: "var(--plt-color-contrast-high)"
			}),
			/* @__PURE__ */ q("circle", {
				cx: "2",
				cy: "2",
				r: "1",
				fill: "var(--plt-color-contrast-high)"
			})
		] })
	},
	"object-fit-scale-down": ep(/* @__PURE__ */ q("path", { d: "M3 3H9V9H3V3Z" })),
	"object-fit-contain": ep(/* @__PURE__ */ q("path", { d: "M3 1H9V11H3V1Z" })),
	"object-top-left": kp(2, 2),
	"object-top": kp(5, 2),
	"object-top-right": kp(8, 2),
	"object-left": kp(2, 5),
	"object-center": kp(5, 5),
	"object-right": kp(8, 5),
	"object-bottom-left": kp(2, 8),
	"object-bottom": kp(5, 8),
	"object-bottom-right": kp(8, 8),
	"object-custom": $f([{
		x: 3,
		y: 0,
		w: 1,
		h: 12
	}, {
		x: 0,
		y: 3,
		w: 12,
		h: 1
	}]),
	"justify-start": Sp([0, 3]),
	"justify-end": Sp([7, 10]),
	"justify-center": Sp([3.5, 6.5]),
	"justify-between": Sp([0, 10]),
	"justify-around": Sp([2, 8]),
	"justify-evenly": Sp([8 / 3, 2 + 16 / 3]),
	"align-start": Op(0, 0),
	"align-center": Op(5, 4),
	"align-end": Op(10, 8),
	"align-stretch": Op(0, 0, 12, 12),
	"align-baseline": Op(5, 3),
	"align-content-start": Cp([0, 3]),
	"align-content-end": Cp([7, 10]),
	"align-content-center": Cp([3.5, 6.5]),
	"align-content-between": Cp([0, 10]),
	"align-content-around": Cp([2, 8]),
	"align-content-evenly": Cp([8 / 3, 2 + 16 / 3]),
	"align-content-stretch": Cp([0, 6.5], 5.5),
	"justify-items-start": wp(0, 0),
	"justify-items-center": wp(5, 4),
	"justify-items-end": wp(10, 8),
	"justify-items-stretch": wp(0, 0, 12, 12),
	"align-self-auto": Tp(4, 4, Dp),
	"justify-self-auto": Ep(4, 4, Dp),
	"align-self-start": Tp(0),
	"align-self-center": Tp(4),
	"align-self-end": Tp(8),
	"align-self-stretch": Tp(0, 12),
	"justify-self-start": Ep(0),
	"justify-self-center": Ep(4),
	"justify-self-end": Ep(8),
	"justify-self-stretch": Ep(0, 12),
	"text-align-left": xp([2.5, 6]),
	"text-align-center": xp([4.05859, 7.55859]),
	"text-align-right": xp([6, 9.5]),
	"text-align-justify": xp([2.5, 9.5]),
	"layout-empty": {
		size: 12,
		body: /* @__PURE__ */ q("path", {
			opacity: "0.2",
			d: "M9.5 0C10.8807 0 12 1.11929 12 2.5V9.5C12 10.8807 10.8807 12 9.5 12H2.5C1.11929 12 0 10.8807 0 9.5V2.5C0 1.11929 1.11929 0 2.5 0H9.5ZM1.85449 10.8516C2.05028 10.9452 2.26847 11 2.5 11H9.5C9.73122 11 9.94894 10.945 10.1445 10.8516L6 6.70703L1.85449 10.8516ZM1.14746 1.85449C1.0539 2.05019 1 2.26862 1 2.5V9.5C1 9.73107 1.05413 9.94904 1.14746 10.1445L5.29297 6L1.14746 1.85449ZM6.70703 6L10.8516 10.1445C10.945 9.94894 11 9.73122 11 9.5V2.5C11 2.26847 10.9452 2.05028 10.8516 1.85449L6.70703 6ZM2.5 1C2.26862 1 2.05019 1.0539 1.85449 1.14746L6 5.29297L10.1445 1.14746C9.94904 1.05413 9.73107 1 9.5 1H2.5Z",
			fill: "var(--plt-color-contrast-high)"
		})
	}
};
function J({ name: e, class: t }) {
	let n = Pp[e];
	if (!n) return null;
	let { size: r, body: i } = n, [a, o] = typeof r == "number" ? [r, r] : r;
	return /* @__PURE__ */ q("svg", {
		class: t ? `icon ${t}` : "icon",
		width: a,
		height: o,
		viewBox: `0 0 ${a} ${o}`,
		fill: "none",
		"aria-hidden": "true",
		children: i
	});
}
// src/ui/components/PropertyLabel/PropertyLabel.tsx
function Fp({ children: e }) {
	return /* @__PURE__ */ q("p", {
		class: "property-label",
		children: e
	});
}
// src/ui/components/PropertyRow/PropertyRow.tsx
function Y({ label: e, children: t, action: n, class: r, ...i }) {
	return /* @__PURE__ */ q("div", {
		...i,
		class: r ? `property-row ${r}` : "property-row",
		"data-action": n ? "" : void 0,
		children: [
			/* @__PURE__ */ q(Fp, { children: e }),
			/* @__PURE__ */ q("div", {
				class: "values",
				children: t
			}),
			n && /* @__PURE__ */ q("div", {
				class: "action",
				children: n
			})
		]
	});
}
// src/ui/px.ts
var X = (e) => `${e}px`, Ip = 0, Lp = -Infinity;
function Rp(e = Date.now()) {
	return Ip > 0 || e - Lp < 400 ? 0 : 400;
}
function zp() {
	Ip++;
}
function Bp(e = Date.now()) {
	Ip = Math.max(0, Ip - 1), Lp = e;
}
var Vp = /* @__PURE__ */ new Set();
function Hp(e) {
	return Vp.add(e), () => Vp.delete(e);
}
function Up(e) {
	for (let t of Vp) t !== e && t();
}
// src/ui/components/Tooltip/Tooltip.tsx
var Wp = 8, Gp = 4;
function Kp(e, t, { side: n, align: r, gap: i }, a = {
	width: window.innerWidth,
	height: window.innerHeight
}) {
	let o = r === "start" ? e.left : r === "end" ? e.right - t.width : (e.left + e.right) / 2 - t.width / 2, s = n === "top" ? e.top - i - t.height : e.bottom + i, c = (e, t) => Math.max(Wp, Math.min(e, t - Wp));
	return {
		left: c(o, a.width - t.width),
		top: c(s, a.height - t.height)
	};
}
function qp(e) {
	try {
		return e.matches(":focus-visible");
	} catch {
		return !1;
	}
}
function Jp(e) {
	let t = e.getAttribute("style");
	e.style.cssText = "position: fixed; left: 0; top: 0; right: auto; bottom: auto; margin: 0; translate: none";
	let { left: n, top: r } = e.getBoundingClientRect(), i = {
		width: e.offsetWidth,
		height: e.offsetHeight
	};
	return t === null ? e.removeAttribute("style") : e.setAttribute("style", t), {
		left: n,
		top: r,
		...i
	};
}
function Yp({ text: e, detail: t, shortcut: n, aside: r, side: i = "top", align: a = "center", gap: o, forceOpen: s = !1, block: c = !1, onEnter: l, children: u }) {
	let [d, f] = U(!1), [p, m] = U(!1), h = K(!1), g = K(!1), _ = K(!1), v = K(void 0), y = (t, n = !1) => {
		if (clearTimeout(v.current), h.current || !e) return;
		let r = () => {
			h.current = !0, zp(), m(n), f(!0), n && Up(x.current);
		};
		t > 0 ? v.current = setTimeout(r, t) : r();
	}, b = () => {
		g.current || _.current || (clearTimeout(v.current), h.current && (h.current = !1, Bp(), m(!1), f(!1)));
	}, x = K(() => {
		h.current || m(!0);
	});
	W(() => Hp(x.current), []);
	let S = K(null), C = K(null), [w, T] = U(null), E = (d || s) && !!e, D = {
		text: e,
		detail: t,
		shortcut: n,
		aside: r
	}, O = K(null), k = K(E);
	k.current = E, E && (O.current = D);
	let A = E ? D : O.current ?? D;
	return G(() => {
		if (!E) return;
		let e = () => {
			let e = S.current?.getBoundingClientRect(), t = C.current;
			if (!e || !t) return;
			let n = Jp(t), r = Kp(e, n, {
				side: i,
				align: a,
				gap: o ?? Gp
			}), s = {
				left: r.left - n.left,
				top: r.top - n.top
			};
			T((e) => e && Math.abs(e.left - s.left) < .5 && Math.abs(e.top - s.top) < .5 ? e : s);
		};
		return e(), window.addEventListener("scroll", e, !0), window.addEventListener("resize", e), () => {
			window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e);
		};
	}, [
		E,
		e,
		t,
		i,
		a,
		o
	]), W(() => {
		e && g.current && y(Rp());
	}, [!e]), W(() => () => {
		clearTimeout(v.current), h.current && Bp();
	}, []), /* @__PURE__ */ q("span", {
		ref: S,
		class: "tooltip-anchor",
		"data-block": c || void 0,
		onPointerEnter: (e) => {
			if (e.pointerType === "touch") return;
			g.current = !0, l?.();
			let t = Rp();
			y(t, t === 0);
		},
		onPointerLeave: () => {
			g.current = !1, b();
		},
		onFocusIn: (e) => {
			qp(e.target) && (_.current = !0, y(0));
		},
		onFocusOut: () => {
			_.current = !1, b();
		},
		children: [u, /* @__PURE__ */ q("span", {
			ref: C,
			class: "tooltip",
			"data-side": i,
			"data-align": a === "center" ? void 0 : a,
			"data-open": E || void 0,
			"data-instant": p || void 0,
			"data-detail": A.detail ? "" : void 0,
			onTransitionEnd: () => {
				k.current || (O.current = null);
			},
			style: w ? {
				position: "fixed",
				left: X(w.left),
				top: X(w.top),
				right: "auto",
				bottom: "auto",
				margin: "0",
				translate: "none"
			} : o === void 0 ? void 0 : i === "top" ? { marginBottom: X(o) } : { marginTop: X(o) },
			"aria-hidden": "true",
			children: A.detail ? /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("span", {
				class: "title",
				children: A.text
			}), /* @__PURE__ */ q("span", {
				class: "detail",
				children: A.detail
			})] }) : A.shortcut || A.aside ? /* @__PURE__ */ q(F, { children: [A.text, /* @__PURE__ */ q("span", {
				class: "shortcut",
				children: A.shortcut || A.aside
			})] }) : A.text
		})]
	});
}
// src/ui/components/ScrollThumb/ScrollThumb.tsx
var Xp = 4, Zp = 20, Qp = 800;
function $p({ scrollTop: e, scrollHeight: t, clientHeight: n }) {
	let r = t - n;
	if (r < 1) return null;
	let i = n - 8, a = Math.max(Zp, i * n / t), o = Math.min(1, Math.max(0, e / r));
	return {
		top: Xp + (i - a) * o,
		height: a
	};
}
function em({ target: e, axis: t = "y" }) {
	let n = t === "x", [r, i] = U({
		scrollTop: 0,
		scrollHeight: 0,
		clientHeight: 0
	}), [a, o] = U(!1), [s, c] = U(!1), [l, u] = U(!1), d = K(void 0);
	G(() => {
		let t = e.current;
		if (!t) return;
		let r = () => {
			let e = n ? {
				scrollTop: t.scrollLeft,
				scrollHeight: t.scrollWidth,
				clientHeight: t.clientWidth
			} : {
				scrollTop: t.scrollTop,
				scrollHeight: t.scrollHeight,
				clientHeight: t.clientHeight
			};
			i((t) => t.scrollTop === e.scrollTop && t.scrollHeight === e.scrollHeight && t.clientHeight === e.clientHeight ? t : e);
		}, a = () => {
			r(), c(!0), clearTimeout(d.current), d.current = setTimeout(() => c(!1), Qp);
		};
		r(), t.addEventListener("scroll", a, { passive: !0 });
		let s = t.parentElement, l = () => o(!0), u = () => o(!1);
		s?.addEventListener("pointerenter", l), s?.addEventListener("pointerleave", u);
		let f, p;
		if (typeof ResizeObserver < "u") {
			f = new ResizeObserver(r);
			let e = () => {
				f?.disconnect(), f?.observe(t);
				for (let e of t.children) f?.observe(e);
			};
			e(), typeof MutationObserver < "u" && (p = new MutationObserver(() => {
				e(), r();
			}), p.observe(t, { childList: !0 }));
		}
		return () => {
			t.removeEventListener("scroll", a), s?.removeEventListener("pointerenter", l), s?.removeEventListener("pointerleave", u), f?.disconnect(), p?.disconnect(), clearTimeout(d.current);
		};
	}, [e.current, t]), W(() => () => clearTimeout(d.current), []);
	let f = K(null), p = $p(r);
	if (!p) return null;
	let m = (e) => {
		e.button === 0 && (e.preventDefault(), f.current = {
			y: n ? e.clientX : e.clientY,
			scrollTop: r.scrollTop
		}, e.currentTarget.setPointerCapture?.(e.pointerId), u(!0));
	}, h = (t) => {
		let i = e.current, a = f.current;
		if (!i || !a) return;
		let o = r.clientHeight - 8 - p.height, s = r.scrollHeight - r.clientHeight, c = a.scrollTop + ((n ? t.clientX : t.clientY) - a.y) * s / o;
		o > 0 && (n ? i.scrollLeft = c : i.scrollTop = c);
	}, g = () => {
		f.current = null, u(!1);
	};
	return /* @__PURE__ */ q("div", {
		class: "scroll-thumb",
		"aria-hidden": "true",
		"data-visible": a || s || l ? "" : void 0,
		"data-dragging": l ? "" : void 0,
		"data-axis": t,
		style: n ? {
			left: X(p.top),
			width: X(p.height)
		} : {
			top: X(p.top),
			height: X(p.height)
		},
		onPointerDown: m,
		onPointerMove: h,
		onPointerUp: g,
		onPointerCancel: g
	});
}
// src/dom/reveal.ts
function tm(e, t, n, r = {
	left: 0,
	top: 0
}) {
	return {
		x: nm(e.left - r.left, e.right - r.left, t.width, n),
		y: nm(e.top - r.top, e.bottom - r.top, t.height, n)
	};
}
function nm(e, t, n, r) {
	return e >= 0 && t <= n ? 0 : r === "center" ? Math.round((e + t) / 2 - n / 2) : e < 0 || t - e > n ? Math.round(e) : Math.round(t - n);
}
function rm(e, t, n = "y") {
	if (!e || !t) return;
	let r = e.getBoundingClientRect(), i = getComputedStyle(e), a = (e) => parseFloat(i[`padding${e}`]) || 0, o = {
		left: r.left + a("Left"),
		top: r.top + a("Top"),
		width: r.width - a("Left") - a("Right"),
		height: r.height - a("Top") - a("Bottom")
	}, { x: s, y: c } = tm(t.getBoundingClientRect(), {
		width: o.width,
		height: o.height
	}, "nearest", o);
	c && (e.scrollTop += c), s && n === "both" && (e.scrollLeft += s);
}
function im(e, t = "nearest", n = !1) {
	let { x: r, y: i } = tm(e.getBoundingClientRect(), {
		width: window.innerWidth,
		height: window.innerHeight
	}, t);
	if (!r && !i) return Promise.resolve();
	let a = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, o = n && !a;
	return window.scrollBy({
		left: r,
		top: i,
		behavior: o ? "smooth" : "auto"
	}), o ? new Promise((e) => {
		let t = () => {
			clearTimeout(n), window.removeEventListener("scrollend", t), e();
		}, n = setTimeout(t, 700);
		window.addEventListener("scrollend", t);
	}) : Promise.resolve();
}
// src/ui/useCloseOnScroll.ts
function am(e, t, n) {
	let r = K(n);
	r.current = n, W(() => {
		if (!t) return;
		let n = (t) => {
			let n = e.current;
			n && t.composedPath().includes(n) || t.target instanceof HTMLInputElement || t.target instanceof HTMLTextAreaElement || r.current();
		}, i = e.current?.getRootNode(), a = i instanceof ShadowRoot ? i : null;
		return window.addEventListener("scroll", n, !0), a?.addEventListener("scroll", n, !0), () => {
			window.removeEventListener("scroll", n, !0), a?.removeEventListener("scroll", n, !0);
		};
	}, [t]);
}
// src/ui/components/PropertySelect/PropertySelect.tsx
var om = 4, sm = 8, cm = 500;
function lm({ value: e, options: t, label: n, triggerRef: r, onChange: i, onTab: a, clearable: o = !0, iconFor: s, hintFor: c, placeholder: l = "Select", iconOnly: u = !1, separateFrom: d }) {
	let f = [
		...o ? [""] : [],
		...e && !t.includes(e) ? [e] : [],
		...t
	], p = K(null), m = r ?? p, h = K(null), g = Rf(), _ = (e) => `${g}-option-${e}`, [v, y] = U(!1), [b, x] = U(0), [S, C] = U(null), w = () => {
		x(Math.max(0, f.indexOf(e))), C(null), y(!0);
	}, T = () => y(!1);
	am(h, v, T);
	let E = (t) => {
		T();
		let n = f[t];
		n !== void 0 && n !== e && i(n);
	};
	G(() => {
		if (!v || S || !m.current || !h.current) return;
		let t = h.current, n = m.current.getBoundingClientRect(), r = t.querySelector(`[data-index="${Math.max(0, f.indexOf(e))}"]`), i = (e, t) => e && t ? t.getBoundingClientRect().left - e.getBoundingClientRect().left : 0, a = Math.max(0, i(r, r?.querySelector(".label")) - i(m.current, m.current.querySelector(".value"))), o = n.width + a + 8;
		t.style.minWidth = X(o), rm(t, r), C({
			minWidth: o,
			...dm({
				trigger: n,
				menu: {
					width: t.offsetWidth,
					height: t.offsetHeight
				},
				optionTop: (r?.offsetTop ?? om) - t.scrollTop,
				labelShift: a,
				viewport: {
					width: window.innerWidth,
					height: window.innerHeight
				}
			})
		});
	}, [v, S]), W(() => {
		v && rm(h.current, h.current?.querySelector(`[data-index="${b}"]`));
	}, [v, b]), W(() => {
		if (v) return window.addEventListener("resize", T), () => window.removeEventListener("resize", T);
	}, [v]);
	let D = K({
		text: "",
		at: 0
	}), O = (t) => {
		let n = Date.now(), r = (n - D.current.at < cm ? D.current.text : "") + t.toLowerCase();
		D.current = {
			text: r,
			at: n
		};
		let a = um(f, r, v ? b : Math.max(0, f.indexOf(e)));
		a < 0 || (v ? x(a) : f[a] !== e && i(f[a]));
	}, k = (e) => e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey && !e.altKey, A = /* @__PURE__ */ q("button", {
		ref: m,
		type: "button",
		class: "trigger field-box",
		role: "combobox",
		"aria-label": n,
		"aria-haspopup": "listbox",
		"aria-expanded": v,
		"aria-controls": v ? `${g}-menu` : void 0,
		"aria-activedescendant": v ? _(b) : void 0,
		onClick: () => v ? T() : w(),
		onKeyDown: (t) => {
			if (t.key === "Tab") {
				t.preventDefault(), T(), a?.(t.shiftKey ? -1 : 1);
				return;
			}
			if (!v) {
				t.key === "Enter" || t.key === " " || t.key === "ArrowDown" || t.key === "ArrowUp" ? (t.preventDefault(), w()) : (t.key === "Backspace" || t.key === "Delete") && e && o ? (t.preventDefault(), i("")) : k(t) && (t.preventDefault(), O(t.key));
				return;
			}
			let n = f.length - 1;
			if (t.key === "ArrowDown") x((e) => Math.min(n, e + 1));
			else if (t.key === "ArrowUp") x((e) => Math.max(0, e - 1));
			else if (t.key === "Home") x(0);
			else if (t.key === "End") x(n);
			else if (t.key === "Enter" || t.key === " ") E(b);
			else if (t.key === "Escape") t.stopPropagation(), T();
			else if (k(t)) O(t.key);
			else return;
			t.preventDefault();
		},
		onBlur: T,
		children: [
			s && /* @__PURE__ */ q("span", {
				class: "option-icon",
				children: s(e)
			}),
			u ? null : e ? /* @__PURE__ */ q("span", {
				class: "value",
				children: [/* @__PURE__ */ q("span", {
					class: "text",
					children: e
				}), c?.(e) && /* @__PURE__ */ q("span", {
					class: "hint",
					children: c(e)
				})]
			}) : /* @__PURE__ */ q("span", {
				class: "value placeholder",
				children: l
			}),
			!u && /* @__PURE__ */ q(J, {
				name: "chevron-down",
				class: "chevron"
			})
		]
	});
	return /* @__PURE__ */ q("div", {
		class: "property-select",
		"data-icon-only": u || void 0,
		children: [u ? /* @__PURE__ */ q(Yp, {
			text: v ? "" : e || l,
			block: !0,
			children: A
		}) : A, v && /* @__PURE__ */ q("div", {
			class: "menu",
			style: S ? {
				left: X(S.left),
				top: X(S.top),
				minWidth: X(S.minWidth)
			} : { visibility: "hidden" },
			onMouseDown: (e) => e.preventDefault(),
			children: [/* @__PURE__ */ q("div", {
				ref: h,
				id: `${g}-menu`,
				class: "menu-list",
				role: "listbox",
				"aria-label": n,
				children: f.map((t, n) => [t === d && n > 0 && /* @__PURE__ */ q("div", {
					class: "separator",
					role: "separator"
				}, `${t}-separator`), /* @__PURE__ */ q("div", {
					id: _(n),
					class: "option",
					role: "option",
					"aria-selected": t === e,
					"data-index": n,
					"data-active": n === b || void 0,
					onPointerMove: () => x(n),
					onClick: () => E(n),
					children: [/* @__PURE__ */ q("span", {
						class: "check",
						children: t === e && /* @__PURE__ */ q(J, { name: "check" })
					}), /* @__PURE__ */ q("span", {
						class: "content",
						children: [s && /* @__PURE__ */ q("span", {
							class: "option-icon",
							children: s(t)
						}), /* @__PURE__ */ q("span", {
							class: t ? "label" : "label placeholder",
							children: [/* @__PURE__ */ q("span", {
								class: "text",
								children: t || "Select"
							}), t && c?.(t) && /* @__PURE__ */ q("span", {
								class: "hint",
								children: c(t)
							})]
						})]
					})]
				}, t || "\0")])
			}), /* @__PURE__ */ q(em, { target: h })]
		})]
	});
}
function um(e, t, n) {
	if (!t) return -1;
	let r = t[0], i = [...t].every((e) => e === r), a = i ? r : t, o = i ? n + 1 : n;
	for (let t = 0; t < e.length; t++) {
		let n = (o + t) % e.length, r = e[n];
		if (r && r.startsWith(a)) return n;
	}
	return -1;
}
function dm({ trigger: e, menu: t, optionTop: n, labelShift: r = 0, viewport: i }) {
	let a = (e, t) => Math.max(sm, Math.min(e, t));
	return {
		left: a(e.left - om - r, i.width - sm - t.width),
		top: a(e.top - n, i.height - sm - t.height)
	};
}
// src/editors/declared.ts
function Z(e, t) {
	return e.declared?.[t] ?? e.element.style.getPropertyValue(t);
}
function fm(e, t) {
	return !!e.mixed?.has(t);
}
function pm(e, t) {
	return !!e.reset?.has(t);
}
function mm(e, t) {
	return pm(e, t) ? Z(e, t) : "";
}
var hm = "Mixed";
function gm(e, t) {
	return e.page?.[t] ?? Z(e, t);
}
function _m(e, t) {
	return !!e.own?.has(t);
}
// src/editors/keyword/KeywordEditor.tsx
function vm({ property: e, config: t, ...n }) {
	let { onChange: r, focusRequest: i, onTabOut: a, onReturnToSearch: o } = n, s = mm(n, e), c = s ? "" : Z(n, e), l = K(null);
	G(() => {
		i && l.current?.focus();
	}, [i]);
	let { icons: u } = t, d = t.name ?? e;
	return /* @__PURE__ */ q(Y, {
		label: d,
		children: /* @__PURE__ */ q(lm, {
			value: c,
			options: t.options,
			label: d,
			placeholder: fm(n, e) ? hm : s || void 0,
			triggerRef: l,
			iconFor: u ? (e) => {
				let t = u[e];
				return t ? /* @__PURE__ */ q(J, { name: t }) : null;
			} : void 0,
			onChange: (t) => t !== c && r(e, t),
			onTab: (e) => a ? a(e) : o?.()
		})
	});
}
function Q(e) {
	let { property: t, options: n, icons: r, name: i, ...a } = e, o = {
		options: n,
		icons: r,
		name: i
	};
	return {
		id: t,
		properties: [t],
		component: (e) => /* @__PURE__ */ q(vm, {
			...e,
			property: t,
			config: o
		}),
		...a
	};
}
// src/editors/align/AlignContentEditor.tsx
var ym = Q({
	property: "align-content",
	label: "Align content",
	options: xo,
	icons: {
		"": "layout-empty",
		start: "align-content-start",
		end: "align-content-end",
		center: "align-content-center",
		"space-between": "align-content-between",
		"space-around": "align-content-around",
		"space-evenly": "align-content-evenly",
		stretch: "align-content-stretch"
	},
	aliases: [
		"content-start",
		"content-end",
		"content-center",
		"content-between",
		"content-around",
		"content-evenly",
		"content-stretch"
	]
}), bm = Q({
	property: "align-items",
	label: "Align items",
	options: yo,
	icons: {
		"": "layout-empty",
		start: "align-start",
		center: "align-center",
		end: "align-end",
		stretch: "align-stretch",
		baseline: "align-baseline"
	},
	aliases: [
		"items-start",
		"items-center",
		"items-end",
		"items-stretch",
		"items-baseline"
	]
}), xm = Q({
	property: "align-self",
	label: "Align self",
	options: So,
	icons: {
		"": "layout-empty",
		auto: "align-self-auto",
		start: "align-self-start",
		center: "align-self-center",
		end: "align-self-end",
		stretch: "align-self-stretch",
		baseline: "align-baseline"
	},
	aliases: [
		"self-auto",
		"self-start",
		"self-center",
		"self-end",
		"self-stretch",
		"self-baseline"
	]
}), Sm = Q({
	property: "justify-self",
	label: "Justify self",
	options: Co,
	icons: {
		"": "layout-empty",
		auto: "justify-self-auto",
		start: "justify-self-start",
		center: "justify-self-center",
		end: "justify-self-end",
		stretch: "justify-self-stretch"
	},
	aliases: [
		"justify-self-auto",
		"justify-self-start",
		"justify-self-center",
		"justify-self-end",
		"justify-self-stretch"
	]
}), Cm = Q({
	property: "mix-blend-mode",
	label: "Mix blend mode",
	options: ts,
	aliases: ["mix-blend"]
}), wm = Q({
	property: "background-blend-mode",
	name: "bg-blend-mode",
	label: "Background blend mode",
	options: es,
	aliases: ["bg-blend", "bg-blend-mode"]
}), Tm = Q({
	property: "box-sizing",
	label: "Box sizing",
	options: Ho,
	aliases: ["box-border", "box-content"]
}), Em = null;
function Dm(e) {
	Em = e;
}
function Om(e) {
	Em?.play(e);
}
// src/ui/components/ScrubHandle/ScrubHandle.tsx
function km(e) {
	let t = /^(-?\d*\.?\d+)(deg|turn|rad|grad)$/i.exec(e.trim());
	if (!t) return null;
	let n = Number(t[1]), r = t[2].toLowerCase();
	return r === "deg" ? n : r === "turn" ? n * 360 : r === "rad" ? n * 180 / Math.PI : n * .9;
}
function Am({ degrees: e }) {
	let t = 5.5, n = Math.abs(e) >= 360 ? Math.sign(e) * 360 : e, r = n * Math.PI / 180, i = 8 + t * Math.sin(r), a = 8 - t * Math.cos(r);
	return /* @__PURE__ */ q("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 16 16",
		fill: "none",
		children: [
			/* @__PURE__ */ q("circle", {
				cx: "8",
				cy: "8",
				r: t,
				stroke: "var(--plt-color-contrast-high)",
				"stroke-opacity": "0.2"
			}),
			Math.abs(n) >= 360 ? /* @__PURE__ */ q("circle", {
				cx: "8",
				cy: "8",
				r: t,
				stroke: "var(--plt-color-accent)"
			}) : n !== 0 && /* @__PURE__ */ q("path", {
				d: `M8 2.5A${t} ${t} 0 ${+(Math.abs(n) > 180)} ${+(n > 0)} ${i} ${a}`,
				stroke: "var(--plt-color-accent)"
			}),
			/* @__PURE__ */ q("path", {
				d: "M8 6V4.5",
				stroke: "var(--plt-color-contrast-high)",
				"stroke-linecap": "round",
				transform: `rotate(${e} 8 8)`
			})
		]
	});
}
var jm = {
	width: 8,
	height: 16
}, Mm = jm.height / 2, Nm = 8, Pm = 22, Fm = 35, Im = Pm / 3, Lm = Pm * 1.5, Rm = .55;
function zm(e) {
	let t = Math.abs(e) * Im;
	return Math.sign(e) * Lm * (1 - 1 / (t * Rm / Lm + 1));
}
function Bm(e) {
	return Math.min(420, 180 + Math.abs(e) * 7);
}
function Vm(e) {
	let t = e - 1;
	return 1 + 2.4 * t * t * t + 1.4 * t * t;
}
var Hm = 120;
function Um(e) {
	return 1 - (1 - e) ** 3;
}
var Wm = 18, Gm = 0, Km = 25;
function qm(e, t, n) {
	return e === null ? t && n.now !== n.before : e >= Km || n.now !== n.clicked;
}
function Jm(e, t) {
	return e !== null && !t;
}
function Ym() {
	try {
		return matchMedia("(prefers-reduced-motion: reduce)").matches;
	} catch {
		return !1;
	}
}
function Xm({ onStart: e, onScrub: t, degrees: n }) {
	let r = Rf(), [i, a] = U(0), o = K(0), s = K(0), c = K(null), l = () => a(o.current + s.current), u = K({
		onStart: e,
		onScrub: t,
		degrees: n
	});
	u.current = {
		onStart: e,
		onScrub: t,
		degrees: n
	};
	let d = K(null);
	W(() => () => {
		d.current?.(), c.current !== null && cancelAnimationFrame(c.current);
	}, []);
	let f = () => {
		c.current !== null && cancelAnimationFrame(c.current), c.current = null;
	}, p = (e = "spring") => {
		f();
		let t = s.current;
		if (!t || Ym() || typeof requestAnimationFrame != "function") return s.current = 0, l();
		let n = e === "spring" ? Bm(t) : Hm, r = e === "spring" ? Vm : Um, i = performance.now(), a = (e) => {
			let o = Math.min(1, (e - i) / n);
			s.current = t * (1 - r(o)), l(), c.current = o < 1 ? requestAnimationFrame(a) : null;
		};
		c.current = requestAnimationFrame(a);
	}, m = (e) => {
		if (e.button !== 0 || d.current || (e.preventDefault(), !u.current.onStart())) return;
		let t = e.currentTarget;
		try {
			t.setPointerCapture?.(e.pointerId);
		} catch {}
		f(), o.current += s.current, s.current = 0;
		let n = e.pointerId, r = e.clientY, i = {}, a = 0, c = o.current, m = u.current.degrees, h = 0, g = Math.round(o.current / Pm), _ = g, v = e.timeStamp, y = !1, b = (e) => {
			if (e.pointerId !== n) return;
			let t = r - e.clientY, s = e.shiftKey ? 10 : 1, d = Math.trunc(t / 1) * s;
			e.shiftKey && m != null && (d = Math.round((m + d) / 45) * 45 - m);
			let f = null;
			if (d !== a) {
				a = d;
				let t = u.current.onScrub(a, i, e.shiftKey);
				h = typeof t == "number" ? t * 1 / s : 0, h || (f = e.timeStamp - v, v = e.timeStamp);
			}
			o.current = c + t * Im, l();
			let p = Math.round(o.current / Pm), b = qm(f, h !== 0, {
				before: g,
				now: p,
				clicked: _
			});
			g = p, m == null ? b && e.timeStamp - Gm >= Wm && (Gm = e.timeStamp, _ = p, Om("wheel")) : (Jm(f, y) && Om("dial"), f !== null && (y = !0));
		}, x = (e) => {
			e.pointerId === n && d.current?.();
		};
		window.addEventListener("pointermove", b, !0), window.addEventListener("pointerup", x, !0), window.addEventListener("pointercancel", x, !0), d.current = () => {
			window.removeEventListener("pointermove", b, !0), window.removeEventListener("pointerup", x, !0), window.removeEventListener("pointercancel", x, !0), d.current = null;
			let e = Math.round(o.current / Pm) * Pm;
			if (h) {
				let t = o.current, n = t - zm(h);
				e = Math.round(n / Pm) * Pm, (e - t) * Math.sign(n - t) <= 0 && (e = n), s.current = t - e, o.current = e, p();
			} else s.current = o.current - e, o.current = e, p("settle");
		};
	}, h = [], g = (i % Pm + Pm) % Pm;
	for (let e = -5; e <= 5; e++) {
		let t = g + e * Pm;
		Math.abs(t) >= 88 || h.push({
			y: Mm - Nm * Math.sin(t * Math.PI / 180),
			blur: Math.abs(t) > Fm
		});
	}
	return /* @__PURE__ */ q("span", {
		class: "scrub-handle",
		"aria-hidden": "true",
		"data-dial": n == null ? void 0 : "",
		onPointerDown: m,
		children: n == null ? /* @__PURE__ */ q("svg", {
			width: jm.width,
			height: jm.height,
			viewBox: `0 0 ${jm.width} ${jm.height}`,
			fill: "none",
			children: [/* @__PURE__ */ q("defs", { children: [
				/* @__PURE__ */ q("linearGradient", {
					id: `${r}-fade`,
					x1: "0",
					y1: "1",
					x2: "0",
					y2: "15",
					gradientUnits: "userSpaceOnUse",
					children: [
						/* @__PURE__ */ q("stop", {
							"stop-color": "#fff",
							"stop-opacity": "0"
						}),
						/* @__PURE__ */ q("stop", {
							offset: "0.5",
							"stop-color": "#fff"
						}),
						/* @__PURE__ */ q("stop", {
							offset: "1",
							"stop-color": "#fff",
							"stop-opacity": "0"
						})
					]
				}),
				/* @__PURE__ */ q("mask", {
					id: `${r}-mask`,
					style: { maskType: "alpha" },
					maskUnits: "userSpaceOnUse",
					x: "0",
					y: "1",
					width: "8",
					height: "14",
					children: /* @__PURE__ */ q("rect", {
						y: "1",
						width: "8",
						height: "14",
						fill: `url(#${r}-fade)`
					})
				}),
				/* @__PURE__ */ q("filter", {
					id: `${r}-blur`,
					x: "-1",
					y: "-1",
					width: "10",
					height: "18",
					filterUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ q("feGaussianBlur", { stdDeviation: "0.125" })
				})
			] }), /* @__PURE__ */ q("g", {
				mask: `url(#${r}-mask)`,
				children: h.map((e) => /* @__PURE__ */ q("path", {
					d: `M1.5 ${e.y}H6.5`,
					stroke: "currentColor",
					"stroke-linecap": "round",
					filter: e.blur ? `url(#${r}-blur)` : void 0
				}, e.y))
			})]
		}) : /* @__PURE__ */ q(Am, { degrees: n })
	});
}
// src/ui/components/TokenMenu/tokens.ts
var Zm = /(^|-)color$|^(fill|stroke)$/;
function Qm(e) {
	if (Zm.test(e)) return ["color"];
	let t = ls(e).kind;
	return t === "font-family" ? ["font"] : t === "line-height" ? ["number", "length"] : t === "integer" || t === "number" || t === "percent" ? ["number"] : !t || t === "length" ? ["length"] : [];
}
var $m = [
	[/^(padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left)(-|$)/, /space|spacing|gap|gutter|inset|padding|margin/],
	[/radius/, /radius|rounded|round|corner/],
	[/^font-size$/, /text|font-size|size|fs\b/],
	[/^line-height$/, /leading|line/],
	[/^letter-spacing$/, /tracking|letter/],
	[/^font-weight$/, /weight/],
	[/^opacity$/, /opacity|alpha/],
	[/^z-index$/, /\bz\b|z-|layer|index|elevation/],
	[/^(width|height|min-width|max-width|min-height|max-height|flex-basis)$/, /size|width|height|container|screen|breakpoint/],
	[/^background(-color)?$/, /bg|background|surface|canvas|fill/],
	[/^box-shadow$/, /shadow|elevation/],
	[/^color$/, /text|ink|fg|foreground|content|muted/],
	[/border.*color|outline-color/, /border|line|divider|stroke|outline/]
];
function eh(e) {
	return $m.find(([t]) => t.test(e))?.[1] ?? null;
}
function th(e, t) {
	let n = e.slice(0, t), r = /(^|[\s(,])--([\w-]*)$/.exec(n);
	if (!r) return null;
	let i = r[2];
	return {
		start: t - i.length - 2,
		end: t,
		query: i
	};
}
function nh(e, t, n) {
	let r = /^\s*(?:var\(\s*(--[\w-]+)\s*\)|(--[\w-]+))\s*$/.exec(e);
	if (r) return {
		name: r[1] ?? r[2],
		start: 0,
		end: e.length
	};
	if (t !== n) return null;
	for (let n of e.matchAll(/var\(\s*(--[\w-]+)\s*(?:,[^()]*)?\)|(?<![\w-])--[\w-]+/g)) {
		let e = n.index ?? 0, r = e + n[0].length;
		if (t >= e && t <= r) return {
			name: n[1] ?? n[0],
			start: e,
			end: r
		};
	}
	return null;
}
var rh = 50;
function ih(e, t, n, r) {
	let i = n.toLowerCase().replace(/^--/, ""), a = r ? eh(r) : null, o = (e) => a ? [...e.filter((e) => a.test(e.name)), ...e.filter((e) => !a.test(e.name))] : e, s = e.filter((e) => t.includes(e.kind));
	if (!i) return o(s).slice(0, rh);
	let c = (e) => [e.name.slice(2).toLowerCase(), ...e.source ? [e.source.name.replace(/^\$/, "").toLowerCase()] : []], l = s.filter((e) => c(e).some((e) => e.startsWith(i))), u = s.filter((e) => !l.includes(e) && (c(e).some((e) => e.includes(i)) || e.value.toLowerCase().includes(i)));
	return [...o(l), ...o(u)].slice(0, rh);
}
function ah(e) {
	let t = Qm(e);
	return t.length ? {
		kinds: t,
		property: e
	} : void 0;
}
function oh(e, t, n) {
	let r = e.slice(0, t.start), i = e.slice(t.end);
	if (/var\(\s*$/.test(r)) return {
		text: `${r}${n}${i.startsWith(")") ? "" : ")"}${i}`,
		caret: r.length + n.length + 1
	};
	let a = `var(${n})`;
	return {
		text: `${r}${a}${i}`,
		caret: r.length + a.length
	};
}
var sh = [
	"3xs",
	"2xs",
	"xxs",
	"xs",
	"sm",
	"md",
	"base",
	"lg",
	"xl",
	"2xl",
	"xxl",
	"3xl",
	"4xl",
	"5xl",
	"6xl",
	"7xl",
	"8xl",
	"9xl"
];
function ch(e) {
	let t = /^(-?\d*\.?\d+)(px|r?em)?$/.exec(e.trim().toLowerCase());
	return t ? Number(t[1]) * (t[2] === "rem" || t[2] === "em" ? 16 : 1) : null;
}
function lh(e, t) {
	let n = e.find((e) => e.name === t), r = /^(--.*?-)[^-]+$/.exec(t)?.[1];
	if (!n || !r) return null;
	let i = (e) => e.name.slice(r.length), a = e.filter((e) => e.kind === n.kind && e.name.startsWith(r) && !i(e).includes("-"));
	if (a.length < 2) return null;
	let o = (e) => a.map((t) => ({
		t,
		k: e(t)
	})).sort((e, t) => e.k - t.k).map((e) => e.t);
	return a.every((e) => ch(e.value) !== null) ? o((e) => ch(e.value)) : a.every((e) => /^\d*\.?\d+$/.test(i(e))) ? o((e) => Number(i(e))) : a.every((e) => sh.includes(i(e))) ? o((e) => sh.indexOf(i(e))) : null;
}
function uh(e, t, n, r) {
	let i = /^(?:var\(\s*(--[\w-]+)\s*(?:,[^()]*)?\)|(--[\w-]+))$/.exec(e.trim()), a = i?.[1] ?? i?.[2], o = a ? n.find((e) => e.name === a) : void 0;
	if (!a || !o || !r.includes(o.kind)) return null;
	let s = lh(n, a);
	if (!s) return null;
	let c = s.indexOf(o);
	return t !== 0 && !s[c + Math.sign(t)] ? null : `var(${s[Math.min(s.length - 1, Math.max(0, c + t))].name})`;
}
function dh(e, t, n, r) {
	let i = /^(?:var\(\s*(--[\w-]+)\s*(?:,[^()]*)?\)|(--[\w-]+))$/.exec(e.trim()), a = i?.[1] ?? i?.[2], o = a ? n.find((e) => e.name === a) : void 0;
	if (!a || !o || !r.includes(o.kind) || !t) return null;
	let s = lh(n, a);
	if (!s) return null;
	let c = s[s.indexOf(o) + Math.sign(t)];
	return c ? `var(${c.name})` : e;
}
function fh(e, t) {
	if (t === "color") {
		let t = xr(e);
		if (t) return `${Sr(t.rgb)}${t.alpha < 1 ? Math.round(t.alpha * 255).toString(16).padStart(2, "0") : ""}`.toUpperCase();
	}
	return e.replace(/#[0-9a-f]{3,8}\b/gi, (e) => e.toUpperCase());
}
// src/ui/components/TokenMenu/TokenMenu.tsx
var ph = 4, mh = 8, hh = 4, gh = 16;
function _h({ tokens: e, any: t, active: n, current: r, images: i = !1, more: a = 0, anchor: o, onActive: s, onPick: c, onClose: l }) {
	let u = !!r && e.some((e) => e.name === r), d = K(null), f = K(null);
	am(d, !0, l);
	let [p, m] = U(0);
	G(() => {
		let e = d.current?.offsetHeight ?? 0;
		e !== p && m(e);
	}), W(() => {
		rm(f.current, f.current?.querySelector(`[data-index="${n}"]`));
	}, [n]);
	let h = o.bottom + ph + p <= window.innerHeight - mh ? o.bottom + ph : Math.max(mh, o.top - ph - p), g = Math.min(o.left - hh - (u ? gh : 0), window.innerWidth - mh - (d.current?.offsetWidth ?? 0));
	return /* @__PURE__ */ q("div", {
		ref: d,
		class: "token-menu",
		style: {
			top: X(h),
			left: X(Math.max(mh, g)),
			minWidth: X(o.width + 8 + (u ? gh : 0))
		},
		onMouseDown: (e) => e.preventDefault(),
		children: [/* @__PURE__ */ q("div", {
			ref: f,
			class: "token-list",
			role: "listbox",
			"aria-label": i ? "Images" : "Variables",
			children: [e.length ? e.map((e, t) => /* @__PURE__ */ q("div", {
				class: "token-option",
				role: "option",
				"aria-selected": t === n,
				"data-index": t,
				"data-active": t === n || void 0,
				"data-current": e.name === r || void 0,
				onPointerMove: () => s(t),
				onClick: () => c(e),
				children: [
					u && /* @__PURE__ */ q("span", {
						class: "token-check",
						children: e.name === r && /* @__PURE__ */ q(J, { name: "check" })
					}),
					e.kind === "color" && /* @__PURE__ */ q("span", {
						class: "token-swatch color-preview",
						style: { "--_color": e.value },
						"aria-hidden": "true"
					}),
					i && /* @__PURE__ */ q("span", {
						class: "token-image",
						style: { backgroundImage: `url(${JSON.stringify(e.name)})` },
						"aria-hidden": "true"
					}),
					i ? /* @__PURE__ */ q("span", {
						class: "token-name token-url",
						title: e.source?.file ?? e.name,
						children: [/* @__PURE__ */ q("span", {
							class: "token-folder",
							children: /* @__PURE__ */ q("span", { children: vh(e.name) })
						}), /* @__PURE__ */ q("span", {
							class: "token-file",
							children: /* @__PURE__ */ q("span", { children: e.name.slice(vh(e.name).length) })
						})]
					}) : /* @__PURE__ */ q("span", {
						class: "token-name",
						title: e.source ? `${e.source.file}${e.source.line ? `:${e.source.line}` : ""}` : void 0,
						children: e.source?.name ?? e.name
					}),
					e.value && /* @__PURE__ */ q("span", {
						class: "token-value",
						children: fh(e.value, e.kind)
					})
				]
			}, e.name)) : /* @__PURE__ */ q("div", {
				class: "token-none",
				children: i ? t ? "No image matches" : "No images on the page or in the project" : t ? "No variable matches" : "No variables for this on the page"
			}), a > 0 && /* @__PURE__ */ q("div", {
				class: "token-none",
				children: [a, " more: type to search"]
			})]
		}), /* @__PURE__ */ q(em, { target: f })]
	});
}
function vh(e) {
	let t = e.split(/[?#]/)[0] ?? e;
	return e.slice(0, t.lastIndexOf("/") + 1);
}
// src/ui/components/PropertyInputText/PropertyInputText.tsx
var yh = 24, bh = 400;
function $({ value: e, label: t, inputRef: n, onCommit: r, onStep: i, onSubmit: a, onTab: o, onFocus: s, onBlur: c, mirror: l, onDraft: u, onScrub: d, dial: f = !1, icon: p, placeholder: m, tokens: h, images: g = !1, computed: _, disabled: v = !1 }) {
	let y = K(null), b = n ?? y, [x, S] = U(null), C = K(!1), w = K(""), T = K(!1), E = K(!1), D = l?.typed ? l.text : x ?? e, O = () => {
		let e = b.current;
		if (!e || !T.current || !u) return;
		let t = e.value.length > 0 ? e.selectionStart === 0 && e.selectionEnd === e.value.length : !E.current;
		u({
			text: e.value,
			selected: t,
			typed: E.current
		});
	};
	W(() => {
		let e = b.current;
		if (e && u) return e.addEventListener("select", O), e.addEventListener("selectionchange", O), document.addEventListener("selectionchange", O), () => {
			e.removeEventListener("select", O), e.removeEventListener("selectionchange", O), document.removeEventListener("selectionchange", O);
		};
	});
	let [k, A] = U(!1), j = () => {
		let e = b.current;
		A(!!e && e.scrollWidth > e.clientWidth + 1);
	};
	G(j);
	let M = x === null ? Ch(e) : null, [N, P] = U(""), ee = () => {
		j(), P(M ? Th(M, _) : "");
	}, F = x === null ? bd(e, _) : null, I = x === null ? M || (k && e ? F ? `${e} = ${F}` : e : F ? `= ${F}` : "") : "", te = F && /px$/.test(F) && F !== N ? ` = ${F}` : "", ne = M && N ? `${N}${te}` : void 0, L = () => {
		x !== null && x !== e && r(x);
	};
	G(() => {
		let t = b.current;
		x !== null && t && (t.value = e, S(e), t.select(), E.current = !1, O());
	}, [e]);
	let re = (e) => {
		e.button === 0 && x === null && (e.preventDefault(), b.current?.focus(), b.current?.select());
	}, ie = (e) => {
		let t = b.current;
		if (!t || e.isComposing) return;
		let n = e.inputType === "insertText" && (e.data === "(" || e.data === ")") ? e.data : e.inputType === "deleteContentBackward" ? "Backspace" : null;
		if (!n) return;
		let r = Eh(t.value, t.selectionStart ?? 0, t.selectionEnd ?? 0, n);
		r && (e.preventDefault(), t.value = r.value, t.setSelectionRange(r.caret, r.caret), S(r.value), E.current = !0, O());
	}, [R, z] = U(null), [ae, oe] = U(-1), se = K(null), ce = K(null);
	R ? g ? ce.current ??= ki() : se.current ??= Hu() : se.current = ce.current = null;
	let le = R && g ? Ai(ce.current ?? [], R.query) : [], ue = R && g && !R.query.trim() ? xh(le, R.current) : le, de = R ? g ? ue.map(Sh) : h ? ih(se.current ?? [], h.kinds, R.query, h.property) : [] : [], fe = !!R && (g ? !!ce.current?.length : !!h && (se.current ?? []).some((e) => h.kinds.includes(e.kind))), pe = () => {
		let e = b.current;
		if (!e) return;
		if (g) {
			R && (z({
				...R,
				query: e.value
			}), oe(e.value.trim() ? 0 : -1));
			return;
		}
		if (!h?.kinds.length) return;
		let t = e.selectionStart ?? e.value.length, n = th(e.value, t);
		if (R && !R.typed) {
			if (t < R.start) return z(null);
			let n = e.value.slice(R.start, t).replace(/^\s*(?:var\(\s*)?/, "");
			z({
				start: R.start,
				end: t,
				query: n,
				typed: !1
			}), oe(n.trim() ? 0 : -1);
		} else n ? (R?.typed && R.start === n.start && R.query === n.query || oe(n.query ? 0 : -1), z({
			...n,
			typed: !0
		})) : R?.typed && z(null);
	}, me = () => {
		let e = b.current;
		if (!e) return;
		if (T.current || e.focus(), g) {
			ce.current = ki();
			let t = e.value.trim();
			return oe(t ? ce.current.findIndex((e) => e.url === t) : -1), z({
				start: 0,
				end: e.value.length,
				query: "",
				typed: !1,
				...t ? { current: t } : {}
			});
		}
		let t = e.selectionStart ?? 0, n = e.selectionEnd ?? e.value.length, r = h ? nh(e.value, t, n) : null;
		se.current = Hu();
		let i = h ? ih(se.current, h.kinds, "", h.property) : [];
		oe(r ? i.findIndex((e) => e.name === r.name) : -1), z(r ? {
			start: r.start,
			end: r.end,
			query: "",
			typed: !1,
			current: r.name
		} : {
			start: t,
			end: n,
			query: "",
			typed: !1
		});
	}, he = (e) => {
		let t = b.current;
		if (!t || !R) return;
		if (e.name === R.current) return z(null);
		if (g) return t.value = e.name, S(e.name), E.current = !0, z(null), O(), r(e.name);
		let n = oh(t.value, R, e.name);
		t.value = n.text, t.setSelectionRange(n.caret, n.caret), S(n.text), E.current = !0, z(null), O(), (!R.typed || /^var\(\s*--[\w-]+\s*\)$/.test(n.text.trim())) && r(n.text);
	}, ge = K(null);
	W(() => {
		let e = b.current;
		if (!e) return;
		let t = (t) => {
			if (!e.matches(":focus") && Math.abs(t.deltaX) > Math.abs(t.deltaY)) return void t.preventDefault();
			let n = t.deltaY || t.deltaX;
			if (!i || !T.current || R || !n) return;
			t.preventDefault();
			let r = t.deltaMode === 1 ? n * 16 : t.deltaMode === 2 ? n * 400 : n, a = !ge.current || t.timeStamp - ge.current.at > bh;
			(!ge.current || a) && (ge.current = {
				at: t.timeStamp,
				distance: 0,
				gesture: {}
			});
			let o = ge.current;
			Math.sign(r) !== Math.sign(o.distance) && (o.distance = 0), o.at = t.timeStamp, o.distance += r, !a && Math.abs(o.distance) < yh || (o.distance = 0, L(), i((t.shiftKey ? 10 : 1) * (r < 0 ? 1 : -1), e.value, o.gesture));
		}, n = () => {
			!e.matches(":focus") && e.scrollLeft && (e.scrollLeft = 0);
		};
		return e.addEventListener("wheel", t, { passive: !1 }), e.addEventListener("blur", n), e.addEventListener("scroll", n), () => {
			e.removeEventListener("wheel", t), e.removeEventListener("blur", n), e.removeEventListener("scroll", n);
		};
	});
	let _e = /* @__PURE__ */ q("input", {
		ref: b,
		class: "property-input-text field-box",
		type: "text",
		spellcheck: !1,
		autocomplete: "off",
		"aria-label": t,
		disabled: v,
		"data-scrub": d ? "" : void 0,
		"data-icon": p ? "" : void 0,
		"data-mirror-focus": l ? "" : void 0,
		value: D,
		placeholder: m,
		onPointerDown: re,
		onFocus: () => {
			T.current = !0, E.current = !1, S(e), b.current?.select(), s?.(), O();
		},
		onBeforeInput: ie,
		onInput: (e) => {
			S(e.currentTarget.value), E.current = !0, O(), pe();
		},
		onKeyUp: (e) => {
			(e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") && pe();
		},
		onBlur: () => {
			z(null), T.current = !1, u?.(null), C.current ? C.current = !1 : L(), S(null), c?.();
		},
		onKeyDown: (t) => {
			if (R) {
				if ((t.key === "ArrowDown" || t.key === "ArrowUp") && de.length) {
					t.preventDefault();
					let e = t.key === "ArrowDown";
					oe((t) => t < 0 ? e ? 0 : de.length - 1 : (t + (e ? 1 : -1) + de.length) % de.length);
					return;
				}
				if ((t.key === "Enter" || t.key === "Tab" && !t.shiftKey) && de[ae]) {
					t.preventDefault(), he(de[ae]);
					return;
				}
				if (t.key === "Escape") {
					t.preventDefault(), t.stopPropagation(), z(null);
					return;
				}
			}
			t.key === "Enter" ? (t.preventDefault(), L(), C.current = !0, a?.(), b.current?.blur()) : t.key === "Tab" && o ? (t.preventDefault(), o(t.shiftKey ? -1 : 1)) : (t.key === "ArrowUp" || t.key === "ArrowDown") && i ? (t.preventDefault(), L(), i((t.shiftKey ? 10 : 1) * (t.key === "ArrowUp" ? 1 : -1), D)) : t.key === "Escape" && (S(e), E.current = !1, u?.({
				text: e,
				selected: !1,
				typed: !1
			}));
		}
	}), ve = !!l?.selected && !!D, ye = !!h?.kinds.length || g, be = !!d || !!p || ve || ye, xe = f ? km(e.trim().split(/\s+/).at(-1) ?? "") ?? 0 : null, Se = !!d && (f || km(e) !== null), Ce = /* @__PURE__ */ q("span", {
		class: d ? "input-wrap scrub-field" : "input-wrap",
		"data-dial": Se ? "" : void 0,
		"data-disabled": v ? "" : void 0,
		"data-tokens": ye ? "" : void 0,
		"data-tokens-open": R ? "" : void 0,
		children: [
			p && /* @__PURE__ */ q("span", {
				class: "input-icon",
				children: p
			}),
			_e,
			ve && /* @__PURE__ */ q("span", {
				class: "mirror-selection",
				"data-icon": p ? "" : void 0,
				"aria-hidden": "true",
				children: /* @__PURE__ */ q("span", { children: D })
			}),
			d && /* @__PURE__ */ q(Xm, {
				onStart: () => (L(), w.current = b.current?.value ?? e, !0),
				onScrub: (e, t, n) => d(e, w.current, t, n),
				degrees: Se ? km(e) ?? xe : null
			}),
			ye && /* @__PURE__ */ q("button", {
				type: "button",
				class: "token-button",
				tabIndex: -1,
				"aria-label": `${g ? "Images" : "Variables"} for ${t}`,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => R ? z(null) : me(),
				children: /* @__PURE__ */ q(J, { name: g ? "images" : "variable" })
			}),
			R && b.current && /* @__PURE__ */ q(_h, {
				tokens: de,
				any: fe,
				active: ae,
				current: R.current,
				images: g,
				more: le.length - ue.length,
				anchor: b.current.getBoundingClientRect(),
				onActive: oe,
				onPick: he,
				onClose: () => z(null)
			})
		]
	});
	return /* @__PURE__ */ q(Yp, {
		text: I,
		aside: ne,
		block: !0,
		align: "end",
		onEnter: ee,
		children: be ? Ce : _e
	});
}
function xh(e, t) {
	let n = e.slice(0, 20), r = t ? e.find((e) => e.url === t) : void 0;
	return r && !n.includes(r) ? [...n, r] : n;
}
function Sh(e) {
	return {
		name: e.url,
		value: "",
		kind: "other",
		...e.file ? { source: {
			name: e.url,
			file: e.file
		} } : {}
	};
}
function Ch(e) {
	let t = e.trim();
	return /^--[\w-]+$/.exec(t)?.[0] ?? /^var\(\s*(--[\w-]+)\s*\)$/.exec(t)?.[1] ?? null;
}
var wh = 40;
function Th(e, t = "", n = document.documentElement) {
	let r = getComputedStyle(n).getPropertyValue(e).trim() || t.trim();
	return r.length > wh ? `${r.slice(0, 39).trimEnd()}…` : r;
}
function Eh(e, t, n, r) {
	let i = e.slice(0, t), a = e.slice(t, n), o = e.slice(n);
	return r === "(" ? {
		value: `${i}(${a})${o}`,
		caret: t + 1 + a.length
	} : r === ")" && t === n && o.startsWith(")") && (i.match(/\(/g)?.length ?? 0) - (i.match(/\)/g)?.length ?? 0) > 0 ? {
		value: e,
		caret: t + 1
	} : r === "Backspace" && t === n && i.endsWith("(") && o.startsWith(")") ? {
		value: `${i.slice(0, -1)}${o.slice(1)}`,
		caret: t - 1
	} : null;
}
// src/editors/preset/PresetEditor.tsx
var Dh = "custom";
function Oh(e, t) {
	let n = t.trim();
	if (!n) return "";
	let r = rd(e.property, n) ?? n;
	return e.presets.includes(r) ? r : Dh;
}
function kh({ config: e, ...t }) {
	let { onChange: n, focusRequest: r, onReturnToSearch: i, onTabOut: a } = t, { property: o } = e, s = mm(t, o), c = s ? "" : Z(t, o), l = K(null), u = K(null), [d, f] = U(!1);
	W(() => f(!1), [c]);
	let p = d ? Dh : Oh(e, c), m = p === Dh, h = () => l.current?.focus(), g = () => {
		u.current?.focus(), u.current?.select();
	};
	G(() => {
		r && (r.edge === "last" && m ? g() : h());
	}, [r]);
	let _ = (e) => a ? a(e) : i?.();
	return /* @__PURE__ */ q(Y, {
		label: e.name ?? o,
		children: [/* @__PURE__ */ q(lm, {
			value: p,
			options: [
				...e.presets.filter((e) => e !== "none"),
				Dh,
				...e.presets.includes("none") ? ["none"] : []
			],
			label: e.name ?? o,
			placeholder: fm(t, o) ? hm : s || void 0,
			triggerRef: l,
			iconFor: e.icons ? (t) => {
				let n = e.icons?.[t];
				return n ? /* @__PURE__ */ q(J, { name: n }) : null;
			} : void 0,
			hintFor: e.hints ? (t) => e.hints?.[t] : void 0,
			onChange: (e) => {
				e === "custom" ? (f(!0), requestAnimationFrame(g)) : (f(!1), e !== c && n(o, e));
			},
			onTab: (e) => e > 0 && m ? g() : _(e)
		}), m && /* @__PURE__ */ q($, {
			value: Oh(e, c) === "custom" ? c : "",
			placeholder: fm(t, o) ? "Mixed" : e.placeholder,
			label: e.customLabel,
			inputRef: u,
			tokens: ah(o),
			computed: t.values?.[o],
			onCommit: (e) => {
				if (!e.trim()) return n(o, "");
				let t = rd(o, e);
				t && t !== c && n(o, t);
			},
			onSubmit: i,
			onTab: (e) => e < 0 ? h() : _(1)
		})]
	});
}
function Ah(e) {
	return {
		id: e.property,
		label: e.label,
		properties: [e.property],
		aliases: e.aliases,
		component: (t) => /* @__PURE__ */ q(kh, {
			...t,
			config: e
		})
	};
}
// src/editors/interactivity/InteractivityEditors.tsx
var jh = Q({
	property: "cursor",
	label: "Cursor",
	options: ns
}), Mh = Q({
	property: "pointer-events",
	label: "Pointer events",
	options: rs
}), Nh = Q({
	property: "user-select",
	label: "User select",
	options: is,
	aliases: ["select"]
}), Ph = Q({
	property: "appearance",
	label: "Appearance",
	options: as
}), Fh = Ah({
	property: "will-change",
	label: "Will change",
	presets: os,
	placeholder: "opacity",
	customLabel: "custom will-change"
});
// src/editors/step.ts
function Ih(e, t, n, r) {
	let i = Qm(e);
	return (i.length ? dh(t, n, Hu(), i) : null) ?? _d(e, t, n * (Dd(e, t) ?? 1), r);
}
// src/editors/heldDrag.ts
function Lh() {
	let e = null;
	return (t, n, r, i, a = -Infinity, o = Infinity) => {
		e?.gesture !== t && (e = {
			gesture: t,
			shift: 0,
			heldAt: null
		});
		let s = e, c = n - s.shift, l = 0;
		if (Number.isFinite(r) && r + c * i < a) {
			let e = Math.min(0, (a - r) / i);
			l = c - e, s.shift += l, c = e;
		} else if (Number.isFinite(r) && r + c * i > o) {
			let e = Math.max(0, (o - r) / i);
			l = c - e, s.shift += l, c = e;
		}
		return l === 0 ? s.heldAt = null : s.heldAt ??= n - l, {
			offset: c,
			overflow: s.heldAt === null ? 0 : n - s.heldAt
		};
	};
}
function Rh() {
	return K(Lh()).current;
}
// src/editors/length/useScrub.ts
var zh = 8;
function Bh({ onChange: e, onRevert: t }) {
	let n = K(null), r = K(Lh()).current;
	return (i, a, o, s, c = !1) => {
		let { property: l } = i, u = i.writes ?? l;
		if (c) {
			let n = Math.trunc(a / 10 * (1 / zh)), r = Qm(l), i = r.length ? uh(o, n || Math.sign(a), Hu(), r) : null;
			if (i) return n === 0 ? t?.(u, s) : e(u, i, { gesture: s }), 0;
		}
		if (n.current?.gesture !== s) {
			let e = i.base(), t = Number.parseFloat(_d(l, o, 0, e) ?? "");
			n.current = {
				gesture: s,
				base: e,
				start: t
			};
		}
		let d = n.current, f = Ed(o, l), p = f * Td(l, o, d.base), { kind: m, negative: h } = ls(l), { offset: g, overflow: _ } = r(s, a, d.start, p, h ? -Infinity : 0, m === "percent" ? 100 : Infinity);
		if (g === 0 && o) return t?.(u, s), _;
		let v = _d(l, o, g * f, d.base);
		return v && e(u, v, { gesture: s }), _;
	};
}
// src/editors/length/LengthEditor.tsx
function Vh({ property: e, options: t = {}, element: n, values: r, declared: i, mixed: a, reset: o, onChange: s, onRevert: c, focusRequest: l, onReturnToSearch: u, onTabOut: d, onInspect: f, link: p }) {
	let m = K(null), h = r[e], g = mm({
		element: n,
		declared: i,
		reset: o
	}, e), _ = g ? "" : Z({
		element: n,
		declared: i
	}, e), v = ls(e).kind === "content" && /^var\(/.test(_) && h ? h : _, y = v ? Zu(v, e) : "", b = t.name ?? e;
	G(() => {
		l && (m.current?.focus(), m.current?.select());
	}, [l]);
	let [x, S] = U(!1), [C, w] = U(!1), T = !!t.inspect && (x || C);
	G(() => {
		t.inspect && f?.(T ? [t.inspect] : null);
	}, [T]), W(() => () => void (t.inspect && f?.(null)), []);
	let E = () => {
		let t = getComputedStyle(n).getPropertyValue(e) || h;
		if (t && Number.isFinite(Number.parseFloat(t))) return t;
		if (ls(e).kind === "line-height") return t ?? "normal";
		let r = /^(?:min-|max-)?(width|height)$/.exec(e)?.[1];
		return r ? getComputedStyle(n).getPropertyValue(r) : "0px";
	}, D = Bh({
		onChange: s,
		onRevert: c
	});
	return /* @__PURE__ */ q(Y, {
		class: "length-editor",
		label: b,
		onPointerEnter: () => S(!0),
		onPointerLeave: () => S(!1),
		onFocusIn: () => w(!0),
		onFocusOut: () => w(!1),
		children: /* @__PURE__ */ q($, {
			value: y,
			label: b,
			placeholder: fm({ mixed: a }, e) ? hm : g ? Zu(g, e) : void 0,
			inputRef: m,
			tokens: ah(e),
			computed: h,
			onCommit: (t) => {
				let n = t.trim() ? rd(e, t) : "";
				if (n !== null) {
					if (p?.also?.length) {
						let t = {};
						for (let r of [e, ...p.also]) s(r, n, { gesture: t });
					} else n !== _ && s(e, n);
				}
			},
			onDraft: p?.onDraft,
			mirror: p?.mirror,
			onStep: (t, n, r) => {
				let i = Ih(e, n, t, E());
				i && i !== _ && s(e, i, r && { gesture: r });
			},
			onScrub: t.scrub ? (t, n, r, i) => D({
				property: e,
				base: E
			}, t, n, r, i) : void 0,
			onSubmit: u,
			onTab: (e) => d ? d(e) : u?.()
		})
	});
}
function Hh(e) {
	let { property: t, inspect: n, scrub: r, name: i, ...a } = e, o = {
		inspect: n,
		scrub: r,
		name: i
	};
	return {
		id: t,
		properties: [t],
		component: (e) => /* @__PURE__ */ q(Vh, {
			...e,
			property: t,
			options: o
		}),
		...a
	};
}
// src/editors/line-clamp/LineClampEditor.tsx
var Uh = "-webkit-line-clamp", Wh = [
	["display", "-webkit-box"],
	["-webkit-box-orient", "vertical"],
	["overflow", "hidden"]
];
function Gh(e, t) {
	let n = e !== "" && e !== "none", r = [[Uh, e]];
	for (let [e, i] of Wh) {
		let a = t(e);
		n && a !== i ? r.push([e, i]) : !n && a === i && r.push([e, ""]);
	}
	return r;
}
function Kh(e) {
	let t = (t, n, r) => {
		if (t !== Uh) return e.onChange(t, n, r);
		let i = r?.gesture ?? {};
		for (let [t, r] of Gh(n, (t) => Z(e, t))) e.onChange(t, r, { gesture: i });
	};
	return /* @__PURE__ */ q(Vh, {
		...e,
		onChange: t,
		property: Uh,
		options: { name: "line-clamp" }
	});
}
var qh = {
	id: "line-clamp",
	label: "Line clamp",
	properties: [Uh],
	reads: Wh.map(([e]) => e),
	aliases: ["line-clamp"],
	component: Kh
}, Jh = Object.assign, Yh = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;
function Xh(e, t) {
	var n = Se(e, t);
	return n.containerInfo = t, n;
}
var Zh = Symbol.for("react.element"), Qh = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, $h = /[A-Z0-9]/g, eg = typeof document < "u", tg = function(e) {
	return /fil|che|rad/.test(e);
};
I.prototype.isReactComponent = !0, [
	"componentWillMount",
	"componentWillReceiveProps",
	"componentWillUpdate"
].forEach(function(e) {
	Object.defineProperty(I.prototype, e, {
		configurable: !0,
		get: function() {
			return this["UNSAFE_" + e];
		},
		set: function(t) {
			Object.defineProperty(this, e, {
				configurable: !0,
				writable: !0,
				value: t
			});
		}
	});
});
var ng = g.event;
g.event = function(e) {
	return ng && (e = ng(e)), e.persist = function() {}, e.isPropagationStopped = function() {
		return this.cancelBubble;
	}, e.isDefaultPrevented = function() {
		return this.defaultPrevented;
	}, e.nativeEvent = e;
};
var rg = {
	configurable: !0,
	get: function() {
		return this.class;
	}
}, ig = g.vnode;
g.vnode = function(e) {
	if (typeof e.type == "string") (function(e) {
		var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
		for (var a in t) {
			var o = t[a];
			if (!(a == "value" && "defaultValue" in t && o == null || eg && a == "children" && n == "noscript" || a == "class" || a == "className")) {
				if (a == "style" && o && o.constructor == Object) {
					var s = void 0;
					for (var c in o) typeof o[c] != "number" || Yh.test(c) || (s ||= o = Jh({}, o), o[c] += "px");
				} else if (a == "defaultValue" && "value" in t && t.value == null) a = "value";
				else if (a == "download" && !0 === o) o = "";
				else if (a == "translate" && o === "no") o = !1;
				else if (a[0] == "o" && a[1] == "n") {
					var l = a.toLowerCase();
					l == "ondoubleclick" ? a = "ondblclick" : l != "onchange" || n != "input" && n != "textarea" || tg(t.type) ? l == "onfocus" ? a = "onfocusin" : l == "onblur" && (a = "onfocusout") : l = a = "oninput", l == "oninput" && r[a = l] && (a = "oninputCapture");
				} else i && Qh.test(a) ? a = a.replace($h, "-$&").toLowerCase() : o === null && (o = void 0);
				r[a] = o;
			}
		}
		if (n == "select") {
			var u = r.defaultValue == null ? r.multiple && Array.isArray(r.value) ? r.value : null : r.defaultValue;
			u != null && (r.value = oe(t.children).forEach(function(e) {
				e.props.selected = r.multiple ? u.indexOf(e.props.value) != -1 : u == e.props.value;
			}));
		}
		t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", rg)) : t.className && (r.class = r.className = t.className), e.props = r;
	})(e);
	else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
		var t = Jh({}, e.props);
		for (var n in e.type.defaultProps) t[n] === void 0 && (t[n] = e.type.defaultProps[n]);
		e.props = t;
	}
	e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", {
		value: e.ref,
		configurable: !0,
		writable: !0
	}), e.$$typeof = Zh, ig && ig(e);
};
// src/ui/components/PropertyPanel/PropertyPanel.tsx
var ag = 9, og = 8, sg = 260, cg = /* @__PURE__ */ new Set(), lg = be(null), ug = "button:not([tabindex=\"-1\"]):not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex=\"0\"]";
function dg({ title: e, beside: t, anchor: n, onClose: r, children: i, footer: a, header: o = !0, top: s }) {
	let c = K(null), l = Lf(lg), u = K({
		close: () => {},
		parent: l
	}).current;
	u.close = () => r(!0), G(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t = l; t; t = t.parent) e.add(t);
		for (let t of [...cg]) e.has(t) || t.close();
		return cg.add(u), () => void cg.delete(u);
	}, []);
	let d = K(null), [f, p] = U(void 0);
	G(() => {
		f === void 0 && p(d.current?.closest(".page-anchor")?.querySelector(":scope > .panel-layer") ?? null);
	});
	let [m, h] = U(0), [g, _] = U(0), [v, y] = U({
		x: 0,
		y: 0
	}), b = K(null), x = K({
		x: 0,
		y: 0
	}), [S, C] = U(!1), [, w] = Pf((e) => e + 1, 0);
	G(() => {
		let e = c.current, t = e?.offsetHeight ?? 0;
		t !== m && h(t);
		let n = e?.querySelector(".panel-title")?.getBoundingClientRect(), r = e && n ? n.top + n.height / 2 - e.getBoundingClientRect().top : 0;
		Math.abs(r - g) > .5 && _(r);
	}), W(() => {
		if (f === void 0) return;
		let e = c.current?.getRootNode(), t = e instanceof ShadowRoot ? e : null;
		return window.addEventListener("scroll", w, !0), t?.addEventListener("scroll", w, !0), window.addEventListener("resize", w), () => {
			window.removeEventListener("scroll", w, !0), t?.removeEventListener("scroll", w, !0), window.removeEventListener("resize", w);
		};
	}, [f]), W(() => {
		if (f === void 0) return;
		let e = c.current?.getRootNode()?.activeElement;
		e && c.current?.contains(e) || c.current?.querySelector(`.panel-rows ${ug}`)?.focus({ preventScroll: !0 });
	}, [f]);
	let T = t(), E = window.innerWidth, D = window.innerHeight, O = n?.() ?? null, k = T ? T.right - ag + sg <= E - og ? T.right - ag : T.left + ag - sg : E - og - sg, A = O ? o ? O.top + O.height / 2 - g : O.top : T ? T.top : og, [j, M] = [k, A], N = (e) => Math.min(Math.max(og, e), E - og - sg), P = (e) => Math.min(Math.max(og, e), Math.max(og, D - og - m)), ee = {
		x: N(k),
		y: P(A)
	};
	x.current = ee;
	let F = {
		x: ee.x + v.x,
		y: ee.y + v.y
	};
	k = N(F.x), A = P(F.y);
	let I = k !== F.x || A !== F.y || ee.x !== j || ee.y !== M, te = f?.parentElement?.hasAttribute("data-page") ? f.parentElement : null, ne = te && !I ? te.getBoundingClientRect() : {
		left: 0,
		top: 0
	}, L = (e) => {
		if (e.key === "Escape") {
			e.preventDefault(), e.stopPropagation(), r();
			return;
		}
		if (e.key !== "Tab") return;
		let t = [...c.current?.querySelectorAll(ug) ?? []], n = t.indexOf(e.composedPath()[0]), i = e.shiftKey ? n <= 0 : n === t.length - 1;
		t.length && i && (e.preventDefault(), e.stopPropagation(), (e.shiftKey ? t.at(-1) : t[0])?.focus({ preventScroll: !0 }));
	}, re = (e) => {
		e.relatedTarget || requestAnimationFrame(() => {
			let e = c.current;
			e?.isConnected && !e.getRootNode().activeElement && e.focus({ preventScroll: !0 });
		});
	}, ie = (e) => {
		e.button === 0 && (e.preventDefault(), b.current = {
			x: e.clientX,
			y: e.clientY,
			from: v
		}, e.currentTarget.setPointerCapture?.(e.pointerId), C(!0));
	}, R = (e) => {
		let t = b.current;
		if (!t) return;
		let { x: n, y: r } = x.current, i = window.innerWidth, a = window.innerHeight, o = Math.min(Math.max(og - n, t.from.x + e.clientX - t.x), i - og - sg - n), s = Math.min(Math.max(og - r, t.from.y + e.clientY - t.y), Math.max(og, a - og - m) - r);
		y({
			x: o,
			y: s
		});
	}, z = () => {
		b.current = null, C(!1);
	}, ae = /* @__PURE__ */ q("div", {
		ref: c,
		class: "property-panel",
		role: "dialog",
		"aria-label": e,
		style: {
			position: te && !I ? "absolute" : "fixed",
			left: X(k - ne.left),
			top: X(A - ne.top)
		},
		"data-dragging": S || void 0,
		"data-headerless": o ? void 0 : "",
		tabIndex: -1,
		onKeyDown: L,
		onFocusOut: re,
		children: [
			/* @__PURE__ */ q("div", {
				class: "drag-handle",
				"aria-hidden": "true",
				onPointerDown: ie,
				onPointerMove: R,
				onPointerUp: z,
				onPointerCancel: z,
				children: /* @__PURE__ */ q(J, { name: "grip" })
			}),
			o && /* @__PURE__ */ q("div", {
				class: "panel-header",
				children: [/* @__PURE__ */ q("span", {
					class: "panel-title",
					children: e
				}), /* @__PURE__ */ q("button", {
					type: "button",
					class: "panel-close",
					"aria-label": `Close ${e}`,
					onClick: () => r(),
					children: /* @__PURE__ */ q(J, { name: "close" })
				})]
			}),
			s,
			/* @__PURE__ */ q("div", {
				class: "panel-rows",
				children: /* @__PURE__ */ q(lg.Provider, {
					value: u,
					children: i
				})
			}),
			a && /* @__PURE__ */ q("footer", {
				class: "footer",
				"aria-live": "polite",
				children: a
			})
		]
	});
	return f === void 0 ? /* @__PURE__ */ q("span", {
		ref: d,
		hidden: !0
	}) : f ? Xh(ae, f) : ae;
}
// src/ui/components/ColorPicker/ColorPicker.tsx
var fg = ["OKLCH", "Hex"], pg = "Hex", mg = !1;
function hg(e) {
	return {
		beside: () => (e()?.closest(".property-panel") ?? e()?.closest(".property-dialog"))?.getBoundingClientRect() ?? null,
		anchor: () => e()?.closest(".property-row")?.getBoundingClientRect() ?? null
	};
}
var gg = .37, _g = {
	l: .75,
	c: .16
}, vg = `linear-gradient(to right, ${Array.from({ length: 13 }, (e, t) => Sr(jr({
	..._g,
	h: t * 30
}))).join(", ")})`;
function yg({ hue: e }) {
	let t = K(null);
	return G(() => {
		let n = t.current, r = n?.getContext("2d");
		if (!n || !r) return;
		let i = Math.max(1, Math.round(n.clientWidth / 2)), a = Math.max(1, Math.round(n.clientHeight / 2));
		n.width !== i && (n.width = i), n.height !== a && (n.height = a);
		let o = r.createImageData(i, a), s = o.data, c = e * Math.PI / 180, [l, u] = [Math.cos(c), Math.sin(c)], d = (e) => e <= 0 ? 0 : e >= 1 ? 255 : Math.round(e * 255);
		for (let t = 0; t < a; t++) {
			let n = 1 - (t + .5) / a, r = Nr(n, e);
			for (let e = 0; e < i; e++) {
				let a = (e + .5) / i * r, o = Er(n, a * l, a * u), c = (t * i + e) * 4;
				s[c] = d(o.r), s[c + 1] = d(o.g), s[c + 2] = d(o.b), s[c + 3] = 255;
			}
		}
		r.putImageData(o, 0, 0);
	}, [Math.round(e * 2) / 2]), /* @__PURE__ */ q("canvas", {
		class: "color-area-canvas",
		ref: t,
		"aria-hidden": "true"
	});
}
var bg = /^(?:border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?-color|outline-color|text-decoration-color|column-rule-color|caret-color|text-emphasis-color)$/;
function xg(e, t) {
	let n = t.trim();
	return n ? /^currentcolor$/i.test(n) : bg.test(e);
}
var Sg = {
	lightness: {
		step: .01,
		drag: .002,
		min: 0,
		max: 1,
		digits: 3
	},
	chroma: {
		step: .005,
		drag: .001,
		min: 0,
		max: gg,
		digits: 3
	},
	hue: {
		step: 1,
		drag: 1,
		min: 0,
		max: 360,
		digits: 1
	}
};
function Cg(e, t) {
	return xr(e) ?? xr(t) ?? {
		rgb: {
			r: 0,
			g: 0,
			b: 0
		},
		alpha: 1
	};
}
function wg({ property: e, color: t, computed: n, opacity: r, onPick: i, onRevert: a, onClose: o, trigger: s, beside: c, anchor: l }) {
	let u = Rh(), d = Cg(xg(e, t) ? "" : t, n), f = r ?? Math.round(d.alpha * 100), [p, m] = U(() => /^oklch\(/i.test(t.trim()) ? "OKLCH" : pg), [h, g] = U(mg), _ = /^var\(/i.test(t.trim()), v = xg(e, t), [y, b] = U(() => Pr(d.rgb));
	W(() => {
		if (Lr(Fr(y), d.rgb)) return;
		let e = Pr(d.rgb);
		b({
			h: e.s < .001 || e.v < .001 ? y.h : e.h,
			s: e.v < .001 ? y.s : e.s,
			v: e.v
		});
	}, [Sr(d.rgb)]);
	let x = K(0), S = d.oklch ?? (() => {
		let e = Ar(d.rgb);
		return e.c < 1e-4 ? {
			...e,
			h: x.current
		} : e;
	})();
	x.current = S.h;
	let C = K(null);
	W(() => {
		let e = s()?.getRootNode(), t = (e) => {
			let t = e.composedPath(), n = (e) => !!e && t.includes(e);
			n(C.current?.closest(".property-panel")) || n(s()) || o();
		};
		return document.addEventListener("pointerdown", t, !0), e instanceof ShadowRoot && e.addEventListener("pointerdown", t, !0), () => {
			document.removeEventListener("pointerdown", t, !0), e instanceof ShadowRoot && e.removeEventListener("pointerdown", t, !0);
		};
	}, []);
	let w = (e, t) => i(Ir(e), f, t), T = (e, t, n, r) => {
		if (p === "OKLCH") {
			let i = Math.min(359.9, t * 360), a = (e, t) => {
				let n = Nr(S.l, t);
				return n ? Math.min(1, e / n) : 0;
			}, o = e === "area" ? {
				...S,
				l: 1 - n,
				c: t * Nr(1 - n, S.h)
			} : {
				...S,
				h: i,
				c: S.c && a(S.c, S.h) * Nr(S.l, i)
			};
			return w(o, r);
		}
		let a = e === "area" ? {
			h: y.h,
			s: t,
			v: 1 - n
		} : {
			...y,
			h: Math.min(359.9, t * 360)
		};
		b(a), i(Sr(Fr(a)), f, r);
	}, E = K(T);
	E.current = T;
	let D = (e) => (t) => {
		if (t.button !== 0) return;
		t.preventDefault();
		let n = t.currentTarget;
		n.setPointerCapture?.(t.pointerId);
		let r = {}, i = n.getBoundingClientRect(), a = (t) => {
			let n = Math.min(1, Math.max(0, (t.clientX - i.left) / (i.width || 1))), a = Math.min(1, Math.max(0, (t.clientY - i.top) / (i.height || 1)));
			E.current(e, n, a, r);
		};
		a(t);
		let o = null, s = 0, c = () => {
			s = 0, o && a(o), o = null;
		}, l = (e) => {
			o = {
				clientX: e.clientX,
				clientY: e.clientY
			}, s ||= requestAnimationFrame(c);
		}, u = () => {
			s && cancelAnimationFrame(s), c(), n.removeEventListener("pointermove", l), n.removeEventListener("pointerup", u), n.removeEventListener("pointercancel", u);
		};
		n.addEventListener("pointermove", l), n.addEventListener("pointerup", u), n.addEventListener("pointercancel", u);
	}, O = (e) => {
		let { step: t, drag: n, min: r, max: i, digits: o } = Sg[e], s = e === "lightness" ? "l" : e === "chroma" ? "c" : "h", c = (e) => Math.min(i, Math.max(r, Number(e.toFixed(o)))), l = (t, n) => w({
			...S,
			[s]: e === "hue" ? (t % 360 + 360) % 360 : c(t)
		}, n);
		return /* @__PURE__ */ q($, {
			value: v ? "" : String(Number(S[s].toFixed(o))),
			placeholder: v ? String(Number(S[s].toFixed(o))) : void 0,
			label: e,
			onCommit: (e) => {
				let t = Number.parseFloat(e);
				Number.isFinite(t) && l(t);
			},
			onStep: (e, n, r) => l((Number.parseFloat(n) || 0) + e * t, r),
			onScrub: (t, o, s) => {
				let c = Number.parseFloat(o) || 0, { offset: d, overflow: f } = e === "hue" ? {
					offset: t,
					overflow: 0
				} : u(s, t, c, n, r, i);
				return d === 0 ? a(s) : l(c + d * n, s), f;
			}
		}, e);
	}, k = Sr(Fr(y)).toUpperCase(), A = /* @__PURE__ */ q(Yp, {
		text: h ? "One value" : "Split",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": h ? "One value for the color" : "Lightness, chroma and hue apart",
			"aria-pressed": h,
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => {
				mg = !h, g(!h);
			},
			children: h ? [
				"l",
				"c",
				"h"
			].map((e) => /* @__PURE__ */ q("span", {
				class: "lch-letter",
				children: e
			}, e)) : /* @__PURE__ */ q("span", {
				class: "lch-letter",
				children: "lch"
			})
		})
	}), j = /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "model",
			children: /* @__PURE__ */ q(lm, {
				value: p,
				options: fg,
				label: "color model",
				clearable: !1,
				onChange: (e) => {
					pg = e, m(e);
				}
			})
		}),
		p === "OKLCH" && h ? /* @__PURE__ */ q("div", {
			class: "split-editor",
			children: /* @__PURE__ */ q(Y, {
				class: "parts",
				label: /* @__PURE__ */ q("span", {
					class: "row-labels",
					children: [
						/* @__PURE__ */ q("span", { children: "lightness" }),
						/* @__PURE__ */ q("span", { children: "chroma" }),
						/* @__PURE__ */ q("span", { children: "hue" })
					]
				}),
				action: A,
				children: /* @__PURE__ */ q("div", {
					class: "stack",
					children: [
						"lightness",
						"chroma",
						"hue"
					].map((e) => O(e))
				})
			})
		}) : /* @__PURE__ */ q(Y, {
			label: "value",
			action: p === "OKLCH" ? /* @__PURE__ */ q("span", {
				class: "split-editor",
				children: A
			}) : void 0,
			children: /* @__PURE__ */ q($, {
				value: v ? "" : _ ? Yu(t) : p === "Hex" ? k.slice(1) : Ir(S),
				placeholder: v ? "currentcolor" : void 0,
				label: "color value",
				tokens: ah(e),
				onCommit: N
			})
		}),
		/* @__PURE__ */ q(Y, {
			label: "opacity",
			children: /* @__PURE__ */ q($, {
				value: `${f}%`,
				label: "opacity",
				onCommit: (e) => {
					let t = Fd(e);
					t !== null && i(M(), t);
				},
				onStep: (e, t, n) => i(M(), Math.min(100, Math.max(0, (Fd(t) ?? f) + e)), n),
				onScrub: (e, t, n) => {
					let r = Fd(t) ?? f, { offset: o, overflow: s } = u(n, e, r, 1, 0, 100);
					return o === 0 ? a(n) : i(M(), r + o, n), s;
				}
			})
		})
	] });
	function M() {
		return _ ? t : v ? "currentcolor" : p === "Hex" ? Sr(Fr(y)) : Ir(S);
	}
	function N(e) {
		let t = Pd(e);
		if (!t) return;
		if (/^var\(/i.test(t) || /^currentcolor$/i.test(t)) return i(t, f);
		let n = xr(t);
		if (!n) return;
		let r = n.alpha < 1 ? Math.round(n.alpha * 100) : f;
		i(p === "Hex" ? Sr(n.rgb) : Ir(n.oklch ?? Ar(n.rgb)), r);
	}
	let P = p === "OKLCH", ee = P ? Nr(S.l, S.h) : 0, I = P ? {
		x: ee ? Math.min(1, S.c / ee) : 0,
		y: 1 - S.l
	} : {
		x: y.s,
		y: 1 - y.v
	}, te = (P ? S.h : y.h) / 360;
	return /* @__PURE__ */ q(dg, {
		title: "Color",
		header: !1,
		top: /* @__PURE__ */ q("div", {
			class: "color-picker",
			ref: C,
			"data-model": p,
			children: [/* @__PURE__ */ q("div", {
				class: "color-area",
				style: { "--_hue": String(y.h) },
				onPointerDown: D("area"),
				children: [P && /* @__PURE__ */ q(yg, { hue: S.h }), /* @__PURE__ */ q("span", {
					class: "color-handle",
					style: {
						left: `${I.x * 100}%`,
						top: `${I.y * 100}%`,
						"--_color": P ? Sr(jr(S)) : k
					}
				})]
			}), /* @__PURE__ */ q("div", {
				class: "hue-strip",
				style: P ? { background: vg } : void 0,
				onPointerDown: D("hue"),
				children: /* @__PURE__ */ q("span", {
					class: "hue-handle",
					style: {
						left: `${te * 100}%`,
						"--_color": P ? Sr(jr({
							..._g,
							h: S.h
						})) : `hsl(${y.h} 100% 50%)`
					}
				})
			})]
		}),
		beside: c,
		anchor: l,
		onClose: o,
		children: j
	});
}
// src/editors/color/shownColor.ts
function Tg(e, t, n) {
	let r = t.trim();
	if (!r || /currentcolor|inherit|initial|unset|revert/i.test(r)) return n;
	let i = Eg(e, r);
	return i === null || /var\(/i.test(i) ? n : Dg(i) ? i : n;
}
function Eg(e, t) {
	let n = getComputedStyle(e), r = t;
	for (let e = 0; e < 5 && /var\(/i.test(r); e++) {
		let e = !1;
		if (r = r.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\)[^()]*)*))?\)/gi, (t, r, i) => {
			let a = n.getPropertyValue(r).trim() || i?.trim() || "";
			return a || (e = !0), a;
		}), e) return null;
	}
	return r;
}
function Dg(e) {
	try {
		return typeof CSS < "u" && typeof CSS.supports == "function" ? CSS.supports("color", e) : !0;
	} catch {
		return !1;
	}
}
// src/editors/color/ColorEditor.tsx
function Og(e) {
	return /^#[0-9a-f]{8}$/i.test(e) || /^rgba?\([^)]*(?:,[^,)]*){3}\)$/i.test(e) || /^rgba?\([^)]*\/[^)]*\)$/i.test(e);
}
function kg({ config: e, ...t }) {
	let { onChange: n, onRevert: r, values: i, focusRequest: a, onReturnToSearch: o, onTabOut: s } = t, { property: c } = e, l = e.name ?? c, u = mm(t, c), d = u ? "" : Z(t, c), f = e.keywords?.includes(d.trim().toLowerCase()) ?? !1, { color: p, opacity: m } = f ? {
		color: d.trim(),
		opacity: null
	} : jd(d), h = !f && p.trim().toLowerCase() === "transparent", g = Tg(t.element, f ? "" : d, i?.[c] ?? ""), _ = K(null), v = K(null), y = (e) => {
		e.current?.focus(), e.current?.select();
	};
	G(() => {
		a && y(a.edge === "last" && !h ? v : _);
	}, [a]);
	let b = (e) => s ? s(e) : o?.(), x = (e, t) => {
		e !== d && n(c, e, t ? { gesture: t } : void 0);
	}, S = Rh(), C = (e, t) => {
		p && !f && x(Md(p, e), t);
	}, [w, T] = U(!1), E = K(null), D = /* @__PURE__ */ q("button", {
		type: "button",
		class: "color-swatch-button",
		ref: E,
		"aria-label": `Pick ${l}`,
		"aria-expanded": w,
		tabIndex: -1,
		disabled: f,
		onMouseDown: (e) => e.preventDefault(),
		onClick: () => T(!w),
		children: p ? /* @__PURE__ */ q("span", {
			class: "color-swatch color-preview",
			style: { "--_color": g || "transparent" }
		}) : /* @__PURE__ */ q(J, { name: "layout-empty" })
	});
	return /* @__PURE__ */ q(Y, {
		label: l,
		children: [/* @__PURE__ */ q("div", {
			class: "color-editor",
			children: [/* @__PURE__ */ q($, {
				value: Nd(p),
				label: l,
				placeholder: fm(t, c) ? hm : u ? Nd(u) : void 0,
				icon: D,
				inputRef: _,
				tokens: ah(c),
				onCommit: (t) => {
					if (!t.trim()) return x("");
					let n = t.trim().toLowerCase();
					if (e.keywords?.includes(n)) return x(n);
					let r = Pd(t);
					if (!r) return;
					let i = jd(r);
					x(Md(i.color, Og(r) ? i.opacity : m ?? 100));
				},
				onStep: (e, t, n) => {
					let r = dh(t, e, Hu(), ["color"]);
					r && r !== t && x(Md(r, m ?? 100), n);
				},
				onSubmit: o,
				onTab: (e) => e < 0 ? b(-1) : h ? b(1) : y(v)
			}), /* @__PURE__ */ q($, {
				value: h ? "0" : m === null ? "" : String(m),
				label: `${l} opacity`,
				inputRef: v,
				disabled: h,
				onCommit: (e) => {
					if (!e.trim()) return C(100);
					let t = Fd(e);
					t !== null && C(t);
				},
				onStep: h ? void 0 : (e, t, n) => C((Fd(t) ?? m ?? 100) + e, n),
				onScrub: (e, t, n) => {
					let i = Fd(t) ?? m ?? 100, { offset: a, overflow: o } = S(n, e, i, 1, 0, 100);
					return a === 0 ? r?.(c, n) : C(i + a, n), o;
				},
				onSubmit: o,
				onTab: (e) => e > 0 ? b(1) : y(_)
			})]
		}), w && /* @__PURE__ */ q(wg, {
			property: c,
			color: f ? "" : p,
			computed: g,
			opacity: m,
			onPick: (e, t, n) => x(Md(e, t), n),
			onRevert: (e) => r?.(c, e),
			onClose: () => T(!1),
			trigger: () => E.current,
			...hg(() => E.current)
		})]
	});
}
function Ag(e) {
	let { property: t, name: n, keywords: r, ...i } = e, a = {
		property: t,
		name: n,
		keywords: r
	};
	return {
		id: t,
		properties: [t],
		component: (e) => /* @__PURE__ */ q(kg, {
			...e,
			config: a
		}),
		...i
	};
}
var jg = Ag({
	property: "color",
	label: "Color"
}), Mg = Ag({
	property: "background-color",
	name: "bg-color",
	label: "Background color",
	aliases: ["bg-color"]
}), Ng = Q({
	property: "text-decoration-line",
	name: "decoration-line",
	label: "Decoration line",
	options: Ko,
	aliases: [
		"underline",
		"overline",
		"line-through",
		"no-underline"
	]
}), Pg = Ag({
	property: "text-decoration-color",
	name: "decoration-color",
	label: "Decoration color"
}), Fg = Q({
	property: "text-decoration-style",
	name: "decoration-style",
	label: "Decoration style",
	options: Yo,
	aliases: [
		"decoration-solid",
		"decoration-double",
		"decoration-dotted",
		"decoration-dashed",
		"decoration-wavy"
	]
}), Ig = Hh({
	property: "text-decoration-thickness",
	name: "decoration-width",
	label: "Decoration width",
	scrub: !0,
	aliases: ["decoration-auto", "decoration-from-font"]
}), Lg = Hh({
	property: "text-underline-offset",
	name: "underline-offset",
	label: "Underline offset",
	scrub: !0,
	aliases: ["underline-offset"]
}), Rg = Ag({
	property: "outline-color",
	label: "Outline color"
}), zg = Q({
	property: "outline-style",
	label: "Outline style",
	options: Zo,
	aliases: [
		"outline-solid",
		"outline-dashed",
		"outline-dotted",
		"outline-double",
		"outline-none"
	]
}), Bg = Hh({
	property: "outline-width",
	label: "Outline width",
	scrub: !0
}), Vg = Hh({
	property: "outline-offset",
	label: "Outline offset",
	scrub: !0
}), Hg = Ah({
	property: "list-style-type",
	label: "List style type",
	presets: zo,
	placeholder: "—",
	customLabel: "custom list-style-type",
	aliases: [
		"list-disc",
		"list-decimal",
		"list-none"
	]
}), Ug = Q({
	property: "list-style-position",
	name: "list-position",
	label: "List style position",
	options: Bo,
	aliases: ["list-inside", "list-outside"]
}), Wg = Q({
	property: "overscroll-behavior",
	name: "overscroll",
	label: "Overscroll behavior",
	options: Uo,
	aliases: [
		"overscroll",
		"overscroll-auto",
		"overscroll-contain",
		"overscroll-none"
	]
}), Gg = Ag({
	property: "fill",
	label: "Fill",
	keywords: ["none"]
}), Kg = Ag({
	property: "stroke",
	label: "Stroke",
	keywords: ["none"]
}), qg = Hh({
	property: "stroke-width",
	label: "Stroke width",
	scrub: !0
});
// src/ui/components/LayerList/LayerList.tsx
function Jg({ label: e, class: t, items: n, mixed: r, open: i, onOpen: a, onAdd: o, noAdd: s = !1, onRemove: c, noun: l, panelTitle: u, focusRequest: d, children: f, footer: p, single: m = !1 }) {
	let h = K(null), g = K(null);
	G(() => {
		d && g.current?.focus();
	}, [d]);
	let _ = (e = !1) => {
		let t = i;
		a(null), e || requestAnimationFrame(() => h.current?.querySelectorAll(".layer-chip-open")[t ?? 0]?.focus());
	}, v = i !== null && (m || i < n.length);
	W(() => {
		i !== null && !v && a(null);
	}, [i, v]);
	let y = (e, t) => /* @__PURE__ */ q("button", {
		type: "button",
		class: "layer-chip-open",
		ref: t === 0 ? g : void 0,
		"aria-label": `Edit ${l}: ${e.name}`,
		onClick: () => a(i === t ? null : t),
		children: [e.swatch, /* @__PURE__ */ q("span", {
			class: "layer-chip-name",
			children: [/* @__PURE__ */ q("span", {
				class: "layer-chip-label",
				children: e.name
			}), e.hint && /* @__PURE__ */ q("span", {
				class: "layer-chip-hint",
				children: e.hint
			})]
		})]
	});
	return /* @__PURE__ */ q(Y, {
		label: e,
		class: t ? `layer-list-row ${t}` : "layer-list-row",
		children: [/* @__PURE__ */ q("div", {
			class: "layer-list",
			ref: h,
			children: [
				r && /* @__PURE__ */ q("span", {
					class: "layer-mixed field-box",
					children: "Mixed"
				}),
				n.map((e, t) => /* @__PURE__ */ q("div", {
					class: "layer-chip field-box",
					"data-open": i === t || void 0,
					children: [e.tooltip ? /* @__PURE__ */ q(Yp, {
						text: e.tooltip,
						block: !0,
						align: "end",
						side: "bottom",
						children: y(e, t)
					}) : y(e, t), /* @__PURE__ */ q("button", {
						type: "button",
						class: "layer-chip-remove",
						"aria-label": `Remove ${l}`,
						onClick: () => c(t),
						children: /* @__PURE__ */ q(J, { name: "close-small" })
					})]
				}, t)),
				!s && /* @__PURE__ */ q("button", {
					type: "button",
					class: "layer-add",
					ref: n.length || r ? void 0 : g,
					"aria-label": `Add a ${l}`,
					onClick: o,
					children: /* @__PURE__ */ q(J, { name: "plus" })
				})
			]
		}), v && f && /* @__PURE__ */ q(dg, {
			title: u,
			beside: () => h.current?.closest(".property-dialog")?.getBoundingClientRect() ?? null,
			anchor: () => {
				let e = h.current;
				return (e?.querySelector(".layer-chip[data-open]") ?? e?.querySelector(".layer-add") ?? e?.closest(".property-row"))?.getBoundingClientRect() ?? null;
			},
			onClose: _,
			footer: p,
			children: f
		})]
	});
}
// src/editors/shadow/ShadowRows.tsx
var Yg = "text-indent", Xg = "stroke-width", Zg = Ag({
	property: "color",
	name: "color",
	label: "Shadow color"
});
function Qg({ element: e, lengths: t, values: n, onChange: r, onRevert: i }) {
	let a = Bh({
		onChange: (e, t, n) => r(e, t, n?.gesture),
		onRevert: (e, t) => i(t)
	});
	return /* @__PURE__ */ q(F, { children: [t.map(({ part: e, kind: t }) => /* @__PURE__ */ q(Y, {
		label: e,
		children: /* @__PURE__ */ q($, {
			value: n[e] ?? "",
			label: `shadow ${e}`,
			placeholder: "0",
			tokens: ah(t),
			onCommit: (i) => {
				let a = i.trim() ? rd(t, i) : "";
				a !== null && a !== (n[e] ?? "") && r(e, a);
			},
			onStep: (n, i, a) => {
				let o = Ih(t, i || "0px", n, "0px");
				o && r(e, o, a);
			},
			onScrub: (n, r, i, o) => a({
				property: t,
				writes: e,
				base: () => "0px"
			}, n, r || "0px", i, o)
		})
	}, e)), /* @__PURE__ */ q(Zg.component, {
		element: e,
		values: { color: n.color ?? "" },
		declared: { color: n.color ?? "" },
		onChange: (e, t, n) => r("color", t, n?.gesture),
		onRevert: (e, t) => i(t)
	})] });
}
// src/editors/mask/mask.ts
var $g = [
	"to top",
	"to top right",
	"to right",
	"to bottom right",
	"to bottom",
	"to bottom left",
	"to left",
	"to top left",
	"left and right",
	"top and bottom",
	"angle"
], e_ = [
	"center",
	"top left",
	"top",
	"top right",
	"right",
	"bottom right",
	"bottom",
	"bottom left",
	"left"
], t_ = [
	"linear",
	"radial",
	"custom",
	"none"
], n_ = {
	type: "linear",
	direction: "to bottom",
	angle: "",
	from: "50%",
	to: ""
};
function r_(e) {
	let t = e.trim();
	if (!t) return null;
	if (t.toLowerCase() === "none") return "none";
	let n = H(t, ",").map((e) => e.trim()), r = [];
	for (let e = 0; e < n.length; e++) {
		let t = c_(n[e]), i = e + 1 < n.length ? c_(n[e + 1]) : null, a = t && i && a_(t, i);
		a && t?.type === "linear" ? (r.push({
			...t,
			direction: a
		}), e++) : r.push(t ?? {
			type: "custom",
			text: n[e]
		});
	}
	return r;
}
var i_ = {
	"to right": ["to left", "left and right"],
	"to left": ["to right", "left and right"],
	"to bottom": ["to top", "top and bottom"],
	"to top": ["to bottom", "top and bottom"]
};
function a_(e, t) {
	if (e.type !== "linear" || t.type !== "linear" || e.from !== t.from || e.to !== t.to) return null;
	let n = i_[e.direction];
	return n && n[0] === t.direction ? n[1] : null;
}
var o_ = /^(black|white|#000(000)?(ff)?|#fff(fff)?(ff)?)$/i, s_ = /^transparent$/i;
function c_(e) {
	let t = /^(linear|radial)-gradient\((.*)\)$/is.exec(e);
	if (!t) return null;
	let n = H(t[2], ",").map((e) => e.trim().replace(/\s+/g, " ")), r = n.slice(-2), i = n.slice(0, -2);
	if (r.length !== 2 || i.length > 1) return null;
	let [a, o] = r.map((e) => H(e, " "));
	if (!o_.test(a[0] ?? "") || !s_.test(o[0] ?? "") || a.length > 2 || o.length > 2) return null;
	let s = a[1] ?? "", c = o[1] ?? "", l = i[0]?.toLowerCase();
	if (t[1]?.toLowerCase() === "linear") {
		if (!l) return {
			type: "linear",
			direction: "to bottom",
			angle: "",
			from: s,
			to: c
		};
		let e = l_(l);
		return e ? {
			type: "linear",
			direction: e,
			angle: "",
			from: s,
			to: c
		} : {
			type: "linear",
			direction: "angle",
			angle: i[0],
			from: s,
			to: c
		};
	}
	if (!l) return {
		type: "radial",
		at: "center",
		from: s,
		to: c
	};
	let u = /^at (.+)$/.exec(l), d = u ? u_(u[1]) : null;
	return d ? {
		type: "radial",
		at: d,
		from: s,
		to: c
	} : null;
}
function l_(e) {
	let t = e.split(" ");
	if (t[0] !== "to" || t.length < 2 || t.length > 3) return null;
	let n = t.slice(1), r = n.find((e) => e === "top" || e === "bottom"), i = n.find((e) => e === "left" || e === "right");
	if (+!!r + +!!i !== n.length) return null;
	let a = [
		"to",
		r,
		i
	].filter(Boolean).join(" ");
	return $g.includes(a) ? a : null;
}
function u_(e) {
	let t = e.split(" ").filter((e) => e !== "center");
	if (!t.length || e === "50% 50%") return "center";
	let n = t.find((e) => e === "top" || e === "bottom"), r = t.find((e) => e === "left" || e === "right");
	return +!!n + +!!r === t.length ? [n, r].filter(Boolean).join(" ") : null;
}
function d_(e, t) {
	return `black${e ? ` ${e}` : ""}, transparent${t ? ` ${t}` : ""}`;
}
function f_(e) {
	if (e.type === "custom") return e.text.trim() ? [e.text.trim()] : [];
	if (e.type === "radial") return [`radial-gradient(${e.at === "center" ? "" : `at ${e.at}, `}${d_(e.from, e.to)})`];
	let t = (t) => `linear-gradient(${t}, ${d_(e.from, e.to)})`;
	return e.direction === "left and right" ? [t("to right"), t("to left")] : e.direction === "top and bottom" ? [t("to bottom"), t("to top")] : e.direction === "angle" ? [t(e.angle.trim() || "180deg")] : [t(e.direction)];
}
function p_(e) {
	return e === "none" ? "none" : e.flatMap(f_).join(", ");
}
function m_(e, t) {
	let n = [["mask-image", e]], r = r_(e), i = t("mask-composite");
	return Array.isArray(r) && r.some((e) => e.type !== "custom") ? i !== "intersect" && n.push(["mask-composite", "intersect"]) : !Array.isArray(r) && i === "intersect" && n.push(["mask-composite", ""]), n;
}
function h_(e) {
	let t = e.trim();
	return /^-?\d*\.?\d+$/.test(t) ? `${t}%` : t;
}
function g_(e) {
	let t = e.trim().replace(/\s+/g, " ");
	if (!t) return null;
	let n = /^-?\d*\.?\d+$/.test(t) ? `${t}deg` : t;
	return typeof CSS < "u" && typeof CSS.supports == "function" ? CSS.supports("rotate", n) ? n : null : /^-?\d*\.?\d+(deg|turn|rad|grad)$|^(var|calc)\(/.test(n) ? n : null;
}
function __(e, t) {
	let n = /^(-?\d*\.?\d+)(deg|turn|rad|grad)?$/.exec(e.trim());
	if (!n) return null;
	let r = n[2] ?? "deg", i = r === "deg" || r === "grad" ? t : t / 100;
	return `${Math.round((Number(n[1]) + i) * 100) / 100}${r}`;
}
// src/editors/shadow/shadow.ts
var v_ = /^(-?\d*\.?\d+([a-z]+|%)?|(calc|min|max|clamp)\(.*\))$/i, y_ = /^var\(.*\)$/i;
function b_(e, t) {
	let n = H(e.trim(), " ").filter(Boolean), r = [], i = "", a = !1, o = !1;
	for (let [e, t] of n.entries()) {
		if (t.toLowerCase() === "inset") {
			if (a || e !== 0 && e !== n.length - 1) return null;
			a = !0;
			continue;
		}
		let s = e === n.length - 1 || e === n.length - 2 && n.at(-1)?.toLowerCase() === "inset";
		if (!(!v_.test(t) && (!y_.test(t) || s && !i && r.length >= 2))) {
			if (o) return null;
			r.push(t);
		} else if (!i) i = t, o = r.length > 0;
		else return null;
	}
	return r.length < 2 || r.length > t ? null : {
		lengths: r.map((e) => e === "0" ? "0px" : e),
		color: i,
		inset: a
	};
}
// src/editors/filter/filter.ts
var x_ = {
	blur: {
		kind: "length",
		start: "4px",
		neutral: "0px",
		takes: "px",
		hint: "How far it blurs: 0 is sharp."
	},
	brightness: {
		kind: "amount",
		start: "150%",
		neutral: "100%",
		takes: "%",
		hint: "100% is unchanged, less is darker, more is brighter."
	},
	contrast: {
		kind: "amount",
		start: "150%",
		neutral: "100%",
		takes: "%",
		hint: "100% is unchanged, 0% is flat gray, more is punchier."
	},
	saturate: {
		kind: "amount",
		start: "150%",
		neutral: "100%",
		takes: "%",
		hint: "100% is unchanged, 0% is gray, more is more vivid."
	},
	grayscale: {
		kind: "share",
		start: "100%",
		neutral: "0%",
		takes: "0–100%",
		hint: "0% is unchanged, 100% is fully gray."
	},
	sepia: {
		kind: "share",
		start: "100%",
		neutral: "0%",
		takes: "0–100%",
		hint: "0% is unchanged, 100% is fully sepia."
	},
	invert: {
		kind: "share",
		start: "100%",
		neutral: "0%",
		takes: "0–100%",
		hint: "0% is unchanged, 100% is fully inverted."
	},
	opacity: {
		kind: "share",
		start: "50%",
		neutral: "100%",
		takes: "0–100%",
		hint: "100% is unchanged, 0% is invisible."
	},
	"hue-rotate": {
		kind: "angle",
		start: "90deg",
		neutral: "0deg",
		takes: "deg",
		hint: "Turns every hue around the color wheel: 180deg swaps them for their opposites."
	},
	"drop-shadow": {
		kind: "shadow",
		start: "0 4px 4px #00000040",
		takes: "shadow",
		hint: "It follows the element's shape, transparent parts too."
	}
};
[...Object.keys(x_)];
var S_ = {
	custom: "as written",
	none: "no filter"
}, C_ = "A filter the page writes that isn't one of these (url(#noise)), as CSS writes it.";
function w_(e) {
	return `Declares ${e}: none, taking off one the page sets (at a width, say). × on the chip declares nothing instead.`;
}
var T_ = {
	fn: "blur",
	value: x_.blur.start
}, E_ = (e) => Object.hasOwn(x_, e);
function D_(e) {
	let t = e.trim();
	return t ? t.toLowerCase() === "none" ? "none" : H(t, " ").map((e) => e.trim()).filter(Boolean).map((e) => {
		let t = /^([a-z-]+)\((.*)\)$/is.exec(e), n = t?.[1]?.toLowerCase() ?? "";
		return t && E_(n) ? {
			fn: n,
			value: t[2].trim().replace(/\s+/g, " ")
		} : {
			fn: "custom",
			text: e
		};
	}) : null;
}
function O_(e) {
	return e.fn === "custom" ? e.text.trim() : `${e.fn}(${e.value.trim() || x_[e.fn].start})`;
}
function k_(e) {
	return e === "none" ? "none" : e.map(O_).filter(Boolean).join(" ");
}
function A_(e) {
	return typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports("filter", e);
}
var j_ = /^-?\d*\.?\d+$/, M_ = (e) => Math.round(e * 100) / 100;
function N_(e, t) {
	let n = t.trim().replace(/\s+/g, " ");
	if (!n) return null;
	let { kind: r } = x_[e], i = (t) => A_(`${e}(${t})`) ? t : null;
	if (/^(var|calc|min|max|clamp)\(/i.test(n)) return i(n);
	switch (r) {
		case "length": return j_.test(n) ? Number(n) >= 0 ? `${Number(n)}px` : null : n.startsWith("-") ? null : i(n.toLowerCase());
		case "amount":
		case "share": {
			let e = /^(\d*\.?\d+)(%?)$/.exec(n);
			if (!e) return null;
			let t = Number(e[1]), i = !e[2] && e[1].includes(".") ? t * 100 : t;
			return `${M_(r === "share" ? Math.min(100, i) : i)}%`;
		}
		case "angle": return g_(n);
		case "shadow": return i(n);
	}
}
var P_ = {
	length: "px",
	amount: "%",
	share: "%",
	angle: "deg"
};
function F_(e) {
	let { kind: t } = x_[e];
	return {
		min: t === "angle" ? -Infinity : 0,
		max: t === "share" ? 100 : Infinity
	};
}
function I_(e, t, n) {
	let { kind: r, start: i } = x_[e];
	if (r === "shadow") return null;
	let a = P_[r], o = N_(e, t.trim() || i), s = o && /^(-?\d*\.?\d+)([a-z%]*)$/.exec(o);
	if (!s) return null;
	let c = s[2] || a, { min: l, max: u } = F_(e);
	return `${Math.min(u, Math.max(l, M_(Number(s[1]) + n)))}${c}`;
}
function L_(e) {
	let t = b_(e, 3);
	if (!t || t.inset) return null;
	let [n, r, i = ""] = t.lengths;
	return {
		x: n,
		y: r,
		blur: i,
		color: t.color
	};
}
function R_(e) {
	return [
		e.x.trim() || "0",
		e.y.trim() || "0",
		e.blur.trim(),
		e.color.trim()
	].filter(Boolean).join(" ");
}
// src/editors/filter/FilterEditor.tsx
var z_ = (e) => e === "none" ? "none" : e.fn;
function B_(e) {
	return e === "none" ? "none" : {
		fn: e,
		value: x_[e].start
	};
}
function V_(e, t) {
	if (t === "none") return w_(e.property);
	let n = t === "custom" ? C_ : x_[t].hint;
	return e.note ? `${e.note} ${n}` : n;
}
function H_(e) {
	return e === "none" ? { name: "none" } : e.fn === "custom" ? {
		name: "custom",
		hint: e.text
	} : {
		name: e.fn,
		hint: e.value || x_[e.fn].start
	};
}
function U_({ config: e, ...t }) {
	let n = e.property, r = Z(t, n), i = fm(t, n), a = i ? null : D_(r), o = a === "none" ? ["none"] : a ?? [], [s, c] = U(null), l = (e, r = {}) => {
		t.onChange(n, e.includes("none") ? "none" : k_(e), { gesture: r });
	}, u = () => {
		let e = [...o.filter((e) => e !== "none"), T_];
		l(e), c(e.length - 1);
	}, d = (e) => {
		let r = o.filter((t, n) => n !== e);
		r.length ? l(r) : t.onChange(n, "", { gesture: {} }), c(null);
	}, f = (e, t, n) => {
		if (t === "none") return l(["none"], n);
		l(o.map((n, r) => r === e ? t : n).filter((e) => e !== "none"), n);
	}, p = s === null ? void 0 : o[s];
	return /* @__PURE__ */ q(Jg, {
		label: n,
		class: "filter-editor",
		items: o.map(H_),
		mixed: i,
		open: s,
		onOpen: c,
		onAdd: u,
		noAdd: a === "none",
		onRemove: d,
		noun: e.noun,
		panelTitle: e.title,
		focusRequest: t.focusRequest,
		footer: p && V_(e, z_(p)),
		children: s !== null && p && /* @__PURE__ */ q(G_, {
			...t,
			config: e,
			filter: p,
			onUpdate: (e, t) => f(s, e, t)
		})
	});
}
var W_ = [
	{
		part: "x",
		kind: Yg
	},
	{
		part: "y",
		kind: Yg
	},
	{
		part: "blur",
		kind: Xg
	}
];
function G_(e) {
	let { config: t, filter: n, onUpdate: r, onRevert: i } = e, a = t.property, o = z_(n), s = Rh(), c = n !== "none" && n.fn === "drop-shadow" ? L_(n.value || x_["drop-shadow"].start) : null, l = (e, t, i) => {
		c && n !== "none" && n.fn === "drop-shadow" && r({
			...n,
			value: R_({
				...c,
				[e]: t
			})
		}, i);
	}, u = (e, t, n) => /* @__PURE__ */ q(Y, {
		label: "value",
		children: /* @__PURE__ */ q($, {
			value: e,
			label: "filter value",
			placeholder: o === "custom" ? "url(#noise)" : x_["drop-shadow"].start,
			onCommit: (r) => {
				let i = kd(r.trim().replace(/\s+/g, " ")), a = i ? t(i) : "";
				a !== null && a !== e && n(a);
			}
		})
	});
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "function",
			children: /* @__PURE__ */ q(lm, {
				value: o,
				options: [...t.functions, "none"],
				label: "filter function",
				clearable: !1,
				hintFor: (e) => e === "custom" || e === "none" ? S_[e] : x_[e]?.takes,
				onChange: (e) => e !== o && e !== "custom" && r(B_(e))
			})
		}),
		n !== "none" && n.fn !== "custom" && n.fn !== "drop-shadow" && /* @__PURE__ */ q(Y, {
			label: "value",
			children: /* @__PURE__ */ q($, {
				value: n.value,
				label: "filter value",
				placeholder: x_[n.fn].start,
				onCommit: (e) => {
					let t = e.trim() ? N_(n.fn, e) : "";
					t !== null && t !== n.value && r({
						...n,
						value: t
					});
				},
				onStep: (e, t, i) => {
					let a = I_(n.fn, t, e);
					a && r({
						...n,
						value: a
					}, i);
				},
				onScrub: (e, t, o) => {
					let { min: c, max: l } = F_(n.fn), u = Number.parseFloat(I_(n.fn, t, 0) ?? ""), { offset: d, overflow: f } = s(o, e, u, 1, c, l);
					if (d === 0) i?.(a, o);
					else {
						let e = I_(n.fn, t, d);
						e && r({
							...n,
							value: e
						}, o);
					}
					return f;
				}
			})
		}),
		c && /* @__PURE__ */ q(Qg, {
			element: e.element,
			lengths: W_,
			values: { ...c },
			onChange: (e, t, n) => l(e, t, n),
			onRevert: (e) => i?.(a, e)
		}),
		n !== "none" && n.fn === "drop-shadow" && !c && u(n.value, (e) => A_(`drop-shadow(${e})`) ? e : null, (e) => r({
			...n,
			value: e
		})),
		n !== "none" && n.fn === "custom" && u(n.text, (e) => A_(e) ? e : null, (e) => r({
			fn: "custom",
			text: e
		}))
	] });
}
function K_(e) {
	return {
		id: e.property,
		label: e.label,
		properties: [e.property],
		aliases: e.aliases,
		component: (t) => /* @__PURE__ */ q(U_, {
			...t,
			config: e
		})
	};
}
var q_ = Object.keys(x_), J_ = K_({
	property: "filter",
	label: "Filter",
	title: "Filter",
	noun: "filter",
	functions: q_,
	aliases: [
		"blur",
		"brightness-150",
		"contrast-150",
		"drop-shadow",
		"grayscale",
		"hue-rotate-90",
		"invert",
		"saturate-150",
		"sepia",
		"filter-none"
	]
}), Y_ = K_({
	property: "backdrop-filter",
	label: "Backdrop filter",
	title: "Backdrop Filter",
	noun: "backdrop filter",
	functions: q_.filter((e) => e !== "drop-shadow"),
	note: "On what's behind, seen through a see-through background.",
	aliases: [
		"backdrop-blur",
		"backdrop-brightness-150",
		"backdrop-contrast-150",
		"backdrop-grayscale",
		"backdrop-hue-rotate-90",
		"backdrop-invert",
		"backdrop-opacity-50",
		"backdrop-saturate-150",
		"backdrop-sepia",
		"backdrop-filter-none"
	]
}), X_ = [
	"x",
	"y",
	"z"
], Z_ = (e) => `--pilot-rotate-${e}`, Q_ = X_.map((e) => `rotate${e.toUpperCase()}(var(${Z_(e)}, 0deg))`).join(" "), $_ = (e) => e.includes("--pilot-rotate-");
function ev(e) {
	let t = e.trim();
	return t && t !== "none" && !$_(t) ? `${t} ${Q_}` : Q_;
}
var tv = /^-?\d*\.?\d+$/;
function nv(e) {
	let t = kd(e.trim().replace(/\s+/g, " ")).toLowerCase();
	if (!t) return null;
	if (t === "none") return "none";
	let n = t.split(" "), r = n.at(-1);
	tv.test(r) && (n[n.length - 1] = `${Number(r)}deg`);
	let i = n.join(" ");
	return typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports("rotate", i) ? i : null;
}
function rv(e) {
	return g_(kd(e.trim()));
}
function iv(e, t) {
	let n = e.trim() || "0deg", r = /^(.*?)(-?\d*\.?\d+)(deg|turn|rad|grad)?$/.exec(n);
	if (!r) return null;
	let i = r[3] ?? "deg", a = i === "turn" || i === "rad" ? t / 100 : t;
	return `${r[1]}${Math.round((Number(r[2]) + a) * 100) / 100}${i}`;
}
// src/editors/query.ts
function av(e) {
	return e.toLowerCase().replace(/[\s-]+/g, "");
}
// src/editors/transforms/perspective.tsx
var ov = /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("span", {
	class: "alert",
	children: "Add perspective"
}), " to the parent to see it in 3D"] });
function sv(e) {
	return !!e && getComputedStyle(e).perspective !== "none";
}
function cv(e, t, n) {
	let r = t && !sv(e.parentElement), i = K(!1);
	W(() => {
		r !== i.current && (i.current = r, n?.(r ? ov : null));
	}, [r]), W(() => () => {
		i.current && n?.(null);
	}, []);
}
// src/editors/rotate/RotateEditor.tsx
var lv = "rotate";
function uv(e) {
	let t = av(e);
	for (let e of X_) if (t.startsWith(`rotate${e}`)) return e;
	return null;
}
function dv(e) {
	let { onChange: t, onRevert: n, focusRequest: r, onReturnToSearch: i, onTabOut: a, query: o = "" } = e, s = Z(e, lv), c = (t) => Z(e, Z_(t)), l = X_.some((e) => c(e)), [u, d] = U(() => l || uv(o) ? "axes" : "one");
	G(() => {
		uv(o) && d("axes");
	}, [o]);
	let f = K(Object.fromEntries(["one", ...X_].map((e) => [e, { current: null }]))), [p, m] = U(null);
	G(() => {
		if (!r) return;
		let e = uv(r.query);
		e ? (d("axes"), m(e)) : m(u === "axes" ? r.edge === "last" ? "z" : "x" : "one");
	}, [r]), G(() => {
		p && (f.current[p]?.current?.focus(), f.current[p]?.current?.select(), m(null));
	}, [p, u]);
	let h = (e) => a ? a(e) : i?.(), [g, _] = U(!1);
	cv(e.element, g, e.onHint);
	let v = (n, r, i = {}) => {
		t(Z_(n), r, { gesture: i });
		let a = Z(e, "transform");
		if (X_.some((e) => e === n ? r : c(e))) {
			let e = ev(a);
			e !== a && t("transform", e, { gesture: i });
		} else $_(a) && t("transform", "", { gesture: i });
	}, y = /* @__PURE__ */ q(Yp, {
		text: u === "one" ? "Split" : "One value",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": u === "one" ? "Rotate each axis" : "One rotate value",
			"aria-pressed": u === "axes",
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => {
				let e = u === "one" ? "axes" : "one";
				d(e), m(e === "axes" ? "x" : "one");
			},
			children: u === "one" ? /* @__PURE__ */ q(J, { name: "rotate-all" }) : X_.map((e) => /* @__PURE__ */ q(J, { name: `rotate-${e}` }, e))
		})
	});
	return u === "one" ? /* @__PURE__ */ q("div", {
		class: "split-editor rotate-editor",
		"data-view": "one",
		children: /* @__PURE__ */ q(Y, {
			label: lv,
			action: y,
			children: /* @__PURE__ */ q($, {
				value: s,
				label: "rotate value",
				placeholder: fm(e, lv) || l && !s ? hm : "0deg",
				inputRef: f.current.one,
				onCommit: (e) => {
					if (!e.trim()) return s && t(lv, "");
					let n = nv(e);
					n && n !== s && t(lv, n);
				},
				onStep: (e, n, r) => {
					let i = iv(n, e);
					i && t(lv, i, r && { gesture: r });
				},
				onScrub: (e, r, i) => {
					if (e === 0) return void n?.(lv, i);
					let a = iv(r, e);
					a && t(lv, a, { gesture: i });
				},
				onSubmit: i,
				onTab: h,
				dial: !0
			})
		})
	}) : /* @__PURE__ */ q("div", {
		class: "split-editor rotate-editor",
		"data-view": "axes",
		children: /* @__PURE__ */ q(Y, {
			label: /* @__PURE__ */ q("span", {
				class: "row-labels",
				children: X_.map((e) => /* @__PURE__ */ q("span", { children: `rotate-${e}` }, e))
			}),
			class: "parts",
			action: y,
			children: /* @__PURE__ */ q("div", {
				class: "stack",
				children: X_.map((t, r) => /* @__PURE__ */ q("span", {
					class: "field",
					onFocusIn: t === "z" ? void 0 : () => _(!0),
					onFocusOut: t === "z" ? void 0 : () => _(!1),
					children: /* @__PURE__ */ q($, {
						value: c(t),
						label: `rotate ${t}`,
						placeholder: fm(e, Z_(t)) ? hm : "0deg",
						inputRef: f.current[t],
						onCommit: (e) => {
							let n = e.trim() ? rv(e) : "";
							n !== null && n !== c(t) && v(t, n);
						},
						onStep: (e, n, r) => {
							let i = iv(n, e);
							i && v(t, i, r);
						},
						onScrub: (e, r, i) => {
							if (e === 0) {
								n?.(Z_(t), i), n?.("transform", i);
								return;
							}
							let a = iv(r, e);
							a && v(t, a, i);
						},
						onSubmit: i,
						dial: !0,
						onTab: (e) => {
							let t = r + e;
							t >= 0 && t < X_.length ? m(X_[t]) : h(e);
						}
					})
				}, t))
			})
		})
	});
}
var fv = {
	id: lv,
	label: "Rotate",
	properties: [lv, ...X_.map(Z_)],
	reads: ["transform"],
	aliases: [
		"rotate-45",
		"rotate-none",
		"rotate-x-45",
		"rotate-y-45",
		"rotate-z-45"
	],
	component: dv
}, pv = [
	"x",
	"y",
	"z"
], mv = (e, t) => `--pilot-${e}-${t}`, hv = (e, t) => t.includes(`--pilot-${e}-`), gv = {
	translate: "0px",
	scale: "1"
};
function _v(e, t) {
	let n = t.trim(), r = n && n !== "none" ? H(n, " ").map((e) => e.trim()).filter(Boolean) : [], i = gv[e], a = r[0] ?? i;
	return {
		x: a,
		y: r[1] ?? (e === "scale" && r.length === 1 ? a : i),
		z: r[2] ?? i
	};
}
function vv(e, t, n = pv) {
	if (hv(e, t)) return t;
	let r = _v(e, t), i = pv.map((t) => n.includes(t) ? `var(${mv(e, t)}, ${r[t]})` : r[t]);
	return !n.includes("z") && r.z === gv[e] && i.pop(), i.join(" ");
}
function yv(e, t) {
	let n = kd(t.trim().replace(/\s+/g, " "));
	if (!n) return null;
	if (n.toLowerCase() === "none") return "none";
	let r = H(n, " ").map((e) => e.trim()).filter(Boolean);
	if (r.length > 3) return null;
	let i = r.map((t) => bv(e, t));
	if (i.some((e) => e === null)) return null;
	let a = i.join(" ");
	return typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports(e, a) ? a : null;
}
function bv(e, t) {
	return rd(e, t);
}
// src/editors/transforms/AxesEditor.tsx
var xv = {
	translate: "0px",
	scale: "1"
};
function Sv({ config: e, ...t }) {
	let { property: n, placeholder: r } = e, i = e.axes ?? pv, { onChange: a, onRevert: o, focusRequest: s, onReturnToSearch: c, onTabOut: l, query: u = "" } = t, d = Z(t, n), f = (e) => Z(t, mv(n, e)), p = i.some((e) => f(e)), m = (e) => {
		let t = av(e);
		for (let e of i) if (t.startsWith(`${n}${e}`)) return e;
		return null;
	}, [h, g] = U(() => p || m(u) ? "axes" : "one");
	G(() => {
		m(u) && g("axes");
	}, [u]);
	let _ = K(Object.fromEntries(["one", ...pv].map((e) => [e, { current: null }]))), [v, y] = U(null);
	G(() => {
		if (!s) return;
		let e = m(s.query);
		e ? (g("axes"), y(e)) : y(h === "axes" ? s.edge === "last" ? i.at(-1) : "x" : "one");
	}, [s]), G(() => {
		v && (_.current[v]?.current?.focus(), _.current[v]?.current?.select(), y(null));
	}, [v, h]);
	let b = (e) => l ? l(e) : c?.(), [x, S] = U(!1);
	cv(t.element, x, t.onHint);
	let C = (e, t = {}) => {
		for (let e of i) f(e) && a(mv(n, e), "", { gesture: t });
		a(n, e, { gesture: t });
	}, w = (e, t, r = {}) => {
		if (a(mv(n, e), t, { gesture: r }), i.some((n) => n === e ? t : f(n))) {
			let e = vv(n, d, i);
			e !== d && a(n, e, { gesture: r });
		} else hv(n, d) && a(n, "", { gesture: r });
	}, T = (e, t) => /\s/.test(e.trim()) ? null : _d(n, e, t, xv[n]), E = /* @__PURE__ */ q(Yp, {
		text: h === "one" ? "Split" : "One value",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": h === "one" ? `${e.label} each axis` : `One ${n} value`,
			"aria-pressed": h === "axes",
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => {
				let e = h === "one" ? "axes" : "one";
				g(e), y(e === "axes" ? "x" : "one");
			},
			children: h === "one" ? /* @__PURE__ */ q(J, { name: `${n}-all` }) : i.map((e) => /* @__PURE__ */ q(J, { name: `${n}-${e}` }, e))
		})
	});
	return h === "one" ? /* @__PURE__ */ q("div", {
		class: "split-editor",
		"data-view": "one",
		children: /* @__PURE__ */ q(Y, {
			label: n,
			action: E,
			children: /* @__PURE__ */ q($, {
				value: hv(n, d) ? "" : d,
				label: `${n} value`,
				placeholder: fm(t, n) || p ? hm : r,
				inputRef: _.current.one,
				onCommit: (e) => {
					if (!e.trim()) return (d || p) && C("");
					let t = yv(n, e);
					t && t !== d && C(t);
				},
				onStep: (e, t, n) => {
					let r = T(t, e);
					r && C(r, n);
				},
				onScrub: (e, t, r) => {
					if (e === 0) return void o?.(n, r);
					let i = T(t, e);
					i && C(i, r);
				},
				onSubmit: c,
				onTab: b
			})
		})
	}) : /* @__PURE__ */ q("div", {
		class: "split-editor",
		"data-view": "axes",
		children: /* @__PURE__ */ q(Y, {
			label: /* @__PURE__ */ q("span", {
				class: "row-labels",
				children: i.map((e) => /* @__PURE__ */ q("span", { children: `${n}-${e}` }, e))
			}),
			class: "parts",
			action: E,
			children: /* @__PURE__ */ q("div", {
				class: "stack",
				children: i.map((a, s) => /* @__PURE__ */ q("span", {
					class: "field",
					onFocusIn: e.depth?.includes(a) ? () => S(!0) : void 0,
					onFocusOut: e.depth?.includes(a) ? () => S(!1) : void 0,
					children: /* @__PURE__ */ q($, {
						value: f(a),
						label: `${n} ${a}`,
						placeholder: fm(t, mv(n, a)) ? hm : r,
						inputRef: _.current[a],
						onCommit: (e) => {
							let t = e.trim() ? bv(n, e) : "";
							t !== null && t !== f(a) && w(a, t);
						},
						onStep: (e, t, r) => {
							let i = _d(n, t, e, xv[n]);
							i && w(a, i, r);
						},
						onScrub: (e, t, r) => {
							if (e === 0) {
								o?.(mv(n, a), r), o?.(n, r);
								return;
							}
							let i = _d(n, t, e, xv[n]);
							i && w(a, i, r);
						},
						onSubmit: c,
						onTab: (e) => {
							let t = s + e;
							t >= 0 && t < i.length ? y(i[t]) : b(e);
						}
					})
				}, a))
			})
		})
	});
}
function Cv(e) {
	return {
		id: e.property,
		label: e.label,
		properties: [e.property, ...(e.axes ?? pv).map((t) => mv(e.property, t))],
		aliases: e.aliases,
		component: (t) => /* @__PURE__ */ q(Sv, {
			...t,
			config: e
		})
	};
}
var wv = Cv({
	property: "translate",
	label: "Translate",
	aliases: [
		"translate-x-4",
		"translate-y-4",
		"translate-z-4",
		"translate-none",
		"translate-full"
	],
	placeholder: "0px",
	depth: ["z"]
}), Tv = Cv({
	property: "scale",
	label: "Scale",
	aliases: [
		"scale-50",
		"scale-x-50",
		"scale-y-50",
		"scale-z-50",
		"scale-none"
	],
	placeholder: "1",
	axes: ["x", "y"]
}), Ev = (e) => e.includes("--pilot-rotate-");
function Dv(e) {
	let t = e.trim();
	if (!t || t === "none") return {
		shown: t,
		pilot: []
	};
	let n = H(t, " ").map((e) => e.trim()).filter(Boolean);
	return {
		shown: n.filter((e) => !Ev(e)).join(" "),
		pilot: n.filter(Ev)
	};
}
function Ov(e, t) {
	return e === "none" ? "none" : [e, ...t].filter(Boolean).join(" ");
}
function kv(e) {
	let t = kd(e.trim().replace(/\s+/g, " "));
	return t ? t.toLowerCase() === "none" ? "none" : typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports("transform", t) ? t : null : null;
}
function Av(e) {
	let t = e.trim();
	if (!t || t === "none") return null;
	let n = {
		x: "",
		y: ""
	};
	for (let e of H(t, " ").map((e) => e.trim()).filter(Boolean)) {
		let t = /^(skewX|skewY|skew)\((.*)\)$/.exec(e);
		if (!t) return null;
		let r = H(t[2], ",").map((e) => e.trim());
		if (t[1] === "skewX" && r.length === 1) n.x = r[0];
		else if (t[1] === "skewY" && r.length === 1) n.y = r[0];
		else if (t[1] === "skew" && r.length <= 2) n.x = r[0], r[1] && (n.y = r[1]);
		else return null;
	}
	return n;
}
// src/editors/transform/TransformEditor.tsx
var jv = "transform", Mv = [
	"default",
	"custom",
	"none"
], Nv = [
	"translate",
	"rotate",
	"scale"
], Pv = {
	default: "Each on its own: translate, rotate and scale apply in that order, then skew.",
	custom: "Transform functions as CSS, applied in the order written: translate(3px) rotate(5deg) skewX(10deg).",
	none: "No transformation: translate, rotate, scale and transform are all none."
}, Fv = {
	custom: "CSS",
	none: "no transform"
};
function Iv(e) {
	return /* @__PURE__ */ q(J, { name: e === "none" ? "mask-none" : `transform-${e}` });
}
function Lv(e) {
	let { onChange: t } = e, n = (t) => Z(e, t), r = n(jv), { shown: i, pilot: a } = Dv(r), o = Av(i), s = (e) => {
		let t = n(e), r = e === "rotate" ? X_.map((e) => n(Z_(e))) : pv.map((t) => n(mv(e, t)));
		return !!t && t !== "none" || r.some(Boolean) || e === "rotate" && a.length > 0;
	}, c = i === "none" && Nv.every((e) => !n(e) || n(e) === "none"), l = c ? "none" : i && i !== "none" && !o ? "custom" : "default", [u, d] = U(null);
	W(() => d(null), [r]);
	let f = u ?? l, [p, m] = U(null), h = (e, r) => {
		n(e) && t(e, "", { gesture: r });
		let i = e === "rotate" ? X_.map((e) => Z_(e)) : pv.map((t) => mv(e, t));
		for (let e of i) n(e) && t(e, "", { gesture: r });
	}, g = () => {
		let e = {};
		for (let r of Nv) {
			for (let i of r === "rotate" ? X_.map((e) => Z_(e)) : pv.map((e) => mv(r, e))) n(i) && t(i, "", { gesture: e });
			t(r, "none", { gesture: e });
		}
		t(jv, "none", { gesture: e });
	}, _ = () => {
		let e = {};
		for (let r of [...Nv, jv]) n(r) === "none" && t(r, "", { gesture: e });
	}, v = (e, n = {}) => {
		let i = Ov(e, a);
		i !== r && t(jv, i, { gesture: n });
	}, y = (e) => {
		if (e !== f) {
			if (d(null), e === "none") return g();
			if (f === "none" && _(), e === "default" && f === "custom") return v(o ? Bv(o) : "");
			e === "custom" && (x(S()), d("custom"));
		}
	}, [b, x] = U(null);
	W(() => x(null), [r]);
	function S() {
		let e = [], t = pv.map((e) => n(mv("translate", e))), r = t.some(Boolean) ? t.map((e) => e || "0px") : Rv(n("translate"));
		r.length && e.push(r.length === 3 && r[2] !== "0px" ? `translate3d(${r.join(", ")})` : `translate(${r.slice(0, 2).join(", ")})`);
		let a = X_.map((e) => [e, n(Z_(e))]).filter(([, e]) => e);
		if (a.length) for (let [t, n] of a) e.push(`rotate${t.toUpperCase()}(${n})`);
		else {
			let t = Rv(n("rotate"));
			t.length === 1 ? e.push(`rotate(${t[0]})`) : t.length === 2 ? e.push(`rotate${t[0].toUpperCase()}(${t[1]})`) : t.length === 4 && e.push(`rotate3d(${t.join(", ")})`);
		}
		let o = pv.map((e) => n(mv("scale", e))), s = o.some(Boolean) ? o.slice(0, 2).map((e) => e || "1") : Rv(n("scale"));
		return s.length && e.push(s.length === 3 ? `scale3d(${s.join(", ")})` : `scale(${s.join(", ")})`), i && i !== "none" && e.push(i), e.join(" ");
	}
	let C = (e) => {
		let n = {};
		if (b !== null) {
			for (let e of Nv) h(e, n);
			let i = e;
			i !== r && t(jv, i, { gesture: n });
		} else v(e, n);
	}, w = [];
	if (c) w.push({
		name: "none",
		swatch: Iv("none"),
		remove: _
	});
	else if (l === "custom") w.push({
		name: "custom",
		hint: S(),
		swatch: Iv("custom"),
		remove: E
	});
	else {
		let e = Nv.filter(s);
		o && e.push("skew");
		let t = e.length === 1 ? e[0] : null;
		t ? w.push({
			name: t,
			hint: t === "skew" ? T() : D(t),
			swatch: Iv("default"),
			remove: E
		}) : e.length && w.push({
			name: e.join(", "),
			tooltip: S(),
			swatch: Iv("default"),
			remove: E
		});
	}
	function T() {
		return o ? [o.x && `x ${o.x}`, o.y && `y ${o.y}`].filter(Boolean).join(" ") : "";
	}
	function E() {
		let e = {};
		for (let t of Nv) h(t, e);
		r && t(jv, "", { gesture: e });
	}
	function D(e) {
		let t = n(e), r = (e === "rotate" ? X_.map((e) => [e, n(Z_(e))]) : pv.map((t) => [t, n(mv(e, t))])).filter(([, e]) => e).map(([e, t]) => `${e} ${t}`);
		return r.length ? r.join(" ") : t.includes("var(--pilot-") ? "" : t;
	}
	let [O, k] = U(null);
	G(() => {
		let t = e.focusRequest && zv(e.focusRequest.query);
		if (!t || !e.focusRequest) return k(null);
		m(0), k({
			row: t,
			request: { ...e.focusRequest }
		});
	}, [e.focusRequest]);
	let A = K(null);
	G(() => {
		O?.row === "skew" && requestAnimationFrame(() => {
			A.current?.focus(), A.current?.select();
		});
	}, [O]);
	let [j, M] = U(null), N = {
		...e,
		focusRequest: void 0,
		query: "",
		onHint: M
	};
	return /* @__PURE__ */ q(Jg, {
		label: jv,
		class: "transform-editor",
		items: w.map(({ remove: e, ...t }) => t),
		mixed: fm(e, jv),
		open: p,
		onOpen: m,
		onAdd: () => m(0),
		noAdd: w.length > 0,
		onRemove: (e) => w[e]?.remove(),
		noun: "transform",
		panelTitle: "Transform",
		focusRequest: O ? void 0 : e.focusRequest,
		footer: j ?? Pv[f],
		single: !0,
		children: p !== null && /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q(Y, {
				label: "type",
				children: /* @__PURE__ */ q(lm, {
					value: f,
					options: Mv,
					label: "transform type",
					clearable: !1,
					hintFor: (e) => Fv[e],
					iconFor: (e) => Iv(e),
					onChange: (e) => y(e)
				})
			}),
			f === "default" && /* @__PURE__ */ q(F, { children: [Nv.map((e) => {
				let t = e === "translate" ? wv : e === "rotate" ? fv : Tv, n = O?.row === e ? {
					focusRequest: O.request,
					query: O.request.query
				} : {};
				return /* @__PURE__ */ q(t.component, {
					...N,
					...n
				}, e);
			}), /* @__PURE__ */ q(Vv, {
				inputRef: A,
				skew: o ?? {
					x: "",
					y: ""
				},
				onSkew: (e, t) => v(Bv(e), t),
				onRevert: (t) => e.onRevert?.(jv, t)
			})] }),
			f === "custom" && /* @__PURE__ */ q(F, { children: /* @__PURE__ */ q(Y, {
				label: "value",
				children: /* @__PURE__ */ q($, {
					value: b ?? (i === "none" ? "" : i),
					label: "transform value",
					placeholder: "translate(3px) rotate(5deg)",
					onCommit: (e) => {
						if (!e.trim()) return C("");
						let t = kv(e);
						t && C(t);
					}
				})
			}) })
		] })
	});
}
function Rv(e) {
	let t = e.trim();
	return t && t !== "none" ? t.split(/\s+/) : [];
}
function zv(e) {
	let t = av(e);
	for (let e of [...Nv, "skew"]) if (t.startsWith(e)) return e;
	return null;
}
function Bv(e) {
	return [e.x && `skewX(${e.x})`, e.y && `skewY(${e.y})`].filter(Boolean).join(" ");
}
function Vv({ inputRef: e, skew: t, onSkew: n, onRevert: r }) {
	let [i, a] = U(() => t.y ? "axes" : "one"), o = /* @__PURE__ */ q(Yp, {
		text: i === "one" ? "Split" : "One value",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": i === "one" ? "Skew each axis" : "One skew value",
			"aria-pressed": i === "axes",
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => a(i === "one" ? "axes" : "one"),
			children: i === "one" ? /* @__PURE__ */ q(J, { name: "skew-all" }) : ["x", "y"].map((e) => /* @__PURE__ */ q(J, { name: `skew-${e}` }, e))
		})
	});
	return i === "one" ? /* @__PURE__ */ q("div", {
		class: "split-editor",
		"data-view": "one",
		children: /* @__PURE__ */ q(Y, {
			label: "skew",
			action: o,
			children: /* @__PURE__ */ q($, {
				value: t.y ? `${t.x || "0deg"} ${t.y}` : t.x,
				label: "skew value",
				inputRef: e,
				placeholder: "0deg",
				onCommit: (e) => {
					let r = e.trim() ? e.trim().split(/\s+/) : [];
					if (r.length > 2) return;
					let [i, a] = r.map((e) => rv(e));
					if (i === null || a === null) return;
					let o = {
						x: i ?? "",
						y: a ?? ""
					};
					(o.x !== t.x || o.y !== t.y) && n(o);
				},
				onStep: (e, r, i) => {
					if (/\s/.test(r.trim())) return;
					let a = iv(r, e);
					a && n({
						...t,
						x: a
					}, i);
				},
				onScrub: (e, i, a) => {
					if (e === 0) return void r(a);
					if (/\s/.test(i.trim())) return;
					let o = iv(i, e);
					o && n({
						...t,
						x: o
					}, a);
				},
				dial: !0
			})
		})
	}) : /* @__PURE__ */ q("div", {
		class: "split-editor",
		"data-view": "axes",
		children: /* @__PURE__ */ q(Y, {
			label: /* @__PURE__ */ q("span", {
				class: "row-labels",
				children: [/* @__PURE__ */ q("span", { children: "skew-x" }), /* @__PURE__ */ q("span", { children: "skew-y" })]
			}),
			class: "parts",
			action: o,
			children: /* @__PURE__ */ q("div", {
				class: "stack",
				children: ["x", "y"].map((i) => /* @__PURE__ */ q("span", {
					class: "field",
					children: /* @__PURE__ */ q($, {
						value: t[i],
						label: `skew ${i}`,
						inputRef: i === "x" ? e : void 0,
						placeholder: "0deg",
						onCommit: (e) => {
							let r = e.trim() ? rv(e) : "";
							r !== null && r !== t[i] && n({
								...t,
								[i]: r
							});
						},
						onStep: (e, r, a) => {
							let o = iv(r, e);
							o && n({
								...t,
								[i]: o
							}, a);
						},
						onScrub: (e, a, o) => {
							if (e === 0) return void r(o);
							let s = iv(a, e);
							s && n({
								...t,
								[i]: s
							}, o);
						},
						dial: !0
					})
				}, i))
			})
		})
	});
}
var Hv = {
	id: jv,
	label: "Transform",
	properties: [jv, ...Nv],
	embeds: [
		wv,
		fv,
		Tv
	],
	listsEmbeds: !0,
	aliases: [
		"skew-12",
		"skew-x-12",
		"skew-y-12",
		"transform-none",
		"transform-gpu",
		...wv.aliases ?? [],
		...fv.aliases ?? [],
		...Tv.aliases ?? []
	],
	component: Lv
}, Uv = Ah({
	property: "perspective",
	label: "Perspective",
	presets: [
		"100px",
		"300px",
		"500px",
		"800px",
		"1200px",
		"none"
	],
	hints: {
		"100px": "dramatic",
		"300px": "near",
		"500px": "normal",
		"800px": "midrange",
		"1200px": "distant"
	},
	placeholder: "800px",
	customLabel: "custom perspective",
	aliases: [
		"perspective-dramatic",
		"perspective-near",
		"perspective-normal",
		"perspective-midrange",
		"perspective-distant",
		"perspective-none"
	]
}), Wv = {
	"": "layout-empty",
	"top left": "object-top-left",
	top: "object-top",
	"top right": "object-top-right",
	left: "object-left",
	center: "object-center",
	right: "object-right",
	"bottom left": "object-bottom-left",
	bottom: "object-bottom",
	"bottom right": "object-bottom-right",
	custom: "object-custom"
}, Gv = {
	family: "transform",
	...Ah({
		property: "transform-origin",
		label: "Transform origin",
		presets: Po,
		icons: Wv,
		placeholder: "25% 75%",
		customLabel: "custom transform-origin",
		aliases: [
			"origin-center",
			"origin-top",
			"origin-top-right",
			"origin-right",
			"origin-bottom-right",
			"origin-bottom",
			"origin-bottom-left",
			"origin-left",
			"origin-top-left"
		]
	})
}, Kv = Ah({
	property: "perspective-origin",
	name: "persp-origin",
	label: "Perspective origin",
	presets: Po,
	icons: Wv,
	placeholder: "25% 75%",
	customLabel: "custom perspective-origin",
	aliases: [
		"persp-origin",
		"perspective-origin-center",
		"perspective-origin-top",
		"perspective-origin-top-right",
		"perspective-origin-right",
		"perspective-origin-bottom-right",
		"perspective-origin-bottom",
		"perspective-origin-bottom-left",
		"perspective-origin-left",
		"perspective-origin-top-left"
	]
}), qv = {
	family: "transform",
	...Q({
		property: "transform-style",
		label: "Transform style",
		options: ["flat", "preserve-3d"],
		aliases: ["transform-3d", "transform-flat"]
	})
}, Jv = Q({
	property: "backface-visibility",
	name: "backface",
	label: "Backface visibility",
	options: ["visible", "hidden"],
	aliases: ["backface-visible", "backface-hidden"]
}), Yv = 128, Xv = 12;
function Zv({ curve: e, handles: t, onHandles: n, label: r, range: i, lines: a = [], grid: o }) {
	let s = K(null), c = Array.from({ length: 121 }, (t, n) => [n / 120, e(n / 120)]), l = [...c.map(([, e]) => e), ...t ? [t[1], t[3]] : []], u = Math.min(i[0], ...l), d = Math.max(i[1], ...l), f = 104 / (d - u), p = (e) => Xv + e * 104, m = (e) => Xv + (d - e) * f, h = c.map(([e, t], n) => `${n ? "L" : "M"}${p(e).toFixed(2)},${m(t).toFixed(2)}`).join(" "), g = (e) => (r) => {
		if (!t || !n || !s.current) return;
		r.preventDefault();
		let i = r.currentTarget;
		try {
			i.setPointerCapture(r.pointerId);
		} catch {}
		let a = {}, o = s.current.getBoundingClientRect(), c = d, l = f, u = (r) => {
			let i = (r.clientX - o.left) / o.width * Yv, s = (r.clientY - o.top) / o.height * Yv, u = Math.min(1, Math.max(0, (i - Xv) / 104)), d = c - (s - Xv) / l, f = r.shiftKey ? +(d >= .5) : d, p = (e) => Math.round(e * 100) / 100;
			n(e === 0 ? [
				p(u),
				p(f),
				t[2],
				t[3]
			] : [
				t[0],
				t[1],
				p(u),
				p(f)
			], a);
		}, p = () => {
			i.removeEventListener("pointermove", u), i.removeEventListener("pointerup", p), i.removeEventListener("pointercancel", p);
		};
		i.addEventListener("pointermove", u), i.addEventListener("pointerup", p), i.addEventListener("pointercancel", p);
	};
	return /* @__PURE__ */ q("div", {
		class: "easing-graph",
		children: /* @__PURE__ */ q("svg", {
			ref: s,
			viewBox: `0 0 ${Yv} ${Yv}`,
			role: "img",
			"aria-label": r,
			children: [
				o && Array.from({ length: Math.floor((d - u) / o) + 1 }, (e, t) => Math.round((Math.ceil(u / o) + t) * o * 1e3) / 1e3).filter((e) => e <= d && !a.includes(e)).map((e) => /* @__PURE__ */ q("line", {
					class: "grid",
					x1: p(0),
					y1: m(e),
					x2: p(1),
					y2: m(e)
				}, `grid-${e}`)),
				a.map((e) => /* @__PURE__ */ q("line", {
					class: "guide",
					x1: p(0),
					y1: m(e),
					x2: p(1),
					y2: m(e)
				}, e)),
				t && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("line", {
					class: "arm",
					x1: p(0),
					y1: m(0),
					x2: p(t[0]),
					y2: m(t[1])
				}), /* @__PURE__ */ q("line", {
					class: "arm",
					x1: p(1),
					y1: m(1),
					x2: p(t[2]),
					y2: m(t[3])
				})] }),
				/* @__PURE__ */ q("path", {
					class: "curve",
					d: h
				}),
				t && [0, 1].map((e) => /* @__PURE__ */ q("circle", {
					class: "handle",
					cx: p(t[e * 2]),
					cy: m(t[e * 2 + 1]),
					r: 4,
					onPointerDown: g(e)
				}, e))
			]
		})
	});
}
function Qv(e) {
	let t = 1 - e / 100;
	return t >= 1 ? 1 : 1 + Math.exp(-Math.PI * t / Math.sqrt(1 - t * t));
}
var $v = .001, ey = .001, ty = .01;
function ny(e, t) {
	let n = 1 - t / 100, r = 2 * Math.PI;
	if (n >= 1) return 1 - Math.exp(-r * e) * (1 + r * e);
	let i = r * Math.sqrt(1 - n * n), a = n * r;
	return 1 - Math.exp(-a * e) * (Math.cos(i * e) + a / i * Math.sin(i * e));
}
var ry = /* @__PURE__ */ new Map();
function iy(e) {
	let t = Math.round(e), n = ry.get(t);
	if (n) return n;
	let r = 2 * Math.PI, i = 0;
	for (let e = 0; e < 10; e += 5e-4) Math.exp(-r * e) * (1 + r * e) >= $v && (i = e);
	let a = i;
	if (t > 0) {
		let e = 1 - t / 100, n = e * r, o = r * Math.sqrt(1 - e * e);
		a = Math.max(i, Math.log(Math.sqrt(1 + (n / o) ** 2) / $v) / n);
	}
	let o = Math.round(a * 1e4) / 1e4;
	return ry.set(t, o), o;
}
var ay = (e) => Math.round(e * 1e4) / 1e4;
function oy(e) {
	let t = Math.round(Math.min(80, Math.max(0, e))), n = iy(t), r = Array.from({ length: 401 }, (e, r) => [r / 400, ny(r / 400 * n, t)]);
	r[400] = [1, 1];
	let i = sy(r, ey);
	return `linear(${i.map(([e, t], n) => n === 0 || n === i.length - 1 ? `${ay(t)}` : `${ay(t)} ${Math.round(e * 1e4) / 100}%`).join(", ")})`;
}
function sy(e, t) {
	if (e.length < 3) return e;
	let [n, r] = e[0], [i, a] = e[e.length - 1], o = 0, s = 0;
	for (let t = 1; t < e.length - 1; t++) {
		let [c, l] = e[t], u = Math.abs(l - (r + (a - r) * (c - n) / (i - n)));
		u > o && (o = u, s = t);
	}
	return o <= t ? [e[0], e[e.length - 1]] : [...sy(e.slice(0, s + 1), t).slice(0, -1), ...sy(e.slice(s), t)];
}
function cy(e) {
	let t = /^linear\((.*)\)$/is.exec(e.trim());
	if (!t) return null;
	let n = [];
	for (let e of t[1].split(",")) {
		let t = e.trim().split(/\s+/), r = Number(t[0]);
		if (!t[0] || !Number.isFinite(r)) return null;
		let i = t.slice(1).map((e) => /^-?\d*\.?\d+%$/.test(e) ? Number(e.slice(0, -1)) / 100 : NaN);
		if (i.some(Number.isNaN) || i.length > 2) return null;
		i.length || n.push({
			y: r,
			x: null
		});
		for (let e of i) n.push({
			y: r,
			x: e
		});
	}
	if (n.length < 2) return null;
	n[0].x === null && (n[0].x = 0);
	let r = n[n.length - 1];
	r.x === null && (r.x = Math.max(1, ...n.map((e) => e.x ?? 0)));
	let i = 0;
	for (let e of n) e.x !== null && (e.x = i = Math.max(i, e.x));
	for (let e = 1; e < n.length; e++) {
		if (n[e].x !== null) continue;
		let t = e;
		for (; n[t].x === null;) t++;
		let r = n[e - 1].x, i = n[t].x;
		for (let a = e; a < t; a++) n[a].x = r + (i - r) * (a - e + 1) / (t - e + 1);
	}
	return n.map((e) => [e.x, e.y]);
}
function ly(e, t) {
	for (let n = 1; n < e.length; n++) {
		let [r, i] = e[n];
		if (t <= r) {
			let [a, o] = e[n - 1];
			return r === a ? i : o + (i - o) * (t - a) / (r - a);
		}
	}
	return e[e.length - 1][1];
}
var uy = /* @__PURE__ */ new Map();
function dy(e) {
	let t = e.trim();
	if (uy.has(t)) return uy.get(t);
	let n = cy(t), r = null;
	if (n && n.length > 4) {
		let e = Infinity;
		for (let t = 0; t <= 80; t++) for (let i = .9; i <= 1.1001; i += .01) {
			let a = iy(t) * i, o = 0;
			for (let r = 0; r <= 50 && o < e; r++) o = Math.max(o, Math.abs(ly(n, r / 50) - ny(r / 50 * a, t)));
			o < e && (e = o, r = {
				bounce: t,
				factor: Math.round(a * 1e4) / 1e4
			});
		}
		e > ty && (r = null);
	}
	return uy.set(t, r), r;
}
function fy(e) {
	return (t) => ny(t * e.factor, e.bounce);
}
// src/editors/transition/easing.ts
var py = [
	"linear",
	"ease",
	"ease-in",
	"ease-out",
	"ease-in-out"
], my = "cubic-bezier", hy = "spring", gy = "custom", _y = [
	...py,
	hy,
	gy
], vy = {
	linear: [
		0,
		0,
		1,
		1
	],
	ease: [
		.25,
		.1,
		.25,
		1
	],
	"ease-in": [
		.42,
		0,
		1,
		1
	],
	"ease-out": [
		0,
		0,
		.58,
		1
	],
	"ease-in-out": [
		.42,
		0,
		.58,
		1
	]
}, yy = (e) => py.includes(e);
function by(e) {
	let t = /^cubic-bezier\(([^)]*)\)$/i.exec(e.trim());
	return t ? xy(t[1]) : null;
}
function xy(e) {
	let t = e.trim().split(/[\s,]+/).filter(Boolean);
	if (t.length !== 4 || !t.every((e) => /^-?\d*\.?\d+$/.test(e))) return null;
	let n = t.map(Number);
	return n[0] < 0 || n[0] > 1 || n[2] < 0 || n[2] > 1 ? null : n;
}
var Sy = [-.25, 1.25], Cy = (e) => Math.round(e * 100) / 100, wy = (e) => `cubic-bezier(${e.map(Cy).join(", ")})`;
function Ty(e) {
	let t = e.map(Cy);
	return py.find((e) => vy[e].every((e, n) => e === t[n])) ?? wy(e);
}
var Ey = (e) => e.map(Cy).join(", ");
function Dy(e) {
	let t = e.trim();
	return yy(t) ? vy[t] : by(t);
}
function Oy(e) {
	let t = e.trim();
	return t ? yy(t) ? t : by(t) ? my : dy(t) ? hy : gy : "";
}
function ky(e, t) {
	let [n, r, i, a] = e, o = (e, t, n) => 3 * (1 - e) * (1 - e) * e * t + 3 * (1 - e) * e * e * n + e * e * e, s = 0, c = 1;
	for (let e = 0; e < 30; e++) {
		let e = (s + c) / 2;
		o(e, n, i) < t ? s = e : c = e;
	}
	return o((s + c) / 2, r, a);
}
var Ay = (e) => e.trim() ? dy(e.trim()) : null;
function jy(e, t) {
	let n = /^(-?\d*\.?\d+)(ms|s)$/i.exec(e.trim());
	if (!n) return null;
	let r = Number(n[1]) * t;
	return n[2].toLowerCase() === "ms" ? `${Math.round(r)}ms` : `${Math.round(r * 1e3) / 1e3}s`;
}
// src/editors/transition/transition.ts
var My = "transition-property", Ny = [
	"transition-duration",
	"transition-timing-function",
	"transition-delay"
], Py = "150ms", Fy = [
	"all",
	"opacity",
	"transform",
	"translate",
	"rotate",
	"scale",
	"color",
	"background-color",
	"border-color",
	"box-shadow",
	"filter",
	"width",
	"height"
];
function Iy(e) {
	let t = e.trim();
	return t ? H(t, ",").map((e) => e.trim()).filter(Boolean) : [];
}
function Ly(e) {
	let t = Iy(e);
	return t.length ? t.length === 1 && t[0]?.toLowerCase() === "none" ? "none" : t : null;
}
function Ry(e, t) {
	return typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports(e, t);
}
var zy = /^(var|calc|min|max|clamp)\(/i;
function By(e) {
	let t = e.trim();
	if (!/^-{0,2}[a-z_][\w-]*$/i.test(t)) return null;
	let n = t.startsWith("--") ? t : t.toLowerCase();
	return n === "none" || n === "initial" || n === "inherit" || n === "unset" ? null : Ry("transition-property", n) ? n : null;
}
var Vy = (e) => Math.round(e * 100) / 100;
function Hy(e, t) {
	let n = t.trim().toLowerCase();
	if (!n) return null;
	if (zy.test(n)) return Ry(e, t.trim()) ? t.trim() : null;
	let r = /^(-?\d*\.?\d+)(ms|s)?$/.exec(n);
	if (!r) return null;
	let i = Number(r[1]);
	return i < 0 && e !== "transition-delay" ? null : `${Vy(i)}${r[2] ?? "ms"}`;
}
function Uy(e, t, n) {
	let r = t.trim() ? Hy(e, t) : "0ms", i = r && /^(-?\d*\.?\d+)(ms|s)$/.exec(r);
	if (!i) return null;
	let a = i[2], o = Vy(Number(i[1]) + n * (a === "ms" ? 10 : .1));
	return e !== "transition-delay" && (o = Math.max(0, o)), `${o}${a}`;
}
function Wy(e) {
	let t = e.trim().replace(/\s+/g, " ");
	if (!t) return null;
	let n = zy.test(t) || /^[a-z-]+\(/i.test(t) ? t : t.toLowerCase();
	return Ry("transition-timing-function", n) ? n : null;
}
var Gy = "transition", Ky = /^(linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end)$/i, qy = /^(cubic-bezier|steps|linear)\(/i;
function Jy(e) {
	let t = e.trim();
	if (!t) return null;
	let n = [];
	for (let e of Iy(t)) {
		let t = {
			name: "",
			duration: "",
			easing: "",
			delay: "",
			behavior: ""
		};
		for (let n of H(e, " ").filter(Boolean)) if (/^-?\d*\.?\d+(ms|s)$/i.test(n)) {
			if (!t.duration) t.duration = n.toLowerCase();
			else if (!t.delay) t.delay = n.toLowerCase();
			else return null;
		} else if (Ky.test(n) || qy.test(n)) {
			if (t.easing) return null;
			t.easing = Ky.test(n) ? n.toLowerCase() : n;
		} else if (/^(allow-discrete|normal)$/i.test(n)) t.behavior = n.toLowerCase();
		else if (/^-{0,2}[a-z_][\w-]*$/i.test(n) && !t.name) t.name = n.startsWith("--") ? n : n.toLowerCase();
		else return null;
		n.push({
			...t,
			name: t.name || "all"
		});
	}
	return n.length === 1 && n[0]?.name === "none" ? "none" : n;
}
function Yy(e) {
	return e === "none" ? "none" : e.map((e) => [
		e.name,
		e.duration || (e.delay ? "0s" : ""),
		e.easing,
		e.delay,
		e.behavior === "allow-discrete" ? e.behavior : ""
	].filter(Boolean).join(" ")).join(", ");
}
// src/editors/transition/TransitionEditor.tsx
var Xy = [0, Qv(80)], Zy = "custom", Qy = hm, $y = {
	"transition-duration": "duration",
	"transition-timing-function": "easing",
	"transition-delay": "delay"
}, eb = {
	"transition-duration": "duration",
	"transition-timing-function": "easing",
	"transition-delay": "delay"
}, tb = {
	property: "Animates when its value changes (on hover, say).",
	custom: "Any other property, by its name as CSS writes it: padding, --progress.",
	none: "Declares transition: none, taking off the page's transitions. × on the chip declares nothing instead."
}, nb = (e) => e === "transition-timing-function" ? "" : "0s";
function rb(e) {
	return e === "none" ? "none" : Fy.includes(e) ? e : Zy;
}
var ib = (e, t) => {
	let n = Ay(t);
	return e && n ? jy(e, 1 / n.factor) ?? e : e;
}, ab = (e, t) => {
	let n = Ay(t);
	return e && n ? jy(e, n.factor) ?? e : e;
};
function ob(e) {
	let t = Jy(Z(e, Gy)), n = t ? null : Ly(Z(e, My)), r = t ?? (n === "none" ? "none" : (n ?? []).map((e) => ({
		name: e,
		duration: "",
		easing: "",
		delay: "",
		behavior: ""
	}))), i = !!gm(e, Gy);
	return {
		items: r,
		row: (t) => _m(e, t) ? Z(e, t) : i ? "" : gm(e, t)
	};
}
function sb(e, t, n) {
	let { row: r } = ob(e), i = t === "none" || t.length ? Yy(t) : "";
	if (i !== Z(e, "transition")) {
		e.onChange(Gy, i, { gesture: n }), !i && gm(e, "transition-property") && !gm(e, "transition") && e.onChange(My, "", { gesture: n });
		for (let t of Ny) {
			let i = r(t);
			i && e.onChange(t, i, {
				gesture: n,
				again: !0
			});
		}
	}
}
function cb(e) {
	let t = fm(e, "transition") || fm(e, "transition-property"), { items: n, row: r } = ob(e), i = n === "none" ? [] : n, [a, o] = U(null), s = (t, n = {}) => sb(e, t, n), c = () => {
		let e = Fy.find((e) => e !== "all" && !i.some((t) => t.name === e)) ?? "all";
		s([...i, {
			name: e,
			duration: r("transition-duration") ? "" : Py,
			easing: "",
			delay: "",
			behavior: ""
		}]), o(i.length);
	}, l = (e) => {
		o(null), s(n === "none" ? [] : i.filter((t, n) => n !== e));
	}, u = (e, t) => {
		if (t === "none") return s("none");
		s(i.map((n, r) => r === e ? {
			...n,
			name: t
		} : n));
	}, d = (e, t, n, r = {}) => {
		let a = i[e];
		if (t === "transition-duration") return s(i.map((t, r) => r === e ? {
			...t,
			duration: ab(n, t.easing)
		} : t), r);
		if (t === "transition-delay") return s(i.map((t, r) => r === e ? {
			...t,
			delay: n
		} : t), r);
		let o = a.duration && ab(ib(a.duration, a.easing), n);
		s(i.map((t, r) => r === e ? {
			...t,
			easing: n,
			duration: o
		} : t), r);
	}, f = n === "none" ? [{ name: "none" }] : i.map((e) => ({
		name: e.name,
		hint: ib(e.duration, e.easing) || void 0
	})), p = a === null ? void 0 : n === "none" ? "none" : i[a]?.name, [m, h] = U(!1);
	W(() => h(!1), [a, Z(e, Gy)]);
	let g = p !== void 0 && p !== "none" && (m || rb(p) === Zy), _ = a === null ? void 0 : i[a], v = Ny.filter((e) => r(e)).map((e) => $y[e]), y = [
		p && tb[p === "none" ? "none" : g ? "custom" : "property"],
		p !== "none" && v.length ? `The ${v.join(", ")} ${v.length > 1 ? "rows apply" : "row applies"} to every transition, over this one's.` : null,
		_ && Ay(_.easing) && _.duration ? `A spring settles after its duration: this one at ${_.duration}.` : null
	].filter(Boolean);
	return /* @__PURE__ */ q("div", {
		class: "transition-editor",
		children: [/* @__PURE__ */ q(Jg, {
			label: "transition",
			items: f,
			mixed: t,
			open: a,
			onOpen: o,
			onAdd: c,
			noAdd: n === "none",
			onRemove: l,
			noun: "transition",
			panelTitle: "Transition",
			focusRequest: e.focusRequest,
			footer: p && y.join(" "),
			children: a !== null && p !== void 0 && /* @__PURE__ */ q(lb, {
				name: p,
				custom: g,
				timing: (e) => _ ? e === "transition-duration" ? ib(_.duration, _.easing) : _[eb[e]] : "",
				shared: (e) => (e === "transition-duration" ? ib(r(e), r("transition-timing-function")) : r(e)) || nb(e),
				onPick: (e) => {
					if (e === Zy) return h(!0);
					h(!1), e !== p && u(a, e);
				},
				onRename: (e) => u(a, e),
				onTiming: (e, t, n) => d(a, e, t, n),
				onRevert: (t) => ["transition", ...Ny].forEach((n) => e.onRevert?.(n, t))
			})
		}), n !== "none" && _b.map((t) => /* @__PURE__ */ q("div", {
			"data-row": t.id,
			style: { display: "contents" },
			children: /* @__PURE__ */ q(t.component, {
				...e,
				focusRequest: void 0
			})
		}, t.id))]
	});
}
function lb({ name: e, custom: t, timing: n, shared: r, onPick: i, onRename: a, onTiming: o, onRevert: s }) {
	let c = K(null);
	return /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q(Y, {
		label: "property",
		children: [/* @__PURE__ */ q(lm, {
			value: t ? Zy : e,
			options: [
				...Fy,
				Zy,
				"none"
			],
			label: "transition property",
			clearable: !1,
			separateFrom: Zy,
			onChange: (e) => {
				i(e), e === Zy && requestAnimationFrame(() => c.current?.focus());
			}
		}), t && /* @__PURE__ */ q($, {
			value: rb(e) === Zy ? e : "",
			label: "custom transition property",
			placeholder: "padding",
			inputRef: c,
			onCommit: (t) => {
				let n = By(t);
				n && n !== e && a(n);
			}
		})]
	}), e !== "none" && Ny.map((t) => /* @__PURE__ */ q(ub, {
		timing: t,
		value: n(t),
		placeholder: r(t),
		of: e,
		onSet: (e, n) => o(t, e, n),
		onRevert: s
	}, t))] });
}
function ub({ timing: e, value: t, placeholder: n, of: r = "transition", onSet: i, onRevert: a }) {
	let o = $y[e];
	return e === "transition-timing-function" ? /* @__PURE__ */ q(db, {
		value: t,
		placeholder: n,
		of: r,
		onSet: i,
		onRevert: a
	}) : /* @__PURE__ */ q(Y, {
		label: o,
		children: /* @__PURE__ */ q($, {
			value: t,
			label: `${r} ${o}`,
			placeholder: n,
			tokens: {
				kinds: ["time"],
				property: e
			},
			onCommit: (n) => {
				if (!n.trim()) return t && i("");
				let r = Hy(e, n);
				r && r !== t && i(r);
			},
			onStep: (t, r, a) => {
				let o = Uy(e, r || (n === Qy ? "" : n), t);
				o && i(o, a);
			}
		})
	});
}
function db({ value: e, placeholder: t, of: n, onSet: r, onRevert: i }) {
	let a = Oy(e), [o, s] = U(!1);
	W(() => s(!1), [e]);
	let c = o ? Zy : a, l = K(null), u = t === Qy ? Qy : Oy(t) || void 0, d = c === Zy ? "" : e, f = Dy(d), p = f ? null : Ay(d);
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "easing",
			children: [/* @__PURE__ */ q(lm, {
				value: c,
				options: _y,
				label: `${n} easing`,
				placeholder: u,
				onChange: (n) => {
					if (s(!1), n === Zy) s(!0), requestAnimationFrame(() => l.current?.focus());
					else {
						if (n === "spring") return r(oy(Ay(e)?.bounce ?? Ay(t)?.bounce ?? 30));
						n !== e && r(n);
					}
				}
			}), c === Zy && /* @__PURE__ */ q($, {
				value: a === Zy ? e : "",
				label: `${n} custom easing`,
				placeholder: "steps(4)",
				inputRef: l,
				tokens: {
					kinds: ["easing"],
					property: "transition-timing-function"
				},
				onCommit: (t) => {
					if (!t.trim()) return e && r("");
					let n = Wy(t);
					n && n !== e && r(n);
				}
			})]
		}),
		c !== Zy && f && /* @__PURE__ */ q(Zv, {
			label: `${n} easing curve`,
			curve: (e) => ky(f, e),
			handles: f,
			range: Sy,
			lines: [0, 1],
			onHandles: (e, t) => r(Ty(e), t)
		}),
		c !== Zy && p && /* @__PURE__ */ q(Zv, {
			label: `${n} spring curve`,
			curve: fy(p),
			range: Xy,
			lines: [0, 1],
			grid: .25
		}),
		f && /* @__PURE__ */ q(Y, {
			label: "curve",
			children: /* @__PURE__ */ q($, {
				value: Ey(f),
				label: `${n} easing curve numbers`,
				placeholder: "0, 0, 0.58, 1",
				onCommit: (t) => {
					let n = xy(t);
					n && Ty(n) !== e && r(Ty(n));
				}
			})
		}),
		a === "spring" && p && /* @__PURE__ */ q(Y, {
			label: "bounce",
			children: /* @__PURE__ */ q($, {
				value: `${p.bounce}%`,
				label: `${n} spring bounce`,
				placeholder: "30%",
				onCommit: (t) => {
					let n = /^(\d*\.?\d+)%?$/.exec(t.trim());
					if (!n) return;
					let i = oy(Math.min(80, Number(n[1])));
					i !== e && r(i);
				},
				onStep: (e, t, n) => {
					let i = Math.min(80, Math.max(0, p.bounce + e));
					i !== p.bounce && r(oy(i), n);
				},
				onScrub: (e, t, n) => {
					if (e === 0) return void i?.(n);
					let a = Number(/^(\d*\.?\d+)/.exec(t.trim())?.[1] ?? p.bounce);
					r(oy(Math.min(80, Math.max(0, a + e))), n);
				}
			})
		})
	] });
}
function fb({ timing: e, ...t }) {
	let { row: n } = ob(t), r = n("transition-timing-function");
	return /* @__PURE__ */ q(ub, {
		timing: e,
		value: e === "transition-duration" ? ib(n(e), r) : n(e),
		placeholder: fm(t, e) ? Qy : nb(e),
		onSet: (i, a = {}) => {
			e === "transition-duration" ? t.onChange(e, ab(i, r), { gesture: a }) : t.onChange(e, i, { gesture: a });
			let o = n("transition-duration");
			if (e === "transition-timing-function" && o) {
				let e = ab(ib(o, r), i);
				e !== o && t.onChange("transition-duration", e, { gesture: a });
			}
			!i && _m(t, "transition") && t.onChange(Gy, Z(t, Gy), {
				gesture: a,
				again: !0
			});
		},
		onRevert: (n) => [
			e,
			"transition-duration",
			Gy
		].forEach((e) => t.onRevert?.(e, n))
	});
}
function pb(e, t, n) {
	return {
		id: e,
		label: t,
		properties: [e],
		reads: [
			Gy,
			My,
			...Ny.filter((t) => t !== e)
		],
		aliases: n,
		component: (t) => /* @__PURE__ */ q(fb, {
			...t,
			timing: e
		})
	};
}
var mb = pb("transition-duration", "Duration", ["duration-300"]), hb = pb("transition-timing-function", "Easing", [
	"ease-linear",
	"ease-in",
	"ease-out",
	"ease-in-out"
]), gb = pb("transition-delay", "Delay", ["delay-150"]), _b = [
	mb,
	hb,
	gb
], vb = {
	id: "transition",
	label: "Transition",
	properties: [Gy, My],
	embeds: _b,
	listsEmbeds: !0,
	aliases: [
		"transition",
		"transition-all",
		"transition-colors",
		"transition-opacity",
		"transition-shadow",
		"transition-transform",
		"transition-none"
	],
	component: cb
}, yb = .3, bb = {
	distance: 10,
	direction: 180,
	elevation: 10,
	layers: 4,
	color: "#00000040"
}, xb = (e) => Math.round(e * 100) / 100, Sb = (e) => {
	let t = xb(e);
	return t === 0 ? "0" : `${t}px`;
};
function Cb(e, t) {
	let { color: n } = jd(e);
	return /^#[0-9a-f]{6}$/i.test(n) ? `${n}${Math.round(Math.min(100, Math.max(0, t)) / 100 * 255).toString(16).padStart(2, "0")}` : `color-mix(in srgb, ${n} ${xb(t)}%, transparent)`;
}
function wb(e, t) {
	let n = Math.min(10, Math.max(1, Math.round(e.layers))), r = e.direction * Math.PI / 180, i = Math.sin(r), a = -Math.cos(r), o = jd(e.color).opacity ?? 100, s = [];
	for (let r = 1; r <= n; r++) {
		let c = (r / n) ** 2, l = e.distance * c, u = e.elevation * c, d = o * 2 * r / (n * (n + 1));
		s.push([
			t ? "inset" : "",
			Sb(l * i),
			Sb(l * a),
			Sb(u),
			Sb(-.3 * u),
			Cb(e.color, d)
		].filter(Boolean).join(" "));
	}
	return s;
}
function Tb(e) {
	let t = e.trim();
	if (t === "" || t === "0") return 0;
	let n = /^(-?\d*\.?\d+)px$/.exec(t);
	return n ? Number(n[1]) : null;
}
function Eb(e) {
	let t = e.length, n = e[t - 1];
	if (!n || t < 2 || t > 10 || n.blur < 0) return null;
	let r = e[0];
	if (e.some((e) => e.inset !== r.inset || e.base.toLowerCase() !== r.base.toLowerCase())) return null;
	let i = xb(Math.hypot(n.x, n.y)), a = n.blur, o = i === 0 ? 180 : Math.round((Math.atan2(n.x, -n.y) * 180 / Math.PI + 360) % 360 * 10) / 10, s = Math.round(e.reduce((e, t) => e + t.opacity, 0)), c = Cb(r.base, s), l = {
		distance: i,
		direction: o,
		elevation: a,
		layers: t,
		color: s >= 100 ? r.base : c
	}, u = wb(l, r.inset), d = (e, t, n) => Math.abs(e - t) <= n;
	return u.every((n, r) => {
		let i = e[r], [a, o, c, l] = n.replace(/^inset /, "").split(" ").slice(0, 4).map((e) => Tb(e) ?? NaN), u = s * 2 * (r + 1) / (t * (t + 1));
		return d(a, i.x, .02) && d(o, i.y, .02) && d(c, i.blur, .02) && d(l, i.spread, .02) && d(u, i.opacity, 1.5);
	}) ? l : null;
}
// src/editors/box-shadow/boxShadow.ts
var Db = [
	"outer",
	"inset",
	"custom",
	"none"
], Ob = {
	none: "no shadow",
	custom: "CSS or variable"
}, kb = ["manual", "smooth"], Ab = {
	type: "outer",
	mode: "manual",
	x: "0px",
	y: "4px",
	blur: "6px",
	spread: "",
	color: "#0000001a"
}, jb = {
	outer: "Cast outside the element: x and y move it, blur softens it, spread grows or shrinks it.",
	inset: "Drawn inside the element, along its edges: x and y move it, blur softens it, spread thickens it.",
	none: "Declares box-shadow: none, taking off one the page sets (at a width, say). × on the chip declares nothing instead.",
	custom: "Any shadow as CSS, or a variable: type -- for the page's shadows."
};
function Mb(e) {
	let t = e.trim();
	if (!t) return null;
	if (t.toLowerCase() === "none") return "none";
	let n = H(t, ",").map((e) => e.trim()).filter(Boolean).map((e) => {
		let t = b_(e, 4);
		if (!t) return {
			type: "custom",
			text: e
		};
		let [n, r, i = "", a = ""] = t.lengths;
		return {
			type: t.inset ? "inset" : "outer",
			mode: "manual",
			x: n,
			y: r,
			blur: i,
			spread: a,
			color: t.color
		};
	}), r = [];
	for (let e = 0; e < n.length;) {
		let t = null;
		for (let r = Math.min(10, n.length - e); r >= 1 && !t; r--) {
			let i = n.slice(e, e + r).map(Nb);
			if (i.every((e) => e !== null)) {
				let e = Eb(i);
				e && (t = {
					smooth: e,
					count: r
				});
			}
		}
		t ? (r.push({
			type: n[e].type,
			mode: "smooth",
			smooth: t.smooth
		}), e += t.count) : r.push(n[e++]);
	}
	return r;
}
function Nb(e) {
	if (e.type === "custom" || e.mode !== "manual" || !e.color) return null;
	let [t, n, r, i] = [
		e.x,
		e.y,
		e.blur,
		e.spread
	].map(Tb), { color: a, opacity: o } = jd(e.color), s = /^#[0-9a-f]{8}$/i.test(e.color.trim()) ? parseInt(e.color.trim().slice(7), 16) / 255 * 100 : o;
	return t == null || n == null || r == null || i == null || s == null ? null : {
		inset: e.type === "inset",
		x: t,
		y: n,
		blur: r,
		spread: i,
		base: a,
		opacity: s
	};
}
function Pb(e) {
	if (e.type === "custom") return e.text.trim();
	if (e.mode === "smooth") return wb(e.smooth, e.type === "inset").join(", ");
	let t = e.spread.trim(), n = e.blur.trim() || (t ? "0" : "");
	return [
		e.type === "inset" ? "inset" : "",
		e.x.trim() || "0",
		e.y.trim() || "0",
		n,
		t,
		e.color.trim()
	].filter(Boolean).join(" ");
}
function Fb(e) {
	return e === "none" ? "none" : e.map(Pb).filter(Boolean).join(", ");
}
// src/editors/box-shadow/BoxShadowEditor.tsx
var Ib = "box-shadow", Lb = [
	{
		part: "x",
		kind: Yg
	},
	{
		part: "y",
		kind: Yg
	},
	{
		part: "blur",
		kind: Xg
	},
	{
		part: "spread",
		kind: Yg
	}
], Rb = (e) => e === "none" ? "none" : e.type, zb = {
	outer: "shadow-outer",
	inset: "shadow-inset",
	ring: "shadow-outer-ring",
	"inset-ring": "shadow-inset-ring",
	plain: "shadow-custom"
};
function Bb(e) {
	if (e.type === "custom") return "plain";
	if (e.mode === "manual") {
		let t = (e) => (Tb(e) ?? NaN) === 0;
		if (t(e.x) && t(e.y) && t(e.blur) && Tb(e.spread) === 1) return e.type === "inset" ? "inset-ring" : "ring";
	}
	return e.type;
}
function Vb({ shadow: e }) {
	if (e === "none") return /* @__PURE__ */ q(J, { name: "mask-none" });
	let t = Bb(e);
	return /* @__PURE__ */ q("span", {
		class: "shadow-icon",
		"data-look": t,
		"aria-hidden": "true",
		children: /* @__PURE__ */ q(J, { name: zb[t] })
	});
}
function Hb(e) {
	let t = /* @__PURE__ */ q(Vb, { shadow: e });
	if (e === "none") return {
		name: "none",
		swatch: t
	};
	if (e.type === "custom") return {
		name: "custom",
		hint: e.text,
		tooltip: e.text,
		swatch: t
	};
	if (e.mode === "smooth") return {
		name: e.type,
		hint: "smooth",
		swatch: t
	};
	let n = [
		e.x || "0px",
		e.y || "0px",
		e.blur,
		e.spread
	].filter(Boolean);
	return {
		name: e.type,
		hint: n.join(" "),
		tooltip: Pb(e),
		swatch: t
	};
}
function Ub(e, t) {
	return t === "none" ? "none" : t === "custom" ? {
		type: "custom",
		text: Pb(e === "none" ? Ab : e)
	} : e === "none" || e.type === "custom" ? {
		...Ab,
		type: t
	} : {
		...e,
		type: t
	};
}
function Wb(e) {
	let t = Tb(e.x) ?? 0, n = Tb(e.y) ?? 0, r = Math.round(Math.hypot(t, n) * 100) / 100, i = Tb(e.blur) ?? 0, a = {
		distance: r,
		direction: r ? Math.round((Math.atan2(t, -n) * 180 / Math.PI + 360) % 360) : bb.direction,
		elevation: i || r || bb.elevation,
		layers: bb.layers,
		color: e.color || bb.color
	};
	return {
		type: e.type,
		mode: "smooth",
		smooth: a
	};
}
function Gb(e) {
	let { distance: t, direction: n, elevation: r, color: i } = e.smooth, a = n * Math.PI / 180, o = (e) => Math.abs(e) < .005 ? "0px" : `${Math.round(e * 100) / 100}px`;
	return {
		type: e.type,
		mode: "manual",
		x: o(t * Math.sin(a)),
		y: o(-t * Math.cos(a)),
		blur: o(r),
		spread: o(-yb * r),
		color: i
	};
}
function Kb(e) {
	let t = Z(e, Ib), n = fm(e, Ib), r = n ? null : Mb(t), i = K(/* @__PURE__ */ new Map()), a = K(/* @__PURE__ */ new Set()), o = (r === "none" ? ["none"] : r ?? []).map((e, t) => {
		if (a.current.has(t) && e !== "none" && e.type !== "custom") return {
			type: "custom",
			text: Pb(e)
		};
		let n = i.current.get(t);
		return n === void 0 || e === "none" || e.type === "custom" || e.mode !== "smooth" ? e : e.smooth.distance === 0 || Math.abs((n % 360 + 360) % 360 - e.smooth.direction) < .1 ? {
			...e,
			smooth: {
				...e.smooth,
				direction: n
			}
		} : e;
	}), [s, c] = U(null), l = (t, n = {}) => {
		e.onChange(Ib, t.includes("none") ? "none" : Fb(t), { gesture: n });
	}, u = () => {
		let e = [...o.filter((e) => e !== "none"), Ab];
		l(e), c(e.length - 1);
	}, d = (t) => {
		i.current.clear(), a.current.clear();
		let n = o.filter((e, n) => n !== t);
		n.length ? l(n) : e.onChange(Ib, "", { gesture: {} }), c(null);
	}, f = (e, t, n) => {
		if (t !== "none" && t.type !== "custom" && t.mode === "smooth" ? i.current.set(e, t.smooth.direction) : i.current.delete(e), t !== "none" && t.type === "custom" ? a.current.add(e) : a.current.delete(e), t === "none") return l(["none"], n);
		l(o.map((n, r) => r === e ? t : n).filter((e) => e !== "none"), n);
	}, p = s === null ? void 0 : o[s];
	return /* @__PURE__ */ q(Jg, {
		label: Ib,
		class: "box-shadow-editor",
		items: o.map(Hb),
		mixed: n,
		open: s,
		onOpen: c,
		onAdd: u,
		noAdd: r === "none",
		onRemove: d,
		noun: "shadow",
		panelTitle: "Box Shadow",
		focusRequest: e.focusRequest,
		footer: p && (p !== "none" && p.type !== "custom" && p.mode === "smooth" ? "Distance moves it, elevation softens it. More layers look smoother but cost more to draw." : jb[Rb(p)]),
		children: s !== null && p && /* @__PURE__ */ q(Jb, {
			...e,
			shadow: p,
			onUpdate: (e, t) => f(s, e, t)
		})
	});
}
function qb(e, t, n, r, i = Infinity) {
	let a = Number.parseFloat(e);
	return Math.min(i, Math.max(r, Math.round(((Number.isFinite(a) ? a : n) + t) * 100) / 100));
}
function Jb({ element: e, shadow: t, onUpdate: n, onRevert: r }) {
	let i = Rb(t), a = (e) => r?.(Ib, e);
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "type",
			children: /* @__PURE__ */ q(lm, {
				value: i,
				options: Db,
				label: "shadow type",
				clearable: !1,
				hintFor: (e) => Ob[e],
				iconFor: (e) => /* @__PURE__ */ q(Vb, { shadow: e === "none" ? "none" : e === "custom" ? {
					type: "custom",
					text: ""
				} : {
					...Ab,
					type: e
				} }),
				onChange: (e) => e !== i && n(Ub(t, e))
			})
		}),
		t !== "none" && t.type !== "custom" && /* @__PURE__ */ q(Y, {
			label: "mode",
			children: /* @__PURE__ */ q(lm, {
				value: t.mode,
				options: kb,
				label: "shadow mode",
				clearable: !1,
				onChange: (e) => {
					e !== t.mode && n(e === "smooth" ? Wb(t) : Gb(t));
				}
			})
		}),
		t !== "none" && t.type !== "custom" && t.mode === "manual" && /* @__PURE__ */ q(Qg, {
			element: e,
			lengths: Lb,
			values: {
				x: t.x,
				y: t.y,
				blur: t.blur,
				spread: t.spread,
				color: t.color
			},
			onChange: (e, r, i) => n({
				...t,
				[e]: r
			}, i),
			onRevert: a
		}),
		t !== "none" && t.type !== "custom" && t.mode === "smooth" && /* @__PURE__ */ q(Yb, {
			element: e,
			shadow: t,
			onUpdate: n,
			onRevert: a
		}),
		t !== "none" && t.type === "custom" && /* @__PURE__ */ q(Y, {
			label: "value",
			children: /* @__PURE__ */ q($, {
				value: t.text,
				label: "shadow value",
				placeholder: "var(--shadow-md)",
				tokens: {
					kinds: ["shadow"],
					property: Ib
				},
				onCommit: (e) => {
					let r = kd(e.trim().replace(/\s+/g, " "));
					(!r || typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports(Ib, r)) && r !== t.text && n({
						type: "custom",
						text: r
					});
				}
			})
		})
	] });
}
function Yb({ element: e, shadow: t, onUpdate: n, onRevert: r }) {
	let { smooth: i } = t, a = (e, r) => n({
		...t,
		smooth: {
			...i,
			...e
		}
	}, r), o = Rh(), s = (e, t, { per: n = 1, min: i = -Infinity, max: a = Infinity } = {}) => (s, c, l) => {
		let u = Number.parseFloat(c), d = Number.isFinite(u) ? u : e, { offset: f, overflow: p } = o(l, s, d, n, i, a);
		return f === 0 ? r(l) : t(Math.round((d + f * n) * 100) / 100, l), p;
	};
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "direction",
			children: /* @__PURE__ */ q($, {
				value: `${i.direction}deg`,
				label: "shadow direction",
				onCommit: (e) => {
					let t = g_(e), n = t === null ? null : km(t);
					n !== null && n !== i.direction && a({ direction: n });
				},
				onStep: (e, t, n) => a({ direction: qb(t, e, i.direction, -Infinity) }, n),
				onScrub: s(i.direction, (e, t) => a({ direction: e }, t))
			})
		}),
		/* @__PURE__ */ q(Y, {
			label: "distance",
			children: /* @__PURE__ */ q($, {
				value: `${i.distance}px`,
				label: "shadow distance",
				onCommit: (e) => {
					let t = e.trim(), n = /^\d*\.?\d+$/.test(t) ? Number(t) : Tb(t);
					n !== null && n >= 0 && n !== i.distance && a({ distance: n });
				},
				onStep: (e, t, n) => a({ distance: qb(t, e, i.distance, 0) }, n),
				onScrub: s(i.distance, (e, t) => a({ distance: e }, t), { min: 0 })
			})
		}),
		/* @__PURE__ */ q(Y, {
			label: "elevation",
			children: /* @__PURE__ */ q($, {
				value: `${i.elevation}px`,
				label: "shadow elevation",
				onCommit: (e) => {
					let t = e.trim(), n = /^\d*\.?\d+$/.test(t) ? Number(t) : Tb(t);
					n !== null && n >= 0 && n !== i.elevation && a({ elevation: n });
				},
				onStep: (e, t, n) => a({ elevation: qb(t, e, i.elevation, 0) }, n),
				onScrub: s(i.elevation, (e, t) => a({ elevation: e }, t), { min: 0 })
			})
		}),
		/* @__PURE__ */ q(Y, {
			label: "layers",
			children: /* @__PURE__ */ q($, {
				value: String(i.layers),
				label: "shadow layers",
				onCommit: (e) => {
					let t = /^\d+$/.test(e.trim()) ? Math.min(10, Math.max(2, Number(e.trim()))) : null;
					t !== null && t !== i.layers && a({ layers: t });
				},
				onStep: (e, t, n) => a({ layers: qb(t, Math.sign(e), i.layers, 2, 10) }, n),
				onScrub: s(i.layers, (e, t) => a({ layers: Math.round(e) }, t), {
					per: 1 / 4,
					min: 2,
					max: 10
				})
			})
		}),
		/* @__PURE__ */ q(Qg, {
			element: e,
			lengths: [],
			values: { color: i.color },
			onChange: (e, t, n) => t && a({ color: t }, n),
			onRevert: r
		})
	] });
}
var Xb = {
	id: Ib,
	label: "Box shadow",
	properties: [Ib],
	aliases: [
		"shadow-sm",
		"shadow-md",
		"shadow-lg",
		"shadow-xl",
		"shadow-none",
		"inset-shadow-sm",
		"inset-shadow-none"
	],
	component: Kb
}, Zb = Ah({
	property: "aspect-ratio",
	label: "Aspect ratio",
	presets: [
		"auto",
		"1 / 1",
		"4 / 3",
		"3 / 2",
		"16 / 9",
		"21 / 9",
		"3 / 4",
		"2 / 3",
		"9 / 16"
	],
	placeholder: "x/y",
	customLabel: "custom aspect ratio",
	aliases: [
		"aspect-auto",
		"aspect-square",
		"aspect-video"
	]
}), Qb = [
	"top",
	"right",
	"bottom",
	"left"
], $b = ["all", ...Qb], ex = {
	all: "border-all",
	top: "border-top",
	right: "border-right",
	bottom: "border-bottom",
	left: "border-left"
}, tx = {
	solid: "border-solid",
	dashed: "border-dashed",
	dotted: "border-dotted",
	double: "border-double",
	hidden: "mask-none",
	none: "mask-none"
};
function nx(e) {
	let t = e === "all" ? "border" : `border-${e}`;
	return {
		width: `${t}-width`,
		style: `${t}-style`,
		color: `${t}-color`
	};
}
var rx = $b.flatMap((e) => Object.values(nx(e))), ix = "solid";
function ax(e) {
	let t = (t) => {
		let n = nx(t), r = nx("all"), i = (i) => Z(e, n[i]) || (t === "all" ? "" : Z(e, r[i]));
		return {
			width: i("width"),
			style: i("style"),
			color: i("color")
		};
	}, n = (n) => Qb.every((e) => t(e)[n] === t("top")[n]) && !Qb.some((t) => fm(e, nx(t)[n])), [r, i] = U([
		"width",
		"style",
		"color"
	].every(n) ? "all" : "sides"), a = /* @__PURE__ */ q(Yp, {
		text: r === "all" ? "Split" : "One value",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": r === "all" ? "Set each side of border" : "One value for all of border",
			"aria-pressed": r === "sides",
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => i(r === "all" ? "sides" : "all"),
			children: r === "all" ? /* @__PURE__ */ q(J, { name: ex.all }) : Qb.map((e) => /* @__PURE__ */ q(J, { name: ex[e] }, e))
		})
	});
	return /* @__PURE__ */ q("div", {
		class: "split-editor border-editor",
		"data-view": r,
		children: r === "all" ? /* @__PURE__ */ q(Y, {
			label: "border",
			action: a,
			children: /* @__PURE__ */ q(ox, {
				...e,
				where: "all",
				read: t,
				sidesMatch: n
			})
		}) : /* @__PURE__ */ q(Y, {
			label: /* @__PURE__ */ q("span", {
				class: "row-labels",
				children: Qb.map((e) => /* @__PURE__ */ q("span", { children: `border-${e}` }, e))
			}),
			class: "parts",
			action: a,
			children: /* @__PURE__ */ q("div", {
				class: "stack",
				children: Qb.map((r) => /* @__PURE__ */ q(ox, {
					...e,
					where: r,
					read: t,
					sidesMatch: n
				}, r))
			})
		})
	});
}
function ox({ where: e, read: t, sidesMatch: n, ...r }) {
	let i = nx(e), a = e === "all", o = r.values?.[i.color] || r.values?.[nx("top").color] || "", s = (r) => a ? n(r) ? t("top")[r] || t("all")[r] : "" : t(e)[r], c = (e) => a ? !n(e) : fm(r, i[e]), l = pm(r, a || Z(r, i.width) ? i.width : nx("all").width), u = s("width"), d = a || Z(r, i.style) ? i.style : nx("all").style, f = s("style"), p = pm(r, d) ? "" : f, m = s("color"), h = jd(m), g = c("color") ? hm : m ? Nd(h.color, { hash: !0 }) : "currentcolor", _ = !c("color") && h.opacity !== null && h.opacity < 100 ? `${h.opacity}%` : void 0, v = a ? "border" : `border ${e}`, [y, b] = U(!1), x = K(null), S = (e, t, n = {}) => {
		if (r.onChange(i[e], t, { gesture: n }), a && t === "") for (let t of Qb) r.onChange(nx(t)[e], "", { gesture: n });
	}, C = (e, t = {}) => {
		S("width", e, t), e && !f && r.onChange(i.style, ix, { gesture: t });
	};
	return /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("div", {
		class: "border-line",
		children: [
			/* @__PURE__ */ q($, {
				value: u && !l ? Zu(u, i.width) : "",
				label: `${v} width`,
				placeholder: c("width") ? hm : u ? Zu(u, i.width) : "0",
				tokens: ah(i.width),
				computed: r.values?.[i.width],
				onCommit: (e) => {
					let t = e.trim() ? rd(i.width, e) : "";
					t !== null && (t !== u || c("width")) && C(t);
				},
				onStep: (e, t, n) => {
					let r = Ih(i.width, t || "0px", e, "0px");
					r && r !== u && C(r, n);
				},
				onSubmit: r.onReturnToSearch
			}),
			/* @__PURE__ */ q(lm, {
				value: p,
				options: Xo,
				label: `${v} style`,
				placeholder: c("style") ? hm : void 0,
				iconOnly: !0,
				iconFor: (e) => e ? /* @__PURE__ */ q(J, { name: tx[e] ?? "border-solid" }) : /* @__PURE__ */ q("span", {
					class: "style-unset",
					children: /* @__PURE__ */ q(J, { name: "border-solid" })
				}),
				onChange: (e) => (e !== p || c("style")) && S("style", e)
			}),
			/* @__PURE__ */ q(Yp, {
				text: y ? "" : g,
				aside: _,
				block: !0,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "border-color field-box",
					ref: x,
					"aria-label": `${v} color`,
					"aria-expanded": y,
					tabIndex: -1,
					onMouseDown: (e) => e.preventDefault(),
					onClick: () => b(!y),
					children: /* @__PURE__ */ q("span", {
						class: "color-preview",
						style: { "--_color": Tg(r.element, h.color, o) }
					})
				})
			})
		]
	}), y && /* @__PURE__ */ q(wg, {
		property: i.color,
		color: h.color,
		computed: o,
		opacity: h.opacity,
		onPick: (e, t, n) => S("color", Md(e, t), n),
		onRevert: (e) => r.onRevert?.(i.color, e),
		onClose: () => b(!1),
		trigger: () => x.current,
		...hg(() => x.current)
	})] });
}
var sx = {
	id: "border",
	label: "Border",
	properties: rx,
	aliases: [
		"border-0",
		"border-2",
		"border-4",
		"border-8",
		"border-t",
		"border-r",
		"border-b",
		"border-l",
		"border-solid",
		"border-dashed",
		"border-dotted",
		"border-double",
		"border-none"
	],
	component: ax
};
// src/editors/split/SplitEditor.tsx
function cx(e, t) {
	let n = av(t);
	if (!n) return {};
	let r = (e) => e.some((e) => n === av(e));
	if (r(e.allAliases ?? [])) return {
		view: "all",
		field: "all"
	};
	for (let t of e.pairs ?? []) if (r(t.aliases)) return {
		view: "parts",
		field: t.parts[0],
		linked: [...t.parts]
	};
	for (let t of e.parts) if (r([t.property, ...t.aliases])) return {
		view: "parts",
		field: t.key
	};
	return {};
}
function lx({ config: e, element: t, values: n, declared: r, mixed: i, reset: a, onChange: o, onRevert: s, query: c = "", focusRequest: l, onReturnToSearch: u, onTabOut: d, onInspect: f }) {
	let { title: p, parts: m } = e, h = m.map((e) => e.key), g = (e) => m.find((t) => t.key === e), _ = m[0], v = Object.fromEntries(m.map((e) => [e.key, Z({
		element: t,
		declared: r
	}, e.property)])), y = (e) => fm({ mixed: i }, e.property), b = m.every((e) => v[e.key] === v[_.key]) && !m.some(y), x = !b, S = (e) => mm({
		element: t,
		declared: r,
		reset: a
	}, e.property), C = b && m.every((e) => S(e)), [w, T] = U(() => cx(e, c).view ?? (b ? "all" : "parts"));
	G(() => {
		let t = cx(e, c).view;
		t && T(t);
	}, [c]);
	let [E, D] = U(null), [O, k] = U(null);
	W(() => {
		E || k(null);
	}, [E]);
	let A = K(null), [j, M] = U(null), N = K(Object.fromEntries(["all", ...h].map((e) => [e, { current: null }])));
	G(() => {
		if (!l) return;
		let t = cx(e, l.query), n = t.view ?? w;
		t.view && T(t.view);
		let r = n === "all" ? "all" : l.edge === "last" ? h.at(-1) : _.key, i = t.field ?? r;
		D(t.linked ? {
			field: i,
			parts: t.linked
		} : null), M({ field: i });
	}, [l]), G(() => {
		if (!j) return;
		let e = N.current[j.field]?.current;
		e?.focus(), e?.select(), M(null);
	}, [j]);
	let [P, ee] = U(null), [F, I] = U(null), te = F ?? P;
	G(() => {
		if (!te) return f?.(null);
		let e = (te === "all" ? m : [g(te)]).flatMap((e) => e.area ? [e.area] : []);
		f?.(e.length ? e : null);
	}, [te]), W(() => () => f?.(null), []);
	let ne = Bh({
		onChange: o,
		onRevert: s
	}), L = (e) => () => {
		let r = getComputedStyle(t).getPropertyValue(e.property) || n[e.property];
		return r && Number.isFinite(Number.parseFloat(r)) ? r : "0px";
	}, re = (t) => {
		if (!t.trim()) {
			let t = {};
			o(e.shorthand, "", { gesture: t });
			for (let e of m) o(e.property, "", { gesture: t });
			return;
		}
		let n = rd(_.property, t);
		n && (x || n !== v[_.key]) && o(e.shorthand, n);
	}, ie = (e, t) => {
		let n = E?.field === e ? E.parts : [e], r = t.trim() ? rd(g(e).property, t) : "";
		if (r === null) return;
		let i = n.filter((e) => v[e] !== r);
		if (!i.length) return;
		let a = {};
		for (let e of i) o(g(e).property, r, { gesture: a });
	}, R = (e, t) => {
		let n = w === "all" ? ["all"] : h, r = n.indexOf(e) + t;
		r >= 0 && r < n.length ? M({ field: n[r] }) : d ? d(t) : u?.();
	}, z = (e) => ({
		onPointerEnter: () => ee(e),
		onPointerLeave: () => ee((t) => t === e ? null : t),
		onFocusIn: () => {
			I(e), D((t) => t && t.field !== e ? null : t);
		},
		onFocusOut: (t) => {
			I((t) => t === e ? null : t), A.current?.contains(t.relatedTarget) || D(null);
		}
	}), ae = /* @__PURE__ */ q(Yp, {
		text: w === "all" ? "Split" : "One value",
		children: /* @__PURE__ */ q("button", {
			type: "button",
			class: "split-toggle",
			"aria-label": w === "all" ? `Set each part of ${p}` : `One value for all of ${p}`,
			"aria-pressed": w === "parts",
			tabIndex: -1,
			onMouseDown: (e) => e.preventDefault(),
			onClick: () => {
				let e = w === "all" ? "parts" : "all";
				T(e), D(null), F && M({ field: e === "all" ? "all" : _.key });
			},
			children: w === "all" ? /* @__PURE__ */ q(J, { name: e.icon }) : m.map((e) => /* @__PURE__ */ q(J, { name: e.icon }, e.key))
		})
	});
	return /* @__PURE__ */ q("div", {
		ref: A,
		class: "split-editor",
		"data-view": w,
		children: w === "all" ? /* @__PURE__ */ q(Y, {
			label: p,
			action: ae,
			children: /* @__PURE__ */ q("span", {
				class: "field",
				...z("all"),
				children: /* @__PURE__ */ q($, {
					value: b && v[_.key] && !C ? Zu(v[_.key], _.property) : "",
					placeholder: x ? hm : C ? Zu(v[_.key], _.property) : void 0,
					label: p,
					inputRef: N.current.all,
					tokens: ah(_.property),
					computed: b ? n[_.property] : void 0,
					onCommit: re,
					onStep: (t, n, r) => {
						let i = Ih(_.property, n, t, L(_)());
						i && i !== n && o(e.shorthand, i, r && { gesture: r });
					},
					onScrub: (t, n, r, i) => ne({
						property: _.property,
						writes: e.shorthand,
						base: L(_)
					}, t, n, r, i),
					onSubmit: u,
					onTab: (e) => R("all", e)
				})
			})
		}) : /* @__PURE__ */ q(Y, {
			label: m.every((e) => e.rowLabel) ? /* @__PURE__ */ q("span", {
				class: "row-labels",
				children: m.map((e) => /* @__PURE__ */ q("span", { children: e.rowLabel }, e.key))
			}) : p,
			class: "parts",
			action: ae,
			children: /* @__PURE__ */ q("div", {
				class: "stack",
				children: m.map((e) => /* @__PURE__ */ q("span", {
					class: "field",
					...z(e.key),
					children: /* @__PURE__ */ q($, {
						value: v[e.key] && !S(e) ? Zu(v[e.key], e.property) : "",
						label: e.label,
						placeholder: y(e) ? hm : S(e) ? Zu(S(e), e.property) : void 0,
						inputRef: N.current[e.key],
						tokens: ah(e.property),
						computed: n[e.property],
						onCommit: (t) => ie(e.key, t),
						onStep: (t, n, r) => {
							let i = Ih(e.property, n, t, L(e)());
							i && i !== v[e.key] && o(e.property, i, r && { gesture: r });
						},
						onScrub: (t, n, r, i) => ne({
							property: e.property,
							base: L(e)
						}, t, n, r, i),
						onSubmit: u,
						onTab: (t) => R(e.key, t),
						onDraft: E?.field === e.key ? k : void 0,
						mirror: E && E.field !== e.key && E.parts.includes(e.key) ? O ?? void 0 : void 0
					})
				}, e.key))
			})
		})
	});
}
function ux(e) {
	let t = [
		...e.allAliases ?? [],
		...(e.pairs ?? []).flatMap((e) => e.aliases),
		...e.parts.flatMap((e) => e.aliases)
	];
	return {
		id: e.id,
		label: e.label,
		properties: [e.shorthand, ...e.parts.map((e) => e.property)],
		aliases: t,
		component: (t) => /* @__PURE__ */ q(lx, {
			...t,
			config: e
		})
	};
}
// src/editors/border-radius/BorderRadiusEditor.tsx
var dx = [
	{
		key: "top-left",
		tailwind: "rounded-tl",
		logical: "ss"
	},
	{
		key: "top-right",
		tailwind: "rounded-tr",
		logical: "se"
	},
	{
		key: "bottom-right",
		tailwind: "rounded-br",
		logical: "ee"
	},
	{
		key: "bottom-left",
		tailwind: "rounded-bl",
		logical: "es"
	}
], fx = {
	ss: "start-start",
	se: "start-end",
	ee: "end-end",
	es: "end-start"
}, px = ux({
	id: "border-radius",
	label: "Border radius",
	title: "border-radius",
	shorthand: "border-radius",
	icon: "corners-all",
	allAliases: [
		"rounded",
		"rounded-none",
		"rounded-xs",
		"rounded-sm",
		"rounded-md",
		"rounded-lg",
		"rounded-xl",
		"rounded-2xl",
		"rounded-3xl",
		"rounded-4xl",
		"rounded-full"
	],
	parts: dx.map(({ key: e, tailwind: t, logical: n }) => ({
		key: e,
		property: `border-${e}-radius`,
		label: `border-radius ${e.replace("-", " ")}`,
		icon: `corner-${e}`,
		rowLabel: e,
		aliases: [
			t,
			`rounded-${n}`,
			`border-${fx[n]}-radius`
		]
	})),
	pairs: [
		{
			aliases: ["rounded-t"],
			parts: ["top-left", "top-right"]
		},
		{
			aliases: ["rounded-r", "rounded-e"],
			parts: ["top-right", "bottom-right"]
		},
		{
			aliases: ["rounded-b"],
			parts: ["bottom-right", "bottom-left"]
		},
		{
			aliases: ["rounded-l", "rounded-s"],
			parts: ["top-left", "bottom-left"]
		}
	]
}), mx = Q({
	property: "flex-direction",
	label: "Flex direction",
	options: wo,
	icons: {
		"": "layout-empty",
		row: "flex-row",
		"row-reverse": "flex-row-reverse",
		column: "flex-col",
		"column-reverse": "flex-col-reverse"
	},
	aliases: [
		"flex-row",
		"flex-row-reverse",
		"flex-col",
		"flex-col-reverse"
	]
}), hx = Q({
	property: "flex-wrap",
	label: "Flex wrap",
	options: To,
	icons: {
		"": "layout-empty",
		nowrap: "flex-nowrap",
		wrap: "flex-wrap",
		"wrap-reverse": "flex-wrap-reverse"
	},
	aliases: ["flex-wrap-reverse", "flex-nowrap"]
}), gx = ux({
	id: "gap",
	label: "Gap",
	title: "gap",
	shorthand: "gap",
	icon: "gap-all",
	allAliases: ["gap"],
	parts: [{
		key: "column",
		property: "column-gap",
		label: "column-gap",
		icon: "gap-column",
		rowLabel: "gap-x",
		area: {
			box: "gap",
			axis: "column"
		},
		aliases: ["gap-x"]
	}, {
		key: "row",
		property: "row-gap",
		label: "row-gap",
		icon: "gap-row",
		rowLabel: "gap-y",
		area: {
			box: "gap",
			axis: "row"
		},
		aliases: ["gap-y"]
	}]
}), _x = [
	"repeat",
	"custom",
	"subgrid",
	"none"
], vx = ["repeat", "custom"], yx = {
	columns: {
		property: "grid-template-columns",
		label: "grid-columns",
		count: "column count",
		custom: "custom columns",
		empty: "1"
	},
	rows: {
		property: "grid-template-rows",
		label: "grid-rows",
		count: "row count",
		custom: "custom rows",
		empty: ""
	}
};
function bx({ axis: e, value: t, focusRequest: n, onChange: r, onSubmit: i, onTab: a }) {
	let { property: o, label: s, empty: c } = yx[e], l = K(null), u = K(null), [d, f] = U(null);
	W(() => f(null), [t]);
	let p = d ?? (xx(t) || "repeat"), m = vx.includes(p), h = () => l.current?.focus(), g = () => {
		u.current?.focus(), u.current?.select();
	};
	G(() => {
		n && (n.edge === "last" && m ? g() : h());
	}, [n]);
	let _ = (e) => {
		if (!t && String(e) === c) return;
		let n = Sx(e);
		n !== t && r(n);
	};
	return /* @__PURE__ */ q(Y, {
		label: s,
		children: [
			/* @__PURE__ */ q(lm, {
				value: p,
				options: _x,
				label: s,
				triggerRef: l,
				clearable: !1,
				onChange: (e) => {
					let n = e;
					if (n === "custom") return f("custom");
					f(null), n === "repeat" ? t && xx(t) !== "repeat" && r(Sx(1)) : n !== t && r(n);
				},
				onTab: (e) => e > 0 && m ? g() : a(e)
			}),
			p === "repeat" && /* @__PURE__ */ q($, {
				value: Cx(t) ?? (t ? "" : c),
				placeholder: c ? void 0 : "auto",
				label: yx[e].count,
				inputRef: u,
				onCommit: (e) => {
					if (!e.trim()) return r("");
					let t = wx(e);
					t !== null && _(t);
				},
				onStep: (e, t) => {
					let n = wx(t);
					n === null && e < 0 && !c || _(Math.max(1, (n ?? 0) + Math.sign(e)));
				},
				onSubmit: i,
				onTab: (e) => e < 0 ? h() : a(1)
			}),
			p === "custom" && /* @__PURE__ */ q($, {
				value: xx(t) === "custom" || xx(t) === "repeat" ? t : "",
				label: yx[e].custom,
				inputRef: u,
				onCommit: (e) => {
					let n = Tx(o, e);
					n !== null && n !== t && r(n);
				},
				onSubmit: i,
				onTab: (e) => e < 0 ? h() : a(1)
			})
		]
	});
}
function xx(e) {
	let t = e.trim();
	return t ? Cx(t) === null ? t === "subgrid" || t === "none" ? t : "custom" : "repeat" : "";
}
function Sx(e) {
	return `repeat(${e}, minmax(0, 1fr))`;
}
function Cx(e) {
	let t = e.match(/^repeat\(\s*(\d+)\s*,\s*minmax\(\s*0(?:px)?\s*,\s*1fr\s*\)\s*\)$/);
	return t ? t[1] : null;
}
function wx(e) {
	let t = e.trim();
	if (!/^\d+$/.test(t)) return null;
	let n = Number(t);
	return n >= 1 ? n : null;
}
function Tx(e, t) {
	let n = t.trim().replace(/\s+/g, " ");
	return n ? typeof CSS < "u" && typeof CSS.supports == "function" && !CSS.supports(e, n) ? null : n : "";
}
// src/editors/grid-columns/GridColumnsEditor.tsx
function Ex(e) {
	let { onChange: t, focusRequest: n, onReturnToSearch: r, onTabOut: i } = e;
	return /* @__PURE__ */ q(bx, {
		axis: "columns",
		value: Z(e, "grid-template-columns"),
		focusRequest: n,
		onChange: (e) => t("grid-template-columns", e),
		onSubmit: r,
		onTab: (e) => i ? i(e) : r?.()
	});
}
var Dx = {
	id: "grid-columns",
	label: "Grid columns",
	properties: ["grid-template-columns"],
	aliases: ["grid-cols", "grid-columns"],
	component: Ex
};
// src/editors/grid-rows/GridRowsEditor.tsx
function Ox(e) {
	let { onChange: t, focusRequest: n, onReturnToSearch: r, onTabOut: i } = e;
	return /* @__PURE__ */ q(bx, {
		axis: "rows",
		value: Z(e, "grid-template-rows"),
		focusRequest: n,
		onChange: (e) => t("grid-template-rows", e),
		onSubmit: r,
		onTab: (e) => i ? i(e) : r?.()
	});
}
var kx = {
	id: "grid-rows",
	label: "Grid rows",
	properties: ["grid-template-rows"],
	aliases: ["grid-rows"],
	component: Ox
}, Ax = Q({
	property: "justify-content",
	label: "Justify content",
	options: vo,
	icons: {
		"": "layout-empty",
		start: "justify-start",
		end: "justify-end",
		center: "justify-center",
		"space-between": "justify-between",
		"space-around": "justify-around",
		"space-evenly": "justify-evenly"
	},
	aliases: [
		"justify-start",
		"justify-end",
		"justify-center",
		"justify-between",
		"justify-around",
		"justify-evenly"
	]
}), jx = Q({
	property: "justify-items",
	label: "Justify items",
	options: bo,
	icons: {
		"": "layout-empty",
		start: "justify-items-start",
		center: "justify-items-center",
		end: "justify-items-end",
		stretch: "justify-items-stretch"
	},
	aliases: [
		"justify-items-start",
		"justify-items-center",
		"justify-items-end",
		"justify-items-stretch"
	]
}), Mx = [
	{
		group: "Image",
		entries: ["image-src", "image-alt"]
	},
	{
		group: "Content",
		entries: ["content"]
	},
	{
		group: "Layout",
		entries: [
			{
				id: "display",
				rows: {
					grid: [
						"grid-columns",
						"grid-rows",
						"gap",
						"justify-content",
						"justify-items",
						"align-items",
						"align-content"
					],
					flex: [
						"flex-direction",
						"flex-wrap",
						"gap",
						"justify-content",
						"align-items",
						"align-content"
					]
				}
			},
			"float",
			"width",
			"min-width",
			"max-width",
			"height",
			"min-height",
			"max-height",
			"aspect-ratio",
			"box-sizing",
			"padding",
			"margin",
			"overflow",
			"overscroll-behavior",
			"order",
			"align-self",
			"justify-self",
			"flex-grow",
			"flex-shrink",
			"flex-basis",
			"grid-column",
			"grid-column-start",
			"grid-column-end",
			"grid-row",
			"grid-row-start",
			"grid-row-end",
			"object-fit",
			"object-position"
		]
	},
	{
		group: "Position",
		entries: [
			{
				id: "position",
				rows: { "*": ["inset"] }
			},
			"z-index",
			"isolation"
		]
	},
	{
		group: "Appearance",
		entries: [
			"background-color",
			"background-image",
			"background-clip",
			"border",
			"border-radius",
			"opacity"
		]
	},
	{
		group: "Effects",
		entries: [
			"box-shadow",
			"outline-width",
			"outline-style",
			"outline-color",
			"outline-offset",
			"mix-blend-mode",
			"background-blend-mode",
			"filter",
			"backdrop-filter"
		]
	},
	{
		group: "Transform",
		entries: [
			"transform",
			"transform-origin",
			"transform-style",
			"backface-visibility",
			"perspective",
			"perspective-origin"
		]
	},
	{
		group: "Transition",
		entries: [{
			id: "transition",
			rows: { "*": [
				"transition-duration",
				"transition-timing-function",
				"transition-delay"
			] }
		}]
	},
	{
		group: "Typography",
		entries: [
			"color",
			"font-family",
			"font-size",
			"font-style",
			"font-weight",
			"font-variant-numeric",
			"line-height",
			"letter-spacing",
			"text-align",
			"text-decoration-line",
			"text-decoration-color",
			"text-decoration-style",
			"text-decoration-thickness",
			"text-underline-offset",
			"text-transform",
			"text-indent",
			"vertical-align",
			"text-wrap",
			"white-space",
			"text-overflow",
			"line-clamp",
			"list-style-type",
			"list-style-position"
		]
	},
	{
		group: "Interactivity",
		entries: [
			"cursor",
			"pointer-events",
			"user-select",
			"appearance",
			"will-change"
		]
	},
	{
		group: "SVG",
		entries: [
			"fill",
			"stroke",
			"stroke-width"
		]
	},
	{
		group: "Visibility",
		entries: [
			"visibility",
			"mask-image",
			"mask-composite"
		]
	}
];
function Nx(e, t) {
	let n = Mx.flatMap((e) => e.entries).find((t) => typeof t != "string" && t.id === e);
	if (!n || typeof n == "string") return [];
	let r = t.replace(/^inline-/, "");
	return n.rows[r] ?? n.rows["*"] ?? [];
}
function Px() {
	let e = [];
	for (let t of Mx.flatMap((e) => e.entries)) typeof t == "string" ? e.push(t) : e.push(t.id, ...Object.values(t.rows).flat());
	return [...new Set(e)];
}
var Fx = new Map(Px().map((e, t) => [e, t])), Ix = /* @__PURE__ */ new Set(["Appearance", "Effects"]), Lx = /* @__PURE__ */ new Set(["mask-image", "mask-composite"]);
function Rx(e) {
	if (Lx.has(e)) return !0;
	let t = zx(e);
	return !!t && Ix.has(t);
}
function zx(e) {
	for (let { group: t, entries: n } of Mx) for (let r of n) if (r === e || typeof r != "string" && (r.id === e || Object.values(r.rows).some((t) => t.includes(e)))) return t;
}
function Bx(e) {
	let t = (e) => Fx.get(e.id) ?? Infinity;
	return e.map((e, t) => ({
		editor: e,
		i: t
	})).sort((e, n) => t(e.editor) - t(n.editor) || e.i - n.i).map((e) => e.editor);
}
// src/editors/reveal/RevealEditor.tsx
function Vx(e, t) {
	let n = new Map(e.rows.map((e) => [e.id, e]));
	return Nx(e.property, t).map((e) => n.get(e)).filter((e) => !!e);
}
function Hx({ config: e, ...t }) {
	let { onChange: n, focusRequest: r, onReturnToSearch: i, onTabOut: a } = t, o = Z(t, e.property), s = Vx(e, o), c = mm(t, e.property), [l, u] = U(null);
	G(() => {
		r && u({
			row: r.edge === "last" ? s.length : 0,
			request: { ...r }
		});
	}, [r]);
	let d = (e, t) => {
		let n = e + t;
		n >= 0 && n <= s.length ? u({
			row: n,
			request: {
				query: "",
				edge: t > 0 ? "first" : "last"
			}
		}) : a ? a(t) : i?.();
	}, f = (e) => l?.row === e ? l.request : void 0;
	return /* @__PURE__ */ q("div", {
		class: "reveal-editor",
		children: [/* @__PURE__ */ q(Ux, {
			property: e.property,
			options: typeof e.options == "function" ? e.options(o) : e.options,
			value: o,
			fromReset: c,
			mixed: fm(t, e.property),
			focusRequest: f(0),
			onChange: (t) => n(e.property, t),
			onTab: (e) => d(0, e)
		}), s.map((e, n) => /* @__PURE__ */ q("div", {
			"data-row": e.id,
			style: { display: "contents" },
			children: /* @__PURE__ */ q(e.component, {
				...t,
				focusRequest: f(n + 1),
				onTabOut: (e) => d(n + 1, e)
			})
		}, e.id))]
	});
}
function Ux({ property: e, options: t, value: n, fromReset: r, mixed: i, focusRequest: a, onChange: o, onTab: s }) {
	let c = K(null);
	return G(() => {
		a && c.current?.focus();
	}, [a]), /* @__PURE__ */ q(Y, {
		label: e,
		children: /* @__PURE__ */ q(lm, {
			value: r ? "" : n,
			options: t,
			label: e,
			placeholder: i ? hm : r || void 0,
			triggerRef: c,
			onChange: (e) => e !== n && o(e),
			onTab: s
		})
	});
}
function Wx(e) {
	return {
		id: e.property,
		label: e.label,
		properties: [e.property],
		embeds: e.rows,
		aliases: e.aliases,
		component: (t) => /* @__PURE__ */ q(Hx, {
			...t,
			config: e
		})
	};
}
// src/editors/display/DisplayEditor.tsx
var Gx = [
	Dx,
	kx,
	mx,
	hx,
	gx,
	Ax,
	jx,
	bm,
	ym
];
function Kx(e) {
	if (e !== "-webkit-box") return _o;
	let t = _o.indexOf("none");
	return [
		..._o.slice(0, t),
		"-webkit-box",
		..._o.slice(t)
	];
}
var qx = Wx({
	property: "display",
	label: "Display",
	options: Kx,
	rows: Gx,
	aliases: [
		"grid",
		"inline-grid",
		"flex",
		"inline-flex",
		"block",
		"inline-block",
		"inline",
		"hidden",
		"contents"
	]
}), Jx = Q({
	property: "float",
	label: "Float",
	options: Vo,
	aliases: [
		"float-left",
		"float-right",
		"float-start",
		"float-end",
		"float-none"
	]
}), Yx = Ah({
	property: "flex-grow",
	label: "Flex grow",
	presets: ["0", "1"],
	customLabel: "custom flex-grow",
	aliases: ["grow"]
}), Xx = Ah({
	property: "flex-shrink",
	label: "Flex shrink",
	presets: ["0", "1"],
	customLabel: "custom flex-shrink",
	aliases: ["shrink"]
}), Zx = Hh({
	property: "flex-basis",
	label: "Flex basis",
	aliases: ["basis"],
	scrub: !0
});
// src/ui/components/ColorChip/ColorChip.tsx
function Qx(e) {
	return Nd(jd(e).color);
}
function $x({ color: e, shown: t, computed: n, label: r, property: i, onPick: a, onRevert: o, onRemove: s, noRemove: c = !1, removeLabel: l }) {
	let [u, d] = U(!1), f = K(null), p = jd(e), m = p.opacity !== null && p.opacity < 100 ? `${p.opacity}%` : void 0, h = ah(i), g = K(null), [_, v] = U(null), [y, b] = U(!1), [x, S] = U(-1), C = Ch(p.color) ?? void 0, w = () => {
		if (!h) return;
		let e = Hu(), t = ih(e, h.kinds, "", h.property);
		d(!1), b(e.some((e) => h.kinds.includes(e.kind))), S(C ? t.findIndex((e) => e.name === C) : -1), v(t);
	}, T = () => v(null), E = (e) => {
		T(), e.name !== C && a(Md(`var(${e.name})`, p.opacity));
	};
	return W(() => {
		if (!_) return;
		let e = g.current?.getRootNode(), t = (e) => {
			e.composedPath().some((e) => e instanceof Element && (e === g.current || e.classList.contains("token-menu"))) || T();
		};
		return document.addEventListener("pointerdown", t, !0), e instanceof ShadowRoot && e.addEventListener("pointerdown", t, !0), () => {
			document.removeEventListener("pointerdown", t, !0), e instanceof ShadowRoot && e.removeEventListener("pointerdown", t, !0);
		};
	}, [!!_]), /* @__PURE__ */ q("div", {
		class: "color-chip field-box",
		ref: g,
		"data-no-remove": c ? "" : void 0,
		"data-open": u || _ ? "" : void 0,
		"data-tokens-open": _ ? "" : void 0,
		children: [
			/* @__PURE__ */ q(Yp, {
				text: u ? "" : Nd(p.color, { hash: !0 }),
				aside: m,
				block: !0,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "color-chip-open",
					ref: f,
					"aria-label": r,
					"aria-expanded": u,
					onMouseDown: (e) => e.preventDefault(),
					onClick: () => {
						T(), d(!u);
					},
					children: [/* @__PURE__ */ q("span", {
						class: "color-chip-swatch color-preview",
						style: { "--_color": t || "transparent" }
					}), /* @__PURE__ */ q("span", {
						class: "color-chip-text",
						children: Qx(e)
					})]
				})
			}),
			h && /* @__PURE__ */ q("button", {
				type: "button",
				class: "color-chip-token",
				"aria-label": `Variables for ${r}`,
				"aria-expanded": !!_,
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => _ ? T() : w(),
				onKeyDown: (e) => {
					if (_) {
						if ((e.key === "ArrowDown" || e.key === "ArrowUp") && _.length) {
							e.preventDefault();
							let t = e.key === "ArrowDown";
							S((e) => e < 0 ? t ? 0 : _.length - 1 : (e + (t ? 1 : -1) + _.length) % _.length);
						} else e.key === "Enter" && _[x] ? (e.preventDefault(), E(_[x])) : e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), T());
					}
				},
				children: /* @__PURE__ */ q(J, { name: "variable" })
			}),
			!c && /* @__PURE__ */ q("button", {
				type: "button",
				class: "color-chip-remove",
				"aria-label": l,
				onClick: s,
				children: /* @__PURE__ */ q(J, { name: "close-small" })
			}),
			_ && g.current && /* @__PURE__ */ q(_h, {
				tokens: _,
				any: y,
				active: x,
				current: C,
				anchor: g.current.getBoundingClientRect(),
				onActive: S,
				onPick: E,
				onClose: T
			}),
			u && /* @__PURE__ */ q(wg, {
				property: i,
				color: p.color,
				computed: n || t,
				opacity: p.opacity,
				onPick: (e, t, n) => a(Md(e, t), n),
				onRevert: o,
				onClose: () => d(!1),
				trigger: () => f.current,
				...hg(() => f.current)
			})
		]
	});
}
// src/editors/mask/MaskImageEditor.tsx
var eS = "mask-image", tS = "text-indent", nS = {
	"to top": "mask-to-top",
	"to top right": "mask-to-top-right",
	"to right": "mask-to-right",
	"to bottom right": "mask-to-bottom-right",
	"to bottom": "mask-to-bottom",
	"to bottom left": "mask-to-bottom-left",
	"to left": "mask-to-left",
	"to top left": "mask-to-top-left",
	"left and right": "mask-left-and-right",
	"top and bottom": "mask-top-and-bottom",
	angle: "rotate-angle"
}, rS = {
	center: "object-center",
	"top left": "object-top-left",
	top: "object-top",
	"top right": "object-top-right",
	right: "object-right",
	"bottom right": "object-bottom-right",
	bottom: "object-bottom",
	"bottom left": "object-bottom-left",
	left: "object-left"
}, iS = {
	linear: {
		type: "linear",
		direction: "to bottom",
		angle: "",
		from: "",
		to: ""
	},
	radial: {
		type: "radial",
		at: "center",
		from: "",
		to: ""
	}
};
function aS({ mask: e }) {
	if (e === "none") return /* @__PURE__ */ q(J, { name: "mask-none" });
	if (e.type === "custom") return /* @__PURE__ */ q(J, { name: "mask-custom" });
	let t = f_(e);
	return /* @__PURE__ */ q("span", {
		class: "mask-swatch",
		"aria-hidden": "true",
		children: /* @__PURE__ */ q("span", {
			class: "mask-fill",
			style: {
				maskImage: t.join(", "),
				maskComposite: t.length > 1 ? "intersect" : void 0
			}
		})
	});
}
var oS = (e) => e === "none" ? "none" : e.type;
function sS(e, t) {
	if (t === "none") return "none";
	let n = e !== "none" && e.type !== "custom" ? {
		from: e.from,
		to: e.to
	} : {
		from: "50%",
		to: ""
	};
	return t === "linear" ? {
		type: "linear",
		direction: "to bottom",
		angle: "",
		...n
	} : t === "radial" ? {
		type: "radial",
		at: "center",
		...n
	} : {
		type: "custom",
		text: e === "none" ? "" : f_(e).join(", ")
	};
}
function cS(e) {
	let t = Z(e, eS), n = fm(e, eS), r = n ? null : r_(t), i = K(/* @__PURE__ */ new Set()), a = (r === "none" ? ["none"] : r ?? []).map((e, t) => i.current.has(t) && e !== "none" && e.type !== "custom" ? {
		type: "custom",
		text: f_(e).join(", ")
	} : e), [o, s] = U(null), c = (t, n = {}) => {
		let r = t.includes("none") ? "none" : p_(t);
		for (let [t, i] of m_(r, (t) => Z(e, t))) e.onChange(t, i, { gesture: n });
	}, l = () => {
		let e = [...a.filter((e) => e !== "none"), n_];
		c(e), s(e.length - 1);
	}, u = (t) => {
		i.current.clear();
		let n = a.filter((e, n) => n !== t);
		if (n.length) c(n);
		else for (let [t, n] of m_("", (t) => Z(e, t))) e.onChange(t, n, { gesture: {} });
		s(null);
	}, d = (e, t, n) => {
		if (t !== "none" && t.type === "custom" ? i.current.add(e) : i.current.delete(e), t === "none") return c(["none"], n);
		c(a.map((n, r) => r === e ? t : n).filter((e) => e !== "none"), n);
	}, f = o === null ? void 0 : a[o];
	return /* @__PURE__ */ q(Jg, {
		label: "mask-image",
		class: "mask-image-editor",
		items: a.map((e) => ({
			name: oS(e),
			swatch: /* @__PURE__ */ q(aS, { mask: e })
		})),
		mixed: n,
		open: o,
		onOpen: s,
		onAdd: l,
		noAdd: r === "none",
		onRemove: u,
		noun: "mask",
		panelTitle: "Mask Image",
		focusRequest: e.focusRequest,
		children: o !== null && f && /* @__PURE__ */ q(lS, {
			...e,
			mask: f,
			onUpdate: (e, t) => d(o, e, t)
		})
	});
}
function lS({ mask: e, onUpdate: t, onRevert: n }) {
	let r = oS(e), i = Bh({
		onChange: (n, r, i) => e !== "none" && e.type !== "custom" && t({
			...e,
			[n]: r
		}, i?.gesture),
		onRevert: (e, t) => {
			n?.(eS, t), n?.("mask-composite", t);
		}
	}), a = (n, r) => e === "none" || e.type === "custom" ? null : /* @__PURE__ */ q(Y, {
		label: n,
		children: /* @__PURE__ */ q($, {
			value: e[n],
			label: `mask ${n}`,
			placeholder: r,
			tokens: ah(tS),
			onCommit: (r) => {
				let i = h_(r), a = i ? rd(tS, i) : "";
				a !== null && a !== e[n] && t({
					...e,
					[n]: a
				});
			},
			onStep: (i, a, o) => {
				let s = Ih(tS, h_(a) || r, i, r);
				s && t({
					...e,
					[n]: s
				}, o);
			},
			onScrub: (e, t, a) => i({
				property: tS,
				writes: n,
				base: () => r
			}, e, h_(t) || r, a)
		})
	});
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "type",
			children: /* @__PURE__ */ q(lm, {
				value: r,
				options: t_,
				label: "mask type",
				clearable: !1,
				iconFor: (e) => {
					let t = iS[e];
					return t ? /* @__PURE__ */ q(aS, { mask: t }) : /* @__PURE__ */ q(J, { name: e === "custom" ? "mask-custom" : "mask-none" });
				},
				onChange: (n) => n !== r && t(sS(e, n))
			})
		}),
		e !== "none" && e.type === "linear" && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q(Y, {
			label: "direction",
			children: /* @__PURE__ */ q(lm, {
				value: e.direction,
				options: $g,
				label: "mask direction",
				clearable: !1,
				iconFor: (e) => /* @__PURE__ */ q(J, { name: nS[e] }),
				onChange: (n) => n !== e.direction && t({
					...e,
					direction: n,
					angle: n === "angle" ? e.angle || "180deg" : ""
				})
			})
		}), e.direction === "angle" && /* @__PURE__ */ q(Y, {
			label: "angle",
			children: /* @__PURE__ */ q($, {
				value: e.angle,
				label: "mask angle",
				placeholder: "180deg",
				onCommit: (n) => {
					let r = g_(n);
					r && r !== e.angle && t({
						...e,
						angle: r
					});
				},
				onStep: (n, r, i) => {
					let a = __(r || "180deg", n);
					a && t({
						...e,
						angle: a
					}, i);
				},
				onScrub: (r, i, a) => {
					if (r === 0) {
						n?.(eS, a), n?.("mask-composite", a);
						return;
					}
					let o = __(i || "180deg", r);
					o && t({
						...e,
						angle: o
					}, a);
				},
				dial: !0
			})
		})] }),
		e !== "none" && e.type === "radial" && /* @__PURE__ */ q(Y, {
			label: "position",
			children: /* @__PURE__ */ q(lm, {
				value: e.at,
				options: e_,
				label: "mask position",
				clearable: !1,
				iconFor: (e) => /* @__PURE__ */ q(J, { name: rS[e] }),
				onChange: (n) => n !== e.at && t({
					...e,
					at: n
				})
			})
		}),
		a("from", "0%"),
		a("to", "100%"),
		e !== "none" && e.type === "custom" && /* @__PURE__ */ q(Y, {
			label: "value",
			children: /* @__PURE__ */ q($, {
				value: e.text,
				label: "mask value",
				placeholder: "url(…)",
				onCommit: (n) => {
					let r = n.trim();
					(!r || typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports(eS, r)) && r !== e.text && t({
						type: "custom",
						text: r
					});
				}
			})
		})
	] });
}
var uS = {
	id: eS,
	label: "Mask image",
	properties: [eS],
	reads: ["mask-composite"],
	aliases: [
		"mask",
		"mask-linear",
		"mask-radial",
		"mask-t",
		"mask-r",
		"mask-b",
		"mask-l",
		"mask-x",
		"mask-y"
	],
	component: cS
}, dS = [
	"to top",
	"to top right",
	"to right",
	"to bottom right",
	"to bottom",
	"to bottom left",
	"to left",
	"to top left",
	"angle"
], fS = [
	"image",
	"linear-gradient",
	"radial-gradient",
	"custom",
	"none"
], pS = [
	"srgb",
	"hsl",
	"oklab",
	"oklch"
], mS = [
	"shorter",
	"longer",
	"increasing",
	"decreasing"
], hS = ["hsl", "oklch"], gS = [{
	color: "#000000",
	position: ""
}, {
	color: "#ffffff",
	position: ""
}], _S = {
	type: "image",
	url: ""
};
function vS(e) {
	let t = e.trim();
	return t ? t.toLowerCase() === "none" ? "none" : H(t, ",").map((e) => {
		let t = e.trim();
		return yS(t) ?? {
			type: "custom",
			text: t
		};
	}) : null;
}
function yS(e) {
	let t = /^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^"'()\s]*))\s*\)$/is.exec(e);
	if (t) return {
		type: "image",
		url: DS(t[1] ?? t[2] ?? t[3] ?? "")
	};
	let n = /^(linear|radial)-gradient\((.*)\)$/is.exec(e);
	if (!n) return null;
	let r = H(n[2], ",").map((e) => e.trim().replace(/\s+/g, " ")), i = bS(r[0] ?? "");
	if (i === null) return null;
	let a = i ? i.rest : r[0] ?? "", o = a.toLowerCase(), s = n[1]?.toLowerCase() === "linear", c = null;
	if (s) {
		let e = TS(o);
		if (e) c = {
			direction: e,
			angle: ""
		};
		else if (wS(o)) c = {
			direction: "angle",
			angle: a
		};
		else if (i && !o) c = {
			direction: "to bottom",
			angle: ""
		};
		else if (i) return null;
	} else if (/^at /.test(o)) {
		let e = ES(o.slice(3));
		if (!e) return null;
		c = { at: e };
	} else if (/\b(circle|ellipse|closest|farthest)|\sat\s/.test(o)) return null;
	else if (i && !o) c = { at: "center" };
	else if (i) return null;
	let l = (c ? r.slice(1) : r).map(SS);
	if (l.length < 2 || l.some((e) => !e)) return null;
	let u = l, d = {
		space: i?.space ?? "",
		hue: i?.hue ?? ""
	};
	return s ? {
		type: "linear-gradient",
		...c && "direction" in c ? c : {
			direction: "to bottom",
			angle: ""
		},
		stops: u,
		...d
	} : {
		type: "radial-gradient",
		at: c && "at" in c ? c.at : "center",
		stops: u,
		...d
	};
}
function bS(e) {
	let t = e.trim().split(" ").filter(Boolean), n = t.map((e) => e.toLowerCase()), r = n.indexOf("in");
	if (r < 0) return;
	let i = n[r + 1] ?? "", a = r + 2, o = "";
	return n[r + 3] === "hue" && (o = n[r + 2] ?? "", a = r + 4), !pS.includes(i) || o && (!mS.includes(o) || !hS.includes(i)) ? null : {
		space: i,
		hue: o,
		rest: [...t.slice(0, r), ...t.slice(a)].join(" ")
	};
}
function xS({ space: e, hue: t }) {
	return e ? ` in ${e}${t && hS.includes(e) ? ` ${t} hue` : ""}` : "";
}
function SS(e) {
	let t = H(e.trim(), " ").filter(Boolean);
	if (t.length < 1 || t.length > 2) return null;
	let [n, r = ""] = t;
	return CS(n) || r && !CS(r) && !/^var\(/i.test(r) ? null : {
		color: n,
		position: r
	};
}
function CS(e) {
	return /^-?\d*\.?\d+([a-z%]+)?$/i.test(e) || /^(calc|min|max|clamp)\(/i.test(e);
}
function wS(e) {
	return /^-?\d*\.?\d+(deg|turn|rad|grad)$/i.test(e) || /^(var|calc)\(/i.test(e);
}
function TS(e) {
	let t = e.split(" ");
	if (t[0] !== "to" || t.length < 2 || t.length > 3) return null;
	let n = t.slice(1), r = n.find((e) => e === "top" || e === "bottom"), i = n.find((e) => e === "left" || e === "right");
	if (+!!r + +!!i !== n.length) return null;
	let a = [
		"to",
		r,
		i
	].filter(Boolean).join(" ");
	return dS.includes(a) ? a : null;
}
function ES(e) {
	let t = e.split(" ").filter((e) => e !== "center");
	if (!t.length || e === "50% 50%") return "center";
	let n = t.find((e) => e === "top" || e === "bottom"), r = t.find((e) => e === "left" || e === "right");
	if (+!!n + +!!r !== t.length) return null;
	let i = [n, r].filter(Boolean).join(" ");
	return e_.includes(i) ? i : null;
}
function DS(e) {
	return e.replace(/\\(.)/g, "$1");
}
function OS(e) {
	return `url("${e.replace(/["\\]/g, "\\$&")}")`;
}
var kS = (e) => e.position ? `${e.color} ${e.position}` : e.color;
function AS(e) {
	if (e.type === "custom") return e.text.trim();
	if (e.type === "image") return OS(e.url);
	let t = e.stops.map(kS).join(", "), n = xS(e);
	if (e.type === "radial-gradient") {
		let r = `${e.at === "center" ? "" : `at ${e.at}`}${n}`.trim();
		return `radial-gradient(${r ? `${r}, ` : ""}${t})`;
	}
	return `linear-gradient(${e.direction === "angle" ? e.angle.trim() || "180deg" : e.direction}${n}, ${t})`;
}
function jS(e) {
	return e === "none" ? "none" : e.map(AS).filter(Boolean).join(", ");
}
function MS(e, t) {
	if (t === "none") return "none";
	let n = e !== "none" && (e.type === "linear-gradient" || e.type === "radial-gradient") ? e : null, r = n?.stops ?? gS, i = {
		space: n?.space ?? "",
		hue: n?.hue ?? ""
	};
	return t === "linear-gradient" ? {
		type: "linear-gradient",
		direction: "to bottom",
		angle: "",
		stops: r,
		...i
	} : t === "radial-gradient" ? {
		type: "radial-gradient",
		at: "center",
		stops: r,
		...i
	} : t === "image" ? {
		type: "image",
		url: e !== "none" && e.type === "image" ? e.url : ""
	} : {
		type: "custom",
		text: e === "none" ? "" : AS(e)
	};
}
function NS(e) {
	return (e.split(/[?#]/)[0] ?? "").split("/").filter(Boolean).pop() ?? e;
}
function PS(e) {
	let t = e[e.length - 1] ?? {
		color: "#000000",
		position: ""
	};
	return [...e, {
		color: t.color,
		position: ""
	}];
}
function FS(e, t, n) {
	let r = {
		...e[t],
		position: n
	}, i = e.map((e, n) => n === t ? r : e), a = IS(n);
	if (a === null) return i;
	let o = LS(i).map((e, t) => IS(i[t]?.position || e)), s = i.filter((e, n) => n !== t), c = o.filter((e, n) => n !== t).findIndex((e) => e !== null && e > a);
	return s.splice(c < 0 ? s.length : c, 0, r), s;
}
function IS(e) {
	let t = /^(-?\d*\.?\d+)%$/.exec(e.trim());
	return t ? Number(t[1]) : null;
}
function LS(e) {
	let t = (e) => {
		let t = /^(-?\d*\.?\d+)%$/.exec(e.trim());
		return t ? Number(t[1]) : null;
	}, n = e.map((n, r) => n.position ? t(n.position) : r === 0 ? 0 : r === e.length - 1 ? 100 : void 0), r = e.map(() => ""), i = (e) => `${Math.round(e * 100) / 100}%`;
	for (let t = 0; t < e.length; t++) {
		if (e[t]?.position) continue;
		if (n[t] !== void 0) {
			r[t] = n[t] === null ? "" : i(n[t]);
			continue;
		}
		let a = t;
		for (; n[a] === void 0;) a++;
		let o = n[t - 1], s = n[a];
		for (let e = t; e < a; e++) r[e] = typeof o == "number" && typeof s == "number" ? i(o + (s - o) * (e - t + 1) / (a - t + 1)) : "";
		t = a - 1;
	}
	return r;
}
// src/editors/background/layers.ts
var RS = "background-image", zS = {
	size: {
		property: "background-size",
		initial: "auto"
	},
	position: {
		property: "background-position",
		initial: "0% 0%"
	},
	repeat: {
		property: "background-repeat",
		initial: "repeat"
	}
}, BS = Object.keys(zS), VS = BS.map((e) => zS[e].property), HS = (e) => ({
	image: e,
	size: "",
	position: "",
	repeat: ""
});
function US(e) {
	let t = e.trim().toLowerCase().replace(/\s+/g, " ");
	return t === "initial" || t === "initial initial";
}
function WS(e) {
	let t = e.trim().toLowerCase().split(/\s+/);
	return t.length !== 2 || !t.every((e) => /^(?:left|right|top|bottom|center)$/.test(e)) ? e.trim() : [t.find((e) => e === "top" || e === "bottom"), t.find((e) => e === "left" || e === "right")].filter(Boolean).join(" ") || "center";
}
function GS(e, t, n) {
	let r = t.trim() ? H(t, ",").map((e) => e.trim()) : [];
	return Array.from({ length: n }, (t, n) => {
		let i = r.length ? r[n % r.length] : "";
		return !i || US(i) ? "" : e === "position" ? WS(i) : i;
	});
}
function KS(e) {
	let t = Object.fromEntries(BS.map((t) => [t, e(zS[t].property)])), n = vS(e(RS));
	if (n === "none") return "none";
	if (!n) return [];
	let r = Object.fromEntries(BS.map((e) => [e, GS(e, t[e], n.length)]));
	return n.map((e, t) => ({
		image: e,
		size: r.size[t] ?? "",
		position: r.position[t] ?? "",
		repeat: r.repeat[t] ?? ""
	}));
}
function qS(e) {
	if (e === "none") return {
		[RS]: "none",
		...Object.fromEntries(VS.map((e) => [e, ""]))
	};
	let t = { [RS]: jS(e.map((e) => e.image)) };
	for (let n of BS) {
		let r = e.map((e) => e[n]), { property: i, initial: a } = zS[n], o = r.map((e) => e || a);
		t[i] = r.every((e) => !e) ? "" : o.every((e) => e === o[0]) ? o[0] : o.join(", ");
	}
	return t;
}
// src/editors/background/BackgroundOptions.tsx
var JS = {
	property: zS.size.property,
	label: "Background size",
	presets: Fo,
	placeholder: "50% auto",
	customLabel: "custom background-size",
	name: "size",
	icons: {
		"": "layout-empty",
		auto: "object-fit-none",
		cover: "object-fit-cover",
		contain: "object-fit-contain",
		custom: "bg-size-custom"
	}
}, YS = {
	property: zS.position.property,
	label: "Background position",
	presets: Po,
	placeholder: "25% 75%",
	customLabel: "custom background-position",
	name: "position",
	icons: {
		"": "layout-empty",
		"top left": "object-top-left",
		top: "object-top",
		"top right": "object-top-right",
		left: "object-left",
		center: "object-center",
		right: "object-right",
		"bottom left": "object-bottom-left",
		bottom: "object-bottom",
		"bottom right": "object-bottom-right",
		custom: "object-custom"
	}
}, XS = [
	"bg-auto",
	"bg-cover",
	"bg-contain",
	"bg-size",
	"bg-top-left",
	"bg-top",
	"bg-top-right",
	"bg-left",
	"bg-center",
	"bg-right",
	"bg-bottom-left",
	"bg-bottom",
	"bg-bottom-right",
	"bg-position",
	"bg-repeat",
	"bg-no-repeat",
	"bg-repeat-x",
	"bg-repeat-y",
	"bg-repeat-space",
	"bg-repeat-round"
];
function ZS({ element: e, values: t, mixed: n, entry: r, onOption: i }) {
	return /* @__PURE__ */ q(F, { children: BS.map((a) => {
		let { property: o } = zS[a], s = {
			element: e,
			values: t,
			mixed: n,
			declared: { [o]: r[a] },
			onChange: (e, t) => i(a, t)
		};
		return a === "repeat" ? /* @__PURE__ */ q(vm, {
			...s,
			property: o,
			config: {
				options: Io,
				name: a
			}
		}, a) : /* @__PURE__ */ q(kh, {
			...s,
			config: a === "size" ? JS : YS
		}, a);
	}) });
}
var QS = Q({
	property: "background-clip",
	label: "Background clip",
	options: Lo,
	name: "bg-clip",
	aliases: [
		"bg-clip-border",
		"bg-clip-padding",
		"bg-clip-content",
		"bg-clip-text"
	]
}), $S = "text-indent", eC = {
	"linear-gradient": "linear-gradient(to bottom, var(--plt-color-accent), transparent)",
	"radial-gradient": "radial-gradient(var(--plt-color-accent), transparent)"
};
function tC({ layer: e }) {
	if (e === "none") return /* @__PURE__ */ q(J, { name: "mask-none" });
	if (e.type === "custom") return /* @__PURE__ */ q(J, { name: "bg-custom" });
	if (e.type === "image" && !e.url) return /* @__PURE__ */ q(J, { name: "bg-image" });
	let t = e.type === "image" ? e.url ? OS(e.url) : "" : AS(e);
	return /* @__PURE__ */ q("span", {
		class: "bg-swatch",
		"aria-hidden": "true",
		children: t && /* @__PURE__ */ q("span", {
			class: "bg-fill",
			style: { backgroundImage: t }
		})
	});
}
var nC = (e) => e === "none" ? "none" : e.type;
function rC(e) {
	let t = e.trim(), n = /^url\(\s*(.*?)\s*\)$/is.exec(t)?.[1] ?? t;
	return /^(["']).*\1$/s.test(n) ? n.slice(1, -1) : n;
}
function iC(e) {
	let t = fm(e, RS), n = KS((t) => Z(e, t)), r = K(/* @__PURE__ */ new Set()), i = (t ? [] : n === "none" ? ["none"] : n).map((e, t) => r.current.has(t) && e !== "none" && e.image.type !== "custom" ? {
		...e,
		image: {
			type: "custom",
			text: AS(e.image)
		}
	} : e), a = i.filter((e) => e !== "none"), [o, s] = U(null), [, c] = Pf((e) => e + 1, 0), l = (t, r = {}) => {
		let i = qS(n), a = qS(t);
		for (let [t, n] of Object.entries(a)) n !== i[t] && e.onChange(t, n, { gesture: r });
	}, u = () => {
		let e = [...a, HS(_S)];
		l(e), s(e.length - 1);
	}, d = (e) => {
		r.current.clear(), l(a.filter((t, n) => n !== e)), s(null);
	}, f = (e, t, n) => {
		if (t === "none") return r.current.delete(e), l("none", n);
		t.type === "custom" ? r.current.add(e) : r.current.delete(e);
		let a = i[e], o = a && a !== "none" ? {
			...a,
			image: t
		} : HS(t);
		l(i.map((t, n) => n === e ? o : t).filter((e) => e !== "none"), n), c(0);
	}, p = (e, t, n) => {
		l(a.map((r, i) => i === e ? {
			...r,
			[t]: n
		} : r));
	}, m = o === null ? void 0 : i[o];
	return /* @__PURE__ */ q(Jg, {
		label: "bg-image",
		items: i.map((e) => {
			let t = e === "none" ? "none" : e.image;
			return {
				name: nC(t),
				hint: t !== "none" && t.type === "image" && t.url ? NS(t.url) : void 0,
				swatch: /* @__PURE__ */ q(tC, { layer: t }),
				tooltip: t !== "none" && (t.type === "image" || t.type === "custom") && AS(t) !== OS("") ? AS(t) : void 0
			};
		}),
		mixed: t,
		open: o,
		onOpen: s,
		onAdd: u,
		noAdd: n === "none",
		onRemove: d,
		noun: "background image",
		panelTitle: "Background Image",
		focusRequest: e.focusRequest,
		children: o !== null && m && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q(aC, {
			...e,
			layer: m === "none" ? "none" : m.image,
			onUpdate: (e, t) => f(o, e, t)
		}), m !== "none" && /* @__PURE__ */ q(ZS, {
			element: e.element,
			values: e.values,
			mixed: e.mixed,
			entry: m,
			onOption: (e, t) => p(o, e, t)
		})] })
	});
}
function aC({ layer: e, onUpdate: t, onRevert: n, element: r }) {
	let i = nC(e), a = e !== "none" && (e.type === "linear-gradient" || e.type === "radial-gradient") ? e : null, o = (e, n) => a && t({
		...a,
		stops: e
	}, n), s = a ? LS(a.stops) : [];
	return /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q(Y, {
			label: "type",
			children: /* @__PURE__ */ q(lm, {
				value: i,
				options: fS,
				label: "background image type",
				clearable: !1,
				iconFor: (e) => {
					let t = eC[e];
					return t ? /* @__PURE__ */ q("span", {
						class: "bg-swatch",
						"aria-hidden": "true",
						children: /* @__PURE__ */ q("span", {
							class: "bg-fill",
							style: { backgroundImage: t }
						})
					}) : /* @__PURE__ */ q(J, { name: e === "image" ? "bg-image" : e === "custom" ? "bg-custom" : "mask-none" });
				},
				onChange: (n) => n !== i && t(MS(e, n))
			})
		}),
		e !== "none" && e.type === "image" && /* @__PURE__ */ q(Y, {
			label: "url",
			children: /* @__PURE__ */ q($, {
				value: e.url,
				label: "background image url",
				placeholder: "/images/hero.jpg",
				images: !0,
				onCommit: (n) => {
					let r = rC(n);
					r !== e.url && t({
						type: "image",
						url: r
					});
				}
			})
		}),
		e !== "none" && e.type === "linear-gradient" && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q(Y, {
			label: "direction",
			children: /* @__PURE__ */ q(lm, {
				value: e.direction,
				options: dS,
				label: "gradient direction",
				clearable: !1,
				iconFor: (e) => /* @__PURE__ */ q(J, { name: nS[e] }),
				onChange: (n) => n !== e.direction && t({
					...e,
					direction: n,
					angle: n === "angle" ? e.angle || "180deg" : ""
				})
			})
		}), e.direction === "angle" && /* @__PURE__ */ q(Y, {
			label: "angle",
			children: /* @__PURE__ */ q($, {
				value: e.angle,
				label: "gradient angle",
				placeholder: "180deg",
				onCommit: (n) => {
					let r = g_(n);
					r && r !== e.angle && t({
						...e,
						angle: r
					});
				},
				onStep: (n, r, i) => {
					let a = __(r || "180deg", n);
					a && t({
						...e,
						angle: a
					}, i);
				},
				onScrub: (r, i, a) => {
					if (r === 0) return void n?.("background-image", a);
					let o = __(i || "180deg", r);
					o && t({
						...e,
						angle: o
					}, a);
				},
				dial: !0
			})
		})] }),
		e !== "none" && e.type === "radial-gradient" && /* @__PURE__ */ q(Y, {
			label: "at",
			children: /* @__PURE__ */ q(lm, {
				value: e.at,
				options: e_,
				label: "gradient position",
				clearable: !1,
				iconFor: (e) => /* @__PURE__ */ q(J, { name: rS[e] }),
				onChange: (n) => n !== e.at && t({
					...e,
					at: n
				})
			})
		}),
		a && /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q(Y, {
				label: "interpolation",
				children: /* @__PURE__ */ q(lm, {
					value: a.space,
					options: pS,
					label: "gradient interpolation",
					onChange: (e) => {
						let n = e;
						n !== a.space && t({
							...a,
							space: n,
							hue: hS.includes(n) ? a.hue : ""
						});
					}
				})
			}),
			hS.includes(a.space) && /* @__PURE__ */ q(Y, {
				label: "hue",
				children: /* @__PURE__ */ q(lm, {
					value: a.hue,
					options: mS,
					label: "gradient hue interpolation",
					onChange: (e) => e !== a.hue && t({
						...a,
						hue: e
					})
				})
			}),
			a.stops.map((e, t) => /* @__PURE__ */ q(oC, {
				element: r,
				stop: e,
				index: t,
				placeholder: s[t] || "auto",
				removable: a.stops.length > 2,
				onChange: (e, n) => o(a.stops.map((n, r) => r === t ? e : n), n),
				onPlace: (e) => {
					let n = FS(a.stops, t, e);
					JSON.stringify(n) !== JSON.stringify(a.stops) && o(n);
				},
				onRemove: () => o(a.stops.filter((e, n) => n !== t)),
				onRevert: (e) => n?.("background-image", e)
			}, t)),
			/* @__PURE__ */ q(Y, {
				label: "",
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "stop-add",
					"aria-label": "Add a color stop",
					onClick: () => o(PS(a.stops)),
					children: /* @__PURE__ */ q(J, { name: "plus" })
				})
			})
		] }),
		e !== "none" && e.type === "custom" && /* @__PURE__ */ q(Y, {
			label: "value",
			children: /* @__PURE__ */ q($, {
				value: e.text === OS("") ? "" : e.text,
				label: "background image value",
				placeholder: "url(…)",
				onCommit: (n) => {
					let r = n.trim();
					!r && e.text === OS("") || r && typeof CSS < "u" && typeof CSS.supports == "function" && !CSS.supports("background-image", r) || r === e.text || t({
						type: "custom",
						text: r
					});
				}
			})
		})
	] });
}
function oC({ element: e, stop: t, index: n, placeholder: r, removable: i, onChange: a, onPlace: o, onRemove: s, onRevert: c }) {
	let l = Tg(e, t.color, ""), u = K(!1);
	return /* @__PURE__ */ q(Y, {
		label: n === 0 ? "stops" : "",
		class: "stop-row",
		children: [/* @__PURE__ */ q($, {
			value: t.position,
			label: `stop ${n + 1} position`,
			placeholder: r,
			onCommit: (e) => {
				let t = h_(e), n = t ? rd($S, t) : "";
				u.current = !1, n !== null && o(n);
			},
			onBlur: () => {
				u.current && (u.current = !1, o(t.position));
			},
			onStep: (e, n, i) => {
				let o = Ih($S, h_(n || (r === "auto" ? "0%" : r)), e, "0%");
				o && (u.current = !0, a({
					...t,
					position: o
				}, i));
			}
		}), /* @__PURE__ */ q($x, {
			color: t.color,
			shown: l,
			computed: l,
			label: `stop ${n + 1} color`,
			property: "color",
			onPick: (e, n) => a({
				...t,
				color: e
			}, n),
			onRevert: c,
			onRemove: s,
			noRemove: !i,
			removeLabel: `Remove color stop ${n + 1}`
		})]
	});
}
var sC = {
	id: RS,
	label: "Background image",
	properties: [RS, ...VS],
	aliases: [
		"bg-image",
		"bg-linear",
		"bg-radial",
		"bg-conic",
		"bg-gradient",
		"bg-none",
		...XS
	],
	component: iC
}, cC = Hh({
	property: "grid-column",
	name: "col-span",
	label: "Column span",
	aliases: ["col-span", "col-span-full"]
}), lC = Hh({
	property: "grid-column-start",
	name: "col-start",
	label: "Column start",
	aliases: ["col-start"]
}), uC = Hh({
	property: "grid-column-end",
	name: "col-end",
	label: "Column end",
	aliases: ["col-end"]
}), dC = Hh({
	property: "grid-row",
	name: "row-span",
	label: "Row span",
	aliases: ["row-span", "row-span-full"]
}), fC = Hh({
	property: "grid-row-start",
	name: "row-start",
	label: "Row start",
	aliases: ["row-start"]
}), pC = Hh({
	property: "grid-row-end",
	name: "row-end",
	label: "Row end",
	aliases: ["row-end"]
}), mC = Hh({
	property: "height",
	label: "Height",
	aliases: ["h"],
	scrub: !0
}), hC = Hh({
	property: "min-height",
	label: "Min height",
	aliases: ["min-h"],
	family: "height",
	scrub: !0
}), gC = Hh({
	property: "max-height",
	label: "Max height",
	aliases: ["max-h"],
	family: "height",
	scrub: !0
}), _C = [
	"top",
	"right",
	"bottom",
	"left"
];
function vC(e) {
	let { shorthand: t, aliases: n } = e, r = {
		top: [`${t}-block-start`],
		right: [`${t}-inline-end`, n.end],
		bottom: [`${t}-block-end`],
		left: [`${t}-inline-start`, n.start]
	}, i = _C.map((i) => ({
		key: i,
		property: e.sideProperty?.(i) ?? `${t}-${i}`,
		label: `${e.title} ${i}`,
		rowLabel: e.rowLabels ? e.sideProperty?.(i) ?? `${t}-${i}` : void 0,
		icon: `${e.icons}-${i}`,
		area: e.box ? {
			box: e.box,
			side: i
		} : void 0,
		aliases: [n[i], ...r[i]]
	}));
	return ux({
		id: e.id,
		label: e.label,
		title: e.title,
		shorthand: t,
		icon: `${e.icons}-all`,
		allAliases: [n.all],
		parts: i,
		pairs: [{
			aliases: [n.x, `${t}-inline`],
			parts: ["right", "left"]
		}, {
			aliases: [n.y, `${t}-block`],
			parts: ["top", "bottom"]
		}]
	});
}
// src/editors/margin/MarginEditor.tsx
var yC = vC({
	id: "margin",
	label: "Margin",
	title: "margin",
	shorthand: "margin",
	box: "margin",
	icons: "margin",
	rowLabels: !0,
	aliases: {
		all: "m",
		top: "mt",
		right: "mr",
		bottom: "mb",
		left: "ml",
		x: "mx",
		y: "my",
		start: "ms",
		end: "me"
	}
}), bC = Hh({
	property: "order",
	label: "Order",
	aliases: ["order"]
}), xC = vC({
	id: "padding",
	label: "Padding",
	title: "padding",
	shorthand: "padding",
	icons: "padding",
	rowLabels: !0,
	box: "padding",
	aliases: {
		all: "p",
		top: "pt",
		right: "pr",
		bottom: "pb",
		left: "pl",
		x: "px",
		y: "py",
		start: "ps",
		end: "pe"
	}
}), SC = vC({
	id: "inset",
	label: "Inset",
	title: "inset",
	shorthand: "inset",
	sideProperty: (e) => e,
	icons: "inset",
	rowLabels: !0,
	aliases: {
		all: "inset",
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		x: "inset-x",
		y: "inset-y",
		start: "start",
		end: "end"
	}
}), CC = Wx({
	property: "position",
	label: "Position",
	options: Eo,
	rows: [SC],
	aliases: [
		"static",
		"relative",
		"absolute",
		"fixed",
		"sticky"
	]
}), wC = Q({
	property: "isolation",
	label: "Isolation",
	options: Ro,
	aliases: ["isolate", "isolation-auto"]
}), TC = Q({
	property: "object-fit",
	label: "Object fit",
	options: No,
	icons: {
		"": "layout-empty",
		fill: "object-fit-fill",
		contain: "object-fit-contain",
		cover: "object-fit-cover",
		"scale-down": "object-fit-scale-down",
		none: "object-fit-none"
	},
	aliases: [
		"object-contain",
		"object-cover",
		"object-fill",
		"object-none",
		"object-scale-down"
	]
}), EC = Ah({
	property: "object-position",
	label: "Object position",
	presets: Po,
	placeholder: "25% 75%",
	customLabel: "custom object-position",
	icons: {
		"": "layout-empty",
		"top left": "object-top-left",
		top: "object-top",
		"top right": "object-top-right",
		left: "object-left",
		center: "object-center",
		right: "object-right",
		"bottom left": "object-bottom-left",
		bottom: "object-bottom",
		"bottom right": "object-bottom-right",
		custom: "object-custom"
	},
	aliases: [
		"object-top-left",
		"object-top",
		"object-top-right",
		"object-left",
		"object-center",
		"object-right",
		"object-bottom-left",
		"object-bottom",
		"object-bottom-right"
	]
}), DC = Hh({
	property: "opacity",
	label: "Opacity",
	scrub: !0
}), OC = Q({
	property: "overflow",
	label: "Overflow",
	options: Mo,
	aliases: [
		"overflow-auto",
		"overflow-hidden",
		"overflow-clip",
		"overflow-visible",
		"overflow-scroll"
	]
}), kC = Hh({
	property: "font-family",
	label: "Font family",
	aliases: [
		"font-sans",
		"font-serif",
		"font-mono"
	]
}), AC = Hh({
	property: "font-size",
	label: "Font size",
	aliases: [
		"text-xs",
		"text-sm",
		"text-base",
		"text-lg",
		"text-xl",
		"text-2xl",
		"text-3xl",
		"text-4xl",
		"text-5xl",
		"text-6xl",
		"text-7xl",
		"text-8xl",
		"text-9xl"
	],
	scrub: !0
}), jC = Q({
	property: "font-style",
	label: "Font style",
	options: Do,
	aliases: ["italic", "not-italic"]
}), MC = Ah({
	property: "font-weight",
	label: "Font weight",
	presets: Oo,
	customLabel: "custom font-weight",
	hints: {
		100: "thin",
		200: "extralight",
		300: "light",
		400: "normal",
		500: "medium",
		600: "semibold",
		700: "bold",
		800: "extrabold",
		900: "black"
	},
	aliases: [
		"font-thin",
		"font-extralight",
		"font-light",
		"font-normal",
		"font-medium",
		"font-semibold",
		"font-bold",
		"font-extrabold",
		"font-black"
	]
}), NC = Hh({
	property: "line-height",
	label: "Line height",
	aliases: ["leading"],
	scrub: !0
}), PC = Q({
	property: "text-align",
	label: "Text align",
	options: ko,
	icons: {
		"": "layout-empty",
		left: "text-align-left",
		center: "text-align-center",
		right: "text-align-right",
		justify: "text-align-justify"
	},
	aliases: [
		"text-left",
		"text-center",
		"text-right",
		"text-justify",
		"text-start",
		"text-end"
	]
}), FC = Hh({
	property: "letter-spacing",
	label: "Letter spacing",
	aliases: ["tracking"],
	scrub: !0
}), IC = Q({
	property: "font-variant-numeric",
	name: "font-numeric",
	label: "Font variant numeric",
	options: Wo,
	aliases: [
		"font-numeric",
		"normal-nums",
		"tabular-nums",
		"proportional-nums",
		"lining-nums",
		"oldstyle-nums",
		"slashed-zero",
		"ordinal",
		"diagonal-fractions",
		"stacked-fractions"
	]
}), LC = Hh({
	property: "text-indent",
	label: "Text indent",
	aliases: ["indent"],
	scrub: !0
}), RC = Q({
	property: "text-wrap",
	label: "Text wrap",
	options: Qo,
	aliases: [
		"text-nowrap",
		"text-balance",
		"text-pretty"
	]
}), zC = Q({
	property: "white-space",
	label: "White space",
	options: $o,
	aliases: ["whitespace"]
}), BC = Q({
	property: "text-overflow",
	label: "Text overflow",
	options: Go,
	aliases: [
		"text-ellipsis",
		"text-clip",
		"truncate"
	]
}), VC = Q({
	property: "text-transform",
	label: "Text transform",
	options: Jo,
	icons: {
		"": "layout-empty",
		uppercase: "text-transform-uppercase",
		lowercase: "text-transform-lowercase",
		capitalize: "text-transform-capitalize",
		none: "text-transform-none"
	},
	aliases: [
		"uppercase",
		"lowercase",
		"capitalize",
		"normal-case"
	]
}), HC = Ah({
	property: "vertical-align",
	label: "Vertical align",
	presets: qo,
	placeholder: "-2px",
	customLabel: "custom vertical-align",
	aliases: [
		"align-baseline",
		"align-top",
		"align-middle",
		"align-bottom",
		"align-text-top",
		"align-text-bottom",
		"align-sub",
		"align-super"
	]
}), UC = Q({
	property: "visibility",
	label: "Visibility",
	options: jo,
	aliases: [
		"visible",
		"invisible",
		"collapse"
	]
}), WC = Hh({
	property: "content",
	label: "Content",
	aliases: ["content"]
});
// src/editors/image/ImageEditors.tsx
function GC({ name: e, declared: t, mixed: n, onChange: r, focusRequest: i, onReturnToSearch: a, onTabOut: o }) {
	let s = Ni(e), c = K(null), l = t?.[s] ?? "", u = e === "alt" && l === "\"\"";
	return G(() => {
		i && (c.current?.focus(), c.current?.select());
	}, [i]), /* @__PURE__ */ q(Y, {
		label: e,
		children: /* @__PURE__ */ q($, {
			value: u ? "" : l,
			label: e === "src" ? "image source" : "image alt text",
			inputRef: c,
			placeholder: fm({ mixed: n }, s) ? hm : u ? "decorative" : void 0,
			images: e === "src",
			icon: e === "src" ? /* @__PURE__ */ q(tC, { layer: {
				type: "image",
				url: l
			} }) : void 0,
			onCommit: (t) => {
				let n = e === "src" ? qC(t) : KC(t);
				n && n !== l && r(s, n);
			},
			onSubmit: a,
			onTab: (e) => o ? o(e) : a?.()
		})
	});
}
function KC(e) {
	let t = e.replace(/\s+/g, " ").trim();
	return !t || /^(["'])\1$/.test(t) ? "\"\"" : t;
}
function qC(e) {
	let t = e.trim();
	return (/^url\(\s*(.*?)\s*\)$/is.exec(t)?.[1] ?? t).replace(/^(['"])(.*)\1$/s, "$2");
}
var JC = {
	id: "image-src",
	label: "Image source",
	properties: [Ni("src")],
	aliases: ["src"],
	appliesTo: Li,
	component: (e) => /* @__PURE__ */ q(GC, {
		...e,
		name: "src"
	})
}, YC = {
	id: "image-alt",
	label: "Alt text",
	properties: [Ni("alt")],
	aliases: ["alt"],
	appliesTo: Li,
	component: (e) => /* @__PURE__ */ q(GC, {
		...e,
		name: "alt"
	})
}, XC = Q({
	property: "mask-composite",
	name: "composite",
	label: "Mask composite",
	options: Ao,
	aliases: [
		"composite",
		"mask-add",
		"mask-subtract",
		"mask-intersect",
		"mask-exclude"
	]
}), ZC = Hh({
	property: "z-index",
	label: "Z-index",
	aliases: ["z"]
}), QC = Hh({
	property: "width",
	label: "Width",
	aliases: ["w"],
	scrub: !0
}), $C = Hh({
	property: "min-width",
	label: "Min width",
	aliases: ["min-w"],
	family: "width",
	scrub: !0
}), ew = Hh({
	property: "max-width",
	label: "Max width",
	aliases: ["max-w"],
	family: "width",
	scrub: !0
}), tw = ["width", "height"];
function nw(e) {
	let { focusRequest: t, onReturnToSearch: n, onTabOut: r } = e, [i, a] = U(null), [o, s] = U(!1), [c, l] = U(null);
	G(() => {
		if (!t) return;
		let e = !t.edge;
		s(e), l(null), a({
			row: +(t.edge === "last"),
			request: { ...t }
		});
	}, [t]);
	let u = (e, t) => {
		let i = e + t;
		i >= 0 && i < tw.length ? a({
			row: i,
			request: {
				query: "",
				edge: t > 0 ? "first" : "last"
			}
		}) : r ? r(t) : n?.();
	};
	return /* @__PURE__ */ q("div", {
		class: "size-editor",
		children: tw.map((t, n) => /* @__PURE__ */ q(Vh, {
			...e,
			property: t,
			options: { scrub: !0 },
			focusRequest: i?.row === n ? i.request : void 0,
			onTabOut: (e) => u(n, e),
			link: o ? n === 0 ? {
				also: ["height"],
				onDraft: (e) => {
					l(e), e || s(!1);
				}
			} : { mirror: c ?? void 0 } : void 0
		}, t))
	});
}
// src/editors/registry.ts
var rw = [
	JC,
	YC,
	WC,
	xC,
	yC,
	QC,
	$C,
	ew,
	mC,
	hC,
	gC,
	{
		id: "size",
		label: "Size",
		properties: [],
		embeds: [QC, mC],
		aliases: ["size"],
		component: nw
	},
	Zb,
	Tm,
	qx,
	Jx,
	Dx,
	kx,
	mx,
	hx,
	gx,
	Ax,
	jx,
	bm,
	ym,
	xm,
	Sm,
	cC,
	lC,
	uC,
	dC,
	fC,
	pC,
	bC,
	Yx,
	Xx,
	Zx,
	TC,
	EC,
	OC,
	Wg,
	wC,
	CC,
	SC,
	ZC,
	Mg,
	sC,
	QS,
	sx,
	px,
	DC,
	Cm,
	wm,
	Xb,
	J_,
	Y_,
	Hv,
	Gv,
	qv,
	Jv,
	Uv,
	Kv,
	vb,
	mb,
	hb,
	gb,
	UC,
	uS,
	XC,
	kC,
	AC,
	jC,
	MC,
	NC,
	FC,
	PC,
	jg,
	IC,
	LC,
	RC,
	zC,
	BC,
	qh,
	Bg,
	zg,
	Rg,
	Vg,
	Ng,
	Pg,
	Fg,
	Ig,
	Lg,
	VC,
	HC,
	Hg,
	Ug,
	jh,
	Mh,
	Nh,
	Ph,
	Fh,
	Gg,
	Kg,
	qg
], iw = 4;
function aw(e, t = rw) {
	let n = av(e);
	if (!n) return [];
	let r = ow(n, t), i = r[0];
	if (!i) return [];
	let a = (i.score >= 1.75 || i.score === .5 ? r.filter((e) => e.score === i.score && (i.score >= 1.75 || i.score === .5 && Math.floor(e.penalty) === Math.floor(i.penalty))).map((e) => e.editor) : [i.editor]).sort((e, n) => t.indexOf(e) - t.indexOf(n)), o = [];
	for (let e of a) for (let n of [e, ...t.filter((t) => t.family === e.id)]) o.includes(n) || o.push(n);
	return i.score >= 1.75 ? o : o.slice(0, iw);
}
function ow(e, t) {
	let n = (t) => {
		if (t.aliases?.some((t) => av(t) === e)) return 4;
		let n = [t.label, ...t.properties].map(av);
		return n.some((t) => t === e) ? 3 : n.some((t) => t.startsWith(e)) ? 2 : t.aliases?.some((t) => cw(t, e)) ? 1.75 : [
			t.label,
			...t.properties,
			...t.aliases ?? []
		].flatMap((e) => e.toLowerCase().split(/[\s-]+/).slice(1)).some((t) => t.startsWith(e)) ? 1.5 : +!!n.some((t) => t.includes(e));
	}, r = (t) => {
		let n = [t.label, ...t.properties].map((t) => {
			let n = lw(e, t);
			return n === null ? null : n + t.length * .01;
		}).filter((e) => e !== null);
		return n.length ? Math.min(...n) : null;
	};
	return t.map((e) => {
		let t = n(e);
		if (t > 0) return {
			editor: e,
			score: t,
			penalty: 0
		};
		let i = r(e);
		return {
			editor: e,
			score: i === null ? 0 : .5,
			penalty: i ?? 0
		};
	}).filter((e) => e.score > 0).sort((e, t) => t.score - e.score || e.penalty - t.penalty);
}
var sw = /[\s-]/;
function cw(e, t) {
	let n = e.toLowerCase().split(/[\s-]+/);
	if (n[0]?.startsWith(t)) return !0;
	let r = "";
	for (let e of n) {
		if (r += e, r === t) return !0;
		if (r.length >= t.length) return !1;
	}
	return !1;
}
function lw(e, t) {
	let n = t.toLowerCase(), r = null;
	for (let t = 0; t < n.length; t++) {
		if (!(t === 0 || sw.test(n[t - 1])) || n[t] !== e[0]) continue;
		let i = 1, a = 0;
		for (let r = t + 1; r < n.length && i < e.length; r++) {
			let t = n[r];
			sw.test(t) || (t === e[i] ? i++ : a++);
		}
		let o = a + +(t > 0);
		i === e.length && (r === null || o < r) && (r = o);
	}
	return r;
}
// src/editors/types.ts
function uw(e) {
	return [
		...e.properties,
		...e.reads ?? [],
		...(e.embeds ?? []).flatMap(uw)
	];
}
// src/edits/look.ts
var dw = null;
function fw() {
	return dw ??= [...new Set(rw.flatMap(uw))], dw;
}
function pw(e, t) {
	let n = fw();
	return e.probe([], () => t.map((e) => {
		if (!e?.isConnected) return null;
		let t = getComputedStyle(e);
		return Object.fromEntries(n.map((e) => [e, t.getPropertyValue(e).trim()]));
	}));
}
function mw(e, t) {
	return e.some((e, n) => {
		let r = t[n];
		return !e || !r ? !1 : Object.keys(e).some((t) => r[t] !== e[t]);
	});
}
function hw(e) {
	return typeof e == "object" && !!e && e.min === void 0 && e.max === void 0;
}
function gw(e) {
	return typeof e == "object" && e && !hw(e) ? e : null;
}
function _w(e, t) {
	return e === "all" || t === "all" || !e || !t ? (e ?? null) === (t ?? null) : e.min === t.min && e.max === t.max;
}
var vw = /^\s*(?:(from|to)-(\d{1,5})|(base|all-widths))\s+/i;
function yw(e, t) {
	let n = null, r = e;
	for (let e = vw.exec(r); e; e = vw.exec(r)) {
		let i = e[3]?.toLowerCase();
		if (i) n = i === "base" ? {} : "all";
		else {
			let r = n ?? t;
			n = Ew(r === "all" || !r ? {} : r, e[1]?.toLowerCase() === "from" ? "min" : "max", Number(e[2]));
		}
		r = r.slice(e[0].length);
	}
	return {
		range: n,
		rest: r
	};
}
var bw = /^\s*(from|to)(-(\d{0,5}))?$/i;
function xw(e) {
	let t = bw.exec(e);
	return t ? {
		end: t[1]?.toLowerCase() === "to" ? "to" : "from",
		digits: t[3] ?? null
	} : null;
}
function Sw(e) {
	let t = xw(e);
	return t && t.digits !== null ? t : null;
}
function Cw(e, t) {
	let n = xw(e);
	if (!n || n.digits === null) return null;
	let r = String(t);
	return r.startsWith(n.digits) && r !== n.digits ? r.slice(n.digits.length) : null;
}
function ww(e, t, n) {
	let r = gw(e), i = r && r.min === void 0 != (r.max === void 0) ? r.min ?? r.max : void 0;
	return i === void 0 ? n ? { max: t } : { min: t } : i === t ? r : {
		min: Math.min(i, t),
		max: Math.max(i, t)
	};
}
function Tw(e, t) {
	let n = gw(e);
	return !n || (n.min === void 0 || t >= n.min) && (n.max === void 0 || t <= n.max);
}
function Ew(e, t, n) {
	let r = {
		...e,
		[t]: n
	};
	return r.min !== void 0 && r.max !== void 0 && r.min > r.max ? {
		min: r.max,
		max: r.min
	} : r;
}
// src/edits/verify.ts
function Dw(e, t, n = window.innerWidth) {
	let r = e.changes({ job: t }), i = new Set(e.probe([], () => r.filter((e) => !e.states?.length && e.element.isConnected && Ow(e)))), a = (t) => !t.condition || ur(t.condition, t.element) && !e.forced(t.condition), o = r.filter((e) => e.element.isConnected && !e.states?.length && a(e) && Tw(e.widths ?? null, n) && !i.has(e)), s = (e) => yt(e.property) !== null, c = (e) => Ii(e.property), l = o.filter((e) => !s(e) && !c(e)), u = () => l.map((e) => Iw(e.element, e.property)), d = e.probe([], u), f = e.probe(r, u), p = o.map((t) => {
		let n = c(t);
		return n ? Bi(t.element, n) : s(t) ? Dt(e.pageText(t.element, yt(t.property) ?? 0)) : d[l.indexOf(t)];
	}), m = o.map((e) => c(e) === "alt" ? Dt(e.value) : c(e) ? e.value : s(e) ? Dt(e.value) : f[l.indexOf(e)]), h = (e, t) => {
		let n = c(e);
		return n === "src" ? Vi(p[t], m[t]) : n || s(e) ? p[t] === m[t] : jw(e.property, p[t], m[t]);
	}, g = {
		results: [],
		landed: [],
		differs: [],
		unchecked: []
	};
	for (let e of r) {
		let t = o.indexOf(e), n = e.removal ? "removed" : s(e) || c(e) === "alt" ? Dt(e.value) : e.value, r = {
			selector: e.target.selector,
			property: c(e) ?? e.property,
			expected: n
		};
		t < 0 ? (g.unchecked.push(e), g.results.push({
			...r,
			outcome: "unchecked"
		})) : h(e, t) ? (g.landed.push(e), g.results.push({
			...r,
			outcome: "landed"
		})) : (g.differs.push(e), g.results.push({
			...r,
			outcome: "differs",
			actual: p[t]
		}));
	}
	return g;
}
function Ow(e) {
	return e.widths ? kw(e.element, e.property, e.widths) : !Aw(e.element, e.property);
}
function kw(e, t, n) {
	let r = Hl(e, t), i = r?.rule && r.source !== "inline" ? Zl(r.rule) : void 0, a = i ? qa(i) : null;
	return a ? n.min !== void 0 && n.max === void 0 ? a.max === void 0 && a.min !== void 0 && a.min > n.min : n.max !== void 0 && n.min === void 0 && a.min === void 0 && a.max !== void 0 && a.max < n.max : !1;
}
function Aw(e, t) {
	let n = Hl(e, t);
	if (!n) return !0;
	let r = Wl(e, t);
	return r ? n.source === "inline" ? r.source === "inline" : n.rule === r.rule : !1;
}
function jw(e, t, n) {
	return t === n ? !0 : e === "box-shadow" || e === "text-shadow" ? Fw(t) === Fw(n) : Pw(t, n);
}
var Mw = {
	px: 2,
	share: .25
}, Nw = /-?(?:\d+\.?\d*|\.\d+)px/g;
function Pw(e, t) {
	if (e.replace(Nw, "#") !== t.replace(Nw, "#")) return !1;
	let n = e.match(Nw) ?? [], r = t.match(Nw) ?? [];
	return n.length > 0 && n.every((e, t) => {
		let n = Math.abs(Number.parseFloat(e) - Number.parseFloat(r[t]));
		return n <= Mw.px && n <= Math.abs(Number.parseFloat(r[t])) * Mw.share;
	});
}
function Fw(e) {
	let t = [], n = 0, r = 0;
	for (let i = 0; i <= e.length; i++) {
		let a = e[i];
		a === "(" ? n++ : a === ")" ? n-- : (a === "," && n === 0 || i === e.length) && (t.push(e.slice(r, i).trim()), r = i + 1);
	}
	let i = t.filter((e) => !e || e === "none" || /rgba\((?:[^,)]*,){3}\s*0\s*\)|rgba?\([^)]*\/\s*0%?\s*\)|\btransparent\b|#0000(?:00)?\b/i.test(e) ? !1 : (e.replace(/\b(inset|rgba?\([^)]*\)|hsla?\([^)]*\)|#[0-9a-f]+|[a-z]+\([^)]*\))/gi, "").match(/-?[\d.]+px/g) ?? []).some((e) => Number.parseFloat(e) !== 0));
	return i.length ? i.join(", ") : "none";
}
function Iw(e, t) {
	return getComputedStyle(e).getPropertyValue(t).trim();
}
var Lw = 15e3, Rw = 2e3, zw = 6e3;
function Bw(e, t, n, r = {}) {
	let { settleTime: i = Lw, interval: a = 500, quiet: o = Rw, unseen: s = zw } = r, c = /* @__PURE__ */ new Map(), l = Date.now(), u = !1, d = "", f = (e) => `${e.selector}|${e.property}`, p = !1, m = () => {
		p || (p = !0, x(), n([...c.values()]));
	}, h = () => {
		if (p) return;
		let n = Dw(e, t);
		for (let e of n.results) c.set(f(e), e);
		if ((n.landed.length || n.unchecked.length) && e.settle(t, (e) => n.differs.some((t) => Vw(t, e))), !n.differs.length) return m();
		let r = JSON.stringify([...c.values()]);
		r !== d && (d = r, l = Date.now()), Date.now() - l >= (u ? o : s) && m();
	}, g = () => {
		u = !0, l = Date.now(), h();
	}, _ = typeof MutationObserver < "u" ? new MutationObserver((e) => {
		e.some(ll) && g();
	}) : null;
	_?.observe(document.head, {
		childList: !0,
		subtree: !0,
		characterData: !0,
		attributes: !0
	});
	let v = (e) => {
		e.target instanceof HTMLLinkElement && g();
	};
	document.addEventListener("load", v, !0);
	let y = setInterval(h, a), b = setTimeout(m, i), x = () => {
		_?.disconnect(), document.removeEventListener("load", v, !0), clearInterval(y), clearTimeout(b);
	};
	return h(), () => {
		p = !0, x();
	};
}
function Vw(e, t) {
	return e.element === t.element && e.property === t.property && e.widths?.min === t.widths?.min && e.widths?.max === t.widths?.max && hs(e.states, t.states) && mr(e.condition, t.condition);
}
function Hw(e, t) {
	let { landed: n } = Dw(e, t);
	n.length && e.settle(t, (e) => !n.some((t) => Vw(t, e)));
}
// src/bridge/session.ts
var Uw = 1e4, Ww = 500, Gw = "pilot:jobs", Kw = "pilot:comments", qw = "pilot:held", Jw = 8e3, Yw = 800, Xw = "Stopped. Write again to pick it up.", Zw = "(The designer stopped this job before you reported it done: it may not be done.)", Qw = 6e3, $w = 400, eT = 5e3, tT = 12e4, nT = class {
	history;
	jobs = [];
	threads = _T();
	bridge;
	project;
	listeners = /* @__PURE__ */ new Set();
	watching = /* @__PURE__ */ new Map();
	jobElements = /* @__PURE__ */ new Map();
	held = new Set(mT());
	threadElements = /* @__PURE__ */ new Map();
	timers = /* @__PURE__ */ new Set();
	present = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.history = e, this.jobs = vT(), this.bridge = t.bridge ? new or(t.bridge, {
			onLaunch: t.onLaunch,
			onJob: (e) => this.update(e),
			onConnect: () => this.repost(),
			onAgentsArrived: t.onAgentsArrived,
			onCheck: (e, t) => void this.answerCheck(e, t),
			onQuit: t.onQuit
		}, void 0, t.project) : null, this.project = t.project, this.bridge?.subscribe(() => {
			this.release(), this.notify();
		});
		for (let e of [...this.jobs]) e.checked || e.status === "cancelled" ? this.dismiss(e.id) : dT(e) ? this.ask(e) : e.status === "done" && !e.error && this.verify(e);
	}
	start() {
		this.bridge?.start(), this.watchStuck();
	}
	destroy() {
		this.bridge?.stop();
		for (let e of this.watching.values()) e();
		for (let e of this.timers) clearTimeout(e);
		clearTimeout(this.stuckTimer), clearTimeout(this.quietTimer);
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	get state() {
		return this.bridge?.state ?? {
			connected: !1,
			agents: [],
			waiting: 0
		};
	}
	get canSendToAgent() {
		return this.state.connected && this.state.agents.length > 0;
	}
	get unsent() {
		return this.history.changes({ unsent: !0 }).length;
	}
	get heldCount() {
		return this.history.changes({ unsent: !0 }).filter((e) => this.held.has(e.element)).length;
	}
	discard() {
		let e = this.history.discard();
		return this.held.size && (this.held.clear(), this.saveHeld()), e;
	}
	send() {
		if (!this.canSendToAgent) return null;
		let e = this.history.changes({ unsent: !0 });
		for (let t of e) this.jobOn(t.element) && this.held.add(t.element);
		this.saveHeld(), this.closeTakenOver(e.map((e) => e.element));
		let t = this.sendChanges((e) => !this.held.has(e.element));
		return t || this.signIn(), t;
	}
	sendOn(e) {
		if (!this.canSendToAgent) return null;
		let t = uT(e), n = this.history.changes({ unsent: !0 }).filter(t);
		for (let e of n) this.jobOn(e.element) && this.held.add(e.element);
		return this.saveHeld(), this.closeTakenOver(n.map((e) => e.element)), this.sendChanges((e) => t(e) && !this.held.has(e.element));
	}
	closeTakenOver(e) {
		let t = new Set(e);
		if (t.size) for (let e of [...this.threads]) {
			let n = e.messages.at(-1);
			if (n?.from !== "agent" || n.early || this.openQuestion(e)) continue;
			let r = (n.allCopies ?? []).map((e) => an(e));
			[
				this.threadElement(e),
				...this.threadOthers(e),
				...r
			].some((e) => e && t.has(e)) && this.resolve(e.id);
		}
	}
	sendChanges(e) {
		let t = this.history.changes({ unsent: !0 }).filter(e);
		if (!t.length) return null;
		let n = gT(), r = df(this.history, {
			unsent: !0,
			id: n,
			only: e
		});
		return this.history.send(n, e), this.jobElements.set(n, [...new Set(t.map((e) => e.element))]), this.post(n, r);
	}
	release() {
		if (!this.canSendToAgent) return;
		for (let e of this.jobs) e.answerWaits && !this.heldByOther(e) && (this.patch(e.id, { answerWaits: void 0 }), this.sendAnswer(e, e.answer ?? ""));
		for (let e of this.threads) {
			if (!e.messages.some((e) => e.waiting)) continue;
			let t = this.threadElement(e);
			t && !this.anyBusy([t, ...this.threadOthers(e)]) && this.postComment(e.id, t);
		}
		if (!this.held.size) return;
		let e = [...this.held].filter((e) => !this.jobOn(e));
		if (e.length) {
			for (let t of e) this.held.delete(t);
			this.saveHeld(), this.sendChanges((t) => e.includes(t.element));
		}
	}
	unhold(e) {
		for (let t of this.elementsOf(e)) this.held.delete(t);
		this.saveHeld();
	}
	jobOn(e) {
		return this.jobs.find((t) => pT(t) && this.elementsOf(t).includes(e)) ?? null;
	}
	get busy() {
		let e = /* @__PURE__ */ new Map();
		for (let t of this.jobs) if (pT(t)) for (let n of this.elementsOf(t)) e.has(n) || e.set(n, t);
		return [...e].map(([e, t]) => ({
			element: e,
			job: t
		}));
	}
	get openJobs() {
		return this.jobs.filter(fT);
	}
	canCancel(e) {
		return e.status === "queued" || e.status === "working";
	}
	elementsOf(e) {
		let t = this.jobElements.get(e.id)?.filter((e) => e.isConnected);
		if (t?.length) return t;
		let { request: n, edits: r } = e.changeSet, i = (e.on ?? (n ? u(n) : r.map((e) => e.target))).map((e) => an(e)).filter((e) => !!e);
		return i.length && this.jobElements.set(e.id, i), i;
	}
	request(e, t, n = {}) {
		let r = n.others ?? [];
		if (!this.canSendToAgent || this.anyBusy([e, ...r])) return null;
		let i = n.id ?? gT();
		this.jobElements.set(i, [e, ...r]);
		let a = t === "break-and-fix" || t === "accessible", o = this.post(i, mf(e, t, {
			id: i,
			note: n.note,
			attachments: n.attachments,
			references: n.references,
			others: r
		}), a);
		a && this.precheck(i);
		let { page: s, request: c } = o.changeSet;
		return c && Pn(s.url, c.target.selector, s.viewport.width).then((e) => {
			e && this.jobs.some((e) => e.id === i) && this.patch(i, { baseline: e });
		}), o;
	}
	threadFor(e) {
		return this.threads.find((t) => this.threadElement(t) === e) ?? null;
	}
	anyBusy(e) {
		return e.some((e) => this.jobOn(e));
	}
	threadOthers(e) {
		return (e.others ?? []).map((e) => an(e)).filter((e) => !!e);
	}
	threadElement(e) {
		let t = this.threadElements.get(e.id);
		if (t?.isConnected) return t;
		let n = an(e.target);
		return n ? (this.threadElements.set(e.id, n), hT(e.target.selector) !== n && this.patchThread(e.id, { target: {
			...e.target,
			selector: tn(n),
			at: rn(n)
		} }), n) : null;
	}
	comment(e, t, n = [], r, i = [], a = [], o = !1, s, c, l) {
		let u = this.threadFor(e), d = u && this.canSendToAgent ? this.openQuestion(u) : null;
		if (u && d) {
			let e = t.trim();
			if (!e) return {
				thread: u,
				job: null,
				changeSet: d.changeSet,
				waiting: !1
			};
			let n = {
				from: "designer",
				text: e,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				jobId: d.id
			};
			this.patchThread(u.id, { messages: [...u.messages, n] }), this.answer(d, e);
			let r = this.jobs.find((e) => e.id === d.id);
			return {
				thread: this.threads.find((e) => e.id === u?.id),
				job: r,
				changeSet: r.changeSet,
				waiting: !1
			};
		}
		u || (u = {
			id: `thread_${gT().slice(4)}`,
			target: Gt(e),
			messages: []
		}, this.threads = [...this.threads, u], this.threadElements.set(u.id, e));
		let f = i.filter((t) => t !== e).map(Gt);
		u = {
			...u,
			others: f.length ? f : void 0
		}, this.patchThread(u.id, { others: u.others });
		let p = {
			from: "designer",
			text: t.trim(),
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		n.length && (p.attachments = n), r ? p.action = r : c && (p.skill = c), a.length && (p.references = a), l && !r && (p.condition = l), o && (p.takesEdits = !0), s?.set.length && !r && (p.props = s);
		let m = this.canSendToAgent && this.anyBusy([e, ...i]);
		m && (p.waiting = !0);
		let h = [...u.messages, p];
		this.patchThread(u.id, { messages: h });
		let { job: g, changeSet: _ } = m ? {
			job: null,
			changeSet: this.commentSet(e, h, i)
		} : this.postComment(u.id, e);
		return m && this.signIn(), {
			thread: this.threads.find((e) => e.id === u.id),
			job: g,
			changeSet: _,
			waiting: m
		};
	}
	commentSet(e, t, n, r, i) {
		let a = mf(e, "comment", {
			id: r,
			thread: t.map(({ from: e, text: t, at: n, attachments: r, action: i, skill: a, references: o, props: s, condition: c, stopped: l }) => ({
				from: e,
				text: l ? Zw : t,
				at: n,
				...r?.length ? { attachments: r.map(({ id: e, name: t }) => ({
					id: e,
					name: t
				})) } : {},
				...i ? { action: i } : {},
				...a ? { skill: a } : {},
				...o?.length ? { references: o } : {},
				...s ? { props: s } : {},
				...c ? { condition: c } : {}
			})),
			others: n
		});
		return i && a.request?.kind === "comment" && (a.request.session = i), a;
	}
	projectComponents() {
		return this.bridge && this.canSendToAgent ? this.bridge.components() : Promise.resolve([]);
	}
	projectSkills() {
		return this.bridge && this.canSendToAgent ? this.bridge.skills() : Promise.resolve([]);
	}
	projectTokens() {
		return this.bridge && this.canSendToAgent ? this.bridge.tokens() : Promise.resolve([]);
	}
	projectImages() {
		return this.bridge && this.canSendToAgent ? this.bridge.images() : Promise.resolve([]);
	}
	async uploadFiles(e, t) {
		if (!this.bridge) return null;
		let n = this.bridge, r = await Promise.all(e.map(async (e) => {
			let r = c(e.name, e.type);
			if (!r) return null;
			let [i, a] = await Promise.all([n.upload(e, r), r.startsWith("image/") ? t(e) : void 0]);
			return i ? {
				id: i,
				name: e.name,
				thumb: a
			} : null;
		}));
		return r.every((e) => e) ? r : null;
	}
	postComment(e, t) {
		let n = this.threads.find((t) => t.id === e), r = this.threadOthers(n), i = gT(), a = n.messages.filter((e) => e.from === "designer" && (e.waiting || !e.jobId)), o = a.find((e) => e.action)?.action;
		if ((o || a.some((e) => e.skill)) && a.some((e) => e.takesEdits) && this.canSendToAgent) {
			let i = uT([t, ...r]), o = this.history.changes({ unsent: !0 }).filter(i);
			for (let e of o) this.held.delete(e.element);
			if (this.saveHeld(), o.length && this.sendChanges(i)) {
				let i = a.at(-1), s = n.messages.map((e) => a.includes(e) ? {
					...e,
					takesEdits: void 0,
					waiting: !0,
					...e === i ? { edits: Ua(o) } : {}
				} : e);
				return this.patchThread(e, { messages: s }), {
					job: null,
					changeSet: this.commentSet(t, s, r)
				};
			}
		}
		let s, c, l = null;
		if (o) {
			let e = a.map((e) => e.text).filter(Boolean).join("\n\n"), n = a.flatMap((e) => e.attachments ?? []).map(({ id: e, name: t }) => ({
				id: e,
				name: t
			})), l = a.flatMap((e) => e.references ?? []);
			if (s = this.request(t, o, {
				id: i,
				note: e,
				attachments: n,
				references: l,
				others: r
			}), c = s?.changeSet ?? mf(t, o, {
				id: i,
				note: e,
				attachments: n,
				references: l,
				others: r
			}), !s) return {
				job: null,
				changeSet: c
			};
		} else {
			if (c = this.commentSet(t, n.messages, r, i, n.session), !this.canSendToAgent) return {
				job: null,
				changeSet: c
			};
			let e = [t, ...r], o = uT(e), u = a.some((e) => e.takesEdits) ? this.history.changes({ unsent: !0 }).filter(o) : [], d = u.length;
			if (d) {
				let e = df(this.history, {
					unsent: !0,
					id: i,
					only: o
				});
				c = {
					...c,
					edits: e.edits,
					...e.fileTokens ? { fileTokens: e.fileTokens } : {}
				}, this.history.send(i, o);
				for (let e of u) this.held.delete(e.element);
				this.saveHeld();
			}
			d && (l = Ua(u)), this.jobElements.set(i, e), s = this.post(i, c);
		}
		let u = n.messages.map((e) => e.from === "designer" && (e.waiting || !e.jobId) ? {
			...e,
			jobId: i,
			waiting: void 0,
			takesEdits: void 0,
			...l && e === a.at(-1) ? { edits: l } : {}
		} : e);
		this.patchThread(e, { messages: u });
		let d = s?.changeSet.request?.kind === "props" ? s.changeSet.request : null, f = d && CT(d.component, d.target.source?.file);
		if (s && d && f) {
			let t = this.threads.find((t) => t.id === e), n = {
				from: "agent",
				text: `${d.component}'s props, from the last list. Checking the code for changes…`,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				replyTo: s.id,
				propList: f,
				early: !0
			};
			this.patchThread(e, { messages: [...t.messages, n] });
		}
		return {
			job: s,
			changeSet: c
		};
	}
	get attention() {
		return this.threads.filter((e) => rT(e) && !!this.threadElement(e));
	}
	threadJob(e) {
		let t = [...e.messages].reverse().find((e) => e.from === "designer");
		return t?.jobId && this.jobs.find((e) => e.id === t.jobId) || null;
	}
	resolve(e) {
		let t = this.threads.find((t) => t.id === e), n = t && this.openQuestion(t);
		this.threads = this.threads.filter((t) => t.id !== e), this.threadElements.delete(e), this.saveThreads(), n && (this.patch(n.id, { unanswered: !0 }), this.verify(this.jobs.find((e) => e.id === n.id)));
	}
	reply(e) {
		let t = this.threads.find((t) => t.messages.some((t) => t.jobId === e.id));
		if (!t) return;
		e.session && e.session.id !== t.session?.id && this.patchThread(t.id, { session: e.session });
		let n = e.changeSet.request;
		n?.kind === "props" && e.props?.length && wT(n.component, n.target.source?.file, e.props);
		let r = {
			from: "agent",
			text: e.notes?.trim() || "Done.",
			at: (/* @__PURE__ */ new Date()).toISOString(),
			replyTo: e.id,
			...e.allow ? { allow: e.allow } : {}
		}, i = e.answer?.trim().toLowerCase() === d.all.label.toLowerCase() ? this.answerElements(e, e.answer) : [];
		i.length > 1 && (r.allCopies = i.map((e) => Gt(e))), e.props?.length && (r.propList = e.props);
		let a = t.messages.find((t) => t.replyTo === e.id && t.early);
		if (a) {
			let { early: e, ...n } = {
				...a,
				...r,
				propList: r.propList ?? a.propList
			};
			return this.patchThread(t.id, { messages: t.messages.map((e) => e === a ? n : e) });
		}
		t.messages.some((t) => t.replyTo === e.id) || (this.patchThread(t.id, { messages: [...t.messages, r] }), this.watchLook(t.id, e), this.watchAdded(t.id, e));
	}
	watchLook(e, t) {
		let n = t.look, r = t.changeSet.request;
		if (!n || !r) return;
		let i = u(r), a = Date.now() + Uw, o = () => {
			let r = pw(this.history, i.map((e) => an(e)));
			if (mw(n, r)) {
				let n = this.threads.find((t) => t.id === e);
				return n ? this.patchThread(e, { messages: n.messages.map((e) => e.from === "agent" && e.replyTo === t.id ? {
					...e,
					restyled: !0
				} : e) }) : void 0;
			}
			if (Date.now() >= a) return;
			let s = setTimeout(() => {
				this.timers.delete(s), o();
			}, Ww);
			this.timers.add(s);
		};
		o();
	}
	watchAdded(e, t) {
		let n = t.around;
		if (!n) return;
		let r = this.present.get(t.id), i = Date.now() + Uw, a = () => {
			let o = ya(n, r);
			if (o.length) {
				let n = this.threads.find((t) => t.id === e);
				if (!n) return;
				let r = o.map(Gt);
				return this.patchThread(e, { messages: n.messages.map((e) => e.from === "agent" && e.replyTo === t.id ? {
					...e,
					added: r
				} : e) });
			}
			if (Date.now() >= i) return;
			let s = setTimeout(() => {
				this.timers.delete(s), a();
			}, Ww);
			this.timers.add(s);
		};
		a();
	}
	patchThread(e, t) {
		this.threads = this.threads.map((n) => n.id === e ? {
			...n,
			...t
		} : n), this.saveThreads();
	}
	saveThreads() {
		try {
			sessionStorage.setItem(Kw, JSON.stringify(this.threads));
		} catch {}
		this.notify();
	}
	openTask(e, t) {
		for (let n of this.jobs) if (n.changeSet.request?.kind === t && fT(n) && this.elementsOf(n).includes(e)) return n;
		return null;
	}
	post(e, t, n = !1) {
		for (let e of this.jobs.filter((e) => e.error)) this.dismiss(e.id);
		let r = this.jobElements.get(e) ?? [];
		for (let e of this.jobs.filter(dT)) this.elementsOf(e).some((e) => r.includes(e)) && Hw(this.history, e.id);
		let i = {
			id: e,
			changeSet: t,
			status: "queued",
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			...n ? { precheck: !0 } : {}
		};
		if (t.request) {
			let n = u(t.request).map((e) => an(e));
			i.look = pw(this.history, n);
			let { around: r, present: a } = va(n);
			i.around = r, this.present.set(e, a);
		}
		return this.jobs = [...this.jobs, i], this.save(), n || this.bridge?.postJob({
			id: e,
			changeSet: t,
			status: "queued"
		}), this.signIn(), i;
	}
	get setup() {
		let { connected: e, agents: t } = this.state;
		return !e || !t.length || t.some((e) => !e.setup) ? null : t[0].setup ?? null;
	}
	signIn() {
		return !this.setup?.canSignIn || !this.bridge ? !1 : (this.bridge.signIn(), !0);
	}
	cancel(e) {
		let t = this.jobs.find((t) => t.id === e);
		if (t?.error) return this.dismiss(e);
		if (!t || t.status === "done" || t.status === "cancelled") return;
		this.bridge?.cancel(e), this.unhold(t), this.history.unsend(e), this.patch(e, { status: "cancelled" }), this.dismiss(e);
		let n = this.threads.find((t) => t.messages.some((t) => t.from === "designer" && t.jobId === e));
		if (n && !n.messages.some((t) => t.replyTo === e && !t.early)) {
			let t = n.messages.map((t) => t.replyTo === e && t.early ? {
				...t,
				early: void 0,
				replyTo: void 0,
				text: t.text.replace(/ Checking the code for changes…$/, "")
			} : t), r = {
				from: "agent",
				text: Xw,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				replyTo: e,
				stopped: !0
			};
			this.patchThread(n.id, { messages: [...t, r] });
		}
	}
	quit() {
		this.bridge?.quit();
	}
	dismiss(e) {
		this.jobs.find((t) => t.id === e) && (this.watching.get(e)?.(), this.watching.delete(e), this.history.unsend(e), this.jobElements.delete(e), this.jobs = this.jobs.filter((t) => t.id !== e), this.save(), this.release());
	}
	update(e) {
		let t = this.jobs.find((t) => t.id === e.id);
		if (!t || t.status === "cancelled" || t.answerWaits || (e.attempt ?? 1) < (t.attempt ?? 1) || t.status === "done" && e.status !== "done" && (e.attempt ?? 1) === (t.attempt ?? 1) && (!e.answer || t.answer)) return;
		let n = e.status === "done" && t.status !== "done";
		if (this.patch(e.id, {
			status: e.status,
			agent: e.agent,
			notes: e.notes,
			takenAt: e.takenAt,
			doneAt: e.doneAt,
			activeAt: e.activeAt,
			question: e.question ?? t.question,
			answer: e.answer ?? t.answer,
			...e.props ? { props: e.props } : {},
			session: e.session ?? t.session,
			error: e.error,
			...e.allow ? { allow: e.allow } : {}
		}), e.status === "cancelled" && (this.unhold(t), this.history.unsend(e.id)), !n) return;
		let r = this.jobs.find((t) => t.id === e.id);
		r.error ? (this.unhold(r), this.history.unsend(r.id)) : (e.conditions?.length && this.nameConditions(r.id, e.conditions), dT(r) ? this.ask(r) : this.verify(r));
	}
	nameConditions(e, t) {
		let n = [...new Set(this.history.changes({ job: e }).map((e) => e.element))];
		for (let r of t) {
			let t = r.selector && gr(lr(r.selector)) ? lr(r.selector) : void 0, i = {
				...r.label ? { label: r.label } : {},
				...t ? { selector: t } : {},
				...r.media ? { media: r.media } : {},
				...r.container ? { container: r.container } : {}
			};
			this.history.nameCondition(e, n[r.element - 1] ?? null, r.words, i);
		}
	}
	ask(e) {
		let t = e.question;
		if (!t) return;
		let { request: n, edits: r } = e.changeSet, i = n ? u(n) : r.map((e) => e.target), a = t.element ? i[t.element - 1] : void 0, o = a ? an(a) : null, s = this.threads.find((t) => t.messages.some((t) => t.jobId === e.id || t.asks === e.id)) ?? null;
		if (s?.messages.some((t) => t.asks === e.id)) return;
		if (!s) {
			let e = o && a ? {
				target: a,
				element: o
			} : this.askAnchor(i);
			if (!e) return;
			if ((a || i.length < 2 || e.taken) && (s = this.threadFor(e.element)), !s) {
				let t = a ? [] : i.filter((t) => t !== e.target);
				s = {
					id: `thread_${gT().slice(4)}`,
					target: e.target,
					...t.length ? { others: t } : {},
					messages: []
				}, this.threads = [...this.threads, s], this.threadElements.set(s.id, e.element);
			}
		}
		let c = {
			from: "agent",
			text: t.text,
			at: (/* @__PURE__ */ new Date()).toISOString(),
			asks: e.id,
			...t.choices?.length ? { choices: t.choices } : {}
		};
		this.patchThread(s.id, { messages: [...s.messages, c] });
	}
	askAnchor(e) {
		let t = e.flatMap((e) => {
			let t = an(e);
			return t ? [{
				target: e,
				element: t
			}] : [];
		}), n = t.find((e) => !this.threadFor(e.element));
		if (n) return n;
		let r = t.find((e) => {
			let t = this.threadFor(e.element);
			return t && !this.openQuestion(t);
		}) ?? t[0];
		return r ? {
			...r,
			taken: !0
		} : null;
	}
	openQuestion(e) {
		let t = [...e.messages].reverse().find((e) => e.asks), n = t && this.jobs.find((e) => e.id === t.asks);
		return n && dT(n) ? n : null;
	}
	answer(e, t) {
		let n = this.answerElements(e, t);
		if (n.length) {
			Hw(this.history, e.id);
			let t = this.history.changes({ job: e.id }).map((e) => e.element), r = [.../* @__PURE__ */ new Set([...n, ...t])].filter((e) => e.isConnected);
			this.jobElements.set(e.id, r), this.patch(e.id, { on: r.map((e) => Gt(e)) });
		}
		let r = this.heldByOther(e);
		this.patch(e.id, {
			status: "queued",
			answer: t,
			notes: void 0,
			...r ? { answerWaits: !0 } : {}
		}), r || this.sendAnswer(e, t);
	}
	answerElements(e, t) {
		let { request: n, edits: r } = e.changeSet, i = n ? u(n) : r.map((e) => e.target), a = e.question?.element, o = (a ? [i[a - 1]] : i).flatMap((e) => {
			let t = e && an(e);
			return t ? [{
				target: e,
				element: t
			}] : [];
		}), s = o.map((e) => e.element);
		if (t.trim().toLowerCase() !== d.all.label.toLowerCase()) return s;
		let c = o.flatMap((e) => e.target.lookAlikes ? Ea(e.element).elements : []);
		return [.../* @__PURE__ */ new Set([...s, ...c])];
	}
	heldByOther(e) {
		let t = this.elementsOf(e);
		return this.jobs.some((n) => n.id !== e.id && pT(n) && this.elementsOf(n).some((e) => t.includes(e)));
	}
	sendAnswer(e, t) {
		this.bridge?.answer(e.id, t).then((n) => {
			if (!n) {
				let { changeSet: n, agent: r, attempt: i, question: a, session: o } = e;
				this.bridge?.postJob({
					id: e.id,
					changeSet: n,
					status: "queued",
					agent: r,
					attempt: i,
					question: a,
					answer: t,
					session: o
				});
			}
		});
	}
	prechecking = /* @__PURE__ */ new Set();
	async precheck(e) {
		let t = this.jobs.find((t) => t.id === e), n = t?.changeSet.request;
		if (!(!t || n?.kind !== "break-and-fix" && n?.kind !== "accessible")) {
			this.prechecking.add(e);
			try {
				let r = t.changeSet.page.viewport.width, i = u(n), a = [], o = {}, s = "", c = !1, l = 0;
				for (let [u, d] of i.entries()) {
					let f = i.length > 1 ? `Element ${u + 1}: ` : "";
					if (n.kind === "break-and-fix") {
						let e = await sa(t.changeSet.page.url, d.selector, TT(n.breakpoints, r));
						if (!e) continue;
						c = !0, s ||= e.tested, l += e.count, a.push(...e.lines.map((e) => f + e));
					} else {
						let i = this.altsGiven(d), u = await Zr(t.changeSet.page.url, d.selector, TT(n.breakpoints, r), r, i.map((e) => e.target.selector));
						if (!u) continue;
						c = !0, s ||= u.tested, o[d.selector] = u.boxes, l += u.problems.length, a.push(...u.problems.map((e) => f + e.text));
						for (let t of i.filter((t) => t.job !== e)) {
							let e = hi(t.element.getAttribute("src") ?? "");
							a.push(`${f}Leave the \`alt\` of \`${e || t.target.selector}\` as it is: the designer is giving it one in Pilot.`);
						}
					}
				}
				let d = this.jobs.find((t) => t.id === e);
				if (!d?.precheck || d.status !== "queued") return;
				let f = c ? {
					...d.changeSet,
					request: {
						...n,
						found: a,
						tested: s
					}
				} : d.changeSet;
				this.patch(e, {
					changeSet: f,
					precheck: void 0,
					...c ? { found: l } : {},
					...Object.keys(o).length ? { boxes: o } : {}
				}), this.bridge?.postJob({
					id: e,
					changeSet: f,
					status: "queued"
				});
			} finally {
				this.prechecking.delete(e);
			}
		}
	}
	altsGiven(e) {
		let t = an(e);
		return t ? this.history.changes().filter((e) => Ii(e.property) === "alt" && e.element.isConnected && t.contains(e.element) && !e.element.hasAttribute("alt")) : [];
	}
	async taskCheck(e) {
		let { page: t, request: n } = e.changeSet;
		if (!n || n.kind !== "responsive" && n.kind !== "break-and-fix" && n.kind !== "accessible") return null;
		let r = t.viewport.width, i = u(n), a = (e) => i.length > 1 ? `Element ${e + 1}: ` : "";
		if (n.kind === "accessible") {
			let o = [], s = 0, c = 0, l = "";
			for (let [u, d] of i.entries()) {
				let i = this.altsGiven(d).map((e) => e.target.selector), f = await Zr(t.url, d.selector, TT(n.breakpoints, r), r, i);
				if (!f) continue;
				l ||= Object.keys(f.boxes).join(", "), s += f.problems.length, o.push(...f.problems.map((e) => a(u) + e.text));
				let p = e.boxes?.[d.selector], m = p ? Qr(p, f.boxes, f.labels) : [];
				c += m.length, o.push(...m.map((e) => `${a(u)}The layout changed: ${e}`));
			}
			let u = l ? c ? ` ${c === 1 ? "One element" : `${c} elements`} moved or changed size.` : ` The layout is unchanged at ${l}px.` : "";
			return {
				problems: o,
				summary: `**Pilot checked it:** ${e.found === void 0 ? `${ET(s, "accessibility issue")} found.` : `${ET(e.found, "accessibility issue")} before, ${s} now.`}${u}`
			};
		}
		let o = this.runCheck(e), s = o ? await o : void 0, c = s?.problems ? Ln(s) : [], l = s ? `${s.widths[0]?.width}–${s.widths.at(-1)?.width}px` : "", d = s?.changedAtDesignerWidth?.length ? " Its look at your width changed." : s ? " Its look at your width is unchanged." : "";
		if (n.kind === "responsive") return {
			check: s,
			problems: c,
			summary: `**Pilot checked it** at ${l}: ${c.length ? ET(c.length, "problem") : "nothing sticks out, spills, is clipped or overlaps"}.${d}`
		};
		let f = 0, p = [], m = TT(n.breakpoints, r);
		for (let [e, n] of i.entries()) {
			let r = await sa(t.url, n.selector, m);
			if (r) {
				for (let e of r.kinds) p.includes(e) || p.push(e);
				f += r.count, c.push(...r.lines.map((t) => a(e) + t));
			}
		}
		if (!p.length) return {
			check: s,
			problems: c,
			summary: `**Pilot couldn't check it:** it couldn't test a copy of the page.${d}`
		};
		let h = e.found === void 0 ? `${ET(f, "problem")} found.` : `${ET(e.found, "problem")} before, ${f} now.`;
		return {
			check: s,
			problems: c,
			summary: `**Pilot checked it** with ${p.length > 1 ? `${p.slice(0, -1).join(", ")} and ${p.at(-1)}` : p[0]} at ${Math.min(...m)}–${Math.max(...m)}px: ${h}${d}`
		};
	}
	summarize(e, t) {
		let n = this.threads.find((t) => t.messages.some((t) => t.replyTo === e.id));
		n && this.patchThread(n.id, { messages: n.messages.map((n) => n.replyTo === e.id && !n.text.includes(t) ? {
			...n,
			text: `${n.text}\n\n${t}`
		} : n) });
	}
	runCheck(e) {
		let { page: t, request: n } = e.changeSet;
		if (!n) return null;
		let r = t.viewport.width;
		return Fn(t.url, n.target.selector, Mn(n.breakpoints, r), r, e.baseline);
	}
	async answerCheck(e, t) {
		let n = this.jobs.find((e) => e.id === t), r = n && this.runCheck(n);
		if (!r) return;
		let i = await r;
		this.patch(t, { check: i }), this.bridge?.postCheck(e, i);
	}
	repost() {
		for (let e of this.jobs) e.answerWaits || (e.precheck ? this.prechecking.has(e.id) || this.precheck(e.id) : (e.status === "queued" || e.status === "working") && this.bridge?.postJob({
			id: e.id,
			changeSet: e.changeSet,
			status: e.status,
			agent: e.agent,
			attempt: e.attempt,
			differences: e.differences,
			issues: e.issues,
			question: e.question,
			answer: e.answer,
			session: e.session
		}));
	}
	verify(e) {
		if (this.watching.has(e.id)) return;
		let t = e.changeSet.request?.kind === "comment";
		if (e.changeSet.request?.kind === "props") return this.reply(e), this.accept(e.id);
		if (t && !e.changeSet.edits.length && this.propsSet(e)) return this.verifyProps(e);
		if (t && !e.changeSet.edits.length) return this.reply(e), this.accept(e.id);
		if (e.changeSet.request && !t) return this.verifyTask(e);
		(t || e.answer) && this.reply(e);
		let n = Bw(this.history, e.id, (t) => {
			this.watching.delete(e.id);
			let n = t.filter((e) => e.outcome === "differs"), r = this.unnamedConditions(e.id);
			if ((n.length || r.length) && (e.attempt ?? 1) < 2) return this.followUp(e.id, n, void 0, r);
			if (r.length) {
				let t = this.jobs.find((t) => t.id === e.id), n = r.map((e) => `Pilot didn't keep the modifier “${e.words}”: the agent didn't say how it wrote it.`).join(" ");
				this.patch(e.id, { notes: [t?.notes, n].filter(Boolean).join("\n\n") });
			}
			this.accept(e.id);
		});
		this.watching.set(e.id, n);
	}
	verifyTask(e) {
		this.reply(e);
		let t = !1;
		this.watching.set(e.id, () => {
			t = !0;
		});
		let n = setTimeout(async () => {
			this.timers.delete(n);
			let r = this.jobs.find((t) => t.id === e.id), i = r && await this.taskCheck(r);
			if (!t && r && i) {
				if (this.watching.delete(e.id), i.check && this.patch(e.id, { check: i.check }), i.problems.length && (r.attempt ?? 1) < 2) return this.followUp(e.id, [], i.problems);
				this.summarize(r, i.summary), this.accept(e.id);
			}
		}, Yw);
		this.timers.add(n);
	}
	propsSet(e) {
		let t = e.changeSet.request;
		return t?.kind === "comment" ? [...t.thread].reverse().find((e) => e.from === "designer" && e.props)?.props?.set ?? null : null;
	}
	verifyProps(e) {
		this.reply(e);
		let t = !1;
		this.watching.set(e.id, () => {
			t = !0;
		});
		let n = Date.now() + Qw, r = () => {
			if (t) return;
			let r = this.jobs.find((t) => t.id === e.id), [a] = this.elementsOf(e), o = a ? Ie(a)?.props : void 0, s = this.propsSet(e) ?? [], c = o ? s.filter((e) => String(o[e.name]) !== String(e.to)).map((e) => `\`${e.name}\` is ${o[e.name] === void 0 ? "not set" : `\`${JSON.stringify(o[e.name])}\``}, the designer picked \`${JSON.stringify(e.to)}\``) : [];
			if (c.length && Date.now() < n) return i($w);
			if (this.watching.delete(e.id), r && c.length && (r.attempt ?? 1) < 2) return this.followUp(e.id, [], c);
			this.accept(e.id);
		}, i = (e) => {
			let t = setTimeout(() => {
				this.timers.delete(t), r();
			}, e);
			this.timers.add(t);
		};
		i(Yw);
	}
	accept(e) {
		this.history.settle(e), this.patch(e, {
			checked: !0,
			checkedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		let t = this.jobs.find((t) => t.id === e);
		t && bT(t), this.release();
		let n = setTimeout(() => {
			this.timers.delete(n), this.dismiss(e);
		}, Jw);
		this.timers.add(n);
	}
	unnamedConditions(e) {
		let t = this.history.changes({ job: e }), n = [...new Set(t.map((e) => e.element))], r = /* @__PURE__ */ new Map();
		for (let e of t) {
			if (!e.condition || fr(e.condition)) continue;
			let t = n.indexOf(e.element) + 1;
			r.set(`${t}|${pr(e.condition.words)}`, {
				element: t,
				words: e.condition.words
			});
		}
		return [...r.values()];
	}
	followUp(e, t, n, r) {
		let i = r?.length ? { unnamed: r } : {};
		this.patch(e, {
			status: "queued",
			attempt: 2,
			differences: t,
			issues: n,
			notes: void 0,
			...i
		});
		let a = this.jobs.find((t) => t.id === e);
		this.bridge?.retry(e, t, n, r).then((r) => {
			r || this.bridge?.postJob({
				id: e,
				changeSet: a.changeSet,
				status: "queued",
				agent: a.agent,
				attempt: 2,
				differences: t,
				issues: n,
				...i,
				session: a.session
			});
		});
	}
	patch(e, t) {
		this.jobs = this.jobs.map((n) => n.id === e ? {
			...n,
			...t
		} : n), this.save();
	}
	saveHeld() {
		try {
			let e = [...this.held].map((e) => Gt(e).selector);
			e.length ? sessionStorage.setItem(qw, JSON.stringify(e)) : sessionStorage.removeItem(qw);
		} catch {}
	}
	save() {
		try {
			sessionStorage.setItem(Gw, JSON.stringify(this.jobs));
		} catch {}
		this.notify();
	}
	get stuck() {
		let e = this.stuckNow();
		return !e || this.stuckSince?.kind !== e.kind ? null : this.stuckSince.shown || Date.now() - this.stuckSince.at >= iT(e) ? e : null;
	}
	isStuck(e) {
		return !!this.stuck?.jobs.includes(e.id);
	}
	stuckSince = null;
	stuckTimer;
	quietTimer;
	stuckNow() {
		if (!this.bridge) return null;
		let e = this.jobs.filter((e) => e.status === "queued" || e.status === "working"), { connected: t, agents: n, older: r } = this.state, i = `Pilot isn't running for ${this.project ?? "this site"}`, a = (e) => e.map((e) => e.id);
		if (!t && r) return {
			kind: "older-agent",
			title: i,
			detail: cT,
			jobs: a(e)
		};
		let o = this.project ? sT : lT;
		if (!t) return {
			kind: "offline",
			title: i,
			detail: o,
			jobs: a(e)
		};
		if (!n.length) return {
			kind: "no-agent",
			title: i,
			detail: o,
			jobs: a(e)
		};
		let s = this.setup;
		if (s) return {
			kind: "setup",
			...aT(s),
			jobs: a(e)
		};
		let c = this.quietJobs();
		if (c.length) return {
			kind: "quiet",
			title: `${c[0]?.agent?.label?.split(" · ")[0] || "The agent"} has gone quiet`,
			detail: oT,
			jobs: a(c)
		};
		let l = this.jobs.filter((e) => e.error && e.status === "done"), u = l.at(-1)?.error;
		return u ? {
			kind: "agent-error",
			title: u.title,
			detail: u.detail,
			jobs: l.map((e) => e.id)
		} : null;
	}
	quietJobs(e = Date.now()) {
		return this.jobs.filter((t) => t.status === "working" && t.activeAt && e - Date.parse(t.activeAt) >= 12e4);
	}
	watchStuck() {
		clearTimeout(this.quietTimer);
		let e = Math.min(...this.jobs.filter((e) => e.status === "working" && e.activeAt).map((e) => Date.parse(e.activeAt) + tT));
		Number.isFinite(e) && e > Date.now() && (this.quietTimer = setTimeout(() => this.notify(), e - Date.now()));
		let t = this.stuckNow();
		if (!t) {
			this.stuckSince = null, clearTimeout(this.stuckTimer);
			return;
		}
		this.stuckSince?.kind !== t.kind && (this.stuckSince = {
			kind: t.kind,
			at: Date.now()
		}), clearTimeout(this.stuckTimer);
		let n = iT(t) - (Date.now() - this.stuckSince.at);
		n > 0 && !this.stuckSince.shown ? this.stuckTimer = setTimeout(() => this.notify(), n) : this.stuckSince.shown = !0;
	}
	notify() {
		this.watchStuck();
		for (let e of this.listeners) e();
	}
};
function rT(e) {
	let t = e.messages.at(-1);
	return t?.from === "agent" && !t.stopped && !t.early;
}
function iT(e) {
	return e.kind === "agent-error" || e.kind === "quiet" ? 0 : eT;
}
function aT(e) {
	let t = e.agent ?? "your coding agent", n = "What you send waits until then", r = e.command.replace(/\.$/, "");
	return e.state === "signing-in" ? {
		title: `Signing in to ${t}`,
		detail: `Finish in the browser${e.url ? ` (${e.url})` : ""}. ${n}`
	} : e.state === "not-signed-in" ? {
		title: `Sign in to ${t}`,
		detail: e.error ? e.error.replace(/\.$/, "") : `${e.canSignIn ? "Click Send to open its sign-in page, or run" : "Run"} ${r} in a terminal. ${n}`
	} : e.agent ? {
		title: `${t} isn't installed`,
		detail: `Ask your agent to install ${t}'s command-line tool, or run ${r} in a terminal. ${n}`
	} : {
		title: "No coding agent installed",
		detail: `Ask your agent to install its command-line tool, or: ${r}. ${n}`
	};
}
var oT = "No sign of work for 2 minutes. Click to stop it, then send again.", sT = "Restart your dev server if Pilot starts with it, or run npx usepilot in your project's folder", cT = "Run npx usepilot in your project's folder (an older Pilot is running, and can't reach this page)", lT = `Its loader doesn't say which project this is: ask your agent to run npx ${m} update, then run npx usepilot`;
function uT(e) {
	return (t) => e.some((e) => e === t.element || e.contains(t.element));
}
function dT(e) {
	return e.status === "done" && !!e.question && !e.answer && !e.unanswered && !e.checked;
}
function fT(e) {
	return e.status !== "cancelled" && !e.checked && !e.error;
}
function pT(e) {
	return fT(e) && !dT(e);
}
function mT() {
	try {
		let e = JSON.parse(sessionStorage.getItem(qw) ?? "[]");
		return Array.isArray(e) ? e.flatMap((e) => typeof e == "string" ? hT(e) ?? [] : []) : [];
	} catch {
		return [];
	}
}
function hT(e) {
	try {
		return document.querySelector(e);
	} catch {
		return null;
	}
}
function gT() {
	return `job_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
function _T() {
	try {
		let e = JSON.parse(sessionStorage.getItem(Kw) ?? "[]");
		return Array.isArray(e) ? e.filter((e) => e?.id && e.target?.selector && Array.isArray(e.messages)) : [];
	} catch {
		return [];
	}
}
function vT() {
	try {
		let e = sessionStorage.getItem(Gw), t = e ? JSON.parse(e) : [];
		return Array.isArray(t) ? t.filter((e) => e?.id && e.changeSet) : [];
	} catch {
		return [];
	}
}
function yT(e) {
	let t = (e) => e ? Date.parse(e) : NaN, n = (e, n) => {
		let r = (t(n) - t(e)) / 1e3;
		return Number.isFinite(r) && r >= 0 ? Math.round(r * 10) / 10 : null;
	};
	return {
		waiting: n(e.createdAt, e.takenAt),
		agent: n(e.takenAt, e.doneAt),
		check: n(e.doneAt, e.checkedAt),
		total: n(e.createdAt, e.checkedAt)
	};
}
function bT(e) {
	let t = yT(e);
	if (t.total === null) return;
	let n = (e, t) => t === null ? [] : [`${e} ${t}s`], r = [
		...n("waiting for an agent", t.waiting),
		...n("agent", t.agent),
		...n("Pilot's check", t.check)
	], i = (e.attempt ?? 1) > 1 ? " (with a follow-up)" : "";
	console.info(`[Pilot] Job done in ${t.total}s${i}: ${r.join(", ")}.`);
}
var xT = "pilot:props";
function ST(e, t) {
	return `${e} ${t ?? ""}`;
}
function CT(e, t) {
	try {
		return JSON.parse(sessionStorage.getItem(xT) ?? "{}")[ST(e, t)] ?? null;
	} catch {
		return null;
	}
}
function wT(e, t, n) {
	try {
		let r = JSON.parse(sessionStorage.getItem(xT) ?? "{}");
		r[ST(e, t)] = n, sessionStorage.setItem(xT, JSON.stringify(r));
	} catch {}
}
function TT(e, t) {
	let n = [.../* @__PURE__ */ new Set([
		375,
		...e,
		t,
		1440
	])].filter((e) => e >= 320 && e <= 2560).sort((e, t) => e - t);
	return n.length <= 8 ? n : [.../* @__PURE__ */ new Set([
		375,
		t,
		1440,
		...e
	])].slice(0, 8).sort((e, t) => e - t);
}
function ET(e, t) {
	return `${e} ${t}${e === 1 ? "" : "s"}`;
}
// src/edits/history.ts
var DT = class {
	preview;
	text;
	done = [];
	undone = [];
	listeners = /* @__PURE__ */ new Set();
	constructor(e = Yc, t = zt) {
		this.preview = e, this.text = t;
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	serialize() {
		let e = (e) => e.map((e) => {
			let t = e.entries.map(({ element: e, ...t }) => t);
			return e.clears ? {
				clears: !0,
				...t.length && { entries: t }
			} : t;
		});
		return {
			version: 1,
			done: e(this.done),
			undone: e(this.undone)
		};
	}
	load(e, t) {
		if (e?.version !== 1) return;
		let n = /* @__PURE__ */ new Map(), r = (e) => {
			let r = `${e.path}|${e.target.selector}`, i = n.get(r);
			return i || n.set(r, i = t(e.target, e.path)), i;
		}, i = (e) => e.map((e) => Array.isArray(e) ? { entries: e.map((e) => ({
			...e,
			element: r(e)
		})) } : {
			entries: (e.entries ?? []).map((e) => ({
				...e,
				element: r(e)
			})),
			clears: !0
		});
		this.done = i(e.done ?? []), this.undone = i(e.undone ?? []), this.render();
	}
	reattach(e) {
		let t = /* @__PURE__ */ new Map(), n = !1;
		for (let r of [...this.done, ...this.undone]) for (let i of r.entries) {
			if (i.element.isConnected) continue;
			let r = t.get(i.element);
			r || t.set(i.element, r = e(i.target, i.path)), r.isConnected && (i.element = r, n = !0);
		}
		n && this.render();
	}
	apply(e, t, n, i, a = {}) {
		let { removal: o, widths: s } = a, c = a.condition ?? void 0, l = a.states?.length ? r(a.states) : void 0, u = this.done.at(-1), d = i && u?.gesture === i ? u : void 0, f = d?.entries.find((n) => n.element === e && n.property === t && MT(n.widths, s) && hs(n.states, l) && mr(n.condition, c));
		if (f) f.value = n, f.removal = o, a.again && d && d.entries.push(...d.entries.splice(d.entries.indexOf(f), 1));
		else {
			let r = this.currentFor(e, t, s, l, c);
			if (!a.again && !o && !r?.removal && (r?.value ?? "") === n) return;
			let u = {
				element: e,
				target: this.targetOf(e),
				path: location.pathname,
				property: t,
				value: n,
				removal: o,
				widths: s,
				states: l
			};
			c && (u.condition = c), a.from !== void 0 && (u.from = a.from), d ? d.entries.push(u) : this.done.push({
				gesture: i,
				entries: [u]
			});
		}
		this.undone = [], this.render();
	}
	changes(e = {}) {
		return this.rules().filter((e) => e.value !== "").filter((t) => (!e.unsent || !t.job) && (e.job === void 0 || t.job === e.job)).map(({ element: e, target: t, property: n, value: r, removal: i, widths: a, states: o, condition: s, job: c, from: l }) => ({
			element: e,
			target: t,
			property: n,
			value: r,
			removal: i,
			widths: a,
			states: o,
			...s && { condition: s },
			job: c,
			...l !== void 0 && { from: l }
		}));
	}
	send(e, t = () => !0) {
		let n = this.rules().filter((e) => e.value !== "" && !e.job && t(e));
		for (let t of n) t.job = e;
		return n.length && this.render(), n.length;
	}
	unsend(e) {
		let t = !1;
		for (let n of [...this.done, ...this.undone]) for (let r of n.entries) r.job === e && (r.job = void 0, t = !0);
		t && this.render();
	}
	settle(e, t = () => !1) {
		let n = (n) => n.job === e && !t(n), r = /* @__PURE__ */ new Set(), i = [];
		for (let e of [...this.done].reverse()) if (!e.clears) for (let t of [...e.entries].reverse()) n(t) ? i.push(t) : !t.job && i.some((e) => OT(e, t)) && r.add(t);
		let a = (e) => e.map((e) => ({
			...e,
			entries: e.entries.filter((e) => !n(e) && !r.has(e))
		})).filter((e) => e.clears || e.entries.length > 0);
		this.done = a(this.done), this.undone = a(this.undone), this.render();
	}
	probe(e, t) {
		this.preview.render(FT(e).map((e) => e.value === "" ? {
			...e,
			value: "revert-layer"
		} : e));
		try {
			return t();
		} finally {
			this.preview.render(this.previewRules(), this.forcedConditions());
		}
	}
	valueOf(e, t, n = window.innerWidth, r, i) {
		let a = this.activeRule(e, t, n, r, i);
		return a && AT(a, t) || null;
	}
	setsItself(e, t, n = window.innerWidth, r, i) {
		let a = this.activeRule(e, t, n, r, i);
		return a?.property === t && !a.removal && a.value !== "";
	}
	removalOf(e, t, n = window.innerWidth, r, i) {
		let a = this.activeRule(e, t, n, r, i);
		return a?.property === t ? a.removal ?? null : null;
	}
	removes(e, t, n, r, i) {
		return !!this.activeRule(e, t, n, r, i)?.removal;
	}
	revert(e, t, n) {
		let r = this.done.at(-1);
		if (!r || r.gesture !== n) return;
		let i = r.entries.findIndex((n) => n.element === e && n.property === t);
		i !== -1 && (r.entries.splice(i, 1), r.entries.length === 0 && this.done.pop(), this.render());
	}
	clear() {
		this.rules().length && (this.done.push({
			entries: [],
			clears: !0
		}), this.undone = [], this.render());
	}
	discard() {
		let e = this.rules();
		if (e.every((e) => e.job)) return 0;
		let t = e.filter((e) => !e.job && e.value !== "").length, n = this.rules((e) => !!e.job);
		return this.done.push({
			entries: n,
			clears: !0
		}), this.undone = [], this.render(), t;
	}
	undo() {
		let e = this.done.pop();
		return e ? (this.undone.push(e), this.render(), !0) : !1;
	}
	redo() {
		let e = this.undone.pop();
		return e ? (this.done.push(e), this.render(), !0) : !1;
	}
	rules(e = () => !0) {
		let t = [];
		for (let { entries: n, clears: r } of this.done) {
			r && (t.length = 0);
			for (let r of n) if (e(r)) {
				for (let e = t.length - 1; e >= 0; e--) OT(r, t[e]) && t.splice(e, 1);
				(r.value !== "" || t.some((e) => e.element === r.element && hs(e.states, r.states) && mr(e.condition, r.condition) && kT(e, r.property))) && t.push(r);
			}
		}
		return t;
	}
	render() {
		this.preview.render(this.previewRules(), this.forcedConditions()), this.text.render(this.rules().filter((e) => yt(e.property) !== null && e.value !== "").map((e) => ({
			element: e.element,
			run: yt(e.property) ?? 0,
			text: e.value
		})));
		for (let e of this.listeners) e();
	}
	previewRules() {
		let e = (e) => !!e.condition && this.forcedKeys.has(V(e.condition));
		return FT(this.rules()).filter((t) => !t.condition || fr(t.condition) || e(t)).map((t) => e(t) ? {
			...t,
			forced: !0
		} : t).map((e) => e.value === "" ? {
			...e,
			value: "revert-layer"
		} : e);
	}
	forcedConditions() {
		let e = [], t = /* @__PURE__ */ new Map(), n = (n, r) => {
			if (!fr(r)) return;
			let i = t.get(n) ?? /* @__PURE__ */ new Set();
			i.has(V(r)) || (i.add(V(r)), t.set(n, i), e.push({
				element: n,
				condition: {
					selector: r.selector,
					media: r.media,
					container: r.container
				}
			}));
		}, r = this.forcedKeys.size ? this.rules() : [];
		for (let [e, t] of this.forcedKeys) {
			for (let e of t.elements) e.isConnected && n(e, t.condition);
			for (let t of r) t.condition && V(t.condition) === e && n(t.element, t.condition);
		}
		return e;
	}
	forcedKeys = /* @__PURE__ */ new Map();
	named = /* @__PURE__ */ new Map();
	nameCondition(e, t, n, r) {
		let i = pr(n), a = null;
		for (let n of [...this.done, ...this.undone]) for (let o of n.entries) {
			let n = o.condition;
			if (o.job !== e || !n || pr(n.words) !== i || t && o.element !== t) continue;
			let s = V(n);
			o.condition = fr(n) ? {
				...n,
				...r.label ? { label: r.label } : {}
			} : {
				words: n.words,
				...r
			};
			let c = this.forcedKeys.get(s);
			c && this.forcedKeys.delete(s) && this.forcedKeys.set(V(o.condition), {
				...c,
				condition: o.condition
			}), a = o.condition;
		}
		a && (this.named.set(i, a), this.render());
	}
	namedAs(e) {
		return e && !fr(e) ? this.named.get(pr(e.words)) ?? null : null;
	}
	force(e, t, n = []) {
		let r = V(e), i = this.forcedKeys.get(r);
		if (t) {
			if (i && n.every((e) => i.elements.has(e))) return;
			this.forcedKeys.set(r, {
				condition: e,
				elements: /* @__PURE__ */ new Set([...i?.elements ?? [], ...n])
			});
		} else {
			if (!i) return;
			this.forcedKeys.delete(r);
		}
		this.preview.render(this.previewRules(), this.forcedConditions());
	}
	forced(e) {
		return !!e && this.forcedKeys.has(V(e));
	}
	pageText(e, t = 0) {
		return this.text.pageText(e, t);
	}
	targetOf(e) {
		for (let t of [...this.done, ...this.undone]) {
			let n = t.entries.find((t) => t.element === e);
			if (n) return n.target;
		}
		return Gt(e);
	}
	activeRule(e, t, n, r, i) {
		let a = this.rules();
		for (let o = a.length - 1; o >= 0; o--) {
			let s = a[o], c = n === "base" ? !s.widths : typeof n == "object" ? MT(s.widths, n) : Tw(s.widths ?? null, n);
			if (s.element === e && hs(s.states, r) && mr(s.condition, i) && kT(s, t) && c) return s;
		}
	}
	currentFor(e, t, n, r, i) {
		let a = this.rules();
		for (let o = a.length - 1; o >= 0; o--) {
			let s = a[o];
			if (s.element === e && MT(s.widths, n) && hs(s.states, r) && mr(s.condition, i) && kT(s, t)) return {
				value: AT(s, t),
				removal: s.property === t ? s.removal : void 0
			};
		}
	}
};
function OT(e, t) {
	return e.element === t.element && MT(e.widths, t.widths) && hs(e.states, t.states) && mr(e.condition, t.condition) && kT(e, t.property);
}
function kT(e, t) {
	return e.property === t || ds(e.property).includes(t);
}
function AT(e, t) {
	if (e.property === t || e.value === "") return e.value;
	let n = document.createElement("div").style;
	n.setProperty(e.property, e.value);
	let r = n.getPropertyValue(t);
	if (!r && /var\(/i.test(e.value)) {
		let n = Al(t).find((t) => t.property === e.property);
		return (n?.side ? Bl(e.value, n.side) : n?.pick ? n.pick(e.value) : null) ?? "";
	}
	return jT(e.value, r) ? "" : r;
}
function jT(e, t) {
	return t.split(",").map((e) => e.trim().toLowerCase()).every((e) => e === "initial") && !/\binitial\b/i.test(e);
}
function MT(e, t) {
	return e?.min === t?.min && e?.max === t?.max;
}
var NT = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
function PT(e, t = NT) {
	if (e.altKey || !(t ? e.metaKey : e.ctrlKey)) return null;
	let n = e.key.toLowerCase();
	return n === "z" ? e.shiftKey ? "redo" : "undo" : n === "y" && !t ? "redo" : null;
}
function FT(e) {
	return e.flatMap((e) => {
		if (yt(e.property) !== null) return [];
		let t = Ii(e.property);
		if (!t) return [e];
		let n = zi(t, e.value);
		if (!n) return [];
		let { widths: r, states: i, condition: a, ...o } = e;
		return [{
			...o,
			...n
		}];
	});
}
// src/edits/persist.ts
var IT = "pilot:edits";
function LT(e, t) {
	if (t === location.pathname) {
		let t = an(e);
		if (Ht(t)) return t;
	}
	return document.createElement(e.tag || "div");
}
function RT() {
	let e = new DT();
	try {
		let t = sessionStorage.getItem(IT);
		t && e.load(JSON.parse(t), LT);
	} catch {}
	return e.subscribe(() => {
		try {
			sessionStorage.setItem(IT, JSON.stringify(e.serialize()));
		} catch {}
	}), e;
}
// src/sounds/cues.ts
function zT(e) {
	let t = new Map(e.jobs.map((e) => [e.id, {
		checked: !!e.checked,
		error: !!e.error
	}])), n = /* @__PURE__ */ new Map();
	for (let t of e.threads) for (let e of t.messages) e.from === "agent" && !e.stopped && !e.early && n.set(`${t.id}:${e.at}`, {
		thread: t.id,
		...e.replyTo ? { job: e.replyTo } : {}
	});
	return {
		jobs: t,
		replies: n,
		stuck: !!e.stuck?.jobs.length
	};
}
var BT = {
	stuck: 3,
	reply: 2,
	done: 1,
	sent: 0
};
function VT(e, t, n) {
	let r = [];
	t.stuck && !e.stuck && r.push("stuck");
	for (let { job: i } of HT(e, t)) i && n.add(i), r.push("reply");
	for (let [i, a] of t.jobs) {
		let t = e.jobs.get(i);
		t ? a.checked && !t.checked && !n.has(i) && r.push("done") : r.push("sent");
	}
	for (let e of n) t.jobs.has(e) || n.delete(e);
	return r.reduce((e, t) => e === null || BT[t] > BT[e] ? t : e, null);
}
function HT(e, t) {
	return [...t.replies].filter(([n, r]) => !e.replies.has(n) && !(r.job && t.jobs.get(r.job)?.error)).map(([, e]) => e);
}
var UT = 600;
function WT(e, t) {
	let n = zT(e), r = /* @__PURE__ */ new Set();
	return e.subscribe(() => {
		let i = zT(e), a = VT(n, i, r), o = [...new Set(HT(n, i).map((e) => e.thread))];
		n = i, a && t(a, o);
	});
}
function GT(e, t, n) {
	let r = null;
	return WT(e, (e) => {
		if (!n()) return;
		let i = Date.now();
		r && i - r.at < UT && BT[e] <= BT[r.name] || (r = {
			name: e,
			at: i
		}, t(e));
	});
}
// src/sounds/synth.ts
var KT = .22, qT = [[2, .18], [3, .06]], JT = {
	sent: [{
		freq: 520,
		to: 1040,
		glide: .11,
		at: 0,
		decay: .16,
		gain: .5,
		partials: [[2, .08]]
	}],
	discard: [{
		freq: 880,
		to: 440,
		glide: .14,
		at: 0,
		decay: .2,
		gain: .4,
		partials: [[2, .06]]
	}],
	done: [{
		freq: 783.99,
		at: 0,
		decay: .5,
		gain: .7,
		partials: qT
	}, {
		freq: 1046.5,
		at: .085,
		decay: .8,
		gain: .8,
		partials: qT
	}],
	reply: [{
		freq: 1046.5,
		at: 0,
		decay: .6,
		gain: .7,
		partials: qT
	}, {
		freq: 783.99,
		at: .17,
		decay: 1,
		gain: .75,
		partials: qT
	}],
	stuck: [{
		freq: 392,
		at: 0,
		decay: .45,
		gain: .8,
		type: "triangle",
		partials: [[2, .12]]
	}, {
		freq: 329.63,
		at: .2,
		decay: .7,
		gain: .8,
		type: "triangle",
		partials: [[2, .12]]
	}],
	solved: [
		{
			freq: 1300,
			at: 0,
			decay: .05,
			gain: .35,
			attack: .002,
			noise: .8
		},
		{
			freq: 1046.5,
			at: .05,
			decay: .22,
			gain: .32,
			partials: [[2, .1]]
		},
		{
			freq: 1318.5,
			at: .1,
			decay: .24,
			gain: .3,
			partials: [[2, .1]]
		},
		{
			freq: 1568,
			at: .15,
			decay: .4,
			gain: .32,
			partials: [[2, .1]]
		}
	],
	wheel: [{
		freq: 950,
		at: 0,
		decay: .012,
		gain: .13,
		attack: .0015,
		noise: 2.2,
		jitter: .06
	}, {
		freq: 420,
		at: 0,
		decay: .014,
		gain: .05,
		attack: .002,
		jitter: .03
	}],
	dial: [{
		freq: 300,
		to: 240,
		glide: .05,
		at: 0,
		decay: .08,
		gain: .22,
		attack: .004
	}, {
		freq: 700,
		at: 0,
		decay: .03,
		gain: .08,
		attack: .003,
		noise: 1
	}]
}, YT = .012, XT = "pilot:audio-ran";
function ZT() {
	try {
		return sessionStorage.getItem(XT) === "1";
	} catch {
		return !1;
	}
}
function QT() {
	let e = navigator.getAutoplayPolicy;
	return !e || e.call(navigator, "audiocontext") === "allowed";
}
function $T(e) {
	return typeof e.getOutputTimestamp != "function" || (e.getOutputTimestamp().performanceTime ?? 1) > 0;
}
var eE = class {
	context = null;
	output = null;
	unlock = () => {
		let e = this.ensure();
		e?.state === "suspended" && e.resume().catch(() => {});
	};
	ran = () => {
		if (this.context?.state === "running") try {
			sessionStorage.setItem(XT, "1");
		} catch {}
	};
	constructor() {
		window.addEventListener("pointerdown", this.unlock, !0), window.addEventListener("keydown", this.unlock, !0), ZT() && QT() && this.ensure();
	}
	play(e) {
		let t = this.ensure();
		if (!t || !this.output || t.state !== "running" || !$T(t)) return;
		let n = t.currentTime + YT;
		for (let r of JT[e]) this.tone(t, this.output, n, r);
	}
	destroy() {
		window.removeEventListener("pointerdown", this.unlock, !0), window.removeEventListener("keydown", this.unlock, !0), this.context?.close().catch(() => {}), this.context = null;
	}
	noiseBuffer = null;
	noise(e) {
		if (this.noiseBuffer) return this.noiseBuffer;
		let t = e.createBuffer(1, Math.ceil(e.sampleRate * .1), e.sampleRate), n = t.getChannelData(0);
		for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
		return this.noiseBuffer = t, t;
	}
	ensure() {
		if (this.context) return this.context;
		let e = window.AudioContext ?? window.webkitAudioContext;
		if (!e) return null;
		try {
			this.context = new e();
		} catch {
			return null;
		}
		this.context.addEventListener?.("statechange", this.ran), this.ran();
		let t = this.context.createGain();
		t.gain.value = KT;
		let n = this.context.createBiquadFilter();
		return n.type = "lowpass", n.frequency.value = 5200, t.connect(n).connect(this.context.destination), this.output = t, this.noise(this.context), this.context;
	}
	tone(e, t, n, r) {
		let i = n + r.at, a = i + r.decay, o = r.freq * (1 + (r.jitter ? (Math.random() * 2 - 1) * r.jitter : 0)), s = e.createGain(), c = r.attack ?? .006;
		if (s.gain.setValueAtTime(0, i), s.gain.linearRampToValueAtTime(r.gain, i + c), s.gain.exponentialRampToValueAtTime(1e-4, Math.max(a, i + c + .001)), r.noise) {
			let n = e.createBufferSource();
			n.buffer = this.noise(e);
			let c = e.createBiquadFilter();
			c.type = "bandpass", c.frequency.value = o, c.Q.value = r.noise, n.connect(c).connect(s).connect(t), n.start(i), n.stop(a + .02);
		} else {
			if (r.type === "triangle") {
				let n = e.createBiquadFilter();
				n.type = "lowpass", n.frequency.value = 1400, s.connect(n).connect(t);
			} else s.connect(t);
			for (let [t, n] of [[1, 1], ...r.partials ?? []]) {
				let c = e.createOscillator();
				c.type = t === 1 ? r.type ?? "sine" : "sine", c.frequency.setValueAtTime(o * t, i), r.to && r.glide && c.frequency.exponentialRampToValueAtTime(r.to * o * t / r.freq, i + r.glide);
				let l = e.createGain();
				l.gain.setValueAtTime(n, i), t !== 1 && l.gain.exponentialRampToValueAtTime(1e-4, i + r.decay / (t * .8)), c.connect(l).connect(s), c.start(i), c.stop(a + .02);
			}
		}
	}
}, tE = {
	padding: !1,
	border: !0,
	margin: !1,
	gap: !1
};
function nE(e) {
	return tE[e.box];
}
function rE(e) {
	if (!e.isConnected) return null;
	let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = (e) => Number.parseFloat(n.getPropertyValue(e)) || 0;
	return {
		rect: {
			left: t.left,
			top: t.top,
			width: t.width,
			height: t.height
		},
		margin: {
			top: r("margin-top"),
			right: r("margin-right"),
			bottom: r("margin-bottom"),
			left: r("margin-left")
		},
		border: {
			top: r("border-top-width"),
			right: r("border-right-width"),
			bottom: r("border-bottom-width"),
			left: r("border-left-width")
		},
		padding: {
			top: r("padding-top"),
			right: r("padding-right"),
			bottom: r("padding-bottom"),
			left: r("padding-left")
		}
	};
}
function iE(e, t, n) {
	let { rect: r, border: i, padding: a } = e, o = oE(e.margin);
	return aE(t === "margin" ? {
		left: r.left - o.left,
		top: r.top - o.top,
		width: r.width + o.left + o.right,
		height: r.height + o.top + o.bottom
	} : t === "border" ? r : {
		left: r.left + i.left,
		top: r.top + i.top,
		width: Math.max(0, r.width - i.left - i.right),
		height: Math.max(0, r.height - i.top - i.bottom)
	}, t === "margin" ? o : t === "border" ? i : a, n);
}
function aE(e, t, n) {
	let r = (e) => n.includes(e), i = [];
	r("top") && i.push({
		side: "top",
		left: e.left,
		top: e.top,
		width: e.width,
		height: t.top
	}), r("bottom") && i.push({
		side: "bottom",
		left: e.left,
		top: e.top + e.height - t.bottom,
		width: e.width,
		height: t.bottom
	});
	let a = r("top") ? t.top : 0, o = r("bottom") ? t.bottom : 0, s = Math.max(0, e.height - a - o);
	return r("left") && i.push({
		side: "left",
		left: e.left,
		top: e.top + a,
		width: t.left,
		height: s
	}), r("right") && i.push({
		side: "right",
		left: e.left + e.width - t.right,
		top: e.top + a,
		width: t.right,
		height: s
	}), i.filter((e) => e.width > 0 && e.height > 0);
}
function oE(e) {
	return {
		top: Math.max(0, e.top),
		right: Math.max(0, e.right),
		bottom: Math.max(0, e.bottom),
		left: Math.max(0, e.left)
	};
}
// src/dom/measure.ts
function sE(e, t) {
	return {
		left: e.left + t.left,
		top: e.top + t.top,
		right: e.right - t.right,
		bottom: e.bottom - t.bottom
	};
}
function cE(e, t, n, r) {
	let i = (e, t) => {
		let n = getComputedStyle(e), r = (e) => Number.parseFloat(e) || 0;
		return sE(t, {
			top: r(n.borderTopWidth),
			right: r(n.borderRightWidth),
			bottom: r(n.borderBottomWidth),
			left: r(n.borderLeftWidth)
		});
	};
	return {
		from: e !== n && e.contains(n) ? i(e, t) : t,
		to: e !== n && n.contains(e) ? i(n, r) : r
	};
}
var lE = .5, uE = (e) => Math.round(e * 10) / 10;
function dE(e, t) {
	let n = [], r = [], i = [{
		axis: "x",
		a: [e.left, e.right],
		b: [t.left, t.right],
		across: {
			a: [e.top, e.bottom],
			b: [t.top, t.bottom]
		}
	}, {
		axis: "y",
		a: [e.top, e.bottom],
		b: [t.top, t.bottom],
		across: {
			a: [e.left, e.right],
			b: [t.left, t.right]
		}
	}];
	for (let { axis: e, a: [t, a], b: [o, s], across: c } of i) {
		let [i, l] = c.a, [u, d] = c.b, f = Math.max(i, u), p = Math.min(l, d), m = p - f > lE, h = (i + l) / 2;
		if (o >= a - lE || t >= s - lE) {
			let i = o >= a - lE, [c, l] = i ? [a, o] : [s, t];
			if (l - c <= lE) continue;
			let g = m ? (f + p) / 2 : h;
			if (n.push({
				axis: e,
				from: c,
				to: l,
				at: g,
				value: uE(l - c)
			}), !m) {
				let t = g < u ? u : d;
				r.push({
					axis: e === "x" ? "y" : "x",
					at: i ? l : c,
					from: Math.min(g, t),
					to: Math.max(g, t)
				});
			}
			continue;
		}
		let g = u >= i - lE && d <= l + lE ? (u + d) / 2 : h;
		for (let [r, i] of [[t, o], [a, s]]) Math.abs(r - i) > lE && n.push({
			axis: e,
			from: Math.min(r, i),
			to: Math.max(r, i),
			at: g,
			value: uE(Math.abs(r - i))
		});
	}
	return {
		distances: n,
		guides: r
	};
}
// src/dom/name.ts
var fE = [
	"data-testid",
	"data-test",
	"data-cy",
	"data-qa",
	"data-slot",
	"data-component",
	"data-name",
	"data-section"
], pE = /* @__PURE__ */ new Set([
	"input",
	"select",
	"textarea"
]), mE = 24;
function hE(e, t = []) {
	let n = Me(e);
	if (n) return n;
	let r = e.tagName.toLowerCase();
	if (e.id) return `${r}#${e.id}`;
	for (let n of [...t, ...fE]) {
		let t = e.getAttribute(n)?.trim();
		if (t) return `${r}[${n}=${gE(t)}]`;
	}
	let i = pE.has(r) ? e.getAttribute("name")?.trim() : void 0;
	return i ? `${r}[name=${gE(i)}]` : r;
}
function gE(e) {
	return /^[\w-]+$/.test(e) ? e : `"${_E(e)}"`;
}
function _E(e) {
	return e.length > mE ? `${e.slice(0, 23).trimEnd()}…` : e;
}
// src/dom/mentions.ts
var vE = 5e3;
function yE(e = [], t = document) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = t.body ? Array.from(t.body.querySelectorAll("*")).slice(0, vE) : [];
	for (let t of i) {
		if (!Ht(t) || t.closest("pilot-root")) continue;
		let i = Me(t);
		if (i) {
			n.has(i) || n.set(i, t);
			continue;
		}
		let a = hE(t, e);
		(a.includes("#") || a.includes("[")) && !r.has(a) && r.set(a, t);
	}
	return {
		tokens: Hu(t),
		breakpoints: Ga(t),
		components: [...n].map(([e, t]) => ({
			name: e,
			element: t
		})),
		elements: [...r].map(([e, t]) => ({
			name: e,
			element: t
		}))
	};
}
// src/select/inlineText.ts
function bE(e, t, n, r) {
	let i = Vt(e), a = [...e.childNodes], o = a.map((e) => e.nodeType === Node.TEXT_NODE ? e.data : null), s = e.getAttribute("contenteditable"), c = e.getAttribute("spellcheck"), l = null, u = r?.[0], d = r?.at(-1);
	if (u && d) {
		let t = document.createElement("span"), n = [];
		for (let e = u; e && (n.push(e), e !== d); e = e.nextSibling);
		e.insertBefore(t, u), t.append(...n), l = {
			span: t,
			nodes: n
		};
	}
	let f = l?.span ?? e;
	f.setAttribute("contenteditable", wE() ? "plaintext-only" : "true"), f.setAttribute(bt, ""), f.setAttribute("spellcheck", "false"), f.focus({ preventScroll: !0 }), DE(f, t);
	let p = !1, m = (t) => {
		if (p) return;
		p = !0;
		let r = f.textContent ?? "";
		f.removeEventListener("keydown", h);
		for (let e of xE) f.removeEventListener(e, _);
		f.removeEventListener("blur", g), f.removeEventListener("paste", v), f.removeEventListener("drop", y), f.ownerDocument.activeElement === f && f.blur(), window.getSelection()?.removeAllRanges(), l ? l.span.replaceWith(...l.nodes) : (SE(e, "contenteditable", s), SE(e, "spellcheck", c), e.removeAttribute(bt));
		let u = [...e.childNodes];
		(u.length !== a.length || u.some((e, t) => e !== a[t])) && e.replaceChildren(...a), a.forEach((e, t) => {
			let n = o[t];
			n != null && e.data !== n && (e.data = n);
		}), i(), n(t ? r : null);
	}, h = (e) => {
		e.stopPropagation(), e.isComposing || (e.key === "Enter" && !e.shiftKey ? (e.preventDefault(), m(!0)) : e.key === "Escape" && (e.preventDefault(), m(!1)));
	}, g = () => {
		f.ownerDocument.activeElement !== f && m(!0);
	}, _ = (e) => e.stopPropagation(), v = (e) => {
		e.preventDefault(), TE(e.clipboardData?.getData("text/plain") ?? "");
	}, y = (e) => e.preventDefault();
	f.addEventListener("keydown", h);
	for (let e of xE) f.addEventListener(e, _);
	return f.addEventListener("blur", g), f.addEventListener("paste", v), f.addEventListener("drop", y), {
		host: f,
		finish: m
	};
}
var xE = [
	"keyup",
	"keypress",
	"beforeinput",
	"input",
	"compositionstart",
	"compositionupdate",
	"compositionend"
];
function SE(e, t, n) {
	n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
}
var CE;
function wE() {
	if (CE === void 0) {
		let e = document.createElement("div");
		e.setAttribute("contenteditable", "plaintext-only"), CE = e.contentEditable === "plaintext-only";
	}
	return CE;
}
function TE(e) {
	let t = e.replace(/\s*[\r\n]+\s*/g, " ");
	if (!document.execCommand("insertText", !1, t)) {
		let e = window.getSelection()?.getRangeAt(0);
		if (!e) return;
		e.deleteContents(), e.insertNode(document.createTextNode(t)), e.collapse(!1);
	}
}
var EE = /[\p{L}\p{N}\p{M}_'’-]/u;
function DE(e, t) {
	let n = window.getSelection();
	if (!n) return;
	let r = document.createRange(), i = t ? OE(t.x, t.y) : null;
	if (i && e.contains(i.node) && i.node.nodeType === Node.TEXT_NODE) {
		let e = i.node.data, t = i.offset, n = i.offset;
		for (; t > 0 && EE.test(e[t - 1]);) t--;
		for (; n < e.length && EE.test(e[n]);) n++;
		r.setStart(i.node, t), r.setEnd(i.node, n);
	} else r.selectNodeContents(e), r.collapse(!1);
	n.removeAllRanges(), n.addRange(r);
}
function OE(e, t) {
	let n = document;
	if (n.caretPositionFromPoint) {
		let r = n.caretPositionFromPoint(e, t);
		return r ? {
			node: r.offsetNode,
			offset: r.offset
		} : null;
	}
	let r = n.caretRangeFromPoint?.(e, t);
	return r ? {
		node: r.startContainer,
		offset: r.startOffset
	} : null;
}
// src/select/useElementPicker.ts
var kE = [
	"pointerdown",
	"pointerup",
	"mousedown",
	"mouseup",
	"click",
	"dblclick",
	"auxclick",
	"contextmenu"
];
function AE(e) {
	return e.composedPath().some((e) => e instanceof Element && e.matches(":disabled"));
}
function jE(e, t, n, r = {}) {
	let { editing: i = null, onDoubleClick: a } = r, [o, s] = U(null);
	return G(() => {
		if (!e) {
			s(null);
			return;
		}
		let r = (e) => {
			let n = e.composedPath();
			if (n.includes(t)) return null;
			let r = n.find(Ht);
			return r ? r === document.documentElement ? document.body && Ht(document.body) ? document.body : null : r : null;
		}, o = (e) => s(r(e)), c = (e) => {
			e.relatedTarget || s(null);
		}, l = null, u = !1, d = (e) => {
			let t = r(e);
			if (!t) return;
			if (i && e.composedPath().includes(i)) {
				e.stopImmediatePropagation(), (e.type === "click" || e.type === "auxclick") && e.preventDefault();
				return;
			}
			e.preventDefault(), e.stopImmediatePropagation();
			let o = e instanceof MouseEvent && e.shiftKey;
			e.type === "pointerdown" && (l = e.button === 0 ? t : null, u = !1), e.type === "pointerup" && t === l && AE(e) && (u = !0, n(t, { shift: o })), e.type === "click" && (u || n(t, { shift: o }), u = !1), e.type === "dblclick" && e instanceof MouseEvent && a?.(t, {
				x: e.clientX,
				y: e.clientY
			});
		};
		window.addEventListener("pointermove", o, {
			capture: !0,
			passive: !0
		}), document.addEventListener("mouseout", c, !0);
		for (let e of kE) window.addEventListener(e, d, !0);
		let f = document.createElement("style");
		return f.id = xl, f.textContent = `html, html *:not(${t.localName}) { cursor: crosshair !important; }
[${bt}] { cursor: text !important; outline: none !important; }`, document.head.append(f), () => {
			window.removeEventListener("pointermove", o, !0), document.removeEventListener("mouseout", c, !0);
			for (let e of kE) window.removeEventListener(e, d, !0);
			f.remove();
		};
	}, [
		e,
		t,
		n,
		i,
		a
	]), o;
}
function ME() {
	let [e, t] = U(!1);
	return W(() => {
		let e = !1, n, r = null, i = null, a = () => {
			e = !1, clearTimeout(n), r = null, t(!1);
		}, o = () => {
			clearTimeout(n), t(!0);
		}, s = (t) => {
			if (t.key !== "Alt" || t.ctrlKey || t.metaKey || t.shiftKey) return a();
			t.repeat || e || (e = !0, r = i, n = setTimeout(o, 500));
		}, c = (e) => {
			e.key === "Alt" && a();
		}, l = (t) => {
			i = {
				x: t.clientX,
				y: t.clientY
			}, e && t.altKey && (r ? Math.hypot(i.x - r.x, i.y - r.y) >= 3 && o() : r = i);
		};
		return window.addEventListener("keydown", s, !0), window.addEventListener("keyup", c, !0), window.addEventListener("pointermove", l, !0), window.addEventListener("blur", a), () => {
			clearTimeout(n), window.removeEventListener("keydown", s, !0), window.removeEventListener("keyup", c, !0), window.removeEventListener("pointermove", l, !0), window.removeEventListener("blur", a);
		};
	}, []), e;
}
function NE(e, t, n = 32, r = window) {
	if (RE(e, r)) return null;
	let i = r.document.scrollingElement ?? r.document.documentElement;
	return PE({
		x: r.scrollX,
		y: r.scrollY,
		height: i.scrollHeight
	}, t.bottom + n);
}
function PE(e, t) {
	return e && t + e.y <= e.height ? e : null;
}
function FE(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.x === t.x && e.y === t.y && e.height === t.height;
}
var IE = 500, LE = /* @__PURE__ */ new WeakMap();
function RE(e, t) {
	let n = t.performance.now(), r = LE.get(e);
	if (r && n - r.time < IE) return r.pinned;
	let i = !1;
	for (let n = e; n; n = n.parentElement ?? (n.getRootNode().host || null)) {
		let e = t.getComputedStyle(n).position;
		if (e === "fixed" || e === "sticky") {
			i = !0;
			break;
		}
	}
	return LE.set(e, {
		pinned: i,
		time: n
	}), i;
}
// src/dom/pseudoBox.ts
function zE(e, t) {
	let n = getComputedStyle(e, t);
	if (n.display === "none" || n.content === "none" || n.content === "normal") return null;
	let r = BE(n.width), i = BE(n.height);
	if (r === null || i === null) return null;
	let a = n.boxSizing === "border-box", o = r + (a ? 0 : VE(n, "Left") + VE(n, "Right")), s = i + (a ? 0 : VE(n, "Top") + VE(n, "Bottom")), c = {
		top: BE(n.marginTop) ?? 0,
		right: BE(n.marginRight) ?? 0,
		bottom: BE(n.marginBottom) ?? 0,
		left: BE(n.marginLeft) ?? 0
	}, l = HE(n.transform), u = (e, t) => new DOMRect(e + l.x, t + l.y, o, s);
	if (n.position === "absolute" || n.position === "fixed") {
		let t = BE(n.left), r = BE(n.top);
		if (t === null || r === null) return null;
		let i = UE(e, n.position === "fixed");
		return u(i.x + t + c.left, i.y + r + c.top);
	}
	let d = getComputedStyle(e), f = WE(e, d), p = t === "::before";
	if (/flex/.test(d.display)) {
		if (d.flexWrap !== "nowrap") return null;
		let t = d.flexDirection === "row";
		if (!t && d.flexDirection !== "column") return null;
		let r = d.justifyContent;
		if (/around|evenly/.test(r)) return null;
		let i = GE(e), a = /between/.test(r) && i.length > 0, l = a ? void 0 : p ? i[0] : i.at(-1), m = a && !p, h = BE(t ? d.columnGap : d.rowGap) ?? 0, g = n.alignSelf === "auto" || n.alignSelf === "normal" ? d.alignItems : n.alignSelf, _ = (e, t, n, r, i) => /center/.test(g) ? e + (t - n) / 2 : /end/.test(g) ? e + t - n - i : e + r;
		if (t) return u(l ? p ? l.left - h - c.right - o : l.right + h + c.left : m ? f.right - c.right - o : f.left + c.left, _(f.top, f.height, s, c.top, c.bottom));
		let v = l ? p ? l.top - h - c.bottom - s : l.bottom + h + c.top : m ? f.bottom - c.bottom - s : f.top + c.top;
		return u(_(f.left, f.width, o, c.left, c.right), v);
	}
	if (n.display === "block" && /^(block|flow-root|list-item)$/.test(d.display)) {
		let e = p ? f.top + c.top : f.bottom - c.bottom - s;
		return u(f.left + c.left, e);
	}
	return null;
}
function BE(e) {
	let t = /^(-?\d*\.?\d+(?:e-?\d+)?)px$/.exec(e.trim());
	return t ? Number(t[1]) : null;
}
function VE(e, t) {
	return (BE(e.getPropertyValue(`padding-${t.toLowerCase()}`)) ?? 0) + (BE(e.getPropertyValue(`border-${t.toLowerCase()}-width`)) ?? 0);
}
function HE(e) {
	let t = /^matrix\(([^)]+)\)$/.exec(e)?.[1]?.split(",").map(Number) ?? [];
	return {
		x: t[4] ?? 0,
		y: t[5] ?? 0
	};
}
function UE(e, t) {
	for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
		let e = getComputedStyle(n);
		if (e.transform !== "none" || e.filter !== "none" || e.perspective !== "none" || /paint|layout|strict|content/.test(e.contain) || !t && e.position !== "static") {
			let e = n.getBoundingClientRect();
			return {
				x: e.left + n.clientLeft - n.scrollLeft,
				y: e.top + n.clientTop - n.scrollTop
			};
		}
	}
	return t ? {
		x: 0,
		y: 0
	} : {
		x: -window.scrollX,
		y: -window.scrollY
	};
}
function WE(e, t) {
	let n = e.getBoundingClientRect(), r = n.left + VE(t, "Left"), i = n.top + VE(t, "Top");
	return new DOMRect(r, i, n.width - VE(t, "Left") - VE(t, "Right"), n.height - VE(t, "Top") - VE(t, "Bottom"));
}
function GE(e) {
	let t = [];
	for (let n of Array.from(e.childNodes)) if (n instanceof Element) {
		let e = getComputedStyle(n);
		if (e.display === "none" || e.position === "absolute" || e.position === "fixed") continue;
		let r = n.getBoundingClientRect(), i = {
			top: BE(e.marginTop) ?? 0,
			right: BE(e.marginRight) ?? 0,
			bottom: BE(e.marginBottom) ?? 0,
			left: BE(e.marginLeft) ?? 0
		};
		t.push(new DOMRect(r.left - i.left, r.top - i.top, r.width + i.left + i.right, r.height + i.top + i.bottom));
	} else if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
		let e = document.createRange();
		e.selectNodeContents(n), t.push(e.getBoundingClientRect());
	}
	return t;
}
// src/select/useElementRect.ts
function KE(e, t) {
	let [n, r] = U(() => ({
		element: e,
		pseudo: t,
		rect: qE(e, t)
	}));
	return G(() => {
		if (!e) return;
		let n = 0, i = null, a = () => {
			let o = qE(e, t);
			YE(i, o) || (i = o, r({
				element: e,
				pseudo: t,
				rect: o
			})), n = requestAnimationFrame(a);
		};
		return a(), () => cancelAnimationFrame(n);
	}, [e, t]), n.element === e && n.pseudo === t ? n.rect : qE(e, t);
}
function qE(e, t) {
	if (!e?.isConnected) return null;
	let n = t ? zE(e, t) : JE(e);
	return n ? Object.assign(n, { at: NE(e, n) }) : null;
}
function JE(e) {
	let t = e.getBoundingClientRect(), n = e.ownerDocument;
	if (e !== n.body) return t;
	let r = n.documentElement;
	return t.height >= r.clientHeight ? t : new DOMRect(0, 0, r.clientWidth, r.clientHeight);
}
function YE(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height && FE(e.at ?? null, t.at ?? null);
}
// src/ui/components/Measurements/Measurements.tsx
var XE = (e) => Number.isInteger(e) ? String(e) : e.toFixed(1);
function ZE({ from: e, to: t }) {
	let { distances: n, guides: r } = dE(e, t), i = (e) => ({
		left: X(e.left),
		top: X(e.top),
		width: X(e.right - e.left),
		height: X(e.bottom - e.top)
	});
	return /* @__PURE__ */ q("div", {
		class: "measurements",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ q("div", {
				class: "box",
				style: i(t)
			}),
			/* @__PURE__ */ q("div", {
				class: "box",
				style: i(e)
			}),
			r.map((e) => /* @__PURE__ */ q("div", {
				class: "guide",
				"data-axis": e.axis,
				style: e.axis === "x" ? {
					left: X(e.from),
					top: X(e.at),
					width: X(e.to - e.from)
				} : {
					left: X(e.at),
					top: X(e.from),
					height: X(e.to - e.from)
				}
			}, `g-${e.axis}-${e.at}-${e.from}`)),
			n.map((e) => /* @__PURE__ */ q("div", {
				class: "line",
				"data-axis": e.axis,
				style: e.axis === "x" ? {
					left: X(e.from),
					top: X(e.at),
					width: X(e.to - e.from)
				} : {
					left: X(e.at),
					top: X(e.from),
					height: X(e.to - e.from)
				},
				children: /* @__PURE__ */ q("span", {
					class: "value",
					children: XE(e.value)
				})
			}, `d-${e.axis}-${e.from}-${e.to}`))
		]
	});
}
// src/dom/flexGaps.ts
var QE = ["flex", "inline-flex"];
function $E(e) {
	if (!e.isConnected) return null;
	let t = getComputedStyle(e);
	if (!QE.includes(t.display)) return null;
	let n = (e) => Number.parseFloat(t.getPropertyValue(e)) || 0, r = e.getBoundingClientRect(), i = {
		left: r.left + n("border-left-width") + n("padding-left"),
		top: r.top + n("border-top-width") + n("padding-top"),
		width: Math.max(0, r.width - n("border-left-width") - n("border-right-width") - n("padding-left") - n("padding-right")),
		height: Math.max(0, r.height - n("border-top-width") - n("border-bottom-width") - n("padding-top") - n("padding-bottom"))
	}, a = Array.from(e.children).filter((e) => {
		let t = getComputedStyle(e);
		return t.display !== "none" && t.position !== "absolute" && t.position !== "fixed";
	}).map((e) => {
		let t = e.getBoundingClientRect();
		return {
			left: t.left,
			top: t.top,
			width: t.width,
			height: t.height
		};
	});
	return {
		direction: t.flexDirection.startsWith("column") ? "column" : "row",
		rowGap: n("row-gap"),
		columnGap: n("column-gap"),
		content: i,
		items: a
	};
}
function eD(e, t = {
	rows: !0,
	columns: !0
}) {
	let n = e.direction === "row", r = (e) => n ? {
		start: e.left,
		end: e.left + e.width
	} : {
		start: e.top,
		end: e.top + e.height
	}, i = (e) => n ? {
		start: e.top,
		end: e.top + e.height
	} : {
		start: e.left,
		end: e.left + e.width
	}, a = n ? e.columnGap : e.rowGap, o = n ? e.rowGap : e.columnGap, s = n ? "column" : "row", c = n ? "row" : "column", l = (e) => e === "row" ? t.rows : t.columns, u = (e, t, r) => n ? {
		left: e.start,
		top: t.start,
		width: e.end - e.start,
		height: t.end - t.start,
		axis: r
	} : {
		left: t.start,
		top: e.start,
		width: t.end - t.start,
		height: e.end - e.start,
		axis: r
	}, d = (e, t, n) => {
		let r = t - e;
		if (n <= 0 || r <= 0) return null;
		let i = Math.min(n, r);
		return {
			start: e + (r - i) / 2,
			end: e + (r + i) / 2
		};
	}, f = [];
	for (let t of [...e.items].sort((e, t) => i(e).start - i(t).start)) {
		let e = i(t), n = f.at(-1);
		n && e.start < n.cross.end - .5 ? (n.items.push(t), n.cross = {
			start: Math.min(n.cross.start, e.start),
			end: Math.max(n.cross.end, e.end)
		}) : f.push({
			items: [t],
			cross: e
		});
	}
	let p = [];
	if (l(s)) for (let e of f) {
		let t = [...e.items].sort((e, t) => r(e).start - r(t).start);
		for (let n = 1; n < t.length; n++) {
			let i = d(r(t[n - 1]).end, r(t[n]).start, a);
			i && p.push(u(i, e.cross, s));
		}
	}
	if (l(c)) {
		let t = r(e.content);
		for (let e = 1; e < f.length; e++) {
			let n = d(f[e - 1].cross.end, f[e].cross.start, o);
			n && p.push(u(t, n, c));
		}
	}
	return p;
}
// src/dom/gridLines.ts
var tD = ["grid", "inline-grid"];
function nD(e) {
	if (!e.isConnected) return null;
	let t = getComputedStyle(e);
	if (!tD.includes(t.display)) return null;
	let n = (e) => Number.parseFloat(t.getPropertyValue(e)) || 0, r = e.getBoundingClientRect(), i = {
		left: r.left + n("border-left-width") + n("padding-left"),
		top: r.top + n("border-top-width") + n("padding-top"),
		width: Math.max(0, r.width - n("border-left-width") - n("border-right-width") - n("padding-left") - n("padding-right")),
		height: Math.max(0, r.height - n("border-top-width") - n("border-bottom-width") - n("padding-top") - n("padding-bottom"))
	}, a = rD(t.gridTemplateColumns), o = rD(t.gridTemplateRows);
	return !a || !o ? null : {
		box: {
			left: r.left,
			top: r.top,
			width: r.width,
			height: r.height
		},
		content: i,
		columns: iD({
			start: i.left,
			size: i.width,
			tracks: a,
			gap: n("column-gap"),
			align: t.justifyContent
		}),
		rows: iD({
			start: i.top,
			size: i.height,
			tracks: o,
			gap: n("row-gap"),
			align: t.alignContent
		})
	};
}
function rD(e) {
	let t = e.replace(/\[[^\]]*\]/g, " ").trim().split(/\s+/).filter(Boolean);
	if (!t.length) return null;
	let n = t.map((e) => /^-?\d*\.?\d+px$/.test(e) ? Number.parseFloat(e) : NaN);
	return n.every(Number.isFinite) ? n : null;
}
function iD({ start: e, size: t, tracks: n, gap: r, align: i }) {
	let a = n.reduce((e, t) => e + t, 0) + r * Math.max(0, n.length - 1), o = Math.max(0, t - a), s = i.trim().split(/\s+/).at(-1) ?? "", c = s === "center" ? o / 2 : [
		"end",
		"flex-end",
		"right"
	].includes(s) ? o : 0, l = [], u = e + c;
	return l.push({
		number: 1,
		start: u,
		end: u
	}), n.forEach((e, t) => {
		u += e;
		let i = t === n.length - 1 ? u : u + r;
		l.push({
			number: t + 2,
			start: u,
			end: i
		}), u = i;
	}), l;
}
function aD(e, t = {
	rows: !0,
	columns: !0
}) {
	let n = oD(e.columns), r = oD(e.rows), i = t.columns ? e.columns.filter((e) => e.end > e.start) : [], a = t.rows ? e.rows.filter((e) => e.end > e.start) : [], o = i.map((e) => ({
		left: e.start,
		top: r.from,
		width: e.end - e.start,
		height: r.to - r.from
	}));
	for (let e of a) {
		let t = (t, n) => {
			n > t && o.push({
				left: t,
				top: e.start,
				width: n - t,
				height: e.end - e.start
			});
		}, r = n.from;
		for (let e of i) t(r, e.start), r = Math.max(r, e.end);
		t(r, n.to);
	}
	return o;
}
function oD(e) {
	return {
		from: e[0]?.start ?? 0,
		to: e.at(-1)?.end ?? 0
	};
}
function sD(e) {
	let t = oD(e.columns), n = oD(e.rows), { box: r } = e;
	return [...e.columns.flatMap((e) => cD(e, r.left, r.left + r.width).map((t) => ({
		axis: "column",
		number: e.number,
		at: t,
		from: n.from,
		to: n.to
	}))), ...e.rows.flatMap((e) => cD(e, r.top, r.top + r.height).map((n) => ({
		axis: "row",
		number: e.number,
		at: n,
		from: t.from,
		to: t.to
	})))];
}
function cD(e, t, n) {
	let r = (e) => Math.abs(e - t) <= 1 || Math.abs(e - n) <= 1;
	return [.../* @__PURE__ */ new Set([e.start, e.end])].filter((e) => !r(e));
}
// src/ui/useMeasured.ts
function lD(e, t) {
	let [n, r] = U(() => t(e));
	return G(() => {
		let n = 0, i = "", a = () => {
			let o = t(e), s = JSON.stringify(o);
			s !== i && (i = s, r(o)), n = requestAnimationFrame(a);
		};
		return a(), () => cancelAnimationFrame(n);
	}, [e]), n;
}
// src/ui/components/PageAnchor/PageAnchor.tsx
function uD({ at: e, children: t }) {
	return /* @__PURE__ */ q("div", {
		class: "page-anchor",
		"data-page": e ? "" : void 0,
		style: e ? {
			left: X(e.x),
			top: X(e.y)
		} : void 0,
		children: t
	});
}
// src/ui/components/BoxAreas/BoxAreas.tsx
function dD({ element: e, areas: t }) {
	let { model: n, grid: r, flex: i, at: a } = lD(e, fD);
	if (!n) return null;
	let o = t.filter((e) => e.box !== "gap"), s = t.filter((e) => e.box === "gap"), c = {
		rows: s.some((e) => e.axis !== "column"),
		columns: s.some((e) => e.axis !== "row")
	};
	return /* @__PURE__ */ q(uD, {
		at: a,
		children: /* @__PURE__ */ q("div", {
			class: "box-areas",
			"aria-hidden": "true",
			children: [
				...[...new Set(o.map((e) => e.box))].flatMap((e) => iE(n, e, o.filter((t) => t.box === e).map((e) => e.side)).map((t) => ({
					...t,
					key: `${e}-${t.side}`,
					box: e,
					side: t.side
				}))),
				...s.length && !r && i ? eD(i, c).map((e, t) => ({
					...e,
					key: `gap-${t}`,
					box: "gap",
					side: void 0
				})) : [],
				...r && s.length ? aD(r, c).map((e, t) => ({
					...e,
					key: `gap-${t}`,
					box: "gap",
					side: void 0
				})) : []
			].map((e) => /* @__PURE__ */ q("div", {
				class: "area",
				"data-box": e.box,
				"data-side": e.side,
				style: {
					left: X(e.left),
					top: X(e.top),
					width: X(e.width),
					height: X(e.height),
					"--_x": X(-e.left),
					"--_y": X(-e.top)
				}
			}, e.key))
		})
	});
}
function fD(e) {
	let t = rE(e), n = t ? NE(e, { bottom: t.rect.top + t.rect.height + Math.max(0, t.margin.bottom) }, 0) : null;
	return {
		model: t,
		grid: nD(e),
		flex: $E(e),
		at: n
	};
}
// src/ui/components/GridOverlay/GridOverlay.tsx
function pD({ element: e, part: t, orParent: n }) {
	let r = t === "lines", i = t === "numbers", a = lD(e, (e) => {
		let t = nD(e), r = t ? {
			grid: t,
			parent: !1,
			of: e
		} : n && e.parentElement ? {
			grid: nD(e.parentElement),
			parent: !0,
			of: e.parentElement
		} : null;
		if (!r?.grid) return null;
		let { box: i } = r.grid;
		return {
			grid: r.grid,
			parent: r.parent,
			at: NE(r.of, { bottom: i.top + i.height })
		};
	});
	if (!a) return null;
	let { grid: o, parent: s, at: c } = a, { content: l } = o, u = (e, t) => e.number === 1 ? "start" : e.number === t.length ? "end" : void 0;
	return /* @__PURE__ */ q(uD, {
		at: c,
		children: /* @__PURE__ */ q("div", {
			class: "grid-overlay",
			"aria-hidden": "true",
			children: [
				r && s && /* @__PURE__ */ q("div", {
					class: "frame",
					style: {
						left: X(o.box.left),
						top: X(o.box.top),
						width: X(o.box.width),
						height: X(o.box.height)
					}
				}),
				r && sD(o).map((e) => /* @__PURE__ */ q("div", {
					class: "line",
					"data-axis": e.axis,
					style: e.axis === "column" ? {
						left: X(e.at),
						top: X(e.from),
						height: X(e.to - e.from)
					} : {
						top: X(e.at),
						left: X(e.from),
						width: X(e.to - e.from)
					}
				}, `${e.axis}${e.number}-${e.at}`)),
				i && o.columns.map((e) => /* @__PURE__ */ q("span", {
					class: "number",
					"data-axis": "column",
					"data-edge": u(e, o.columns),
					style: {
						left: X((e.start + e.end) / 2),
						top: X(l.top + l.height)
					},
					children: e.number
				}, `cn${e.number}`)),
				i && o.rows.map((e) => /* @__PURE__ */ q("span", {
					class: "number",
					"data-axis": "row",
					"data-edge": u(e, o.rows),
					style: {
						top: X((e.start + e.end) / 2),
						left: X(l.left)
					},
					children: e.number
				}, `rn${e.number}`))
			]
		})
	});
}
// src/ui/components/Highlight/Highlight.tsx
var mD = 40, hD = 8, gD = 8, _D = 4, vD = [
	"top-left",
	"top-right",
	"bottom-left",
	"bottom-right"
];
function yD({ element: e, rect: t, variant: n, label: r = !0, nameAttributes: i, name: a, labelRoom: o, labelShift: s = 0, working: c = !1 }) {
	let l = `${Math.round(t.width)}×${Math.round(t.height)}`, u = o === void 0 ? null : o, d = document.documentElement.clientWidth, f = window.innerHeight, p = u !== null && u < mD, m = !p && t.top < 24, h = p && t.bottom + 25 > f, g = K(null), [_, v] = U(!1), y = K(null), b = K(null), [x, S] = U(!1);
	return G(() => {
		let e = g.current?.offsetWidth ?? 0, n = u === null && e > 0 && t.left - 1 + e > d - hD && t.right + 1 - e >= hD;
		n !== _ && v(n);
	}), G(() => {
		let e = y.current?.scrollWidth ?? 0, t = b.current?.scrollWidth ?? 0, n = u !== null && !p && gD + e + _D + t > u;
		n !== x && S(n);
	}), /* @__PURE__ */ q(uD, {
		at: t.at,
		children: /* @__PURE__ */ q("div", {
			class: "highlight",
			"data-variant": n,
			"data-working": c || void 0,
			style: {
				left: X(t.left),
				top: X(t.top),
				width: X(t.width),
				height: X(t.height)
			},
			"aria-hidden": "true",
			children: [r && /* @__PURE__ */ q("span", {
				ref: g,
				class: "label",
				"data-inside": m || void 0,
				"data-below": p && !h || void 0,
				"data-inside-bottom": h || void 0,
				"data-flipped": _ || void 0,
				"data-compact": x || void 0,
				style: {
					...u !== null && !p ? { maxWidth: X(u) } : {},
					...s && !p ? { translate: `0 ${X(s)}` } : {}
				},
				children: [/* @__PURE__ */ q("span", {
					class: "name",
					ref: y,
					children: a ?? hE(e, i)
				}), /* @__PURE__ */ q("span", {
					class: "size",
					ref: b,
					children: l
				})]
			}), n === "dots" && t.width >= 8 && t.height >= 8 && vD.map((e) => /* @__PURE__ */ q("span", {
				class: "handle",
				"data-corner": e
			}, e))]
		})
	});
}
// src/ui/components/SelectionActions/SelectionActions.tsx
var bD = 20, xD = 4, SD = 8;
function CD(e, t, n = document.documentElement.clientWidth) {
	let r = e.top < 25, i = t * bD + Math.max(t - 1, 0) * 4, a = r ? e.right - xD : e.right, o = r ? e.top + xD : e.top - 1 - bD - xD, s = o + bD;
	if (a - i >= SD) return {
		left: a - i,
		top: o,
		right: a,
		bottom: s,
		inside: r,
		flipped: !1
	};
	let c = r ? e.left + xD : e.left, l = Math.min(Math.max(c, SD), Math.max(SD, n - SD - i));
	return {
		left: l,
		top: o,
		right: l + i,
		bottom: s,
		inside: r,
		flipped: !0
	};
}
function wD({ rect: e, domOpen: t = !1, commentOpen: n = !1, similar: r, onShowInDom: i, busy: a, onOpenThread: o, nudge: s = 0 }) {
	let c = K(null);
	s && c.current?.at !== s && (c.current = {
		at: s,
		delay: Math.min(0, s - performance.now())
	});
	let l = Number(!!r) + Number(!!i) + Number(!!o) + Number(!!a), u = CD(e, l), d = u.inside ? "bottom" : "top", f = u.flipped ? "start" : "end";
	return l ? /* @__PURE__ */ q(uD, {
		at: e.at,
		children: /* @__PURE__ */ q("div", {
			class: "selection-actions",
			style: {
				left: X(u.left),
				top: X(u.top)
			},
			children: [
				r && /* @__PURE__ */ q(Yp, {
					text: `Select ${r.count} similar`,
					side: d,
					children: /* @__PURE__ */ q("button", {
						type: "button",
						class: "action",
						"aria-label": `Select ${r.count} similar`,
						onMouseDown: (e) => e.preventDefault(),
						onClick: r.onSelect,
						children: /* @__PURE__ */ q(J, { name: "similar" })
					})
				}),
				i && /* @__PURE__ */ q(Yp, {
					text: "Show in DOM",
					side: d,
					children: /* @__PURE__ */ q("button", {
						type: "button",
						class: "action",
						"aria-label": "Show in DOM (Alt+D)",
						"aria-pressed": t,
						onMouseDown: (e) => e.preventDefault(),
						onClick: i,
						children: /* @__PURE__ */ q(J, { name: "code" })
					})
				}),
				o && /* @__PURE__ */ q(Yp, {
					text: "Toggle comment",
					side: d,
					children: /* @__PURE__ */ q("button", {
						type: "button",
						class: s ? "action nudge" : "action",
						style: s && c.current ? { animationDelay: `${c.current.delay}ms` } : void 0,
						"aria-label": "Toggle comment",
						"aria-pressed": n,
						onMouseDown: (e) => e.preventDefault(),
						onClick: o,
						children: /* @__PURE__ */ q(J, { name: "thread" })
					}, s)
				}),
				a && (a.onCancel ? /* @__PURE__ */ q(Yp, {
					text: a.stuck?.title ?? a.about ?? "Cancel job",
					detail: a.stuck?.detail ?? (a.about ? `${a.status ?? a.text} · Click to cancel` : void 0),
					side: d,
					align: f,
					children: /* @__PURE__ */ q("button", {
						type: "button",
						class: "action busy",
						"data-stuck": a.stuck ? "" : void 0,
						"aria-label": a.stuck ? `${a.stuck.title}. ${a.stuck.detail}. Cancel job (${a.text})` : `Cancel job (${a.text})`,
						onMouseDown: (e) => e.preventDefault(),
						onClick: a.onCancel,
						children: [/* @__PURE__ */ q(J, {
							name: a.stuck ? "warning" : "busy",
							class: "spinner"
						}), /* @__PURE__ */ q(J, {
							name: "xmark",
							class: "cancel"
						})]
					})
				}) : /* @__PURE__ */ q(Yp, {
					text: a.stuck?.title ?? a.about ?? a.text,
					detail: a.stuck?.detail ?? (a.about ? a.status : void 0),
					side: d,
					align: f,
					children: /* @__PURE__ */ q("span", {
						class: "action busy",
						"data-stuck": a.stuck ? "" : void 0,
						role: "status",
						"aria-label": a.stuck ? `${a.stuck.title}. ${a.stuck.detail}` : a.text,
						tabIndex: 0,
						children: /* @__PURE__ */ q(J, {
							name: a.stuck ? "warning" : "busy",
							class: "spinner"
						})
					})
				}))
			]
		})
	}) : null;
}
// src/search/modifiers.ts
var TD = [
	{
		id: "from-width",
		name: "From width",
		description: "This viewport width and up",
		syntax: "from-768",
		insert: "from-"
	},
	{
		id: "to-width",
		name: "To width",
		description: "Up to this viewport width",
		syntax: "to-767",
		insert: "to-"
	},
	{
		id: "base",
		name: "No breakpoint",
		description: "Where no breakpoint applies",
		syntax: "base",
		insert: "base ",
		chip: "base"
	},
	{
		id: "all-widths",
		name: "All widths",
		description: "One value, breakpoints removed",
		syntax: "all-widths",
		insert: "all-widths ",
		chip: "all"
	},
	{
		id: "dark",
		name: "Dark",
		description: "The page in dark mode",
		syntax: "dark:",
		insert: "dark:",
		state: "dark"
	},
	{
		id: "light",
		name: "Light",
		description: "The page in light mode only",
		syntax: "light:",
		insert: "light:",
		state: "light"
	},
	{
		id: "hover",
		name: "Hover",
		description: "The pointer is over it",
		syntax: "hover:",
		insert: "hover:",
		state: "hover"
	},
	{
		id: "focus",
		name: "Focus",
		description: "It has focus",
		syntax: "focus:",
		insert: "focus:",
		state: "focus"
	},
	{
		id: "focus-visible",
		name: "Focus visible",
		description: "Focused from the keyboard",
		syntax: "focus-visible:",
		insert: "focus-visible:",
		state: "focus-visible"
	},
	{
		id: "active",
		name: "Active",
		description: "Being pressed",
		syntax: "active:",
		insert: "active:",
		state: "active"
	},
	{
		id: "before",
		name: "Before",
		description: "Its ::before",
		syntax: "before:",
		insert: "before:",
		state: "before"
	},
	{
		id: "after",
		name: "After",
		description: "Its ::after",
		syntax: "after:",
		insert: "after:",
		state: "after"
	},
	{
		id: "placeholder",
		name: "Placeholder",
		description: "A field's placeholder text",
		syntax: "placeholder:",
		insert: "placeholder:",
		state: "placeholder"
	}
];
function ED(e) {
	return e.startsWith("/");
}
function DD(e, t = TD) {
	let n = av(e.replace(/^\//, ""));
	return n ? t.filter((e) => [
		e.name,
		...e.name.split(/\s+/),
		e.syntax
	].map(av).some((e) => e.startsWith(n))) : t;
}
// src/search/used.ts
function OD(t, n, r = []) {
	let i = /* @__PURE__ */ new Map(), a = (t, n, r, a) => {
		if (!t.length && !n && !a) return;
		let o = e.filter((e) => t.includes(e)), s = `${o.join(",")}|${n?.min ?? ""}-${n?.max ?? ""}|${V(a)}`, c = i.get(s) ?? {
			states: o,
			...n && { widths: n },
			...a && { condition: a },
			properties: /* @__PURE__ */ new Set()
		};
		for (let e of r) e.startsWith("--") || c.properties.add(ND(e));
		c.properties.size && i.set(s, c);
	};
	for (let e of tu(t, {
		states: [],
		mode: "any"
	}, { anyMedia: !0 })) {
		if (Dl(xu(e.selector).stripped)) continue;
		let t = Zl(e.style), n = t ? qa(t) : {};
		if (!n) continue;
		let r = n.min === void 0 && n.max === void 0 ? void 0 : n;
		a(e.states ?? [], r, Array.from({ length: e.style.length }, (t, n) => e.style.item(n)));
	}
	let o = (e) => r.every((t) => su(t).some((t) => V(t.condition) === V(e.condition) && t.states.join() === e.states.join() && t.widths?.min === e.widths?.min && t.widths?.max === e.widths?.max));
	for (let e of su(t).filter(o)) {
		let t = e.rules.flatMap((e) => Array.from({ length: e.style.length }, (t, n) => e.style.item(n)));
		a(e.states, e.widths, t, e.condition);
	}
	for (let e of n.changes()) e.element === t && !e.removal && a(e.states ?? [], e.widths, [e.property], e.condition);
	return [...i.values()].sort(kD).map(({ states: e, widths: t, condition: n, properties: r }) => {
		let i = [...e.map((e) => `${e}:`), t ? jD(t) : ""].join("");
		return {
			id: `used:${i}|${V(n)}`,
			name: [
				e.map(AD).join(" + "),
				t ? f(t) : "",
				n ? cr(n) : ""
			].filter(Boolean).join(", "),
			description: PD([...r]).join(", "),
			syntax: i,
			insert: "",
			used: {
				states: e,
				...t && { widths: t },
				...n && { condition: n }
			}
		};
	});
}
function kD(t, n) {
	let r = (e) => e.condition ? 3 : e.widths ? e.states.length ? 2 : 1 : 0;
	return r(t) === r(n) ? (t.widths?.min ?? t.widths?.max ?? 0) - (n.widths?.min ?? n.widths?.max ?? 0) || e.indexOf(t.states[0]) - e.indexOf(n.states[0]) || t.states.length - n.states.length : r(t) - r(n);
}
function AD(e) {
	let t = e.replace(/-/g, " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function jD(e) {
	return [e.min === void 0 ? "" : `from-${e.min}`, e.max === void 0 ? "" : `to-${e.max}`].filter(Boolean).join(" ");
}
var MD = [
	"padding",
	"margin",
	"inset",
	"border",
	"background",
	"outline",
	"transition",
	"animation",
	"mask",
	"overflow",
	"list-style"
];
function ND(e) {
	return e.endsWith("-radius") ? "border-radius" : e === "row-gap" || e === "column-gap" ? "gap" : MD.find((t) => e === t || e.startsWith(`${t}-`)) ?? e;
}
function PD(e) {
	let t = (e) => {
		let t = ID(), n = t.get(e);
		if (n !== void 0) return n;
		let r = Infinity;
		for (let [n, i] of t) n.startsWith(`${e}-`) && i < r && (r = i);
		return r;
	};
	return [...e].sort((e, n) => t(e) - t(n) || e.localeCompare(n));
}
var FD = null;
function ID() {
	if (FD) return FD;
	let e = Px(), t = /* @__PURE__ */ new Map(), n = (r) => {
		let i = e.indexOf(r.id);
		if (i >= 0) for (let e of [r.id, ...uw(r)]) (t.get(e) ?? Infinity) > i && t.set(e, i);
		for (let e of r.embeds ?? []) n(e);
	};
	for (let e of rw) n(e);
	return FD = t, t;
}
// src/edits/reach.ts
function LD(e, t) {
	return e === "base" || t === "base" ? e === t : e.min === t.min && e.max === t.max;
}
function RD(e) {
	return e === "base" ? void 0 : e;
}
function zD(e) {
	return e.min === void 0 && e.max === void 0 ? "base" : e;
}
function BD(e, t) {
	return (e.min === void 0 || t >= e.min) && (e.max === void 0 || t <= e.max);
}
function VD(e, t, n, r, i = r.changes()) {
	let a = [];
	for (let r of ql(e, t, n)) {
		let e = r.media ? qa(r.media) : {};
		e && a.push({
			key: zD(e),
			range: e,
			value: r.declared.value,
			important: r.declared.important,
			match: r.match
		});
	}
	if (!n?.length) {
		let n = Xl(t, e.style, []);
		n && a.push({
			key: "base",
			range: {},
			value: n.value,
			important: n.important,
			inline: !0
		});
	}
	let o = (e) => e.property === t || ds(e.property).includes(t), s = [];
	for (let t of i) {
		if (t.element !== e || t.condition || !hs(t.states, n) || !o(t)) continue;
		let r = t.widths ? zD(t.widths) : "base";
		s.some((e) => LD(e, r)) || s.push(r);
	}
	for (let i of s) {
		let o = RD(i) ?? "base", s = a.filter((e) => LD(e.key, i));
		if (r.removes(e, t, o, n)) {
			let e = s.reduce((e, t) => !e || HD(t, e) ? t : e, null);
			a = a.filter((t) => !s.includes(t) || t.value.trim() !== e?.value.trim());
			continue;
		}
		let c = r.valueOf(e, t, o, n);
		if (c === null) continue;
		let l = s.filter((e) => !e.inline).reduce((e, t) => !e || HD(t, e) ? t : e, null);
		a = a.filter((e) => !s.includes(e) || e.inline), a.push(l?.match ? {
			...l,
			value: c,
			match: {
				...l.match,
				order: l.match.order + .5
			}
		} : {
			key: i,
			range: i === "base" ? {} : i,
			value: c,
			important: !1,
			own: !0
		});
	}
	return a;
}
function HD(e, t) {
	if (e.important !== t.important) return e.important;
	if (e.inline || t.inline) return !!e.inline;
	if (e.match && t.match) return Ql({
		important: e.important,
		rule: e.match
	}, {
		important: t.important,
		rule: t.match
	});
	let n = UD(e.range, t.range);
	return n === 0 ? !!e.own : n > 0;
}
function UD(e, t) {
	let n = (e) => (e.min === void 0 ? 0 : 1) + (e.max === void 0 ? 0 : 1);
	return n(e) === n(t) ? e.min !== void 0 && t.min !== void 0 && e.max === void 0 && t.max === void 0 ? e.min - t.min : e.max !== void 0 && t.max !== void 0 && e.min === void 0 && t.min === void 0 ? t.max - e.max : e.min !== void 0 && e.max !== void 0 && t.min !== void 0 && t.max !== void 0 ? t.max - t.min - (e.max - e.min) : 0 : n(e) - n(t);
}
function WD(e, t) {
	let n = null;
	for (let r of e) BD(r.range, t) && (!n || HD(r, n)) && (n = r);
	return n;
}
function GD(e, t, n, r, i) {
	let a = VD(e, t, n, r);
	i && i !== "base" && !a.some((e) => LD(e.key, i)) && a.push({
		key: i,
		range: i,
		value: "",
		important: !1,
		own: !0
	});
	let o = /* @__PURE__ */ new Set([0]);
	for (let e of a) e.range.min !== void 0 && o.add(e.range.min), e.range.max !== void 0 && o.add(e.range.max + 1);
	let s = [...o].sort((e, t) => e - t), c = [];
	return s.forEach((e, t) => {
		let n = s[t + 1], r = WD(a, e), i = r?.key ?? "base", o = r?.value ?? "", l = c.at(-1);
		l && LD(l.key, i) && l.value === o ? n === void 0 ? delete l.max : l.max = n - 1 : c.push({
			min: e,
			...n !== void 0 && { max: n - 1 },
			key: i,
			value: o
		});
	}), c;
}
function KD(e) {
	return e.some((e) => e.key !== "base");
}
function qD(e, t, n, r, i) {
	return WD(VD(e, t, n, i), r)?.key ?? "base";
}
function JD(e, t, n, r, i, a, o) {
	return n === "all" || hw(n) ? "base" : n || (o ? "base" : qD(e, t, r, i, a));
}
function YD(e, t, n, r, i, a) {
	if (e.length < 2 || n) return null;
	let o = (e) => e === "base" ? "Base" : f(e), s = e.map((e) => {
		let s = t.flatMap((e) => ds(e)).map((t) => JD(e, t, n, r, i, a));
		return [...new Set(s.map(o))].join(" and ");
	}), c = /* @__PURE__ */ new Map();
	for (let e of s) c.set(e, (c.get(e) ?? 0) + 1);
	return c.size > 1 ? [...c].map(([e, t]) => ({
		place: e,
		count: t
	})) : null;
}
function XD(e, t, n, r) {
	return n === "base" ? Wl(e, t, r) : Kl(e, t, n, r);
}
function ZD(e, t, n, r, i, a) {
	let { chip: o, states: s, width: c, condition: l, again: u } = a;
	if (i ??= {}, l) {
		let a = RD(JD(t, n, o === "all" ? null : o, s, c, e, l));
		r === "" ? $d(e, t, n, i, a, s, l) : e.apply(t, n, r, i, {
			widths: a,
			states: s ? [...s] : void 0,
			condition: l,
			again: u
		});
		return;
	}
	let d = (n, r, a) => {
		let o = RD(a);
		r === "" ? $d(e, t, n, i, o, s) : e.apply(t, n, r, i, {
			widths: o,
			states: s ? [...s] : void 0,
			again: u
		});
	}, f = ds(n);
	if (o === "all") {
		d(n, r, "base");
		let a = e.changes();
		for (let r of QD(t, f, s, e, a)) {
			let a = RD(r);
			if (f.length === 1) {
				$d(e, t, n, i, a, s);
				continue;
			}
			let o = XD(t, n, r, s)?.rule;
			$d(e, t, n, i, a, s);
			for (let n of f) {
				let c = XD(t, n, r, s);
				c && (!c.rule || c.rule !== o) && $d(e, t, n, i, a, s);
			}
		}
	} else {
		if (f.length > 1) {
			let i = f.map((n) => JD(t, n, o, s, c, e)), a = i[0];
			if (!i.every((e) => LD(e, a))) {
				f.forEach((e, t) => d(e, r === "" ? "" : $D(n, r, e), i[t]));
				return;
			}
			return d(n, r, a);
		}
		d(n, r, JD(t, n, o, s, c, e));
	}
}
function QD(e, t, n, r, i) {
	let a = [];
	for (let o of t) for (let t of VD(e, o, n, r, i)) t.key !== "base" && !a.some((e) => LD(e, t.key)) && a.push(t.key);
	return a;
}
function $D(e, t, n) {
	let r = document.createElement("div").style;
	return r.setProperty(e, t), r.getPropertyValue(n) || t;
}
// src/ui/panelSpot.ts
var eO = null;
function tO(e) {
	return eO && eO.beside === e ? eO.spot : null;
}
function nO(e, t) {
	eO = {
		beside: e,
		spot: t
	};
}
function rO() {
	eO = null;
}
var iO = 8, aO = "pilot:toolbar";
function oO(e, t, n) {
	let r = t / 2;
	return {
		x: Math.round(Math.max(iO + r, Math.min(e.x, n.width - iO - r))),
		y: Math.round(Math.max(iO, Math.min(e.y, n.height - iO - 48)))
	};
}
function sO() {
	try {
		let e = JSON.parse(sessionStorage.getItem(aO) ?? "null");
		return e && Number.isFinite(e.x) && Number.isFinite(e.y) ? e : null;
	} catch {
		return null;
	}
}
function cO(e) {
	try {
		e ? sessionStorage.setItem(aO, JSON.stringify(e)) : sessionStorage.removeItem(aO);
	} catch {}
}
function lO(e) {
	let t = e?.getRootNode(), n = (t && "querySelector" in t ? t.querySelector(".toolbar") : null)?.getBoundingClientRect();
	return n && n.width && n.height ? {
		left: n.left,
		top: n.top,
		right: n.right,
		bottom: n.bottom
	} : null;
}
// src/ui/useWindowScroll.ts
function uO(e) {
	let [, t] = Pf((e) => e + 1, 0);
	return W(() => {
		if (!e) return;
		let n = () => t(void 0);
		return window.addEventListener("scroll", n, { passive: !0 }), () => window.removeEventListener("scroll", n);
	}, [e]), {
		x: window.scrollX,
		y: window.scrollY
	};
}
// src/ui/components/ContextMenu/ContextMenu.tsx
var dO = 8;
function fO({ x: e, y: t, items: n, onClose: r }) {
	let i = K(null), [a, o] = U({
		width: 0,
		height: 0
	}), [s, c] = U(-1), l = n.flatMap((e, t) => e.disabled ? [] : [t]);
	G(() => {
		let e = i.current;
		e && (e.offsetWidth !== a.width || e.offsetHeight !== a.height) && o({
			width: e.offsetWidth,
			height: e.offsetHeight
		});
	}), W(() => {
		let e = i.current?.getRootNode()?.activeElement;
		i.current?.focus();
		let t = (e) => {
			i.current && e.composedPath().includes(i.current) || r();
		};
		return window.addEventListener("pointerdown", t, !0), window.addEventListener("resize", r), () => {
			window.removeEventListener("pointerdown", t, !0), window.removeEventListener("resize", r), e?.isConnected && e.focus();
		};
	}, []), am(i, !0, r);
	let u = (e) => {
		let t = n[e];
		t && !t.disabled && (r(), t.onSelect());
	}, d = (e) => {
		if (e.key === "Escape") e.preventDefault(), e.stopPropagation(), r();
		else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && l.length) {
			e.preventDefault();
			let t = l.indexOf(s), n = t < 0 ? e.key === "ArrowDown" ? 0 : l.length - 1 : (t + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length;
			c(l[n]);
		} else e.key === "Enter" && s >= 0 ? (e.preventDefault(), e.stopPropagation(), u(s)) : e.key === "Tab" && (e.preventDefault(), r());
	}, f = Math.max(dO, Math.min(e, window.innerWidth - dO - a.width)), p = t + a.height > window.innerHeight - dO ? Math.max(dO, t - a.height) : t;
	return /* @__PURE__ */ q("div", {
		ref: i,
		class: "context-menu",
		role: "menu",
		tabIndex: -1,
		style: {
			left: X(f),
			top: X(p)
		},
		onKeyDown: d,
		onMouseDown: (e) => e.preventDefault(),
		onContextMenu: (e) => e.preventDefault(),
		children: n.map((e, t) => /* @__PURE__ */ q("div", {
			class: "context-item",
			role: "menuitem",
			"aria-disabled": e.disabled || void 0,
			"data-active": t === s || void 0,
			onPointerMove: () => !e.disabled && c(t),
			onPointerLeave: () => c(-1),
			onClick: () => u(t),
			children: e.label
		}, e.label))
	});
}
// src/ui/propertyClipboard.ts
var pO = null;
function mO() {
	return pO;
}
function hO(e) {
	pO = e.length ? e : null;
}
function gO(e, t) {
	let n = e.filter((e) => t[e]), r = new Set(n.flatMap((e) => ds(e).filter((t) => t !== e)));
	return n.filter((e) => !r.has(e)).map((e) => [e, t[e]]);
}
function _O(e) {
	return e.map(([e, t]) => `${e}: ${t};`).join("\n");
}
// src/ui/components/PropertySearch/PropertySearch.tsx
function vO({ value: e, onChange: t, onKeyDown: n, inputRef: r, widths: i = null, onWidthsChange: a, viewportWidth: o, states: s = [], onStatesChange: c, defaultState: l = !1, onDefaultStateChange: u, used: d = bO, autoFocus: f = !0, element: p, others: m = yO, condition: h = null, onConditionChange: g, history: _ }) {
	W(() => {
		f && (r.current?.focus(), r.current?.select());
	}, []);
	let v = (e) => {
		let n = e.currentTarget, r = n.value, o = i, l = s, u = !1;
		for (;;) {
			let e = a ? yw(r, o) : null;
			if (e?.range) {
				o = e.range, r = e.rest, u = !0;
				continue;
			}
			let t = c ? ps(r, l) : null;
			if (t?.states) l = t.states, r = t.rest, u = !0;
			else break;
		}
		let d = r.trimStart();
		(u || d !== r) && (o !== i && a?.(o), l !== s && c?.(l), r = d, n.value = r), t(r);
	}, y = a ? Sw(e) : null, b = !!y, x = !!a && (ED(e) || b), S = x ? b && y ? TO(y, o, d) : DD(e, SO(d)) : [], C = x && !b ? e.replace(/^\//, "").trim() : "", w = !S.length && C && g ? [xO(C)] : S, [T, E] = U(0);
	W(() => E(0), [e]);
	let D = K(null), [O, k] = U({
		above: !1,
		below: !1
	}), A = () => {
		let e = D.current, t = e ? {
			above: e.scrollTop > 0,
			below: e.scrollTop + e.clientHeight < e.scrollHeight - 1
		} : {
			above: !1,
			below: !1
		};
		k((e) => e.above === t.above && e.below === t.below ? e : t);
	};
	G(A), G(() => {
		let e = D.current;
		e && (T === 0 ? e.scrollTop = 0 : T === w.length - 1 ? e.scrollTop = e.scrollHeight : rm(e, e.querySelector(".modifier[data-active]")));
	}, [T, e]);
	let [j, M] = U(null);
	W(() => {
		y || M(null);
	}, [!!y]);
	let N = b ? w[T]?.width?.value : o, P = a && N !== void 0 ? Cw(e, N) : null, ee = (n) => {
		let o = w[n];
		o && (o.width ? (a?.(yw(`${o.width.end}-${o.width.value} `, i).range), t("")) : o.used ? (c?.(o.used.states), a?.(o.used.widths ?? null), h && V(h) !== V(o.used.condition) && _?.force(h, !1), g?.(o.used.condition ?? null), t("")) : o.state ? (c?.(ps(o.insert, s).states ?? s), t("")) : o.chip ? (a?.(o.chip === "base" ? {} : o.chip), t("")) : o.words === void 0 ? (M(e), t(o.insert)) : (h && _?.force(h, !1), g?.(sr(o.words)), t("")), r.current?.focus());
	}, I = (r) => {
		let o = r.currentTarget;
		if (x) {
			if (r.key === "ArrowDown" || r.key === "ArrowUp") {
				r.preventDefault(), w.length && E((e) => (e + (r.key === "ArrowDown" ? 1 : -1) + w.length) % w.length);
				return;
			}
			if ((r.key === "Enter" || r.key === "Tab" && !r.shiftKey) && w.length) {
				r.preventDefault(), ee(T);
				return;
			}
			if (r.key === "Escape") {
				r.preventDefault(), r.stopPropagation(), t(b && j !== null ? j : ""), M(null);
				return;
			}
		}
		r.key === "Tab" && !r.shiftKey && P ? (r.preventDefault(), a?.(yw(`${e}${P} `, i).range), t("")) : r.key === "Backspace" && (h || s.length || i) && o.selectionStart === 0 && o.selectionEnd === 0 ? (r.preventDefault(), h ? (_?.force(h, !1), g?.(null)) : s.length ? c?.(s.slice(0, -1)) : a?.(null)) : n?.(r);
	}, te = !!i && o !== void 0 && !Tw(i, o);
	return /* @__PURE__ */ q("div", {
		class: "property-search",
		"data-pills": i || s.length || h ? "" : void 0,
		children: [
			(i || s.length > 0 || !!h) && /* @__PURE__ */ q("div", {
				class: "pills",
				children: [
					/* @__PURE__ */ q("button", {
						type: "button",
						class: "pill pill-toggle",
						"data-pill": "default",
						"data-off": !l || void 0,
						"aria-pressed": l,
						title: "Edits without the modifier",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => u?.(!0),
						children: "default"
					}),
					/* @__PURE__ */ q("span", {
						class: "pill",
						"data-pill": "modifiers",
						"data-off": l || void 0,
						"data-outside": te && !l || void 0,
						children: [/* @__PURE__ */ q("button", {
							type: "button",
							class: "pill-label pill-switch",
							"aria-pressed": !l,
							title: te ? `The window (${o}px) is outside this modifier` : i === "all" ? "One value at every width" : "Edits with this modifier",
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => u?.(!1),
							children: wO(i, s, h)
						}), /* @__PURE__ */ q("button", {
							type: "button",
							class: "pill-remove",
							"aria-label": `No ${wO(i, s, h)}`,
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => {
								a?.(null), c?.([]), h && _?.force(h, !1), g?.(null), r.current?.focus();
							},
							children: /* @__PURE__ */ q(J, { name: "close-small" })
						})]
					}),
					h && _ && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("span", {
						class: "pill-separator",
						"aria-hidden": "true"
					}), /* @__PURE__ */ q(CO, {
						condition: h,
						history: _,
						elements: p ? [p, ...m] : m
					})] })
				]
			}),
			/* @__PURE__ */ q("div", {
				class: "field",
				children: [/* @__PURE__ */ q("input", {
					ref: r,
					class: "input",
					type: "search",
					"aria-label": "Add a property",
					placeholder: "Add a property, or / for modifiers",
					role: "combobox",
					list: void 0,
					"aria-expanded": x,
					"aria-controls": x ? "pilot-modifiers" : void 0,
					"aria-activedescendant": x && w[T] ? `pilot-modifier-${w[T].id}` : void 0,
					value: e,
					onInput: v,
					onKeyDown: I
				}), P && /* @__PURE__ */ q("span", {
					class: "suggestion",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ q("span", {
						class: "typed",
						children: e
					}), P]
				})]
			}),
			x && /* @__PURE__ */ q("div", {
				class: "modifiers-frame",
				children: [
					/* @__PURE__ */ q("div", {
						ref: D,
						class: "modifiers",
						id: "pilot-modifiers",
						role: "listbox",
						"aria-label": b ? "Widths" : "Modifiers",
						"data-list": b ? "widths" : void 0,
						onScroll: A,
						children: w.length ? w.map((e, t) => /* @__PURE__ */ q("div", {
							id: `pilot-modifier-${e.id}`,
							class: "modifier",
							"data-used": !!e.used || void 0,
							"data-window": e.width?.window || void 0,
							role: "option",
							"aria-selected": t === T,
							"data-active": t === T || void 0,
							onPointerEnter: () => E(t),
							onMouseDown: (e) => e.preventDefault(),
							onClick: () => ee(t),
							children: [
								/* @__PURE__ */ q("span", {
									class: "modifier-name",
									children: e.name
								}),
								/* @__PURE__ */ q("span", {
									class: "modifier-syntax",
									children: e.syntax
								}),
								/* @__PURE__ */ q("span", {
									class: "modifier-description",
									children: e.description
								})
							]
						}, e.id)) : /* @__PURE__ */ q("div", {
							class: "modifier-none",
							children: b ? "Any width: type it, then a space" : "No modifier matches"
						})
					}),
					/* @__PURE__ */ q("div", {
						class: "fade",
						"data-edge": "top",
						"data-shown": O.above || void 0,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ q("div", {
						class: "fade",
						"data-edge": "bottom",
						"data-shown": O.below || void 0,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ q(em, { target: D })
				]
			})
		]
	});
}
var yO = [], bO = [];
function xO(e) {
	return {
		id: "create",
		name: "Create modifier",
		syntax: "",
		description: fr(sr(e)) ? "CSS, previewed as written" : "Use natural language to describe when",
		insert: "",
		words: e
	};
}
function SO(e) {
	let t = new Set(e.filter((e) => e.used && !e.used.widths && !e.used.condition && e.used.states.length === 1).map((e) => e.used?.states[0]));
	return [...e, ...TD.filter((e) => !e.state || !t.has(e.state))];
}
function CO({ condition: e, history: t, elements: n }) {
	let [r, i] = U(() => t.forced(e));
	W(() => i(t.forced(e)), [e]), W(() => {
		t.forced(e) && t.force(e, !0, n);
	}, [e, ...n]);
	let a = (r) => {
		t.force(e, r, n), i(r);
	};
	return /* @__PURE__ */ q("label", {
		class: "pill-force",
		onMouseDown: (e) => e.preventDefault(),
		onClick: (e) => {
			e.target.tagName !== "INPUT" && (e.preventDefault(), a(!r));
		},
		children: [/* @__PURE__ */ q("span", {
			class: "force-box",
			children: [/* @__PURE__ */ q("input", {
				type: "checkbox",
				checked: r,
				onChange: (e) => a(e.currentTarget.checked)
			}), r && /* @__PURE__ */ q(J, { name: "check" })]
		}), /* @__PURE__ */ q("span", {
			class: "force-label",
			children: "force state"
		})]
	});
}
function wO(e, t, n) {
	let r = gw(e), i = [...e === "all" ? ["all-widths"] : hw(e) ? ["base"] : r ? [r.min === void 0 ? "" : `from-${r.min}`, r.max === void 0 ? "" : `to-${r.max}`].filter(Boolean) : [], ...t].join(":");
	return n ? [i, cr(n)].filter(Boolean).join(" · ") : i;
}
function TO(e, t, n) {
	let { end: r } = e, i = e.digits ?? "", a = [];
	t !== void 0 && a.push({
		id: "width-window",
		name: "Window width",
		description: "The width you're looking at now",
		syntax: `${r}-${t}`,
		insert: "",
		width: {
			end: r,
			value: t,
			window: !0
		}
	});
	let o = TD.find((e) => e.chip === "base"), s = !i && o ? {
		...o,
		id: "width-base",
		name: r === "from" ? "0px" : "∞",
		description: "No breakpoint"
	} : null;
	s && r === "from" && a.push(s);
	for (let e of Ga()) {
		let t = r === "from" ? e : e - 1, i = n.filter((e) => r === "from" ? e.used?.widths?.min === t : e.used?.widths?.max === t);
		a.push({
			id: `width-${t}`,
			name: r === "from" ? `${e}px` : `Below ${e}px`,
			description: i.length ? i.map((e) => e.used?.states.length ? `${e.used.states.join(":")}: ${e.description}` : e.description).join(" · ") : "A breakpoint of the page",
			syntax: `${r}-${t}`,
			insert: "",
			width: {
				end: r,
				value: t
			},
			...i.length && { used: { states: [] } }
		});
	}
	return s && r === "to" && a.push(s), a.filter((e) => !e.width || String(e.width.value).startsWith(i));
}
// src/ui/components/PropertyDialog/PropertyDialog.tsx
var EO = 8, DO = 1e3, OO = { maxHeight: null };
function kO({ element: e, others: t = [], anchor: n, placeBy: r, veiled: i = !1, editors: a = rw, initialQuery: o = "", listAll: s = !1, onQueryChange: c, history: l, onClose: u, onInspect: d, onEditing: f, onReach: p, widths: m = null, onWidthsChange: h, states: g = AO, defaultState: _ = !1, onDefaultStateChange: v, onStatesChange: y, condition: b = null, onConditionChange: x, autoFocus: S = !0, viewportWidth: C, widthPick: w }) {
	let [T, E] = U(o), D = Ff(() => a.filter((t) => !t.appliesTo || t.appliesTo(e)), [a, e]), [O] = U(() => new DT()), k = l ?? O, A = C ?? window.innerWidth, j = _ ? AO : g, M = _ ? null : m, N = _ ? null : b, P = V(N), ee = j.join(","), I = !T.trim(), te = Ff(() => I ? s ? jO(e, D, k) : VO(e, D, k, j, M, A, N) : [], [
		e,
		I,
		s,
		s ? NO(e, D, k) : "",
		ee,
		JSON.stringify(M),
		P
	]), ne = !!Sw(T), L = I ? te : ne || ED(T) ? [] : aw(T, D), re = L.map((e) => e.id).join(","), ie = K(null), [R, z] = U(null), ae = (e) => {
		E(e), z(null), c?.(e);
	}, oe = K(w);
	W(() => {
		if (!w || w === oe.current) return;
		oe.current = w;
		let e = xw(T);
		e ? (h?.(yw(`${e.end}-${w.width} `, m).range), ae("")) : h?.(ww(m, w.width, w.shift));
	}, [w]);
	let se = (e, t) => {
		let n = e + t;
		if (n < 0 || n >= L.length) return Ue();
		z({
			index: n,
			request: {
				query: T.trim().toLowerCase(),
				edge: t === 1 ? "first" : "last"
			}
		});
	}, [ce, le] = U("search"), [ue, de] = U(null);
	W(() => de(null), [re]);
	let [fe, pe] = U({}), me = (e) => (t) => pe((n) => {
		if (!t && !(e in n)) return n;
		let r = { ...n };
		return t ? r[e] = t : delete r[e], r;
	}), he = Object.values(fe).flat();
	G(() => {
		d?.(he.length ? he : null);
	}, [he.map((e) => `${e.box}-${"side" in e ? e.side : ""}`).join(",")]);
	let [ge, _e] = U(null), [ve, ye] = U(null), be = K(!1), xe = K(null), Se = K(void 0), Ce = ge ?? ve;
	W(() => f?.(Ce), [Ce]), W(() => () => {
		clearTimeout(Se.current), f?.(null);
	}, []);
	let we = (e) => {
		be.current || (clearTimeout(Se.current), ye(e), Se.current = setTimeout(() => ye(null), DO));
	}, Te = (e) => {
		let t = e.target instanceof Element ? e.target : null, n = t?.closest(".scrub-handle") ? t.closest(".editor[data-editor]")?.dataset.editor ?? null : null;
		if (!n || e.button !== 0) return;
		be.current = !0, clearTimeout(Se.current), ye(null), _e(n);
		let r = () => {
			be.current = !1, _e(null), window.removeEventListener("pointerup", r, !0), window.removeEventListener("pointercancel", r, !0);
		};
		window.addEventListener("pointerup", r, !0), window.addEventListener("pointercancel", r, !0);
	}, [Ee, De] = U(null), [, Oe] = Pf((e) => e + 1, 0), ke = (e) => {
		let t = e.composedPath()[0]?.closest?.(".property-label");
		if (!t || t.closest(".property-panel")) return;
		let n = t.closest("[data-row]")?.dataset.row ?? t.closest(".editor[data-editor]")?.dataset.editor, r = n ? HO(D, n) : void 0;
		r && (e.preventDefault(), De({
			x: e.clientX,
			y: e.clientY,
			editor: r
		}));
	}, Ae = (t) => {
		let n = [...t.properties, ...t.reads ?? []].filter((e) => !Ii(e));
		return gO(n, UO(e, n, k, j, M, A, N));
	}, je = () => {
		let n = mO();
		if (!n) return;
		let r = {};
		for (let i of [e, ...t]) for (let [e, t] of n) ZD(k, i, e, t, r, {
			chip: M,
			states: j,
			condition: N,
			width: A
		});
		Oe(0);
	}, [Me, Ne] = U(null), Pe = (e) => {
		let t = e.target;
		t === ie.current ? le("search") : t?.closest(".editor") && le("editor"), Ne(t?.closest(".editor[data-editor]")?.dataset.editor ?? null);
	}, Fe = (e) => {
		e.relatedTarget instanceof Element && Ke.current?.contains(e.relatedTarget) || Ne(null);
	}, Ie = Me ? L.find((e) => e.id === Me) : void 0, Le = !!Ie && uw(Ie).some((t) => {
		let n = Hl(e, t);
		return n?.source === "inline" && n.important;
	}), Re = Ce ?? Me, ze = Re ? HO(L, Re) : void 0, Be = ze && !N && !ek(ze) ? GO(e, ze, k, j, M, A) : null, Ve = Be ? JSON.stringify(Be) : "", He = ze && t.length && !N ? YD([e, ...t], uw(ze), M, j, A, k) : null;
	W(() => p?.(Be), [Ve]), W(() => () => p?.(null), []);
	let Ue = () => {
		ie.current?.focus(), ie.current?.select();
	}, We = (e) => {
		(e.key === "Tab" && !e.shiftKey || e.key === "Enter") && (e.preventDefault(), L.length && z({
			index: 0,
			request: { query: T.trim().toLowerCase() }
		}));
	}, Ge = (e) => {
		e.key === "Escape" && (e.preventDefault(), e.target === ie.current ? T ? ae("") : u?.() : Ue());
	}, Ke = K(null), qe = K(null), Je = (e, t) => {
		let n = qe.current?.querySelector(`.editor[data-editor="${CSS.escape(e.id)}"]`);
		if (!n) return;
		let r = [...e.properties, ...e.reads ?? []], i = (e.embeds ?? []).filter((e) => uw(e).some((e) => t.includes(e))), a = !e.embeds?.length || t.some((e) => r.includes(e)) ? [n] : i.flatMap((e) => [...n.querySelectorAll(`[data-row="${CSS.escape(e.id)}"]`)]), o = (e) => {
			let n = [...e.querySelectorAll(".row-labels > span, .property-label")].filter((e) => !e.querySelector(".row-labels")).filter((e) => t.includes(e.textContent?.trim() ?? ""));
			return n.length ? n : [...e.querySelectorAll(".property-label")];
		};
		for (let e of a.flatMap(o)) e.removeAttribute("data-updated"), e.offsetWidth, e.setAttribute("data-updated", ""), e.addEventListener("animationend", () => e.removeAttribute("data-updated"), { once: !0 });
	}, [Ye, Xe] = U({
		width: 0,
		height: 0
	});
	G(() => {
		let e = Ke.current?.offsetWidth ?? 0, t = Ke.current?.offsetHeight ?? 0;
		(e !== Ye.width || t !== Ye.height) && Xe({
			width: e,
			height: t
		});
	});
	let { width: Ze, height: Qe } = Ye, $e = document.documentElement.clientWidth, et = window.innerHeight, B = uO(!n.at), [tt, nt] = U(null), rt = r ?? e, it = K(rt);
	G(() => {
		if (it.current !== rt && (it.current = rt, tt)) return nt(null);
		if (tt || !Ke.current) return;
		let e = rt.isConnected ? JE(rt) : n;
		nt(tO(rt) ?? FO(e, Ke.current.offsetWidth, $e, B));
	}), W(() => {
		let e = () => {
			rO(), nt(null);
		};
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []);
	let at = tt ?? tO(rt) ?? FO(n, Ze, $e, B), ot = lO(Ke.current), { left: st, top: ct } = RO(at, {
		width: Ze,
		height: Qe
	}, {
		width: $e,
		height: et
	}, B, ot), lt = IO(st, Ze, {
		width: $e,
		height: et
	}, ot);
	G(() => {
		if (!tt) return;
		let e = BO(tt, {
			width: Ze,
			height: Qe
		}, {
			width: $e,
			height: et
		}, B, ot);
		e !== tt && nt(e);
	}, [Qe]);
	let ut = K(null), [dt, ft] = U(null), pt = (e) => {
		e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId);
	}, mt = (e) => {
		e.button === 0 && (pt(e), ut.current = {
			x: e.clientX,
			y: e.clientY,
			from: {
				left: st + B.x,
				top: ct + B.y
			}
		}, ft("move"));
	}, ht = (e) => {
		let t = ut.current;
		if (!t) return;
		let n = RO({
			left: t.from.left + e.clientX - t.x,
			top: t.from.top + e.clientY - t.y
		}, {
			width: Ze,
			height: Qe
		}, {
			width: $e,
			height: et
		}, B, ot), r = {
			left: n.left + B.x,
			top: n.top + B.y
		};
		nt(r), nO(rt, r);
	}, gt = K(null), [_t, vt] = U(OO.maxHeight), yt = (e) => {
		e.button === 0 && (pt(e), gt.current = {
			y: e.clientY,
			from: Qe
		}, ft("resize"));
	}, bt = (e) => {
		let t = gt.current;
		if (!t) return;
		let n = lt.bottom - EO - ct;
		vt(OO.maxHeight = Math.round(Math.max(200, Math.min(t.from + e.clientY - t.y, n))));
	}, xt = () => {
		ut.current = null, gt.current = null, ft(null);
	};
	return /* @__PURE__ */ q(uD, {
		at: zO(at, {
			left: st,
			top: ct
		}, B),
		children: [/* @__PURE__ */ q("div", {
			ref: Ke,
			class: "property-dialog surface",
			style: {
				left: X(st),
				top: X(ct),
				maxHeight: X(Math.min(_t ?? Infinity, LO(lt)))
			},
			role: "dialog",
			"aria-label": "Edit properties",
			"data-dragging": dt || void 0,
			"data-veiled": i || void 0,
			onKeyDown: Ge,
			onFocusIn: Pe,
			onFocusOut: Fe,
			onPointerDown: Te,
			onContextMenu: ke,
			children: [
				/* @__PURE__ */ q("div", {
					class: "drag-handle",
					"aria-hidden": "true",
					onPointerDown: mt,
					onPointerMove: ht,
					onPointerUp: xt,
					onPointerCancel: xt,
					children: /* @__PURE__ */ q(J, { name: "grip" })
				}),
				/* @__PURE__ */ q(vO, {
					value: T,
					onChange: ae,
					onKeyDown: We,
					inputRef: ie,
					widths: m,
					onWidthsChange: h,
					states: g,
					onStatesChange: y,
					defaultState: _,
					onDefaultStateChange: v,
					used: ED(T) || ne ? OD(e, k, t) : void 0,
					viewportWidth: C,
					autoFocus: S,
					element: e,
					others: t,
					condition: b,
					onConditionChange: x,
					history: k
				}),
				L.length > 0 && /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("div", {
					class: "properties-frame",
					children: [
						/* @__PURE__ */ q("div", {
							class: "properties",
							ref: qe,
							children: (() => {
								let n = xe.current && performance.now() - xe.current.at < XO ? xe.current.id : null, r = k.changes();
								return L.map((i, a) => {
									let o = I ? zx(i.id) : void 0, s = L[a - 1], c = !!o && (!s || zx(s.id) !== o);
									return /* @__PURE__ */ q(F, { children: [
										c && s && /* @__PURE__ */ q("div", {
											class: "group-divider",
											"aria-hidden": "true"
										}),
										c && /* @__PURE__ */ q("div", {
											class: "group-label",
											children: o
										}),
										/* @__PURE__ */ q("div", {
											class: "editor",
											"data-editor": i.id,
											children: /* @__PURE__ */ q(ZO, {
												quiet: !!n && n !== i.id,
												changes: r,
												index: a,
												count: L.length,
												editor: i,
												element: e,
												others: t,
												history: k,
												widths: M,
												width: A,
												states: j,
												condition: N,
												query: T,
												focusRequest: R?.index === a ? R.request : void 0,
												onReturnToSearch: Ue,
												onTabOut: (e) => se(a, e),
												onHint: de,
												onInspect: me(i.id),
												onChanged: () => {
													xe.current = {
														id: i.id,
														at: performance.now()
													}, we(i.id);
												},
												onResized: (e) => Je(i, e)
											})
										})
									] }, i.id);
								});
							})()
						}),
						/* @__PURE__ */ q("div", {
							class: "fade",
							"data-edge": "top",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ q("div", {
							class: "fade",
							"data-edge": "bottom",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ q(em, { target: qe })
					]
				}), /* @__PURE__ */ q("footer", {
					class: "footer",
					"data-area": ue ? "editor-hint" : ce,
					"aria-live": "polite",
					children: ue ?? (Le ? /* @__PURE__ */ q(YO, {}) : He ? /* @__PURE__ */ q(JO, { places: He }) : /* @__PURE__ */ q(qO, { area: ce }))
				})] }),
				!I && !L.length && !ED(T) && !ne && /* @__PURE__ */ q("div", {
					class: "properties-frame",
					children: /* @__PURE__ */ q("p", {
						class: "no-match",
						role: "status",
						children: [
							"No property matches “",
							T.trim(),
							"”"
						]
					})
				}),
				/* @__PURE__ */ q("div", {
					class: "resize-handle",
					"aria-hidden": "true",
					onPointerDown: yt,
					onPointerMove: bt,
					onPointerUp: xt,
					onPointerCancel: xt
				}),
				Ee && /* @__PURE__ */ q(fO, {
					x: Ee.x,
					y: Ee.y,
					onClose: () => De(null),
					items: (() => {
						let e = Ae(Ee.editor);
						return [
							{
								label: "Copy CSS",
								disabled: !e.length,
								onSelect: () => void _f(_O(e))
							},
							{
								label: "Copy properties",
								disabled: !e.length,
								onSelect: () => hO(e)
							},
							{
								label: "Paste properties",
								disabled: !mO(),
								onSelect: je
							}
						];
					})()
				})
			]
		}), /* @__PURE__ */ q("div", { class: "panel-layer" })]
	});
}
var AO = [];
function jO(e, t, n) {
	let r = t.filter((e) => e.properties.length > 0), i = MO(e, r, n);
	return Bx(r.filter((e) => !i.has(e.id)));
}
function MO(e, t, n) {
	let r = t.filter((e) => e.embeds?.length && e.properties.length), i = UO(e, r.map((e) => e.properties[0]), n);
	return new Set(r.flatMap((e) => Nx(e.id, i[e.properties[0]] ?? "")));
}
function NO(e, t, n) {
	let r = t.filter((e) => e.embeds?.length && e.properties.length).map((e) => e.properties[0]), i = UO(e, r, n);
	return r.map((e) => i[e]).join("|");
}
function PO(e, t, n, r) {
	let i = t?.find((e) => e === "before" || e === "after");
	if (!i || n === "content" || r === "") return !1;
	let a = getComputedStyle(e, `::${i}`).getPropertyValue("content").trim();
	return a === "" || a === "none" || a === "normal";
}
function FO(e, t, n, r) {
	let i = e.right + EO + t <= n ? e.right + EO : e.left - EO - t >= 0 ? e.left - EO - t : null;
	if (i !== null) return {
		left: i + r.x,
		top: e.top + r.y
	};
	let a = CD(new DOMRect(e.left, e.top, e.right - e.left, 0), 1, n), o = a.inside ? a.bottom + EO : e.top;
	return {
		left: n - EO - t + r.x,
		top: o + r.y
	};
}
function IO(e, t, n, r) {
	let i = {
		top: 0,
		bottom: n.height
	};
	return !r || t <= 0 || e + t <= r.left || e >= r.right ? i : (r.top + r.bottom) / 2 > n.height / 2 ? {
		top: 0,
		bottom: r.top
	} : {
		top: r.bottom,
		bottom: n.height
	};
}
function LO(e) {
	return Math.max(0, e.bottom - e.top - 16);
}
function RO(e, t, n, r, i) {
	let a = (e, t, n) => Math.round(Math.min(Math.max(t, e), Math.max(t, n))), o = a(e.left - r.x, EO, n.width - EO - t.width), s = IO(o, t.width, n, i);
	return {
		left: o,
		top: a(e.top - r.y, s.top + EO, s.bottom - EO - t.height)
	};
}
function zO(e, t, n) {
	return t.left === Math.round(e.left - n.x) && t.top === Math.round(e.top - n.y) ? n : null;
}
function BO(e, t, n, r, i) {
	let { left: a } = RO(e, t, n, r, i), o = IO(a, t.width, n, i), s = o.bottom - EO - t.height + r.y;
	return s < e.top ? {
		left: e.left,
		top: Math.max(s, o.top + EO + r.y)
	} : e;
}
function VO(e, t, n, r, i, a, o) {
	let s = WO(e, [...new Set(t.flatMap((e) => [...e.properties, ...(e.embeds ?? []).flatMap((e) => e.properties)]))].filter((e) => !Ii(e)), n, r, i, a, o), c = (t) => {
		if (Ii(t)) return !0;
		let { declared: i, at: a } = s[t];
		return n.removalOf(e, t, a, r, o) ? !1 : n.valueOf(e, t, a, r, o) !== null || !!i?.value && !Tl(i, t);
	}, l = t.filter((e) => e.properties.some(c) || e.listsEmbeds && (e.embeds ?? []).some((e) => e.properties.some(c))), u = new Set(l.flatMap((e) => e.embeds ?? []));
	return Bx(l.filter((e) => !u.has(e)));
}
function HO(e, t) {
	for (let n of e) {
		if (n.id === t) return n;
		let e = n.embeds && HO(n.embeds, t);
		if (e) return e;
	}
}
function UO(e, t, n, r, i, a = window.innerWidth, o) {
	let s = WO(e, t, n, r, i, a, o);
	return Object.fromEntries(t.map((t) => {
		let { declared: i, at: a } = s[t];
		return [t, n.removalOf(e, t, a, r, o) ? "" : n.valueOf(e, t, a, r, o) ?? i?.value ?? ""];
	}));
}
function WO(e, t, n, r, i, a, o) {
	return Object.fromEntries(t.map((t) => {
		let s = JD(e, t, i, r, a, n, o);
		return [t, {
			declared: o ? lu(e, t, o, r ?? [], s === "base" ? void 0 : s) : XD(e, t, s, r),
			at: s
		}];
	}));
}
function GO(e, t, n, r, i, a) {
	let o = uw(t), s = o.filter((e) => !ds(e).some((t) => t !== e && o.includes(t)));
	for (let t of s) {
		let o = i === "all" ? "all" : JD(e, t, i, r, a, n), s = GD(e, t, r, n, o === "all" ? void 0 : o);
		if (KD(s)) return {
			property: t,
			spans: s,
			target: o
		};
	}
	return null;
}
function KO(e, t, n, r, i, a, o) {
	let s = WO(e, t, n, r, i, a, o);
	return new Set(t.filter((t) => {
		let { declared: i, at: a } = s[t];
		return !n.removalOf(e, t, a, r, o) && n.valueOf(e, t, a, r, o) === null && Tl(i, t);
	}));
}
function qO({ area: e }) {
	return e === "editor" ? /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q("kbd", { children: "Enter" }),
		" to apply, ",
		/* @__PURE__ */ q("kbd", { children: "Esc" }),
		" to go back"
	] }) : /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q("kbd", { children: "Tab" }),
		" or ",
		/* @__PURE__ */ q("kbd", { children: "Enter" }),
		" to edit"
	] });
}
function JO({ places: e }) {
	return /* @__PURE__ */ q(F, { children: ["Widths differ: ", e.map((e) => `${e.place} on ${e.count}`).join(", ")] });
}
function YO() {
	return /* @__PURE__ */ q(F, { children: "The element's style attribute forces this value: the page won't show changes, the agent still makes them." });
}
var XO = 400, ZO = class extends I {
	signature = "";
	shouldComponentUpdate(e) {
		let t = this.props;
		return !(e.quiet && t.editor === e.editor && t.element === e.element && t.history === e.history && t.index === e.index && t.count === e.count && t.query === e.query && t.focusRequest === e.focusRequest && _w(t.widths, e.widths) && t.width === e.width && (t.states ?? []).join() === (e.states ?? []).join() && V(t.condition) === V(e.condition) && (t.others ?? []).length === (e.others ?? []).length && (t.others ?? []).every((t, n) => t === e.others?.[n]) && QO(e) === this.signature);
	}
	render() {
		this.signature = QO(this.props);
		let { quiet: e, index: t, count: n, changes: r, ...i } = this.props;
		return /* @__PURE__ */ q($O, { ...i });
	}
};
function QO({ editor: e, element: t, others: n = [], changes: r }) {
	let i = [t, ...n], a = uw(e), o = (e) => a.some((t) => t === e || ds(e).includes(t) || ds(t).includes(e));
	return r.filter((e) => i.includes(e.element) && o(e.property)).map((e) => `${i.indexOf(e.element)}:${e.property}:${e.value}:${e.removal?.from ?? ""}:${e.widths?.min}-${e.widths?.max}:${e.states?.join() ?? ""}:${V(e.condition)}`).join("|");
}
function $O({ editor: e, element: t, others: r = [], history: i, widths: a, width: o, states: s, condition: c, query: l, focusRequest: u, onReturnToSearch: d, onTabOut: f, onHint: p, onInspect: m, onChanged: h, onResized: g }) {
	let [, _] = Pf((e) => e + 1, 0);
	if (ek(e)) return /* @__PURE__ */ q(tk, {
		editor: e,
		element: t,
		others: r,
		history: i,
		query: l,
		focusRequest: u,
		onReturnToSearch: d,
		onTabOut: f,
		onHint: p,
		onChanged: () => {
			h?.(), _(0);
		}
	});
	let v = s?.find(n), y = getComputedStyle(t, v ? `::${v}` : null), b = uw(e), x = Object.fromEntries(b.map((e) => [e, y.getPropertyValue(e)])), S = [t, ...r], C = UO(t, b, i, s, a, o, c), w = /* @__PURE__ */ new Set();
	for (let e of r) {
		let t = UO(e, b, i, s, a, o, c);
		for (let e of b) t[e] !== C[e] && w.add(e);
	}
	for (let e of w) C[e] = "";
	let T = KO(t, b, i, s, a, o, c), E = WO(t, b, i, s, a, o, c), D = Object.fromEntries(Object.entries(E).map(([e, t]) => [e, t.declared?.value ?? ""])), O = new Set(b.filter((e) => i.setsItself(t, e, E[e].at, s, c))), k = JSON.stringify(C), A = K({
		width: o,
		values: k,
		declared: C
	});
	W(() => {
		let e = A.current;
		A.current = {
			width: o,
			values: k,
			declared: C
		}, e.width !== o && e.values !== k && g?.(b.filter((t) => e.declared[t] !== C[t]));
	}, [o, k]);
	let j = e.component;
	return /* @__PURE__ */ q(j, {
		element: t,
		values: x,
		declared: C,
		page: D,
		own: O,
		mixed: w,
		reset: T,
		onChange: (e, t, n) => {
			let r = n?.gesture ?? {};
			for (let l of S) PO(l, s, e, t) && ZD(i, l, "content", "\"\"", r, {
				chip: a,
				states: s,
				condition: c,
				width: o
			}), ZD(i, l, e, t, r, {
				chip: a,
				states: s,
				condition: c,
				width: o,
				again: n?.again
			});
			h?.(), _(0);
		},
		onRevert: (e, t) => {
			for (let n of S) i.revert(n, e, t);
			h?.(), _(0);
		},
		query: l,
		focusRequest: u,
		onReturnToSearch: d,
		onTabOut: f,
		onHint: p,
		onInspect: m
	});
}
function ek(e) {
	return e.properties.length > 0 && e.properties.every((e) => Ii(e));
}
function tk({ editor: e, element: t, others: n = [], history: r, query: i, focusRequest: a, onReturnToSearch: o, onTabOut: s, onHint: c, onChanged: l }) {
	let u = [t, ...n].filter(Li), d = (e, t) => {
		let n = Ii(t);
		return r.valueOf(e, t, "base") ?? Fi(e, n) ?? "";
	}, f = Object.fromEntries(e.properties.map((e) => [e, d(t, e)])), p = new Set(e.properties.filter((e) => u.some((t) => d(t, e) !== f[e])));
	for (let e of p) f[e] = "";
	let m = e.component;
	return /* @__PURE__ */ q(m, {
		element: t,
		values: {},
		declared: f,
		page: Object.fromEntries(e.properties.map((e) => [e, Fi(t, Ii(e)) ?? ""])),
		mixed: p,
		onChange: (e, t, n) => {
			let i = Ii(e), a = n?.gesture ?? {};
			for (let n of u) {
				let o = Fi(n, i);
				r.apply(n, e, t === o ? "" : t, a, o === null ? {} : { from: Pi(o) });
			}
			l();
		},
		query: i,
		focusRequest: a,
		onReturnToSearch: o,
		onTabOut: s,
		onHint: c
	});
}
// src/ui/components/JobList/JobList.tsx
function nk(e) {
	return e.changeSet.edits.reduce((e, t) => ({
		styles: e.styles + t.changes.length,
		texts: e.texts + (t.texts?.length ?? 0),
		images: (e.images ?? 0) + (t.attributes?.length ?? 0)
	}), {
		styles: 0,
		texts: 0,
		images: 0
	});
}
function rk(e) {
	return e.changeSet.request?.kind === "responsive" ? "Make responsive" : e.changeSet.request?.kind === "break-and-fix" ? "Break and fix" : e.changeSet.request?.kind === "accessible" ? "Make accessible" : e.changeSet.request?.kind === "comment" ? "Comment" : e.changeSet.request?.kind === "props" ? "Props" : Va(nk(e));
}
var ik = 60;
function ak(e) {
	let t = e.changeSet.request, n = nk(e), r = n.styles || n.texts || n.images ? `, with ${Va(n)}` : "";
	if (t?.kind === "comment") {
		let e = [...t.thread].reverse().find((e) => e.from === "designer")?.text.replace(/\s+/g, " ").trim() ?? "";
		return `${e ? `“${e.length > ik ? `${e.slice(0, 59)}…` : e}”` : "A comment"}${r}`;
	}
	return t?.kind === "props" ? `Props of ${t.component}` : t ? rk(e) : Va(n);
}
function ok(e, t = Date.now()) {
	let n = e ? Math.floor((t - Date.parse(e)) / 6e4) : 0;
	return n >= 1 ? ` · ${n} min` : "";
}
function sk(e) {
	return e.precheck ? e.changeSet.request?.kind === "accessible" ? "Pilot is auditing it" : "Pilot is stress-testing it" : e.status === "queued" ? "Queued" : e.status === "working" ? `${e.agent?.label ?? "The agent"} is ${e.changeSet.request ? "working" : "applying"}${ok(e.takenAt)}` : e.status === "cancelled" ? "Cancelled" : e.changeSet.request?.kind === "comment" || e.changeSet.request?.kind === "props" ? "Done" : e.changeSet.request?.kind === "accessible" ? e.checked ? "Done" : "Auditing it again" : e.changeSet.request?.kind === "break-and-fix" ? e.checked ? "Done" : "Stress-testing it again" : e.changeSet.request ? e.checked ? "Done" : "Checking widths" : e.checked ? "Applied" : "Checking the page";
}
// src/dom/componentTree.ts
function ck(e, t) {
	let n = [], r = (e, i, a) => {
		for (let o of e) {
			let e = o.children.length > 0, s = e && t.has(o.id);
			n.push({
				node: o,
				depth: i,
				expandable: e,
				expanded: s,
				path: a
			}), s && r(o.children, i + 1, [...a, o.id]);
		}
	};
	return r(e, 0, []), n;
}
function lk(e, t) {
	return e.roots.some((e) => e === t || e.contains(t));
}
function uk(e, t) {
	for (let n of e) if (lk(n, t)) return [n, ...uk(n.children, t)];
	return [];
}
function dk(e, t) {
	let n = uk(e, t);
	for (let e = n.length - 1; e >= 0; e--) if (n[e].roots.includes(t)) return n[e];
	return null;
}
function fk(e) {
	return e.roots.filter(Ht);
}
// src/ui/components/DomTree/DomTree.tsx
var pk = 260, mk = 8, hk = {
	spot: null,
	maxHeight: null,
	view: "dom"
};
function gk(e, t, n, r) {
	let i = e ?? {
		left: mk,
		top: Math.round(r ?? (n.height - t) / 2)
	};
	return {
		left: Math.max(mk, Math.min(i.left, n.width - pk - mk)),
		top: Math.max(mk, Math.min(i.top, n.height - t - mk))
	};
}
var _k = /* @__PURE__ */ new WeakMap(), vk = 1, yk = (e, t = "") => {
	let n = _k.get(e);
	return n || _k.set(e, n = vk++), `${n}${t}`;
};
function bk({ selected: e, also: t = [], pseudo: n = null, onHover: r, onSelect: i, onClose: a, veiled: o = !1 }) {
	let s = document.body, c = document.documentElement, [l, u] = U(() => e ? /* @__PURE__ */ new Set([
		c,
		s,
		...yn(e, s),
		e
	]) : /* @__PURE__ */ new Set([c, s])), [d, f] = Pf((e) => e + 1, 0), p = K(null), m = Ff(() => Oe(s), [d]), [h, g] = U(hk.view), _ = m ? h : "dom", v = (e) => g(hk.view = e), y = K(null), [b, x] = U(() => ({
		width: window.innerWidth,
		height: window.innerHeight
	})), [S, C] = U(0), [w, T] = U(hk.spot), [E, D] = U(hk.maxHeight);
	W(() => {
		let e = () => x({
			width: window.innerWidth,
			height: window.innerHeight
		});
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []);
	let O = gk(w, S, b);
	G(() => {
		let t = y.current?.offsetHeight ?? 0;
		if (t !== S && C(t), !t) return;
		let n = gk(w, t, b, w ? void 0 : e?.getBoundingClientRect().top);
		w && w.left === n.left && w.top === n.top || T(n);
	});
	let k = Math.min(E ?? Infinity, b.height - 16), A = K(null), j = K(null), [M, N] = U(null), P = (e) => {
		e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId);
	}, ee = (e) => {
		e.button === 0 && (P(e), A.current = {
			x: e.clientX,
			y: e.clientY,
			from: O
		}, N("move"));
	}, F = (e) => {
		let t = A.current;
		if (!t) return;
		let n = {
			left: t.from.left + e.clientX - t.x,
			top: t.from.top + e.clientY - t.y
		};
		T(hk.spot = gk(n, S, b));
	}, I = (e) => {
		e.button === 0 && (P(e), j.current = {
			y: e.clientY,
			from: S
		}, N("resize"));
	}, te = (e) => {
		let t = j.current;
		if (!t) return;
		let n = b.height - mk - O.top;
		D(hk.maxHeight = Math.round(Math.max(120, Math.min(t.from + e.clientY - t.y, n))));
	}, ne = () => {
		A.current = null, j.current = null, N(null);
	}, L = K(null);
	G(() => {
		let t = e === L.current;
		L.current = null, e && !t && u((t) => {
			let n = new Set(t);
			n.add(c), n.add(s);
			for (let t of yn(e, s)) n.add(t);
			return n.add(e), n;
		});
	}, [e]), W(() => {
		let e = 0, t = new MutationObserver(() => {
			cancelAnimationFrame(e), e = requestAnimationFrame(() => f(0));
		});
		return t.observe(s, {
			childList: !0,
			subtree: !0
		}), () => {
			t.disconnect(), cancelAnimationFrame(e);
		};
	}, []);
	let re = _ === "dom" ? fn(c, l, !0) : [], ie = (e, t) => re.findIndex((n) => n.element === e && (n.pseudo ?? null) === t), R = n && ie(e, n) >= 0 ? ie(e, n) : ie(e, null);
	G(() => {
		if (_ !== "dom") return;
		let e = p.current;
		rm(e, R < 0 ? null : e?.querySelector(`[data-index="${R}"] .tag`), "both");
	}, [
		R,
		e,
		_
	]);
	let z = (e, t) => u((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	}), ae = (e, t = null) => {
		L.current = e, i(e, { pseudo: t });
	}, oe = (e) => {
		e && xn(e) && ae(e.element, e.pseudo ?? null);
	}, se = (t) => {
		let n = L.current ?? e, r = re.findIndex((e) => !e.pseudo && e.element === n), i = r < 0 ? t : r, a = t >= i ? 1 : -1, o = [];
		for (let e = i; e !== t + a; e += a) {
			let t = re[e];
			t && xn(t) && !o.includes(t.element) && o.push(t.element);
		}
		return o;
	};
	return W(() => () => r(null), []), /* @__PURE__ */ q("div", {
		ref: y,
		class: "dom-tree",
		role: "dialog",
		"aria-label": "DOM tree",
		style: {
			left: X(O.left),
			top: X(O.top),
			maxHeight: X(k)
		},
		"data-dragging": M || void 0,
		"data-veiled": o || void 0,
		children: [
			/* @__PURE__ */ q("div", {
				class: "drag-handle",
				"aria-hidden": "true",
				onPointerDown: ee,
				onPointerMove: F,
				onPointerUp: ne,
				onPointerCancel: ne,
				children: /* @__PURE__ */ q(J, { name: "grip" })
			}),
			/* @__PURE__ */ q("div", {
				class: "header",
				children: [/* @__PURE__ */ q("div", {
					class: "views",
					children: [/* @__PURE__ */ q("button", {
						type: "button",
						class: "view",
						"aria-pressed": _ === "dom",
						onClick: () => v("dom"),
						children: "DOM"
					}), m && /* @__PURE__ */ q("button", {
						type: "button",
						class: "view",
						"aria-pressed": _ === "components",
						onClick: () => v("components"),
						children: "Components"
					})]
				}), /* @__PURE__ */ q("button", {
					type: "button",
					class: "close",
					"aria-label": "Close the DOM tree",
					title: "Close (Alt+D)",
					onClick: a,
					children: /* @__PURE__ */ q(J, { name: "close" })
				})]
			}),
			/* @__PURE__ */ q("div", {
				class: "frame",
				children: [
					_ === "components" && m ? /* @__PURE__ */ q(xk, {
						nodes: m,
						selected: e,
						also: t,
						listRef: p,
						onHover: r,
						onSelect: i,
						onClose: a
					}) : /* @__PURE__ */ q("div", {
						class: "rows",
						ref: p,
						role: "tree",
						tabIndex: 0,
						"aria-label": "Page elements",
						onKeyDown: (e) => {
							let t = re[R], n = (e, t) => {
								for (let n = e + t; n >= 0 && n < re.length; n += t) if (xn(re[n])) return re[n];
							};
							switch (e.key) {
								case "ArrowDown":
									oe(n(R, 1));
									break;
								case "ArrowUp":
									oe(n(R < 0 ? re.length : R, -1));
									break;
								case "ArrowRight":
									if (!t?.expandable) break;
									t.expanded ? oe(n(R, 1)) : z(t.element, !0);
									break;
								case "ArrowLeft":
									t?.expanded ? z(t.element, !1) : t?.pseudo ? ae(t.element) : t?.element.parentElement && t.element !== c && ae(t.element.parentElement);
									break;
								case "Escape":
									a();
									break;
								default: return;
							}
							e.preventDefault(), e.stopPropagation();
						},
						onPointerLeave: () => r(null),
						children: re.map((e, n) => /* @__PURE__ */ q("div", {
							class: "row",
							role: "treeitem",
							"aria-level": e.depth + 1,
							"aria-expanded": e.expandable ? e.expanded : void 0,
							"aria-selected": n === R || !e.pseudo && t.includes(e.element),
							"data-index": n,
							"data-pseudo": e.pseudo ? "" : void 0,
							style: { paddingLeft: X(8 + e.depth * 12) },
							onPointerEnter: () => r(e.element, e.pseudo),
							onClick: (t) => {
								xn(e) && (t.metaKey || t.ctrlKey ? (L.current = e.element, i(e.element, { add: !0 })) : t.shiftKey ? i(e.element, { range: se(n) }) : oe(e));
							},
							children: [/* @__PURE__ */ q("span", {
								class: "toggle",
								"data-open": e.expanded || void 0,
								"aria-hidden": "true",
								onClick: (t) => {
									e.expandable && (t.stopPropagation(), z(e.element, !e.expanded));
								},
								children: e.expandable && /* @__PURE__ */ q(J, { name: "chevron-down" })
							}), /* @__PURE__ */ q("span", {
								class: "label",
								children: [
									/* @__PURE__ */ q("span", {
										class: "tag",
										children: e.tag
									}),
									e.identifiers && /* @__PURE__ */ q("span", {
										class: "identifiers",
										children: e.identifiers
									}),
									e.details && /* @__PURE__ */ q("span", {
										class: "details",
										children: [
											"(",
											e.details,
											")"
										]
									}),
									e.text && /* @__PURE__ */ q("span", {
										class: "text",
										children: e.text
									})
								]
							})]
						}, yk(e.element, e.pseudo)))
					}),
					/* @__PURE__ */ q("div", {
						class: "fade",
						"data-edge": "top",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ q("div", {
						class: "fade",
						"data-edge": "bottom",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ q(em, { target: p }, `y-${_}`),
					/* @__PURE__ */ q(em, {
						target: p,
						axis: "x"
					}, `x-${_}`)
				]
			}),
			/* @__PURE__ */ q("div", {
				class: "resize-handle",
				"aria-hidden": "true",
				onPointerDown: I,
				onPointerMove: te,
				onPointerUp: ne,
				onPointerCancel: ne
			})
		]
	});
}
function xk({ nodes: e, selected: t, also: n, listRef: r, onHover: i, onSelect: a, onClose: o }) {
	let s = (t) => t ? uk(e, t).map((e) => e.id) : [], [c, l] = U(() => new Set(s(t))), u = K(null);
	G(() => {
		let e = t === u.current;
		u.current = null, t && !e && l((e) => /* @__PURE__ */ new Set([...e, ...s(t)]));
	}, [t]);
	let d = ck(e, c), f = t ? dk(e, t) : null, p = f ? d.findIndex((e) => e.node.id === f.id) : -1, m = t ? uk(e, t).at(-1) : void 0, h = p >= 0 ? p : m ? d.findIndex((e) => e.node.id === m.id) : -1, g = new Set(n.flatMap((t) => dk(e, t)?.id ?? []));
	G(() => {
		let e = r.current;
		rm(e, h < 0 ? null : e?.querySelector(`[data-index="${h}"] .tag`), "both");
	}, [h, t]);
	let _ = (e, t) => l((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	}), v = (e) => {
		let t = e ? fk(e.node) : [], n = t[0];
		n && (u.current = n, a(n, t.length > 1 ? { range: t } : void 0));
	}, y = (e) => {
		let t = p < 0 ? e : p, n = e >= t ? 1 : -1, r = [];
		for (let i = t; i !== e + n; i += n) for (let e of fk(d[i].node)) r.includes(e) || r.push(e);
		return r;
	};
	return /* @__PURE__ */ q("div", {
		class: "rows",
		ref: r,
		role: "tree",
		tabIndex: 0,
		"aria-label": "Page components",
		onKeyDown: (e) => {
			let t = p >= 0 ? p : h, n = d[t], r = (e, t) => {
				for (let n = e + t; n >= 0 && n < d.length; n += t) if (fk(d[n].node).length) return d[n];
			};
			switch (e.key) {
				case "ArrowDown":
					v(r(t, 1));
					break;
				case "ArrowUp":
					v(r(t < 0 ? d.length : t, -1));
					break;
				case "ArrowRight":
					if (!n?.expandable) break;
					n.expanded ? v(r(t, 1)) : _(n.node.id, !0);
					break;
				case "ArrowLeft":
					n?.expanded ? _(n.node.id, !1) : n?.path.length && v(d.find((e) => e.node.id === n.path.at(-1)));
					break;
				case "Escape":
					o();
					break;
				default: return;
			}
			e.preventDefault(), e.stopPropagation();
		},
		onPointerLeave: () => i(null),
		children: d.map((e, t) => /* @__PURE__ */ q("div", {
			class: "row",
			role: "treeitem",
			"aria-level": e.depth + 1,
			"aria-expanded": e.expandable ? e.expanded : void 0,
			"aria-selected": t === p || g.has(e.node.id),
			"data-index": t,
			style: { paddingLeft: X(8 + e.depth * 12) },
			onPointerEnter: () => i(e.node.roots[0] ?? null),
			onClick: (n) => {
				let r = fk(e.node);
				r[0] && (n.metaKey || n.ctrlKey ? (u.current = r[0], a(r[0], { add: !0 })) : n.shiftKey ? a(r[0], { range: y(t) }) : v(e));
			},
			children: [/* @__PURE__ */ q("span", {
				class: "toggle",
				"data-open": e.expanded || void 0,
				"aria-hidden": "true",
				onClick: (t) => {
					e.expandable && (t.stopPropagation(), _(e.node.id, !e.expanded));
				},
				children: e.expandable && /* @__PURE__ */ q(J, { name: "chevron-down" })
			}), /* @__PURE__ */ q("span", {
				class: "label",
				children: /* @__PURE__ */ q("span", {
					class: "tag",
					children: e.node.name
				})
			})]
		}, e.node.id))
	});
}
// src/ui/components/PropsList/PropsList.tsx
var Sk = 6;
function Ck(e) {
	let t = e.type === "options" && e.options?.length ? wk(e.options) : "", n = t || (e.type === "boolean" ? "true or false" : e.type === "number" ? "a number" : "text");
	return e.description ? t ? `${e.description}: ${t}` : e.description : n;
}
function wk(e) {
	let t = e.slice(0, Sk);
	return e.length > Sk ? `${t.join(", ")}…` : t.length > 1 ? `${t.slice(0, -1).join(", ")} or ${t.at(-1)}` : t[0] ?? "";
}
function Tk(e, t) {
	let n = e.type === "options" ? e.options?.find((e) => e !== String(t)) : e.type === "boolean" ? String(!(t ?? e.default ?? !1)) : void 0;
	return `${e.name}: ${n ?? "…"}`;
}
function Ek({ props: e, current: t }) {
	let n = (e) => t[e.name] ?? e.default, r = e[0];
	return /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q("ul", {
		class: "props-list",
		"aria-label": "Props",
		children: e.map((e) => /* @__PURE__ */ q("li", { children: [
			/* @__PURE__ */ q("code", { children: e.name }),
			n(e) !== void 0 && /* @__PURE__ */ q("span", {
				class: "prop-value",
				children: String(n(e))
			}),
			/* @__PURE__ */ q("span", {
				class: "prop-hint",
				children: Ck(e)
			})
		] }, e.name))
	}), r && /* @__PURE__ */ q("p", {
		class: "props-how",
		children: [
			"Reply ",
			/* @__PURE__ */ q("code", { children: Tk(r, n(r)) }),
			" to change ",
			e.length > 1 ? "one" : "it",
			"."
		]
	})] });
}
var Dk = [
	{
		id: "props",
		command: "props",
		name: "Props",
		description: "Change the component's props from a list",
		forComponent: !0,
		author: "Pilot"
	},
	{
		id: "responsive",
		command: "pilot-make-responsive",
		name: "pilot-make-responsive",
		description: "Make it work at every screen width"
	},
	{
		id: "break-and-fix",
		command: "pilot-break-and-fix",
		name: "pilot-break-and-fix",
		description: "Make it hold up with long text, many items and broken images"
	},
	{
		id: "accessible",
		command: "pilot-make-accessible",
		name: "pilot-make-accessible",
		description: "Fix contrast, names, focus and tap targets, without changing the layout"
	}
];
function Ok(e, t) {
	let n = e.slice(0, t), r = /(^|\s)\/([^\s/]*)$/.exec(n);
	return r ? {
		start: n.length - r[2].length - 1,
		query: r[2]
	} : null;
}
function kk(e, t) {
	let n = e.slice(0, t.start), r = e.slice(t.start + 1 + t.query.length);
	return n.trim() || (n = ""), n.endsWith(" ") && r.startsWith(" ") && (r = r.slice(1)), n || (r = r.trimStart()), {
		text: n + r,
		caret: n.length
	};
}
function Ak(e, t = {}) {
	let n = e.toLowerCase(), r = Dk.filter((e) => !e.forComponent || t.component);
	if (!n) return r;
	let i = (e) => [
		e.command,
		...e.name.toLowerCase().split(/[-_:.\s]+/),
		...e.command.split(/[-_:.\s]+/)
	], a = r.filter((e) => i(e).some((e) => e.startsWith(n))), o = r.filter((e) => !a.includes(e) && (e.command.includes(n) || e.name.toLowerCase().includes(n)));
	return [...a, ...o];
}
function jk(e) {
	return Dk.find((t) => t.id === e)?.command ?? e;
}
function Mk(e) {
	return Dk.find((t) => t.id === e)?.name ?? e;
}
function Nk(e, t) {
	let n = t.toLowerCase();
	if (!n) return [...e];
	let r = (e) => [e.toLowerCase(), ...e.toLowerCase().split(/[-_:.\s]+/)], i = e.filter((e) => r(e.name).some((e) => e.startsWith(n))), a = e.filter((e) => !i.includes(e) && e.name.toLowerCase().includes(n));
	return [...i, ...a];
}
// src/ui/components/CommentWidget/markdown.tsx
function Pk(e) {
	return Bk(e).map((e, t) => {
		switch (e.kind) {
			case "code": return /* @__PURE__ */ q("pre", { children: /* @__PURE__ */ q("code", { children: e.text }) }, t);
			case "list": {
				let n = e.items.map((e, t) => /* @__PURE__ */ q("li", { children: Wk(e) }, t));
				return e.start === void 0 ? /* @__PURE__ */ q("ul", { children: n }, t) : /* @__PURE__ */ q("ol", {
					start: e.start === 1 ? void 0 : e.start,
					children: n
				}, t);
			}
			case "heading": return /* @__PURE__ */ q("p", { children: /* @__PURE__ */ q("strong", { children: Wk(e.text) }) }, t);
			default: return /* @__PURE__ */ q("p", { children: Vk(e.text) }, t);
		}
	});
}
var Fk = /^\s*(```|~~~)/, Ik = /^\s*[-*+]\s+(.*)$/, Lk = /^\s*(\d+)[.)]\s+(.*)$/, Rk = /^\s*#{1,6}\s+(.*?)\s*#*\s*$/, zk = /^\s*>\s?/;
function Bk(e) {
	let t = [], n = e.replace(/\r\n?/g, "\n").split("\n"), r = [], i = () => {
		r.length && t.push({
			kind: "paragraph",
			text: r.join("\n")
		}), r = [];
	};
	for (let e = 0; e < n.length; e++) {
		let a = n[e], o = Fk.exec(a);
		if (o) {
			i();
			let r = [];
			for (e++; e < n.length && !n[e].trimStart().startsWith(o[1]); e++) r.push(n[e]);
			t.push({
				kind: "code",
				text: r.join("\n")
			});
			continue;
		}
		if (!a.trim()) {
			i();
			continue;
		}
		let s = Rk.exec(a);
		if (s) {
			i(), t.push({
				kind: "heading",
				text: s[1]
			});
			continue;
		}
		let c = Ik.exec(a), l = Lk.exec(a);
		if (c || l) {
			i();
			let r = c ? c[1] : l?.[2], a = t[t.length - 1];
			a?.kind === "list" && a.start === void 0 == !!c && n[e - 1]?.trim() ? a.items.push(r) : t.push(c ? {
				kind: "list",
				items: [r]
			} : {
				kind: "list",
				items: [r],
				start: Number(l?.[1])
			});
			continue;
		}
		let u = t[t.length - 1];
		!r.length && u?.kind === "list" && /^\s+/.test(a) && n[e - 1]?.trim() ? u.items[u.items.length - 1] += ` ${a.trim()}` : r.push(a.replace(zk, ""));
	}
	return i(), t;
}
function Vk(e) {
	return e.split("\n").flatMap((e, t) => t ? [/* @__PURE__ */ q("br", {}, `br${t}`), ...Wk(e)] : Wk(e));
}
var Hk = /`([^`]+)`|\*\*(.+?)\*\*|__(.+?)__|\*(?=\S)(.+?)(?<=\S)\*|\[([^\]]+)\]\(([^)\s]*)\)|(https?:\/\/[^\s<>`"]*[^\s<>`".,;:!?')\]])/g;
function Uk(e, t, n) {
	return /^https?:\/\/\S+$/i.test(e) ? /* @__PURE__ */ q("a", {
		href: e,
		target: "_blank",
		rel: "noopener noreferrer",
		children: t
	}, n) : null;
}
function Wk(e) {
	let t = [], n = 0;
	for (let r of e.matchAll(Hk)) {
		let i = r.index ?? 0;
		i > n && t.push(e.slice(n, i));
		let [, a, o, s, c, l, u, d] = r;
		a === void 0 ? o !== void 0 || s !== void 0 ? t.push(/* @__PURE__ */ q("strong", { children: Wk(o ?? s) }, i)) : c === void 0 ? d === void 0 ? t.push(Uk(u ?? "", Wk(l), i) ?? Wk(l)) : t.push(Uk(d, d, i) ?? d) : t.push(/* @__PURE__ */ q("em", { children: Wk(c) }, i)) : t.push(/* @__PURE__ */ q("code", { children: a }, i)), n = i + r[0].length;
	}
	return n < e.length && t.push(e.slice(n)), t;
}
// src/ui/components/CommentWidget/propLines.ts
var Gk = /^\s*([A-Za-z_$][\w$-]*)\s*:\s*(.*?)\s*,?\s*$/;
function Kk(e, t) {
	let n = {};
	for (let r of e.split("\n")) {
		let e = Gk.exec(r), i = e && t.find((t) => t.name === e[1]);
		if (!i) continue;
		let a = qk(i, e[2].replace(/^["'`](.*)["'`]$/, "$1"));
		a !== void 0 && (n[i.name] = a);
	}
	return n;
}
function qk(e, t) {
	if (t) return e.type === "boolean" ? /^(true|yes|on)$/i.test(t) ? !0 : !/^(false|no|off)$/i.test(t) && void 0 : e.type === "number" ? Number.isFinite(Number(t)) ? Number(t) : void 0 : e.type === "options" ? e.options?.find((e) => e.toLowerCase() === t.toLowerCase()) : t;
}
var Jk = {
	color: ["color", "colour"],
	font: ["font", "typeface"],
	shadow: ["shadow"],
	easing: ["easing"],
	time: ["duration"]
};
function Yk(e) {
	if (e.length < 3) return [];
	let t = e.replace(/s$/, "");
	return Object.entries(Jk).filter(([, n]) => n.some((n) => n.startsWith(e) || n === t)).map(([e]) => e);
}
function Xk({ tokens: e, breakpoints: t = [], components: n, elements: r }) {
	return [
		...e.map((e) => ({
			group: "Tokens",
			label: e.source?.name ?? e.name,
			insert: e.source?.name ?? e.name,
			detail: fh(e.value, e.kind),
			swatch: e.kind === "color" ? e.value : void 0,
			kind: e.kind,
			...e.source ? { tokenFile: {
				file: e.source.file,
				...e.source.line ? { line: e.source.line } : {}
			} } : {}
		})),
		...t.map((e) => ({
			group: "Tokens",
			label: `${e}px`,
			insert: `@${e}px`,
			detail: "breakpoint",
			breakpoint: e
		})),
		...n.map((e) => ({
			group: "Components",
			label: e.name,
			insert: `@${e.name}`,
			element: e.element
		})),
		...r.map((e) => ({
			group: "Elements",
			label: e.name,
			insert: `@${e.name}`,
			element: e.element
		}))
	];
}
function Zk(e, t) {
	let n = e.slice(0, t), r = /(^|\s)@([^\s@]*)$/.exec(n);
	return r ? {
		start: n.length - r[2].length - 1,
		query: r[2]
	} : null;
}
function Qk(e, t) {
	let n = (e) => e.toLowerCase().replace(/^(--|@)/, ""), r = n(t), i = Yk(r), a = i.length && r.endsWith("s") ? [r, r.slice(0, -1)] : [r], o = (e) => {
		let t = n(e.label);
		return a.some((e) => t.startsWith(e)) ? 0 : a.some((e) => t.includes(e)) ? 1 : (e.detail ?? "").toLowerCase().includes(r) || e.kind && i.includes(e.kind) ? 2 : -1;
	}, s = (e) => r ? e : e.slice(0, 5), c = [];
	for (let t of [
		"Tokens",
		"Components",
		"Elements"
	]) {
		let n = e.filter((e) => e.group === t).map((e) => ({
			o: e,
			rank: o(e)
		})).filter((e) => e.rank >= 0).sort((e, t) => e.rank - t.rank).map((e) => e.o);
		c.push(...s(n.filter((e) => e.breakpoint === void 0))), c.push(...s(n.filter((e) => e.breakpoint !== void 0)));
	}
	return c;
}
function $k(e, t, n) {
	let r = t.start + 1 + t.query.length, i = e.slice(r), a = i.startsWith(" ") ? n : `${n} `;
	return {
		text: e.slice(0, t.start) + a + i,
		caret: t.start + a.length + +!!i.startsWith(" ")
	};
}
function eA(e, t) {
	let n = new Set(t.filter((e) => e.group === "Components").map((e) => e.label));
	return e.filter((e) => !n.has(e.name)).map((e) => ({
		group: "Components",
		label: e.name,
		insert: `@${e.name}`,
		detail: e.file.includes("/") ? e.file.slice(0, e.file.lastIndexOf("/")) : e.file,
		source: {
			file: e.file,
			line: e.line
		}
	}));
}
function tA(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = (e) => {
		let r = t.find((t) => t.insert === e) ?? n.find((t) => t.insert === e);
		if (r) return r;
		let i = n.filter((t) => t.insert.toLowerCase() === e.toLowerCase());
		return i.length === 1 ? i[0] : void 0;
	};
	for (let t of e.matchAll(/(^|[\s(])(@[^\s@]+|--[\w-]+)/g)) {
		let e = t[2].replace(/[.,;:!?)"'’]+$/, "").replace(/['’]s$/, "");
		if (e.length < 2 || r.has(e)) continue;
		let n = i(e);
		n ? r.set(e, n) : e.startsWith("@") && r.set(e, {
			group: "Unlisted",
			label: e.slice(1),
			insert: e
		});
	}
	return [...r.values()];
}
function nA(e, t = []) {
	let n = [...new Set(t.map(i))].sort((e, t) => t.length - e.length);
	if (!n.length) return [{ text: e }];
	let r = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), a = [], o = 0;
	for (let t of e.matchAll(new RegExp(n.map(r).join("|"), "gi"))) t.index > o && a.push({ text: e.slice(o, t.index) }), a.push({
		text: t[0],
		mention: !0
	}), o = t.index + t[0].length;
	return o < e.length && a.push({ text: e.slice(o) }), a;
}
// src/ui/components/CommentWidget/CommentWidget.tsx
var rA = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌥ + Enter" : "Alt + Enter", iA = 0, aA = (e) => ({
	id: ++iA,
	file: e,
	url: o(e.name) === "image" ? URL.createObjectURL(e) : void 0
});
function oA({ name: e }) {
	return /* @__PURE__ */ q("span", {
		class: "file-type",
		children: (e.split(".").pop() ?? "").slice(0, 4).toUpperCase()
	});
}
function sA(e, t, n, r) {
	if (e) return n ? "Add details (optional), @ to mention" : "Add details (optional)";
	let i = `${t ? "Reply" : "Ask the agent"}${r ? ` (only when ${r})` : ""}`;
	return n ? `${i}, / for skills, @ to mention` : `${i}, or / for skills`;
}
var cA = 1500;
function lA({ text: e }) {
	let [t, n] = U("idle");
	return W(() => {
		if (t === "idle") return;
		let e = setTimeout(() => n("idle"), cA);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ q("button", {
		type: "button",
		class: "choice",
		"data-secondary": !0,
		onMouseDown: (e) => e.preventDefault(),
		onClick: () => {
			if (!navigator.clipboard) return n("failed");
			navigator.clipboard.writeText(e).then(() => n("copied"), () => n("failed"));
		},
		children: t === "copied" ? "Copied" : t === "failed" ? "Couldn't copy" : "Copy instructions"
	});
}
var uA = 6, dA = 120;
function fA({ element: e, anchor: t, placeBy: n, veiled: r = !1, thread: i, status: a, error: o, agentName: s, onSend: u, onResolve: d, onAdjust: f, onShowAdded: p, onClose: m, autoFocus: h = !0, agentOn: g = !0, mentions: _, projectComponents: v, skills: y, edits: b = {
	styles: 0,
	texts: 0
}, when: x, component: S, currentProps: C, initialText: w, onTextChange: T, onStop: E }) {
	let D = K(null), O = K(null), k = K(null), A = K(null), j = () => d?.(A.current?.getBoundingClientRect()), [M, N] = U(w ?? "");
	W(() => T?.(M), [M]);
	let [P, ee] = U(null), I = P ?? o, te = K(null), [ne, L] = U([]), re = (e) => {
		let t = [...e ?? []].filter((e) => c(e.name, e.type));
		t.length && L((e) => [...e, ...t.map(aA)]), O.current?.focus();
	}, ie = K(0), [R, z] = U(!1), ae = (e) => !!e.dataTransfer?.types.includes("Files"), oe = (e) => {
		ae(e) && (e.preventDefault(), ie.current += 1, z(!0));
	}, se = (e) => {
		ae(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"));
	}, ce = (e) => {
		ae(e) && (ie.current = Math.max(0, ie.current - 1), ie.current === 0 && z(!1));
	}, le = (e) => {
		ae(e) && (e.preventDefault(), ie.current = 0, z(!1), re(e.dataTransfer?.files ?? null));
	}, ue = (e) => {
		e.url && URL.revokeObjectURL(e.url), L((t) => t.filter((t) => t !== e)), O.current?.focus();
	}, de = K(ne);
	de.current = ne, W(() => () => de.current.forEach((e) => e.url && URL.revokeObjectURL(e.url)), []);
	let [fe, pe] = U({
		width: 0,
		height: 0
	});
	G(() => {
		let e = D.current?.offsetWidth ?? 0, t = D.current?.offsetHeight ?? 0;
		(e !== fe.width || t !== fe.height) && pe({
			width: e,
			height: t
		});
	});
	let me = document.documentElement.clientWidth, he = window.innerHeight, ge = uO(!t.at), [_e, ve] = U(null), ye = n ?? e, be = K(ye);
	G(() => {
		if (be.current !== ye && (be.current = ye, _e)) return ve(null);
		if (_e || !D.current) return;
		let e = ye.isConnected ? JE(ye) : t;
		ve(tO(ye) ?? FO(e, D.current.offsetWidth, me, ge));
	}), W(() => {
		let e = () => {
			rO(), ve(null);
		};
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []);
	let xe = _e ?? tO(ye) ?? FO(t, fe.width, me, ge), Se = lO(D.current), { left: Ce, top: we } = RO(xe, fe, {
		width: me,
		height: he
	}, ge, Se), Te = IO(Ce, fe.width, {
		width: me,
		height: he
	}, Se);
	G(() => {
		if (!_e) return;
		let e = BO(_e, fe, {
			width: me,
			height: he
		}, ge, Se);
		e !== _e && ve(e);
	}, [fe.height]);
	let Ee = K(null), [De, Oe] = U(!1), ke = (e) => {
		e.button === 0 && (e.preventDefault(), Ee.current = {
			x: e.clientX,
			y: e.clientY,
			from: {
				left: Ce + ge.x,
				top: we + ge.y
			}
		}, e.currentTarget.setPointerCapture?.(e.pointerId), Oe(!0));
	}, Ae = (e) => {
		let t = Ee.current;
		if (!t) return;
		let n = RO({
			left: t.from.left + e.clientX - t.x,
			top: t.from.top + e.clientY - t.y
		}, fe, {
			width: me,
			height: he
		}, ge, Se), r = {
			left: n.left + ge.x,
			top: n.top + ge.y
		};
		ve(r), nO(ye, r);
	}, je = () => {
		Ee.current = null, Oe(!1);
	};
	W(() => {
		let e = O.current;
		if (!h || !e) return;
		e.focus();
		let t = e.value.length;
		e.setSelectionRange(t, t), Re(t);
	}, []);
	let Me = i?.messages.length ?? 0, Ne = K(!0), [Pe, Fe] = U({
		above: !1,
		below: !1
	}), Ie = () => {
		let e = k.current;
		if (!e) return;
		let t = e.scrollHeight - e.scrollTop - e.clientHeight > 1;
		Ne.current = !t;
		let n = e.scrollTop > 0;
		Fe((e) => e.above === n && e.below === t ? e : {
			above: n,
			below: t
		});
	};
	G(() => {
		let e = k.current;
		if (!e) return;
		Ne.current = !0;
		let t = () => {
			Ne.current && (e.scrollTop = e.scrollHeight), Ie();
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		n.observe(e);
		for (let t of e.children) n.observe(t);
		return () => n.disconnect();
	}, [
		Me,
		a,
		!!I
	]), G(() => {
		let e = O.current;
		e && (e.style.height = "auto", e.style.height = X(Math.min(e.scrollHeight, dA)));
	}, [M]);
	let [Le, Re] = U(0), ze = K(null);
	G(() => {
		let e = O.current;
		ze.current !== null && e && (e.setSelectionRange(ze.current, ze.current), Re(ze.current), ze.current = null);
	}, [M]);
	let [Be, Ve] = U(null), [He, Ue] = U(null), We = Be || He ? null : Ok(M, Le), [Ge, Ke] = U(null);
	W(() => {
		We || Ke(null);
	}, [We?.start]);
	let [qe, Je] = U([]), Ye = !!We && Ge !== We.start;
	W(() => {
		if (!y || We && !Ye) return;
		let e = !0;
		return y().then((t) => e && Je(t), () => {}), () => {
			e = !1;
		};
	}, [Ye]);
	let Xe = We && Ye ? Ak(We.query, { component: !!S }) : [], Ze = We && Ye ? Nk(qe, We.query) : [], Qe = We?.query ? Ze : Ze.slice(0, uA), $e = Xe.length + Qe.length, et = $e > 0, [B, tt] = U(0);
	W(() => tt(0), [M]);
	let nt = K(null), [rt, it] = U({
		above: !1,
		below: !1
	}), at = () => {
		let e = nt.current, t = e ? {
			above: e.scrollTop > 0,
			below: e.scrollTop + e.clientHeight < e.scrollHeight - 1
		} : {
			above: !1,
			below: !1
		};
		it((e) => e.above === t.above && e.below === t.below ? e : t);
	};
	G(at), G(() => {
		let e = nt.current;
		if (!e) return;
		let t = e.querySelectorAll("[role=option]");
		B === 0 ? e.scrollTop = 0 : B === t.length - 1 ? e.scrollTop = e.scrollHeight : rm(e, e.querySelector("[role=option][data-active]"));
	}, [B, M]);
	let ot = /* @__PURE__ */ q(F, { children: [
		/* @__PURE__ */ q("div", {
			class: "menu-fade",
			"data-edge": "top",
			"data-shown": rt.above || void 0,
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ q("div", {
			class: "menu-fade",
			"data-edge": "bottom",
			"data-shown": rt.below || void 0,
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ q(em, { target: nt })
	] }), st = (e) => {
		if (!We) return;
		let t = Xe[e], n = t ? void 0 : Qe[e - Xe.length];
		if (!t && !n) return;
		t ? Ve(t.id) : n && Ue(n.name);
		let r = kk(M, We);
		ze.current = r.caret, N(r.text), O.current?.focus();
	}, ct = et || !_ ? null : Zk(M, Le), [lt, ut] = U(null), dt = !!ct && lt !== ct.start, ft = K(null);
	dt ? ft.current ||= _?.() ?? [] : ft.current = null;
	let [pt, mt] = U([]);
	W(() => {
		if (!dt || !v) return;
		let e = !0;
		return v().then((t) => e && mt(t), () => {}), () => {
			e = !1;
		};
	}, [dt]);
	let ht = (e) => [...e, ...eA(pt, e)], gt = ft.current && ht(ft.current);
	W(() => {
		ct || ut(null);
	}, [ct?.start]);
	let _t = dt && gt && ct ? Qk(gt, ct.query) : [], [vt, yt] = U([]), bt = (e) => {
		let t = _t[e];
		if (!t || !ct) return;
		let n = $k(M, ct, t.insert);
		yt((e) => [...e, t]), ze.current = n.caret, N(n.text), O.current?.focus();
	}, xt = () => {
		let e = O.current;
		e && Re(e.selectionStart ?? e.value.length);
	}, [St, Ct] = U(!0), wt = b.styles + b.texts + (b.images ?? 0), Tt = wt > 0 && St, [Et, Dt] = U(!1), Ot = [...i?.messages ?? []].reverse().find((e) => e.propList?.length)?.propList ?? [], kt = C?.() ?? {}, At = Ot.length ? Kk(M, Ot) : {}, jt = Be ? [] : Object.entries(At).filter(([e, t]) => String(t) !== String(kt[e])).map(([e, t]) => ({
		name: e,
		...e in kt ? { from: kt[e] } : {},
		to: t
	})), Mt = g && !Et && (!!M.trim() || ne.length > 0 || !!Be || !!He || Tt), Nt = async () => {
		if (!Mt) return;
		Dt(!0);
		let e = await u(M.trim(), ne.map((e) => e.file), Be ?? void 0, /@|--/.test(M) ? tA(M, vt, gt ?? ht(_?.() ?? [])) : [], Tt, jt, ...He ? [He] : []);
		if (Dt(!1), e !== !1) {
			if (typeof e == "object") return ee(e);
			ee(null), N(""), Ve(null), Ue(null), yt([]), Ct(!0);
			for (let e of ne) e.url && URL.revokeObjectURL(e.url);
			L([]), T?.(""), m();
		}
	}, Pt = async (e) => {
		if (!g || Et) return;
		Dt(!0);
		let t = await u(e, []);
		Dt(!1), t !== "sent" || M.trim() || ne.length || Be || He || m();
	}, Ft = (e) => {
		if (dt && ct && e.target === O.current) {
			let t = _t.length;
			if ((e.key === "ArrowDown" || e.key === "ArrowUp") && t) {
				e.preventDefault(), tt((n) => (n + (e.key === "ArrowDown" ? 1 : -1) + t) % t);
				return;
			}
			if ((e.key === "Enter" || e.key === "Tab" && !e.shiftKey) && !e.isComposing && t) {
				e.preventDefault(), bt(B);
				return;
			}
			if (e.key === "Escape") {
				e.preventDefault(), e.stopPropagation(), ut(ct.start);
				return;
			}
		}
		if (et && e.target === O.current) {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault(), $e && tt((t) => (t + (e.key === "ArrowDown" ? 1 : -1) + $e) % $e);
				return;
			}
			if ((e.key === "Enter" || e.key === "Tab" && !e.shiftKey) && !e.isComposing && $e) {
				e.preventDefault(), st(B);
				return;
			}
			if (e.key === "Escape" && We) {
				e.preventDefault(), e.stopPropagation(), Ke(We.start);
				return;
			}
		}
		let t = O.current;
		e.key === "Backspace" && (Be || He) && e.target === t && t?.selectionStart === 0 && t.selectionEnd === 0 ? (e.preventDefault(), Ve(null), Ue(null)) : e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), m()) : e.key !== "Enter" || e.isComposing || e.shiftKey || e.metaKey || e.ctrlKey || (e.preventDefault(), e.altKey ? j() : Nt());
	}, It = /* @__PURE__ */ q("button", {
		type: "button",
		class: "send",
		"aria-label": g ? "Send comment" : "Send comment: no agent connected",
		disabled: !Mt,
		onClick: () => void Nt(),
		children: /* @__PURE__ */ q(J, { name: "arrow-up" })
	});
	return /* @__PURE__ */ q(uD, {
		at: zO(xe, {
			left: Ce,
			top: we
		}, ge),
		children: /* @__PURE__ */ q("div", {
			ref: D,
			class: "comment-widget",
			style: {
				left: X(Ce),
				top: X(we),
				maxHeight: X(LO(Te))
			},
			role: "dialog",
			"aria-label": "Comment",
			"data-dragging": De || void 0,
			"data-veiled": r || void 0,
			"data-dropping": R || void 0,
			onKeyDown: Ft,
			onDragEnter: oe,
			onDragOver: se,
			onDragLeave: ce,
			onDrop: le,
			children: [
				R && /* @__PURE__ */ q("div", {
					class: "drop-overlay",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ q(J, { name: "attach-add" }), /* @__PURE__ */ q("span", { children: "Drop to attach" })]
				}),
				/* @__PURE__ */ q("div", {
					class: "drag-handle",
					"aria-hidden": "true",
					onPointerDown: ke,
					onPointerMove: Ae,
					onPointerUp: je,
					onPointerCancel: je,
					children: /* @__PURE__ */ q(J, { name: "grip" })
				}),
				(Me > 0 || a || I) && /* @__PURE__ */ q("div", {
					class: "messages-frame",
					children: [
						/* @__PURE__ */ q("div", {
							class: "messages",
							ref: k,
							onScroll: Ie,
							children: [i?.messages.map((e, t) => e.from === "designer" ? /* @__PURE__ */ q("div", {
								class: "message",
								children: [e.attachments?.length ? /* @__PURE__ */ q("ul", {
									class: "sent-images",
									"aria-label": "Attachments",
									children: e.attachments.map((e) => /* @__PURE__ */ q("li", {
										class: "attachment",
										title: e.name,
										children: e.thumb ? /* @__PURE__ */ q("img", {
											src: e.thumb,
											alt: e.name ?? "Image",
											draggable: !1
										}) : /* @__PURE__ */ q(oA, { name: e.name ?? e.id })
									}, e.id))
								}) : null, (e.text || e.action || e.skill || e.edits) && /* @__PURE__ */ q("p", { children: [
									e.edits ? /* @__PURE__ */ q("span", {
										class: "mention",
										children: Va(e.edits)
									}) : null,
									e.edits && (e.action || e.skill) ? " " : null,
									e.action && /* @__PURE__ */ q("span", {
										class: "mention",
										children: ["/", jk(e.action)]
									}),
									!e.action && e.skill && /* @__PURE__ */ q("span", {
										class: "mention",
										children: ["/", e.skill]
									}),
									(e.action || e.skill || e.edits) && e.text ? " " : null,
									nA(e.text, e.references).map((e, t) => e.mention ? /* @__PURE__ */ q("span", {
										class: "mention",
										children: e.text
									}, t) : e.text)
								] })]
							}, e.at + e.from) : /* @__PURE__ */ q("div", {
								class: "agent-reply",
								children: /* @__PURE__ */ q("div", {
									class: "message",
									"data-from": "agent",
									"aria-label": `${s ?? "Agent"}: ${e.text}`,
									children: [
										Pk(e.text),
										e.propList?.length ? /* @__PURE__ */ q(Ek, {
											props: e.propList,
											current: kt
										}) : null,
										e.choices?.length && t === Me - 1 ? /* @__PURE__ */ q("div", {
											class: "choices",
											role: "group",
											"aria-label": "Answers",
											children: e.choices.map((e) => /* @__PURE__ */ q("button", {
												type: "button",
												class: "choice",
												disabled: !g || Et,
												onMouseDown: (e) => e.preventDefault(),
												onClick: () => void Pt(e),
												children: e
											}, e))
										}) : null,
										(() => {
											let n = t === Me - 1 && !e.allow && !e.choices?.length && !e.propList && !e.early && !e.stopped, r = f && n && e.restyled, i = p && n && e.added?.length ? e.added : null;
											return r || i || e.allow ? /* @__PURE__ */ q("div", {
												class: "choices",
												children: [
													i && /* @__PURE__ */ q("button", {
														type: "button",
														class: "choice",
														"data-secondary": !0,
														onMouseDown: (e) => e.preventDefault(),
														onClick: () => p?.(i),
														children: "Show in DOM"
													}),
													r && /* @__PURE__ */ q("button", {
														type: "button",
														class: "choice",
														"data-secondary": !0,
														onMouseDown: (e) => e.preventDefault(),
														onClick: () => f?.(e.allCopies),
														children: "Edit manually"
													}),
													e.allow && /* @__PURE__ */ q(lA, { text: e.allow })
												]
											}) : null;
										})()
									]
								})
							}, e.at + e.from)), I ? /* @__PURE__ */ q("p", {
								class: "message",
								"data-from": "agent",
								"data-error": !0,
								role: "alert",
								children: [
									I.title,
									". ",
									I.detail,
									"."
								]
							}) : a && /* @__PURE__ */ q("p", {
								class: "message",
								"data-from": "agent",
								"data-pending": !0,
								role: "status",
								children: [a, "…"]
							})]
						}),
						/* @__PURE__ */ q("div", {
							class: "fade",
							"data-edge": "top",
							"data-on": Pe.above || void 0,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ q("div", {
							class: "fade",
							"data-edge": "bottom",
							"data-on": Pe.below || void 0,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ q(em, { target: k })
					]
				}),
				/* @__PURE__ */ q("div", {
					class: "composer",
					children: [
						(Be || He || wt > 0 && St) && /* @__PURE__ */ q("div", {
							class: "action-chip-row",
							children: [
								wt > 0 && St && /* @__PURE__ */ q("span", {
									class: "action-chip",
									"data-kind": "edits",
									title: Be || He ? "Sent first, then the skill" : "Your unsent edits go with the comment",
									children: [Va(b), /* @__PURE__ */ q("button", {
										type: "button",
										class: "action-remove",
										"aria-label": `Don't send the ${Va(b)} with the comment`,
										onClick: () => {
											Ct(!1), O.current?.focus();
										},
										children: /* @__PURE__ */ q(J, { name: "close-small" })
									})]
								}),
								Be && /* @__PURE__ */ q("span", {
									class: "action-chip",
									children: [/* @__PURE__ */ q("span", {
										class: "action-chip-label",
										children: Mk(Be)
									}), /* @__PURE__ */ q("button", {
										type: "button",
										class: "action-remove",
										"aria-label": `Remove ${Mk(Be)}`,
										onClick: () => {
											Ve(null), O.current?.focus();
										},
										children: /* @__PURE__ */ q(J, { name: "close-small" })
									})]
								}),
								He && /* @__PURE__ */ q("span", {
									class: "action-chip",
									"data-kind": "skill",
									title: He,
									children: [/* @__PURE__ */ q("span", {
										class: "action-chip-label",
										children: He
									}), /* @__PURE__ */ q("button", {
										type: "button",
										class: "action-remove",
										"aria-label": `Remove ${He}`,
										onClick: () => {
											Ue(null), O.current?.focus();
										},
										children: /* @__PURE__ */ q(J, { name: "close-small" })
									})]
								})
							]
						}),
						ne.length > 0 && /* @__PURE__ */ q("ul", {
							class: "attachments",
							"aria-label": "Attachments",
							children: ne.map((e) => /* @__PURE__ */ q("li", {
								class: "attachment",
								title: e.file.name,
								children: [e.url ? /* @__PURE__ */ q("img", {
									src: e.url,
									alt: e.file.name,
									draggable: !1
								}) : /* @__PURE__ */ q(oA, { name: e.file.name }), /* @__PURE__ */ q("button", {
									type: "button",
									class: "detach",
									"aria-label": `Remove ${e.file.name}`,
									onClick: () => ue(e),
									children: /* @__PURE__ */ q(J, { name: "close" })
								})]
							}, e.id))
						}),
						/* @__PURE__ */ q("div", {
							class: "field-frame",
							children: [/* @__PURE__ */ q("textarea", {
								ref: O,
								class: "field",
								"data-reply": Me > 0 || void 0,
								rows: 1,
								value: M,
								placeholder: sA(!!Be || !!He, Me > 0, !!_, x),
								"aria-label": "Comment",
								onInput: (e) => {
									let t = e.currentTarget;
									N(t.value), Re(t.selectionStart ?? t.value.length);
								},
								onKeyUp: (e) => {
									(e.key.startsWith("Arrow") || e.key === "Home" || e.key === "End") && xt();
								},
								onClick: xt,
								"aria-controls": et ? "pilot-actions" : dt ? "pilot-mentions" : void 0,
								"aria-activedescendant": et && Xe[B] ? `pilot-action-${Xe[B].id}` : et && Qe[B - Xe.length] ? `pilot-skill-${B - Xe.length}` : dt && _t[B] ? `pilot-mention-${B}` : void 0
							}), /* @__PURE__ */ q(em, { target: O })]
						}),
						dt && gt && /* @__PURE__ */ q("div", {
							class: "menu-frame",
							children: [/* @__PURE__ */ q("div", {
								ref: nt,
								class: "actions-menu",
								id: "pilot-mentions",
								role: "listbox",
								"aria-label": "Mention",
								onScroll: at,
								children: _t.length ? _t.map((e, t) => /* @__PURE__ */ q(F, { children: [e.group !== _t[t - 1]?.group && /* @__PURE__ */ q("div", {
									class: "mention-group",
									role: "presentation",
									children: e.group
								}), /* @__PURE__ */ q("div", {
									id: `pilot-mention-${t}`,
									class: "action-option mention-option",
									role: "option",
									"aria-selected": t === B,
									"data-active": t === B || void 0,
									onPointerEnter: () => tt(t),
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => bt(t),
									children: [
										e.swatch && /* @__PURE__ */ q("span", {
											class: "mention-swatch color-preview",
											style: { "--_color": e.swatch },
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ q("span", {
											class: "action-name",
											children: e.label
										}),
										e.detail && /* @__PURE__ */ q("span", {
											class: "action-description",
											children: e.detail
										})
									]
								})] }, e.group + e.label)) : /* @__PURE__ */ q("div", {
									class: "action-none",
									children: gt.length ? "Nothing matches" : "Nothing to mention on this page"
								})
							}), ot]
						}),
						et && /* @__PURE__ */ q("div", {
							class: "menu-frame",
							children: [/* @__PURE__ */ q("div", {
								ref: nt,
								class: "actions-menu",
								id: "pilot-actions",
								role: "listbox",
								"aria-label": "Skills",
								onScroll: at,
								children: [Xe.map((e, t) => /* @__PURE__ */ q("div", {
									id: `pilot-action-${e.id}`,
									class: "action-option",
									role: "option",
									"aria-selected": t === B,
									"data-active": t === B || void 0,
									onPointerEnter: () => tt(t),
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => st(t),
									children: [/* @__PURE__ */ q("span", {
										class: "action-head",
										children: [/* @__PURE__ */ q("span", {
											class: "action-name",
											children: e.name
										}), e.author && /* @__PURE__ */ q("span", {
											class: "action-author",
											children: e.author
										})]
									}), /* @__PURE__ */ q("span", {
										class: "action-description",
										children: e.description
									})]
								}, e.id)), Qe.map((e, t) => /* @__PURE__ */ q("div", {
									id: `pilot-skill-${t}`,
									class: "action-option",
									"data-kind": "skill",
									role: "option",
									"aria-selected": Xe.length + t === B,
									"data-active": Xe.length + t === B || void 0,
									onPointerEnter: () => tt(Xe.length + t),
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => st(Xe.length + t),
									children: [/* @__PURE__ */ q("span", {
										class: "action-head",
										children: [/* @__PURE__ */ q("span", {
											class: "action-name",
											children: e.name
										}), e.author && /* @__PURE__ */ q("span", {
											class: "action-author",
											children: e.author
										})]
									}), e.description && /* @__PURE__ */ q("span", {
										class: "action-description",
										children: e.description
									})]
								}, `skill-${e.name}`))]
							}), ot]
						}),
						/* @__PURE__ */ q("div", {
							class: "buttons",
							hidden: et || dt && !!gt,
							children: [
								/* @__PURE__ */ q(Yp, {
									text: "Attach files",
									align: "start",
									children: /* @__PURE__ */ q("button", {
										type: "button",
										class: "attach",
										"aria-label": "Attach files",
										onClick: () => te.current?.click(),
										children: /* @__PURE__ */ q(J, { name: "attach" })
									})
								}),
								/* @__PURE__ */ q("input", {
									ref: te,
									type: "file",
									accept: l,
									multiple: !0,
									hidden: !0,
									onChange: (e) => {
										let t = e.currentTarget;
										re(t.files), t.value = "";
									}
								}),
								/* @__PURE__ */ q("div", {
									class: "send-group",
									children: [E && /* @__PURE__ */ q(Yp, {
										text: "Stop the job",
										align: "end",
										children: /* @__PURE__ */ q("button", {
											type: "button",
											class: "attach stop",
											"aria-label": "Stop the job",
											onMouseDown: (e) => e.preventDefault(),
											onClick: E,
											children: /* @__PURE__ */ q(J, { name: "stop" })
										})
									}), g ? It : /* @__PURE__ */ q(Yp, {
										text: "Pilot isn't running for this site",
										detail: "Restart your dev server if Pilot starts with it, or run npx usepilot in your project's folder",
										align: "end",
										children: It
									})]
								})
							]
						})
					]
				}),
				i && d && /* @__PURE__ */ q("div", {
					class: "footer",
					children: [/* @__PURE__ */ q("span", {
						class: "hint",
						children: [rA, " to resolve"]
					}), /* @__PURE__ */ q("button", {
						ref: A,
						type: "button",
						class: "resolve",
						onClick: j,
						children: [/* @__PURE__ */ q(J, { name: "solved" }), "Mark as solved"]
					})]
				})
			]
		})
	});
}
// src/ui/components/Confetti/Confetti.tsx
var pA = 1e3, mA = 18, hA = 1100, gA = 2.2, _A = 16;
function vA(e, t = Math.random) {
	return Array.from({ length: mA }, () => {
		let n = (t() - .5) * 100 * Math.PI / 180, r = 260 + t() * 220, i = t(), a = t();
		return {
			x: t() * e,
			vx: Math.sin(n) * r,
			vy: -Math.cos(n) * r,
			spin: (t() - .5) * 3,
			shape: i < .5 ? "strip" : i < .8 ? "square" : "dot",
			color: a < .6 ? "accent" : a < .85 ? "high" : "higher"
		};
	});
}
function yA(e, t) {
	return {
		x: e.vx * (1 - Math.exp(-2.2 * t)) / gA,
		y: e.vy * t + hA * t * t / 2
	};
}
function bA({ from: e, onDone: t }) {
	let n = K(null), r = Ff(() => vA(e.width), []), i = K(t);
	return i.current = t, G(() => {
		let e = n.current, t = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!e || t || typeof e.animate != "function") {
			i.current();
			return;
		}
		let a = pA / 1e3, o = [...e.children].map((e, t) => {
			let n = r[t], i = Array.from({ length: 17 }, (e, t) => {
				let r = t / _A, { x: i, y: o } = yA(n, r * a);
				return {
					transform: `translate(${X(i)}, ${X(o)}) rotate(${n.spin * r}turn)`,
					opacity: r < .6 ? 1 : 1 - (r - .6) / .4
				};
			});
			return e.animate(i, {
				duration: pA,
				easing: "linear",
				fill: "forwards"
			});
		}), s = !1;
		return Promise.all(o.map((e) => e.finished)).catch(() => {}).then(() => {
			s || i.current();
		}), () => {
			s = !0;
			for (let e of o) e.cancel();
		};
	}, []), /* @__PURE__ */ q("div", {
		ref: n,
		class: "confetti",
		"aria-hidden": "true",
		style: {
			left: X(e.left),
			top: X(e.top + e.height / 2)
		},
		children: r.map((e, t) => /* @__PURE__ */ q("span", {
			class: "piece",
			"data-shape": e.shape,
			"data-color": e.color,
			style: { left: X(e.x) }
		}, t))
	});
}
// src/dom/thumbnail.ts
async function xA(e, t = 84) {
	if (typeof createImageBitmap == "function") try {
		let n = await createImageBitmap(e), r = document.createElement("canvas");
		r.width = r.height = t;
		let i = r.getContext("2d");
		if (!i) return;
		let a = Math.max(t / n.width, t / n.height), o = n.width * a, s = n.height * a;
		return i.drawImage(n, (t - o) / 2, (t - s) / 2, o, s), n.close(), r.toDataURL("image/jpeg", .8);
	} catch {
		return;
	}
}
// src/ui/keys.ts
var SA = typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform), CA = {
	alt: "⌥",
	shift: "⇧",
	ctrl: "⌃",
	meta: "⌘",
	cmd: "⌘"
}, wA = {
	alt: "Alt",
	shift: "Shift",
	ctrl: "Ctrl",
	meta: "Win",
	cmd: "Ctrl"
};
function TA(e, t = SA) {
	let n = e.split("+").map((e) => e.trim().toLowerCase()), r = (n.pop() ?? "").toUpperCase(), i = n.map((e) => (t ? CA[e] : wA[e]) ?? e);
	return t ? [...i, r].join("") : [...i, r].join("+");
}
// src/ui/components/Toolbar/Toolbar.tsx
var EA = 1500, DA = 200, OA = 600, kA = 12;
function AA() {
	return /* @__PURE__ */ q("span", {
		class: "pill",
		"data-alert": !0,
		"aria-hidden": "true",
		children: "!"
	});
}
function jA({ tool: e, onTool: t, attention: n = 0, canSend: r, sendCount: i = 0, onSend: a, discardCount: o = 0, onDiscard: s, pending: c, onNextJob: l, onQuit: u, onHide: d, hideShortcut: f, alerts: p = {}, spot: m = null, onMove: h }) {
	let [g, _] = U(!1);
	W(() => {
		if (!g) return;
		let e = setTimeout(() => _(!1), EA);
		return () => clearTimeout(e);
	}, [g]);
	let v = typeof g == "string" ? g : "Sent", y = "Send to agent", [b, x] = U(c ? {
		count: c,
		leaving: !1,
		still: !0
	} : null);
	W(() => {
		if (c > 0) return x((e) => ({
			count: c,
			leaving: !1,
			still: e?.still && !e.leaving
		}));
		if (!b) return;
		let e = setTimeout(() => {
			x((e) => e && {
				...e,
				leaving: !0,
				still: !1
			}), e = setTimeout(() => x(null), DA);
		}, OA);
		return () => clearTimeout(e);
	}, [c]);
	let S = K(null), C = K(null), [w, T] = U(!1), E = (e) => oO(e, S.current?.offsetWidth ?? 0, {
		width: window.innerWidth,
		height: window.innerHeight
	});
	G(() => {
		if (!m) return;
		let e = E(m);
		(e.x !== m.x || e.y !== m.y) && h?.(e);
	}), W(() => {
		if (!m) return;
		let e = () => h?.(E(m));
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [m?.x, m?.y]);
	let D = (e) => {
		if (e.button !== 0 || !S.current) return;
		e.preventDefault();
		let t = S.current.getBoundingClientRect();
		C.current = {
			x: e.clientX,
			y: e.clientY,
			from: {
				x: t.left + t.width / 2,
				y: t.top
			}
		}, e.currentTarget.setPointerCapture?.(e.pointerId), T(!0);
	}, O = (e) => {
		let t = C.current;
		t && h?.(E({
			x: t.from.x + e.clientX - t.x,
			y: t.from.y + e.clientY - t.y
		}));
	}, k = () => {
		C.current = null, T(!1);
	};
	return /* @__PURE__ */ q("div", {
		ref: S,
		class: "toolbar",
		role: "toolbar",
		"aria-label": "Pilot",
		style: m ? {
			left: X(m.x),
			top: X(m.y),
			bottom: "auto"
		} : void 0,
		"data-dragging": w || void 0,
		children: [
			/* @__PURE__ */ q("div", {
				class: "drag-handle",
				"aria-hidden": "true",
				onPointerDown: D,
				onPointerMove: O,
				onPointerUp: k,
				onPointerCancel: k,
				children: /* @__PURE__ */ q(J, { name: "grip" })
			}),
			/* @__PURE__ */ q(Yp, {
				text: p.comment?.title ?? (n ? `${n} ${n === 1 ? "comment" : "comments"} to review` : "Comment"),
				detail: p.comment?.detail,
				shortcut: TA("alt+c"),
				gap: kA,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button",
					"aria-pressed": e === "comment",
					"aria-label": p.comment ? `Comment: ${p.comment.title}. ${p.comment.detail}` : n ? `Comment: ${n} to review, go to the next` : "Comment",
					"aria-keyshortcuts": "Alt+C",
					onClick: () => t("comment"),
					children: [/* @__PURE__ */ q(J, { name: "comment" }), p.comment ? /* @__PURE__ */ q(AA, {}) : n > 0 && /* @__PURE__ */ q("span", {
						class: "pill",
						"aria-hidden": "true",
						children: n
					})]
				})
			}),
			/* @__PURE__ */ q("span", {
				class: "divider",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ q(Yp, {
				text: "Select element",
				shortcut: TA("alt+v"),
				gap: kA,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button",
					"aria-pressed": e === "select",
					"aria-label": "Select element",
					"aria-keyshortcuts": "Alt+V",
					onClick: () => t("select"),
					children: /* @__PURE__ */ q(J, { name: "select" })
				})
			}),
			/* @__PURE__ */ q(Yp, {
				text: g ? v : p.send?.title ?? (r ? y : "Nothing to send"),
				detail: g ? void 0 : p.send?.detail,
				gap: kA,
				forceOpen: !!g,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button send",
					"aria-label": g ? v : `${y}${i ? ` (${i} ${i === 1 ? "change" : "changes"})` : ""}${p.send ? `. ${p.send.title}. ${p.send.detail}` : ""}`,
					"data-ready": r || void 0,
					"data-idle": !r && p.send ? "" : void 0,
					disabled: !r && !p.send,
					onClick: async () => {
						let e = await a();
						e !== !1 && _(typeof e != "string" || e);
					},
					children: [/* @__PURE__ */ q(J, { name: "send" }), p.send ? /* @__PURE__ */ q(AA, {}) : r && i > 0 && /* @__PURE__ */ q("span", {
						class: "pill",
						"aria-hidden": "true",
						children: i
					})]
				})
			}),
			s && /* @__PURE__ */ q(Yp, {
				text: p.send ? "Discard is off while Send has a warning" : o ? `Discard ${o} ${o === 1 ? "change" : "changes"}` : "Nothing to discard",
				gap: kA,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button discard",
					"aria-label": p.send ? "Discard is off while Send has a warning" : o ? `Discard changes (${o} ${o === 1 ? "change" : "changes"})` : "Nothing to discard",
					disabled: !o || !!p.send,
					onClick: s,
					children: /* @__PURE__ */ q(J, { name: "brush" })
				})
			}),
			b && /* @__PURE__ */ q("span", {
				class: "jobs-slot",
				"data-leaving": b.leaving || void 0,
				"data-still": b.still || void 0,
				children: /* @__PURE__ */ q(Yp, {
					text: `${b.count} ${b.count === 1 ? "job" : "jobs"} running`,
					gap: kA,
					children: /* @__PURE__ */ q("button", {
						type: "button",
						class: "button jobs",
						"aria-label": `${b.count} ${b.count === 1 ? "job" : "jobs"} in progress: show the next`,
						onClick: l,
						children: [/* @__PURE__ */ q(J, {
							name: "ai-developer",
							class: "developer"
						}), /* @__PURE__ */ q("span", {
							class: "pill",
							"aria-hidden": "true",
							children: b.count
						})]
					})
				})
			}),
			/* @__PURE__ */ q("span", {
				class: "divider",
				"aria-hidden": "true"
			}),
			d && /* @__PURE__ */ q(Yp, {
				text: f ? "Hide/show Pilot" : "Hide Pilot",
				shortcut: f ? TA(f) : void 0,
				gap: kA,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button",
					"aria-label": "Hide Pilot",
					"aria-keyshortcuts": f ? MA(f) : void 0,
					onMouseDown: (e) => e.preventDefault(),
					onClick: d,
					children: /* @__PURE__ */ q(J, { name: "hide" })
				})
			}),
			/* @__PURE__ */ q(Yp, {
				text: "Close Pilot",
				gap: kA,
				children: /* @__PURE__ */ q("button", {
					type: "button",
					class: "button",
					"aria-label": "Close Pilot",
					onClick: u,
					children: /* @__PURE__ */ q(J, { name: "power" })
				})
			})
		]
	});
}
function MA(e) {
	return e.split("+").map((e) => e.trim()).map((e) => e.length === 1 ? e.toUpperCase() : e[0]?.toUpperCase() + e.slice(1).toLowerCase()).join("+");
}
// src/dom/backdrop.ts
function NA(e, t, n) {
	if (typeof document.elementsFromPoint != "function") return null;
	let r = [];
	for (let i of document.elementsFromPoint(e, t)) {
		if (n && (i === n || n.contains(i))) continue;
		if (/^(img|video|canvas|svg|iframe|picture|object|embed)$/i.test(i.tagName)) return null;
		let e = getComputedStyle(i);
		if (e.backgroundImage && e.backgroundImage !== "none") return null;
		let t = PA(e.backgroundColor);
		if (t && t[3] !== 0 && (r.push(t), t[3] >= 1)) break;
	}
	return IA([
		255,
		255,
		255
	], r);
}
function PA(e) {
	let t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(e.trim());
	if (t) return [
		Number(t[1]),
		Number(t[2]),
		Number(t[3]),
		FA(t[4])
	];
	let n = /^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(e.trim());
	return n ? [
		Number(n[1]) * 255,
		Number(n[2]) * 255,
		Number(n[3]) * 255,
		FA(n[4])
	] : null;
}
function FA(e) {
	return e === void 0 ? 1 : e.endsWith("%") ? Number(e.slice(0, -1)) / 100 : Number(e);
}
function IA(e, t) {
	let n = e;
	for (let [e, r, i, a] of [...t].reverse()) n = [
		e * a + n[0] * (1 - a),
		r * a + n[1] * (1 - a),
		i * a + n[2] * (1 - a)
	];
	return n;
}
function LA(e, t = [
	23,
	23,
	23
]) {
	let n = RA(e);
	return (n + .05) / (RA(t) + .05) > 1.05 / (n + .05);
}
function RA([e, t, n]) {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * r(e) + .7152 * r(t) + .0722 * r(n);
}
// src/ui/components/ViewportWidth/ViewportWidth.tsx
var zA = [[
	0,
	0,
	0,
	.2
], [
	255,
	255,
	255,
	.4
]], BA = 36, VA = 150, HA = 800;
function UA({ width: e, widths: t, reach: n = null, onPick: r }) {
	let i = K(n), [, a] = Pf((e) => e + 1, 0);
	n && (i.current = n);
	let o = n ?? i.current;
	W(() => {
		if (n) return;
		let e = setTimeout(() => {
			i.current = null, a(0);
		}, VA);
		return () => clearTimeout(e);
	}, [n]);
	let [s, c] = U(!1), l = K(!1);
	W(() => {
		if (!l.current) {
			l.current = !0;
			return;
		}
		c(!0);
		let e = setTimeout(() => c(!1), HA);
		return () => clearTimeout(e);
	}, [e]);
	let [u, d] = U(() => Ga()), f = () => {
		let e = Ga();
		d((t) => t.join() === e.join() ? t : e);
	};
	W(() => {
		(s || n) && f();
	}, [s, !!n]);
	let p = (e) => ({
		title: `Click: changes from ${e}px. Shift+click: to ${e}px.`,
		onMouseDown: (e) => e.preventDefault(),
		onClick: (t) => r(e, t.shiftKey)
	}), m = o ? o.spans.map((e) => e.min).filter((e) => e > 0) : [], h = (e) => !!o && o.spans.some((t, n) => WA(t, o) && (t.min === e || o.spans[n + 1]?.min === e)), g = [.../* @__PURE__ */ new Set([...u, ...m])].sort((e, t) => e - t), _ = K(null), v = o ? m.filter((t) => t < e && !h(t)) : [], y = v.join(), [b, x] = U({});
	return W(() => {
		if (!y) return;
		let e = _.current?.getRootNode(), t = e instanceof ShadowRoot ? e.host : null, n = () => {
			let e = {};
			for (let n of v) {
				let r = NA(n + .5, BA, t);
				r && (e[n] = LA(IA(r, zA)) ? "dark" : "light");
			}
			x((t) => JSON.stringify(t) === JSON.stringify(e) ? t : e);
		};
		n();
		let r = 0, i = () => {
			cancelAnimationFrame(r), r = requestAnimationFrame(n);
		};
		return window.addEventListener("scroll", i, {
			passive: !0,
			capture: !0
		}), () => {
			cancelAnimationFrame(r), window.removeEventListener("scroll", i, { capture: !0 });
		};
	}, [y, e]), /* @__PURE__ */ q("div", {
		ref: _,
		class: "viewport-width",
		"data-resizing": s || void 0,
		"data-reach": n ? "" : void 0,
		"data-bars": o ? "" : void 0,
		onPointerEnter: f,
		children: /* @__PURE__ */ q("div", {
			class: "bar",
			children: [
				/* @__PURE__ */ q("div", { class: "ticks" }),
				o && /* @__PURE__ */ q("div", {
					class: "reach",
					"aria-hidden": "true",
					children: o.spans.filter((t) => t.min < e && (t.value !== "" || WA(t, o))).map((t) => /* @__PURE__ */ q("div", {
						class: "span",
						"data-target": WA(t, o) || void 0,
						"data-cut": t.max === void 0 || t.max >= e || void 0,
						style: KA(t, e),
						title: `${GA(t)}: ${o.property} ${t.value || "not set"}`
					}, `${t.min}`))
				}, o.property),
				/* @__PURE__ */ q("button", {
					type: "button",
					class: "width",
					"data-outside": !Tw(t, e) || void 0,
					...p(e),
					children: e
				}),
				g.filter((t) => t < e).map((e) => /* @__PURE__ */ q("button", {
					type: "button",
					class: "breakpoint",
					"data-edge": m.includes(e) ? h(e) ? "target" : "other" : void 0,
					"data-tone": b[e],
					style: { left: X(e + .5) },
					...p(e),
					children: e
				}, e))
			]
		})
	});
}
function WA(e, t) {
	return t.target === "all" || LD(e.key, t.target);
}
function GA(e) {
	return e.min === 0 && e.max === void 0 ? "every width" : f({
		...e.min > 0 && { min: e.min },
		...e.max !== void 0 && { max: e.max }
	}).replace(/^to /, "0–");
}
function KA(e, t) {
	let n = e.min + 1, r = Math.min(e.max === void 0 ? t : e.max + 1, t);
	return {
		left: X(n),
		width: X(Math.max(0, r - n))
	};
}
// src/ui/drafts.ts
var qA = "pilot:drafts", JA = 20, YA = 864e5, XA = null;
function ZA() {
	if (XA) return XA;
	try {
		let e = JSON.parse(sessionStorage.getItem(qA) ?? "[]");
		XA = Array.isArray(e) ? e.filter((e) => e?.target?.selector && typeof e.text == "string" && Date.now() - e.at < YA) : [];
	} catch {
		XA = [];
	}
	return XA;
}
function QA() {
	try {
		sessionStorage.setItem(qA, JSON.stringify(ZA()));
	} catch {}
}
function $A(e) {
	return ZA().find((t) => an(t.target) === e)?.text;
}
function ej(e, t) {
	let n = ZA().filter((t) => an(t.target) !== e);
	XA = t.trim() ? [{
		target: Gt(e),
		text: t,
		at: Date.now()
	}, ...n].slice(0, JA) : n, QA();
}
// src/ui/selectionKeep.ts
var tj = "pilot:selection", nj = 6e5;
function rj(e) {
	try {
		e?.targets.length ? sessionStorage.setItem(tj, JSON.stringify({
			...e,
			at: Date.now()
		})) : sessionStorage.removeItem(tj);
	} catch {}
}
function ij(e = Date.now()) {
	try {
		let t = JSON.parse(sessionStorage.getItem(tj) ?? "null");
		return !t || !Array.isArray(t.targets) || !t.targets.length || t.tool !== "select" && t.tool !== "comment" ? null : e - (t.at ?? 0) < nj ? t : null;
	} catch {
		return null;
	}
}
// src/ui/useViewportWidth.ts
function aj() {
	let [e, t] = U(() => window.innerWidth);
	return W(() => {
		let e = () => t(window.innerWidth);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []), e;
}
// src/ui/App.tsx
var oj = 150, sj = 8, cj = 20;
function lj({ host: e, dev: t, nameAttributes: n, history: r, session: i, onReattach: a, onQuit: o, hidden: s = !1, onHide: c, hideShortcut: l }) {
	let u = K(s);
	u.current = s;
	let [d, f] = U(t ? "select" : null), p = d !== null, m = d === "comment", [h, g] = U(() => {
		if (!t) return null;
		let e = document.querySelector(t.select);
		return Ht(e) ? {
			element: e,
			key: 1
		} : (console.warn(`[pilot] dev.select "${t.select}" matched no element.`), null);
	}), [_, v] = U([]), y = K(h);
	y.current = h;
	let b = K(/* @__PURE__ */ new Map()), x = K(_);
	x.current = _;
	let [S, C] = U(null), w = (e, t) => {
		g((n) => n?.element === e ? n : {
			element: e,
			key: (n?.key ?? 0) + 1,
			...t ? { from: t } : {}
		}), v([]);
	}, T = (e, t) => {
		let n = y.current?.element;
		if (!n) return w(e, t);
		if (e === n) {
			let [e, ...n] = x.current;
			if (!e) return;
			g((n) => ({
				element: e,
				key: (n?.key ?? 0) + 1,
				...t ? { from: t } : {}
			})), v(n);
		} else x.current.includes(e) || C(e), v((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	}, E = K(t?.query ?? "");
	W(() => {
		h || (E.current = "");
	}, [h]), W(() => rO(), [h?.element]);
	let [D, O] = U(null), [k, A] = U(null), [j, M] = U([]), [N, P] = U(!1), ee = If((e) => {
		M(e), P(!1);
	}, []), I = K(j);
	I.current = j;
	let te = K(N);
	te.current = N;
	let ne = If((e) => {
		O(e), P(!1);
	}, []), [L, re] = U(null), ie = If((e) => {
		re(e), P(!1);
	}, []);
	W(() => r.subscribe(() => re((e) => r.namedAs(e) ?? e)), [r]);
	let R = aj(), [z, ae] = U(), oe = If((e, t) => {
		a?.(), t?.shift && at.current ? T(e) : w(e);
	}, []), [se, ce] = U(!1), [le, ue] = U(null), [de, fe] = U(null), pe = If((e, t) => {
		ue(e), fe(t ?? null);
	}, []), me = If((e, t) => {
		if (!Ht(e)) return;
		a?.(), im(e);
		let n = !!at.current;
		if (n && t?.range?.length) {
			let n = t.range.filter(Ht), r = y.current?.element, i = r && n.includes(r) ? r : n[0];
			g((e) => e?.element === i ? e : {
				element: i,
				key: (e?.key ?? 0) + 1,
				from: "dom"
			}), v(n.filter((e) => e !== i)), C(e);
		} else if (n && t?.add) T(e, "dom");
		else {
			w(e, "dom");
			let n = t?.pseudo;
			if (n !== void 0) {
				let e = I.current, t = n ? ms(e, n === "::before" ? "before" : "after") : e.filter((e) => e !== "before" && e !== "after");
				(!hs(e, t) || n && te.current) && ee(t);
			}
		}
	}, []);
	W(() => {
		se || ue(null);
	}, [se]), W(() => {
		let t = (t) => {
			!t.altKey || t.metaKey || t.ctrlKey || t.code !== "KeyD" || u.current || t.composedPath()[0] instanceof HTMLTextAreaElement || (t.composedPath().includes(e) || !Dj(document.activeElement)) && (t.preventDefault(), t.stopPropagation(), ce((e) => !e));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]), W(() => {
		let t = (t) => {
			if (!t.altKey || t.metaKey || t.ctrlKey || t.shiftKey || u.current) return;
			let n = mj(t.code);
			n && (t.composedPath().includes(e) || !Dj(document.activeElement)) && (t.preventDefault(), t.stopPropagation(), wt.current(n));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [e]);
	let [he, ge] = U(null), [_e, ve] = U(null);
	W(() => ge(null), [h?.key]);
	let [, ye] = Pf((e) => e + 1, 0), [, be] = U(() => r.changes().length);
	W(() => r.subscribe(() => be(r.changes().length)), [r]);
	let [, xe] = U(0), [Se, Ce] = U([]), we = K(0);
	W(() => i?.subscribe(() => xe((e) => e + 1)), [i]);
	let [Te, Ee] = U({});
	W(() => {
		if (!i) return;
		let e = /* @__PURE__ */ new Set(), t = WT(i, (t, n) => {
			if (!n.length) return;
			let r = performance.now();
			Ee((e) => ({
				...e,
				...Object.fromEntries(n.map((e) => [e, r]))
			}));
			let i = setTimeout(() => {
				e.delete(i), Ee((e) => Object.fromEntries(Object.entries(e).filter(([, e]) => e !== r)));
			}, bj);
			e.add(i);
		});
		return () => {
			t();
			for (let t of e) clearTimeout(t);
		};
	}, [i]), W(() => r.subscribe(() => xe((e) => e + 1)), [r]);
	let De = !!i?.canSendToAgent, Oe = (i?.unsent ?? 0) - (i?.heldCount ?? 0), ke = () => {
		if (!i) return !1;
		let e = !!i.setup?.canSignIn, t = i.send(), n = i.heldCount > 0;
		return t ? !n || "Sent; some queued" : e ? "Opening the sign-in page" : n ? "Queued" : !1;
	}, Ae = (e) => e && !dT(e) ? e : null, je = h && i ? Ae(i.jobOn(h.element)) : null, Ne = i?.stuck ?? null, Pe = (e) => !!e && !!Ne?.jobs.includes(e.id), Fe = Ne ? {
		title: Ne.title,
		detail: Ne.detail
	} : void 0, Le = (e) => {
		let t = i?.jobOn(e);
		return !!t && !Pe(t);
	}, Re = (e) => ({
		text: dj(e),
		about: ak(e),
		status: e.status === "working" ? `${fj(e.agent?.label) ?? "The agent"} is working on it${ok(e.takenAt)}` : sk(e),
		onCancel: i?.canCancel(e) ? () => i.cancel(e.id) : void 0,
		...Pe(e) ? { stuck: Fe } : {}
	}), ze = je ? Re(je) : void 0, Be = /* @__PURE__ */ new Map();
	for (let { element: e, job: t } of i?.busy ?? []) Ae(t) && Be.set(e, { job: t });
	for (let e of i?.threads ?? []) {
		let t = i?.threadJob(e);
		if (t && t.status !== "cancelled" && !t.checked && !rT(e)) continue;
		let n = i?.threadElement(e);
		n && Be.set(n, {
			...Be.get(n),
			thread: e
		});
	}
	let Ve = h && i ? i.threadFor(h.element) : null, He = (e) => {
		let t = Be.get(e);
		return Number(!!t?.job) + Number(!!t?.thread);
	}, Ue = (i?.jobs ?? []).filter((e) => !dT(e) && (e.status === "queued" || e.status === "working" || e.status === "done" && !e.checked && !e.error)), We = Ue.length, Ge = (e) => !!i?.threads.some((t) => t.messages.some((t) => t.jobId === e)), Ke = Ne ? Ne.kind !== "agent-error" && Ne.kind !== "quiet" ? {
		comment: Fe,
		send: Fe
	} : {
		...Ne.jobs.some(Ge) ? { comment: Fe } : {},
		...Ne.jobs.some((e) => !Ge(e)) ? { send: Fe } : {}
	} : void 0, qe = Ne ? Ue.filter((e) => !Ne.jobs.includes(e.id)).length : We, [Je, Ye] = U(sO), Xe = (e) => {
		Ye(e), cO(e);
	}, Ze = K(null), [Qe, $e] = U(null), et = K(void 0), B = () => {
		if (!i) return;
		let e = i.openJobs.map((e) => ({
			job: e,
			elements: i.elementsOf(e)
		})).filter((e) => e.elements.length);
		if (!e.length) return;
		let t = e[(e.findIndex((e) => e.job.id === Ze.current) + 1) % e.length];
		Ze.current = t.job.id, tt(t.elements);
	}, tt = (e) => {
		im(e[0], "center", !0).then(() => {
			clearTimeout(et.current), $e((t) => ({
				elements: e,
				key: (t?.key ?? 0) + 1
			})), et.current = setTimeout(() => $e(null), yj);
		});
	};
	W(() => () => clearTimeout(et.current), []), W(() => {
		let t = (t) => {
			let n = PT(t);
			n && (t.composedPath()[0] instanceof HTMLTextAreaElement || (t.composedPath().includes(e) || !Dj(document.activeElement)) && (n === "undo" ? r.undo() : r.redo()) && (t.preventDefault(), t.stopPropagation(), ye(0)));
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [r, e]);
	let [nt, rt] = U(null), it = K(nt);
	it.current = nt;
	let at = K(d);
	at.current = d;
	let ot = If((e, t) => {
		if (at.current !== "select" || !(e instanceof HTMLElement)) return;
		let n = Tt(e) ? null : Et(e, OE(t.x, t.y)?.node ?? null);
		if (!Tt(e) && !n) return;
		it.current?.finish(!0), w(e, "dom");
		let i = bE(e, t, (t) => {
			rt((t) => t?.element === e ? null : t), t !== null && uj(r, e, t, n?.run ?? 0);
		}, n?.nodes);
		rt({
			element: e,
			...i
		});
	}, [r]);
	W(() => {
		nt && (h?.element !== nt.element || d !== "select") && nt.finish(!0);
	}, [
		nt,
		h?.element,
		d
	]), W(() => () => it.current?.finish(!0), []);
	let st = jE(p && !s, e, oe, {
		editing: nt?.host ?? null,
		onDoubleClick: ot
	}), ct = KE(st === h?.element ? null : st), lt = KE(h?.element ?? null), ut = K(null);
	h && lt && (ut.current = {
		key: h.key,
		rect: lt
	});
	let dt = lt ?? (h && !h.element.isConnected && ut.current?.key === h.key ? ut.current.rect : null), ft = ME() && !!h && !!d && !s, pt = ft ? st && st !== h?.element ? st : h?.element.parentElement ?? null : null, mt = KE(pt), ht = KE(le), gt = KE(de ? le : null, de ?? void 0);
	W(() => {
		if (!h || h.element.isConnected) return;
		let e = b.current.get(h.element), t = 0, n, r = () => {
			let i = e ? an(e) : null;
			if (Ht(i)) return g((e) => e?.key === h.key ? {
				...e,
				element: i
			} : e);
			++t < sj ? n = setTimeout(r, oj) : g((e) => e?.key === h.key ? null : e);
		};
		return r(), () => clearTimeout(n);
	}, [h, lt]);
	let _t = () => {
		g(null), v([]), ce(!1);
	};
	W(() => {
		_.some((e) => !e.isConnected) && v((e) => e.flatMap((e) => {
			if (e.isConnected) return [e];
			let t = b.current.get(e), n = t ? an(t) : null;
			return Ht(n) ? [n] : [];
		}));
	}, [_, lt]), W(() => {
		if (!i || !De) return;
		let e = !0;
		return i.projectTokens().then((t) => e && Bu(t)), i.projectImages().then((t) => e && Ti(t)), () => {
			e = !1;
		};
	}, [h?.key, De]);
	let vt = Ff(() => h ? $A(h.element) : void 0, [h?.key]), yt = K(!t);
	W(() => {
		let e = yt.current ? ij() : null;
		if (!e) {
			yt.current = !1;
			return;
		}
		let t = 0, n, r = () => {
			let [i, ...a] = e.targets.map((e) => an(e));
			Ht(i) ? (f(e.tool), g({
				element: i,
				key: 1
			}), v(a.filter(Ht)), yt.current = !1) : ++t < cj ? n = setTimeout(r, oj) : yt.current = !1;
		};
		return r(), () => clearTimeout(n);
	}, []), W(() => {
		if (yt.current) return;
		let e = h ? [h.element, ..._] : [];
		for (let t of e) t.isConnected && !b.current.has(t) && b.current.set(t, Gt(t));
		for (let t of b.current.keys()) e.includes(t) || b.current.delete(t);
		rj(d && h ? {
			tool: d,
			targets: e.flatMap((e) => b.current.get(e) ?? [])
		} : null);
	}, [
		d,
		h,
		_
	]), W(() => {
		if (!h && !p) return;
		let t = (t) => {
			if (!(t.key !== "Escape" || u.current) && !it.current) {
				if (h) {
					if (t.composedPath().includes(e)) return;
					t.preventDefault(), _t();
				} else t.preventDefault(), f(null);
			}
		};
		return window.addEventListener("keydown", t, !0), () => window.removeEventListener("keydown", t, !0);
	}, [
		h,
		p,
		e
	]);
	let bt = (e) => {
		d === e ? e === "comment" && Ct() : f(e);
	}, xt = K(null), St = (e) => {
		if (!Ht(e)) return;
		a?.(), f("comment"), w(e);
		let t = i?.threadFor(e);
		t && v(i?.threadOthers(t).filter(Ht).filter((t) => t !== e) ?? []);
	}, Ct = () => {
		if (!i) return;
		let e = i.attention.flatMap((e) => {
			let t = i.threadElement(e);
			return t ? [{
				thread: e,
				element: t
			}] : [];
		});
		if (!e.length) return;
		let t = e[(e.findIndex((e) => e.thread.id === xt.current) + 1) % e.length];
		xt.current = t.thread.id, tt([t.element]), St(t.element);
	}, wt = K(bt);
	wt.current = bt;
	let Dt = h && i ? i.threadFor(h.element) : null, Ot = Dt && i ? i.threadJob(Dt) : null, kt = Dt?.messages.some((e) => e.waiting) ? "Queued" : Ot && !dT(Ot) && !(Dt && rT(Dt)) ? pj(Ot) : void 0, At = async (e, t, n, r, a = [], o = !1, s = [], c) => {
		if (!i || !De) return !1;
		if (!t && !n.length && !r && !s.length && !c && o) return i.sendOn([e, ...x.current]), "sent";
		let l = n.length ? await i.uploadFiles(n, xA) : [];
		if (!l) return {
			title: "The file couldn't be attached",
			detail: "Try again, or send it without the file"
		};
		let u = s.length ? Ie(e) : null, d = u ? {
			component: u.component,
			...u.usedIn ? { usedIn: u.usedIn } : {},
			set: s
		} : void 0;
		return i.comment(e, t, l, r, x.current, a.flatMap(Oj), o, d, c, N ? void 0 : L ?? void 0), "sent";
	}, jt = Ua(h ? r.changes({ unsent: !0 }).filter(uT([h.element, ..._])) : []), Mt = !m && !!_e && Rx(_e), Nt = ft || Mt, Pt = m ? null : he, Ft = !!Pt?.some(nE) || Nt, It = S && _.includes(S) ? S : void 0, Lt = Ff(() => h ? Ta(h.element) : [], [h?.element]).filter((e) => !_.includes(e) && e.isConnected), Rt = Lt.length ? {
		count: Lt.length,
		onSelect: () => {
			v((e) => [...e, ...Lt.filter((t) => !e.includes(t))]), C(Lt.at(-1) ?? null);
		}
	} : void 0, zt = h && dt && (m || !Ft) ? CD(dt, Number(!!Rt) + Number(!_.length) + Number(!!Ve) + Number(!!je)) : null, Bt = (e, t) => {
		let n = t.left, r = Infinity, i = 0, a = He(e), o = gj(a), s = t.top < 24 ? t.top + 4 : t.top - 24;
		if (o) {
			let e = CD(t, a);
			r = e.flipped ? 0 : t.width - o, !e.flipped && e.top < s + 20 && e.bottom > s && (i = e.top - s);
		}
		let c = e === h?.element ? null : zt;
		return c && c.top < s + 20 && c.bottom > s && c.right > n && (r = Math.min(r, c.left - 4 - n), i = c.top - s), {
			labelRoom: r === Infinity ? void 0 : r,
			labelShift: i || void 0
		};
	};
	return /* @__PURE__ */ q(F, { children: [
		[...Be].map(([e, { job: t, thread: n }]) => e === h?.element ? null : /* @__PURE__ */ q(hj, {
			element: e,
			busy: t && Re(t),
			onOpenThread: n && (() => St(e)),
			nudge: n && Te[n.id]
		}, Ej(e))),
		Se.map((e) => /* @__PURE__ */ q(bA, {
			from: e.from,
			onDone: () => Ce((t) => t.filter((t) => t !== e))
		}, e.key)),
		Qe?.elements.map((e) => /* @__PURE__ */ q(Cj, { element: e }, `${Qe.key}-${Ej(e)}`)),
		h && dt && /* @__PURE__ */ q(F, { children: [
			!Ft && /* @__PURE__ */ q(pD, {
				element: h.element,
				part: "lines",
				orParent: !0
			}),
			!Ft && /* @__PURE__ */ q(yD, {
				element: h.element,
				rect: dt,
				variant: "selected",
				label: !1,
				working: !!je && !Pe(je)
			}),
			Pt && [h.element, ..._].map((e) => /* @__PURE__ */ q(dD, {
				element: e,
				areas: Pt
			}, Ej(e))),
			!Nt && _.map((e) => /* @__PURE__ */ q(xj, {
				element: e,
				working: Le(e)
			}, Ej(e))),
			!Ft && /* @__PURE__ */ q(wD, {
				rect: dt,
				domOpen: se,
				commentOpen: m,
				similar: Rt,
				onShowInDom: _.length ? void 0 : () => ce((e) => !e),
				busy: ze,
				onOpenThread: Ve ? () => f(m ? "select" : "comment") : void 0,
				nudge: Ve ? Te[Ve.id] : void 0
			}),
			m ? /* @__PURE__ */ q(fA, {
				element: h.element,
				when: !N && L ? cr(L) : void 0,
				initialText: vt,
				onTextChange: (e) => ej(h.element, e),
				anchor: dt,
				placeBy: It,
				veiled: ft,
				thread: Dt,
				status: kt,
				error: Ot && Pe(Ot) ? Fe : void 0,
				onStop: Ot && i?.canCancel(Ot) ? () => i.cancel(Ot.id) : void 0,
				agentName: fj(Ot?.agent?.label ?? i?.state.agents[0]?.label),
				agentOn: De,
				onSend: (e, t, n, r, i, a, o) => At(h.element, e, t, n, r, i, a, o),
				edits: jt,
				component: _.length ? void 0 : Me(h.element) ?? void 0,
				currentProps: () => Ie(h.element)?.props ?? {},
				mentions: () => Xk(yE(n)),
				projectComponents: i ? () => i.projectComponents() : void 0,
				skills: i ? () => i.projectSkills() : void 0,
				onResolve: Dt ? (e) => {
					i?.resolve(Dt.id), _t(), e && Ce((t) => [...t, {
						key: ++we.current,
						from: e
					}]), Om("solved");
				} : void 0,
				onAdjust: (e) => {
					let t = (e ?? []).map((e) => an(e)).filter(Ht);
					t.length > 1 && v(t.filter((e) => e !== h.element)), f("select");
				},
				onShowAdded: (e) => {
					let [t, ...n] = e.map((e) => an(e)).filter(Ht);
					t && (a?.(), im(t), g((e) => ({
						element: t,
						key: (e?.key ?? 0) + 1,
						from: "dom"
					})), v(n), C(t), ce(!0));
				},
				onClose: _t,
				autoFocus: h.from !== "dom"
			}, h.key) : /* @__PURE__ */ q(kO, {
				element: h.element,
				others: _,
				anchor: dt,
				placeBy: It,
				veiled: ft,
				initialQuery: E.current,
				onQueryChange: (e) => {
					E.current = e;
				},
				history: r,
				onClose: _t,
				onInspect: ge,
				onEditing: ve,
				onReach: A,
				widths: D,
				onWidthsChange: ne,
				states: j,
				onStatesChange: ee,
				condition: L,
				onConditionChange: ie,
				defaultState: N,
				onDefaultStateChange: P,
				viewportWidth: R,
				widthPick: z,
				autoFocus: h.from !== "dom"
			}, h.key)
		] }),
		ft && h && dt && pt && mt && /* @__PURE__ */ q(ZE, { ...cE(h.element, dt, pt, mt) }),
		!Nt && le && de && gt ? /* @__PURE__ */ q(yD, {
			element: le,
			rect: gt,
			variant: "hover",
			name: de
		}) : !Nt && le && ht && le !== h?.element && /* @__PURE__ */ q(yD, {
			element: le,
			rect: ht,
			variant: "hover",
			nameAttributes: n,
			...Bt(le, ht)
		}),
		!Nt && st && ct && !le && /* @__PURE__ */ q(F, { children: [
			/* @__PURE__ */ q(dD, {
				element: st,
				areas: vj
			}),
			/* @__PURE__ */ q(yD, {
				element: st,
				rect: ct,
				variant: "hover",
				nameAttributes: n,
				...Bt(st, ct)
			}),
			/* @__PURE__ */ q(pD, {
				element: st,
				part: "lines"
			})
		] }),
		h && dt && !Ft && /* @__PURE__ */ q(pD, {
			element: h.element,
			part: "numbers",
			orParent: !0
		}),
		h && dt && !ft && (m || !Ft) && /* @__PURE__ */ q(yD, {
			element: h.element,
			rect: dt,
			variant: "dots",
			label: !1
		}),
		!Nt && _.map((e) => /* @__PURE__ */ q(Sj, { element: e }, Ej(e))),
		se && /* @__PURE__ */ q(bk, {
			selected: h?.element ?? null,
			also: _,
			pseudo: kj(N ? [] : j),
			onHover: pe,
			onSelect: me,
			onClose: () => ce(!1),
			veiled: ft
		}),
		/* @__PURE__ */ q(UA, {
			width: R,
			widths: N ? null : D,
			reach: h ? k : null,
			onPick: (e, t) => h ? ae({
				width: e,
				shift: t
			}) : ne((n) => ww(n, e, t))
		}),
		/* @__PURE__ */ q(jA, {
			tool: d,
			onTool: bt,
			attention: i?.attention.length ?? 0,
			canSend: Oe > 0,
			sendCount: Oe,
			onSend: ke,
			discardCount: i?.unsent ?? r.changes({ unsent: !0 }).length,
			onDiscard: () => {
				i ? i.discard() : r.discard(), Om("discard");
			},
			pending: qe,
			alerts: Ke,
			onNextJob: B,
			onQuit: o,
			onHide: c,
			hideShortcut: l,
			spot: Je,
			onMove: Xe
		})
	] });
}
function uj(e, t, n, r = 0) {
	let i = e.pageText(t, r);
	if (!Dt(n)) return;
	let a = i.includes("\xA0") ? n : n.replace(/\u00a0/g, " "), o = Dt(a) === Dt(i) ? "" : a;
	e.apply(t, vt(r), o, void 0, { from: i });
}
function dj(e) {
	return `${rk(e)}: ${sk(e)}`;
}
function fj(e) {
	return e?.split(" · ")[0] || void 0;
}
function pj(e) {
	if (e.precheck) return sk(e);
	if (e.status === "queued") return "Queued";
	if (e.status === "working") return `${fj(e.agent?.label) ?? "The agent"} is working on it`;
	let t = e.changeSet.request?.kind;
	if (e.status === "done" && !e.checked && t === "responsive") return "Checking every width";
	if (e.status === "done" && !e.checked && (t === "break-and-fix" || t === "accessible")) return sk(e);
}
function mj(e) {
	return e === "KeyC" ? "comment" : e === "KeyV" ? "select" : null;
}
function hj({ element: e, busy: t, onOpenThread: n, nudge: r }) {
	let i = KE(e);
	return i ? /* @__PURE__ */ q(F, { children: [/* @__PURE__ */ q(yD, {
		element: e,
		rect: i,
		variant: "busy",
		label: !1,
		working: !!t && !t.stuck
	}), /* @__PURE__ */ q(wD, {
		rect: i,
		busy: t,
		onOpenThread: n,
		nudge: r
	})] }) : null;
}
function gj(e) {
	return e ? e * 20 + (e - 1) * 4 + 4 : 0;
}
var _j = [
	"top",
	"right",
	"bottom",
	"left"
], vj = [
	..._j.map((e) => ({
		box: "margin",
		side: e
	})),
	..._j.map((e) => ({
		box: "padding",
		side: e
	})),
	{ box: "gap" }
], yj = 900, bj = 1e3;
function xj({ element: e, working: t }) {
	let n = KE(e);
	return n ? /* @__PURE__ */ q(yD, {
		element: e,
		rect: n,
		variant: "selected",
		label: !1,
		working: t
	}) : null;
}
function Sj({ element: e }) {
	let t = KE(e);
	return t ? /* @__PURE__ */ q(yD, {
		element: e,
		rect: t,
		variant: "dots",
		label: !1
	}) : null;
}
function Cj({ element: e }) {
	let t = KE(e);
	return t ? /* @__PURE__ */ q(yD, {
		element: e,
		rect: t,
		variant: "flash",
		label: !1
	}) : null;
}
var wj = /* @__PURE__ */ new WeakMap(), Tj = 0;
function Ej(e) {
	let t = wj.get(e);
	return t === void 0 && wj.set(e, t = Tj++), t;
}
function Dj(e) {
	return e ? e instanceof HTMLElement && e.isContentEditable ? !0 : e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement : !1;
}
function Oj(e) {
	if (e.breakpoint !== void 0) return [{
		kind: "breakpoint",
		name: e.label,
		width: e.breakpoint
	}];
	if (e.group === "Tokens") return [{
		kind: "token",
		name: e.label,
		value: e.detail ?? "",
		...e.tokenFile ? { source: e.tokenFile } : {}
	}];
	if (e.group === "Unlisted") return [{
		kind: "unlisted",
		name: e.label
	}];
	let t = e.element?.isConnected ? Gt(e.element) : void 0;
	return e.group === "Components" ? [{
		kind: "component",
		name: e.label,
		...t ? { target: t } : {},
		...e.source ? { source: e.source } : {}
	}] : t ? [{
		kind: "element",
		name: e.label,
		target: t
	}] : [];
}
function kj(e) {
	return e.includes("before") ? "::before" : e.includes("after") ? "::after" : null;
}
// src/assets/fonts/GeistMono-Variable.woff2?inline
var Aj = "data:font/woff2;base64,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", jj = "data:font/woff2;base64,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", Mj = "PLT Geist", Nj = "PLT Geist Mono";
function Pj() {
	if (typeof FontFace > "u" || !document.fonts) return () => {};
	let e = [new FontFace(Mj, `url(${jj}) format("woff2")`, {
		weight: "100 900",
		style: "normal",
		display: "swap"
	}), new FontFace(Nj, `url(${Aj}) format("woff2")`, {
		weight: "100 900",
		style: "normal",
		display: "swap"
	})];
	for (let t of e) document.fonts.add(t), t.load().catch(() => {});
	return () => {
		for (let t of e) document.fonts.delete(t);
	};
}
// src/ui/styles/index.css?inline
var Fj = "@layer tokens,base,components;@layer tokens{.root{--plt-color-background-dark: #000000;--plt-color-background: #171717;--plt-color-background-light: #303030;--plt-color-contrast-low: #737373;--plt-color-contrast-lower: #404040;--plt-color-contrast-high: #E5E5E5;--plt-color-contrast-higher: #fff;--plt-color-border: hsl(from var(--plt-color-contrast-high) h s l / .125);--plt-color-accent: #1CF69E;--plt-color-red: #FF4650;--plt-color-yellow: #FDE047;--plt-font-main: \"PLT Geist\", ui-sans-serif, system-ui, sans-serif;--plt-font-mono: \"PLT Geist Mono\", ui-monospace, SFMono-Regular, Menlo, monospace;--plt-font-features: normal;--plt-text-base: 11px;--plt-shadow-lg: 0px 85px 34px rgba(0, 0, 0, .01), 0px 48px 29px rgba(0, 0, 0, .05), 0px 21px 21px rgba(0, 0, 0, .09), 0px 5px 12px rgba(0, 0, 0, .1);--plt-control-size: 32px;--plt-icon-size: 16px;--plt-z-highlight: 2147483646;--plt-z-ui: 2147483647}}@layer base{:host{all:initial}*,*:before,*:after{box-sizing:border-box}*{font:inherit;margin:0;padding:0;border:0}img,picture,video,canvas,svg{display:block;max-width:100%}.root{font-family:var(--plt-font-main);font-size:var(--plt-text-base);font-weight:500;line-height:1;font-feature-settings:var(--plt-font-features);color:var(--plt-color-contrast-high);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.root[data-hidden]{display:none}.root ::selection{background:hsl(from var(--plt-color-accent) h s l / 20%)}.color-preview{--_square: 3px;border-radius:2.5px;background:linear-gradient(var(--_color, transparent),var(--_color, transparent)),repeating-conic-gradient(hsl(from var(--plt-color-contrast-high) h s l / .12) 0 25%,transparent 0 50%) 0 0 / calc(var(--_square) * 2) calc(var(--_square) * 2)}.field-box{height:24px;border-radius:6px;background:hsl(from var(--plt-color-background-light) h s l / 90%);box-shadow:inset 0 1px #ffffff12}.field-box:hover:not(:disabled){background:var(--plt-color-background-light)}.field-box:focus-visible,.field-box[data-mirror-focus]{background:var(--plt-color-background-light);box-shadow:inset 0 1px #ffffff1a,inset 0 0 0 1px #ffffff14}}@layer components{@scope(.toolbar){:scope{background:var(--plt-color-background);box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);position:fixed;z-index:var(--plt-z-ui);bottom:24px;left:50%;translate:-50% 0;display:flex;align-items:center;gap:4px;width:auto;height:48px;padding:8px;border-radius:50em}.drag-handle{position:absolute;z-index:1;top:0;left:0;width:100%;height:8px;padding-top:3px;display:flex;align-items:flex-start;justify-content:center;color:var(--plt-color-contrast-low);cursor:grab;touch-action:none;.icon{pointer-events:none}&:hover{color:var(--plt-color-contrast-high)}}:scope[data-dragging],:scope[data-dragging] .drag-handle{cursor:grabbing;-webkit-user-select:none;user-select:none}:scope[data-dragging] .drag-handle{color:var(--plt-color-contrast-high)}.button{all:unset;position:relative;cursor:pointer;width:32px;height:32px;display:grid;place-items:center;border-radius:50em;color:var(--plt-color-contrast-high);&:hover{background:hsl(from var(--plt-color-contrast-high) h s l / .125)}&:focus-visible{outline:2px solid var(--plt-color-accent)}&[aria-pressed=true]{background:var(--plt-color-contrast-high);color:var(--plt-color-background)}&:disabled{pointer-events:none;opacity:.3}&[data-idle]{cursor:default;>.icon{opacity:.3}}}.jobs-slot{display:flex;justify-content:center;align-items:center;width:32px;height:32px;animation:slot-in .2s ease-out both}.jobs{animation:pop-in .2s ease-out both}.jobs-slot[data-still],.jobs-slot[data-still] .jobs,.jobs-slot[data-still] .pill{animation:none}.jobs-slot[data-leaving]{animation-name:slot-out}.jobs-slot[data-leaving] .jobs,.jobs-slot[data-leaving] .pill{animation:pop-out .15s ease-in both}.developer{overflow:visible}.developer .dev-eyes{transform-box:fill-box;transform-origin:center;animation:dev-read 3.2s ease-in-out infinite}.developer .dev-laptop{animation:dev-breathe 1.6s ease-in-out infinite alternate}.developer .dev-spark{transform-box:fill-box;transform-origin:center;animation:twinkle 2.6s ease-in-out infinite both}.pill{position:absolute;top:-1px;right:-1px;height:10px;min-width:10px;padding-inline:2px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border-radius:4px;box-shadow:0 0 0 1px var(--plt-color-background);background:var(--plt-color-accent);color:var(--plt-color-background);font-size:8px;font-weight:700;line-height:1;animation:pop-in .2s ease-out .1s both}.pill[data-alert]{background:var(--plt-color-red);color:var(--plt-color-contrast-higher);font-weight:700}.divider{width:1px;height:16px;margin-inline:4px;background:hsl(from var(--plt-color-contrast-high) h s l / .15)}@keyframes slot-in{0%{width:0;margin-inline-start:-4px}}@keyframes slot-out{to{width:0;margin-inline-start:-4px}}@keyframes pop-in{0%{scale:0}}@keyframes pop-out{to{scale:0}}@keyframes twinkle{0%,to{transform:scale(.45) rotate(0);opacity:.15}25%{transform:scale(1) rotate(20deg);opacity:1}60%{transform:scale(.6) rotate(35deg);opacity:.35}}@keyframes dev-read{0%,to{transform:translate(.5px,.5px) scaleY(1)}30%{transform:translate(1.25px,.6px) scaleY(1)}45%{transform:translate(.25px,.6px) scaleY(1)}70%{transform:translate(1px,.6px) scaleY(1)}86%{transform:translate(.5px,.5px) scaleY(1)}90%{transform:translate(.5px,.5px) scaleY(.1)}94%{transform:translate(.5px,.5px) scaleY(1)}}@keyframes dev-breathe{0%{opacity:1}to{opacity:.35}}@media(prefers-reduced-motion:reduce){.jobs-slot,.jobs,.pill,.developer *{animation:none}}}}@layer components{@scope(.job-list){:scope{position:fixed;bottom:84px;left:50%;translate:-50%;z-index:var(--plt-z-ui);width:280px;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:12px;background:var(--plt-color-background);box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);line-height:16px}.job+.job{padding-top:8px;border-top:1px dotted var(--plt-color-border)}.summary{display:flex;align-items:center;gap:8px}.status{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.job[data-status=done][data-checked] .status{color:var(--plt-color-accent)}.count,.notes{color:var(--plt-color-contrast-low)}.notes{white-space:pre-wrap}.action{all:unset;cursor:pointer;color:var(--plt-color-contrast-low)}.action:hover{color:var(--plt-color-contrast-high)}.action:focus-visible{outline:2px solid var(--plt-color-accent)}}}@layer components{@scope(.dom-tree){:scope[data-veiled]{opacity:0;pointer-events:none}:scope{position:fixed;z-index:var(--plt-z-ui);width:260px;padding-bottom:4px;display:flex;flex-direction:column;border-radius:12px;background:var(--plt-color-background);box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);overflow:hidden}.drag-handle{position:absolute;z-index:1;top:0;left:0;width:100%;height:12px;padding-top:3px;display:flex;align-items:flex-start;justify-content:center;color:var(--plt-color-contrast-low);cursor:grab;touch-action:none;.icon{pointer-events:none}&:hover{color:var(--plt-color-contrast-high)}}:scope[data-dragging=move],:scope[data-dragging=move] .drag-handle{cursor:grabbing;-webkit-user-select:none;user-select:none}:scope[data-dragging=move] .drag-handle{color:var(--plt-color-contrast-high)}.resize-handle{position:absolute;z-index:1;left:0;bottom:0;width:100%;height:6px;cursor:ns-resize;touch-action:none}:scope[data-dragging=resize],:scope[data-dragging=resize] .resize-handle{cursor:ns-resize;-webkit-user-select:none;user-select:none}.header{flex:none;display:flex;align-items:center;justify-content:space-between;height:40px;padding-inline:16px 10px;border-bottom:1px solid var(--plt-color-border);-webkit-user-select:none;user-select:none}.views{position:relative;z-index:2;display:flex;gap:12px}.view{all:unset;color:var(--plt-color-contrast-low);cursor:pointer}.view:hover{color:var(--plt-color-contrast-high)}.view[aria-pressed=true]{color:var(--plt-color-contrast-high);cursor:default}.view:focus-visible{outline:2px solid var(--plt-color-accent);border-radius:4px}.close{all:unset;position:relative;z-index:2;display:grid;place-items:center;width:20px;height:20px;border-radius:4px;color:var(--plt-color-contrast-low);cursor:pointer}.close:hover{color:var(--plt-color-contrast-high)}.close:focus-visible{outline:2px solid var(--plt-color-accent)}.frame{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}.rows{flex:1;min-height:0;display:grid;grid-template-columns:auto;align-content:start;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;padding:6px 6px 14px;outline:none}.rows::-webkit-scrollbar{display:none}.fade{position:absolute;left:1px;right:1px;pointer-events:none}.fade[data-edge=top]{top:0;height:6px;background:linear-gradient(to bottom,var(--plt-color-background),transparent)}.fade[data-edge=bottom]{bottom:0;height:12px;background:linear-gradient(to top,var(--plt-color-background),transparent)}.row{display:flex;align-items:center;gap:4px;height:24px;padding-right:8px;border-radius:6px;white-space:nowrap;cursor:default;-webkit-user-select:none;user-select:none}.row:hover{background:hsl(from var(--plt-color-contrast-high) h s l / .08)}.row[aria-selected=true]{background:var(--plt-color-accent);color:var(--plt-color-background)}.row[aria-selected=true]+.row[aria-selected=true]{border-top-left-radius:0;border-top-right-radius:0}.row[aria-selected=true]:has(+.row[aria-selected=true]){border-bottom-left-radius:0;border-bottom-right-radius:0}.row[aria-selected=true] .identifiers,.row[aria-selected=true] .details,.row[aria-selected=true] .text,.row[aria-selected=true] .toggle{color:hsl(from var(--plt-color-background) h s l / .4)}.row[data-pseudo]{font-style:italic}.row[data-pseudo]:not([aria-selected=true]){color:var(--plt-color-contrast-low)}.toggle{flex:none;display:grid;place-items:center;width:12px;height:12px;color:var(--plt-color-contrast-low);rotate:-90deg}.toggle[data-open]{rotate:0deg}.label{flex:none}.identifiers,.details,.text{color:var(--plt-color-contrast-low)}.text{margin-left:6px}}}@layer components{@scope(.selection-actions){:scope{position:var(--_place, fixed);z-index:var(--plt-z-ui);display:flex;gap:4px}.action{all:unset;display:grid;place-items:center;width:20px;height:20px;border-radius:5px;background:var(--plt-color-accent);color:var(--plt-color-background);cursor:pointer}.nudge{transform-origin:50% 100%;animation:nudge .8s ease-in-out both}@keyframes nudge{0%{transform:rotate(0) scale(1)}12%{transform:rotate(-16deg) scale(1.2)}28%{transform:rotate(13deg) scale(1.2)}44%{transform:rotate(-9deg) scale(1.12)}60%{transform:rotate(5deg) scale(1.06)}76%{transform:rotate(-2deg) scale(1)}to{transform:rotate(0) scale(1)}}.busy{cursor:default}.busy .cancel{display:none}button.busy{cursor:pointer;&:hover,&:focus-visible{.spinner{display:none}.cancel{display:block}}}.spinner{animation:spin .8s steps(8) infinite}.busy[data-stuck]{background:var(--plt-color-red);.spinner{animation:none}}@keyframes spin{to{rotate:1turn}}@media(prefers-reduced-motion:reduce){.spinner,.nudge{animation:none}}.action:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:2px}}}@layer components{@scope(.property-dialog)to (.editor){:scope[data-veiled]{opacity:0;pointer-events:none}:scope{position:var(--_place, fixed);z-index:var(--plt-z-ui);background:var(--plt-color-background);border-radius:12px;box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);overflow:hidden;width:260px;max-height:calc(100vh - 16px);display:flex;flex-direction:column}.drag-handle{position:absolute;z-index:1;top:0;left:0;width:100%;height:12px;padding-top:3px;display:flex;align-items:flex-start;justify-content:center;color:var(--plt-color-contrast-low);cursor:grab;touch-action:none;.icon{pointer-events:none}&:hover{color:var(--plt-color-contrast-high)}}:scope[data-dragging=move],:scope[data-dragging=move] .drag-handle{cursor:grabbing;-webkit-user-select:none;user-select:none}:scope[data-dragging=move] .drag-handle{color:var(--plt-color-contrast-high)}.resize-handle{position:absolute;z-index:1;left:0;bottom:0;width:100%;height:6px;cursor:ns-resize;touch-action:none}:scope[data-dragging=resize],:scope[data-dragging=resize] .resize-handle{cursor:ns-resize;-webkit-user-select:none;user-select:none}.properties-frame{position:relative;min-height:0;display:flex;flex-direction:column;border-top:1px solid var(--plt-color-border)}.properties{min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:12px 16px;display:flex;flex-direction:column;gap:8px}.properties::-webkit-scrollbar{display:none}.fade{position:absolute;left:1px;right:1px;height:12px;pointer-events:none}.fade[data-edge=top]{top:0;background:linear-gradient(to bottom,var(--plt-color-background),transparent)}.fade[data-edge=bottom]{bottom:0;background:linear-gradient(to top,var(--plt-color-background),transparent)}.no-match{margin:0;padding:12px 16px;line-height:16px;color:var(--plt-color-contrast-low);overflow-wrap:anywhere}.group-label{color:var(--plt-color-contrast-low);-webkit-user-select:none;user-select:none}.group-divider{border-top:1px dotted var(--plt-color-border);margin-block:4px}.footer{position:relative;padding:12px 16px;color:var(--plt-color-contrast-low);&:after{content:\"\";position:absolute;top:0;left:16px;width:calc(100% - 32px);border-top:1px dotted var(--plt-color-border)}}.footer kbd{font:inherit;color:var(--plt-color-contrast-high)}.footer .alert{color:var(--plt-color-red)}}@scope(.property-dialog){.property-label[data-updated],.row-labels>[data-updated]{animation:row-updated 1s ease-out}@keyframes row-updated{0%,30%{color:var(--plt-color-accent)}}}}@layer components{@scope(.property-panel)to (.panel-rows>*){:scope{position:fixed;z-index:var(--plt-z-ui);width:260px;max-height:calc(100vh - 16px);display:flex;flex-direction:column;border-radius:12px;background:var(--plt-color-background);box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);overflow:hidden;outline:none}.drag-handle{position:absolute;z-index:1;top:0;left:0;width:100%;height:12px;padding-top:3px;display:flex;align-items:flex-start;justify-content:center;color:var(--plt-color-contrast-low);cursor:grab;touch-action:none;.icon{pointer-events:none}&:hover{color:var(--plt-color-contrast-high)}}:scope[data-headerless] .panel-rows{padding-block:16px}:scope[data-dragging],:scope[data-dragging] .drag-handle{cursor:grabbing;-webkit-user-select:none;user-select:none}.panel-header{flex:none;display:flex;align-items:center;justify-content:space-between;height:40px;padding-inline:16px 10px;border-bottom:1px solid var(--plt-color-border);-webkit-user-select:none;user-select:none}.panel-close{all:unset;position:relative;z-index:2;display:grid;place-items:center;width:20px;height:20px;border-radius:4px;color:var(--plt-color-contrast-low);cursor:pointer;&:hover{color:var(--plt-color-contrast-high)}&:focus-visible{outline:2px solid var(--plt-color-accent)}}.panel-rows{min-height:0;overflow-y:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px}.footer{flex:none;position:relative;padding:12px 16px;line-height:16px;color:var(--plt-color-contrast-low);&:after{content:\"\";position:absolute;top:0;left:16px;width:calc(100% - 32px);border-top:1px dotted var(--plt-color-border)}}}}@layer components{@scope(.property-search){:scope{position:relative}.pills{display:flex;gap:6px;padding:12px 16px 0}.pill-separator{flex:none;width:1px;height:18px;background:var(--plt-color-border)}.pill{display:flex;align-items:center;max-width:100%;min-width:0;height:18px;padding-inline:4px 1px;border-radius:4px;background:var(--plt-color-accent);box-shadow:inset 0 1px #ffffff7f;color:var(--plt-color-background);font-size:10px;line-height:18px;white-space:nowrap}.pill-remove{all:unset;width:16px;height:18px;display:grid;place-items:center;color:var(--plt-color-background);opacity:.5;cursor:pointer;&:hover{opacity:1}&:focus-visible{opacity:1;outline:2px solid var(--plt-color-background);outline-offset:-2px;border-radius:4px}}.pill-toggle{flex:none;appearance:none;margin:0;border:0;font-family:inherit;font-weight:inherit;padding-inline:4px;cursor:pointer}.pill-switch{all:unset;cursor:pointer}.pill-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill-remove{flex:none}.pill[data-off]{background:hsl(from var(--plt-color-contrast-high) h s l / 20%);box-shadow:inset 0 1px #ffffff26;color:var(--plt-color-contrast-high);.pill-remove{color:var(--plt-color-contrast-high)}}.pill-toggle:focus-visible,.pill-switch:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:1px;border-radius:4px}.modifiers-frame{position:relative;border-top:1px solid var(--plt-color-border)}.modifiers{display:flex;flex-direction:column;gap:2px;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:8px;&::-webkit-scrollbar{display:none}}.fade{position:absolute;left:1px;right:1px;height:12px;pointer-events:none;opacity:0;transition:opacity .15s ease-out;&[data-shown]{opacity:1}}.fade[data-edge=top]{top:0;background:linear-gradient(to bottom,var(--plt-color-background),transparent)}.fade[data-edge=bottom]{bottom:0;background:linear-gradient(to top,var(--plt-color-background),transparent)}.modifier{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,max-content);column-gap:8px;row-gap:2px;padding:6px 8px;border-radius:6px;cursor:pointer;&[data-active]{background:hsl(from var(--plt-color-contrast-high) h s l / 10%)}}.modifier-name,.modifier-syntax{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.modifier-name{color:var(--plt-color-contrast-high)}.modifier-syntax{justify-self:end;color:var(--plt-color-contrast-low);font-variant-numeric:tabular-nums}.modifier-description{grid-column:1 / -1;min-width:0;overflow:hidden;color:var(--plt-color-contrast-low);text-overflow:ellipsis;white-space:nowrap}.modifier[data-used] .modifier-name{color:var(--plt-color-accent)}.modifier[data-window]+.modifier,:not([data-list=widths])>.modifier[data-used]+.modifier:not([data-used]){position:relative;margin-top:9px;&:before{content:\"\";position:absolute;inset:-5px 8px auto;border-top:1px solid var(--plt-color-border)}}.modifier-none{padding:6px 8px;color:var(--plt-color-contrast-low)}.field{position:relative;flex:1;min-width:0;display:flex}.suggestion{position:absolute;inset:0;padding-inline:16px;font-size:12px;line-height:40px;white-space:pre;overflow:hidden;pointer-events:none;color:var(--plt-color-contrast-low)}.typed{color:transparent}.input{all:unset;box-sizing:border-box;flex:1;min-width:0;width:100%;height:40px;padding-inline:16px;font-size:12px;&:focus-visible{outline:none}&::placeholder{color:var(--plt-color-contrast-low)}&::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none;display:none}}.pill-force{display:inline-flex;align-items:center;gap:4px;color:var(--plt-color-contrast-low);white-space:nowrap;cursor:pointer;.force-box{position:relative;display:inline-grid;place-items:center;width:14px;height:14px}input{appearance:none;margin:0;width:14px;height:14px;border-radius:4px;background:transparent;box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .3);cursor:pointer;&:checked{background:var(--plt-color-accent);box-shadow:inset 0 1px #ffffff80}&:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:1px}}.force-box svg{position:absolute;color:var(--plt-color-background);pointer-events:none;path{stroke-width:1.5px}}&:hover{color:var(--plt-color-contrast-high)}&:hover input:not(:checked){box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .4)}}}}@layer components{@scope(.page-anchor){:scope{display:contents;--_place: fixed}:scope[data-page]{display:block;position:absolute;width:100%;height:0;overflow-x:clip;--_place: absolute}}}@layer components{@scope(.highlight){:scope{position:var(--_place, fixed);z-index:var(--plt-z-highlight);pointer-events:none;border:1px solid var(--plt-color-accent)}:scope[data-variant=selected]{box-shadow:0 0 0 1px var(--plt-color-accent)}:scope[data-variant=dots]{border-color:transparent}:scope[data-working]:before{content:\"\";position:absolute;inset:0;background:hsl(from var(--plt-color-accent) h s l / 10%);opacity:0;will-change:opacity;animation:breathe 2.4s ease-in-out infinite}@keyframes breathe{50%{opacity:1}}@media(prefers-reduced-motion:reduce){:scope[data-working]:before{opacity:.5;animation:none}}:scope[data-variant=flash]{outline:1px solid var(--plt-color-accent);background:hsl(from var(--plt-color-accent) h s l / 15%);animation:flash .9s ease-out forwards}@keyframes flash{0%,40%{opacity:1}20%,60%{opacity:.15}to{opacity:0}}@media(prefers-reduced-motion:reduce){:scope[data-variant=flash]{animation:none}}.label{position:absolute;left:-1px;bottom:100%;margin-bottom:5px;height:20px;padding-inline:4px;line-height:20px;border-radius:5px;background:var(--plt-color-accent);color:var(--plt-color-background);font-size:var(--plt-text-base);white-space:nowrap;display:flex;box-sizing:border-box;&[data-inside]{bottom:auto;top:3px;left:3px;margin:0}}.name{min-width:0;overflow:hidden;text-overflow:ellipsis}.size{flex:none;margin-left:4px;overflow:hidden;opacity:.4}.label[data-compact] .size{max-width:0;margin-left:0}.label[data-below]{bottom:auto;top:100%;margin-bottom:0;margin-top:5px}.label[data-inside-bottom]{bottom:3px;left:3px;margin:0}.label[data-flipped]{left:auto;right:-1px;&[data-inside]{left:auto;right:3px}&[data-below]{left:auto;right:-1px}}.handle{position:absolute;box-sizing:border-box;width:8px;height:8px;border:2px solid var(--plt-color-accent);border-radius:50%;background:var(--plt-color-contrast-higher);&[data-corner=top-left]{top:-1px;left:-1px;translate:-50% -50%}&[data-corner=top-right]{top:-1px;right:-1px;translate:50% -50%}&[data-corner=bottom-left]{bottom:-1px;left:-1px;translate:-50% 50%}&[data-corner=bottom-right]{bottom:-1px;right:-1px;translate:50% 50%}}}}@layer components{@scope(.box-areas){.area{position:var(--_place, fixed);z-index:var(--plt-z-highlight);pointer-events:none;--_color: var(--plt-color-accent);--_fill: 30%;--_lines: 50%;background-color:hsl(from var(--_color) h s l / var(--_fill));background-image:repeating-linear-gradient(-45deg,hsl(from var(--_color) h s l / var(--_lines)) 0 1px,transparent 1px 4px);background-size:calc(4px*sqrt(2)) calc(4px*sqrt(2));background-position:var(--_x) var(--_y)}.area[data-box=margin]{--_color: var(--plt-color-yellow);--_fill: 20%;--_lines: 35%}}}@layer components{@scope(.grid-overlay){.line,.frame,.number{position:var(--_place, fixed);z-index:var(--plt-z-highlight);pointer-events:none}.line[data-axis=column]{width:0;border-left:1px dashed hsl(from var(--plt-color-accent) h s l / 70%)}.line[data-axis=row]{height:0;border-top:1px dashed hsl(from var(--plt-color-accent) h s l / 70%)}.frame{box-sizing:border-box;border:1px dashed hsl(from var(--plt-color-accent) h s l / 70%)}.number{padding:2px 4px;border-radius:5px;background:var(--plt-color-accent);color:var(--plt-color-background);font-size:var(--plt-text-base);font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap}.number[data-axis=column]{margin-top:4px;translate:-50% 0;&[data-edge=start]{translate:0 0}&[data-edge=end]{translate:-100% 0}}.number[data-axis=row]{margin-left:-4px;translate:-100% -50%;&[data-edge=start]{translate:-100% -100%}&[data-edge=end]{translate:-100% 0}}}}@layer components{@scope(.measurements){:scope{position:fixed;inset:0;z-index:var(--plt-z-highlight);pointer-events:none}.box{position:fixed;box-sizing:border-box;border:1px solid var(--plt-color-red)}.line,.guide{position:fixed}.line[data-axis=x]{height:0;border-top:1px solid var(--plt-color-red)}.line[data-axis=y]{width:0;border-left:1px solid var(--plt-color-red)}.guide[data-axis=x]{height:0;border-top:1px dashed var(--plt-color-red)}.guide[data-axis=y]{width:0;border-left:1px dashed var(--plt-color-red)}.value{position:absolute;left:50%;top:50%;translate:-50% -50%;height:16px;padding-inline:4px;border-radius:4px;background:var(--plt-color-red);color:var(--plt-color-contrast-higher);font-size:var(--plt-text-base);line-height:16px;white-space:nowrap;font-variant-numeric:tabular-nums}}}@layer components{@scope(.property-label){:scope{-webkit-user-select:none;user-select:none}}}@layer components{@scope(.property-input-text){:scope{--_padding: 6px;display:block;width:100%;min-width:0;padding-inline:var(--_padding);color:var(--plt-color-contrast-high);font-variant-numeric:tabular-nums;outline:none;cursor:text;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;&:focus{text-overflow:clip}&[data-scrub]{padding-right:22px}&[data-icon]{padding-left:24px}&::placeholder{color:var(--plt-color-contrast-low);opacity:1}&:disabled{color:var(--plt-color-contrast-low);-webkit-text-fill-color:currentColor;opacity:1;cursor:default}}}@scope(.input-wrap){:scope[data-dial] .property-input-text{padding-right:26px}:scope{position:relative;display:block;min-width:0}.mirror-selection{position:absolute;inset:0;padding-inline:6px;line-height:24px;font-variant-numeric:tabular-nums;white-space:pre;overflow:hidden;color:transparent;pointer-events:none;&[data-icon]{padding-left:24px}}.mirror-selection>span{background:hsl(from var(--plt-color-accent) h s l / 20%)}.input-icon{position:absolute;top:50%;left:6px;width:12px;height:12px;translate:0 -50%;pointer-events:none}}@scope(.input-wrap[data-tokens]){.token-button{all:unset;position:absolute;top:50%;right:4px;display:grid;place-items:center;width:16px;height:16px;translate:0 -50%;color:var(--plt-color-contrast-low);cursor:pointer;opacity:0;&:hover{color:var(--plt-color-contrast-high)}}:scope.scrub-field .token-button{right:18px}:scope[data-dial] .token-button{right:22px}:scope:is(:hover,:focus-within,[data-tokens-open]){.token-button{opacity:1}.property-input-text{padding-right:20px}&.scrub-field .property-input-text{padding-right:34px}&[data-dial] .property-input-text{padding-right:38px}}:scope[data-tokens-open] .token-button{color:var(--plt-color-accent)}}@scope(.input-wrap[data-disabled]){.scrub-handle{pointer-events:none}}}@layer components{@scope(.property-row){:scope{display:flex;align-items:center;justify-content:space-between;gap:6px}.values{flex:none;width:128px;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}:scope[data-action]>.values{width:98px;margin-inline-start:auto}.action{flex:none;width:24px}}}@layer components{@scope(.property-select){:scope{min-width:0}.trigger{position:relative;display:flex;align-items:center;width:100%;padding-inline:6px 20px;color:var(--plt-color-contrast-high);text-align:left;outline:none;cursor:pointer}.value,.label{display:flex;align-items:baseline;min-width:0;white-space:nowrap}.text{flex:none;max-width:100%;overflow:hidden;text-overflow:ellipsis}.hint{flex:0 1 auto;min-width:0;margin-left:4px;overflow:hidden;text-overflow:ellipsis;color:var(--plt-color-contrast-low)}.placeholder{color:var(--plt-color-contrast-low)}.chevron{position:absolute;top:50%;right:8px;translate:0 -50%;pointer-events:none}.menu{position:fixed;z-index:10;width:max-content;max-width:240px;overflow:hidden;border-radius:10px;background:var(--plt-color-background-light);box-shadow:inset 0 1px #ffffff12,inset 0 0 0 1px #ffffff0d,var(--plt-shadow-lg);color:var(--plt-color-contrast-high)}.menu-list{max-height:320px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:4px;&::-webkit-scrollbar{display:none}}.option{display:flex;align-items:center;gap:8px;height:24px;padding-inline:8px 24px;border-radius:6px;white-space:nowrap;cursor:pointer;&[data-active]{background:hsl(from var(--plt-color-contrast-high) h s l / 10%)}}.separator{height:1px;margin-block:4px;background:var(--plt-color-border)}.option-icon{flex:none;width:12px;height:12px}.trigger .option-icon{margin-right:6px}.content{display:flex;align-items:center;gap:6px;min-width:0}.check{flex:none;width:8px}:scope[data-icon-only] .trigger{justify-content:center;padding-inline:0}:scope[data-icon-only] .trigger .option-icon{margin-right:0}}}@layer components{@scope(.token-menu){:scope{position:fixed;z-index:2;width:max-content;max-width:280px;overflow:hidden;border-radius:10px;background:var(--plt-color-background-light);box-shadow:inset 0 1px #ffffff12,inset 0 0 0 1px #ffffff0d,var(--plt-shadow-lg);color:var(--plt-color-contrast-high)}.token-list{max-height:240px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:4px;&::-webkit-scrollbar{display:none}}.token-option{display:flex;align-items:center;gap:8px;height:24px;padding-inline:8px;border-radius:6px;white-space:nowrap;cursor:pointer;&[data-active]{background:hsl(from var(--plt-color-contrast-high) h s l / 10%)}&:not(:has(.token-value)){padding-right:12px}}.token-check{flex:none;display:flex;width:8px}.token-swatch{--_square: 2px;flex:none;width:10px;height:10px;box-shadow:inset 0 0 0 1px #ffffff26}.token-image{flex:none;width:16px;height:16px;border-radius:3px;background:center / cover no-repeat;box-shadow:inset 0 0 0 1px #ffffff26}.token-name{min-width:0;overflow:hidden;text-overflow:ellipsis}.token-url{display:flex}.token-folder,.token-file{min-width:0;overflow:hidden;text-overflow:ellipsis;direction:rtl;>span{direction:ltr;unicode-bidi:bidi-override}}.token-folder{color:var(--plt-color-contrast-low)}.token-file{flex-shrink:0;max-width:100%}.token-value{flex:none;max-width:45%;margin-left:auto;padding-left:12px;overflow:hidden;text-overflow:ellipsis;color:var(--plt-color-contrast-low);font-variant-numeric:tabular-nums}.token-none{padding:6px 8px;color:var(--plt-color-contrast-low)}}}@layer components{@scope(.context-menu){:scope{position:fixed;z-index:var(--plt-z-ui);min-width:140px;padding:4px;border-radius:10px;background:var(--plt-color-background-light);box-shadow:inset 0 1px #ffffff12,inset 0 0 0 1px #ffffff0d,var(--plt-shadow-lg);color:var(--plt-color-contrast-high);outline:none}.context-item{display:flex;align-items:center;height:24px;padding-inline:8px;border-radius:6px;white-space:nowrap;cursor:pointer;&[data-active]{background:hsl(from var(--plt-color-contrast-high) h s l / 10%)}&[aria-disabled]{color:var(--plt-color-contrast-low);cursor:default}}}}@layer components{@scope(.icon){:scope{display:block;flex:none}}}@layer components{@scope(.scrub-field){:scope{position:relative;display:block;min-width:0}.scrub-handle{position:absolute;top:50%;right:8px;width:8px;height:16px;translate:0 -50%;color:var(--plt-color-contrast-high);cursor:ns-resize;touch-action:none;&:before{content:\"\";position:absolute;inset:-4px -8px -4px -2px}svg{display:block}&[data-dial]{right:4px;width:16px;&:before{inset:-4px -4px -4px -2px}}}}}@layer components{@scope(.scroll-thumb){:scope{position:absolute;right:3px;width:4px;border-radius:2px;background:hsl(from var(--plt-color-contrast-high) h s l / .2);opacity:0;transition:opacity .15s ease-out;touch-action:none;-webkit-user-select:none;user-select:none}:scope:before{content:\"\";position:absolute;inset:0 -3px}:scope[data-axis=x]{right:auto;bottom:3px;width:auto;height:4px}:scope[data-axis=x]:before{inset:-3px 0}:scope[data-visible]{opacity:1}:scope:hover,:scope[data-dragging]{background:hsl(from var(--plt-color-contrast-high) h s l / .4)}@media(prefers-reduced-motion:reduce){:scope{transition:none}}}}@layer components{@scope(.tooltip-anchor){:scope{position:relative;display:inline-flex;&[data-block]{display:block;min-width:0}}.tooltip{position:fixed;z-index:1;left:50%;bottom:100%;margin-bottom:4px;translate:-50% 0;height:24px;padding-inline:8px;line-height:24px;border-radius:6px;background:var(--plt-color-background);color:var(--plt-color-contrast-high);font-size:11px;white-space:nowrap;box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);pointer-events:none;opacity:0;visibility:hidden;scale:.96;transform-origin:50% 100%;transition:opacity .1s ease-in 40ms,scale .1s ease-in 40ms,visibility .1s 40ms;&[data-detail]{height:auto;width:max-content;max-width:240px;white-space:normal;padding:6px 8px;line-height:14px;border-radius:6px;display:flex;flex-direction:column;.detail{color:var(--plt-color-contrast-low)}}.shortcut{margin-left:6px;color:var(--plt-color-contrast-low)}&[data-side=bottom]{bottom:auto;top:100%;margin-bottom:0;margin-top:4px;transform-origin:50% 0}&[data-align=end]{left:auto;right:0;translate:none;transform-origin:100% 100%}&[data-align=end][data-side=bottom]{transform-origin:100% 0}&[data-align=start]{left:0;translate:none;transform-origin:0 100%}&[data-align=start][data-side=bottom]{transform-origin:0 0}}.tooltip[data-open]{opacity:1;visibility:visible;scale:1;transition:opacity .2s cubic-bezier(.22,1,.36,1),scale .2s cubic-bezier(.22,1,.36,1),visibility 0s}.tooltip[data-instant]{transition:none}@media(prefers-reduced-motion:reduce){.tooltip,.tooltip[data-open]{scale:1;transition:none}}}}@layer components{@scope(.comment-widget){:scope[data-veiled]{opacity:0;pointer-events:none}:scope{position:var(--_place, fixed);z-index:var(--plt-z-ui);width:280px;max-height:calc(100vh - 16px);display:flex;flex-direction:column;border-radius:12px;background:var(--plt-color-background);box-shadow:inset 0 0 0 1px #ffffff26,var(--plt-shadow-lg);overflow:hidden;font-size:12px;line-height:16px}.drop-overlay{position:absolute;z-index:2;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:inherit;background:hsl(from var(--plt-color-background) h s l / .7);box-shadow:inset 0 0 0 1px #ffffff26;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--plt-color-contrast-high);text-align:center;pointer-events:none}.drag-handle{position:absolute;z-index:1;top:0;left:0;width:100%;height:12px;padding-top:3px;display:flex;align-items:flex-start;justify-content:center;color:var(--plt-color-contrast-low);cursor:grab;touch-action:none;.icon{pointer-events:none}&:hover{color:var(--plt-color-contrast-high)}}:scope[data-dragging],:scope[data-dragging] .drag-handle{cursor:grabbing;-webkit-user-select:none;user-select:none}:scope[data-dragging] .drag-handle{color:var(--plt-color-contrast-high)}.messages-frame{position:relative;min-height:0;margin-top:4px;max-height:396px;display:flex;flex-direction:column;border-bottom:1px solid var(--plt-color-border)}.messages{min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;display:flex;flex-direction:column;align-items:flex-start;gap:16px;padding:16px;font-size:var(--plt-text-base)}.messages::-webkit-scrollbar{display:none}.fade{position:absolute;left:1px;right:1px;height:12px;pointer-events:none;opacity:0;transition:opacity .15s ease-out}.fade[data-on]{opacity:1}.fade[data-edge=top]{top:-3px;height:20px;background:linear-gradient(to bottom,var(--plt-color-background) 8px,transparent)}.fade[data-edge=bottom]{bottom:0;background:linear-gradient(to top,var(--plt-color-background),transparent)}.message{margin:0;max-width:100%;color:var(--plt-color-contrast-high);white-space:pre-wrap;overflow-wrap:anywhere}.message:not([data-from]){display:flex;flex-direction:column;gap:8px;& p{margin:0}}.sent-images{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px}.message[data-from=agent]{align-self:flex-end;max-width:90%;padding:8px;border-radius:6px 6px 2px;background:hsl(from var(--plt-color-accent) h s l / .15);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-accent) h s l / .05);text-wrap:pretty}.agent-reply{display:flex;flex-direction:column;align-self:flex-end;max-width:90%;>.message[data-from=agent]{align-self:stretch;max-width:none}}.choices{display:flex;flex-wrap:wrap;gap:6px}.choice{height:20px;padding:0 6px;border:none;border-radius:4px;background:hsl(from var(--plt-color-contrast-high) h s l / .15);color:var(--plt-color-contrast-high);font:inherit;font-size:10px;line-height:20px;cursor:pointer;&:first-child:not([data-secondary]){background:var(--plt-color-contrast-high);color:var(--plt-color-background)}&:hover:not(:disabled){opacity:.9}&:disabled{opacity:.5;cursor:default}}.message[data-error]{background:hsl(from var(--plt-color-red) h s l / .2);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-red) h s l / .1);white-space:normal}.message[data-from=agent]:not([data-pending]){display:flex;flex-direction:column;gap:6px;white-space:normal;& p,ul,ol,pre{margin:0}& ul,ol{padding-left:16px}& li+li{margin-top:2px}& strong{font-weight:600;color:var(--plt-color-contrast-higher)}& a{color:inherit;text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}& code{padding:0 3px;border-radius:3px;background:hsl(from var(--plt-color-contrast-high) h s l / .1);font-family:var(--plt-font-mono);font-size:11px}& pre{max-width:100%;overflow-x:auto;padding:6px 8px;border-radius:4px;background:hsl(from var(--plt-color-contrast-high) h s l / .1);white-space:pre;& code{padding:0;background:none}}}.message[data-pending]{background-image:linear-gradient(90deg,hsl(from var(--plt-color-contrast-high) h s l / .4) 0%,hsl(from var(--plt-color-contrast-high) h s l / .4) 40%,var(--plt-color-contrast-high) 50%,hsl(from var(--plt-color-contrast-high) h s l / .4) 60%,hsl(from var(--plt-color-contrast-high) h s l / .4) 100%),linear-gradient(transparent,transparent);background-size:300% 100%,100% 100%;background-clip:text,padding-box;-webkit-background-clip:text,padding-box;color:transparent;animation:shimmer 1.5s linear infinite}@keyframes shimmer{0%{background-position:100% 0,0 0}to{background-position:0% 0,0 0}}@media(prefers-reduced-motion:reduce){.fade{transition:none}.message[data-pending]{background-image:none;background-clip:padding-box;-webkit-background-clip:padding-box;color:var(--plt-color-contrast-high);animation:none}}.composer{display:flex;flex-direction:column;padding:0 16px 12px}.composer:has(.menu-frame){padding-bottom:0}.menu-frame{position:relative;margin:0 -16px;border-top:1px solid var(--plt-color-border)}.menu-fade{position:absolute;left:1px;right:1px;height:12px;pointer-events:none;opacity:0;transition:opacity .15s ease-out;&[data-shown]{opacity:1}&[data-edge=top]{top:0;background:linear-gradient(to bottom,var(--plt-color-background),transparent)}&[data-edge=bottom]{bottom:0;background:linear-gradient(to top,var(--plt-color-background),transparent)}}.attachments{margin:0;padding:16px 0 0;list-style:none;display:grid;grid-template-columns:repeat(5,42px);justify-content:space-between;row-gap:10px}.attachment{position:relative;width:42px;height:42px;border-radius:6px;background:var(--plt-color-background-light);box-shadow:0 0 0 1px #0003,0 1px 3px #0003,inset 0 0 0 1px #ffffff1a;& img{display:block;width:100%;height:100%;border-radius:inherit;object-fit:cover}&:has(img):after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #fff3;pointer-events:none}}.file-type{display:grid;place-items:center;width:100%;height:100%;box-sizing:border-box;padding-left:.1em;color:var(--plt-color-contrast-high);font-size:8px;font-weight:600;letter-spacing:.1em;line-height:1;text-align:center}.detach{all:unset;position:absolute;z-index:1;top:-4px;right:-4px;display:grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#000c;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);box-shadow:0 0 0 1px #fff3,0 5px 2px #00000003,0 3px 2px #0000000d,0 1px 1px #00000017,0 0 1px #0000001a;color:var(--plt-color-contrast-higher);cursor:pointer;opacity:0;.icon{width:6px;height:6px}&:focus-visible{opacity:1;outline:2px solid var(--plt-color-accent);outline-offset:1px}}.attachment:hover .detach{opacity:1}.action-chip-row{display:flex;gap:4px;min-width:0;padding-top:12px}.action-chip{display:inline-flex;flex:none;min-width:0;max-width:100%;align-items:center;align-self:flex-start;height:18px;padding-inline:4px;border-radius:4px;background:var(--plt-color-accent);box-shadow:inset 0 1px #ffffff12;color:var(--plt-color-background);font-size:10px;line-height:18px;white-space:nowrap;&:has(.action-remove){padding-inline:4px 1px}}.action-chip:has(.action-chip-label){flex:0 1 auto}.action-chip-label{min-width:0;overflow:hidden;text-overflow:ellipsis}.action-remove{all:unset;display:grid;place-items:center;width:16px;height:18px;color:var(--plt-color-background);opacity:.5;cursor:pointer;&:hover,&:focus-visible{opacity:1}}.actions-menu{display:flex;flex-direction:column;gap:2px;font-size:var(--plt-text-base);line-height:1;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:8px;&::-webkit-scrollbar{display:none}}.action-option{display:grid;row-gap:2px;padding:6px 8px;border-radius:6px;cursor:pointer;&[data-active]{background:hsl(from var(--plt-color-contrast-high) h s l / 10%)}}.action-name{color:var(--plt-color-contrast-high)}.action-head{display:flex;align-items:baseline;gap:8px;min-width:0}.action-head .action-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.action-author{margin-left:auto;flex-shrink:0;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--plt-color-contrast-low)}.action-description{color:var(--plt-color-contrast-low);line-height:14px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.action-none{padding:6px 8px;color:var(--plt-color-contrast-low)}.mention-group{padding:8px 8px 2px;color:var(--plt-color-contrast-low);font-size:10px;&:not(:first-child){padding-top:14px}}.mention-option{display:flex;align-items:center;gap:6px;min-width:0;.action-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.action-description{margin-left:auto;flex-shrink:0;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}.mention-swatch{--_square: 2px;flex-shrink:0;width:10px;height:10px;box-shadow:inset 0 0 0 1px #ffffff26}.mention{color:var(--plt-color-accent)}.field-frame{position:relative;margin-inline:-16px;padding-inline:16px}.field{all:unset;display:block;box-sizing:border-box;width:100%;min-height:40px;max-height:120px;padding-block:12px;color:var(--plt-color-contrast-high);white-space:pre-wrap;overflow-wrap:anywhere;overflow-y:auto;scrollbar-width:none;resize:none;&::-webkit-scrollbar{display:none}&::placeholder{color:var(--plt-color-contrast-low)}}.field[data-reply]{font-size:var(--plt-text-base)}.buttons{display:flex;justify-content:space-between;&[hidden]{display:none}}.attach,.send{all:unset;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:hsl(from var(--plt-color-contrast-high) h s l / .2);cursor:pointer;&:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:2px}}.attach{color:var(--plt-color-contrast-high);&:hover{background:hsl(from var(--plt-color-contrast-high) h s l / .25)}}.send-group{display:flex;gap:8px}.send{color:var(--plt-color-background);&:not(:disabled){background:var(--plt-color-accent)}&:not(:disabled):hover{background:hsl(from var(--plt-color-accent) h s l / .9)}&:disabled{cursor:default}}.footer{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;height:40px;padding-inline:16px;border-top:1px solid var(--plt-color-border);color:var(--plt-color-contrast-low);font-size:var(--plt-text-base)}.resolve{all:unset;display:flex;align-items:center;gap:4px;padding-block:8px;margin-block:-8px;color:var(--plt-color-contrast-high);cursor:pointer;&:hover{opacity:.9}&:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:2px;border-radius:2px}}}}@layer components{@scope(.props-list){.prop-value{margin-left:6px}.prop-hint{margin-left:6px;color:var(--plt-color-contrast-low)}}@scope(.props-how){:scope{color:var(--plt-color-contrast-low)}code{color:var(--plt-color-contrast-high)}}}@layer components{@scope(.confetti){:scope{position:fixed;z-index:var(--plt-z-ui);width:0;height:0;pointer-events:none}.piece{position:absolute;top:0;translate:-50% -50%;background:var(--plt-color-accent);will-change:transform,opacity}.piece[data-shape=strip]{width:3px;height:7px;border-radius:1px}.piece[data-shape=square]{width:5px;height:5px;border-radius:1px}.piece[data-shape=dot]{width:4px;height:4px;border-radius:50%}.piece[data-color=high]{background:var(--plt-color-contrast-high)}.piece[data-color=higher]{background:var(--plt-color-contrast-higher)}}}@layer components{@scope(.viewport-width){:scope{position:fixed;z-index:var(--plt-z-ui);top:0;left:0;right:0;height:6px;user-select:none;-webkit-user-select:none}.bar{position:absolute;top:0;left:0;right:0;height:48px;visibility:hidden;transition:visibility 0s .15s}.ticks{position:absolute;inset:0 0 auto;height:8px;background:repeating-linear-gradient(to right,var(--plt-color-accent) 0 1px,transparent 1px 50px) 50px 0 / 100% 8px no-repeat,repeating-linear-gradient(to right,var(--plt-color-accent) 0 1px,transparent 1px 10px) 10px 0 / 100% 4px no-repeat;transform-origin:top;scale:1 0;transition:scale .15s ease-out}.width,.breakpoint{all:unset;position:absolute;top:8px;height:20px;padding-inline:4px;border-radius:5px;font-size:11px;line-height:20px;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer;opacity:0;translate:0 -4px;transition:opacity .15s ease-out,translate .15s ease-out;&:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:2px}}.width{z-index:1;right:8px;background:var(--plt-color-background);color:var(--plt-color-contrast-high)}.breakpoint{z-index:2;transform:translate(-50%);background:var(--plt-color-accent);color:var(--plt-color-background)}.reach{position:absolute;top:12px;left:0;right:0;height:10px;opacity:0;translate:0 -4px;transition:opacity .15s ease-out,translate .15s ease-out}.span{position:absolute;top:0;height:10px;border-radius:3px;background:linear-gradient(#0003 0 0),#fff6;&[data-cut]{border-start-end-radius:0;border-end-end-radius:0}&[data-target]{overflow:hidden;background:hsl(from var(--plt-color-accent) h s l / .5);box-shadow:inset 0 0 0 1px var(--plt-color-accent)}&[data-target]:before{content:\"\";position:absolute;inset:0;background:var(--plt-color-accent);opacity:0;will-change:opacity;animation:glow 2.4s ease-in-out .15s 2}}@keyframes glow{50%{opacity:1}}:scope[data-bars]{.bar{height:66px}.width,.breakpoint{top:26px}}:scope:is(:hover,[data-resizing],[data-reach]){.reach{opacity:1;translate:0 0;@starting-style{opacity:0;translate:0 -4px}}.bar{visibility:visible;transition-delay:0s}.ticks{scale:1 1}.width,.breakpoint{opacity:1;translate:0 0}}:scope[data-reach]:not(:hover,[data-resizing]) :is(.width,.breakpoint:not([data-edge])){opacity:0;translate:0 -4px;pointer-events:none}:scope[data-reach]:not(:hover,[data-resizing]) .breakpoint[data-edge=other]{background:linear-gradient(#0003 0 0),#fff6;color:#fff;box-shadow:0 0 0 1px #fff;&[data-tone]{box-shadow:none}&[data-tone=dark]{color:var(--plt-color-background)}}@media(prefers-reduced-motion:reduce){.span[data-target]:before{animation:none;display:none}.bar,.ticks,.width,.breakpoint,.reach{transition:none}}}}@layer components{@scope(.layer-list-row)to (.property-panel){:scope{align-items:flex-start}:scope>:first-child{min-height:24px;display:flex;align-items:center}.layer-list{display:flex;flex-direction:column;gap:8px;min-width:0}.layer-chip{display:flex;align-items:center;min-width:0}.layer-chip[data-open]{background:var(--plt-color-background-light);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2)}.layer-chip-open{all:unset;flex:1;min-width:0;height:100%;display:flex;align-items:center;gap:6px;padding-left:6px;color:var(--plt-color-contrast-high);cursor:pointer}.layer-chip>.tooltip-anchor{flex:1;min-width:0;height:100%;.layer-chip-open{box-sizing:border-box;width:100%}}.layer-chip-name{display:flex;align-items:baseline;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.layer-chip-label{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}.layer-chip-hint{flex:0 100 auto;min-width:0;margin-left:4px;overflow:hidden;text-overflow:ellipsis;color:var(--plt-color-contrast-low);font-variant-numeric:tabular-nums}.layer-chip-remove{all:unset;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:flex-end;width:20px;height:100%;padding-right:8px;color:var(--plt-color-contrast-high);cursor:pointer;&:hover .icon{opacity:.7}}.layer-chip-open:focus-visible,.layer-chip-remove:focus-visible,.layer-add:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:-2px;border-radius:6px}.layer-mixed{display:flex;align-items:center;padding-inline:6px;color:var(--plt-color-contrast-low)}.layer-add{all:unset;height:24px;display:grid;place-items:center;border-radius:6px;background:var(--plt-color-background-dark);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2);color:var(--plt-color-contrast-low);cursor:pointer;&:hover{color:var(--plt-color-contrast-high)}}}}@layer components{@scope(.color-chip){:scope{display:flex;align-items:center;min-width:0}:scope[data-open]{background:var(--plt-color-background-light);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2)}:scope>.tooltip-anchor{flex:1;min-width:0;height:100%}.color-chip-open{all:unset;box-sizing:border-box;width:100%;height:100%;display:flex;align-items:center;gap:6px;padding-left:6px;color:var(--plt-color-contrast-high);cursor:pointer}.color-chip-swatch{flex:none;display:block;width:12px;height:12px;box-shadow:inset 0 0 0 1px #ffffff4d}.color-chip-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}.color-chip-token{all:unset;box-sizing:border-box;flex:none;display:none;place-items:center;width:16px;height:16px;color:var(--plt-color-contrast-low);cursor:pointer;&:hover{color:var(--plt-color-contrast-high)}}:scope:is(:hover,:focus-within,[data-tokens-open]) .color-chip-token{display:grid}:scope[data-tokens-open] .color-chip-token{color:var(--plt-color-accent)}.color-chip-remove{all:unset;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:flex-end;width:20px;height:100%;padding-right:8px;color:var(--plt-color-contrast-high);cursor:pointer;&:hover .icon{opacity:.7}}:scope[data-no-remove]{padding-right:6px;.color-chip-token{margin-right:-2px}}.color-chip-open:focus-visible,.color-chip-token:focus-visible,.color-chip-remove:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:-2px;border-radius:6px}}}@layer components{@scope(.split-editor){.field{display:block;min-width:0}.stack{display:flex;flex-direction:column;gap:8px}.property-row.parts{align-items:start;>.property-label{line-height:24px}>.action{align-self:stretch}>.action>.tooltip-anchor{display:flex;height:100%}}.split-toggle{appearance:none;width:24px;height:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:6px;background:none;color:inherit;cursor:pointer;&:hover{background:hsl(from var(--plt-color-background-light) h s l / 90%);box-shadow:inset 0 1px #ffffff12}&:focus-visible{outline:2px solid var(--plt-color-accent)}}.parts .split-toggle{height:100%;justify-content:space-between;padding-block:6px}.row-labels{display:flex;flex-direction:column;gap:8px}}}@layer components{@scope(.size-editor){:scope{display:flex;flex-direction:column;gap:8px}}}@layer components{@scope(.reveal-editor){:scope{display:flex;flex-direction:column;gap:8px}}}@layer components{@scope(.transition-editor){:scope{display:flex;flex-direction:column;gap:8px}}}@layer components{@scope(.easing-graph){:scope{width:128px;margin-inline-start:auto;border-radius:6px;background:var(--plt-color-background-dark);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2)}svg{display:block;width:100%;height:auto;overflow:visible}.guide,.grid{stroke:hsl(from var(--plt-color-contrast-high) h s l / .225);stroke-dasharray:1 2}.arm{stroke:var(--plt-color-contrast-lower);stroke-width:1}.curve{fill:none;stroke:var(--plt-color-contrast-high);stroke-width:1.5;stroke-linejoin:round}.handle{fill:var(--plt-color-contrast-high);cursor:grab;touch-action:none;&:active{cursor:grabbing}}}}@layer components{@scope(.color-editor){:scope{display:grid;grid-template-columns:minmax(0,1fr) 45px;gap:1px}:scope>:first-child,:scope>:first-child .field-box{border-start-end-radius:0;border-end-end-radius:0}:scope>:last-child,:scope>:last-child .field-box{border-start-start-radius:0;border-end-start-radius:0}:scope>:last-child .property-input-text[data-scrub]{padding-right:17px;letter-spacing:-.02em}.color-swatch{display:block;width:12px;height:12px;box-shadow:inset 0 0 0 1px #ffffff4d}:scope .input-icon:has(.color-swatch-button){pointer-events:auto}.color-swatch-button{all:unset;display:block;cursor:pointer;&:disabled{cursor:default}&:focus-visible{outline:2px solid var(--plt-color-accent)}}}}@layer components{@scope(.mask-swatch){:scope{position:relative;display:block;flex:none;width:12px;height:12px;border-radius:2.5px;box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2)}.mask-fill{position:absolute;inset:0;border-radius:2.5px;background:var(--plt-color-accent)}}}@layer components{@scope(.bg-swatch){:scope{position:relative;display:block;flex:none;width:12px;height:12px;border-radius:2.5px;box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2)}.bg-fill{position:absolute;inset:0;border-radius:2.5px;background-position:center;background-size:cover;background-repeat:no-repeat;box-shadow:inset 0 0 0 1px #ffffff4d}}@scope(.stop-row){:scope>.values{grid-auto-flow:row;grid-template-columns:44px minmax(0,1fr)}}@scope(.stop-add){:scope{all:unset;box-sizing:border-box;height:24px;display:grid;place-items:center;border-radius:6px;background:var(--plt-color-background-dark);box-shadow:inset 0 0 0 1px hsl(from var(--plt-color-contrast-high) h s l / .2);color:var(--plt-color-contrast-low);cursor:pointer;&:hover{color:var(--plt-color-contrast-high)}&:focus-visible{outline:2px solid var(--plt-color-accent);outline-offset:-2px}}}}@layer components{@scope(.shadow-icon){:scope{position:relative;display:block;flex:none;width:12px;height:12px}.icon{position:absolute;top:0;left:0}:scope[data-look=ring] .icon{top:-1px;left:-1px}}}@layer components{@scope(.border-editor){.border-line{display:grid;grid-template-columns:minmax(0,1fr) 24px 24px;gap:1px;min-width:0}.border-line>:not(:last-child),.border-line>:not(:last-child) .field-box{border-start-end-radius:0;border-end-end-radius:0}.border-line>:not(:first-child),.border-line>:not(:first-child) .field-box{border-start-start-radius:0;border-end-start-radius:0}.border-line .property-select .option-icon{color:var(--plt-color-accent)}.style-unset{display:block;color:var(--plt-color-contrast-low)}.border-color{display:flex;width:100%;align-items:center;justify-content:center;padding:0;cursor:pointer}.border-color .color-preview{display:block;width:12px;height:12px;box-shadow:inset 0 0 0 1px #ffffff4d}}}@layer components{@scope(.color-picker){:scope{flex:none;padding:16px 16px 0;display:flex;flex-direction:column;gap:16px}.color-area{position:relative;height:180px;border-radius:6px;background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(var(--_hue) 100% 50%));cursor:crosshair;touch-action:none}.color-area:after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #fff3;pointer-events:none}.color-handle{z-index:1}:scope[data-model=OKLCH] .color-area{background:none}.color-area-canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit}.hue-strip{position:relative;height:12px;border-radius:6px;background:linear-gradient(to right,red,#ff0,#0f0,#0ff,#00f,#f0f,red);cursor:pointer;touch-action:none}.color-handle,.hue-handle{position:absolute;width:12px;height:12px;border-radius:50%;background:var(--_color);box-shadow:0 0 0 2px #fff,0 0 0 3px #0003,0 1px 3px #0006;translate:-50% -50%}.color-area:before,.hue-strip:before{content:\"\";position:absolute}.color-area:before{inset:-4px -8px -6px}.hue-strip:before{inset:-2px -8px -8px}.hue-handle{top:50%}}@scope(.property-panel[data-headerless]){.lch-letter{line-height:12px;text-align:center;color:var(--plt-color-contrast-low)}}}", Ij = "pilot-root", Lj = "pilot:running", Rj = "pilot:hidden";
function zj(e = {}) {
	if (typeof window > "u" || typeof document > "u" || Nn()) return Bj;
	if (!h(window.location.hostname)) return console.warn(`Pilot only runs on a development address (localhost, *.test, a private network), not ${window.location.hostname}.`), Bj;
	let t = window.__pilot;
	if (t) return t;
	let n = document.createElement(Ij), r = n.attachShadow({ mode: "open" }), i = document.createElement("style");
	i.textContent = Fj;
	let a = document.createElement("div");
	a.className = "root", r.append(i, a), document.documentElement.append(n);
	let o = Pj(), s = e.dev ? !0 : Wj() ?? e.launch ?? !1, c = RT(), l = () => c.reattach(LT), u = new nT(c, {
		bridge: e.bridge ?? nr,
		project: e.project,
		onLaunch: () => x.launch(),
		onAgentsArrived: () => {
			Wj() !== !1 && x.launch();
		},
		onQuit: () => _(!1)
	}), d = e.sounds ? new eE() : null, f = d ? GT(u, (e) => d.play(e), () => s) : () => {};
	Dm(d);
	let p = s && (Kj(Rj) ?? !1);
	a.toggleAttribute("data-hidden", p);
	let m = null, g = (e) => {
		if (p === e) return;
		p = e, qj(Rj, e);
		let t = r.activeElement;
		e && (m = t instanceof HTMLElement && !t.closest(".toolbar") ? t : null), a.toggleAttribute("data-hidden", e), v(), !e && m?.isConnected && m.focus({ preventScroll: !0 }), e || (m = null);
	}, _ = (e) => {
		s !== e && (s = e, Gj(e), e && l(), v());
	}, v = () => ye(s ? /* @__PURE__ */ q(lj, {
		host: n,
		history: c,
		session: u,
		dev: e.dev,
		nameAttributes: e.nameAttributes,
		onReattach: l,
		onQuit: () => x.quit(),
		hidden: p,
		onHide: () => g(!0),
		hideShortcut: y ? e.shortcut || "alt+p" : void 0
	}) : null, a), y = e.shortcut === !1 ? null : Vj(e.shortcut ?? "alt+p"), b = (e) => {
		y && Hj(e, y) && (!Uj(e) || e.composedPath().includes(n)) && (e.preventDefault(), e.stopPropagation(), s ? g(!p) : x.launch());
	};
	window.addEventListener("keydown", b, !0), window.addEventListener("popstate", l);
	let x = {
		launch: () => {
			g(!1), _(!0);
		},
		quit: () => {
			u.quit(), _(!1);
		},
		get running() {
			return s;
		},
		destroy() {
			ye(null, a), f(), d && Dm(null), d?.destroy(), u.destroy(), n.remove(), o(), window.removeEventListener("keydown", b, !0), window.removeEventListener("popstate", l), delete window.__pilot;
		}
	};
	return window.__pilot = x, v(), u.start(), x;
}
var Bj = {
	launch() {},
	quit() {},
	running: !1,
	destroy() {}
};
function Vj(e) {
	let t = e.toLowerCase().split("+").map((e) => e.trim()), n = t.pop();
	if (!n) return null;
	let r = (...e) => t.some((t) => e.includes(t)), i = /^[a-z]$/.test(n) ? `Key${n.toUpperCase()}` : /^\d$/.test(n) ? `Digit${n}` : n;
	return {
		alt: r("alt", "option"),
		ctrl: r("ctrl", "control"),
		meta: r("meta", "cmd", "command"),
		shift: r("shift"),
		code: i
	};
}
function Hj(e, t) {
	return e.code === t.code && e.altKey === t.alt && e.ctrlKey === t.ctrl && e.metaKey === t.meta && e.shiftKey === t.shift;
}
function Uj(e) {
	let t = e.composedPath()[0];
	return t instanceof HTMLElement ? t.isContentEditable || t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement : !1;
}
function Wj() {
	return Kj(Lj);
}
function Gj(e) {
	qj(Lj, e);
}
function Kj(e) {
	try {
		let t = sessionStorage.getItem(e);
		return t === null ? void 0 : t === "1";
	} catch {
		return;
	}
}
function qj(e, t) {
	try {
		sessionStorage.setItem(e, t ? "1" : "0");
	} catch {}
}
export { zj as t };
