import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/ntc9kiutm.css';
import '../../css/j/jj3stcc8l.css';
import '../../css/l/lpks-rbza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ntc9kiutm wm-k"/><path class="jj3stcc8l wm-k"/><path class="lpks-rbza wm-a"/></g>`,
		"fallback": "withicons:forklift-gloss",
	});
}

export default Component;
