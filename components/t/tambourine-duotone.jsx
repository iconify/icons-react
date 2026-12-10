import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wj937eomj.css';
import '../../css/v/vpss_obal.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wj937eomj"/><path class="vpss_obal"/></g>`,
		"fallback": "pullo:tambourine-duotone",
	});
}

export default Component;
