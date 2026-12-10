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
		"content": `<style>.nudapdb3z {
  fill: currentColor;
  d: path("M5.5 11a4.5 4.5 0 0 1 3.515 7.308l2.839 2.839a.5.5 0 1 1-.707.707l-2.84-2.84A4.5 4.5 0 1 1 5.5 11m13.75-7A2.75 2.75 0 0 1 22 6.75v10.5A2.75 2.75 0 0 1 19.25 20h-7.129l-1-1h8.129A1.75 1.75 0 0 0 21 17.25V6.75A1.75 1.75 0 0 0 19.25 5H4.75A1.75 1.75 0 0 0 3 6.75v3.85a5.5 5.5 0 0 0-1 .657V6.75A2.75 2.75 0 0 1 4.75 4zM5.5 12a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7m10 2a.5.5 0 0 1 0 1h-4.523a5.5 5.5 0 0 0-.185-1zm2-3a.5.5 0 0 1 0 1H9.742a5.5 5.5 0 0 0-1.082-1zm-4-3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1z");
}
</style><path class="nudapdb3z"/>`,
		"fallback": "fluent:slide-search-24-light",
	});
}

export default Component;
