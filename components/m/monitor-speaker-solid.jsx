import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/yx7yuccnl.css';
import '../../css/w/w_phx34jd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k yx7yuccnl"/><path class="w_phx34jd wm-s"/></g>`,
		"fallback": "withicons:monitor-speaker-solid",
	});
}

export default Component;
