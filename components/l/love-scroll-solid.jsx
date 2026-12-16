import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ah-gvjbcj.css';
import '../../css/j/jgc16vghh.css';
import '../../css/o/oufckfb_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ah-gvjbcj wm-k"/><path class="jgc16vghh wm-a"/><path class="oufckfb_h wm-s"/></g>`,
		"fallback": "withicons:love-scroll-solid",
	});
}

export default Component;
