import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d0kdlv6ow.css';
import '../../css/d/dm8j52-cu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d0kdlv6ow secondary"/><path class="dm8j52-cu primary"/></g>`,
		"fallback": "iconaut:audio-to-music-duotone",
	});
}

export default Component;
