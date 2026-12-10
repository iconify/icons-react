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
		"content": `<style>.wv86l3r9w {
  fill: currentColor;
  d: path("M9.759 2a4.5 4.5 0 0 0-.501 1H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8.744q.226-.08.44-.182l.56.56V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM7 9a1 1 0 1 1 0 2a1 1 0 0 1 0-2m6.5-8a3.5 3.5 0 0 1 2.804 5.596l2.55 2.55a.5.5 0 1 1-.707.708l-2.551-2.551A3.5 3.5 0 1 1 13.5 1m0 1a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5");
}
</style><path class="wv86l3r9w"/>`,
		"fallback": "fluent:door-search-20-regular",
	});
}

export default Component;
