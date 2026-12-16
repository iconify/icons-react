import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/gdimuwb2b.css';
import '../../css/u/uzzch_d3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="gdimuwb2b"/><path class="uzzch_d3o wm-a"/></g>`,
		"fallback": "withicons:french-fries-solid",
	});
}

export default Component;
