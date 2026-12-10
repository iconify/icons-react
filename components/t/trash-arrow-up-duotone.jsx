import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f3p0m8b5d.css';
import '../../css/d/d99qg0bkc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f3p0m8b5d"/><path class="d99qg0bkc"/></g>`,
		"fallback": "pullo:trash-arrow-up-duotone",
	});
}

export default Component;
