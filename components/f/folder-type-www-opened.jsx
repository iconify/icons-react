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
		"content": `<style>.a25tn2b7y {
  fill: var(--svg-color--fff, #fff);
  d: path("M6.6 18.42a1.35 1.35 0 1 0 2.17-1.6a1.35 1.35 0 0 0-2.17 1.6");
}

.bhkjyl6qc {
  fill: var(--svg-color--7b9bdb, #7b9bdb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.d362nk2ss {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.81 9.55a1.47 1.47 0 1 0 2.36-1.7v-.02a1.47 1.47 0 0 0-2.36 1.7z");
}

.f-9zm9buy {
  d: path("m18.87 8.6l-.1.6l.5-.1l.4-.36l-.34-.3l-.37-.86h-.27v.3l.18.23zm-6.88 9.98l-.38-.74l-.7-.16l-.36-1l-.9.1l-.8-.6l-.9.8v.1a3 3 0 0 1-.75-.2l-.2-.6v-.54l-.55.04q.1-.54.14-1.1h-.32l-.3.43l-.4.15l-.4-.3l-.06-.54l.1-.63l.7-.53h.54l.1-.32l.7.16l.5.62l.1-1.05l.88-.72l.34-.8l.64-.27l.37-.5l.84-.17l.4-.63h-1.2l.76-.37h.55l.8-.27l.1-.3l-.3-.3l-.3-.1l.08-.3l-.24-.48l-.56.2l.1-.4l-.66-.4l-.52.91l.06.33l-.5.2l-.3.7L9 8.4L8.1 8L8 7.5l1.2-.7l.46-.43l.06-.6l-.3-.15l-.35-.05l-.2.6l-.53.08a13.3 13.3 0 0 0-4.45 8.5a7 7 0 0 0 .44.76l.98.59l1 .3l.4.5l.6.5l.4-.1l.3.1v.1l-.4 1l-.3.4l.1.3l-.2.8l.83 1.47l.84.75l.37.5l-.05 1.1l.3.64l-.3 1.2v.1a5 5 0 0 0 1.6.9l.2-.15l-.1-.3l.3-.3l.2-.4l.6-.2l.45-1.17l-.13-.3l.3-.5l.7-.15l.4-.84l-.1-1.07l.55-.8l.1-.77L12 18.56M10.97 6.63l.46.32h.37v-.37l-.47-.2z");
}

.faolirbbq {
  d: path("M12.48 28.44a4 4 0 0 1-3.1-1.14c-1.2-1.3-1.27-3.47-.2-6.14a23 23 0 0 1 5.6-7.8c5.5-5.1 11.8-7.1 14.3-4.5c1.16 1.3 1.24 3.5.17 6.16a23 23 0 0 1-5.64 7.77a23 23 0 0 1-8.14 5.12a9 9 0 0 1-3 .53M25.9 8.3c-2.8 0-7 2-10.7 5.5a23 23 0 0 0-5.5 7.61c-.98 2.42-.94 4.4.1 5.49s3 1.28 5.5.46a23 23 0 0 0 7.93-4.98a23 23 0 0 0 5.5-7.58c1-2.4.9-4.4-.1-5.5a3.6 3.6 0 0 0-2.7-1");
}

.fcte61b-v {
  cx: 16px;
  cy: 8.7px;
  r: 5px;
}

.hr7_z2bva {
  fill: var(--svg-color--7b9bdb, #7b9bdb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.kjsw3bzhe {
  stop-color: var(--svg-color--36486c, #36486c);
}

.lpwb4bcah {
  fill: var(--svg-color--39396c, #39396c);
  d: path("M16.16 28.6a12.95 12.95 0 1 1 12.95-12.96A12.93 12.93 0 0 1 16.18 28.6m0-25.25a12.3 12.3 0 1 0 12.27 12.3a12.3 12.3 0 0 0-12.3-12.3");
}

.mldh1zb6i {
  d: path("m28.43 13.77l-.4.4a8 8 0 0 0-.7-.7l-.5.1l-.47-.56v.7l.4.3l.3.3l.4-.4l.25.5v.55l-.4.47l-.8.5l-.6.6l-.3-.4l.16-.5l-.38-.4l-.63-1.34l-.5-.6l-.2.1l.23.8l.4.4a19 19 0 0 0 .7 1.9a11 11 0 0 0 1.4-.07v.4l-.56 1.33l-.5.6l-.4.9v1.4l.1.6l-.2.3l-.5.3l-.6.5l.5.5l-.6.5l.1.3l-.9 1h-.6l-.5.4h-.4V25l-.1-.8l-.6-1.6q0-.6.1-1.2l.2-.5l-.3-.6v-.9l-.43-.5l.2-.7l-.33-.42h-.6l-.26-.24l-.6.4l-.3-.3l-.56.51l-1.18-1.35l-.46-1.1l.42-.64l-.24-.27l.51-1.2q.64-.8 1.3-1.53l.8-.21l.9-.1l.6.15l.84.87l.3-.35l.4-.04l.8.27h.6l.43-.38l.2-.26l-.4-.27l-.7-.05a7 7 0 0 0-.62-.8l-.24.1l-.1.7l-.4-.47l-.1-.53l-.46-.38h-.2l.48.54l-.2.46l-.36.1l.22-.47l-.4-.21l-.38-.42l-.7.15l-.1.2l-.42.28l-.22.6l-.6.27l-.24-.28h-.27v-.94l.6-.33h.45l-.1-.4l-.35-.33l.63-.14l.34-.4l.27-.46h.5l-.1-.38l.3-.2v.43l.7.15l.7-.6l.05-.2l.6-.47l-.66.1V6.9l.2-.5h-.2l-.5.44l-.14.27l.14.37l-.23.63l-.37-.2l-.34-.39l-.5.4l-.2-.86l.9-.6v-.3l.55-.37l.9-.2l.6.2l1.1.21l-.3.3h-.6l.63.65l.5-.5l.1-.3a16 16 0 0 1 2.8 3.4a12 12 0 0 1 1.5 4.2m-11.5-7.3l-.06.3l.33.2l.56-.35l-.28-.32l-.37.22zm.5-2.17l-1.2-.48l-1.4.16l-1.74.47l-.3.32l1.06.73v.43l-.42.43l.56 1.1l.37-.2l.47-.74a16 16 0 0 0 2.04-.8zm1.25 4.4l-.2-.45l-.3.1l.1.6z");
}

.n45-qabho {
  stop-color: var(--svg-color--d3e9ff, #d3e9ff);
}

.n8pm09bbj {
  d: path("M17.6 21.2q-1.4 0-2.8-.1c-7.53-.8-13.13-4.18-12.78-7.78S8.54 7.5 16.04 8.23s13.12 4.14 12.77 7.73c-.3 3.1-5 5.2-11.2 5.2M2.6 13.4c-.3 3.2 5.2 6.4 12.2 7.1c7.13.7 13.13-1.38 13.45-4.6c.3-3.23-5.17-6.4-12.25-7.1S2.9 10.16 2.59 13.39");
}

.nhinv5i4t {
  d: path("M16.16 27.95a12.3 12.3 0 1 1 12.3-12.3a12.3 12.3 0 0 1-12.3 12.3m0-23.96a11.65 11.65 0 1 0 11.65 11.65A11.67 11.67 0 0 0 16.16 4");
  opacity: var(--svg-opacity--0-4, 0.4);
}

.o-zqhbc8e {
  cx: 16.2px;
  cy: 15.66px;
  r: 12.63px;
}

.q5reiibzv {
  d: path("M22.04 24.04a22 22 0 0 1-9.92-2.93c-6.64-3.6-10.5-8.9-8.77-12.08C4.19 7.5 6.2 6.71 9.08 6.9a23 23 0 0 1 9.2 2.9a23 23 0 0 1 7.4 6.1c1.7 2.3 2.2 4.4 1.3 6c-.8 1.4-2.6 2.1-5 2.1M8.3 7.44c-2.23 0-3.8.66-4.45 1.87c-1.54 2.84 2.28 7.92 8.54 11.3c6.2 3.4 12.6 3.8 14.1 1c.8-1.4.3-3.3-1.3-5.4A23 23 0 0 0 18 10.3a23 23 0 0 0-9-2.8h-.7");
}

.qajbdwaml {
  fill: var(--svg-color--fff, #fff);
  d: path("M21.24 24.6a1.75 1.75 0 1 0 2.83-2.08a1.75 1.75 0 1 0-2.83 2.07");
}

.rvgjf-bkw {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
}

.rykm3uh_i {
  cx: 8.5px;
  cy: 9px;
  r: 4.4px;
}

.s312y8q_e {
  d: path("M9.6 26.15a4 4 0 0 1-3-1.13c-1.2-1.3-1.25-3.4-.2-6a23 23 0 0 1 5.5-7.6c5.39-5.04 11.5-6.97 13.91-4.4c2.4 2.6.1 8.6-5.3 13.6a23 23 0 0 1-8 5a9 9 0 0 1-2.9.5M22.77 6.47c-2.8 0-6.84 1.98-10.46 5.38a21 21 0 0 0-5.37 7.4c-.96 2.38-.92 4.3.1 5.37s2.9 1.2 5.35.45a21 21 0 0 0 7.73-4.86c5.07-4.75 7.44-10.48 5.28-12.78a3.5 3.5 0 0 0-2.63-.96");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.sx15uwkis {
  fill: var(--svg-color--fff, #fff);
  d: path("M7.33 9.65a1.35 1.35 0 0 0 2.18-1.6a1.35 1.35 0 0 0-2.18 1.6");
}

.tjtblxbzf {
  d: path("m9.76 6.22l-.23.57H10l.24-.53l.6-.43l.46.16l.94.63l.46-.43l-.5-.2l-.24-.5l-.88-.08l-.06-.27l-.4.1l-.2.4l-.2-.5l-.1.2l.02.55zm1.7-1.3l.2-.22l.5-.1a8 8 0 0 1 .95-.38l-.2-.3l-.6.08l-.27.27l-.47.07l-.4.2l-.2.1l-.14.17zm.75 5l.27-.43l-.4-.32z");
}

.v859_tbim {
  cx: 23px;
  cy: 23.6px;
  r: 6px;
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.w93_x0byt {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.17;
}

.ysbj1jbfw {
  stop-color: var(--svg-color--4074ae, #4074ae);
}

.z2dn05oej {
  cx: 7.7px;
  cy: 17.6px;
  r: 4.4px;
}
</style><path class="bhkjyl6qc"/><path class="hr7_z2bva"/><g transform="translate(7.91 7.7)scale(.7583)"><defs><radialGradient id="SVGSsgLxbzI" cx="12" cy="10.6" r="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="n45-qabho"/><stop offset=".15" class="n45-qabho"/><stop offset=".75" class="ysbj1jbfw"/><stop offset="1" class="kjsw3bzhe"/></radialGradient><radialGradient id="SVGlnnREbFZ" cx="10" cy="8" r="28" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="w93_x0byt"/></radialGradient><radialGradient id="SVGXDmZicqP" cx="22.6" cy="23.6" r="5.7" href="#SVG93U2vd2S"/><radialGradient id="SVGVzc0KdlQ" cx="7.7" cy="17.6" r="4.4" href="#SVG93U2vd2S"/><radialGradient id="SVGYw383dus" cx="16" cy="8.7" r="4.7" href="#SVG93U2vd2S"/><radialGradient id="SVG93U2vd2S" cx="8.4" cy="9" r="4.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></radialGradient><linearGradient id="SVGCO3t7cyy" x1="21" x2="18.8" y1="25" y2="20.4" href="#SVG93U2vd2S"/><linearGradient id="SVGgVEeZApd" x1="9.6" x2="13.9" y1="20" y2="15.3" href="#SVG93U2vd2S"/><linearGradient id="SVGpN5qLcgo" x1="14.1" x2="16.5" y1="13.4" y2="16.2" href="#SVG93U2vd2S"/><linearGradient id="SVGB8axSXWz" x1="16.66" x2="15.93" y1="9.8" y2="13.4" href="#SVG93U2vd2S"/></defs><circle fill="url(#SVGSsgLxbzI)" class="o-zqhbc8e"/><path class="lpwb4bcah"/><g class="rvgjf-bkw"><path class="mldh1zb6i"/><path class="f-9zm9buy"/><path class="tjtblxbzf"/></g><path fill="url(#SVGlnnREbFZ)" class="nhinv5i4t"/><circle fill="url(#SVG93U2vd2S)" class="rykm3uh_i"/><path class="sx15uwkis"/><circle fill="url(#SVGXDmZicqP)" class="v859_tbim"/><path class="qajbdwaml"/><circle fill="url(#SVGVzc0KdlQ)" class="z2dn05oej"/><path class="a25tn2b7y"/><circle fill="url(#SVGYw383dus)" class="fcte61b-v"/><path class="d362nk2ss"/><path fill="url(#SVGCO3t7cyy)" class="faolirbbq"/><path fill="url(#SVGgVEeZApd)" class="q5reiibzv"/><path fill="url(#SVGpN5qLcgo)" class="s312y8q_e"/><path fill="url(#SVGB8axSXWz)" class="n8pm09bbj"/></g>`,
		"fallback": "vscode-icons:folder-type-www-opened",
	});
}

export default Component;
