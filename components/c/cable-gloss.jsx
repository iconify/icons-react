import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/d/dnb8kfbdh.css';
import '../../css/h/hwn2rhb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="dnb8kfbdh wm-k"/><path class="hwn2rhb2b wm-a"/></g>`,
		"fallback": "withicons:cable-gloss",
	});
}

export default Component;
