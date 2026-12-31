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
		"content": `<style>.lc3x02mdf {
  fill: currentColor;
  d: path("m3.382 7l.724-1.447C4.847 4.072 6.31 3.001 8 3h8c1.69.001 3.153 1.072 3.894 2.552L20.618 7Zm13.596 3a5.94 5.94 0 0 0-4.175 1.713a5.9 5.9 0 0 0-1.326 1.929c-.823 1.93-.517 4.077.396 5.913A1 1 0 0 1 10.977 21H8a5 5 0 0 1-5-5V9h17.733A2 2 0 0 1 19 10Zm-1.794 10.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m1.11-4.069A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="lc3x02mdf"/>`,
		"fallback": "coolicons:package-tracking-corner-fill-round",
	});
}

export default Component;
