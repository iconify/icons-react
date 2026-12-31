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
		"content": `<style>.gbvcwfb_r {
  fill: currentColor;
  d: path("m7.08 4.439l-.69-.919A3 3 0 0 1 9 2h6a3 3 0 0 1 3 3v.667L20.5 9h-10ZM5.75 6L9 10.333V22H6a3 3 0 0 1-3-3v-9a1 1 0 0 1 .2-.6ZM11 11h10v8a3 3 0 0 1-3 3h-7Zm6.747 3.273A8 8 0 0 0 16.6 13.2a1 1 0 0 0-1.2 0a8 8 0 0 0-1.147 1.073C13.584 15.026 13 15.96 13 17a2.998 2.998 0 1 0 6 0c0-1.04-.584-1.974-1.253-2.727");
}
</style><path class="gbvcwfb_r"/>`,
		"fallback": "coolicons:milk-fill-round",
	});
}

export default Component;
