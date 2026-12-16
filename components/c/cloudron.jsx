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
		"content": `<style>.bc9mh-u5l {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.5 21.5v5m-2 2h-5c-1.108 0-2-.892-2-2v-5c0-1.108.892-2 2-2h5m0 0v-5c0-1.108.892-2 2-2h5c1.108 0 2 .892 2 2v5c0 1.108-.892 2-2 2h-5m0 5h5c1.108 0 2 .892 2 2v5c0 1.108-.892 2-2 2h-5c-1.108 0-2-.892-2-2v-5");
}

.x0s0-8ffb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.25 41.753c-1.42.82-19.08.82-20.5 0S3.5 25.64 3.5 24S12.33 7.067 13.75 6.247s19.08-.82 20.5 0S44.5 22.36 44.5 24s-8.83 16.933-10.25 17.753");
}
</style><path class="x0s0-8ffb"/><path class="bc9mh-u5l"/>`,
		"fallback": "arcticons:cloudron",
	});
}

export default Component;
