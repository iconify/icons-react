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
		"content": `<style>.tsimrlbsa {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v.285a1 1 0 0 1-1.286.958a6 6 0 0 0-2.07-.239a5.99 5.99 0 0 0-5.157 3.614c-.481 1.091-.59 2.277-.412 3.45c.185 1.212.654 2.363 1.311 3.395A.999.999 0 0 1 11.543 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Zm2.184 14.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m1.11-4.069A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="tsimrlbsa"/>`,
		"fallback": "coolicons:file-pin-corner-fill-round",
	});
}

export default Component;
