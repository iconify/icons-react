import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e1m6bnnku.css';
import '../../css/o/o5zrm7bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e1m6bnnku"/><path class="o5zrm7bsy"/></g>`,
		"fallback": "fmicon:celo-celo-outline",
	});
}

export default Component;
