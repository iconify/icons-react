import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fkiy_gbzr.css';
import '../../css/q/qe5ieccls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fkiy_gbzr secondary"/><path class="primary qe5ieccls"/></g>`,
		"fallback": "iconaut:briefcase-off-duotone",
	});
}

export default Component;
