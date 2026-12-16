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
		"content": `<style>.e0qn0abzl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.967 39.437c-1.962 1.892-4.609 3.053-7.522 3.053c-6.049 0-10.95-5.003-10.95-11.17c0-2.808 1.015-5.375 2.692-7.338");
}

.lb5tdwbxn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.277 23.997a11.26 11.26 0 0 1-2.674-7.317c0-6.171 4.903-11.17 10.95-11.17s10.95 5.003 10.95 11.17c0 2.798-1.008 5.355-2.673 7.316");
}

.qa-r5vd9l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.637 26.517a10.7 10.7 0 0 1-5.194 1.334c-6.049 0-10.95-5.003-10.95-11.17c0-6.171 4.903-11.17 10.95-11.17c2.927 0 5.586 1.172 7.551 3.08");
}

.xj767wb7y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.507 31.317c0 6.171-4.903 11.17-10.95 11.17s-10.95-5.003-10.95-11.17c0-6.171 4.903-11.17 10.95-11.17s10.95 5.003 10.95 11.17");
}
</style><path class="e0qn0abzl"/><path class="qa-r5vd9l"/><path class="lb5tdwbxn"/><path class="xj767wb7y"/>`,
		"fallback": "arcticons:anonymous-overflow",
	});
}

export default Component;
