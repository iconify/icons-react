import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yb7zw6bdn.css';
import '../../css/i/i9nvk_bjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary yb7zw6bdn"/><path class="i9nvk_bjl primary"/></g>`,
		"fallback": "iconaut:circuit-relay-duotone",
	});
}

export default Component;
