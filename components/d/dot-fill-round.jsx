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
		"content": `<style>.z2stinwoh {
  fill: currentColor;
  d: path("M10 12a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 12");
}
</style><path class="z2stinwoh"/>`,
		"fallback": "coolicons:dot-fill-round",
	});
}

export default Component;
