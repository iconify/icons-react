import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hxexnibdp.css';
import '../../css/j/j5140oaqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hxexnibdp"/><path class="j5140oaqb"/></g>`,
		"fallback": "fmicon:archive-add-bulk",
	});
}

export default Component;
