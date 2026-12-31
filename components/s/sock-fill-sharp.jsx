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
		"content": `<style>.ytcmpitld {
  fill: currentColor;
  d: path("M14 6H4V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1Zm0 2v.586l3.707 3.707a5.6 5.6 0 0 1 1.279 1.913c.758 1.939.167 4.055-1.279 5.501a5.6 5.6 0 0 1-1.567 1.11c-1.24.59-2.65.671-3.934.169a5.6 5.6 0 0 1-1.913-1.279l-6-6A1 1 0 0 1 4 13V8Z");
}
</style><path class="ytcmpitld"/>`,
		"fallback": "coolicons:sock-fill-sharp",
	});
}

export default Component;
