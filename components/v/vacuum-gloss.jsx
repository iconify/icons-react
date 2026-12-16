import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/r-03vachh.css';
import '../../css/g/gl7b1oz9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="r-03vachh wm-a"/><path class="gl7b1oz9g wm-k"/></g>`,
		"fallback": "withicons:vacuum-gloss",
	});
}

export default Component;
