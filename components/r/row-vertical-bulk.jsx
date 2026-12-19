import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k4g7jxbnr.css';
import '../../css/o/obpcdsbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k4g7jxbnr"/><path class="obpcdsbwu"/></g>`,
		"fallback": "fmicon:row-vertical-bulk",
	});
}

export default Component;
