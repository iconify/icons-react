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
		"content": `<style>.q7sy1_bow {
  fill: currentColor;
  d: path("M14 6H4V5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3Zm0 2v.172a1 1 0 0 0 .293.707l3.414 3.414a5.6 5.6 0 0 1 1.279 1.913c.758 1.939.167 4.055-1.279 5.501a5.6 5.6 0 0 1-1.567 1.11c-1.24.59-2.65.671-3.934.169a5.6 5.6 0 0 1-1.913-1.279l-5.414-5.414A3 3 0 0 1 4 12.172V8Z");
}
</style><path class="q7sy1_bow"/>`,
		"fallback": "coolicons:sock-fill",
	});
}

export default Component;
