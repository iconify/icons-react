import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rm91rf1kv.css';
import '../../css/o/opeqtxl3i.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rm91rf1kv"/><path class="opeqtxl3i"/></g>`,
		"fallback": "pullo:section-sign-duotone",
	});
}

export default Component;
