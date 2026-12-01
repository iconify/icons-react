import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i8x3b-bqv.css';
import '../../css/l/liag7_0hm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i8x3b-bqv secondary"/><path class="liag7_0hm primary"/></g>`,
		"fallback": "iconaut:sun-snow-duotone",
	});
}

export default Component;
