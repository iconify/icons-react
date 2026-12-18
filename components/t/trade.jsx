import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cgvcurbtr.css';
import '../../css/k/k0z-chhol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="cgvcurbtr"/><path class="k0z-chhol"/></g>`,
		"fallback": "biskit:trade",
	});
}

export default Component;
