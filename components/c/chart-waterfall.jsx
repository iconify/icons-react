import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jyxeohmub.css';
import '../../css/n/ntrthsbme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jyxeohmub"/><path class="ntrthsbme"/></g>`,
		"fallback": "withicons-retro:chart-waterfall",
	});
}

export default Component;
