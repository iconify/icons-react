import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/qi99pvo4z.css';
import '../../css/z/zhzl3abgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="qi99pvo4z wm-k"/><path class="wm-a zhzl3abgp"/></g>`,
		"fallback": "withicons:holly-gloss",
	});
}

export default Component;
