import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.v4ihex4ei {
  fill: currentColor;
  d: path("m6.341 10.897l-3.86-.95a1.76 1.76 0 0 1-1.31-1.4l-.15-.89c-.14-.81.31-1.63 1.11-2.03c2.2-1.12 2.91-3.43 3.12-4.38a.94.94 0 0 1 .49-.64c.25-.13.53-.14.78-.04l.14.06s1.25.43 1.25 2.03c0 .43-.07.95-.14 1.35h.97c.52 0 1.01.23 1.35.63c.33.4.47.92.38 1.44l-.45 2.47c-.15.82-.62 1.52-1.32 1.98c-.713.466-1.553.572-2.36.37");
}
</style><path class="v4ihex4ei"/>`,
		"fallback": "fluent:thumb-like-12-filled",
	});
}

export default Component;
