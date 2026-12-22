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
		"content": `<style>.nljoc-b0t {
  fill: currentColor;
  d: path("M5.447 20.894c-.356.181-.75.274-1.149.273C3.076 21.164 2 20.265 2 19V7c.001-1.348 1.478-2.357 2.553-2.894l4-2a1 1 0 0 1 .894 0L15 4.882l3.553-1.776c.356-.181.75-.274 1.149-.273C20.924 2.836 22 3.735 22 5v5.248a1 1 0 0 1-1.571.821a5.9 5.9 0 0 0-2.478-1a5.9 5.9 0 0 0-2.665.174A.998.998 0 0 1 14 9.285V6.618l-4-2V18a1 1 0 0 1-.553.894Zm9.737-.117C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m1.11-4.069A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="nljoc-b0t"/>`,
		"fallback": "coolicons:map-map-pin-corner-fill",
	});
}

export default Component;
