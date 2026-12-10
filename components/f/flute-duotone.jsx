import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wq_0ycb4z.css';
import '../../css/u/uo7-fxi1w.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wq_0ycb4z"/><path class="uo7-fxi1w"/></g>`,
		"fallback": "pullo:flute-duotone",
	});
}

export default Component;
