import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.egnvicc7w {
  cx: 10.165px;
  cy: 18.263px;
  r: 1.793px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.gayj02y_j {
  width: 37px;
  height: 9.702px;
  x: 5.524px;
  y: 13.412px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.471px;
  ry: 2.471px;
}

.jnv7e8b2t {
  width: 37px;
  height: 9.702px;
  x: 5.524px;
  y: 32.816px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.471px;
  ry: 2.471px;
}

.m6fy8vbiy {
  cx: 10.165px;
  cy: 27.965px;
  r: 1.793px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.o5pk_4jsw {
  cx: 10.165px;
  cy: 37.667px;
  r: 1.793px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.q4j2spd8t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.567 29.501h12.835m-12.835-3.329h12.835");
}

.ryhyufk1b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.567 19.799h12.835M24.567 16.47h12.835");
}

.s_pjuis8p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.567 39.203h12.835m-12.835-3.329h12.835m4.267-21.789l-4.836-7.337a2.74 2.74 0 0 0-2.286-1.23H13.431c-.92 0-1.778.462-2.285 1.23L6.31 14.085");
}

.xeuj0ib9e {
  width: 37px;
  height: 9.702px;
  x: 5.524px;
  y: 23.114px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.471px;
  ry: 2.471px;
}
</style><rect class="gayj02y_j"/><circle class="egnvicc7w"/><path class="ryhyufk1b"/><rect class="xeuj0ib9e"/><circle class="m6fy8vbiy"/><path class="q4j2spd8t"/><rect class="jnv7e8b2t"/><circle class="o5pk_4jsw"/><path class="s_pjuis8p"/>`,
		"fallback": "arcticons:shttps",
	});
}

export default Component;
