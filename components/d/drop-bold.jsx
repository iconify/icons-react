import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hvz3slthe.css';
import '../../css/o/o6875ubne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hvz3slthe"/><path class="o6875ubne"/></g>`,
		"fallback": "fmicon:drop-bold",
	});
}

export default Component;
