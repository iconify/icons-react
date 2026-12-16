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
		"content": `<style>.bjlig56qp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.301 31.444L13.355 42.3m7.655-12.019L25.966 42.3");
}

.e5j0yfq7t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m10.59 27.483l7.012-7.446q.697-.73 1.264.08l5.39 7.699q.568.81-.356 1.215l-9.396 4.043q-.924.406-1.49-.405l-2.554-3.646q-.567-.81.13-1.54");
}

.ofi8_yb1j {
  width: 3.709px;
  height: 6.43px;
  x: 6.474px;
  y: 30.188px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.36px;
  ry: 1.36px;
}

.syqsf5u_o {
  width: 18.547px;
  height: 18.547px;
  x: 21.864px;
  y: 7.788px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 3.957px;
  ry: 3.957px;
}

.vavc_fuyo {
  width: 11.87px;
  height: 11.87px;
  x: 25.203px;
  y: 11.127px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.978px;
  ry: 1.978px;
}
</style><rect transform="rotate(-35 8.33 33.403)" class="ofi8_yb1j"/><path class="e5j0yfq7t"/><rect transform="rotate(-35 31.138 17.062)" class="syqsf5u_o"/><rect transform="rotate(-35 31.138 17.062)" class="vavc_fuyo"/><path class="bjlig56qp"/>`,
		"fallback": "arcticons:tellyscope-1",
	});
}

export default Component;
