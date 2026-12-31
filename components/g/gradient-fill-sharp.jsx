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
		"content": `<style>.o4jceabzb {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm3 4a2 2 0 1 0 3.999.001A2 2 0 0 0 5 7m12.01-1H17a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M10.5 9.5a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 10.5 9.5M5 12a2 2 0 1 0 3.999.001A2 2 0 0 0 5 12m12.01-1H17a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-6.51 3.5a1.5 1.5 0 1 0 3.001-.001a1.5 1.5 0 0 0-3.001.001m-5.342 1.721a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558M17.01 16H17a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="o4jceabzb"/>`,
		"fallback": "coolicons:gradient-fill-sharp",
	});
}

export default Component;
