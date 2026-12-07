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
		"content": `<style>.aglglrzgy {
  cx: 22.2px;
  cy: 21.6px;
  r: 1.6px;
  fill: var(--svg-color--fff, #fff);
}

.ee4ffgbfz {
  fill: var(--svg-color--fff, #fff);
  d: path("M7.84 8.56a1.27 1.27 0 1 0 2.05-1.5a1.27 1.27 0 0 0-2.05 1.5");
}

.ev31krbjh {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m27.7 12.4l-.3.4a7 7 0 0 0-.7-.65l-.5.1l-.45-.54v.6l.4.3l.26.3l.35-.4q.1.3.26.5v.5l-.4.5l-.7.5l-.6.5l-.3-.4l.2-.4l-.4-.4l-.6-1.3l-.5-.55l-.1.1l.2.76l.35.4a17 17 0 0 0 .7 1.8a10 10 0 0 0 1.3-.1v.35l-.56 1.3l-.5.5l-.4.9v1.4l.2.5l-.26.25l-.5.3l-.5.4l.4.5l-.5.5l.1.3l-.9 1h-.55l-.5.3h-.3V23l-.1-.8q-.32-.75-.54-1.5q-.01-.5.04-1.1l.2-.5l-.3-.56v-.8l-.4-.5l.2-.7l-.3-.35h-.6l-.2-.2l-.6.35l-.23-.27l-.55.47l-1.1-1.27l-.45-1.04l.4-.6l-.22-.24l.5-1.14q.57-.73 1.2-1.43l.74-.2l.8-.1l.6.15l.8.8l.3-.3l.4-.06l.74.25h.6l.4-.35l.14-.24l-.4-.25l-.65-.05a7 7 0 0 0-.56-.74l-.22.1l-.1.64l-.4-.44l-.1-.5l-.4-.35h-.2l.45.5l-.17.44l-.35.1l.22-.44l-.4-.2l-.35-.4l-.66.14l-.1.2l-.38.25l-.22.54l-.55.27l-.24-.27h-.26v-.9l.6-.3h.4l-.1-.33l-.3-.35l.56-.12l.33-.37l.26-.45h.48l-.13-.34l.3-.2v.4l.66.15l.66-.54l.04-.25l.57-.4a4 4 0 0 0-.6.1v-.44l.2-.5h-.2l-.5.44l-.12.25l.13.35l-.22.6l-.35-.2l-.3-.36l-.5.35l-.17-.8l.83-.54v-.3l.53-.35l.8-.2l.6.2l1.05.2l-.3.3h-.5l.5.6l.5-.5l.1-.2a16 16 0 0 1 2.6 3.1a12 12 0 0 1 1.45 4M16.9 5.5l-.1.3l.32.22l.53-.35l-.26-.3l-.35.2l-.2-.05m.5-2.03l-1.1-.45l-1.35.15l-1.6.45l-.32.3l1 .7v.4l-.4.4l.54 1.03l.34-.2l.44-.7a15 15 0 0 0 1.92-.74l.5-1.3m1.2 4.1l-.16-.43l-.3.1l.1.54l.4-.2m.15-.09l-.1.6l.5-.1l.34-.35l-.3-.3a8 8 0 0 0-.35-.8h-.26v.3l.17.2zm-6.5 9.4l-.3-.7l-.7-.1l-.3-1l-.9.1l-.75-.5l-.8.7v.1a3 3 0 0 1-.7-.2l-.2-.5v-.57l-.53.05l.13-1.04h-.3l-.3.4l-.3.15l-.45-.25l-.04-.55l.1-.6l.64-.5h.52l.09-.29l.65.15l.48.6l.1-1l.82-.69l.3-.74l.62-.25l.35-.5l.8-.14l.38-.6h-1.2l.8-.34h.5l.73-.25l.1-.3l-.3-.24l-.3-.1l.11-.3l-.2-.45l-.54.2l.1-.4l-.63-.35l-.5.85l.06.3l-.5.2l-.3.65l-.1-.6L8.6 7l-.1-.45l1.06-.64l.48-.44l.04-.55l-.3-.15l-.3-.05l-.23.55l-.46.1A12.5 12.5 0 0 0 4.6 13.4a7 7 0 0 0 .4.68l.9.55l.94.24l.4.5l.6.45l.4-.05l.2.1v.1l-.3.9l-.3.4l.1.2l-.2.8l.8 1.4l.75.7l.35.5l-.04 1.03l.3.6l-.3 1.1v.14a5 5 0 0 0 1.5.8l.2-.1l-.1-.26l.3-.34l.16-.35l.6-.2l.4-1.1l-.1-.3l.28-.44l.65-.14l.35-.8l-.1-1l.5-.7l.13-.77c-.7-.36-1.4-.7-2.15-1.1m-.96-11.23l.44.3h.35v-.34l-.44-.2zm-1.13-.41l-.22.56h.44l.21-.5l.6-.4l.4.15l.89.6l.44-.4l-.5-.2l-.2-.45l-.83-.1l-.05-.24l-.4.1l-.17.34l-.22-.44l-.08.2l.04.5l-.36.3M11.7 4.1l.22-.22l.4-.1a7 7 0 0 1 .95-.35l-.2-.3l-.53.1l-.27.25l-.44.06l-.4.18l-.2.1l-.1.15l.6.1m.71 4.72l.27-.4l-.4-.3z");
}

.g8qw2ubna {
  cx: 16.1px;
  cy: 14.2px;
  r: 11.9px;
}

.h9l3ruvdg {
  d: path("M12.7 26.2a3.8 3.8 0 0 1-2.9-1.1c-1.1-1.2-1.2-3.25-.2-5.75a21.5 21.5 0 0 1 5.3-7.3C20.1 7.2 26 5.3 28.3 7.8c1.1 1.2 1.2 3.25.2 5.75a22 22 0 0 1-5.3 7.33a22 22 0 0 1-7.67 4.81a9 9 0 0 1-2.8.5zm12.7-19c-2.7 0-6.6 1.9-10.1 5.2a21 21 0 0 0-5.2 7.1c-.89 2.32-.86 4.16.12 5.21s2.82 1.2 5.17.44a21 21 0 0 0 7.46-4.7a21 21 0 0 0 5.2-7.12c.9-2.3.9-4.1-.1-5.2a3.3 3.3 0 0 0-2.54-.9z");
}

.hcqwgyf8x {
  stop-color: var(--svg-color--729fcf, #729fcf);
}

.kjsw3bzhe {
  stop-color: var(--svg-color--36486c, #36486c);
}

.kpqedab_j {
  cx: 16px;
  cy: 7.64px;
  r: 1.4px;
  fill: var(--svg-color--fff, #fff);
}

.l_6qynb2c {
  stop-color: var(--svg-color--3b61a6, #3b61a6);
}

.mojpy_v-q {
  fill: var(--svg-color--39396c, #39396c);
  d: path("M16.1 26.4a12.2 12.2 0 1 1 12.2-12.2a12.2 12.2 0 0 1-12.2 12.2m0-23.8a11.6 11.6 0 1 0 11.6 11.6A11.6 11.6 0 0 0 16.1 2.6");
}

.mxovm0frw {
  cx: 8.2px;
  cy: 16px;
  r: 1.3px;
  fill: var(--svg-color--fff, #fff);
}

.n45-qabho {
  stop-color: var(--svg-color--d3e9ff, #d3e9ff);
}

.n6b47ibgy {
  d: path("M10 24.1A3.8 3.8 0 0 1 7.15 23c-1.1-1.15-1.2-3.15-.2-5.6a21 21 0 0 1 5.2-7.16c5.06-4.75 10.8-6.56 13.1-4.13c2.3 2.4.1 8.05-5 12.8a21 21 0 0 1-7.5 4.7a9 9 0 0 1-2.75.5zM22.4 5.6c-2.63 0-6.44 1.86-9.86 5.06a20.5 20.5 0 0 0-5.05 7c-.9 2.2-.9 4 .1 5s2.7 1.2 5 .44a20.5 20.5 0 0 0 7.3-4.6c4.8-4.44 7-9.83 4.97-11.98a3.3 3.3 0 0 0-2.5-.9z");
}

.o7prizc_o {
  d: path("M21.7 22.1a20.6 20.6 0 0 1-9.34-2.76c-6.24-3.38-9.87-8.38-8.25-11.4c.8-1.5 2.7-2.2 5.4-2a21.5 21.5 0 0 1 8.6 2.7a21.5 21.5 0 0 1 7 5.8c1.6 2.1 2.1 4.1 1.3 5.6c-.8 1.4-2.5 2-4.7 2zM8.8 6.5c-2.1 0-3.57.6-4.2 1.75c-1.44 2.68 2.16 7.45 8.04 10.6s11.8 3.6 13.3.9c.7-1.2.25-3-1.2-5a21 21 0 0 0-6.8-5.6a21 21 0 0 0-8.4-2.66h-.7z");
}

.pg5uocoyb {
  cx: 22.6px;
  cy: 21.5px;
  r: 5.36px;
}

.pyjrivogy {
  d: path("M16.1 25.8a11.6 11.6 0 1 1 11.6-11.6a11.6 11.6 0 0 1-11.6 11.6m0-22.5a11 11 0 1 0 11 11a11 11 0 0 0-11-11");
  opacity: var(--svg-opacity--0-4, 0.4);
}

.qsn14cnuw {
  cx: 9px;
  cy: 7.9px;
  r: 4.1px;
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.svms5gbdx {
  d: path("M17.5 19.4q-1.3 0-2.66-.13c-7.1-.7-12.3-3.9-12-7.3c.33-3.36 6.13-5.47 13.2-4.77s12.3 3.89 12 7.28c-.3 2.95-4.7 4.9-10.5 4.9zM3.4 12c-.3 3.1 4.9 6.1 11.5 6.7s12.3-1.25 12.6-4.28S22.63 8.4 16 7.74S3.7 9.02 3.4 12.05z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.w93_x0byt {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.17;
}

.yq8edlb2h {
  cx: 16px;
  cy: 7.6px;
  r: 4.4px;
}

.ysbj1jbfw {
  stop-color: var(--svg-color--4074ae, #4074ae);
}

.zd4jvbb_r {
  cx: 8.4px;
  cy: 16.2px;
  r: 4.1px;
}

.zg0c_bb0h {
  fill: var(--svg-color--183868, #183868);
  d: path("M12.92 30.05H6.25l-.04-.02l-.01-3.16V20.9l-2.9-.03l-.05-.05a.1.1 0 0 1 0-.1l6.26-9.34h.08l6.36 9.38a.1.1 0 0 1 0 .1l-.04.03h-2.93v9.1s0 .06-.06.06m-6.61-.16h6.56v-9.1q0-.04.05-.06h2.85l-6.22-9.18l-6.13 9.15l2.83.03s.05 0 .05.1Z");
}

.zk7vufb2w {
  stop-color: var(--svg-color--509e2f, #509e2f);
}

.zpprct_vw {
  d: path("M6.25 30h6.67v-9.2h3l-6.38-9.34l-6.25 9.35l2.96.03z");
}
</style><g transform="translate(.093 .062)scale(.9942)"><defs><radialGradient id="SVGj0E0md6c" cx="12.3" cy="9.4" r="18.4" gradientUnits="userSpaceOnUse"><stop offset=".15" class="n45-qabho"/><stop offset=".75" class="ysbj1jbfw"/><stop offset="1" class="kjsw3bzhe"/></radialGradient><radialGradient id="SVGVAnBKdcM" cx="10.7" cy="7.3" r="26.7" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="w93_x0byt"/></radialGradient><radialGradient id="SVG5kSsKell"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></radialGradient><radialGradient id="SVGnxt3lbEC" gradientUnits="userSpaceOnUse" href="#SVG5kSsKell"/><radialGradient id="SVGmlYwJ2Or" cx="-20.7" cy="57.6" r="2.8" gradientTransform="matrix(0 -.843 -.721 0 26.6 -21.7)" gradientUnits="userSpaceOnUse"><stop offset="0" class="hcqwgyf8x"/><stop offset="1" class="l_6qynb2c"/></radialGradient><radialGradient id="SVGzJCGxdEV" cx="-20.7" cy="39.9" r="2.8" gradientTransform="matrix(0 -.843 -.721 0 13.8 -21.7)" gradientUnits="userSpaceOnUse"><stop offset="0" class="hcqwgyf8x"/><stop offset="1" class="zk7vufb2w"/></radialGradient><linearGradient id="SVGAqmWVblp" x1="-66.5" x2="-64.6" y1="2.2" y2="6.8" gradientTransform="matrix(.939 -.879 -.683 -.73 84.8 -33.6)" href="#SVGnxt3lbEC"/><linearGradient id="SVGaiZglHfp" x1="-26.8" x2="-25" y1="39.2" y2="44.7" gradientTransform="matrix(1.13 .613 .477 -.879 21.6 69.1)" href="#SVGnxt3lbEC"/><linearGradient id="SVGkZ0xQ9BL" x1="-63.4" x2="-63.6" y1="8.2" y2="4.7" gradientTransform="matrix(.918 -.859 -.668 -.713 77.9 -36.5)" href="#SVGnxt3lbEC"/><linearGradient id="SVGt22wje6b" x1="-99.3" x2="-98.8" y1="89.5" y2="93" gradientTransform="matrix(-1.28 -.126 -.098 .995 -102 -93)" href="#SVGnxt3lbEC"/></defs><circle fill="url(#SVGj0E0md6c)" class="g8qw2ubna"/><path class="mojpy_v-q"/><path class="ev31krbjh"/><path fill="url(#SVGVAnBKdcM)" class="pyjrivogy"/><circle fill="url(#SVG5kSsKell)" class="qsn14cnuw"/><path class="ee4ffgbfz"/><circle fill="url(#SVG5kSsKell)" class="pg5uocoyb"/><circle class="aglglrzgy"/><circle fill="url(#SVG5kSsKell)" class="zd4jvbb_r"/><circle class="mxovm0frw"/><circle fill="url(#SVG5kSsKell)" class="yq8edlb2h"/><circle class="kpqedab_j"/><path fill="url(#SVGAqmWVblp)" class="h9l3ruvdg"/><path fill="url(#SVGaiZglHfp)" class="o7prizc_o"/><path fill="url(#SVGkZ0xQ9BL)" class="n6b47ibgy"/><path fill="url(#SVGt22wje6b)" class="svms5gbdx"/><g fill="url(#SVGmlYwJ2Or)"><g id="SVGk8zeNeMf"><path class="zpprct_vw"/><path class="zg0c_bb0h"/></g></g><use fill="url(#SVGzJCGxdEV)" href="#SVGk8zeNeMf" transform="matrix(1 0 0 -1 12.8 41.4)"/></g>`,
		"fallback": "vscode-icons:file-type-http",
	});
}

export default Component;
