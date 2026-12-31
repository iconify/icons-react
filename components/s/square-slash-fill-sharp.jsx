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
		"content": `<style>.cfp2ei62r {
  fill: currentColor;
  d: path("m4.414 3l-1-1H21a1 1 0 0 1 1 1v17.586Zm14.172 17l2 2H3a1 1 0 0 1-1-1V3.414Z");
}
</style><path class="cfp2ei62r"/>`,
		"fallback": "coolicons:square-slash-fill-sharp",
	});
}

export default Component;
