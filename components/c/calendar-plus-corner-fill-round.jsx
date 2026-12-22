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
		"content": `<style>.ke-kzsb-p {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h18v1.53a1 1 0 0 1-1.5.866A2.95 2.95 0 0 0 18.169 12a2.96 2.96 0 0 0-1.368.245a3 3 0 0 0-1.111.834c-.302.36-.513.786-.618 1.244a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22H8a5 5 0 0 1-5-5Zm16 5v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="ke-kzsb-p"/>`,
		"fallback": "coolicons:calendar-plus-corner-fill-round",
	});
}

export default Component;
