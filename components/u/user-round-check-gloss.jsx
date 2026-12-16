import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/qmt94s_vz.css';
import '../../css/h/h1rmvh7fs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="qmt94s_vz wm-k"/><path class="h1rmvh7fs wm-s"/></g>`,
		"fallback": "withicons:user-round-check-gloss",
	});
}

export default Component;
