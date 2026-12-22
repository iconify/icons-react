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
		"content": `<style>.o-ivvnb_l {
  fill: currentColor;
  d: path("M8 18c-.468 0-.98.395-1.293.707l-2 2a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3Zm5.165-5.421l1.128 1.128a.999.999 0 1 0 1.414-1.414l-1.128-1.128a3.5 3.5 0 1 0-1.414 1.414");
}
</style><path class="o-ivvnb_l"/>`,
		"fallback": "coolicons:chat-search-fill",
	});
}

export default Component;
