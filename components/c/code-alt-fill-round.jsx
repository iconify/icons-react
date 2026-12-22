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
		"content": `<style>.hdwq3lnvl {
  fill: currentColor;
  d: path("m14.976 3.217l-4 18a1 1 0 1 1-1.952-.434l4-18a1 1 0 1 1 1.952.434m-8.683 14.49l-5-5a1 1 0 0 1 0-1.414l5-5a.999.999 0 1 1 1.414 1.414L3.414 12l4.293 4.293a.999.999 0 1 1-1.414 1.414M17.707 6.293l5 5a1 1 0 0 1 0 1.414l-5 5a.999.999 0 1 1-1.414-1.414L20.586 12l-4.293-4.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="hdwq3lnvl"/>`,
		"fallback": "coolicons:code-alt-fill-round",
	});
}

export default Component;
