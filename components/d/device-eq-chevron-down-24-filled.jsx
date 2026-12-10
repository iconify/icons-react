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
		"content": `<style>.ktlyt1b3y {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 4.147a.5.5 0 0 0-.708 0L5.5 19.793l-2.646-2.646a.5.5 0 1 0-.708.707l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707M13 3a1 1 0 0 1 .993.884L14 4v16a1 1 0 0 1-1.993.116L12 20V4a1 1 0 0 1 1-1m4 3a1 1 0 0 1 .993.884L18 7v10a1 1 0 0 1-1.993.116L16 17V7a1 1 0 0 1 1-1m4 3a1 1 0 0 1 .993.884L22 10v4a1 1 0 0 1-1.993.116L20 14v-4a1 1 0 0 1 1-1M9 6a1 1 0 0 1 .993.884L10 7v6.812a6.5 6.5 0 0 0-2-1.314V7a1 1 0 0 1 1-1M5 9a1 1 0 0 1 .993.884L6 10v2.02a6.5 6.5 0 0 0-2 .155V10a1 1 0 0 1 1-1");
}
</style><path class="ktlyt1b3y"/>`,
		"fallback": "fluent:device-eq-chevron-down-24-filled",
	});
}

export default Component;
