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
		"content": `<style>.frsr1bciu {
  fill: currentColor;
  d: path("M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4c0 .591.656 1.279 1.028 1.707c.22.254.441.508.648.773C17.492 10.523 18 11.643 18 13v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-8c0-1.357.508-2.477 1.324-3.52c.207-.265.428-.519.648-.773C8.344 8.279 9 7.591 9 7Zm1.828 5C10.174 9.885 8.001 10.805 8 13h8c-.001-2.195-2.175-3.115-2.828-5Z");
}
</style><path class="frsr1bciu"/>`,
		"fallback": "coolicons:bottle-fill-sharp",
	});
}

export default Component;
