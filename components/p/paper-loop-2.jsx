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
		"content": `<style>.qov8_5b7e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.017 29.869a2.653 2.653 0 0 1 3.175-2.6c1.112.214 2 1.175 2.11 2.302c.082.837-.183 1.664-.762 2.172c-1.072.94-4.523 3.476-4.523 3.476h5.3m16.159-21.24v.513a2.06 2.06 0 0 1-2.066 2.066h-3.1a2.06 2.06 0 0 1-2.066-2.066v-3.1a2.06 2.06 0 0 1 2.066-2.066h1.828");
}

.rqjs0ub5j {
  width: 22.563px;
  height: 22.561px;
  x: 6.385px;
  y: 19.939px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.u3d1blg0y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.203 5.5h4.345c1.145 0 2.067.922 2.067 2.066v4.346a2.06 2.06 0 0 1-2.067 2.066h-4.345a2.06 2.06 0 0 1-2.067-2.066V7.566c0-1.144.922-2.066 2.067-2.066M24.482 19.939v-.281c0-1.145.921-2.067 2.066-2.067h3.1c1.145 0 2.066.922 2.066 2.067v3.1a2.06 2.06 0 0 1-2.066 2.066h-.7");
}
</style><path class="qov8_5b7e"/><rect class="rqjs0ub5j"/><path class="u3d1blg0y"/>`,
		"fallback": "arcticons:paper-loop-2",
	});
}

export default Component;
