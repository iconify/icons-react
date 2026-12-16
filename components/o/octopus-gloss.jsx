import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/jyk0veq8i.css';
import '../../css/q/q5njanbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="jyk0veq8i wm-k"/><path class="q5njanbyn wm-a"/></g>`,
		"fallback": "withicons:octopus-gloss",
	});
}

export default Component;
