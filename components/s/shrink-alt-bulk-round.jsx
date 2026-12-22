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
		"content": `<style>.ohowkn9se {
  fill: currentColor;
  d: path("M9 10H5a1 1 0 0 1 0-2h1.586L2.293 3.707a.999.999 0 1 1 1.414-1.414L8 6.586V5a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1m5-1V5a1 1 0 0 1 2 0v1.586l4.293-4.293a.999.999 0 1 1 1.414 1.414L17.414 8H19a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1m-4 6v4a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1m7.414 1l4.293 4.293a.999.999 0 1 1-1.414 1.414L16 17.414V19a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2Z");
}
</style><path class="ohowkn9se"/>`,
		"fallback": "coolicons:shrink-alt-bulk-round",
	});
}

export default Component;
