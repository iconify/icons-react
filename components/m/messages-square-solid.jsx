import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/qipps2w2q.css';
import '../../css/r/rx8xv5blu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="qipps2w2q"/><path class="rx8xv5blu wm-a"/></g>`,
		"fallback": "withicons:messages-square-solid",
	});
}

export default Component;
