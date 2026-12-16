import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z2kiribnx.css';
import '../../css/t/tqji7rbmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z2kiribnx"/><path class="tqji7rbmt"/></g>`,
		"fallback": "iconaut:print-portrait-long-solid",
	});
}

export default Component;
