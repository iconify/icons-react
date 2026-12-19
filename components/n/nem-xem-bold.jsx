import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p1t6l0-6o.css';
import '../../css/o/o4yl20bjp.css';
import '../../css/j/j-5z02b-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p1t6l0-6o"/><path class="o4yl20bjp"/><path class="j-5z02b-v"/></g>`,
		"fallback": "fmicon:nem-xem-bold",
	});
}

export default Component;
