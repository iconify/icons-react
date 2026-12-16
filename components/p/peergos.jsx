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
		"content": `<style>.b7n21bbhm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m16.558 12.27l-2.775-2.775V4.5h2.775v1.17h3.03V4.5h2.88v1.17h3.064V4.5h2.88v1.17h3.03V4.5h2.775v4.995l-2.775 2.775l2.37 25.2l2.7 1.98v4.05H11.488v-4.05l2.7-1.98z");
}

.borrthbgb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.927 23.25a3.118 3.118 0 0 1 2.976-4.045a3.116 3.116 0 0 1 2.929 4.184");
}

.o3m-zvbrc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.818 26.1v1.403");
}

.qjj-v1lfb {
  cx: 23.818px;
  cy: 25.91px;
  r: 3.929px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.v6jj5mb6y {
  cx: 23.818px;
  cy: 25.207px;
  r: 0.892px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="b7n21bbhm"/><circle class="qjj-v1lfb"/><path class="borrthbgb"/><circle class="v6jj5mb6y"/><path class="o3m-zvbrc"/>`,
		"fallback": "arcticons:peergos",
	});
}

export default Component;
