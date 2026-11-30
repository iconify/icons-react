import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xz-p6bb_d.css';
import '../../css/y/y4_mezbzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary xz-p6bb_d"/><path class="primary y4_mezbzq"/></g>`,
		"fallback": "iconaut:message-cog-duotone",
	});
}

export default Component;
