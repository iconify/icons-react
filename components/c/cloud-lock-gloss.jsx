import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/o/o_nwkpowb.css';
import '../../css/m/m1balhbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="o_nwkpowb wm-k"/><path class="m1balhbdl wm-s"/></g>`,
		"fallback": "withicons:cloud-lock-gloss",
	});
}

export default Component;
