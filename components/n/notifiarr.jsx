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
		"content": `<style>.k-4zzyb4e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.369 17.91c9.716 5.619 14.64 13.24 15.38 22.59M8.369 15.41c7.813-2.842 20.46-5.037 32.52 1.165");
}

.mjy984_wz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.31 43.85A20 20 0 0 1 4.434 18.823M25.84 4.11a20 20 0 0 1 16.18 11.76M26.18 43.85a20 20 0 0 0 17.132-24.007M25.75 4.5a2 2 0 1 1-4 0a2 2 0 0 1 4 0m7.58 20.64a2 2 0 1 1-4 0a2 2 0 0 1 4 0m10.38-8.57a2 2 0 1 1-2.828 2.83v-.001a2 2 0 1 1 2.828-2.83");
}

.q7a8x8bfy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.62 6.299c4.208 3.325 5.123 7.36 6.708 16.84m.002 4.001c-.581 7.074-3.011 10.82-5.416 14.61M6.426 14a20 20 0 0 1 15.23-9.891");
}

.r6awsxbal {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.91 41.75a2.5 2.5 0 1 1-4.33 2.5a2.5 2.5 0 0 1 4.33-2.5M7.454 18.82a2.5 2.5 0 1 1-2.5-4.33a2.5 2.5 0 0 1 2.5 4.33");
}
</style><path class="mjy984_wz"/><path class="r6awsxbal"/><path class="k-4zzyb4e"/><path class="q7a8x8bfy"/>`,
		"fallback": "arcticons:notifiarr",
	});
}

export default Component;
