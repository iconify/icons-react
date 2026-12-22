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
		"content": `<style>.aepkon17f {
  fill: currentColor;
  d: path("M15 14.99V19a1 1 0 0 1-1 1H7a6 6 0 0 1-.74-11.955c.241-.662.566-1.29.967-1.869c1.403-2.01 3.714-3.158 6.171-2.79a6 6 0 0 1 2.151.755c1.475.856 2.496 2.273 3.013 3.884c.307.96.438 1.969.438 2.975a1 1 0 0 1-1 1a2.993 2.993 0 0 0-3 2.99m4 .01v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="aepkon17f"/>`,
		"fallback": "coolicons:cloud-warning-corner-fill-sharp",
	});
}

export default Component;
