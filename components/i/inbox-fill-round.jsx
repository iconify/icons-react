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
		"content": `<style>.y_lwpioyo {
  fill: currentColor;
  d: path("m2.051 11.684l2-6C4.685 3.785 6.057 3 8 3h8c1.943 0 3.315.785 3.949 2.684l1.999 5.999l.001.001A1 1 0 0 1 22 12v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5v-4a1 1 0 0 1 .051-.316m16-5.368c-.132-.396-.341-.802-.706-1.031C16.957 5.043 16.446 5 16 5H8c-.446 0-.957.043-1.345.285c-.365.229-.574.635-.706 1.031L4.387 11H6c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 11h1.613Z");
}
</style><path class="y_lwpioyo"/>`,
		"fallback": "coolicons:inbox-fill-round",
	});
}

export default Component;
