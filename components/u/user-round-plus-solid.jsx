import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/jhn9pb5lo.css';
import '../../css/y/yx5qev60j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="jhn9pb5lo"/><path class="wm-s yx5qev60j"/></g>`,
		"fallback": "withicons:user-round-plus-solid",
	});
}

export default Component;
