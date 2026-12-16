import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c038-gqth.css';
import '../../css/c/cswpekddv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c038-gqth secondary"/><path class="cswpekddv primary"/></g>`,
		"fallback": "iconaut:reduce-motion-duotone",
	});
}

export default Component;
