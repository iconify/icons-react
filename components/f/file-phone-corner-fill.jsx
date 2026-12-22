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
		"content": `<style>.j770_t_6t {
  fill: currentColor;
  d: path("M13.889 10h-.018a3.88 3.88 0 0 0-2.735 1.134A3.87 3.87 0 0 0 10 13.93a10 10 0 0 0 .467 3.024a10 10 0 0 0 1.352 2.735a1 1 0 0 1 .181.573V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1.603a1.002 1.002 0 0 1-1.707.707l-.118-.118a3.8 3.8 0 0 0-.953-.717l-.025-.013A4 4 0 0 0 15.345 10ZM13 6a2 2 0 0 0 2 2h2l-4-4Zm.889 6h1.333c.765 0 1.581.357 1.838 1.128l.444 1.334c.239.716-.195 1.42-.686 1.912l-.182.182l.808.808l.182-.182c.492-.491 1.196-.925 1.912-.686l1.334.444c.771.257 1.128 1.073 1.128 1.838v1.333A1.89 1.89 0 0 1 20.111 22a8 8 0 0 1-3.157-.638a8 8 0 0 1-2.578-1.738a8 8 0 0 1-1.738-2.578A8 8 0 0 1 12 13.889A1.89 1.89 0 0 1 13.889 12");
}
</style><path class="j770_t_6t"/>`,
		"fallback": "coolicons:file-phone-corner-fill",
	});
}

export default Component;
