import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/n5yypubrk.css';
import '../../css/o/oanc64brn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="n5yypubrk wm-k"/><path class="oanc64brn wm-s"/></g>`,
		"fallback": "withicons:banknote-arrow-up-gloss",
	});
}

export default Component;
