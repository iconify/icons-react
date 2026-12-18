import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rq3l82cui.css';
import '../../css/x/x7om7pb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rq3l82cui"/><path class="x7om7pb1b"/>`,
		"fallback": "pikaicons:filter-funnel-duo-stroke",
	});
}

export default Component;
