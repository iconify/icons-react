import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l5xrtqbhq.css';
import '../../css/g/gd0hv0bum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l5xrtqbhq secondary"/><path class="gd0hv0bum primary"/></g>`,
		"fallback": "iconaut:circuit-breaker-duotone",
	});
}

export default Component;
