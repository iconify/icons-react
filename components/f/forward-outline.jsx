import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/phcnhsb0s.css';
import '../../css/i/i_ftb853w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="phcnhsb0s"/><path class="i_ftb853w"/></g>`,
		"fallback": "fmicon:forward-outline",
	});
}

export default Component;
