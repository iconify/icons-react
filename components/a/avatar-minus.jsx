import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/v/v07dtbcnt.css';
import '../../css/b/bpdk1ibgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgsljg3me"/><path class="v07dtbcnt"/><path class="bpdk1ibgf"/></g>`,
		"fallback": "biskit:avatar-minus",
	});
}

export default Component;
