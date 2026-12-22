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
		"content": `<style>.m4j1kebnm {
  fill: currentColor;
  d: path("M14 8c.265 0 .52.105.707.293L18.414 12H21a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1.171a3 3 0 0 1-5.658 0H9.829a3 3 0 0 1-5.658 0H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h.586l3.5-3.5l-.793-.793a.999.999 0 1 1 1.414-1.414l.793.793l.793-.793a.999.999 0 1 1 1.414 1.414l-.793.793l3.5 3.5ZM6.414 8h4.172L8.5 5.914ZM4 12h4v-2H4Zm6-2v2h5.586l-2-2Zm-3.709 8.705l.002.002l.002.002a1 1 0 0 0 1.41 0l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 0 1.41m11.414.004l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 1.414 1.414");
}
</style><path class="m4j1kebnm"/>`,
		"fallback": "coolicons:car-roof-tent-fill-sharp",
	});
}

export default Component;
