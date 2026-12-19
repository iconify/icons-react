import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7d7mhb_u.css';
import '../../css/g/ge4-jp9_l.css';
import '../../css/s/smjj432tj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a7d7mhb_u"/><path class="ge4-jp9_l"/><path class="smjj432tj"/></g>`,
		"fallback": "fmicon:lock-outline",
	});
}

export default Component;
