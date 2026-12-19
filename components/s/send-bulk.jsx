import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fa869-bkr.css';
import '../../css/y/y20wihifn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fa869-bkr"/><path class="y20wihifn"/></g>`,
		"fallback": "fmicon:send-bulk",
	});
}

export default Component;
