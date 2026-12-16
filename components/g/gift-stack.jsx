import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g0v33tb0k.css';
import '../../css/m/m0cfktb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g0v33tb0k"/><path class="m0cfktb2g wm-a"/></g>`,
		"fallback": "withicons:gift-stack",
	});
}

export default Component;
