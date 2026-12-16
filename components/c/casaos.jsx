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
		"content": `<style>.h__unibdq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.25 37.61c1.57 0 3.05-.377 4.36-1.05m-6.64-18.6c-4.29 1.05-7.47 4.98-7.47 9.68c0 5.5 4.36 9.96 9.75 9.96");
}

.k80318bby {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.75 37.61c5.39 0 9.75-4.46 9.75-9.96s-4.36-9.96-9.75-9.96S24 22.15 24 27.65s4.36 9.96 9.75 9.96");
}

.ml3afybic {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.95 37.61c1.87 0 3.66-.394 5.27-1.11m6.59-18.7c-2.21-4.4-6.7-7.41-11.9-7.41c-7.36 0-13.3 6.09-13.3 13.6c0 7.52 5.96 13.6 13.3 13.6");
}
</style><path class="h__unibdq"/><path class="ml3afybic"/><path class="k80318bby"/>`,
		"fallback": "arcticons:casaos",
	});
}

export default Component;
