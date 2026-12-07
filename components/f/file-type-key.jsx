import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.agl2w7pck {
  fill: var(--svg-color--961b1e, #961b1e);
  d: path("m24.6 20.05l1.36 4.54l.46 1.54l.18.6l.05.17a9 9 0 0 1 .34.98l.05.2l.12.23l.2.4l-.86-.49l-.15-.09l-.2-.1q-.24-.15-.55-.3l-.1-.06l-.3-.23l-.13.15l-.12.16a8 8 0 0 0-.87.96l-.1.12l-.42.56l-.02-.62l-.04-.33c0-.3-.1-.64-.1-1l-.02-.14l-.85-6.3h.1l.55 3.2l.25 1.6l.2 1.4l.05.2a9 9 0 0 0 .1 1.1c.2-.4.6-.6.9-.96l.05-.1l.3-.46l.6.34l.1.1c.3.15.65.24 1 .4q-.24-.44-.4-.8v-.2l-.3-.9l-.3-1.24l-1.3-4.55Z");
}

.b28eqpblm {
  stop-color: var(--svg-color--b02328, #b02328);
}

.b3e25-sbi {
  stop-color: var(--svg-color--c0272d, #c0272d);
}

.cd78-mmrt {
  stop-color: var(--svg-color--910d10, #910d10);
}

.csx5tx4kq {
  d: path("M21.83 23.3a1.8 1.8 0 0 0 1.81.31c.76-.18.84-.66 1.38-1.02c.4-.3.9-.04 1.15-.6c.1-.4-.2-.9.1-1.3c.3-.54.83-.54.87-1.3c.05-.8-.57-.89-.8-1.42c-.26-.49.09-.8-.3-1.29a6 6 0 0 0-2.2-1.55c-.64-.1-1.1.44-1.8.4s-1.3-.6-2-.3c-1.27.5-.65 2.03-1.05 3.05a2.35 2.35 0 0 0 .13 2.67a11 11 0 0 0 .62 1.46c.45.7.93.4 1.6.58a1 1 0 0 1 .5.3");
}

.dhsazue8c {
  d: path("M16 5.5a5.1 5.1 0 0 0-2.6 9.48v1.34l1.05 1.34l-1.05 1.35l1.05 1.34l-1.05 1.34l1.05 1.35l-1.05 1.35l2.3 1.95l.19.16l.4-.34l2.09-1.75V15.1A5.1 5.1 0 0 0 16 5.5m0 1.46a2.1 2.1 0 0 1 2.34 1.79A2.1 2.1 0 0 1 16 10.54a2.1 2.1 0 0 1-2.34-1.79A2.1 2.1 0 0 1 16 6.96");
}

.e0q8yfhuq {
  fill: var(--svg-color--d7d8da, #d7d8da);
  d: path("M27.05 28.75c-.1-.1-.1-.2-.1-.25l-.1-.15a8 8 0 0 0-.3-.9l-.1-.1l-.15-.6l-.1-.2c0-.2-.1-.3-.14-.5l-.15-.44v-.04l-.1-.2l-1.4-4.14l-.1.1l-1.9.8h-.1l.04.05l.1.7l-1.8-.4l-.14-.05s-.8 3.7-1.1 5.18l-.1.5l-.02.08l-.05.2l-.1.6l-.06.16a8 8 0 0 0-.25 1l-.06.28l-.18.45l-.04.1l.24-.17q.23-.18.5-.35l.14-.1a8 8 0 0 1 .93-.62l.1-.1l.3-.25l.2.1l.13.14a10 10 0 0 1 .87.57l.23.2c.2.17.45.33.66.53l-.09-.62v-2.9l.04-.2v-1.1l.04-.6l.1.7l.02.1l.07.44l.16 1.04v.04l.03.16c0 .3.1.6.1.9q0 .1.04.3v.5c.15-.1.3-.3.45-.5l.1-.1a8 8 0 0 1 .88-.85l.12-.14l.11-.13l.33.2l.1.06l.6.27l.15.1l.15.1q.45.2.9.43c-.1-.1-.1-.26-.2-.4");
}

.e2dvrwbok {
  fill: var(--svg-color--dfb300, #dfb300);
  d: path("M11.83 10.74a4.2 4.2 0 0 0 8.39 0c-.1 2-1.95.7-4.2.7s-4.07 1.3-4.2-.7Z");
}

.evfty-l4p {
  stop-color: var(--svg-color--c5263b, #c5263b);
}

.faglpobzn {
  cx: 22.8px;
  cy: 19.3px;
  r: 3.4px;
}

.gz4b-kutc {
  stop-color: var(--svg-color--730b0d, #730b0d);
}

.h-otl7uuw {
  d: path("M15.9 6.33a4.2 4.2 0 0 0-4.09 4.2c0 2.32 1.88.93 4.2.93s4.2 1.38 4.2-.93a4.2 4.2 0 0 0-4.2-4.2zm.09.64a2.1 2.1 0 0 1 2.34 1.79a2.1 2.1 0 0 1-2.34 1.79a2.1 2.1 0 0 1-2.35-1.79a2.1 2.1 0 0 1 2.34-1.79");
}

.hgvdry2az {
  stop-color: var(--svg-color--ffe800, #ffe800);
}

.ho3uch_dk {
  fill: var(--svg-color--c0272d, #c0272d);
  d: path("m22.6 21l.5 3.2l.24 1.6l.2 1.4l.05.2a13 13 0 0 0 .14 1.33c.2-.52.66-.75 1-1.14l.06-.11l.34-.44l-.1.02l.5.34l.14.07a8 8 0 0 1 1.14.6a11 11 0 0 0-.4-1.1l-.1-.3l-.13-.57l-.44-1.6l-1.2-4.4l-.2.1l1.22 4.36l.45 1.6l.16.6l.1.25l.3.86l.1-.1c-.24-.19-.54-.23-.8-.41l-.1-.07l-.7-.4v-.05l-.1.05l-.3.45l-.1.1a10 10 0 0 0-.9 1a.3.3 0 0 0 .16 0c-.05-.34 0-.73-.06-1.1l-.03-.14l-.2-1.4c0-.1-.2-1.3-.24-1.4l-.54-3.4Zm.45 1l-.16 3.3l-.1 1.7l-.05 1.47v.15a13 13 0 0 1 0 1.4c-.3-.5-.8-.6-1.2-.95l-.1-.1l-.43-.38h.1l-.5.46l-.1.1a10 10 0 0 0-1.2.8a12 12 0 0 1 .3-1.2l.03-.27l.1-.6l.04-.26a7 7 0 0 1 .24-1.5l.8-4.7l.2.05l-.8 4.7c0 .1-.2 1-.24 1.5l-.04.2l-.1.6l-.05.3q-.12.49-.26.95l-.15-.1c.28-.22.6-.32.86-.56l.1-.1l.7-.55l.04-.05l.1.05l.4.4l.1.08a10 10 0 0 1 1.1.8a.4.4 0 0 1-.2.1c.03-.4-.07-.8-.04-1.17v-.15l.1-1.5v-.2a9 9 0 0 1 .05-1.23l.2-3.6Z");
}

.htrcu_b9y {
  fill: var(--svg-color--ca4849, #ca4849);
  d: path("M26.2 21.5s.1.6-.27.82s-.4.1-.4.1a.7.7 0 0 0 .5-.26a1 1 0 0 0 .16-.7");
}

.j_1mk9b7m {
  fill: var(--svg-color--961b1e, #961b1e);
  d: path("m22.5 21l.5 3.35l.02.23a3 3 0 0 1 .12.93l.03.24l.24 1.73l.1.96q0 .16.04.32l.01.62l.43-.55l.1-.12a8 8 0 0 1 .86-.95l.12-.16l.1-.15l.34.22l.1.07q.3.14.58.3l.16.1l.15.09l.88.5c-.1-.13-.13-.3-.21-.42l-.13-.27l-.05-.17a9 9 0 0 0-.34-.98l-.04-.15l-.19-.6l-.06-.2c-.1-.4-.23-.74-.33-1.13l-.07-.2l-1.4-4.6Zm-1.77.39s-1.14 5.9-1.2 6.3l-.04.2l-.13.7l-.03.16a10 10 0 0 0-.24 1.06l-.06.34c-.1.2-.13.4-.22.6c.26-.18.5-.4.74-.57l.15-.14a8 8 0 0 1 .9-.65l.07-.09l.33-.3l.1.1l.2.18a9 9 0 0 1 .86.62l.22.2c.2.2.45.4.65.6l-.08-.67V28.5l.03-1.6l.03-1.46l.08-3.45h-.2l-.1 3.3l-.1 1.7l-.1 1.5v.2a8 8 0 0 1 .07 1.14c-.3-.4-.7-.5-1.1-.8l-.1-.1l-.4-.4l-.56.45l-.1.1c-.3.23-.7.4-1 .64l.25-.93v-.1c.1-.3.1-.66.2-1l.2-1.4l.84-4.86Z");
}

.js-n923lm {
  fill: var(--svg-color--f8c9dd, #f8c9dd);
  d: path("M23 22.9a2.6 2.6 0 0 0 1.3-.34a3 3 0 0 1-1.3.34");
}

.ju7646jqs {
  fill: var(--svg-color--gray, gray);
  d: path("M6.35 3.75v24.5h19.3V8.15h-4.8V3.78zm16.2 1.1l.01 1.52h1.7l-1.7-1.55z");
}

.k56ekn1de {
  fill: var(--svg-color--b12328, #b12328);
  d: path("M26.54 19.6c0 .24-.1.6-.1.6a2 2 0 0 0 .14-.9z");
}

.ko7ka9ucy {
  cx: 22.8px;
  cy: 19.3px;
  r: 3.3px;
}

.lv3xdocya {
  stop-color: var(--svg-color--a72126, #a72126);
}

.mhwjotb2h {
  d: path("M26.1 18.3c-.1-.1-.1-.3-.1-.45a1.4 1.4 0 0 0-.35-.5a2 2 0 0 0-.5-.6c-.2-.1-.32-.35-.53-.44l-.5-.22a4 4 0 0 0-.5-.33a4 4 0 0 0-1.3-.03A3 3 0 0 0 20.18 17a7 7 0 0 0-.7 1a4 4 0 0 0-.2 1.04a4 4 0 0 0 0 1.4c.2.6.7.9 1.1 1.36a4 4 0 0 0 .96.79a2 2 0 0 0 1.13.45a6 6 0 0 0 1.24-.14a3 3 0 0 0 1.1-.65c.37-.24.75-.16 1.25-1.52a6 6 0 0 0 .27-1.4a3 3 0 0 0-.3-1M22.8 22.6a3.27 3.27 0 1 1 3.26-3.27a3.27 3.27 0 0 1-3.27 3.27");
}

.ndixhwbsg {
  fill: var(--svg-color--9b1d20, #9b1d20);
  d: path("M19.5 17.3a2 2 0 0 1 .4-.9a2 2 0 0 1 1.2-.6a6 6 0 0 0-1 .5a1.4 1.4 0 0 0-.4.5c0 .05-.1.2-.2.5");
}

.nrluuib3w {
  stop-color: var(--svg-color--ffe800, #ffe800);
  stop-opacity: 0.39;
}

.of_hn-czv {
  stop-color: var(--svg-color--ec1c24, #ec1c24);
}

.onj9y3b7r {
  fill: var(--svg-color--f9d0e2, #f9d0e2);
  d: path("M19.8 22.4a1 1 0 0 0 .83.47a.7.7 0 0 1-.84-.47");
}

.ov6dpt_sk {
  stop-color: var(--svg-color--901b20, #901b20);
}

.p7usmobpj {
  stop-color: var(--svg-color--651116, #651116);
}

.phz_znelb {
  stop-color: var(--svg-color--6a1217, #6a1217);
}

.r_zytm6-m {
  fill: var(--svg-color--fadae8, #fadae8);
  d: path("M22.7 15.4s.8-.44 1.21-.21a1 1 0 0 0-.66.03a2 2 0 0 1-.55.18m3.9 3a1 1 0 0 1 .5.84a1.3 1.3 0 0 0-.4-.7s-.22-.16-.1-.14m-.4-1a.8.8 0 0 0-.3-.75a1 1 0 0 1 .3.75");
}

.r6413x7eg {
  fill: var(--svg-color--961b1e, #961b1e);
  d: path("m23.1 22l-.08 3.43l-.02.24a3 3 0 0 0 0 1v.21l-.05 1.63v.2l.01.97v.34l.08.68l-.65-.6l-.22-.2a9 9 0 0 0-.86-.63l-.16-.14l-.14-.12l-.33.3l-.1.1a8 8 0 0 0-.88.63l-.15.13l-.74.6q.09-.31.22-.62l.06-.35a10 10 0 0 1 .25-1.05l.03-.17l.12-.66l.05-.23l.22-1.2l.05-.22l.93-4.9Z");
}

.rq6gwnbaf {
  fill: var(--svg-color--f8cce0, #f8cce0);
  d: path("M18.8 19a2 2 0 0 0 .21 1.67s-.16-.55-.2-.7a2 2 0 0 1-.01-.97");
}

.s4osvzbyq {
  cx: 22.8px;
  cy: 19.3px;
  r: 2.95px;
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.suo0qgbie {
  d: path("M16 15.2a.7.7 0 0 0-.7.5v10.25l.13.16l.2.16l.26.23l.28-.23l.4-.34l.15-.1v-9.9a1 1 0 0 0-.06-.3a.7.7 0 0 0-.4-.35a1 1 0 0 0-.3-.05");
}

.v-c7v3amm {
  stop-color: var(--svg-color--ca4849, #ca4849);
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.vdtrmtbrd {
  stop-color: var(--svg-color--961b1e, #961b1e);
}

.vnttfnpsy {
  stop-color: var(--svg-color--b12328, #b12328);
}

.vt4ciabrj {
  fill: var(--svg-color--651116, #651116);
  d: path("M25.06 22.2s.1 0 .34-.2a3 3 0 0 0 .4-.5a5 5 0 0 1-.4.5c-.05.1-.2.2-.34.2m-1.46.95a3 3 0 0 1-.8.1c-.1 0-.6-.1 0-.1a7 7 0 0 0 1-.2s.35-.1.35-.1c.2 0-.16.2-.54.3");
}

.vuhos6kts {
  fill: var(--svg-color--c5c5c5, #c5c5c5);
  d: path("M22 2H6.3a1.76 1.76 0 0 0-1.75 1.75v24.5A1.76 1.76 0 0 0 6.3 30h19.3a1.76 1.76 0 0 0 1.75-1.75V6.85zm.52 2.84l1.66 1.53h-1.66zm-16.2 23.4V3.74h14.4v4.37h4.82v20.1z");
}

.wu1ghvbzh {
  stop-color: var(--svg-color--831416, #831416);
}

.xfu_3wbez {
  fill: var(--svg-color--54000d, #54000d);
  d: path("M21.5 16a4 4 0 0 1 2.16-.19s.38.2 0 .13a2.4 2.4 0 0 0-1-.14a4 4 0 0 0-1.1.25s-.1 0-.1-.05z");
}

.xh5n6zhvk {
  fill: var(--svg-color--f48e84, #f48e84);
  d: path("M20.07 15.25s.3-.2 1.04.06a2 2 0 0 0 .58.17a.8.8 0 0 1-.72-.02a2 2 0 0 0-.9-.2");
}

.y3tm7z9wh {
  cx: 22.8px;
  cy: 19.3px;
  r: 3.01px;
}

.y4xoqgx3j {
  stop-color: var(--svg-color--6c0607, #6c0607);
}

.yv53qpbqe {
  stop-color: var(--svg-color--d9383c, #d9383c);
}

.yzh5inbvh {
  fill: var(--svg-color--db726f, #db726f);
  d: path("M23.2 23.6a2 2 0 0 0 .92-.34a3 3 0 0 1-.52.23c-.1 0-.4.07-.4.1");
}

.z5-bujb3o {
  d: path("M26.3 18.3c0-.2 0-.34-.1-.5a2 2 0 0 0-.3-.6a2 2 0 0 0-.56-.55c-.2-.2-.35-.4-.6-.5l-.5-.25a4 4 0 0 0-.5-.35a4 4 0 0 0-1.5 0c-.9.2-2 .2-2.5.9a9 9 0 0 0-.54 1.5a5 5 0 0 0-.2 1.1a5 5 0 0 0 .04 1.5c.16.63.74 1 1.16 1.46a4 4 0 0 0 1.03.84c.38.26.86.69 1.3.69a5 5 0 0 0 1.2-.26a3 3 0 0 0 1.18-.7c.4-.3.8-.2 1-.6s-.1-.55.46-1.65a2 2 0 0 0 .25-.95a3 3 0 0 0-.3-1.1m-3.53 4.6a3.5 3.5 0 1 1 3.53-3.5a3.5 3.5 0 0 1-3.53 3.5");
}

.zbd3civgx {
  stop-color: var(--svg-color--dfb300, #dfb300);
  stop-opacity: 0.39;
}

.zglurwvaa {
  d: path("M21.84 23.42a1.8 1.8 0 0 0 1.86.32c.77-.18.86-.68 1.4-1.04c.45-.27.95-.05 1.18-.59c.13-.41-.19-.91.09-1.32c.32-.59.86-.59.9-1.36c.05-.81-.59-.9-.81-1.45c-.27-.5.1-.82-.32-1.32a6 6 0 0 0-2.16-1.65c-.7-.13-1.23.5-1.96.47s-1.32-.63-2.05-.36c-1.3.54-.62 2.14-1.03 3.2a2.4 2.4 0 0 0 .04 2.7a11 11 0 0 0 .73 1.5c.45.72.95.4 1.63.59a1 1 0 0 1 .5.3");
}

.zs_l3iwth {
  stop-color: var(--svg-color--dfb300, #dfb300);
}
</style><defs><linearGradient id="SVGW0zb5GTd" x1="22.9" x2="22.9" y1="23.8" y2="14.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="p7usmobpj"/><stop offset=".1" class="phz_znelb"/><stop offset=".5" class="ov6dpt_sk"/><stop offset=".8" class="lv3xdocya"/><stop offset="1" class="b28eqpblm"/></linearGradient><linearGradient id="SVGCby4RTIF" x1="24.3" x2="21.3" y1="22.4" y2="16.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="v-c7v3amm"/><stop offset=".4" class="b3e25-sbi"/><stop offset="1" class="gz4b-kutc"/></linearGradient><linearGradient id="SVG2R8F97FL" x1="24.1" x2="21.5" y1="22" y2="16.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="v-c7v3amm"/><stop offset=".4" class="b3e25-sbi"/><stop offset="1" class="p7usmobpj"/></linearGradient><linearGradient id="SVGCBq3AdQd" x1="24.3" x2="21.2" y1="22.6" y2="16.2" gradientUnits="userSpaceOnUse"><stop offset=".02" class="vnttfnpsy"/><stop offset=".1" class="yv53qpbqe"/><stop offset="1" class="p7usmobpj"/></linearGradient><linearGradient id="SVGeVNoKcjQ" x1="16" x2="16" y1="3.4" y2="26.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="hgvdry2az"/><stop offset="1" class="zs_l3iwth"/></linearGradient><linearGradient id="SVGkOZsgctZ" x1="16" x2="15" y1="20.9" y2="20.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="nrluuib3w"/><stop offset="1" class="zbd3civgx"/></linearGradient><linearGradient id="SVGcSav8d4A" x1="14.1" x2="14.1" y1="8.4" y2="14.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></linearGradient><radialGradient id="SVGSfBhnyXI" cx="22.8" cy="19.6" r="4.84" gradientUnits="userSpaceOnUse"><stop offset=".5" class="of_hn-czv"/><stop offset=".78" class="vdtrmtbrd"/><stop offset="1" class="yv53qpbqe"/></radialGradient><radialGradient id="SVGnzZsHeFj" cx="22.7" cy="20.3" r="4.6" gradientUnits="userSpaceOnUse"><stop offset=".62" class="y4xoqgx3j"/><stop offset="1" class="vnttfnpsy"/></radialGradient><radialGradient id="SVGSQg8NbJI" cx="22.8" cy="19.3" r="3.27" gradientUnits="userSpaceOnUse"><stop offset=".88" class="b3e25-sbi"/><stop offset="1" class="wu1ghvbzh"/></radialGradient><radialGradient id="SVGY3mDIyoz" cx="21.9" cy="17.3" r="5.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="evfty-l4p"/><stop offset="1" class="cd78-mmrt"/></radialGradient></defs><g transform="translate(.58 .07)scale(.9658)"><path class="ju7646jqs"/><path class="vuhos6kts"/><path class="e0q8yfhuq"/><path class="j_1mk9b7m"/><path class="agl2w7pck"/><path class="r6413x7eg"/><path class="ho3uch_dk"/><path fill="url(#SVGW0zb5GTd)" class="zglurwvaa"/><path fill="url(#SVGSfBhnyXI)" class="csx5tx4kq"/><circle fill="url(#SVGCby4RTIF)" class="faglpobzn"/><path fill="url(#SVGnzZsHeFj)" class="z5-bujb3o"/><circle fill="url(#SVGSQg8NbJI)" class="ko7ka9ucy"/><circle fill="url(#SVG2R8F97FL)" class="y3tm7z9wh"/><circle fill="url(#SVGY3mDIyoz)" class="s4osvzbyq"/><path fill="url(#SVGCBq3AdQd)" class="mhwjotb2h"/><path class="xh5n6zhvk"/><path class="r_zytm6-m"/><path class="ndixhwbsg"/><path class="xfu_3wbez"/><path class="htrcu_b9y"/><path class="rq6gwnbaf"/><path class="onj9y3b7r"/><path class="vt4ciabrj"/><path class="k56ekn1de"/><path class="yzh5inbvh"/><path class="js-n923lm"/><path fill="url(#SVGeVNoKcjQ)" class="dhsazue8c"/><path fill="url(#SVGkOZsgctZ)" class="suo0qgbie"/><path class="e2dvrwbok"/><path fill="url(#SVGcSav8d4A)" class="h-otl7uuw"/></g>`,
		"fallback": "vscode-icons:file-type-key",
	});
}

export default Component;
