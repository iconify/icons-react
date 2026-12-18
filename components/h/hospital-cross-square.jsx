import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p5d-0pbnv.css';
import '../../css/j/jdr1prbie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="p5d-0pbnv"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="jdr1prbie"/></g>`,
		"fallback": "kubai-line:hospital-cross-square",
	});
}

export default Component;
