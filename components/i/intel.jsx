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
		"content": `<style>.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.zlob_dy9a {
  cx: 10.637px;
  cy: 18.276px;
  r: 0.75px;
  fill: currentColor;
}

.zo0z0ibdo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.637 22.254v8.607M36.389 17.87v11.367c0 .897.727 1.624 1.624 1.624h.487M22.95 19.575v9.662c0 .897.728 1.624 1.625 1.624h.487m-2.057-8.607h1.651m-4.716 8.607v-5.359a3.248 3.248 0 1 0-6.496 0m0 5.359v-8.607m19.724 6.968a3.248 3.248 0 0 1-6.07-1.609v-2.11a3.248 3.248 0 1 1 6.496 0v1.055h-6.496");
}
</style><circle class="zlob_dy9a"/><path class="zo0z0ibdo"/><path class="g2wj9jbhp"/>`,
		"fallback": "arcticons:intel",
	});
}

export default Component;
