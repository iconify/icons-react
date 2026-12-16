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
		"content": `<style>.hl64baboi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.52 42.504H9.5c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4h25.28");
}

.rsd-ij7bc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.79 4.346c-1.672-1.49-3.698-.891-5.695.882q-.462.413-.886.869c-3.42 3.625-6.59 10.34-7.576 15.47c.52 1.055.883 2.515 1.014 3.064m-.617 3.466c-.439-1.291-.787-2.612-1.262-3.89c-.354 1.302-.595 3.199-.595 3.199s.479 1.13.684 1.922c.464 1.784 1.452 4.34 1.452 4.34m.514 10.83c-.541-1.682-.61-8.291-.514-10.83m12.91-29.59c-3.232 2.92-8.248 14.43-9.558 17.93c-1.465 3.919-2.72 8.132-3.348 11.65c1.08-3.301 5.298-5.075 5.298-5.075m-1.365-3.64s3.152-1.918 5.858-2.788c3.72-5.858 7.77-14.18 3.691-17.82");
}

.xpi3fxbgz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.77 24.254c.1-.606.448-1.537.867-2.647m5.973 6.977c1.496-1.06 3.013-4.247 4.52-6.37");
}
</style><path class="rsd-ij7bc"/><path class="xpi3fxbgz"/><path class="hl64baboi"/>`,
		"fallback": "arcticons:sqlite",
	});
}

export default Component;
