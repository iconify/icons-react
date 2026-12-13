import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/igsn1obke.css';
import '../../css/r/r0pren67i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="igsn1obke secondary"/><path class="primary r0pren67i"/></g>`,
		"fallback": "iconaut:car-battery-duotone",
	});
}

export default Component;
