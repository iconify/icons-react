import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/ds30c_nok.css';
import '../../css/y/y4yz2rble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ds30c_nok"/><path class="y4yz2rble"/></g>`,
		"fallback": "biskit:ai-sparkle-circle",
	});
}

export default Component;
