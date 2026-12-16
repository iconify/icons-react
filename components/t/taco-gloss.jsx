import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/gynovnbtr.css';
import '../../css/c/clgy5wbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="gynovnbtr wm-k"/><path class="clgy5wbeq wm-a"/></g>`,
		"fallback": "withicons:taco-gloss",
	});
}

export default Component;
