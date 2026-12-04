import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gv0cjx2cm.css';
import '../../css/i/i3etezjev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gv0cjx2cm secondary"/><path class="i3etezjev primary"/></g>`,
		"fallback": "iconaut:outlet-type-c-duotone",
	});
}

export default Component;
