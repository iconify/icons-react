import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ir7x-idtn {
  fill: currentColor;
  d: path("M18.73 11.598A40.6 40.6 0 0 0 12 11.05c-2.253 0-4.508.174-6.73.548l1.196-3.971A2.682 2.682 0 0 1 10.236 6l1.317.658a1 1 0 0 0 .894 0L13.764 6a2.682 2.682 0 0 1 3.77 1.627Zm3.187 2.767a2.46 2.46 0 0 1-.22 1.816C20.294 18.755 14.527 19 12 19s-8.294-.245-9.697-2.819a2.46 2.46 0 0 1-.22-1.816C5.268 13.438 8.697 13.05 12 13.05c3.301 0 6.731.388 9.917 1.315");
}
</style><path class="ir7x-idtn"/>`,
		"fallback": "coolicons:hat-fill-round",
	});
}

export default Component;
