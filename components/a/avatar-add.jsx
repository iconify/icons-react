import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/w/wnka7bwtl.css';
import '../../css/b/bpdk1ibgf.css';
import '../../css/j/j4o85uo4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgsljg3me"/><path class="wnka7bwtl"/><path class="bpdk1ibgf"/><path class="j4o85uo4p"/></g>`,
		"fallback": "biskit:avatar-add",
	});
}

export default Component;
