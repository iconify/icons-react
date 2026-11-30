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
		"content": `<style>.kj-c83b5g {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 5.50057C16.4998 0.825398 22 4.27435 22 9.13729C21.9998 14 17.9803 16.5913 15.0381 18.9107C13.9999 19.7292 13 20.4996 12 20.4996C11 20.4996 10.0001 19.7292 8.96191 18.9107C6.01968 16.5913 2.00019 14 2 9.13729C2 4.27435 7.50016 0.825398 12 5.50057ZM9.59961 10.65C9.1854 10.65 8.84961 10.9858 8.84961 11.4C8.84974 11.8141 9.18548 12.15 9.59961 12.15H14.3994C14.8135 12.15 15.1493 11.8141 15.1494 11.4C15.1494 10.9858 14.8136 10.65 14.3994 10.65H9.59961Z");
}
</style><path clip-rule="evenodd" class="kj-c83b5g"/>`,
		"fallback": "solar:heart-minus-bold",
	});
}

export default Component;
