import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/q6l6k_bys.css';
import '../../css/c/ca41k3b-d.css';
import '../../css/y/y988xnbde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="q6l6k_bys"/><path class="ca41k3b-d wm-a"/><path class="wm-s y988xnbde"/></g>`,
		"fallback": "withicons:monitor-play-solid",
	});
}

export default Component;
