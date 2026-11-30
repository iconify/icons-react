import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nk82icb-a.css';
import '../../css/j/jr671bvia.css';
import '../../css/j/j83bipbgc.css';
import '../../css/g/gwh7t7bot.css';
import '../../css/t/to8kp7f2m.css';
import '../../css/q/qmmd13ujc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nk82icb-a"/><path class="jr671bvia"/><path class="j83bipbgc"/><path class="gwh7t7bot"/><path class="to8kp7f2m"/><path class="qmmd13ujc"/></g>`,
		"fallback": "kubai-line:cake",
	});
}

export default Component;
