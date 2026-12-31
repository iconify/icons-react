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
		"content": `<style>.r3e84dict {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-2.176-2.176A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5v-5h7.586l-2-2H2.099a5 5 0 0 1 2.247-3.239L2.293 2.707a.999.999 0 1 1 1.414-1.414M13.243 8l-4-4H17a5.01 5.01 0 0 1 4.901 4ZM22 10v5a5 5 0 0 1-.236 1.522L15.243 10ZM7 16h4a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2");
}
</style><path class="r3e84dict"/>`,
		"fallback": "coolicons:credit-card-off-fill-round",
	});
}

export default Component;
