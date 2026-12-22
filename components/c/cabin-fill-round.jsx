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
		"content": `<style>.rjm7fv34y {
  fill: currentColor;
  d: path("M18 3v3.921l1.293 1.131A5 5 0 0 1 20.659 10H3.341a5 5 0 0 1 1.366-1.948l4-3.5a5 5 0 0 1 6.586 0l.707.619V3a1 1 0 0 1 2 0m3 14a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22h-1v-4a3 3 0 1 0-6 0v4H8a5 5 0 0 1-5-5v-5h18Z");
}
</style><path class="rjm7fv34y"/>`,
		"fallback": "coolicons:cabin-fill-round",
	});
}

export default Component;
