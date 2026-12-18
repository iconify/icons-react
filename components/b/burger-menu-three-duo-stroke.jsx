import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lvyfixbeb.css';
import '../../css/n/nqj0cfj9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lvyfixbeb"/><path class="nqj0cfj9h"/>`,
		"fallback": "pikaicons:burger-menu-three-duo-stroke",
	});
}

export default Component;
