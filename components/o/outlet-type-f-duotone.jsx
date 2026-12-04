import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pnz6jyiib.css';
import '../../css/i/i3etezjev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pnz6jyiib secondary"/><path class="i3etezjev primary"/></g>`,
		"fallback": "iconaut:outlet-type-f-duotone",
	});
}

export default Component;
