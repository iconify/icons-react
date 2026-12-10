import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap49vo71e.css';
import '../../css/q/q1sbx2bbf.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap49vo71e"/><path class="q1sbx2bbf"/></g>`,
		"fallback": "pullo:bookmark-simple-minus-duotone",
	});
}

export default Component;
