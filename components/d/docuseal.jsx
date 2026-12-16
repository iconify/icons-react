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
		"content": `<style>.ii9szxh8n {
  cx: 24px;
  cy: 24px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 20px;
  ry: 19px;
}

.n9gw59bcc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 20c-7.5 0-14.5 12.2-10.5 14.5s6.5-3 10.5-3M24 20c7.5 0 14.5 12.2 10.5 14.5s-6.5-3-10.5-3");
}

.sxx7_uvpv {
  cx: 34px;
  cy: 18.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.te_ej9bkk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 27c-1 0-3-2.75-2.5-3m2.5 3c1 0 3-2.75 2.5-3m-5 0c0-.5 5-.5 5 0m-12 4l-12 2.5m14-.5L4 33.5M18.5 32L6 37m27.5-8.8l12 2.5m-14-.5L44 33.7m-14.5-1.5l12.5 5");
}

.wcoywow8e {
  cx: 14px;
  cy: 18.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><ellipse class="ii9szxh8n"/><path class="n9gw59bcc"/><path class="te_ej9bkk"/><circle class="wcoywow8e"/><circle class="sxx7_uvpv"/>`,
		"fallback": "arcticons:docuseal",
	});
}

export default Component;
