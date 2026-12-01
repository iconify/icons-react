import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pl0vcga3b.css';
import '../../css/n/nssusj82e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pl0vcga3b secondary"/><path class="nssusj82e primary"/></g>`,
		"fallback": "iconaut:utility-trailer-duotone",
	});
}

export default Component;
