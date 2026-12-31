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
		"content": `<style>.ddrothb-q {
  fill: currentColor;
  d: path("m6.414 20l-2.707 2.707a.999.999 0 1 1-1.414-1.414L3.586 20H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h1.061a8.003 8.003 0 0 1 13.386-4.861l3.846-3.846a.999.999 0 1 1 1.414 1.414Zm-.332-9H8a1 1 0 0 1 1 1v2.586l7.032-7.032A6.004 6.004 0 0 0 6.082 11M15 19v-4.757L18.243 11H21a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1");
}
</style><path class="ddrothb-q"/>`,
		"fallback": "coolicons:headphones-off-fill-sharp",
	});
}

export default Component;
