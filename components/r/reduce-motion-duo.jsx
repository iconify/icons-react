import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oamvb72lc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bwmnwwblc.css';
import '../../css/l/lk3r0dbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oamvb72lc secondary"/><g class="dt0cm9dhy primary"><path class="bwmnwwblc"/><path class="lk3r0dbna"/></g>`,
		"fallback": "iconaut:reduce-motion-duo",
	});
}

export default Component;
