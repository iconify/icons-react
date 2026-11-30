import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/j/j0kdbt7kg.css';
import '../../css/o/ow3a-bfpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="j0kdbt7kg"/><path class="ow3a-bfpf"/><path class="aehrlhbbr"/></g>`,
		"fallback": "kineticons:mirror-rectangular-duotone",
	});
}

export default Component;
