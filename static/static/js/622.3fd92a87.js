"use strict";
(self["webpackChunktrade_web"] = self["webpackChunktrade_web"] || []).push([[622], {
    57622: function(t, e, a) {
        a.r(e),
        a.d(e, {
            default: function() {
                return d
            }
        });
        var i = function() {
            var t = this
              , e = t._self._c;
            return e("div", {
                staticClass: "container"
            }, [e("div", {
                staticClass: "page-content"
            }, [e("Headers", {
                attrs: {
                    title: t.$t("fyuxa")
                }
            }), e("div", {
                staticClass: "contents"
            }, [e("van-cell-group", [e("van-field", {
                attrs: {
                    label: t.$t("elebgName"),
                    placeholder: t.$t("elebgNamePlaceholder")
                },
                model: {
                    value: t.info.wallet_name,
                    callback: function(e) {
                        t.$set(t.info, "wallet_name", e)
                    },
                    expression: "info.wallet_name"
                }
            }), e("van-field", {
                attrs: {
                    readonly: "",
                    clickable: "",
                    name: "picker",
                    value: t.getWalletProtocolName,
                    label: t.$t("eleBag"),
                    placeholder: t.$t("eleBagPlaceholder")
                },
                on: {
                    click: function(e) {
                        t.showPicker = !0
                    }
                }
            }), e("van-field", {
                attrs: {
                    label: t.$t("walletAddress"),
                    placeholder: t.$t("walletAddressPlaceholder")
                },
                model: {
                    value: t.info.wallet_address,
                    callback: function(e) {
                        t.$set(t.info, "wallet_address", e)
                    },
                    expression: "info.wallet_address"
                }
            }), e("van-field", {
                attrs: {
                    label: t.$t("names"),
                    placeholder: t.$t("names")
                },
                model: {
                    value: t.info.real_name,
                    callback: function(e) {
                        t.$set(t.info, "real_name", e)
                    },
                    expression: "info.real_name"
                }
            })], 1)], 1), e("div", {
                staticClass: "btns"
            }, [e("div", {
                class: ["confirm", "btncolor", {
                    disabled: !t.isSubmit
                }],
                on: {
                    click: t.submit
                }
            }, [t._v("OK")]), e("div", {
                staticClass: "cancels fontColor",
                on: {
                    click: function(e) {
                        return t.$router.back()
                    }
                }
            }, [t._v("Cancel")])]), e("van-popup", {
                style: {
                    height: "50%"
                },
                attrs: {
                    round: "",
                    position: "bottom"
                },
                model: {
                    value: t.showPicker,
                    callback: function(e) {
                        t.showPicker = e
                    },
                    expression: "showPicker"
                }
            }, [e("div", {
                staticClass: "wallettypecontent"
            }, [e("div", {
                staticClass: "topbar"
            }, [e("div", {
                staticClass: "cancel fontColor",
                on: {
                    click: function(e) {
                        t.showPicker = !1
                    }
                }
            }, [t._v("Cancel")]), e("div", {
                staticClass: "title"
            }, [t._v(t._s(t.$t("eleBag")))]), e("div", {
                staticClass: "block"
            })]), e("div", {
                staticClass: "gapdistance"
            }), e("div", {
                staticClass: "contents"
            }, t._l(t.protocol, (function(a) {
                return e("div", {
                    key: a.name,
                    staticClass: "listitem",
                    on: {
                        click: function(e) {
                            return t.changeProtocol(a)
                        }
                    }
                }, [e("div", {
                    staticClass: "names"
                }, [e("img", {
                    attrs: {
                        "data-src": "null",
                        src: "data:image/png;base64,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",
                        lazy: "error"
                    }
                }), t._v(" " + t._s(a.name) + " ")]), a.checked ? e("div", {
                    staticClass: "icons"
                }, [e("img", {
                    attrs: {
                        src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADUAAAAzCAYAAAA3v0BtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFGmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDggNzkuMTY0MDM2LCAyMDE5LzA4LzEzLTAxOjA2OjU3ICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjEuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjItMDQtMjRUMDA6NTU6MDYrMDQ6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDIyLTA0LTI2VDE5OjAxOjQxKzA0OjAwIiB4bXA6TWV0YWRhdGFEYXRlPSIyMDIyLTA0LTI2VDE5OjAxOjQxKzA0OjAwIiBkYzpmb3JtYXQ9ImltYWdlL3BuZyIgcGhvdG9zaG9wOkNvbG9yTW9kZT0iMyIgcGhvdG9zaG9wOklDQ1Byb2ZpbGU9InNSR0IgSUVDNjE5NjYtMi4xIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjg3OTNmYmY4LTY0YjQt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"
                    }
                })]) : t._e()])
            }
            )), 0)])])], 1)])
        }
          , n = []
          , l = (a(5995),
        a(48393))
          , r = (a(18111),
        a(20116),
        a(61701),
        a(89613))
          , o = {
            components: {
                Headers: () => a.e(750).then(a.bind(a, 31750))
            },
            data() {
                return {
                    info: {
                        wallet_name: "",
                        wallet_protocol: "",
                        wallet_address: "",
                        real_name: ""
                    },
                    showPicker: !1,
                    protocol: []
                }
            },
            computed: {
                isSubmit() {
                    return this.info.wallet_name && "" !== this.info.wallet_protocol && this.info.wallet_address && this.info.real_name
                },
                getWalletProtocolName() {
                    return "" !== this.info.wallet_protocol && this.protocol.length ? this.protocol.find((t => t.type == this.info.wallet_protocol))["name"] : ""
                }
            },
            mounted() {
                this.getData()
            },
            methods: {
                getData() {
                    (0,
                    r.YE)().then((t => {
                        this.protocol = t.data.protocol.map((t => ({
                            ...t,
                            checked: !1
                        })))
                    }
                    ))
                },
                changeProtocol(t) {
                    t.checked = !0,
                    this.info.wallet_protocol = t.type,
                    this.showPicker = !1
                },
                submit() {
                    if (!this.isSubmit)
                        return;
                    for (let e of Object.keys(this.info))
                        "string" === typeof this.info[e] && (this.info[e] = String(this.info[e]).trim());
                    const t = this.protocol.find((t => t.type === this.info.wallet_protocol));
                    if (t && this.info.wallet_address) {
                        let e = t.regex || "^[A-Za-z0-9]+$";
                        e.startsWith("/") && e.endsWith("/") && (e = e.slice(1, -1));
                        const a = new RegExp(e);
                        if (!a.test(this.info.wallet_address))
                            return void (0,
                            l.A)(this.$t("invalidAddress"))
                    }
                    (0,
                    r.ff)(this.info).then((t => {
                        1 === t.code && this.$router.replace("/cardmanage")
                    }
                    ))
                }
            }
        }
          , s = o
          , c = a(81656)
          , u = (0,
        c.A)(s, i, n, !1, null, "c05b8e38", null)
          , d = u.exports
    },
    89613: function(t, e, a) {
        a.d(e, {
            Ai: function() {
                return p
            },
            Nw: function() {
                return c
            },
            PI: function() {
                return u
            },
            PM: function() {
                return s
            },
            Tr: function() {
                return v
            },
            YE: function() {
                return h
            },
            c: function() {
                return f
            },
            ff: function() {
                return A
            },
            iD: function() {
                return l
            },
            iJ: function() {
                return d
            },
            kz: function() {
                return r
            },
            l9: function() {
                return b
            },
            mh: function() {
                return m
            },
            ug: function() {
                return o
            }
        });
        var i = a(6692)
          , n = a(47120);
        function l(t) {
            return (0,
            n.A)({
                url: "/trade/auth/login",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function r(t) {
            return (0,
            n.A)({
                url: "/trade/auth/register",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function o(t) {
            return (0,
            n.A)({
                url: "/trade/user/getUserinfo",
                method: "post",
                data: t
            }).then((t => new Promise(( (e, a) => {
                if (1 === t.code) {
                    const {userinfo: a} = t.data;
                    i.A.dispatch("setUserInfo", a),
                    e(a)
                }
                a()
            }
            ))))
        }
        function s(t) {
            return (0,
            n.A)({
                url: "/trade/user/saveUserinfo",
                method: "post",
                data: t
            })
        }
        function c(t) {
            return (0,
            n.A)({
                url: "/trade/user/set_withdraw_pass",
                method: "post",
                data: t,
                hideloading: !0
            })
        }
        function u(t) {
            return (0,
            n.A)({
                url: "/trade/user/getNoticeList",
                method: "post",
                data: t
            })
        }
        function d(t) {
            return (0,
            n.A)({
                url: "/trade/user/getNoticeDetail",
                method: "post",
                data: t
            })
        }
        function v(t) {
            return (0,
            n.A)({
                url: "/trade/user/balanceLog",
                method: "post",
                data: t
            })
        }
        function f(t) {
            return (0,
            n.A)({
                url: "/trade/user/teamData",
                method: "post",
                data: t
            })
        }
        function m(t) {
            return (0,
            n.A)({
                url: "/trade/user/getTeamList",
                method: "post",
                data: t
            })
        }
        function h(t) {
            return (0,
            n.A)({
                url: "/trade/user/virtual_protocol",
                method: "post",
                data: t
            })
        }
        function A(t) {
            return (0,
            n.A)({
                url: "/trade/user/add_wallet",
                method: "post",
                data: t
            })
        }
        function b(t) {
            return (0,
            n.A)({
                url: "/trade/user/del_wallet",
                method: "post",
                data: t
            })
        }
        function p(t) {
            return (0,
            n.A)({
                url: "/trade/user/wallet_list",
                method: "post",
                data: t
            })
        }
    }
}]);
