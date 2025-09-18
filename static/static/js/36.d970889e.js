"use strict";
(self["webpackChunktrade_web"] = self["webpackChunktrade_web"] || []).push([[36], {
    16036: function(t, e, a) {
        a.r(e),
        a.d(e, {
            default: function() {
                return f
            }
        });
        var n = function() {
            var t = this
              , e = t._self._c;
            return e("div", {
                staticClass: "container"
            }, [e("div", {
                staticClass: "page-content"
            }, [e("Headers", {
                attrs: {
                    title: t.$t("tgbvcxs")
                }
            }), e("div", {
                staticClass: "main"
            }, [e("div", {
                staticClass: "bg-all"
            }, [e("div", {
                staticClass: "content"
            }, [e("div", {
                staticClass: "con"
            }, [e("div", {
                staticClass: "qian"
            }, [e("div", {
                staticClass: "titles"
            }, [t._v("My invitation code")]), e("div", {
                staticClass: "inviteCode"
            }, [t._v(t._s(t.info.invite_code))])]), e("div", {
                staticClass: "one"
            }, [e("div", {
                staticClass: "img"
            }, [e("canvas", {
                ref: "canvas",
                staticStyle: {
                    display: "none"
                },
                attrs: {
                    width: "256",
                    height: "256"
                }
            }), e("div", {
                staticClass: "unicode"
            }, [e("img", {
                attrs: {
                    src: t.imageBase64
                }
            })]), e("div", {
                staticClass: "text2"
            }, [t._v(t._s(t.$t("iosc")))])])]), e("div", {
                staticClass: "two"
            }, [e("div", {
                staticClass: "topfpnts"
            }, [e("div", {
                staticClass: "leftfonts"
            }, [t._v("Share link")]), e("div", {
                staticClass: "leftfonts hascolor",
                on: {
                    click: t.copyText
                }
            }, [t._v(t._s(t.$t("copy")))])]), e("div", {
                staticClass: "link"
            }, [e("div", [t._v(t._s(t.url))])])])])])])])], 1)])
        }
          , r = []
          , s = (a(5995),
        a(48393))
          , i = a(87583)
          , o = a(89613)
          , u = {
            components: {
                Headers: () => a.e(750).then(a.bind(a, 31750))
            },
            data() {
                return {
                    url: "",
                    info: {},
                    imageBase64: ""
                }
            },
            mounted() {
                this.getData()
            },
            methods: {
                async getData() {
                    const t = await (0,
                    o.ug)();
                    this.url = `${location.origin}/#/register?code=${t.invite_code}`,
                    this.info = t,
                    this.generateQRCode()
                },
                async copyText() {
                    try {
                        await navigator.clipboard.writeText(this.url),
                        (0,
                        s.A)("copy success")
                    } catch (t) {
                        (0,
                        s.A)("copy error")
                    }
                },
                generateQRCode() {
                    const t = this.$refs.canvas;
                    i.toCanvas(t, this.url, {
                        margin: 2,
                        color: {
                            dark: "#000000",
                            light: "#ffffff"
                        }
                    }, (e => {
                        e || (this.imageBase64 = t.toDataURL("image/png"))
                    }
                    ))
                }
            }
        }
          , c = u
          , d = a(81656)
          , l = (0,
        d.A)(c, n, r, !1, null, "5f9d4506", null)
          , f = l.exports
    },
    89613: function(t, e, a) {
        a.d(e, {
            Ai: function() {
                return C
            },
            Nw: function() {
                return c
            },
            PI: function() {
                return d
            },
            PM: function() {
                return u
            },
            Tr: function() {
                return f
            },
            YE: function() {
                return p
            },
            c: function() {
                return h
            },
            ff: function() {
                return g
            },
            iD: function() {
                return s
            },
            iJ: function() {
                return l
            },
            kz: function() {
                return i
            },
            l9: function() {
                return m
            },
            mh: function() {
                return v
            },
            ug: function() {
                return o
            }
        });
        var n = a(6692)
          , r = a(47120);
        function s(t) {
            return (0,
            r.A)({
                url: "/trade/auth/login",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function i(t) {
            return (0,
            r.A)({
                url: "/trade/auth/register",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function o(t) {
            return (0,
            r.A)({
                url: "/trade/user/getUserinfo",
                method: "post",
                data: t
            }).then((t => new Promise(( (e, a) => {
                if (1 === t.code) {
                    const {userinfo: a} = t.data;
                    n.A.dispatch("setUserInfo", a),
                    e(a)
                }
                a()
            }
            ))))
        }
        function u(t) {
            return (0,
            r.A)({
                url: "/trade/user/saveUserinfo",
                method: "post",
                data: t
            })
        }
        function c(t) {
            return (0,
            r.A)({
                url: "/trade/user/set_withdraw_pass",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function d(t) {
            return (0,
            r.A)({
                url: "/trade/user/getNoticeList",
                method: "post",
                data: t
            })
        }
        function l(t) {
            return (0,
            r.A)({
                url: "/trade/user/getNoticeDetail",
                method: "post",
                data: t
            })
        }
        function f(t) {
            return (0,
            r.A)({
                url: "/trade/user/balanceLog",
                method: "post",
                data: t
            })
        }
        function h(t) {
            return (0,
            r.A)({
                url: "/trade/user/teamData",
                method: "post",
                data: t
            })
        }
        function v(t) {
            return (0,
            r.A)({
                url: "/trade/user/getTeamList",
                method: "post",
                data: t
            })
        }
        function p(t) {
            return (0,
            r.A)({
                url: "/trade/user/virtual_protocol",
                method: "post",
                data: t
            })
        }
        function g(t) {
            return (0,
            r.A)({
                url: "/trade/user/add_wallet",
                method: "post",
                data: t
            })
        }
        function m(t) {
            return (0,
            r.A)({
                url: "/trade/user/del_wallet",
                method: "post",
                data: t
            })
        }
        function C(t) {
            return (0,
            r.A)({
                url: "/trade/user/wallet_list",
                method: "post",
                data: t
            })
        }
    }
}]);
