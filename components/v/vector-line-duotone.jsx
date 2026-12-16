import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cnm-fjwuo.css';
import '../../css/i/i4_0d0_-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cnm-fjwuo secondary"/><path class="i4_0d0_-h primary"/></g>`,
		"fallback": "iconaut:vector-line-duotone",
	});
}

export default Component;
