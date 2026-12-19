import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ctbbb7b2g.css';
import '../../css/n/nvhnugq7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ctbbb7b2g"/><path class="nvhnugq7s"/></g>`,
		"fallback": "fmicon:filter-bulk",
	});
}

export default Component;
