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
		"content": `<style>.luzf1xb-n {
  fill: currentColor;
  d: path("M12 17v3.468a1 1 0 0 1-.504.869A4.97 4.97 0 0 1 9 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v5.521a1 1 0 0 1-.333.745a4.9 4.9 0 0 0-1.232 1.688A5 5 0 0 0 12 17m3.707 4.707A1 1 0 0 1 14 21v-4a3 3 0 0 1 3-3h2a3 3 0 1 1 0 6h-1.586Z");
}
</style><path class="luzf1xb-n"/>`,
		"fallback": "coolicons:mobile-chat-corner-fill-round",
	});
}

export default Component;
