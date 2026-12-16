import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/ac0ljbcbb.css';
import '../../css/w/wicm0h-eu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ac0ljbcbb"/><path class="wicm0h-eu wm-a"/></g>`,
		"fallback": "withicons:ham-solid",
	});
}

export default Component;
