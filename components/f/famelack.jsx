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
		"content": `<style>.ehqqdg3ay {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.419 16.5v13.125c0 1.036.84 1.875 1.875 1.875h.562m-11.489 0V19.125a2.625 2.625 0 0 1 2.625-2.625c1.292 0 2.099.383 2.652 1.098m-7.5 3.965h5.25");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect class="j3s9ivbxi"/><path class="ehqqdg3ay"/>`,
		"fallback": "arcticons:famelack",
	});
}

export default Component;
