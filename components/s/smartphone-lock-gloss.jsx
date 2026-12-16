import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/aiymabcfc.css';
import '../../css/q/qya09-bqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="aiymabcfc wm-k"/><path class="qya09-bqb wm-a"/></g>`,
		"fallback": "withicons:smartphone-lock-gloss",
	});
}

export default Component;
