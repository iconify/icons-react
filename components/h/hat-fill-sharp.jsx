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
		"content": `<style>.wanesra-y {
  fill: currentColor;
  d: path("M18.73 11.598A40.6 40.6 0 0 0 12 11.05c-2.253 0-4.508.174-6.73.548l1.772-5.886a1.002 1.002 0 0 1 1.405-.606L12 6.882l3.553-1.776a.998.998 0 0 1 1.405.606Zm3.187 2.767a2.46 2.46 0 0 1-.22 1.816C20.294 18.755 14.527 19 12 19s-8.294-.245-9.697-2.819a2.46 2.46 0 0 1-.22-1.816C5.268 13.438 8.697 13.05 12 13.05c3.301 0 6.731.388 9.917 1.315");
}
</style><path class="wanesra-y"/>`,
		"fallback": "coolicons:hat-fill-sharp",
	});
}

export default Component;
