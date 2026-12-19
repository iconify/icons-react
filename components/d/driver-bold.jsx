import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bjri0mb2p.css';
import '../../css/g/gb7v3ij1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bjri0mb2p"/><path class="gb7v3ij1s"/></g>`,
		"fallback": "fmicon:driver-bold",
	});
}

export default Component;
