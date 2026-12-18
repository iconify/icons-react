import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mgeg2jbbg.css';
import '../../css/s/s-k_dnbnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mgeg2jbbg"/><path class="s-k_dnbnz"/>`,
		"fallback": "pikaicons:volume-two-duo-stroke",
	});
}

export default Component;
