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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hkreo4bzt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.86 20.515A16.5 16.5 0 0 1 24 7.446m16.139 19.93A16.5 16.5 0 0 1 24 40.445m-16.5-16.5q0-.432.023-.863m32.977.863q0 .432-.023.864");
}

.hn0rcny_e {
  cx: 24px;
  cy: 23.945px;
  r: 7.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.j2oz-wb1x {
  cx: 24px;
  cy: 23.945px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.s7qvreb8a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.5 23.945c0-6.904 5.596-12.5 12.5-12.5m12.5 12.5c0 6.904-5.596 12.5-12.5 12.5");
}
</style><circle class="cpk0fnbgt"/><circle class="hn0rcny_e"/><circle class="j2oz-wb1x"/><path class="s7qvreb8a"/><path class="hkreo4bzt"/>`,
		"fallback": "arcticons:navidrome",
	});
}

export default Component;
