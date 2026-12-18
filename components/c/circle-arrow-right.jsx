import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/v/vsk0alb7r.css';
import '../../css/a/abkt1vnsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="vsk0alb7r"/><path transform="matrix(.5 0 0 .5 6 6)" class="abkt1vnsf"/></g>`,
		"fallback": "kubai-line:circle-arrow-right",
	});
}

export default Component;
