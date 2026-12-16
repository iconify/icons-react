import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/mrwalabcg.css';
import '../../css/x/x11tvgb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="mrwalabcg wm-k"/><path class="wm-a x11tvgb6d"/></g>`,
		"fallback": "withicons:egg-fried-solid",
	});
}

export default Component;
