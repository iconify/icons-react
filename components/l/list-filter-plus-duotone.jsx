import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w3xfepb6b.css';
import '../../css/e/e_2t6da0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary w3xfepb6b"/><path class="e_2t6da0n primary"/></g>`,
		"fallback": "iconaut:list-filter-plus-duotone",
	});
}

export default Component;
