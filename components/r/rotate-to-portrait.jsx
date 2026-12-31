import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/foral-x5o.css';
import '../../css/o/ober_o3yl.css';
import '../../css/y/yd-k8ub2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="foral-x5o"/><path class="ober_o3yl"/><path class="yd-k8ub2n"/></g>`,
		"fallback": "kubai-line:rotate-to-portrait",
	});
}

export default Component;
