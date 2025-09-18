"use strict";
(self["webpackChunktrade_web"] = self["webpackChunktrade_web"] || []).push([[750], {
    31750: function(e, t, A) {
        A.r(t),
        A.d(t, {
            default: function() {
                return c
            }
        });
        var r = function() {
            var e = this
              , t = e._self._c;
            return t("div", {
                staticClass: "menber_header",
                style: {
                    backgroundColor: e.bgColor,
                    zIndex: e.zindex
                }
            }, [t("div", {
                staticClass: "menber_header_back"
            }, [e.isBack ? t("div", {
                staticClass: "lefticon",
                style: {
                    filter: e.isFilter ? "brightness(9527)" : "none"
                },
                on: {
                    click: function(t) {
                        return e.$router.back()
                    }
                }
            }, [t("img", {
                attrs: {
                    src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAwCAMAAAAxSDrWAAAAV1BMVEUAAAAHEyAHEyANGh4AEywIEyAAJCQHEyAIFCAAFCYHEx8JFCEGEyIIEyAHFCAIEyAHFB8HEyAKFiIHEyAIEyEIFCQHFCAIEyAJFCIKFSMOFSIKFB8HEyCTG8UWAAAAHHRSTlMA+uwSBZ4H9Y8M9nNTgK9fiuAy71sg2clySSUZmHCDuwAAAH1JREFUOMvtzEkSgzAMRFHZEcYJdsDMg+9/TkBrWnsKevurH13uE7vUMxGohck5Daj+TT7W4u+xcdCq7VmRTWDtG1S5vqPsVNk9Q6YIZVmXzwVQKUn2X5Bre+ZfA7qrSuke3DmWqs/V6z/Bj8if5W9X1TctkeJPG8G+FF7OO5yMHBv8QHnaAAAAAElFTkSuQmCC"
                }
            })]) : e._e()]), t("div", {
                staticClass: "menber_header_center",
                style: {
                    color: e.color
                }
            }, [e._v(e._s(e.title))]), e._m(0)])
        }
          , s = [function() {
            var e = this
              , t = e._self._c;
            return t("div", {
                staticClass: "menber_header_right"
            }, [t("div", {
                staticClass: "rightcontent"
            })])
        }
        ]
          , a = {
            props: {
                isBack: {
                    type: Boolean,
                    default: !0
                },
                isFilter: {
                    default: !1,
                    type: Boolean
                },
                title: {
                    type: String,
                    default: ""
                },
                color: {
                    default: "#333333",
                    type: String
                },
                bgColor: {
                    default: "#ffffff",
                    type: String
                },
                zindex: {
                    default: 1,
                    type: Number | String
                }
            },
            data() {
                return {}
            }
        }
          , i = a
          , n = A(81656)
          , l = (0,
        n.A)(i, r, s, !1, null, "9148b47e", null)
          , c = l.exports
    }
}]);
