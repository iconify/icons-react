import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gqxm9rbrc.css';
import '../../css/c/ckajsyein.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="gqxm9rbrc"/><path class="ckajsyein"/></g>`,
		"fallback": "biskit:send-2",
	});
}

export default Component;
