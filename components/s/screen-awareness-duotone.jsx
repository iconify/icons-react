import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rt8rdacab.css';
import '../../css/n/nkpgfvbtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rt8rdacab secondary"/><path class="nkpgfvbtx primary"/></g>`,
		"fallback": "iconaut:screen-awareness-duotone",
	});
}

export default Component;
