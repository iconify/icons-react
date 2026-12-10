import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b4yb5gwxw {
  fill: currentColor;
  d: path("M14 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H8a3 3 0 0 1-2.826-2H6.27c.345.597.99 1 1.73 1h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2H5a3 3 0 0 1 3-3zM8 6a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm-6 7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V9.5H2zm1-6a1 1 0 0 0-1 1v.5h7V8a1 1 0 0 0-1-1z");
}
</style><path class="b4yb5gwxw"/>`,
		"fallback": "fluent:window-rectangle-portrait-20-regular",
	});
}

export default Component;
