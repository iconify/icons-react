import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_k6d8bmo.css';
import '../../css/n/nninr_boc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t_k6d8bmo"/><path class="nninr_boc"/></g>`,
		"fallback": "pullo:xylophone-duotone",
	});
}

export default Component;
