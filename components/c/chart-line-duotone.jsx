import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/r/rsbri-l5s.css';
import '../../css/v/vajax-0mf.css';
import '../../css/e/e1jav8bye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="rsbri-l5s"/><path class="vajax-0mf"/><path class="e1jav8bye"/></g>`,
		"fallback": "kineticons:chart-line-duotone",
	});
}

export default Component;
