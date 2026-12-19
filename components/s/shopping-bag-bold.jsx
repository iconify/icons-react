import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wtfbqjare.css';
import '../../css/b/bjf8wubbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wtfbqjare"/><path class="bjf8wubbb"/></g>`,
		"fallback": "fmicon:shopping-bag-bold",
	});
}

export default Component;
