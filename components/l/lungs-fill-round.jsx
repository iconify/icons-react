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
		"content": `<style>.w3bbghu-t {
  fill: currentColor;
  d: path("M13 9c0 .715.38 1.376 1 1.733V8c0-.622.151-1.247.534-1.748a2.3 2.3 0 0 1 1.395-.858c.5-.099 1.015-.05 1.497.11c.483.159.922.429 1.281.789c1.302 1.303 2.041 3.071 2.509 4.824c.597 2.238.784 4.574.784 6.883a4 4 0 0 1-8 0v-5.126a4 4 0 0 1-2-1.228a4 4 0 0 1-2 1.228V18a4 4 0 0 1-8 0c0-2.309.187-4.645.784-6.883c.468-1.753 1.207-3.521 2.509-4.824c.359-.36.798-.63 1.281-.789s.997-.209 1.497-.11a2.3 2.3 0 0 1 1.395.858C9.849 6.753 10 7.378 10 8v2.733A2 2 0 0 0 11 9V3a1 1 0 0 1 2 0Z");
}
</style><path class="w3bbghu-t"/>`,
		"fallback": "coolicons:lungs-fill-round",
	});
}

export default Component;
