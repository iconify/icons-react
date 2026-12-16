import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q5c0racyg.css';
import '../../css/t/t2zwopbjg.css';
import '../../css/g/gr1ii3bgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="q5c0racyg"/><path class="t2zwopbjg wm-shadow"/><path class="gr1ii3bgw"/></g>`,
		"fallback": "withicons:arrow-big-down-engrave",
	});
}

export default Component;
