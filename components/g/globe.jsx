import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/n/nd582ybvh.css';
import '../../css/h/hj0_bhvux.css';
import '../../css/h/hzl1jkbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="nd582ybvh"/><path class="hj0_bhvux"/><path class="hzl1jkbeq"/></g>`,
		"fallback": "kubai-line:globe",
	});
}

export default Component;
