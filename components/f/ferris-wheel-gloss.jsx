import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/kmdr1su8h.css';
import '../../css/u/uc8dt40oz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="kmdr1su8h wm-k"/><path class="uc8dt40oz wm-a"/></g>`,
		"fallback": "withicons:ferris-wheel-gloss",
	});
}

export default Component;
