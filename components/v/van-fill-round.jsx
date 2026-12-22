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
		"content": `<style>.at96p50il {
  fill: currentColor;
  d: path("M19.618 11H20a2 2 0 0 1 2 2v3c0 1.32-.866 2.487-2.128 2.872a3 3 0 0 1-5.701.128H9.829a3 3 0 0 1-5.7-.128A3.005 3.005 0 0 1 2 16v-6a5 5 0 0 1 5-5h8c1.348.001 2.357 1.478 2.894 2.553ZM11 7H7a3 3 0 0 0-3 3v1h7Zm5.106 1.447l-.448-.894A1 1 0 0 0 14.764 7H13v4h4.382ZM6.291 18.705l.002.002l.002.002a1 1 0 0 0 1.41 0l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 0 1.41m11.414.004l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 1.414 1.414");
}
</style><path class="at96p50il"/>`,
		"fallback": "coolicons:van-fill-round",
	});
}

export default Component;
