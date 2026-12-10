import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t6aen5c4j.css';
import '../../css/r/ree6ctyed.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t6aen5c4j"/><path class="ree6ctyed"/></g>`,
		"fallback": "pullo:volcano-duotone",
	});
}

export default Component;
