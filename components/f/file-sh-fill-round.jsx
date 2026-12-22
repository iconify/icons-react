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
		"content": `<style>.xqtuosbru {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM8 22H6a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534C8.623 19.037 8.292 19 8 19c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C6.454 14.199 7.228 14 8 14h2a1 1 0 0 1 0 2H8c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592C9.546 21.801 8.772 22 8 22m5-1v-6a1 1 0 0 1 2 0v2h2v-2a1 1 0 0 1 2 0v6a1 1 0 0 1-2 0v-2h-2v2a1 1 0 0 1-2 0");
}
</style><path class="xqtuosbru"/>`,
		"fallback": "coolicons:file-sh-fill-round",
	});
}

export default Component;
