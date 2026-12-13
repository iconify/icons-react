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
		"content": `<style>.c5a7w5bkb {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M22 3.41406L3.41406 22L2 20.5859L20.5859 2L22 3.41406ZM21 20C21 20.5523 20.5523 21 20 21L7.22656 21L21 7.22656L21 20ZM3 16.7422L3 4C3 3.4477 3.4477 3 4 3L16.7422 3L3 16.7422Z");
}
</style><path clip-rule="evenodd" class="c5a7w5bkb"/>`,
		"fallback": "keyline-icons:square-slash-2-sharp-fill",
	});
}

export default Component;
