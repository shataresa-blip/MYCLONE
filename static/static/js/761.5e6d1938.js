"use strict";
(self["webpackChunktrade_web"] = self["webpackChunktrade_web"] || []).push([[761], {
    69761: function(t, e, r) {
        r.r(e),
        r.d(e, {
            default: function() {
                return g
            }
        });
        var n = function() {
            var t = this
              , e = t._self._c;
            return e("div", {
                staticClass: "app-container"
            }, [e("div", {
                staticClass: "layout-content"
            }, [t.$route.meta.keepAlive ? e("keep-alive", [e("RouterView")], 1) : e("router-view")], 1), t.isHiddenFooter ? t._e() : e("div", {
                staticClass: "layout-footer"
            }, [e("TabBar", {
                attrs: {
                    data: t.tabbars
                },
                on: {
                    "call-parent": t.parentMethod
                }
            })], 1)])
        }
          , o = []
          , a = (r(19750),
        r(83598))
          , i = (r(44114),
        function() {
            var t = this
              , e = t._self._c;
            return e("van-tabbar", {
                attrs: {
                    fixed: "",
                    route: ""
                },
                on: {
                    change: t.onChange1
                },
                model: {
                    value: t.active,
                    callback: function(e) {
                        t.active = e
                    },
                    expression: "active"
                }
            }, t._l(t.data, (function(r, n) {
                return e("van-tabbar-item", {
                    key: n,
                    attrs: {
                        icon: r.icon,
                        to: r.to
                    }
                }, [t._v(" " + t._s(r.title) + " ")])
            }
            )), 1)
        }
        )
          , u = []
          , s = {
            name: "TabBar",
            props: {
                defaultActive: {
                    type: Number,
                    default: 0
                },
                data: {
                    type: Array,
                    default: () => []
                }
            },
            data() {
                return {
                    active: this.defaultActive
                }
            },
            methods: {
                onChange1() {
                    this.$emit("call-parent")
                }
            }
        }
          , d = s
          , c = r(81656)
          , l = (0,
        c.A)(d, i, u, !1, null, "b55ddb8a", null)
          , h = l.exports
          , f = r(10284)
          , p = r(89613)
          , m = {
            name: "AppLayout",
            components: {
                TabBar: h,
                RouterView: f.A
            },
            mounted() {
                this.isHiddenFooter = this.$route.meta.index > 5,
                setInterval(( () => {
                    0 == this.showNorecod && this.showNotice()
                }
                ), 1e4)
            },
            data() {
                return {
                    isHiddenFooter: !1,
                    showNorecod: 0,
                    tabbars: [{
                        title: this.$t("fvtrrrexmnbv"),
                        to: {
                            name: "Home"
                        },
                        icon: "wap-home-o"
                    }, {
                        title: this.$t("gvrfcdx3red"),
                        to: {
                            name: "Service"
                        },
                        icon: "service-o"
                    }, {
                        title: this.$t("fgbffgrrpoikjh"),
                        to: {
                            name: "Projectspage"
                        },
                        icon: "bag-o"
                    }, {
                        title: this.$t("grbwfvdcs"),
                        to: {
                            name: "Recordlist"
                        },
                        icon: "notes-o"
                    }, {
                        title: this.$t("vygbgdhnfd"),
                        to: {
                            name: "Mine"
                        },
                        icon: "contact-o"
                    }]
                }
            },
            methods: {
                parentMethod() {
                    0 == this.showNorecod && this.showNotice()
                },
                showNotice() {
                    this.showNorecod = 1,
                    (0,
                    p.PI)({
                        limit: 10,
                        page: 1,
                        notice_type: 1,
                        is_read: 0,
                        is_alert: 1
                    }).then((t => {
                        const e = t.data.list;
                        e.length && a.A.alert({
                            title: e[0].title,
                            message: e[0].content,
                            confirmButtonText: "Show details"
                        }).then(( () => {
                            this.$router.push("/messageDetail/" + e[0].id)
                        }
                        ))
                    }
                    )).finally(( () => {
                        this.showNorecod = 0
                    }
                    ))
                }
            },
            watch: {
                $route(t) {
                    this.isHiddenFooter = ![1, 2, 3, 4, 5, 22].includes(t.meta.index)
                }
            }
        }
          , v = m
          , b = (0,
        c.A)(v, n, o, !1, null, "6b6697bc", null)
          , g = b.exports
    },
    89613: function(t, e, r) {
        r.d(e, {
            Ai: function() {
                return g
            },
            Nw: function() {
                return d
            },
            PI: function() {
                return c
            },
            PM: function() {
                return s
            },
            Tr: function() {
                return h
            },
            YE: function() {
                return m
            },
            c: function() {
                return f
            },
            ff: function() {
                return v
            },
            iD: function() {
                return a
            },
            iJ: function() {
                return l
            },
            kz: function() {
                return i
            },
            l9: function() {
                return b
            },
            mh: function() {
                return p
            },
            ug: function() {
                return u
            }
        });
        var n = r(6692)
          , o = r(47120);
        function a(t) {
            return (0,
            o.A)({
                url: "/trade/auth/login",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function i(t) {
            return (0,
            o.A)({
                url: "/trade/auth/register",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function u(t) {
            return (0,
            o.A)({
                url: "/trade/user/getUserinfo",
                method: "post",
                data: t
            }).then((t => new Promise(( (e, r) => {
                if (1 === t.code) {
                    const {userinfo: r} = t.data;
                    n.A.dispatch("setUserInfo", r),
                    e(r)
                }
                r()
            }
            ))))
        }
        function s(t) {
            return (0,
            o.A)({
                url: "/trade/user/saveUserinfo",
                method: "post",
                data: t
            })
        }
        function d(t) {
            return (0,
            o.A)({
                url: "/trade/user/set_withdraw_pass",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function c(t) {
            return (0,
            o.A)({
                url: "/trade/user/getNoticeList",
                method: "post",
                data: t
            })
        }
        function l(t) {
            return (0,
            o.A)({
                url: "/trade/user/getNoticeDetail",
                method: "post",
                data: t
            })
        }
        function h(t) {
            return (0,
            o.A)({
                url: "/trade/user/balanceLog",
                method: "post",
                data: t
            })
        }
        function f(t) {
            return (0,
            o.A)({
                url: "/trade/user/teamData",
                method: "post",
                data: t
            })
        }
        function p(t) {
            return (0,
            o.A)({
                url: "/trade/user/getTeamList",
                method: "post",
                data: t
            })
        }
        function m(t) {
            return (0,
            o.A)({
                url: "/trade/user/virtual_protocol",
                method: "post",
                data: t
            })
        }
        function v(t) {
            return (0,
            o.A)({
                url: "/trade/user/add_wallet",
                method: "post",
                data: t
            })
        }
        function b(t) {
            return (0,
            o.A)({
                url: "/trade/user/del_wallet",
                method: "post",
                data: t
            })
        }
        function g(t) {
            return (0,
            o.A)({
                url: "/trade/user/wallet_list",
                method: "post",
                data: t
            })
        }
    }
}]);
