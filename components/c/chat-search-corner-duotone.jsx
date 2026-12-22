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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.ut9y83bnf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.173 17H8c-.64 0-1.36.36-2 1l-2 2c-.369.369-1-.262-1-1V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.471M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.zxe-klb5r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h14a2 2 0 0 1 2 2v6.471h-.977A6.84 6.84 0 0 0 11.239 17H8c-.778 0-1.469.47-2 1l-2 2c-.369.369-1-.262-1-1V5a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="zxe-klb5r"/><path class="ut9y83bnf"/></g>`,
		"fallback": "coolicons:chat-search-corner-duotone",
	});
}

export default Component;
