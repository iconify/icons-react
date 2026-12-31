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
		"content": `<style>.qws-zxwuf {
  fill: currentColor;
  d: path("M18.921 7.106A4.01 4.01 0 0 1 22 11v3a5.01 5.01 0 0 1-3.497 4.77l.391.783a1 1 0 1 1-1.788.894L16.382 19H7.618l-.724 1.447a1 1 0 1 1-1.788-.894l.391-.783A5.01 5.01 0 0 1 2 14v-2a5 5 0 0 1 5-5h2.099a5.003 5.003 0 0 1 9.822.106M11 8a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3-1a1 1 0 1 1 0 2a1 1 0 0 1 0-2m-6 7v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="qws-zxwuf"/>`,
		"fallback": "coolicons:projector-fill-round",
	});
}

export default Component;
