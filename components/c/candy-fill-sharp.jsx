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
		"content": `<style>.elj5xlbwf {
  fill: currentColor;
  d: path("M17.547 9.71a6 6 0 0 1-7.837 7.837l-.729 3.649a1.001 1.001 0 0 1-1.688.511l-5-5a1 1 0 0 1 .511-1.688l3.649-.729a6 6 0 0 1 7.837-7.837l.729-3.649a1.001 1.001 0 0 1 1.688-.511l5 5a1 1 0 0 1-.511 1.688Z");
}
</style><path class="elj5xlbwf"/>`,
		"fallback": "coolicons:candy-fill-sharp",
	});
}

export default Component;
