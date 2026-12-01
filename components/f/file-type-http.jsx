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
		"content": `<style>.c2x3pn4ia {
  d: path("M4.86 18.5a4.12 4.12 0 1 0 6.64-4.87a4.12 4.12 0 0 0-6.64 4.87");
}

.c7m8mo1ah {
  d: path("m19.1 20.6l-2.96.03l6.25 9.35l6.36-9.38h-2.98v-9.16H19.1z");
}

.ee4ffgbfz {
  fill: var(--svg-color--fff, #fff);
  d: path("M7.84 8.56a1.27 1.27 0 1 0 2.05-1.5a1.27 1.27 0 0 0-2.05 1.5");
}

.hcqwgyf8x {
  stop-color: var(--svg-color--729fcf, #729fcf);
}

.hhn0f9b5k {
  d: path("M6.25 30h6.67v-9.16h2.98l-6.36-9.38l-6.25 9.35l2.96.03z");
}

.hne3w7zko {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.9 8.45a1.37 1.37 0 1 0 2.21-1.62a1.37 1.37 0 1 0-2.21 1.62");
}

.kjsw3bzhe {
  stop-color: var(--svg-color--36486c, #36486c);
}

.l_6qynb2c {
  stop-color: var(--svg-color--3b61a6, #3b61a6);
}

.l04xpwj2w {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m18.7 7.55l-.09.6l.48-.1l.35-.35l-.3-.3a8 8 0 0 0-.35-.8h-.27v.3l.18.2zm-6.48 9.4l-.35-.69l-.65-.15l-.35-.94l-.88.1l-.74-.54l-.79.7v.1a3 3 0 0 1-.74-.2l-.18-.5v-.55l-.52.05l.13-1.04h-.3l-.31.4l-.3.15l-.44-.25l-.04-.55l.08-.6l.66-.49h.52l.09-.3l.65.15l.48.6l.1-1l.82-.69l.3-.74l.62-.25l.35-.5l.79-.14l.4-.6h-1.19l.75-.34h.52l.74-.25l.1-.3l-.27-.25l-.3-.1l.08-.3l-.22-.44l-.52.2l.08-.4l-.6-.35l-.49.85l.04.3l-.48.2l-.3.64l-.13-.6L8.59 7l-.13-.44l1.1-.65l.48-.44l.04-.55l-.26-.15l-.35-.05l-.22.55l-.46.1a12.5 12.5 0 0 0-4.19 8a7 7 0 0 0 .4.71l.93.55l.91.24l.4.5l.61.45l.35-.05l.26.12v.08l-.35.94l-.26.4l.09.2l-.22.74l.79 1.44l.78.69l.35.5l-.04 1.02l.26.6l-.26 1.14s-.02-.01.01.1a5 5 0 0 0 1.5.81l.15-.12l-.09-.25l.35-.34l.14-.35l.56-.2l.44-1.09l-.13-.3l.3-.45l.66-.14l.35-.8l-.09-.99l.53-.74l.09-.74zm-.96-11.23l.44.3h.35v-.34l-.44-.2z");
}

.mojpy_v-q {
  fill: var(--svg-color--39396c, #39396c);
  d: path("M16.1 26.4a12.2 12.2 0 1 1 12.2-12.2a12.2 12.2 0 0 1-12.2 12.2m0-23.8a11.6 11.6 0 1 0 11.6 11.6A11.6 11.6 0 0 0 16.1 2.6");
}

.n2nvhhbjo {
  d: path("M18 24.8a5.34 5.34 0 1 0 8.61-6.31A5.34 5.34 0 0 0 18 24.8");
}

.n45-qabho {
  stop-color: var(--svg-color--d3e9ff, #d3e9ff);
}

.nc8ds3bdo {
  d: path("M28 14.2A11.9 11.9 0 1 1 16.1 2.3A11.9 11.9 0 0 1 28 14.2");
}

.ntr4mdnfq {
  fill: var(--svg-color--183868, #183868);
  d: path("M12.92 30.05H6.25l-.04-.03l-.01-3.15v-5.98l-2.9-.03l-.05-.05v-.08l6.26-9.35l.04-.02l.04.02l6.36 9.37a.1.1 0 0 1 0 .09l-.04.05h-2.93v9.08q0 .07-.06.08m-6.61-.16h6.56V20.8q0-.07.05-.08h2.85l-6.22-9.18l-6.13 9.15l2.83.03q.05.01.06.08Z");
}

.owp0fob1u {
  d: path("M12.7 26.2a3.8 3.8 0 0 1-2.91-1.09c-1.13-1.21-1.2-3.26-.2-5.76a21.5 21.5 0 0 1 5.31-7.33C20.09 7.17 26 5.31 28.3 7.79c1.13 1.21 1.2 3.26.2 5.76a22 22 0 0 1-5.31 7.33a22 22 0 0 1-7.66 4.81a9 9 0 0 1-2.82.5zm12.7-19c-2.7 0-6.6 1.91-10.1 5.18a21 21 0 0 0-5.17 7.14c-.92 2.3-.89 4.14.1 5.19s2.81 1.2 5.16.44a21 21 0 0 0 7.46-4.7a21 21 0 0 0 5.18-7.12c.92-2.3.9-4.14-.1-5.2a3.3 3.3 0 0 0-2.52-.93z");
}

.pyjrivogy {
  d: path("M16.1 25.8a11.6 11.6 0 1 1 11.6-11.6a11.6 11.6 0 0 1-11.6 11.6m0-22.5a11 11 0 1 0 11 11a11 11 0 0 0-11-11");
  opacity: var(--svg-opacity--0-4, 0.4);
}

.qeidsumcb {
  d: path("M17.5 19.4q-1.3 0-2.66-.13c-7.07-.7-12.3-3.9-12-7.28c.33-3.38 6.13-5.5 13.2-4.8s12.3 3.9 12 7.29c-.29 2.95-4.73 4.93-10.5 4.93zM3.4 12.04c-.3 3.03 4.87 6.03 11.5 6.69s12.3-1.28 12.6-4.31S22.63 8.39 16 7.74S3.7 9.02 3.4 12.05z");
}

.qmokzqldd {
  d: path("M12.4 10.3a4.44 4.44 0 1 0 7.16-5.25a4.44 4.44 0 1 0-7.16 5.25");
}

.rwwqeob0q {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m10.13 5.32l-.22.54h.43l.22-.5l.57-.4l.44.15l.88.6l.43-.4l-.48-.2l-.22-.45l-.83-.1l-.04-.25l-.4.1l-.17.35l-.22-.45l-.09.2l.05.5zm1.57-1.23l.22-.2l.44-.1a7 7 0 0 1 .91-.35l-.17-.3l-.56.09l-.27.26l-.44.07l-.4.18l-.18.1l-.12.15zm.74 4.7l.27-.4l-.4-.3z");
}

.s8f-h2b2f {
  d: path("M5.54 10.2a4.12 4.12 0 1 0 6.64-4.87a4.12 4.12 0 0 0-6.64 4.86z");
}

.slak8vwor {
  d: path("M21.7 22.1a20.6 20.6 0 0 1-9.34-2.76c-6.24-3.38-9.87-8.38-8.25-11.4c.79-1.46 2.7-2.18 5.4-2.01a21.5 21.5 0 0 1 8.63 2.72a21.5 21.5 0 0 1 6.99 5.75c1.6 2.17 2.05 4.16 1.26 5.62c-.75 1.38-2.45 2.05-4.69 2.05zM8.8 6.5c-2.1 0-3.57.61-4.19 1.75c-1.45 2.68 2.15 7.45 8.03 10.6s11.8 3.6 13.3.92c.69-1.26.25-3.05-1.22-5.04a21 21 0 0 0-6.81-5.59a21 21 0 0 0-8.4-2.65l-.7-.02z");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.t7u6vcb7t {
  fill: var(--svg-color--183868, #183868);
  d: path("M25.78 11.43v9.08h2.93l.05.05a.1.1 0 0 1-.02.09l-6.35 9.37l-.04.02l-.04-.02l-6.26-9.35v-.08l.04-.05l2.9-.03v-5.98c0-.02 0-3.14.02-3.15l.04-.03h6.67q.06.01.06.08m-6.67 9.16q0 .07-.06.08l-2.83.03l6.13 9.15l6.22-9.18h-2.85q-.05 0-.05-.08v-9.08H19.1Z");
}

.t8t94jb8u {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.9 22.6a1.64 1.64 0 1 0 2.65-1.95a1.64 1.64 0 0 0-2.65 1.95");
}

.us0hqcz2d {
  d: path("M10 24.1a3.8 3.8 0 0 1-2.85-1.06c-1.11-1.19-1.18-3.19-.2-5.64a21 21 0 0 1 5.19-7.16c5.07-4.75 10.8-6.56 13.1-4.13c2.28 2.43.08 8.05-4.99 12.8a21 21 0 0 1-7.49 4.7a9 9 0 0 1-2.76.5zM22.4 5.6c-2.63 0-6.44 1.86-9.86 5.06a20.5 20.5 0 0 0-5.05 6.96c-.9 2.24-.87 4.03.09 5.06s2.74 1.17 5.04.42a20.5 20.5 0 0 0 7.28-4.58c4.77-4.46 6.99-9.85 4.96-12a3.3 3.3 0 0 0-2.47-.9z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.vjv_bsbaf {
  fill: var(--svg-color--fff, #fff);
  d: path("M7.15 16.8a1.27 1.27 0 1 0 2.05-1.5a1.27 1.27 0 0 0-2.05 1.5");
}

.w93_x0byt {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.17;
}

.w9jd03v0c {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m27.7 12.42l-.33.37a7 7 0 0 0-.66-.64l-.5.07l-.46-.51v.64l.4.3l.26.3l.35-.4l.26.5v.5l-.4.44l-.72.5l-.54.54l-.35-.4l.17-.44l-.35-.4l-.59-1.26l-.5-.57l-.14.14l.2.72l.37.42a17 17 0 0 0 .7 1.78a10 10 0 0 0 1.27-.1v.35l-.53 1.29l-.48.54l-.4.84v1.39l.14.55l-.22.24l-.48.3l-.5.42l.42.47l-.57.5l.1.32l-.85.97h-.57l-.48.3h-.3V23l-.14-.8l-.52-1.48q0-.54.04-1.09l.22-.5l-.3-.59l.02-.81l-.42-.47l.2-.68l-.33-.39h-.59l-.2-.22l-.6.37l-.23-.27l-.55.47l-1.1-1.27l-.45-1.04l.4-.6l-.22-.24l.48-1.14q.6-.73 1.23-1.43l.74-.2l.83-.1l.57.14l.8.82l.3-.32l.38-.05l.75.25h.57l.4-.35l.17-.25l-.4-.24l-.65-.05a7 7 0 0 0-.57-.75l-.22.1l-.09.65l-.39-.45l-.09-.5l-.43-.34h-.18l.44.5l-.18.44l-.35.1l.22-.45l-.4-.2l-.34-.4l-.66.15l-.08.2l-.4.25l-.22.54l-.54.28l-.24-.28h-.27v-.88l.57-.3h.44l-.1-.35l-.34-.34l.59-.13l.33-.37l.26-.44h.48l-.13-.35l.3-.2v.4l.66.15l.66-.55l.04-.24l.57-.4a4 4 0 0 0-.61.1v-.45l.22-.5h-.22l-.48.45l-.13.25l.13.34l-.22.6l-.35-.2l-.3-.35l-.49.35l-.17-.8l.83-.54v-.3l.52-.35l.83-.2l.57.2l1.05.2l-.26.3h-.57l.57.6l.44-.5l.13-.21a16 16 0 0 1 2.63 3.14a12 12 0 0 1 1.41 3.98m-10.83-6.9l-.04.3l.3.2l.53-.35l-.26-.3l-.35.2zm.48-2.03l-1.13-.45l-1.32.15l-1.62.45l-.3.3l1 .69v.4l-.39.4l.53 1.04l.34-.2l.44-.7a15 15 0 0 0 1.93-.74zm1.18 4.15l-.17-.45l-.3.1l.08.54z");
}

.ysbj1jbfw {
  stop-color: var(--svg-color--4074ae, #4074ae);
}

.zk7vufb2w {
  stop-color: var(--svg-color--509e2f, #509e2f);
}
</style><g transform="translate(0 .15)scale(.98886)"><defs><radialGradient id="SVGDCNCxbwU" cx="12.3" cy="24.6" r="18.4" gradientTransform="matrix(1 0 0 -1 0 34)" gradientUnits="userSpaceOnUse"><stop offset="0" class="n45-qabho"/><stop offset=".15" class="n45-qabho"/><stop offset=".75" class="ysbj1jbfw"/><stop offset="1" class="kjsw3bzhe"/></radialGradient><radialGradient id="SVGMBvc1bkQ" cx="10.7" cy="26.7" r="26.7" gradientTransform="matrix(1 0 0 -1 0 34)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="w93_x0byt"/></radialGradient><radialGradient id="SVGrIrgierb" cx="-45" cy="9.28" r="4.12" gradientTransform="rotate(144 -17.8 17.38)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></radialGradient><radialGradient id="SVGpMT0ad7n" cx="-41.5" cy="32.2" r="4.12" gradientTransform="rotate(144 -12.37 44.13)scale(1.3)" href="#SVGrIrgierb"/><radialGradient id="SVG0keVCd0m" cx="-48.5" cy="13.2" r="4.12" gradientTransform="rotate(144 -20.55 23.95)" href="#SVGrIrgierb"/><radialGradient id="SVGzKBYiWJP" cx="-40.9" cy="16" r="4.12" gradientTransform="matrix(-.87 .639 -.638 -.87 -9.35 47.7)" href="#SVGrIrgierb"/><radialGradient id="SVGj37acbwU" cx="-20.7" cy="57.6" r="2.84" gradientTransform="matrix(0 -.843 -.721 0 26.6 -21.7)" gradientUnits="userSpaceOnUse"><stop offset="0" class="hcqwgyf8x"/><stop offset="1" class="l_6qynb2c"/></radialGradient><radialGradient id="SVGOjwe1VgT" cx="-20.7" cy="39.9" r="2.84" gradientTransform="matrix(0 .843 -.721 0 26.6 63.1)" gradientUnits="userSpaceOnUse"><stop offset="0" class="hcqwgyf8x"/><stop offset="1" class="zk7vufb2w"/></radialGradient><linearGradient id="SVGv3LHGPTU" x1="-66.5" x2="-64.6" y1="2.22" y2="6.75" gradientTransform="matrix(.939 -.879 -.683 -.73 84.8 -33.6)" href="#SVGrIrgierb"/><linearGradient id="SVG7s20C9Xn" x1="-26.8" x2="-25" y1="39.2" y2="44.7" gradientTransform="matrix(1.13 .613 .477 -.879 21.6 69.1)" href="#SVGrIrgierb"/><linearGradient id="SVGwsgjKbNn" x1="-63.4" x2="-63.6" y1="8.18" y2="4.69" gradientTransform="matrix(.918 -.859 -.668 -.713 77.9 -36.5)" href="#SVGrIrgierb"/><linearGradient id="SVGrCMBEF0g" x1="-99.3" x2="-98.8" y1="89.5" y2="93" gradientTransform="matrix(-1.28 -.126 -.098 .995 -102 -93)" href="#SVGrIrgierb"/></defs><path fill="url(#SVGDCNCxbwU)" class="nc8ds3bdo"/><path class="mojpy_v-q"/><path class="w9jd03v0c"/><path class="l04xpwj2w"/><path class="rwwqeob0q"/><path fill="url(#SVGMBvc1bkQ)" class="pyjrivogy"/><path fill="url(#SVGrIrgierb)" class="s8f-h2b2f"/><path class="ee4ffgbfz"/><path fill="url(#SVGpMT0ad7n)" class="n2nvhhbjo"/><path class="t8t94jb8u"/><path fill="url(#SVG0keVCd0m)" class="c2x3pn4ia"/><path class="vjv_bsbaf"/><path fill="url(#SVGzKBYiWJP)" class="qmokzqldd"/><path class="hne3w7zko"/><path fill="url(#SVGv3LHGPTU)" class="owp0fob1u"/><path fill="url(#SVG7s20C9Xn)" class="slak8vwor"/><path fill="url(#SVGwsgjKbNn)" class="us0hqcz2d"/><path fill="url(#SVGrCMBEF0g)" class="qeidsumcb"/><path fill="url(#SVGj37acbwU)" class="hhn0f9b5k"/><path class="ntr4mdnfq"/><path fill="url(#SVGOjwe1VgT)" class="c7m8mo1ah"/><path class="t7u6vcb7t"/></g>`,
		"fallback": "vscode-icons:file-type-http",
	});
}

export default Component;
