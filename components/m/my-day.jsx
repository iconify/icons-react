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
		"content": `<style>.a1ls7gich {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.849 23.249l-.579-.486m-8.128-5.024l.884-1.054m.35 2.09l.884-1.054m5.307-1.533l-5.811 4.875");
}

.ceyds7b2i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.8 5.5h24.399v37H11.8zm-5.186 37h34.772");
}

.csl83rg-i {
  cx: 20.599px;
  cy: 22.035px;
  r: 1.511px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.d1sfzcb0u {
  cx: 24.024px;
  cy: 23.592px;
  r: 1.511px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.f126vxbsa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m19.151 23.249l.579-.486m8.128-5.024l-.884-1.054m-.35 2.09l-.884-1.054");
}

.fxzuw2bpd {
  cx: 27.401px;
  cy: 22.035px;
  r: 1.511px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nmufe7-ao {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.711 13.757V8.464h4.499v5.293m2.541 0V8.464h4.498v5.293m2.541 0V8.464h4.499v5.293m-18.578 8.878v-5.293h3.003m12.575 0h3v5.293m-18.578 8.878v-5.292h4.499v5.292m7.039-4.706v4.706m-4.498 0v-4.706m-.79 15.693v-7.15h6.078v7.15m1.751-10.987v-5.292h4.499v5.292m-9.265-17.017v7.585");
}

.qyoc7--9f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.024 25.481v-.756m-1.376-9.455h1.376m-1.376 1.611h1.376m-3.591-.693l5.811 4.875");
}
</style><path class="ceyds7b2i"/><path class="nmufe7-ao"/><circle class="d1sfzcb0u"/><path class="qyoc7--9f"/><circle class="fxzuw2bpd"/><path class="a1ls7gich"/><circle class="csl83rg-i"/><path class="f126vxbsa"/>`,
		"fallback": "arcticons:my-day",
	});
}

export default Component;
