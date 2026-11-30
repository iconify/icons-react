import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e9ebkzwkv.css';
import '../../css/r/ry0kfh06y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e9ebkzwkv secondary"/><path class="primary ry0kfh06y"/></g>`,
		"fallback": "iconaut:student-duotone",
	});
}

export default Component;
