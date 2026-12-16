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
		"content": `<style>.e0i-aw0bu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.243 20.769c.283-.28.48-.305 1.027-.305c.62 0 1.026.27 1.026.999v2.079");
}

.eqcxineyi {
  cx: 22.54px;
  cy: 18.703px;
  r: 0.75px;
  fill: currentColor;
}

.ib2cntb_v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.992 20.769c.283-.28.48-.305 1.027-.305c.62 0 1.026.27 1.026.999v2.079m17.252-1.161c0 .641-.521 1.161-1.164 1.161h-.409a.77.77 0 1 1 0-1.538h1.575");
}

.nkm4fkjxg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 17L22 37.5L43.5 21L34 10.5zm14.121 1.897v4.645m0-.986l2.129-2.093m-1.449 1.427l1.666 1.645");
}

.y451tbbem {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.54 20.458v3.077m1.573-1.161c0 .641.525 1.161 1.173 1.161s1.174-.52 1.174-1.161v-.755c0-.641-.526-1.161-1.174-1.161s-1.173.52-1.173 1.161m0-1.161v4.645m3.92-2.729c0 .641.525 1.161 1.173 1.161s1.174-.52 1.174-1.161v-.755c0-.641-.526-1.161-1.174-1.161s-1.173.52-1.173 1.161m0-1.161v4.645m-10.987-2.722c0 .641-.521 1.161-1.164 1.161h-.41a.77.77 0 1 1 0-1.538h1.576");
}
</style><path class="nkm4fkjxg"/><circle class="eqcxineyi"/><path class="y451tbbem"/><path class="ib2cntb_v"/><path class="e0i-aw0bu"/>`,
		"fallback": "arcticons:akippa",
	});
}

export default Component;
