import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g8fb0scui.css';
import '../../css/t/tvax7rbba.css';
import '../../css/b/bd2ta-ytr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g8fb0scui"/><path class="tvax7rbba wm-a"/><path class="bd2ta-ytr wm-s"/></g>`,
		"fallback": "withicons:spray-can",
	});
}

export default Component;
