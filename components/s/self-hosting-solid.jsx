import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dcjxvezbs.css';
import '../../css/p/pekgno8mb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dcjxvezbs"/><path class="pekgno8mb"/></g>`,
		"fallback": "iconaut:self-hosting-solid",
	});
}

export default Component;
