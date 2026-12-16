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
		"content": `<style>.bvky_sbag {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.59 14.779a.79.79 0 1 1-1.537.374");
}

.fgruexbsf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.868 18.5a7.387 7.387 0 1 1-5.427 8.926a7.39 7.39 0 0 1 5.427-8.927");
}

.lr7gbnovq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.51 21.133a4.677 4.677 0 1 1-3.436 5.651a4.677 4.677 0 0 1 3.436-5.651m18.759 5.394l-11.197 2.729m-10.538 2.569L9.338 34.554m8.825-12.457L6.967 24.826m32.931-8.027l-11.197 2.73m-10.512-5.617l1.3.457l-.944 1.005m6.723-1.639l-1.3-.458l.944-1.004m-2.859 2.88a.79.79 0 1 1-1.537.375");
}

.x-l3v5bwe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m34.948 11.171l-6.755 1.647l-3.323-4.11l-8.285 2.02l-1.058 5.178l-6.755 1.646a3.476 3.476 0 0 0-2.555 4.2l3.87 15.875a3.476 3.476 0 0 0 4.2 2.555L40.465 33.8a3.477 3.477 0 0 0 2.554-4.2l-3.87-15.875a3.476 3.476 0 0 0-4.2-2.555");
}
</style><path class="fgruexbsf"/><path class="x-l3v5bwe"/><path class="lr7gbnovq"/><path class="bvky_sbag"/>`,
		"fallback": "arcticons:snapshot",
	});
}

export default Component;
