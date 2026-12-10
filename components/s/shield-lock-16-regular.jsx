import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.f3qwchltd {
  fill: currentColor;
  d: path("M11.5 6a2 2 0 0 1 2 2v1h.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h.5V8a2 2 0 0 1 2-2M7.715 1.09c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5v2.693a3 3 0 0 0-.991-.933V4.07c-.901-.17-3.043-.69-5.004-1.97C6.043 3.38 3.902 3.9 3 4.07V8c0 3.013 2.48 4.74 3.999 5.52V14c0 .245.046.479.127.695C5.552 14.01 2 12.025 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06M11.5 11.25a.75.75 0 1 0 0 1.5a.75.75 0 0 0 0-1.5m0-4.25a1 1 0 0 0-1 1v1h2V8a1 1 0 0 0-1-1");
}
</style><path class="f3qwchltd"/>`,
		"fallback": "fluent:shield-lock-16-regular",
	});
}

export default Component;
