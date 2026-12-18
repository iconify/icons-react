import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e06qwy-er.css';
import '../../css/p/pnt-a_blj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e06qwy-er"/><path class="pnt-a_blj"/>`,
		"fallback": "pikaicons:wallet-duo-stroke",
	});
}

export default Component;
