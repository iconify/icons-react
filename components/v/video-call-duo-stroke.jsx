import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bzds2mnpm.css';
import '../../css/e/eu1wpcb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bzds2mnpm"/><path class="eu1wpcb6n"/>`,
		"fallback": "pikaicons:video-call-duo-stroke",
	});
}

export default Component;
