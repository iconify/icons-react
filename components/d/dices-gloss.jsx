import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/innf_5o2v.css';
import '../../css/f/f_wtk2q5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="innf_5o2v wm-k"/><path class="f_wtk2q5j wm-k"/></g>`,
		"fallback": "withicons:dices-gloss",
	});
}

export default Component;
