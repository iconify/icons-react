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
		"content": `<style>.pk4vfmlti {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m13 8v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m4 0v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m-8 .8V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a7 7 0 0 1 .937-3.498a7.006 7.006 0 0 1 9.561-2.569A1 1 0 0 1 13 15.8");
}
</style><path class="pk4vfmlti"/>`,
		"fallback": "coolicons:user-pause-corner-fill-sharp",
	});
}

export default Component;
