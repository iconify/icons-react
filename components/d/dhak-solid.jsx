import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vjcvt0b4a.css';
import '../../css/z/zpq91pbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vjcvt0b4a wm-k"/><path class="wm-a zpq91pbez"/></g>`,
		"fallback": "withicons:dhak-solid",
	});
}

export default Component;
