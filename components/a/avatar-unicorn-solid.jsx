import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/p/p0uphjbkz.css';
import '../../css/c/c43dq_q6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="p0uphjbkz wm-k"/><path class="c43dq_q6g wm-a"/></g>`,
		"fallback": "withicons:avatar-unicorn-solid",
	});
}

export default Component;
