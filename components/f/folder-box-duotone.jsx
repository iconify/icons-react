import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v3y0lrj5k.css';
import '../../css/h/h1xq2pbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary v3y0lrj5k"/><path class="h1xq2pbel primary"/></g>`,
		"fallback": "iconaut:folder-box-duotone",
	});
}

export default Component;
