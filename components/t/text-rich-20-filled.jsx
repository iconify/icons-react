import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.w_p8mubtf {
  fill: currentColor;
  d: path("M13.221 6.804c1.478-.591 2.863-.338 3.779.467a2.95 2.95 0 0 1 .81 3.279l-1.351 3.943a.75.75 0 0 1-.952.467a.74.74 0 0 1-.32-.219c-.419.19-.878.302-1.357.316c-1.557.045-2.83-1.22-2.83-2.763c0-1.527 1.237-2.794 2.778-2.794h2.727a1.44 1.44 0 0 0-.496-1.102c-.438-.385-1.208-.61-2.23-.2a.75.75 0 0 1-.558-1.394M8.138 3.513a.75.75 0 0 1 .603.626l1.5 10a.75.75 0 1 1-1.483.222L8.403 12H4.41L2.9 14.624a.75.75 0 0 1-1.3-.748l5.75-10l.066-.098a.75.75 0 0 1 .722-.265M13.778 11a1.29 1.29 0 0 0-1.278 1.294c0 .712.59 1.284 1.286 1.264a2.05 2.05 0 0 0 1.88-1.39L16.063 11zm-8.507-.5h2.907l-.601-4.01z");
}
</style><path class="w_p8mubtf"/>`,
		"fallback": "fluent:text-rich-20-filled",
	});
}

export default Component;
