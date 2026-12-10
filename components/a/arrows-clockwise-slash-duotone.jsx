import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_y6o6y_e.css';
import '../../css/l/l_s0at9co.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_y6o6y_e"/><path class="l_s0at9co"/></g>`,
		"fallback": "pullo:arrows-clockwise-slash-duotone",
	});
}

export default Component;
