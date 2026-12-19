import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7d7mhb_u.css';
import '../../css/s/smjj432tj.css';
import '../../css/n/nthxl6b0m.css';
import '../../css/j/j-_on-blp.css';
import '../../css/m/muumctpkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a7d7mhb_u"/><path class="smjj432tj"/><path class="nthxl6b0m"/><path class="j-_on-blp"/><path class="muumctpkf"/></g>`,
		"fallback": "fmicon:lock-2-outline",
	});
}

export default Component;
