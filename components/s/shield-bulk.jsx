import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/krau6cpns.css';
import '../../css/n/n8tefxu5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="krau6cpns"/><path class="n8tefxu5x"/></g>`,
		"fallback": "fmicon:shield-bulk",
	});
}

export default Component;
