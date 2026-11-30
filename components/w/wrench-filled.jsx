import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gexvdp2fc.css';
import '../../css/n/noxytzbrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gexvdp2fc"/><path class="noxytzbrs"/></g>`,
		"fallback": "kineticons:wrench-filled",
	});
}

export default Component;
