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
		"content": `<style>.sf1dldb4e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l3.586 3.586A.828.828 0 0 1 17 12h-2l4.586 4.586A.828.828 0 0 1 19 18H5a.828.828 0 0 1-.586-1.414L9 12H7a.828.828 0 0 1-.586-1.414L10 7H9c-.663 0-.956-.835-.438-1.25L10.75 4a2 2 0 0 1 2.498 0l2.19 1.75C15.955 6.166 15.662 7 15 7zm-2 11v3");
}
</style><path class="sf1dldb4e"/>`,
		"fallback": "coolicons:tree-pine-round",
	});
}

export default Component;
