import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/n/nocot_8kp.css';
import '../../css/w/w04h3m2ae.css';
import '../../css/a/af6763buv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oe-v6jb4s"/><path class="nocot_8kp"/><path class="w04h3m2ae"/><path class="af6763buv"/></g>`,
		"fallback": "kubai-line:virus",
	});
}

export default Component;
