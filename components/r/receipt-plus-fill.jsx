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
		"content": `<style>.hhvhd-dvq {
  fill: currentColor;
  d: path("M6 2h12a3 3 0 0 1 3 3v15a1.616 1.616 0 0 1-2.342 1.447L16 20.118l-3.106 1.553a2 2 0 0 1-1.788 0L8 20.118l-2.658 1.329A1.618 1.618 0 0 1 3 20V5a3 3 0 0 1 3-3m7 6a1 1 0 0 0-2 0v2H9a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2h-2Z");
}
</style><path class="hhvhd-dvq"/>`,
		"fallback": "coolicons:receipt-plus-fill",
	});
}

export default Component;
