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
		"content": `<style>.nwsb6sfbr {
  fill: currentColor;
  d: path("M8 3h8c1.69.001 3.153 1.072 3.894 2.552l1 2.001A1 1 0 0 1 20 9H5v7a3 3 0 0 0 3 3h2.552a1 1 0 0 1 0 2H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447l1-2C4.847 4.072 6.31 3.001 8 3m7.184 17.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m1.11-4.069A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="nwsb6sfbr"/>`,
		"fallback": "coolicons:package-tracking-corner-fill-round",
	});
}

export default Component;
