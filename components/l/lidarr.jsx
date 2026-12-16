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
		"content": `<style>.rirkj3bih {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.162 19.5H37.5L24 42.5v-13m-3.162-1H10.5L24 5.5v13");
}

.t1mfal-np {
  cx: 24px;
  cy: 24px;
  r: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.w73gv_bmd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 7.5c8.833 0 16.099 6.956 16.484 15.78s-6.247 16.387-15.046 17.157M11.773 26.349a12.5 12.5 0 0 1 8.364-14.487M24 36.25a12.5 12.5 0 0 1-11.506-7.616");
}

.yjlo6hb9v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.227 21.651a12.5 12.5 0 0 1-8.364 14.487M24 11.75a12.5 12.5 0 0 1 11.506 7.616M24 40.5c-8.833 0-16.099-6.956-16.484-15.78S13.763 8.333 22.562 7.563");
}
</style><path class="rirkj3bih"/><circle class="t1mfal-np"/><circle class="t1mfal-np"/><path class="yjlo6hb9v"/><path class="w73gv_bmd"/>`,
		"fallback": "arcticons:lidarr",
	});
}

export default Component;
