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
		"content": `<style>.oehzuqgqj {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-3.494-3.493c-1.502 1.609-3.39 2.809-5.393 3.7a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V7c0-.958.681-1.782 1.621-1.964L2.293 2.707a.999.999 0 1 1 1.414-1.414m14.791 11.963l-9.41-9.411a14 14 0 0 0 2.261-1.604a1 1 0 0 1 1.302 0C14.431 3.765 16.595 4.999 19 5a2 2 0 0 1 2 2v3c0 1.645-.302 3.291-.953 4.805Z");
}
</style><path class="oehzuqgqj"/>`,
		"fallback": "coolicons:shield-off-fill-round",
	});
}

export default Component;
