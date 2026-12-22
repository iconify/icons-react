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
		"content": `<style>.qrhs_qbpu {
  fill: currentColor;
  d: path("M6 22a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l5.973 5.226a1 1 0 0 1-.984 1.698a6 6 0 0 0-6.247 1.471a5.9 5.9 0 0 0-1.23 1.824c-.994 2.253-.377 4.841.899 6.845A.999.999 0 0 1 11.543 22Zm9.184-1.223C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m1.11-4.069A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="qrhs_qbpu"/>`,
		"fallback": "coolicons:house-map-pin-corner-fill",
	});
}

export default Component;
