import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/la3fgd55i.css';
import '../../css/w/wb0qngjfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="la3fgd55i"/><path class="wb0qngjfl"/></g>`,
		"fallback": "fmicon:python-bold",
	});
}

export default Component;
