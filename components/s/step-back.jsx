import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dq0bpd5ig.css';
import '../../css/c/cpvqyhn6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dq0bpd5ig"/><path class="cpvqyhn6b"/></g>`,
		"fallback": "kubai-line:step-back",
	});
}

export default Component;
