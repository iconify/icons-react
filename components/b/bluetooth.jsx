import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x0y2p3inr.css';
import '../../css/w/wnydgbbwm.css';
import '../../css/h/h6qxazzms.css';
import '../../css/l/ljxxoabqg.css';
import '../../css/w/wt-h-0l6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow x0y2p3inr"/><path class="wm-shadow wnydgbbwm"/><path class="h6qxazzms"/><path class="ljxxoabqg"/><path class="wt-h-0l6c"/></g>`,
		"fallback": "withicons-brutal:bluetooth",
	});
}

export default Component;
