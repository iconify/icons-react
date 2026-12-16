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
		"content": `<style>.a61pz5b8y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M39.5 24c0 8.55-6.93 15.5-15.5 15.5S8.5 32.57 8.5 24c0-8.55 6.93-15.5 15.5-15.5S39.5 15.43 39.5 24");
}

.ampbtcybs {
  cx: 5.52px;
  cy: 34.3px;
  r: 0.75px;
  fill: currentColor;
}

.bvj2yacfk {
  cx: 42.5px;
  cy: 13.7px;
  r: 0.75px;
  fill: currentColor;
}

.ev_-h4b1a {
  cx: 5.53px;
  cy: 13.7px;
  r: 0.75px;
  fill: currentColor;
}

.g1wzdfohm {
  cx: 24px;
  cy: 40px;
  r: 0.75px;
  fill: currentColor;
}

.lo_ru3q0q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M44.5 24c0 11.3-9.18 20.5-20.5 20.5S3.5 35.32 3.5 24C3.5 12.7 12.68 3.5 24 3.5S44.5 12.68 44.5 24");
}

.o18lvc64p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.6 32.7V15.4c1.19-.043.004-.013 4-.013c5.32 0 6.7 2.31 6.68 4.97c-.043 5.29-3.42 4.82-6.04 5.22l5.09 7.19");
}

.ov26okblg {
  cx: 42.5px;
  cy: 34.3px;
  r: 0.75px;
  fill: currentColor;
}

.tapshyphd {
  cx: 24px;
  cy: 8px;
  r: 0.75px;
  fill: currentColor;
}

.uwqc-1bmm {
  cx: 24px;
  cy: 3px;
  r: 0.75px;
  fill: currentColor;
}

.z2k-3k-6n {
  cx: 24px;
  cy: 45px;
  r: 0.75px;
  fill: currentColor;
}
</style><path class="a61pz5b8y"/><circle class="tapshyphd"/><path class="lo_ru3q0q"/><path class="o18lvc64p"/><circle class="uwqc-1bmm"/><circle class="z2k-3k-6n"/><circle class="g1wzdfohm"/><circle class="bvj2yacfk"/><circle class="ov26okblg"/><circle class="ev_-h4b1a"/><circle class="ampbtcybs"/>`,
		"fallback": "arcticons:redox-os",
	});
}

export default Component;
