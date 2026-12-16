import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dh3a3hbnq.css';
import '../../css/p/poimevqcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dh3a3hbnq wm-k"/><path class="poimevqcp wm-a"/></g>`,
		"fallback": "withicons:cable-car-solid",
	});
}

export default Component;
