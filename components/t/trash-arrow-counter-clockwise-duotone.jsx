import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgbvwnb5q.css';
import '../../css/r/rqghf-ckh.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xgbvwnb5q"/><path class="rqghf-ckh"/></g>`,
		"fallback": "pullo:trash-arrow-counter-clockwise-duotone",
	});
}

export default Component;
