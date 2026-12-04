import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tbyfrfb_s.css';
import '../../css/d/d2urrcwfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary tbyfrfb_s"/><path class="d2urrcwfl primary"/></g>`,
		"fallback": "iconaut:outlet-type-a-duotone",
	});
}

export default Component;
