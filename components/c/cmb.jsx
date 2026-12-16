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
		"content": `<style>.j3s9ivbxi {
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

.ph4sj7c2z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 32.71c-2.78-3.05-8.67-7.97-17.89-8.33c-5.18 7.36-13.15 10.19-19.11 11.26M20.71 5.5c.28 4.29 1.33 9.23 4 13.88c7.95.28 13.84 3.41 17.79 6.54m-37 4.6c4.83-1.01 10.87-3.36 14.82-8.74c-3.16-5.54-4.36-11.33-4.65-16.28");
}
</style><rect class="j3s9ivbxi"/><path class="ph4sj7c2z"/>`,
		"fallback": "arcticons:cmb",
	});
}

export default Component;
