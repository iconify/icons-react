import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sy4sp1bvf.css';
import '../../css/w/w5x9g3vbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary sy4sp1bvf"/><path class="primary w5x9g3vbh"/></g>`,
		"fallback": "iconaut:calendar-record-duotone",
	});
}

export default Component;
