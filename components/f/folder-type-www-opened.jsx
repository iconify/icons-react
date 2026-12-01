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
		"content": `<style>.b0lno0tpw {
  d: path("M21.7 24.93q-1.02 0-2.11-.1c-5.64-.56-9.84-3.1-9.58-5.8s4.89-4.38 10.52-3.82s9.84 3.1 9.58 5.8c-.23 2.35-3.77 3.92-8.4 3.92m-11.27-5.86c-.24 2.41 3.88 4.8 9.19 5.33s9.81-1.02 10.05-3.44s-3.88-4.8-9.19-5.32s-9.81 1.01-10.05 3.43");
}

.d0n6kdb9n {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m14.72 12.63l-.17.43h.34l.18-.4l.45-.32l.35.12l.7.47l.35-.32l-.38-.15l-.18-.36l-.66-.08l-.04-.2l-.31.08l-.14.28l-.17-.36l-.07.16l.03.4zm1.25-.98l.18-.16l.35-.08a6 6 0 0 1 .73-.28l-.14-.24l-.45.07l-.21.21l-.35.05l-.31.15l-.15.07l-.1.13zm.59 3.75l.2-.32l-.3-.24z");
}

.e2xe15rzz {
  fill: var(--svg-color--fff, #fff);
  d: path("M12.9 15.2a1.01 1.01 0 0 0 1.63-1.2a1.01 1.01 0 0 0-1.63 1.2");
}

.fvdz0xg0r {
  d: path("M17.86 30.37a3 3 0 0 1-2.32-.86c-.9-.97-.96-2.6-.16-4.6a17 17 0 0 1 4.23-5.83c4.13-3.87 8.82-5.35 10.67-3.37c.9.96.96 2.6.16 4.59a17 17 0 0 1-4.23 5.83a17 17 0 0 1-6.11 3.84a7 7 0 0 1-2.25.4m10.1-15.1c-2.16 0-5.26 1.51-8.05 4.12a17 17 0 0 0-4.12 5.7c-.74 1.82-.71 3.3.07 4.12s2.25.96 4.12.35a17 17 0 0 0 5.95-3.74a17 17 0 0 0 4.12-5.68c.73-1.83.7-3.3-.08-4.13a2.7 2.7 0 0 0-2.01-.75");
}

.ghvvk8bfs {
  d: path("M15.72 28.65a3 3 0 0 1-2.27-.85c-.89-.95-.94-2.54-.16-4.5a17 17 0 0 1 4.13-5.7c4.05-3.78 8.63-5.23 10.44-3.3c1.82 1.94.07 6.42-3.97 10.2a17 17 0 0 1-5.97 3.75a7 7 0 0 1-2.2.4m9.86-14.76c-2.1 0-5.13 1.48-7.85 4.03a16 16 0 0 0-4.03 5.55c-.72 1.79-.69 3.22.07 4.03s2.19.93 4.02.34a16 16 0 0 0 5.8-3.65c3.8-3.56 5.58-7.86 3.96-9.58a2.6 2.6 0 0 0-1.97-.72");
}

.hr7_z2bva {
  fill: var(--svg-color--7b9bdb, #7b9bdb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.huhoz_1jz {
  d: path("M30.09 20.78a9.47 9.47 0 1 1-9.47-9.47a9.47 9.47 0 0 1 9.47 9.47");
}

.jqfdclbsn {
  d: path("M22.06 29.23a4.25 4.25 0 0 0 6.91-4.96l-.05-.08a4.25 4.25 0 1 0-6.87 5.04Z");
}

.khy1q6ngm {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m28.72 18.29l-.26.3a6 6 0 0 0-.52-.51l-.4.06l-.37-.42v.5l.31.25l.21.24l.28-.32l.21.4v.4l-.31.35l-.58.4l-.43.43l-.28-.32l.14-.35l-.28-.32l-.47-1l-.4-.46l-.11.11l.16.57l.3.34a14 14 0 0 0 .55 1.42a8 8 0 0 0 1.01-.08v.28l-.41 1.02l-.39.44l-.31.67v1.1l.1.44l-.17.2l-.38.24l-.4.33l.33.38l-.46.4l.09.25l-.68.77h-.46l-.38.24h-.24v-.32l-.1-.63l-.42-1.18q0-.44.03-.87l.18-.4l-.25-.47l.02-.65l-.33-.37l.16-.55l-.26-.3h-.48l-.16-.18l-.47.3l-.19-.22l-.44.38l-.88-1.01l-.35-.83l.32-.48l-.18-.2l.38-.9q.48-.59.98-1.15l.6-.16l.65-.08l.46.12l.64.65l.23-.26l.31-.03l.6.2h.45l.31-.28l.14-.2l-.31-.2l-.52-.04a5 5 0 0 0-.46-.6l-.17.09l-.07.51l-.32-.35l-.06-.4l-.35-.28h-.14l.35.4l-.14.35l-.28.08l.17-.36l-.31-.16l-.28-.31l-.52.11l-.07.16l-.32.2l-.17.44l-.44.21l-.19-.21h-.2v-.7l.45-.25h.34l-.07-.27l-.27-.28l.47-.1l.26-.3l.2-.35h.39l-.1-.28l.24-.15v.32l.52.11l.52-.43l.04-.2l.45-.32l-.49.08v-.36l.18-.4h-.18l-.38.36l-.1.2l.1.28l-.17.47l-.28-.16l-.25-.28l-.38.28l-.14-.63l.66-.43v-.24l.42-.28l.66-.16l.46.16l.83.16l-.2.24h-.46l.45.47l.35-.4l.1-.17a12 12 0 0 1 2.1 2.51a9 9 0 0 1 1.13 3.18m-8.63-5.5l-.04.23l.25.16l.42-.27l-.21-.24l-.28.16zm.38-1.62l-.9-.36l-1.05.12l-1.3.35l-.23.24l.8.55v.32l-.32.32l.42.83l.28-.16l.35-.55a12 12 0 0 0 1.53-.6zm.94 3.31l-.14-.35l-.24.08l.07.43z");
}

.kjsw3bzhe {
  stop-color: var(--svg-color--36486c, #36486c);
}

.m6vw36h4u {
  d: path("M11.62 24.2a3.28 3.28 0 0 0 5.3-3.88a3.28 3.28 0 0 0-5.3 3.88");
}

.n45-qabho {
  stop-color: var(--svg-color--d3e9ff, #d3e9ff);
}

.ov4h-vb7b {
  d: path("M17.64 17.64a3.54 3.54 0 0 0 5.73-4.16l-.02-.02a3.54 3.54 0 0 0-5.73 4.16Z");
}

.plp8vcl7e {
  fill: var(--svg-color--204a87, #204a87);
  fill-opacity: var(--svg-fill-opacity--0-71, 0.71);
  d: path("m21.55 14.4l-.07.48l.39-.08l.28-.28l-.25-.24l-.28-.63h-.2v.24l.13.16zm-5.16 7.5l-.28-.55l-.52-.12l-.28-.75l-.7.08l-.59-.44l-.63.56v.08a2 2 0 0 1-.59-.16l-.14-.4v-.43l-.42.03q.06-.4.1-.82h-.24l-.24.32l-.25.11l-.34-.2l-.04-.43l.07-.47l.53-.4h.41l.07-.24l.52.12l.38.47l.07-.79l.67-.54l.25-.6l.48-.2l.28-.39l.63-.12l.31-.47h-.94l.6-.28h.41l.6-.2l.06-.24l-.2-.2l-.25-.08l.07-.24l-.17-.35l-.42.16l.07-.32l-.49-.28l-.39.68l.04.24l-.38.16l-.25.5l-.1-.46l-.66-.28l-.1-.36l.87-.51l.38-.35l.04-.44l-.2-.12l-.29-.04l-.17.44l-.37.07a10 10 0 0 0-3.34 6.39a5 5 0 0 0 .33.56l.73.44l.73.2l.31.4l.5.35l.27-.04l.21.1v.06l-.28.75l-.2.32l.06.16l-.17.59l.62 1.14l.63.56l.28.39l-.04.82l.21.47l-.2.91s-.02 0 0 .09a4 4 0 0 0 1.2.64l.12-.1l-.07-.2l.28-.27l.1-.28l.45-.16l.35-.87l-.1-.24l.24-.35l.53-.12l.28-.63l-.07-.8l.41-.58l.07-.6l-1.7-.86m-.77-8.95l.34.24h.28v-.28l-.35-.16z");
}

.qm-pebcmt {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.33 26.41a1.31 1.31 0 1 0 2.12-1.55a1.31 1.31 0 1 0-2.12 1.55");
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.uusbrdboa {
  fill: var(--svg-color--7b9bdb, #7b9bdb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.v6ojvsbsl {
  fill: var(--svg-color--fff, #fff);
  d: path("M18.51 15.13a1.1 1.1 0 1 0 1.77-1.28v-.01a1.1 1.1 0 0 0-1.77 1.28Z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.w8mcd8bdy {
  fill: var(--svg-color--39396c, #39396c);
  d: path("M19.52 29.42a9.71 9.71 0 1 1 9.71-9.72a9.7 9.7 0 0 1-9.7 9.72m0-18.94a9.22 9.22 0 1 0 9.21 9.23a9.23 9.23 0 0 0-9.22-9.23");
}

.w93_x0byt {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0.17;
}

.wv7w4htdz {
  d: path("M12.17 17.62a3.28 3.28 0 0 0 5.35-3.79l-.07-.09a3.28 3.28 0 0 0-5.29 3.88");
}

.x54ximb4u {
  d: path("M20.62 30a9.23 9.23 0 1 1 9.23-9.22A9.23 9.23 0 0 1 20.62 30m0-17.97a8.74 8.74 0 1 0 8.74 8.74a8.75 8.75 0 0 0-8.74-8.74");
  opacity: var(--svg-opacity--0-4, 0.4);
}

.xi59w0bkc {
  d: path("M25.03 27.07a16.5 16.5 0 0 1-7.44-2.2c-4.98-2.7-7.87-6.68-6.58-9.06c.63-1.16 2.15-1.74 4.3-1.6a17 17 0 0 1 6.88 2.16a17 17 0 0 1 5.57 4.58c1.27 1.73 1.63 3.32 1 4.48c-.59 1.1-1.95 1.64-3.73 1.64m-10.3-12.45c-1.68 0-2.85.49-3.34 1.4c-1.16 2.13 1.71 5.94 6.4 8.48s9.44 2.86 10.6.73c.54-1 .2-2.43-.97-4.02a17 17 0 0 0-5.43-4.46a17 17 0 0 0-6.7-2.1q-.29-.03-.56-.03");
}

.ysbj1jbfw {
  stop-color: var(--svg-color--4074ae, #4074ae);
}

.z047ekblm {
  fill: var(--svg-color--fff, #fff);
  d: path("M12.35 21.78a1.01 1.01 0 1 0 1.63-1.2a1.01 1.01 0 0 0-1.63 1.2");
}
</style><defs><radialGradient id="SVG1vRlDbjS" cx="17.74" cy="15.18" r="16.59" gradientTransform="translate(1.88 3.59)scale(.883)" gradientUnits="userSpaceOnUse"><stop offset="0" class="n45-qabho"/><stop offset=".15" class="n45-qabho"/><stop offset=".75" class="ysbj1jbfw"/><stop offset="1" class="kjsw3bzhe"/></radialGradient><radialGradient id="SVGa72hcccN" cx="16.27" cy="13.2" r="24.07" gradientTransform="translate(1.88 3.59)scale(.883)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="w93_x0byt"/></radialGradient><radialGradient id="SVGAw6xrc7f" cx="-43.83" cy="32.11" r="3.71" gradientTransform="rotate(-36.25 7.43 58.5)scale(-.883 .883)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></radialGradient><radialGradient id="SVGwWFFIeEl" cx="-40.09" cy="5.89" r="3.72" gradientTransform="matrix(-.923 .677 .677 .923 -15.51 48.43)" href="#SVGAw6xrc7f"/><radialGradient id="SVGKrhgyeEJ" cx="-47.8" cy="27.55" r="3.72" gradientTransform="matrix(-.712 .522 .522 .712 -34.14 27.6)" href="#SVGAw6xrc7f"/><radialGradient id="SVGIaRnMerY" cx="-39.16" cy="24.38" r="3.71" gradientTransform="matrix(-.768 .564 .563 .768 -23.31 18.9)" href="#SVGAw6xrc7f"/><linearGradient id="SVGCRhdOdxU" x1="-66.08" x2="-64.58" y1="35.23" y2="31.62" gradientTransform="matrix(.939 -.879 .683 .73 62.33 -55.84)" href="#SVGAw6xrc7f"/><linearGradient id="SVGVtFkOfmj" x1="-20.82" x2="-19.39" y1="-4.22" y2="-8.63" gradientTransform="matrix(1.131 .613 -.477 .879 37.26 40.45)" href="#SVGAw6xrc7f"/><linearGradient id="SVGPi05FeBR" x1="-63.4" x2="-63.55" y1="32.01" y2="34.79" gradientTransform="matrix(.918 -.859 .668 .713 55.9 -58.16)" href="#SVGAw6xrc7f"/><linearGradient id="SVG8kJFGcFa" x1="-101.4" x2="-101.05" y1="-62.9" y2="-65.67" gradientTransform="rotate(185.63 -52.75 -27)scale(1.286 1)" href="#SVGAw6xrc7f"/></defs><path class="uusbrdboa"/><path class="hr7_z2bva"/><path fill="url(#SVG1vRlDbjS)" transform="translate(-1.1 -1.07)" class="huhoz_1jz"/><path class="w8mcd8bdy"/><path class="khy1q6ngm"/><path class="plp8vcl7e"/><path class="d0n6kdb9n"/><path fill="url(#SVGa72hcccN)" transform="translate(-1.1 -1.07)" class="x54ximb4u"/><path fill="url(#SVGAw6xrc7f)" transform="translate(-1.1 -1.07)" class="wv7w4htdz"/><path class="e2xe15rzz"/><path fill="url(#SVGwWFFIeEl)" transform="translate(-1.1 -1.07)" class="jqfdclbsn"/><path class="qm-pebcmt"/><path fill="url(#SVGKrhgyeEJ)" transform="translate(-1.1 -1.07)" class="m6vw36h4u"/><path class="z047ekblm"/><path fill="url(#SVGIaRnMerY)" transform="translate(-1.1 -1.07)" class="ov4h-vb7b"/><path class="v6ojvsbsl"/><path fill="url(#SVGCRhdOdxU)" transform="translate(-1.1 -1.07)" class="fvdz0xg0r"/><path fill="url(#SVGVtFkOfmj)" transform="translate(-1.1 -1.07)" class="xi59w0bkc"/><path fill="url(#SVGPi05FeBR)" transform="translate(-1.1 -1.07)" class="ghvvk8bfs"/><path fill="url(#SVG8kJFGcFa)" transform="translate(-1.1 -1.07)" class="b0lno0tpw"/>`,
		"fallback": "vscode-icons:folder-type-www-opened",
	});
}

export default Component;
