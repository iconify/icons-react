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
		"content": `<style>.bn3anbc0x {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h18v1.285a1 1 0 0 1-1.286.958a6.006 6.006 0 0 0-7.141 8.329A1 1 0 0 1 11.669 22H8a5 5 0 0 1-5-5Zm11 8a4 4 0 1 1 8 0a4 4 0 0 1-8 0m2 0a2 2 0 1 0 3.999.001A2 2 0 0 0 16 18");
}
</style><path class="bn3anbc0x"/>`,
		"fallback": "coolicons:calendar-dot-corner-fill-round",
	});
}

export default Component;
