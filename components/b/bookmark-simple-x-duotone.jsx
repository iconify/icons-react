import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ickrs2x1r.css';
import '../../css/a/ao48mobhe.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ickrs2x1r"/><path class="ao48mobhe"/></g>`,
		"fallback": "pullo:bookmark-simple-x-duotone",
	});
}

export default Component;
