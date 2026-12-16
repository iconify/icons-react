import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tje97lb-o.css';
import '../../css/n/nq4_rk7hm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tje97lb-o wm-k"/><path class="nq4_rk7hm wm-a"/></g>`,
		"fallback": "withicons:vacuum-solid",
	});
}

export default Component;
