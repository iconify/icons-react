import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/ilrjbebbo.css';
import '../../css/l/lkk59pbvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ilrjbebbo wm-k"/><path class="lkk59pbvb wm-a"/></g>`,
		"fallback": "withicons:door-open-gloss",
	});
}

export default Component;
