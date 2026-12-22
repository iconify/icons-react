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
		"content": `<style>.z2kqgcuwl {
  fill: currentColor;
  d: path("M12.414 5H17a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293Zm3.078 6.264l-3.5-2A2 2 0 0 0 9 11v4a2.002 2.002 0 0 0 2.992 1.736l3.5-2a2 2 0 0 0 0-3.472");
}
</style><path class="z2kqgcuwl"/>`,
		"fallback": "coolicons:folder-play-fill-round",
	});
}

export default Component;
