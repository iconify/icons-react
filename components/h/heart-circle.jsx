import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/v/vsk0alb7r.css';
import '../../css/w/w4vzqybee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="vsk0alb7r"/><path transform="matrix(.54 0 0 .54 5.52 5.52)" class="w4vzqybee"/></g>`,
		"fallback": "kubai-line:heart-circle",
	});
}

export default Component;
