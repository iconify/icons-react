import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/b2dksbbko.css';
import '../../css/b/bg4qp2emn.css';
import '../../css/b/bx538ccpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="b2dksbbko"/><path class="bg4qp2emn wm-a"/><path class="bx538ccpg wm-s"/></g>`,
		"fallback": "withicons:toaster-solid",
	});
}

export default Component;
