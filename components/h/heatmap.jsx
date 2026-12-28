import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/j/j42l2o84p.css';
import '../../css/w/we4qjmg5k.css';
import '../../css/q/q2mi9sieb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="j42l2o84p"/><path class="we4qjmg5k"/><path class="q2mi9sieb"/></g>`,
		"fallback": "kubai-line:heatmap",
	});
}

export default Component;
