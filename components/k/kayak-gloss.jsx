import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/mqqtiwzqo.css';
import '../../css/o/oc5fdsr5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="mqqtiwzqo wm-k"/><path class="oc5fdsr5u wm-a"/></g>`,
		"fallback": "withicons:kayak-gloss",
	});
}

export default Component;
