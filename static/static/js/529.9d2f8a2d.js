"use strict";
(self["webpackChunktrade_web"] = self["webpackChunktrade_web"] || []).push([[529], {
    89613: function(t, s, a) {
        a.d(s, {
            Ai: function() {
                return p
            },
            Nw: function() {
                return l
            },
            PI: function() {
                return c
            },
            PM: function() {
                return d
            },
            Tr: function() {
                return v
            },
            YE: function() {
                return f
            },
            c: function() {
                return _
            },
            ff: function() {
                return C
            },
            iD: function() {
                return r
            },
            iJ: function() {
                return u
            },
            kz: function() {
                return n
            },
            l9: function() {
                return h
            },
            mh: function() {
                return m
            },
            ug: function() {
                return o
            }
        });
        var i = a(6692)
          , e = a(47120);
        function r(t) {
            return (0,
            e.A)({
                url: "/trade/auth/login",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function n(t) {
            return (0,
            e.A)({
                url: "/trade/auth/register",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function o(t) {
            return (0,
            e.A)({
                url: "/trade/user/getUserinfo",
                method: "post",
                data: t
            }).then((t => new Promise(( (s, a) => {
                if (1 === t.code) {
                    const {userinfo: a} = t.data;
                    i.A.dispatch("setUserInfo", a),
                    s(a)
                }
                a()
            }
            ))))
        }
        function d(t) {
            return (0,
            e.A)({
                url: "/trade/user/saveUserinfo",
                method: "post",
                data: t
            })
        }
        function l(t) {
            return (0,
            e.A)({
                url: "/trade/user/set_withdraw_pass",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function c(t) {
            return (0,
            e.A)({
                url: "/trade/user/getNoticeList",
                method: "post",
                data: t
            })
        }
        function u(t) {
            return (0,
            e.A)({
                url: "/trade/user/getNoticeDetail",
                method: "post",
                data: t
            })
        }
        function v(t) {
            return (0,
            e.A)({
                url: "/trade/user/balanceLog",
                method: "post",
                data: t
            })
        }
        function _(t) {
            return (0,
            e.A)({
                url: "/trade/user/teamData",
                method: "post",
                data: t
            })
        }
        function m(t) {
            return (0,
            e.A)({
                url: "/trade/user/getTeamList",
                method: "post",
                data: t
            })
        }
        function f(t) {
            return (0,
            e.A)({
                url: "/trade/user/virtual_protocol",
                method: "post",
                data: t
            })
        }
        function C(t) {
            return (0,
            e.A)({
                url: "/trade/user/add_wallet",
                method: "post",
                data: t
            })
        }
        function h(t) {
            return (0,
            e.A)({
                url: "/trade/user/del_wallet",
                method: "post",
                data: t
            })
        }
        function p(t) {
            return (0,
            e.A)({
                url: "/trade/user/wallet_list",
                method: "post",
                data: t
            })
        }
    },
    97529: function(t, s, a) {
        a.r(s),
        a.d(s, {
            default: function() {
                return c
            }
        });
        var i = function() {
            var t = this
              , s = t._self._c;
            return s("div", {
                staticClass: "container"
            }, [s("div", {
                staticClass: "warpper"
            }, [s("Headers", {
                attrs: {
                    title: t.$t("frvdcsvvvrre"),
                    color: "#ffffff",
                    "bg-color": "transparent",
                    isFilter: !0
                }
            }), s("div", {
                staticClass: "agentscontent"
            }, [s("div", {
                staticClass: "topcontents"
            }, [s("div", {
                staticClass: "topslines1"
            }, [s("div", {
                staticClass: "amountsprodix"
            }, [t._v(t._s(t.$t("rtvfdcsoiuytr")))]), s("div", {
                staticClass: "amounts"
            }, [t._v(t._s(t.teams.all_amount))])]), s("div", {
                staticClass: "msglists"
            }, [s("div", {
                staticClass: "lists"
            }, [s("div", {
                staticClass: "lines"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.agent_profit))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("gbrrrewedsx")))])]), s("div", {
                staticClass: "dotslines"
            }), s("div", {
                staticClass: "lines middeldistance"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.total_recharge))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("brvrcdxspgflgfjd")))])]), s("div", {
                staticClass: "dotslines"
            }), s("div", {
                staticClass: "lines"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.total_withdraw))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("uyhtgrewfd")))])])]), s("div", {
                staticClass: "lists"
            }, [s("div", {
                staticClass: "lines"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.all_commission))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("bshjcfdeefdl")))])]), s("div", {
                staticClass: "dotslines"
            }), s("div", {
                staticClass: "lines"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.new_register_num))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("fvcdhxbjwq")))])]), s("div", {
                staticClass: "dotslines"
            }), s("div", {
                staticClass: "lines"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.active_user_num))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("vyhtqred")))])])]), s("div", {
                staticClass: "lists"
            }, [s("div", {
                staticClass: "lines middeldistance"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.all_amount))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("rtvfdcsoiuytr")))])]), s("div", {
                staticClass: "dotslines"
            }), s("div", {
                staticClass: "lines middeldistance"
            }, [s("div", {
                staticClass: "tops"
            }, [t._v(t._s(t.teams.team_num))]), s("div", {
                staticClass: "bottoms"
            }, [t._v(t._s(t.$t("efvrnkvefev")))])])])])]), s("div", {
                staticClass: "levelchange"
            }, [s("van-tabs", {
                attrs: {
                    color: "var(--primaryColor1)",
                    animated: "",
                    sticky: ""
                },
                on: {
                    click: t.onClick
                },
                model: {
                    value: t.active,
                    callback: function(s) {
                        t.active = s
                    },
                    expression: "active"
                }
            }, t._l(t.list, (function(a, i) {
                return s("van-tab", {
                    key: i,
                    attrs: {
                        title: "Level " + i,
                        "title-style": "color: var(--primaryColor1);"
                    }
                }, [a.length ? t._l(a, (function(a) {
                    return s("div", {
                        key: a.uid,
                        staticClass: "level-item"
                    }, [s("div", {
                        staticClass: "top-wrap"
                    }, [s("div", {
                        staticClass: "user-info"
                    }, [s("div", {
                        staticClass: "van-image"
                    }, [s("img", {
                        staticClass: "avatar",
                        attrs: {
                            src: a.avatar || "https://fastly.jsdelivr.net/npm/@vant/assets/logo.png"
                        }
                    })]), s("span", {
                        staticClass: "name"
                    }, [t._v(t._s(a.username))])]), s("div", {
                        staticClass: "phone"
                    }, [t._v("(" + t._s(a.puid_username) + ")")])]), s("div", {
                        staticClass: "bottom-wrap"
                    }, [s("div", {
                        staticClass: "left-wrap"
                    }, [s("div", {
                        staticClass: "recharge"
                    }, [t._v(t._s(t.$t("recharge")) + ":" + t._s(a.money_recharge))]), s("div", {
                        staticClass: "withdraw"
                    }, [t._v(t._s(t.$t("outwithdrawl")) + ":" + t._s(a.money_withdraw))])]), s("div", {
                        staticClass: "right-wrap"
                    }, [s("div", {
                        staticClass: "number"
                    }, [t._v(t._s(t.$t("fvchiokefv")) + ":" + t._s(a.recommend_num))]), s("div", {
                        staticClass: "time"
                    }, [t._v(t._s(t.$t("brbwerew")) + ":" + t._s(a.rt_format))])])])])
                }
                )) : s("div", {
                    staticClass: "nodata"
                }, [t._v(t._s(t.$t("noData")))])], 2)
            }
            )), 1)], 1)])], 1)])
        }
          , e = []
          , r = a(89613)
          , n = {
            components: {
                Headers: () => a.e(750).then(a.bind(a, 31750))
            },
            data() {
                return {
                    active: 0,
                    teams: {},
                    list: []
                }
            },
            mounted() {
                this.getData()
            },
            methods: {
                onClick() {
                    this.getList()
                },
                getData() {
                    (0,
                    r.c)().then((t => {
                        this.teams = t.data
                    }
                    )),
                    this.getList()
                },
                getList() {
                    (0,
                    r.mh)().then((t => {
                        this.list = t.data.rows
                    }
                    ))
                }
            }
        }
          , o = n
          , d = a(81656)
          , l = (0,
        d.A)(o, i, e, !1, null, "056da8d2", null)
          , c = l.exports
    }
}]);
