import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yn4d44i8k.css';
import '../../css/s/s8pt5ql4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yn4d44i8k"/><path class="s8pt5ql4s"/></g>`,
		"fallback": "fmicon:decred-dcr-twotone",
	});
}

export default Component;
