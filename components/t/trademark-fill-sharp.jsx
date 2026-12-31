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
		"content": `<style>.xl3tphs7e {
  fill: currentColor;
  d: path("M3 7h6a1 1 0 0 1 0 2H7v7a1 1 0 0 1-2 0V9H3a1 1 0 0 1 0-2m9 9V8a1.002 1.002 0 0 1 1.707-.707L17 10.586l3.293-3.293A1 1 0 0 1 22 8v8a1 1 0 0 1-2 0v-5.586l-2.293 2.293a1 1 0 0 1-1.414 0L14 10.414V16a1 1 0 0 1-2 0");
}
</style><path class="xl3tphs7e"/>`,
		"fallback": "coolicons:trademark-fill-sharp",
	});
}

export default Component;
