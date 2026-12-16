import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v9fz20b1t.css';
import '../../css/g/gr1ii3bgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v9fz20b1t"/><path class="gr1ii3bgw"/></g>`,
		"fallback": "withicons:arrow-big-down-duo",
	});
}

export default Component;
