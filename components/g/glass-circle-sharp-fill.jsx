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
		"content": `<style>.tri4e4rlo {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M17 4.302C16.1818 4.1014 15.3424 4 14.5 4C8.701 4 4 8.701 4 14.5C4 15.3424 4.1014 16.1818 4.302 17L2 17C1.4477 17 1 16.5523 1 16L1 2C1 1.4477 1.4477 1 2 1L16 1C16.5523 1 17 1.4477 17 2ZM23 14.5C23 19.1944 19.1944 23 14.5 23C9.8056 23 6 19.1944 6 14.5C6 9.8056 9.8056 6 14.5 6C19.1944 6 23 9.8056 23 14.5ZM15 10.7583L15 15L10.7583 15L10.7583 17L16 17C16.5523 17 17 16.5523 17 16L17 10.7583Z");
}
</style><path clip-rule="evenodd" class="tri4e4rlo"/>`,
		"fallback": "keyline-icons:glass-circle-sharp-fill",
	});
}

export default Component;
