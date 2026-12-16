import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wx5x-1bde.css';
import '../../css/l/l74x75byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wx5x-1bde"/><path class="l74x75byv wm-a"/></g>`,
		"fallback": "withicons:skateboard-solid",
	});
}

export default Component;
