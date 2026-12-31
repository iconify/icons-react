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
		"content": `<style>.e7mwwb74b {
  fill: currentColor;
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12m11.221-3.005c.402.162.766.405 1.072.712a.999.999 0 1 0 1.414-1.414a5.2 5.2 0 0 0-1.735-1.152A5.2 5.2 0 0 0 12 6.757a5.242 5.242 0 0 0-1.972 10.102a5.2 5.2 0 0 0 1.972.384a5.2 5.2 0 0 0 1.972-.384a5.2 5.2 0 0 0 1.735-1.152a.999.999 0 1 0-1.414-1.414a3.243 3.243 0 1 1-1.072-5.298");
}
</style><path class="e7mwwb74b"/>`,
		"fallback": "coolicons:copyright-fill-sharp",
	});
}

export default Component;
