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
		"content": `<style>.mv-a4-b4a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m16.61 22.756l4.713 3.089");
}

.ogt757mnw {
  cx: 20.697px;
  cy: 14.176px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.595px;
  ry: 0.866px;
}

.oo7nc5boi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.326 19.446h13.761M24 34.769c3.903 0 7.066 2.25 7.066 5.024H43.5L34.456 8.207h-6.515c0 1.548-1.764 2.802-3.941 2.802s-3.941-1.254-3.941-2.802h-6.515L4.5 39.793h12.434c0-2.775 3.163-5.024 7.066-5.024m13.674-15.323H23.913");
}

.y2zwxccab {
  cx: 24.087px;
  cy: 19.575px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5.084px;
  ry: 2.711px;
}

.ya7ewjbax {
  cx: 26.984px;
  cy: 29.529px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.688px;
  ry: 1.412px;
}
</style><path class="oo7nc5boi"/><ellipse class="y2zwxccab"/><ellipse class="ogt757mnw"/><ellipse class="ya7ewjbax"/><path class="mv-a4-b4a"/>`,
		"fallback": "arcticons:glow-hockey",
	});
}

export default Component;
