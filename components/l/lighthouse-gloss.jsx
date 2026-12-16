import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/f/f15cal9-e.css';
import '../../css/y/yxq495ynp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="f15cal9-e wm-k"/><path class="wm-s yxq495ynp"/></g>`,
		"fallback": "withicons:lighthouse-gloss",
	});
}

export default Component;
