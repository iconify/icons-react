import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mwqr4kgso.css';
import '../../css/f/f0y2g3sqv.css';
import '../../css/x/xsrkaypet.css';
import '../../css/w/wneoubc6n.css';
import '../../css/y/y-3c3urtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mwqr4kgso"/><path class="f0y2g3sqv"/><path class="xsrkaypet"/><path class="wneoubc6n"/><path class="y-3c3urtr"/></g>`,
		"fallback": "kineticons:salad-filled",
	});
}

export default Component;
