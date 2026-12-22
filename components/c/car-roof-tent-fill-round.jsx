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
		"content": `<style>.h8goslb1n {
  fill: currentColor;
  d: path("M3.53 8.055L7.086 4.5l-.793-.793a.999.999 0 1 1 1.414-1.414l.793.793l.793-.793a.999.999 0 1 1 1.414 1.414l-.793.793l3.5 3.5H14c.265 0 .52.105.707.293L18.414 12H19a3 3 0 0 1 3 3v1c0 1.32-.866 2.487-2.128 2.872a3 3 0 0 1-5.701.128H9.829a3 3 0 0 1-5.7-.128A3.005 3.005 0 0 1 2 16v-6c0-.923.633-1.727 1.53-1.945M8.5 5.914L6.414 8h4.172ZM4 12h4v-2H4Zm9.586-2H10v2h5.586Zm-7.295 8.705l.002.002l.002.002a1 1 0 0 0 1.41 0l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 0 1.41m11.414.004l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 1.414 1.414");
}
</style><path class="h8goslb1n"/>`,
		"fallback": "coolicons:car-roof-tent-fill-round",
	});
}

export default Component;
