import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p5d-0pbnv.css';
import '../../css/d/dd2izccfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="p5d-0pbnv"/><path transform="matrix(.5 0 0 .5 6 6)" class="dd2izccfn"/></g>`,
		"fallback": "kubai-line:square-arrow-up-right",
	});
}

export default Component;
