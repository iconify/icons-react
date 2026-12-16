import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fzggtacsg.css';
import '../../css/w/wsr4htblb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fzggtacsg"/><path class="wsr4htblb"/></g>`,
		"fallback": "iconaut:print-landscape-short-solid",
	});
}

export default Component;
