import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwp56acnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwp56acnm"/>`,
		"fallback": "pikaicons:video-call",
	});
}

export default Component;
