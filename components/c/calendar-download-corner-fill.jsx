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
		"content": `<style>.act23lbah {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0Zm9 8h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H6a3 3 0 0 1-3-3v-9h18v1.529a1 1 0 0 1-1.499.867A3 3 0 0 0 18 12m-.707 9.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="act23lbah"/>`,
		"fallback": "coolicons:calendar-download-corner-fill",
	});
}

export default Component;
