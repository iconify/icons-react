import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lbu81-3wk.css';
import '../../css/s/sa9kcplcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lbu81-3wk secondary"/><path class="primary sa9kcplcm"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-end-duotone",
	});
}

export default Component;
