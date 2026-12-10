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
		"content": `<style>.c_rflhbbl {
  fill: currentColor;
  d: path("M19 12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2v1h.5a.5.5 0 0 1 0 1h-4a.5.5 0 0 1 0-1h.5v-1h-2a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zm-9.35-.852a.5.5 0 0 1 .7 0l.344.338A2 2 0 0 0 10 13v4H6a3 3 0 0 1-1.734-.552zM14 3a3 3 0 0 1 3 3v5h-5q-.175.001-.342.031l-.605-.596a1.5 1.5 0 0 0-2.106 0l-5.39 5.307A3 3 0 0 1 3 14V6a3 3 0 0 1 3-3zm-1.5 3.25a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5");
}
</style><path class="c_rflhbbl"/>`,
		"fallback": "fluent:image-desktop-20-filled",
	});
}

export default Component;
