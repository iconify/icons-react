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
		"content": `<style>.b6wxqjbjw {
  fill: currentColor;
  d: path("m4.707 1.293l18 18a.999.999 0 1 1-1.414 1.414l-4.387-4.386A8 8 0 0 1 13 17.939V20h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-2.061a8 8 0 0 1-6.391-4.878a8 8 0 0 1 1.07-7.967L3.293 2.707a.999.999 0 1 1 1.414-1.414m5.738 2.909L8.876 2.633a8.002 8.002 0 0 1 10.491 10.491Zm3.587 9.244l-1.514-1.514a2 2 0 0 1-2.45-2.45L8.554 7.968a4 4 0 0 0 5.478 5.478");
}
</style><path class="b6wxqjbjw"/>`,
		"fallback": "coolicons:webcam-off-fill-sharp",
	});
}

export default Component;
