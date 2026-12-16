import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hhhft903s.css';
import '../../css/b/bei365brw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hhhft903s secondary"/><path class="bei365brw primary"/></g>`,
		"fallback": "iconaut:chess-queen-off-duotone",
	});
}

export default Component;
