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
		"content": `<style>.c58e09f6d {
  stroke-dasharray: 0.264 .786 .264 .786 .264 1.846 .264 .796 .264 .806 .264 1.836 .264 .736 .264 .836 .264 1.836 .264 .836 .264 .736 .264 1.836 .264 .836 .264 .736 .264 1.836 .264 .836 .264 .836 .264;
  stroke-width: var(--svg-stroke-width--21-1px, 21.1px);
  d: path("M12.7 4.26v23.5");
}

.ce05_95ux {
  fill: var(--svg-color--656565, #656565);
  d: path("M6.2 23.5A27.4 27.4 0 0 1 9.77 9l.69.39a26.6 26.6 0 0 0-3.47 14.1z");
}

.dxm-b4b5i {
  stroke-dasharray: 0.264 20.836 .264;
  stroke-width: var(--svg-stroke-width--25-6px, 25.6px);
  d: path("M2 16h21.4");
}

.fz6bnnbnt {
  fill: var(--svg-color--656565, #656565);
  d: path("M15.2 7.96a7 7 0 0 0 2 1.16l-1.17.23l-.76.93a7 7 0 0 0-.07-2.3zm-2.52 4.2l.06-3.5h.79l-.06 3.5z");
}

.hlaliktis {
  stroke-dasharray: 0.264 .786 .264 .786 .264 1.846 .264 .796 .264 .786 .264 1.856 .264 .736 .264 .836 .264 1.836 .264 .836 .264 .736 .264 1.836 .264 .836 .264 .736 .264;
  stroke-width: var(--svg-stroke-width--25-3px, 25.3px);
  d: path("M3.06 16h19.2");
}

.i8rjuccem {
  fill: var(--svg-color--e6e6e6, #e6e6e6);
  d: path("M23.9 30H1.42V2H23.9v14z");
}

.ioz2-ub6a {
  fill: var(--svg-color--656565, #656565);
  d: path("M6.4 29.3a5 5 0 0 1-2.8-.76a2.8 2.8 0 0 1-1.41-2.23c-.06-1.75 1.8-3.18 4.21-3.26s4.36 1.24 4.41 2.99a2.8 2.8 0 0 1-1.27 2.3a5.3 5.3 0 0 1-2.95.96zm.2-5.2h-.2c-1.74.06-3.2 1.05-3.16 2.17a1.8 1.8 0 0 0 .92 1.37a4 4 0 0 0 2.4.6a4 4 0 0 0 2.36-.75a1.8 1.8 0 0 0 .84-1.43c-.03-1.1-1.46-1.97-3.16-1.97z");
}

.izz0inr_l {
  fill: var(--svg-color--656565, #656565);
  d: path("M15.4 12.9a4 4 0 0 0-.98 1.62a2.06 2.06 0 0 1-.02 2.8a4.4 4.4 0 0 0 .98 1.61a3.93 3.93 0 0 0 .08-6s-.04 0-.1 0zm4.1 2.4a28 28 0 0 0-1.26-3.74a4.4 4.4 0 0 0-1.78.52a26 26 0 0 1 1.25 3.7a26 26 0 0 1 .73 4.5a4 4 0 0 0 1.82-.34a28 28 0 0 0-.77-4.64z");
}

.ndw8320kf {
  fill: var(--svg-color--00ff80, #00ff80);
  d: path("m29.9 15l-.27.04l-.7-2.66a2 2 0 0 1-.2.63l-.17-.62a1 1 0 0 0 .13-.43a2 2 0 0 0 0-.65l.2-.09z");
}

.oj3ngdcaa {
  fill: var(--svg-color--656565, #656565);
  d: path("M13.1 13.5a7 7 0 0 0-1.1-2.05l1.1.43l1.16-.4a7 7 0 0 0-1.16 2zm-4.54 8.78l2.55-4.02l.66.42l-2.55 4.02z");
}

.p50qi2c2c {
  fill: var(--svg-color--656565, #656565);
  d: path("M10.9 7.96a7 7 0 0 0-.07 2.32l-.76-.93l-1.2-.23a7 7 0 0 0 2.03-1.16m9 15.5l-.79.01a27 27 0 0 0-.9-7.9a27 27 0 0 0-2.57-6.17l.7-.39a27 27 0 0 1 2.62 6.37a27 27 0 0 1 .94 8.1z");
}

.px5cd6p4f {
  fill: var(--svg-color--656565, #656565);
  d: path("M8.15 23.7a7 7 0 0 0 .13-2.32l.74.95l1.17.26a7 7 0 0 0-2.04 1.1zm6.07-5l.68-.4l2.51 4.23l-.68.4z");
}

.rh3afcc9l {
  fill: var(--svg-color--656565, #656565);
  d: path("M17.8 23.9a7 7 0 0 0-2-1.17l1.17-.23l.76-.92a7 7 0 0 0 .07 2.3zM13 19.1a5 5 0 0 1-2.81-.76a2.8 2.8 0 0 1-1.41-2.23a2.8 2.8 0 0 1 1.27-2.31a5.3 5.3 0 0 1 2.95-.95a7 7 0 0 1 2.13.31l-.3 1a6 6 0 0 0-1.8-.26a4 4 0 0 0-2.36.74a1.8 1.8 0 0 0-.84 1.43a1.8 1.8 0 0 0 .93 1.37a4 4 0 0 0 2.4.6a6 6 0 0 0 1.68-.38l.38.99a7 7 0 0 1-2 .45h-.2z");
}

.s0e3bdc8y {
  fill: none;
  stroke: var(--svg-color--4ed1f8, #4ed1f8);
}

.t3i12gu7j {
  fill: var(--svg-color--2c2928, #2c2928);
  d: path("M16.2 12.2a4.44 4.44 0 1 0 6.15 1.27a4.44 4.44 0 0 0-6.15-1.27m4.81 7.33a4.35 4.35 0 1 1 1.25-6.02a4.35 4.35 0 0 1-1.25 6.02");
}

.ttv5hrbmo {
  fill: var(--svg-color--282828, #282828);
  d: path("M22.02 19.19a1 1 0 0 0-.2-.21l-.33.32l-.45.33a5 5 0 0 1-.94.48l.03.1l.05.1l.48.8L22.5 20Zm-1.17 2.23l1.84-1.12l.23.38l-1.84 1.11zm.43.57l1.83-1.12l3.59 5.88l-1.83 1.12zm5.77 5.45l-.23-.4l-1.83 1.13l.23.4a.9.9 0 0 0 1.28.15l.11-.07a.9.9 0 0 0 .44-1.2");
}

.vt6hj6imd {
  stroke-dasharray: 0.264 3.956 .264 3.916 .264 4.036 .264 3.936 .264 3.936 .264 3.936 .264;
  stroke-width: var(--svg-stroke-width--21-1px, 21.1px);
  d: path("M12.7 3.2v25.6");
}

.xt4w-ccoy {
  fill: none;
  stroke: var(--svg-color--4ed1f8, #4ed1f8);
  opacity: var(--svg-opacity--0-5, 0.5);
}

.yq28lpbes {
  fill: var(--svg-color--00ff80, #00ff80);
  d: path("M29.71 10.92q.2-.08.41.3a7 7 0 0 1 .57 1.61a7 7 0 0 1 .31 1.7q0 .43-.2.45c-.22.03-.3-.1-.46-.39a7 7 0 0 1-.53-1.52a7 7 0 0 1-.29-1.62q0-.45.2-.53m.16.63q-.05.02-.06.12a1 1 0 0 0 .03.33q.05.3.23 1t.28.95l.15.33q.06.08.11.07t.06-.1a1 1 0 0 0-.02-.33q-.05-.3-.24-1t-.28-.97a1 1 0 0 0-.15-.33q-.06-.08-.1-.06Z");
}

.zm_72qben {
  stroke-dasharray: 0.264 3.916 .264 4.036 .264 3.936 .264;
  stroke-width: var(--svg-stroke-width--25-3px, 25.3px);
  d: path("M6.22 15.98h12.94");
}
</style><g transform="translate(.66 .85)scale(.9466)"><path class="i8rjuccem"/><g class="s0e3bdc8y"><path class="vt6hj6imd"/><path class="zm_72qben"/><path class="dxm-b4b5i"/></g><g class="xt4w-ccoy"><path class="c58e09f6d"/><path class="hlaliktis"/></g><path id="SVG2AeeSbar" class="ioz2-ub6a"/><use href="#SVG2AeeSbar" transform="matrix(1.0003 .0028 -.0107 1.0006 6.9 -20.35)"/><use href="#SVG2AeeSbar" transform="matrix(1.0022 -.0015 .004 .9991 12.78 .04)"/><path class="ce05_95ux"/><path class="p50qi2c2c"/><path class="fz6bnnbnt"/><path class="oj3ngdcaa"/><path class="px5cd6p4f"/><path class="rh3afcc9l"/><path class="izz0inr_l"/><path class="t3i12gu7j"/><path class="ttv5hrbmo"/><path id="SVGXMAJHtnL" class="yq28lpbes"/><path id="SVGwZ3vyepW" class="ndw8320kf"/><use href="#SVGXMAJHtnL" transform="matrix(.9561 -.1627 -.1606 .4027 -5.97 15.27)"/><use href="#SVGXMAJHtnL" transform="matrix(.9607 -.1474 -.1418 .4713 -5.3 13.63)"/><use href="#SVGXMAJHtnL" transform="matrix(.9672 -.1002 -.0868 .6666 -3.15 8.81)"/><use href="#SVGXMAJHtnL" transform="matrix(.9932 -.0178 -.0581 .7869 -2.2 4.17)"/><use href="#SVGXMAJHtnL" transform="matrix(.9896 -.044 -.0353 .8679 -1.33 3.63)"/><use href="#SVGXMAJHtnL" transform="matrix(.9894 .3598 -.344 .2042 -4.47 3.44)"/><use href="#SVGXMAJHtnL" transform="matrix(.9928 .3816 -.3628 .2627 -3.15 2.34)"/><use href="#SVGXMAJHtnL" transform="matrix(.9972 .4168 -.3972 .382 -.5 .36)"/><use href="#SVGXMAJHtnL" transform="matrix(.9833 .4747 -.4297 .495 2.7 -2.22)"/><use href="#SVGXMAJHtnL" transform="matrix(.9795 .4991 -.4777 .6789 6.83 -4.41)"/><use href="#SVGwZ3vyepW" transform="matrix(.9628 -.1386 -.1129 .5818 -3.62 11.34)"/><use href="#SVGwZ3vyepW" transform="matrix(.968 -.1149 -.0953 .6447 -3.06 9.55)"/><use href="#SVGwZ3vyepW" transform="matrix(.9821 -.0647 -.0567 .7845 -1.88 5.65)"/><use href="#SVGwZ3vyepW" transform="matrix(1.0119 .3881 -.3942 .3605 -.97 1.52)"/><use href="#SVGwZ3vyepW" transform="matrix(.9956 .4311 -.426 .4893 2.27 -.8)"/><use href="#SVGwZ3vyepW" transform="matrix(.9854 .4746 -.4603 .6158 5.37 -3.11)"/><use href="#SVGwZ3vyepW" transform="matrix(.9853 .4904 -.4781 .6734 6.66 -4.04)"/></g>`,
		"fallback": "vscode-icons:file-type-graphviz",
	});
}

export default Component;
