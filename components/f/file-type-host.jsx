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
		"content": `<style>.b0_g9vbuz {
  fill: var(--svg-color--fff, #fff);
  d: path("m24.1 13.8l3-1.1l-.2-.1l-2.7 1v-.3l-.1-.2z");
  opacity: var(--svg-opacity--0-72, 0.72);
}

.de_p8f4di {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m21.3 19.34l-.2.3a6 6 0 0 0-.6-.5l-.4.05l-.3-.4v.5l.3.2l.2.3l.3-.35l.2.4v.4l-.3.35l-.6.4l-.44.44l-.3-.3l.16-.4l-.3-.3l-.45-1l-.4-.46l-.1.1l.15.6l.3.3a14 14 0 0 0 .55 1.45a8 8 0 0 0 1-.1v.3l-.4 1l-.4.45l-.3.7v1.1l.1.4l-.2.2l-.35.25l-.4.3l.3.4l-.4.4l.1.3l-.7.7h-.5l-.4.3h-.2v-.3l-.1-.7c-.1-.4-.3-.8-.4-1.15v-.9l.2-.4l-.26-.45v-.65l-.3-.4l.15-.5l-.26-.32h-.5l-.14-.18l-.5.3l-.16-.22l-.44.38l-.88-1.01l-.35-.83l.32-.47l-.18-.2l.38-.91q.48-.59.98-1.15l.6-.16l.65-.08l.46.12l.64.65l.23-.26l.3-.04l.6.2h.5l.27-.27l.14-.2l-.3-.2l-.5-.04a5 5 0 0 0-.5-.59l-.2.1l-.03.5l-.3-.37l-.09-.4l-.35-.27h-.14l.35.4l-.14.36l-.3.1l.2-.38l-.3-.16l-.3-.3l-.52.1l-.1.2l-.3.2l-.16.4l-.43.2l-.2-.2h-.2v-.7l.45-.25h.35l-.1-.3l-.25-.25l.5-.1l.23-.3l.21-.35h.4l-.12-.28l.24-.15v.3l.53.13l.5-.4l.05-.24l.46-.32l-.5.1v-.4l.2-.37h-.2l-.37.36l-.1.2l.1.3l-.18.45l-.3-.2l-.22-.24l-.4.28l-.13-.63l.67-.44v-.24l.4-.28l.68-.15l.45.16l.8.16l-.2.2h-.4l.43.5l.35-.4l.1-.2a12 12 0 0 1 2.1 2.54a9 9 0 0 1 1.1 3.2m-8.6-5.5l-.04.2l.25.18l.4-.28l-.2-.24l-.3.2l-.1-.1m.4-1.6l-.94-.35l-1.04.1l-1.3.36l-.23.24l.8.55v.32l-.32.32l.4.83l.3-.16l.35-.55a12 12 0 0 0 1.53-.59l.42-1.07m.95 3.3l-.14-.34l-.25.1l.1.4zm.13-.07l-.1.5l.4-.1l.3-.28l-.25-.2a6 6 0 0 0-.28-.67h-.2v.24l.13.16v.36M9 22.95l-.3-.55l-.5-.12l-.3-.75l-.69.08l-.6-.43l-.6.55v.1a2 2 0 0 1-.6-.2l-.15-.4v-.42l-.4.04l.1-.83H4.7l-.24.32l-.25.12l-.34-.2l-.04-.44l.07-.47l.53-.4h.4l.08-.24l.52.1l.38.5l.07-.8l.67-.54l.24-.6l.5-.2l.27-.4l.6-.1l.34-.47h-.94l.6-.28h.4l.6-.2l.1-.2l-.2-.2l-.3-.1l.1-.26l-.2-.36l-.4.16l.06-.3l-.5-.3l-.4.7l.07.23l-.4.16l-.2.5l-.13-.46l-.66-.3l-.1-.3l.87-.54l.39-.36l.03-.43l-.2-.1l-.3-.1l-.16.47s-.3.06-.4.1a10 10 0 0 0-3.3 6.36a5 5 0 0 0 .3.57l.75.43l.7.2l.35.4l.5.36l.27-.05l.2.1v.1l-.3.7l-.2.3l.1.2l-.2.6l.63 1.12l.6.56l.3.4v.8l.2.5l-.2.9s-.05 0 0 .1A4 4 0 0 0 8.1 29l.1-.1l-.04-.2l.3-.3l.1-.25l.43-.16l.35-.9l-.1-.2l.24-.37l.53-.11l.28-.63l-.07-.8l.4-.6l.08-.58l-1.7-.87M8.2 14l.37.23h.28v-.28l-.35-.16l-.28.2m-.9-.31l-.18.43h.35l.18-.4l.45-.32l.35.12l.7.47l.35-.3l-.38-.18l-.18-.35l-.66-.08l-.04-.2l-.3.1l-.15.25l-.2-.35l-.04.16l.03.4zm1.25-.97l.18-.17l.35-.08a6 6 0 0 1 .73-.28l-.14-.24l-.45.07l-.2.2l-.36.06l-.3.15l-.2.1l-.06.1zm.62 3.71l.18-.28l-.31-.24l.1.55");
}

.dx7x9v5qs {
  fill: var(--svg-color--00608b, #00608b);
  d: path("m20.4 29.8l.06.07c-.12-.17-9.44-7.28-9.6-7.44a.4.4 0 0 1-.2-.4c-.02-.16-.34-16.87-.34-17.03c-.06-.18.06-.51.28-.34s9.6 6.7 9.8 6.8a.7.7 0 0 1 .3.6l.05 17.4c0 .34-.18.47-.34.36Z");
}

.fvtuo9b4q {
  d: path("M9.4 30.4a3 3 0 0 1-2.36-.87c-.9-1-.96-2.6-.16-4.6a17 17 0 0 1 4.2-5.8c4.2-3.9 8.85-5.4 10.7-3.4c.93.97.99 2.59.19 4.59a17 17 0 0 1-4.23 5.84a17 17 0 0 1-6.11 3.83a7 7 0 0 1-2.24.4zm10.1-15.1c-2.2 0-5.3 1.5-8.1 4.1a17 17 0 0 0-4.1 5.7c-.74 1.85-.72 3.32.06 4.15s2.25.96 4.12.35a17 17 0 0 0 5.96-3.74a17 17 0 0 0 4.12-5.68c.7-1.8.7-3.3-.1-4.1a2.7 2.7 0 0 0-2-.8z");
}

.h2wxpcc1j {
  fill: var(--svg-color--00608b, #00608b);
  d: path("M17.9 2.1v-.07c-.31.11-6.68 2-6.94 2.09c-.24.08-.57.37-.4.54s9.6 6.6 9.7 6.7a1.2 1.2 0 0 0 1 .05c.3-.05 7.6-2.4 7.95-2.55c.39-.16.28-.5 0-.66A807 807 0 0 0 18.8 2.04a2 2 0 0 0-.94.05Z");
}

.hoqqfcbhw {
  d: path("M12.1 30a9.23 9.23 0 1 1 9.23-9.23A9.2 9.2 0 0 1 12.1 30m0-18a8.74 8.74 0 1 0 8.74 8.74A8.75 8.75 0 0 0 12.1 12");
  opacity: var(--svg-opacity--0-4, 0.4);
}

.i_x74iz5a {
  fill: var(--svg-color--00608b, #00608b);
  stroke: var(--svg-color--000, #000);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-28px, 1.28px);
  d: path("M11 4.11a.75.75 0 0 0-.61.67v.05l.26 17.18a1 1 0 0 0 .22.44c.17.16 9.42 7.2 9.58 7.3l.06.07c.16.16.28.16.66.1h.11c.84-.22 8.05-3.1 8.05-3.1c.22-.11.28-.22.28-.5l.1-17.23a1.2 1.2 0 0 0-.38-.84c-.05-.05-.05-.1-.11-.1c-.33-.18-10.27-6-10.44-6.06a2 2 0 0 0-.94.06c-.33.1-6.56 1.9-6.84 1.95Zm.2.79a4 4 0 0 1-.5-.3c.2.2 1 .7 2 1.4zc-.2-.1-.35-.24-.35-.24l.3.3Z");
}

.jhsk63bhp {
  fill: var(--svg-color--404040, #404040);
  d: path("M29.1 24.8L22 27.25v.2l7-2.5zm0-.9l-7.05 2.4l-.06.25l7.05-2.5l.1-.2zm0-.9L22 25.45l-.02.2l7.05-2.5l.1-.15zm0-.9L22 24.55l-.02.21l7.05-2.5l.1-.2zm0-.9L22 23.65l-.02.2l7.05-2.5z");
  opacity: var(--svg-opacity--0-13, 0.13);
}

.kdm06vb1s {
  stop-color: var(--svg-color--c4ce00, #c4ce00);
}

.kjsw3bzhe {
  stop-color: var(--svg-color--36486c, #36486c);
}

.komoakj6w {
  fill: var(--svg-color--00608b, #00608b);
  d: path("M29.3 8.64s-8.1 2.8-8.6 2.8c-.6 0-5.05-3.5-6.2-4.1c1.2 1.06 5.4 4 5.6 4.1c.3.25.5.45.5.7l.1.7v-.66c0-.3.2-.4.5-.5s7.1-2.5 8.1-2.8a.35.35 0 0 1 .36.26a1.2 1.2 0 0 0-.5-.94c.2.2.2.44.2.44ZM14.7 7.5a3 3 0 0 1 .5.3zm5.66 22.3c.32.1.37-.2.37-.2a.4.4 0 0 0 .4.34a.7.7 0 0 1-.77-.16ZM10.7 4.74c-.3-.35.26-.63.26-.63c-.7.2-.7.64-.66.9c0-.25.1-.4.4-.3Z");
}

.lwt12oboz {
  cx: 6.3px;
  cy: 15.7px;
  r: 1.01px;
  fill: var(--svg-color--fff, #fff);
}

.mm_me1xuu {
  d: path("m26.9 12.3l-2.7 1v.3l2.7-1z");
}

.n45-qabho {
  stop-color: var(--svg-color--d3e9ff, #d3e9ff);
}

.nsuwll58f {
  cx: 6.3px;
  cy: 15.7px;
  r: 3.3px;
}

.o015sq8bc {
  d: path("M16.5 27a16.4 16.4 0 0 1-7.44-2.2c-4.98-2.7-7.87-6.68-6.57-9.06c.6-1.2 2.15-1.7 4.3-1.6a17 17 0 0 1 6.9 2.2a17 17 0 0 1 5.55 4.55c1.3 1.7 1.6 3.3 1 4.5c-.6 1.1-1.95 1.6-3.7 1.6zM6.2 14.6c-1.67 0-2.85.5-3.34 1.4c-1.16 2.13 1.71 5.94 6.4 8.48s9.4 2.9 10.6.7c.55-1 .2-2.4-1-4a17 17 0 0 0-5.4-4.44a17 17 0 0 0-6.7-2.1h-.6z");
}

.okflpb_jg {
  d: path("M7.2 28.6a3 3 0 0 1-2.25-.85c-.9-.95-.94-2.54-.16-4.5a17 17 0 0 1 4.14-5.7c4.04-3.78 8.63-5.23 10.4-3.29c1.8 1.9.1 6.4-4 10.2a17 17 0 0 1-5.95 3.75a7 7 0 0 1-2.2.4zm9.9-14.8c-2.1 0-5.15 1.5-7.9 4.04a16 16 0 0 0-4 5.55c-.7 1.8-.7 3.2.1 4s2.16.96 4 .37a16 16 0 0 0 5.8-3.65c3.8-3.56 5.57-7.85 3.96-9.58a2.6 2.6 0 0 0-1.97-.72z");
}

.oq21s18-k {
  cx: 12.13px;
  cy: 20.8px;
  r: 9.47px;
}

.orcxgko1i {
  d: path("m26.9 12.3l-2.7 1l-.1-.2l3-1v.6l-.2-.1z");
  opacity: var(--svg-opacity--0-22, 0.22);
}

.p8gv-mbgw {
  cx: 12.02px;
  cy: 15.5px;
  r: 3.54px;
}

.py27qbcxd {
  fill: var(--svg-color--fff, #fff);
  d: path("m29 24.9l-7.02 2.44l-.06.21l7-2.5l.1-.16zm0-.8l-7 2.44l-.1.2l7.05-2.5l.05-.1zm0-.9l-7 2.4l-.1.26l7.04-2.5l.06-.2zm0-.9l-7.02 2.44l-.1.2l7.1-2.5zm0-.9l-7.02 2.44l-.06.21l7-2.5z");
  opacity: var(--svg-opacity--0-13, 0.13);
}

.qtke82b0n {
  cx: 5.76px;
  cy: 22.2px;
  r: 1.01px;
  fill: var(--svg-color--fff, #fff);
}

.sq3h_u7wp {
  d: path("M13.2 24.9q-1 0-2.1-.1c-5.65-.56-9.86-3.11-9.6-5.81s4.9-4.38 10.5-3.82s9.84 3.1 9.57 5.8c-.2 2.35-3.8 3.9-8.4 3.9zM1.9 19c-.2 2.5 3.9 4.85 9.2 5.4s9.8-1.05 10.09-3.46s-3.88-4.8-9.2-5.33s-9.8 1.02-10 3.43z");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.tla493b8b {
  cx: 5.8px;
  cy: 22.3px;
  r: 3.3px;
}

.tw0jlccmx {
  cx: 12px;
  cy: 15.56px;
  r: 1.1px;
  fill: var(--svg-color--fff, #fff);
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.w3h8jkb7h {
  fill: var(--svg-color--39396c, #39396c);
  d: path("M12.1 30.5a9.71 9.71 0 1 1 9.71-9.71a9.7 9.7 0 0 1-9.71 9.71m0-18.9a9.22 9.22 0 1 0 9.22 9.22a9.23 9.23 0 0 0-9.22-9.22");
}

.w4qhcdcmg {
  fill: var(--svg-color--fff, #fff);
  d: path("M15.9 27.5a1.3 1.3 0 1 0 2.12-1.55a1.3 1.3 0 1 0-2.12 1.55");
}

.w93_x0byt {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.17;
}

.x8uiigbdv {
  cx: 17px;
  cy: 26.7px;
  r: 4.26px;
}

.ysbj1jbfw {
  stop-color: var(--svg-color--4074ae, #4074ae);
}

.zhfakqbtq {
  stop-color: var(--svg-color--e7ebef, #e7ebef);
}

.znelzs0ua {
  fill: var(--svg-color--00608b, #00608b);
  d: path("M29.5 26.32c0 .27-.06.38-.28.5c0 0-7.2 2.88-8.04 3.1a.35.35 0 0 1-.5-.33l-.1-17.5q.01-.29.4-.5c.3-.2 8.1-2.8 8.3-2.8c.21-.1.38.07.38.35Z");
}
</style><g transform="translate(0 .646)scale(.9768)"><defs><linearGradient id="SVGy4yxnelk" x1="26.9" x2="24.3" y1="12.8" y2="12.8" gradientUnits="userSpaceOnUse"><stop offset="0" class="zhfakqbtq"/><stop offset="1" class="kdm06vb1s"/></linearGradient><linearGradient id="SVGP9ECmdCP" x1="-69.9" x2="-68.4" y1="5" y2="8.6" gradientTransform="matrix(.939 -.879 -.683 -.73 84.9 -29.9)" href="#SVGnxt3lbEC"/><linearGradient id="SVGeh0lzcIV" x1="-26.7" x2="-25.3" y1="33.6" y2="38" gradientTransform="matrix(1.13 .613 .477 -.879 21.4 69.8)" href="#SVGnxt3lbEC"/><linearGradient id="SVG1JqYCbhg" x1="-67.4" x2="-67.5" y1="8.4" y2="5.6" gradientTransform="matrix(.918 -.859 -.668 -.713 78 -32.8)" href="#SVGnxt3lbEC"/><linearGradient id="SVGYvRZDcgR" x1="-93" x2="-92.6" y1="95.8" y2="98.6" gradientTransform="matrix(-1.28 -.126 -.098 .995 -97.1 -90.8)" href="#SVGnxt3lbEC"/><radialGradient id="SVGKpZruORP" cx="9" cy="16.9" r="14.7" gradientUnits="userSpaceOnUse"><stop offset=".15" class="n45-qabho"/><stop offset=".75" class="ysbj1jbfw"/><stop offset="1" class="kjsw3bzhe"/></radialGradient><radialGradient id="SVGb2t1necu" cx="7.7" cy="15.2" r="21.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="w93_x0byt"/></radialGradient><radialGradient id="SVG5kSsKell"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></radialGradient><radialGradient id="SVGnxt3lbEC" gradientUnits="userSpaceOnUse" href="#SVG5kSsKell"/></defs><g transform="translate(.93 .07)scale(.966)"><path class="i_x74iz5a"/><path class="h2wxpcc1j"/><path class="znelzs0ua"/><path class="dx7x9v5qs"/><path class="komoakj6w"/><path fill="url(#SVGy4yxnelk)" class="mm_me1xuu"/><path class="orcxgko1i"/><path class="b0_g9vbuz"/><path class="py27qbcxd"/><path class="jhsk63bhp"/><circle fill="url(#SVGKpZruORP)" class="oq21s18-k"/><path class="w3h8jkb7h"/><path class="de_p8f4di"/><path fill="url(#SVGb2t1necu)" class="hoqqfcbhw"/><circle fill="url(#SVG5kSsKell)" class="nsuwll58f"/><circle class="lwt12oboz"/><circle fill="url(#SVG5kSsKell)" class="x8uiigbdv"/><path class="w4qhcdcmg"/><circle fill="url(#SVG5kSsKell)" class="tla493b8b"/><circle class="qtke82b0n"/><circle fill="url(#SVG5kSsKell)" class="p8gv-mbgw"/><circle class="tw0jlccmx"/><path fill="url(#SVGP9ECmdCP)" class="fvtuo9b4q"/><path fill="url(#SVGeh0lzcIV)" class="o015sq8bc"/><path fill="url(#SVG1JqYCbhg)" class="okflpb_jg"/><path fill="url(#SVGYvRZDcgR)" class="sq3h_u7wp"/></g></g>`,
		"fallback": "vscode-icons:file-type-host",
	});
}

export default Component;
