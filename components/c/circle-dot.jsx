import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kxp3vhz1t.css';
import '../../css/f/f3pr3ibge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="kxp3vhz1t"/><path class="f3pr3ibge"/></g>`,
		"fallback": "biskit:circle-dot",
	});
}

export default Component;
