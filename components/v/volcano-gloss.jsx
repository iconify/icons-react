import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/cpy6c4b7x.css';
import '../../css/p/pitthabkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="cpy6c4b7x wm-k"/><path class="pitthabkj wm-a"/></g>`,
		"fallback": "withicons:volcano-gloss",
	});
}

export default Component;
