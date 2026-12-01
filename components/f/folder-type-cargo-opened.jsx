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
		"content": `<style>.bjbs_xd3u {
  d: path("m20.83 25.83l-.13-.15v-.03l.11-.07l.02-.03l-.03-.05l-.15-.12l-.01-.05l.09-.08v-.05l-.03-.04l-.16-.09l-.02-.05l.07-.11l-.01-.05l-.04-.04l-.16-.06l-.03-.04l.04-.15l-.01-.05l-.05-.03l-.15-.03l-.04-.03l.01-.16l-.02-.05l-.05-.03l-.14.01l-.04-.04l-.03-.16l-.02-.05l-.05-.02l-.13.05l-.04-.03l-.05-.18l-.04-.04h-.04l-.11.07l-.05-.02l-.08-.17l-.04-.05l-.04.01l-.09.1h-.04l-.11-.17l-.04-.03h-.04l-.05.14h-.04l-.13-.14l-.04-.03l-.03.02l-.03.15h-.04l-.14-.12l-.05-.02l-.02.03v.17l-.03.02l-.15-.11h-.05l-.01.03l.04.18l-.03.02l-.16-.07h-.05v.05l.08.17l-.03.03l-.16-.04l-.04.01v.05l.1.17v.04h-.14a.03.03 0 0 0-.05.01l.02.05l.12.16v.04l-.15.03l-.02.03l.02.05l.15.14v.05l-.12.07l-.02.02l.03.05l.15.12l.01.04l-.09.09v.05l.03.04l.16.09l.02.04l-.07.13v.04l.05.04l.16.06l.03.05l-.04.14l.01.04l.05.04l.14.03l.05.04v.14l.01.07l.05.02h.14l.04.03l.03.16l.03.06h.04l.13-.03l.04.03l.05.17l.04.04h.04l.11-.07l.05.02l.07.17l.05.04h.04l.08-.11l.04.02l.11.16l.04.03l.04-.02l.07-.14l.02.02l.15.15l.03.02l.03-.02l.03-.15h.03l.15.12l.04.02l.02-.03v-.15l.03-.03l.15.1l.06.01v-.04l-.03-.17l.03-.03l.16.08h.04v-.05l-.07-.18l.03-.03l.14.05a.03.03 0 0 0 .05-.02v-.04l-.1-.18l.01-.03h.15l.04-.02l-.02-.05l-.11-.16v-.03l.14-.03l.02-.03zm-.94.77a.2.2 0 0 1-.05-.15c0-.05.07-.07.11-.03a.2.2 0 0 1 .08.15c0 .04-.08.06-.13.03m-.04-.34q-.08-.03-.1.02l-.05.22a2 2 0 0 1-.5-.1a2 2 0 0 1-.51-.32l-.05-.24a.2.2 0 0 0-.1-.12l-.22-.04l-.07-.16l.97.4h.01v-.37h-.01l-.29-.12v-.22l.31.12a.4.4 0 0 1 .19.25l.06.28a.4.4 0 0 0 .17.24l.49.2h.02l-.11.1zm-1.36-.24a.2.2 0 0 1-.12-.13q0-.09.08-.08a.14.14 0 0 1 .11.12q.02.11-.07.07m-.36-1.65q.02.11-.08.11a.14.14 0 0 1-.11-.1q-.03-.09.05-.11a.14.14 0 0 1 .13.1m-.12.22h.22q.07-.01.04-.09l-.05-.12l.17.07v.77l-.34-.14a1 1 0 0 1-.04-.36zm.93.29v-.2l.4.16c.03.01.14.09.14.18s-.09.07-.17.04l-.37-.15zm1.46.82v.1l-.12-.05h-.01v.07c0 .13-.08.12-.15.11a.2.2 0 0 1-.14-.12a1 1 0 0 0-.19-.41c.13-.03.25-.09.25-.24a1 1 0 0 0-.19-.39a1 1 0 0 0-.25-.2l-1.28-.52a.8.8 0 0 1 .67-.1l.14.21q.07.08.13.06l.17-.09a2 2 0 0 1 .82.92l-.11.21a.2.2 0 0 0 .05.14l.21.19v.14zm-1.25-1.83q.06-.03.14.06c.08.09.03.12 0 .14q-.08.02-.14-.06q-.07-.1 0-.14m1.14 1.38q.02-.05.14 0a.2.2 0 0 1 .03.15q-.02.07-.14 0a.2.2 0 0 1-.03-.15");
  opacity: var(--svg-opacity--0-56, 0.56);
}

.bz6oljkzu {
  fill: none;
  d: path("m14.76 20.36l4.47-1.81");
}

.ch95ofbiz {
  fill: var(--svg-color--8c6823, #8c6823);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.d7zyb-lsn {
  fill: var(--svg-color--6d471e, #6d471e);
  d: path("m18.57 27.12l-1.1.56v1.03l1.1-.56z");
}

.ej44yubox {
  fill: var(--svg-color--6d471e, #6d471e);
  d: path("m14.78 25.23l-1.1.56v1.03l1.1-.56z");
}

.exdpo9b3z {
  fill: var(--svg-color--886947, #886947);
  d: path("m12.22 25.02l1.46.79v1.03l-1.46-.79z");
}

.f5cujac3b {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m21.55 17.17l4.51-1.78v5.93l-4.51 1.8zm0 0l-4.5-1.8v5.9l4.5 1.83z");
}

.fb_w4_85a {
  fill: var(--svg-color--c69c6d, #c69c6d);
  d: path("m12.11 25.09l9.44-3.29L31 25.09l-9.45 4.37z");
}

.fgr8eqb1m {
  fill: var(--svg-color--886947, #886947);
  d: path("m16.04 26.9l1.47.8v1.03l-1.47-.79z");
}

.fwgckg76l {
  fill: var(--svg-color--231f20, #231f20);
  d: path("M0 16.3h22.9v10l22.8-13.2L22.9 0v9.97H0z");
}

.hq0rwcckn {
  stroke: var(--svg-color--73561f, #73561f);
  stroke-width: var(--svg-stroke-width--0-04px, 0.04px);
}

.ik00uy2zd {
  fill: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--0-05px, 0.05px);
}

.j604er-gb {
  fill: none;
  d: path("m19.01 16.15l4.5-1.76m-4.36-1.68l4.51-1.79m.44 1.74l4.57 1.77");
}

.j6wqtdbjg {
  fill: var(--svg-color--7a5f41, #7a5f41);
  d: path("m12.22 26.32l-.01-.25l9.37-4l1.49.2l-.01.28l-9.38 4.53z");
}

.juer8hbzp {
  stroke-width: var(--svg-stroke-width--0-05px, 0.05px);
}

.kug_4ibpx {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m26.06 21.24l4.5-1.81v5.32l-4.5 2.09z");
}

.kwoa1w3vn {
  fill: var(--svg-color--715a40, #715a40);
  d: path("M16.04 28.21v-.29l9.37-4l1.49.21l-.01.28l-9.38 4.56z");
}

.me5sfubol {
  fill: var(--svg-color--694a27, #694a27);
  d: path("m24.39 26.83l1.46.79v1.04l-1.46-.8z");
}

.pmvz97ksw {
  d: path("m15.32 20.58l-1.06-.43v1.23l.15-.14l.13.21l.07.08l.1-.15l.11.22h.09l.13-.07l.18.22h.1zm4.42-7.66l-1.09-.41v1.2l.21-.1l.08.21l.07.03l.14-.09l.08.17l.07.03l.15-.12l.21.24l.08.04zm-.15 3.52L18.5 16v1.24l.15-.15l.14.22h.07l.08-.07l.14.15l.07.07l.15-.15l.15.29h.14zm-1.09 5.45l1.09.44v-1.24l-.14.15l-.15-.22h-.07l-.08.07l-.14-.14l-.07-.08l-.15.15l-.14-.22l-.15-.07zm-4.19 3.78l1.01.44l.03-1.24l-.14.07l-.14-.14l-.07-.08l-.1.08l-.11-.15h-.09l-.14.07l-.17-.21h-.1zM29.18 20l-1.09.44V19.2l.15.15l.14-.22l.08-.07l.14.14l.07-.22h.08l.14.08l.15-.22h.14zm-1.02-5.38l1.02-.4v1.2l-.14-.1l-.15.21l-.07.02l-.07-.09l-.15.17l-.07.03l-.15-.12l-.14.24l-.15.04zm-3.63 13.01l-1.02.44v-1.24l.15.07l.15-.21h.07l.07.07l.15-.15l.07-.07l.14.15l.15-.22l.07-.07zm-1.02-5.3l1.09-.37v1.17l-.14-.08l-.15.22h-.07l-.14-.07l-.08.14l-.07.08l-.14-.15l-.22.22l-.08.07z");
  opacity: var(--svg-opacity--0-3, 0.3);
}

.qhzkwvblv {
  fill: var(--svg-color--7a552c, #7a552c);
  d: path("m20.1 29.96l9.37-4.28l1.49.49l-9.44 4.54z");
}

.r6omr9buo {
  stroke-width: var(--svg-stroke-width--0-03px, 0.03px);
  d: path("m23.01 14.19l-4.51 1.8l1.02.45l4.5-1.82zm.21-3.47l-4.57 1.8l1.09.43l4.5-1.79zm-8.93 9.43l1.05.43l1.71-.65v-.87zm10.31-7.68l-.94.37l4.5 1.76l.95-.38z");
  opacity: var(--svg-opacity--0-3, 0.3);
}

.rb01hdb9q {
  fill: var(--svg-color--000, #000);
  d: path("m27.84 18.72l-.17-.04v-.05l.14-.2l.02-.07l-.03-.03h-.2v-.04l.1-.2l.02-.08a.04.04 0 0 0-.05-.02l-.2.05l-.03-.04l.09-.23v-.06a.04.04 0 0 0-.06 0l-.2.1l-.03-.04l.05-.22l-.02-.06h-.05l-.2.14h-.04v-.2a.04.04 0 0 0-.02-.07l-.06.02l-.18.17l-.05-.01l-.03-.2l-.04-.03l-.05.03l-.17.2h-.05l-.07-.17l-.04-.02l-.06.04l-.14.21l-.05.02l-.1-.13h-.05l-.05.04l-.1.2l-.06.05l-.14-.1h-.05l-.04.06l-.08.23l-.04.04l-.17-.06l-.06.02l-.03.06l-.04.22l-.04.05l-.19-.01l-.06.03l-.02.06v.2l-.03.06l-.2.03l-.06.04v.06l.03.2l-.03.05l-.2.07l-.05.05v.07l.08.16l-.02.05l-.2.12l-.05.06v.05l.13.12v.06l-.2.16l-.04.06l.02.05l.14.08v.06l-.17.2v.09l.17.04v.05l-.14.21l-.02.06l.04.03h.19v.04l-.1.22l-.01.07l.04.02l.2-.05l.03.03l-.1.25v.06h.05l.2-.1l.04.04l-.05.2l.01.07h.06l.2-.13h.04v.2a.04.04 0 0 0 .02.07l.06-.02l.18-.16h.04l.04.2l.03.03l.06-.03l.16-.2h.05l.1.2h.02l.05-.05l.14-.21l.05-.02l.1.14a.04.04 0 0 0 .06 0l.05-.05l.1-.23l.05-.02l.14.1h.05l.05-.06l.07-.23l.05-.04l.17.06l.06-.02l.03-.06l.04-.24l.05-.04h.2l.04-.02l.02-.07v-.2l.03-.06l.2-.03l.06-.04v-.07l-.03-.18l.03-.06l.2-.08l.05-.04v-.07l-.08-.15l.02-.06l.2-.12l.05-.06v-.05l-.13-.12l.02-.06l.19-.15l.03-.06l-.02-.05l-.14-.09v-.05l.17-.19l.03-.06zm-1.15 2q-.1 0-.1-.13a.2.2 0 0 1 .15-.16q.1 0 .1.1a.2.2 0 0 1-.15.18Zm-.06-.4a.2.2 0 0 0-.13.14l-.06.33a2 2 0 0 1-.62.4a1.4 1.4 0 0 1-.64.12l-.06-.3q-.03-.06-.13-.01l-.25.16l-.13-.1l1.22-.52q.02 0 .02-.03v-.45l-.02-.01l-.36.15v-.29l.4-.17a.16.16 0 0 1 .23.12c0 .06.05.25.07.3s.12.17.22.13l.6-.26h.03l-.14.22Zm-1.7 1.1q-.11.1-.15-.01a.2.2 0 0 1 .1-.2q.09-.04.14.04a.2.2 0 0 1-.09.2Zm-.47-1.76a.2.2 0 0 1-.06.2c-.06.05-.14.06-.16 0a.2.2 0 0 1 .06-.2c.06-.05.14-.05.16 0m-.14.42l.26-.24a.2.2 0 0 0 .06-.2l-.06-.08l.22-.09v1l-.43.18a1 1 0 0 1-.06-.4v-.2Zm1.15-.6v-.3l.5-.2c.03-.01.2-.05.2.07c0 .1-.13.2-.23.24l-.5.2Zm1.84-.5v.1l-.15.08l-.02.04v.1a.3.3 0 0 1-.18.27q-.14.06-.17 0c-.05-.26-.13-.3-.25-.34a1 1 0 0 0 .3-.58a.3.3 0 0 0-.23-.31a1 1 0 0 0-.32.03l-1.59.67a3 3 0 0 1 .84-.85l.2.12c0 .03.1 0 .15-.06l.2-.3a.9.9 0 0 1 1.03.33l-.14.4c0 .1 0 .1.06.13l.27.01zm-1.6-1.05q.1-.11.18-.07c.08.04.05.1 0 .18s-.13.1-.17.07s-.05-.1 0-.18Zm1.43.6a.2.2 0 0 1 .17-.13q.1.01.06.14a.2.2 0 0 1-.16.13q-.1-.02-.06-.15Z");
  opacity: var(--svg-opacity--0-55, 0.55);
}

.rmh__-bmk {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m21.63 13.64l-4.51-1.81v5.9l4.51 1.84z");
}

.rn4v62bms {
  fill: var(--svg-color--8c6823, #8c6823);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.s3jot76bu {
  fill: var(--svg-color--e3b04e, #e3b04e);
  d: path("M21.55 13.66L26 11.88l-4.47-1.83l-4.46 1.79z");
}

.sn8zv1b2q {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m21.55 23.13l-4.5-1.79v5.61l4.5 2.15z");
}

.snjiwac3h {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m26.06 15.45l4.5-1.76v5.74l-4.5 1.83z");
}

.so_g82vta {
  fill: var(--svg-color--e3b04e, #e3b04e);
  d: path("m25.98 15.44l-4.38-1.86l4.41-1.65l4.5 1.74z");
}

.sokn6sbdr {
  fill: var(--svg-color--977753, #977753);
  d: path("M12.14 25.23v-.2s1.83-.07 1.23.07c.75-.47 8.14-3.3 8.14-3.3l9.43 3.22l.04.21l-9.37 4.43z");
}

.tzsj3yk7x {
  fill: var(--svg-color--e3b04e, #e3b04e);
  d: path("m21.55 17.17l4.49-1.78l-4.51-1.83l-4.5 1.79z");
}

.u4imm-w2e {
  fill: var(--svg-color--9a7246, #9a7246);
  d: path("m26.93 27.05l-1.1.56v1.03l1.1-.56z");
}

.wc1dtqs0m {
  fill: var(--svg-color--e3b04e, #e3b04e);
  d: path("m17.05 21.24l4.5-1.76l-4.5-1.79l-4.51 1.74z");
}

.wh-a6vbmd {
  fill: var(--svg-color--886947, #886947);
  d: path("m20.1 28.87l1.46.79v1.03l-1.46-.79z");
}

.xfd6ebwae {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m21.48 23.13l4.55-1.81v5.57l-4.55 2.15z");
}

.y07szbcki {
  fill: var(--svg-color--e5ac3d, #e5ac3d);
  d: path("m17.05 21.24l-4.51-1.74v5.36l4.51 2.07z");
}

.y3cf5riwb {
  fill: var(--svg-color--977753, #977753);
  d: path("m20.1 30.25l-.01-.34l9.38-4l1.48.21l-.01.28l-9.37 4.6z");
}

.yf927wn_y {
  fill: var(--svg-color--9a7246, #9a7246);
  d: path("m30.85 25.16l-1.1.56v1.03l1.1-.56z");
}
</style><defs><symbol id="SVG6HwUuYmU" viewBox="0 0 45.72 26.28"><path class="fwgckg76l"/></symbol></defs><path class="ch95ofbiz"/><path class="rn4v62bms"/><g transform="translate(-1.1 -1.1)"><path class="y3cf5riwb"/><path class="qhzkwvblv"/><path class="wh-a6vbmd"/><path class="yf927wn_y"/><path class="me5sfubol"/><path class="u4imm-w2e"/><path class="kwoa1w3vn"/><path class="fgr8eqb1m"/><path class="d7zyb-lsn"/><path class="j6wqtdbjg"/><path class="exdpo9b3z"/><path class="ej44yubox"/><path class="sokn6sbdr"/><path class="fb_w4_85a"/><g class="hq0rwcckn"><path class="rmh__-bmk"/><path class="s3jot76bu"/><use href="#SVG6HwUuYmU" transform="matrix(0 -.02107 .01599 .00945 17.41 13.35)" class="juer8hbzp"/><path class="kug_4ibpx"/><path class="snjiwac3h"/><path class="so_g82vta"/><path class="y07szbcki"/><path class="wc1dtqs0m"/><path class="bz6oljkzu"/><path class="sn8zv1b2q"/><path class="xfd6ebwae"/><path class="f5cujac3b"/><path class="tzsj3yk7x"/><path class="j604er-gb"/><g class="ik00uy2zd"><path class="r6omr9buo"/><path class="pmvz97ksw"/></g></g><use x="-6.41" y="-5.23" href="#SVGx2LO4brp" transform="translate(9.7 8.81)scale(.72663)"/><path class="bjbs_xd3u"/><g transform="translate(9.7 8.81)scale(.72663)"><path id="SVGx2LO4brp" class="rb01hdb9q"/></g><g transform="matrix(0 -.02107 .01599 .00945 9.7 8.81)"><use x="-491.49" y="195.91" href="#SVG6HwUuYmU"/><use x="-460.44" y="403.64" href="#SVG6HwUuYmU"/><use x="-168.81" y="477.27" href="#SVG6HwUuYmU"/><use x="-142.63" y="681.82" href="#SVG6HwUuYmU"/></g><g transform="matrix(0 -.02107 .01453 -.00872 9.7 8.81)"><use x="-1088.97" y="840" href="#SVG6HwUuYmU"/><use x="-1122.07" y="1070" href="#SVG6HwUuYmU"/><use x="-864.14" y="1155" href="#SVG6HwUuYmU"/><use x="-894.48" y="1385" href="#SVG6HwUuYmU"/></g></g>`,
		"fallback": "vscode-icons:folder-type-cargo-opened",
	});
}

export default Component;
