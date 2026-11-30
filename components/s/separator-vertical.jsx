import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/h/ht3fy73gj.css';
import '../../css/b/bp9c07rvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h2-2dgnfu"/><path class="ht3fy73gj"/><path class="bp9c07rvs"/></g>`,
		"fallback": "kineticons:separator-vertical",
	});
}

export default Component;
