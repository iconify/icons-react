import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/vll6_ybsb.css';
import '../../css/a/a03fs5bso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="vll6_ybsb wm-k"/><path class="a03fs5bso wm-a"/></g>`,
		"fallback": "withicons:iron-gloss",
	});
}

export default Component;
