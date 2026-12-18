import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/leud520lu.css';
import '../../css/k/kx3o2ybll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="leud520lu"/><path class="kx3o2ybll"/>`,
		"fallback": "pikaicons:google-duo-stroke",
	});
}

export default Component;
