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
		"content": `<style>.t1sn0mbhg {
  fill: currentColor;
  d: path("M4.393 5.054a5.001 5.001 0 1 1 9.213 3.893a5.001 5.001 0 0 1-9.213-3.893m10.791 15.723C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055M3 22a1 1 0 0 1-1-1a7 7 0 0 1 8.227-6.893a1 1 0 0 1 .818 1.113a7 7 0 0 0 .205 2.693a9.1 9.1 0 0 0 1.136 2.55a.999.999 0 0 1-.843 1.537Zm13.294-5.292A1 1 0 0 0 17 17h.01a1 1 0 0 0 0-2H17a1 1 0 0 0-.925.621a.99.99 0 0 0 .216 1.085l.002.001Z");
}
</style><path class="t1sn0mbhg"/>`,
		"fallback": "coolicons:user-pin-corner-fill-sharp",
	});
}

export default Component;
