import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d468q477d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a7-w2521c.css';
import '../../css/d/dtf5bxb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d468q477d secondary"/><g class="dt0cm9dhy primary"><path class="a7-w2521c"/><path class="dtf5bxb-p"/></g>`,
		"fallback": "iconaut:mastercard-duo",
	});
}

export default Component;
